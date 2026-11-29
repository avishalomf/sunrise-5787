/* v78.69 */
// שאר קוד ה-Service Worker הקיים שלך...

const CACHE = 'sunrise-v78.54';
const BASE = '/sunrise-5786';
const FILES = [
  BASE+'/', 
  BASE+'/index.html', 
  BASE+'/manifest Sun.json', 
  BASE+'/iconSun87.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Handle skip waiting message
self.addEventListener('message', e => {
  if(e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match(BASE+'/index.html')))
  );
});
