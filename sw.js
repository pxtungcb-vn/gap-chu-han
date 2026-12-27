const NAME='gap-han-2.1-v1';
const ROOT=new URL('./',self.location.href);
const SHELL=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gap-han-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==ROOT.origin)return;
 if(e.request.mode==='navigate'){
  e.respondWith(caches.open(NAME).then(c=>c.match(SHELL[0]).then(r=>r||fetch(e.request))));return;
 }
 if(SHELL.includes(e.request.url))e.respondWith(caches.open(NAME).then(c=>c.match(e.request).then(r=>r||fetch(e.request))));
});
