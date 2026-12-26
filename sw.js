// Cambia VER al subir una version nueva. Las fotos tienen cache propia y no se vuelven a bajar.
const VER='keto-3',FILES=['./','data.json','chat.json','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('keto-')&&x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url,foto=/\/[ft]\/[A-Z]\d+\.jpg$/.test(u);e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(foto&&n.ok||/fonts\.g/.test(u)){const c=n.clone();caches.open(foto?'fotos-keto':VER).then(x=>x.put(e.request,c))}return n})))});
