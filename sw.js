'use strict';

const CACHE_NAME = 'world-passport-v1.2.1';

const APP_SHELL_ASSETS = [
  './index.html',
  './styles.css',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './data-i18n.js',
  './data-phrases.js',
  './data-phrases-ext.js',
  './data-phrases-travel.js',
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
    await cache.addAll(APP_SHELL_ASSETS.map(path => new Request(path, { cache: 'reload' })));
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
        .filter((k) => k.startsWith('world-passport-v') && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

const INDEX_URL = new URL('./index.html', self.registration.scope).href;
const SHELL_URLS = new Set(APP_SHELL_ASSETS.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const key = url.origin + url.pathname;
  const html = key === self.registration.scope || key === INDEX_URL;
  // Only handle the app shell and its pinned libraries. Never cache translations.
  if (!html && !SHELL_URLS.has(key) && !EXTERNAL_CDN_ASSETS.includes(req.url)) return;

  const cache = caches.open(CACHE_NAME);
  const cacheKey = html ? INDEX_URL : key;
  const cached = cache.then(c => c.match(cacheKey)).catch(() => undefined);
  const network = fetch(req, { cache: 'no-cache' });
  const update = network.then(res => {
    if (!res.ok) return;
    const copy = res.clone();
    return cache.then(c => c.put(cacheKey, copy))
      .catch(err => console.warn('Cache update failed', err));
  });
  // Keep the background write alive even when the cached asset wins.
  event.waitUntil(update.catch(() => undefined));

  const offline = () => new Response('Offline', { status: 503 });
  if (html) {
    event.respondWith(network.then(async res => {
      if (res.ok) return res;
      return (await cached) || res;
    }).catch(async () => (await cached) || offline()));
  } else {
    event.respondWith(cached.then(hit => hit || network).catch(offline));
  }
});
