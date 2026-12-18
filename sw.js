// Offline support.
// The app page itself is loaded network-first (revalidated with the server, so a new
// version shows up on the next start), falling back to the saved copy when offline or
// when the network is too slow. Icons and the manifest come from the cache.
const C = "schachraetsel-v3";
const F = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"];
const PAGE = new URL("./", self.registration.scope).href;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(C)
    .then(c => Promise.all(F.map(u => fetch(new Request(u, {cache: "reload"})).then(r => { if (r.ok) return c.put(u, r); }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});

function fresh(c) {
  // revalidate with the server (no stale HTTP cache) and store the whole body before returning
  return fetch(PAGE, {cache: "no-cache"}).then(r => {
    if (!r.ok) throw new Error(r.status);
    return c.put(PAGE, r.clone()).then(() => r);
  });
}

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const isPage = req.mode === "navigate" || url.href === PAGE || url.pathname.endsWith("/index.html");
  if (isPage) {
    e.respondWith(caches.open(C).then(c => {
      const net = fresh(c);
      e.waitUntil(net.catch(() => {}));  // keep going in the background if we answer from the cache
      const slow = new Promise(res => setTimeout(res, 6000)).then(() => c.match(PAGE));
      return Promise.race([net.catch(() => c.match(PAGE)), slow.then(r => r || net)])
        .then(r => r || net);
    }));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req)));
});

self.addEventListener("message", e => {
  if (e.data === "update") e.waitUntil(caches.open(C).then(fresh).then(() => self.registration.update()).catch(() => {}));
});
