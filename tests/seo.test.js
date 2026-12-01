import { PRIMARY_HOST, PRIMARY_ORIGIN, seoRoutes } from '../src/content/seoContent.js';
import { createSeoResponse } from '../src/seo/httpResponse.js';
import { escapeHtml, getPageSeo } from '../src/seo/pageSeo.js';
import { createWorker } from '../worker/index.js';

const fixture = {
  template: '<!doctype html><html lang="en"><head><title>Old title</title><meta name="robots" content="noindex,nofollow" /><meta name="description" content="Old description" /><script type="module" src="/assets/app.js"></script></head><body><div id="root"></div></body></html>',
  pages: Object.fromEntries(seoRoutes.map((route) => [route.path, `<main><h1>${escapeHtml(route.title)}</h1><p>Visible practice content.</p></main>`])),
  notFound: '<main><h1>Page not found</h1><a href="/">Home</a></main>',
};
const request = (path, host = PRIMARY_HOST, method = 'GET') => new Request(`https://${host}${path}`, { method });

test('every catalog route has unique metadata and a production canonical in the initial response', async () => {
  expect(new Set(seoRoutes.map((route) => route.path)).size).toBe(seoRoutes.length);
  expect(new Set(seoRoutes.map((route) => route.title)).size).toBe(seoRoutes.length);
  expect(new Set(seoRoutes.map((route) => route.description)).size).toBe(seoRoutes.length);
  for (const route of seoRoutes) {
    const response = createSeoResponse(request(route.path), fixture);
    const html = await response.text();
    expect(response.status).toBe(200);
    expect(html).toContain(`<title>${escapeHtml(route.title)}</title>`);
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/name="robots"/g)).toHaveLength(1);
    expect(html).toContain(`rel="canonical" href="${PRIMARY_ORIGIN}${route.path}"`);
    expect(html).toContain('Visible practice content.');
    expect(html).toContain(`${PRIMARY_ORIGIN}/og-cover.jpg`);
    expect(response.headers.get('x-robots-tag')).toBe(route.indexable ? 'index, follow' : 'noindex, nofollow');
  }
});

test('review hosts and forced-private Sites responses stay noindex in headers and initial HTML', async () => {
  for (const host of ['ozarha-behavioral-health.vercel.app', 'preview.vercel.app', 'private.openai.site', 'localhost']) {
    const response = createSeoResponse(request('/about', host), fixture);
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
    expect(await response.text()).toContain('name="robots" content="noindex,nofollow"');
  }
  const worker = createWorker(fixture);
  const response = await worker.fetch(request('/about'), { ASSETS: { fetch() { throw new Error('HTML must use rendered route data.'); } } });
  expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  expect(await response.text()).toContain('data-review="true"');
});

test('production discovery files use canonical URLs while review discovery remains blocked', async () => {
  const productionRobots = createSeoResponse(request('/robots.txt'), fixture);
  expect(productionRobots.headers.get('content-type')).toContain('text/plain');
  expect(await productionRobots.text()).toBe(`User-agent: *\nAllow: /\nSitemap: ${PRIMARY_ORIGIN}/sitemap.xml\n`);
  const sitemap = createSeoResponse(request('/sitemap.xml'), fixture);
  expect(sitemap.status).toBe(200);
  expect(sitemap.headers.get('content-type')).toContain('application/xml');
  const xml = await sitemap.text();
  expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])).toEqual(seoRoutes.filter((route) => route.indexable).map((route) => `${PRIMARY_ORIGIN}${route.path}`));
  expect(xml).not.toMatch(/vercel\.app|request-appointment|notice-of-privacy-practices|lastmod/);
  const reviewRobots = createSeoResponse(request('/robots.txt', 'preview.vercel.app'), fixture);
  expect(await reviewRobots.text()).toBe('User-agent: *\nDisallow: /\n');
  expect(createSeoResponse(request('/sitemap.xml', 'preview.vercel.app'), fixture).status).toBe(404);
});

