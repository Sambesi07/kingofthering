// Hält die App ohne Internet lauffähig. Daten und Fotos liegen nicht hier, sondern in IndexedDB.
// Eine neue Version wartet, bis sie auf Knopfdruck freigegeben oder die App ganz geschlossen wurde.
const LAGER = 'kor-68bc9c24b5ab', DATEIEN = ["assets/dist-CcGvjObM.js","assets/index-DbILZriQ.js","assets/index-DjVzxZw3.css","assets/rolldown-runtime-Dl_DZoUm.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
const fuelle = async () => (await caches.open(LAGER)).addAll(DATEIEN.map((f) => new Request(f, { cache: 'reload' })));
self.addEventListener('install', (e) => e.waitUntil(fuelle()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // Fehlt etwas im eigenen Speicher, neu holen. Ohne Internet läuft die App trotzdem weiter.
  if ((await (await caches.open(LAGER)).keys()).length < DATEIEN.length) await fuelle().catch(() => {});
  // Kommt schon eine noch neuere Version, bleibt deren Speicher stehen. Sie räumt später selbst auf.
  if (!self.registration.installing && !self.registration.waiting) for (const n of await caches.keys()) if (n.startsWith('kor-') && n !== LAGER) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data === 'freigeben') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER);
    return (await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true, ignoreVary: true })) ?? fetch(e.request);
  })());
});
