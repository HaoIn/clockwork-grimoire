// Offline-first Service Worker (single-file bundle)
const CACHE_NAME = 'clockwork-grimoire-single-v1';
const APP_ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(APP_ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.hostname === 'release.botc.app' || url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(CACHE_NAME).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res && (res.ok || res.type === 'opaque')) c.put(e.request, res.clone()); return res; }).catch(() => hit || Response.error()))));
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(caches.open(CACHE_NAME).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res && res.ok) c.put(e.request, res.clone()); return res; }).catch(() => hit))));
  }
});