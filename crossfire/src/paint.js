/* Shared by the TV and the phones: the look of the battlefield. No player's plan is ever sent to the TV before they lock in, and the TV never draws one. */
/* a phone gets the join page, anything bigger becomes the TV. ?tv forces the TV */
const QS=new URLSearchParams(location.search),TV=!(QS.get('join')||QS.has('pad'))&&(QS.has('tv')||Math.min(screen.width,screen.height)>500);
const $=i=>document.getElementById(i),PI=Math.PI,COL=['#ff7a33','#57a9d9','#e8bf3a','#79b85f','#d6485e','#e9e2cf'];
const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=B.rnd,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=B.fresh(4),ME=-1,WHO=[],mode='idle',whole=get('xf_zoom')!=='1',sound=true,ghost=null,plan={gun:0,ang:60,pow:55,arm:'shell',moves:{}};
/* the tank I'm firing this turn. Always undefined on the TV */
const myGun=()=>ME<0?undefined:S.tanks[plan.gun],minX=x=>clamp(x,151,W-151),goX=t=>plan.moves[t.id]?minX(t.x+plan.moves[t.id]*78):t.x;
const ICON={shell:'<circle cx="12" cy="11" r="5"/>',heavy:'<circle cx="12" cy="11" r="9"/>',cluster:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="13" r="3"/><circle cx="12" cy="17" r="3"/><circle cx="19" cy="13" r="3"/>',roller:'<path d="M1 7l22 11v3H1z" opacity=".45"/><circle cx="9" cy="6" r="5"/>',fire:'<path d="M12 0c1 6 7 7 7 14a7 7 0 01-14 0c0-3 2-4 3-7 1 2 2 2 2 3 2-3 2-6 2-10z"/>',dome:'<path d="M2 19a10 10 0 0120 0h-3a7 7 0 00-14 0z"/><circle cx="12" cy="17" r="2.5"/>'};
const TIP={shell:'A solid, dependable shell',heavy:'Heavy: one huge blast',cluster:'Cluster: splits into five at the top of its arc',roller:'Roller: lands, then runs downhill',fire:'Fire: burns along the ground',dome:'Shield: shells bounce off, but you don\'t fire'};

/* ---------- Sound ---------- */
let ac=null;
function wake(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(A)try{ac=new A()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume()}
function tone(a,b,t,v,type,d){if(!ac||!sound)return;const n=ac.currentTime+(d||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+t+.02)}
function hiss(t,v,f0,f1){if(!ac||!sound)return;const n=ac.currentTime,l=Math.floor(ac.sampleRate*t),b=ac.createBuffer(1,l,ac.sampleRate),q=b.getChannelData(0);for(let i=0;i<l;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/l,2);const s=ac.createBufferSource(),w=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;w.type='lowpass';w.frequency.setValueAtTime(f0,n);w.frequency.exponentialRampToValueAtTime(f1,n+t);g.gain.value=v;s.connect(w);w.connect(g);g.connect(ac.destination);s.start(n)}
const sfx={tick:()=>tone(900,820,.03,.05,'square'),lock:()=>{tone(150,90,.1,.3,'square');tone(110,70,.14,.3,'square',.1)},fire:()=>{hiss(.35,.55,1800,160);tone(130,42,.25,.5)},boom:r=>{const k=r/50;hiss(.55+k*.4,Math.min(1,.5+k*.3),1500,60);tone(95,28,.5+k*.3,.6)},ping:()=>tone(1500,700,.35,.2,'triangle'),splash:()=>hiss(.5,.3,2600,500),out:()=>{tone(200,60,.8,.3,'sawtooth')},win:()=>[196,247,294,392].forEach((f,i)=>tone(f,f,.32,.18,'triangle',i*.15)),whistle:()=>tone(1500,420,1.7,.035,'sine',.7)};

/* ---------- Painting ---------- */
const cv=$('view'),g=cv.getContext('2d'),Hh=900;let W=B.W,Q=TV?1.25:1.5;
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const bg=sheet(1700,900),land=sheet(W*Q,Hh*Q),lg=land.getContext('2d');
(function(){ /* misty hills, far to near */
  const b=bg.getContext('2d'),s=b.createLinearGradient(0,0,0,820);s.addColorStop(0,'#6f9197');s.addColorStop(.5,'#a9bcae');s.addColorStop(.85,'#ecdcb2');s.addColorStop(1,'#f3e2b4');b.fillStyle=s;b.fillRect(0,0,1700,900);
  const h=b.createRadialGradient(1130,520,10,1130,520,360);h.addColorStop(0,'rgba(255,240,196,.95)');h.addColorStop(.12,'rgba(255,232,178,.6)');h.addColorStop(1,'rgba(255,226,170,0)');b.fillStyle=h;b.fillRect(700,100,900,800);
  b.fillStyle='#fff4d2';b.beginPath();b.arc(1130,520,34,0,7);b.fill();
  [['#b7c2ae',560,95,.0052,1],['#93aaa1',620,80,.0068,4],['#708f8c',690,64,.0085,2],['#547673',755,44,.011,6]].forEach(([c,y,a,f,p],k)=>{b.fillStyle=c;b.beginPath();b.moveTo(0,900);for(let x=0;x<=1700;x+=6)b.lineTo(x,y+Math.sin(x*f+p)*a*.6+Math.sin(x*f*2.3+p*2)*a*.32+Math.abs(Math.sin(x*f*4.1+p))*-a*.22);b.lineTo(1700,900);b.fill();
    const m=b.createLinearGradient(0,y-20,0,y+130);m.addColorStop(0,'rgba(243,226,180,0)');m.addColorStop(1,'rgba(243,226,180,.4)');b.fillStyle=m;b.fillRect(0,y-20,1700,150);
    if(k>1){b.fillStyle=c;for(let i=0;i<46;i++){const x=(i*97+k*53)%1700,yy=y+Math.sin(x*f+p)*a*.6+Math.sin(x*f*2.3+p*2)*a*.32-Math.abs(Math.sin(x*f*4.1+p))*a*.22+4,t=9+(i*7%10);b.beginPath();b.moveTo(x-t*.3,yy);b.lineTo(x,yy-t*1.7);b.lineTo(x+t*.3,yy);b.fill()}}});
})();
let show=[],first=[],scars=[],d0=1e9,d1=-1;
const dirt=(a,b)=>{d0=Math.min(d0,a);d1=Math.max(d1,b)};
function newLand(){
  if(W!==S.W||land.width!==S.W*(S.W>1500?TV?1:1.25:TV?1.25:1.5)){W=S.W;Q=W>1500?TV?1:1.25:TV?1.25:1.5;land.width=W*Q;land.height=Hh*Q}B.size(W);show=S.top.slice();first=S.first||S.top.slice();S.first=first;scars=S.scars||(S.scars=[]);dirt(0,W)}
/* only the strip that changed is painted again, which keeps craters cheap on a TV */
function paintLand(){
  const A=Math.max(0,Math.floor((d0-14)/4)*4),Z=Math.min(W,Math.ceil((d1+14)/4)*4),a=Math.max(0,A-24),b=Math.min(W,Z+24),c=lg;d0=1e9;d1=-1;
  c.setTransform(Q,0,0,Q,0,0);c.save();c.beginPath();c.rect(A,0,Z-A,Hh);c.clip();c.clearRect(A,0,Z-A,Hh);
  c.save();c.beginPath();c.moveTo(a,Hh);for(let x=a;x<=b;x+=2)c.lineTo(x,show[x]);c.lineTo(b,Hh);c.closePath();c.clip();
  const f=c.createLinearGradient(0,400,0,900);f.addColorStop(0,'#6b5a3c');f.addColorStop(.5,'#4c3f2e');f.addColorStop(1,'#2a2622');c.fillStyle=f;c.fillRect(a,0,b-a,Hh);
  const a12=Math.floor(a/12)*12;for(let k=1;k<8;k++){c.strokeStyle=k%2?'rgba(24,20,16,.3)':'rgba(214,180,120,.14)';c.lineWidth=k%2?9:4;c.beginPath();for(let x=a12;x<=Math.min(W,b+12);x+=12)c[x===a12?'moveTo':'lineTo'](x,first[x]+k*46+Math.sin(x*.02+k*2)*7);c.stroke()}
  c.fillStyle='rgba(20,17,14,.35)';for(let i=0;i<190;i++){const x=(i*157)%W;if(x<a||x>b)continue;const y=first[x]+34+(i*71)%330;c.beginPath();c.ellipse(x,y,3+i%6,2+i%4,i,0,7);c.fill()}
  scars.forEach(q=>{if(q.x+q.r*1.4<A||q.x-q.r*1.4>Z)return;const r=c.createRadialGradient(q.x,q.y,q.r*.4,q.x,q.y,q.r*1.35);r.addColorStop(0,'rgba(16,12,10,.85)');r.addColorStop(1,'rgba(16,12,10,0)');c.fillStyle=r;c.fillRect(q.x-q.r*1.4,q.y-q.r*1.4,q.r*2.8,q.r*2.8)});
  c.restore();c.lineJoin='round';
  c.lineWidth=2.5;c.strokeStyle='#8f744b';c.beginPath();for(let x=a;x<=b;x+=2)c[x===a?'moveTo':'lineTo'](x,show[x]+1);c.stroke();
  const grass=(w,col,dy)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();let pen=false;for(let x=a;x<=b;x+=2){const ok=show[x]-first[x]<1.5;if(ok)c[pen?'lineTo':'moveTo'](x,show[x]+dy);pen=ok}c.stroke()};
  grass(9,'#5f7a3a',3);grass(2.5,'#a9b865',-.5);
  c.fillStyle='#6f8b42';for(let x=8;x<W;x+=11+(x*7)%9)if(x>=a&&x<=b&&show[x]-first[x]<1.5){c.beginPath();c.moveTo(x-2,show[x]+1);c.lineTo(x+((x*3)%5-2),show[x]-6-(x%5));c.lineTo(x+2,show[x]+1);c.fill()}
  c.restore();
}
const puff=(a,b)=>{const c=sheet(64,64),x=c.getContext('2d'),r=x.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,a);r.addColorStop(1,b);x.fillStyle=r;x.fillRect(0,0,64,64);return c};
const SPR={smoke:puff('rgba(52,48,46,.75)','rgba(52,48,46,0)'),pale:puff('rgba(236,226,206,.6)','rgba(236,226,206,0)'),flame:puff('rgba(255,196,92,1)','rgba(240,78,20,0)'),hot:puff('rgba(255,252,228,1)','rgba(255,190,80,0)'),dirt:puff('rgba(74,58,40,1)','rgba(74,58,40,0)')};
const bits=[];function bit(s,x,y,vx,vy,r,gr,life,grav){if(bits.length>340)bits.shift();bits.push({s:s,x:x,y:y,vx:vx,vy:vy,r:r,g:gr,t:0,l:life,a:grav||0})}
const words=[];function word(t,x,y,c,big){words.push({t:t,x:x,y:y,c:c,b:big,k:0})}
let shake=0,flash=0;const rings=[];
function boom(e){const r=e.r,k=calm?.4:1;rings.push({x:e.x,y:e.y,r:r,t:0});bit('hot',e.x,e.y,0,0,r*1.5,r*1.5,.22);
  for(let i=0;i<12+r*.18;i++){const a=rnd(0,6.28),v=rnd(.3,1.6)*r;bit('flame',e.x,e.y,Math.cos(a)*v,Math.sin(a)*v-r*.5,r*rnd(.25,.6),r*.35,rnd(.25,.6))}
  for(let i=0;i<9+r*.1;i++){const a=rnd(0,6.28),v=rnd(.1,.7)*r;bit('smoke',e.x,e.y-4,Math.cos(a)*v,Math.sin(a)*v-r*.7,r*rnd(.3,.6),r*.7,rnd(.9,2),-14)}
  for(let i=0;i<10+r*.16;i++)bit('dirt',e.x+rnd(-r,r)*.5,e.y,rnd(-1,1)*r*2.2,-rnd(1,4.6)*r,rnd(3,8),0,rnd(.6,1.3),330);
  shake=Math.max(shake,k*r*.16);if(r>80)flash=calm?0:.35;scars.push({x:e.x,y:e.y,r:r});if(scars.length>40)scars.shift();dirt(e.x-r*1.5,e.x+r*1.5);sfx.boom(r)}

