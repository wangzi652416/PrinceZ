const CACHE='xixi-keep-reference-native-v7-5';
const FILES=["./", "./?v=7.5", "index.html","scenario.js?v=7.3", "native-ui.css?v=7.5", "detail-first.css?v=7.3", "run-drawer.css?v=7.3", "detail-traced-icons.js?v=7.3", "detail-first.js?v=7.3", "run-traced.js?v=7.3","countdown-traced.js?v=7.3.1","run-drawer.js?v=7.3.1", "native-ui.js?v=7.3.1", "sports-traced.js?v=7.3","profile-traced.js?v=7.3","schedule-traced.js?v=7.3","courses-traced.js?v=7.3","shop-traced.js?v=7.3", "offline.js?v=7.5", "manifest.json?v=7.5", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "ui-assets/area-map.svg?v=7.3.1", "ui-assets/cat1.webp", "ui-assets/cat10.webp", "ui-assets/cat11.webp", "ui-assets/cat12.webp", "ui-assets/cat13.webp", "ui-assets/cat14.webp", "ui-assets/cat15.webp", "ui-assets/cat2.webp", "ui-assets/cat3.webp", "ui-assets/cat4.webp", "ui-assets/cat5.webp", "ui-assets/cat6.webp", "ui-assets/cat7.webp", "ui-assets/cat8.webp", "ui-assets/cat9.webp", "ui-assets/course-list1.webp", "ui-assets/course-list2.webp", "ui-assets/course-list3.webp", "ui-assets/course-list4.webp", "ui-assets/course-list5.webp", "ui-assets/course1.webp", "ui-assets/course2.webp", "ui-assets/course3.webp", "ui-assets/course4.webp", "ui-assets/detail-first-map.svg?v=7.3.1", "ui-assets/first-detail-ad.webp", "ui-assets/product1.webp", "ui-assets/product2.webp", "ui-assets/product3.webp", "ui-assets/product4.webp", "ui-assets/recent1.webp", "ui-assets/recent2.webp", "ui-assets/shop-card1.webp", "ui-assets/shop-card2.webp", "ui-assets/type-complete.svg", "ui-assets/type-live-heart.svg", "ui-assets/type-live-pace.svg", "ui-assets/type-outdoor-run.svg", "ui-assets/type-sport-data.svg", "ui-assets/type-total-burn.svg", "ui-assets/type-total-distance.svg", "ui-assets/type-total-time.svg", "ui-assets/xixi-reference-display.ttf", "ui-assets/xixi-reference-metric.ttf", "ui-assets/run-map-ready.svg?v=7.3.1","ui-assets/run-map-world.svg?v=7.3.1"];
const base=self.registration.scope;
const own=k=>k.startsWith('xixi-keep-reference-')||k.startsWith('pace-demo-');
const assetKeys=new Set(FILES.map(f=>new URL(f,base).href));
const assetPaths=new Set([...assetKeys].map(u=>new URL(u).pathname));
const shellPaths=new Set(['./','index.html','./?v=7.5','manifest.json?v=7.5','offline.js?v=7.5'].map(f=>new URL(f,base).href));
const previousNames=async()=> (await caches.keys()).filter(k=>own(k)&&k!==CACHE).reverse();
async function previousAsset(r){for(const key of await previousNames()){const hit=await (await caches.open(key)).match(r);if(hit)return hit}return null}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const missing=[];
 // Version-pinned unchanged static assets can be reused verbatim; shell and
 // manifest always fetch the new version. This avoids downloading all photos/maps again.
 for(const key of assetKeys){
  if(shellPaths.has(key)){missing.push(key);continue}
  const hit=await previousAsset(key);
  if(hit)await cache.put(key,hit.clone());else missing.push(key);
 }
 await cache.addAll(missing);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const previous=await previousNames();
 for(const key of previous.slice(1))await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(base))return;
 if(r.mode!=='navigate'&&!assetPaths.has(u.pathname))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const hit=await c.match(r);if(hit)return hit;
  if(r.mode!=='navigate'){const old=await previousAsset(r);if(old)return old}
  try{const live=await fetch(r);if(live.ok&&assetKeys.has(u.href))await c.put(r,live.clone());return live}
  catch(err){if(r.mode==='navigate'){const app=await c.match(new URL('./?v=7.5',base).href)||await c.match(new URL('index.html',base).href);if(app)return app}throw err}
 })());
});
