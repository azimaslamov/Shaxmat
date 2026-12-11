'use strict';
const VERSION = 'shaxmat-v4';
const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const SHELL = ['./', 'index.html', 'style.css?v=4', 'app.js?v=4', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION).then(c => Promise.all([
      // cache:'reload' — brauzerning eski nusxasini emas, serverdagi yangisini oladi
      ...SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})),
      fetch(new Request(THREE_URL, { mode: 'no-cors' })).then(r => c.put(THREE_URL, r)).catch(() => {})
    ])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.href === THREE_URL) {
    e.respondWith(caches.match(THREE_URL).then(hit => hit || fetch(req)));
    return;
  }
  if (url.origin !== location.origin) return;

  // Avval yangi nusxa (internet bor bo'lsa), bo'lmasa — keshdan (oflayn)
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match('./')))
  );
});
