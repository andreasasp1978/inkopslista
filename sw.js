const cachePrefix = `inkopslista-${self.registration.scope}-`;
const cacheName = `${cachePrefix}v15`;
const files = [
  "./index.html", "./style.css", "./app.js", "./app.webmanifest",
  "./icon-192.png", "./icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll(files.map((file) => new Request(new URL(file, self.registration.scope), {
      cache: "reload",
    })))));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const index = new URL("./index.html", self.registration.scope).href;
  const known = files.some((file) => new URL(file, self.registration.scope).href === request.url);
  const home = request.mode === "navigate" &&
    [self.registration.scope, index].includes(request.url.split("?")[0]);
  if (!known && !home) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(home ? index : request)) || fetch(request);
  })());
});
