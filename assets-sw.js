const cacheName='rail-seven-assets-1';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||req.headers.has('range')||!req.url.startsWith(self.registration.scope))return;
 const path=req.url.slice(self.registration.scope.length);
 if(!/^(?:chapters\/media|slim)\/[a-f0-9]{20}\.(webp|jpeg|mp3)$/.test(path))return;
 e.respondWith((async()=>{
  const saved=await caches.match(req,{cacheName}).catch(()=>null);
  if(saved)return saved;
  const response=await fetch(req);
  if(response.status===200 && /^(image|audio)\//.test(response.headers.get('Content-Type')||'')){
    const copy=response.clone();
    e.waitUntil(caches.open(cacheName).then(c=>c.put(req,copy)).catch(()=>{}));
  }
  return response;
 })());
});
