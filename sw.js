const cacheName='muvesa-public-shell-v2';
const shellPath='/';
const files=[shellPath,'/manifest.webmanifest','/media/muvesa-icon-192.png','/media/muvesa-icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('muvesa-public-shell-')&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||url.search)return;
  if(request.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html')){
    event.respondWith(fetch(request,{cache:'no-cache'}).then(async response=>{
      if(response.ok)await caches.open(cacheName).then(cache=>cache.put(shellPath,response.clone())).catch(()=>{});
      return response;
    }).catch(()=>caches.match(shellPath)));
  }else if(files.includes(url.pathname)){
    event.respondWith(caches.match(request).then(response=>response||fetch(request)));
  }
});