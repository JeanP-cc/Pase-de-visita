const C='pase-69c56f82',LIB='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',LIB+'pdf.min.js',LIB+'pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{mode:'cors'}).then(r=>{if(!r.ok)throw u;return c.put(u,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pase-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
