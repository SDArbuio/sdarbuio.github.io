/* S.D. Arbuio · service worker mínimo: siempre pide la web a la red (así se ve siempre lo último).
   Solo si no hay conexión enseña un aviso. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate')return;
 e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>S.D. Arbuio</title><body style="margin:0;display:grid;place-items:center;height:100vh;background:#0d5c34;color:#fff;font:600 18px system-ui;text-align:center;padding:20px"><div><p style="font-size:44px;margin:0">⚽</p><p>No hay conexión.</p><p style="font-weight:400">Cuando vuelva, abre otra vez la app del Arbuio.</p></div>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
