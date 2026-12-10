const CACHE_NAME = 'upf-online-v4';

self.addEventListener('install', (event) => {
  // Не кэшируем ничего при установке — избегаем ошибок 404
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Просто проксируем все запросы в сеть, без кэша
  // Это решает проблему с 404 на index.html
  event.respondWith(fetch(event.request));
});
