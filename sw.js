// Çevrimdışı çalışma: önce internetten dene, olmazsa kayıtlı kopyayı ver.
const ONBELLEK = 'atolye-v10';
const DOSYALAR = ['./', './index.html', './manifest.webmanifest', './icon.svg?v=3', './icon-180.png?v=3', './icon-192.png?v=3', './icon-512.png?v=3'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== ONBELLEK).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const kopya = r.clone();
      caches.open(ONBELLEK).then(c => c.put(e.request, kopya));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
