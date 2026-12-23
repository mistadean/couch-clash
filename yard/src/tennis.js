// Street tennis: long rallies are worth more, close timing hits harder, and four good ones earn you a Grunt.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,tor,INK,once}from'./kit.js';
import{W,step}from'./engine.js';
import{TEAM,D}from'./games1.js';
/* ---------- every number worth tuning ---------- */
export const CFG={len:140,X:7.6,Zt:-4,Zb:4.7,g:13,speed:6.4,reach:1.55,buf:.3,whiff:.75,volley:3,sweet:.95,fly:1.12,flyMin:.62,quick:.972,lob:1.65,drop:.98,smash:.55,grunt:.72,charge:4,
 up:5.4,after:3.4,heat:[4,9,15],bonus:2,esky:13,pause:1.3,serve:2.6,dive:.28,diveV:11,diveCd:1.4,last:30};
export function tennis(k){const{G,Y}=k,N=W.bodies.length,S=[-1,1],ZC=(CFG.Zt+CFG.Zb)/2,HZ=(CFG.Zb-CFG.Zt)/2;G.len=CFG.len;
 /* ---------- the court ---------- */
 k.ground('#3f8f5a',(g,u,v)=>{k.speck(g,['#4a9c6677','#377f4f77'],8000);const R=(c,x0,z0,x1,z1)=>{g.fillStyle=c;g.fillRect(u(x0),v(z0),u(x1)-u(x0),v(z1)-v(z0))},L=(x0,z0,x1,z1)=>{g.strokeStyle='#fffdf4';g.lineWidth=6;g.beginPath();g.moveTo(u(x0),v(z0));g.lineTo(u(x1),v(z1));g.stroke()};
  g.fillStyle='#8dcb4a';g.fillRect(0,0,1024,v(-6));R('#2f74b5',-CFG.X,CFG.Zt,CFG.X,CFG.Zb);R('#3a83c6',-4,CFG.Zt+.9,4,CFG.Zb-.9);for(const s of S)L(s*CFG.X,CFG.Zt,s*CFG.X,CFG.Zb),L(s*4,CFG.Zt+.9,s*4,CFG.Zb-.9);for(const z of[CFG.Zt,CFG.Zb,CFG.Zt+.9,CFG.Zb-.9])L(-CFG.X,z,CFG.X,z);L(-4,ZC,4,ZC)},'#79b545');
 for(let i=0;i<13;i++)Y.add(cyl(.05,.05,2.3,8),'#7f8f9b',-9.6+i*1.6,1.15,-6.5);for(const y of[.15,1.2,2.25])Y.add(rbox(19.3,.07,.07,.02),'#7f8f9b',0,y,-6.5);for(let i=0;i<48;i++)Y.add(rbox(.02,2.1,.02,.005,1),'#a9b4bb',-9.5+i*.404,1.2,-6.5);
 k.gum(-9.8,-9.2,1.15);k.gum(9.9,-9,1.2);k.gum(-3.4,-10,1);Y.add(rbox(4.6,2.6,2.2,.1),'#e8dcc3',3.2,1.3,-9.4).add(rbox(5.4,.3,2.9,.08),'#4aa53c',3.2,2.75,-9.3).add(rbox(3,.9,.14,.04),'#3a2a22',3.2,1.65,-8.25).add(rbox(3.4,.12,.5,.03),'#fffdf4',3.2,1.15,-8.15);
 // umpire's chair
 for(const s of[-.32,.32])for(const z of[-5.75,-5.2])Y.add(rbox(.08,1.7,.08,.02),'#fffdf4',s,.85,z);Y.add(rbox(.8,.1,.75,.03),'#2f7be0',0,1.72,-5.5).add(rbox(.8,.7,.1,.04),'#2f7be0',0,2.05,-5.85);for(const y of[.4,.8,1.2])Y.add(rbox(.64,.06,.06,.02),'#fffdf4',0,y,-5.2);
 for(const s of S)Y.add(rbox(2.2,.1,.6,.04),'#b57f49',s*5.2,.5,-5.3).add(rbox(.1,.5,.5,.03),'#59606a',s*5.2-.9,.25,-5.3).add(rbox(.1,.5,.5,.03),'#59606a',s*5.2+.9,.25,-5.3);
 // net
 for(const z of[CFG.Zt-.35,CFG.Zb+.35])Y.add(cyl(.07,.07,1.15,10),'#59606a',0,.57,z);const nl=CFG.Zb-CFG.Zt+.7;Y.add(rbox(.05,.1,nl,.02),'#fffdf4',0,1,ZC);for(let i=0;i<29;i++)Y.add(rbox(.025,.88,.025,.005,1),'#33424d',0,.52,CFG.Zt-.3+i*nl/28.6);for(let i=0;i<4;i++)Y.add(rbox(.025,.025,nl,.005,1),'#33424d',0,.16+i*.22,ZC);k.bake();
 const esk=[0,1].map(t=>{const m=k.mesh(once('tn_esky'+t,()=>new Bake().add(rbox(.95,.55,.65,.1),'#ffc81f',0,.3,0).add(rbox(1,.18,.7,.06),'#fffdf4',0,.64,0).add(cyl(.06,.06,.3,10),'#7fdcff',-.2,.8,0).add(cyl(.06,.06,.3,10),'#d9301f',.15,.8,.1)),0,-9,0);return{m,on:0,x:0,z:0,s:0}});
 /* ---------- balls ---------- */
 const ringG=once('hb_ring',()=>new Bake().add(tor(.5,.045,2*PI,28),'#ffffff',0,0,0,PI/2)).geometry;
 const mk=i=>{const m=k.mesh(once('tn_ball'+i,()=>new Bake().add(ball(.19,16,12),['#d8f53c','#ffb13c'][i]).add(tor(.19,.015,2*PI,24),'#fffdf4',0,0,0,.6)),0,-9,0),r=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#fff',toneMapped:false,depthWrite:false})),s=new T.Mesh(once('wb_dot',()=>new Bake().add(cyl(.2,.2,.01,14),'#23262e')).geometry,new T.MeshBasicMaterial({color:'#23262e',transparent:true,opacity:.45,depthWrite:false}));r.visible=s.visible=false;k.scene.add(r,s);return{i,m,r,s,p:V(0,-9,0),v:V(),st:'wait',t:.6+i*1.6,to:0,by:null,rally:0,srv:i%2,L:V()}};
 const cnt=t=>W.bodies.filter(b=>b.team===t).length,balls=(max(cnt(0),cnt(1))>2?[0,1]:[0]).map(mk),sv=[0,0],rackets=[];
 const st=[0,1].map(()=>({pts:0,ace:0,esky:0,long:0})),pot=o=>{let n=1;for(const h of CFG.heat)if(o.rally>=h)n++;return G.len-G.t<CFG.last?n+1:n},team=t=>W.bodies.filter(b=>b.team===t);
 const give=(t,n,b,txt)=>{if(!G.on)return;G.teams[t].score+=n;st[t].pts+=n;if(b){b.pts=(b.pts||0)+n;k.cues.pop((txt||'')+'+'+n,V(b.p.x,2.9,b.p.z),TEAM[t].c)}};
 function shoot(o,b,kind,dz,deep,q,fire){const t=1-b.team,s=S[t];o.by=b;o.rally++;o.n=(o.n||0)+1;st[0].long=max(st[0].long,o.rally);let f=max(CFG.flyMin,CFG.fly*Math.pow(CFG.quick,o.rally));if(kind==='lob')f*=CFG.lob;if(kind==='drop')f=max(.7,f*CFG.drop);if(kind==='smash')f=CFG.smash;if(fire)f=max(.45,f*CFG.grunt);if(q)f*=.92;
  let x=kind==='drop'?rnd(2,2.8):kind==='lob'?rnd(5.6,7):5.2+deep*1.7;const z=ZC+clamp(dz,-1,1)*(HZ-(q?.45:1.2));if(!q&&kind!=='drop')x-=.7;o.p.y=clamp(o.p.y,.5,2.4);o.L.set(s*x,.19,z);o.f=f;o.t=f;o.v.set((o.L.x-o.p.x)/f,CFG.g*f/2+(.19-o.p.y)/f,(z-o.p.z)/f);
  const tc=(0-o.p.x)/o.v.x,yn=o.p.y+o.v.y*tc-CFG.g*tc*tc/2;if(tc>0&&yn<1.3){const f2=f*(1+(1.3-yn)*.28);o.f=o.t=f2;o.v.set((o.L.x-o.p.x)/f2,CFG.g*f2/2+(.19-o.p.y)/f2,(z-o.p.z)/f2)}
  o.st='fly';o.bn=0;o.to=t;o.fire=fire;o.kind=kind;b.peck=.25;b.swS=.24;b.sq=1.15;b.hb=0;b.lk=.15;b.db=0;b.imm=.25;b.hits=(b.hits||0)+1;b.yaw=atan2(o.v.x,o.v.z);sfx('thwack',q?1:.65,fire?.7:q?1.12:1);if(fire){sfx('horn',.5,.7);k.cues.pop('HNNNGH!',V(b.p.x,3,b.p.z),'#ff7a1f');W.puff(o.p,10,['#ff7a1f','#ffc81f'],3,3,.4)}}
 function tryHit(o,b){const d=hypot(o.p.x-b.p.x,o.p.z-b.p.z);if(o.st!=='fly'||o.to!==b.team||b.imm>0||o.p.y>2.55||d>CFG.reach*(b.dv>0||b.db>0?1.25:1))return false;if(o.bn===0&&S[b.team]*o.p.x<CFG.volley)return false;
  const ax=b.ax||0,az=b.az||0,am=hypot(ax,az),fwd=-S[b.team]*ax,q=d<CFG.sweet&&!(b.db>0),hot=o.fire&&!q;if(hot){b.v.x=S[b.team]*6;b.daz=.5;k.cues.pop('Oof!',V(b.p.x,2.8,b.p.z),'#ff7a1f');shoot(o,b,'lob',rnd(-.5,.5),0,0,0);return true}
  const fire=b.gr>0?1:0;if(fire){b.gr=0;b.cg=0}const hi=o.p.y>1.75&&abs(o.p.x)<4.6&&!b.lob;const kind=hi?'smash':b.lob?(fwd<-.3?'drop':'lob'):'flat';if(q&&!fire){b.cg=min(CFG.charge,(b.cg||0)+1);if(b.cg===CFG.charge&&!b.told){b.told=1;if(!b.bot)k.cues.pop('Grunt ready!',V(b.p.x,3.2,b.p.z),'#ff7a1f')}}
  if(kind==='smash')k.cues.pop('Smash!',V(b.p.x,2.9,b.p.z),TEAM[b.team].c);shoot(o,b,kind,am>.25?az*1.15:rnd(-.35,.35),am>.25?clamp(.5+fwd*.6,0,1):.55,q,fire);return true}
 function point(o){const t=1-o.to,n=pot(o),b=o.by;o.st='dead';o.t=CFG.pause;o.srv=1-o.srv;give(t,n,b);if(o.rally<=1&&b){st[t].ace++;k.say('Ace from '+b.name+'!')}else if(n>1&&b)k.say(o.rally+' shot rally. '+TEAM[t].n+' takes '+n);sfx(n>1?'win':'ding');o.rally=0}
 const pred=o=>{if(o.bn===0){const d=hypot(o.v.x,o.v.z)||1,sp=min(d,CFG.after)*.38;return[o.L.x+o.v.x/d*sp,o.L.z+o.v.z/d*sp,o.t+.38]}return[o.p.x+o.v.x*.12,o.p.z+o.v.z*.12,.1]};
 /* ---------- people ---------- */
 const mine=b=>balls.find(o=>o.st==='serve'&&o.sb===b);
 const mv={label:b=>mine(b)?'Serve':'Hit',label2:b=>-S[b.team]*(b.ax||0)<-.3?'Drop':'Lob',step(b,I,dt){for(const q of['imm','dv','dc','lk','swS','db','daz','gr'])b[q]=max(0,(b[q]||0)-dt);const m=hypot(I.x,I.y),s=S[b.team];if(m>.25){b.ax=I.x;b.az=I.y;b.at=W.time}else if(W.time-(b.at||0)>.35)b.ax=b.az=0;
   if((I.aE||I.bE)&&!(b.lk>0)&&!(b.daz>0)){b.hb=CFG.buf;b.lk=CFG.buf+CFG.whiff;b.lob=!!I.bE;const o=balls.find(o=>o.st==='fly'&&o.to===b.team);if(!mine(b)&&o&&!(b.dc>0)){const d=hypot(o.p.x-b.p.x,o.p.z-b.p.z);if(d>CFG.reach&&d<3.4&&o.p.y<1.6&&(o.bn>0||o.t<.25)){b.dv=CFG.dive;b.dc=CFG.diveCd;b.db=CFG.dive+.15;b.hb=b.db;const a=atan2(o.p.x-b.p.x,o.p.z-b.p.z);b.dx=sin(a);b.dz=cos(a);b.yaw=a;sfx('dive')}}}
   const sp=CFG.speed*(b.daz>0?.2:1);if(b.dv>0){b.v.x=b.dx*CFG.diveV;b.v.z=b.dz*CFG.diveV}else{b.v.x=damp(b.v.x,I.x*sp,14,dt);b.v.z=damp(b.v.z,I.y*sp,14,dt)}step(b,dt);b.p.x=s*clamp(s*b.p.x,.75,9.5);b.p.z=clamp(b.p.z,-4.9,5.9);
   if(!(b.dv>0)&&!(b.swS>0))b.yaw+=angd(b.yaw,m>.25&&hypot(b.v.x,b.v.z)>3?atan2(I.x,I.y):-s*PI/2)*min(1,10*dt);
   if(b.hb>0){b.hb-=dt;const v=mine(b);if(v)serve(v);else for(const o of balls)if(tryHit(o,b))break}},
  pose:(b,t)=>{const s=hypot(b.v.x,b.v.z),q=sin(b.ph)*min(1,s/3)*.9;return b.dv>0?{tx:1.1,la:2.4,lx:-2.2,l1:.3,l2:-.2,lift:.1}:{tx:.2,la:.5,lx:b.swS>0?-1.7:-.7,l1:q,l2:-q,lift:abs(cos(b.ph))*.06*min(1,s)}}};
 function serve(o){const b=o.sb;o.p.y=1.7;const am=hypot(b.ax||0,b.az||0);o.rally=0;b.hb=0;shoot(o,b,b.lob&&!b.bot?'lob':'flat',am>.25?b.az*1.15:rnd(-.7,.7),am>.25?clamp(.5-S[b.team]*b.ax*.6,0,1):.6,1,0)}
 const seat=b=>{b.move=mv;b.pts=b.pts||0;for(const q of['imm','dv','dc','lk','swS','db','daz','hb','cg','gr'])b[q]=0;b.told=0};
 const post=b=>{const T0=team(b.team),n=T0.length,i=T0.indexOf(b),s=S[b.team];return n<2?[s*6,ZC]:n===2?[s*(i?6.4:3.8),ZC+(i?1.2:-1.2)]:n===3?[[s*3.2,ZC],[s*6.6,ZC-2],[s*6.6,ZC+2]][i]:[s*(i<2?3.4:6.8),ZC+(i%2?2:-2)]};
 let et=6;
 return{M:{X:10,Z:6.6,spawn:[[-6,0],[6,0]],start:b=>post(b)},
  start(){W.bodies.forEach(seat)},enter:seat,stats:st,
  hooks:{canGrab:()=>false,label3:b=>b.gr>0?'Go!':(b.cg||0)>=CFG.charge?'Grunt!':(b.cg||0)+' of '+CFG.charge,taunt(b){if((b.cg||0)>=CFG.charge&&!(b.gr>0)&&G.on){b.gr=5;sfx('rev',.5,1.3);k.cues.pop('Loaded!',V(b.p.x,3,b.p.z),'#ff7a1f')}}},
  result(){return{note:'Longest rally: '+st[0].long+' shots\n'+st.map((s,t)=>TEAM[t].n+': '+s.ace+(s.ace===1?' ace, ':' aces, ')+s.esky+(s.esky===1?' esky':' eskies')).join('\n')}},
  update(dt){if(G.on&&!G.gold&&G.len-G.t<CFG.last){G.gold=1;k.cues.big('LAST SET!',1500);k.say('Every point is worth one more');sfx('horn')}
   while(rackets.length<W.bodies.length)rackets.push(k.mesh(once('tn_rkt',()=>new Bake().add(cyl(.045,.045,.42,10),INK,0,-.2,0).add(tor(.27,.045,2*PI,22),'#fffdf4',0,-.68,0).add(cyl(.25,.25,.015,18),'#cfe6f2',0,-.68,0,PI/2)),0,-9,0));
   rackets.forEach((m,i)=>{const b=W.bodies[i];if(!b||!b.move){m.position.y=-9;return}const w=b.swS>0?1-b.swS/.24:0,a=b.yaw+(b.swS>0?1.4-w*3:.75);m.position.set(b.p.x+sin(a)*.6,b.p.y+1.05,b.p.z+cos(a)*.6);m.rotation.set(0,a,0);m.rotateX(b.swS>0?-1.5:-1.9);m.scale.setScalar(b.gr>0?1.35+sin(W.time*20)*.08:1)});
   if(G.on&&(et-=dt)<=0){et=CFG.esky;const x=rnd(3,6.4),z=ZC+rnd(-1,1)*(HZ-1);esk.forEach((e,t)=>{e.on=9;e.x=S[t]*x;e.z=z;e.s=0});sfx('pop')}
   for(const e of esk){if(e.on>0){e.on-=dt;e.s=min(1,e.s+dt*4)}else e.s=max(0,e.s-dt*5);e.m.scale.setScalar(max(.01,e.s));e.m.position.set(e.x,e.s>0?0:-9,e.z)}
   for(const o of balls){o.r.visible=false;if(o.st==='wait'||o.st==='dead'){o.t-=dt;if(o.st==='dead'){o.v.y-=CFG.g*dt;o.p.addScaledVector(o.v,dt);if(o.p.y<.19){o.p.y=.19;o.v.y*=-.5}o.p.x=clamp(o.p.x,-10,10)}if(o.t<=0&&G.on){const q=team(o.srv);if(q.length){const f=q.filter(b=>!mine(b));o.sb=(f.length?f:q)[sv[o.srv]++%(f.length||q.length)];o.st='serve';o.t=o.sb.bot?rnd(.6,1.2):CFG.serve;o.rally=0;o.fire=0;o.sb.lob=false}}}
    else if(o.st==='serve'){const b=o.sb;if(!W.bodies.includes(b)||b.team!==o.srv){o.st='wait';o.t=.3}else{o.p.set(b.p.x-S[b.team]*.5,1.1+abs(sin(W.time*6))*.7,b.p.z);if((o.t-=dt)<=0)serve(o)}}
    else if(o.st==='fly'){o.t-=dt;o.v.y-=CFG.g*dt;o.p.addScaledVector(o.v,dt);if(o.fire&&random()<.6)W.puff(o.p,1,['#ff7a1f','#ffc81f'],.6,.8,.35);
     if(o.t<=0){if(o.bn===0){const d=hypot(o.v.x,o.v.z)||1,sp=min(d,CFG.after)*(o.kind==='drop'?.45:1),up=o.kind==='drop'?3.6:o.kind==='lob'?6:CFG.up;o.p.copy(o.L);o.bn=1;o.v.set(o.v.x/d*sp,up,o.v.z/d*sp);o.t=2*up/CFG.g;sfx('bounce');W.puff(V(o.L.x,.1,o.L.z),4,'#cfe6f2',1,1.4,.3);const e=esk[o.to];if(e.on>0&&hypot(e.x-o.L.x,e.z-o.L.z)<1.15){e.on=0;st[1-o.to].esky++;give(1-o.to,CFG.bonus,o.by,'Esky! ');sfx('clink');W.puff(V(e.x,.7,e.z),12,['#7fdcff','#fffdf4'],3,4,.6)}}else{o.p.y=.19;o.v.set(o.v.x*.4,3,o.v.z*.4);point(o)}}
     if(o.st==='fly'){o.r.visible=true;const c=o.fire?'#ff7a1f':TEAM[o.to].c;o.r.material.color.set(o.bn?'#ffffff':c);if(o.bn===0){o.r.position.set(o.L.x,.05,o.L.z);o.r.scale.setScalar(.7+o.t*1.8)}else{o.r.position.set(o.p.x,.05,o.p.z);o.r.scale.setScalar(.5+max(0,o.t)*1.4)}}}
    const n=o.st==='fly'?pot(o):1;if(o.pn&&n>o.pn&&o.st==='fly')k.cues.pop('Rally worth '+n+'!',V(0,2.6,ZC),'#ffc81f');o.pn=n;const sc=1+(n-1)*.14;o.m.scale.setScalar(sc);o.m.position.copy(o.p);o.m.rotation.x+=dt*8;o.s.visible=o.p.y>-1;o.s.position.set(o.p.x,.03,o.p.z)}},
  bot(b,dt,I){const q=b.bot,s=S[b.team];if(mine(b)){const p=post(b);I.x=I.y=0;return}if((b.cg||0)>=CFG.charge&&!(b.gr>0)&&random()<dt*.4)I.cE=1;
   const [hx,hz]=post(b);let best=null;for(const o of balls)if(o.st==='fly'&&o.to===b.team){const[x,z,t]=pred(o),m=c=>hypot(c.p.x-x,c.p.z-z)+(c.bot?0:-.9);if(team(b.team).every(c=>c===b||m(c)>m(b))&&(!best||t<best[3]))best=[o,x,z,t]}
   if(!best){k.go(b,hx,hz,dt,.4);return}const o=best[0];if(q.o!==o||q.r!==o.n){q.o=o;q.r=o.n;q.w=rnd(.1,.26)+(o.fire?.1:0);q.miss=random()<.04+o.rally*.007;q.off=(random()<.35?1.15:.5)*(random()<.5?-1:1);q.dz=clamp(rnd(-1.2,1.2),-1,1);q.kind=random();const e=esk[1-b.team];if(e.on>1&&random()<.4)q.dz=(e.z-ZC)/HZ}
   if((q.w-=dt)>0){I.x=I.y=0;return}k.go(b,clamp(best[1]+s*.35,-9.4,9.4),best[2]+q.off,dt,.12);const d=hypot(o.p.x-b.p.x,o.p.z-b.p.z);if(!q.miss&&o.bn===1&&d<1.45&&o.t<.62&&!(b.lk>0)){b.az=q.dz;b.ax=q.kind<.1?s:-s*rnd(0,1);b.at=W.time;if(q.kind<.22)I.bE=1;else I.aE=1}},
  dbg:{balls,esk,CFG,post,shoot,point,st}}}
