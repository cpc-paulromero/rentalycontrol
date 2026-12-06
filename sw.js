// El prefijo evita tocar la caché de otras apps del mismo dominio
const PRE='rentaly-',CACHE=PRE+'1a8aa763';
const FILES=["./", "index.html", "manifest.webmanifest", "logo-simbolo.png", "logo-nombre.png", "rentaly-icon-180.png", "rentaly-icon-192.png", "rentaly-icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Primero la red (para recibir cambios); sin conexión, la copia guardada
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('index.html'):Response.error())))))});
