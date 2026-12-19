/// <reference lib="webworker" />
// Self-unregistering service worker to safely clean up the legacy CRA "version-1" SW cache.
// Compiled to public/serviceworker.js by `npm run build:sw` (classic script, no modules).

const sw = self as unknown as ServiceWorkerGlobalScope;

sw.addEventListener('install', () => {
  void sw.skipWaiting();
});

sw.addEventListener('activate', (event: ExtendableEvent) => {
  event.waitUntil(
    (async () => {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      } catch (_) {
        // Ignore cache cleanup errors
      }

      try {
        await sw.registration.unregister();
      } catch (_) {
        // Ignore unregister errors
      }

      try {
        const clients = await sw.clients.matchAll({ type: 'window' });
        clients.forEach((client) => {
          if ('navigate' in client) {
            void (client as WindowClient).navigate(client.url);
          }
        });
      } catch (_) {
        // Ignore client refresh errors
      }
    })()
  );
});
