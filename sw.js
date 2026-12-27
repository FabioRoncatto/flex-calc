// A cada publicacao, mudar esta data e a do rodape do index.html.
const CACHE_NAME = "flex-calc-20261227-5";
const ASSETS = [
  "/flex-calc/",
  "/flex-calc/index.html",
  "/flex-calc/manifest.json"
];

self.addEventListener("install", (event) => {
  // Ativa a versao nova sem esperar todas as abas fecharem.
  self.skipWaiting();
  // "reload" baixa direto do site, ignorando a copia de ate 10 min do navegador.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(ASSETS.map((url) => new Request(url, { cache: "reload" })))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
