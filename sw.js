const CACHE_NAME = 'kham-du-v28-20-offline';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/favicon-32.png',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-1024.png',
  './assets/plate-m1.webp',
  './assets/plate-m2.webp',
  './assets/plate-m3.webp',
  './assets/plate-m4.webp',
  './assets/plate-m5.webp',
  './assets/ch-01.webp',
  './assets/ch-02.webp',
  './assets/ch-03.webp',
  './assets/ch-04.webp',
  './assets/ch-05.webp',
  './assets/ch-06.webp',
  './assets/ch-07.webp',
  './assets/ch-08.webp',
  './assets/ch-09.webp',
  './assets/ch-10.webp',
  './assets/ch-11.webp',
  './assets/ch-12.webp',
  './assets/ch-13.webp',
  './assets/ch-14.webp',
  './assets/ch-15.webp',
  './assets/ch-16.webp',
  './assets/ch-17.webp',
  './assets/ch-18.webp',
  './assets/ch-19.webp',
  './assets/ch-20.webp',
  './assets/ch-21.webp',
  './assets/tool-quaimenh.webp',
  './assets/tool-loban.webp',
  './assets/tool-tinhban.webp',
  './assets/tool-matbang.webp',
  './assets/tool-trachnhat.webp',
  './assets/tool-khaosat.webp',
  './assets/tab-plan.webp',
  './assets/tab-glossary.webp',
  './assets/vn-01.webp',
  './assets/vn-02.webp',
  './assets/vn-03.webp',
  './assets/vn-04.webp',
  './assets/vn-05.webp',
  './assets/vn-06.webp',
  './assets/vn-07.webp',
  './assets/vn-08.webp',
  './assets/vn-09.webp',
  './assets/vn-10.webp',
  './assets/vn-11.webp',
  './assets/vn-12.webp',
  './assets/gl-tang-phong.webp',
  './assets/gl-tu-linh.webp',
  './assets/gl-minh-duong.webp',
  './assets/gl-am-duong.webp',
  './assets/gl-ngu-hanh.webp',
  './assets/gl-la-kinh.webp',
  './assets/gl-huyen-quan.webp',
  './assets/gl-tai-vi.webp',
  './assets/gl-thong-thuy.webp',
  './assets/gl-phan-cung.webp',
  './assets/case-01.webp',
  './assets/case-02.webp',
  './assets/case-03.webp',
  './assets/case-04.webp',
  './assets/case-05.webp',
  './assets/case-06.webp',
  './assets/case-07.webp',
  './assets/case-08.webp',
  './assets/case-13.webp',
  './assets/case-14.webp',
  './assets/case-15.webp',
  './assets/case-16.webp',
  './assets/case-09.webp',
  './assets/case-10.webp',
  './assets/case-11.webp',
  './assets/case-12.webp',
  './assets/ld-xuyen-duong.webp',
  './assets/ld-lo-xung.webp',
  './assets/ld-minh-duong-toi.webp',
  './assets/ld-nang-on-tay.webp',
  './assets/ld-nha-ong-bi.webp',
  './assets/ld-wc-doi-cua.webp',
  './assets/ld-bep-xung.webp',
  './assets/ld-giuong-xa.webp',
  './assets/ld-guong-giuong.webp',
  './assets/ld-ban-tho-wc.webp',
  './assets/vb-elem.webp',
  './assets/vb-bagua.webp',
  './assets/vb-star.webp',
  './assets/hc-compare.webp',
  './assets/plan-w1.webp',
  './assets/plan-w2.webp',
  './assets/plan-w3.webp',
  './assets/plan-w4.webp',
  './assets/vq-01.webp',
  './assets/vq-02.webp',
  './assets/vq-03.webp',
  './assets/vq-04.webp',
  './assets/vq-05.webp',
  './assets/vq-06.webp',
  './assets/diag-01-tang-phong.webp',
  './assets/diag-02-dong-tay-tu-trach.webp',
  './assets/diag-03-lac-thu.webp',
  './assets/diag-04-phan-kim.webp',
  './assets/diag-05-tu-linh-nha-pho.webp',
  './assets/diag-06-ba-tang-minh-duong.webp',
  './assets/diag-07-hinh-sat-do-thi.webp',
  './assets/diag-08-mon-chu-tao.webp',
  './assets/diag-09-nha-huong-nam-v9.webp',
  './assets/diag-10-thanh-mon-thai-tue.webp',
  './assets/diag-11-bep-ngu-guong.webp',
  './assets/diag-12-huong-chung-cu.webp',
  './assets/diag-13-ban-tho-kien-truc.webp',
  './assets/diag-14-minh-tai-vi.webp',
  './assets/diag-15-lo-ban.webp',
  './assets/diag-16-gieng-troi-pccc.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const isNav = e.request.mode === 'navigate' || e.request.url.endsWith('/index.html');
  if (isNav) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(e.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).catch(() => new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
