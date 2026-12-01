import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import { seoRoutes, PRIMARY_ORIGIN } from '../src/content/seoContent.js';
import { createSeoResponse } from '../src/seo/httpResponse.js';
import handler from '../api/render.js';

const root = resolve(import.meta.dirname, '..');
const renderedSite = JSON.parse(await readFile(resolve(root, 'dist/server/seo-pages.json'), 'utf8'));

test('build prerenders the full finite route catalog with working production assets', async () => {
  assert.deepEqual(Object.keys(renderedSite.pages), seoRoutes.map((route) => route.path));
  for (const route of seoRoutes) {
    const response = createSeoResponse(new Request(`${PRIMARY_ORIGIN}${route.path}`), renderedSite);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, route.path);
    assert.match(html, /1300 Mercantile Lane/);
    assert.doesNotMatch(html, /(?:src|href)="\/src\/assets\//);
    assert.ok(html.length < 2_000_000);
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g)) await stat(resolve(root, 'dist/client', asset.slice(1)));
    const [, schema] = html.match(/<script id="practice-schema" type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(JSON.parse(schema)['@graph']);
  }
});

test('built standalone Sites worker serves route bodies but never enables indexing', async () => {
  const { default: worker } = await import('../dist/server/index.js');
  const env = { ASSETS: { fetch() { return new Response('Not found', { status: 404 }); } } };
  const about = await worker.fetch(new Request(`${PRIMARY_ORIGIN}/about`), env);
  assert.equal(about.status, 200);
  assert.equal(about.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.match(await about.text(), /Care built on trust/);
  const missing = await worker.fetch(new Request(`${PRIMARY_ORIGIN}/resources/not-a-real-article`), env);
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Page not found/);
  const robots = await worker.fetch(new Request(`${PRIMARY_ORIGIN}/robots.txt`), env);
  assert.equal(await robots.text(), 'User-agent: *\nDisallow: /\n');
});

test('actual Vercel function produces host-aware responses and true statuses from built content', async () => {
  async function invoke(path, host = 'www.bozarhabehavioralhealth.com', method = 'GET') {
    const headers = new Map();
    let body = '';
    const response = { statusCode: 200, setHeader(name, value) { headers.set(name.toLowerCase(), value); }, end(value = '') { body = value; } };
    await handler({ url: `/api/render?__route=${encodeURIComponent(path)}`, headers: { host }, method }, response);
    return { status: response.statusCode, headers, body };
  }
  const production = await invoke('/services');
  assert.equal(production.status, 200);
  assert.equal(production.headers.get('x-robots-tag'), 'index, follow');
  assert.match(production.body, /Comprehensive diagnostic evaluation/);
  const staging = await invoke('/services', 'ozarha-behavioral-health.vercel.app');
  assert.equal(staging.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.match(staging.body, /name="robots" content="noindex,nofollow"/);
  const missing = await invoke('/resources/missing');
  assert.equal(missing.status, 404);
  const alias = await invoke('/request-appointment');
  assert.equal(alias.status, 308);
  assert.equal(alias.headers.get('location'), '/schedule-appointment');
  const robots = await invoke('/robots.txt');
  assert.match(robots.body, /Allow: \/\nSitemap: https:\/\/www\.bozarhabehavioralhealth\.com\/sitemap.xml/);
  const sitemap = await invoke('/sitemap.xml');
  assert.match(sitemap.headers.get('content-type'), /application\/xml/);
  const head = await invoke('/about', 'www.bozarhabehavioralhealth.com', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(head.body, '');
});
