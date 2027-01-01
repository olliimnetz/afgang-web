// Service worker: a small helper the browser keeps beside the page. It stores a copy of the
// page's own files, so the app also opens without a connection. With a connection the newest
// files are always used, so updates arrive as before. Departures, map pictures and positions
// never pass through here or get stored here.
const CACHE = "afgang-v1";
const FILES = ["./", "lang.js", "line-colors.js", "leaflet.js", "leaflet.css", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { // remove copies left by older versions of this file
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("afgang-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // not our files: leave it to the browser
  const key = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const known = await cache.match(key);
    const fresh = fetch(e.request).then(async r => {
      if (known && r.ok && !r.redirected) await cache.put(key, r.clone());
      return r;
    });
    if (!known) return fresh;
    // weak signal: after 3 seconds the stored copy is used
    const slow = new Promise(res => setTimeout(res, 3000, known.clone()));
    e.waitUntil(fresh.catch(() => {}));
    return Promise.race([fresh.catch(() => known.clone()), slow]);
  })());
});
