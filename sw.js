
// sw.js - Service Worker amélioré
const CACHE_NAME = 'sunu-nata-v2';

const urlsToCache = [
  '/sdm8/',
  '/sdm8/index.html',
  '/sdm8/manifest.json',
  '/sdm8/style.css',
  '/sdm8/script.js'
];

// Installation
self.addEventListener('install', event => {
  self.skipWaiting(); // active directement

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch (offline support)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});

// Activation (nettoyage)
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});