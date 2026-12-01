import { findSeoRoute } from '../src/content/seoContent.js';
import { createSeoResponse } from '../src/seo/httpResponse.js';
import { CONTENT_SECURITY_POLICY } from '../src/seo/securityHeaders.js';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Robots-Tag': 'noindex, nofollow',
  'Content-Security-Policy': CONTENT_SECURITY_POLICY,
};

const MIME_TYPES = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.otf': 'font/otf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function knownMimeType(pathname) {
  const normalizedPath = pathname.toLowerCase();
  const extensionStart = normalizedPath.lastIndexOf('.');

  return extensionStart === -1 ? undefined : MIME_TYPES[normalizedPath.slice(extensionStart)];
}

function withReviewHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  const expectedMimeType = response.ok ? knownMimeType(pathname) : undefined;

  if (expectedMimeType) {
    headers.set('Content-Type', expectedMimeType);
  }

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function isSpaNavigation(request, response) {
  if (response.status !== 404) return false;
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;

  const { pathname } = new URL(request.url);
  if (pathname === '/api' || pathname.startsWith('/api/')) return false;
  if (!findSeoRoute(pathname)) return false;

  return request.headers.get('accept')?.includes('text/html') ?? false;
}

export function createWorker(renderedSite = null) {
  return {
    async fetch(request, env) {
      const seoResponse = createSeoResponse(request, renderedSite, { forceReview: true });
      if (seoResponse) return seoResponse;
      const assetResponse = await env.ASSETS.fetch(request);

      if (!isSpaNavigation(request, assetResponse)) {
        return withReviewHeaders(assetResponse, new URL(request.url).pathname);
      }

      const indexRequest = new Request(new URL('/index.html', request.url), {
        method: request.method,
        headers: request.headers,
      });
      const indexResponse = await env.ASSETS.fetch(indexRequest);

      return withReviewHeaders(indexResponse, '/index.html');
    },
  };
}

// The build injects the rendered route bodies into the standalone Sites Worker.
const renderedSite = /* SEO_BUILD_DATA */ null;
export default createWorker(renderedSite);
