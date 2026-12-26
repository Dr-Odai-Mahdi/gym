const C='gym-apps-2',F=["men.html", "men.png", "men.webmanifest", "women.html", "women.png", "women.webmanifest", "rhythmic.html", "rhythmic.png", "rhythmic.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-apps-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// الإنترنت أولاً حتى يصل التحديث مباشرة، والنسخة المحفوظة إذا لا يوجد إنترنت
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const old=caches.open(C).then(c=>c.match(q,{ignoreSearch:true}));
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r});
  const wait=new Promise(r=>setTimeout(r,3500)).then(()=>old).then(r=>r||net);
  e.respondWith(Promise.race([net,wait]).catch(()=>old.then(r=>r||Response.error())))});
