/* Simpan laman untuk dibaca tanpa internet. Audio yang sudah didengar juga disimpan. */
const LAMAN='tartila-f653656365',AUDIO='tartila-audio';
const ASAS=['./','index.html','gaya.css','fon.css','app.js','tajwid.js','bacaan.js','ornamen.js','data/indeks.json','data/quran.json','font/mushaf.woff2','ikon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAMAN).then(c=>c.addAll(ASAS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==LAMAN&&k!==AUDIO&&k.startsWith('tartila-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const audio=u.hostname==='everyayah.com';
  if(!audio&&(u.origin!==location.origin||u.pathname.endsWith('.apk')))return;
  e.respondWith(caches.open(audio?AUDIO:LAMAN).then(async c=>{const ada=await c.match(e.request,{ignoreSearch:true});if(ada)return ada;
    const r=await fetch(e.request);if(r.status===200)c.put(e.request,r.clone());return r}))});
