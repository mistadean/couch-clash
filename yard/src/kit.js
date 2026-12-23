// Shared toy-building kit: sounds, baked meshes and characters.
import * as T from 'three';
export {T};
export const SND={on:true};let AC;
export const wake=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state!=='running')AC.resume().catch(()=>{})};
function tone(f0,f1,d,type='sine',v=.15,at=0){if(!AC||!SND.on)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function beep(fs,d,type,v){fs.forEach((f,i)=>tone(f,f,d*1.6,type,v,i*d))}
function hiss(d,f,v=.2){if(!AC||!SND.on)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(AC.destination);s.start()}
const squawk=()=>{tone(520,300,.13,'sawtooth',.13);tone(640,240,.26,'sawtooth',.16,.12);hiss(.3,1500,.2)};

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),{sin,cos,PI,abs,min,max,hypot,random,atan2}=Math,clamp=(v,a,b)=>min(b,max(a,v)),rnd=(a,b)=>a+random()*(b-a);
const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),angd=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
export let mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:0});export const setMat=m=>{mat=m};export const cheapMat=()=>{mat=new T.MeshLambertMaterial({vertexColors:true})};
class Bake{constructor(){this.p=[];this.n=[];this.c=[]}
 add(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){const q=g.index?g.toNonIndexed():g.clone(),m=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),Array.isArray(s)?V(...s):V(s,s,s));q.applyMatrix4(m);const c=new T.Color(col),P=q.attributes.position.array,N=q.attributes.normal.array;for(let i=0;i<P.length;i++){this.p.push(P[i]);this.n.push(N[i])}for(let i=0;i<P.length;i+=3)this.c.push(c.r,c.g,c.b);return this}
 mesh(sh=true){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));const m=new T.Mesh(g,mat);m.castShadow=sh;m.receiveShadow=true;return m}}
function rbox(w,h,d,r=.08,s=3){r=min(r,w/2,h/2,d/2);const g=new T.BoxGeometry(1,1,1,s*2+1,s*2+1,s*2+1).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,b=V(w/2-r,h/2-r,d/2-r),a=V(),k=V(),half=.5/(s*2+1);
 for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);k.copy(a);k.x-=Math.sign(k.x)*half;k.y-=Math.sign(k.y)*half;k.z-=Math.sign(k.z)*half;k.normalize();p.setXYZ(i,b.x*Math.sign(a.x)+k.x*r,b.y*Math.sign(a.y)+k.y*r,b.z*Math.sign(a.z)+k.z*r);n.setXYZ(i,k.x,k.y,k.z)}return g}
const ball=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b),cyl=(a,b,h,s=20)=>new T.CylinderGeometry(a,b,h,s),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,16),tor=(R,r,a=2*PI,t=36)=>new T.TorusGeometry(R,r,8,t,a);
const tube=(pts,r,n=20)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,8);

