const CACHE = 'studytracko-v16';
const ASSETS = [
  './',
  './login.html',
  './app.html',
  './index.html',
  './style.css',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-maskable.svg',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  let reqUrl;
  try {
    reqUrl = new URL(e.request.url);
  } catch {
    return;
  }
  // Never intercept cross-origin or Firebase Auth proxy requests.
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.startsWith('/__/')) return;
  // Network first with offline cache fallback for same-origin app shell assets.
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
