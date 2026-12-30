'use strict';

const CACHE_NAME = 'world-passport-v1.1';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icon.svg',
  './data-i18n.js',
  './data-phrases.js',
  './data-regions.js',
  './app-core.js',
  './app-modals.js',
  './app-features.js',
  './app-v5.js',
  './app-v11.js'
];

const EXTERNAL_CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js',
  'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js',
  'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache local shell reliably
    await cache.addAll(APP_SHELL_ASSETS);
    // Best-effort pre-cache external CDN libraries & world-atlas map data
    await Promise.allSettled(
      EXTERNAL_CDN_ASSETS.map(async (url) => {
        const res = await fetch(url, { mode: 'cors' });
        if (res && res.ok) {
          await cache.put(url, res.clone());
        }
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache live translation requests (privacy)
  if (url.hostname.includes('mymemory.translated.net')) {
    return;
  }

  // Same-origin shell & JS/CSS: stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req, { ignoreSearch: true });
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })());
    return;
  }

  // External CDN (d3, topojson, world-atlas): cache-first with background refresh
  if (
    url.hostname === 'cdn.jsdelivr.net' &&
    (url.pathname.includes('d3') ||
      url.pathname.includes('topojson-client') ||
      url.pathname.includes('world-atlas'))
  ) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) {
        fetch(req)
          .then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
          })
          .catch(() => {});
        return cached;
      }
      try {
        const res = await fetch(req, { mode: 'cors' });
        if (res && res.ok) await cache.put(req, res.clone());
        return res;
      } catch (e) {
        return new Response('', { status: 503, statusText: 'Offline' });
      }
    })());
  }
});
