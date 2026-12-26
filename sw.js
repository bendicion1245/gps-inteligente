const C = 'gps-0.2.1';
const APP = ['./', 'manifest.json', 'icon-192.png', 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js', 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(APP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n))))));
// Solo la app queda en caché; rutas, búsqueda y mapas siempre van a la red.
self.addEventListener('fetch', e => {
  if (APP.some(u => new URL(u, self.location).href === e.request.url)) e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
