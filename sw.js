/* Minimal offline cache. Works only over HTTPS or localhost (not file://). Bump VERSION when files change. */
const VERSION="iron-cult-v1";
const CORE=["./","index.html","css/style.css","css/responsive.css","css/animations.css","js/main.js","js/business-data.js","js/qr-code.js","manifest.json","assets/icons/logo.svg","assets/icons/icon-192.png","assets/images/hero-poster.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.headers.has("range"))return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match("index.html"))));
});
