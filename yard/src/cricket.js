// Backyard cricket: both crews bat and field at once. Bowl at their bin, guard yours, run to the esky and back. Six and out.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,tor,INK,once}from'./kit.js';
import{W,step}from'./engine.js';
import{TEAM,D}from'./games1.js';
/* ---------- every number worth tuning ---------- */
export const CFG={len:150,binX:8.3,home:7.1,esky:1.9,z:.3,safe:1.15,g:15,bat:5.6,field:6,carry:5,reach:1.45,swing:.27,sweet:[.03,.15],swCd:1.15,
 bowl:9.6,slow:6.2,minT:.42,close:4.2,holdMin:.4,ready:.9,drive:{v:14,up:2.6},slog:{v:13.4,up:8.6},catchR:1.4,catchB:.32,dive:.3,diveV:10,diveCd:1.4,
 wicket:3,four:4,six:6,over:7,dogCd:12,gold:30,X:9.7,ZT:-5.9,ZB:6.2};
export function cricket(k){const{G,Y}=k;G.len=CFG.len;const S=[-1,1],bx=t=>S[t]*CFG.binX,hx=t=>S[t]*CFG.home,ex=t=>S[t]*CFG.esky,Z=CFG.z;
 /* ---------- the yard ---------- */
 k.ground('#8dcb4a',(g,u,v)=>{if(!g.roundRect)g.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};k.stripes(g,'#7cbc3f','#8dcb4a');k.speck(g,['#a4dc5c55','#4f8f2a44','#c9b26a44']);g.fillStyle='#c9b26a';g.beginPath();g.roundRect(u(-8.9),v(Z-1.15),u(8.9)-u(-8.9),v(1.15)-v(-1.15),30);g.fill();g.fillStyle='#d9c480';g.beginPath();g.roundRect(u(-8.5),v(Z-.85),u(8.5)-u(-8.5),v(.85)-v(-.85),24);g.fill();
  for(const s of S){g.strokeStyle='#fffdf4';g.lineWidth=7;g.beginPath();g.moveTo(u(s*(CFG.home-.75)),v(Z-1.3));g.lineTo(u(s*(CFG.home-.75)),v(Z+1.3));g.stroke();g.lineWidth=5;g.setLineDash([12,10]);g.beginPath();g.arc(u(s*CFG.binX),v(Z),u(CFG.close)-u(0),0,7);g.stroke();g.setLineDash([])}},'#79b545');
 k.fence('#a8774a','#8b5e3c',1.25);k.gum(-9.6,-9.4,1.15);k.gum(9.8,-9.6,1.1);
 Y.add(rbox(11,3.1,3,.1),'#e8dcc3',1.5,1.6,-10.3).add(rbox(11.8,.5,3.7,.1),'#7f8f9b',1.5,3.3,-10.3);for(const x of[-2.4,1.5,5.4])Y.add(rbox(1.9,1.2,.12,.04),'#fffdf4',x,2.05,-8.77).add(rbox(1.7,1,.14,.03),'#7fb8cf',x,2.05,-8.76);
 // kennel, scoreboard and the eskies people run to
 Y.add(rbox(1.5,1,1.2,.06),'#c98a5a',-5.6,.5,-6.35).add(rbox(1.7,.14,1.5,.04),'#d9301f',-5.6,1.08,-6.35).add(rbox(.6,.66,.1,.04),INK,-5.6,.36,-5.73);
 for(const t of[0,1]){const x=ex(t);Y.add(rbox(.75,.5,.5,.1),TEAM[t].c,x,.27,Z-1.25).add(rbox(.8,.16,.55,.06),'#fffdf4',x,.58,Z-1.25);Y.add(rbox(.1,.03,2.2,.01),TEAM[t].c,x,.02,Z)}
 for(const[x,z]of[[-9.6,-4.7],[9.6,-4.7]])for(let i=0;i<3;i++)Y.add(ball(.42,10,8),['#4aa53c','#5bb84a','#3f8f36'][i],x+(i-1)*.35,.35,z+(i%2)*.25);
 k.bake();
 const bins=[0,1].map(t=>{const m=k.mesh(once('ck_bin'+t,()=>new Bake().add(rbox(.78,1.12,.72,.1),'#3f8f5a',0,.66,0).add(rbox(.88,.14,.84,.06),TEAM[t].c,0,1.27,0).add(cyl(.13,.13,.1,14),INK,-.3,.13,.36,PI/2).add(cyl(.13,.13,.1,14),INK,.3,.13,.36,PI/2).add(rbox(.6,.08,.1,.03),'#2c6b42',0,1.16,-.42).add(rbox(.07,.8,.03,.01),'#fffdf4',-.18,.66,.37).add(rbox(.07,.8,.03,.01),'#fffdf4',0,.66,.37).add(rbox(.07,.8,.03,.01),'#fffdf4',.18,.66,.37)),bx(t),0,Z);m.rotation.y=-S[t]*PI/2;return{m,w:0}});
 const bats=[0,1].map(t=>k.mesh(once('ck_bat'+t,()=>new Bake().add(rbox(.24,.72,.09,.04),'#f0d3a0',0,-.62,0).add(cyl(.045,.045,.4,10),TEAM[t].c,0,-.08,0)),0,-9,0));
 const dogM=()=>{const b=new Bake(),c='#b5622f',d='#8a4420';b.add(rbox(.34,.34,.85,.14),c,0,.5,0).add(ball(.23,14,10),c,0,.78,.5).add(rbox(.16,.14,.24,.06),d,0,.72,.72).add(ball(.05,8,6),INK,0,.76,.85);for(const s of[-1,1]){b.add(new T.ConeGeometry(.08,.24,8),d,s*.13,1.02,.45).add(ball(.035,8,6),INK,s*.1,.84,.69);for(const z of[-.3,.3])b.add(cyl(.055,.05,.36,8),d,s*.12,.18,z)}return b.add(cyl(.05,.03,.4,8),d,0,.72,-.5,-.8).add(tor(.19,.035,2*PI,16),'#2f7be0',0,.68,.38,.5)};
 const dog={m:k.mesh(once('ck_dog',dogM),-5.6,0,-5),p:V(-5.6,0,-5.1),st:'sit',cd:0,o:null};
 /* ---------- ends: end t is where crew t bats ---------- */
 const ringG=once('hb_ring',()=>new Bake().add(tor(.5,.045,2*PI,28),'#ffffff',0,0,0,PI/2)).geometry;
 const ends=[0,1].map(t=>{const m=k.mesh(once('ck_ball'+t,()=>new Bake().add(ball(.19,16,12),['#ff7a5c','#7fc4ff'][t]).add(tor(.19,.02,2*PI,24),'#fffdf4')),0,.19,0),r=new T.Mesh(ringG,new T.MeshBasicMaterial({color:['#ff7a5c','#7fc4ff'][t],toneMapped:false,depthWrite:false})),s=new T.Mesh(once('wb_dot',()=>new Bake().add(cyl(.2,.2,.01,14),'#23262e')).geometry,new T.MeshBasicMaterial({color:'#23262e',transparent:true,opacity:.45,depthWrite:false}));r.visible=false;k.scene.add(r,s);
  return{t,m,r,s,p:V(S[t]*1,.19,Z+(t?1.6:-1.6)),v:V(),st:'loose',by:null,hit:null,bn:9,q:[],balls:0,ready:1.2,idle:0,last:null,runs:0,bank:0}});
 const st=[0,1].map(()=>({runs:0,wk:0,six:0,four:0,ct:0,ro:0,bowled:0}));
 const batter=t=>ends[t].q[0],isBat=b=>batter(b.team)===b,E4=b=>isBat(b)?ends[b.team]:ends[1-b.team],gold=()=>G.len-G.t<CFG.gold?2:1;
 const runs=(b,n,txt)=>{if(!G.on||!b)return;n*=gold();G.teams[b.team].score+=n;b.pts=(b.pts||0)+n;st[b.team].runs+=n;k.cues.pop((txt||'')+'+'+n,V(b.p.x,2.9,b.p.z),TEAM[b.team].c)};
 const isHome=b=>abs(b.p.x-hx(b.team))<CFG.safe+(S[b.team]*(b.p.x-hx(b.team))>0?1:0);
 /* ---------- out ---------- */
 function out(E,how,by){const b=batter(E.t);if(!b||!G.on)return;E.ready=99;st[1-E.t].wk++;if(by){G.teams[by.team].score+=CFG.wicket*gold();by.pts=(by.pts||0)+CFG.wicket*gold();k.cues.pop('+'+CFG.wicket*gold(),V(by.p.x,2.9,by.p.z),TEAM[by.team].c)}
  k.cues.pop(how+'!',V(b.p.x,3.3,b.p.z),'#ffc81f');sfx('whistle',.7);if(how==='Bowled')st[1-E.t].bowled++;if(how==='Run out')st[1-E.t].ro++;if(how.startsWith('Caught')||how.startsWith('One hand'))st[1-E.t].ct++;next(E)}
 function next(E){const q=E.q;const b=q.shift();if(b){b.leg=0;b.sw=0;b.hb=0;q.push(b);if(q[0]!==b){b.walk=1.1;b.wx=-S[E.t]*rnd(1,3.5);b.wz=rnd(-3.5,4)}}const n=q[0];if(n){n.leg=0;n.walk=1.6;n.wx=hx(E.t);n.wz=Z;for(const e of ends)if(e.by===n){e.by=null;e.st='loose';e.v.set(0,3,0)}}E.balls=0;E.ready=CFG.ready+.5;if(E.st==='bowl'||E.st==='hit'){E.st='loose';E.bn=9}}
 /* ---------- bowling: every throw at the bin is a delivery ---------- */
 function bowl(b,slow){const E=E4(b);if(E.by!==b||b.ht<CFG.holdMin)return;const bt=batter(E.t),d=hypot(bx(E.t)-b.p.x,Z-b.p.z),home=bt&&isHome(bt);if(home&&(d<CFG.close||E.ready>0))return;
  E.by=null;E.st='bowl';E.last=b;E.f=0;E.T=max(CFG.minT,d/(slow?CFG.slow:CFG.bowl));E.slow=slow;E.a=V(b.p.x,1.5,b.p.z);E.curl=clamp((b.az||0)*(S[E.t]),-1,1)*min(1.1,d*.14);E.ro=!home;b.imm=.5;b.peck=.3;b.sq=1.2;b.yaw=atan2(bx(E.t)-b.p.x,Z-b.p.z);E.balls++;E.swung=0;sfx('throw',slow?.6:1)}
 function fly(E,dt){E.f+=dt/E.T;const f=min(1,E.f),bo=.66,x=E.a.x+(bx(E.t)-E.a.x)*f,z=E.a.z+(Z-E.a.z)*f+sin(f*PI)*E.curl;const y=f<bo?.19+(E.a.y-.19)*(1-f/bo)*(1+f*1.1):.19+sin((f-bo)/(1-bo)*PI*.62)*.62;E.v.set((x-E.p.x)/max(dt,.001),0,(z-E.p.z)/max(dt,.001));if(f>=bo&&E.p0<bo){sfx('bounce',.7);W.puff(V(x,.1,z),4,'#d9c480',1,1.4,.3)}E.p0=f;E.p.set(x,y,z);
  const b=batter(E.t);if(b&&b.sw>0&&!b.walk&&!E.ro&&D(b,E)<CFG.reach&&f>.25){strike(E,b);return}
  if(E.f>=1){bins[E.t].w=1;sfx('clank');const h=b&&isHome(b);E.st='loose';E.bn=9;E.v.set(-S[E.t]*rnd(2,4),4,rnd(-2.5,2.5));if(b&&!b.walk){if(h&&E.ro){k.cues.pop('Just home!',V(b.p.x,3,b.p.z),TEAM[E.t].c);sfx('ding')}else out(E,h?'Bowled':'Run out',E.last)}}}
 function strike(E,b){const age=CFG.swing-b.sw,sweet=age>=CFG.sweet[0]&&age<=CFG.sweet[1],q=b.slog?CFG.slog:CFG.drive,pw=sweet?1:rnd(.55,.8);let a=0;if(hypot(b.ax||0,b.az||0)>.3)a=clamp(atan2(b.az,-S[E.t]*b.ax),-.95,.95);else a=rnd(-.35,.35);if(!sweet)a+=rnd(-.35,.35);
  E.st='hit';E.hit=b;E.bn=0;E.idle=0;E.v.set(-S[E.t]*cos(a)*q.v*pw,(q.up+(sweet?0:b.slog?1.2:1.8))*(b.slog&&!sweet?.95:1),sin(a)*q.v*pw);E.p.y=max(.5,E.p.y);b.sw=0;b.swS=.2;b.leg=0;b.sq=1.15;b.hits=(b.hits||0)+1;sfx('thwack',sweet?1:.6,b.slog?.85:1.1);if(sweet){k.cues.pop('Cracked it!',V(b.p.x,2.8,b.p.z),'#ffc81f');W.puff(E.p,6,'#fffdf4',2,2,.3)}}
 function boundary(E,six){const b=E.hit;E.st='gone';E.t0=1.1;if(!b||batter(E.t)!==b){return}if(six){st[E.t].six++;runs(b,CFG.six);k.cues.big('SIX AND OUT!',1300);sfx('win');out(E,'Over the fence',null)}else{st[E.t].four++;runs(b,CFG.four,'Four! ');sfx('ding')}}
 const near=(E,n=0)=>W.bodies.filter(b=>b.team===1-E.t&&!isBat(b)&&!b.walk).sort((a,b)=>D(a,E)-D(b,E))[n];
 function pick(E,b){const h=E.hit&&E.st==='hit'?E.hit:null,bn=E.bn;E.st='held';E.by=b;b.ht=0;b.peck=.2;b.sq=.88;b.hb=0;E.v.set(0,0,0);E.idle=0;sfx('grab');if(dog.o===E){dog.o=null;dog.st='home'}if(h&&batter(E.t)===h){if(bn===0){out(E,'Caught',b)}else if(bn===1&&b.oneH>0){out(E,'One hand, one bounce',b)}}E.hit=null}
 /* ---------- people ---------- */
 const mv={label:b=>{if(b.walk>0)return isBat(b)?'You\'re in':'Out';if(isBat(b)){return'Hit'}const E=E4(b);if(E.by===b){const bt=batter(E.t);if(bt&&!isHome(bt)&&!bt.walk)return'Run out!';return E.ready>0?'Wait':hypot(bx(E.t)-b.p.x,Z-b.p.z)<CFG.close?'Back up':'Bowl'}return E.st==='hit'&&E.bn===0?'Catch':'Grab'},label2:b=>b.walk>0?'–':isBat(b)?'Slog':E4(b).by===b?'Slower':'Dive',
  step(b,I,dt){for(const q of['imm','dv','dc','lk','sw','swS','cs','oneH'])b[q]=max(0,(b[q]||0)-dt);const m=hypot(I.x,I.y),s=S[b.team];if(m>.25){b.ax=I.x;b.az=I.y;b.at=W.time}else if(W.time-(b.at||0)>.35)b.ax=b.az=0;
   if(b.walk>0){b.walk-=dt;const dx=b.wx-b.p.x,dz=b.wz-b.p.z,l=hypot(dx,dz);if(l>.25&&b.walk>0){const v=min(9,l/max(.12,b.walk*.7));b.v.x=dx/l*v;b.v.z=dz/l*v;b.yaw+=angd(b.yaw,atan2(dx,dz))*min(1,12*dt)}else{b.v.x=b.v.z=0;if(l<=.25)b.walk=0}step(b,dt);if(b.walk<=0){b.walk=0;if(isBat(b)){b.p.x=b.wx;b.p.z=b.wz;ends[b.team].ready=CFG.ready}}return}
   const me=isBat(b);let sp=me?CFG.bat:CFG.field;
   if(me){const E=ends[b.team],w=I.aE||I.bE;if(w&&!(b.cs>0)){b.slog=!!I.bE;b.sw=CFG.swing;b.swS=.24;b.cs=CFG.swCd;sfx('swoop',.4,1.6)}if(b.sw>0||E.st==='bowl'&&isHome(b))sp*=.35}
   else{const E=E4(b),mine=E.by===b;if(mine){b.ht+=dt;sp=CFG.carry;if(I.aE)bowl(b,0);else if(I.bE)bowl(b,1)}else{if(I.aE&&!(b.lk>0)){b.hb=CFG.catchB;b.lk=CFG.catchB+.2;b.peck=.15}if(I.bE&&!(b.dc>0)){b.dc=CFG.diveCd;b.dv=CFG.dive;b.hb=b.oneH=CFG.dive+.12;const a=m>.25?atan2(I.x,I.y):b.yaw;b.dx=sin(a);b.dz=cos(a);b.yaw=a;sfx('dive')}}}
   if(b.dv>0){b.v.x=b.dx*CFG.diveV;b.v.z=b.dz*CFG.diveV}else{b.v.x=damp(b.v.x,I.x*sp,14,dt);b.v.z=damp(b.v.z,I.y*sp,14,dt)}step(b,dt);b.p.x=clamp(b.p.x,-CFG.X+.4,CFG.X-.4);b.p.z=clamp(b.p.z,CFG.ZT+.5,CFG.ZB-.4);
   if(me){b.p.z=clamp(b.p.z,Z-1.1,Z+1.1);b.p.x=s>0?clamp(b.p.x,ex(1)-.3,hx(1)+.3):clamp(b.p.x,hx(0)-.3,ex(0)+.3);
    if(G.on&&ends[b.team].st!=='bowl'||b.leg===1){if(!b.leg&&abs(b.p.x-ex(b.team))<.5&&ends[b.team].st!=='gone'){b.leg=1;runs(b,1);sfx('ding',.6)}else if(b.leg===1&&abs(b.p.x-hx(b.team))<.5){b.leg=0;runs(b,1);sfx('ding',.6)}}
    if(m<.25&&!(b.swS>0))b.yaw+=angd(b.yaw,-s*PI/2)*min(1,9*dt);else if(m>.25&&!(b.swS>0))b.yaw+=angd(b.yaw,atan2(I.x,I.y))*min(1,12*dt)}
   else{const E=E4(b);if(m>.2&&!(b.dv>0))b.yaw+=angd(b.yaw,atan2(I.x,I.y))*min(1,13*dt);if(b.hb>0)b.hb-=dt;
    if((E.st==='hit'||E.st==='loose')&&!(b.imm>0)&&E.p.y<2.4){const d=hypot(E.p.x-b.p.x,E.p.z-b.p.z),v=hypot(E.v.x,E.v.z);if(b.hb>0&&d<CFG.catchR*(b.dv>0||b.oneH>0?1.25:1))pick(E,b);else if(E.bn>0&&d<.75&&E.p.y<1.2){if(v<7)pick(E,b);else{E.v.x*=.35;E.v.z*=.35;b.imm=.25;b.sq=.8;sfx('thud',.6)}}}}},
  pose:(b,t)=>{const s=hypot(b.v.x,b.v.z),q=sin(b.ph)*min(1,s/3)*.9;return b.dv>0?{tx:1.1,la:2.4,lx:-2.4,l1:.3,l2:-.2,lift:.1}:{tx:isBat(b)?.22:.14,la:.4,lx:E4(b).by===b?-1.3:isBat(b)?-1:b.peck>0?-1.7:-.3,l1:q,l2:-q,lift:abs(cos(b.ph))*.06*min(1,s)}}};
 const seat=b=>{b.move=mv;b.pts=b.pts||0;for(const q of['imm','dv','dc','lk','sw','swS','cs','oneH','hb','leg','walk','ht'])b[q]=0;const q=ends[b.team].q;if(!q.includes(b))q.push(b)};
 const post=(b,i)=>{const s=S[b.team];return[-s*[2.6,5,3.6,1][i%4],[-1.6,2.6,-3.4,4.2][i%4]]};
 function throwBack(E){const f=near(E)||W.bodies.find(b=>b.team!==E.t);const tx=f?f.p.x:0,tz=f?f.p.z:0;E.st='loose';E.bn=9;E.hit=null;E.p.set(clamp(E.p.x,-9,9),3,clamp(E.p.z,CFG.ZT-.2,CFG.ZB));const t=.9;E.v.set((tx-E.p.x)/t,CFG.g*t/2-2.8/t,(tz-E.p.z)/t);sfx('throw',.5)}
 return{M:{X:10,Z:6.6,spawn:[[-7,0],[7,0]],start:(b,i)=>i?post(b,i-1):[hx(b.team),Z]},
  start(){W.bodies.forEach(seat);ends.forEach(E=>{E.ready=1})},enter:seat,stats:st,
  hooks:{canGrab:()=>false,label3:b=>isBat(b)?'Sledge':dog.cd>0||dog.o?'Good dog':'Fetch!',taunt(b){if(isBat(b)||dog.cd>0||dog.o||!G.on)return;const E=E4(b);if(E.st!=='loose'&&!(E.st==='hit'&&E.bn>0))return;dog.o=E;dog.st='go';dog.who=b;dog.cd=CFG.dogCd;k.cues.pop('Here girl!',V(b.p.x,3,b.p.z),TEAM[b.team].c)}},
  result(){return{note:st.map((s,t)=>TEAM[t].n+': '+s.runs+' runs, '+s.six+(s.six===1?' six, ':' sixes, ')+s.wk+(s.wk===1?' wicket':' wickets')).join('\n')}},
  update(dt){if(G.on&&!G.gold&&G.len-G.t<CFG.gold){G.gold=1;k.cues.big('LAST OVERS!',1500);k.say('Everything counts double');sfx('horn')}
   dog.cd=max(0,dog.cd-dt);const go=(x,z,v)=>{const dx=x-dog.p.x,dz=z-dog.p.z,l=hypot(dx,dz);if(l<.05)return l;const s=min(l,v*dt);dog.p.x+=dx/l*s;dog.p.z+=dz/l*s;dog.m.rotation.y+=angd(dog.m.rotation.y,atan2(dx,dz))*min(1,12*dt);dog.p.y=abs(sin(W.time*14))*.12;return l};
   if(dog.o){const E=dog.o;if(E.st!=='loose'&&E.st!=='hit'&&E.st!=='dog'){dog.o=null;dog.st='home'}else if(E.st==='dog'){const f=W.bodies.includes(dog.who)&&!isBat(dog.who)&&!dog.who.walk?dog.who:near(E);if(f&&go(f.p.x,f.p.z,9.5)<.9)pick(E,f)}else if(go(E.p.x,E.p.z,10.5)<.6&&E.p.y<1.3){E.st='dog';E.hit=null;E.bn=9}}else if(go(-4.4,-5.05,5)<.1){dog.p.y=0;dog.m.rotation.y+=angd(dog.m.rotation.y,.5)*min(1,4*dt)}dog.m.position.copy(dog.p);
   for(const E of ends){for(const b of E.q.slice())if(!W.bodies.includes(b)||b.team!==E.t){const was=E.q[0]===b;E.q.splice(E.q.indexOf(b),1);if(was&&E.q[0]){const n=E.q[0];n.walk=1.4;n.wx=hx(E.t);n.wz=Z;E.ready=CFG.ready}}for(const b of W.bodies)if(b.team===E.t&&!E.q.includes(b)){seat(b)}
    if(E.by&&(!W.bodies.includes(E.by)||isBat(E.by))){E.by=null;E.st='loose';E.bn=9}
    if(E.ready<90)E.ready=max(0,E.ready-dt);const bt=E.q[0];if(E.ready>90&&bt&&!bt.walk)E.ready=CFG.ready;
    if(G.on&&E.balls>=CFG.over&&E.st==='held'&&bt&&isHome(bt)&&!bt.walk&&E.q.length>1){k.cues.pop('Over! Next bat',V(bt.p.x,3.2,bt.p.z),'#fffdf4');next(E)}
    if(E.st==='held'){const b=E.by;E.p.set(b.p.x+sin(b.yaw)*.45,b.p.y+1.15,b.p.z+cos(b.yaw)*.45)}else if(E.st==='dog')E.p.set(dog.p.x+sin(dog.m.rotation.y)*.8,.75,dog.p.z+cos(dog.m.rotation.y)*.8);
    else if(E.st==='bowl')fly(E,dt);else if(E.st==='gone'){if((E.t0-=dt)<=0)throwBack(E);else{E.v.y-=CFG.g*dt;E.p.addScaledVector(E.v,dt)}}
    else{E.v.y-=CFG.g*dt;E.p.addScaledVector(E.v,dt);if(E.p.y<.19){E.p.y=.19;if(E.v.y<-1.6){E.bn++;E.v.y*=-.55;E.v.x*=.86;E.v.z*=.86;sfx('bounce',.4)}else{if(E.bn===0)E.bn=1;E.v.y=0;E.v.x=damp(E.v.x,0,1,dt);E.v.z=damp(E.v.z,0,1,dt)}}
     const o=abs(E.p.x)>CFG.X||E.p.z<CFG.ZT||E.p.z>CFG.ZB;if(o){if(E.st==='hit'&&E.bn===0&&E.p.y>1){boundary(E,true)}else if(E.st==='hit'&&hypot(E.v.x,E.v.z)>1.5)boundary(E,false);else{E.p.x=clamp(E.p.x,-CFG.X,CFG.X);E.p.z=clamp(E.p.z,CFG.ZT,CFG.ZB);if(abs(E.p.x)>=CFG.X)E.v.x*=-.5;else E.v.z*=-.5}}
     E.idle+=dt;if(E.idle>4.5&&!dog.o&&G.on){dog.o=E;dog.who=near(E);E.idle=0}}
    E.m.position.copy(E.p);E.m.rotation.x+=E.v.z*dt*4;E.m.rotation.z-=E.v.x*dt*4;E.s.visible=E.st!=='held';E.s.position.set(E.p.x,.03,E.p.z);E.r.visible=false;
    if(E.st==='hit'&&E.bn===0){const t=(E.v.y+Math.sqrt(max(0,E.v.y*E.v.y+2*CFG.g*E.p.y)))/CFG.g;E.lx=E.p.x+E.v.x*t;E.lz=E.p.z+E.v.z*t;E.r.visible=true;E.r.position.set(clamp(E.lx,-10,10),.05,clamp(E.lz,-6.6,6.6));E.r.scale.setScalar(.9+t*1.2)}else if(E.st==='loose'){E.r.visible=true;E.r.position.set(E.p.x,.05,E.p.z);E.r.scale.setScalar(1.1+sin(W.time*7)*.15)}
    const B=bins[E.t];B.w=max(0,B.w-dt*1.6);B.m.rotation.z=sin(W.time*32)*.16*B.w;B.m.position.y=B.w*.12;
    const m=bats[E.t];if(bt&&!bt.walk){const w=bt.swS>0?1-bt.swS/.24:0,a=bt.yaw+(bt.swS>0?1.5-w*3.2:.5);m.position.set(bt.p.x+sin(a)*.62,bt.p.y+(bt.swS>0?1:.95),bt.p.z+cos(a)*.62);m.rotation.set(0,a,0);m.rotateX(bt.swS>0?-1.45:-.25)}else m.position.y=-9}},
  bot(b,dt,I){const q=b.bot;if(b.walk>0)return;const me=isBat(b),E=E4(b),s=S[b.team];
   if(me){if(E.st==='bowl'&&!E.ro){if(q.b!==E.balls+E.a.x){q.b=E.balls+E.a.x;q.miss=random()<(E.slow?.24:.13)+abs(E.curl)*.08;q.at=rnd(.05,.17)+(E.slow&&random()<.4?.1:0);q.sl=random()<.3;q.an=rnd(-.8,.8);q.greedy=rnd(1.2,3.6)}const eta=(E.T*(1-E.f))-(1.0/(abs(bx(E.t)-E.a.x)/E.T)+.1);b.ax=-s*cos(q.an);b.az=sin(q.an);b.at=W.time;if(!q.miss&&eta<q.at)q.sl?I.bE=1:I.aE=1;I.x=I.y=0;return}
    const x0=hx(b.team),x1=ex(b.team),f=near(E),bd=E.st==='gone'?0:E.by?0:f?D(f,E):9,tgt=x=>{I.x=clamp((x-b.p.x)*3,-1,1);I.y=clamp((Z-b.p.z)*2,-1,1)};if(!b.leg){const pr=abs(b.p.x-x0);if((E.st==='hit'||E.st==='loose')&&!E.by&&bd>q.greedy-(pr>1?1.2:0)&&E.ready<=0||pr>3.3&&!E.by){tgt(x1-s*.1);return}tgt(x0)}else{const hold=E.by||bd<2;tgt(x0);if(!hold&&abs(b.p.x-x1)<.3){}}return}
   const n=near(E),mine=E.by===b;if(mine){const bt=batter(E.t),away=bt&&!isHome(bt)&&!bt.walk;if(q.h!==E.balls){q.h=E.balls;q.w=rnd(.4,1);q.sl=random()<.28;q.cz=rnd(-1,1);q.d=rnd(5.6,8)}if(away&&b.ht>rnd(.42,.6)){I.aE=1;return}const tx=bx(E.t)-S[E.t]*q.d;if(abs(b.p.x-tx)>.6&&hypot(bx(E.t)-b.p.x,Z-b.p.z)<q.d-.4||hypot(bx(E.t)-b.p.x,Z-b.p.z)>10.5){k.go(b,tx,Z+q.cz,dt,.3);return}I.x=I.y=0;if(E.ready<=0&&(q.w-=dt)<=0){b.az=random()<.5?rnd(-1,1):0;q.sl?I.bE=1:I.aE=1;q.h=-1}return}
   if(n===b&&(E.st==='hit'||E.st==='loose')){if(q.hit!==E.hit||q.hb!==E.balls){q.hit=E.hit;q.hb=E.balls;q.w=rnd(.12,.3);q.cat=random()<.72}if((q.w-=dt)>0)return;const air=E.st==='hit'&&E.bn===0,lead=air?0:.3;k.go(b,clamp(air?E.lx:E.p.x+E.v.x*lead,-9,9),clamp(air?E.lz:E.p.z+E.v.z*lead,-5.3,5.7),dt,.12);const d=hypot(E.p.x-b.p.x,E.p.z-b.p.z);if(q.cat&&d<1.2&&E.p.y<2.2&&!(b.lk>0)&&E.bn===0)I.aE=1;else if(q.cat&&E.st==='hit'&&E.bn===1&&d<2.6&&d>.9&&!(b.dc>0)&&random()<.05)I.bE=1;return}
   const i=max(0,ends[b.team].q.indexOf(b)-1),[x,z]=post(b,i);k.go(b,x,z,dt,.5)},
  dbg:{ends,dog,CFG,batter,isHome,bowl,out,next,strike,boundary,st}}}
