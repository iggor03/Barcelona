// Keeps the app and the saved map on the phone so it opens without signal.
// The map pictures live in their own box, which an update never empties.
const CACHE = 'barcelona-2', PICS = 'barcelona-map-1', KEEP = [CACHE, PICS, 'barcelona-audio'];
const CORE = ["./", "index.html", "leaflet.css", "leaflet.js", "places.js", "routes.js", "food.js", "info.js", "themes.js", "es.js", "de.js", "ru.js", "zh.js", "ca.js", "guide.js", "manifest.json", "icon.png"];
const MAPS = ["light-far01.webp", "light-far02.webp", "light-near01.webp", "light-near02.webp", "light-near03.webp", "light-near04.webp", "light-near05.webp", "light-near06.webp", "light-near07.webp", "light-near08.webp", "light-near09.webp", "light-near10.webp", "light-near11.webp", "light-near12.webp", "light-near13.webp", "light-near14.webp", "dark-far01.webp", "dark-far02.webp", "dark-near01.webp", "dark-near02.webp", "dark-near03.webp", "dark-near04.webp", "dark-near05.webp", "dark-near06.webp", "dark-near07.webp", "dark-near08.webp", "dark-near09.webp", "dark-near10.webp", "dark-near11.webp", "dark-near12.webp", "dark-near13.webp", "dark-near14.webp", "map-far01.webp", "map-far02.webp", "map-near01.webp", "map-near02.webp", "map-near03.webp", "map-near04.webp", "map-near05.webp", "map-near06.webp", "map-near07.webp", "map-near08.webp", "map-near09.webp", "map-near10.webp", "map-near11.webp", "map-near12.webp", "map-near13.webp", "map-near14.webp"];
const older = f => caches.match(f, { ignoreSearch: true });
const fill = async () => { const c = await caches.open(PICS); for (const f of MAPS) if (!await c.match(f)) try { const r = await older(f) || await fetch(f); if (r.ok) await c.put(f, r); } catch {} };
const core = async () => { const c = await caches.open(CACHE); await Promise.all(CORE.map(async f => { try { await c.add(new Request(f, { cache: 'reload' })); } catch { const r = await older(f); if (r) await c.put(f, r); } })); };
self.addEventListener('install', e => e.waitUntil(core().then(async () => { const c = await caches.open(PICS); for (const f of MAPS) { const r = await older(f); if (r && !await c.match(f)) await c.put(f, r); } }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('barcelona-') && !KEEP.includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fill()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.m4a')) return;
  const clean = u.origin + u.pathname;
  if (u.pathname.endsWith('.webp')) return e.respondWith(caches.open(PICS).then(async c => { const had = await c.match(clean); if (had) return had; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(clean, r.clone())); return r; }));
  // the newest version when the network answers, the saved one when it is slow or gone
  const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(clean, copy))); } return r; });
  e.respondWith(older(clean).then(had => had ? Promise.race([net.catch(() => had), new Promise(ok => setTimeout(() => ok(had), 5000))]) : net));
});
