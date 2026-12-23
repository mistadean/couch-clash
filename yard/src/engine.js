// Movement, grabbing and throwing for any number of players. Knows nothing about phones or screens.
import{T,V,sin,cos,PI,abs,min,max,hypot,random,atan2,clamp,rnd,damp,angd,CHARS,tone,hiss,squawk}from'./kit.js';
export const G=24,FEEL={run:6.25,jump:1.8};
// W is the live world. Games swap M (the map), items and hooks.
export const W={scene:null,M:null,bodies:[],items:[],time:0,hooks:{},say(){},puff(){},mag:null};
const MOVES={};export{MOVES};
export const newInput=()=>({x:0,y:0,a:0,b:0,ad:0,ax:0,ay:0,aE:0,aU:0,bE:0,cE:0,arm:false});
export function addBody(o){const b=Object.assign({body:1,p:V(),v:V(),r:.38,yaw:0,ground:true,ph:random()*6,sq:1,sv:0,st:'run',stT:0,hold:null,by:null,wet:false,spin:0,coy:0,buf:0,taunt:0,peck:0,safe:0,wrig:0,heldT:0,team:-1,I:newInput(),bot:null,ha:0},o);setRig(b);W.bodies.push(b);return b}
export function setRig(b){if(b.rg)W.scene.remove(b.rg.g);{const mk=()=>CHARS[b.as||b.ch][1](b.tint||b.col);b.rg=W.makeRig?W.makeRig(b,mk):mk()}W.scene.add(b.rg.g);b.worn=null;if(W.hooks.rigged)W.hooks.rigged(b)}
export function removeBody(b){if(b.hold)drop(b);if(b.by){b.by.hold=null;b.by=null}W.scene.remove(b.rg.g);if(b.tag){W.scene.remove(b.tag);b.tag.material.map.dispose();b.tag.material.dispose()}W.bodies=W.bodies.filter(x=>x!==b)}
export function place(b,x,z){b.hold=null;b.by=null;b.p.set(x,0,z);b.v.set(0,0,0);b.st='run';b.safe=0;b.ground=true;b.yaw=0}
export function addItem(o,mesh){if(W.shade)W.shade(mesh);const it=Object.assign({r:.2,bo:.3,g:mesh,p:V(),v:V(),by:null,q:0,gone:0,w:V(),life:0,age:0,from:null},o);W.scene.add(mesh);W.items.push(it);return it}
export function killItem(o){if(o.by)o.by.hold=null;o.by=null;W.scene.remove(o.g);const i=W.items.indexOf(o);if(i>=0)W.items.splice(i,1)}

/* ---------- collision ---------- */
export const inPool=p=>{const P=W.M.PO;return!!P&&hypot(p.x-P.x,p.z-P.z)<P.i+.12&&p.y<.86};
export function push(p,v,r,bo=0){let hit=0;const M=W.M,ref=(nx,nz)=>{hit=1;const d=v.x*nx+v.z*nz;if(d<0){v.x-=(1+bo)*d*nx;v.z-=(1+bo)*d*nz}};
 for(const c of M.cols){if(p.y>=c.top-.24)continue;const dx=p.x-c.x,dz=p.z-c.z;if(c.t==='b'){const ox=c.hx+r-abs(dx),oz=c.hz+r-abs(dz);if(ox>0&&oz>0)if(ox<oz){const s=Math.sign(dx)||1;p.x+=s*ox;ref(s,0)}else{const s=Math.sign(dz)||1;p.z+=s*oz;ref(0,s)}}else{const d=hypot(dx,dz)||.001,o=c.r+r-d;if(o>0){p.x+=dx/d*o;p.z+=dz/d*o;ref(dx/d,dz/d)}}}
 const P=M.PO;if(P&&p.y<P.h-.1){const dx=p.x-P.x,dz=p.z-P.z,d=hypot(dx,dz)||.001;if(d<P.r+r&&d>P.i-r){const s=d>(P.r+P.i)/2?1:-1,t=s>0?P.r+r:P.i-r;p.x=P.x+dx/d*t;p.z=P.z+dz/d*t;ref(s*dx/d,s*dz/d)}}
 const X=M.X-r,Z=M.Z-r;if(p.x>X){p.x=X;ref(-1,0)}if(p.x<-X){p.x=-X;ref(1,0)}if(p.z>Z){p.z=Z;ref(0,-1)}if(p.z<-Z){p.z=-Z;ref(0,1)}return hit}
