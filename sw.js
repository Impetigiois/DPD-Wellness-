/* Network-first so config.js edits reach officers; cache is the offline fallback.
   Bump VERSION when you add or rename files. */
const VERSION = "leow-v6";
const ASSETS = ["./", "index.html", "styles.css", "config.js", "roster.enc.json", "messages.js", "app.js", "manifest.json",
  "tab-support.png","tab-credit.png","tab-training.png","tab-community.png","tab-toolkit.png", "logo.png", "logo-sm.png", "tab-home.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  /* Only delete this app's old caches: other sites can share a github.io origin. */
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("leow-") && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fetch(req, { cache: "no-cache" });
      if (res.ok) await cache.put(req, res.clone());
      return res;
    } catch {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") return cache.match("index.html");
      return Response.error();
    }
  })());
});