const shade=(c,l)=>'#'+new T.Color(c).offsetHSL(0,0,l).getHexString();
const INK='#1d1a20';
export function eyes(b,y,z,gap,r,look=0){for(const s of[-1,1]){b.add(ball(r),'#fff',s*gap,y,z,0,0,0,[1,1.12,.6]);b.add(ball(r*.56),INK,s*(gap-r*.16),y-.01+look,z+r*.42,0,0,0,[1,1.1,.5]);b.add(ball(r*.17,8,6),'#fff',s*(gap-r*.16)+r*.2,y+r*.28,z+r*.68)}}
function leg(col,shoe,len,w=.045,bird){const b=new Bake();b.add(cyl(w,w,len,8),col,0,-len/2,0);if(bird){b.add(ball(w*1.5,8,6),col,0,-len*.48,0);for(const a of[-.45,0,.45])b.add(cap(.038,.2),col,sin(a)*.13,-len+.03,.05+cos(a)*.1,PI/2,0,-a);b.add(cap(.035,.08),col,0,-len+.03,-.08,PI/2)}else b.add(rbox(.2,.15,.32,.07),shoe,0,-len+.06,.06);return b.mesh()}
export function rig(o){const g=new T.Group(),t=new T.Group(),h=new T.Group(),aL=new T.Group(),aR=new T.Group(),lL=leg(...o.leg),lR=leg(...o.leg);t.position.y=o.hip;t.add(o.body,h,aL,aR);h.add(o.head);h.position.set(0,...o.neck);aL.add(o.arm(1));aR.add(o.arm(-1));aL.position.set(o.ax,...o.ay);aR.position.set(-o.ax,...o.ay);lL.position.set(o.lx,o.hip+.04,0);lR.position.set(-o.lx,o.hip+.04,0);g.add(t,lL,lR);return{g,t,h,aL,aR,lL,lR,hip:o.hip,top:o.top||1.5,bird:o.bird}}
export function binChicken(C){const b=new Bake(),W='#f6f1e4';b.add(ball(.46),W,0,.3,-.03,.18,0,0,[.95,.92,1.12]).add(ball(.3),W,0,.36,.26).add(ball(.2),'#e9e1cc',0,.06,.02,0,0,0,[1.5,.7,1.5]);for(const[x,r]of[[-.13,.35],[0,0],[.13,-.35]])b.add(cap(.09,.28),INK,x,.36,-.58,-1.15,0,r);b.add(cyl(.17,.21,.3,16),INK,0,.62,.24,.25);b.add(ball(.09),'#e58a86',0,.7,.09);
 const h=new Bake();h.add(ball(.37),INK,0,.22,.04,0,0,0,[1,.96,1]);eyes(h,.29,.33,.155,.13);for(const s of[-1,1])h.add(rbox(.27,.07,.1,.03),'#35303a',s*.155,.42,.38,.1,0,s*-.32);
 h.add(tube([[0,.14,.3],[0,.13,.62],[0,.02,.92],[0,-.16,1.12]],.062),'#2c2830').add(ball(.12),'#2c2830',0,.14,.34,0,0,0,[1,.85,1.2]).add(ball(.06),'#4a444f',0,-.16,1.12);
 // bin lid hat
 h.add(rbox(.86,.1,.78,.05),C,.03,.6,-.02,-.1,0,-.12).add(rbox(.62,.1,.54,.05),shade(C,.12),.035,.67,-.02,-.1,0,-.12).add(rbox(.34,.06,.12,.03),shade(C,-.25),.05,.63,-.44,-.1,0,-.12);
 return rig({bird:1,top:2.02,hip:.52,lx:.17,ax:.4,ay:[.42,0],neck:[.72,.22],body:b.mesh(),head:h.mesh(),leg:['#5b3436','',.56,.045,true],arm:s=>{const w=new Bake();w.add(ball(.24),W,s*.06,-.17,-.02,0,0,s*.2,[.5,1.15,1]).add(ball(.15),INK,s*.12,-.4,-.05,0,0,s*.2,[.5,1.1,1.1]);return w.mesh()}})}
export function snagChar(C){const b=new Bake(),D='#c96a38';b.add(cap(.27,.62),D,0,.5,.02);for(const y of[.18,.3])b.add(tor(.262,.018,2*PI,24),'#a34f26',0,y,.02,PI/2);b.add(ball(.07,10,8),'#a34f26',0,1.1,.02);
 for(const s of[-1,1])b.add(rbox(.13,.6,.86,.06),'#f7e2b4',s*.31,.27,-.06,0,0,s*-.13).add(rbox(.07,.66,.92,.035),'#c98d4a',s*.375,.27,-.06,0,0,s*-.13);b.add(rbox(.62,.6,.14,.06),'#f7e2b4',0,.27,-.36).add(rbox(.7,.66,.07,.035),'#c98d4a',0,.27,-.43);
 b.add(tube([[-.13,.9,-.22],[.12,.98,-.1],[-.1,1.07,.02],[.1,1.07,.14],[-.06,1,.25]],.035,24),C);
 eyes(b,.77,.27,.105,.095);b.add(tube([[-.09,.58,.275],[0,.54,.29],[.09,.58,.275]],.018,8),INK);
 return rig({hip:.36,lx:.13,ax:.4,ay:[.44,.1],neck:[.9,0],body:b.mesh(),head:new T.Group(),leg:['#a34f26',C,.38,.055],arm:s=>new Bake().add(cap(.055,.24),D,s*.05,-.14,0,0,0,s*.3).add(ball(.085),'#fff',s*.1,-.31,0).mesh()})}
export function magpie(D=INK,L='#fff',B='#dfe6ea'){const g=new T.Group(),b=new Bake();b.add(ball(.2),D,0,.2,0,.3,0,0,[.9,.9,1.3]).add(ball(.15),D,0,.42,.16).add(ball(.13),L,0,.38,.02).add(new T.ConeGeometry(.045,.2,8),B,0,.4,.36,PI/2).add(rbox(.16,.05,.34,.02),INK,0,.14,-.34,.2);for(const s of[-1,1])b.add(ball(.035,8,6),'#ff5a2b',s*.09,.46,.27).add(cyl(.015,.015,.14,6),INK,s*.06,.04,0);g.add(b.mesh());const w=[1,-1].map(s=>{const q=new T.Group();q.add(new Bake().add(rbox(.42,.05,.26,.02),L===D?'#aab4ba':INK,s*.2,0,0).add(rbox(.2,.06,.14,.02),'#fff',s*.1,0,.04).mesh());q.position.set(s*.13,.28,0);g.add(q);return q});return{g,w}}


