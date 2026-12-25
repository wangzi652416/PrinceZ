// Mark the *current* offline bundle ready only when all static files are cached.
if ('serviceWorker' in navigator) {
 const CACHE='xixi-keep-reference-native-v7-7',MIN=71;
 const mark=async()=>{try{if(!('caches' in window))return;const keys=await caches.keys();if(!keys.includes(CACHE))return;const c=await caches.open(CACHE);if((await c.keys()).length>=MIN&&await c.match(new URL('./?v=7.7',location.href).href.split('#')[0]))document.documentElement.dataset.offlineReady='true'}catch(_){}};
 window.addEventListener('load',async()=>{
   try{
    const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    navigator.serviceWorker.addEventListener('controllerchange',mark);
    const watch=w=>w?.addEventListener('statechange',mark);
    watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
    await navigator.serviceWorker.ready;await mark();
   }catch(error){console.warn('Offline cache unavailable:',error)}
 },{once:true});
}
