/* Diyaa Frames: keep the app and its libraries on the device.
   Own files: network first, cached copy when offline. Libraries and fonts: cache first. */
const C='df-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(/(^|\.)cdnjs\.cloudflare\.com$|^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}));
  }else if(u.origin===self.location.origin){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cl=r.clone();caches.open(C).then(c=>c.put(req,cl))}return r}).catch(()=>caches.match(req,{ignoreSearch:true})));
  }
});
