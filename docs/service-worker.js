/* Public static shells only. Data checks always reach the network or report failure. */
const VERSION='meridian-research-labs-v15-atlas-comparison',SHELL=['./','./index.html','./economic-lab.html','./experimental.html','./ideas.html','./test-bench.html','./meridian-icon-192.png','./meridian-icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('meridian-shell-')||k.startsWith('meridian-research-labs-'))&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const url=new URL(event.request.url),base=new URL('./',self.location.href).pathname,path=url.pathname.slice(base.length);
 if(['status.json','data.json','economic-data.json','history-index.json','history-archive.json'].includes(path)||path.startsWith('histories/')||path.startsWith('history-parts/'))return;
 const shell=SHELL.some(p=>new URL(p,self.location.href).href===url.href);
 if(event.request.mode==='navigate'){
  const key=['economic-lab.html','experimental.html','ideas.html','test-bench.html'].includes(path)?'./'+path:'./index.html';
  event.respondWith(fetch(event.request).then(async response=>{if(response.ok&&['','index.html','economic-lab.html','experimental.html','ideas.html','test-bench.html'].includes(path)){const cache=await caches.open(VERSION);await cache.put(key,response.clone())}return response}).catch(()=>['','index.html','economic-lab.html','experimental.html','ideas.html','test-bench.html'].includes(path)?caches.match(key).then(r=>r||Response.error()):Response.error()));return;
 }
 if(shell)event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
