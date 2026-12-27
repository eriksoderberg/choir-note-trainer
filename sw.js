const V='choir-a2de213b',F=['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'],C='https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=Unbounded:wght@600;800&display=swap',T='choir-type';
const type=async()=>{const c=await caches.open(T);if(await c.match(C))return;const r=await fetch(C),t=await r.clone().text(),u=[...t.matchAll(/\/\* latin \*\/[^}]*url\(([^)]+)\)/g)].map(m=>m[1]);await c.addAll([...new Set(u)]);await c.put(C,r)};
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>type().catch(()=>{})))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('choir-')&&x!==V&&x!=='choir-type').map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url)){e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request)));return}
 if(!e.request.url.startsWith(registration.scope))return;
 if(e.request.mode==='navigate'){
  const net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put('./',c)))}return r}),old=()=>caches.match('./');
  e.respondWith(Promise.race([net,new Promise(f=>setTimeout(f,4000))]).catch(()=>{}).then(async r=>r||await old()||net));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
