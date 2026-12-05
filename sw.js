const cachePrefix = 'harf-o-seda-kamel-pwa-';
const cacheName = cachePrefix + 'v4';
const gamePage = new URL('./index.html', self.registration.scope).href;
const files = [gamePage, './manifest.webmanifest?v=4', './icon-192.png?v=4', './icon-512.png?v=4'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache:'no-cache'});
        if (response.ok) {
          const cache = await caches.open(cacheName);
          await cache.put(gamePage, response.clone());
        }
        return response;
      } catch {
        return await caches.match(gamePage) || Response.error();
      }
    })());
    return;
  }

  if (files.some(file => new URL(file, self.registration.scope).href === request.url)) {
    event.respondWith(caches.match(request).then(response => response || fetch(request)));
  }
});
