// Service worker : jeu jouable hors ligne.
// VERSION est remplacée par le SHA du commit lors du déploiement (voir .github/workflows/deploy.yml).
const VERSION = 'dev';
const CACHE = `sophisme-${VERSION}`;
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'js/main.js', 'js/ui.js', 'js/state.js', 'js/audio.js', 'js/cardview.js', 'js/portraits.js',
  'js/engine.js', 'js/ai.js', 'js/battle.js', 'js/shop.js', 'js/collection.js',
  'js/data/cards.js', 'js/data/topics.js', 'js/data/opponents.js', 'js/data/quotes.js', 'js/data/lines.js', 'js/help.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sophisme-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : undefined))),
  );
});
