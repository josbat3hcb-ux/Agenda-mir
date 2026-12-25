/* Agenda MIR: caché de la aplicación. NUNCA toca IndexedDB: tus datos no dependen de este archivo.
   Al publicar cambios, sube el número de VERSION. */
const VERSION = '1.0.0';
const PREFIX = 'agenda-mir-shell-';
const CACHE = PREFIX + VERSION;
const FILES = ['./', 'manifest.webmanifest', 'apple-touch-icon.png',
  'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Si falla un solo archivo, la versión anterior sigue en uso.
    await Promise.all(FILES.map(async file => {
      let res = await fetch(file, { cache: 'reload' });
      if (!res.ok) throw new Error('No se pudo descargar ' + file);
      if (res.redirected) res = new Response(await res.blob(), { headers: res.headers });
      await cache.put(file, res);
    }));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
  if (event.data === 'version' && event.ports[0]) event.ports[0].postMessage(VERSION);
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (req.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const isApp = req.mode === 'navigate' &&
    (url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html');
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(isApp ? './' : req, { ignoreSearch: true });
    return hit || fetch(req);
  })());
});
