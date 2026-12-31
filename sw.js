// Naikkan V setiap kali isi aplikasi berubah.
const V='kuis-tcm-v3';
const FILES=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
  ...Array.from({length:23},(_,i)=>`img/a${String(i+1).padStart(2,'0')}.webp`)];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(V);
  for(const f of FILES){
    if(await c.match(f))continue; // lanjutkan unduhan yang terputus
    const r=await fetch(new Request(f,{cache:'reload'}));
    if(!r.ok)throw new Error(f);
    await c.put(f,r);
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(n=>n.startsWith('kuis-tcm-')&&n!==V);
  await Promise.all(old.map(n=>caches.delete(n)));
  await self.clients.claim();
  // Versi v1 dan v2 belum bisa memuat ulang sendiri.
  if(old.some(n=>/v[12]$/.test(n)))for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{});
})()));
// Selalu dari HP dulu; internet hanya dipakai bila file belum tersimpan.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'index.html':e.request;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true})).then(m=>m||fetch(e.request)));
});
