// Önce ağ, internet yoksa kayıtlı kopya
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open('pomodoro');
    try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request)||Promise.reject(x)}
  })());
});
