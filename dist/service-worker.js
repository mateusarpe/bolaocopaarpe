// service-worker.js
// Estratégia: NETWORK-FIRST para tudo, exceto quando offline.
// Isso garante que toda vez que houver um novo deploy, o navegador
// SEMPRE busca a versão mais recente primeiro — nunca fica preso
// numa versão antiga em cache, mesmo trocando de nome de domínio.

const CACHE_NAME = "bolao-copa-2026-v2"; // mudar esse número a cada novo deploy relevante
const PRECACHE_URLS = [
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/.netlify/functions/") ||
    url.hostname.includes("supabase")
  ) {
    return;
  }

  // NETWORK-FIRST: sempre busca a versão mais recente da rede.
  // Só usa cache se estiver offline.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        return caches.match(event.request).then((cached) => cached || caches.match("/"));
      })
  );
});
