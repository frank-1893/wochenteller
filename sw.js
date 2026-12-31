// Zuerst das Netz, ohne Empfang der letzte Stand.
const C='wochenteller-1',F=['./','supabase.js','icon-180.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Immer beim Server nachfragen, ob es etwas Neues gibt. Bei schlechtem Empfang nach 2,5 Sekunden der letzte Stand.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const alt=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
 const netz=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(async r=>{if(r.ok){const k=r.clone();await(await caches.open(C)).put(e.request,k)}return r});
 e.waitUntil(netz.catch(()=>{}));
 e.respondWith(new Promise((ok,no)=>{let t=setTimeout(()=>alt().then(r=>r&&ok(r)),2500);netz.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);alt().then(r=>r?ok(r):no(x))})}))});
