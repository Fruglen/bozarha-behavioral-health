import { PRIMARY_HOST, PRIMARY_ORIGIN, findSeoRoute, normalizePath, seoRoutes } from '../content/seoContent.js';
import { getPageSeo, renderDocument } from './pageSeo.js';
import { CONTENT_SECURITY_POLICY, VERCEL_CONTENT_SECURITY_POLICY } from './securityHeaders.js';

export const REVIEW_ROBOTS = 'User-agent: *\nDisallow: /\n';

export function sitemapXml() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${seoRoutes.filter((route) => route.indexable).map((route) => `  <url><loc>${PRIMARY_ORIGIN}${route.path === '/' ? '/' : route.path}</loc></url>`).join('\n')}\n</urlset>\n`;
}

export function createSeoResponse(request, renderedSite, { forceReview = false } = {}) {
  const url = new URL(request.url);
  const pathname = normalizePath(url.pathname);
  const route = findSeoRoute(pathname);
  const seo = getPageSeo(pathname, { hostname: url.hostname, forceReview, search: url.search });
  const headers = new Headers({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Robots-Tag': seo.robots.replace(',', ', '),
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'Content-Security-Policy': forceReview ? CONTENT_SECURITY_POLICY : VERCEL_CONTENT_SECURITY_POLICY,
  });
  if (!forceReview) headers.set('X-Frame-Options', 'SAMEORIGIN');
  const respond = (body, status = 200, type = 'text/html; charset=utf-8') => {
    headers.set('Content-Type', type);
    return new Response(request.method === 'HEAD' ? null : body, { status, headers });
  };
  if (!['GET', 'HEAD'].includes(request.method)) return null;
  if (!forceReview && url.hostname === 'bozarhabehavioralhealth.com') {
    url.hostname = PRIMARY_HOST;
    if (pathname === '/request-appointment') url.pathname = '/schedule-appointment';
    headers.set('Location', url.href);
    return new Response(null, { status: 308, headers });
  }
  if (pathname === '/request-appointment') {
    url.pathname = '/schedule-appointment';
    headers.set('Location', `${url.pathname}${url.search}`);
    return new Response(null, { status: 308, headers });
  }
  if (pathname === '/robots.txt') {
    if (seo.production) headers.delete('X-Robots-Tag');
    const robots = seo.production ? `User-agent: *\nAllow: /\nSitemap: ${PRIMARY_ORIGIN}/sitemap.xml\n` : REVIEW_ROBOTS;
    return respond(robots, 200, 'text/plain; charset=utf-8');
  }
  if (pathname === '/sitemap.xml') {
    if (seo.production) headers.delete('X-Robots-Tag');
    return seo.production ? respond(sitemapXml(), 200, 'application/xml; charset=utf-8') : respond('Not found', 404, 'text/plain; charset=utf-8');
  }
  if (url.pathname.startsWith('/api/') || /\.[a-z0-9]+$/i.test(pathname)) return null;
  if (!renderedSite) return null;
  if (route && renderedSite.pages[pathname]) {
    if (url.pathname !== pathname) {
      headers.set('Location', `${pathname}${url.search}`);
      return new Response(null, { status: 308, headers });
    }
    return respond(renderDocument(renderedSite.template, renderedSite.pages[pathname], seo));
  }
  return respond(renderDocument(renderedSite.template, renderedSite.notFound, seo), 404);
}
