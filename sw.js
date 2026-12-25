/* Waddesdon Science Flashcards: works offline, and picks up edits by itself.
   It asks the internet for the newest copy first, and uses the saved copy if there is no quick answer. */
const CACHE = 'wadd-cards-8';
const FILES = ['./', 'questions.js', 'diagrams.js', 'whatsnew.json', 'manifest.webmanifest', 'hero.webp', 'icon-32.png', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'icon-maskable-192.png', 'icon-maskable-512.png', 'Poppins-600.woff2', 'Poppins-700.woff2', 'OpenSans-400.woff2', 'OpenSans-700.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
/* only tidy up this app's own caches: the revision app shares the same web address */
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('wadd-cards-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (new URL(r.url).searchParams.has('fresh')) return;   // an update check goes straight to the internet
  const key = r.mode === 'navigate' ? './' : r.url.split('?')[0];   // one saved copy per file
  const saved = caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true }));
  const fresh = fetch(r.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(saved.then(s => !s ? fresh : Promise.race([
    fresh.then(res => res.ok ? res : s).catch(() => s),
    new Promise(done => setTimeout(() => done(s), 2500))
  ])));
});
