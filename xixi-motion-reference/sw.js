const CACHE='xixi-keep-reference-native-v6-6-r1';
const FILES=["./", "./?v=6.6", "index.html", "native-ui.css?v=6.6.1", "detail-first.css?v=6.6", "run-drawer.css?v=6.6", "detail-traced-icons.js?v=6.6", "detail-first.js?v=6.6", "run-drawer.js?v=6.6", "native-ui.js?v=6.6.1", "sports-traced.js?v=6.6","profile-traced.js?v=6.6","schedule-traced.js?v=6.6","courses-traced.js?v=6.6","shop-traced.js?v=6.6.1", "offline.js?v=6.6", "manifest.json?v=6.6", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "ui-assets/advert.webp", "ui-assets/area-map.webp", "ui-assets/cat1.webp", "ui-assets/cat10.webp", "ui-assets/cat11.webp", "ui-assets/cat12.webp", "ui-assets/cat13.webp", "ui-assets/cat14.webp", "ui-assets/cat15.webp", "ui-assets/cat2.webp", "ui-assets/cat3.webp", "ui-assets/cat4.webp", "ui-assets/cat5.webp", "ui-assets/cat6.webp", "ui-assets/cat7.webp", "ui-assets/cat8.webp", "ui-assets/cat9.webp", "ui-assets/course-list1.webp", "ui-assets/course-list2.webp", "ui-assets/course-list3.webp", "ui-assets/course-list4.webp", "ui-assets/course-list5.webp", "ui-assets/course1.webp", "ui-assets/course2.webp", "ui-assets/course3.webp", "ui-assets/course4.webp", "ui-assets/detail-first-map.webp", "ui-assets/detail-map.webp", "ui-assets/first-cadence.svg", "ui-assets/first-detail-ad.webp", "ui-assets/first-heart.svg", "ui-assets/first-pace.svg", "ui-assets/product1.webp", "ui-assets/product2.webp", "ui-assets/product3.webp", "ui-assets/product4.webp", "ui-assets/recent1.webp", "ui-assets/recent2.webp", "ui-assets/shop-card1.webp", "ui-assets/shop-card2.webp", "ui-assets/type-complete.svg", "ui-assets/type-labels.json", "ui-assets/type-live-heart.svg", "ui-assets/type-live-pace.svg", "ui-assets/type-outdoor-run.svg", "ui-assets/type-sport-data.svg", "ui-assets/type-total-burn.svg", "ui-assets/type-total-distance.svg", "ui-assets/type-total-time.svg", "ui-assets/xixi-reference-display.ttf", "ui-assets/xixi-reference-metric.ttf", "ui-assets/run-map-world.webp"];
const base=self.registration.scope;
const assetKeys=new Set(FILES.map(f=>new URL(f,base).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES.map(f=>new URL(f,base).href));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if((key.startsWith('pace-demo-')||key.startsWith('xixi-keep-reference-'))&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(base))return;
 if(r.mode!=='navigate'&&!assetKeys.has(u.href))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const cached=await c.match(r);
  if(cached)return cached;
  try{const live=await fetch(r);if(live.ok&&assetKeys.has(u.href))await c.put(r,live.clone());return live;}
  catch(err){if(r.mode==='navigate'){const app=await c.match(new URL('./?v=6.6',base).href)||await c.match(new URL('index.html',base).href);if(app)return app}throw err}
 })());
});
