const cacheName='project24k-shell-v1';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.add('./index.html')).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{const c=await caches.open(cacheName);try{const r=await fetch(event.request);if(r.ok&&r.headers.get('content-type')?.includes('text/html')){await c.put('./index.html',r.clone());return r}}catch{}return await c.match('./index.html')||Response.error()})())
})
