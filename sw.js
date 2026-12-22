// Сгенерировано tools/build-single.mjs. Кэш сначала: игра открывается без сети.
// Установка: страница, иконки и баннеры. Картинки карточек грузит игра (js/assets.js), здесь они
// попадают в кэш при первой загрузке.
const CORE = 'memo-core-504223c26e';
const IMAGES = 'memo-img-cbbaa959dc';
const CORE_FILES = ["./","index.html","manifest.webmanifest","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","assets/rules/about.webp","assets/rules/scoring.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE).then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith('memo-') && k !== CORE && k !== IMAGES)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && (url.pathname.includes('/assets/things/') || url.pathname.includes('/assets/faces/'))) {
        const copy = res.clone();
        caches.open(IMAGES).then((cache) => cache.put(req, copy));
      }
      return res;
    }))
  );
});