export function floor(p,py){const M=W.M,P=M.PO;let f=M.ground?M.ground(p):0,k=null;for(const c of M.cols){if(c.top>py+.24)continue;const dx=p.x-c.x,dz=p.z-c.z;if((c.t==='b'?abs(dx)<c.hx+.12&&abs(dz)<c.hz+.12:hypot(dx,dz)<c.r)&&c.top>f){f=c.top;k=c.k}}
 if(P){const d=hypot(p.x-P.x,p.z-P.z);if(d<P.i){if(f<.13)f=.13}else if(d<P.r+.1&&P.h<=py+.24&&f<P.h){f=P.h;k='rim'}}return[f,k]}
export function splash(p,n=26){W.puff(V(p.x,.75,p.z),n,['#ffffff','#8fe0fb','#4cc2ea'],3.2,6,.7);hiss(.5,900,.35);tone(180,60,.25,'sine',.2)}

/* ---------- grabbing, dropping, throwing ---------- */
export function drop(b,v){const o=b.hold;if(!o)return;b.hold=null;o.by=null;o.from=b;o.age=0;o.v.copy(v||V(b.v.x*.5,2,b.v.z*.5));if(o.body){o.st='fly';o.stT=0;o.ground=false;o.chucked=true}else o.w.set(rnd(-9,9),rnd(-9,9),rnd(-9,9))}
export function grab(b,o){if(o.by)o.by.hold=null;if(o.body&&o.hold)drop(o);b.hold=o;o.by=b;if(o.body){o.wrig=0;o.heldT=0;o.st='held'}b.sq=.85;tone(330,520,.09,'triangle',.14)}
export function throwIt(b,dir,pw){const o=b.hold;if(!o)return;const s=(6+pw*8)*(o.body?.92:1);b.yaw=atan2(dir.x,dir.z);drop(b,V(dir.x*s*.76,s*.65,dir.z*s*.76));b.sq=1.25;b.peck=.3;hiss(.22,700,.25);tone(300,700,.14,'triangle',.08)}
export function solve(l,h,body){let r=0,e=99;for(let i=0;i<=40;i++){const s=(6+i/5)*(body?.92:1),vy=s*.65,t=(vy+Math.sqrt(max(0,vy*vy+2*G*h)))/G,d=abs(s*.76*t-l);if(d<e){e=d;r=i/40}}return r}
function tapThrow(b){const f=V(sin(b.yaw),0,cos(b.yaw)),o=b.hold;let best=.86,dir=f,pw=.12;for(const t of(W.M.aims?W.M.aims(b):[])){const d=V(t.x-b.p.x,0,t.z-b.p.z),l=d.length();if(l>8||l<1.2)continue;d.normalize();const c=d.dot(f);if(c>best){best=c;dir=d;pw=solve(l,b.p.y+2-t.h,o.body)}}throwIt(b,dir,pw)}
export function near(b){let g=null,d=1.35;const fx=b.p.x+sin(b.yaw)*.4,fz=b.p.z+cos(b.yaw)*.4;for(const o of W.items){if(o.by||o.gone||o.fixed||(W.hooks.canGrab&&!W.hooks.canGrab(b,o)))continue;const l=hypot(o.p.x-fx,o.p.z-fz);if(l<d&&abs(o.p.y-b.p.y)<1.3){d=l;g=o}}
 for(const o of W.bodies){if(o===b||o.by||o.safe>0||o.st==='hang'||o.stuck||o.move||(W.hooks.canGrab&&!W.hooks.canGrab(b,o)))continue;const l=hypot(o.p.x-fx,o.p.z-fz)+.15;if(l<min(d,1.2)&&abs(o.p.y-b.p.y)<1){d=l;g=o}}return g}
