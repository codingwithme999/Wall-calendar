const C='natiga-v2',FILES=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Own files: network first (fresh updates), cache when offline. Fonts: cache first.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const own=new URL(r.url).origin===location.origin;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r);if(!own&&hit)return hit;
try{const x=await fetch(r,own?{cache:'no-cache'}:undefined);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}
catch(err){return hit||Response.error()}}))});
