// The orb: a sphere of tiles. One tile is one topic. The same code draws the big orb and the small ones inside a topic.
import * as THREE from 'three';
const V3=THREE.Vector3,clamp=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export const SLOT=8; // the close-up pictures live in an 8 x 8 sheet
const PX=256;

const VERT=`
attribute float tid,edge,rise;attribute vec3 cen;attribute vec3 col;
uniform sampler2D s1,s2;uniform vec3 up,rt;uniform float time,rad,wob;
varying vec2 vUv;varying float vEdge;varying vec3 vN,vC,vP;varying vec4 v1,v2;flat varying float vId;
void main(){
 ivec2 q=ivec2(int(mod(tid,64.)),int(tid/64.));v1=texelFetch(s1,q,0);v2=texelFetch(s2,q,0);vId=tid;
 float w=sin(dot(cen,vec3(3.1,2.3,-2.7))*2.4+time*.7)+sin(dot(cen,vec3(-2.2,3.7,1.9))*2.1-time*.53);
 float h=v1.y+w*.0022*wob+v1.w*.035;
 vec3 p=position*(1.+rise*h+(rise-1.)*.03);
 vec3 u=normalize(rt-cen*dot(rt,cen)),v=normalize(up-cen*dot(up,cen)-u*dot(up,u));
 vec3 d=position-cen*dot(position,cen);vUv=vec2(dot(d,u),dot(d,v))/rad*.5+.5;
 vEdge=edge;vC=col;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(p,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}`;
const FRAG=`
precision highp float;uniform sampler2D lo,hi;uniform float tint,near,loN,hasLo,time,dim;
varying vec2 vUv;varying float vEdge;varying vec3 vN,vC,vP;varying vec4 v1,v2;flat varying float vId;
void main(){
 vec2 c=clamp(vUv,.015,.985);vec3 ph=vC*.42;
 if(hasLo>.5){vec2 cell=vec2(mod(vId,loN),floor(vId/loN));ph=texture2D(lo,(cell+vec2(c.x,1.-c.y)*.94+.03)/loN).rgb;}
 if(v2.z>.002){vec3 h=texture2D(hi,(v2.xy+vec2(c.x,1.-c.y)*.98+.01)/${SLOT}.).rgb;ph=mix(ph,h,v2.z);}
 float l=dot(ph,vec3(.3,.59,.11));
 vec3 b=mix(ph,vC*(.16+1.25*l),tint);
 float lit=v1.x;
 vec3 N=normalize(vN),V=normalize(-vP),L=normalize(vec3(-.45,.75,.62)),H=normalize(L+V);
 float df=.62+.5*max(dot(N,L),0.),sp=pow(max(dot(N,H),0.),38.),fr=pow(1.-max(dot(N,V),0.),3.);
 b*=mix(1.,.45,smoothstep(.42,.0,vUv.y)*near);
 vec3 glass=vC*(.014+.026*l)+vec3(.0035,.0055,.005);
 vec3 o=mix(glass,b,clamp(lit,0.,1.));
 float rim=1.-smoothstep(.0,.16+.24*v1.w,vEdge);
 o=mix(o,vC*mix(.085,1.05,clamp(lit,0.,1.)),rim*(.55+.25*tint));
 o=o*df+vec3(1.,.97,.9)*sp*(.06+.24*rim)*(.35+.65*clamp(lit,0.,1.))+vC*fr*(.05+.40*clamp(lit,0.,1.));
 o+=vC*max(lit-1.,0.)*.55+mix(vC,vec3(1.),.45)*v1.z*(.35+.65*rim);
 o=mix(o,vec3(1.,.96,.86)*(.86+.14*sin(time*4.)),v1.w*rim);
 gl_FragColor=vec4(o*dim,1.);
 #include <colorspace_fragment>
}`;
const COREF=`
precision highp float;uniform vec3 gc[12],gk[12];uniform float n,time,dim;varying vec3 vL,vN,vP;
void main(){vec3 p=normalize(vL);float a=-1.,b=-1.;vec3 ka=vec3(.5),kb=vec3(.5);
 for(int i=0;i<12;i++){if(float(i)>=n)break;float d=dot(p,gc[i]);if(d>a){b=a;kb=ka;a=d;ka=gk[i];}else if(d>b){b=d;kb=gk[i];}}
 float e=1.-smoothstep(0.,.030,a-b);float pul=.75+.25*sin(time*1.3+p.y*7.+p.x*5.);
 float fr=max(dot(normalize(vN),normalize(-vP)),0.);
 gl_FragColor=vec4((vec3(.018,.026,.024)+(mix(ka,kb,.5)*.55+vec3(.5,.45,.36))*e*pul*.75*step(1.,n))*(.35+.65*fr)*dim,1.);
 #include <colorspace_fragment>
}`;

