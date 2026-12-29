// Keeps the app itself on the device so it opens with no signal. Data never passes through here.
const V='house-ledger-81eb41971c9e',F=["./","app.css","chunk-N2IBPOMH.js","chunk-Z556QRZL.js","fonts/abril.woff2","fonts/franklin-400.ttf","fonts/franklin-400.woff2","fonts/franklin-600.ttf","fonts/franklin-600.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","main.js","manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('house-ledger-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.endsWith('/config.js')){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('config.js',c))}return r}).catch(()=>caches.open(V).then(x=>x.match('config.js'))));return}
e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
