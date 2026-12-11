const CACHE='streamx-studio-v5';
const ASSETS=['./','./index.html','./manifest.webmanifest','./css/base.css','./css/overlays-effects.css','./css/menu-settings.css','./css/layout-finish.css','./css/audio-pro.css','./css/theme-pro.css','./css/obs-mixer.css','./js/meters.js','./js/floating.js','./logo.svg','./js/core.js','./js/overlays-effects.js','./js/menu-settings.js','./js/layout-finish.js','./js/audio-pro.js','./streamx-icon-192.png','./streamx-icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// network-first: file edit করলে নতুন version সাথে সাথে আসে, offline হলে cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
