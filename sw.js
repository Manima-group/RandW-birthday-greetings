// Shows the morning birthday alert, even when the app is closed.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}
  e.waitUntil(self.registration.showNotification(m.title||'Birthday today 🎂',{body:m.body||'Tap to send wishes.',icon:'icon-192.png',badge:'badge.png',tag:'birthdays',renotify:true,requireInteraction:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./')}))});
// Newest version first; the saved copy is used only without internet.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  // 'no-cache' asks the server whether each file changed, so an update never mixes old and new files
  e.respondWith((q.headers.has('range')?fetch(q):fetch(q.url,{cache:'no-cache'})).then(r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open('app').then(x=>x.put(q,c)).catch(()=>{}))}return r}).catch(async()=>await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'&&await caches.match('./'))||Response.error()))});
