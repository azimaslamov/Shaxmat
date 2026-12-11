'use strict';
const VERSION = 'shaxmat-v3';
const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION).then(c => Promise.all([
      ...SHELL.map(u => c.add(u).catch(() => {})),
      // three.js — oflayn ishlashi uchun (tashqi manba, no-cors)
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

  // Fayllar: keshdan tez ochish, fonda yangilash
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => hit || caches.match('./'));
      return hit || net;
    })
  );
});
