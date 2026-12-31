/* El bombo (31/12/2026): si estás apuntado, te avisa en cualquier página de la web (y en el juego) cuando te toca.
   Solo pregunta al servidor quien se ha metido en el bombo en las últimas 20 horas. */
(()=>{let id='',t=0;try{id=localStorage.getItem('arbuioBombo')||'';t=+localStorage.getItem('arbuioBomboT')||0}catch(_){return}
 if(!id||Date.now()-t>72e6)return;
 const U='https://oqkhitesgqrwufqqofca.supabase.co/rest/v1/rpc/',K='sb_publishable_jYwp77CISNIIuKKOuq1I7w_0XewPWcC';
 let ult=0,fin=false,cerr='';try{cerr=sessionStorage.getItem('arbuioBomboX')||''}catch(_){}
 const quita=()=>{const v=document.getElementById('bmb-av');if(v)v.remove()};
 const pinta=e=>{const k=e.premio?'p'+e.bombo+e.premio:e.num&&!(e.salidos||[]).some(x=>x.premio===2)?'n'+e.bombo:'';const v=document.getElementById('bmb-av');
  if(!k||cerr===k||(!e.premio&&/juego/.test(location.pathname))){quita();return}if(v&&v.dataset.k===k)return;quita();
  const d=document.createElement('div');d.id='bmb-av';d.dataset.k=k;d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:2147483000;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:10px;border-radius:14px;box-shadow:0 8px 26px rgba(0,0,0,.45);color:#fff;font:600 16px/1.3 Barlow,system-ui,sans-serif;background:'+(e.premio?'#d7262e;padding:16px 14px':'#0d5c34;padding:8px 12px;font-size:14px');
  const a=document.createElement('a');a.href='bombo.html';a.style.cssText='flex:1;color:#fff;text-decoration:none';
  a.textContent=e.premio?'🎉 ¡Te ha tocado en el bombo! '+(e.premio===1?'Primer':'Segundo')+' premio · n.º '+e.num+'. Toca para ver tu clave y recoge tu sobre.':'🎟️ Estás en el bombo con el n.º '+e.num+'. Si te toca, te avisamos aquí.';
  const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Cerrar');x.textContent='×';x.style.cssText='flex:none;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.2);color:#fff;font-size:22px;line-height:1;cursor:pointer';
  x.onclick=ev=>{ev.stopPropagation();cerr=k;try{sessionStorage.setItem('arbuioBomboX',k)}catch(_){}quita()};
  d.append(a,x);document.body.appendChild(d);if(!e.premio)setTimeout(()=>x.click(),8000);if(e.premio&&navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(_){}};
 const mira=async()=>{if(fin||document.hidden||Date.now()-ult<5000)return;ult=Date.now();try{const r=await fetch(U+'bombo_estado',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({p_id:id})});if(!r.ok)return;const e=await r.json();if(!e.hay||!e.num){quita();fin=!e.hay;return}pinta(e)}catch(_){}};
 setTimeout(mira,1200);setInterval(mira,15000);document.addEventListener('visibilitychange',mira)})();
