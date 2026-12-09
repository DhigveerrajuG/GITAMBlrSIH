// SIH 2027 GITAM Bengaluru Service Worker (Offline Resilience & Caching)
const CACHE_NAME = 'sih2027-gitam-v14';
const CACHE_NAME = 'sih2027-gitam-v12';
const CACHE_NAME = 'sih2027-gitam-v11';
const CACHE_NAME = 'sih2027-gitam-v5';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/theme.css',
  './css/layout.css',
  './css/components.css',
  './css/competition.css',
  './js/config.js',
  './js/ui-fx.js',
  './images/sih_logo_transparent.png',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Dynamic APIs & SSE stream always bypass cache
  if (url.pathname.includes('/api/')) {
    return;
  }

  // Stale-While-Revalidate caching strategy
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });

      return cachedResponse || fetchPromise;
    })
  );
});
