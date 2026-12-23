// Keeps the whole app on the device so it opens without a connection. Change VERSION whenever any file changes.
const VERSION='sheet-music-1';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/jszip.min.js','vendor/pdf-lib.min.js','vendor/title.woff2','vendor/text-400.woff2','vendor/text-500.woff2','vendor/text-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sheet-music-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request))||fetch(e.request)));
});
