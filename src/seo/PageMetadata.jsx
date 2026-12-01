import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageSeo, safeJson } from './pageSeo.js';

export function PageMetadata() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const seo = getPageSeo(pathname, { hostname: window.location.hostname, search, forceReview: document.documentElement.dataset.review === 'true' });
    document.title = seo.title;
    const meta = (attribute, key, value) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.appendChild(element); }
      element.setAttribute('content', value);
    };
    meta('name', 'description', seo.description);
    meta('name', 'robots', seo.robots);
    meta('property', 'og:type', 'website');
    meta('property', 'og:title', seo.title);
    meta('property', 'og:description', seo.description);
    meta('property', 'og:image', seo.image);
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', seo.title);
    meta('name', 'twitter:description', seo.description);
    meta('name', 'twitter:image', seo.image);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonical) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
      canonical.href = seo.canonical;
      meta('property', 'og:url', seo.canonical);
    } else {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
    let schema = document.getElementById('practice-schema');
    if (seo.schema) {
      if (!schema) { schema = document.createElement('script'); schema.id = 'practice-schema'; schema.type = 'application/ld+json'; document.head.appendChild(schema); }
      schema.textContent = safeJson(seo.schema);
    } else schema?.remove();
  }, [pathname, search]);
  return null;
}
