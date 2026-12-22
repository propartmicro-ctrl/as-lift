const C='as-lift-v19';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('as-lift-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const req=e.request.mode==='navigate'||new URL(e.request.url).origin===location.origin?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request;
 e.respondWith(caches.open(C).then(async c=>{try{const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch(err){const m=await c.match(e.request,{ignoreSearch:true});if(m)return m;throw err}}))});
