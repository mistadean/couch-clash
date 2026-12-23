// Wall ball: throw it at the bricks, catch the rebound. Fumble it, or get caught on the full, and you run for the wall before someone beats you to it.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,tor,INK,once}from'./kit.js';
import{W,step}from'./engine.js';
import{D,shuffle}from'./games1.js';
/* ---------- every number worth tuning ---------- */
export const CFG={len:130,wall:-4.75,X:8.6,Z:5.7,g:15,speed:5.7,runSpeed:6.6,holdSpeed:2.2,reach:1.3,buf:.3,gap:.9,minHold:.3,maxHold:2.4,thr:{v:15,y:1.7,back:.6,up:2.6},lob:{v:12.5,y:2.9,back:.8,up:4.4},
 bump:.5,fast:3.6,dive:.3,diveV:11,diveCd:1.5,dibs:9,pt:{catch:1,full:2,peg:3,pen:2},pen:6};
const WORD='WALL';
export function wall(k){const{G,Y}=k,N=W.bodies.length,WZ=CFG.wall;G.len=CFG.len;
 k.ground('#7a7f86',(g,u,v)=>{k.speck(g,['#8a8f9677','#6b707777','#9499a044'],9000);g.fillStyle='#8dcb4a';g.fillRect(0,0,1024,v(-6.2));g.strokeStyle='#fffdf4';g.lineWidth=5;g.beginPath();g.moveTo(u(-8.8),v(-3.95));g.lineTo(u(8.8),v(-3.95));g.stroke();g.font='900 40px Trebuchet MS';g.fillStyle='#fffdf4aa';for(let i=0;i<6;i++){const x=u(-7.4)+i*34;g.strokeStyle='#fffdf4cc';g.lineWidth=4;g.strokeRect(x,v(4.3),34,34)}},'#79b545');
 Y.add(rbox(18,4.1,.7,.06),'#b5603f',0,2.05,WZ-.37);for(let r=0;r<10;r++)for(let i=0;i<13;i++){const c=['#c2694a','#a85538','#bb6243','#c97554'][(r*7+i*5)%4];if((r*3+i*7)%5<3)Y.add(rbox(1.26,.33,.05,.02),c,-8.3+i*1.36+(r%2?.3:0)-.1,.24+r*.395,WZ-.01)}
 Y.add(rbox(18.4,.24,1,.05),'#d8d2c2',0,4.2,WZ-.37);
 for(const[x,c]of[[-5,'#ffc81f'],[5,'#3aa6dd']])Y.add(tor(.85,.07,2*PI,30),c,x,2,WZ+.03).add(tor(.4,.07,2*PI,24),'#fffdf4',x,2,WZ+.03);for(const x of[-.3,0,.3])Y.add(rbox(.09,1.3,.05,.02),'#fffdf4',x,.7,WZ+.03);Y.add(rbox(.8,.08,.05,.02),'#fffdf4',0,1.4,WZ+.03);
 Y.add(rbox(1.5,.8,.08,.04),'#fffdf4',2.1,3.1,WZ+.05).add(rbox(1.3,.09,.1,.02),'#d9301f',2.1,3.28,WZ+.06).add(rbox(1,.09,.1,.02),'#d9301f',2.1,3.08,WZ+.06).add(rbox(1.15,.09,.1,.02),'#d9301f',2.1,2.9,WZ+.06);
 k.gum(-10.6,-7.6,1.25);k.gum(10.8,-7.4,1.2);k.gum(-3,-9,1);k.gum(4.6,-9.2,1.1);
 for(const[x,c]of[[-9.7,'#2f7be0'],[-9.6,'#d9301f'],[9.7,'#ffc81f']])Y.add(rbox(.5,.6,.34,.12),c,x,.3,x<-9.65?1.2:2.2).add(rbox(.3,.2,.1,.04),INK,x,.22,x<-9.65?1.4:2.4);k.bake();
 const tag=(txt,bg,fg=INK)=>{const c=document.createElement('canvas');c.width=192;c.height=64;const g=c.getContext('2d');g.fillStyle=INK;g.fillRect(0,0,192,64);g.fillStyle=bg;g.fillRect(5,5,182,54);g.fillStyle=fg;g.font='900 40px Overpass,Trebuchet MS,sans-serif';g.textAlign='center';g.fillText(txt,96,47);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.SpriteMaterial({map:t,toneMapped:false,depthTest:false,depthWrite:false})};
 const LM=['W','W A','W A L','WALL!'].map((s,i)=>tag(s,['#fffdf4','#ffe27a','#ff9d3c','#d9301f'][i],i>2?'#fff':INK)),RUN=tag('RUN!','#d9301f','#fff');
 const spr=[];const need=()=>{while(spr.length<W.bodies.length){const l=new T.Sprite(LM[0]),r=new T.Sprite(RUN);l.scale.set(1.05,.35,1);r.scale.set(1.35,.45,1);l.visible=r.visible=false;l.renderOrder=5;r.renderOrder=6;k.scene.add(l,r);spr.push([l,r])}};
 /* ---------- balls ---------- */
 const ringG=once('hb_ring',()=>new Bake().add(tor(.5,.045,2*PI,28),'#ffffff',0,0,0,PI/2)).geometry,COL=['#c9ef3d','#ff8a3c','#ff9ac0','#7fdcff'];
 const mk=i=>{const m=k.mesh(once('wb_ball'+i,()=>new Bake().add(ball(.2,16,12),COL[i]).add(tor(.2,.015,2*PI,24),'#fffdf4',0,0,0,.6)),0,-9,0),r=new T.Mesh(ringG,new T.MeshBasicMaterial({color:COL[i],toneMapped:false,depthWrite:false})),s=new T.Mesh(once('wb_dot',()=>new Bake().add(cyl(.2,.2,.01,14),'#23262e')).geometry,new T.MeshBasicMaterial({color:'#23262e',transparent:true,opacity:.45,depthWrite:false}));r.visible=s.visible=false;k.scene.add(r,s);return{m,r,s,p:V(0,-9,0),v:V(),st:'off',by:null,last:null}};
 const pool=[0,1,2,3].map(mk),live=()=>pool.filter(o=>o.st!=='off'),most=min(3,1+Math.ceil(N/3));
 function drop(o){o.st='roll';o.by=o.last=null;o.p.set(rnd(-3,3),6,rnd(-1,2));o.v.set(rnd(-2,2),0,rnd(-1,2));sfx('pop',.6)}
 const clear=o=>o.p.x>-9&&o.p.x<9;
 const tFall=o=>(o.v.y+Math.sqrt(max(0,o.v.y*o.v.y+2*CFG.g*max(0,o.p.y-.2))))/CFG.g;
 const pt=(b,n)=>k.pt(b,n);
 function hold(o,b){const full=o.st==='back',from=o.last;o.st='held';o.by=b;b.ball=o;b.ht=0;b.hb=0;b.lk=0;b.peck=.2;b.sq=.85;b.cat=(b.cat||0)+1;if(full){sfx('grab');if(from&&from!==b&&W.bodies.includes(from)&&!from.pen){pt(b,CFG.pt.full);k.cues.pop('On the full!',V(b.p.x,2.8,b.p.z),'#ffc81f');mustRun(from,'caught')}else pt(b,CFG.pt.catch)}else{sfx('grab',.7);if(from&&from!==b&&hypot(o.v.x,o.v.z)>CFG.fast)pt(b,CFG.pt.catch)}o.v.set(0,0,0)}
 function mustRun(b,why){if(b.run||b.pen||b.imm>0)return;b.run=1;b.rt=0;b.rs=W.time;if(b.ball){const o=b.ball;b.ball=null;o.by=null;o.st='roll';o.last=b;o.v.set(rnd(-2,2),4,2)}if(why==='fumble')k.cues.pop('Fumble!',V(b.p.x,2.6,b.p.z),'#ff8a3c');sfx('bad',.8)}
 function thrw(b,lob){const o=b.ball,q=lob?CFG.lob:CFG.thr;if(!o||b.ht<CFG.minHold)return;b.ball=null;o.by=null;o.last=b;o.st='out';o.at=W.time;b.peck=.3;b.imm=.45;b.sq=1.2;o.p.set(b.p.x,1.25,b.p.z);
  const d=max(.6,b.p.z-WZ),ax=b.ax||0,az=b.az||0;let x=b.p.x+(abs(ax)>.2?clamp(ax/max(.45,-az),-1.5,1.5)*d*.8:0);const P=W.bodies.find(b=>b.pen&&b.penOn);if(P&&P!==b&&abs(P.p.x-x)<1.6)x+=(P.p.x-x)*(b.bot?rnd(.1,1.5):.7);if(x>8.4)x=8.4;if(x<-8.4)x=-8.4;
  const l=hypot(x-b.p.x,d),t=max(.16,l/q.v);o.v.set((x-b.p.x)/t,(q.y-1.25)/t+CFG.g*t/2,-d/t);o.q=q;b.yaw=atan2(x-b.p.x,-d);sfx('throw')}
 function brick(o){const b=o.last,q=o.q||CFG.thr;o.p.z=WZ+.2;const sp=abs(o.v.z);o.v.z=max(4.6,min(sp,14)*q.back);o.v.x*=.62;o.v.y=q.up+rnd(-.5,.5);o.st='back';sfx('thwack',.8);W.puff(V(o.p.x,o.p.y,WZ+.15),4,'#c97554',2,1.6,.4);if(!b||!G.on)return;
  for(const r of W.bodies){if(r===b)continue;if(r.run&&o.at>r.rs){r.run=0;r.imm=1.4;letter(r,b)}else if(r.pen&&r.penOn&&abs(r.p.x-o.p.x)<.75){pt(b,CFG.pt.pen);r.sq=.6;k.cues.pop('Right in the bum!',V(r.p.x,2.8,r.p.z),'#ffc81f');sfx('thwack',1,.8);r.hits=(r.hits||0)+1}}}
 function letter(r,b){r.let=(r.let||0)+1;pt(b,CFG.pt.peg);b.pegs=(b.pegs||0)+1;sfx('bad');if(r.let>=4){r.pen=CFG.pen;r.penOn=0;k.cues.big(r.name.toUpperCase()+' SPELLS WALL!',1500);k.say('Free shots at '+r.name+'! '+CFG.pt.pen+' points a hit',2600);sfx('whistle')}else{k.cues.pop('Letter '+WORD[r.let-1]+'!',V(r.p.x,3,r.p.z),'#d9301f')}}
 /* ---------- people ---------- */
 const canCatch=(o,b)=>(o.st==='back'||o.st==='roll')&&!(o.last===b&&b.imm>0)&&o.p.y<2.35&&hypot(o.p.x-b.p.x,o.p.z-b.p.z)<CFG.reach*(b.dv>0?1.3:1);
 const mv={label:b=>b.pen?'Dodge':b.run?'Run!':b.ball?'Throw':'Catch',label2:b=>b.pen||b.run?'–':b.ball?'Lob':'Dive',step(b,I,dt){for(const q of['imm','dv','dc','lk','dbT'])b[q]=max(0,(b[q]||0)-dt);const m=hypot(I.x,I.y);if(m>.25){b.ax=I.x;b.az=I.y;b.at=W.time}else if(W.time-(b.at||0)>.4)b.ax=b.az=0;
   if(b.pen){const tx=clamp(b.p.x+I.x*2,-5,5);if(!b.penOn){const dx=clamp(b.p.x,-4,4)-b.p.x,dz=WZ+.75-b.p.z,l=hypot(dx,dz);b.v.x=dx/max(l,.2)*8;b.v.z=dz/max(l,.2)*8;if(l<.35)b.penOn=1}else{b.v.x=damp(b.v.x,(tx-b.p.x)*2.1,10,dt);b.v.z=(WZ+.75-b.p.z)*5;b.yaw=PI;if(G.on&&(b.pen-=dt)<=0){b.pen=0;b.penOn=0;b.let=0;b.imm=1.5}}step(b,dt);return}
   if(I.aE){if(b.ball)thrw(b,0);else if(!b.run&&!(b.lk>0)){b.hb=CFG.buf;b.lk=CFG.buf+CFG.gap;b.peck=.15}}
   if(I.bE){if(b.ball)thrw(b,1);else if(!b.run&&!(b.dc>0)){b.dc=CFG.diveCd;b.dv=CFG.dive;b.hb=CFG.dive+.1;const a=m>.25?atan2(I.x,I.y):b.yaw;b.dx=sin(a);b.dz=cos(a);b.yaw=a;sfx('dive')}}
   const sp=(b.ball?CFG.holdSpeed:b.run?CFG.runSpeed:CFG.speed);if(b.dv>0){b.v.x=b.dx*CFG.diveV;b.v.z=b.dz*CFG.diveV}else{b.v.x=damp(b.v.x,I.x*sp,14,dt);b.v.z=damp(b.v.z,I.y*sp,14,dt)}step(b,dt);b.p.x=clamp(b.p.x,-CFG.X,CFG.X);b.p.z=clamp(b.p.z,WZ+.6,CFG.Z);if(m>.2&&!(b.dv>0))b.yaw+=angd(b.yaw,atan2(I.x,I.y))*min(1,13*dt);
   if(b.hb>0){b.hb-=dt;if(!b.ball&&!b.run){const o=pool.filter(o=>canCatch(o,b)).sort((x,y)=>x.p.distanceTo(b.p)-y.p.distanceTo(b.p))[0];if(o)hold(o,b)}}
   if(b.ball){b.ht+=dt;if(b.ht>CFG.maxHold){k.cues.pop('Too slow!',V(b.p.x,2.7,b.p.z),'#ff8a3c');mustRun(b)}}
   if(b.run){b.rt+=dt;if(b.p.z<WZ+1.05){b.run=0;b.imm=1;b.lk=0;k.cues.pop('Safe!',V(b.p.x,2.8,b.p.z),'#4aa53c');sfx('ding',.7)}}},
  pose:(b,t)=>{const s=hypot(b.v.x,b.v.z),q=sin(b.ph)*min(1,s/3)*.9;return b.dv>0?{tx:1.1,la:2.4,lx:-2.4,l1:.3,l2:-.2,lift:.1}:b.pen?{tx:.5,la:.3,lx:-.4,l1:q,l2:-q}:{tx:b.run?.35:.15,la:.45,lx:b.ball?-1.3:b.peck>0?-1.7:-.3,l1:q,l2:-q,lift:abs(cos(b.ph))*.06*min(1,s)}}};
 const fresh=b=>{b.move=mv;b.pts=b.pts||0;b.ball=null;b.run=b.pen=b.penOn=b.let=b.imm=b.hb=b.lk=b.dc=b.dv=b.dbT=0;b.pegs=b.cat=0;b.ht=0};
 let started=0;
 return{M:{X:10,Z:6.6,spawn:[[-2,1.5],[2,1.5],[-4.5,0],[4.5,0],[-3.4,3.6],[3.4,3.6],[-6.6,2],[6.6,2]]},
  start(){W.bodies.forEach(fresh)},enter:fresh,
  hooks:{canGrab:()=>false,label3:b=>b.dbT>0?'Wait':'Dibs!',taunt(b){if(b.dbT>0||b.pen||b.run||b.ball||!G.on)return;const o=pool.filter(o=>o.st==='roll'||o.st==='back').sort((x,y)=>x.p.distanceTo(b.p)-y.p.distanceTo(b.p))[0];if(!o)return;b.dbT=CFG.dibs;const t=.6;o.st='roll';o.last=null;o.dib=b;o.v.set((b.p.x-o.p.x)/t,(1-o.p.y)/t+CFG.g*t/2,(b.p.z-o.p.z)/t);k.cues.pop('Dibs!',V(b.p.x,3,b.p.z),'#7fdcff');sfx('whistle',.5)}},
  result(){const b=W.bodies.slice().sort((a,b)=>(b.pegs||0)-(a.pegs||0))[0];return{note:b.pegs?b.name+' beat people to the wall '+b.pegs+' time'+(b.pegs>1?'s':''):'Nobody copped a single letter'}},
  update(dt){need();const el=G.t;if(G.on){const want=min(most,1+(N>5?1:0)+(el>G.len*.33?1:0)+(el>G.len*.66?1:0)),L=live();if(L.length<want){const o=pool.find(o=>o.st==='off');drop(o);if(started)k.say(L.length?'Another ball!':'');started=1}}
   for(const o of pool){o.r.visible=o.s.visible=false;if(o.st==='off'){o.m.position.y=-9;continue}
    if(o.st==='held'){const b=o.by;if(!W.bodies.includes(b)||b.ball!==o){o.by=null;o.st='roll';o.last=null}else{o.p.set(b.p.x+sin(b.yaw)*.45,b.p.y+1.15,b.p.z+cos(b.yaw)*.45);o.m.position.copy(o.p);continue}}
    o.v.y-=CFG.g*dt;o.p.addScaledVector(o.v,dt);o.m.rotation.x+=o.v.z*dt*3;o.m.rotation.z-=o.v.x*dt*3;
    if(o.p.z<WZ+.2&&o.v.z<0){if(o.st==='out')brick(o);else{o.p.z=WZ+.2;o.v.z*=-.6}}
    if(o.p.y<.2){o.p.y=.2;if(o.v.y<-1.4){if(o.st==='back')o.st='roll';sfx('bounce',min(.6,abs(o.v.y)*.06));o.v.y*=-.68;o.v.x*=.86;o.v.z*=.86}else{o.v.y=0;o.v.x=damp(o.v.x,0,1.3,dt);o.v.z=damp(o.v.z,0,1.3,dt)}if(o.dib)o.dib=null}
    if(abs(o.p.x)>9.1){o.p.x=clamp(o.p.x,-9.1,9.1);o.v.x*=-.6}if(o.p.z>6.1){o.p.z=6.1;o.v.z*=-.55}
    if(o.st==='back'){const t=tFall(o);o.r.visible=true;o.r.position.set(clamp(o.p.x+o.v.x*t,-9,9),.05,min(6,o.p.z+o.v.z*t));o.r.scale.setScalar(.8+t*1.4)}
    o.s.visible=true;o.s.position.set(o.p.x,.03,o.p.z);o.m.position.copy(o.p);
    if(G.on&&(o.st==='back'||o.st==='roll')&&o.p.y<1.6&&hypot(o.v.x,o.v.z)>CFG.fast)for(const b of W.bodies){if(b.ball||b.run||b.pen||b.imm>0||b.hb>0||b.dv>0||o.dib===b||(o.last===b&&o.st!=='roll'))continue;if(hypot(o.p.x-b.p.x,o.p.z-b.p.z)<CFG.bump){o.v.x=-o.v.x*.3+rnd(-1.5,1.5);o.v.z*=-.35;o.v.y=4;o.st='roll';o.last=null;mustRun(b,'fumble');break}}}
   for(const b of W.bodies)if(!b.move)fresh(b);
   spr.forEach(([l,r],i)=>{const b=W.bodies[i];l.visible=!!b&&b.let>0;r.visible=!!b&&!!b.run&&(W.time*8|0)%3!==0;if(l.visible){l.material=LM[min(4,b.let)-1];l.position.set(b.p.x,.16,b.p.z+.75)}if(r.visible)r.position.set(b.p.x,b.p.y+(b.rg.top||1.7)+1.15,b.p.z)})},
  bot(b,dt,I){const q=b.bot;if(b.pen){q.pt=(q.pt||0)-dt;if(q.pt<=0){q.pt=rnd(.3,.8);q.px=rnd(-1,1)}I.x=q.px;I.y=0;return}
   if(b.run){if(!(b.rt>rnd(.12,.3)))return;I.x=0;I.y=-1;return}
   if(b.ball){if(q.h!==b.ball||b.ht<dt*1.5){q.h=b.ball;q.w=W.bodies.some(r=>r!==b&&r.run)?rnd(.32,.62):rnd(.45,1.2);q.x=rnd(-1,1);q.l=random()<.35}const P=W.bodies.find(r=>r.pen&&r!==b);const r=W.bodies.some(r=>r!==b&&r.run);b.ax=P?clamp((P.p.x-b.p.x)/(b.p.z-WZ)/.8,-1,1):q.x*.8;b.az=-1;b.at=W.time;I.x=0;I.y=0;if(b.ht>(r?min(q.w,.6):q.w)){if(q.l&&!r&&!P)I.bE=1;else I.aE=1;q.h=null}return}
   const i=W.bodies.indexOf(b),D0=o=>{const t=o.st==='back'?max(.05,tFall(o)*.8):.3;return[clamp(o.p.x+o.v.x*t,-8.4,8.4),clamp(o.p.z+o.v.z*t,-3.9,5.5)]};let best=null,bd=99;for(const o of pool){if(o.st!=='back'&&o.st!=='roll'||(o.last===b&&b.imm>0))continue;const[x,z]=D0(o),d=hypot(x-b.p.x,z-b.p.z);let near=0;for(const c of W.bodies)if(c!==b&&!c.run&&!c.ball&&!c.pen&&hypot(x-c.p.x,z-c.p.z)<d)near++;if(near<2&&d<bd&&(near<1||d<3.2)){bd=d;best=[o,x,z]}}
   if(!best){const h=[[-2.2,1],[2.2,1],[-5,.2],[5,.2],[-3.6,3.4],[3.6,3.4],[-6.6,2.4],[6.6,2.4]][i%8];k.go(b,h[0],h[1],dt,.4);return}const o=best[0];if(q.o!==o||q.s!==o.at){q.o=o;q.s=o.at;q.w=rnd(.1,.26);q.miss=random()<(o.st==='back'?.24:.1);q.early=random()<.5}
   if((q.w-=dt)>0){I.x=I.y=0;return}k.go(b,best[1],best[2],dt,.12);if(canCatch(o,b)&&!q.miss&&!(b.lk>0)&&(o.st==='roll'||q.early||o.p.y<1.1)){I.aE=1}if(q.miss&&hypot(o.v.x,o.v.z)<CFG.fast)q.miss=false;if(!(b.dbT>0)&&bd>5&&random()<dt*.05)I.cE=1},
  dbg:{pool,CFG,hold,mustRun,letter,drop,thrw}}}