const canSwing=b=>{const H=W.M.HL;return!!H&&b.st!=='hang'&&!b.hold&&b.p.y<2.2&&abs(hypot(b.p.x-H.x,b.p.z-H.z)-1.8)<.75};
const ctx=b=>W.hooks.ctx?W.hooks.ctx(b):null;
export function labels(b){let a='Peck';const h=b.hold,I=b.I;if(b.by)a='Wriggle';else if(b.stuck)a='Stuck';else if(b.move&&b.st==='run')a=b.move.label(b);else if(b.st==='hang')a='Let go';else{const c=ctx(b);if(h)a=I.a&&I.arm&&I.ad>.02?'Throw':I.a&&I.was?'Cancel':c?c[0]:'Throw';else a=c?c[0]:near(b)?'Grab':canSwing(b)?'Swing':b.rg.bird?'Peck':'Bump'}
 return[a,b.by?'Wriggle':b.move?b.move.label2||'Hop':b.st==='hang'?'Leap':!b.ground&&!b.wet&&!h&&b.st==='run'&&b.coy<=0?'Dive':'Jump']}
export function knock(b,vx,vz,vy=5){if(b.safe>0||b.by||b.stuck)return false;if(b.hold)drop(b,V(rnd(-3,3),6,rnd(-3,3)));b.st='fly';b.ground=false;b.v.set(vx,vy,vz);tone(400,90,.2,'square',.1);W.puff(V(b.p.x,b.p.y+1,b.p.z),8,'#ffffff',2,3,.45);return true}
function letGo(b,up){const H=W.M.HL,s=1.85*abs(H.w)*1.25+1.5;b.v.set(sin(b.yaw)*s,up?8.5:3,cos(b.yaw)*s);b.st='run';b.ground=false;H.w*=.6;tone(300,600,.15,'triangle',.12)}
export function doPrimary(b){const c=ctx(b);if(c){c[1]();return}const o=near(b);if(o){grab(b,o);return}
 if(canSwing(b)){const H=W.M.HL;b.st='hang';b.ha=atan2(b.p.x-H.x,b.p.z-H.z);if(abs(H.w)<.5)H.w=clamp((b.v.x*cos(b.ha)-b.v.z*sin(b.ha))*.45,-3,3)||1;b.v.set(0,0,0);tone(500,350,.12,'square',.05);return}
 b.peck=.28;tone(900,500,.05,'square',.05);const f=V(b.p.x+sin(b.yaw)*.9,b.p.y,b.p.z+cos(b.yaw)*.9);for(const q of W.items)if(!q.by&&!q.gone&&q.p.distanceTo(f)<.9)q.v.set(sin(b.yaw)*6,3,cos(b.yaw)*6)}

