/* Photon IBA Writing service worker. Bump VERSION on every release so phones get the update.
   Only caches that start with PREFIX are cleaned up. */
const PREFIX = 'photon-iba-writing-';
const VERSION = PREFIX + 'v0.1.0';
const SHELL = ["./", "index.html", "manifest.webmanifest", "favicon-64.png", "icon-192.png", "author-wall-600.jpg", "author-wall-1200.jpg", "author-bw-540.jpg", "author-bw-1080.jpg", "newsreader-400.woff2", "newsreader-400-italic.woff2", "newsreader-600.woff2", "fraunces-600.woff2", "fraunces-700.woff2", "fraunces-500-italic.woff2", "sora-500.woff2", "sora-600.woff2", "sora-700.woff2", "caveat-600.woff2", "hind-siliguri-400.woff2", "hind-siliguri-600.woff2", "d-answers.js", "d-guide.js", "d-prompts.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })));
});
