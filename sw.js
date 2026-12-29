// Keeps the app and the saved map on the phone so it opens without signal.
// The map pictures live in their own box, which an update never empties.
const CACHE = 'barcelona-3', PICS = 'barcelona-map-2', KEEP = [CACHE, PICS, 'barcelona-audio'];
const CORE = ["./", "index.html", "leaflet.css", "leaflet.js", "places.js", "routes.js", "food.js", "info.js", "themes.js", "es.js", "de.js", "ru.js", "zh.js", "ca.js", "guide.js", "manifest.json", "icon.png"];
const MAPS = ["plain-far01.webp", "plain-far02.webp", "plain-near01.webp", "plain-near02.webp", "plain-near03.webp", "plain-near04.webp", "plain-near05.webp", "plain-near06.webp", "plain-near07.webp", "plain-near08.webp", "plain-near09.webp", "plain-near10.webp", "plain-near11.webp", "plain-near12.webp", "plain-near13.webp", "plain-near14.webp", "night-far01.webp", "night-far02.webp", "night-near01.webp", "night-near02.webp", "night-near03.webp", "night-near04.webp", "night-near05.webp", "night-near06.webp", "night-near07.webp", "night-near08.webp", "night-near09.webp", "night-near10.webp", "night-near11.webp", "night-near12.webp", "night-near13.webp", "night-near14.webp", "map-far01.webp", "map-far02.webp", "map-near01.webp", "map-near02.webp", "map-near03.webp", "map-near04.webp", "map-near05.webp", "map-near06.webp", "map-near07.webp", "map-near08.webp", "map-near09.webp", "map-near10.webp", "map-near11.webp", "map-near12.webp", "map-near13.webp", "map-near14.webp"];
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
