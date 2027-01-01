/* Shared by the TV and the phones */
const QS=new URLSearchParams(location.search),TV=!(QS.get('join')||QS.has('pad'))&&(QS.has('tv')||Math.min(screen.width,screen.height)>500);
const $=i=>document.getElementById(i),COL=['#ff4a36','#1297a8','#8a4fd8','#1f9d55','#e0358b','#2f6fde','#b36b00','#5b6472'];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),AI=LOCAL&&QS.get('ai')||'https://spit-it-out.dean-kozanitis.workers.dev';
/* Phones and TV talk over the same free PeerJS link the rest of Couch Clash uses. */
/* Every build has its own number. A page that finds a newer one reloads itself, so a TV and a phone never run different versions.
   f says if now is a good time to reload. It tries each new number only once, in case the site is still updating */
const VER='@VER@';
function fresher(f){const u=new URL(location.href);u.search='';u.hash='';return fetch(u.href.replace(/[^/]*$/,'')+'version.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():VER).then(v=>{v=v.trim();if(!/^[0-9a-f]{8}$/.test(v)||v===VER||QS.get('u')===v||(f&&!f()))return false;const q=new URLSearchParams(location.search);q.set('u',v);location.replace(location.pathname+'?'+q);return true}).catch(()=>false)}
/* a clip is named after its words, so the host can never read a different question from the one on screen */
function clipName(t){let h=5381,g=52711;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h=(h*33^c)>>>0;g=(g*31+c)>>>0}return h.toString(36)+g.toString(36)}
const PRE='ccspit-v1-',HOLD=5000;/* how long you get to say it */
function peerOpts(){const o={debug:0};if(LOCAL&&QS.get('peerport')){o.host=location.hostname;o.port=+QS.get('peerport');o.path='/';o.secure=false}return o}
const tell=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(e){}};
/* asks the AI. Gives back {heard, ok} or {fail} */
function ask(o){return new Promise(done=>{let over=false;const end=v=>{if(!over){over=true;done(v)}};setTimeout(()=>end({fail:'slow'}),10000);
  fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)}).then(r=>r.json()).then(r=>end(r.why?{fail:r.why,heard:r.heard}:r)).catch(()=>end({fail:'net'}))})}
/* The host is a mouth. o = how far it is open, 0 to 1. Plain canvas lines only: the Samsung TV browser draws the SVG version as a box */
const MOUTH='<canvas width="400" height="330" aria-hidden="true"></canvas>';
function gape(box,o,lip){o=Math.max(0,Math.min(1,o));const c=box.firstChild;if(!c)return;const g=c.getContext('2d'),X0=48,X1=352,N=40;g.clearRect(0,0,400,330);
  const curve=(a,b,z,t)=>a*(1-t)*(1-t)+2*b*t*(1-t)+z*t*t,top=x=>x<200?curve(110,82,92,(x-X0)/152):curve(92,82,110,(x-200)/152),low=x=>curve(110,122+o*285,110,(x-X0)/304);
  const fill=(col,hi,lo)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=N;i++){const x=X0+(X1-X0)*i/N;if(i)g.lineTo(x,hi(x));else g.moveTo(x,hi(x))}for(let i=N;i>=0;i--){const x=X0+(X1-X0)*i/N;g.lineTo(x,Math.max(hi(x),lo(x)))}g.closePath();g.fill()};
  g.fillStyle=lip||'#ff4a36';g.beginPath();g.moveTo(8,112);g.quadraticCurveTo(110,12,168,40);g.quadraticCurveTo(200,54,232,40);g.quadraticCurveTo(290,12,392,112);g.quadraticCurveTo(200,210+o*300,8,112);g.closePath();g.fill();
  fill('#3a0d1d',top,low);
  const cy=170+o*95,tongue=x=>{const d=1-Math.pow((x-200)/105,2);return d>0?cy-62*Math.sqrt(d):999};
  fill('#ff8d86',x=>Math.min(low(x),Math.max(top(x),tongue(x))),low);
  fill('#ffffff',top,x=>Math.min(low(x),108+13*(1-Math.pow((x-200)/150,2))))}
