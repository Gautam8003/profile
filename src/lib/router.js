import { SITE } from '../config/site.js';

export function parseRoute(urlLike) {
  const url = new URL(urlLike, window.location.origin);
  let pathname = url.pathname.replace(/\/+$/, '');
  if (!pathname) {
    pathname = '/';
  }
  return {
    pathname,
    searchParams: url.searchParams,
    hash: url.hash
  };
}

export function updateDocumentMeta({ title, description, path }) {
  const fullTitle = title
    ? `${title} — ${SITE.name}`
    : `${SITE.name} — ${SITE.headline}`;
  document.title = fullTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description || SITE.subline);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', fullTitle);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description || SITE.subline);

  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', fullTitle);

  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', description || SITE.subline);

  const base = SITE.siteUrl || window.location.origin;
  const canonicalUrl = `${base}${path === '/' ? '/' : path}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) {
    ogUrl.setAttribute('content', canonicalUrl);
  } else {
    const el = document.createElement('meta');
    el.setAttribute('property', 'og:url');
    el.setAttribute('content', canonicalUrl);
    document.head.appendChild(el);
  }
}

export function observeReveals(root) {
  const els = root.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '80px 0px 80px 0px' }
  );

  els.forEach((el) => observer.observe(el));

  window.setTimeout(() => {
    els.forEach((el) => el.classList.add('is-visible'));
  }, 900);
}
