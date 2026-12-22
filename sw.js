// CD Log offline helper. The page and the log always come from the network first (so updates arrive by themselves),
// with the last good copy used when the network is down. Covers are kept on the phone and refreshed in the background.
const V = new URL(location.href).searchParams.get("v") || "0";
const PAGE = "cdlog-page-" + V, COVERS = "cdlog-covers";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(PAGE).then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png"]).catch(() => {}))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("cdlog-page-") && k !== PAGE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const IMG = /mzstatic\.com|wikimedia\.org|wikipedia\.org|coverartarchive|\/covers\//;
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (r.destination === "image" || IMG.test(u.href) && !u.pathname.endsWith("/api.php")) {   // covers: from the phone at once, refreshed quietly
    e.respondWith(caches.open(COVERS).then(async (c) => {
      const hit = await c.match(r, { ignoreSearch: false });
      const net = fetch(r).then((res) => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()).catch(() => {}); return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (u.origin === location.origin) {   // the page, plays.json, arrivals.json: network first, last good copy offline
    e.respondWith(fetch(r).then((res) => { if (res.ok) { const k = new Request(u.origin + u.pathname), cp = res.clone(); caches.open(PAGE).then((c) => c.put(k, cp)); } return res; })
      .catch(() => caches.match(new Request(u.origin + u.pathname)).then((m) => m || caches.match("./index.html"))));
  }
});
