/* Shared by the TV and the phones */
const QS=new URLSearchParams(location.search),TV=!(QS.get('join')||QS.has('pad'))&&(QS.has('tv')||Math.min(screen.width,screen.height)>500);
const $=i=>document.getElementById(i),COL=['#ff4a36','#1297a8','#8a4fd8','#1f9d55','#e0358b','#2f6fde','#b36b00','#5b6472'];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),AI=LOCAL&&QS.get('ai')||'https://spit-it-out.dean-kozanitis.workers.dev';
/* Phones and TV talk over the same free PeerJS link the rest of Couch Clash uses. */
const PRE='ccspit-v1-',HOLD=5000;/* how long you get to say it */
function peerOpts(){const o={debug:0};if(LOCAL&&QS.get('peerport')){o.host=location.hostname;o.port=+QS.get('peerport');o.path='/';o.secure=false}return o}
const tell=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(e){}};
/* asks the AI. Gives back {heard, ok} or {fail} */
function ask(o){return new Promise(done=>{let over=false;const end=v=>{if(!over){over=true;done(v)}};setTimeout(()=>end({fail:'slow'}),10000);
  fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)}).then(r=>r.json()).then(r=>end(r.why?{fail:r.why,heard:r.heard}:r)).catch(()=>end({fail:'net'}))})}
/* The host is a mouth. o = how far it is open, 0 to 1 */
const MOUTH='<svg viewBox="0 0 400 290" aria-hidden="true"><defs><clipPath id="mc"><path class="mi"/></clipPath></defs><path class="mo"/><g clip-path="url(#mc)"><rect width="400" height="290" fill="#3a0d1d"/><ellipse class="mt" cx="200" rx="105" ry="62"/><path d="M50 60h300v48q-150 26-300 0z" fill="#fff"/></g></svg>';
function gape(box,o){o=Math.max(0,Math.min(1,o));const s=box.firstChild;if(!s)return;s.querySelector('.mo').setAttribute('d','M8 112Q110 12 168 40Q200 54 232 40Q290 12 392 112Q200 '+(210+o*300)+' 8 112z');s.querySelector('.mi').setAttribute('d','M48 110Q125 82 200 92Q275 82 352 110Q200 '+(122+o*285)+' 48 110z');s.querySelector('.mt').setAttribute('cy',170+o*95)}
