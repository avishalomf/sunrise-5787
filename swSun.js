const CACHE = 'sunrise-pwa-cache-v2';
const BASE = '/sunrise-5787';
const FILES = [
  BASE+'/',
  BASE+'/index.html',
  BASE+'/style.css',
  BASE+'/manifest Sun.json',
  BASE+'/iconSun87.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(response => {
      return caches.open(CACHE).then(cache => {
        cache.put(e.request, response.clone());
        return response;
      });
    }).catch(() => {
      return caches.match(e.request, { ignoreSearch: true });
    })
  );
});
