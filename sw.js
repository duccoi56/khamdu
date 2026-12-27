const CACHE_NAME = 'kham-du-v28-27-offline';

// Tầng 1: Core Shell (~2 MB) — cài tức thì trong 1–2 giây, không lỗi trên mạng yếu
const CORE_ASSETS = [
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
  './assets/plate-m5.webp'
];

// Tầng 2: 140 tranh minh họa High-Res — tự lưu Cache-First khi xem & hỗ trợ tải sẵn theo lô
const IMAGE_ASSETS = [
  './assets/case-01.webp',
  './assets/case-02.webp',
  './assets/case-03.webp',
  './assets/case-04.webp',
  './assets/case-05.webp',
  './assets/case-06.webp',
  './assets/case-07.webp',
  './assets/case-08.webp',
  './assets/case-09.webp',
  './assets/case-10.webp',
  './assets/case-11.webp',
  './assets/case-12.webp',
  './assets/case-13.webp',
  './assets/case-14.webp',
  './assets/case-15.webp',
  './assets/case-16.webp',
  './assets/casediag-01-classic-thandai.webp',
  './assets/casediag-02-classic-loxung.webp',
  './assets/casediag-03-classic-ongkhoi.webp',
  './assets/casediag-04-classic-cauthang-dan.webp',
  './assets/casediag-05-apt-xuyenduong.webp',
  './assets/casediag-06-tube-stair.webp',
  './assets/casediag-07-west-heat.webp',
  './assets/casediag-08-phancung.webp',
  './assets/casediag-09-thophau.webp',
  './assets/casediag-10-office-23.webp',
  './assets/casediag-11-altar-wc.webp',
  './assets/casediag-12-kitchen-wc.webp',
  './assets/casediag-13-classic-buucuc.webp',
  './assets/casediag-14-classic-trinhtran.webp',
  './assets/casediag-15-classic-duongson.webp',
  './assets/casediag-16-classic-mytran.webp',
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
  './assets/diag-16-gieng-troi-pccc.webp',
  './assets/diag-17-hoa-giai-4-buoc.webp',
  './assets/diag-18-trach-nhat-3-lop.webp',
  './assets/diag-19-xem-nha-15-phut.webp',
  './assets/diag-20-hoc-thuat-vs-ngo-nhan.webp',
  './assets/diag-21-studio-18-25m2.webp',
  './assets/gl-am-duong.webp',
  './assets/gl-huyen-quan.webp',
  './assets/gl-la-kinh.webp',
  './assets/gl-minh-duong.webp',
  './assets/gl-ngu-hanh.webp',
  './assets/gl-phan-cung.webp',
  './assets/gl-tai-vi.webp',
  './assets/gl-tang-phong.webp',
  './assets/gl-thong-thuy.webp',
  './assets/gl-tu-linh.webp',
  './assets/hc-compare.webp',
  './assets/ld-ban-tho-wc.webp',
  './assets/ld-bep-xung.webp',
  './assets/ld-giuong-xa.webp',
  './assets/ld-guong-giuong.webp',
  './assets/ld-lo-xung.webp',
  './assets/ld-minh-duong-toi.webp',
  './assets/ld-nang-on-tay.webp',
  './assets/ld-nha-ong-bi.webp',
  './assets/ld-wc-doi-cua.webp',
  './assets/ld-xuyen-duong.webp',
  './assets/plan-w1.webp',
  './assets/plan-w2.webp',
  './assets/plan-w3.webp',
  './assets/plan-w4.webp',
  './assets/tab-glossary.webp',
  './assets/tab-plan.webp',
  './assets/tool-khaosat.webp',
  './assets/tool-loban.webp',
  './assets/tool-matbang.webp',
  './assets/tool-quaimenh.webp',
  './assets/tool-tinhban.webp',
  './assets/tool-trachnhat.webp',
  './assets/vb-bagua.webp',
  './assets/vb-elem.webp',
  './assets/vb-star.webp',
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
  './assets/vndiag-01-lo-xung.webp',
  './assets/vndiag-02-nha-ong-bi.webp',
  './assets/vndiag-03-huong-tay.webp',
  './assets/vndiag-04-huong-nam-v9.webp',
  './assets/vndiag-05-thap-hon-duong.webp',
  './assets/vndiag-06-tang-1-xe-dien.webp',
  './assets/vndiag-07-mien-bac-nom.webp',
  './assets/vndiag-08-cua-thang-may.webp',
  './assets/vndiag-09-cua-ban-cong.webp',
  './assets/vndiag-10-studio-nha-tro.webp',
  './assets/vndiag-11-ccmn-mot-thang.webp',
  './assets/vndiag-12-bep-wc-sat.webp',
  './assets/vq-01.webp',
  './assets/vq-02.webp',
  './assets/vq-03.webp',
  './assets/vq-04.webp',
  './assets/vq-05.webp',
  './assets/vq-06.webp'
];

const ALL_IMAGES = [...CORE_ASSETS.filter(a => a.endsWith('.webp')), ...IMAGE_ASSETS];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((c) => c.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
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
  const url = new URL(e.request.url);
  const isNav = e.request.mode === 'navigate' || url.pathname.endsWith('/index.html');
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
  // Cache-First kèm tự động lưu cache khi tải mới (Runtime Caching cho 140 ảnh tầng 2)
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request)
        .then((res) => {
          if (res && res.ok && url.origin === self.location.origin) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});

async function countCachedImages(cache) {
  let cached = 0;
  for (const asset of ALL_IMAGES) {
    const hit = await cache.match(asset);
    if (hit) cached++;
  }
  return cached;
}

self.addEventListener('message', (e) => {
  const data = e.data || {};
  const reply = (msg) => {
    if (e.source && e.source.postMessage) e.source.postMessage(msg);
  };
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'PREFETCH_STATUS') {
    e.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await countCachedImages(cache);
      reply({ type: 'PREFETCH_STATUS', cached, total: ALL_IMAGES.length });
    })());
  } else if (data.type === 'PREFETCH_ALL_IMAGES') {
    e.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      let done = 0;
      const missing = [];
      for (const asset of ALL_IMAGES) {
        if (await cache.match(asset)) done++;
        else missing.push(asset);
      }
      reply({ type: 'PREFETCH_PROGRESS', done, total: ALL_IMAGES.length });
      const BATCH = 6;
      for (let i = 0; i < missing.length; i += BATCH) {
        const chunk = missing.slice(i, i + BATCH);
        await Promise.allSettled(chunk.map(async (asset) => {
          const res = await fetch(asset, { cache: 'reload' });
          if (res && res.ok) {
            await cache.put(asset, res.clone());
            done++;
          }
        }));
        reply({ type: 'PREFETCH_PROGRESS', done, total: ALL_IMAGES.length });
      }
      reply({ type: 'PREFETCH_DONE', cached: done, total: ALL_IMAGES.length });
    })());
  }
});
