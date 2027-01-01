// Hält die App ohne Internet lauffähig. Daten und Fotos liegen nicht hier, sondern in IndexedDB.
// Eine neue Version wartet, bis sie auf Knopfdruck freigegeben oder die App ganz geschlossen wurde.
const LAGER = 'kor-2fb0f3d199a4', DATEIEN = ["assets/dist-CcGvjObM.js","assets/index-BFZlF7ac.css","assets/index-DuWZEHVR.js","assets/rolldown-runtime-Dl_DZoUm.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(LAGER).then((c) => c.addAll(DATEIEN.map((f) => new Request(f, { cache: 'reload' })))),
));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('kor-') && n !== LAGER) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data === 'freigeben') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER);
    return (await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })) ?? fetch(e.request);
  })());
});
