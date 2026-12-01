import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';
import { createSeoResponse } from '../src/seo/httpResponse.js';

let renderedSite;
function loadRenderedSite() {
  renderedSite ??= readFile(join(process.cwd(), 'dist/server/seo-pages.json'), 'utf8').then(JSON.parse).catch((error) => {
    renderedSite = undefined;
    throw error;
  });
  return renderedSite;
}

export default async function handler(request, response) {
  const hostname = request.headers.host ?? '';
  const original = new URL(request.url, `https://${hostname || 'invalid.test'}`);
  const paths = original.searchParams.getAll('__route');
  const pathname = paths.length === 1 ? paths[0] : original.pathname;
  if (paths.length > 1 || !pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\')) {
    response.setHeader('X-Robots-Tag', 'noindex, nofollow');
    response.statusCode = 400;
    response.end('Invalid path');
    return;
  }
  original.searchParams.delete('__route');
  const url = new URL(`${pathname}${original.search}`, `https://${hostname || 'invalid.test'}`);
  try {
    const result = createSeoResponse(new Request(url, { method: request.method }), await loadRenderedSite());
    response.statusCode = result?.status ?? 404;
    if (!result) {
      response.setHeader('X-Robots-Tag', 'noindex, nofollow');
      response.end('Not found');
      return;
    }
    for (const [name, value] of result.headers) response.setHeader(name, value);
    response.end(await result.text());
  } catch {
    response.statusCode = 503;
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.setHeader('X-Robots-Tag', 'noindex, nofollow');
    response.end('The website is temporarily unavailable. Please try again.');
  }
}