export function bloke(o){const b=new Bake(),h=new Bake(),sk=o.skin||'#eeb48c',sh=o.shirt;
 b.add(cap(.29,.2),sh,0,.34,0,0,0,0,[1.05,1,.92]).add(cyl(.3,.33,.24,18),o.shorts||'#2b3f66',0,.08,0,0,0,0,[1,1,.9]);
 if(o.vest){for(const s of[-1,1])b.add(rbox(.07,.52,.05,.02),'#f4f7d2',s*.15,.36,.255);b.add(tor(.302,.03,2*PI,24),'#f4f7d2',0,.27,0,PI/2,0,0,[1,.92,1])}
 h.add(ball(.35),sk,0,.24,0,0,0,0,[1,.98,.96]).add(ball(.07),sk,0,.2,.35);for(const s of[-1,1])h.add(ball(.075),sk,s*.34,.22,0);eyes(h,.29,.28,.13,.095);
 if(o.tash)h.add(cap(.045,.2),o.hair,0,.115,.34,0,0,PI/2);else h.add(tube([[-.09,.1,.315],[0,.06,.33],[.09,.1,.315]],.018,8),INK);
 if(o.hair)h.add(ball(.355),o.hair,0,.3,-.06,0,0,0,[1.02,.95,.95]);if(o.mullet)h.add(rbox(.5,.42,.16,.07),o.hair,0,.02,-.27,.15);if(o.long)h.add(rbox(.66,.6,.2,.1),o.hair,0,.08,-.22);
 if(o.hat)h.add(new T.SphereGeometry(.4,20,10,0,2*PI,0,PI/2),o.hat,0,.36,-.02,-.08).add(cyl(.47,.47,.05,24),o.hat,0,.37,.03,-.08,0,0,[.95,1,1.08]).add(rbox(.09,.09,.7,.04),shade(o.hat,.1),0,.72,-.02,-.08);
 if(o.wide)h.add(cyl(.62,.66,.05,26),o.wide,0,.46,0).add(cyl(.27,.34,.26,20),o.wide,0,.6,0).add(cyl(.345,.35,.07,20),'#4b3322',0,.51,0);
 return rig({top:1.62,hip:.4,lx:.15,ax:.33,ay:[.5,0],neck:[.68,0],body:b.mesh(),head:h.mesh(),leg:[sk,o.boots||'#5a4030',.44,.075],arm:s=>new Bake().add(cap(.085,.1),sh,s*.03,-.06,0,0,0,s*.3).add(cap(.062,.18),sk,s*.09,-.22,0,0,0,s*.3).add(ball(.085),sk,s*.14,-.36,0).mesh()})}
export const dazza=C=>bloke({shirt:'#ff7a1a',vest:1,hat:C,hair:'#6b4424',tash:1,mullet:1,boots:'#c89058'});
export function wombat(C){const b=new Bake(),h=new Bake(),F='#8a6448',D='#6d4c36';
 b.add(ball(.5),F,0,.36,0,0,0,0,[1.06,.92,1.02]).add(ball(.38),'#a98464',0,.3,.2,0,0,0,[.95,.95,.9]);for(const[y,r,c]of[[.5,.475,C],[.36,.515,'#fffdf4'],[.22,.5,C]])b.add(tor(r,.06,2*PI,28),c,0,y,0,PI/2,0,0,[1.04,1,1]);
 h.add(ball(.4),F,0,.2,.06,0,0,0,[1.08,.88,.98]).add(ball(.2),'#a98464',0,.12,.36,0,0,0,[1.25,.85,.8]).add(rbox(.24,.15,.12,.05),INK,0,.2,.5);for(const s of[-1,1])h.add(ball(.11),D,s*.3,.5,0,0,0,0,[1,1.1,.6]).add(ball(.06),'#e0a59a',s*.3,.5,.05,0,0,0,[1,1.1,.5]);eyes(h,.31,.38,.17,.085);
 for(const s of[-1,1])h.add(rbox(.2,.05,.08,.02),D,s*.17,.42,.41,0,0,s*-.25);
 return rig({hip:.26,lx:.22,ax:.44,ay:[.42,.12],neck:[.74,.1],body:b.mesh(),head:h.mesh(),leg:[D,D,.3,.12],arm:s=>new Bake().add(cap(.11,.18),F,s*.05,-.14,0,0,0,s*.25).add(ball(.12),D,s*.1,-.3,.02).mesh()})}
export const CHARS={bin:['Bin Chicken',binChicken],snag:['Snag',snagChar],daz:['Dazza',dazza],kev:['Big Kev',wombat]};
export {V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,Bake,rbox,ball,cyl,cap,tor,tube,tone,beep,hiss,squawk,INK};

// build a shape once, then hand out light copies of it
const protos={};export function once(key,fn){const p=protos[key]=protos[key]||(m=>m instanceof Bake?m.mesh():m)(fn()),c=p.clone();c.head=p.head;c.castShadow=p.castShadow;return c}
