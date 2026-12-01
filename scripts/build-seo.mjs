import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, extname, resolve } from 'node:path';
import { build, createServer } from 'vite';
import { seoRoutes } from '../src/content/seoContent.js';
import { getPageSeo, renderDocument } from '../src/seo/pageSeo.js';
import { REVIEW_ROBOTS } from '../src/seo/httpResponse.js';

export async function buildSeoArtifacts(root) {
  const clientDirectory = resolve(root, 'dist/client');
  const serverDirectory = resolve(root, 'dist/server');
  const template = await readFile(resolve(clientDirectory, 'index.html'), 'utf8');
  const assets = await readdir(resolve(clientDirectory, 'assets'));
  const assetUrls = new Map();
  async function resolveAssets(html) {
    const pattern = /(src|href)="(\/src\/assets\/[^"?]+)(?:\?[^" ]*)?"/g;
    for (const [, , source] of html.matchAll(pattern)) {
      if (assetUrls.has(source)) continue;
      const extension = extname(source);
      const stem = basename(source, extension);
      const original = await readFile(resolve(root, source.slice(1)));
      const candidates = assets.filter((asset) => asset.startsWith(`${stem}-`) && asset.endsWith(extension));
      const matches = [];
      for (const asset of candidates) if (original.equals(await readFile(resolve(clientDirectory, 'assets', asset)))) matches.push(asset);
      if (matches.length !== 1) throw new Error(`Cannot resolve prerendered asset ${source}.`);
      assetUrls.set(source, `/assets/${matches[0]}`);
    }
    return html.replace(pattern, (_, attribute, source) => `${attribute}="${assetUrls.get(source)}"`);
  }

  const server = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
  let renderedSite;
  try {
    const { renderPage } = await server.ssrLoadModule('/src/seo/renderPage.jsx');
    const pages = {};
    for (const { path } of seoRoutes) pages[path] = await resolveAssets(renderPage(path));
    renderedSite = { template, pages, notFound: await resolveAssets(renderPage('/not-a-real-page')) };
  } finally {
    await server.close();
  }

  await mkdir(serverDirectory, { recursive: true });
  await writeFile(resolve(serverDirectory, 'seo-pages.json'), JSON.stringify(renderedSite));
  // Static previews remain review-safe. The host-aware handler generates production HTML.
  await writeFile(resolve(clientDirectory, 'index.html'), renderDocument(template, renderedSite.pages['/'], getPageSeo('/', { forceReview: true })));
  await writeFile(resolve(clientDirectory, '404.html'), renderDocument(template, renderedSite.notFound, getPageSeo('/not-a-real-page', { forceReview: true })));
  await writeFile(resolve(clientDirectory, 'robots.txt'), REVIEW_ROBOTS);

  await build({
    root,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    ssr: { target: 'webworker', noExternal: true },
    plugins: [{
      name: 'bozarha-rendered-pages',
      transform(code, id) {
        if (id === resolve(root, 'worker/index.js')) return code.replace('/* SEO_BUILD_DATA */ null', JSON.stringify(renderedSite));
        return null;
      },
    }],
    build: {
      ssr: resolve(root, 'worker/index.js'),
      outDir: serverDirectory,
      emptyOutDir: false,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'index.js' } },
    },
  });
}
