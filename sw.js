/* S.D. Arbuio · service worker mínimo: siempre pide la web a la red (así se ve siempre lo último).
   Solo si no hay conexión enseña un aviso. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate')return;
 /* Siempre la última versión: se salta la caché del navegador (07/12/2026) */
 e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>r.redirected?Response.redirect(r.url,302):r).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>S.D. Arbuio</title><body style="margin:0;display:grid;place-items:center;height:100vh;background:#0d5c34;color:#fff;font:600 18px system-ui;text-align:center;padding:20px"><div><p style="font-size:44px;margin:0">⚽</p><p>No hay conexión.</p><p style="font-weight:400">Cuando vuelva, abre otra vez la app del Arbuio.</p></div>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});

/* Avisos al móvil (06/12/2026) */
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:'S.D. Arbuio',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'S.D. Arbuio',{body:d.body||'',icon:'icono-192.png',badge:'icono-192.png',tag:d.tag||'arbuio',renotify:!!d.otra,data:{url:d.url||'/'}}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'/',self.location.origin).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(self.location.origin)){c.focus();return c.navigate?c.navigate(url):null}}return self.clients.openWindow(url)}));
});
