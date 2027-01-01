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
const PRE='ccspit-v1-',HOLD=5000;/* how long you get to say it */
function peerOpts(){const o={debug:0};if(LOCAL&&QS.get('peerport')){o.host=location.hostname;o.port=+QS.get('peerport');o.path='/';o.secure=false}return o}
const tell=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(e){}};
/* asks the AI. Gives back {heard, ok} or {fail} */
function ask(o){return new Promise(done=>{let over=false;const end=v=>{if(!over){over=true;done(v)}};setTimeout(()=>end({fail:'slow'}),10000);
  fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)}).then(r=>r.json()).then(r=>end(r.why?{fail:r.why,heard:r.heard}:r)).catch(()=>end({fail:'net'}))})}
/* The host is a mouth. o = how far it is open, 0 to 1. Plain canvas lines only: the Samsung TV browser draws the SVG version as a box */
const MOUTH='<canvas width="400" height="330" aria-hidden="true"></canvas>';
function gape(box,o,lip){o=Math.max(0,Math.min(1,o));const c=box.firstChild;if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,400,330);lips(g,o,lip)}
function lips(g,o,lip){const X0=48,X1=352,N=40;
  const curve=(a,b,z,t)=>a*(1-t)*(1-t)+2*b*t*(1-t)+z*t*t,top=x=>x<200?curve(110,82,92,(x-X0)/152):curve(92,82,110,(x-200)/152),low=x=>curve(110,122+o*285,110,(x-X0)/304);
  const fill=(col,hi,lo)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=N;i++){const x=X0+(X1-X0)*i/N;if(i)g.lineTo(x,hi(x));else g.moveTo(x,hi(x))}for(let i=N;i>=0;i--){const x=X0+(X1-X0)*i/N;g.lineTo(x,Math.max(hi(x),lo(x)))}g.closePath();g.fill()};
  g.fillStyle=lip||'#ff4a36';g.beginPath();g.moveTo(8,112);g.quadraticCurveTo(110,12,168,40);g.quadraticCurveTo(200,54,232,40);g.quadraticCurveTo(290,12,392,112);g.quadraticCurveTo(200,210+o*300,8,112);g.closePath();g.fill();
  fill('#3a0d1d',top,low);
  const cy=170+o*95,tongue=x=>{const d=1-Math.pow((x-200)/105,2);return d>0?cy-62*Math.sqrt(d):999};
  fill('#ff8d86',x=>Math.min(low(x),Math.max(top(x),tongue(x))),low);
  fill('#ffffff',top,x=>Math.min(low(x),108+13*(1-Math.pow((x-200)/150,2))))}
