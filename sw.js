const VERSION = 'xys-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const AUDIO = ["./audio/t01.mp3", "./audio/t02.mp3", "./audio/t03.mp3", "./audio/t04.mp3", "./audio/t05.mp3", "./audio/t06.mp3", "./audio/t07.mp3", "./audio/t08.mp3", "./audio/t09.mp3", "./audio/t10.mp3", "./audio/t11.mp3", "./audio/t12.mp3", "./audio/t13.mp3", "./audio/t14.mp3", "./audio/t15.mp3", "./audio/t16.mp3", "./audio/t17.mp3", "./audio/t18.mp3", "./audio/t19.mp3", "./audio/t20.mp3", "./audio/t21.mp3", "./audio/t22.mp3", "./audio/t23.mp3", "./audio/t24.mp3", "./audio/t25.mp3", "./audio/t26.mp3", "./audio/t27.mp3", "./audio/t28.mp3", "./audio/t29.mp3", "./audio/t30.mp3"];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).catch(() => {}));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isDoc = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html') ||
                /\.html$/.test(url.pathname) || url.pathname.endsWith('/');
  if (isDoc) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      if (res && res.ok) caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(h => h || caches.match('./index.html'))));
    return;
  }
  if (/\.(mp3|png|webmanifest)$/.test(url.pathname)) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        const copy = res.clone();
        if (res && res.ok) caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
        return res;
      });
    }));
  }
});
