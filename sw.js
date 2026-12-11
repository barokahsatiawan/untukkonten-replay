const C='mt5r-42',F=['./','index.html','icon-180.png','icon-512.png','manifest.webmanifest','fonts/Roboto-Regular.ttf','fonts/LiberationNarrow-Bold.ttf','peerjs.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
