// The Drained · çevrimdışı oynama. Sürüm değişince yeni oyun arka planda indirilir, eskisi ancak o zaman silinir.
const V='2026122408',C='drained-'+V,F=['index.html','version.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png','favicon.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{for(const f of F){const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f+' '+r.status);await c.put(f,r);}}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('drained-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;const p=u.pathname.slice(new URL(self.registration.scope).pathname.length);
 if(p==='version.json'){e.respondWith(fetch(q).catch(()=>caches.match('version.json',{ignoreSearch:true})));return;}
 if(q.mode==='navigate'||p===''||p==='index.html'){
  // güncelleme isteniyorsa (cache: reload) ağdan al, yoksa anında önbellekten aç
  if(q.cache==='reload'||q.cache==='no-store'){e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('index.html',k)));}return r;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.open(C).then(c=>c.match('index.html')).then(r=>r||fetch(q)));return;}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));});