const tankZoom=()=>clamp((TV&&S.per>1?.62:.44)/cam.z,1,TV?1.6:2.1);
function tank(t,x,y,a,o){ /* side-on, sitting on the slope */
  const c=COL[t.team],sl=o.slope;g.save();g.translate(x,y);const zm=tankZoom();g.scale(zm,zm);g.globalAlpha=o.alpha||1;
  g.save();g.rotate(sl);
  g.fillStyle='rgba(12,10,8,.35)';g.beginPath();g.ellipse(0,1,31,4,0,0,7);g.fill();g.restore();
  g.save();g.translate(0,-20);g.rotate(-a);const kick=o.kick||0;g.fillStyle='#20282a';g.fillRect(4-kick,-4.5,31,9);g.fillStyle='#5d6b6c';g.fillRect(4-kick,-4.5,31,3);g.fillStyle=c;g.fillRect(21-kick,-4.5,4,9);g.fillStyle='#20282a';g.fillRect(31-kick,-6,7,12);g.restore();
  g.rotate(sl);
  g.fillStyle='#2c3638';g.beginPath();g.moveTo(-13,-13);g.quadraticCurveTo(-12,-27,0,-27);g.quadraticCurveTo(13,-27,14,-13);g.fill();g.fillStyle='#77868a';g.beginPath();g.moveTo(-10,-20);g.quadraticCurveTo(-8,-25.5,0,-25.5);g.quadraticCurveTo(7,-25.5,9,-22);g.lineTo(0,-22);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(-28,-9);g.lineTo(-22,-16);g.lineTo(21,-16);g.lineTo(29,-9);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-21,-16,42,2);g.fillStyle='rgba(20,16,12,.35)';g.fillRect(-27,-11,55,3);
  g.fillStyle='#20282a';g.beginPath();g.moveTo(-24,-10);g.lineTo(24,-10);g.arc(24,-5,5,-PI/2,PI/2);g.lineTo(-24,0);g.arc(-24,-5,5,PI/2,PI*1.5);g.fill();g.fillStyle='#6a7779';for(let i=-2;i<3;i++){g.beginPath();g.arc(i*11,-5,3.4,0,7);g.fill()}
  if(!o.alpha){const w=clamp(S.wind/40,-1,1),f=Math.sin(clock*7+t.id)*2.5;g.strokeStyle='#20282a';g.lineWidth=1.4;g.beginPath();g.moveTo(-17,-16);g.lineTo(-17,-44);g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(-17,-44);g.quadraticCurveTo(-17+w*9,-43+f,-17+w*18+(w?0:3),-40+f+(1-Math.abs(w))*6);g.lineTo(-17,-34);g.fill()}
  g.restore();
}
/* ---------- Camera ---------- */
let VW=1,VH=1,ratio=TV?Math.min(window.devicePixelRatio||1,1080/innerHeight):Math.min(window.devicePixelRatio||1,2),U=1,cam={x:750,y:520,z:.5},rect={t:0,h:1};
function fit(){VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*ratio);cv.height=Math.round(VH*ratio);const wide=VW>=VH;if(TV){U=VH/720*1.45;rect.t=VH*.17;rect.h=VH*.83}else{const sq=S.per>1;rect.t=wide?58:104;rect.h=Math.max(100,VH-rect.t-(mode==='idle'?0:wide?sq?180:128:sq?312:252))}}
const X=x=>(x-cam.x)*cam.z+VW/2,Y=y=>(y-cam.y)*cam.z+rect.t+rect.h/2,wx=px=>(px-VW/2)/cam.z+cam.x,wy=py=>(py-rect.t-rect.h/2)/cam.z+cam.y;
let look=null; /* where the TV is following the action, in Squads */
function aimCam(dt){
  const me=myGun(),wide=VW>=VH,floor=TV?VH*.075:wide?18:26,zw=Math.min(VW/(W-40),rect.h/(wide?535:560));let z=zw,x=W/2,y=S.sea-(rect.h/2-floor)/zw+20,sp=4.2;
  if(mode==='plan'&&!whole&&me){
    if(S.per>1){z=Math.min(VW/1460,rect.h/(wide?500:560));x=clamp(goX(me)+Math.cos(plan.ang*PI/180)*420,VW/z/2+20,W-VW/z/2-20);y=S.sea-(rect.h/2-floor)/z+20}
    else if(!wide){z=VW/700;x=clamp(goX(me)+Math.cos(plan.ang*PI/180)*150,VW/z/2-40,W-VW/z/2+40);y=me.y-rect.h/z*.24}
  }
  if(TV&&S.per>1&&mode==='fight'&&S.phase==='fly'&&!calm){
    let a=1e9,b=-1e9;S.shots.forEach(p=>{a=Math.min(a,p.x,p.x+p.vx*.9);b=Math.max(b,p.x,p.x+p.vx*.9)});rings.forEach(q=>{a=Math.min(a,q.x);b=Math.max(b,q.x)});S.tanks.forEach(t=>{if(t.alive&&t.air){a=Math.min(a,t.x);b=Math.max(b,t.x)}});
    if(b>=a)look={a:a-300,b:b+300,t:clock};
    if(look&&clock-look.t<1.1){z=clamp(VW/(look.b-look.a),zw,zw*1.75);x=clamp((look.a+look.b)/2,VW/z/2+20,W-VW/z/2-20);y=S.sea-(rect.h/2-floor)/z+20}
    sp=2.4;
  }else look=null;
  const k=dt?1-Math.exp(-(calm?40:sp)*dt):1;cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*k;cam.z+=(z-cam.z)*k}

