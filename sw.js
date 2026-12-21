const CACHE='girlies-office-study-v16:'+self.registration.scope;self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./leopard-wallpaper.png','./monogram.ttf','./world-rooms.webp'])).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.url.startsWith(self.registration.scope)){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}return r;}).catch(()=>caches.match(e.request)));});

self.addEventListener('push',event=>{
 let p={title:'My dashboard',body:'Open your dashboard for a reminder.',tag:'dashboard-reminder'};
 try{if(event.data)p={...p,...event.data.json()}}catch{}
 event.waitUntil(self.registration.showNotification(String(p.title).slice(0,80),{body:String(p.body).slice(0,500),tag:String(p.tag).slice(0,100),data:{scope:self.registration.scope}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{const scope=self.registration.scope;const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const w of windows){if(w.url.startsWith(scope)&&'focus' in w)return w.focus()}return self.clients.openWindow(scope)})());
});
