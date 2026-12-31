// Naikkan V setiap kali isi aplikasi berubah.
const V='kuis-tcm-v2';
const FILES=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(
  caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kuis-tcm-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Selalu dari HP dulu; internet hanya dipakai bila file belum tersimpan.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'index.html':e.request;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true})).then(m=>m||fetch(e.request)));
});
