/* El bombo (31/12/2026; en la web desde el 01/01/2027).
   - En la web: «Tu número del bombo» abajo a la derecha, donde salen los sobres. Al tocarlo se ve en grande, con la clave si te toca.
     Se quita cuando el club pulsa «Premios entregados» en Admin.
   - En el juego: solo una franja si te toca.
   Solo pregunta al servidor quien se ha metido en el bombo en las últimas 20 horas. */
(()=>{let id='',t=0,C=null;try{id=localStorage.getItem('arbuioBombo')||'';t=+localStorage.getItem('arbuioBomboT')||0;C=JSON.parse(localStorage.getItem('arbuioBomboN')||'null')}catch(_){}
 const activo=()=>!!id&&Date.now()-t<72e6;
 const yo=()=>{if(id)return id;try{const o=JSON.parse(localStorage.getItem('arbuioColeccion')||'{}');if(o.cod&&o.codOk&&/^[A-Za-z0-9-]{4,60}$/.test(o.cod))return o.cod}catch(_){}return ''};
 const nuevo=()=>'movil-'+[...crypto.getRandomValues(new Uint8Array(10))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const quitaH=()=>{if(location.hash==='#bombo')history.replaceState(null,'',location.pathname+location.search)};
 const pide=location.hash==='#bombo';if(pide)quitaH();
 const sobre=document.getElementById('sobre-fab');
 if(!activo()){if(pide){location.replace('bombo.html');return}if(!sobre)return;C=null}
 const U='https://oqkhitesgqrwufqqofca.supabase.co/rest/v1/rpc/',K='sb_publishable_jYwp77CISNIIuKKOuq1I7w_0XewPWcC';
 const rpc=(f,b)=>fetch(U+f,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.ok?r.json():Promise.reject(new Error(r.status)));
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let ult=0,fin=false,E=null,F=null,P=null,AV='',foco=null;

 /* ---- En el juego: la franja de siempre, solo para quien gana ---- */
 const franja=e=>{const k=e&&e.premio?'p'+e.bombo+e.premio:'';let c='',v=document.getElementById('bmb-av');try{c=sessionStorage.getItem('arbuioBomboX')||''}catch(_){}
  if(!k||c===k){if(v)v.remove();return}if(v)return;
  v=document.createElement('div');v.id='bmb-av';v.setAttribute('role','status');v.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:2147483000;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:10px;border-radius:14px;box-shadow:0 8px 26px rgba(0,0,0,.45);color:#fff;font:600 16px/1.3 Barlow,system-ui,sans-serif;background:#d7262e;padding:16px 14px';
  const a=document.createElement('a');a.href='./#bombo';a.style.cssText='flex:1;color:#fff;text-decoration:none';a.textContent='🎉 ¡Te ha tocado en el bombo! Número '+e.num+'. Toca para ver tu clave y recoge tu sobre.';
  const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Cerrar');x.textContent='×';x.style.cssText='flex:none;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.2);color:#fff;font-size:22px;line-height:1;cursor:pointer';
  x.onclick=()=>{try{sessionStorage.setItem('arbuioBomboX',k)}catch(_){}v.remove()};v.append(a,x);document.body.appendChild(v);vibra()};
 const vibra=()=>{if(navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(_){}};

 /* ---- En la web: el boleto y su panel ---- */
 const estilo=()=>{const s=document.createElement('style');s.textContent=`
.bmb-fab{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:12px;padding:9px 18px 9px 20px;border:0;cursor:pointer;text-align:left;color:#13251a;background:radial-gradient(circle at 0 50%,transparent 8px,#fbf6e6 8.5px) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 8px,#fbf6e6 8.5px) right/51% 100% no-repeat;border-radius:10px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45)) drop-shadow(0 0 1px #0d5c34)}
.bmb-fab small{font:700 14px/1.15 Barlow,system-ui,sans-serif;max-width:86px}
.bmb-fab b{font:900 44px/.9 "Big Shoulders Display",Impact,sans-serif;color:#d7262e;border-left:2px dashed #b9ae8d;padding-left:12px;font-variant-numeric:tabular-nums}
.bmb-fab.gana{color:#fff;background:#d7262e;border-radius:14px;padding:13px 18px;animation:bmbG 1.1s ease-in-out infinite alternate}.bmb-fab.gana small{font:900 25px/1 "Big Shoulders Display",Impact,sans-serif;max-width:150px}.bmb-fab.gana b{color:#ffd23f;border-color:rgba(255,255,255,.6)}
.bmb-fab.esc{background:#fbf6e6;border-radius:14px;padding:11px 16px}.bmb-fab.esc small{max-width:74px}.bmb-fab.esc b{font-size:23px;line-height:1;color:#0d5c34;max-width:150px}
@keyframes bmbG{to{transform:scale(1.06)}}
.bmb-fab:focus-visible,.bmb-pan button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}
.sobre-fab:not([hidden])~.bmb-fab{bottom:106px}
@media(max-width:700px){.bmb-fab{right:12px;bottom:calc(80px + env(safe-area-inset-bottom))}.sobre-fab:not([hidden])~.bmb-fab{bottom:calc(166px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){.bmb-fab.gana{animation:none}}
.bmb-pan{position:fixed;inset:0;z-index:150;display:grid;place-items:center;padding:16px;background:rgba(4,20,11,.78);overflow:auto;font:500 17px/1.45 Barlow,system-ui,sans-serif;color:#13251a}
.bmb-pan[hidden]{display:none}
.bmb-hoja{position:relative;width:100%;max-width:420px;background:#fbf6e6;border-radius:20px;padding:22px 20px 20px;display:grid;gap:14px}
.bmb-hoja h2{margin:0;padding-right:44px;font:900 34px/1 "Big Shoulders Display",Impact,sans-serif;color:#0d5c34}
.bmb-hoja h2:focus{outline:none}.bmb-hoja p{margin:0}.bmb-hoja .pt{font-weight:700;color:#b51d25}
.bmb-x{position:absolute;right:12px;top:12px;width:42px;height:42px;border:0;border-radius:50%;background:#e8e0c8;color:#13251a;font-size:25px;line-height:1;cursor:pointer}
.bmb-bola{background:#0d5c34;color:#fff;border-radius:18px;padding:18px;text-align:center;font-weight:700}
.bmb-bola .n{font:900 112px/.95 "Big Shoulders Display",Impact,sans-serif}
.bmb-bola.g{background:#d7262e}.bmb-bola.g .t{font:900 42px/1 "Big Shoulders Display",Impact,sans-serif}
.bmb-cl{display:inline-block;margin-top:10px;background:#fff;color:#13251a;border-radius:12px;padding:8px 18px}.bmb-cl b{display:block;font:900 42px/1 "Big Shoulders Display",Impact,sans-serif;letter-spacing:.08em}
.bmb-hoja .ok{background:#e3f1e7;border:2px solid #0d5c34;border-radius:12px;padding:11px 13px;font-weight:700}
.bmb-hoja .bt{width:100%;border:0;border-radius:14px;padding:15px;background:#0d5c34;color:#fff;font:900 24px/1.1 "Big Shoulders Display",Impact,sans-serif;cursor:pointer}.bmb-hoja .bt[disabled]{opacity:.6}
.bmb-hoja .nt{font-size:15px;color:#3b4f43}.bmb-hoja .sl{border-top:2px solid #0d5c34;padding-top:10px}`;document.head.appendChild(s)};
 const FN='https://oqkhitesgqrwufqqofca.supabase.co/functions/v1/avisos',ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),vale='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
 const cuerpo=()=>{const e=E,S=e.salidos||[],hecho=S.length>1;
  let h=`<button type="button" class="bmb-x" aria-label="Cerrar">×</button><h2 id="bmb-h" tabindex="-1">El bombo de Basteita</h2>${e.partido?`<p class="pt">${esc(e.partido)}</p>`:''}`;
  if(e.premio)h+=`<div class="bmb-bola g"><p class="t">¡Te ha tocado!</p><p>${e.premio===1?'Primer':'Segundo'} premio</p><p class="n">${e.num}</p><p class="bmb-cl">Tu clave<b>${esc(e.clave)}</b></p></div><p>Enseña esta pantalla a la gente del club y recoge tu sobre de cromos.</p>`;
  else{h+=`<div class="bmb-bola"><p>${e.apodo?esc(e.apodo)+', tu número es el':'Tu número es el'}</p><p class="n">${e.num}</p><p>Estás dentro del bombo</p></div><p>${hecho?'Esta vez no ha habido suerte. ¡En el próximo partido en casa, más!':'El sorteo es en el descanso. Tu número se queda guardado aquí, abajo a la derecha, hasta que se den los premios. Para recogerlos hay que estar en Basteita.'}</p>`;
   if(!hecho)h+=AV==='si'?'<p class="ok">🔔 Si te toca, te llegará un aviso a este móvil.</p>':vale&&Notification.permission!=='denied'?`<button type="button" class="bt" data-b="av">🔔 Avísame si me toca</button><p class="nt" role="status">${AV==='mal'?'No se ha podido activar. Mira tu número en el descanso.':'También te llegarán los avisos del club: goles, sobres, pregunta sorpresa y porra.'}</p>`:'<p class="ok">En el descanso, entra en la web: si te toca, saldrá aquí.</p>'}
  if(S.length)h+=`<div class="sl">${S.map(x=>`<p>${x.premio===1?'Primer':'Segundo'} premio: <b>n.º ${x.num}</b></p>`).join('')}</div>`;
  return h};
 let ant='';const pintaP=f=>{if(!P||P.hidden||!E)return;const h=cuerpo();if(h===ant&&!f)return;ant=h;P.firstElementChild.innerHTML=h};
 const abre=()=>{if(!P){P=document.createElement('div');P.className='bmb-pan';P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-modal','true');P.setAttribute('aria-labelledby','bmb-h');P.innerHTML='<div class="bmb-hoja"></div>';document.body.appendChild(P);
   P.addEventListener('click',ev=>{if(ev.target===P||ev.target.closest('.bmb-x'))return cierra();const b=ev.target.closest('[data-b=av]');if(b)pideAv(b)});
   P.addEventListener('keydown',ev=>{if(ev.key==='Escape')return cierra();if(ev.key!=='Tab')return;const L=[...P.querySelectorAll('button:not([disabled])')],a=L[0],z=L[L.length-1];if(ev.shiftKey&&(document.activeElement===a||document.activeElement.id==='bmb-h')){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}})}
  foco=document.activeElement;ant='';P.hidden=false;document.body.style.overflow='hidden';pintaP(1);const q=P.querySelector('#bmb-h');if(q)q.focus()};
 const cierra=()=>{if(!P||P.hidden)return;P.hidden=true;document.body.style.overflow='';if(foco&&foco.isConnected)foco.focus()};
 /* día de partido en casa, con el bombo abierto y sin número: botón para escanear el cartel desde aquí */
 let S=null,puesto=false,vez=0;const unaVez=()=>{if(!puesto){puesto=true;estilo()}};
 const escanea=v=>{if(!v||!window.arbEscanea){if(S){S.remove();S=null}return}if(S)return;unaVez();S=document.createElement('button');S.type='button';S.className='bmb-fab esc';S.dataset.escanea='1';S.innerHTML='<small>¿Estás en Basteita?</small><b>📷 Escanea el bombo</b>';sobre.after(S)};
 const hoyCasa=()=>{try{if(localStorage.getItem('arbuioVerTodo')==='1')return true}catch(_){} /* modo club: para poder probarlo cualquier día */
  const h=new Date().toLocaleDateString('sv',{timeZone:'Europe/Madrid'});return (window.ARB_CAL||[]).some(p=>p[1]===h&&/arbu[iy]o/i.test(p[3]))};
 const marca=()=>{t=Date.now();try{localStorage.setItem('arbuioBombo',id);localStorage.setItem('arbuioBomboT',t)}catch(_){}};
 /* lo llama el escáner al leer el cartel */
 window.bomboEntra=async()=>{const q=yo()||nuevo();try{const r=await rpc('bombo_entrar',{p_id:q});if(!r||!r.ok)return {ok:false,motivo:r&&r.motivo};vez++;id=q;marca();fin=false;E=r;guarda();escanea(false);boleto();yaAv();return {ok:true,abre}}catch(_){return {ok:false,motivo:'red'}}};
 const boleto=()=>{if(!E||!E.num){if(F){F.remove();F=null}cierra();return}
  if(!F){unaVez();F=document.createElement('button');F.type='button';F.className='bmb-fab';F.id='bmb-fab';F.onclick=abre;sobre.after(F)}
  const g=!!E.premio,h=`<small>${g?'¡Te ha tocado!':'Tu número del bombo'}</small><b>${E.num}</b>`;F.classList.toggle('gana',g);if(F.innerHTML!==h)F.innerHTML=h;F.setAttribute('aria-label',(g?'¡Te ha tocado en el bombo! Número ':'Tu número del bombo: ')+E.num+'. Toca para verlo en grande');pintaP();
  /* la primera vez que se ve que ha tocado, se abre solo */
  if(g){const k='p'+E.bombo+E.premio;let y='';try{y=localStorage.getItem('arbuioBomboG')||''}catch(_){}if(y!==k&&!document.querySelector('#sobre-ov:not([hidden]),#adm-ov:not([hidden])')){try{localStorage.setItem('arbuioBomboG',k)}catch(_){}vibra();if(!P||P.hidden)abre()}}};
 const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
 const enlaza=async s=>{const r=await rpc('bombo_aviso',{p_id:id,p_endpoint:s.endpoint});if(!r||!r.ok)throw 0;AV='si';pintaP()};
 const yaAv=async()=>{if(AV||!vale||Notification.permission!=='granted')return;try{const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();if(s)await enlaza(s)}catch(_){}};
 const pideAv=async b=>{b.disabled=true;b.textContent='Un momento…';try{const p=await Notification.requestPermission();if(p!=='granted'){pintaP(1);return}
   const {publicKey}=await fetch(FN).then(r=>r.json());await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(publicKey)});
   let c=null;try{c=JSON.parse(localStorage.getItem('arbuioColeccion')||'{}').cod||null}catch(_){}
   await rpc('ps_guardar_aviso',{p_sub:s.toJSON(),p_codigo:c});await enlaza(s)}catch(_){AV='mal';pintaP(1)}};

 const guarda=()=>{try{E&&E.num?localStorage.setItem('arbuioBomboN',JSON.stringify(E)):localStorage.removeItem('arbuioBomboN')}catch(_){}};
 /* vez: si mientras se pregunta te metes en el bombo, la respuesta atrasada no cuenta */
 const mira=async ya=>{if(document.hidden||(!ya&&Date.now()-ult<5000))return;const casa=!!sobre&&hoyCasa();if(!casa&&!ya&&(!activo()||fin))return;
  ult=Date.now();const n=++vez,q=yo();try{const e=await rpc('bombo_estado',{p_id:q||'nadie'});if(n!==vez||!e)return;
   E=e.hay&&e.num&&q?e:null;fin=!e.hay;if(E&&!activo()){id=q;marca()}guarda();
   if(!sobre)return franja(E);boleto();escanea(!E&&casa&&!!e.hay&&!!e.abierto);if(E)yaAv()}catch(_){}};
 window.bomboMira=()=>mira(1);
 /* lo último que se supo sale al momento, aunque no haya cobertura */
 if(C&&C.num&&sobre){E=C;boleto();if(pide&&(!P||P.hidden))abre()}
 else if(pide)mira(1).then(()=>{if(E)abre();else location.replace('bombo.html')});
 setTimeout(()=>mira(),pide?0:1200);setInterval(()=>mira(),15000);document.addEventListener('visibilitychange',()=>mira());
 addEventListener('hashchange',()=>{if(location.hash==='#bombo'){quitaH();if(E)abre()}})})();