/* ---------- one body, one step ---------- */
export function control(b,dt){const I=b.I;b.safe=max(0,b.safe-dt);b.wet=inPool(b.p);
 if(I.cE){I.cE=0;if(b.taunt<=0&&!b.by){b.taunt=.75;voice(b);for(const o of W.bodies)if(o!==b&&!o.by&&o.st==='run'&&o.p.distanceTo(b.p)<2.6&&o.hold){const back=V(b.p.x-o.p.x,0,b.p.z-o.p.z).normalize();if(back.x*sin(o.yaw)+back.z*cos(o.yaw)<-.2){drop(o,V(rnd(-2,2),6,rnd(-2,2)));o.v.y=5;o.ground=false}}W.hooks.taunt&&W.hooks.taunt(b)}}
 if(b.by){const h=b.by;b.heldT+=dt;if(I.aE||I.bE){b.wrig++;b.sq=.8}I.aE=I.aU=I.bE=0;I.arm=false;b.p.set(h.p.x,h.p.y+(h.ch==='kev'?1.6:1.75),h.p.z);b.v.set(0,0,0);b.yaw=h.yaw;b.st='held';if(b.wrig>=6||b.heldT>3.5){drop(h,V(-sin(h.yaw)*3,6.5,-cos(h.yaw)*3));b.st='run';b.chucked=false;b.safe=1.6}return}
 if(b.st==='held')b.st='fly';
 if(b.stuck){I.aE=I.aU=I.bE=0;I.arm=false;b.v.x=b.v.z=0;b.st='run';step(b,dt);return}
 if(b.move&&b.st==='run'){b.move.step(b,I,dt);I.aE=I.aU=I.bE=0;return}
 if(b.st==='fly'||b.st==='daze'){I.aE=I.aU=I.bE=0;I.arm=false;if(b.st==='daze'){b.v.x=damp(b.v.x,0,6,dt);b.v.z=damp(b.v.z,0,6,dt);if((b.stT-=dt)<0){b.st='run';b.chucked=false;b.safe=1.2}}else if((b.stT+=dt)>4)b.st='run';step(b,dt);return}
 let mx=I.x,mz=I.y,m=hypot(mx,mz);
 if(I.aE){I.aE=0;I.arm=!!b.hold;if(b.st==='hang')letGo(b,0);else if(!b.hold&&b.st==='run')doPrimary(b)}
 if(I.aU){const u=I.aU;I.aU=0;if(I.arm&&b.hold&&b.st==='run'){if(u===2)throwIt(b,V(I.ax,0,I.ay),I.ad);else if(u===1){const c=ctx(b);if(c)c[1]();else tapThrow(b)}}I.arm=false;I.ad=0;I.was=0}
 if(b.st==='hang'){const H=W.M.HL;H.w=damp(H.w,(H.w>=0?1:-1)*(1.6+m*2.3),1.2,dt);b.ha+=H.w*dt;b.p.set(H.x+sin(b.ha)*1.85,damp(b.p.y,.95+min(.45,abs(H.w)*.12),9,dt),H.z+cos(b.ha)*1.85);b.yaw=b.ha+(H.w>=0?PI/2:-PI/2);b.ground=false;if(I.bE){I.bE=0;letGo(b,1)}return}
 const aim=I.a&&I.arm&&I.ad>.02,sp=(b.spd||FEEL.run)*(b.wet?.55:1)*(b.hold&&b.hold.body?.78:1)*(aim?.6:1)*(b.slow||1),k=x=>min(1,x*dt);
 if(b.st==='run'){const ac=b.ground?13:6;b.v.x=damp(b.v.x,mx*sp,ac,dt);b.v.z=damp(b.v.z,mz*sp,ac,dt);if(aim)b.yaw+=angd(b.yaw,atan2(I.ax,I.ay))*k(18);else if(m>.05)b.yaw+=angd(b.yaw,atan2(mx,mz))*k(14)}
 else if(b.st==='slide'){b.v.x=damp(b.v.x,0,4,dt);b.v.z=damp(b.v.z,0,4,dt);if((b.stT-=dt)<0){b.st='run';b.sq=.8}}
 b.coy=b.ground?.1:b.coy-dt;b.buf=I.bE?.12:b.buf-dt;
 if(b.buf>0&&b.st!=='dive'){if((b.coy>0||b.wet)&&b.st!=='slide'){b.v.y=Math.sqrt(2*G*FEEL.jump*(b.lowJump||1))*(b.wet?.92:1);b.ground=false;b.coy=b.buf=0;b.cut=1;b.sv=4;tone(260,560,.13,'sine',.12)}
  else if(!b.ground&&I.bE&&b.st==='run'&&!b.hold){b.st='dive';b.hit=0;const f=m>.1?atan2(mx,mz):b.yaw;b.yaw=f;b.v.set(sin(f)*FEEL.run*1.5,4.2,cos(f)*FEEL.run*1.5);b.buf=0;hiss(.2,1100,.18)}}
 I.bE=0;if(b.cut&&!I.b&&b.v.y>3.5&&!b.wet){b.v.y*=.55;b.cut=0}if(b.v.y<0)b.cut=0;step(b,dt)}
