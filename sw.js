// Csak az indítóoldalt tárolja, hogy net nélkül is megnyíljon. A beosztás adatait nem.
const TAR='muszakos-naptar-1';
const FAJLOK=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(TAR).then(c=>c.addAll(FAJLOK)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muszakos-naptar-')&&x!==TAR).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const m=r.clone();caches.open(TAR).then(c=>c.put(e.request,m));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
