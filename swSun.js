const CACHE = 'sunrise-pwa-cache-v1';
const BASE = '/sunrise-5787';
const FILES = [
  BASE+'/',
  BASE+'/index.html',
  BASE+'/manifest Sun.json',
  BASE+'/iconSun87.svg'
];

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(response => {
      return caches.open(CACHE).then(cache => {
        cache.put(e.request, response.clone());
        return response;
      });
    }).catch(() => {
      return caches.match(e.request);
    })
  );
});
