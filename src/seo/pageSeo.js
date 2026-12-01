import { siteContent } from '../content/siteContent.js';
import { PRIMARY_ORIGIN, findSeoRoute, isProductionHost, normalizePath } from '../content/seoContent.js';

export function getPageSeo(pathname, { hostname = '', forceReview = false, search = '' } = {}) {
  const path = normalizePath(pathname);
  const route = findSeoRoute(path);
  const production = !forceReview && isProductionHost(hostname);
  const indexable = Boolean(production && route?.indexable && !new URLSearchParams(search).has('preview'));
  const canonical = route ? `${PRIMARY_ORIGIN}${route.path === '/' ? '/' : route.path}` : null;
  const title = route?.title ?? 'Page Not Found | Bozarha Behavioral Health';
  const description = route?.description ?? 'This page is not available. Return to Bozarha Behavioral Health or contact the practice for help.';
  const { practice, contact, provider } = siteContent;
  const schema = route ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': `${PRIMARY_ORIGIN}/#practice`,
        name: practice.name,
        url: `${PRIMARY_ORIGIN}/`,
        logo: `${PRIMARY_ORIGIN}/bozarha-logo.svg`,
        telephone: contact.phoneHref.replace('tel:', ''),
        faxNumber: `+1${contact.fax.replace(/\D/g, '')}`,
        email: contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${practice.address.street}, ${practice.address.unit}`,
          addressLocality: practice.address.city,
          addressRegion: practice.address.region,
          postalCode: practice.address.postalCode,
          addressCountry: 'US',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: contact.opens,
          closes: contact.closes,
        },
        employee: { '@id': `${PRIMARY_ORIGIN}/#provider` },
      },
      {
        '@type': 'Person',
        '@id': `${PRIMARY_ORIGIN}/#provider`,
        name: provider.name,
        honorificSuffix: provider.credentials,
        jobTitle: provider.title,
        url: `${PRIMARY_ORIGIN}/about`,
        worksFor: { '@id': `${PRIMARY_ORIGIN}/#practice` },
      },
      {
        '@type': 'WebSite',
        '@id': `${PRIMARY_ORIGIN}/#website`,
        name: 'Bozarha Behavioral Health',
        url: `${PRIMARY_ORIGIN}/`,
        publisher: { '@id': `${PRIMARY_ORIGIN}/#practice` },
      },
      {
        '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        isPartOf: { '@id': `${PRIMARY_ORIGIN}/#website` },
        about: { '@id': `${PRIMARY_ORIGIN}/#practice` },
      },
    ],
  } : null;
  return { path, route, production, indexable, canonical, title, description, robots: indexable ? 'index,follow' : 'noindex,nofollow', image: `${PRIMARY_ORIGIN}/og-cover.jpg`, schema };
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function renderSeoHead(seo) {
  const meta = (attribute, name, value) => `<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`;
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.robots),
    ...(seo.canonical ? [`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`] : []),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Bozarha Behavioral Health'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    ...(seo.canonical ? [meta('property', 'og:url', seo.canonical)] : []),
    meta('property', 'og:image', seo.image),
    meta('property', 'og:image:alt', 'Bozarha Behavioral Health'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', seo.image),
    ...(seo.schema ? [`<script id="practice-schema" type="application/ld+json">${safeJson(seo.schema)}</script>`] : []),
  ].join('\n    ');
}

export function renderDocument(template, body, seo) {
  const cleaned = template
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+[^>]*(?:name=["'](?:description|robots|twitter:[^"']*)["']|property=["']og:[^"']*["'])[^>]*>/gi, '')
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(/<script\s+[^>]*id=["']practice-schema["'][^>]*>[\s\S]*?<\/script>/gi, '');
  return cleaned.replace('</head>', `${renderSeoHead(seo)}\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/div>(?=\s*(?:<script|<\/body>))/, `<div id="root">${body}</div>`)
    .replace(/<html([^>]*)>/i, (_, attributes) => `<html${attributes.replace(/\sdata-review="[^"]*"/i, '')} data-review="${!seo.production}">`);
}
