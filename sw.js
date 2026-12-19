/* Word Sprouts PWA service worker. Bump this name when the offline shell changes. */
const CACHE_NAME = 'word-sprouts-v19';
const scopedUrl = (path) => new URL(path, self.registration.scope).toString();
const APP_SHELL = [
  scopedUrl('./'),
  scopedUrl('assets/index-CqBTKNAn.js?v=19'),
  scopedUrl('assets/daily.js'),
  scopedUrl('assets/course.js'),
  scopedUrl('assets/progress.js'),
  scopedUrl('assets/index-CSSTOOWh.css'),
  scopedUrl('offline.html'),
  scopedUrl('manifest.webmanifest'),
  scopedUrl('favicon.svg'),
  scopedUrl('table.png'),
  scopedUrl('icons/icon-96.png'),
  scopedUrl('icons/icon-192.png'),
  scopedUrl('icons/icon-512.png'),
  scopedUrl('icons/apple-touch-icon.png')
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('word-sprouts-v') && key !== CACHE_NAME).map((key) => caches.delete(key)))),
      self.clients.claim()
    ])
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(scopedUrl('./'), copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(scopedUrl('./'))) || caches.match(scopedUrl('offline.html')))
    );
    return;
  }

  // App code must be network-first so a phone never keeps running a stale
  // install/microphone fix. Cached code remains available when offline.
  if (['style', 'script'].includes(request.destination)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  if (['font', 'image'].includes(request.destination)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
        return cached || network;
      })
    );
  }
});
