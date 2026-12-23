// Sausage Sizzle: two stalls, one hungry queue. First to feed the crowd wins.
import{sfx,T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,cap,tor,tube,bloke,magpie}from'./kit.js';
import{fry}from'./snd.js';
import{W,addItem,killItem,grab,drop,throwIt}from'./engine.js';
export const TEAM=[{n:'Red stall',c:'#d9301f'},{n:'Blue stall',c:'#2f7be0'}],LEN=150;
const COOK=6.5,BURN=9;
const snagGeo=(c,d)=>{const b=new Bake().add(cap(.15,.62),c,0,0,0,PI/2);for(const z of[-.2,0,.2])b.add(tor(.147,.016,PI,14),d,0,0,z);return b};
const PROTO={raw:()=>snagGeo('#f08f8c','#d96a6c').mesh(),cooked:()=>snagGeo('#a9512a','#5d2a14').mesh(),burnt:()=>snagGeo('#26211f','#0f0d0c').mesh(),
 bread:()=>new Bake().add(rbox(.78,.13,.78,.06),'#c98d4a').add(rbox(.7,.15,.7,.05),'#f9e6bb',0,.005,0).mesh()};
const cache={};const mesh=k=>(cache[k]=cache[k]||PROTO[k]()).clone();
export function sangaMesh(on,sa){const k='s'+ +on+ +sa;PROTO[k]=PROTO[k]||(()=>{const b=new Bake();for(const s of[-1,1])b.add(rbox(.1,.44,.84,.05),'#f9e6bb',s*.2,.02,0,0,0,s*-.32).add(rbox(.06,.48,.9,.03),'#c98d4a',s*.25,.02,0,0,0,s*-.32);b.add(rbox(.3,.1,.84,.05),'#c98d4a',0,-.18,0);b.add(cap(.145,.78),'#a9512a',0,.1,0,PI/2);
 if(on)for(let i=0;i<9;i++)b.add(tor(.09,.027,PI*1.5,10),i%2?'#f6e9a8':'#e3c65f',(i%2?.07:-.07),.24,-.4+i*.1,.5,i*1.3,.4);
 if(sa)b.add(tube(Array.from({length:12},(_,i)=>[(i%2?.1:-.1),on?.34:.265,-.44+i*.08]),.04,44),'#d9301f');return b.mesh()});return mesh(k)}
