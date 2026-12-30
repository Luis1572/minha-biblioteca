const C="biblioteca-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icon.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||!r.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copia=res.clone();caches.open(C).then(c=>c.put(r,copia))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("./"))))});