/* ---------- Draw one frame ---------- */
let clock=0,kicks=[],hp=[],frameN=0;
function draw(){
  g.setTransform(ratio,0,0,ratio,0,0);g.fillStyle='#6f9197';g.fillRect(0,0,VW,VH);
  const sx=shake?Math.sin(clock*91)*shake*cam.z*1.4:0,sy=shake?Math.cos(clock*77)*shake*cam.z*1.4:0;g.save();g.translate(sx,sy);
  const bz=Math.max(VW/1640,cam.z*.92),by=Y(S.sea)-810*bz+(cam.z>.4&&VW<VH?40:0);g.drawImage(bg,VW/2-850*bz-clamp((cam.x-W/2)*bz*.35,VW/2-850*bz,850*bz-VW/2),by,1700*bz,900*bz);if(by>0){g.fillStyle='#6f9197';g.fillRect(-20,-20,VW+40,by+21)}
  for(let i=0;i<5;i++){const s=(170+i*60)*Math.max(.5,cam.z),x=((i*430+clock*(6+S.wind*.6)*(1+i*.2))%(VW+s*2)+VW+s*2)%(VW+s*2)-s,y=rect.t+10+i*rect.h*.075;g.globalAlpha=.5;g.drawImage(SPR.pale,x-s/2,y,s*1.5,s*.42);g.drawImage(SPR.pale,x-s*.1,y-s*.09,s,s*.42)}g.globalAlpha=1;
  g.save();g.translate(VW/2-cam.x*cam.z,rect.t+rect.h/2-cam.y*cam.z);g.scale(cam.z,cam.z);
  g.drawImage(land,0,0,W,Hh);
  /* last shot, my aim */
  const me=myGun();
  if(mode==='plan'&&me){
    S.tanks.forEach(t=>{if(t.team===ME&&t.alive&&t!==me&&plan.moves[t.id]){const x=goX(t);tank(t,x,B.gy(S,x),t.ang*PI/180,{slope:B.slope(S,x),alpha:.45})}});
    if(ghost&&me.alive){g.strokeStyle='rgba(28,42,44,.55)';g.lineWidth=2/Math.sqrt(cam.z);g.setLineDash([9,9]);g.beginPath();for(let i=0;i<ghost.length;i+=2)g[i?'lineTo':'moveTo'](ghost[i],ghost[i+1]);g.stroke();g.setLineDash([])}
    if(me.alive){const x=goX(me),y=B.gy(S,x);if(plan.moves[me.id])tank(me,x,y,plan.ang*PI/180,{slope:B.slope(S,x),alpha:.45});
      if(plan.arm==='dome'){g.strokeStyle='rgba(210,240,250,.9)';g.lineWidth=3;g.beginPath();g.arc(x,y-13,46,0,7);g.stroke()}
      else{const p=B.path(S,x,plan.ang,plan.pow,1.05,true);for(let i=6;i<p.length;i+=10){g.globalAlpha=1-i/p.length*.8;g.fillStyle='#fff6df';g.beginPath();g.arc(p[i],p[i+1],3.2/Math.sqrt(cam.z),0,7);g.fill()}g.globalAlpha=1}
    }
  }
  S.tanks.forEach(t=>{if(!t.alive)return;const mine=t===me&&mode==='plan',a=(mine&&!plan.moves[t.id]?plan.ang:t.sa==null?t.ang:t.sa)*PI/180;tank(t,t.x,t.y,a,{slope:t.air?clamp(t.vx*.004,-.6,.6):B.slope(S,t.x),kick:kicks[t.id]});
    if(t.dome){g.fillStyle='rgba(200,236,248,.22)';g.strokeStyle='rgba(225,246,252,.9)';g.lineWidth=2.5;g.beginPath();g.arc(t.x,t.y-13,46,0,7);g.fill();g.stroke()}});
  S.fires.forEach((f,i)=>{const y=B.gy(S,f.x),h=26+Math.sin(clock*17+i*2)*9;g.drawImage(SPR.flame,f.x-15,y-h,30,h+8);g.drawImage(SPR.hot,f.x-7,y-h*.5,14,h*.6)});
  S.shots.forEach(p=>{const r=p.arm==='heavy'?8:p.arm==='bomblet'||p.arm==='drop'?4:p.arm==='roller'?7:5.5;g.save();g.translate(p.x,p.y);const m=Math.max(1,.42/cam.z);g.scale(m,m);if(p.roll)g.rotate(p.x*.12);else g.rotate(Math.atan2(p.vy,p.vx));g.fillStyle='#1c1410';g.beginPath();g.ellipse(0,0,p.roll?r:r*1.7,r,0,0,7);g.fill();g.fillStyle=COL[S.tanks[p.o].team];g.fillRect(-r*.7,-r*.75,r*.7,r*1.5);g.restore()});
  bits.forEach(b=>{const k=b.t/b.l,r=b.r+b.g*k;g.globalAlpha=1-k*k;g.drawImage(SPR[b.s],b.x-r,b.y-r,r*2,r*2)});g.globalAlpha=1;
  rings.forEach(q=>{const k=q.t/.4;g.strokeStyle='rgba(255,244,214,'+(1-k)*.8+')';g.lineWidth=6*(1-k)+.5;g.beginPath();g.arc(q.x,q.y,q.r*(.5+k*1.3),0,7);g.stroke()});
  /* sea */
  g.fillStyle='#2a2622';g.fillRect(0,Hh-2,W,900);
  g.fillStyle='rgba(66,104,110,.9)';const L=wx(-60),Rr=wx(VW+60);g.beginPath();g.moveTo(L,Hh+900);for(let x=L;x<=Rr;x+=16)g.lineTo(x,S.sea+Math.sin(x*.03+clock*1.7)*3);g.lineTo(Rr,Hh+900);g.fill();g.strokeStyle='rgba(233,240,226,.7)';g.lineWidth=2;g.beginPath();for(let x=L;x<=Rr;x+=16)g[x===L?'moveTo':'lineTo'](x,S.sea+Math.sin(x*.03+clock*1.7)*3);g.stroke();
  g.restore();
  /* labels in screen space */
  g.textAlign='center';g.font='700 '+13*U+'px Saira,"Arial Narrow",Arial,sans-serif';
  S.tanks.forEach(t=>{if(!t.alive)return;const x=X(t.x),y=Y(t.y)-Math.max(30,56*cam.z*tankZoom())-6*U;if(x<-20||x>VW+20)return;const sq=S.per>1,own=sq&&t.team===ME,w=(sq?TV?30:22:36)*U;g.fillStyle='#1c2a2c';g.fillRect(x-w/2-U,y-U,w+2*U,7*U);g.fillStyle=COL[t.team];g.fillRect(x-w/2,y,w*hp[t.id]/t.max,5*U);g.fillStyle='#1c2a2c';if(own){const n=t.id-ME*S.per+1,on=t===me&&mode==='plan';g.beginPath();g.arc(x,y-15,on?12:9,0,7);g.fill();g.fillStyle=on?'#efe8d6':COL[ME];g.fillText(n,x,y-10);if(on){g.strokeStyle=COL[ME];g.lineWidth=2.5;g.beginPath();g.arc(x,y-15,12,0,7);g.stroke()}}else if(!sq||TV)g.fillText(WHO[t.team],x,y-5)});
  if(mode==='plan'&&me&&S.per===1)S.tanks.forEach(t=>{if(!t.alive||t===me)return;const x=X(t.x);if(x>8&&x<VW-8)return;const l=x<=8,i=S.tanks.filter(q=>q.alive&&q!==me&&q.id<t.id&&(X(q.x)<=8)===l&&(X(q.x)<=8||X(q.x)>=VW-8)).length,y=rect.t+rect.h*.3+i*32;const tx=WHO[t.team]+' '+Math.round(Math.abs(t.x-me.x)/10)+'m',tw=g.measureText(tx).width+27;g.fillStyle='#1c2a2c';g.fillRect(l?0:VW-tw,y-14,tw,27);g.fillStyle=COL[t.team];g.beginPath();if(l){g.moveTo(5,y);g.lineTo(14,y-7);g.lineTo(14,y+7)}else{g.moveTo(VW-5,y);g.lineTo(VW-14,y-7);g.lineTo(VW-14,y+7)}g.fill();g.textAlign=l?'left':'right';g.fillStyle='#efe8d6';g.fillText(tx,l?19:VW-19,y+5);g.textAlign='center'});
  S.shots.forEach(p=>{const y=Y(p.y);if(y<rect.t+6&&p.arm!=='drop'){const x=clamp(X(p.x),12,VW-12);g.fillStyle=COL[S.tanks[p.o].team];g.beginPath();g.moveTo(x,rect.t+8);g.lineTo(x-7,rect.t+20);g.lineTo(x+7,rect.t+20);g.fill()}});
  words.forEach(w=>{const k=w.k,y=Y(w.y)-34-k*34;g.globalAlpha=clamp((1.7-k)*2,0,1);g.font='400 '+(w.b?30:19)*U+'px "Saira Stencil One",Impact,sans-serif';g.lineWidth=5;g.strokeStyle='#1c2a2c';g.lineJoin='round';const x=clamp(X(w.x),60,VW-60);g.strokeText(w.t,x,y);g.fillStyle=w.c;g.fillText(w.t,x,y)});g.globalAlpha=1;
  if(mode!=='idle'){const y=rect.t+22*U,wv=Math.round(Math.abs(S.wind)/3.5),d=Math.sign(S.wind);g.font='700 '+15*U+'px Saira,"Arial Narrow",Arial,sans-serif';g.fillStyle='#1c2a2c';g.fillText(wv?'Wind '+wv:'No wind',VW/2,y);if(wv){const l=(12+wv*2.4)*U,q=y+13*U;g.strokeStyle='#1c2a2c';g.lineWidth=4*U;g.beginPath();g.moveTo(VW/2-d*l,q);g.lineTo(VW/2+d*l,q);g.stroke();g.beginPath();g.moveTo(VW/2+d*(l+9*U),q);g.lineTo(VW/2+d*(l-3*U),q-8*U);g.lineTo(VW/2+d*(l-3*U),q+8*U);g.fill()}}
  if(banner.t>0){g.globalAlpha=clamp(banner.t*2.5,0,1);const y=rect.t+rect.h*.27;let fs=TV?VH*.095:Math.min(46,VW*.09);g.font='400 '+fs+'px "Saira Stencil One",Impact,sans-serif';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#1c2a2c';g.strokeText(banner.s,VW/2,y);g.fillStyle='#efe8d6';g.fillText(banner.s,VW/2,y);g.globalAlpha=1}
  g.restore();if(flash>.01){g.fillStyle='rgba(255,246,220,'+flash+')';g.fillRect(0,0,VW,VH)}
}
let banner={s:'',t:0};const shout=(s,t)=>banner={s:s,t:t||1.4};


/* everything that moves but isn't the battle */
let dtN=0;
function life(dt){
  clock+=dt;frameN++;let a=1e9,b=-1;for(let x=0;x<=W;x++){const d=S.top[x]-show[x];if(d>.4||d<-.4){show[x]+=d*Math.min(1,dt*16);if(x<a)a=x;b=x}else if(d){show[x]=S.top[x];if(x<a)a=x;b=x}}if(b>=0)dirt(a,b);
  if(d1>=0&&frameN%2)paintLand();
  S.tanks.forEach((t,i)=>{hp[i]+=(t.hp-hp[i])*Math.min(1,dt*5);kicks[i]=(kicks[i]||0)*Math.pow(.002,dt);if(t.alive&&t.hp<t.max*.45&&frameN%9===i)bit('smoke',t.x+rnd(-8,8),t.y-24,S.wind*.3,-26,6,13,1.2)});
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.t+=dt;if(b.t>=b.l){bits.splice(i,1);continue}b.vy+=b.a*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;const d=1-(b.a>100?.4:2.2)*dt;b.vx*=d;b.vy*=d}
  for(let i=rings.length-1;i>=0;i--)if((rings[i].t+=dt)>.4)rings.splice(i,1);for(let i=words.length-1;i>=0;i--)if((words[i].k+=dt)>1.7)words.splice(i,1);
  shake*=Math.pow(.006,dt);if(shake<.2)shake=0;flash*=Math.pow(.002,dt);if(banner.t>0)banner.t-=dt;
}
let acc=0,cnt=0,slowN=0;
function watchSpeed(raw){acc+=raw;cnt++;if(acc>1){const f=cnt/acc;slowN=f<38&&f>3?slowN+1:0;if(slowN>2&&ratio*VH>420){ratio*=.8;fit();slowN=0;put('xf_ratio',String(ratio))}fps=f;acc=cnt=0}}
let fps=0;
