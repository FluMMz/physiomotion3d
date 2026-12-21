/* PhysioMotion 3D – Offline-Speicher. Seiten und eigene Skripte: erst Netz (immer aktuell), ohne Netz aus dem Speicher.
   Dateien wie three.js, Schriften, Bilder: aus dem Speicher, im Hintergrund aktualisiert. */
const C = 'pm3d-v2';
const CORE = ['./', 'index.html', 'assets/three.min.js', 'assets/fonts.css', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin) return;
  const page = r.mode === 'navigate' || /\.html?$/.test(u.pathname) || u.pathname.endsWith('/') || (/\.js$/.test(u.pathname) && !/three\.min\.js$/.test(u.pathname));   /* eigene Daten-Skripte (Organe, ♀-Modell) immer aktuell */
  if (page) { e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html')))); return; }
  e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => m); return m || net; }));
});
