const PREFIX='harf-o-seda-kamel-pwa-';
const CACHE=PREFIX+'v2';
const ASSETS=['./','./index.html','./manifest.webmanifest?v=2','./install-windows.cmd','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);if(request.mode==='navigate'){try{const response=await fetch(request);if(response.ok)await cache.put(new URL('./index.html',self.registration.scope),response.clone());return response;}catch{return(await cache.match('./index.html'))||Response.error();}}return(await cache.match(request))||fetch(request);})());});
