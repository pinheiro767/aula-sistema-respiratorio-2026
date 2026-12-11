// Cada aplicativo mantém seu próprio cache, mesmo em um domínio compartilhado.
const PREFIX = 'pwa:' + encodeURIComponent(self.registration.scope) + ':';
const CACHE_NAME = PREFIX + 'atlas-respiratorio-final-v1';
const FILES = ['index.html','styles.css','app.js','pdf.js','voice.js','manifest.json'];
for(let i=1;i<=25;i++) FILES.push(`imagens/${i}.png`);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES).catch(()=>null)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request, { cacheName: CACHE_NAME }).then(resp => resp || fetch(event.request)));
});
