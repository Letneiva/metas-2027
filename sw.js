const V='m27-2',BASE=['./','capa.webp','capa-cel.webp','icone-180.png','icone-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('m27-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.pathname.endsWith('.mp4'))return;
 const guarda=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(q.mode==='navigate'?'./':q,c)))}return r};
 if(q.mode==='navigate')e.respondWith(fetch(q).then(guarda).catch(()=>caches.match('./')));
 else if(u.origin!==location.origin&&q.destination==='image')e.respondWith(caches.match(q.url).then(r=>r||fetch(q)));
 else if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(guarda)))});
