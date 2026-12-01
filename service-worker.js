const PREFIX="lnia-entrepreneur-"+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+"382b415ca7216e9d";
const SHELL=["./assets/icons/favicon.svg","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/index-DEONL0VZ.css","./assets/index-pz0bWmAa.js","./assets/og-cover.png","./assets/og-cover.svg","./index.html","./manifest.webmanifest","./vite.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);return r;}catch(error){const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;if(e.request.mode==='navigate')return await c.match('./index.html');throw error;}})());});