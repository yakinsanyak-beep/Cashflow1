// Keeps the app working offline. Your entries are not here: they are in this iPhone's storage.
const C='cashflow-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png','./fonts/archivo-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
  // Newest app version when online, saved copy when offline.
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
