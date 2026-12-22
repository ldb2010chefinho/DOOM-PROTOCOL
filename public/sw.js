// Service worker: tenta a rede primeiro (conteúdo sempre novo) e usa a cópia salva quando não há internet.
const CACHE = 'protocol-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(request)
      .then((resposta) => {
        if (resposta.ok) {
          const copia = resposta.clone();
          caches.open(CACHE).then((c) => c.put(request, copia));
        }
        return resposta;
      })
      .catch(() => caches.match(request).then((salva) => salva ?? Response.error())),
  );
});
