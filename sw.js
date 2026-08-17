// Service worker — Le Londres de Sherlock Holmes (cache-first, hors-ligne complet)
const CACHE='sherlock-v10';
const CORE=['./','./index.html','./css/style.css','./js/app.js','./manifest.json',
 './data/locations.js','./data/locations_p1.js','./data/cases.js','./data/annexes.js',
 './data/games.js','./data/quotes_fr.js','./data/i18n_en_locations.js','./data/i18n_en_content.js',
 './data/investigation.js','./data/escape.js','./data/confrontation.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // Tuiles de carte & CDN : network-first avec cache de secours ; le reste : cache-first
  if(u.origin!==location.origin){
    e.respondWith(fetch(e.request).then(r=>{
      const cl=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cl)); return r;
    }).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    const cl=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cl)); return r;
  })));
});
