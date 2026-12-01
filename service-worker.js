/* Generated placeholders are replaced by tools/build.mjs. */
const VERSION="f274379b1011675f";
const PREFIX="lnia-entrepreneur-"+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+VERSION;
const SHELL=["./assets/icons/favicon.svg","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/index-DEONL0VZ.css","./assets/index-pz0bWmAa.js","./assets/ln-ia-palette.css","./assets/ln-ia.css","./assets/ln-ia.js","./assets/logo-LN-IA.png","./assets/og-cover.png","./assets/og-cover.svg","./assets/pwa-manager.js","./index.html","./manifest.webmanifest","./vite.svg"];
const urls=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));
async function notify(message){for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'})){if(client.url.startsWith(self.registration.scope))client.postMessage(message);}}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
    for(let i=0;i<SHELL.length;i++){
      const url=new URL(SHELL[i],self.registration.scope).href;
      const response=await fetch(new Request(url,{cache:'reload'}));
      if(!response.ok)throw new Error('Download failed: '+SHELL[i]);
      await cache.put(url,response);
      await notify({type:'CACHE_PROGRESS',done:i+1,total:SHELL.length,version:VERSION});
    }
  }catch(error){await caches.delete(CACHE);await notify({type:'CACHE_ERROR'});throw error;}
})()));
self.addEventListener('message',event=>{
  if(event.data?.type==='APPLY_UPDATE')event.waitUntil(self.skipWaiting());
  if(event.data?.type==='GET_VERSION')event.source?.postMessage({type:'VERSION',version:VERSION});
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
  await notify({type:'VERSION',version:VERSION});
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  const clean=new URL(url);clean.search='';clean.hash='';
  if(event.request.mode==='navigate'){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL('./index.html',self.registration.scope).href)||fetch(event.request);})());
  }else if(urls.has(clean.href)){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(clean.href)||fetch(event.request);})());
  }
});