export function voice(b){if(b.ch==='bin')squawk();else if(b.ch==='kev'){tone(150,70,.35,'sawtooth',.2);tone(95,60,.4,'square',.1)}else if(b.ch==='daz'){tone(210,170,.16,'sawtooth',.14);tone(170,250,.24,'sawtooth',.14,.17)}else{tone(700,1250,.12,'triangle',.18);tone(900,500,.2,'triangle',.18,.13)}}
function land(b,k,vy){const TR=W.M.TR;if(k==='tramp'){b.v.y=clamp(-vy*(b.I.b?1.06:.86),7.5,b.I.b?14.5:11);b.ground=false;TR.k=-.35;b.sv=5;tone(170,420,.22,'sine',.16);if(b.st!=='fly')b.st='run';return}
 b.v.y=0;if(!b.ground){b.sq=clamp(1+vy*.035,.6,.95);if(vy<-7){W.puff(b.p,7,'#cfe6a0',1.8,1.2,.35);tone(120,70,.08,'sine',.1)}if(b.st==='dive'){b.st='slide';b.stT=.4}if(b.st==='fly'){b.st='daze';b.stT=1.1;tone(260,120,.2,'square',.05)}}b.ground=true}
export function step(b,dt){const was=b.wet||inPool(b.p),py=b.p.y;b.v.y-=G*(b.wet?.35:b.v.y<0?1.18:1)*dt;if(b.wet)b.v.y=max(b.v.y,-2.4);
 b.p.x+=b.v.x*dt;b.p.z+=b.v.z*dt;b.hitW=push(b.p,b.v,b.r,b.st==='fly'?.4:0);b.p.y+=b.v.y*dt;const[f,k]=floor(b.p,py);if(b.p.y<=f&&b.v.y<=0){const vy=b.v.y;b.p.y=f;land(b,k,vy)}else if(b.p.y>f+.05)b.ground=false;
 const w=inPool(b.p);if(w&&!was&&b.v.y<-1){splash(b.p);if(W.hooks.wet)W.hooks.wet(b)}if(w&&(b.st==='dive'||b.st==='fly')){b.st='run';b.chucked=false;b.safe=.8;b.v.multiplyScalar(.4)}b.wet=w;if(b.p.y<-2.4&&W.hooks.fell)W.hooks.fell(b)}
export function bump(){const B=W.bodies;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.by||b.by||a.seat||b.seat||a.st==='hang'||b.st==='hang')continue;const dx=b.p.x-a.p.x,dz=b.p.z-a.p.z,q=hypot(dx,dz);if(q>=.74||q<.01)continue;
  if(W.M.heads)for(const[u,d]of[[a,b],[b,a]]){const g=u.p.y-d.p.y;if(g>.9&&g<1.75&&u.v.y<0&&!u.ground&&d.st==='run'){u.v.y=11.2;u.st='run';u.coy=0;u.cut=0;u.boost=1.4;d.sq=.6;tone(260,620,.16,'triangle',.14)}}
  if(abs(a.p.y-b.p.y)>.9)continue;if(W.hooks.touch&&W.hooks.touch(a,b))continue;
  for(const[s,t]of[[a,b],[b,a]])if((s.st==='dive'||(s.st==='slide'&&s.stT>.2))&&!s.hit&&t.st==='run'&&(s.team<0||s.team!==t.team)){s.hit=1;if(!(W.hooks.tackle&&W.hooks.tackle(s,t)))knock(t,s.v.x*.75,s.v.z*.75)}
  const o=(.74-q)/q/2;a.p.x-=dx*o;a.p.z-=dz*o;b.p.x+=dx*o;b.p.z+=dz*o}}
