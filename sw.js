const V='pplay-v34';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png',
'pslide/','pslide/index.html','pslide/manifest.json','pslide/icon-192.png','pslide/icon-512.png','pslide/apple-touch-icon.png',
'pshot/','pshot/index.html','pshot/manifest.json','pshot/icon-192.png','pshot/icon-512.png','pshot/apple-touch-icon.png',
'plock/','plock/index.html','plock/manifest.json','plock/icon-192.png','plock/icon-512.png','plock/apple-touch-icon.png',
'pgrow/','pgrow/index.html','pgrow/three.min.js','pgrow/manifest.json','pgrow/icon-192.png','pgrow/icon-512.png','pgrow/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
