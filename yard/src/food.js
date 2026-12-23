// Long Lunch: a backyard food fight. Every food throws differently, anything can be caught, and nobody moves when Nan looks out.
// All products here are made up or generic. No real brands, labels or colour schemes.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,cap,tor,tube,INK,once}from'./kit.js';
import{W,G as GR,grab,killItem,knock}from'./engine.js';
import{TEAM,D,shuffle}from'./games1.js';
/* ---------- every number worth tuning ---------- */
export const CFG={len:110,full:4,covered:2,clean:2.4,wash:.6,catchW:.42,catchCool:.75,stain:7,goo:6.5,nan:[34,76],warn:2,look:2.6,grace:.5,nanFine:3,
 // sp: tap throw speed, pts: mess and points per hit, k: pace of an aimed throw
 food:{pie:{n:'Dodgy servo pie',sp:11,pts:1,k:1},lam:{n:'Lamington',sp:11,pts:1,k:1,bounce:2},fairy:{n:'Fairy bread',sp:17,pts:1,k:1.45},spread:{n:'Tar-rific yeast spread',sp:10.5,pts:1,k:1},beet:{n:'Beetroot Bomb',sp:11,pts:1,k:1},prawn:{n:'Bucket of prawns',sp:11.5,pts:1,k:1.05},pav:{n:'Nan\'s pavlova',sp:8.2,pts:2,k:.85},sauce:{n:'Dead horse sauce',sp:11,pts:1,k:1,ammo:4},lid:{n:'Cooler lid',sp:13,pts:1,k:1.2,hp:4}}};
const F=CFG.food,SIDE=['pie','pie','lam','fairy'],MID=['spread','beet','prawn','pav','sauce','lid'];
const MESH={pie:()=>new Bake().add(cyl(.27,.21,.17,20),'#c98d45').add(cyl(.28,.28,.05,20),'#e2ac5e',0,.1,0).add(ball(.13,12,8),'#c4301f',.02,.12,0,0,0,0,[1.2,.35,1]),
 lam:()=>new Bake().add(rbox(.42,.38,.42,.05),'#5a3322').add(rbox(.44,.09,.44,.03),'#fff3e0',0,.01,0).add(rbox(.36,.03,.36,.01),'#8a5a40',0,.2,0),
 fairy:()=>{const b=new Bake().add(rbox(.52,.09,.52,.04),'#e6b77a').add(rbox(.46,.05,.46,.02),'#fffbe8',0,.045,0);['#ff4f8b','#3aa6dd','#ffc81f','#4aa53c','#8a54d1','#ff7a1a'].forEach((c,i)=>{for(let j=0;j<3;j++)b.add(rbox(.05,.03,.05,.01,1),c,cos(i*1.1+j*2.2)*(.06+j*.06),.08,sin(i*1.1+j*2.2)*(.06+j*.06))});return b},
 spread:()=>new Bake().add(cyl(.23,.23,.36,20),'#241713').add(cyl(.236,.236,.2,20),'#7a4bd1',0,-.02,0).add(rbox(.2,.12,.03,.01),'#8ff0d0',0,-.02,.23).add(cyl(.22,.22,.1,20),'#ff8a3d',0,.23,0),
 beet:()=>new Bake().add(cyl(.23,.23,.42,20),'#c9d0d4').add(cyl(.236,.236,.28,20),'#a3174f',0,0,0).add(ball(.1,10,8),'#ff5c93',0,.02,.2,0,0,0,[1,1,.5]).add(tor(.22,.02),'#e8edf0',0,.21,0,PI/2),
 prawn:()=>{const b=new Bake().add(cyl(.32,.24,.38,20),'#3aa6dd').add(tor(.32,.03),'#fffdf4',0,.19,0,PI/2);for(let i=0;i<6;i++)b.add(tor(.11,.05,PI*1.3,12),i%2?'#ff8a5c':'#ff6a3a',cos(i)*.16,.24,sin(i)*.16,i,i*2,0);return b},
 pav:()=>{const b=new Bake().add(cyl(.42,.46,.2,24),'#fff8ec').add(ball(.36,16,10),'#ffffff',0,.12,0,0,0,0,[1,.4,1]);for(let i=0;i<7;i++)b.add(ball(.08,10,8),['#d9301f','#8ed21f','#ffc81f'][i%3],cos(i*.9)*.22,.25,sin(i*.9)*.22);return b},
 sauce:()=>new Bake().add(cyl(.17,.2,.46,18),'#d9301f').add(rbox(.2,.18,.03,.01),'#fffdf4',0,0,.19).add(new T.ConeGeometry(.12,.26,14),'#d9301f',0,.34,0).add(cyl(.05,.05,.08,10),'#fffdf4',0,.48,0),
 lid:()=>new Bake().add(rbox(1.05,.8,.16,.07),'#2f7be0').add(rbox(.9,.65,.06,.03),'#fffdf4',0,0,-.09).add(rbox(.34,.08,.1,.03),'#fffdf4',0,0,.11),
 bit:()=>new Bake().add(tor(.11,.05,PI*1.3,12),'#ff7a4a')};
