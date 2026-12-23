// The backyard: lobby and free play.
import{T,V,sin,cos,PI,abs,min,max,hypot,random,rnd,Bake,rbox,ball,cyl,cap,tor,tube}from'./kit.js';
export function backyard(scene,item){
const X=10,Z=6.6,cols=[];// colliders: b=box, c=cylinder
const cb=(x,z,hx,hz,top,k)=>cols.push({t:'b',x,z,hx,hz,top,k}),cc=(x,z,r,top,k)=>cols.push({t:'c',x,z,r,top,k});
{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');for(let i=0;i<14;i++){g.fillStyle=i%2?'#7cbc3f':'#8dcb4a';g.fillRect(i*1024/14,0,1024/14+1,1024)}
 for(let i=0;i<9000;i++){g.fillStyle=random()<.5?'#a4dc5c30':'#4f8f2a30';g.fillRect(random()*1024,random()*1024,2,rnd(4,11))}
 for(const[x,y,r]of[[500,470,95],[200,600,70],[880,650,80]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#d1b56caa');q.addColorStop(1,'#d1b56c00');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(2*X+.4,2*Z+1.4),new T.MeshStandardMaterial({map:t,roughness:.95}));m.rotation.x=-PI/2;m.receiveShadow=true;scene.add(m);
 const o=new T.Mesh(new T.PlaneGeometry(160,120),new T.MeshStandardMaterial({color:'#79b545',roughness:1}));o.rotation.x=-PI/2;o.position.y=-.06;scene.add(o)}
const Y=new Bake();
// corrugated fence
for(let i=0;i<50;i++){const x=-X+.2+i*.4;Y.add(rbox(.41,1.8,.12,.05,1),i%2?'#5f8f86':'#568379',x,.9,-Z-.12)}Y.add(rbox(2*X+.6,.12,.24,.04,1),'#45695f',0,1.84,-Z-.12);
for(const s of[-1,1]){for(let i=0;i<33;i++)Y.add(rbox(.12,1.8,.41,.05,1),i%2?'#5f8f86':'#568379',s*(X+.12),.9,-Z+.2+i*.4);Y.add(rbox(.24,.12,2*Z+.4,.04,1),'#45695f',s*(X+.12),1.84,0)}
// front garden edge
for(let i=0;i<21;i++)Y.add(rbox(.94,.22,.3,.07,1),i%2?'#c96f4a':'#b9603d',-X+i,.09,Z+.45);
// shed
const sx=-7.4,sz=-4.7;for(let i=0;i<10;i++)Y.add(rbox(.41,2.2,2.6,.06,1),i%2?'#e9dcc0':'#dccdae',sx-1.8+i*.4,1.1,sz);
for(let i=0;i<12;i++)Y.add(rbox(.37,.13,3.1,.05,1),i%2?'#c8472f':'#b63d28',sx-1.98+i*.36,2.27,sz+.05);
Y.add(rbox(1.5,1.75,.1,.04,1),'#7d5a3c',sx-.4,.9,sz+1.33).add(rbox(.09,1.6,.12,.02,1),'#5d412a',sx-.4,.9,sz+1.36).add(ball(.07),'#ffd34d',sx-.22,.9,sz+1.42).add(rbox(.8,.6,.1,.04,1),'#bfe8f5',sx+1.2,1.35,sz+1.31).add(rbox(.9,.1,.16,.03,1),'#fff',sx+1.2,1,sz+1.34);
cb(sx,sz,2.05,1.5,2.33,'shed');
// milk crates to climb
for(const[x,z,y,c]of[[-4.65,-5.2,0,'#2f6fd0'],[-4.65,-5.2,.62,'#e2492f'],[-3.75,-5.1,0,'#f2b51d']]){Y.add(rbox(.86,.6,.86,.08),c,x,y+.3,z);for(const k of[-.24,0,.24])Y.add(rbox(.12,.34,.9,.03,1),'#17191c',x+k,y+.31,z)}
cb(-4.65,-5.2,.45,.45,1.23);cb(-3.75,-5.1,.45,.45,.62);
// trampoline
const TR={x:-7,z:1.6,r:1.75,h:.72,k:0};for(let i=0;i<6;i++){const a=i/6*2*PI;Y.add(cyl(.06,.06,.7,8),'#8b949b',TR.x+cos(a)*1.62,.35,TR.z+sin(a)*1.62)}Y.add(tor(1.68,.16),'#2f7be0',TR.x,TR.h,TR.z,PI/2);cc(TR.x,TR.z,TR.r,TR.h,'tramp');
// pool
const PO={x:6.4,z:-3.4,r:2.45,i:2.15,h:.85};for(let i=0;i<26;i++){const a=i/26*2*PI;Y.add(rbox(.62,.86,.16,.06,1),i%2?'#f7fbfd':'#3aa6dd',PO.x+cos(a)*2.36,.43,PO.z+sin(a)*2.36,0,-a+PI/2)}Y.add(tor(2.32,.13),'#ffffff',PO.x,.86,PO.z,PI/2).add(cyl(2.2,2.2,.06,40),'#4cc2ea',PO.x,.1,PO.z);
// barbie
Y.add(rbox(1.7,.5,.85,.1),'#2b2e33',1.6,.95,-5.7).add(rbox(1.5,.06,.7,.02,1),'#6a7076',1.6,1.2,-5.7).add(rbox(.6,.07,.7,.03,1),'#c89058',2.75,.98,-5.7);for(const x of[.9,2.3])Y.add(cyl(.05,.05,.8,8),'#8b949b',x,.4,-5.45).add(cyl(.05,.05,.8,8),'#8b949b',x,.4,-5.95);for(const x of[1.1,1.4,1.7,2])Y.add(cap(.075,.36),'#a8502c',x,1.29,-5.7,PI/2,0,.1);for(const x of[1.1,1.6,2.1])Y.add(cyl(.07,.07,.08,12),'#e2492f',x,.95,-5.26,PI/2);
Y.add(cyl(.24,.24,.6,20),'#eef1f2',2.7,.3,-5.75).add(ball(.24),'#eef1f2',2.7,.6,-5.75);cb(1.9,-5.7,1.15,.45,1.24);
// esky and chair
Y.add(rbox(1.05,.55,.66,.1),'#d9301f',-1.9,.3,4.6,0,.2).add(rbox(1.1,.16,.7,.07),'#fffdf4',-1.9,.62,4.6,0,.2);cb(-1.9,4.6,.55,.4,.7);
Y.add(rbox(.8,.1,.75,.05),'#fbfbf7',3.6,.46,4.9,0,-.3).add(rbox(.8,.75,.1,.05),'#fbfbf7',3.72,.86,5.24,.2,-.3);for(const[a,b]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])Y.add(cyl(.045,.04,.46,8),'#e6e6df',3.6+a,.23,4.9+b);cb(3.62,4.95,.42,.42,.52);
// clothesline pole
const HL={x:-.4,z:-1.4,a:.4,w:.25,r:2.1,y:2.75};Y.add(cyl(.07,.09,2.8,12),'#aab4ba',HL.x,1.4,HL.z).add(cyl(.28,.34,.12,18),'#c9c4b6',HL.x,.05,HL.z);cc(HL.x,HL.z,.12,2.6);
// wheelie bins
const BINS=[];[['#d9301f',.4],['#ffc81f',1.75],['#4aa53c',3.1]].forEach(([c,z])=>{const x=8.95;Y.add(new T.CylinderGeometry(.62,.5,1.05,4,1),'#2f4a3b',x,.62,z,0,PI/4).add(rbox(.96,.12,.96,.05,1),'#24392e',x,1.14,z).add(rbox(.74,.05,.74,.02,1),'#0e1512',x,1.19,z).add(rbox(.1,.95,.95,.05,1),c,x+.58,1.5,z,0,0,-.28);for(const s of[-1,1])Y.add(cyl(.17,.17,.1,14),'#17191c',x+.4,.17,z+s*.42,PI/2);cb(x,z,.48,.48,1.2,'bin');BINS.push({x,z})});
// next door: roofs and gum trees
for(const[x,z,w,c]of[[-11,-15,9,'#c8674a'],[3,-17,10,'#7f8f9b'],[15,-14,8,'#b75a40']]){Y.add(rbox(w,3.4,5,.1,1),'#f1e3c8',x,1.7,z);Y.add(new T.CylinderGeometry(.1,w*.62,2.4,4,1),c,x,4.5,z,0,PI/4,0,[1.15,1,.75]);Y.add(rbox(1.3,1.1,.1,.03,1),'#9fd4e6',x-1.6,2.2,z+2.52)}
function gum(x,z,s){Y.add(tube([[0,0,0],[.2,1.6,0],[-.1,3,.1],[.3,4.4,0]],.2),'#e9ddcb',x,0,z,0,0,0,s).add(tube([[.05,2.4,0],[.9,3.3,.1],[1.5,4.2,0]],.12),'#d8c7b0',x,0,z,0,0,0,s);for(const[a,b,c,r]of[[.3,5,.1,1.25],[1.5,4.6,0,.95],[-.7,4.5,.2,.9],[.7,5.7,-.3,.9]])Y.add(new T.IcosahedronGeometry(r,1),b>4.9?'#6f9a55':'#5c8748',x+a*s,b*s,z+c*s,0,a,0,[s,s*.72,s])}
gum(-3,-9.2,1.05);gum(9.8,-9,1.2);gum(-13.2,-6,1.1);gum(13.6,-2,1);
// garden strip
for(let i=0;i<16;i++){const x=-2.7+i*.25;if(x>0)break;const h=rnd(.25,.45);Y.add(ball(.17,8,6),'#4f8f3a',x,h*.5,-6.25,0,0,0,[1,1.4,1]).add(ball(.1,8,6),['#ff7a9c','#ffd34d','#fff'][i%3],x,h+.12,-6.18)}
scene.add(Y.mesh());
{const g=new T.ConeGeometry(.035,.2,4);g.translate(0,.1,0);const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#6fae38',roughness:1}),360),o=new T.Object3D();for(let i=0;i<360;i++){o.position.set(rnd(-X,X),0,rnd(-Z,Z+.2));o.rotation.set(rnd(-.3,.3),rnd(0,6),rnd(-.3,.3));o.scale.setScalar(rnd(.6,1.3));o.updateMatrix();m.setMatrixAt(i,o.matrix)}scene.add(m)}
const mat2=new T.Mesh(cyl(1.55,1.55,.05,36),new T.MeshStandardMaterial({color:'#23262b',roughness:.8}));mat2.position.set(TR.x,TR.h,TR.z);mat2.receiveShadow=true;scene.add(mat2);
const water=new T.Mesh(new T.CircleGeometry(2.24,40),new T.MeshStandardMaterial({color:'#35b5ea',roughness:.12,transparent:true,opacity:.72}));water.rotation.x=-PI/2;water.position.set(PO.x,.68,PO.z);water.receiveShadow=true;scene.add(water);
const hoist=new T.Group();{const b=new Bake();for(let i=0;i<4;i++){const a=i*PI/2;b.add(cyl(.045,.045,2.3,8),'#aab4ba',cos(a)*1.1,.05,-sin(a)*1.1,0,a,PI/2+.33)}
 for(const r of[1,1.6,2.15])for(let i=0;i<4;i++){const a=i*PI/2+PI/4;b.add(rbox(r*1.414,.025,.025,.01,1),'#eef1f2',cos(a)*r*.707,.02+(r-1)*.33,-sin(a)*r*.707,0,a+PI/2)}
 const peg=(i,o,w,h,c,s)=>{const a=i*PI/2+PI/4,d=2.15*.707;b.add(rbox(w,h,.05,.03,1),c,cos(a)*d-sin(a)*o,.4-h/2,-sin(a)*d-cos(a)*o,0,a+PI/2);if(s)b.add(rbox(w*1.5,h*.3,.05,.03,1),c,cos(a)*d-sin(a)*o,.35-h*.14,-sin(a)*d-cos(a)*o,0,a+PI/2)};
 peg(0,-.5,.5,.6,'#ff8a3d',1);peg(0,.5,.75,.55,'#fff');peg(1,.1,.95,.62,'#3aa6dd');peg(2,-.5,.5,.58,'#ffd34d',1);peg(2,.45,.36,.36,'#d9301f');peg(3,0,.55,.62,'#4aa53c',1);hoist.add(b.mesh())}hoist.position.set(HL.x,HL.y-.2,HL.z);scene.add(hoist);

item('the footy',.2,.5,new Bake().add(ball(.22),'#c8321f',0,0,0,0,0,0,[.8,.8,1.35]).add(rbox(.03,.02,.24,.01,1),'#fff',0,.175,0),.4,3.7);
const thong=c=>new Bake().add(rbox(.24,.08,.56,.035),c,0,0,0).add(tube([[-.1,.03,-.06],[0,.13,.12],[.1,.03,-.06]],.02,10),'#fff');
item('a thong',.17,.3,thong('#3aa6dd'),4.8,1.6);item('a thong',.17,.3,thong('#ff7a9c'),-4.2,3.6);
item('the garden gnome',.26,.2,new Bake().add(ball(.24),'#3f6fd0',0,-.06,0,0,0,0,[1,1.05,.9]).add(ball(.16),'#f4c39a',0,.18,.03).add(ball(.15),'#fff',0,.08,.1,0,0,0,[1,1.2,.7]).add(new T.ConeGeometry(.17,.4,16),'#d9301f',0,.44,0).add(ball(.045,8,6),'#e98a6a',0,.19,.19),-2.6,-4.2);
item('the tennis ball',.14,.78,new Bake().add(ball(.15),'#d4ee3a').add(tor(.15,.012,PI*1.2),'#fff',0,0,0,.5,.4),2.6,.2);
{const b=new Bake(),c=['#fff','#d9301f','#fff','#ffc81f','#fff','#3aa6dd'];c.forEach((k,i)=>b.add(new T.SphereGeometry(.34,6,16,i*PI/3,PI/3),k));item('the beach ball',.34,.82,b,6.6,3.8)}
{const b=new Bake().add(ball(.28),'#3f8f3a',0,0,0,0,0,0,[.9,.9,1.2]);for(let i=0;i<5;i++)b.add(tor(.255,.022,PI,14),'#2a6a2b',0,0,0,0,PI/2,i*PI*.4,[1.3,1,1]);item('the watermelon',.25,.25,b,-5.2,-1.3)}
item('an empty can',.13,.4,new Bake().add(cyl(.12,.12,.3,16),'#4aa53c').add(cyl(.1,.12,.04,16),'#dfe6ea',0,.17,0).add(cyl(.12,.1,.04,16),'#dfe6ea',0,-.17,0),.9,-3.6);


return{X,Z,cols,PO,TR,HL,BINS,mat2,water,hoist,spots:[[4.2,1.92,-6.7],[-3.2,1.92,-6.7],[-10.1,1.92,3.6],[10.1,1.92,-.8]],spawn:[[1.6,2.6],[-1.6,2.4],[3.6,.6],[-3.6,1.2],[0,5],[5,3.2],[-5,3.6],[2.6,-2.4]]}}
