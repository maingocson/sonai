// SonAI: lưu sẵn giao diện để mở nhanh; luôn lấy bản mới khi có mạng.
const KHO = 'sonai-v2';
const TEP = ['./', 'index.html', 'icon.png', 'icon-180.png', 'manifest.webmanifest', 'huong-dan.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KHO).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;  // gọi AI: không đụng tới
  e.respondWith(fetch(e.request).then(r => { const b = r.clone(); caches.open(KHO).then(c => c.put(e.request, b)); return r; })
    .catch(() => caches.match(e.request)));
});
