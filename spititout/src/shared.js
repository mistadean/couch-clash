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
/* ---------- The used pile ----------
   Every clue has a 5 letter id made from its words, and a pile is {id: the day it was last seen}. Written down it is 8 letters a clue: the id, then the day.
   Each phone keeps its player's own pile, the TV keeps one too, and the phone keeps a copy on the worker in case the browser forgets */
function cid(t){return('0000'+(hash(t)%60466176).toString(36)).slice(-5)}
function hash(t){let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h}
const today=()=>Math.max(2,Math.floor((Date.now()-1767225600000)/864e5));/* days since 2026. 1 means "maybe, from before piles existed" */
const pack8=m=>Object.keys(m).map(i=>i+('00'+m[i].toString(36)).slice(-3)).join('');
function open8(s,m){m=m||{};s=String(s||'');for(let i=0;i+8<=s.length;i+=8){const k=s.slice(i,i+5),d=parseInt(s.slice(i+5,i+8),36)||1;if(!(m[k]>=d))m[k]=d}return m}
/* people who played before piles existed: nobody wrote down what they saw, so everything from back then counts as a maybe */
function oldPile(){const m={},f=q=>{m[cid(q.q)]=1};BOARDS.slice(0,25).forEach(b=>{b.cats.forEach(c=>c.qs.forEach(f));f(b.final)});HARD.slice(0,10).forEach(b=>b.forEach(c=>c.qs.forEach(f)));PICS.slice(0,1).concat(PICS.slice(5,11)).forEach(c=>c.qs.forEach(f));return m}
/* the copy on the worker. Gives back null if it can't be reached, and the game carries on without it */
function cloud(o){return new Promise(done=>{setTimeout(()=>done(null),4000);fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)}).then(r=>r.ok?r.json():null).then(done).catch(()=>done(null))})}
const pile=was=>get('sp_seen')!=null?open8(get('sp_seen')):was?oldPile():{};
/* why someone is contesting: first list if the answer was marked wrong, second if it was marked right */
const WHY=[['It was the right answer','The AI misheard','More than one answer fits','The clue or answer is wrong'],['That was not the right answer','The AI misheard','They ran out of time','The clue or answer is wrong']];
const PRE='ccspit-v1-',HOLD=5000,/* how long you get to say it */START=3000;/* and how long after winning the buzz you get to start */
function peerOpts(){const o={debug:0};if(LOCAL&&QS.get('peerport')){o.host=location.hostname;o.port=+QS.get('peerport');o.path='/';o.secure=false}return o}
/* The connection refuses any message over 16 KB, and a photo is bigger than that. So long ones go in pieces, and whole() puts them back together on the other side */
const tell=(c,m)=>{if(!c||!c.open)return;try{const s=JSON.stringify(m);if(s.length<5000)return void c.send(m);const u=encodeURIComponent(s),n=Math.ceil(u.length/12000),k=Math.random().toString(36).slice(2,8);for(let i=0;i<n;i++)c.send({t:'bit',k:k,i:i,n:n,s:u.slice(i*12000,(i+1)*12000)})}catch(e){}};
function whole(c,m){if(!m||m.t!=='bit')return m;const n=m.n|0,i=m.i|0;if(n<1||n>40||i<0||i>=n||typeof m.s!=='string'||m.s.length>12000)return null;let b=c.bits;if(!b||b.k!==m.k)b=c.bits={k:m.k,n:n,got:0,l:[]};if(n!==b.n||b.l[i]!=null)return null;b.l[i]=m.s;if(++b.got<n)return null;c.bits=null;try{return JSON.parse(decodeURIComponent(b.l.join('')))}catch(e){return null}}
/* asks the AI. Gives back {heard, ok} or {fail} */
function ask(o){return new Promise(done=>{let over=false;const end=v=>{if(!over){over=true;done(v)}};setTimeout(()=>end({fail:'slow'}),10000);
  fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)}).then(r=>r.json()).then(r=>end(r.why?{fail:r.why,heard:r.heard}:r)).catch(()=>end({fail:'net'}))})}
/* the mouth on the phone's button. o = how far it is open, 0 to 1. lips() is in cast.js */
const MOUTH='<canvas width="400" height="330" aria-hidden="true"></canvas>';
function gape(box,o,lip){o=Math.max(0,Math.min(1,o));const c=box.firstChild;if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,400,330);lips(g,o,lip);/* shut lips only fill the top of the picture, so sit them in the middle */c.style.transform='translateY('+Math.round((1-o)*13)+'%)'}
