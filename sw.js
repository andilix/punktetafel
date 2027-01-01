// Zuerst aus dem Netz, damit neue Versionen ankommen. Ohne Internet aus dem Speicher.
const C='punktetafel-3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','jspdf.umd.min.js','firebase-app-compat.js','firebase-firestore-compat.js','qrcode.js'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('punktetafel-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const h=new URL(e.request.url).host;if(h!==location.host&&!/^fonts\.(googleapis|gstatic)\.com$/.test(h))return; // Datenbank nicht anfassen
  e.respondWith(fetch(e.request,h===location.host?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
