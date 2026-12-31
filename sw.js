// Copie toute l'application dans le téléphone, puis la sert sans internet.
const V='forme-0fdb3859',F=["index.html", "manifest.webmanifest", "voix1a.json", "voix1b.json", "voix2.json", "icone-180.png", "icone-192.png", "icone-512.png", "videos/chat.mp4", "videos/enfant.mp4", "videos/hanche.mp4", "videos/kegel.mp4", "videos/planche.mp4", "videos/pont.mp4", "videos/souffle.mp4", "videos/squat.mp4"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);let n=0;
 for(const f of F){const r=await fetch(f,{cache:'reload'});if(!r.ok)throw Error(f);await c.put(f,r.redirected?new Response(await r.blob(),{headers:r.headers}):r);n++;
  for(const w of await self.clients.matchAll({includeUncontrolled:true}))w.postMessage({n,t:F.length})}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('forme-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);const r=await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true});return r||fetch(e.request)})())});
