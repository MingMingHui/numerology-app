/**
 * service-worker.js
 * Minimal offline cache-first service worker for the app shell.
 * Third-party CDN assets are left to the network so they stay up to date.
 */
const CACHE_NAME = 'numerolume-v2'; // bumped so returning visitors receive the localized app shell
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './i18n.js',
  './locales/en.js',
  './locales/ms.js',
  './locales/zh-CN.js',
  './locales/zh-TW.js',
  './locales/ja.js',
  './numerology.js',
  './pyramid.js',
  './report.js',
  './excel.js',
  './script.js',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // let CDN requests pass through normally

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => cached);
    })
  );
});