const Q=new T.Quaternion();
export function things(dt){const M=W.M;for(const o of W.items.slice()){if(o.fixed)continue;if(o.gone){o.gone-=dt;if(o.gone<=0){o.gone=0;o.g.visible=true;o.p.set(rnd(-3,3),2.4,-M.Z+.5);o.v.set(rnd(-3,3),7,rnd(4,8));o.w.set(6,3,5);W.say('Next door threw back '+o.name)}continue}
  o.age+=dt;if(o.by){o.age=0;const b=o.by;o.p.set(b.p.x,b.p.y+b.rg.top+o.r*.6,b.p.z);if(b.st==='dive'||b.st==='slide')o.p.y=b.p.y+.9;o.g.position.copy(o.p);o.g.rotation.set(0,b.yaw,0);continue}
  if(o.life&&o.age>o.life){W.puff(o.p,5,'#d8d8d0',1,1.5,.4);killItem(o);continue}
  const py=o.p.y-o.r,P=M.PO,pool=P&&hypot(o.p.x-P.x,o.p.z-P.z)<P.i&&o.p.y<.72;if(pool){if(!o.wet){o.wet=1;splash(o.p,12)}o.v.x*=1-2*dt;o.v.z*=1-2*dt;o.v.y+=((.7-o.p.y)*40-o.v.y*5)*dt}else{o.wet=0;o.v.y-=G*dt}
  o.p.addScaledVector(o.v,dt);const feet=V(o.p.x,o.p.y-o.r,o.p.z);if(push(feet,o.v,o.r,.55)&&hypot(o.v.x,o.v.z)>2)tone(200,120,.05,'square',.04);o.p.x=feet.x;o.p.z=feet.z;const[f,k]=floor(o.p,py);
  if(o.p.y-o.r<=f&&!pool&&o.v.y<=0){if(W.hooks.landed&&W.hooks.landed(o,k))continue;o.p.y=f+o.r;const v=-o.v.y;o.v.y=k==='tramp'?max(6,v*.9):v>1.6?v*o.bo:0;if(v>3)tone(210,110,.06,'sine',.07);const q=o.v.y?.86:1-3.2*dt;o.v.x*=q;o.v.z*=q;o.w.set(o.v.z/o.r*.7,o.w.y*.6,-o.v.x/o.r*.7)}
  const sp=o.v.length();if(o.p.y<-3){if(W.hooks.lost)W.hooks.lost(o);else killItem(o);continue}if(o.ai)o.ai(o,dt);if(W.hooks.flying&&W.hooks.flying(o,sp))continue;
  for(const b of W.bodies){if(b.by||b.st==='hang'||(b===o.from&&o.age<.5))continue;const pd=hypot(o.p.x-b.p.x,o.p.z-b.p.z);
   if(sp>5&&b.st==='run'&&pd<.62&&o.p.y>b.p.y&&o.p.y<b.p.y+2.1){if(o.from&&b.team>=0&&o.from.team===b.team){if(!b.hold){grab(b,o);break}}else if(o.from&&o.from!==b&&knock(b,o.v.x*.5,o.v.z*.5)){if(W.hooks.hit)W.hooks.hit(o,b);o.v.multiplyScalar(-.3);continue}}
   if(!o.food&&pd<o.r+.36&&abs(o.p.y-b.p.y-.3)<.6&&pd>.01){const s=max(2.2,hypot(b.v.x,b.v.z)*1.15);o.v.x=(o.p.x-b.p.x)/pd*s;o.v.z=(o.p.z-b.p.z)/pd*s;if(o.v.y<1&&s>3.5)o.v.y=1.6}}
  if(o.v.lengthSq()>.04&&!o.by){Q.setFromAxisAngle(V(o.w.x,o.w.y,o.w.z).normalize(),min(.4,o.w.length()*dt));o.g.quaternion.premultiply(Q)}o.g.position.copy(o.p)}}

