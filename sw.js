/* Old installed copies of the app: remove the old cache and service worker, then go to the new address. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
    try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { c.navigate('https://worksheet-kh.vercel.app/'); }); } catch (x) {}
  })());
});
self.addEventListener('fetch', function (e) { e.respondWith(Response.redirect('https://worksheet-kh.vercel.app/', 302)); });
