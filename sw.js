// Service Worker (Stufe 4f): App offline starten. Eigene Dateien zuerst aus dem Netz (immer aktuell), bei fehlendem Netz
// aus dem Zwischenspeicher. Höhendaten, OpenStreetMap, Skitage und Vorschaubilder liegen ohnehin im Browser-Speicher.
const CACHE = 'ski-memories-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // fremde Server (Kacheln, Overpass) nicht anfassen
  e.respondWith(fetch(e.request)
    .then((antwort) => {
      if (antwort.ok && antwort.type === 'basic') { const kopie = antwort.clone(); caches.open(CACHE).then((c) => c.put(e.request, kopie)); }
      return antwort;
    })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r ?? caches.match('./'))));
});
