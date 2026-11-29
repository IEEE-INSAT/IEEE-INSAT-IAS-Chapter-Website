// Self-unregistering service worker to safely clean up the legacy CRA "version-1" SW cache.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      } catch (_) {
        // Ignore cache cleanup errors
      }

      try {
        await self.registration.unregister();
      } catch (_) {
        // Ignore unregister errors
      }

      try {
        const clients = await self.clients.matchAll({ type: 'window' });
        clients.forEach((client) => {
          if ('navigate' in client) {
            client.navigate(client.url);
          }
        });
      } catch (_) {
        // Ignore client refresh errors
      }
    })()
  );
});
