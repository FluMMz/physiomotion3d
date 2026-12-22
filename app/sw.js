/* PhysioMotion 3D – Offline-Speicher. Mit Netz immer aktuell, ohne Netz (oder bei hängender Verbindung) aus dem Speicher.
   Der Name des Speichers bleibt fest; offline.js füllt ihn anhand der Prüfsummen in offline.json und räumt alte Dateien weg. */
const C = 'pm3d';
const CORE = ['./', 'index.html', 'vorgaenge.js', 'offline.js', 'assets/three.min.js', 'assets/fonts.css', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && /^pm3d/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
let lahm = 0;
const find = (r) => caches.open(C).then(c => c.match(r, { ignoreSearch: true }));
const keep = (r, res) => { if (res.ok && res.status === 200 && !res.redirected) { const cp = res.clone(); caches.open(C).then(c => c.put(r.url.split('?')[0], cp)).catch(() => {}); } return res; };
const part = async (res, h) => { const b = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(h) || [], n = b.byteLength, a = m[1] ? +m[1] : Math.max(0, n - (+m[2] || n)), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': 'bytes ' + a + '-' + z + '/' + n, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } }); };
const lost = () => new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0e141b;color:#e8eef4;font:16px/1.5 system-ui,sans-serif;text-align:center"><div style="padding:24px;max-width:34ch"><h1 style="font-size:22px">Gerade ohne Internet</h1><p>Diese Seite ist noch nicht auf dem Gerät gespeichert. Mit Internet kannst du auf der Startseite alles für offline laden.</p><p lang="en" style="color:#9fb0c0">This page is not stored on your device yet. Once online, you can download everything from the home page.</p><p><a href="./" style="color:#3fd6c1">Zur Startseite · Home</a></p></div>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (u.searchParams.has('off') || /\/offline\.json$/.test(u.pathname)) return;                     /* Downloads von offline.js gehen direkt ins Netz */
  const rg = r.headers.get('range'); if (rg) { e.respondWith(find(r.url).then(m => m ? part(m, rg) : fetch(r))); return; }   /* Video */
  const page = r.mode === 'navigate' || /\.html?$/.test(u.pathname) || u.pathname.endsWith('/') || (/\.js$/.test(u.pathname) && !/three\.min\.js$/.test(u.pathname));
  if (page) { e.respondWith((async () => { const m = await find(r.url), net = fetch(r).then(res => keep(r, res));
      if (!m) return net.catch(() => r.mode === 'navigate' ? lost() : Response.error());
      if (Date.now() < lahm) { net.catch(() => {}); return m; }
      return Promise.race([net.then(x => { lahm = 0; return x; }).catch(() => m), new Promise(ok => setTimeout(() => { lahm = Date.now() + 30000; ok(m); }, 3500))]); })()); return; }   /* nach 3,5 s ohne Antwort: gespeicherte Fassung, die nächsten 30 s gleich aus dem Speicher */
  e.respondWith(find(r.url).then(m => { const net = fetch(r).then(res => keep(r, res)); if (m) { net.catch(() => {}); return m; } return net; }));
});