test('missing pages and unknown resource slugs return true noindex 404s', async () => {
  for (const path of ['/not-a-real-page', '/resources/missing-article']) {
    const response = createSeoResponse(request(path), fixture);
    expect(response.status).toBe(404);
    const html = await response.text();
    expect(html).toContain('<h1>Page not found</h1>');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('application/ld+json');
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  }
});

test('appointment aliases, apex hosts and trailing slashes redirect permanently without losing queries', () => {
  const alias = createSeoResponse(request('/request-appointment?source=footer'), fixture);
  expect(alias.status).toBe(308);
  expect(alias.headers.get('location')).toBe('/schedule-appointment?source=footer');
  const apex = createSeoResponse(request('/request-appointment?source=footer', 'bozarhabehavioralhealth.com'), fixture);
  expect(apex.status).toBe(308);
  expect(apex.headers.get('location')).toBe(`${PRIMARY_ORIGIN}/schedule-appointment?source=footer`);
  const slash = createSeoResponse(request('/about/'), fixture);
  expect(slash.status).toBe(308);
  expect(slash.headers.get('location')).toBe('/about');
});

test('unapproved clinical notice and preview states remain noindex on production', () => {
  expect(getPageSeo('/notice-of-privacy-practices', { hostname: PRIMARY_HOST }).indexable).toBe(false);
  expect(getPageSeo('/schedule-appointment', { hostname: PRIMARY_HOST, search: '?preview=failure' }).indexable).toBe(false);
});

test('practice schema has confirmed NAP and weekday hours, and represents the nurse practitioner as a Person', () => {
  const { schema } = getPageSeo('/about', { hostname: PRIMARY_HOST });
  const practice = schema['@graph'].find((entity) => entity['@type'] === 'MedicalClinic');
  const provider = schema['@graph'].find((entity) => entity['@type'] === 'Person');
  expect(practice.address).toMatchObject({ streetAddress: '1300 Mercantile Lane, Suite 129-22', addressLocality: 'Largo', addressRegion: 'MD', postalCode: '20774', addressCountry: 'US' });
  expect(practice.telephone).toBe('+12409027831');
  expect(practice.openingHoursSpecification).toMatchObject({ dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' });
  expect(provider.name).toBe('Dr. Josephine Aruvie');
  expect(provider.jobTitle).toContain('Nurse Practitioner');
  expect(JSON.stringify(schema)).not.toMatch(/"Physician"|aggregateRating|reviewCount|priceRange|license|\[Business hours\]/);
});

test('HEAD responses have no body and missing assets are left to the asset server', async () => {
  const response = createSeoResponse(request('/about', PRIMARY_HOST, 'HEAD'), fixture);
  expect(response.status).toBe(200);
  expect(await response.text()).toBe('');
  expect(createSeoResponse(request('/assets/missing.js'), fixture)).toBeNull();
  expect(createSeoResponse(request('/missing.xml'), fixture)).toBeNull();
  expect(createSeoResponse(request('/about', PRIMARY_HOST, 'POST'), fixture)).toBeNull();
});

test('CSP permits the map and motion styles while Vercel and private Sites apply the correct frame policy', async () => {
  const response = createSeoResponse(request('/contact'), fixture);
  const csp = response.headers.get('content-security-policy');
  expect(csp).toContain("script-src 'self'");
  expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'|'unsafe-eval'/);
  expect(csp).toContain("style-src 'self' 'unsafe-inline'");
  expect(csp).toContain('frame-src https://www.google.com https://maps.google.com');
  expect(csp).toContain("frame-ancestors 'self'");
  expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN');
  const review = createSeoResponse(request('/contact'), fixture, { forceReview: true });
  expect(review.headers.get('content-security-policy')).not.toContain('frame-ancestors');
  expect(review.headers.get('x-frame-options')).toBeNull();
  const html = await review.text();
  expect(html).not.toMatch(/<script>(?!<)/);
});