export function readGeo(buf){ // see tools/build_data.py for how this is packed
  const n=new DataView(buf).getUint32(0,true),cnt=new Uint8Array(buf,4,n);let o=4+n;o+=o%2;
  const c=new Int16Array(buf,o,n*3);o+=n*6;let tot=0;for(let i=0;i<n;i++)tot+=cnt[i];const p=new Int16Array(buf,o,tot*3);
  return{n,cnt,c,p};
}

export class TileSphere{
  constructor(geo,colors,{lo=null,loN=42,bevel=.86,slots=SLOT*SLOT}={}){
    const n=this.n=geo.n;this.dirs=[];this.colors=colors;this.imgs=new Map();this.r=new Float32Array(n);
    for(let i=0;i<n;i++)this.dirs.push(new V3(geo.c[i*3],geo.c[i*3+1],geo.c[i*3+2]).normalize());
    const pos=[],nor=[],cen=[],col=[],tid=[],edge=[],rise=[],idx=[];let k=0,maxr=0;this.poly=[];
    const push=(p,nn,i,e,r)=>{pos.push(p.x,p.y,p.z);nor.push(nn.x,nn.y,nn.z);const c=this.dirs[i],q=colors[i];cen.push(c.x,c.y,c.z);col.push(q.r,q.g,q.b);tid.push(i);edge.push(e);rise.push(r);return pos.length/3-1};
    for(let i=0;i<n;i++){
      const c=this.dirs[i],m=geo.cnt[i],P=[];for(let j=0;j<m;j++,k++)P.push(new V3(geo.p[k*3],geo.p[k*3+1],geo.p[k*3+2]).normalize());
      this.poly.push(P);let r=0;for(const p of P)r=Math.max(r,p.angleTo(c));this.r[i]=r;maxr=Math.max(maxr,r);
      const C=push(c.clone(),c,i,1,1),In=[],Ou=[],Bo=[],Wa=[];
      for(const p of P){const q=c.clone().lerp(p,bevel).normalize(),out=p.clone().sub(c.clone().multiplyScalar(p.dot(c))).normalize();
        In.push(push(q,q,i,.42,1));const t=p.clone().multiplyScalar(.9945);Ou.push(push(t,q.clone().addScaledVector(out,.75).normalize(),i,0,1));
        Wa.push(push(t,out,i,0,1));Bo.push(push(p.clone().multiplyScalar(.985),out,i,0,0));}
      for(let j=0;j<m;j++){const a=(j+1)%m;idx.push(C,In[j],In[a],In[j],Ou[j],Ou[a],In[j],Ou[a],In[a],Wa[j],Bo[j],Bo[a],Wa[j],Bo[a],Wa[a]);}
    }
    const g=new THREE.BufferGeometry(),A=(a,s)=>new THREE.BufferAttribute(new Float32Array(a),s);
    g.setAttribute('position',A(pos,3));g.setAttribute('normal',A(nor,3));g.setAttribute('cen',A(cen,3));g.setAttribute('col',A(col,3));g.setAttribute('tid',A(tid,1));g.setAttribute('edge',A(edge,1));g.setAttribute('rise',A(rise,1));g.setIndex(idx);
    const H=Math.ceil(n/64);this.d1=new Float32Array(64*H*4);this.d2=new Float32Array(64*H*4);
    const T=d=>{const t=new THREE.DataTexture(d,64,H,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;return t};this.t1=T(this.d1);this.t2=T(this.d2);
    // sheet for the close-up pictures
    this.slots=slots;const cv=document.createElement('canvas');cv.width=cv.height=4;this.hi=new THREE.DataTexture(new Uint8Array(PX*SLOT*PX*SLOT*4),PX*SLOT,PX*SLOT);this.hi.colorSpace=THREE.SRGBColorSpace;this.hi.minFilter=THREE.LinearFilter;this.hi.magFilter=THREE.LinearFilter;this.hi.generateMipmaps=false;this.hi.needsUpdate=true;
    this.slotOf=new Map();this.free=[...Array(slots).keys()].reverse();this.used=new Map();
    this.u={s1:{value:this.t1},s2:{value:this.t2},lo:{value:lo},hi:{value:this.hi},hasLo:{value:lo?1:0},loN:{value:loN},up:{value:new V3(0,1,0)},rt:{value:new V3(1,0,0)},time:{value:0},rad:{value:maxr*.97},tint:{value:.5},near:{value:0},wob:{value:1},dim:{value:1}};
    this.mat=new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:this.u,glslVersion:null});
    this.mesh=new THREE.Mesh(g,this.mat);this.mesh.frustumCulled=false;
    this.lit=new Float32Array(n).fill(0);this.h=new Float32Array(n);this.pul=new Float32Array(n);this.sel=new Float32Array(n);
    this.tl=new Float32Array(n).fill(1);this.th=new Float32Array(n).fill(.012);this.tp=new Float32Array(n);this.ts=new Float32Array(n);this.wait=new Float32Array(n);this.ha=new Float32Array(n);this.beat=new Uint8Array(n);
    this.group=new THREE.Group();this.group.add(this.mesh);
  }
  addCore(centres,cols){const n=centres.length,gc=[],gk=[];for(let i=0;i<12;i++){gc.push(centres[i]||new V3());gk.push(cols[i]||new THREE.Color(0))}
    this.cu={gc:{value:gc},gk:{value:gk},n:{value:n},time:{value:0},dim:{value:1}};
    this.core=new THREE.Mesh(new THREE.SphereGeometry(.982,96,64),new THREE.ShaderMaterial({uniforms:this.cu,vertexShader:'varying vec3 vL,vN,vP;void main(){vL=position;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:COREF}));this.group.add(this.core)}
  // change what's lit, as a wave spreading out from one spot
  set(fn,from,speed=.55){for(let i=0;i<this.n;i++){const r=fn(i);this.tl[i]=r.lit;this.th[i]=r.h===undefined?(r.lit>.5?.014:0):r.h;this.beat[i]=r.beat?1:0;this.wait[i]=from?this.dirs[i].angleTo(from)*speed:0}}
  ripple(i,amp=.03){const c=this.dirs[i];this.rip={c,t:0,amp}}
  select(i){this.ts.fill(0);if(i>=0)this.ts[i]=1}
  tick(dt,time){
    let ch=false;const k=1-Math.exp(-dt*7),ks=1-Math.exp(-dt*9);if(this.rip){this.rip.t+=dt;if(this.rip.t>1.6)this.rip=null}
    for(let i=0;i<this.n;i++){
      if(this.wait[i]>0){this.wait[i]-=dt}else{this.lit[i]+=(this.tl[i]-this.lit[i])*k;this.h[i]+=(this.th[i]-this.h[i])*k}
      this.sel[i]+=(this.ts[i]-this.sel[i])*ks;let p=0;if(this.beat[i])p=.35+.35*Math.sin(time*3.2+i);let hh=this.h[i];
      if(this.rip){const a=this.dirs[i].angleTo(this.rip.c),w=this.rip.t*1.5-a;if(w>0&&w<.5){const s=Math.sin(w/.5*Math.PI)*Math.exp(-a*2.2);hh+=this.rip.amp*s;p+=s*.35}}
      if(this.pul[i]>.001){p+=this.pul[i];hh+=this.pul[i]*.05;this.pul[i]*=Math.exp(-dt*2.6)}
      const o=(i%64+((i/64)|0)*64)*4;this.d1[o]=this.lit[i];this.d1[o+1]=hh;this.d1[o+2]=p;this.d1[o+3]=this.sel[i];
      const s=this.slotOf.get(i);if(s!==undefined){this.ha[i]=Math.min(1,this.ha[i]+dt*3);this.d2[o]=s%SLOT;this.d2[o+1]=(s/SLOT)|0;this.d2[o+2]=this.ha[i]}else if(this.ha[i]>0){this.ha[i]=0;this.d2[o+2]=0}
    }
    this.t1.needsUpdate=true;this.t2.needsUpdate=true;this.u.time.value=time;if(this.cu)this.cu.time.value=time;
  }
  // copy one picture into the sheet
  photo(renderer,i,img){if(renderer.flat){this.imgs.set(i,img);return}let s=this.slotOf.get(i);
    if(s===undefined){if(this.free.length)s=this.free.pop();else{let old=-1,t=1e18;for(const[j,u]of this.used)if(u<t&&j!==i){t=u;old=j}s=this.slotOf.get(old);this.slotOf.delete(old);this.used.delete(old);this.ha[old]=0}this.slotOf.set(i,s);this.ha[i]=0}
    this.used.set(i,performance.now());
    const c=TileSphere.cv||(TileSphere.cv=Object.assign(document.createElement('canvas'),{width:PX,height:PX})),x=c.getContext('2d',{willReadFrequently:false});const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,m=Math.min(w,h);
    x.fillStyle='#ece8dc';x.fillRect(0,0,PX,PX);x.drawImage(img,(w-m)/2,(h-m)*(h>w?.2:.5),m,m,0,0,PX,PX);
    const gl=renderer.getContext();renderer.initTexture(this.hi);const tx=renderer.properties.get(this.hi).__webglTexture;renderer.state.activeTexture(gl.TEXTURE0);renderer.state.bindTexture(gl.TEXTURE_2D,tx);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
    gl.texSubImage2D(gl.TEXTURE_2D,0,(s%SLOT)*PX,((s/SLOT)|0)*PX,gl.RGBA,gl.UNSIGNED_BYTE,c);renderer.state.unbindTexture()}
  dispose(){this.mesh.geometry.dispose();this.mat.dispose();this.hi.dispose();this.t1.dispose();this.t2.dispose();if(this.core){this.core.geometry.dispose();this.core.material.dispose()}}
}

// camera, fingers and the maths of "where on the screen is that tile"
export class View{
  constructor(canvas){
    this.cv=canvas;try{this.R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){this.flat=canvas.getContext('2d');this.R={flat:true,setClearColor(){},setPixelRatio(){},setSize:(w,h)=>{canvas.width=w*this.dpr;canvas.height=h*this.dpr},render:()=>this.paint()}}this.R.setClearColor(0x0c1311,1);this.dpr=Math.min(devicePixelRatio||1,2.25);
    this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(34,1,.01,60);this.Q=new THREE.Quaternion();this.D=9;this.Dt=5;this.ox=0;this.oy=0;this.oxt=0;this.oyt=0;this.vel=new V3();this.idle=0;this.spin=1;this.fly=null;this.on={};this.maxZ=1.95;
    const m=1400,p=new Float32Array(m*3),s=new Float32Array(m);for(let i=0;i<m;i++){const v=new V3().randomDirection().multiplyScalar(18+Math.random()*16);p.set([v.x,v.y,v.z],i*3);s[i]=Math.random()}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('s',new THREE.BufferAttribute(s,1));
    this.stars=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{r:{value:1}},vertexShader:'attribute float s;uniform float r;varying float a;void main(){a=.12+.6*s*s*s*s;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=(1.+2.2*s*s*s)*r;}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.93,.95,.88,a*smoothstep(.5,.1,d));}'}));this.scene.add(this.stars);
    this.haloU={c:{value:new THREE.Color(.3,.5,.45)},a:{value:.5}};this.halo=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:this.haloU,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float a;varying vec2 v;void main(){float d=length(v);float g=pow(max(1.-d,0.),2.2);gl_FragColor=vec4(c*g*a,1.);}'}));this.halo.scale.setScalar(2.1);this.halo.position.z=-.6;this.scene.add(this.halo);
    this.arcs=new THREE.Group();this.resize();this.hands()}
  setSphere(s){if(this.s)this.scene.remove(this.s.group);this.s=s;this.scene.add(s.group);s.group.add(this.arcs);s.mesh.material.uniforms.dim.value=1}
  resize(){this.W=innerWidth;this.H=innerHeight;this.R.setPixelRatio(this.dpr);this.R.setSize(this.W,this.H,false);this.cam.aspect=this.W/this.H;this.cam.updateProjectionMatrix();this.stars.material.uniforms.r.value=this.dpr;this.tan=Math.tan(this.cam.fov*Math.PI/360)}
  get S(){return Math.min(this.W-2*Math.abs(this.oxt),(this.H-2*Math.abs(this.oyt))*.94,this.H*(this.W>=900?.76:.8))*(this.k||1)} // the room we have
  ppr(D=this.D){return this.H/(2*this.tan*(D-1))} // pixels per radian on the bit facing us
  get z(){return this.S/this.ppr()} // how much of the orb is in view, in radians. Big = far away
  distFor(z){return 1+z*this.H/(2*this.tan*this.S)}
  farD(){const r=this.S*.485;const a=Math.atan(r*2*this.tan/this.H);return 1/Math.sin(a)}
  zoomTo(z){this.Dt=z>=9?this.farD():clamp(this.distFor(z),1.05,this.farD()*1.04)}
  flyTo(dir,z,t=1.1){const v=dir.clone().applyQuaternion(this.Q),q=new THREE.Quaternion().setFromUnitVectors(v.normalize(),new V3(0,0,1)).multiply(this.Q),D1=z>=9?this.farD():this.distFor(z);const ang=this.Q.angleTo(q);
    this.vel.set(0,0,0);this.fly={q0:this.Q.clone(),q1:q,D0:this.D,D1,t:0,T:t*(.75+Math.min(ang,2.6)*.35),hop:Math.max(0,ang-.35)*.42*(this.farD()-1)*.5};this.Dt=D1;this.idle=0}
  project(dir,out){const p=out||new V3();p.copy(dir).applyQuaternion(this.Q);const f=p.z;const w=this.D-f*1.0;const k=this.H/(2*this.tan*w);p.set(this.W/2+p.x*k+this.ox,this.H/2-p.y*k+this.oy,f);return p}
  shows(f){return f>1/this.D}
  pick(x,y){const nx=(x-this.W/2-this.ox)/(this.H/2)*this.tan,ny=-(y-this.H/2-this.oy)/(this.H/2)*this.tan,d=new V3(nx,ny,-1).normalize(),o=new V3(0,0,this.D),b=o.dot(d),c=o.lengthSq()-1.02*1.02,q=b*b-c;if(q<0)return null;const p=o.addScaledVector(d,-b-Math.sqrt(q)).normalize();return p.applyQuaternion(this.Q.clone().invert())}
  nearest(dir){let b=-2,k=-1;const D=this.s.dirs;for(let i=0;i<D.length;i++){const d=D[i].dot(dir);if(d>b){b=d;k=i}}return k}
  hands(){const c=this.cv,P=new Map();let moved=0,t0=0,pd=0,last=0;const sp=()=>{const a=[...P.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
    c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});this.fly=null;this.vel.set(0,0,0);this.idle=0;if(P.size===1){moved=0;t0=performance.now()}if(P.size===2){pd=sp();moved=99}this.on.touch&&this.on.touch()});
    c.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;this.idle=0;
      if(P.size===2){const n=sp();if(pd>0){const D=1+(this.D-1)*pd/n;this.D=this.Dt=clamp(D,1.06,this.farD()*1.12)}pd=n;this.rotate(dx/2,dy/2,0);return}
      moved+=Math.abs(dx)+Math.abs(dy);if(moved>7){const n=performance.now(),dt=Math.max(8,n-last)/1000;last=n;this.rotate(dx,dy,dt)}});
    const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size===0){if(performance.now()-last>90)this.vel.set(0,0,0);if(moved<=7&&performance.now()-t0<600)this.on.tap&&this.on.tap(e.clientX,e.clientY);else this.on.drag&&this.on.drag()}else pd=0};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
    c.addEventListener('wheel',e=>{e.preventDefault();this.fly=null;this.idle=0;const D=1+(this.Dt-1)*Math.exp(clamp(e.deltaY,-120,120)*.0021);this.Dt=clamp(D,1.06,this.farD()*1.12);this.on.touch&&this.on.touch();clearTimeout(this.wt);this.wt=setTimeout(()=>this.on.drag&&this.on.drag(),260)},{passive:false})}
  rotate(dx,dy,dt){const k=1/Math.min(this.ppr(),this.ppr(this.farD())*30)*(this.D>2.4?.72:1),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(dy*k,dx*k,0,'XYZ'));this.Q.premultiply(q).normalize();if(dt){this.vel.lerp(new V3(dy*k/dt,dx*k/dt,0),.45)}}
  tick(dt,time){
    this.idle+=dt;const kO=1-Math.exp(-dt*6);this.ox+=(this.oxt-this.ox)*kO;this.oy+=(this.oyt-this.oy)*kO;
    if(this.fly){const f=this.fly;f.t=Math.min(1,f.t+dt/f.T);const e=f.t<.5?4*f.t**3:1-(-2*f.t+2)**3/2;this.Q.slerpQuaternions(f.q0,f.q1,e);const a=Math.log(f.D0-1),b=Math.log(f.D1-1);this.D=1+Math.exp(a+(b-a)*e)+Math.sin(Math.PI*e)*f.hop;if(f.t>=1){this.fly=null;this.on.land&&this.on.land()}}
    else{this.D=1+(this.D-1)*Math.exp(Math.log((this.Dt-1)/(this.D-1))*(1-Math.exp(-dt*8)));
      if(this.vel.lengthSq()>1e-7){this.Q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(this.vel.x*dt,this.vel.y*dt,0)));this.vel.multiplyScalar(Math.exp(-dt*2.4))}
      if(this.spin&&this.idle>2.2){const w=.085*this.spin*ss(1.2,1.7,this.z)*ss(2.2,4.5,this.idle);if(w>0)this.Q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(w*.18*dt,w*dt,0)))}
      this.Q.normalize()}
    this.cam.position.set(0,0,this.D);this.cam.setViewOffset(this.W,this.H,-this.ox,-this.oy,this.W,this.H);
    const s=this.s;if(s){s.group.quaternion.copy(this.Q);const i=this.Q.clone().invert();s.u.up.value.set(0,1,0).applyQuaternion(i);s.u.rt.value.set(1,0,0).applyQuaternion(i);const z=this.z;s.u.tint.value=s.tintAt?s.tintAt(z):.0;s.u.near.value=s.nearAt?s.nearAt(z):1;s.u.wob.value=ss(.3,1.4,z);s.tick(dt,time)}
    this.stars.rotation.y=time*.004;this.R.render(this.scene,this.cam)}
  // no 3D graphics on this device? then draw the tiles the old way
  paint(){const x=this.flat,s=this.s,d=this.dpr,p=new V3(),q=new V3();x.setTransform(d,0,0,d,0,0);x.fillStyle='#0c1311';x.fillRect(0,0,this.W,this.H);if(!s)return;const lim=1/this.D+.01;x.lineJoin='round';
    for(let i=0;i<s.n;i++){p.copy(s.dirs[i]).applyQuaternion(this.Q);if(p.z<lim)continue;const f=.55+.45*p.z,l=clamp(s.lit[i],0,1.2),c=s.colors[i],k=(.10+.72*l)*f;let a=1e9,b=1e9,e=-1e9,g=-1e9;x.beginPath();s.poly[i].forEach((v,n)=>{q.copy(s.dirs[i]).lerp(v,.93).normalize();this.project(q,q);n?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y);a=Math.min(a,q.x);b=Math.min(b,q.y);e=Math.max(e,q.x);g=Math.max(g,q.y)});if(e<0||a>this.W||g<0||b>this.H)continue;x.closePath();
      x.fillStyle=`rgb(${[c.r,c.g,c.b].map(v=>Math.min(255,Math.round(255*Math.pow(v*k,.4545)))).join()})`;x.fill();const im=s.imgs.get(i);if(im&&l>.3){const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,m=Math.min(w,h),z=Math.max(e-a,g-b);x.save();x.clip();x.globalAlpha=.9;x.drawImage(im,(w-m)/2,(h-m)*(h>w?.2:.5),m,m,(a+e-z)/2,(b+g-z)/2,z,z);x.restore()}if(s.sel[i]>.05){x.strokeStyle='#fff5dc';x.lineWidth=4*s.sel[i];x.stroke()}}
    x.lineWidth=2.5;for(const m of this.arcs.children){const u=m.userData;x.strokeStyle='#'+u.u.c.value.getHexString();x.globalAlpha=clamp(u.u.f.value,0,1);x.beginPath();let on=false;u.pts.forEach((v,n)=>{if(n/u.pts.length>u.u.t.value)return;p.copy(v).applyQuaternion(this.Q);if(p.z<.2){on=false;return}const w=this.D-p.z,k=this.H/(2*this.tan*w),X=this.W/2+p.x*k+this.ox,Y=this.H/2-p.y*k+this.oy;on?x.lineTo(X,Y):x.moveTo(X,Y);on=true});x.stroke();x.globalAlpha=1}}
  // a thread: a curved line from one tile to another
  arc(a,b,color,delay=0){const an=a.angleTo(b),N=56,hgt=.06+an*.17,ax=new V3().crossVectors(a,b).normalize();if(ax.lengthSq()<.5)ax.set(0,1,0);const pts=[];for(let i=0;i<=N;i++){const t=i/N;pts.push(a.clone().applyAxisAngle(ax,an*t).multiplyScalar(1.022+Math.sin(Math.PI*t)*hgt))}
    const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),N,.0052,6),u={t:{value:-delay},c:{value:new THREE.Color(color)},f:{value:1},time:{value:0}};
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,f,time;uniform vec3 c;varying float x;void main(){if(x>t)discard;float h=smoothstep(.12,.0,t-x)*step(t,1.05);float d=.62+.38*sin((x*26.-time*5.));gl_FragColor=vec4(mix(c,vec3(1.,.97,.88),.35+h*.65),f*(d+h));}'}));m.userData={u,die:0,pts};this.arcs.add(m);return m}
  clearArcs(){for(const m of this.arcs.children)m.userData.die=1}
  tickArcs(dt,time){for(const m of[...this.arcs.children]){const u=m.userData.u;u.t.value=Math.min(1.2,u.t.value+dt*.95);u.time.value=time;if(m.userData.die){u.f.value-=dt*2.4;if(u.f.value<=0){this.arcs.remove(m);m.geometry.dispose();m.material.dispose()}}}}
}
export{ss,clamp,V3};
