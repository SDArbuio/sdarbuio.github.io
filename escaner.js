/* Escáner del cartel del bombo dentro de la web y de la app (01/01/2027, idea del usuario): así el número se queda donde se escanea,
   sea el móvil que sea. Si alguien escanea el QR de un sobre, le lleva a su apartado de Cromos con el código puesto, sin canjearlo.
   La imagen de la cámara no sale del móvil. Si el navegador no sabe leer QR, usa jsqr.js (jsQR 1.4.0, licencia Apache 2.0). */
(()=>{let O=null,V=null,flujo=null,lee=null,vivo=false,foco=null,malo='';
 const estilo=()=>{const s=document.createElement('style');s.textContent=`
.esc-ov{position:fixed;inset:0;z-index:200;background:#04140b;color:#fff;display:grid;grid-template-rows:auto 1fr auto;font:600 18px/1.4 Barlow,system-ui,sans-serif;text-align:center}
.esc-ov[hidden]{display:none}
.esc-ca{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(12px + env(safe-area-inset-top)) 16px 12px}
.esc-ca h2{margin:0;font:900 30px/1 "Big Shoulders Display",Impact,sans-serif;text-align:left}.esc-ca h2:focus{outline:none}
.esc-ca button{width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:27px;line-height:1;cursor:pointer}
.esc-vi{position:relative;overflow:hidden;min-height:0}.esc-vi video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.esc-vi i{position:absolute;left:50%;top:50%;width:min(68vw,46vh,340px);aspect-ratio:1;transform:translate(-50%,-50%);border:4px solid #ffd23f;border-radius:22px;box-shadow:0 0 0 200vmax rgba(4,20,11,.55)}
.esc-pi{padding:16px 18px calc(18px + env(safe-area-inset-bottom));display:grid;gap:12px;justify-items:center}.esc-pi p{margin:0;max-width:34em}
.esc-pi .mal{color:#ffd23f}
.esc-pi label{display:inline-block;padding:13px 20px;border-radius:12px;background:#fff;color:#13251a;font-weight:700;cursor:pointer}.esc-pi input{position:absolute;opacity:0;width:1px;height:1px}.esc-pi input:focus-visible+label,.esc-ca button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}`;document.head.appendChild(s)};
 const msg=(t,mal)=>{const m=O.querySelector('#esc-m');if(m.textContent!==t)m.textContent=t;m.className=mal?'mal':''};
 const lector=async()=>{if(lee)return lee;
  try{if('BarcodeDetector' in window&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code')){const d=new BarcodeDetector({formats:['qr_code']});return lee=async c=>{const r=await d.detect(c);return r.map(x=>x.rawValue)}}}catch(_){}
  if(!window.jsQR)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='jsqr.js';s.onload=ok;s.onerror=()=>{s.remove();ko(new Error('jsqr'))};document.head.appendChild(s)});
  return lee=async c=>{const x=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height),r=window.jsQR(x.data,c.width,c.height);return r&&r.data?[r.data]:[]}};
 const lienzo=(f,w,h,max)=>{const k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d',{willReadFrequently:true}).drawImage(f,0,0,c.width,c.height);return c};
 /* ¿Es nuestro? Devuelve {bombo:1}, {codigo:'…'} o null */
 const mio=t=>{t=String(t||'').trim();try{const u=new URL(t);if(!/^(www\.)?sdarbuio\.com$/i.test(u.hostname))return null;if(/^\/bombo(\.html)?\/?$/.test(u.pathname))return {bombo:1};const c=u.searchParams.get('codigo');return c?{codigo:c.slice(0,12)}:null}catch(_){return /^[A-Za-z0-9]{4}-?[A-Za-z0-9]{4}$/.test(t)?{codigo:t}:null}};
 const para=()=>{vivo=false;if(flujo){flujo.getTracks().forEach(x=>x.stop());flujo=null}if(V)V.srcObject=null};
 const cierra=()=>{para();if(!O||O.hidden)return;O.hidden=true;document.body.style.overflow='';if(foco&&foco.isConnected)foco.focus()};
 const usa=async L=>{const m=L.map(mio).find(Boolean);
  if(!m){if(L.length&&malo!==L[0]){malo=L[0];msg('Ese QR no es del Arbuio. Busca el cartel del bombo.',1)}return false}
  para();if(navigator.vibrate)try{navigator.vibrate(80)}catch(_){}
  if(m.codigo){cierra();location.hash='cromos';setTimeout(()=>{const d=document.getElementById('cod-sobre'),i=document.getElementById('cs-cod'),f=document.getElementById('cs-form');if(!d||!i||!f)return;d.open=true;i.value=m.codigo.toUpperCase();d.scrollIntoView({block:'center'});f.querySelector('button').focus()},500);return true}
  msg('Metiéndote en el bombo…');const r=window.bomboEntra?await window.bomboEntra():{ok:false};
  if(r.ok){cierra();r.abre();return true}
  msg(r.motivo==='cerrado'?'El bombo está cerrado. Se abre los días de partido en Basteita.':r.motivo==='lleno'?'El bombo ya está lleno.':'No hay conexión. Cierra y prueba otra vez en un momento.',1);return true};
 const bucle=async()=>{let L=null;try{L=await lector()}catch(_){if(vivo)msg('No se ha podido cargar el lector. Mira la conexión y vuelve a abrirlo.',1);return}
  while(vivo){if(V.readyState>=2&&V.videoWidth){try{const r=await L(lienzo(V,V.videoWidth,V.videoHeight,720));if(!vivo)return;if(r.length&&await usa(r))return}catch(_){}}await new Promise(r=>setTimeout(r,160))}};
 const foto=async f=>{if(!f)return;msg('Leyendo la foto…');let u='';try{u=URL.createObjectURL(f);const im=new Image();await new Promise((ok,ko)=>{im.onload=ok;im.onerror=ko;im.src=u});const L=await lector();let r=[];for(const m of [1400,900,500]){r=await L(lienzo(im,im.naturalWidth,im.naturalHeight,m));if(r.length)break}
   malo='';if(!r.length)msg('No se ve ningún QR en la foto. Hazla más de cerca y de frente.',1);else await usa(r)}catch(_){msg('No se ha podido leer la foto. Prueba otra vez.',1)}finally{if(u)URL.revokeObjectURL(u)}};
 window.arbEscanea=async()=>{
  if(!O){estilo();O=document.createElement('div');O.className='esc-ov';O.hidden=true;O.setAttribute('role','dialog');O.setAttribute('aria-modal','true');O.setAttribute('aria-labelledby','esc-h');
   O.innerHTML='<div class="esc-ca"><h2 id="esc-h" tabindex="-1">Escanea el bombo</h2><button type="button" aria-label="Cerrar">×</button></div><div class="esc-vi"><video playsinline muted autoplay aria-label="Cámara"></video><i aria-hidden="true"></i></div><div class="esc-pi"><p id="esc-m" role="status"></p><input type="file" id="esc-f" accept="image/*" capture="environment"><label for="esc-f">📷 No lo lee: hacer una foto</label></div>';
   document.body.appendChild(O);V=O.querySelector('video');V.muted=true;O.querySelector('.esc-ca button').onclick=cierra;
   O.querySelector('#esc-f').onchange=e=>{const f=e.target.files[0];foto(f).then(()=>{e.target.value=''})};
   O.addEventListener('keydown',e=>{if(e.key==='Escape')return cierra();if(e.key!=='Tab')return;const a=O.querySelector('.esc-ca button'),z=O.querySelector('#esc-f');if(e.shiftKey&&document.activeElement!==z){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
   addEventListener('pagehide',para);document.addEventListener('visibilitychange',()=>{if(O.hidden)return;if(document.hidden)para();else if(!flujo)camara()})}
  foco=document.activeElement;malo='';O.hidden=false;document.body.style.overflow='hidden';O.querySelector('#esc-h').focus();camara()};
 const camara=async()=>{if(vivo)return;vivo=true;msg('Apunta al QR del cartel del bombo.');
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('sin camara');const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
   if(!vivo||O.hidden){s.getTracks().forEach(x=>x.stop());return}flujo=s;V.srcObject=s;await V.play().catch(()=>{});bucle()}
  catch(e){vivo=false;if(!O.hidden)msg(e&&e.name==='NotAllowedError'?'No has dado permiso para la cámara. Puedes hacer una foto del QR con el botón de abajo.':'No se ha podido abrir la cámara. Haz una foto del QR con el botón de abajo.',1)}};
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-escanea]')){e.preventDefault();arbEscanea()}})})();
