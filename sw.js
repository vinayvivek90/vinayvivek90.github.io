// Network first, cache as fallback, so updates pushed to GitHub show up on next launch and the app still opens offline.
const C="gym-coach-v3",F=["./","index.html","library.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  // Only this site's own files: YouTube, fonts etc. go straight to the network.
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})))});

// Workout notifications: pass button taps (and swipe-aways) to the open app, which decides what they mean.
const byButton=new Set(); // notifications closed here after a button tap, so their close is not taken as a swipe
const tell=d=>self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>cs.forEach(c=>c.postMessage(Object.assign({app:"gym"},d))));
self.addEventListener("notificationclick",e=>{const n=e.notification,d=n.data||{};
  if(e.action){byButton.add(d.step);n.close();e.waitUntil(tell({type:"action",action:e.action,step:d.step,kind:d.kind}));return}
  // Tapping the notification itself opens the app.
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow("./")))});
self.addEventListener("notificationclose",e=>{const d=e.notification.data||{};if(byButton.delete(d.step))return;e.waitUntil(tell({type:"close",step:d.step,kind:d.kind}))});
