// Guarda la pantalla para que abra al instante y sin señal. Los datos siempre se piden a la red
const C="clima-1",B=["./","manifest.webmanifest","icono-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(B)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url),propio=u.origin===location.origin,letra=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=="GET"||!propio&&!letra)return;
  const red=()=>fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r});
  e.respondWith(letra?caches.match(e.request).then(r=>r||red()):red().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))));
});