const NAMES={raw:'the raw snag',cooked:'the snag',burnt:'the burnt snag',bread:'the bread',sanga:'the sanga'};
export function sizzle(scene,cues){
 // more people, longer queue: three customers for a small crew, up to five for a full eight
 const CREW=W.bodies.length,QX=CREW>6?[-3.6,-1.8,0,1.8,3.6]:CREW>4?[-3.3,-1.1,1.1,3.3]:[-3,0,3],TIGHT=QX.length>3?.86:1,GAPX=TIGHT<1?.85:1;
 const X=10,Z=6.6,cols=[],cb=(x,z,hx,hz,top,k)=>cols.push({t:'b',x,z,hx,hz,top,k}),Y=new Bake();
 // ground: the hardware shop car park with a strip of fake grass
 {const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.fillStyle='#a9a49b';g.fillRect(0,0,1024,1024);for(let i=0;i<7000;i++){g.fillStyle=random()<.5?'#bdb8ae55':'#8d887f55';g.fillRect(random()*1024,random()*1024,3,3)}
  g.fillStyle='#d9301f33';g.fillRect(0,0,500,1024);g.fillStyle='#2f7be033';g.fillRect(524,0,500,1024);g.fillStyle='#fffdf4';for(let i=0;i<9;i++)g.fillRect(506,190+i*96,12,56);for(const s of[0,1])for(let i=0;i<4;i++)g.fillRect((s?600:90)+i*110,880,8,144);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(2*X+.6,2*Z+1.6),new T.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.receiveShadow=true;m.st='ground';scene.add(m);const o=new T.Mesh(new T.PlaneGeometry(160,120),new T.MeshLambertMaterial({color:'#8fa36c'}));o.rotation.x=-PI/2;o.position.y=-.06;o.st='out';o.hex='#8fa36c';scene.add(o)}
 // the shop behind the queue
 Y.add(rbox(24,4.4,3,.1,1),'#2f8a57',0,2.2,-9.4).add(rbox(24.4,.5,3.3,.1,1),'#f4f1e6',0,4.5,-9.4).add(rbox(5,2.9,.2,.05,1),'#bfe3ee',0,1.45,-7.86).add(rbox(.12,2.9,.26,.03,1),'#f4f1e6',0,1.45,-7.84);for(const s of[-1,1])for(let i=0;i<3;i++)Y.add(rbox(1.5,1.2,.7,.08,1),['#8b5e3c','#c96f4a','#6f7f8c'][i],s*(4.2+i*2.2),.6,-7.4).add(ball(.5,10,8),['#5c8748','#ffc81f','#5c8748'][i],s*(4.2+i*2.2),1.35,-7.4,0,0,0,[1.3,.8,.7]);
 for(const s of[-1,1])for(let i=0;i<13;i++)Y.add(cyl(.09,.09,.7,8),i%2?'#ffc81f':'#17191c',s*(X+.2),.35,-Z+.6+i);
 for(let i=0;i<11;i++)Y.add(rbox(1.7,.2,.34,.07,1),i%2?'#ffc81f':'#f4f1e6',-X+.9+i*1.82,.1,Z+.5);
 // counter
 Y.add(rbox(8.6,.86,.7,.08,1),'#f4f1e6',0,.43,-4.7).add(rbox(9,.12,.95,.05,1),'#c89058',0,.92,-4.7);for(let i=0;i<13;i++)Y.add(rbox(.33,.7,.04,.02,1),i%2?'#d9301f':'#2f7be0',-4+i*.667,.42,-4.33);cb(0,-4.7,4.45,.45,.98);cb(0,-5.9,4.45,.75,3);
 const st=[],teams=[0,1].map(i=>({i,score:0,slots:[null,null,null,null],gas:true,cd:0,onion:0,chop:0,served:0}));
 const table=(x,z,w,d,c)=>{Y.add(rbox(w,.12,d,.05,1),c,x,.8,z);for(const a of[-1,1])for(const b of[-1,1])Y.add(cyl(.05,.05,.76,6),'#8b949b',x+a*(w/2-.14),.38,z+b*(d/2-.14));cb(x,z,w/2,d/2,.86)};
 for(const s of[-1,1]){const i=s<0?0:1,c=TEAM[i].c,x=s*7.1;
  // gazebo roof sits behind the grill so nobody hides under it
  for(const q of[-1.9,1.9])Y.add(cyl(.05,.05,2.7,8),'#e6eaec',x+q,1.35,-6.2);for(let k=0;k<8;k++)Y.add(rbox(.54,.1,1.5,.04,1),k%2?'#fffdf4':c,x-1.9+k*.543,2.75,-6.1,.3);
  Y.add(rbox(3,.42,.95,.09),'#2b2e33',x,.72,-4.7).add(rbox(2.8,.06,.8,.02,1),'#59606a',x,.95,-4.7);for(const q of[-1.2,1.2])Y.add(cyl(.06,.06,.6,8),'#8b949b',x+q,.3,-4.7);for(let k=0;k<4;k++)Y.add(cyl(.08,.08,.08,12),c,x-1.05+k*.7,.7,-4.2,PI/2);cb(x,-4.7,1.5,.48,1);st.push({k:'grill',team:i,x,z:-4.7,hx:1.5,hz:.48,ax:x,az:-3.75});
  const gx=s*9.35;Y.add(cyl(.3,.3,.62,18),'#eef1f2',gx,.36,-4.6).add(ball(.3),'#eef1f2',gx,.66,-4.6).add(cyl(.1,.1,.2,10),'#8b949b',gx,1,-4.6);cb(gx,-4.6,.3,.3,.95);st.push({k:'gas',team:i,x:gx,z:-4.6,hx:.3,hz:.3,ax:gx,az:-3.8});
  Y.add(rbox(1,.66,1.3,.1),'#3aa6dd',s*9.2,.35,.3).add(rbox(.8,.1,1.1,.04),'#e8f6fb',s*9.2,.66,.3);for(let k=0;k<4;k++)Y.add(cap(.12,.4),'#f08f8c',s*9.2,.74,-.05+k*.24,0,.2*k,PI/2);cb(s*9.2,.3,.5,.65,.8);st.push({k:'esky',team:i,x:s*9.2,z:.3,hx:.5,hz:.65,ax:s*8.25,az:.3});
  table(s*6.2,4.7,1.9,.95,'#c89058');for(let k=0;k<7;k++)Y.add(rbox(.14,.62,.62,.05),k%6?'#f9e6bb':'#c98d4a',s*6.2-.5+k*.16,1.16,4.7);Y.add(rbox(1.5,.05,.75,.02,1),'#fffdf4',s*6.2,.87,4.7);st.push({k:'bread',team:i,x:s*6.2,z:4.7,hx:.95,hz:.48,ax:s*6.2,az:3.75});
  table(s*9.1,3.4,1,1.5,'#d9b27a');Y.add(ball(.2),'#c9793f',s*9.3,1.04,3.9).add(ball(.18),'#c9793f',s*9,1.02,3.98).add(rbox(.06,.05,.5,.02),'#dfe6ea',s*8.8,.89,3.1);st.push({k:'onion',team:i,x:s*9.1,z:3.4,hx:.5,hz:.75,ax:s*8.1,az:3.4})}
 // the one shared sauce bottle, in no man's land
 Y.add(cyl(.75,.75,.1,24),'#fffdf4',0,.62,1).add(cyl(.12,.3,.6,14),'#8b949b',0,.3,1);cols.push({t:'c',x:0,z:1,r:.75,top:.66});st.push({k:'sauce',x:0,z:1,hx:.6,hz:.6,ax:0,az:2.2});
 {const m=Y.mesh();m.st='map';scene.add(m)}const bottle=new Bake().add(cyl(.26,.3,.8,18),'#d9301f',0,.4,0).add(cyl(.1,.24,.22,14),'#d9301f',0,.9,0).add(new T.ConeGeometry(.09,.3,12),'#fffdf4',0,1.14,0).add(rbox(.34,.34,.05,.03),'#fffdf4',0,.42,.28).mesh();bottle.position.set(0,.67,1);scene.add(bottle);
 const TR={x:0,z:4.9,r:1.05,h:.5,k:0};{const b=new Bake().add(tor(1,.13),'#ffc81f',0,0,0,PI/2);for(let i=0;i<5;i++)b.add(cyl(.05,.05,.5,6),'#8b949b',cos(i*1.257)*.95,-.25,sin(i*1.257)*.95);const m=b.mesh();m.position.set(TR.x,TR.h,TR.z);scene.add(m)}cols.push({t:'c',x:TR.x,z:TR.z,r:1.1,top:TR.h,k:'tramp'});
 const mat2=new T.Mesh(cyl(.92,.92,.05,30),new T.MeshLambertMaterial({color:'#23262b'}));mat2.position.set(TR.x,TR.h,TR.z);scene.add(mat2);
 // grill slots, flames and onion piles
 const glow=teams.map((t,i)=>{const m=new T.Mesh(new T.BoxGeometry(2.7,.02,.72),new T.MeshBasicMaterial({color:'#ff6a1f'}));m.position.set((i?1:-1)*7.1,.985,-4.7);scene.add(m);return m});
 const slotX=(i,k)=>(i?1:-1)*7.1-1.05+k*.7,piles=teams.map((t,i)=>{const g=new T.Group();for(let k=0;k<3;k++){const b=new Bake();for(let j=0;j<6;j++)b.add(tor(.1,.03,PI*1.6,10),j%2?'#f6e9a8':'#e3c65f',cos(j)*.12,j*.03,sin(j)*.12,1.2,j,0);const m=b.mesh();m.position.set(0,0,-.32+k*.32);m.visible=false;g.add(m)}g.position.set((i?1:-1)*9.05,.92,3.25);scene.add(g);return g});
 const onionWhole=teams.map((t,i)=>{const m=new Bake().add(ball(.22),'#e9a860',0,.12,0).add(ball(.21),'#fff4d6',0,.12,.03).mesh();m.position.set((i?1:-1)*8.75,.9,3.3);scene.add(m);return m});
 // customers
 const SH=['#7f5ac7','#1f9d8b','#e88b1a','#c2477f','#3f6fd0','#5d8f2f'],SK=['#f1c09a','#c98d62','#8a5a3a','#e6a87c'],HR=['#2a2020','#7a4a22','#d9a441','#b5b5b5','#8c3a1e'];
 const spots=QX.map((x,i)=>({k:'cust',i,x,z:-5.45,hx:.75*GAPX,hz:1.1,ax:x,az:-3.7,c:null,due:.6+(i*3%QX.length)*(CREW>4?1.5:2.6)}));st.push(...spots);
 const bubble=new T.SpriteMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fffdf4';g.strokeStyle='#17191c';g.lineWidth=7;g.beginPath();g.arc(64,56,48,.42*PI,.36*PI+2*PI-.14);g.lineTo(64,122);g.closePath();g.fill();g.stroke();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})(),depthTest:true});
 const times=[1,2,3].map(n=>{let m;return()=>{if(!m){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='#17191c';g.beginPath();g.arc(48,48,44,0,7);g.fill();g.fillStyle='#ffc81f';g.font='900 50px Overpass,Trebuchet MS,sans-serif';g.textAlign='center';g.fillText('x'+n,48,65);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;m=new T.SpriteMaterial({map:t,depthTest:false})}return m}});
 function arrive(s){const big=CREW>4&&G.t>20&&random()<.3&&!spots.some(q=>q.c&&q.c.big);if(big)cues.say('Smoko! A tradie wants three the same');const pick=a=>a[random()*a.length|0],r=bloke({skin:pick(SK),shirt:big?'#ff7a1a':pick(SH),vest:big,hat:big?'#ffc81f':0,hair:pick(HR),long:!big&&random()<.4,wide:!big&&random()<.25?'#d9b27a':0,tash:big||random()<.2,shorts:pick(['#2b3f66','#4a4038','#7d8a92'])});scene.add(r.g);
  const early=G.t<18,on=early?false:random()<.5,sa=random()<(early?.4:.6),order=sangaMesh(on,sa);order.castShadow=false;order.scale.setScalar(1.35*TIGHT);const b=new T.Sprite(bubble);b.scale.set(2*TIGHT,2*TIGHT,1);const bar=new T.Mesh(new T.BoxGeometry(1.2,.13,.05),new T.MeshBasicMaterial({color:'#4aa53c'}));scene.add(order,b,bar);let x3=null;if(big){x3=new T.Sprite(times[2]());x3.scale.set(.8,.8,1);x3.renderOrder=5;scene.add(x3)}
  s.c={r,on,sa,order,b,bar,x3,big,need:big?3:1,max:(big?52:36)-min(8,G.t/20),p:1,y:-1.4,out:0,mood:0,ph:random()*6};sfx('order')}
 function leave(s,happy){const c=s.c;c.out=.001;c.happy=happy;scene.remove(c.order,c.b,c.bar);if(c.x3)scene.remove(c.x3);s.due=99}
 // seagull
 const gull=magpie('#f7f8f5','#f7f8f5','#f0a02c');gull.g.scale.setScalar(1.7);gull.g.position.set(0,7,-9);scene.add(gull.g);const GU={st:'away',t:14,to:V(),tm:0,loot:null};
 const G={t:0,on:false,teams,rush:false,st,GU};
 const give=(b,k,extra={})=>{const m=k==='sanga'?sangaMesh(extra.on,extra.sa):mesh(k),o=addItem({kind:k,food:1,name:NAMES[k],r:.18,bo:.25,life:11,...extra},m);grab(b,o);return o},swap=(b,k,e)=>{killItem(b.hold);return give(b,k,e)};
 function serve(b,o,s){const c=s.c,t=teams[b.team];if(!c||c.out||c.y<-.1)return false;const pos=V(s.x,2.6,-5.2);if(!!o.on===c.on&&!!o.sa===c.sa){let pts=2+ +c.on+ +c.sa+(c.p>.6?1:0);if(G.rush)pts*=2;t.score+=pts;t.served++;b.served=(b.served||0)+1;killItem(o);c.need--;if(c.need>0){c.p=min(1,c.p+.3);c.x3.material=times[c.need-1]()}else{if(c.big){t.score+=4;pts+=4;cues.say(b.name+' fed the tradie! Bonus 4');sfx('big')}leave(s,true)}cues.pop('+'+pts,pos,TEAM[b.team].c);sfx('serve');W.puff(V(s.x,1.7,-4.9),14,['#ffc81f','#ffffff',TEAM[b.team].c],2,5,.7);return true}
  if(c.mood<=0){c.p=max(.05,c.p-.12);c.mood=.8;cues.pop('Wrong order',pos,'#17191c');sfx('bad')}return false}
 const dist=(s,p)=>hypot(max(0,abs(p.x-s.x)-s.hx),max(0,abs(p.z-s.z)-s.hz));
 function actAt(b,s){const o=b.hold,k=o&&(o.body?'body':o.kind),t=s.team>=0?teams[s.team]:null;
  if(s.k==='esky'&&!o)return['Snag',()=>give(b,'raw')];
  if(s.k==='bread'){if(!o)return['Bread',()=>give(b,'bread')];if(k==='cooked')return['Build',()=>swap(b,'sanga',{on:false,sa:false})]}
  if(s.k==='grill'){const f=t.slots.findIndex(q=>!q),c=t.slots.findIndex(q=>q&&q.s==='cooked');if(k==='raw'&&f>=0)return['Cook',()=>{killItem(o);const m=mesh('raw');m.position.set(slotX(s.team,f),1.13,-4.7);scene.add(m);t.slots[f]={s:'raw',t:0,m};sfx('cook')}];
   if(k==='bread'&&c>=0)return['Build',()=>{clear(t,c);swap(b,'sanga',{on:false,sa:false});if(s.team!==b.team)cues.say(b.name+' pinched a snag!')}];
   if(!o){const x=c>=0?c:t.slots.findIndex(q=>q&&q.s==='burnt');if(x>=0)return['Take',()=>{const z=t.slots[x].s;clear(t,x);give(b,z);if(s.team!==b.team&&z==='cooked')cues.say(b.name+' pinched a snag!')}]}}
  if(s.k==='onion'){if(k==='sanga'&&!o.on&&t.onion>0)return['Onion',()=>{t.onion--;swap(b,'sanga',{on:true,sa:o.sa})}];if(!o&&t.onion<3)return['Chop',()=>{b.peck=.28;t.chop++;sfx('chop');W.puff(V(s.x,1.1,s.z),3,'#fff4d6',1,2,.35);if(t.chop>=3){t.chop=0;t.onion=3;sfx('ding',.6,1.2)}}]}
  if(s.k==='sauce'&&k==='sanga'&&!o.sa)return['Sauce',()=>{swap(b,'sanga',{on:o.on,sa:true});G.squirt=.3;sfx('squirt')}];
  if(s.k==='gas'&&!o){if(s.team===b.team&&!t.gas)return['Gas on',()=>{t.gas=true;t.cd=7;sfx('gason')}];if(s.team!==b.team&&t.gas&&t.cd<=0)return['Gas off',()=>{t.gas=false;sfx('gasoff');cues.say(TEAM[s.team].n+' lost their gas!')}]}
  if(s.k==='cust'&&k==='sanga'&&s.c&&!s.c.out)return['Serve',()=>{const h=b.hold;serve(b,h,s)}];return null}
 function clear(t,i){scene.remove(t.slots[i].m);t.slots[i]=null}
 function ctx(b){if(!G.on)return null;const p={x:b.p.x+sin(b.yaw)*.35,z:b.p.z+cos(b.yaw)*.35};let best=null,d=.72;for(const s of st){const l=dist(s,p);if(l>(s.k==='cust'?1.15:d))continue;const a=actAt(b,s);if(a&&l<d+(s.k==='cust'?.45:0)){best=a;d=min(d,l)}}return best}
 const M={soft:CREW>4,X,Z,cols,TR,mat2,PO:null,HL:null,BINS:[],spawn:[[-5,1],[5,1],[-4,-1.6],[4,-1.6],[-6.5,2.4],[6.5,2.4],[-3,3],[3,3]],aims:b=>b.hold&&b.hold.kind==='sanga'?spots.filter(s=>s.c&&!s.c.out).map(s=>({x:s.x,z:s.z,h:1.4})):[]};
 const hooks={ctx,flying(o,sp){if(!G.on||o.kind!=='sanga'||!o.from||sp<3)return false;for(const s of spots)if(s.c&&!s.c.out&&abs(o.p.x-s.x)<GAPX&&abs(o.p.z+5.6)<1&&o.p.y>.8&&o.p.y<2.6){if(serve(o.from,o,s))return true;o.v.set(rnd(-1,1),4,5)}return false},
  taunt(b){if((GU.st==='in'||GU.st==='perch')&&b.p.distanceTo(gull.g.position)<5){const home=GU.tm===b.team;if(home&&teams[1-GU.tm].slots.some(q=>q)){GU.tm=1-GU.tm;GU.st='in';cues.say('Seagull sent to the '+TEAM[GU.tm].n.toLowerCase()+'!')}else GU.st='flee',GU.t=9}}};
 function seagull(dt){const g=gull.g,p=g.position;GU.t-=dt;const flap=(sp)=>{gull.w[0].rotation.z=.15+sin(W.time*sp)*.75;gull.w[1].rotation.z=-gull.w[0].rotation.z},go=(v,s)=>{const d=v.clone().sub(p),l=d.length();if(l>.05){p.addScaledVector(d,min(1,s*dt/l));g.rotation.y+=angd(g.rotation.y,atan2(d.x,d.z))*min(1,6*dt)}return l};
  if(GU.st==='away'){flap(9);go(V(sin(W.time*.5)*9,7,-10),4);if(GU.loot){scene.remove(GU.loot);GU.loot=null}if(GU.t<0&&G.on){const n=teams.map(t=>t.slots.filter(q=>q&&q.s!=='burnt').length);if(n[0]+n[1]){GU.tm=n[0]===n[1]?random()*2|0:n[0]>n[1]?0:1;GU.st='in';cues.say('Seagull! Squawk to scare it');sfx('gull')}else GU.t=3}}
  else if(GU.st==='in'){flap(22);if(go(V((GU.tm?1:-1)*7.1,1.75,-4.7),6.5)<.15){GU.st='perch';GU.t=3.2}}
  else if(GU.st==='perch'){gull.w[0].rotation.z=damp(gull.w[0].rotation.z,-1.3,9,dt);gull.w[1].rotation.z=-gull.w[0].rotation.z;p.y=damp(p.y,1.2+abs(sin(W.time*8))*.12,8,dt);if(GU.t<0){const t=teams[GU.tm],i=t.slots.findIndex(q=>q&&q.s==='cooked'),j=i>=0?i:t.slots.findIndex(q=>q);if(j>=0){GU.loot=t.slots[j].m;t.slots[j]=null;cues.say('The seagull nicked a snag from the '+TEAM[GU.tm].n.toLowerCase());sfx('gull')}GU.st='flee';GU.t=rnd(16,24)}}
  else{flap(22);if(GU.loot)GU.loot.position.set(p.x+sin(g.rotation.y)*.8,p.y+.55,p.z+cos(g.rotation.y)*.8);if(go(V(p.x>0?14:-14,8,-10),9)<1)GU.st='away'}
  if(GU.st==='away'&&GU.loot){scene.remove(GU.loot);GU.loot=null}}
 function update(dt){if(G.on){G.t+=dt;if(!G.rush&&LEN-G.t<30){G.rush=true;cues.say('Lunch rush! Double points',2600);sfx('bell');sfx('big')}}
  for(const t of teams){t.cd=max(0,t.cd-dt);glow[t.i].visible=t.gas;glow[t.i].material.color.setHSL(.05,1,.5+sin(W.time*9+t.i)*.05);piles[t.i].children.forEach((m,k)=>m.visible=k<t.onion);onionWhole[t.i].visible=t.onion===0;onionWhole[t.i].scale.y=1-t.chop*.28;
   t.slots.forEach((q,i)=>{if(!q)return;if(t.gas&&G.on)q.t+=dt;const n=q.t<COOK?'raw':q.t<COOK+BURN?'cooked':'burnt';if(n!==q.s){const m=mesh(n);m.position.copy(q.m.position);scene.remove(q.m);scene.add(m);q.m=m;q.s=n;sfx(n==='cooked'?'ding':'burnt')}q.m.rotation.z=sin(W.time*3+i)*.1;
    if(t.gas&&random()<dt*(n==='raw'?2:q.t>COOK+BURN-3.5?9:3))W.puff(q.m.position,1,n==='raw'||q.t<COOK+BURN-3.5?'#ffffff':'#4a4644',.3,2.6,.7)})}
  {let n=0;for(const t of teams)if(t.gas)for(const q of t.slots)if(q)n++;fry(G.on&&n?min(.75,.25+n*.08):0)}G.squirt=max(0,(G.squirt||0)-dt);bottle.scale.y=1-sin(G.squirt/.3*PI)*.3;
  for(const s of spots){if(!s.c){if(G.on&&(s.due-=dt)<0)arrive(s);continue}const c=s.c,r=c.r;c.ph+=dt;if(c.out){c.out+=dt;r.g.position.set(s.x+(c.happy?0:c.out*2),c.happy?abs(sin(c.out*9))*.5:-c.out*1.2,-5.9-c.out*(c.happy?1.2:.6));r.aL.rotation.z=c.happy?2.6:.2;r.aR.rotation.z=-r.aL.rotation.z;if(c.out>1.1){scene.remove(r.g);s.c=null;s.due=rnd(.5,1.6)}continue}
   c.y=min(0,c.y+dt*3);c.mood=max(0,c.mood-dt);if(G.on&&c.y===0)c.p-=dt/c.max;const a=1-c.p;r.g.position.set(s.x,c.y+.32+abs(sin(c.ph*(2+a*7)))*.06,-5.75);r.h.rotation.y=c.mood?sin(c.ph*22)*.5:sin(c.ph)*.2;const arm=c.p<.3?2.6+sin(c.ph*16)*.3:.25;r.aL.rotation.z=arm;r.aR.rotation.z=-arm;
   const by=3.25+sin(c.ph*2)*.04;c.b.position.set(s.x,by-.1,-5.7);c.order.position.set(s.x,by+.08,-4.75);c.order.rotation.set(.75,.95+sin(c.ph*1.3)*.25,0);c.bar.position.set(s.x,by-.62,-4.6);c.bar.scale.x=max(.01,c.p)*TIGHT;if(c.x3)c.x3.position.set(s.x+.72,by+.72,-4.6);c.bar.material.color.set(c.p>.5?'#4aa53c':c.p>.25?'#ffc81f':'#d9301f');if(c.p<=0){sfx('bad',.7);cues.pop('Left hungry',V(s.x,2.6,-5.2),'#17191c');leave(s,false)}}
  seagull(dt)}
 /* ---------- stall bots: they use the same stations and buttons as people ---------- */
 const S=(k,t)=>st.find(s=>s.k===k&&(t===undefined||s.team===t));
 function plan(b){const t=teams[b.team],o=b.hold,k=o&&(o.body?'body':o.kind),mates=W.bodies.filter(x=>x!==b&&x.team===b.team),want=spots.filter(s=>s.c&&!s.c.out&&s.c.p*s.c.max>4&&mates.filter(m=>m.bot&&m.bot.cust===s).length<s.c.need).sort((a,c)=>a.c.p-c.c.p);b.bot.cust=null;
  if(k==='raw')return t.gas?t.slots.some(q=>!q)?S('grill',b.team):null:null;if(k==='body'||k==='burnt')return'toss';if(k==='cooked')return S('bread',b.team);
  if(k==='bread')return t.slots.some(q=>q&&q.s==='cooked')?S('grill',b.team):t.slots.some(q=>q&&q.s==='raw')?{wait:S('grill',b.team)}:'toss';
  if(k==='sanga'){const exact=want.find(s=>s.c.on===!!o.on&&s.c.sa===!!o.sa),grow=want.find(s=>(s.c.on||!o.on)&&(s.c.sa||!o.sa)),s=exact||grow;if(!s)return want.length?'toss':{wait:S('sauce')};b.bot.cust=s;if(s.c.on&&!o.on)return t.onion?S('onion',b.team):mates.some(m=>!m.hold&&m.bot&&m.bot.go===S('onion',b.team))?{wait:S('onion',b.team)}:'toss';if(s.c.sa&&!o.sa)return S('sauce');return s}
  if(o)return'toss';if(!t.gas)return S('gas',b.team);if(t.slots.some(q=>q&&q.s==='burnt'))return S('grill',b.team);const inHand=n=>mates.filter(m=>m.hold&&m.hold.kind===n).length,ck=t.slots.filter(q=>q&&(q.s==='cooked'||q.t>COOK-2.5)).length,on=t.slots.filter(Boolean).length;
  if(ck>inHand('bread'))return S('bread',b.team);if(want.some(s=>s.c.on)&&t.onion===0&&!mates.some(m=>m.bot&&m.bot.go===S('onion',b.team)))return S('onion',b.team);if(on+inHand('raw')<(CREW>4?4:3))return S('esky',b.team);if(t.onion<2)return S('onion',b.team);
  const e=teams[1-b.team];if(e.gas&&e.cd<=0&&random()<.02)return S('gas',1-b.team);return S('bread',b.team)}
 function think(b,dt){const q=b.bot,I=b.I;q.t=(q.t||0)-dt;I.a=0;if(b.by){if(random()<dt*2.2)I.aE=1;return}if(!G.on||b.st!=='run'){I.x=I.y=0;return}
  if(GU.st==='perch'&&GU.tm===b.team&&b.p.distanceTo(gull.g.position)<4.5&&random()<dt*1.1)I.cE=1;
  const hk=b.hold?b.hold.kind||'body':'';if(q.t<0||q.hk!==hk){q.hk=hk;q.t=.5;const g=plan(b);q.go=g;}
  const g=q.go;if(!g){I.x=I.y=0;return}if(g==='toss'){q.t=.6;throwIt(b,V(rnd(-.4,.4),0,1).normalize(),.05);return}
  const s=g.wait||g,tx=s.ax+(s.k==='grill'?((W.bodies.indexOf(b)%2)-.5)*1.4:0),dx=tx-b.p.x,dz=s.az-b.p.z,l=hypot(dx,dz);
  if(l<.42||(!g.wait&&dist(s,b.p)<.55)){I.x=I.y=0;b.yaw+=angd(b.yaw,atan2(s.x-b.p.x,s.z-b.p.z))*min(1,12*dt);if(g.wait)return;q.re=(q.re||0)-dt;if(q.re<0){q.re=rnd(.45,.85);const a=actAt(b,s);if(a){a[1]();q.t=0}else q.t=-1}return}
  let ux=dx/l,uz=dz/l;if(q.side>0){q.side-=dt;[ux,uz]=[ux*.3-uz*q.dir,uz*.3+ux*q.dir]}q.lx=q.lx===undefined?b.p.x:q.lx;q.stuck=hypot(b.p.x-q.lx,b.p.z-q.lz)<dt*1.3?(q.stuck||0)+dt:max(0,(q.stuck||0)-dt*2);q.lx=b.p.x;q.lz=b.p.z;if(q.stuck>.3){q.stuck=0;q.side=.55;q.dir=random()<.5?-1:1;if(random()<.4){I.bE=1;I.b=1}}else if(b.ground)I.b=0;I.x=ux;I.y=uz}
 return{M,hooks,G,update,think,TEAM}}
