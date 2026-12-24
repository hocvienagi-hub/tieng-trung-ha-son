// Giúp app cài được và học được khi mất mạng. Đổi số phiên bản mỗi lần cập nhật app.
const V = 'hason-7', CORE = ["./", "index.html", "app.js", "doc.js", "data.js", "hason.js", "hs/0.webp", "pics.js", "manifest.webmanifest", "lib/py.js", "lib/hanzi-writer.min.js", "img/logo.png", "img/logo-s.png", "img/panda.png", "icons/icon-192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || u.pathname.startsWith('/api/') || (u.origin !== location.origin && !font)) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; });
  e.respondWith(e.request.mode === 'navigate' ? net().catch(() => caches.match('index.html')) : caches.match(e.request).then(r => r || net()));
});
