// Giúp app cài được và học được khi mất mạng. Đổi số phiên bản mỗi lần cập nhật app.
const N = 9, V = 'hason-' + N, JS = ['data.js', 'hason.js', 'lib/py.js', 'pics.js', 'lib/hanzi-writer.min.js', 'doc.js', 'config.js', 'account.js', 'app.js', 'pwa.js'].map(f => f + '?v=' + N); // số N phải trùng ?v= trong index.html
const CORE = ['./', 'index.html', ...JS, 'hs/0.webp', 'manifest.webmanifest', 'img/logo.png', 'img/logo-s.png', 'img/panda.png', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || u.pathname.startsWith('/api/') || (u.origin !== location.origin && !font)) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; });
  e.respondWith(e.request.mode === 'navigate' ? net().catch(() => caches.match('index.html')) : caches.match(e.request).then(r => r || net()));
});
