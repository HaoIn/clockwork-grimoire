// Offline-first Service Worker for Clockwork Grimoire
const CACHE_NAME = 'clockwork-grimoire-v2';
const APP_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './data/botc-data.js',
  './data/scripts.js',
  './js/utils.js',
  './js/state.js',
  './js/engine.js',
  './js/grimoire.js',
  './js/panels.js',
  './js/companion.js',
  './js/modals.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache-first for official role icons (fast offline play on iPad!)
  if (url.hostname === 'release.botc.app' || url.hostname.includes('fonts.g')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
            return res;
          }).catch(() => cached || Response.error());
        })
      )
    );
    return;
  }

  // Stale-while-revalidate for same-origin app assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const network = fetch(req).then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          }).catch(() => cached);
          return cached || network;
        })
      )
    );
  }
});
