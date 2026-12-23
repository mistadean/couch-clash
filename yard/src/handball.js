// Handball: four squares, King down to Dunce. Everyone is in play, and being King is what scores.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,tor,INK,once}from'./kit.js';
import{W,G as GR,step}from'./engine.js';
import{D,shuffle}from'./games1.js';
/* ---------- every number worth tuning ---------- */
export const CFG={len:130,sq:3.5,reach:1.75,buf:.34,own:.17,fly:[1.02,.5],quick:.965,sweet:.62,sweetFly:.86,low:{h:.95,fly:.66,up:3.5},up:6.6,speed:5.8,
 king:1,out:3,outKing:5,bounty:6,pause:1.35,swap:26,rule:24};
const RANK=['King','Queen','Jack','Dunce'],RC=['#ffc81f','#ff9ac0','#3aa6dd','#9aa3ab'],Q=[[-1,-1],[1,-1],[1,1],[-1,1]];
const RULES=[['norm',''],['ret','No returns'],['two','Two balls'],['moon','Moon ball'],['fast','Speedy'],['dbl','Double points']];
export function handball(k){const{G,Y}=k,N=W.bodies.length,two=N>4,SQ=two?CFG.sq:4.3,H=SQ/2,CX=two?[-4.45,4.45]:[0];G.len=CFG.len;
 k.ground('#6d737c',(g,u,v)=>{k.speck(g,['#7b818a77','#5f656e77','#858b9444'],9000);g.fillStyle='#8dcb4a';g.fillRect(0,0,1024,v(-6));g.fillStyle='#d8d2c2';g.fillRect(0,v(-6),1024,7);for(const[x,z,c]of[[-9.2,5.2,'#ffc81f'],[9.2,5.2,'#3aa6dd'],[-9.2,-4.6,'#ff9ac0'],[9.2,-4.6,'#4aa53c']]){g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.arc(u(x),v(z),22,0,7);g.stroke()}},'#79b545');
 Y.add(rbox(17,3.6,3,.1),'#c98a5a',0,1.8,-10.6).add(rbox(17.6,.4,3.6,.08),'#7f8f9b',0,3.7,-10.6);for(let i=0;i<6;i++)Y.add(rbox(1.5,1.2,.1,.03),'#fffdf4',-7+i*2.8,2.1,-9.07).add(rbox(1.3,1,.12,.02),'#7fb8cf',-7+i*2.8,2.1,-9.05);for(let i=0;i<9;i++)Y.add(rbox(.5,.62,.3,.12),['#d9301f','#2f7be0','#4aa53c','#8a54d1','#ffc81f'][i%5],-5.4+i*1.35,.95,-8.9).add(rbox(.3,.2,.1,.04),INK,-5.4+i*1.35,.85,-8.73);Y.add(rbox(13,.1,.12,.03),'#8b5e3c',0,1.32,-9);
 for(const x of[-6.4,6.4]){Y.add(rbox(3.2,.12,.8,.04),'#b57f49',x,.52,-6.7);for(const s of[-1,1])Y.add(rbox(.12,.5,.7,.03),'#59606a',x+s*1.3,.26,-6.7)}k.gum(-10.4,-8.2,1.2);k.gum(10.6,-8,1.2);k.bake();
 /* ---------- courts ---------- */
 const lines=c=>{const b=new Bake(),w=.09,S=SQ*2;Q.forEach(([a,z],i)=>b.add(rbox(SQ-.1,.012,SQ-.1,.004),['#8f7a36','#8a6170','#42707f','#666c74'][i],a*H,.008,z*H));for(const q of[-1,0,1])b.add(rbox(S+w,.02,w,.005),'#fffdf4',0,.016,q*SQ).add(rbox(w,.02,S+w,.005),'#fffdf4',q*SQ,.016,0);return b};
 const courts=CX.map((cx,c)=>{const m=k.mesh(once('hb_court'+SQ,lines),cx,.012,.35);for(const q of m.children)if(q.flat)q.visible=false;return{c,cx,cz:.35,order:[],st:'wait',t:1.2,balls:[],rally:0,out:null}});
 const tag=(txt,bg)=>{const c=document.createElement('canvas');c.width=192;c.height=64;const g=c.getContext('2d');g.fillStyle=INK;g.fillRect(0,0,192,64);g.fillStyle=bg;g.fillRect(5,5,182,54);g.fillStyle=INK;g.font='900 38px Overpass,Trebuchet MS,sans-serif';g.textAlign='center';g.fillText(txt,96,46);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.SpriteMaterial({map:t,toneMapped:false,depthWrite:false})};
 const RM=RANK.map((r,i)=>tag(r,RC[i]));for(const C of courts)Q.forEach(([a,z],i)=>{const s=new T.Sprite(RM[i]);s.scale.set(1.35,.45,1);s.position.set(C.cx+a*(SQ+.05)-(a*.75),.25,C.cz+z*(SQ+.42));s.renderOrder=1;k.scene.add(s)});
 const crown=k.mesh(once('hb_crown',()=>{const b=new Bake().add(cyl(.27,.25,.14,16),'#ffc81f');for(let i=0;i<6;i++)b.add(new T.ConeGeometry(.075,.2,6),'#ffc81f',cos(i*PI/3)*.23,.15,sin(i*PI/3)*.23).add(ball(.04,8,6),'#d9301f',cos(i*PI/3)*.23,.27,sin(i*PI/3)*.23);return b}));
 const cs=(C,i)=>({x:C.cx+Q[i][0]*H,z:C.cz+Q[i][1]*H}),rank=b=>{for(const C of courts){const i=C.order.indexOf(b);if(i>=0)return[C,i]}return[null,-1]};
 /* ---------- the ball ---------- */
 const ringG=once('hb_ring',()=>new Bake().add(tor(.5,.045,2*PI,28),'#ffffff',0,0,0,PI/2)).geometry;
 const mkBall=()=>{const m=k.mesh(once('hb_ball',()=>new Bake().add(ball(.19,16,12),'#c9ef3d').add(tor(.19,.014,2*PI,24),'#fffdf4',0,0,0,.6)),0,-9,0),r=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#fff',transparent:true,toneMapped:false,depthWrite:false})),d=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#fff',toneMapped:false,depthWrite:false}));r.visible=d.visible=false;k.scene.add(r,d);return{m,r,d,p:V(0,-9,0),v:V(),st:'off'}};
 for(const C of courts)C.pool=[mkBall(),mkBall()];
 let rule=RULES[0];const is=r=>rule[0]===r;
 // one legal hit: down into your own square, up, and over into theirs
 function send(C,o,b,to,ax,az,q,low){const[,i]=rank(b),e=cs(C,to),me=cs(C,i),room=H-.42,L=V(e.x+clamp(ax,-1,1)*room,0,e.z+clamp(az,-1,1)*room),f=max(CFG.fly[1],CFG.fly[0]*Math.pow(CFG.quick,C.rally)*(q?CFG.sweetFly:1)*(low?CFG.low.fly:1)*(is('fast')?.8:1)*(is('moon')?1.35:1));
  const dx=L.x-o.p.x,dz=L.z-o.p.z,l=hypot(dx,dz)||1,B=V(clamp(o.p.x+dx/l*.7,me.x-H+.1,me.x+H-.1),0,clamp(o.p.z+dz/l*.7,me.z-H+.1,me.z+H-.1));o.p.y=max(.35,o.p.y);o.v.set((B.x-o.p.x)/CFG.own,-(o.p.y-.19)/CFG.own+GR*CFG.own/2,(B.z-o.p.z)/CFG.own);o.B=B;o.L=L;o.f=f;o.ph=0;o.t=CFG.own;o.by=b;o.to=C.order[to];o.prev=b;o.low=low;o.st='live';C.rally++;o.n=(o.n||0)+1;b.peck=.3;b.sq=1.15;b.hb=0;b.lb=0;
  sfx('thwack',q?1:.7,q?1.15:1);if(q&&!b.bot)k.cues.pop('Sweet!',V(b.p.x,2.7,b.p.z),'#ffc81f')}
 const T2=o=>o.ph===0?o.t+o.f:o.ph===1?o.t:0;   // seconds until it lands in their square
 function fly(C,o,dt){if(o.st!=='live')return;o.t-=dt;o.v.y-=GR*dt;o.p.addScaledVector(o.v,dt);o.m.rotation.x+=dt*9;
  if(o.ph===0&&o.t<=0){o.p.set(o.B.x,.19,o.B.z);o.v.set((o.L.x-o.B.x)/o.f,GR*o.f/2,(o.L.z-o.B.z)/o.f);o.t=o.f;o.ph=1;sfx('bounce',.7)}
  else if(o.ph===1&&o.t<=0){const up=(o.low?CFG.low.up:CFG.up)*(is('moon')?1.25:1),d=hypot(o.v.x,o.v.z)||1,s=min(d,3.1)*.62;o.p.set(o.L.x,.19,o.L.z);o.v.set(o.v.x/d*s,up,o.v.z/d*s);o.ph=2;o.up=up;o.t=2*up/GR;sfx('bounce');W.puff(V(o.L.x,.1,o.L.z),4,'#d8d2c2',1,1.4,.3)}
  else if(o.ph===2&&o.t<=0){o.p.y=.19;o.v.set(0,3,0);o.st='dead';call(C,o.to,o.by)}}
 function tryHit(C,o,b){if(o.st!=='live'||o.ph!==2||o.to!==b||hypot(o.p.x-b.p.x,o.p.z-b.p.z)>CFG.reach)return false;const now=W.time,low=b.lb>now,hit=low||b.hb>now;if(!hit)return false;const[,i]=rank(b);if(low&&o.p.y>CFG.low.h&&!b.bot){if(o.v.y>0||o.p.y>1.1)return false}
  const I=b.I,m=hypot(I.x,I.y),ax=b.ax||0,az=b.az||0,am=hypot(ax,az),dirs=[0,1,2,3].filter(j=>j!==i&&!(is('ret')&&C.order[j]===o.by));let to=dirs[0],best=-9;for(const j of dirs){const e=cs(C,j),dx=e.x-b.p.x,dz=e.z-b.p.z,l=hypot(dx,dz),s=am>.3?(dx*ax+dz*az)/l/am:(j===0?.6:random()*.5);if(s>best){best=s;to=j}}
  const e=cs(C,to),ex=am>.3?ax/am:0,ez=am>.3?az/am:0,dx=(e.x-b.p.x),dz=(e.z-b.p.z),l=hypot(dx,dz),side=am>.3?(ex*-dz+ez*dx)/l:0,q=abs(o.t/(2*o.up/GR)-.5)<CFG.sweet*.25;b.yaw=atan2(dx,dz);
  send(C,o,b,to,(-dz/l)*side*1.7+dx/l*(q?.55:.1),(dx/l)*side*1.7+dz/l*(q?.55:.1),q,low);return true}
 /* ---------- calls ---------- */
 const nm=b=>b.name;
 function call(C,b,by){if(C.st!=='play')return;C.st='out';C.t=CFG.pause;C.out=b;C.by=by;for(const o of C.balls)if(o.st==='live')o.st='dead';const[,i]=rank(b);k.cues.pop('Out!',V(b.p.x,2.9,b.p.z),'#d9301f');sfx('bad');b.canR=!b.usedR;if(by&&by!==b){const n=(i===0?CFG.outKing+((C.reign||0)/CFG.bounty|0):CFG.out)*(is('dbl')?2:1);C.won=n;if(i===0&&C.c===0)k.say(nm(by)+' knocked out the King for '+n+'!')}else C.won=0}
 function settle(C){const b=C.out,by=C.by;C.out=null;b.canR=0;if(C.won&&by)k.pt(by,C.won);b.outs=(b.outs||0)+1;if(C.order[0]===b)C.reign=0;C.order.splice(C.order.indexOf(b),1);C.order.push(b);seat(C);C.st='wait';C.t=1}
 const hop=(b,x,z)=>{const x0=b.p.x,z0=b.p.z,d=hypot(x-x0,z-z0);if(d<1.2)return;let t=0;b.move={label:()=>'Move up',label2:'–',step(q,I,dt){t=min(1,t+dt/.62);q.p.set(x0+(x-x0)*t,sin(t*PI)*1.2,z0+(z-z0)*t);q.v.set(0,0,0);q.yaw=atan2(x-x0,z-z0);if(t>=1){q.p.y=0;q.move=mv}},pose:()=>({tx:.1,la:2.2,l1:.6,l2:-.5,lift:.1})}};
 const seat=C=>C.order.forEach((b,i)=>{const e=cs(C,i);hop(b,e.x+Q[i][0]*.5,e.z+Q[i][1]*.5)});
 function serve(C){C.st='play';C.rally=0;C.balls=C.pool.slice(0,is('two')?2:1);C.pool.forEach(o=>{o.st='off';o.p.y=-9});C.balls.forEach((o,n)=>{const b=C.order[n*2];o.st='serve';o.by=null;o.to=b;o.t=b.bot?rnd(.5,1.1):2.4;o.p.set(b.p.x,1,b.p.z)})}
 function doServe(C,o){const b=o.to,[,i]=rank(b),am=hypot(b.ax||0,b.az||0);let to=(i+1+(random()*3|0))%4;if(am>.3){let s=-9;for(let j=0;j<4;j++)if(j!==i){const e=cs(C,j),dx=e.x-b.p.x,dz=e.z-b.p.z,q=(dx*b.ax+dz*b.az)/hypot(dx,dz);if(q>s){s=q;to=j}}}b.yaw=atan2(cs(C,to).x-b.p.x,cs(C,to).z-b.p.z);send(C,o,b,to,rnd(-.4,.4),rnd(-.4,.4),0,0)}
 /* ---------- people ---------- */
 const mv={label:b=>{const[C]=rank(b);return C&&C.balls.some(o=>o.st==='serve'&&o.to===b)?'Serve':'Hit'},label2:'Low',step(b,I,dt){const[C,i]=rank(b);if(I.aE)b.hb=W.time+CFG.buf;if(I.bE)b.lb=W.time+CFG.buf;const m=hypot(I.x,I.y);if(m>.3){b.ax=I.x;b.az=I.y;b.at=W.time}else if(W.time-(b.at||0)>.35)b.ax=b.az=0;b.v.x=damp(b.v.x,I.x*CFG.speed,14,dt);b.v.z=damp(b.v.z,I.y*CFG.speed,14,dt);step(b,dt);if(!C)return;const e=cs(C,i),[a,z]=Q[i],o=C.balls.find(o=>o.st==='live'||o.st==='serve');
   const x0=a<0?e.x-H-1.3:C.cx+.25,x1=a<0?C.cx-.25:e.x+H+1.3,z0=z<0?e.z-H-1.1:C.cz+.25,z1=z<0?C.cz-.25:e.z+H+1.1;b.p.x=clamp(b.p.x,two?(C.c?max(x0,.25):x0):x0,two?(C.c?x1:min(x1,-.25)):x1);b.p.z=clamp(b.p.z,z0,z1);if(o&&m<.2)b.yaw+=angd(b.yaw,atan2(o.p.x-b.p.x,o.p.z-b.p.z))*min(1,8*dt);else if(m>.2)b.yaw+=angd(b.yaw,atan2(I.x,I.y))*min(1,12*dt)},
  pose:(b,t)=>{const s=hypot(b.v.x,b.v.z),q=sin(b.ph)*min(1,s/3)*.8;return{tx:.2,la:.5,lx:b.peck>0?-1.6:-.35,l1:q,l2:-q,lift:abs(cos(b.ph))*.05*min(1,s)}}};
 let secs=0,swapT=CFG.swap,ruleT=CFG.rule,bag=[];
 function swapKings(){courts[1].reign=0;const[A,B]=courts,a=A.order[3],b=B.order[0];A.order[3]=b;B.order[0]=a;B.order.push(B.order.shift());k.say(nm(b)+' moves up, '+nm(a)+' drops down');sfx('whistle');for(const C of courts){for(const o of C.pool){o.st='off';o.p.y=-9}C.out=null;C.st='wait';C.t=1.5;seat(C)}}
 return{M:{X:10,Z:6.6,ground:()=>.03,spawn:[[-2,2],[2,2],[-2,-2],[2,-2],[-6,2],[6,2],[-6,-2],[6,-2]],start:(b,i)=>{if(!i)shuffle(W.bodies).forEach((q,j)=>courts[j>>2]&&courts[j>>2].order.push(q));const[C,j]=rank(b),e=cs(C,j);return[e.x+Q[j][0]*.5,e.z+Q[j][1]*.5]}},
  start(){for(const b of W.bodies)b.move=mv},enter(b){if(rank(b)[0]){b.move=mv;b.pts=b.pts||0;b.usedR=0;b.canR=0;b.kt=0;return}const C=courts.find(C=>C.order.some(q=>!W.bodies.includes(q)));if(C){const i=C.order.findIndex(q=>!W.bodies.includes(q));C.order[i]=b;const e=cs(C,i);b.p.set(e.x,0,e.z);b.move=mv}},
  hooks:{canGrab:()=>false,label3:b=>b.canR&&!b.usedR?'Replay!':'Shout',taunt(b){const[C]=rank(b);if(C&&C.st==='out'&&C.out===b&&b.canR&&!b.usedR){b.usedR=1;b.canR=0;C.out=null;C.st='wait';C.t=.9;k.cues.pop('Replay!',V(b.p.x,3.2,b.p.z),'#2f7be0');k.say(nm(b)+' called a replay. No arguments');sfx('whistle',.7)}}},
  result(){const b=W.bodies.slice().sort((a,b)=>(b.kt||0)-(a.kt||0))[0];return{note:nm(b)+' was King the longest, '+Math.round(b.kt||0)+' seconds'}},
  update(dt){const K=courts[0].order[0];if(K){crown.position.set(K.p.x,K.p.y+K.rg.top+.12,K.p.z);crown.rotation.y+=dt*1.5;crown.visible=true}
   for(const C of courts){for(let i=0;i<4;i++)if(C.order[i]&&!W.bodies.includes(C.order[i])){const n=W.bodies.find(b=>!rank(b)[0]);if(n){C.order[i]=n;n.move=mv;const e=cs(C,i);n.p.set(e.x,0,e.z);for(const o of C.pool)o.st='off';C.st='wait';C.t=1}}
    for(const o of C.pool){o.r.visible=o.d.visible=false;if(o.st==='live'){const c=o.to.tint||o.to.col;if(o.ph<2){const w=T2(o);o.d.visible=o.r.visible=true;o.d.position.set(o.L.x,.06,o.L.z);o.d.scale.setScalar(.55);o.r.position.copy(o.d.position);o.r.scale.setScalar(.55+w*2.2);o.r.material.color.set(c);o.d.material.color.set(c)}else{o.r.visible=true;o.r.position.set(o.p.x,.06,o.p.z);o.r.scale.setScalar(.45+max(0,o.t)*1.5);o.r.material.color.set(o.t<.28?'#ff4a36':'#ffffff')}}}
    if(!G.on)continue;if(C.st==='wait'){if((C.t-=dt)<=0&&C.order.every(b=>b&&b.move===mv))serve(C)}else if(C.st==='out'){for(const o of C.balls)if(o.st==='dead'){o.v.y-=GR*dt;o.p.addScaledVector(o.v,dt);if(o.p.y<.19){o.p.y=.19;o.v.y*=-.5}}if((C.t-=dt)<=0)settle(C)}
    else for(const o of C.balls){if(o.st==='serve'){const b=o.to;o.p.set(b.p.x+sin(b.yaw)*.5,.75+abs(sin(W.time*7))*.5,b.p.z+cos(b.yaw)*.5);o.t-=dt;if(o.t<=0||(!b.bot&&(b.hb>W.time||b.lb>W.time)))doServe(C,o)}else if(o.st==='live'){fly(C,o,dt);if(o.st==='live')tryHit(C,o,o.to)}}
    for(const o of C.pool)o.m.position.copy(o.p)}
   for(const C of courts)if(!C.balls.length)for(const o of C.pool)o.m.position.y=-9;
   if(!G.on)return;if((secs+=dt)>=1){secs-=1;const m=is('dbl')?2:1;courts.forEach((C,c)=>{const b=C.order[0];if(b&&C.st!=='out'){b.kt=(b.kt||0)+(c?0:1);C.reign=(C.reign||0)+1;if(!c)b.pts=(b.pts||0)+CFG.king*m;else if(C.reign%2===0)b.pts=(b.pts||0)+m;if(!c&&C.reign===18)k.say('Bounty on '+nm(b)+'! '+(CFG.outKing+3)+' points and climbing')}})}
   if(two&&(swapT-=dt)<=0&&G.len-G.t>8){swapT=CFG.swap;swapKings()}
   if((ruleT-=dt)<=0&&G.len-G.t>10){ruleT=CFG.rule;if(!bag.length)bag=shuffle(RULES.slice(1));rule=bag.pop();k.cues.big(rule[1].toUpperCase()+'!',1500);sfx('bell',.7);k.say({ret:'No returns: you can\'t hit it back to who sent it',two:'Two balls on every court',moon:'Moon ball: big slow bounces',fast:'Speedy: no time to think',dbl:'Double points: get that King out'}[rule[0]],2600)}},
  bot(b,dt,I){const q=b.bot,[C,i]=rank(b);if(!C||b.move!==mv)return;const e=cs(C,i),o=C.balls.filter(o=>o.st==='live'&&o.to===b).sort((x,y)=>T2(x)-T2(y))[0];if(!o){k.go(b,e.x+Q[i][0]*.55,e.z+Q[i][1]*.55,dt,.3);return}
   if(q.o!==o||q.r!==o.n){q.o=o;q.r=o.n;q.w=rnd(.12,.24);q.ht=rnd(.3,.72);q.bad=random()<.055+C.rally*.013+(o.low?.12:0)+(i===0?(C.reign||0)*.004:0);const k0=random()<.55&&i!==0?0:null,j=k0===null?[0,1,2,3].filter(j=>j!==i)[random()*3|0]:k0,t=cs(C,j);q.tx=t.x+rnd(-1.2,1.2)-e.x;q.tz=t.z+rnd(-1.2,1.2)-e.z;q.lo=random()<.13}
   if((q.w-=dt)>0){I.x=I.y=0;return}const land=o.ph===2?o.p:o.L,d=o.ph===2?0:.32,dx=o.L.x-(o.B?o.B.x:o.L.x),dz=o.L.z-(o.B?o.B.z:o.L.z),l=hypot(dx,dz)||1;k.go(b,land.x+dx/l*d+(q.bad?dx/l*-1.9:dx/l*.5),land.z+dz/l*d+(q.bad?dz/l*-1.9:dz/l*.5),dt,.25);
   if(o.ph===2&&1-o.t/(2*o.up/GR)>q.ht&&!q.bad){b.ax=q.tx;b.az=q.tz;b.at=W.time;if(q.lo)b.lb=W.time+.1;else b.hb=W.time+.1}},
  dbg:{courts,rank,cs,CFG,rule:()=>rule,setRule:r=>rule=RULES.find(x=>x[0]===r)}}}
