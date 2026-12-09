// Offline helper for AI Scale Analyser (flat GitHub version).
// Online: always loads the newest files from the web. Offline: uses the last saved copy.
const CACHE = "ai-scale-flat-v2";
const FILES = ["./", "index.html", "app.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // remove every older saved copy, including those from earlier uploads
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.headers.has("range") || /\.(mp4|pdf|docx|zip)$/i.test(u.pathname)) return; // videos and downloads always straight from the web
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || (e.request.mode === "navigate" ? caches.match("app.html") : Response.error()))));
});
