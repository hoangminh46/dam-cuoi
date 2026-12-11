const CACHE = 'dam-cuoi-shell-v41';
// Thêm/bớt file trong css/ hoặc js/ thì phải sửa danh sách này và tăng số phiên bản CACHE
const SHELL = ['./', './index.html', './manifest.json', './img/apple-touch-icon.png', './img/icon-192.png',
  './css/style.css',
  './js/01-tien-ich.js', './js/02-am-lich.js', './js/03-ket-noi.js', './js/04-du-lieu.js',
  './js/05-giao-dien.js', './js/06-hieu-ung.js', './js/07-ky-niem.js', './js/08-san-khau-hoa-tiet.js',
  './js/09-hop-thu.js', './js/10-form.js', './js/11-pwa.js', './js/12-thiep-dem-nguoc.js', './js/13-su-kien.js', './js/14-tuong-tac.js', './js/15-xep-mam.js',
  './img/mascot/stage1.webp', './img/mascot/stage2.webp', './img/mascot/stage3.webp', './img/mascot/stage4.webp', './img/mascot/stage5.webp', './img/mascot/stage6.webp',
  './img/fx/petals.webp', './img/fx/butterfly.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))) // bỏ qua cache HTTP: không lưu nhầm bản cũ).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Thông báo đẩy Bé Hoa Hồng (gửi từ Cloudflare Worker)
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch {}
  e.waitUntil(self.registration.showNotification(m.title || 'Bé Hoa Hồng 🌹', {
    body: m.body || '', icon: './img/icon-192.png', tag: 'rose', renotify: true,
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list[0];
    if (c) { c.postMessage('open-rose'); return c.focus(); }
    return self.clients.openWindow('./#rose');
  }));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first: luôn lấy bản mới nhất khi có mạng, mất mạng thì dùng bản đã lưu
  e.respondWith(
    fetch(req, { cache: 'no-cache' }) // hỏi lại server mỗi lần, không dùng bản cũ trong cache HTTP
      .then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          // waitUntil: iOS hay tắt SW sớm, không chờ thì bản mới không kịp ghi vào cache
          e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