/* ---------- animation ---------- */
export function pose(b,dt,t){const r=b.rg,s=hypot(b.v.x,b.v.z),run=clamp(s/6,0,1.3),k=x=>min(1,x*dt);b.sv+=((1-b.sq)*220-b.sv*16)*min(dt,.02);b.sq=clamp(b.sq+b.sv*min(dt,.02),.55,1.4);b.ph+=(4+s*2.15)*dt*(s>.2?1:0);const S1=sin(b.ph),carry=!!b.hold,bird=b.rg.bird;b.taunt=max(0,b.taunt-dt);b.peck=max(0,b.peck-dt);
 r.g.position.copy(b.p);r.g.rotation.y=b.yaw;r.g.scale.set(1/Math.sqrt(b.sq),b.sq,1/Math.sqrt(b.sq));r.g.visible=!(b.safe>0&&b.st==='run'&&(t*12|0)%3===0);
 let tx=run*.16,tz=0,hx=0,hz=0,hy=0,la=.12,lx=0,l1=S1*run*1.05,l2=-l1,lift=0,bob=abs(cos(b.ph))*.08*run;
 if(s<.2&&b.ground){bob=sin(t*2.6+b.r)*.018;hy=sin(t*.9+b.p.x)*.25;l1=l2=0}
 if(bird&&b.ground)hz=cos(b.ph*2)*.07*run;tz=S1*.09*run*(b.ch==='kev'?1.8:1);la=.18+run*.3+abs(S1)*.1*run;lx=-S1*(bird?.15:.7)*run;
 if(!b.ground&&!b.wet){const u=b.v.y>0;l1=u?.7:-.35;l2=u?-.5:.35;la=bird?1.15+sin(t*34)*.45:1.5;tx=u?-.08:.16}
 if(b.wet){la=.9+sin(t*9)*.4;l1=sin(t*9)*.6;l2=-l1;bob+=.05*sin(t*4)}if(carry){la=2.75;lx=0}
 if(b.st==='dive'){tx=1.35;la=2.6;l1=l2=.9;lift=.12}if(b.st==='slide'){tx=1.42;la=2.3;l1=l2=1.3;lift=.05-r.hip*.45}
 if(b.st==='hang'){const w=W.M.HL.w;la=2.95;tx=-.3-abs(w)*.08;l1=l2=.5+abs(w)*.12;tz=0}
 if(b.st==='held'){tx=-1.45;la=1.2+sin(t*22)*.5;l1=sin(t*20)*.8;l2=-l1;lift=.15}
 if(b.st==='fly'){b.spin+=dt*9;tx=b.spin;la=1.7;l1=.6;l2=-.6;lift=.2}else b.spin=0;
 if(b.st==='daze'){tx=-1.4;lift=-.1;la=1.4;l1=l2=-.1+sin(t*6)*.05;tz=sin(t*5)*.06}
 if(b.taunt){const q=sin((.75-b.taunt)/.75*PI);la=1+abs(sin(t*30))*.8;hx=-.55*q;tx-=.2*q;hz+=.08*q;bob+=q*.1}if(b.peck&&!carry){const q=sin(b.peck/.28*PI);hx=.7*q;hz+=.22*q;tx+=.35*q}
 if(b.party){bob=abs(sin(t*7+b.ph))*.3;la=2.3+sin(t*14)*.4;tz=sin(t*7)*.2}
 if(b.move&&b.move.pose&&b.st==='run'){const q=b.move.pose(b,t);if(q){tx=q.tx||0;tz=q.tz||0;la=q.la;l1=q.l1;l2=q.l2;lx=q.lx||0;lift=q.lift||0;bob=0}}if(b.stuck){tx=0;la=2;l1=l2=0;tz=sin(t*3)*.05}if(b.prone){tx=1.45;la=.3;l1=l2=1.35;lift=.05-r.hip*.5}
 const e=k(b.st==='fly'?60:16),A=r.t;A.rotation.x+=(tx-A.rotation.x)*e;A.rotation.z+=(tz-A.rotation.z)*e;A.position.y+=(r.hip+bob+lift-A.position.y)*k(22);if(b.st!=='fly'&&abs(A.rotation.x)>PI)A.rotation.x=0;
 if(r.nz===undefined)r.nz=r.h.position.z;r.h.rotation.x+=(hx-run*.08-r.h.rotation.x)*k(24);r.h.rotation.y+=(hy-r.h.rotation.y)*k(5);r.h.position.z+=(r.nz+hz-r.h.position.z)*k(26);
 for(const[a,q]of[[r.aL,1],[r.aR,-1]]){a.rotation.z+=(q*la-a.rotation.z)*k(26);a.rotation.x+=(q*lx-a.rotation.x)*k(20)}
 const bend=b.prone||b.st!=='run'&&b.st!=='hang';r.lL.rotation.x+=((bend?tx*.9:0)+l1-r.lL.rotation.x)*e;r.lR.rotation.x+=((bend?tx*.9:0)+l2-r.lR.rotation.x)*e;r.lL.position.y=r.lR.position.y=r.hip+.04+lift*.8+(bend?0:bob*(b.party?1:.4));
 if(run>.75&&b.ground&&random()<dt*6)W.puff(b.p,1,'#e3efbd',.5,.9,.3)}
