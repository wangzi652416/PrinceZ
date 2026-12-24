// Cache all referenced static files once, within this device's browser storage.
if ('serviceWorker' in navigator) {
 window.addEventListener('load', async () => {
   try {
     await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
     const ready=await navigator.serviceWorker.ready;
     if (ready.active) document.documentElement.dataset.offlineReady='true';
   } catch (error) { console.warn('Offline cache unavailable:',error); }
 },{once:true});
}
