const V="idol-all-japan-v2";
const FILES=["./","index.html","hokkaido.html","tohoku.html","kanto.html","chubu.html","kansai.html","chugoku.html","shikoku.html","kyushu.html","g1.jpg","g2.jpg","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","manual-iphone.pdf","manual-android.pdf"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 const q=e.request;if(q.method!=="GET")return;
 const page=q.mode==="navigate"||q.destination==="document";
 if(page){e.respondWith(fetch(q,{cache:"no-cache"}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(q,c))}return res}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(V).then(x=>x.put(q,c))}return res})));
});