/* The hosts. Both original. Him: copper quiff, plum velvet suit, gold bow tie. Her: big dark curls, emerald suit, gold hoops. Same skinny microphone. m = mood, t = time in ms */
function guy(c,o,m,t,her){const SK=her?'#a9694a':'#eab08a',SH=her?'#85492f':'#c98a62',EA=her?'#98593d':'#d99a70',S1=her?'#0d7a5f':'#7c2160',S2=her?'#0a5f4a':'#5e1548',S3=her?'#06382c':'#3d0c2f';if(!c)return;const g=c.getContext('2d'),E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},P=(f,d)=>{g.fillStyle=f;g.beginPath();d();g.closePath();g.fill()};
  if(m==='loud')o=Math.max(o,.55+.3*Math.sin(t/90));if(m==='yes')o=Math.max(o,.28);o=Math.min(1,o);const s=t/1000;
  g.clearRect(0,0,480,600);
  P(S1,()=>{g.moveTo(22,600);g.bezierCurveTo(30,480,90,455,180,432);g.lineTo(300,432);g.bezierCurveTo(390,455,450,480,458,600)});
  P(S2,()=>{g.moveTo(22,600);g.bezierCurveTo(30,500,60,475,96,459);g.lineTo(116,600)});P(S2,()=>{g.moveTo(458,600);g.bezierCurveTo(450,500,420,475,384,459);g.lineTo(364,600)});
  P('#fdfbff',()=>{g.moveTo(186,432);g.lineTo(294,432);g.lineTo(240,590)});
  P(S3,()=>{g.moveTo(182,428);g.lineTo(128,470);g.lineTo(160,492);g.lineTo(142,506);g.lineTo(240,600);g.lineTo(196,462)});P(S3,()=>{g.moveTo(298,428);g.lineTo(352,470);g.lineTo(320,492);g.lineTo(338,506);g.lineTo(240,600);g.lineTo(284,462)});
  E(240,520,5,5,'#14123a');E(240,548,5,5,'#14123a');
  P(SH,()=>{g.moveTo(204,380);g.lineTo(276,380);g.lineTo(282,440);g.lineTo(240,458);g.lineTo(198,440)});
  if(her){g.strokeStyle='#ffc53a';g.lineWidth=6;g.beginPath();g.moveTo(196,436);g.quadraticCurveTo(240,500,284,436);g.stroke();E(240,474,10,12,'#ffc53a')}else{P('#ffc53a',()=>{g.moveTo(240,452);g.lineTo(188,428);g.lineTo(188,484);g.lineTo(240,460);g.lineTo(292,484);g.lineTo(292,428)});E(240,456,12,13,'#e09a12')}
  g.save();const shake=m==='no'?Math.sin(t/95)*7:0,bob=Math.sin(s*1.7)*3-o*9-(m==='yes'?Math.abs(Math.sin(t/170))*12:0);g.translate(240+shake,400+bob);g.rotate((m==='think'?.07:0)+Math.sin(s*1.1)*.018+(m==='loud'?Math.sin(t/70)*.03:0));g.translate(-240,-400);
  const chin=(her?408:418)+o*26;if(her)[[120,128,60],[190,86,60],[276,82,62],[356,124,60],[92,200,58],[388,196,58],[84,286,54],[396,282,54],[102,362,48],[378,360,48],[240,110,100]].forEach((q,i)=>E(q[0],q[1]+Math.sin(s*1.6+i)*2,q[2],q[2],i%2?'#2b1620':'#351c28'));E(122,272,20,31,EA);E(358,272,20,31,EA);E(122,272,10,18,SH);E(358,272,10,18,SH);
  P(SK,()=>{g.moveTo(124,230);g.bezierCurveTo(120,110,360,110,356,230);g.bezierCurveTo(360,320,338,chin,240,chin);g.bezierCurveTo(142,chin,120,320,124,230)});
  E(168,318,25,15,'rgba(224,92,74,.28)');E(312,318,25,15,'rgba(224,92,74,.28)');
  if(her){[122,358].forEach(x=>{g.strokeStyle='#ffc53a';g.lineWidth=6;g.beginPath();g.ellipse(x,326,17,23,0,0,7);g.stroke()});[[142,166,40],[196,132,46],[254,126,46],[310,142,44],[346,178,34]].forEach((q,i)=>{E(q[0],q[1],q[2],q[2]*.8,i%2?'#351c28':'#42242f');E(q[0]-8,q[1]-12,q[2]*.4,q[2]*.2,'#5d3643')})}else{P('#b4481c',()=>{g.moveTo(116,252);g.bezierCurveTo(92,130,140,34,262,40);g.bezierCurveTo(372,30,400,150,364,252);g.bezierCurveTo(354,214,350,190,330,172);g.bezierCurveTo(262,196,190,186,152,170);g.bezierCurveTo(134,196,128,216,116,252)});
  P('#dd6a2c',()=>{g.moveTo(146,160);g.bezierCurveTo(150,84,230,56,322,78);g.bezierCurveTo(254,80,186,104,172,168)});P('#dd6a2c',()=>{g.moveTo(226,178);g.bezierCurveTo(236,128,290,104,350,126);g.bezierCurveTo(304,130,270,148,262,180)})}
  const wink=(t%4300)<130||(t%4300>260&&t%4300<350&&m!=='loud'),eh=wink?2:m==='loud'?27:m==='yes'?16:21,lx=m==='think'?6:Math.sin(s*.6)*4,ly=m==='think'?-8:0;
  [192,288].forEach((x,i)=>{E(x,258,25,eh,'#fff');if(!wink){E(x+lx,258+ly,11,Math.min(12,eh),her?'#5a3416':'#2c6d5f');E(x+lx,258+ly,6,6,'#12101f');E(x+lx+4,254+ly,3,3,'#fff')}
    const up=m==='loud'?-24:m==='yes'?-13:m==='think'&&i?-20:m==='no'?2:-o*9,tilt=(m==='no'?-11:m==='loud'?0:6)*(i?1:-1);if(her&&!wink){g.strokeStyle='#1c0d14';g.lineWidth=6;g.beginPath();g.moveTo(x+(i?-24:24),258-eh*.5);g.quadraticCurveTo(x,258-eh*1.45,x+(i?27:-27),258-eh*.6);g.lineTo(x+(i?37:-37),258-eh*1.05);g.stroke()}g.strokeStyle=her?'#2b1620':'#8f3512';g.lineWidth=her?8:13;g.lineCap='round';g.beginPath();g.moveTo(x-27,222+up-tilt*(i?-1:1)*(i?-1:1)*-.5);g.quadraticCurveTo(x,208+up,x+27,222+up+tilt*.5);g.stroke()});
  g.strokeStyle=SH;g.lineWidth=7;g.beginPath();g.moveTo(244,262);g.quadraticCurveTo(262,304,246,311);g.quadraticCurveTo(236,314,228,307);g.stroke();
  g.save();g.translate(240-200*.38,300);g.scale(.38,.34);lips(g,o,her?'#e0245e':'#e2402f');g.restore();g.restore();
  g.strokeStyle='#c9cde8';g.lineWidth=7;g.beginPath();g.moveTo(388,590);g.lineTo(326,468);g.stroke();E(322,460,15,17,'#14123a');E(318,455,5,6,'#5b66ff');
  E(374,566,31,24,SK);g.strokeStyle=SH;g.lineWidth=4;[0,1,2].forEach(i=>{g.beginPath();g.moveTo(352+i*11,552-i*3);g.lineTo(362+i*11,574-i*3);g.stroke()});
  P('#05061f',()=>{g.rect(0,574,480,26)});P('#ffc53a',()=>{g.rect(0,570,480,6)})}
