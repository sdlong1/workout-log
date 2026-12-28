/* 저장해 둔 파일로 바로 열고, 새 버전은 뒤에서 받아 다음에 열 때 쓴다 */
const NAME='lift-v1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lift-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(NAME).then(async c=>{
    const hit=await c.match(key),net=fetch(key,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net}))});