const GOO={pie:'#8a4a1f',lam:'#5a3322',fairy:'#ff9ac0',spread:'#241713',beet:'#b0195a',bit:'#ff8a5c',pav:'#ffffff',sauce:'#d9301f',lid:'#c9d0d4'};
export function food(k){const{G,Y}=k;G.len=CFG.len;
 /* ---------- the yard ---------- */
 const RUGS=[[-7.7,-3],[-7.7,3.2],[7.7,-3],[7.7,3.2],[0,-3.4],[0,.1],[0,3.6]];
 k.ground('#8dcb4a',(g,u,v)=>{k.stripes(g,'#7cbc3f','#8dcb4a');k.speck(g,['#a4dc5c55','#4f8f2a44']);g.fillStyle='#cfc8b8';g.fillRect(0,0,1024,v(-5.7));g.fillStyle='#b8b0a0';for(let x=-10;x<11;x+=1.3)g.fillRect(u(x),0,3,v(-5.7));
  RUGS.forEach(([x,z],i)=>{const c=x<-1?'#d9301f':x>1?'#2f7be0':'#ff8a3d',n=6,w=2.1/n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){g.fillStyle=(a+b)%2?'#fffdf4':a%2?c:c+'99';g.fillRect(u(x-1.05+a*w),v(z-1.05+b*w),u(w)-u(0)+1,v(w)-v(0)+1)}})});
 k.fence('#a8774a','#8b5e3c',1.1);for(const[x,z]of[[-9.4,-9.8],[9.2,-9.9]])k.gum(x,z,1.1);
 Y.add(rbox(13,3.4,3,.1),'#e8dcc3',0,1.7,-10).add(rbox(13.8,.5,3.7,.1),'#b9583e',0,3.5,-10).add(rbox(1.6,2.5,.12,.04),'#3f8f7a',0,1.25,-8.46).add(ball(.08,8,6),'#ffc81f',.58,1.2,-8.36);for(const x of[-4.2,4.2])Y.add(rbox(2.2,1.3,.12,.04),'#fffdf4',x,1.9,-8.47).add(rbox(1.95,1.05,.14,.03),'#7fb8cf',x,1.9,-8.45);Y.add(rbox(2.4,.16,1.1,.04),'#d8d2c2',0,.08,-7.75);
 for(let i=0;i<19;i++)Y.add(new T.ConeGeometry(.17,.36,3),['#d9301f','#ffc81f','#2f7be0','#4aa53c'][i%4],-9+i,2.75-sin((i%6)/6*PI)*.28,-7.2,PI);for(const x of[-9.2,-3.2,2.8,8.8])Y.add(cyl(.05,.05,2.9,8),'#fffdf4',x,1.45,-7.2);
 // tipped trestle tables: the only cover
 for(const[x,z,l]of[[-4.3,-2.1,2.3],[4.3,-2.1,2.3],[-4.3,2.5,2.3],[4.3,2.5,2.3],[-6.6,.2,1.7],[6.6,.2,1.7]]){const s=Math.sign(x);Y.add(rbox(.14,1.45,l,.05),'#e2b06a',x,.74,z);for(const q of[.36,.74,1.12])Y.add(rbox(.02,.03,l-.06,.005,1),'#b97a35',x-s*.075,q,z);for(const q of[-1,1])Y.add(cyl(.035,.035,1.1,8),'#8b949b',x+s*.5,.9,z+q*(l/2-.3),0,0,PI/2).add(cyl(.035,.035,1.1,8),'#8b949b',x+s*.5,.4,z+q*(l/2-.3),0,0,PI/2);k.box(x,z,.14,l/2,1.46)}
 const TAPS=[-9.1,9.1];for(const x of TAPS){Y.add(rbox(.18,1.1,.18,.04),'#8b5e3c',x,.55,-5.1).add(cyl(.05,.05,.3,10),'#d6b13a',x,.95,-4.92,PI/2).add(tor(.1,.03),'#d9301f',x,1.12,-5);for(let i=0;i<4;i++)Y.add(tor(.34,.05,2*PI,22),'#4aa53c',x,.06+i*.09,-4.4,PI/2);k.box(x,-5.1,.12,.12,1.1)}k.bake();
 /* ---------- mess ---------- */
 const st=[0,1].map(()=>({hits:0,caught:0,covered:0,nan:0})),goo=[];
 const flat=c=>once('ff_goo'+c,()=>{const b=new Bake();for(const[x,z,r]of[[0,0,.55],[.42,.18,.3],[-.38,.24,.32],[.08,-.44,.34],[-.36,-.3,.22],[.55,-.28,.16]])b.add(cyl(r,r,.012,16),c,x,0,z);return b}),SP=[];
 const splat=(p,c,s=1)=>{const y=.03+SP.length%7*.004;let m;if(SP.length>17){m=SP.shift();k.scene.remove(m)}m=flat(c);m.position.set(p.x,y,p.z);m.rotation.y=rnd(0,6);m.scale.set(s,1,s);k.scene.add(m);SP.push(m)};
 const blob=c=>once('ff_blob'+c,()=>{const b=new Bake();for(const[x,y,r]of[[0,0,.17],[.12,-.09,.1],[-.12,-.05,.11],[.02,-.2,.08],[.08,.1,.08]])b.add(ball(r,12,8),c,x,y,0,0,0,0,[1,1,.42]);return b});
 const wear=(b,c)=>{b.gb=b.gb||[];const m=blob(c),i=b.gb.length,a=[.1,-.6,.7,2.9][i%4];m.position.set(sin(a)*.4,.62+(i%2)*.5,cos(a)*.4);m.rotation.y=a;b.rg.t.add(m);b.gb.push(m)},scrub=(b,n=9)=>{while(n-->0&&b.gb&&b.gb.length){const m=b.gb.pop();m.parent&&m.parent.remove(m)}};
 const award=(b,n,txt,p)=>{if(!b||!G.on)return;G.teams[b.team].score+=n;b.pts=(b.pts||0)+n;k.cues.pop(txt,p,TEAM[b.team].c)};
 function mess(b,o,by,n,c){if(!G.on)return;const dbl=b.stain>0?2:1,p=V(b.p.x,b.p.y+2.6,b.p.z);n*=dbl;b.mess=(b.mess||0)+n;b.sq=.7;wear(b,c);st[by.team].hits++;sfx('splat');W.puff(V(b.p.x,b.p.y+1.1,b.p.z),12,[c,'#fff'],2.6,3.5,.55);
  if(b.mess>=CFG.full){st[by.team].covered++;award(by,n+CFG.covered,'Covered! +'+(n+CFG.covered),p);const d=hypot(o.v.x,o.v.z)||1;knock(b,o.v.x/d*4,o.v.z/d*4,6);b.dirty=1;sfx('big')}else award(by,n,(dbl>1?'Stained! +':'+')+n,p)}
 function burst(o,p,skip){const c=GOO[o.ty];splat(p,c,o.ty==='pav'?1.8:o.ty==='bit'?.35:1);W.puff(V(p.x,max(.3,p.y),p.z),o.ty==='bit'?3:10,[c,'#fff'],2.4,3,.5);if(o.ty!=='bit')sfx('splat',.55,1.15);
  if(o.ty==='spread'){sfx('clank',.6,1.5);const m=flat(GOO.spread);m.position.set(p.x,.06,p.z);m.scale.set(2,1,2);k.scene.add(m);goo.push({m,x:p.x,z:p.z,t:CFG.goo})}
  if(o.ty==='pav'&&o.from)for(const b of k.foes(o.from))if(b!==skip&&!(b.safe>0)&&!b.dirty&&b.st==='run'&&D(b,{p})<1.8)mess(b,o,o.from,1,c)}
 /* ---------- throwing ---------- */
 const fling=(b,o,vx,vy,vz)=>{b.hold=null;o.by=null;o.from=b;o.age=0;o.v.set(vx,vy,vz);o.w.set(rnd(-7,7),rnd(-7,7),rnd(-7,7));if(o.ty==='fairy')o.w.set(0,16,0);o.live=1;o.bn=0;b.peck=.3;b.sq=1.2;b.threw=W.time;sfx('throw')};
 function scatter(b,o){const{x,y,z}=o.v,p=o.p.clone();for(let i=0;i<5;i++){const a=(i-2)*.16,q=k.item({kind:'food',ty:'bit',food:1,r:.12,bo:.2,life:3,ok:1},once('ff_bit',MESH.bit),p.x,p.y,p.z);q.from=b;q.live=1;q.age=0;q.v.set(x*cos(a)+z*sin(a),y+rnd(-.6,.8),z*cos(a)-x*sin(a));q.w.set(rnd(-9,9),9,0)}killItem(o)}
 const cone=(b,r,a,ex)=>{let g=null,d=r;for(const f of k.foes(b)){if(f.by||f.dirty||f.st==='held')continue;const l=D(f,b),q=abs(angd(b.yaw,atan2(f.p.x-b.p.x,f.p.z-b.p.z)));if(q<a&&l+q*1.5<d){d=l+q*1.5;g=f}}return g};
 function lob(b,o,x,z,h=1){const y0=b.p.y+b.rg.top+.1,dx=x-b.p.x,dz=z-b.p.z,l=hypot(dx,dz)||.1,t=max(.16,l/F[o.ty].sp);b.yaw=atan2(dx,dz);const vx=dx/t,vz=dz/t,vy=GR*t/2+(h-y0)/t;o.p.y=y0;fling(b,o,vx,vy,vz);if(o.ty==='prawn')scatter(b,o)}
 function tapIt(b){const o=b.hold,f=cone(b,9.5,.8);if(f){const t=D(f,b)/F[o.ty].sp;lob(b,o,f.p.x+f.v.x*t*.85,f.p.z+f.v.z*t*.85)}else lob(b,o,b.p.x+sin(b.yaw)*5.5,b.p.z+cos(b.yaw)*5.5,.3)}
 function squirt(b){const o=b.hold;if(b.cool>W.time)return;b.cool=W.time+.42;o.am--;b.threw=W.time;sfx('squirt');for(let i=0;i<9;i++)W.puff(V(b.p.x+sin(b.yaw)*(.6+i*.33),1.15-i*.05,b.p.z+cos(b.yaw)*(.6+i*.33)),2,'#d9301f',.7,.8,.4);const f=cone(b,3.9,.62);if(f&&!(f.safe>0)&&f.st==='run'){const L=f.hold&&f.hold.ty==='lid'&&abs(angd(f.yaw,atan2(b.p.x-f.p.x,b.p.z-f.p.z)))<1.2;if(L){sfx('clank',.5);k.cues.pop('Blocked!',V(f.p.x,2.6,f.p.z),INK)}else mess(f,{v:V(sin(b.yaw)*8,0,cos(b.yaw)*8)},b,1,GOO.sauce)}else splat(V(b.p.x+sin(b.yaw)*2.6,0,b.p.z+cos(b.yaw)*2.6),GOO.sauce,.6);if(o.am<=0){b.hold=null;killItem(o);k.cues.pop('Empty',V(b.p.x,2.6,b.p.z),INK)}}
 const incoming=b=>W.items.some(o=>o.live&&o.ty!=='bit'&&o.from&&o.from.team!==b.team&&D(o,b)<4.2&&(o.v.x*(b.p.x-o.p.x)+o.v.z*(b.p.z-o.p.z))>0);
 function ctx(b){if(b.hold)return b.hold.ty==='sauce'?['Squirt',()=>squirt(b)]:b.hold.ty?['Throw',()=>tapIt(b)]:null;if(incoming(b))return['Catch',()=>ready(b)];const o=k.near(b,W.items.filter(o=>o.kind==='food'&&!o.by&&!o.live&&o.ty!=='bit'&&o.p.y<1.6));if(o&&D(o,b)<1.45)return['Grab',()=>{grab(b,o);if(o.pad){o.pad.o=null;o.pad.t=o.pad.mid?4.2:PACE;o.pad=null}if(!b.bot)k.cues.pop(F[o.ty].n,V(b.p.x,3.1,b.p.z),INK)}];return['Catch',()=>ready(b)]}
 function ready(b){if((b.cc||0)>W.time)return;b.cc=W.time+CFG.catchCool;b.cw=W.time+CFG.catchW;b.peck=.25;sfx('grab',.35,1.4)}
 /* ---------- food in the air ---------- */
 function flying(o){if(o.kind!=='food')return false;if(o.by)return false;if(!o.live){if(o.from&&o.age<.06&&o.ty!=='bit'&&hypot(o.v.x,o.v.z)>3){const q=F[o.ty].k;o.v.x*=q;o.v.z*=q;if(q>1)o.v.y*=.8;o.live=1;o.bn=0;o.from.threw=W.time;if(o.ty==='prawn'){scatter(o.from,o);return true}}else return false}
  o.g.position.copy(o.p);o.g.rotation.x+=o.w.x*.016;o.g.rotation.y+=o.w.y*.016;o.g.rotation.z+=o.w.z*.016;
  const s=hypot(o.v.x,o.v.z);if(o.ps>4&&s<o.ps*.75&&o.age>.05){if(o.ty==='lid'){o.live=0;return false}burst(o,o.p);killItem(o);return true}o.ps=s;
  for(const b of W.bodies){if(!o.from||b.team===o.from.team||b.by||b.dirty||b.safe>0)continue;if(hypot(o.p.x-b.p.x,o.p.z-b.p.z)>.62+o.r*.6||o.p.y<b.p.y-.1||o.p.y>b.p.y+2.25)continue;const face=abs(angd(b.yaw,atan2(-o.v.x,-o.v.z)));
   if(b.hold&&b.hold.ty==='lid'&&face<1.3){const L=b.hold;b.sq=.8;sfx('clank',.7,.8);if(o.ty==='bit'){killItem(o);return true}o.from=b;o.v.set(-o.v.x*1.05,5,-o.v.z*1.05);o.ps=0;o.age=.1;k.cues.pop('Blocked!',V(b.p.x,2.7,b.p.z),TEAM[b.team].c);if(--L.hp<=0){b.hold=null;W.puff(L.p,14,['#2f7be0','#fff'],3,4,.6);killItem(L)}return true}
   if(o.ty!=='bit'&&b.cw>W.time&&!b.hold){o.live=0;const th=o.from;o.from=null;grab(b,o);if(o.ty==='sauce')o.am=F.sauce.ammo;b.cw=0;st[b.team].caught++;award(b,1,'Caught! +1',V(b.p.x,2.9,b.p.z));sfx('squeak');return true}
   if(o.ty==='bit'){if((b.bitT||0)>W.time){killItem(o);return true}b.bitT=W.time+.5}
   const by=o.from;if(o.ty==='beet'){b.stain=CFG.stain;k.cues.pop('Beetroot! x2',V(b.p.x,3.3,b.p.z),'#b0195a')}if(o.ty==='lid')knock(b,o.v.x*.5,o.v.z*.5);mess(b,o,by,o.ty==='bit'?1:F[o.ty].pts,GOO[o.ty]);if(o.ty==='beet'&&b.stain>0){}if(o.ty==='lid'){o.live=0;o.from=null;o.v.set(0,4,0);return true}if(o.ty==='spread'||o.ty==='pav')burst(o,V(b.p.x,.5,b.p.z),b);killItem(o);return true}
  return true}
 function landed(o){if(!o.live)return false;if(o.ty==='lid'){o.live=0;return false}if(o.ty==='lam'&&o.bn<F.lam.bounce){o.bn++;o.v.y=max(4.4,-o.v.y*.72);o.p.y+=.05;sfx('bounce',.7);return true}burst(o,V(o.p.x,0,o.p.z));killItem(o);return true}
 /* ---------- rugs ---------- */
 const PACE=W.bodies.length>5?1.1:1.9,pads=[];RUGS.forEach(([x,z],i)=>{const mid=i>3;for(const q of mid?[[0,0]]:[[-.45,-.35],[.45,.4]])pads.push({x:x+q[0],z:z+q[1],mid,o:null,t:mid?rnd(0,2):0})});let deck=[];
 const stock=p=>{if(p.mid&&!deck.length)deck=shuffle(MID);const ty=p.mid?deck.pop():SIDE[random()*SIDE.length|0],o=k.item({kind:'food',ty,name:F[ty].n,food:1,r:ty==='pav'?.36:ty==='lid'?.4:.26,bo:.1,pad:p,am:F[ty].ammo,hp:F[ty].hp,ai(o){if(!o.live&&!o.by){o.w.set(0,0,0);o.g.rotation.set(o.ty==='lid'?-PI/2+.3:0,o.pad&&o.pad.mid?W.time*1.2:o.g.rotation.y,0)}}},once('ff_'+ty,MESH[ty]),p.x,1.2,p.z);if(p.mid)W.puff(V(p.x,.6,p.z),8,'#ffc81f',1.8,2.6,.5);p.o=o;return o};
 /* ---------- Nan ---------- */
 const nan=new T.Group(),arm=new T.Group();{const b=new Bake(),S='#f1c9a5',L='#c9b6ea';b.add(cyl(.34,.62,1.05,20),'#7f5ac7',0,.62,0);for(let i=0;i<14;i++)b.add(ball(.06,8,6),i%2?'#ffc81f':'#ff9ac0',cos(i*2.4)*(.42+.02*(i%3)),.3+(i%5)*.17,sin(i*2.4)*(.42+.02*(i%3)));b.add(rbox(.62,.7,.1,.05),'#fffdf4',0,.62,.5,-.18).add(ball(.4,18,12),S,0,1.5,0).add(ball(.42,18,12),L,0,1.6,-.07,0,0,0,[1.04,.9,.95]).add(ball(.2,12,8),L,0,2.02,-.1);for(const s of[-1,1])b.add(tor(.12,.025,2*PI,16),INK,s*.15,1.5,.4).add(ball(.045,8,6),INK,s*.15,1.5,.39).add(rbox(.2,.05,.04,.01),L,s*.16,1.68,.38,0,0,s*-.35).add(cap(.1,.3),'#7f5ac7',s*.5,1,.05,0,0,s*.5);b.add(rbox(.2,.035,.03,.01),'#8a3a30',0,1.3,.4);nan.add(b.mesh());arm.add(new Bake().add(cap(.09,.3),S,0,.1,.1,.5).add(cyl(.035,.035,.75,8),'#c08a4a',0,.52,.3,.3).add(ball(.14,12,8),'#c08a4a',0,.92,.42,.3,0,0,[1,1.2,.35]).mesh());arm.position.set(.62,1,.1);nan.add(arm);nan.scale.setScalar(1.25);nan.position.set(0,.16,-9.5);k.scene.add(nan)}
 const N={i:0,st:'in',t:0};
 function doNan(dt){N.t-=dt;if(N.st==='in'){nan.position.z=damp(nan.position.z,-9.6,6,dt);nan.visible=nan.position.z>-9.3;if(N.i<CFG.nan.length&&G.t>CFG.nan[N.i]){N.i++;N.st='warn';N.t=CFG.warn;k.say('Nan\'s coming! Look innocent',CFG.warn*1000);sfx('bell');G.frz=1}}
  else if(N.st==='warn'){nan.visible=true;nan.position.z=damp(nan.position.z,N.t<.9?-7.6:-9.6,7,dt);if(N.t<=0){N.st='look';N.t=CFG.look;k.cues.big('FREEZE!',CFG.look*900);sfx('whistle');for(const b of W.bodies)b.nanned=0}}
  else if(N.st==='look'){nan.rotation.y=sin(W.time*2.6)*.7;const e=CFG.look-N.t;if(e>CFG.grace)for(const b of W.bodies)if(!b.nanned&&b.st==='run'&&!b.by&&!b.away&&(hypot(b.I.x,b.I.y)>.35||b.threw>W.time-.1)){b.nanned=1;st[b.team].nan++;G.teams[b.team].score=max(0,G.teams[b.team].score-CFG.nanFine);k.cues.pop('Nan saw that! -'+CFG.nanFine,V(b.p.x,2.9,b.p.z),INK);sfx('bonk');knock(b,rnd(-2,2),4,7)}if(N.t<=0){N.st='in';G.frz=0;nan.rotation.y=0;k.say('She\'s gone. Carry on!',1300);sfx('go',.6)}}
  arm.rotation.x=N.st==='look'?-.3+sin(W.time*9)*.25:-.2}
 return{M:{X:10,Z:6.6,spawn:[[-8.6,-1],[8.6,-1],[-8.6,1.2],[8.6,1.2],[-8.6,5],[8.6,5],[-6,5.4],[6,5.4]],start:(b,i)=>[(b.team?1:-1)*(8.8-(i>1?1:0)),[-1,1.4,-4.4,5][i%4]],aims:()=>[]},stats:st,
  enter(b){scrub(b);b.mess=0;b.stain=0;b.dirty=0;b.cw=0;b.cc=0;b.threw=-9;b.cool=0},
  hooks:{ctx,flying,landed,canGrab:()=>false},
  result(){return{note:st.map((s,i)=>TEAM[i].n+': '+s.hits+' hits, '+s.caught+' caught, '+s.covered+' covered'+(s.nan?', busted by Nan '+s.nan+(s.nan===1?' time':' times'):'')).join('\n')}},
  update(dt){for(const p of pads)if(!p.o||p.o.by||!W.items.includes(p.o)){if(p.o)p.o=null;if((p.t-=dt)<=0)stock(p)}
   for(let i=goo.length;i--;){const g=goo[i];g.t-=dt;if(g.t<.6)g.m.scale.setScalar(max(.01,2*g.t/.6));if(g.t<=0){k.scene.remove(g.m);goo.splice(i,1)}}
   for(const b of W.bodies){b.slow=b.hold?(b.hold.ty==='pav'?.78:b.hold.ty==='lid'?.86:.95):1;b.lowJump=1;if(b.ground&&goo.some(g=>hypot(g.x-b.p.x,g.z-b.p.z)<1.25)){b.slow*=.42;b.lowJump=.4;if(!b.goo){b.goo=1;k.cues.pop('Stuck!',V(b.p.x,2.5,b.p.z),INK)}}else b.goo=0;
    if(b.stain>0){b.stain-=dt;if(random()<dt*7)W.puff(V(b.p.x,b.p.y+1.5,b.p.z),1,'#b0195a',1,1,.5)}if(b.dirty&&b.st==='run'){b.dirty=0;b.mess=0;b.stain=0;scrub(b);b.safe=CFG.clean;W.puff(V(b.p.x,1,b.p.z),14,['#8fe0fb','#fff'],2.4,4,.6)}
    if((b.mess>0||b.stain>0)&&!b.dirty&&hypot(b.p.x-(b.p.x>0?TAPS[1]:TAPS[0]),b.p.z+4.3)<1.35){b.wt=(b.wt||0)+dt;if(random()<dt*22)W.puff(V(b.p.x,1.5,b.p.z),1,['#8fe0fb','#fff'],1.6,2.4,.5);if(b.wt>CFG.wash){b.wt=0;b.mess=max(0,b.mess-1);b.stain=0;scrub(b,1);sfx('splash',.4);if(!b.mess){scrub(b);k.cues.pop('Clean!',V(b.p.x,2.6,b.p.z),'#2f7be0')}}}else b.wt=0}
   if(G.on)doNan(dt)},
  bot(b,dt,I){const q=b.bot,s=b.team?1:-1;q.cd=(q.cd||0)-dt;if(N.st==='look'||(N.st==='warn'&&N.t<.25)){if(q.ni!==N.i){q.ni=N.i;q.bad=random()<.16}if(!q.bad||N.t<1.2){I.x=I.y=0;return}}
   const inc=W.items.find(o=>o.live&&o.ty!=='bit'&&o.from&&o.from.team!==b.team&&D(o,b)<2.7&&(o.v.x*(b.p.x-o.p.x)+o.v.z*(b.p.z-o.p.z))>0);if(inc&&q.sn!==inc){q.sn=inc;const r=random();if(!b.hold&&r<.26){b.yaw=atan2(-inc.v.x,-inc.v.z);I.aE=1;return}if(r>.62&&b.ground){q.dg=.35;q.dx=-inc.v.z;q.dz=inc.v.x;if(random()<.5){q.dx*=-1;q.dz*=-1}}}
   if(q.dg>0){q.dg-=dt;const l=hypot(q.dx,q.dz)||1;I.x=q.dx/l;I.y=q.dz/l;return}
   if((b.mess>=CFG.full-1||b.stain>0)&&random()<.98&&!(b.hold&&b.hold.ty==='pav')){k.go(b,s*9.1,-4,dt,.5);if(!b.hold||q.cd>0)return}
   if(!b.hold){q.r=(q.r||0)-dt;if(q.r<0||!q.o||q.o.by||q.o.live||!W.items.includes(q.o)){q.r=1.6;q.o=W.items.filter(o=>o.kind==='food'&&o.ty!=='bit'&&!o.by&&!o.live&&o.p.x*s>-3).map(o=>[D(o,b)-(o.pad&&o.pad.mid?2.6:0)+(k.mates(b).some(m=>m.bot&&m.bot.o===o)?4:0),o]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])[0]}if(!q.o){k.go(b,s*7,0,dt);return}if(k.go(b,q.o.p.x,q.o.p.z,dt,.5)<1.2){I.aE=1;q.cd=rnd(.35,.8)}return}
   const f=k.near(b,k.foes(b).filter(f=>!f.dirty&&!(f.safe>0)));if(!f){k.go(b,s*6,b.p.z,dt);return}const d=D(f,b),ty=b.hold.ty;if(ty==='lid'){q.ld=(q.ld||0)+dt;k.go(b,s*3,f.p.z,dt,.4);b.yaw=atan2(f.p.x-b.p.x,f.p.z-b.p.z);if(q.ld>7||d<3){q.ld=0;I.arm=true;I.aU=1}return}
   if(ty==='sauce'){k.go(b,f.p.x,f.p.z,dt,1.8);if(d<3.3&&q.cd<0){q.cd=.55;b.yaw=atan2(f.p.x-b.p.x,f.p.z-b.p.z);I.arm=true;I.aU=1}return}
   const R=ty==='fairy'?7:ty==='prawn'?4:5.4,tx=f.p.x+s*R*.85,tz=f.p.z+sin(W.time*.9+W.bodies.indexOf(b)*2)*2.4;k.go(b,clamp(tx,-9.4,9.4),clamp(tz,-5,6),dt,.4);if(d<R+1.4&&q.cd<0){q.cd=rnd(.4,1);const o=b.hold,t=d/F[ty].sp,e=.75;lob(b,o,f.p.x+f.v.x*t*.7+rnd(-e,e),f.p.z+f.v.z*t*.7+rnd(-e,e));I.x=I.y=0}},
  dbg:{pads,stock,N,goo,mess,lob,CFG,MESH,ready}}}
