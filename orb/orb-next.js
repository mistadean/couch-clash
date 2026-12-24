var cg=Object.defineProperty;var jd=(i,e)=>{for(var t in e)cg(i,t,{get:e[t],enumerable:!0})};var kf=0,Vh=1,Ff=2;var Wh=1,Uf=2,fi=3,Dn=0,nn=1,wn=2,Ui=0,Ts=1,Ga=2,qh=3,$h=4,Of=5,Ki=100,Bf=101,zf=102,Hf=103,Gf=104,Vf=200,Wf=201,qf=202,$f=203,Vo=204,Wo=205,Xf=206,jf=207,Yf=208,Kf=209,Jf=210,Zf=211,Qf=212,ep=213,tp=214,mc=0,gc=1,bc=2,Es=3,yc=4,vc=5,_c=6,xc=7,Mc=0,np=1,ip=2,Oi=0,sp=1,rp=2,ap=3,Sc=4,op=5,cp=6,lp=7,Ph="attached",hp="detached",Xh=300,ks=301,Fs=302,wc=303,Tc=304,Va=306,Ji=1e3,ai=1001,gr=1002,en=1003,Ec=1004;var Us=1005;var Kt=1006,Lr=1007;var Nn=1008;var Zn=1009,jh=1010,Yh=1011,Dr=1012,Ac=1013,is=1014,Tn=1015,Nr=1016,Rc=1017,Cc=1018,kr=1020,Kh=35902,Jh=35899,Zh=1021,Qh=1022,gn=1023,br=1026,Fr=1027,Ic=1028,Pc=1029,eu=1030,Lc=1031;var Dc=1033,Wa=33776,qa=33777,$a=33778,Xa=33779,Nc=35840,kc=35841,Fc=35842,Uc=35843,Oc=36196,Bc=37492,zc=37496,Hc=37808,Gc=37809,Vc=37810,Wc=37811,qc=37812,$c=37813,Xc=37814,jc=37815,Yc=37816,Kc=37817,Jc=37818,Zc=37819,Qc=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286;var As=2300,Rs=2301,Go=2302,Lh=2400,Dh=2401,Nh=2402,up=2500;var tu=0,ja=1,Ur=2,dp=3200,fp=3201;var cl=0,pp=1,Bi="",wt="srgb",tn="srgb-linear",ya="linear",ft="srgb";var ws=7680;var kh=519,mp=512,gp=513,bp=514,nu=515,yp=516,vp=517,_p=518,xp=519,qo=35044;var iu="300 es",Yn=2e3,va=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,pa=Math.PI/180,Cs=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function lg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hg(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function ug(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function dg(i,e=1){return e-Math.abs(su(i,e*2)-e)}function fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gg(i,e){return i+Math.random()*(e-i)}function bg(i){return i*(.5-Math.random())}function yg(i){i!==void 0&&(Yd=i);let e=Yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vg(i){return i*pa}function _g(i){return i*Cs}function xg(i){return(i&i-1)===0&&i!==0}function Mg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*b,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*b,o*c);break;case"ZYZ":i.set(l*b,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ru={DEG2RAD:pa,RAD2DEG:Cs,generateUUID:Kn,clamp:Ye,euclideanModulo:su,mapLinear:lg,inverseLerp:hg,lerp:ma,damp:ug,pingpong:dg,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:bg,seededRandom:yg,degToRad:vg,radToDeg:_g,isPowerOfTwo:xg,ceilPowerOfTwo:Mg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:wg,normalize:dt,denormalize:jn},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],b=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=b,e[t+3]=g;return}if(d!==g||l!==u||c!==f||h!==b){let m=1-o,p=l*u+c*f+h*b+d*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E}let v=o*y;if(l=l*m+u*v,c=c*m+f*v,h=h*m+b*v,d=d*m+g*v,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],b=r[a+3];return e[t]=o*b+h*d+l*f-c*u,e[t+1]=l*b+h*u+c*d-o*f,e[t+2]=c*b+h*f+o*u-l*d,e[t+3]=h*b-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),b=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*b,this._y=c*f*d-u*h*b,this._z=c*h*b+u*f*d,this._w=c*h*d-u*f*b;break;case"YXZ":this._x=u*h*d+c*f*b,this._y=c*f*d-u*h*b,this._z=c*h*b-u*f*d,this._w=c*h*d+u*f*b;break;case"ZXY":this._x=u*h*d-c*f*b,this._y=c*f*d+u*h*b,this._z=c*h*b+u*f*d,this._w=c*h*d-u*f*b;break;case"ZYX":this._x=u*h*d-c*f*b,this._y=c*f*d+u*h*b,this._z=c*h*b-u*f*d,this._w=c*h*d+u*f*b;break;case"YZX":this._x=u*h*d+c*f*b,this._y=c*f*d+u*h*b,this._z=c*h*b-u*f*d,this._w=c*h*d-u*f*b;break;case"XZY":this._x=u*h*d-c*f*b,this._y=c*f*d-u*h*b,this._z=c*h*b+u*f*d,this._w=c*h*d+u*f*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new N,Kd=new Ht,qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],b=n[8],g=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],E=s[2],w=s[5],S=s[8];return r[0]=a*g+o*y+l*E,r[3]=a*m+o*_+l*w,r[6]=a*p+o*v+l*S,r[1]=c*g+h*y+d*E,r[4]=c*m+h*_+d*w,r[7]=c*p+h*v+d*S,r[2]=u*g+f*y+b*E,r[5]=u*m+f*_+b*w,r[8]=u*p+f*v+b*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,b=t*d+n*u+s*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return e[0]=d*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new qe;function au(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=yr("canvas");return i.style.display="block",i}var Jd={};function vr(i){i in Jd||(Jd[i]=!0,console.warn(i))}function Sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let i={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tn]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Zd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Zd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var et=Tg();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=yr("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ag=0,sh=new N,Jt=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Kt,a=Nn,o=gn,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Kn(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Xh;Jt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],b=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(b+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,E=(p+1)/2,w=(h+u)/4,S=(d+g)/4,T=(b+m)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=S/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-b)*(m-b)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-b)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),yo.subVectors(this.max,aa),nr.subVectors(e.a,aa),ir.subVectors(e.b,aa),sr.subVectors(e.c,aa),Vi.subVectors(ir,nr),Wi.subVectors(sr,ir),_s.subVectors(nr,sr);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-_s.z,_s.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,_s.z,0,-_s.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-_s.y,_s.x,0];return!rh(t,nr,ir,sr,yo)||(t=[1,0,0,0,1,0,0,0,1],!rh(t,nr,ir,sr,yo))?!1:(vo.crossVectors(Vi,Wi),t=[vo.x,vo.y,vo.z],rh(t,nr,ir,sr,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,bo=new on,nr=new N,ir=new N,sr=new N,Vi=new N,Wi=new N,_s=new N,aa=new N,yo=new N,vo=new N,xs=new N;function rh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rg=new on,oa=new N,ah=new N,_n=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(ah)),this.expandByPoint(oa.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new N,oh=new N,_o=new N,qi=new N,ch=new N,xo=new N,lh=new N,Zi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oh.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=qi.dot(this.direction),l=-qi.dot(_o),c=qi.lengthSq(),h=Math.abs(1-a*a),d,u,f,b;if(h>0)if(d=a*l-o,u=a*o-l,b=r*h,d>=0)if(u>=-b)if(u<=b){let g=1/h;d*=g,u*=g,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-b?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=b?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oh).addScaledVector(_o,u),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){ch.subVectors(t,e),xo.subVectors(n,e),lh.crossVectors(ch,xo);let a=this.direction.dot(lh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,e);let l=o*this.direction.dot(xo.crossVectors(qi,xo));if(l<0)return null;let c=o*this.direction.dot(ch.cross(qi));if(c<0||l+c>a)return null;let h=-o*qi.dot(lh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,b,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,b,g,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,b,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=b,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,b=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+b*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=b+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,b=c*h,g=c*d;t[0]=u+g*o,t[4]=b*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-b,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,b=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=b+f*o,t[1]=f+b*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,b=o*h,g=o*d;t[0]=l*h,t[4]=b*c-f,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=f*c-b,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,b=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=b*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+b,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,f=a*c,b=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=f*d-b,t[2]=b*d-f,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),$i.crossVectors(n,Pn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),$i.crossVectors(n,Pn)),$i.normalize(),Mo.crossVectors(Pn,$i),s[0]=$i.x,s[4]=Mo.x,s[8]=Pn.x,s[1]=$i.y,s[5]=Mo.y,s[9]=Pn.y,s[2]=$i.z,s[6]=Mo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],b=n[2],g=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],E=n[15],w=s[0],S=s[4],T=s[8],M=s[12],x=s[1],R=s[5],P=s[9],D=s[13],O=s[2],V=s[6],z=s[10],Z=s[14],B=s[3],Q=s[7],ce=s[11],be=s[15];return r[0]=a*w+o*x+l*O+c*B,r[4]=a*S+o*R+l*V+c*Q,r[8]=a*T+o*P+l*z+c*ce,r[12]=a*M+o*D+l*Z+c*be,r[1]=h*w+d*x+u*O+f*B,r[5]=h*S+d*R+u*V+f*Q,r[9]=h*T+d*P+u*z+f*ce,r[13]=h*M+d*D+u*Z+f*be,r[2]=b*w+g*x+m*O+p*B,r[6]=b*S+g*R+m*V+p*Q,r[10]=b*T+g*P+m*z+p*ce,r[14]=b*M+g*D+m*Z+p*be,r[3]=y*w+_*x+v*O+E*B,r[7]=y*S+_*R+v*V+E*Q,r[11]=y*T+_*P+v*z+E*ce,r[15]=y*M+_*D+v*Z+E*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],b=e[3],g=e[7],m=e[11],p=e[15];return b*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+g*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],b=e[12],g=e[13],m=e[14],p=e[15],y=d*m*c-g*u*c+g*l*f-o*m*f-d*l*p+o*u*p,_=b*u*c-h*m*c-b*l*f+a*m*f+h*l*p-a*u*p,v=h*g*c-b*d*c+b*o*f-a*g*f-h*o*p+a*d*p,E=b*d*l-h*g*l-b*o*u+a*g*u+h*o*m-a*d*m,w=t*y+n*_+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=y*S,e[1]=(g*u*r-d*m*r-g*s*f+n*m*f+d*s*p-n*u*p)*S,e[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*S,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*S,e[4]=_*S,e[5]=(h*m*r-b*u*r+b*s*f-t*m*f-h*s*p+t*u*p)*S,e[6]=(b*l*r-a*m*r-b*s*c+t*m*c+a*s*p-t*l*p)*S,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*S,e[8]=v*S,e[9]=(b*d*r-h*g*r-b*n*f+t*g*f+h*n*p-t*d*p)*S,e[10]=(a*g*r-b*o*r+b*n*c-t*g*c-a*n*p+t*o*p)*S,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*f-t*o*f)*S,e[12]=E*S,e[13]=(h*g*s-b*d*s+b*n*u-t*g*u-h*n*m+t*d*m)*S,e[14]=(b*o*s-a*g*s-b*n*l+t*g*l+a*n*m-t*o*m)*S,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,b=r*d,g=a*h,m=a*d,p=o*d,y=l*c,_=l*h,v=l*d,E=n.x,w=n.y,S=n.z;return s[0]=(1-(g+p))*E,s[1]=(f+v)*E,s[2]=(b-_)*E,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(b+_)*S,s[9]=(m-y)*S,s[10]=(1-(u+g))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),o=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,h=1/a,d=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),b,g;if(l)b=r/(a-r),g=a*r/(a-r);else if(o===Yn)b=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===va)b=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),b,g;if(l)b=1/(a-r),g=a/(a-r);else if(o===Yn)b=-2/(a-r),g=-(a+r)/(a-r);else if(o===va)b=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new N,$n=new We,Cg=new N(0,0,0),Ig=new N(1,1,1),$i=new N,Mo=new N,Pn=new N,ef=new We,tf=new Ht,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tf.setFromEuler(this),this.setFromQuaternion(tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,nf=new N,ar=new Ht,wi=new We,So=new N,ca=new N,Lg=new N,Dg=new Ht,sf=new N(1,0,0),rf=new N(0,1,0),af=new N(0,0,1),of={type:"added"},Ng={type:"removed"},or={type:"childadded",child:null},hh={type:"childremoved",child:null},Tt=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new cn,n=new Ht,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new qe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(rf,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return nf.copy(e).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(rf,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ca,So,this.up):wi.lookAt(So,ca,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(wi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new N,Ti=new N,uh=new N,Ei=new N,cr=new N,lr=new N,cf=new N,dh=new N,fh=new N,ph=new N,mh=new ct,gh=new ct,bh=new ct,Yi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),Ti.subVectors(n,t),uh.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Ti),l=Xn.dot(uh),c=Ti.dot(Ti),h=Ti.dot(uh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,b=(a*h-o*l)*u;return r.set(1-f-b,b,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return mh.setScalar(0),gh.setScalar(0),bh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,n),bh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),Ti.subVectors(e,t),Xn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Xn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,n),lr.subVectors(r,n),dh.subVectors(e,n);let l=cr.dot(dh),c=lr.dot(dh);if(l<=0&&c<=0)return t.copy(n);fh.subVectors(e,s);let h=cr.dot(fh),d=lr.dot(fh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(cr,a);ph.subVectors(e,r);let f=cr.dot(ph),b=lr.dot(ph);if(b>=0&&f<=b)return t.copy(r);let g=f*c-l*b;if(g<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(n).addScaledVector(lr,o);let m=h*b-f*d;if(m<=0&&d-h>=0&&f-b>=0)return cf.subVectors(r,s),o=(d-h)/(d-h+(f-b)),t.copy(s).addScaledVector(cf,o);let p=1/(m+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(cr,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=su(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yh(a,r,e+1/3),this.g=yh(a,r,e),this.b=yh(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return et.workingToColorSpace(an.copy(this),e),Math.round(Ye(an.r*255,0,255))*65536+Math.round(Ye(an.g*255,0,255))*256+Math.round(Ye(an.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=wt){et.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(wo);let n=ma(Xi.h,wo.h,t),s=ma(Xi.s,wo.s,t),r=ma(Xi.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Me;Me.NAMES=wp;var kg=0,mn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Ts,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Wo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new N,To=new Ee,Fg=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}};var xa=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ug=0,Hn=new We,vh=new Tt,hr=new N,Ln=new on,la=new on,Yt=new N,Ft=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?Ma:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Ln.min,la.min),Ln.expandByPoint(Yt),Yt.addVectors(Ln.max,la.max),Ln.expandByPoint(Yt)):(Ln.expandByPoint(la.min),Ln.expandByPoint(la.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),Yt.add(hr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new N,l[T]=new N;let c=new N,h=new N,d=new N,u=new Ee,f=new Ee,b=new Ee,g=new N,m=new N;function p(T,M,x){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),b.fromBufferAttribute(r,x),h.sub(c),d.sub(c),f.sub(u),b.sub(u);let R=1/(f.x*b.y-b.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-b.x).multiplyScalar(R),o[T].add(g),o[M].add(g),o[x].add(g),l[T].add(m),l[M].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,M=y.length;T<M;++T){let x=y[T],R=x.start,P=x.count;for(let D=R,O=R+P;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new N,v=new N,E=new N,w=new N;function S(T){E.fromBufferAttribute(s,T),w.copy(E);let M=o[T];_.copy(M),_.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(w,M);let R=v.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,R)}for(let T=0,M=y.length;T<M;++T){let x=y[T],R=x.start,P=x.count;for(let D=R,O=R+P;D<O;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,b=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)u[b++]=c[f++]}return new xt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lf=new We,Ms=new Zi,Eo=new _n,hf=new N,Ao=new N,Ro=new N,Co=new N,_h=new N,Io=new N,uf=new N,Po=new N,Ke=class extends Tt{constructor(e=new Ft,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(_h.fromBufferAttribute(d,e),a?Io.addScaledVector(_h,h):Io.addScaledVector(_h.sub(t),h))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Eo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Eo,hf)===null||Ms.origin.distanceToSquared(hf)>(e.far-e.near)**2))&&(lf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,g=u.length;b<g;b++){let m=u[b],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=_;v<E;v+=3){let w=o.getX(v),S=o.getX(v+1),T=o.getX(v+2);s=Lo(this,p,e,n,c,h,d,w,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=b,p=g;m<p;m+=3){let y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=Lo(this,a,e,n,c,h,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let b=0,g=u.length;b<g;b++){let m=u[b],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=_;v<E;v+=3){let w=v,S=v+1,T=v+2;s=Lo(this,p,e,n,c,h,d,w,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=b,p=g;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Lo(this,a,e,n,c,h,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Og(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Dn,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let h=Og(i,e,t,n,Ao,Ro,Co,uf);if(h){let d=new N;Yi.getBarycoord(uf,Ao,Ro,Co,d),s&&(h.uv=Yi.getInterpolatedAttribute(s,o,l,c,d,new Ee)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,o,l,c,d,new Ee)),a&&(h.normal=Yi.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Yi.getNormal(Ao,Ro,Co,u.normal),h.face=u,h.barycoord=d}return h}var Qi=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2));function b(g,m,p,y,_,v,E,w,S,T,M){let x=v/S,R=E/T,P=v/2,D=E/2,O=w/2,V=S+1,z=T+1,Z=0,B=0,Q=new N;for(let ce=0;ce<z;ce++){let be=ce*R-D;for(let Ge=0;Ge<V;Ge++){let st=Ge*x-P;Q[g]=st*y,Q[m]=be*_,Q[p]=O,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ge/S),d.push(1-ce/T),Z+=1}}for(let ce=0;ce<T;ce++)for(let be=0;be<S;be++){let Ge=u+be+V*ce,st=u+be+V*(ce+1),rt=u+(be+1)+V*(ce+1),Je=u+(be+1)+V*ce;l.push(Ge,st,Je),l.push(st,rt,Je),B+=6}o.addGroup(f,B,M),f+=B,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Tp={clone:Os,merge:ln},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sa=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,df=new Ee,ff=new Ee,Pt=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,df,ff),t.subVectors(ff,df)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,dr=1,Yo=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(ur,dr,e,t);s.layers=this.layers,this.add(s);let r=new Pt(ur,dr,e,t);r.layers=this.layers,this.add(r);let a=new Pt(ur,dr,e,t);a.layers=this.layers,this.add(a);let o=new Pt(ur,dr,e,t);o.layers=this.layers,this.add(o);let l=new Pt(ur,dr,e,t);l.layers=this.layers,this.add(l);let c=new Pt(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},wa=class extends Jt{constructor(e=[],t=ks,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qi(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ui});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Kt),new Yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,b=.005;c.inputState.pinching&&u>f+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ii=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new N,wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var pf=new N,mf=new ct,gf=new ct,Vg=new N,bf=new We,Do=new N,xh=new _n,yf=new We,Mh=new Zi,Ta=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),e.ray.intersectsSphere(xh)!==!1&&(yf.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,e),gf.fromBufferAttribute(s.attributes.skinWeight,e),pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gf.getComponent(r);if(a!==0){let o=mf.getComponent(r);bf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vg.copy(pf).applyMatrix4(bf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new We,Wg=new We,Ea=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Wg;vf.multiplyMatrices(o,t[r]),vf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new es(t,e,e,gn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ts=class extends xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new We,_f=new We,No=[],xf=new on,qg=new We,ha=new Ke,ua=new _n,Is=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),xf.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ua.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),_f.multiplyMatrices(n,fr),ha.matrixWorld=_f,ha.raycast(e,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=r,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,Ic,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new N,$g=new N,Xg=new qe,ri=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sh.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new _n,jg=new Ee(.5,.5),ko=new N,Er=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],b=r[8],g=r[9],m=r[10],p=r[11],y=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-b,E-y).normalize(),s[1].setComponents(c+a,f+h,p+b,E+y).normalize(),s[2].setComponents(c+o,f+d,p+g,E+_).normalize(),s[3].setComponents(c-o,f-d,p-g,E-_).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,p-m,E-v).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-v).normalize(),t===Yn)s[5].setComponents(c+l,f+u,p+m,E+v).normalize();else if(t===va)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=jg.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new N,Zo=new N,Mf=new We,da=new Zi,Fo=new _n,wh=new N,Sf=new N,Ps=class extends Tt{constructor(e=new Ft,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jo.distanceTo(Zo);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Mf.copy(s).invert(),da.copy(e.ray).applyMatrix4(Mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let g=f,m=b-1;g<m;g+=c){let p=h.getX(g),y=h.getX(g+1),_=Uo(this,e,da,l,p,y,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(b-1),m=h.getX(f),p=Uo(this,e,da,l,g,m,b-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let g=f,m=b-1;g<m;g+=c){let p=Uo(this,e,da,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Uo(this,e,da,l,b-1,f,b-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Zo,wh,Sf)>n)return;wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:Sf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wf=new N,Tf=new N,Aa=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wf.fromBufferAttribute(t,s),Tf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wf.distanceTo(Tf);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new We,Fh=new Zi,Oo=new _n,Bo=new N,Ls=class extends Tt{constructor(e=new Ft,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Ef.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let b=u,g=f;b<g;b++){let m=c.getX(b);Bo.fromBufferAttribute(d,m),Af(Bo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let b=u,g=f;b<g;b++)Bo.fromBufferAttribute(d,b),Af(Bo,b,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(i,e,t,n,s,r,a){let o=Fh.distanceSqToPoint(i);if(o<t){let l=new N;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends Jt{constructor(e,t,n=is,s,r,a,o=en,l=en,c,h=br,d=1){if(h!==br&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pa=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new We;for(let f=0;f<=e;f++){let b=f/e;s[f]=this.getTangentAt(b,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,b))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let b=1;b<=e;b++)r[b].applyMatrix4(l.makeRotationAxis(s[b],f*b)),a[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},La=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends La{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var zo=new N,Th=new cu,Eh=new cu,Ah=new cu,Cr=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),c=zo);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),b<1e-4&&(b=g),m<1e-4&&(m=g),Th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,b,g,m),Eh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,b,g,m),Ah.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,b,g,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Eh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ah.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Th.calc(l),Eh.calc(l),Ah.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Yg(i,e){let t=1-i;return t*t*e}function Kg(i,e){return 2*(1-i)*i*e}function Jg(i,e){return i*i*e}function ga(i,e,t,n){return Yg(i,e)+Kg(i,t)+Jg(i,n)}function Zg(i,e){let t=1-i;return t*t*t*e}function Qg(i,e){let t=1-i;return 3*t*t*i*e}function e0(i,e){return 3*(1-i)*i*i*e}function t0(i,e){return i*i*i*e}function ba(i,e,t,n,s){return Zg(i,e)+Qg(i,t)+e0(i,n)+t0(i,s)}var ec=class extends Gn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends Gn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y),ba(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Gn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Gn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Gn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Gn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y),ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Rf(o,l.x,c.x,h.x,d.x),Rf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},n0=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:Cr,CubicBezierCurve:ec,CubicBezierCurve3:tc,EllipseCurve:La,LineCurve:nc,LineCurve3:ic,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Da,SplineCurve:rc});var Ds=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],b=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let _=0;_<c;_++){let v=_*d-r;b.push(v,-y,0),g.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,v=y+c*(p+1),E=y+1+c*(p+1),w=y+1+c*p;f.push(_,v,w),f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new Lt(b,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jn=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],b=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let w=E/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+_*o),b.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(w+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],E=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(_,v,w),(p!==n-1||l<Math.PI)&&f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new Lt(b,3)),this.setAttribute("normal",new Lt(g,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Na=class i extends Ft{constructor(e=new Da(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ee,h=new N,d=[],u=[],f=[],b=[];g(),this.setIndex(b),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function g(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),p()}function m(_){h=e.getPointAt(_/t,h);let v=a.normals[_],E=a.binormals[_];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,T=Math.sin(S),M=-Math.cos(S);l.x=M*v.x+T*E.x,l.y=M*v.y+T*E.y,l.z=M*v.z+T*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let E=(s+1)*(_-1)+(v-1),w=(s+1)*_+(v-1),S=(s+1)*_+v,T=(s+1)*(_-1)+v;b.push(E,w,T),b.push(w,S,T)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new n0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mn=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends Mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Ep(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,o=2*t-n;break;case Nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:a=e,l=2*n-t;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(n-t)/(s-t),g=b*b,m=g*b,p=-u*m+2*u*g-u*b,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*b+1,_=(-1-f)*m+(1.5+f)*g+.5*b,v=f*m-f*g;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+y*a[c+E]+_*a[l+E]+v*a[d+E];return r}},lc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},hc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&i0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let b=0;b!==n;++b){let g=t[d+b];if(g!==t[u+b]||g!==t[f+b]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Rs;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=As;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var li=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="number";var uc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},hi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Sn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=As;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ui.prototype.ValueTypeName="vector";var Ua=class{constructor(e="",t=-1,n=[],s=up){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(a0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=s0(l);l=Cf(l,1,h),c=Cf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new li(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,b,g){if(f.length!==0){let m=[],p=[];Ep(f,m,p,b),m.length!==0&&g.push(new d(u,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},b;for(b=0;b<u.length;b++)if(u[b].morphTargets)for(let g=0;g<u[b].morphTargets.length;g++)f[u[b].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let y=0;y!==u[b].morphTargets.length;++y){let _=u[b];m.push(_.time),p.push(_.morphTarget===g?1:0)}s.push(new li(".morphTargetInfluence["+g+"]",m,p))}l=f.length*a}else{let f=".bones["+t[d].name+"]";n(ui,f+".position",u,"pos",s),n(hi,f+".quaternion",u,"rot",s),n(ui,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return ui;case"color":return Fa;case"quaternion":return hi;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r0(i.type);if(i.times===void 0){let t=[],n=[];Ep(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},dc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],b=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new dc,di=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},Uh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ai[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,b=f!==0,g=0,m=new ReadableStream({start(p){y();function y(){d.read().then(({done:_,value:v})=>{if(_)p.close();else{g+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:b,loaded:g,total:f});for(let w=0,S=h.length;w<S;w++){let T=h[w];T.onProgress&&T.onProgress(E)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Uh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(b=>f.decode(b))}}}).then(c=>{oi.add(`file:${e}`,c);let h=Ai[e];delete Ai[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ai[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,fc=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=pr.get(a);d===void 0&&(d=[],pr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=yr("img");function l(){h(),t&&t(this);let d=pr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),oi.remove(`image:${e}`);let u=pr.get(this)||[];for(let f=0;f<u.length;f++){let b=u[f];b.onError&&b.onError(d)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ni=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new fc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Pr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Rh=new We,If=new N,Pf=new N,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oh=class extends Oa{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ba=class extends Pr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lf=new We,fa=new N,Ch=new N,Bh=class extends Oa{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),Ch.copy(n.position),Ch.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ch),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),Lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf,n.coordinateSystem,n.reversedDepth)}},ki=class extends Pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ns=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends Oa{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ih=new WeakMap,za=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Ih.has(a)===!0)s&&s(Ih.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ih.set(l,c),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pc=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lu="\\[\\]\\.:\\/",o0=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",c0="[^"+lu.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",hu),h0=/(WCOD+)?/.source.replace("WCOD",c0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),f0=new RegExp("^"+l0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],Hh=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Hh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var Df=new We,Ha=class{constructor(e,t,n=0,s=1/0){this.ray=new Zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Df),this}intersectObject(e,t=!0,n=[]){return Gh(e,this,n,t),n.sort(Nf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gh(e[s],this,n,t);return n.sort(Nf),n}};function Nf(i,e){return i.distance-e.distance}function Gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gh(r[a],e,t,!0)}}function uu(i,e,t,n){let s=m0(n);switch(t){case Zh:return i*e;case Ic:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case Lc:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Dc:return i*e*4/s.components*s.byteLength;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Uc:return Math.max(i,16)*Math.max(e,8)/4;case Nc:case Fc:return Math.max(i,8)*Math.max(e,8)/2;case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case Zn:case jh:return{byteLength:1,components:1};case Dr:case Yh:case Nr:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case is:case Ac:case Tn:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,b)=>f.start-b.start);let u=0;for(let f=1;f<d.length;f++){let b=d[u],g=d[f];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,b=d.length;f<b;f++){let g=d[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,L0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,H0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,db=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ab=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$b=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ny=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ty=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ey=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Iy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ny=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Oy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,By=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$y=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ky=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:y0,alphahash_pars_fragment:v0,alphamap_fragment:_0,alphamap_pars_fragment:x0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:E0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:F0,color_fragment:U0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:z0,common:H0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:V0,displacementmap_pars_vertex:W0,displacementmap_vertex:q0,emissivemap_fragment:$0,emissivemap_pars_fragment:X0,colorspace_fragment:j0,colorspace_pars_fragment:Y0,envmap_fragment:K0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Z0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:hb,envmap_vertex:eb,fog_vertex:tb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ab,lights_lambert_fragment:ob,lights_lambert_pars_fragment:cb,lights_pars_begin:lb,lights_toon_fragment:ub,lights_toon_pars_fragment:db,lights_phong_fragment:fb,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:bb,lights_fragment_maps:yb,lights_fragment_end:vb,logdepthbuf_fragment:_b,logdepthbuf_pars_fragment:xb,logdepthbuf_pars_vertex:Mb,logdepthbuf_vertex:Sb,map_fragment:wb,map_pars_fragment:Tb,map_particle_fragment:Eb,map_particle_pars_fragment:Ab,metalnessmap_fragment:Rb,metalnessmap_pars_fragment:Cb,morphinstance_vertex:Ib,morphcolor_vertex:Pb,morphnormal_vertex:Lb,morphtarget_pars_vertex:Db,morphtarget_vertex:Nb,normal_fragment_begin:kb,normal_fragment_maps:Fb,normal_pars_fragment:Ub,normal_pars_vertex:Ob,normal_vertex:Bb,normalmap_pars_fragment:zb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Gb,clearcoat_pars_fragment:Vb,iridescence_pars_fragment:Wb,opaque_fragment:qb,packing:$b,premultiplied_alpha_fragment:Xb,project_vertex:jb,dithering_fragment:Yb,dithering_pars_fragment:Kb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:Zb,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:ay,specularmap_fragment:oy,specularmap_pars_fragment:cy,tonemapping_fragment:ly,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:by,background_frag:yy,backgroundCube_vert:vy,backgroundCube_frag:_y,cube_vert:xy,cube_frag:My,depth_vert:Sy,depth_frag:wy,distanceRGBA_vert:Ty,distanceRGBA_frag:Ey,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Iy,meshbasic_vert:Py,meshbasic_frag:Ly,meshlambert_vert:Dy,meshlambert_frag:Ny,meshmatcap_vert:ky,meshmatcap_frag:Fy,meshnormal_vert:Uy,meshnormal_frag:Oy,meshphong_vert:By,meshphong_frag:zy,meshphysical_vert:Hy,meshphysical_frag:Gy,meshtoon_vert:Vy,meshtoon_frag:Wy,points_vert:qy,points_frag:$y,shadow_vert:Xy,shadow_frag:jy,sprite_vert:Yy,sprite_frag:Ky},ue={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},pi={basic:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ln([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ln([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ln([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ln([ue.points,ue.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ln([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ln([ue.common,ue.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ln([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ln([ue.sprite,ue.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:ln([ue.common,ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:ln([ue.lights,ue.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pi.physical={uniforms:ln([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ll={r:0,b:0,g:0},Bs=new cn,Jy=new We;function Zy(i,e,t,n,s,r,a){let o=new Me(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function b(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function g(_){let v=!1,E=b(_);E===null?p(o,l):E&&E.isColor&&(p(E,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let E=b(v);E&&(E.isCubeTexture||E.mapping===Va)?(h===void 0&&(h=new Ke(new Qi(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Os(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(v.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Bs)),h.material.toneMapped=et.getTransfer(E.colorSpace)!==ft,(d!==E||u!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ke(new Ds(2,2),new Gt({name:"BackgroundMaterial",uniforms:Os(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=et.getTransfer(E.colorSpace)!==ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(ll,ou(i)),n.buffers.color.setClear(ll.r,ll.g,ll.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m,dispose:y}}function Qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,R,P,D,O){let V=!1,z=d(D,P,R);r!==z&&(r=z,c(r.object)),V=f(x,D,P,O),V&&b(x,D,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(x,R,P,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,R,P){let D=P.wireframe===!0,O=n[x.id];O===void 0&&(O={},n[x.id]=O);let V=O[R.id];V===void 0&&(V={},O[R.id]=V);let z=V[D];return z===void 0&&(z=u(l()),V[D]=z),z}function u(x){let R=[],P=[],D=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,R,P,D){let O=r.attributes,V=R.attributes,z=0,Z=P.getAttributes();for(let B in Z)if(Z[B].location>=0){let ce=O[B],be=V[B];if(be===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(be=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(be=x.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function b(x,R,P,D){let O={},V=R.attributes,z=0,Z=P.getAttributes();for(let B in Z)if(Z[B].location>=0){let ce=V[B];ce===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),O[B]=be,z++}r.attributes=O,r.attributesNum=z,r.index=D}function g(){let x=r.newAttributes;for(let R=0,P=x.length;R<P;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){let P=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;P[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),O[x]!==R&&(i.vertexAttribDivisor(x,R),O[x]=R)}function y(){let x=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==x[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function _(x,R,P,D,O,V,z){z===!0?i.vertexAttribIPointer(x,R,P,O,V):i.vertexAttribPointer(x,R,P,D,O,V)}function v(x,R,P,D){g();let O=D.attributes,V=P.getAttributes(),z=R.defaultAttributeValues;for(let Z in V){let B=V[Z];if(B.location>=0){let Q=O[Z];if(Q===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let ce=Q.normalized,be=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;let st=Ge.buffer,rt=Ge.type,Je=Ge.bytesPerElement,j=rt===i.INT||rt===i.UNSIGNED_INT||Q.gpuType===Ac;if(Q.isInterleavedBufferAttribute){let ee=Q.data,ye=ee.stride,ke=Q.offset;if(ee.isInstancedInterleavedBuffer){for(let G=0;G<B.locationSize;G++)p(B.location+G,ee.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let G=0;G<B.locationSize;G++)m(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,st);for(let G=0;G<B.locationSize;G++)_(B.location+G,be/B.locationSize,rt,ce,ye*Je,(ke+be/B.locationSize*G)*Je,j)}else{if(Q.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)p(B.location+ee,Q.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ee=0;ee<B.locationSize;ee++)_(B.location+ee,be/B.locationSize,rt,ce,be*Je,be/B.locationSize*ee*Je,j)}}else if(z!==void 0){let ce=z[Z];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(B.location,ce);break;case 3:i.vertexAttrib3fv(B.location,ce);break;case 4:i.vertexAttrib4fv(B.location,ce);break;default:i.vertexAttrib1fv(B.location,ce)}}}}y()}function E(){T();for(let x in n){let R=n[x];for(let P in R){let D=R[P];for(let O in D)h(D[O].object),delete D[O];delete R[P]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let P in R){let D=R[P];for(let O in D)h(D[O].object),delete D[O];delete R[P]}delete n[x.id]}function S(x){for(let R in n){let P=n[R];if(P[x.id]===void 0)continue;let D=P[x.id];for(let O in D)h(D[O].object),delete D[O];delete P[x.id]}}function T(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function ev(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let b=0;b<d;b++)f+=h[b];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let b=0;b<c.length;b++)a(c[b],h[b],u[b]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let b=0;for(let g=0;g<d;g++)b+=h[g]*u[g];t.update(b,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==gn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let T=S===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Zn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Tn&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=b>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function nv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let b=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||b===null||b.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(b,u,_,f);for(let E=0;E!==_;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,b){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,b!==!0||m===null){let p=f+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==g;++_,v+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function iv(i){let e=new WeakMap;function t(a,o){return o===wc?a.mapping=ks:o===Tc&&(a.mapping=Fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===wc||o===Tc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Br=4,Rp=[.125,.215,.35,.446,.526,.582],Gs=20,du=new Ns,Cp=new Me,fu=null,pu=0,mu=0,gu=!1,Hs=(1+Math.sqrt(5))/2,Or=1/Hs,Ip=[new N(-Hs,Or,0),new N(Hs,Or,0),new N(-Or,0,Hs),new N(Or,0,Hs),new N(0,Hs,-Or),new N(0,Hs,Or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],sv=new N,Hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sv}=r;fu=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,pu,mu),this._renderer.xr.enabled=gu,e.scissorTest=!1,hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Nr,format:gn,colorSpace:tn,depthBuffer:!1},s=Pp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rv(r)),this._blurMaterial=av(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,du)}_sceneToCubeUV(e,t,n,s,r){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Cp),d.toneMapping=Oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let g=new xn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new Ke(new Qi,g),p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Cp),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;hl(s,v*E,_>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ip[(s-r-1)%Ip.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ke(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),g=r/b,m=isFinite(r)?1+Math.floor(h*g):Gs;m>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],y=0;for(let S=0;S<Gs;++S){let T=S/g,M=Math.exp(-T*T/2);p.push(M),S===0?y+=M:S<m&&(y+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=b,u.mipInt.value=_-n;let v=this._sizeLods[s],E=3*v*(s>_-Br?s-_+Br:0),w=4*(this._cubeSize-v);hl(t,E,w,3*v,2*v),l.setRenderTarget(t),l.render(d,du)}};function rv(i){let e=[],t=[],n=[],s=i,r=i-Br+1+Rp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Br?l=Rp[a-i+Br-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,b=6,g=3,m=2,p=1,y=new Float32Array(g*b*f),_=new Float32Array(m*b*f),v=new Float32Array(p*b*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,T=w>2?0:-1,M=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(M,g*b*w),_.set(u,m*b*w);let x=[w,w,w,w,w,w];v.set(x,p*b*w)}let E=new Ft;E.setAttribute("position",new xt(y,g)),E.setAttribute("uv",new xt(_,m)),E.setAttribute("faceIndex",new xt(v,p)),e.push(E),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pp(i,e,t){let n=new ci(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function av(i,e,t){let n=new Float32Array(Gs),s=new N(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Lp(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Dp(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ov(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===wc||l===Tc,h=l===ks||l===Fs;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Hr(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Hr(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let b in u.attributes)e.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,b=d.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let _=0,v=y.length;_<v;_+=3){let E=y[_+0],w=y[_+1],S=y[_+2];u.push(E,w,w,S,S,E)}}else if(b!==void 0){let y=b.array;g=b.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let E=_+0,w=_+1,S=_+2;u.push(E,w,w,S,S,E)}}else return;let m=new(au(u)?Ma:xa)(u,1);m.version=g;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function hv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,b){b!==0&&(i.drawElementsInstanced(n,f,r,u*a,b),t.update(f,n,b))}function h(u,f,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,b);let m=0;for(let p=0;p<b;p++)m+=f[p];t.update(m,n,1)}function d(u,f,b,g){if(b===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,g,0,b);let p=0;for(let y=0;y<b;y++)p+=f[y]*g[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dv(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let M=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),b===!0&&(_=2),g===!0&&(_=3);let v=o.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*E*4*d),S=new _a(w,v,E,d);S.type=Tn,S.needsUpdate=!0;let T=_*4;for(let x=0;x<d;x++){let R=m[x],P=p[x],D=y[x],O=v*E*4*x;for(let V=0;V<R.count;V++){let z=V*T;f===!0&&(s.fromBufferAttribute(R,V),w[O+z+0]=s.x,w[O+z+1]=s.y,w[O+z+2]=s.z,w[O+z+3]=0),b===!0&&(s.fromBufferAttribute(P,V),w[O+z+4]=s.x,w[O+z+5]=s.y,w[O+z+6]=s.z,w[O+z+7]=0),g===!0&&(s.fromBufferAttribute(D,V),w[O+z+8]=s.x,w[O+z+9]=s.y,w[O+z+10]=s.z,w[O+z+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new Ee(v,E)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let b=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Zp=new Jt,Np=new Ca(1,1),Qp=new _a,em=new jo,tm=new wa,kp=[],Fp=[],Up=new Float32Array(16),Op=new Float32Array(9),Bp=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kp[s];if(r===void 0&&(r=new Float32Array(s),kp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=Fp[e];t===void 0&&(t=new Int32Array(e),Fp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),qt(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Op.set(n),i.uniformMatrix3fv(this.addr,!1,Op),qt(t,n)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),qt(t,n)}}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Np.compareFunction=nu,r=Np):r=Zp,t.setTexture2D(e||r,s)}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||em,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||tm,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qp,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return bv;case 35674:return yv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Ev;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function kv(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fv(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Uv(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ov(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bv(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hv(i,e){i.uniform1iv(this.addr,e)}function Gv(i,e){i.uniform2iv(this.addr,e)}function Vv(i,e){i.uniform3iv(this.addr,e)}function Wv(i,e){i.uniform4iv(this.addr,e)}function qv(i,e){i.uniform1uiv(this.addr,e)}function $v(i,e){i.uniform2uiv(this.addr,e)}function Xv(i,e){i.uniform3uiv(this.addr,e)}function jv(i,e){i.uniform4uiv(this.addr,e)}function Yv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zp,r[a])}function Kv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||em,r[a])}function Jv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||tm,r[a])}function Zv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qp,r[a])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return kv;case 35665:return Fv;case 35666:return Uv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return $v;case 36295:return Xv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Zv}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function zp(i,e){i.seq.push(e),i.map[e.id]=e}function e_(i,e,t){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zp(t,c===void 0?new yu(o,i,e):new vu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new _u(o),zp(t,d)),t=d}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);e_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t_=37297,n_=0;function i_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gp=new qe;function s_(i){et._getMatrix(Gp,et.workingColorSpace,i);let e=`mat3( ${Gp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(e),o)}else return r}function r_(i,e){let t=s_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(i,e){let t;switch(e){case sp:t="Linear";break;case rp:t="Reinhard";break;case ap:t="Cineon";break;case Sc:t="ACESFilmic";break;case cp:t="AgX";break;case lp:t="Neutral";break;case op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new N;function o_(){et.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function l_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ya(i){return i!==""}function Wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(u_,f_)}var d_=new Map;function f_(i,e){let t=je[e];if(t===void 0){let n=d_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xu(t)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(i){return i.replace(p_,m_)}function m_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function g_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function b_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Fs:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function v_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mc:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function __(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g_(t),c=b_(t),h=y_(t),d=v_(t),u=__(t),f=c_(t),b=l_(r),g=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?je.tonemapping_pars_fragment:"",t.toneMapping!==Oi?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=xu(a),a=Wp(a,t),a=qp(a,t),o=xu(o),o=Wp(o,t),o=qp(o,t),a=$p(a),o=$p(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+a,v=y+p+o,E=Hp(s,s.VERTEX_SHADER,_),w=Hp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,E),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(w)||"",V=P.trim(),z=D.trim(),Z=O.trim(),B=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,w);else{let ce=Vp(s,E,"vertex"),be=Vp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ce+`
`+be)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||Z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(E),s.deleteShader(w),T=new zr(s,g),M=h_(s,g)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,t_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var M_=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}};function S_(i,e,t,n,s,r,a){let o=new xr,l=new Mu,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,R,P,D){let O=P.fog,V=D.geometry,z=M.isMeshStandardMaterial?P.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),B=Z&&Z.mapping===Va?Z.image.height:null,Q=b[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=ce!==void 0?ce.length:0,Ge=0;V.morphAttributes.position!==void 0&&(Ge=1),V.morphAttributes.normal!==void 0&&(Ge=2),V.morphAttributes.color!==void 0&&(Ge=3);let st,rt,Je,j;if(Q){let ut=pi[Q];st=ut.vertexShader,rt=ut.fragmentShader}else st=M.vertexShader,rt=M.fragmentShader,l.update(M),Je=l.getVertexShaderID(M),j=l.getFragmentShaderID(M);let ee=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,G=D.isBatchedMesh===!0,he=!!M.map,it=!!M.matcap,L=!!Z,ht=!!M.aoMap,He=!!M.lightMap,Ne=!!M.bumpMap,we=!!M.normalMap,At=!!M.displacementMap,Te=!!M.emissiveMap,Xe=!!M.metalnessMap,jt=!!M.roughnessMap,kt=M.anisotropy>0,I=M.clearcoat>0,A=M.dispersion>0,H=M.iridescence>0,Y=M.sheen>0,te=M.transmission>0,X=kt&&!!M.anisotropyMap,Ie=I&&!!M.clearcoatMap,oe=I&&!!M.clearcoatNormalMap,Ae=I&&!!M.clearcoatRoughnessMap,Re=H&&!!M.iridescenceMap,se=H&&!!M.iridescenceThicknessMap,pe=Y&&!!M.sheenColorMap,Oe=Y&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,de=!!M.specularColorMap,$e=!!M.specularIntensityMap,k=te&&!!M.transmissionMap,re=te&&!!M.thicknessMap,le=!!M.gradientMap,_e=!!M.alphaMap,ne=M.alphaTest>0,K=!!M.alphaHash,Se=!!M.extensions,Ve=Oi;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let _t={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:st,fragmentShader:rt,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:G,batchingColor:G&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tn,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:it,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:B,aoMap:ht,lightMap:He,bumpMap:Ne,normalMap:we,displacementMap:u&&At,emissiveMap:Te,normalMapObjectSpace:we&&M.normalMapType===pp,normalMapTangentSpace:we&&M.normalMapType===cl,metalnessMap:Xe,roughnessMap:jt,anisotropy:kt,anisotropyMap:X,clearcoat:I,clearcoatMap:Ie,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ae,dispersion:A,iridescence:H,iridescenceMap:Re,iridescenceThicknessMap:se,sheen:Y,sheenColorMap:pe,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:de,specularIntensityMap:$e,transmission:te,transmissionMap:k,thicknessMap:re,gradientMap:le,opaque:M.transparent===!1&&M.blending===Ts&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:K,combine:M.combine,mapUv:he&&g(M.map.channel),aoMapUv:ht&&g(M.aoMap.channel),lightMapUv:He&&g(M.lightMap.channel),bumpMapUv:Ne&&g(M.bumpMap.channel),normalMapUv:we&&g(M.normalMap.channel),displacementMapUv:At&&g(M.displacementMap.channel),emissiveMapUv:Te&&g(M.emissiveMap.channel),metalnessMapUv:Xe&&g(M.metalnessMap.channel),roughnessMapUv:jt&&g(M.roughnessMap.channel),anisotropyMapUv:X&&g(M.anisotropyMap.channel),clearcoatMapUv:Ie&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(M.sheenRoughnessMap.channel),specularMapUv:Ce&&g(M.specularMap.channel),specularColorMapUv:de&&g(M.specularColorMap.channel),specularIntensityMapUv:$e&&g(M.specularIntensityMap.channel),transmissionMapUv:k&&g(M.transmissionMap.channel),thicknessMapUv:re&&g(M.thicknessMap.channel),alphaMapUv:_e&&g(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(we||kt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(he||_e),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(x,M),_(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function _(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let x=b[M.type],R;if(x){let P=pi[x];R=Tp.clone(P.uniforms)}else R=M.uniforms;return R}function E(M,x){let R;for(let P=0,D=h.length;P<D;P++){let O=h[P];if(O.cacheKey===x){R=O,++R.usedTimes;break}}return R===void 0&&(R=new x_(i,x,M,r),h.push(R)),R}function w(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:T}}function w_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,f,b,g,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=b,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function o(d,u,f,b,g,m){let p=a(d,u,f,b,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,b,g,m){let p=a(d,u,f,b,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||T_),n.length>1&&n.sort(u||jp),s.length>1&&s.sort(u||jp)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function E_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yp,i.set(n,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function A_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Me};break;case"SpotLight":t={position:new N,direction:new N,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function R_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C_=0;function I_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P_(i){let e=new A_,t=R_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new We,a=new We;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,b=0,g=0,m=0,p=0,y=0,_=0,v=0,E=0,w=0,S=0;c.sort(I_);for(let M=0,x=c.length;M<x;M++){let R=c[M],P=R.color,D=R.intensity,O=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*D,d+=P.g*D,u+=P.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);S++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,B=t.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=z,f++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(P).multiplyScalar(D),z.distance=O,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;let Z=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[g]=Z.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=V,v++}g++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(P).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Z=R.shadow,B=t.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,n.pointShadow[b]=B,n.pointShadowMap[b]=V,n.pointShadowMatrix[b]=R.shadow.matrix,_++}n.point[b]=z,b++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==f||T.pointLength!==b||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==E||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,T.directionalLength=f,T.pointLength=b,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=E,T.numLightProbes=S,n.version=C_++)}function l(c,h){let d=0,u=0,f=0,b=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[b];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Kp(i){let e=new P_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function L_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kp(i),e.set(s,[o])):r>=a.length?(o=new Kp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function k_(i,e,t){let n=new Er,s=new Ee,r=new Ee,a=new ct,o=new ac({depthPacking:fp}),l=new oc,c={},h=t.maxTextureSize,d={[Dn]:nn,[nn]:Dn,[wn]:wn},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:D_,fragmentShader:N_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let b=new Ft;b.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let p=this.type;this.render=function(w,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ui),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==fi&&this.type===fi,O=p===fi&&this.type!==fi;for(let V=0,z=w.length;V<z;V++){let Z=w[V],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||D===!0||O===!0){let be=this.type!==fi?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new ci(s.x,s.y,be),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ce=B.getViewportCount();for(let be=0;be<ce;be++){let Ge=B.getViewport(be);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),P.viewport(a),B.updateMatrices(Z,be),n=B.getFrustum(),v(S,T,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===fi&&y(B,T),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,R)};function y(w,S){let T=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,T,u,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,T,f,g,null)}function _(w,S,T,M){let x=null,R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=T.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=x.uuid,D=S.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let V=O[D];V===void 0&&(V=x.clone(),O[D]=V,S.addEventListener("dispose",E)),x=V}if(x.visible=S.visible,x.wireframe=S.wireframe,M===fi?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:d[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let P=i.properties.get(x);P.light=T}return x}function v(w,S,T,M,x){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===fi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let D=e.update(w),O=w.material;if(Array.isArray(O)){let V=D.groups;for(let z=0,Z=V.length;z<Z;z++){let B=V[z],Q=O[B.materialIndex];if(Q&&Q.visible){let ce=_(w,Q,M,x);w.onBeforeShadow(i,w,S,T,D,ce,B),i.renderBufferDirect(T,null,D,ce,w,B),w.onAfterShadow(i,w,S,T,D,ce,B)}}}else if(O.visible){let V=_(w,O,M,x);w.onBeforeShadow(i,w,S,T,D,V,null),i.renderBufferDirect(T,null,D,V,w,null),w.onAfterShadow(i,w,S,T,D,V,null)}}let P=w.children;for(let D=0,O=P.length;D<O;D++)v(P[D],S,T,M,x)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let M=c[T],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var F_={[mc]:gc,[bc]:_c,[yc]:xc,[Es]:vc,[gc]:mc,[_c]:bc,[xc]:yc,[vc]:Es};function U_(i,e){function t(){let k=!1,re=new ct,le=null,_e=new ct(0,0,0,0);return{setMask:function(ne){le!==ne&&!k&&(i.colorMask(ne,ne,ne,ne),le=ne)},setLocked:function(ne){k=ne},setClear:function(ne,K,Se,Ve,_t){_t===!0&&(ne*=Ve,K*=Ve,Se*=Ve),re.set(ne,K,Se,Ve),_e.equals(re)===!1&&(i.clearColor(ne,K,Se,Ve),_e.copy(re))},reset:function(){k=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,re=!1,le=null,_e=null,ne=null;return{setReversed:function(K){if(re!==K){let Se=e.get("EXT_clip_control");K?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),re=K;let Ve=ne;ne=null,this.setClear(Ve)}},getReversed:function(){return re},setTest:function(K){K?ee(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(K){le!==K&&!k&&(i.depthMask(K),le=K)},setFunc:function(K){if(re&&(K=F_[K]),_e!==K){switch(K){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=K}},setLocked:function(K){k=K},setClear:function(K){ne!==K&&(re&&(K=1-K),i.clearDepth(K),ne=K)},reset:function(){k=!1,le=null,_e=null,ne=null,re=!1}}}function s(){let k=!1,re=null,le=null,_e=null,ne=null,K=null,Se=null,Ve=null,_t=null;return{setTest:function(ut){k||(ut?ee(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(ut){re!==ut&&!k&&(i.stencilMask(ut),re=ut)},setFunc:function(ut,xi,si){(le!==ut||_e!==xi||ne!==si)&&(i.stencilFunc(ut,xi,si),le=ut,_e=xi,ne=si)},setOp:function(ut,xi,si){(K!==ut||Se!==xi||Ve!==si)&&(i.stencilOp(ut,xi,si),K=ut,Se=xi,Ve=si)},setLocked:function(ut){k=ut},setClear:function(ut){_t!==ut&&(i.clearStencil(ut),_t=ut)},reset:function(){k=!1,re=null,le=null,_e=null,ne=null,K=null,Se=null,Ve=null,_t=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],b=null,g=!1,m=null,p=null,y=null,_=null,v=null,E=null,w=null,S=new Me(0,0,0),T=0,M=!1,x=null,R=null,P=null,D=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=Z>=2);let Q=null,ce={},be=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),st=new ct().fromArray(be),rt=new ct().fromArray(Ge);function Je(k,re,le,_e){let ne=new Uint8Array(4),K=i.createTexture();i.bindTexture(k,K),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<le;Se++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(re+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return K}let j={};j[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Es),Ne(!1),we(Vh),ee(i.CULL_FACE),ht(Ui);function ee(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ye(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ke(k,re){return d[k]!==re?(i.bindFramebuffer(k,re),d[k]=re,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function G(k,re){let le=f,_e=!1;if(k){le=u.get(re),le===void 0&&(le=[],u.set(re,le));let ne=k.textures;if(le.length!==ne.length||le[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Se=ne.length;K<Se;K++)le[K]=i.COLOR_ATTACHMENT0+K;le.length=ne.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function he(k){return b!==k?(i.useProgram(k),b=k,!0):!1}let it={[Ki]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};it[Hf]=i.MIN,it[Gf]=i.MAX;let L={[Vf]:i.ZERO,[Wf]:i.ONE,[qf]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(k,re,le,_e,ne,K,Se,Ve,_t,ut){if(k===Ui){g===!0&&(ye(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),k!==Of){if(k!==m||ut!==M){if((p!==Ki||v!==Ki)&&(i.blendEquation(i.FUNC_ADD),p=Ki,v=Ki),ut)switch(k){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,E=null,w=null,S.set(0,0,0),T=0,m=k,M=ut}return}ne=ne||re,K=K||le,Se=Se||_e,(re!==p||ne!==v)&&(i.blendEquationSeparate(it[re],it[ne]),p=re,v=ne),(le!==y||_e!==_||K!==E||Se!==w)&&(i.blendFuncSeparate(L[le],L[_e],L[K],L[Se]),y=le,_=_e,E=K,w=Se),(Ve.equals(S)===!1||_t!==T)&&(i.blendColor(Ve.r,Ve.g,Ve.b,_t),S.copy(Ve),T=_t),m=k,M=!1}function He(k,re){k.side===wn?ye(i.CULL_FACE):ee(i.CULL_FACE);let le=k.side===nn;re&&(le=!le),Ne(le),k.blending===Ts&&k.transparent===!1?ht(Ui):ht(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let _e=k.stencilWrite;o.setTest(_e),_e&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function we(k){k!==kf?(ee(i.CULL_FACE),k!==R&&(k===Vh?i.cullFace(i.BACK):k===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),R=k}function At(k){k!==P&&(z&&i.lineWidth(k),P=k)}function Te(k,re,le){k?(ee(i.POLYGON_OFFSET_FILL),(D!==re||O!==le)&&(i.polygonOffset(re,le),D=re,O=le)):ye(i.POLYGON_OFFSET_FILL)}function Xe(k){k?ee(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function jt(k){k===void 0&&(k=i.TEXTURE0+V-1),Q!==k&&(i.activeTexture(k),Q=k)}function kt(k,re,le){le===void 0&&(Q===null?le=i.TEXTURE0+V-1:le=Q);let _e=ce[le];_e===void 0&&(_e={type:void 0,texture:void 0},ce[le]=_e),(_e.type!==k||_e.texture!==re)&&(Q!==le&&(i.activeTexture(le),Q=le),i.bindTexture(k,re||j[k]),_e.type=k,_e.texture=re)}function I(){let k=ce[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){st.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),st.copy(k))}function Oe(k){rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),rt.copy(k))}function Ce(k,re){let le=c.get(re);le===void 0&&(le=new WeakMap,c.set(re,le));let _e=le.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(re,k.name),le.set(k,_e))}function de(k,re){let _e=c.get(re).get(k);l.get(re)!==_e&&(i.uniformBlockBinding(re,_e,k.__bindingPointIndex),l.set(re,_e))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ce={},d={},u=new WeakMap,f=[],b=null,g=!1,m=null,p=null,y=null,_=null,v=null,E=null,w=null,S=new Me(0,0,0),T=0,M=!1,x=null,R=null,P=null,D=null,O=null,st.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ye,bindFramebuffer:ke,drawBuffers:G,useProgram:he,setBlending:ht,setMaterial:He,setFlipSided:Ne,setCullFace:we,setLineWidth:At,setPolygonOffset:Te,setScissorTest:Xe,activeTexture:jt,bindTexture:kt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Re,texImage3D:se,updateUBOMapping:Ce,uniformBlockBinding:de,texStorage2D:oe,texStorage3D:Ae,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:X,compressedTexSubImage3D:Ie,scissor:pe,viewport:Oe,reset:$e}}function O_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,A){return f?new OffscreenCanvas(I,A):yr("canvas")}function g(I,A,H){let Y=1,te=kt(I);if((te.width>H||te.height>H)&&(Y=H/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(Y*te.width),Ie=Math.floor(Y*te.height);d===void 0&&(d=b(X,Ie));let oe=A?b(X,Ie):d;return oe.width=X,oe.height=Ie,oe.getContext("2d").drawImage(I,0,0,X,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+X+"x"+Ie+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,H,Y,te=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=A;if(A===i.RED&&(H===i.FLOAT&&(X=i.R32F),H===i.HALF_FLOAT&&(X=i.R16F),H===i.UNSIGNED_BYTE&&(X=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.R8UI),H===i.UNSIGNED_SHORT&&(X=i.R16UI),H===i.UNSIGNED_INT&&(X=i.R32UI),H===i.BYTE&&(X=i.R8I),H===i.SHORT&&(X=i.R16I),H===i.INT&&(X=i.R32I)),A===i.RG&&(H===i.FLOAT&&(X=i.RG32F),H===i.HALF_FLOAT&&(X=i.RG16F),H===i.UNSIGNED_BYTE&&(X=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RG8UI),H===i.UNSIGNED_SHORT&&(X=i.RG16UI),H===i.UNSIGNED_INT&&(X=i.RG32UI),H===i.BYTE&&(X=i.RG8I),H===i.SHORT&&(X=i.RG16I),H===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RGB8UI),H===i.UNSIGNED_SHORT&&(X=i.RGB16UI),H===i.UNSIGNED_INT&&(X=i.RGB32UI),H===i.BYTE&&(X=i.RGB8I),H===i.SHORT&&(X=i.RGB16I),H===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),H===i.UNSIGNED_INT&&(X=i.RGBA32UI),H===i.BYTE&&(X=i.RGBA8I),H===i.SHORT&&(X=i.RGBA16I),H===i.INT&&(X=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),A===i.RGBA){let Ie=te?ya:et.getTransfer(Y);H===i.FLOAT&&(X=i.RGBA32F),H===i.HALF_FLOAT&&(X=i.RGBA16F),H===i.UNSIGNED_BYTE&&(X=Ie===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(I,A){let H;return I?A===null||A===is||A===kr?H=i.DEPTH24_STENCIL8:A===Tn?H=i.DEPTH32F_STENCIL8:A===Dr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===kr?H=i.DEPTH_COMPONENT24:A===Tn?H=i.DEPTH_COMPONENT32F:A===Dr&&(H=i.DEPTH_COMPONENT16),H}function E(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Kt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&h.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),x(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let H=I.source,Y=u.get(H);if(Y){let te=Y[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(I),Object.keys(Y).length===0&&u.delete(H)}n.remove(I)}function M(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let H=I.source,Y=u.get(H);delete Y[A.__cacheKey],a.memory.textures--}function x(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let te=0;te<A.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(A.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)i.deleteFramebuffer(A.__webglFramebuffer[Y]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let Y=0,te=H.length;Y<te;Y++){let X=n.get(H[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(H[Y])}n.remove(I)}let R=0;function P(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function O(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function V(I,A){let H=n.get(I);if(I.isVideoTexture&&Xe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function z(I,A){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function Z(I,A){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function B(I,A){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ee(H,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let Q={[Ji]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},ce={[en]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},be={[mp]:i.NEVER,[xp]:i.ALWAYS,[gp]:i.LESS,[nu]:i.LEQUAL,[bp]:i.EQUAL,[_p]:i.GEQUAL,[yp]:i.GREATER,[vp]:i.NOTEQUAL};function Ge(I,A){if(A.type===Tn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kt||A.magFilter===Lr||A.magFilter===Us||A.magFilter===Nn||A.minFilter===Kt||A.minFilter===Lr||A.minFilter===Us||A.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ce[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==Us&&A.minFilter!==Nn||A.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function st(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let Y=A.source,te=u.get(Y);te===void 0&&(te={},u.set(Y,te));let X=O(A);if(X!==I.__cacheKey){te[X]===void 0&&(te[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[X].usedTimes++;let Ie=te[I.__cacheKey];Ie!==void 0&&(te[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(A)),I.__cacheKey=X,I.__webglTexture=te[X].texture}return H}function rt(I,A,H){return Math.floor(Math.floor(I/H)/A)}function Je(I,A,H,Y){let X=I.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,Y,A.data);else{X.sort((se,pe)=>se.start-pe.start);let Ie=0;for(let se=1;se<X.length;se++){let pe=X[Ie],Oe=X[se],Ce=pe.start+pe.count,de=rt(Oe.start,A.width,4),$e=rt(pe.start,A.width,4);Oe.start<=Ce+1&&de===$e&&rt(Oe.start+Oe.count-1,A.width,4)===de?pe.count=Math.max(pe.count,Oe.start+Oe.count-pe.start):(++Ie,X[Ie]=Oe)}X.length=Ie+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let se=0,pe=X.length;se<pe;se++){let Oe=X[se],Ce=Math.floor(Oe.start/4),de=Math.ceil(Oe.count/4),$e=Ce%A.width,k=Math.floor(Ce/A.width),re=de,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,$e,k,re,le,H,Y,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function j(I,A,H){let Y=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=i.TEXTURE_3D);let te=st(I,A),X=A.source;t.bindTexture(Y,I.__webglTexture,i.TEXTURE0+H);let Ie=n.get(X);if(X.version!==Ie.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let oe=et.getPrimaries(et.workingColorSpace),Ae=A.colorSpace===Bi?null:et.getPrimaries(A.colorSpace),Re=A.colorSpace===Bi||oe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let se=g(A.image,!1,s.maxTextureSize);se=jt(A,se);let pe=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),Ce=_(A.internalFormat,pe,Oe,A.colorSpace,A.isVideoTexture);Ge(Y,A);let de,$e=A.mipmaps,k=A.isVideoTexture!==!0,re=Ie.__version===void 0||te===!0,le=X.dataReady,_e=E(A,se);if(A.isDepthTexture)Ce=v(A.format===Fr,A.type),re&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ce,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ce,se.width,se.height,0,pe,Oe,null));else if(A.isDataTexture)if($e.length>0){k&&re&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,$e[0].width,$e[0].height);for(let ne=0,K=$e.length;ne<K;ne++)de=$e[ne],k?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Oe,de.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,de.width,de.height,0,pe,Oe,de.data);A.generateMipmaps=!1}else k?(re&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,se.width,se.height),le&&Je(A,se,pe,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ce,se.width,se.height,0,pe,Oe,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ce,$e[0].width,$e[0].height,se.depth);for(let ne=0,K=$e.length;ne<K;ne++)if(de=$e[ne],A.format!==gn)if(pe!==null)if(k){if(le)if(A.layerUpdates.size>0){let Se=uu(de.width,de.height,A.format,A.type);for(let Ve of A.layerUpdates){let _t=de.data.subarray(Ve*Se/de.data.BYTES_PER_ELEMENT,(Ve+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ve,de.width,de.height,1,pe,_t)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,se.depth,pe,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,de.width,de.height,se.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,se.depth,pe,Oe,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,de.width,de.height,se.depth,0,pe,Oe,de.data)}else{k&&re&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,$e[0].width,$e[0].height);for(let ne=0,K=$e.length;ne<K;ne++)de=$e[ne],A.format!==gn?pe!==null?k?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ce,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,pe,Oe,de.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,de.width,de.height,0,pe,Oe,de.data)}else if(A.isDataArrayTexture)if(k){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ce,se.width,se.height,se.depth),le)if(A.layerUpdates.size>0){let ne=uu(se.width,se.height,A.format,A.type);for(let K of A.layerUpdates){let Se=se.data.subarray(K*ne/se.data.BYTES_PER_ELEMENT,(K+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,pe,Oe,Se)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,se.width,se.height,se.depth,0,pe,Oe,se.data);else if(A.isData3DTexture)k?(re&&t.texStorage3D(i.TEXTURE_3D,_e,Ce,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,se.width,se.height,se.depth,0,pe,Oe,se.data);else if(A.isFramebufferTexture){if(re)if(k)t.texStorage2D(i.TEXTURE_2D,_e,Ce,se.width,se.height);else{let ne=se.width,K=se.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ce,ne,K,0,pe,Oe,null),ne>>=1,K>>=1}}else if($e.length>0){if(k&&re){let ne=kt($e[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ce,ne.width,ne.height)}for(let ne=0,K=$e.length;ne<K;ne++)de=$e[ne],k?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe,Oe,de):t.texImage2D(i.TEXTURE_2D,ne,Ce,pe,Oe,de);A.generateMipmaps=!1}else if(k){if(re){let ne=kt(se);t.texStorage2D(i.TEXTURE_2D,_e,Ce,ne.width,ne.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,Ce,pe,Oe,se);m(A)&&p(Y),Ie.__version=X.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ee(I,A,H){if(A.image.length!==6)return;let Y=st(I,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let X=n.get(te);if(te.version!==X.__version||Y===!0){t.activeTexture(i.TEXTURE0+H);let Ie=et.getPrimaries(et.workingColorSpace),oe=A.colorSpace===Bi?null:et.getPrimaries(A.colorSpace),Ae=A.colorSpace===Bi||Ie===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Re=A.isCompressedTexture||A.image[0].isCompressedTexture,se=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let K=0;K<6;K++)!Re&&!se?pe[K]=g(A.image[K],!0,s.maxCubemapSize):pe[K]=se?A.image[K].image:A.image[K],pe[K]=jt(A,pe[K]);let Oe=pe[0],Ce=r.convert(A.format,A.colorSpace),de=r.convert(A.type),$e=_(A.internalFormat,Ce,de,A.colorSpace),k=A.isVideoTexture!==!0,re=X.__version===void 0||Y===!0,le=te.dataReady,_e=E(A,Oe);Ge(i.TEXTURE_CUBE_MAP,A);let ne;if(Re){k&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,Oe.width,Oe.height);for(let K=0;K<6;K++){ne=pe[K].mipmaps;for(let Se=0;Se<ne.length;Se++){let Ve=ne[Se];A.format!==gn?Ce!==null?k?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,Ve.width,Ve.height,Ce,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,Ve.width,Ve.height,Ce,de,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,$e,Ve.width,Ve.height,0,Ce,de,Ve.data)}}}else{if(ne=A.mipmaps,k&&re){ne.length>0&&_e++;let K=kt(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,K.width,K.height)}for(let K=0;K<6;K++)if(se){k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pe[K].width,pe[K].height,Ce,de,pe[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,pe[K].width,pe[K].height,0,Ce,de,pe[K].data);for(let Se=0;Se<ne.length;Se++){let _t=ne[Se].image[K].image;k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,_t.width,_t.height,Ce,de,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,$e,_t.width,_t.height,0,Ce,de,_t.data)}}else{k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ce,de,pe[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,Ce,de,pe[K]);for(let Se=0;Se<ne.length;Se++){let Ve=ne[Se];k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,Ce,de,Ve.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,$e,Ce,de,Ve.image[K])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),X.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ye(I,A,H,Y,te,X){let Ie=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),Ae=_(H.internalFormat,Ie,oe,H.colorSpace),Re=n.get(A),se=n.get(H);if(se.__renderTarget=A,!Re.__hasExternalTextures){let pe=Math.max(1,A.width>>X),Oe=Math.max(1,A.height>>X);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,X,Ae,pe,Oe,A.depth,0,Ie,oe,null):t.texImage2D(te,X,Ae,pe,Oe,0,Ie,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,te,se.__webglTexture,0,At(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,te,se.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let Y=A.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,X=v(A.stencilBuffer,te),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=At(A);Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let Y=A.textures;for(let te=0;te<Y.length;te++){let X=Y[te],Ie=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),Ae=_(X.internalFormat,Ie,oe,X.colorSpace),Re=At(A);H&&Te(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,A.width,A.height):Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let te=Y.__webglTexture,X=At(A);if(A.depthTexture.format===br)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(A.depthTexture.format===Fr)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function he(I){let A=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=Y}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?G(A.__webglFramebuffer[0],I):G(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=i.createRenderbuffer(),ke(A.__webglDepthbuffer[Y],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,X)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ke(A.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,A,H){let Y=n.get(I);A!==void 0&&ye(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&he(I)}function L(I){let A=I.texture,H=n.get(I),Y=n.get(A);I.addEventListener("dispose",S);let te=I.textures,X=I.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=A.version,a.memory.textures++),X){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)H.__webglFramebuffer[oe][Ae]=i.createFramebuffer()}else H.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)H.__webglFramebuffer[oe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let oe=0,Ae=te.length;oe<Ae;oe++){let Re=n.get(te[oe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Te(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){let Ae=te[oe];H.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);let Re=r.convert(Ae.format,Ae.colorSpace),se=r.convert(Ae.type),pe=_(Ae.internalFormat,Re,se,Ae.colorSpace,I.isXRRenderTarget===!0),Oe=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,pe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ae=0;Ae<A.mipmaps.length;Ae++)ye(H.__webglFramebuffer[oe][Ae],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae);else ye(H.__webglFramebuffer[oe],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let oe=0,Ae=te.length;oe<Ae;oe++){let Re=te[oe],se=n.get(Re),pe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),Ge(pe,Re),ye(H.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+oe,pe,0),m(Re)&&p(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Ge(oe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ae=0;Ae<A.mipmaps.length;Ae++)ye(H.__webglFramebuffer[Ae],I,A,i.COLOR_ATTACHMENT0,oe,Ae);else ye(H.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,oe,0);m(A)&&p(oe),t.unbindTexture()}I.depthBuffer&&he(I)}function ht(I){let A=I.textures;for(let H=0,Y=A.length;H<Y;H++){let te=A[H];if(m(te)){let X=y(I),Ie=n.get(te).__webglTexture;t.bindTexture(X,Ie),p(X),t.unbindTexture()}}}let He=[],Ne=[];function we(I){if(I.samples>0){if(Te(I)===!1){let A=I.textures,H=I.width,Y=I.height,te=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),oe=A.length>1;if(oe)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let se=n.get(A[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,te,i.NEAREST),l===!0&&(He.length=0,Ne.length=0,He.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(He.push(X),Ne.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let se=n.get(A[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function jt(I,A){let H=I.colorSpace,Y=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==tn&&H!==Bi&&(et.getTransfer(H)===ft?(Y!==gn||te!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=it,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te}function B_(i,e){function t(n,s=Bi){let r,a=et.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===gn)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===eu)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===Wa||n===qa||n===$a||n===Xa)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===kc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===Bc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===Bc)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===$c||n===Xc||n===jc||n===Yc||n===Kc||n===Jc||n===Zc||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:z_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,b=null,g=typeof XRWebGLBinding<"u",m=new wu,p={},y=t.getContextAttributes(),_=null,v=null,E=[],w=[],S=new Ee,T=null,M=new Pt;M.viewport=new ct;let x=new Pt;x.viewport=new ct;let R=[M,x],P=new pc,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=E[j];return ee===void 0&&(ee=new Mr,E[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=E[j];return ee===void 0&&(ee=new Mr,E[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=E[j];return ee===void 0&&(ee=new Mr,E[j]=ee),ee.getHandSpace()};function V(j){let ee=w.indexOf(j.inputSource);if(ee===-1)return;let ye=E[ee];ye!==void 0&&(ye.update(j.inputSource,j.frame,c||a),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<E.length;j++){let ee=w[j];ee!==null&&(w[j]=null,E[j].disconnect(ee))}D=null,O=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(_),f=null,u=null,d=null,s=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,G=null;y.depth&&(G=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?Fr:br,ke=y.stencil?kr:is);let he={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(he),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new ci(u.textureWidth,u.textureHeight,{format:gn,type:Zn,depthTexture:new Ca(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ci(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let ee=0;ee<j.removed.length;ee++){let ye=j.removed[ee],ke=w.indexOf(ye);ke>=0&&(w[ke]=null,E[ke].disconnect(ye))}for(let ee=0;ee<j.added.length;ee++){let ye=j.added[ee],ke=w.indexOf(ye);if(ke===-1){for(let he=0;he<E.length;he++)if(he>=w.length){w.push(ye),ke=he;break}else if(w[he]===null){w[he]=ye,ke=he;break}if(ke===-1)break}let G=E[ke];G&&G.connect(ye)}}let B=new N,Q=new N;function ce(j,ee,ye){B.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);let ke=B.distanceTo(Q),G=ee.projectionMatrix.elements,he=ye.projectionMatrix.elements,it=G[14]/(G[10]-1),L=G[14]/(G[10]+1),ht=(G[9]+1)/G[5],He=(G[9]-1)/G[5],Ne=(G[8]-1)/G[0],we=(he[8]+1)/he[0],At=it*Ne,Te=it*we,Xe=ke/(-Ne+we),jt=Xe*-Ne;if(ee.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(jt),j.translateZ(Xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),G[10]===-1)j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let kt=it+Xe,I=L+Xe,A=At-jt,H=Te+(ke-jt),Y=ht*L/I*kt,te=He*L/I*kt;j.projectionMatrix.makePerspective(A,H,Y,te,kt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function be(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ee=j.near,ye=j.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),P.near=x.near=M.near=ee,P.far=x.far=M.far=ye,(D!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=j.layers.mask|6,M.layers.mask=P.layers.mask&3,x.layers.mask=P.layers.mask&5;let ke=j.parent,G=P.cameras;be(P,ke);for(let he=0;he<G.length;he++)be(G[he],ke);G.length===2?ce(P,M,x):P.projectionMatrix.copy(M.projectionMatrix),Ge(j,P,ke)};function Ge(j,ee,ye){ye===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Cs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let st=null;function rt(j,ee){if(h=ee.getViewerPose(c||a),b=ee,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ke=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let L=0;L<ye.length;L++){let ht=ye[L],He=null;if(f!==null)He=f.getViewport(ht);else{let we=d.getViewSubImage(u,ht);He=we.viewport,L===0&&(e.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(v))}let Ne=R[L];Ne===void 0&&(Ne=new Pt,Ne.layers.enable(L),Ne.viewport=new ct,R[L]=Ne),Ne.matrix.fromArray(ht.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ht.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(He.x,He.y,He.width,He.height),L===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(Ne)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let L=d.getDepthInformation(ye[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(G&&G.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<ye.length;L++){let ht=ye[L].camera;if(ht){let He=p[ht];He||(He=new Ia,p[ht]=He);let Ne=d.getCameraImage(ht);He.sourceTexture=Ne}}}}for(let ye=0;ye<E.length;ye++){let ke=w[ye],G=E[ye];ke!==null&&G!==void 0&&G.update(ke,ee,c||a)}st&&st(j,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),b=null}let Je=new Jp;Je.setAnimationLoop(rt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}},zs=new cn,G_=new We;function V_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,zs.copy(v),zs.x*=-1,zs.y*=-1,zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(zs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(b(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let _=d();y.__bindingPointIndex=_;let v=i.createBuffer(),E=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,S=v.length;w<S;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,x=T.length;M<x;M++){let R=T[M];if(f(R,w,M,E)===!0){let P=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],O=0;for(let V=0;V<D.length;V++){let z=D[V],Z=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,P+O,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,E){let w=y.value,S=_+"_"+v;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let T=E[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function b(y){let _=y.uniforms,v=0,E=16;for(let S=0,T=_.length;S<T;S++){let M=Array.isArray(_[S])?_[S]:[_[S]];for(let x=0,R=M.length;x<R;x++){let P=M[x],D=Array.isArray(P.value)?P.value:[P.value];for(let O=0,V=D.length;O<V;O++){let z=D[O],Z=g(z),B=v%E,Q=B%Z.boundary,ce=B+Q;v+=Q,ce!==0&&E-ce<Z.storage&&(v+=E-ce),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Z.storage}}}let w=v%E;return w>0&&(v+=E-w),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gr=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let b=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=wt;let w=0,S=0,T=null,M=-1,x=null,R=new ct,P=new ct,D=null,O=new Me(0),V=0,z=t.width,Z=t.height,B=1,Q=null,ce=null,be=new ct(0,0,z,Z),Ge=new ct(0,0,z,Z),st=!1,rt=new Er,Je=!1,j=!1,ee=new We,ye=new N,ke=new ct,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function it(){return T===null?B:1}let L=n;function ht(C,F){return t.getContext(C,F)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){let F="webgl2";if(L=ht(F,C),L===null)throw ht(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,Ne,we,At,Te,Xe,jt,kt,I,A,H,Y,te,X,Ie,oe,Ae,Re,se,pe,Oe,Ce,de,$e;function k(){He=new cv(L),He.init(),Ce=new B_(L,He),Ne=new tv(L,He,e,Ce),we=new U_(L,He),Ne.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),At=new uv(L),Te=new w_,Xe=new O_(L,He,we,Te,Ne,Ce,At),jt=new iv(v),kt=new ov(v),I=new b0(L),de=new Qy(L,I),A=new lv(L,I,At,de),H=new fv(L,A,I,At),se=new dv(L,Ne,Xe),oe=new nv(Te),Y=new S_(v,jt,kt,He,Ne,de,oe),te=new V_(v,Te),X=new E_,Ie=new L_(He),Re=new Zy(v,jt,kt,we,H,f,l),Ae=new k_(v,H,Ne),$e=new W_(L,At,Ne,we),pe=new ev(L,He,At),Oe=new hv(L,He,At),At.programs=Y.programs,v.capabilities=Ne,v.extensions=He,v.properties=Te,v.renderLists=X,v.shadowMap=Ae,v.state=we,v.info=At}k();let re=new Tu(v,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(z,Z,!1))},this.getSize=function(C){return C.set(z,Z)},this.setSize=function(C,F,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Z=F,t.width=Math.floor(C*B),t.height=Math.floor(F*B),W===!0&&(t.style.width=C+"px",t.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(z*B,Z*B).floor()},this.setDrawingBufferSize=function(C,F,W){z=C,Z=F,B=W,t.width=Math.floor(C*W),t.height=Math.floor(F*W),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(be)},this.setViewport=function(C,F,W,q){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,F,W,q),we.viewport(R.copy(be).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Ge)},this.setScissor=function(C,F,W,q){C.isVector4?Ge.set(C.x,C.y,C.z,C.w):Ge.set(C,F,W,q),we.scissor(P.copy(Ge).multiplyScalar(B).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(C){we.setScissorTest(st=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,W=!0){let q=0;if(C){let U=!1;if(T!==null){let ie=T.texture.format;U=ie===Dc||ie===Lc||ie===Pc}if(U){let ie=T.texture.type,fe=ie===Zn||ie===is||ie===Dr||ie===kr||ie===Rc||ie===Cc,xe=Re.getClearColor(),ve=Re.getClearAlpha(),Fe=xe.r,Be=xe.g,Pe=xe.b;fe?(b[0]=Fe,b[1]=Be,b[2]=Pe,b[3]=ve,L.clearBufferuiv(L.COLOR,0,b)):(g[0]=Fe,g[1]=Be,g[2]=Pe,g[3]=ve,L.clearBufferiv(L.COLOR,0,g))}else q|=L.COLOR_BUFFER_BIT}F&&(q|=L.DEPTH_BUFFER_BIT),W&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Re.dispose(),X.dispose(),Ie.dispose(),Te.dispose(),jt.dispose(),kt.dispose(),H.dispose(),de.dispose(),$e.dispose(),Y.dispose(),re.dispose(),re.removeEventListener("sessionstart",si),re.removeEventListener("sessionend",Gd),ys.stop()};function le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=At.autoReset,F=Ae.enabled,W=Ae.autoUpdate,q=Ae.needsUpdate,U=Ae.type;k(),At.autoReset=C,Ae.enabled=F,Ae.autoUpdate=W,Ae.needsUpdate=q,Ae.type=U}function ne(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function K(C){let F=C.target;F.removeEventListener("dispose",K),Se(F)}function Se(C){Ve(C),Te.remove(C)}function Ve(C){let F=Te.get(C).programs;F!==void 0&&(F.forEach(function(W){Y.releaseProgram(W)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,W,q,U,ie){F===null&&(F=G);let fe=U.isMesh&&U.matrixWorld.determinant()<0,xe=ng(C,F,W,q,U);we.setMaterial(q,fe);let ve=W.index,Fe=1;if(q.wireframe===!0){if(ve=A.getWireframeAttribute(W),ve===void 0)return;Fe=2}let Be=W.drawRange,Pe=W.attributes.position,Qe=Be.start*Fe,pt=(Be.start+Be.count)*Fe;ie!==null&&(Qe=Math.max(Qe,ie.start*Fe),pt=Math.min(pt,(ie.start+ie.count)*Fe)),ve!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,ve.count)):Pe!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Pe.count));let It=pt-Qe;if(It<0||It===1/0)return;de.setup(U,q,xe,W,ve);let St,bt=pe;if(ve!==null&&(St=I.get(ve),bt=Oe,bt.setIndex(St)),U.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*it()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(U.isLine){let De=q.linewidth;De===void 0&&(De=1),we.setLineWidth(De*it()),U.isLineSegments?bt.setMode(L.LINES):U.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else U.isPoints?bt.setMode(L.POINTS):U.isSprite&&bt.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))bt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let De=U._multiDrawStarts,Rt=U._multiDrawCounts,ot=U._multiDrawCount,Cn=ve?I.get(ve).bytesPerElement:1,er=Te.get(q).currentProgram.getUniforms();for(let In=0;In<ot;In++)er.setValue(L,"_gl_DrawID",In),bt.render(De[In]/Cn,Rt[In])}else if(U.isInstancedMesh)bt.renderInstances(Qe,It,U.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,De);bt.renderInstances(Qe,It,Rt)}else bt.render(Qe,It)};function _t(C,F,W){C.transparent===!0&&C.side===wn&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,go(C,F,W),C.side=Dn,C.needsUpdate=!0,go(C,F,W),C.side=wn):go(C,F,W)}this.compile=function(C,F,W=null){W===null&&(W=C),p=Ie.get(W),p.init(F),_.push(p),W.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),C!==W&&C.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let q=new Set;return C.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ie=U.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let xe=ie[fe];_t(xe,W,U),q.add(xe)}else _t(ie,W,U),q.add(ie)}),p=_.pop(),q},this.compileAsync=function(C,F,W=null){let q=this.compile(C,F,W);return new Promise(U=>{function ie(){if(q.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){U(C);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ut=null;function xi(C){ut&&ut(C)}function si(){ys.stop()}function Gd(){ys.start()}let ys=new Jp;ys.setAnimationLoop(xi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(C){ut=C,re.setAnimationLoop(C),C===null?ys.stop():ys.start()},re.addEventListener("sessionstart",si),re.addEventListener("sessionend",Gd),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,F,T),p=Ie.get(C,_.length),p.init(F),_.push(p),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),rt.setFromProjectionMatrix(ee,Yn,F.reversedDepth),j=this.localClippingEnabled,Je=oe.init(this.clippingPlanes,j),m=X.get(C,y.length),m.init(),y.push(m),re.enabled===!0&&re.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&Ql(ie,F,-1/0,v.sortObjects)}Ql(C,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,ce),he=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,he&&Re.addToRenderList(m,C),this.info.render.frame++,Je===!0&&oe.beginShadows();let W=p.state.shadowsArray;Ae.render(W,C,F),Je===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,U=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ie=F.cameras;if(U.length>0)for(let fe=0,xe=ie.length;fe<xe;fe++){let ve=ie[fe];Wd(q,U,C,ve)}he&&Re.render(C);for(let fe=0,xe=ie.length;fe<xe;fe++){let ve=ie[fe];Vd(m,C,ve,ve.viewport)}}else U.length>0&&Wd(q,U,C,F),he&&Re.render(C),Vd(m,C,F);T!==null&&S===0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,F),de.resetDefaultState(),M=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],Je===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ql(C,F,W,q){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||rt.intersectsSprite(C)){q&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);let fe=H.update(C),xe=C.material;xe.visible&&m.push(C,fe,xe,W,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||rt.intersectsObject(C))){let fe=H.update(C),xe=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ke.copy(fe.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(xe)){let ve=fe.groups;for(let Fe=0,Be=ve.length;Fe<Be;Fe++){let Pe=ve[Fe],Qe=xe[Pe.materialIndex];Qe&&Qe.visible&&m.push(C,fe,Qe,W,ke.z,Pe)}}else xe.visible&&m.push(C,fe,xe,W,ke.z,null)}}let ie=C.children;for(let fe=0,xe=ie.length;fe<xe;fe++)Ql(ie[fe],F,W,q)}function Vd(C,F,W,q){let U=C.opaque,ie=C.transmissive,fe=C.transparent;p.setupLightsView(W),Je===!0&&oe.setGlobalState(v.clippingPlanes,W),q&&we.viewport(R.copy(q)),U.length>0&&mo(U,F,W),ie.length>0&&mo(ie,F,W),fe.length>0&&mo(fe,F,W),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Wd(C,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ci(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Nr:Zn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ie=p.state.transmissionRenderTarget[q.id],fe=q.viewport||R;ie.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);let xe=v.getRenderTarget(),ve=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(O),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),he&&Re.render(W);let Be=v.toneMapping;v.toneMapping=Oi;let Pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Je===!0&&oe.setGlobalState(v.clippingPlanes,q),mo(C,W,q),Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,It=F.length;pt<It;pt++){let St=F[pt],bt=St.object,De=St.geometry,Rt=St.material,ot=St.group;if(Rt.side===wn&&bt.layers.test(q.layers)){let Cn=Rt.side;Rt.side=nn,Rt.needsUpdate=!0,qd(bt,W,q,De,Rt,ot),Rt.side=Cn,Rt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie))}v.setRenderTarget(xe,ve,Fe),v.setClearColor(O,V),Pe!==void 0&&(q.viewport=Pe),v.toneMapping=Be}function mo(C,F,W){let q=F.isScene===!0?F.overrideMaterial:null;for(let U=0,ie=C.length;U<ie;U++){let fe=C[U],xe=fe.object,ve=fe.geometry,Fe=fe.group,Be=fe.material;Be.allowOverride===!0&&q!==null&&(Be=q),xe.layers.test(W.layers)&&qd(xe,F,W,ve,Be,Fe)}}function qd(C,F,W,q,U,ie){C.onBeforeRender(v,F,W,q,U,ie),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),U.onBeforeRender(v,F,W,q,C,ie),U.transparent===!0&&U.side===wn&&U.forceSinglePass===!1?(U.side=nn,U.needsUpdate=!0,v.renderBufferDirect(W,F,q,U,C,ie),U.side=Dn,U.needsUpdate=!0,v.renderBufferDirect(W,F,q,U,C,ie),U.side=wn):v.renderBufferDirect(W,F,q,U,C,ie),C.onAfterRender(v,F,W,q,U,ie)}function go(C,F,W){F.isScene!==!0&&(F=G);let q=Te.get(C),U=p.state.lights,ie=p.state.shadowsArray,fe=U.state.version,xe=Y.getParameters(C,U.state,ie,F,W),ve=Y.getProgramCacheKey(xe),Fe=q.programs;q.environment=C.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(C.isMeshStandardMaterial?kt:jt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",K),Fe=new Map,q.programs=Fe);let Be=Fe.get(ve);if(Be!==void 0){if(q.currentProgram===Be&&q.lightsStateVersion===fe)return Xd(C,xe),Be}else xe.uniforms=Y.getUniforms(C),C.onBeforeCompile(xe,v),Be=Y.acquireProgram(xe,ve),Fe.set(ve,Be),q.uniforms=xe.uniforms;let Pe=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Xd(C,xe),q.needsLights=sg(C),q.lightsStateVersion=fe,q.needsLights&&(Pe.ambientLightColor.value=U.state.ambient,Pe.lightProbe.value=U.state.probe,Pe.directionalLights.value=U.state.directional,Pe.directionalLightShadows.value=U.state.directionalShadow,Pe.spotLights.value=U.state.spot,Pe.spotLightShadows.value=U.state.spotShadow,Pe.rectAreaLights.value=U.state.rectArea,Pe.ltc_1.value=U.state.rectAreaLTC1,Pe.ltc_2.value=U.state.rectAreaLTC2,Pe.pointLights.value=U.state.point,Pe.pointLightShadows.value=U.state.pointShadow,Pe.hemisphereLights.value=U.state.hemi,Pe.directionalShadowMap.value=U.state.directionalShadowMap,Pe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Pe.spotShadowMap.value=U.state.spotShadowMap,Pe.spotLightMatrix.value=U.state.spotLightMatrix,Pe.spotLightMap.value=U.state.spotLightMap,Pe.pointShadowMap.value=U.state.pointShadowMap,Pe.pointShadowMatrix.value=U.state.pointShadowMatrix),q.currentProgram=Be,q.uniformsList=null,Be}function $d(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=zr.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Xd(C,F){let W=Te.get(C);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function ng(C,F,W,q,U){F.isScene!==!0&&(F=G),Xe.resetTextureUnits();let ie=F.fog,fe=q.isMeshStandardMaterial?F.environment:null,xe=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:tn,ve=(q.isMeshStandardMaterial?kt:jt).get(q.envMap||fe),Fe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color,It=Oi;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(It=v.toneMapping);let St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,bt=St!==void 0?St.length:0,De=Te.get(q),Rt=p.state.lights;if(Je===!0&&(j===!0||C!==x)){let fn=C===x&&q.id===M;oe.setState(q,C,fn)}let ot=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Rt.state.version||De.outputColorSpace!==xe||U.isBatchedMesh&&De.batching===!1||!U.isBatchedMesh&&De.batching===!0||U.isBatchedMesh&&De.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&De.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&De.instancing===!1||!U.isInstancedMesh&&De.instancing===!0||U.isSkinnedMesh&&De.skinning===!1||!U.isSkinnedMesh&&De.skinning===!0||U.isInstancedMesh&&De.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&De.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&De.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&De.instancingMorph===!1&&U.morphTexture!==null||De.envMap!==ve||q.fog===!0&&De.fog!==ie||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==oe.numPlanes||De.numIntersection!==oe.numIntersection)||De.vertexAlphas!==Fe||De.vertexTangents!==Be||De.morphTargets!==Pe||De.morphNormals!==Qe||De.morphColors!==pt||De.toneMapping!==It||De.morphTargetsCount!==bt)&&(ot=!0):(ot=!0,De.__version=q.version);let Cn=De.currentProgram;ot===!0&&(Cn=go(q,F,U));let er=!1,In=!1,ra=!1,Ct=Cn.getUniforms(),Bn=De.uniforms;if(we.useProgram(Cn.program)&&(er=!0,In=!0,ra=!0),q.id!==M&&(M=q.id,In=!0),er||x!==C){we.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ct.setValue(L,"projectionMatrix",C.projectionMatrix),Ct.setValue(L,"viewMatrix",C.matrixWorldInverse);let vn=Ct.map.cameraPosition;vn!==void 0&&vn.setValue(L,ye.setFromMatrixPosition(C.matrixWorld)),Ne.logarithmicDepthBuffer&&Ct.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,In=!0,ra=!0)}if(U.isSkinnedMesh){Ct.setOptional(L,U,"bindMatrix"),Ct.setOptional(L,U,"bindMatrixInverse");let fn=U.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ct.setValue(L,"boneTexture",fn.boneTexture,Xe))}U.isBatchedMesh&&(Ct.setOptional(L,U,"batchingTexture"),Ct.setValue(L,"batchingTexture",U._matricesTexture,Xe),Ct.setOptional(L,U,"batchingIdTexture"),Ct.setValue(L,"batchingIdTexture",U._indirectTexture,Xe),Ct.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&Ct.setValue(L,"batchingColorTexture",U._colorsTexture,Xe));let zn=W.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&se.update(U,W,Cn),(In||De.receiveShadow!==U.receiveShadow)&&(De.receiveShadow=U.receiveShadow,Ct.setValue(L,"receiveShadow",U.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Bn.envMap.value=ve,Bn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Bn.envMapIntensity.value=F.environmentIntensity),In&&(Ct.setValue(L,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&ig(Bn,ra),ie&&q.fog===!0&&te.refreshFogUniforms(Bn,ie),te.refreshMaterialUniforms(Bn,q,B,Z,p.state.transmissionRenderTarget[C.id]),zr.upload(L,$d(De),Bn,Xe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zr.upload(L,$d(De),Bn,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(L,"center",U.center),Ct.setValue(L,"modelViewMatrix",U.modelViewMatrix),Ct.setValue(L,"normalMatrix",U.normalMatrix),Ct.setValue(L,"modelMatrix",U.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let fn=q.uniformsGroups;for(let vn=0,eh=fn.length;vn<eh;vn++){let vs=fn[vn];$e.update(vs,Cn),$e.bind(vs,Cn)}}return Cn}function ig(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function sg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,F,W){let q=Te.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Te.get(C.texture).__webglTexture=F,Te.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let W=Te.get(C);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let rg=L.createFramebuffer();this.setRenderTarget=function(C,F=0,W=0){T=C,w=F,S=W;let q=!0,U=null,ie=!1,fe=!1;if(C){let ve=Te.get(C);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(ve.__hasExternalTextures)Xe.rebindTextures(C,Te.get(C.texture).__webglTexture,Te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Pe=C.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(C.width!==Pe.image.width||C.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);let Be=Te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?U=Be[F][W]:U=Be[F],ie=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?U=Te.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?U=Be[W]:U=Be,R.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else R.copy(be).multiplyScalar(B).floor(),P.copy(Ge).multiplyScalar(B).floor(),D=st;if(W!==0&&(U=rg),we.bindFramebuffer(L.FRAMEBUFFER,U)&&q&&we.drawBuffers(C,U),we.viewport(R),we.scissor(P),we.setScissorTest(D),ie){let ve=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,W)}else if(fe){let ve=F;for(let Fe=0;Fe<C.textures.length;Fe++){let Be=Te.get(C.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,W,ve)}}else if(C!==null&&W!==0){let ve=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(C,F,W,q,U,ie,fe,xe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){we.bindFramebuffer(L.FRAMEBUFFER,ve);try{let Fe=C.textures[xe],Be=Fe.format,Pe=Fe.type;if(!Ne.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-q&&W>=0&&W<=C.height-U&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe),L.readPixels(F,W,q,U,Ce.convert(Be),Ce.convert(Pe),ie))}finally{let Fe=T!==null?Te.get(T).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(C,F,W,q,U,ie,fe,xe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve)if(F>=0&&F<=C.width-q&&W>=0&&W<=C.height-U){we.bindFramebuffer(L.FRAMEBUFFER,ve);let Fe=C.textures[xe],Be=Fe.format,Pe=Fe.type;if(!Ne.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe),L.readPixels(F,W,q,U,Ce.convert(Be),Ce.convert(Pe),0);let pt=T!==null?Te.get(T).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,pt);let It=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Sp(L,It,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(Qe),L.deleteSync(It),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,W=0){let q=Math.pow(2,-W),U=Math.floor(C.image.width*q),ie=Math.floor(C.image.height*q),fe=F!==null?F.x:0,xe=F!==null?F.y:0;Xe.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,fe,xe,U,ie),we.unbindTexture()};let ag=L.createFramebuffer(),og=L.createFramebuffer();this.copyTextureToTexture=function(C,F,W=null,q=null,U=0,ie=null){ie===null&&(U!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=U,U=0):ie=0);let fe,xe,ve,Fe,Be,Pe,Qe,pt,It,St=C.isCompressedTexture?C.mipmaps[ie]:C.image;if(W!==null)fe=W.max.x-W.min.x,xe=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Be=W.min.y,Pe=W.isBox3?W.min.z:0;else{let zn=Math.pow(2,-U);fe=Math.floor(St.width*zn),xe=Math.floor(St.height*zn),C.isDataArrayTexture?ve=St.depth:C.isData3DTexture?ve=Math.floor(St.depth*zn):ve=1,Fe=0,Be=0,Pe=0}q!==null?(Qe=q.x,pt=q.y,It=q.z):(Qe=0,pt=0,It=0);let bt=Ce.convert(F.format),De=Ce.convert(F.type),Rt;F.isData3DTexture?(Xe.setTexture3D(F,0),Rt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xe.setTexture2DArray(F,0),Rt=L.TEXTURE_2D_ARRAY):(Xe.setTexture2D(F,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let ot=L.getParameter(L.UNPACK_ROW_LENGTH),Cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),er=L.getParameter(L.UNPACK_SKIP_PIXELS),In=L.getParameter(L.UNPACK_SKIP_ROWS),ra=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);let Ct=C.isDataArrayTexture||C.isData3DTexture,Bn=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let zn=Te.get(C),fn=Te.get(F),vn=Te.get(zn.__renderTarget),eh=Te.get(fn.__renderTarget);we.bindFramebuffer(L.READ_FRAMEBUFFER,vn.__webglFramebuffer),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let vs=0;vs<ve;vs++)Ct&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(C).__webglTexture,U,Pe+vs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,ie,It+vs)),L.blitFramebuffer(Fe,Be,fe,xe,Qe,pt,fe,xe,L.DEPTH_BUFFER_BIT,L.NEAREST);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||C.isRenderTargetTexture||Te.has(C)){let zn=Te.get(C),fn=Te.get(F);we.bindFramebuffer(L.READ_FRAMEBUFFER,ag),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,og);for(let vn=0;vn<ve;vn++)Ct?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zn.__webglTexture,U,Pe+vn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zn.__webglTexture,U),Bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fn.__webglTexture,ie,It+vn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fn.__webglTexture,ie),U!==0?L.blitFramebuffer(Fe,Be,fe,xe,Qe,pt,fe,xe,L.COLOR_BUFFER_BIT,L.NEAREST):Bn?L.copyTexSubImage3D(Rt,ie,Qe,pt,It+vn,Fe,Be,fe,xe):L.copyTexSubImage2D(Rt,ie,Qe,pt,Fe,Be,fe,xe);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Rt,ie,Qe,pt,It,fe,xe,ve,bt,De,St.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,ie,Qe,pt,It,fe,xe,ve,bt,St.data):L.texSubImage3D(Rt,ie,Qe,pt,It,fe,xe,ve,bt,De,St):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,Qe,pt,fe,xe,bt,De,St.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,Qe,pt,St.width,St.height,bt,St.data):L.texSubImage2D(L.TEXTURE_2D,ie,Qe,pt,fe,xe,bt,De,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,er),L.pixelStorei(L.UNPACK_SKIP_ROWS,In),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ra),ie===0&&F.generateMipmaps&&L.generateMipmap(Rt),we.unbindTexture()},this.initRenderTarget=function(C){Te.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),we.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,we.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Ut=N,$t=(i,e,t)=>i<e?e:i>t?t:i,En=(i,e,t)=>(t=$t((t-i)/(e-i),0,1),t*t*(3-2*t)),Qn=8,Vn=256,q_=`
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
 vEdge=edge;vC=col;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(p,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}`,$_=`
precision highp float;uniform sampler2D lo,hi;uniform float tint,near,loN,hasLo,time,dim;
varying vec2 vUv;varying float vEdge;varying vec3 vN,vC,vP;varying vec4 v1,v2;flat varying float vId;
void main(){
 vec2 c=clamp(vUv,.015,.985);vec3 ph=vC*.42;
 if(hasLo>.5){vec2 cell=vec2(mod(vId,loN),floor(vId/loN));ph=texture2D(lo,(cell+vec2(c.x,1.-c.y)*.94+.03)/loN).rgb;}
 if(v2.z>.002){vec3 h=texture2D(hi,(v2.xy+vec2(c.x,1.-c.y)*.98+.01)/${Qn}.).rgb;ph=mix(ph,h,v2.z);}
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
}`,X_=`
precision highp float;uniform vec3 gc[12],gk[12];uniform float n,time,dim;varying vec3 vL,vN,vP;
void main(){vec3 p=normalize(vL);float a=-1.,b=-1.;vec3 ka=vec3(.5),kb=vec3(.5);
 for(int i=0;i<12;i++){if(float(i)>=n)break;float d=dot(p,gc[i]);if(d>a){b=a;kb=ka;a=d;ka=gk[i];}else if(d>b){b=d;kb=gk[i];}}
 float e=1.-smoothstep(0.,.030,a-b);float pul=.75+.25*sin(time*1.3+p.y*7.+p.x*5.);
 float fr=max(dot(normalize(vN),normalize(-vP)),0.);
 gl_FragColor=vec4((vec3(.018,.026,.024)+(mix(ka,kb,.5)*.55+vec3(.5,.45,.36))*e*pul*.75*step(1.,n))*(.35+.65*fr)*dim,1.);
 #include <colorspace_fragment>
}`;function Ru(i){let e=new DataView(i).getUint32(0,!0),t=new Uint8Array(i,4,e),n=4+e;n+=n%2;let s=new Int16Array(i,n,e*3);n+=e*6;let r=0;for(let o=0;o<e;o++)r+=t[o];let a=new Int16Array(i,n,r*3);return{n:e,cnt:t,c:s,p:a}}var Ka=class i{constructor(e,t,{lo:n=null,loN:s=42,bevel:r=.86,slots:a=Qn*Qn}={}){let o=this.n=e.n;this.dirs=[],this.colors=t,this.imgs=new Map,this.r=new Float32Array(o);for(let T=0;T<o;T++)this.dirs.push(new Ut(e.c[T*3],e.c[T*3+1],e.c[T*3+2]).normalize());let l=[],c=[],h=[],d=[],u=[],f=[],b=[],g=[],m=0,p=0;this.poly=[];let y=(T,M,x,R,P)=>{l.push(T.x,T.y,T.z),c.push(M.x,M.y,M.z);let D=this.dirs[x],O=t[x];return h.push(D.x,D.y,D.z),d.push(O.r,O.g,O.b),u.push(x),f.push(R),b.push(P),l.length/3-1};for(let T=0;T<o;T++){let M=this.dirs[T],x=e.cnt[T],R=[];for(let B=0;B<x;B++,m++)R.push(new Ut(e.p[m*3],e.p[m*3+1],e.p[m*3+2]).normalize());this.poly.push(R);let P=0;for(let B of R)P=Math.max(P,B.angleTo(M));this.r[T]=P,p=Math.max(p,P);let D=y(M.clone(),M,T,1,1),O=[],V=[],z=[],Z=[];for(let B of R){let Q=M.clone().lerp(B,r).normalize(),ce=B.clone().sub(M.clone().multiplyScalar(B.dot(M))).normalize();O.push(y(Q,Q,T,.42,1));let be=B.clone().multiplyScalar(.9945);V.push(y(be,Q.clone().addScaledVector(ce,.75).normalize(),T,0,1)),Z.push(y(be,ce,T,0,1)),z.push(y(B.clone().multiplyScalar(.985),ce,T,0,0))}for(let B=0;B<x;B++){let Q=(B+1)%x;g.push(D,O[B],O[Q],O[B],V[B],V[Q],O[B],V[Q],O[Q],Z[B],z[B],z[Q],Z[B],z[Q],Z[Q])}}let _=new Ft,v=(T,M)=>new xt(new Float32Array(T),M);_.setAttribute("position",v(l,3)),_.setAttribute("normal",v(c,3)),_.setAttribute("cen",v(h,3)),_.setAttribute("col",v(d,3)),_.setAttribute("tid",v(u,1)),_.setAttribute("edge",v(f,1)),_.setAttribute("rise",v(b,1)),_.setIndex(g);let E=Math.ceil(o/64);this.d1=new Float32Array(64*E*4),this.d2=new Float32Array(64*E*4);let w=T=>{let M=new es(T,64,E,gn,Tn);return M.needsUpdate=!0,M};this.t1=w(this.d1),this.t2=w(this.d2),this.slots=a;let S=document.createElement("canvas");S.width=S.height=4,this.hi=new es(new Uint8Array(Vn*Qn*Vn*Qn*4),Vn*Qn,Vn*Qn),this.hi.colorSpace=wt,this.hi.minFilter=Kt,this.hi.magFilter=Kt,this.hi.generateMipmaps=!1,this.hi.needsUpdate=!0,this.slotOf=new Map,this.free=[...Array(a).keys()].reverse(),this.used=new Map,this.u={s1:{value:this.t1},s2:{value:this.t2},lo:{value:n},hi:{value:this.hi},hasLo:{value:n?1:0},loN:{value:s},up:{value:new Ut(0,1,0)},rt:{value:new Ut(1,0,0)},time:{value:0},rad:{value:p*.97},tint:{value:.5},near:{value:0},wob:{value:1},dim:{value:1}},this.mat=new Gt({vertexShader:q_,fragmentShader:$_,uniforms:this.u,glslVersion:null}),this.mesh=new Ke(_,this.mat),this.mesh.frustumCulled=!1,this.lit=new Float32Array(o).fill(0),this.h=new Float32Array(o),this.pul=new Float32Array(o),this.sel=new Float32Array(o),this.tl=new Float32Array(o).fill(1),this.th=new Float32Array(o).fill(.012),this.tp=new Float32Array(o),this.ts=new Float32Array(o),this.wait=new Float32Array(o),this.ha=new Float32Array(o),this.beat=new Uint8Array(o),this.group=new zt,this.group.add(this.mesh)}addCore(e,t){let n=e.length,s=[],r=[];for(let a=0;a<12;a++)s.push(e[a]||new Ut),r.push(t[a]||new Me(0));this.cu={gc:{value:s},gk:{value:r},n:{value:n},time:{value:0},dim:{value:1}},this.core=new Ke(new Jn(.982,96,64),new Gt({uniforms:this.cu,vertexShader:"varying vec3 vL,vN,vP;void main(){vL=position;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:X_})),this.group.add(this.core)}set(e,t,n=.55){for(let s=0;s<this.n;s++){let r=e(s);this.tl[s]=r.lit,this.th[s]=r.h===void 0?r.lit>.5?.014:0:r.h,this.beat[s]=r.beat?1:0,this.wait[s]=t?this.dirs[s].angleTo(t)*n:0}}ripple(e,t=.03){let n=this.dirs[e];this.rip={c:n,t:0,amp:t}}select(e){this.ts.fill(0),e>=0&&(this.ts[e]=1)}tick(e,t){let n=!1,s=1-Math.exp(-e*7),r=1-Math.exp(-e*9);this.rip&&(this.rip.t+=e,this.rip.t>1.6&&(this.rip=null));for(let a=0;a<this.n;a++){this.wait[a]>0?this.wait[a]-=e:(this.lit[a]+=(this.tl[a]-this.lit[a])*s,this.h[a]+=(this.th[a]-this.h[a])*s),this.sel[a]+=(this.ts[a]-this.sel[a])*r;let o=0;this.beat[a]&&(o=.35+.35*Math.sin(t*3.2+a));let l=this.h[a];if(this.rip){let d=this.dirs[a].angleTo(this.rip.c),u=this.rip.t*1.5-d;if(u>0&&u<.5){let f=Math.sin(u/.5*Math.PI)*Math.exp(-d*2.2);l+=this.rip.amp*f,o+=f*.35}}this.pul[a]>.001&&(o+=this.pul[a],l+=this.pul[a]*.05,this.pul[a]*=Math.exp(-e*2.6));let c=(a%64+(a/64|0)*64)*4;this.d1[c]=this.lit[a],this.d1[c+1]=l,this.d1[c+2]=o,this.d1[c+3]=this.sel[a];let h=this.slotOf.get(a);h!==void 0?(this.ha[a]=Math.min(1,this.ha[a]+e*3),this.d2[c]=h%Qn,this.d2[c+1]=h/Qn|0,this.d2[c+2]=this.ha[a]):this.ha[a]>0&&(this.ha[a]=0,this.d2[c+2]=0)}this.t1.needsUpdate=!0,this.t2.needsUpdate=!0,this.u.time.value=t,this.cu&&(this.cu.time.value=t)}photo(e,t,n){if(e.flat){this.imgs.set(t,n);return}let s=this.slotOf.get(t);if(s===void 0){if(this.free.length)s=this.free.pop();else{let u=-1,f=1e18;for(let[b,g]of this.used)g<f&&b!==t&&(f=g,u=b);s=this.slotOf.get(u),this.slotOf.delete(u),this.used.delete(u),this.ha[u]=0}this.slotOf.set(t,s),this.ha[t]=0}this.used.set(t,performance.now());let r=i.cv||(i.cv=Object.assign(document.createElement("canvas"),{width:Vn,height:Vn})),a=r.getContext("2d",{willReadFrequently:!1}),o=n.naturalWidth||n.width,l=n.naturalHeight||n.height,c=Math.min(o,l);a.fillStyle="#ece8dc",a.fillRect(0,0,Vn,Vn),a.drawImage(n,(o-c)/2,(l-c)*(l>o?.2:.5),c,c,0,0,Vn,Vn);let h=e.getContext();e.initTexture(this.hi);let d=e.properties.get(this.hi).__webglTexture;e.state.activeTexture(h.TEXTURE0),e.state.bindTexture(h.TEXTURE_2D,d),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!1),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,h.NONE),h.texSubImage2D(h.TEXTURE_2D,0,s%Qn*Vn,(s/Qn|0)*Vn,h.RGBA,h.UNSIGNED_BYTE,r),e.state.unbindTexture()}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.hi.dispose(),this.t1.dispose(),this.t2.dispose(),this.core&&(this.core.geometry.dispose(),this.core.material.dispose())}},fl=class{constructor(e){this.cv=e;try{this.R=new Gr({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{this.flat=e.getContext("2d"),this.R={flat:!0,setClearColor(){},setPixelRatio(){},setSize:(o,l)=>{e.width=o*this.dpr,e.height=l*this.dpr},render:()=>this.paint()}}this.R.setClearColor(791313,1),this.dpr=Math.min(devicePixelRatio||1,2.25),this.scene=new Ii,this.cam=new Pt(34,1,.01,60),this.Q=new Ht,this.D=9,this.Dt=5,this.ox=0,this.oy=0,this.oxt=0,this.oyt=0,this.vel=new Ut,this.idle=0,this.spin=1,this.fly=null,this.on={},this.maxZ=1.95;let t=1400,n=new Float32Array(t*3),s=new Float32Array(t);for(let a=0;a<t;a++){let o=new Ut().randomDirection().multiplyScalar(18+Math.random()*16);n.set([o.x,o.y,o.z],a*3),s[a]=Math.random()}let r=new Ft;r.setAttribute("position",new xt(n,3)),r.setAttribute("s",new xt(s,1)),this.stars=new Ls(r,new Gt({transparent:!0,depthWrite:!1,uniforms:{r:{value:1}},vertexShader:"attribute float s;uniform float r;varying float a;void main(){a=.12+.6*s*s*s*s;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=(1.+2.2*s*s*s)*r;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.93,.95,.88,a*smoothstep(.5,.1,d));}"})),this.scene.add(this.stars),this.haloU={c:{value:new Me(.3,.5,.45)},a:{value:.5}},this.halo=new Ke(new Ds(2,2),new Gt({transparent:!0,depthWrite:!1,blending:Ga,uniforms:this.haloU,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float a;varying vec2 v;void main(){float d=length(v);float g=pow(max(1.-d,0.),2.2);gl_FragColor=vec4(c*g*a,1.);}"})),this.halo.scale.setScalar(2.1),this.halo.position.z=-.6,this.scene.add(this.halo),this.arcs=new zt,this.resize(),this.hands()}setSphere(e){this.s&&this.scene.remove(this.s.group),this.s=e,this.scene.add(e.group),e.group.add(this.arcs),e.mesh.material.uniforms.dim.value=1}resize(){this.W=innerWidth,this.H=innerHeight,this.R.setPixelRatio(this.dpr),this.R.setSize(this.W,this.H,!1),this.cam.aspect=this.W/this.H,this.cam.updateProjectionMatrix(),this.stars.material.uniforms.r.value=this.dpr,this.tan=Math.tan(this.cam.fov*Math.PI/360)}get S(){return Math.min(this.W-2*Math.abs(this.oxt),(this.H-2*Math.abs(this.oyt))*.94,this.H*(this.W>=900?.76:.8))*(this.k||1)}ppr(e=this.D){return this.H/(2*this.tan*(e-1))}get z(){return this.S/this.ppr()}distFor(e){return 1+e*this.H/(2*this.tan*this.S)}farD(){let e=this.S*.485,t=Math.atan(e*2*this.tan/this.H);return 1/Math.sin(t)}zoomTo(e){this.Dt=e>=9?this.farD():$t(this.distFor(e),1.05,this.farD()*1.04)}flyTo(e,t,n=1.1){let s=e.clone().applyQuaternion(this.Q),r=new Ht().setFromUnitVectors(s.normalize(),new Ut(0,0,1)).multiply(this.Q),a=t>=9?this.farD():this.distFor(t),o=this.Q.angleTo(r);this.vel.set(0,0,0),this.fly={q0:this.Q.clone(),q1:r,D0:this.D,D1:a,t:0,T:n*(.75+Math.min(o,2.6)*.35),hop:Math.max(0,o-.35)*.42*(this.farD()-1)*.5},this.Dt=a,this.idle=0}project(e,t){let n=t||new Ut;n.copy(e).applyQuaternion(this.Q);let s=n.z,r=this.D-s*1,a=this.H/(2*this.tan*r);return n.set(this.W/2+n.x*a+this.ox,this.H/2-n.y*a+this.oy,s),n}shows(e){return e>1/this.D}pick(e,t){let n=(e-this.W/2-this.ox)/(this.H/2)*this.tan,s=-(t-this.H/2-this.oy)/(this.H/2)*this.tan,r=new Ut(n,s,-1).normalize(),a=new Ut(0,0,this.D),o=a.dot(r),l=a.lengthSq()-1.02*1.02,c=o*o-l;return c<0?null:a.addScaledVector(r,-o-Math.sqrt(c)).normalize().applyQuaternion(this.Q.clone().invert())}nearest(e){let t=-2,n=-1,s=this.s.dirs;for(let r=0;r<s.length;r++){let a=s[r].dot(e);a>t&&(t=a,n=r)}return n}hands(){let e=this.cv,t=new Map,n=0,s=0,r=0,a=0,o=()=>{let c=[...t.values()];return Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y)};e.addEventListener("pointerdown",c=>{e.setPointerCapture(c.pointerId),t.set(c.pointerId,{x:c.clientX,y:c.clientY}),this.fly=null,this.vel.set(0,0,0),this.idle=0,t.size===1&&(n=0,s=performance.now()),t.size===2&&(r=o(),n=99),this.on.touch&&this.on.touch()}),e.addEventListener("pointermove",c=>{let h=t.get(c.pointerId);if(!h)return;let d=c.clientX-h.x,u=c.clientY-h.y;if(h.x=c.clientX,h.y=c.clientY,this.idle=0,t.size===2){let f=o();if(r>0){let b=1+(this.D-1)*r/f;this.D=this.Dt=$t(b,1.06,this.farD()*1.12)}r=f,this.rotate(d/2,u/2,0);return}if(n+=Math.abs(d)+Math.abs(u),n>7){let f=performance.now(),b=Math.max(8,f-a)/1e3;a=f,this.rotate(d,u,b)}});let l=c=>{t.has(c.pointerId)&&(t.delete(c.pointerId),t.size===0?(performance.now()-a>90&&this.vel.set(0,0,0),n<=7&&performance.now()-s<600?this.on.tap&&this.on.tap(c.clientX,c.clientY):this.on.drag&&this.on.drag()):r=0)};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("wheel",c=>{c.preventDefault(),this.fly=null,this.idle=0;let h=1+(this.Dt-1)*Math.exp($t(c.deltaY,-120,120)*.0021);this.Dt=$t(h,1.06,this.farD()*1.12),this.on.touch&&this.on.touch(),clearTimeout(this.wt),this.wt=setTimeout(()=>this.on.drag&&this.on.drag(),260)},{passive:!1})}rotate(e,t,n){let s=1/Math.min(this.ppr(),this.ppr(this.farD())*30)*(this.D>2.4?.72:1),r=new Ht().setFromEuler(new cn(t*s,e*s,0,"XYZ"));this.Q.premultiply(r).normalize(),n&&this.vel.lerp(new Ut(t*s/n,e*s/n,0),.45)}tick(e,t){this.idle+=e;let n=1-Math.exp(-e*6);if(this.ox+=(this.oxt-this.ox)*n,this.oy+=(this.oyt-this.oy)*n,this.fly){let r=this.fly;r.t=Math.min(1,r.t+e/r.T);let a=r.t<.5?4*r.t**3:1-(-2*r.t+2)**3/2;this.Q.slerpQuaternions(r.q0,r.q1,a);let o=Math.log(r.D0-1),l=Math.log(r.D1-1);this.D=1+Math.exp(o+(l-o)*a)+Math.sin(Math.PI*a)*r.hop,r.t>=1&&(this.fly=null,this.on.land&&this.on.land())}else{if(this.D=1+(this.D-1)*Math.exp(Math.log((this.Dt-1)/(this.D-1))*(1-Math.exp(-e*8))),this.vel.lengthSq()>1e-7&&(this.Q.premultiply(new Ht().setFromEuler(new cn(this.vel.x*e,this.vel.y*e,0))),this.vel.multiplyScalar(Math.exp(-e*2.4))),this.spin&&this.idle>2.2){let r=.085*this.spin*En(1.2,1.7,this.z)*En(2.2,4.5,this.idle);r>0&&this.Q.premultiply(new Ht().setFromEuler(new cn(r*.18*e,r*e,0)))}this.Q.normalize()}this.cam.position.set(0,0,this.D),this.cam.setViewOffset(this.W,this.H,-this.ox,-this.oy,this.W,this.H);let s=this.s;if(s){s.group.quaternion.copy(this.Q);let r=this.Q.clone().invert();s.u.up.value.set(0,1,0).applyQuaternion(r),s.u.rt.value.set(1,0,0).applyQuaternion(r);let a=this.z;s.u.tint.value=s.tintAt?s.tintAt(a):0,s.u.near.value=s.nearAt?s.nearAt(a):1,s.u.wob.value=En(.3,1.4,a),s.tick(e,t)}this.stars.rotation.y=t*.004,this.R.render(this.scene,this.cam)}paint(){let e=this.flat,t=this.s,n=this.dpr,s=new Ut,r=new Ut;if(e.setTransform(n,0,0,n,0,0),e.fillStyle="#0c1311",e.fillRect(0,0,this.W,this.H),!t)return;let a=1/this.D+.01;e.lineJoin="round";for(let o=0;o<t.n;o++){if(s.copy(t.dirs[o]).applyQuaternion(this.Q),s.z<a)continue;let l=.55+.45*s.z,c=$t(t.lit[o],0,1.2),h=t.colors[o],d=(.1+.72*c)*l,u=1e9,f=1e9,b=-1e9,g=-1e9;if(e.beginPath(),t.poly[o].forEach((p,y)=>{r.copy(t.dirs[o]).lerp(p,.93).normalize(),this.project(r,r),y?e.lineTo(r.x,r.y):e.moveTo(r.x,r.y),u=Math.min(u,r.x),f=Math.min(f,r.y),b=Math.max(b,r.x),g=Math.max(g,r.y)}),b<0||u>this.W||g<0||f>this.H)continue;e.closePath(),e.fillStyle=`rgb(${[h.r,h.g,h.b].map(p=>Math.min(255,Math.round(255*Math.pow(p*d,.4545)))).join()})`,e.fill();let m=t.imgs.get(o);if(m&&c>.3){let p=m.naturalWidth||m.width,y=m.naturalHeight||m.height,_=Math.min(p,y),v=Math.max(b-u,g-f);e.save(),e.clip(),e.globalAlpha=.9,e.drawImage(m,(p-_)/2,(y-_)*(y>p?.2:.5),_,_,(u+b-v)/2,(f+g-v)/2,v,v),e.restore()}t.sel[o]>.05&&(e.strokeStyle="#fff5dc",e.lineWidth=4*t.sel[o],e.stroke())}e.lineWidth=2.5;for(let o of this.arcs.children){let l=o.userData;e.strokeStyle="#"+l.u.c.value.getHexString(),e.globalAlpha=$t(l.u.f.value,0,1),e.beginPath();let c=!1;l.pts.forEach((h,d)=>{if(d/l.pts.length>l.u.t.value)return;if(s.copy(h).applyQuaternion(this.Q),s.z<.2){c=!1;return}let u=this.D-s.z,f=this.H/(2*this.tan*u),b=this.W/2+s.x*f+this.ox,g=this.H/2-s.y*f+this.oy;c?e.lineTo(b,g):e.moveTo(b,g),c=!0}),e.stroke(),e.globalAlpha=1}}arc(e,t,n,s=0){let r=e.angleTo(t),a=56,o=.06+r*.17,l=new Ut().crossVectors(e,t).normalize();l.lengthSq()<.5&&l.set(0,1,0);let c=[];for(let f=0;f<=a;f++){let b=f/a;c.push(e.clone().applyAxisAngle(l,r*b).multiplyScalar(1.022+Math.sin(Math.PI*b)*o))}let h=new Na(new Cr(c),a,.0052,6),d={t:{value:-s},c:{value:new Me(n)},f:{value:1},time:{value:0}},u=new Ke(h,new Gt({transparent:!0,depthWrite:!1,uniforms:d,vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,f,time;uniform vec3 c;varying float x;void main(){if(x>t)discard;float h=smoothstep(.12,.0,t-x)*step(t,1.05);float d=.62+.38*sin((x*26.-time*5.));gl_FragColor=vec4(mix(c,vec3(1.,.97,.88),.35+h*.65),f*(d+h));}"}));return u.userData={u:d,die:0,pts:c},this.arcs.add(u),u}clearArcs(){for(let e of this.arcs.children)e.userData.die=1}tickArcs(e,t){for(let n of[...this.arcs.children]){let s=n.userData.u;s.t.value=Math.min(1.2,s.t.value+e*.95),s.time.value=t,n.userData.die&&(s.f.value-=e*2.4,s.f.value<=0&&(this.arcs.remove(n),n.geometry.dispose(),n.material.dispose()))}}};var Uu={};jd(Uu,{JUNK:()=>vl,LEAN:()=>bl,LEAN_:()=>Z_,TOUCHY:()=>rs,WOW:()=>gl,allLinks:()=>Du,article:()=>K_,clean:()=>Wr,files:()=>ku,full:()=>J_,get:()=>Vs,https:()=>mi,known:()=>Xt,links:()=>ex,media:()=>tx,plain:()=>Lu,q:()=>bn,search:()=>Nu,sentences:()=>rm,similar:()=>yl,striking:()=>Q_,thumbs:()=>gi,today:()=>Fu,wikiUrl:()=>Pu});var j_="https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&",im="https://en.wikipedia.org/api/rest_v1/",pl=new Map,Y_=i=>new Promise(e=>setTimeout(e,i)),Cu=0,nm=[];async function Vs(i,e=3){if(pl.has(i))return pl.get(i);let t=(async()=>{for(;Cu>=5;)await new Promise(n=>nm.push(n));Cu++;try{for(let n=0;;n++)try{let s=await fetch(i);if(s.status===404)return null;if(!s.ok)throw new Error(s.status);return await s.json()}catch(s){if(n>=e)throw s;await Y_(500*2**n)}}finally{Cu--;let n=nm.shift();n&&n()}})();return pl.set(i,t),t.catch(()=>pl.delete(i)),t}var bn=i=>Vs(j_+new URLSearchParams(i)),sm=i=>{let e={};for(let t of(i.query||{}).normalized||[])e[t.to]=t.from;for(let t of(i.query||{}).redirects||[])e[t.to]=e[t.from]||t.from;return e},rs=/\b(erotic|porn\w*|sexual\w*|sex (?:act|toy|work)\w*|nud(?:e|es|ity)|genital\w*|penis\w*|vagina\w*|vulva\w*|masturbat\w*|orgasm\w*|rap(?:e|ed|ist|ing)|molest\w*|incest\w*|p(?:a)?edophil\w*|suicid\w*|self-harm\w*|overdos\w*|hanged (?:him|her|them)sel\w*|(?:kill|killed|shot|killing) (?:him|her|them)sel\w*|behead\w*|tortur\w*|mutilat\w*)\b/i,ml=i=>!rs.test(i),Wr=i=>(i||"").replace(/\s*\((?=[^()]*(?:\bpl\.|[əɛɪʊɔæˈːŋʃθð]|\b[A-Z]{2,}-[a-zə]|\b[a-zə]+-[A-Z]{2,}))[^()]*\)/g,"").replace(/\s*\((?:[^()]*?(?:pronounced|listen|IPA|lit\.|Latin:|Greek:|Ancient Greek|Arabic:|Japanese:|Chinese:|German:|French:|\/[^)]*\/)[^()]*|[,;\s]*)\)/gi,"").replace(/\s+([,.;:])/g,"$1").replace(/\(\s*[,;]\s*/g,"(").replace(/ {2,}/g," ").trim(),mi=i=>i&&(i.startsWith("//")?"https:"+i:i),Pu=i=>"https://en.wikipedia.org/wiki/"+encodeURIComponent(i.replace(/ /g,"_")),ei=new Map,Xt=i=>ei.get(i);async function gi(i){let e=[...new Set(i)].filter(t=>!ei.has(t));for(let t=0;t<e.length;t+=50){let n=e.slice(t,t+50),s=await bn({action:"query",prop:"pageimages|description|info",titles:n.join("|"),redirects:1,piprop:"thumbnail",pithumbsize:330,pilimit:50}),r=sm(s);for(let a of(s.query||{}).pages||[]){let o={title:a.title,desc:a.description||"",thumb:a.thumbnail&&a.thumbnail.source,missing:a.missing,len:a.length||0};ei.set(r[a.title]||a.title,o),ei.set(a.title,o)}for(let a of n)ei.has(a)||ei.set(a,{title:a,desc:"",missing:!0})}return i.map(t=>ei.get(t))}async function K_(i){let t=(((await bn({action:"query",prop:"extracts|description|pageimages|pageprops",titles:i,redirects:1,exintro:1,explaintext:1,piprop:"thumbnail|name",pithumbsize:960,ppprop:"disambiguation"})).query||{}).pages||[])[0];return!t||t.missing?null:{title:t.title,desc:t.description||"",intro:Wr(t.extract),lead:t.thumbnail&&t.thumbnail.source,file:t.pageimage,dis:t.pageprops&&"disambiguation"in t.pageprops}}async function J_(i){let t=(((await bn({action:"query",prop:"extracts",titles:i,redirects:1,explaintext:1,exsectionformat:"wiki"})).query||{}).pages||[])[0];return t&&t.extract||""}function rm(i){let e=[],t="";for(let n of i.split(`
`)){n=n.trim();let s=n.match(/^=+\s*(.*?)\s*=+$/);if(s){t=s[1];continue}if(/^(see also|references|notes|further reading|external links|bibliography|sources|gallery|citations|works|filmography|discography)/i.test(t)||n.length<50)continue;let r="";for(let a of Wr(n).split(/(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/)){if(r&&(a=r+" "+a),/(?:\b[A-Z]|\b(?:Mr|Mrs|Ms|Dr|St|Prof|Sr|Jr|vs|ca?|approx|No|Nos|Rev|Gen|Lt|Col|Capt|Sgt|Fr|al|etc|e\.g|i\.e|spp?|var|Inc|Ltd))\.$/.test(a)&&a.length<400){r=a;continue}r="",a.length>40&&e.push(a)}r.length>40&&e.push(r)}return e}var gl=[[/\b(only|sole)\b/i,2.6],[/\b(largest|smallest|oldest|longest|fastest|deepest|tallest|heaviest|strongest|loudest|hottest|coldest|youngest|rarest|highest|biggest|earliest|most (?:expensive|famous|dangerous|venomous|popular|common|abundant|powerful|valuable|visited|stolen|poisonous|intelligent))\b/i,4],[/\b(first|last)\b/i,1.6],[/\b(despite|surprising|surprisingly|mistakenly|mistaken|accident(?:al|ally)?|myth|misconception|contrary to|strange|bizarre|unusual|mystery|mysterious|unknown|unexplained|secret|legend|rumou?r|hoax|banned|illegal|stolen|cursed|forged|fake)\b/i,3.6],[/\b(never|no one|nobody|cannot|impossible|even though)\b/i,1.8],[/\b(more than|less than|fewer than|up to|as many as|as much as|nearly|almost|over|only) (?:US|A)?(?:\$|£|€)?\d[\d,.]*/i,2.3],[/\b(million|billion|trillion|percent|per cent|times (?:the|as|more|larger|bigger|faster))\b|%/i,1.8],[/\b(eat|eaten|eats|explod\w*|poison\w*|venom\w*|ghosts?|aliens?|gold|king|queen|emperor|pirates?|astronauts?|Moon|dinosaurs?|sharks?|lightning|frozen|underwater|blood|brain)\b/,1.1],[/\b(named after|name (?:comes|derives)|derives? from|comes from|inspired|invented|discovered|originally|nickname\w*)\b/i,1.9],[/\b(?:can|could) (?:survive|live|kill|see|hear|smell|change|regrow|detect|reach|weigh|grow|run|swim|fly|jump|taste|remember|recogni[sz]e|sleep)\b/i,2.8]],Z_=0,bl=[[/^(?:He|She|They|It|This|These|Those|That|His|Her|Their|Its|There|Such|Here)\b/,-4],[/^(?:However|In addition|Also|Additionally|Furthermore|Moreover|Similarly|Likewise|Thus|Therefore|Hence|Instead|Meanwhile|Subsequently|Eventually|Later|Then|Afterwards?|Finally|Following|After (?:this|that|the)|By (?:this|that|then)|During (?:this|that|the)|At (?:this|that|the) (?:time|point|end)|In the (?:days|weeks|months|years|end|same|following)|As a result|For example|For instance|On the other hand|Another|Both|Some|Others?|Many of|One of these|The (?:former|latter|other|second|third|next|same|two|three|birds|team|event|group|company|project|study|men|crew|paper|film|show|plot|article|section|authors?|researchers))\b/,-3],[/\b(?:he|she|him|his|her|hers)\b/,-1.5],[/\b(?:as of|citation|ibid|et al|pp\.|vol\.|Retrieved|Table \d|Figure \d|Fig\.|hypothes\w*|equation|matrix|theorem|coefficient|respectively|aforementioned|above|below|see also|the article|according to the)\b/i,-2.2],[/[=\\{}<>|^_~]|\bISBN\b|https?:/,-6],[/\d{4}\D.*\d{4}\D.*\d{4}/,-2],[/[;:]/,-.8],[/["“].*["”]/,-.6],[/[×☉±≈∝]|\b10\d{1,2} (?:K|J|W|Pa|Hz|kg|atoms|cells|electrons|particles|years|light|tonnes|solar)\b/,-9],[/^[^.]{2,110}\((?:c\. ?)?(?:1[5-9]|20)\d\d\)|^[A-Z][\w.]+ [A-Z][\w.]+, ["“]|["”],? .*, (?:19|20)\d\d\.$/,-6],[/\b(?:Trump|Biden|Putin|Netanyahu|columnist|Twitter|tweeted)\b/,-6],[/^(?:On|In|By|As of|Since) (?:\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December)?\s?\d{0,2},? ?\d{4}/,-1.1],[/\b(?:trials?|meta-analys\w+|participants|respondents|surveyed|respectively|specimens?|genus|haplogroup|copies|sales|sold over|downloads|exports?|per capita|subspecies|taxon\w*|published)\b/i,-1.3]];function Q_(i,e,t="",n=4){let s=t.toLowerCase(),r=e.toLowerCase().replace(/ \([^)]*\)$/,"").replace(/^(the|a) /,""),a=r.split(" ").filter(h=>h.length>3).sort((h,d)=>d.length-h.length)[0]||r,o=new Set;for(let h of i.matchAll(/\b[A-Z][a-zà-ÿ]+(?: [A-Z]\.)? ([A-Z][a-zà-ÿ]{2,})\b/g))r.includes(h[1].toLowerCase())||o.add(h[1]);let l=[];rm(i).forEach((h,d)=>{if(h.length>215||h.length<52||s.includes(h.toLowerCase().slice(0,60))||!/[.!?]["”’)]?$/.test(h)||rs.test(h))return;let u=0;for(let[g,m]of gl)g.test(h)&&(u+=m);for(let[g,m]of bl)g.test(h)&&(u+=m);let f=h.toLowerCase();f.includes(r)?u+=2.6:f.includes(a.slice(0,Math.max(4,a.length-2)))?u+=1.7:u-=.9;for(let g of h.matchAll(/(?:^|[^A-Z])\b([A-Z][a-zà-ÿ]{2,})\b/g)){let m=g.index+g[0].length-g[1].length,p=h.slice(0,m),y=h.slice(m+g[1].length);if(o.has(g[1])&&!/[A-Z][\w.à-ÿ-]* $/.test(p)&&!/^ [A-Z]/.test(y)){u-=2;break}}/\b(is|are|has|have|can)\b/.test(h)&&(u+=.7);let b=h.split(" ");u-=Math.max(0,h.length/b.length-6.1)*1.5+b.filter(g=>g.length>14).length*.7+(h.match(/\b[A-Z]{2,5}s?\b/g)||[]).filter(g=>!e.includes(g)&&!/^(NASA|USA|US|UK|DNA|BC|AD|BBC|CIA|FBI|KGB|UV|ISS)$/.test(g)).length*.9,u-=Math.abs(h.length-118)/85,u-=Math.min(d,240)/300,l.push([u,h,d])}),l.sort((h,d)=>d[0]-h[0]);let c=[];for(let[h,d,u]of l){if(h<2.3||c.length>=n)break;c.some(f=>Math.abs(f.i-u)<2)||c.push({s:d,i:u})}return c.map(h=>h.s)}var Lu=i=>(i=i.replace(/^(?:For instance|For example|However|In addition|Also|Moreover|Furthermore|Additionally|Similarly|Likewise|Thus|Therefore|Indeed|In fact|Later|Then|Finally),\s+/,""),i.charAt(0).toUpperCase()+i.slice(1));async function ex(i){let e=await bn({action:"parse",page:i,redirects:1,prop:"text",section:0,disableeditsection:1,disabletoc:1}),t=s=>{let r=new DOMParser().parseFromString(s,"text/html");r.querySelectorAll(".hatnote,.navbox,.metadata,.infobox .mw-file-description,sup,style,.sidebar,.IPA,.ambox,.thumb").forEach(o=>o.remove());let a=[];for(let o of r.querySelectorAll('p a[href^="/wiki/"],ul a[href^="/wiki/"]')){let l=decodeURIComponent(o.getAttribute("href").slice(6).split("#")[0]).replace(/_/g," ");!/:/.test(l)&&!a.includes(l)&&a.push(l)}return a},n=e&&e.parse?t(e.parse.text):[];if(n.length<46){let r=(((((await bn({action:"query",prop:"links",titles:i,redirects:1,plnamespace:0,pllimit:"max"})).query||{}).pages||[])[0]||{}).links||[]).map(l=>l.title).filter(l=>!n.includes(l)),a=7;for(let l of i)a=(a*31+l.charCodeAt(0))%9973;let o=[];for(;o.length<70&&r.length;)a=(a*137+71)%9973,o.push(r.splice(a%r.length,1)[0]);n=n.concat(o)}return n.filter(ml).filter(s=>s!==i&&!/^(List of|Lists of|Outline of|Index of|Timeline of|Category|History of the|\d{1,4}( BC)?$|\d+s$|ISBN|Doi|Help|Wikipedia|International Phonetic|Romanization|Latin language|Latin$|English language|Ancient Greek$|Greek language|United States$|United Kingdom$|England$|France$|Germany$)/i.test(s))}async function Du(i){let e=[],t={};for(let n=0;n<3;n++){let s=await bn({action:"query",prop:"links",titles:i,redirects:1,plnamespace:0,pllimit:"max",...t});if(e=e.concat((((s.query||{}).pages||[])[0]||{}).links||[]),!s.continue)break;t=s.continue}return e.map(n=>n.title)}async function yl(i,e=20){let n=(((await bn({action:"query",generator:"search",gsrsearch:"morelike:"+i,gsrlimit:e,gsrnamespace:0,prop:"pageimages|description|info",piprop:"thumbnail",pithumbsize:330})).query||{}).pages||[]).sort((s,r)=>s.index-r.index);for(let s of n)ei.has(s.title)||ei.set(s.title,{title:s.title,desc:s.description||"",thumb:s.thumbnail&&s.thumbnail.source,len:s.length||0});return n.map(s=>s.title).filter(ml)}async function Nu(i){return(((await bn({action:"query",generator:"prefixsearch",gpssearch:i,gpslimit:9,gpsnamespace:0,redirects:1,prop:"pageimages|description|pageprops",piprop:"thumbnail",pithumbsize:120,ppprop:"disambiguation"})).query||{}).pages||[]).filter(t=>!(t.pageprops&&"disambiguation"in t.pageprops)).sort((t,n)=>t.index-n.index).map(t=>({title:t.title,desc:t.description||"",thumb:t.thumbnail&&t.thumbnail.source}))}var vl=/icon|logo|flag of|commons|wikidata|edit-|question_book|symbol|padlock|ambox|portal|crystal|nuvola|gnome|stub|folder|disambig|red_pog|locator|increase|decrease|speaker|sound-|semi-protect|shackle|star_full|wiktionary|signature|_map_marker|blank/i;async function tx(i){let e=await Vs(im+"page/media-list/"+encodeURIComponent(i.replace(/ /g,"_"))+"?redirect=true").catch(()=>null),t=[];for(let n of e&&e.items||[]){if(vl.test(n.title))continue;let s=((n.caption||{}).text||"").replace(/\[(?:\d+|[a-z]|note \d+|citation needed)\]/g,"").replace(/\s*\(pictured\)/gi,"").replace(/\s+/g," ").trim(),r=n.title.replace(/^File:/,"").replace(/_/g," ");if(n.type==="image"){let a=n.srcset||[];if(!a.length)continue;t.push({t:"i",f:r,cap:s,src:mi(a[0].src),big:mi((a[1]||a[0]).src),lead:n.leadImage})}else n.type==="video"&&t.push({t:"v",f:r,cap:s})}return t}var ss=i=>{let e=new DOMParser().parseFromString(i||"","text/html");return e.querySelectorAll("style,script,.hlist,table").forEach(t=>t.remove()),(e.body.textContent||"").replace(/\s+/g," ").trim()};async function ku(i){let e={};for(let t=0;t<i.length;t+=20){let n=i.slice(t,t+20),s=await bn({action:"query",titles:n.map(a=>"File:"+a).join("|"),prop:"videoinfo",viprop:"url|mime|size|derivatives|extmetadata",viurlwidth:960,viextmetadatafilter:"Artist|LicenseShortName|LicenseUrl|ImageDescription"}),r=sm(s);for(let a of(s.query||{}).pages||[]){let o=(a.videoinfo||[])[0];if(!o)continue;let l=o.extmetadata||{},c=h=>l[h]&&l[h].value;e[(r[a.title]||a.title).replace(/^File:/,"")]={by:ss(c("Artist")).replace(/^(.{4,}?)\s*\1$/,"$1").slice(0,70),lic:ss(c("LicenseShortName")),licu:c("LicenseUrl"),desc:ss(c("ImageDescription")).slice(0,220),page:o.descriptionurl,poster:o.thumburl,url:o.url,mime:o.mime,dur:o.duration,src:(o.derivatives||[]).filter(h=>/^video\//.test(h.type)&&h.width<=1300)}}}return e}var Iu=i=>i.replace(/\s*\([^)]*pictured\)/i,"").replace(/\s+([,.;:?!])/g,"$1").trim(),nx=i=>i.charAt(0).toUpperCase()+i.slice(1);async function Fu(){let i=new Date;for(let e=0;e<2;e++){let t=new Date(i-e*864e5),n=`${t.getUTCFullYear()}/${String(t.getUTCMonth()+1).padStart(2,"0")}/${String(t.getUTCDate()).padStart(2,"0")}`,s=await Vs(im+"feed/featured/"+n,1).catch(()=>null)||await Vs("https://api.wikimedia.org/feed/v1/wikipedia/en/featured/"+n,1).catch(()=>null);if(s&&(s.news||[]).length){let r=o=>{let l=(o.titles||{}).normalized||o.title.replace(/_/g," ");return ei.has(l)||ei.set(l,{title:l,desc:o.description||"",thumb:o.thumbnail&&o.thumbnail.source}),{title:l,desc:o.description||"",thumb:o.thumbnail&&o.thumbnail.source,ex:o.extract||""}},a=o=>{let l=(o||"").match(/<b[^>]*>.*?href="[^"]*\/([^"\/#?]+)"/s)||(o||"").match(/href="[^"]*\/([^"\/#?]+)"[^>]*>\s*<b/s);return l&&decodeURIComponent(l[1]).replace(/_/g," ")};return{news:s.news.map(o=>({txt:Iu(ss(o.story)),main:a(o.story),links:(o.links||[]).map(r)})),otd:(s.onthisday||[]).filter(o=>ml(o.text||"")).slice(0,8).map(o=>({year:o.year,txt:Iu(ss(o.text)),links:(o.pages||[]).map(r)})),dyk:(s.dyk||[]).filter(o=>ml(o.text||o.html||"")).slice(0,8).map(o=>({txt:nx(Iu(ss(o.html||o.text)).replace(/^\.\.\.\s*/,"").replace(/^that\s+/i,"").replace(/\?$/,".")),main:a(o.html)})),pic:s.image&&{src:(s.image.thumbnail||{}).source,big:(s.image.image||{}).source,cap:ss((s.image.description||{}).html||(s.image.description||{}).text),by:ss((s.image.artist||{}).html||(s.image.artist||{}).text),lic:(s.image.license||{}).type,page:s.image.file_page}}}}return null}var qu={};jd(qu,{backs:()=>Wu,best:()=>Rl,chapters:()=>Xr,facts:()=>El,good:()=>yn,mention:()=>jr,moments:()=>Al,nice:()=>qr,page:()=>$r,plainness:()=>Ja,read:()=>lm,shelf:()=>Vu,short:()=>Tl,small:()=>Za,source:()=>Bu,years:()=>hm});var ix=[[/nasa\.gov$/,"NASA"],[/esa\.int$/,"European Space Agency"],[/eso\.org$/,"European Southern Observatory"],[/noaa\.gov$/,"NOAA"],[/usgs\.gov$/,"US Geological Survey"],[/nps\.gov$/,"US National Park Service"],[/(nlm\.)?nih\.gov$/,"US National Institutes of Health"],[/cdc\.gov$/,"CDC"],[/fda\.gov$/,"US FDA"],[/loc\.gov$/,"Library of Congress"],[/archives\.gov$/,"US National Archives"],[/(^|\.)si\.edu$/,"Smithsonian"],[/smithsonianmag\.com$/,"Smithsonian Magazine"],[/nhm\.ac\.uk$/,"Natural History Museum, London"],[/amnh\.org$/,"American Museum of Natural History"],[/britishmuseum\.org$/,"British Museum"],[/vam\.ac\.uk$/,"V&A Museum"],[/metmuseum\.org$/,"The Met"],[/moma\.org$/,"MoMA"],[/tate\.org\.uk$/,"Tate"],[/nationalgallery\.org\.uk$/,"National Gallery, London"],[/rijksmuseum\.nl$/,"Rijksmuseum"],[/louvre\.fr$/,"Louvre"],[/vangoghmuseum\.nl$/,"Van Gogh Museum"],[/sciencemuseum(group)?\.org\.uk$/,"Science Museum, London"],[/iwm\.org\.uk$/,"Imperial War Museums"],[/rmg\.co\.uk$/,"Royal Museums Greenwich"],[/bl\.uk$/,"British Library"],[/nationalarchives\.gov\.uk$/,"UK National Archives"],[/metoffice\.gov\.uk$/,"UK Met Office"],[/nhs\.uk$/,"NHS"],[/who\.int$/,"World Health Organization"],[/unesco\.org$/,"UNESCO"],[/un\.org$/,"United Nations"],[/worldbank\.org$/,"World Bank"],[/ipcc\.ch$/,"IPCC"],[/iucn(redlist)?\.org$/,"IUCN"],[/cern(\.ch)?$|home\.cern$/,"CERN"],[/nobelprize\.org$/,"Nobel Prize"],[/royalsociety\.org$/,"Royal Society"],[/britannica\.com$/,"Britannica"],[/plato\.stanford\.edu$/,"Stanford Encyclopedia of Philosophy"],[/iep\.utm\.edu$/,"Internet Encyclopedia of Philosophy"],[/oed\.com$/,"Oxford English Dictionary"],[/oxforddnb\.com$/,"Oxford Dictionary of National Biography"],[/oxfordreference\.com$|oxfordre\.com$/,"Oxford Reference"],[/worldhistory\.org$/,"World History Encyclopedia"],[/ourworldindata\.org$/,"Our World in Data"],[/nationalgeographic\.(com|org)$/,"National Geographic"],[/scientificamerican\.com$/,"Scientific American"],[/newscientist\.com$/,"New Scientist"],[/csiro\.au$/,"CSIRO"],[/bom\.gov\.au$/,"Bureau of Meteorology"],[/abs\.gov\.au$/,"Australian Bureau of Statistics"],[/awm\.gov\.au$/,"Australian War Memorial"],[/nma\.gov\.au$/,"National Museum of Australia"],[/nla\.gov\.au$/,"National Library of Australia"],[/naa\.gov\.au$/,"National Archives of Australia"],[/aiatsis\.gov\.au$/,"AIATSIS"],[/australian\.museum$|australianmuseum\.net\.au$/,"Australian Museum"],[/museumsvictoria\.com\.au$|museum\.vic\.gov\.au$/,"Museums Victoria"],[/slnsw\.(nsw\.)?gov\.au$/,"State Library of NSW"],[/adb\.anu\.edu\.au$/,"Australian Dictionary of Biography"],[/parksaustralia\.gov\.au$/,"Parks Australia"],[/gbrmpa\.gov\.au$/,"Great Barrier Reef Marine Park Authority"],[/olympics\.com$|olympic\.org$/,"International Olympic Committee"],[/computerhistory\.org$/,"Computer History Museum"],[/fas\.org$/,"Federation of American Scientists"],[/vatican\.va$/,"The Vatican"],[/mayoclinic\.org$/,"Mayo Clinic"],[/cancer\.org$/,"American Cancer Society"],[/apa\.org$/,"American Psychological Association"],[/aps\.org$/,"American Physical Society"],[/acs\.org$/,"American Chemical Society"],[/rsc\.org$/,"Royal Society of Chemistry"],[/nist\.gov$/,"NIST"],[/energy\.gov$|eia\.gov$/,"US Department of Energy"],[/seti\.org$/,"SETI Institute"],[/monticello\.org$/,"Monticello"],[/history\.navy\.mil$/,"US Naval History Command"],[/mathshistory\.st-andrews\.ac\.uk$/,"MacTutor, University of St Andrews"],[/bbc\.(co\.uk|com)$/,"BBC",1],[/abc\.net\.au$/,"ABC News Australia",1],[/reuters\.com$/,"Reuters",1],[/apnews\.com$/,"Associated Press",1],[/theguardian\.com$|guardian\.co\.uk$/,"The Guardian",1],[/nytimes\.com$/,"The New York Times",1],[/washingtonpost\.com$/,"The Washington Post",1],[/economist\.com$/,"The Economist",1],[/theconversation\.com$/,"The Conversation",1],[/smh\.com\.au$/,"The Sydney Morning Herald",1],[/npr\.org$/,"NPR",1],[/pbs\.org$/,"PBS",1],[/cbc\.ca$/,"CBC",1],[/theatlantic\.com$/,"The Atlantic",1],[/newyorker\.com$/,"The New Yorker",1],[/wired\.com$/,"Wired",1],[/arstechnica\.com$/,"Ars Technica",1],[/livescience\.com$/,"Live Science",1],[/space\.com$/,"Space.com",1],[/phys\.org$/,"Phys.org",1],[/sciencedaily\.com$/,"ScienceDaily",1],[/telegraph\.co\.uk$/,"The Telegraph",1],[/independent\.co\.uk$/,"The Independent",1],[/time\.com$/,"Time",1],[/latimes\.com$/,"Los Angeles Times",1],[/ft\.com$/,"Financial Times",1],[/bloomberg\.com$/,"Bloomberg",1],[/history\.com$/,"History",1],[/guinnessworldrecords\.com$/,"Guinness World Records",1]],sx=/((?:[A-Z][\w.&'’-]+ ){0,4}(?:University|Univ\.?|MIT|Academic|Clarendon|Belknap|Smithsonian(?: Institution)?|National Academies|CRC|CSIRO|Free|Island) (?:Press|Publishing)|Springer(?:[- ]\w+)?|Wiley(?:-\w+)?|John Wiley|Elsevier|Routledge|Blackwell(?: \w+)?|Taylor & Francis|Brill|De Gruyter|SAGE|McGraw[- ]Hill|Pearson|Palgrave(?: Macmillan)?|Macmillan|W\. ?W\. Norton|Norton|Penguin(?: \w+)?|Bloomsbury|Thames & Hudson|HarperCollins|Random House|Simon & Schuster|Knopf|Vintage|Allen & Unwin|Basic Books|Farrar|Houghton Mifflin|Little, Brown|Faber|Dorling Kindersley|National Geographic)/,rx=/^(medical hypotheses|arxiv|biorxiv|preprint|daily mail|the sun|forbes|buzzfeed|medium|blogspot|youtube|imdb|find a grave|tvtropes)$/i,ax=i=>i&&i.charAt(0).toUpperCase()+i.slice(1),Ml=i=>(i?i.textContent:"").replace(/\s+/g," ").trim(),om=i=>{try{return new URL(i).hostname.replace(/^www\d?\./,"")}catch{return""}},cm=i=>{let e=(i||"").match(/^https?:\/\/(?:web\.archive\.org|archive\.(?:today|ph|is))\/(?:web\/)?\d+(?:[a-z_]+)?\/(https?:\/\/.+)$/);return e?e[1]:i};function Bu(i,e){let t=i.className||"",n=[...i.querySelectorAll('a.external[href],a[href^="https://doi.org"],a[href^="//doi.org"]')].map(v=>mi(v.getAttribute("href"))),s=n.find(v=>/doi\.org\/10\./.test(v)),r=n.find(v=>!/doi\.org|api\.semanticscholar|ui\.adsabs|search\.worldcat|archive\.org\/details/.test(v)),a=Ml(i),o=[...i.querySelectorAll("i")].filter(v=>Ml(v)&&!v.parentElement.closest("i")),l=o.filter(v=>!v.closest("a.external")||/journal|news|magazine/.test(t)&&o.length===1),c=(/book|encyclop/.test(t)?o:[...l.slice(-1),...o]).map(Ml),h=cm(e||r||s||n[0]||""),d=om(h),u=/journal/.test(t)?"j":/book/.test(t)?"b":/news|magazine/.test(t)?"n":/encyclop/.test(t)?"e":/web/.test(t)?"w":/report|thesis|conference|techreport/.test(t)?"r":"o",f=(a.match(/\b(1[5-9]\d\d|20[0-3]\d)\b/)||[])[0]||"",b=((a.match(/[“"]([^”"]{4,220})[”"]/)||[])[1]||"").replace(/[.,]$/,""),g=/ncbi\.nlm\.nih\.gov\/(pmc|pubmed)|pmc\.ncbi|pubmed\.ncbi/.test(h),m=!g&&ix.find(([v])=>v.test(d)),p="",y=3,_=b;if(u==="j"&&c.length&&!rx.test(c[0])&&(p=c[0],y=1),m&&(y>1||u!=="j")&&(p=m[1],y=m[2]?2:1),y>1&&!m){let v=(a.match(sx)||[])[0];if(u==="b"||u==="e"){let E=c[0]||b;v?(p=E,y=/Univ|MIT|Academic|Clarendon|Belknap|Smithsonian|National Academies|CRC|CSIRO|Springer|Wiley|Elsevier|Routledge|Blackwell|Brill|Gruyter|SAGE|Taylor|Palgrave/.test(v)?1:2,_=(b&&b!==E?b+". ":"")+v):E&&/ISBN/.test(a)&&(p=E,y=2)}else/(^|\.)(gov|mil)(\.[a-z]{2})?$|(^|\.)(edu|ac)(\.[a-z]{2})?$/.test(d)?(p=u==="w"&&c[0]&&c[0].length<48&&!/\.(gov|edu|com|org)/i.test(c[0])?c[0]:d,y=1):u==="r"&&(s||v)&&(p=c[0]||v||d,y=1)}return p=(p||c[0]||d||"").replace(/\s*\((?:journal|magazine|newspaper|website|book)\)$/i,"").replace(/[.,]$/,""),p?(p.length>64&&(p=p.slice(0,61).replace(/\s\S*$/,"")+"..."),{name:p,title:_||a.slice(0,120),url:h||s||"",year:f,tier:y,kind:u,book:u==="b"&&!m}):null}var ox="style,script,link,meta,table,.hatnote,.navbox,.sidebar,.infobox,.metadata,.ambox,.toc,#toc,.noprint,.reflist,.mw-references-wrap,.references,.portalbox,.portal-bar,.shortdescription,.sistersitebox,.side-box,.navigation-not-searchable,.mw-empty-elt,.authority-control,.printfooter,.catlinks,.succession-box,.stub,.asbox,.quotebox,.gallery,.locmap,.legend,.clade,.barbox,.timeline-wrapper,.chart,.mw-kartographer-container,.haudio,.listen",am=/^(see also|references|notes|further reading|external links|bibliography|sources|citations|works cited|works|explanatory notes|footnotes|gallery|general references|general sources|filmography|discography|publications|selected (?:works|bibliography)|media gallery|cited (?:works|sources|references)|primary sources|secondary sources|notes and references|references and notes|list of .*|other uses|credits|personnel|charts|certifications|track listing|release history|cladogram|taxonomic list|systematics list|episodes|honou?rs and awards|awards and nominations)$/i,cx={0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079","-":"\u207B","\u2212":"\u207B","+":"\u207A"},lx="\uE000",hx="\uE001",ux="\uE002",dx=i=>{let e=[],t="";for(let n of i.split(/(?<=[.!?]["”’)]?(?:\uE000\d+\uE001|\uE002)*)\s+(?=["“‘(]?[A-Z0-9])/)){t&&(n=t+" "+n);let s=n.replace(/\uE000\d+\uE001|\uE002/g,"");if(/(?:\b[A-Z]|\b(?:Mr|Mrs|Ms|Dr|St|Prof|Sr|Jr|vs|ca?|approx|No|Nos|Rev|Gen|Lt|Col|Capt|Sgt|Fr|al|etc|e\.g|i\.e|spp?|var|Inc|Ltd|Co|fl|b|d|r))\.$/.test(s)&&n.length<420){t=n;continue}t="",e.push(n)}return t&&e.push(t),e},_l=new Map,$r=i=>{if(!_l.has(i)){let e=fx(i);_l.set(i,e),e.catch(()=>_l.delete(i))}return _l.get(i)};async function fx(i){let e=await bn({action:"parse",page:i,prop:"text|properties",redirects:1,disableeditsection:1,disablelimitreport:1,disabletoc:1});return!e||!e.parse?null:lm(e.parse.text,e.parse.title||i,(e.parse.properties||{}).wikibase_item)}function lm(i,e,t){let n=new DOMParser().parseFromString(i,"text/html"),s=n.querySelector(".mw-parser-output")||n.body,r=w=>{try{return decodeURIComponent(w)}catch{return w}},a=new Map,o=new Map;for(let w of n.querySelectorAll("cite")){let S=Bu(w);S&&(o.set(w,S),w.id&&a.set("#"+w.id,S))}let l=new Map;for(let w of n.querySelectorAll("ol.references>li[id]")){let S=w.querySelector(".reference-text")||w,T=[...S.querySelectorAll("cite")].map(M=>o.get(M)).filter(Boolean);for(let M of S.querySelectorAll('a[href^="#CITEREF"]')){let x=a.get(r(M.getAttribute("href")));x&&!T.includes(x)&&T.push(x)}if(!T.length){let M=S.querySelector("a.external[href]");if(M){let x=Bu(S,mi(M.getAttribute("href")));x&&(T=[x])}}l.set("#"+r(w.id),T)}let c=[],h=new Map,d=w=>(l.get(r(w))||[]).map(T=>(h.has(T)||(h.set(T,c.length),c.push(T)),h.get(T))),u=w=>{let S=w.cloneNode(!0);S.querySelectorAll("style,script,link,.IPA,.ext-phonos,ul,ol,dl,table,figure,.mw-reference-text").forEach(T=>T.remove());for(let T of S.querySelectorAll("sup.reference")){let M=T.querySelector("a[href]");T.replaceWith(M?d(M.getAttribute("href")).map(x=>lx+x+hx).join(""):"")}for(let T of S.querySelectorAll(".Template-Fact,.Inline-Template,sup.noprint"))T.replaceWith(ux);for(let T of S.querySelectorAll(".mwe-math-element"))T.replaceWith("\uE003");for(let T of S.querySelectorAll("sup"))T.replaceWith([...T.textContent].map(M=>cx[M]||M).join(""));return S.textContent.replace(/\s+/g," ")},f=[],b={id:"",lv:1,name:"",s:[],figs:[],links:[]};f.push(b);let g=!1,m=0,p=(w,S)=>{let T=u(w);m++;let M=dx(T).map(x=>{let R=[...x.matchAll(/\uE000(\d+)\uE001/g)].map(D=>+D[1]),P=/[\uE002\uE003]/.test(x);return{t:Wr(x.replace(/\uE000\d+\uE001|[\uE002\uE003]/g,"").replace(/ {2,}/g," ")),r:R,bad:P,p:m,li:S}}).filter(x=>x.t.length>12);for(let x=M.length-2;x>=0;x--)!M[x].r.length&&M[x+1].r.length&&(M[x].r=M[x+1].r,M[x].soft=1);for(let x of M)x.b=x.bad?-1:x.r.slice().sort((R,P)=>c[R].tier-c[P].tier)[0]??-1;b.s.push(...M);for(let x of w.querySelectorAll('a[href^="/wiki/"]')){let R=r(x.getAttribute("href").slice(6).split("#")[0]).replace(/_/g," ");!/:/.test(R)&&R!=="Main Page"&&b.links.push(R)}},y=w=>{let S=w.querySelector("video"),T=w.querySelector("img"),M=w.querySelector('a.mw-file-description,a[href*="File:"]'),x=S?(S.getAttribute("data-mwtitle")||"").replace(/_/g," "):M?r(M.getAttribute("href")).replace(/^.*File:/,"").replace(/_/g," "):"",R=w.querySelector("figcaption,.thumbcaption"),P=R?Wr(u(R).replace(/[\uE000-\uE003]\d*/g,"")).replace(/\s*\(pictured\)/gi,""):"";if(S){b.figs.push({t:"v",f:x,cap:P,poster:mi((S.getAttribute("poster")||"").split("?")[0]),src:[...S.querySelectorAll("source")].map(z=>({src:mi(z.getAttribute("src")),type:(z.getAttribute("type")||"").replace(/&quot;/g,'"'),width:+z.getAttribute("data-width")||0}))});return}if(!T||vl.test(x))return;let D=+T.getAttribute("width")||0;if(D&&D<110)return;let O=[T.getAttribute("src"),...(T.getAttribute("srcset")||"").split(",").map(z=>z.trim().split(" ")[0])].filter(Boolean).map(z=>mi(z.split("?")[0])).map(z=>[+(z.match(/\/(\d+)px-/)||[])[1]||9e3,z]).sort((z,Z)=>z[0]-Z[0]),V=O.filter(z=>z[0]<=1280).pop()||O[0];V&&b.figs.push({t:"i",f:x,cap:P,src:V[1],big:V[1],svg:/\.svg$/i.test(x)})},_=w=>{for(let S of w.children){let T=S.matches(".mw-heading")?S.querySelector("h2,h3,h4,h5,h6"):/^H[2-6]$/.test(S.tagName)?S:null;if(T){let M=+T.tagName[1],x=Ml(T).replace(/\[.*?\]/g,"");M===2&&(g=am.test(x)),b={id:T.id||x,lv:M,name:x,s:[],figs:[],links:[]},!g&&!(M>2&&am.test(x))&&f.push(b);continue}if(!g){if(S.tagName==="FIGURE"){y(S);continue}if(S.matches(".tmulti,.thumb")){S.querySelectorAll(".tsingle,.thumbinner").forEach(y);continue}if(!S.matches(ox)){if(S.tagName==="P"||S.tagName==="BLOCKQUOTE"){p(S);continue}if(S.tagName==="UL"||S.tagName==="OL"){let M=[...S.children];if(M.length<=14)for(let x of M)p(x,1);continue}/^(DIV|SECTION|DL|DD|CENTER)$/.test(S.tagName)&&_(S)}}}},v=s.querySelector(".infobox");if(v){let w=v.querySelector(".infobox-image,.image,td[colspan]");if(w)for(let S of w.querySelectorAll("a.mw-file-description"))y(S.parentElement.closest("span,td")||w)}_(s);let E=px(f,c,e,t);E.ext=[];for(let w of n.querySelectorAll("a.external[href]")){let S=cm(mi(w.getAttribute("href"))),T=om(S);for(let[M,x]of Ou)M.test(T+S.slice(S.indexOf(T)+T.length))&&!E.ext.some(R=>R.name===x)&&S.length>T.length+10&&E.ext.push({name:x,url:S,tier:x==="BBC"?2:1,title:"Straight to its own page on this"})}return E.ext.sort((w,S)=>Ou.findIndex(T=>T[1]===w.name)-Ou.findIndex(T=>T[1]===S.name)),E}var Ou=[[/britannica\.com\/(?!eb\/(?:contrib|editor))/,"Britannica"],[/plato\.stanford\.edu\/entries/,"Stanford Encyclopedia of Philosophy"],[/iep\.utm\.edu/,"Internet Encyclopedia of Philosophy"],[/(^|\.)nasa\.gov/,"NASA"],[/esa\.int/,"European Space Agency"],[/nobelprize\.org/,"Nobel Prize"],[/medlineplus\.gov/,"MedlinePlus, US National Library of Medicine"],[/nhs\.uk/,"NHS"],[/who\.int/,"World Health Organization"],[/whc\.unesco\.org|unesco\.org/,"UNESCO"],[/(^|\.)si\.edu/,"Smithsonian"],[/nationalgeographic\.com/,"National Geographic"],[/worldhistory\.org/,"World History Encyclopedia"],[/australian\.museum/,"Australian Museum"],[/nma\.gov\.au/,"National Museum of Australia"],[/adb\.anu\.edu\.au/,"Australian Dictionary of Biography"],[/awm\.gov\.au/,"Australian War Memorial"],[/usgs\.gov/,"US Geological Survey"],[/noaa\.gov/,"NOAA"],[/iucnredlist\.org/,"IUCN Red List"],[/animaldiversity\.org/,"Animal Diversity Web, University of Michigan"],[/britishmuseum\.org/,"British Museum"],[/vam\.ac\.uk/,"V&A Museum"],[/metmuseum\.org/,"The Met"],[/loc\.gov/,"Library of Congress"],[/bbc\.co\.uk\/(?:history|programmes|religion|science|nature)/,"BBC"],[/mathshistory\.st-andrews\.ac\.uk/,"MacTutor, University of St Andrews"],[/mathworld\.wolfram\.com/,"MathWorld"],[/rsc\.org/,"Royal Society of Chemistry"],[/oed\.com/,"Oxford English Dictionary"]];function px(i,e,t,n){i.forEach((l,c)=>{l.k=c,l.kids=[]});let s=[],r=[];for(let l of i.slice(1)){for(;r.length&&r[r.length-1].lv>=l.lv;)r.pop();(r.length?r[r.length-1].kids:s).push(l),l.up=r[r.length-1]||null,r.push(l)}let a=l=>l.s.reduce((c,h)=>c+h.t.length,0)+l.kids.reduce((c,h)=>c+a(h),0),o=l=>l.filter(c=>(c.kids=o(c.kids),a(c)>170||c.figs.length));return{title:t,qid:n,refs:e,lead:i[0],all:i,top:o(s)}}var yn=(i,e,t=2)=>e.b>=0&&i.refs[e.b].tier<=t;function Ja(i){let e=i.split(" ");return 6-Math.abs(e.length-17)/7-Math.max(0,i.length/e.length-5.1)*2-e.filter(t=>t.length>12).length*.8-(i.match(/[;:(]/g)||[]).length*.5-(i.match(/\b[A-Z]{3,}\b/g)||[]).length*.6-(/[=×≈∝]|°|\bmmHg\b/.test(i)?.8:0)}var Hu=i=>{let e=0;for(let[t,n]of bl)t.test(i)&&(e+=n);return e},Gu=i=>{let e=0;for(let[t,n]of gl)t.test(i)&&(e+=n);return e},mx=/\b(?:can|cannot|use[sd]?|live[sd]?|eats?|makes?|made|help(?:s|ed)?|found|built|killed|became|began|started|grows?|called|named|turn(?:s|ed)?|means)\b/,gx=/\b(?:the (?:latter|former|above|same (?:year|time|period))|latter|respectively|this (?:species|process|method|period|point|case|type|view|theory|approach|phenomenon)|these (?:species|two|three|methods|results|factors|changes)|such (?:a|an|as|species)|as (?:mentioned|noted|described) (?:above|earlier)|see (?:above|below))\b/i;function Tl(i,e,t=4,n=""){let s=wl(i.title+" "+n),r=e.filter(c=>!c.bad&&c.t.length>38&&c.t.length<300&&/[.!?]["”’)]?$/.test(c.t)&&!rs.test(c.t)),a=r.filter(c=>yn(i,c));a.length<2&&(a=r);let o=new Set;return a.map((c,h)=>{let d=!o.has(c.p);return o.add(c.p),{x:c,i:h,v:Ja(c.t)+(s.some(u=>c.t.toLowerCase().includes(u))?1.3:0)+(mx.test(c.t)?.5:0)-(gx.test(c.t)?4:0)-c.t.split(" ").filter(u=>u.replace(/\W/g,"").length>10&&!/^[A-Z]/.test(u)).length*.55+Gu(c.t)*.32+Hu(c.t)*(d?.25:.45)+(d?1.1:0)+(h===0?1.6:0)-h*.03+(yn(i,c,1)?.5:0)}}).sort((c,h)=>h.v-c.v).slice(0,t).sort((c,h)=>c.i-h.i).map(c=>c.x)}function El(i,e,t="",n=4){let s=t.toLowerCase(),r=e.toLowerCase().replace(/ \([^)]*\)$/,"").replace(/^(the|a) /,""),a=r.split(" ").filter(u=>u.length>3).sort((u,f)=>f.length-u.length)[0]||r,o=i.all.flatMap(u=>u.s),l=o.map(u=>u.t).join(" "),c=new Set;for(let u of l.matchAll(/\b[A-Z][a-zà-ÿ]+(?: [A-Z]\.)? ([A-Z][a-zà-ÿ]{2,})\b/g))r.includes(u[1].toLowerCase())||c.add(u[1]);let h=[];o.forEach((u,f)=>{let b=u.t;if(!yn(i,u)||b.length>210||b.length<48||!/[.!?]["”’)]?$/.test(b)||rs.test(b)||s.includes(b.toLowerCase().slice(0,50)))return;let g=Gu(b)+Hu(b),m=b.toLowerCase();m.includes(r)?g+=2.6:m.includes(a.slice(0,Math.max(4,a.length-2)))?g+=1.7:g-=.9;for(let p of b.matchAll(/(?:^|[^A-Z])\b([A-Z][a-zà-ÿ]{2,})\b/g)){let y=p.index+p[0].length-p[1].length,_=b.slice(0,y),v=b.slice(y+p[1].length);if(c.has(p[1])&&!/[A-Z][\w.à-ÿ-]* $/.test(_)&&!/^ [A-Z]/.test(v)){g-=2;break}}g+=(Ja(b)-3)*.5+(yn(i,u,1)?.6:0)-Math.min(f,240)/320,h.push([g,u,f])}),h.sort((u,f)=>f[0]-u[0]);let d=[];for(let[u,f,b]of h){if(u<2.2||d.length>=n)break;d.some(g=>Math.abs(g.i-b)<2)||d.push({x:f,i:b})}return d.map(u=>u.x)}var bx=/\b(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)( million| billion| thousand)? years ago\b|\b(\d{1,4}) (BCE?|CE|AD)\b|\bAD (\d{1,4})\b|\b(1[0-9]{3}|20[0-3]\d)s?\b/g;function hm(i){let e=[];for(let t of i.matchAll(bx))if(t[1]){let n=+t[1].replace(/,/g,"")*({" million":1e6," billion":1e9," thousand":1e3}[t[2]]||1);n>=1e3&&e.push(-n)}else if(t[3])e.push(/^B/.test(t[4])?-t[3]:+t[3]);else if(t[5])e.push(+t[5]);else{let n=+t[6],s=i.slice(t.index+t[0].length,t.index+t[0].length+14),r=i.slice(Math.max(0,t.index-3),t.index);n<=2030&&!/^ ?(?:km|m\b|kg|ft|mi\b|metres|meters|feet|miles|people|species|years|tonnes|tons|°|%|cm|mm|to \d|times|light|copies|soldiers|troops|square|BC)/.test(s)&&!/[$£€,.]$/.test(r)&&e.push(n)}return e}function Al(i,e=8,t=null){let n=i.all.flatMap(a=>a.s.map(o=>({x:o,s:a}))),s=[];n.forEach(({x:a,s:o},l)=>{let c=a.t;if(!yn(i,a)||c.length>235||c.length<40||rs.test(c)||!/[.!?]["”’)]?$/.test(c))return;let h=hm(c);if(!h.length||new Set(h).size>2)return;let d=Gu(c)*.6+Hu(c.replace(/^(?:By|In|On|During|Around|From) /,""))*.7+Ja(c)*.5+(/\b(first|began|invented|discovered|founded|opened|published|built|introduced|named|became|died|born|launched|created|earliest|proposed|described|coined|won|banned|sold|completed)\b/i.test(c)?2:0);s.push({y:h[0],x:a,s:o,v:d,i:l})}),s.sort((a,o)=>o.v-a.v);let r=[];for(let a of s){if(r.length>=e||a.v<.4)break;r.some(o=>o.y===a.y||Math.abs(o.i-a.i)<1)||r.filter(o=>a.y>1800&&o.y>1800&&Math.abs(o.y-a.y)<4).length>1||r.push(a)}return r.sort((a,o)=>a.y-o.y).map(a=>({y:a.y,t:ax(a.x.t.replace(/^(?:In|On|By|During|Around|In about|In around)(?: the)?(?: early| late| mid-?)?(?: (?:\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December)(?: \d{1,2},?)?)? ?(?:\d{4}s?|\d{1,4} (?:BCE?|CE|AD)|AD \d{1,4}),? /,"")),x:a.x,s:a.s}))}function Rl(i,e=8,t){let n=new Map;for(let r of t||i.all)for(let a of r.s)for(let o of a.r)i.refs[o].tier<=2&&n.set(o,(n.get(o)||0)+(a.soft?.5:1));let s=new Set;return[...n].map(([r,a])=>[i.refs[r],a+(i.refs[r].tier===1?3:0)+(i.refs[r].url?1:0)]).sort((r,a)=>a[1]-r[1]).map(r=>r[0]).filter(r=>{let a=r.name+r.title;return s.has(a)||!r.url?!1:(s.add(a),!0)}).slice(0,e)}var xl={P1417:["Britannica",i=>"https://www.britannica.com/"+i],P3123:["Stanford Encyclopedia of Philosophy",i=>`https://plato.stanford.edu/entries/${i}/`],P5088:["Internet Encyclopedia of Philosophy",i=>`https://iep.utm.edu/${i}/`],P604:["MedlinePlus, US National Library of Medicine",i=>`https://medlineplus.gov/${/^\d+$/.test(i)?"ency/article/"+i+".htm":i+".html"}`],P757:["UNESCO World Heritage",i=>`https://whc.unesco.org/en/list/${i.split("-")[0].replace(/\D+$/,"")}`],P8024:["Nobel Prize",i=>`https://www.nobelprize.org/laureate/${i}`],P1563:["MacTutor, University of St Andrews",i=>`https://mathshistory.st-andrews.ac.uk/Biographies/${i}/`],P1907:["Australian Dictionary of Biography",i=>`https://adb.anu.edu.au/biography/${i}`],P9000:["World History Encyclopedia",i=>`https://www.worldhistory.org/${i}/`]};async function Vu(i){if(!i)return[];let e="https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(`SELECT ?p ?v WHERE{VALUES ?p{${Object.keys(xl).map(s=>"wdt:"+s).join(" ")}}wd:${i} ?p ?v}`),t=await Vs(e,1).catch(()=>null),n=[];for(let s of((t||{}).results||{}).bindings||[]){let r=s.p.value.split("/").pop(),a=xl[r];a&&!n.some(o=>o.k===r)&&n.push({k:r,name:a[0],url:a[1](s.v.value),tier:1,title:"Straight to its own page on this"})}return n.sort((s,r)=>Object.keys(xl).indexOf(s.k)-Object.keys(xl).indexOf(r.k))}var um=[[/^(etymology|names?|naming|terminology|nomenclature|title|etymology and .*|names? and etymology|terminology and .*|name origin|origin of the (?:name|term))$/i,"Where the name comes from"],[/^(distribution|range|distribution and habitat|habitat|habitat and distribution|geographic(?:al)? (?:range|distribution)|range and habitat|distribution and ecology)$/i,"Where it lives"],[/^(description|appearance|morphology|physical (?:characteristics|description|appearance)|characteristics and appearance|identification)$/i,"What it looks like"],[/^(diet|feeding|food and feeding|diet and feeding|feeding habits|feeding and diet|diet and hunting|hunting and diet|predation and diet|foraging)$/i,"What it eats"],[/^(reproduction|breeding|breeding and .*|reproduction and (?:life ?cycle|development|lifespan|life span|growth)|mating|life cycle and reproduction)$/i,"Making babies"],[/^(life ?cycle|life history|growth and development)$/i,"From egg to adult"],[/^(behaviou?r|behaviou?r and ecology|ecology and behaviou?r|ecology|biology and ecology|biology and behaviou?r|social behaviou?r)$/i,"How it lives"],[/^(taxonomy|taxonomy and (?:evolution|systematics|etymology|naming|phylogeny)|classification and .*|phylogeny|phylogenetics|systematics|evolution and taxonomy|taxonomic history)$/i,"Its family tree"],[/^(evolution|evolutionary history|origins? and evolution|evolution and fossil record|fossil record|fossil history(?: and phylogeny)?)$/i,"How it evolved"],[/^(conservation|conservation status|threats|status and conservation|conservation and threats|threats and conservation|population and conservation|status)$/i,"Is it in danger?"],[/^(in (?:popular )?culture|popular culture|in (?:fiction|media|art|the media|literature)|cultural (?:significance|depictions?|references|impact|influence|importance|history|legacy)|society and culture|culture|depictions?|representations? in .*|in popular media|in arts? and .*|popular depictions)$/i,"In stories and culture"],[/^(early life|early life and (?:education|career|family)|early years|childhood|youth|childhood and education|life and career|biography)$/i,"Growing up"],[/^(reception|critical (?:reception|response|reaction)|reviews|public reaction|reactions?|response)$/i,"What people thought"],[/^(plot|synopsis|plot summary|summary|story)$/i,"The story"],[/^(production|development|writing|composition|creation|conception|making|manufacture|manufacturing|production process|preparation|design and development|development and (?:design|production))$/i,"How it was made"],[/^(overview|background|context|introduction|historical (?:background|context)|general)$/i,"The background"],[/^(signs and symptoms|symptoms|signs|presentation)$/i,"What it feels like"],[/^(causes?|etiology|aetiology|cause and .*|risk factors)$/i,"What causes it"],[/^(diagnosis|detection|screening)$/i,"How you can tell"],[/^(treatments?|management|therapy|treatment and .*)$/i,"How it is treated"],[/^(prevention|precautions)$/i,"How to avoid it"],[/^(epidemiology|prevalence|incidence)$/i,"Who gets it"],[/^(prognosis|outcomes?|complications)$/i,"What happens after"],[/^(pathophysiology|mechanisms?|pathogenesis|physiology|functions?|operation|principles?|working principle|principles? of operation|how it works|mechanism of action|theory|theory of operation|physical principles)$/i,"How it works"],[/^(structure|anatomy|composition|components?|construction|anatomy and physiology|design|architecture|structure and (?:function|composition)|parts)$/i,"How it is put together"],[/^(uses?|applications?|use and .*|practical applications|usage)$/i,"What it is used for"],[/^(discovery|discovery and .*|discovery history|first observations?|history of (?:discovery|observation|research))$/i,"How it was found"],[/^(formation|origins?|formation and .*|origin and .*|creation and .*)$/i,"How it began"],[/^(types|varieties|classification|kinds|variants|variations|forms|types of .*)$/i,"The different kinds"],[/^(safety|hazards?|dangers|health effects|toxicity|health|health (?:risks|concerns|impacts?)|adverse effects|side effects)$/i,"Is it dangerous?"],[/^(criticisms?|controversy|controversies|criticisms? and .*|controversies and .*|debate|disputes)$/i,"The arguments"],[/^(research|current research|research directions|studies|scientific (?:study|research))$/i,"What scientists are finding out"],[/^(observation|observations|observing|visibility|observational history|observation history)$/i,"How we see it"],[/^(mythology|folklore|in mythology|mythology and .*|legends?)$/i,"Myths and legends"],[/^(lifespan|life ?span|longevity)$/i,"How long it lives"],[/^(future|future (?:plans|developments?|prospects))$/i,"What comes next"],[/^(examples|notable examples|notable .*)$/i,"Famous ones"],[/^(rules|gameplay|play)$/i,"How to play"],[/^(aftermath|consequences|impacts?|effects|results?)$/i,"What happened next"],[/^(legacy|influence|significance|importance|legacy and .*)$/i,"Why it still matters"],[/^(death|death and legacy|final years(?: and death)?|later (?:life|years)(?: and death)?|illness and death)$/i,"Later life and death"],[/^(relationship (?:to|with) humans|interactions? with humans|relationship with people|human (?:interactions?|uses?)|as food|humans? and .*)$/i,"It and us"],[/^(properties|characteristics|physical properties|features|properties and .*)$/i,"What it is like"],[/^(statistics|figures)$/i,"The numbers"],[/^(economics|economy|economic (?:impact|importance))$/i,"The money side"],[/^(environmental (?:impact|effects|issues|concerns))$/i,"What it does to the planet"]],yx=/^(other.*|others|general|overview|modern|ancient|early|late|origins?|history|background|description|effects|men|women|males?|females?|adults?|early history|later|variations|types|examples|\d+.*)$/i,qr=(i,e)=>{for(let[t,n]of um)if(t.test(i))return e&&/^(Where it|What it|How it|It and|From egg|Is it|Its)/.test(n)?i:n;return i},zu=i=>i.reduce((e,t)=>e+t.t.length,0),Sl=i=>zu(i.s)+i.kids.reduce((e,t)=>e+Sl(t),0);function Xr(i,e=26){if(i.ch)return i.ch;let t=i.all.some(c=>/^(early life|childhood|early years|biography|personal life|career|reign)/i.test(c.name)),n=i.top.slice(),s=new Set;for(;;){let c=n.filter(d=>d.kids.length&&!s.has(d)&&Sl(d)>900).sort((d,u)=>Sl(u)-Sl(d)).find(d=>n.length+d.kids.length-(zu(d.s)<220&&!d.figs.length?1:0)<=e);if(!c)break;s.add(c);let h=zu(c.s)>=220||c.figs.length;n.splice(n.indexOf(c),1,...h?[c]:[],...c.kids)}let r=new Set;i.ch=n.map(c=>{let h=!s.has(c),d=h?dm(c):[c],u=qr(c.name,t);if(c.up&&(yx.test(c.name)&&!um.some(([b])=>b.test(c.name))||r.has(u))){let b=qr(c.up.name,t);b!==u&&(u=b+": "+(/^[A-Z][a-z]/.test(u)&&!/^[A-Z][a-z]+ [A-Z]/.test(u)?u.charAt(0).toLowerCase()+u.slice(1):u))}r.has(u)&&(u=c.name),r.add(u);let f=d.flatMap(b=>b.figs);return{id:c.id,name:u,raw:c.name,S:d,s:d.flatMap(b=>b.s),figs:f,links:d.flatMap(b=>b.links),up:c.up?qr(c.up.name,t):""}}).filter(c=>c.s.length||c.figs.length);let a=new Set;for(let c of i.ch)c.pic=c.figs.find(h=>h.t==="i"&&!h.svg&&!a.has(h.f))||c.figs.find(h=>!a.has(h.f))||null,c.pic&&a.add(c.pic.f);let o=[...i.ch.flatMap(c=>c.figs),...i.lead.figs,...i.all.flatMap(c=>c.figs)].filter(c=>!a.has(c.f)&&(c.t==="v"||!c.svg));i.spare=[];let l=new Set;for(let c of o)l.has(c.f)||(l.add(c.f),i.spare.push(c));return i.ch}var dm=i=>[i,...i.kids.flatMap(dm)],Za=i=>i.t==="v"?i.poster:(i.src||"").replace(/\/(?:960|1280|1024|800|640)px-/,"/500px-"),wl=i=>[...new Set(i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/[a-z]{4,}|\d[\d,.]*\d|\d{2,}/g)||[])].filter(e=>!/^(that|with|from|have|they|their|about|there|which|when|into|more|than|most|some|people|other|like|were|been|still|only|also|could|would|years?|this|your|what|after|before|first|because|where|until|them|then|just|very|much|many|even|every|never|always|around|called|named|made|make|makes|used|over|back|came|comes|took|part|ones|each|both|same|nearly|almost|without)$/.test(e)).map(e=>/\d/.test(e)?e.replace(/[,.]$/,""):e.slice(0,Math.max(4,e.length-2)));function Wu(i,e,t=4){let n=i.all.flatMap(d=>d.s),s=new Map,r=n.map(d=>{let u=wl(d.t);for(let f of u)s.set(f,(s.get(f)||0)+1);return u}),a=Math.max(n.length,8),o=[],l=new Set,c=wl(i.title),h=[];for(let d of e.split(/(?<=[.!?])\s+/)){let u=wl(d).filter(f=>!c.includes(f)&&s.has(f));u.length<2||n.forEach((f,b)=>{if(!yn(i,f))return;let g=0,m=0;for(let p of u)r[b].includes(p)&&(g+=Math.log(a/s.get(p))*(/\d/.test(p)?1.7:1),m++);m>=2&&g>4&&h.push([g*(yn(i,f,1)?1.15:1),f])})}for(let[d,u]of h.sort((f,b)=>b[0]-f[0])){let f=i.refs[u.b];if(!(!f.url||l.has(f.name))&&(l.add(f.name),o.push(f),o.length>=t))break}return o}function jr(i,e,t){let n=e.toLowerCase().replace(/ \([^)]*\)$/,"").replace(/^(the|a) /,""),s=new RegExp("\\b"+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(s|es)?\\b","i"),r=null,a=-9;for(let o of i.all)for(let l of o.s){if(l.bad||l.t.length>260||l.t.length<40||!s.test(l.t)||rs.test(l.t))continue;let c=(yn(i,l)?2:0)+Ja(l.t)*.4+(/^(He|She|They|It|This|These|His|Her|Their|Its|However|Such)\b/.test(l.t)?-2:0)+(/\b(because|named|inspired|first|led to|used|caused|origin|believed)\b/i.test(l.t)?1:0);c>a&&(a=c,r=l)}return r&&{t:r.t,r:yn(i,r)?i.refs[r.b]:null,v:a}}var vx=/^(World War I|World War II|Water|Gold|Money|Language|City|Trade|War|Law|Time|Roman Empire|British Empire|Christianity|Islam|Bible|Jerusalem|Istanbul|New York City|Tokyo|English language|University|Electricity|Newspaper|Television|Internet|Wikipedia|Middle Ages|Ancient Egypt|Ancient Greece|Byzantine Empire|Ottoman Empire|Industrial Revolution|Oxygen|Hydrogen|Carbon|Moon|Sun|United Nations|European Union|Cold War|Family|Death|Life)$/;async function _x(i){let e=new Set,t={};for(let n=0;n<4;n++){let s=await bn({action:"query",list:"backlinks",bltitle:i,blnamespace:0,bllimit:500,blfilterredir:"nonredirects",...t});for(let r of(s.query||{}).backlinks||[])e.add(r.title);if(!s.continue)break;t=s.continue}return e}async function xx(i,e){let t=[],n=i.slice(0,100),s=e.slice(0,50);for(let r=0;r<n.length;r+=50){let a={};for(let o=0;o<3;o++){let l=await bn({action:"query",prop:"links",titles:n.slice(r,r+50).join("|"),pltitles:s.join("|"),pllimit:500,...a});for(let c of(l.query||{}).pages||[])for(let h of c.links||[])t.push([c.title,h.title]);if(!l.continue)break;a=l.continue}}return t}async function fm(i,e,t,n){let s=p=>n.get(p),r=(s(i)||{}).g,a=(s(e)||{}).g,o=p=>{let y=s(p);return Math.random()*1.1-(vx.test(p)?3:0)+(y&&y.g!==r?.7:0)+(y&&y.g!==a?.5:0)},[l,c]=await Promise.all([Du(i),_x(e)]),h=l.filter(p=>s(p)&&p!==e&&p!==i),d=[...c].filter(p=>s(p)&&p!==i&&p!==e),u=new Set(d),f=h.filter(p=>u.has(p)),b=null,g=async p=>{let y=[];for(let _=0;_<p.length;_++){let v=s(p[_]),E="",w=null;if(_){let S=await $r(p[_-1]).catch(()=>null),T=S&&(jr(S,v?v.name:p[_],p[_])||jr(S,p[_],p[_]));if(!T)return null;E=T.t,w=T.r}y.push({title:p[_],name:v?v.name:p[_].replace(/ \([^)]*\)$/,""),i:v?v.i:void 0,txt:E,r:w})}return y},m=async()=>{let p=h.slice().sort((v,E)=>o(E)-o(v)),y=d.slice().sort((v,E)=>o(E)-o(v)),_=(await xx(p,y)).filter(([v,E])=>v!==E&&v!==e&&E!==i);_.sort((v,E)=>o(E[0])+o(E[1])-o(v[0])-o(v[1]));for(let[v,E]of _.slice(0,7)){let w=await g([i,v,E,e]);if(w)return w}return null};if((f.length<4||Math.random()<.6)&&(b=await m().catch(()=>null)),!b){for(let p of f.sort((y,_)=>o(_)-o(y)).slice(0,7))if(b=await g([i,p,e]),b)break}if(b||(b=await m().catch(()=>null)),!b&&l.includes(e)&&(b=await g([i,e])),!b){let p=l.filter(y=>c.has(y)&&!/^(List of|Outline of|\d)|\(disambiguation\)/.test(y));for(let y of p.sort(()=>Math.random()-.5).slice(0,6))if(b=await g([i,y,e]),b)break}return b}function $u(i,e){if(e===tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ur||e===ja){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ur)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Cl=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Fi.extractUrlBase(e);a=Fi.resolveURL(c,this.path)}else a=Fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ir(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ym){try{a[Ze.KHR_BINARY_GLTF]=new pd(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ze.KHR_MATERIALS_UNLIT:a[d]=new Ju;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[d]=new md(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[d]=new gd;break;case Ze.KHR_MESH_QUANTIZATION:a[d]=new bd;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Mx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ki(h),c.distance=d;break;case"spot":c=new Ba(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Ju=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(o,o)}return Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],tn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],tn),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],tn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hd=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ud=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},dd=class{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},fd=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let b of d){let g=new We,m=new N,p=new Ht,y=new N(1,1,1),_=new Is(b.geometry,b.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,g.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let E=l[v];_.instanceColor=new ts(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&b.geometry.setAttribute(v,l[v]);Tt.prototype.copy.call(_,b),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ym="glTF",Qa=12,pm={JSON:1313821514,BIN:5130562},pd=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qa,r=new DataView(e,Qa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===pm.JSON){let c=new Uint8Array(e,Qa+a,o);this.content=n.decode(c)}else if(l===pm.BIN){let c=Qa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=vd[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=vd[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Yr[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let b in f.attributes){let g=f.attributes[b],m=l[b];m!==void 0&&(g.normalized=m)}d(f)},o,c,tn,u)})})}},gd=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bd=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Il=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,b=e*c,g=b-c,m=-2*f+3*u,p=f-u,y=1-m,_=p-u+d;for(let v=0;v!==o;v++){let E=a[g+v+o],w=a[g+v+l]*h,S=a[b+v+o],T=a[b+v]*h;r[v]=y*E+_*w+m*S+p*T}return r}},Sx=new Ht,yd=class extends Il{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Sx.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mm={9728:en,9729:Kt,9984:Ec,9985:Lr,9986:Us,9987:Nn},gm={33071:ai,33648:gr,10497:Ji},Xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wx={CUBICSPLINE:void 0,LINEAR:Rs,STEP:As},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),i.DefaultMaterial}function Ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ex(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Ax(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rx(i){let e,t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yu(t.attributes):e=i.indices+":"+Yu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yu(i.targets[n]);return e}function Yu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _d(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ix=new We,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ni(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ws(r,o,s),bi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Xu[s.type],o=Yr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new xt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Xu[s.type],c=Yr[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0,g,m;if(f&&f!==d){let p=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(g=new c(o,p*f,s.count*f/h),_=new Sr(g,f/h),t.cache.add(y,_)),m=new wr(_,l,u%f/h,b)}else o===null?g=new c(s.count*l):g=new c(o,u,s.count*l),m=new xt(g,l,b);if(s.sparse!==void 0){let p=Xu.SCALAR,y=Yr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new y(a[1],_,s.sparse.count*p),w=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,T=E.length;S<T;S++){let M=E[S];if(m.setX(M,w[S*l]),l>=2&&m.setY(M,w[S*l+1]),l>=3&&m.setZ(M,w[S*l+2]),l>=4&&m.setW(M,w[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=mm[u.magFilter]||Kt,h.minFilter=mm[u.minFilter]||Nn,h.wrapS=gm[u.wrapS]||Ji,h.wrapT=gm[u.wrapT]||Ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let b=u;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Jt(g);m.needsUpdate=!0,u(m)}),t.load(Fi.resolveURL(d,r.path),b,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),bi(d,a),d.userData.mimeType=a.mimeType||Cx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Rr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ar,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Mn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let d=s[Ze.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],tn),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,wt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=wn);let h=r.alphaMode||ju.OPAQUE;if(h===ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ju.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==xn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xn){let d=r.emissiveFactor;o.emissive=new Me().setRGB(d[0],d[1],d[2],tn)}return r.emissiveTexture!==void 0&&a!==xn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,wt)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),bi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ws(s,d,r),d})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return bm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Rx(c),d=s[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=bm(new Ft,c,t),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Tx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,b=h.length;f<b;f++){let g=h[f],m=a[f],p,y=c[f];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ta(g,y):new Ke(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=$u(p.geometry,ja):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=$u(p.geometry,Ur));else if(m.mode===Wn.LINES)p=new Aa(g,y);else if(m.mode===Wn.LINE_STRIP)p=new Ps(g,y);else if(m.mode===Wn.LINE_LOOP)p=new Ra(g,y);else if(m.mode===Wn.POINTS)p=new Ls(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ax(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),m.extensions&&Ws(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,b=d.length;f<b;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Ws(s,d[0],r),d[0];let u=new zt;r.extensions&&Ws(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,b=d.length;f<b;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(ru.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new We;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ea(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],b=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[b.input]:b.input,y=s.parameters!==void 0?s.parameters[b.output]:b.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(b),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],b=d[2],g=d[3],m=d[4],p=[];for(let _=0,v=u.length;_<v;_++){let E=u[_],w=f[_],S=b[_],T=g[_],M=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let x=n._createAnimationTracks(E,w,S,T,M);if(x)for(let R=0;R<x.length;R++)p.push(x[R])}let y=new Ua(r,void 0,p);return bi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Ix)});for(let f=0,b=d.length;f<b;f++)h.add(d[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Tr:c.length>1?h=new zt:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),bi(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),bi(r,n),n.extensions&&Ws(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);let c=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof mn||u instanceof Jt)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(as[r.path]){case as.weights:c=li;break;case as.rotation:c=hi;break;case as.translation:case as.scale:c=ui;break;default:n.itemSize===1?c=li:c=ui;break}let h=s.interpolation!==void 0?wx[s.interpolation]:Rs,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){let b=new c(l[u]+"."+as[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_d(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof hi?yd:Il;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Px(i,e,t){let n=e.attributes,s=new on;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=_d(Yr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,b=u.max;if(f!==void 0&&b!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(b[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(b[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(b[2]))),u.normalized){let g=_d(Yr[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new _n;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function bm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=vd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return et.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),bi(i,e),Px(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ex(i,e.targets,t):i})}var vm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);y[_]=v>96?v-97:v>64?v-39:v+4}for(var E=0,_=0;_<p.length;++_)y[E++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,E)}function l(p,y,_,v,E,w,S){var T=p.exports.sbrk,M=v+3&-4,x=T(M*E),R=T(w.length),P=new Uint8Array(p.exports.memory.buffer);P.set(w,R);var D=y(x,v,E,R,w.length);if(D==0&&S&&S(x,M,E),_.set(P.subarray(x,x+v*E)),T(x-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(_){var v=_.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function b(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(_),E=d.length;E<p;++E)d[E]=f(v);for(var E=p;E<d.length;++E)d[E].object.postMessage({});d.length=p,URL.revokeObjectURL(v)}function g(p,y,_,v,E){for(var w=d[0],S=1;S<d.length;++S)d[S].pending<w.pending&&(w=d[S]);return new Promise(function(T,M){var x=new Uint8Array(_),R=++u;w.pending+=p,w.requests[R]={resolve:T,reject:M},w.object.postMessage({id:R,count:p,size:y,source:x,mode:v,filter:E},[x.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(_){try{var v=new Uint8Array(y.count*y.size);l(_,_.exports[y.mode],v,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(E){self.postMessage({id:y.id,count:y.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,y,_,v,E){l(r,r.exports.meshopt_decodeVertexBuffer,p,y,_,v,r.exports[c[E]])},decodeIndexBuffer:function(p,y,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,y,_,v)},decodeIndexSequence:function(p,y,_,v){l(r,r.exports.meshopt_decodeIndexSequence,p,y,_,v)},decodeGltfBuffer:function(p,y,_,v,E,w){l(r,r.exports[h[E]],p,y,_,v,r.exports[c[w]])},decodeGltfBufferAsync:function(p,y,_,v,E){return d.length>0?g(p,y,_,h[v],c[E]):a.then(function(){var w=new Uint8Array(p*y);return l(r,r.exports[h[v]],w,p,y,_,r.exports[c[E]]),w})}}})();var Pl=class extends Ii{constructor(){super();let e=new Qi;e.deleteAttribute("uv");let t=new Mn({side:nn}),n=new Mn,s=new ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Is(e,n,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ke(e,Kr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ke(e,Kr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ke(e,Kr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ke(e,Kr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ke(e,Kr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ke(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(i){return new ka({color:0,emissive:16777215,emissiveIntensity:i})}var Sd=N,_m=new Cl;_m.setMeshoptDecoder(vm);var Md=new Map;function xm(i){let e=new Ft,t=i.geometry.attributes,n=s=>{let r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++)r[a*3]=s.getX(a),r[a*3+1]=s.getY(a),r[a*3+2]=s.getZ(a);return new xt(r,3)};return e.setAttribute("position",n(t.position)),t.normal&&e.setAttribute("normal",n(t.normal)),e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld),t.normal||e.computeVertexNormals(),e}async function wd(i,e){if(!Md.has(i)){let t=await fetch("models/"+i+".glb"),n=+t.headers.get("content-length")||0,s=t.body.getReader(),r=[],a=0,o=document.createElement("div");for(o.className="bar",o.innerHTML="<p>Fetching the 3D model</p><i><b></b></i>",e.append(o);;){let{done:l,value:c}=await s.read();if(l)break;r.push(c),a+=c.length,o.querySelector("b").style.width=Math.min(100,n?a/n*100:a/25e3)+"%"}o.remove(),Md.set(i,await new Blob(r).arrayBuffer())}return _m.parseAsync(Md.get(i).slice(0),"")}function Ll(i,{dist:e=4,bg:t=989206,tilt:n=.25,env:s=.9,min:r=.4,max:a=2.2,spin:o=.25}={}){let l=document.createElement("canvas");i.append(l);let c=new Gr({canvas:l,antialias:!0});c.setPixelRatio(Math.min(devicePixelRatio||1,2)),c.setClearColor(t,1),c.toneMapping=Sc,c.toneMappingExposure=1.05;let h=new Ii,d=new Pt(34,1,.01,100),u=new Hr(c);h.environment=u.fromScene(new Pl,.04).texture,h.environmentIntensity=s;let f=new ns(16774368,2.1);f.position.set(-2,3,3.4),h.add(f);let b=new ns(10471679,1.1);b.position.set(2.5,1,-3),h.add(b);let g=new zt;h.add(g);let m={R:c,S:h,cam:d,piv:g,yaw:0,pit:n,z:1,zt:1,cy:0,cyt:0,spin:o,on:!0,tick:null,tap:null,key:f,rim:b},p=new Map,y=0,_=0,v=0,E=performance.now(),w=9,S=()=>{let R=i.getBoundingClientRect();m.W=R.width,m.H=R.height,c.setSize(R.width,R.height,!1),l.style.width=R.width+"px",l.style.height=R.height+"px",d.aspect=R.width/R.height,d.updateProjectionMatrix()};S();let T=new ResizeObserver(S);T.observe(i),l.style.touchAction="none";let M=()=>{let R=[...p.values()];return Math.hypot(R[0][0]-R[1][0],R[0][1]-R[1][1])};l.onpointerdown=R=>{l.setPointerCapture(R.pointerId),p.set(R.pointerId,[R.clientX,R.clientY]),v=0,y=0,p.size===2&&(_=M())},l.onpointermove=R=>{let P=p.get(R.pointerId);if(!P)return;let D=R.clientX-P[0],O=R.clientY-P[1];if(P[0]=R.clientX,P[1]=R.clientY,w=0,v+=Math.abs(D)+Math.abs(O),p.size===2){let V=M();m.zt=Math.min(a,Math.max(r,m.zt*_/V)),_=V;return}m.yaw+=D*.009,y=D*.009*60,m.pit=Math.max(-1.4,Math.min(1.4,m.pit+O*.007))},l.onpointerup=l.onpointercancel=R=>{if(p.delete(R.pointerId),v<7&&m.tap){let P=l.getBoundingClientRect();m.tap(new Ee((R.clientX-P.left)/P.width*2-1,1-(R.clientY-P.top)/P.height*2))}},l.addEventListener("wheel",R=>{R.preventDefault(),m.zt=Math.min(a,Math.max(r,m.zt*Math.exp(R.deltaY*.0015)))},{passive:!1});let x=R=>{if(!m.on)return;requestAnimationFrame(x);let P=Math.min(.05,(R-E)/1e3);E=R,w+=P,p.size||(m.yaw+=y*P,y*=Math.exp(-P*3),w>1.6&&(m.yaw+=m.spin*P));let D=1-Math.exp(-P*7);m.z+=(m.zt-m.z)*D,m.cy+=(m.cyt-m.cy)*D;let O=e*m.z*Math.max(1,.92/d.aspect*(m.wide||1));g.rotation.y=m.yaw,d.position.set(0,m.cy+Math.sin(m.pit)*O,Math.cos(m.pit)*O),d.lookAt(0,m.cy,0),m.tick&&m.tick(P,R/1e3),c.render(h,d)};return requestAnimationFrame(x),m.stop=()=>{m.on=!1,T.disconnect(),h.traverse(R=>{if(R.geometry&&R.geometry.dispose(),R.material)for(let P of[].concat(R.material)){for(let D in P)P[D]&&P[D].isTexture&&P[D].dispose();P.dispose()}}),u.dispose(),c.dispose(),c.forceContextLoss&&c.forceContextLoss()},m}var Lx={voyager:[1.75],webb:[1.3,0,.35],cassini:[1.6],persev:[.86,0,.5],hubble:[.88],ingen:[1.15],shuttle:[1.02,Math.PI/2,.45],issb:[.93,0,Math.PI/2-.5],lm:[.92],amber:[.92],satv:[1.05]};function Mm(i,e,t,n,s){let[r,a,o]=Lx[i]||[1],l=Ll(e,{dist:3.5/r,tilt:.28,env:.72,min:.35});l.R.toneMappingExposure=i==="amber"?1.25:.92,l.key.intensity=1.7,l.yaw=o||0,n(s);let c={amber:"Model by Lo\xEFc Norgeot, mosquito scan by Geoffrey Marchal, CC BY 4.0",camera:"Model by UX3D, CC0"}[i]||"3D model by NASA"+(i==="shuttle"||i==="issb"?", colours added":"");return t.innerHTML=`<p class="cr">${c}</p>`,wd(i,e).then(h=>{if(!l.on)return;let d=h.scene,u=new on().setFromObject(d),f=u.getCenter(new Sd),b=u.getSize(new Sd),g=1.9/Math.max(b.x,b.y,b.z);d.position.sub(f);let m=new zt;m.add(d),m.scale.setScalar(g),a&&(m.rotation.x=a),l.piv.add(m),d.traverse(y=>{if(y.isMesh&&y.material)for(let _ of[].concat(y.material))_.envMapIntensity=1.1,_.metalness>.9&&_.roughness<.15&&(_.roughness=.22)});let p=0;l.tick=y=>{p=Math.min(1,p+y*1.3);let _=1-(1-p)**3;m.scale.setScalar(g*(.6+.4*_))}}).catch(()=>n("Couldn't fetch that model. Close this and try again.")),l}function Sm(i,e,t){let n=Ll(i,{dist:3.7,tilt:.12,env:.75,min:.5,spin:.18}),s=70,r=0,a=!1,o=0,l={a:{value:0},v:{value:0}},c=g=>(g.onBeforeCompile=m=>{m.uniforms.uA=l.a,m.uniforms.uV=l.v,m.vertexShader=`uniform float uA,uV;
`+m.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;float up=smoothstep(-.10,.32,position.y);vec3 ax=vec3(position.x*.0+.05,position.y,.02);vec3 rad=position-ax;float k=uV*(1.-up)*.13+uA*up*.09;transformed-=rad*k;transformed.y+=uV*(1.-up)*.045;float tw=uV*(1.-up)*.16;float cs=cos(tw),sn=sin(tw);transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz;")},g),h={muscle:c(new Dt({color:"#a8322f",roughness:.42,clearcoat:.55,clearcoatRoughness:.35,sheen:.3})),coronary:c(new Dt({color:"#e0a53c",roughness:.4,clearcoat:.5})),aorta:c(new Dt({color:"#d8463f",roughness:.4,clearcoat:.5})),pulmonary:c(new Dt({color:"#4d6fb8",roughness:.42,clearcoat:.5})),pveins:c(new Dt({color:"#d9605a",roughness:.42,clearcoat:.4})),cava:c(new Dt({color:"#3f5a9c",roughness:.45,clearcoat:.4}))};wd("heart",i).then(g=>{if(!n.on)return;let m=g.scene,p=new zt;m.updateMatrixWorld(!0);let y=new on,_=[];m.traverse(E=>{if(E.isMesh){let w=(E.name||E.parent.name||"").toLowerCase(),S=Object.keys(h).find(M=>w.includes(M)||E.parent&&E.parent.name.toLowerCase().includes(M))||"muscle",T=new Ke(xm(E),h[S]);S==="muscle"&&y.setFromObject(T),_.push(T)}});let v=y.getCenter(new Sd);for(let E of _)E.geometry.translate(-v.x,-v.y,-v.z),p.add(E);p.scale.setScalar(1.18),p.position.y=-.12,n.piv.add(p)});let d=[["Blue whale",[2,37],"On a deep dive its heart can slow to about 2 beats a minute.",8],["Elephant",[25,35],"Big animals tick slowly. Small animals race.",30],["You, resting",[60,100],"About 100,000 beats a day, without you thinking about it once.",70],["You, sprinting",[150,190],"Blood gets all the way round your body in well under a minute.",175],["Mouse",[500,700],"Most mammals, big or small, get roughly a billion heartbeats in a lifetime. Humans get more.",600],["Hummingbird",[500,1200],"In flight it can go past 1,200 beats a minute. That's 20 a second.",1200]],u;Jr(e,d.map(g=>g[0]),g=>{u.value=Math.round(Math.log(d[g][3]/2)/Math.log(600)*1e3),u.oninput(),t(d[g][2])},2),u=yi(e,"Beats a minute",0,1e3,Math.round(Math.log(35)/Math.log(600)*1e3),1,g=>Math.round(2*600**(g/1e3)).toLocaleString("en-AU"),g=>{s=Math.max(2,2*600**(g/1e3))}),kn(e,"Sound on",g=>{a=!a,g.textContent=a?"Sound off":"Sound on",a&&os()}),e.insertAdjacentHTML("beforeend",'<p class="cr">Heart from BodyParts3D, \xA9 The Database Center for Life Science, CC BY-SA 2.1 Japan</p>'),t(d[2][2]+" Blue vessels carry blood that needs oxygen. Red ones carry blood that has it.");let f=(g,m)=>{let p=os(),y=p.currentTime,_=p.createOscillator(),v=p.createGain();_.frequency.setValueAtTime(g*1.7,y),_.frequency.exponentialRampToValueAtTime(g,y+.06),v.gain.setValueAtTime(m,y),v.gain.exponentialRampToValueAtTime(.001,y+.16),_.connect(v),v.connect(p.destination),_.start(y),_.stop(y+.18)},b=(g,m,p)=>g<m||g>p?0:Math.sin((g-m)/(p-m)*Math.PI);return n.tick=(g,m)=>{let p=60/s,y=r;r=(r+g/p)%1;let _=Math.min(1,.8/p),v=r*p/Math.min(p,.9);if(l.a.value=b(v,0,.22),l.v.value=b(v,.17,.6),a&&s<420){let E=.18*Math.min(p,.9)/p,w=.52*Math.min(p,.9)/p;(y<E&&r>=E||r<y&&r>=E)&&f(52,.7),y<w&&r>=w&&f(74,.42)}},n}function wm(i,e,t){let n=Ll(i,{dist:2.95,tilt:.04,env:.7,min:.28,max:1.6,spin:.22});n.cyt=n.cy=0,n.wide=.78;let s=new Gt({transparent:!0,depthWrite:!1,side:Dn,uniforms:{o:{value:1},c:{value:new Me("#9fd8d0")}},vertexShader:"varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);p=m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float o;uniform vec3 c;varying vec3 n,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(-p))),1.7);gl_FragColor=vec4(c*(.35+f),(.05+f*.75)*o);}"}),r=(m,p=.5,y=.25)=>new Dt({color:m,roughness:p,clearcoat:y,clearcoatRoughness:.4,transparent:!0}),a={skin:s,muscle:r("#b2413a",.55,.35),bone:r("#e9dfc6",.6,.1),lungs:r("#d98f95",.6),liver:r("#7d2f26",.4,.5),stomach:r("#d9a07c",.5,.4),kidneys:r("#8a3a34",.45,.5),gut:r("#d58c74",.5,.4),bladder:r("#e0c56b",.5,.4),spleen:r("#6f2f4a",.5,.4),brain:r("#e3b7ae",.5,.45),heart:r("#c02f33",.4,.6),vessels:r("#d2413c",.45,.4)},o={muscle:["Muscles","You have more than 600, including dozens in your face."],bone:["Bones","An adult has 206. More than half of them are in your hands and feet."],lungs:["Lungs","The left one is smaller, to leave room for your heart."],liver:["Liver","It can grow back after most of it has been removed."],stomach:["Stomach","Its acid is strong enough to burn you, so it keeps making itself a new lining."],kidneys:["Kidneys","They clean all of your blood dozens of times a day."],gut:["Large intestine","About a metre and a half long, and home to trillions of bacteria."],bladder:["Bladder","It usually holds about half a litre."],spleen:["Spleen and gallbladder","The spleen recycles old red blood cells."],brain:["Brain","About 86 billion neurons, using less power than an old light bulb."],heart:["Heart","About the size of your fist."],vessels:["Main blood vessels","The biggest, the aorta, is about as wide as a garden hose."]},l=[["Skin",{skin:1,muscle:0},"Your biggest organ. It weighs a few kilos, and its outer layer gets replaced about once a month."],["Muscles",{skin:.35,muscle:1},"About 600 muscles, and roughly 40% of your weight."],["Organs",{skin:.5,lungs:1,liver:1,stomach:1,kidneys:1,gut:1,bladder:1,spleen:1,brain:1,heart:1,vessels:1,bone:.1},"Tap one to find out what it is."],["Blood",{skin:.5,vessels:1,heart:1,lungs:.18,kidneys:.5,brain:.12},"The big pipes. The heart pushes about 5 litres round them every minute."],["Skeleton",{skin:.3,bone:1},"Lighter than you'd think: about 15% of your weight."]],c=1,h={};wd("body",i).then(m=>{if(!n.on)return;let p=new zt;m.scene.updateMatrixWorld(!0),m.scene.traverse(y=>{if(!y.isMesh)return;let _=y.name;if(a[_]||(_=y.parent&&y.parent.name||""),_=Object.keys(a).find(E=>_.toLowerCase().startsWith(E)),!_)return;let v=new Ke(xm(y),a[_]);v.name=_,v.renderOrder=_==="skin"?9:_==="bone"?1:2,v.geometry.attributes.normal||v.geometry.computeVertexNormals(),h[_]=v,p.add(v)}),p.position.set(0,-.82,-.1),p.scale.setScalar(1),n.piv.add(p);for(let y in a)u(y,l[c][1][y]||0,1)}).catch(()=>t("Couldn't fetch the body. Close this and try again."));let d={},u=(m,p,y)=>{d[m]=d[m]||{v:0,t:0},d[m].t=p,y&&(d[m].v=p)},f=m=>{c=m;for(let p in a)u(p,l[m][1][p]||0);t(l[m][2]),n.zt=m===2||m===3?.62:1,n.cyt=m===2||m===3?.3:0},b=Jr(e,l.map(m=>m[0]),f,1);f(1),n.zt=1,n.cyt=0,n.tick=m=>{let p=1-Math.exp(-m*6);for(let y in d){let _=d[y];_.v+=(_.t-_.v)*p;let v=h[y];v&&(v.visible=_.v>.01,y==="skin"?s.uniforms.o.value=_.v:(v.material.opacity=_.v,v.material.depthWrite=_.v>.6,v.material.transparent=_.v<.985))}};let g=new Ha;return n.tap=m=>{g.setFromCamera(m,n.cam);let p=g.intersectObjects(Object.values(h).filter(y=>y.visible&&y.name!=="skin"&&d[y.name].v>.45),!1)[0];if(p&&o[p.object.name]){let[y,_]=o[p.object.name];t(`<b>${y}.</b> ${_}`);let v=p.object.material;v.emissive=new Me("#ffffff"),v.emissiveIntensity=.35,setTimeout(()=>v.emissiveIntensity=0,260)}},e.insertAdjacentHTML("beforeend",'<p class="cr">BodyParts3D, \xA9 The Database Center for Life Science, CC BY-SA 2.1 Japan</p>'),n}function Tm(i,e,t){let n=Ll(i,{dist:4.3,tilt:.32,env:.35,bg:725520,min:.45,spin:0});n.yaw=2.375;let s=0,r=new Ni,a=r.load("earth.webp");a.colorSpace=wt,a.anisotropy=8;let o=Math.PI*.5,l=0,c=[[1,"crust","#8a5b3a"],[.9945,"upper mantle","#c5522b"],[.896,"lower mantle","#e2762b"],[.546,"outer core","#ffb43a"],[.191,"inner core","#fff1b8"]],h=new zt;n.piv.add(h);let d=new Ke(new Jn(1,96,64,o,Math.PI*2-o),new Mn({map:a,roughness:.75,metalness:0}));h.add(d);let u=new Ke(new Jn(1.0004,96,64,0,o),new Mn({map:a,roughness:.75,transparent:!0}));{let x=d.geometry.attributes.uv;for(let P=0;P<x.count;P++)x.setX(P,o/(Math.PI*2)+x.getX(P)*(1-o/(Math.PI*2)));let R=u.geometry.attributes.uv;for(let P=0;P<R.count;P++)R.setX(P,R.getX(P)*o/(Math.PI*2))}h.add(u);let f=new Gt({side:wn,uniforms:{t:{value:0},d:{value:1}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,d;varying vec2 q;float n(vec2 p){return sin(p.x*7.+sin(p.y*9.+t*.25))*sin(p.y*8.+cos(p.x*6.-t*.2));}void main(){float r=length(q);vec3 c;float w=n(q*2.3)*.5+.5;if(r>.9945)c=vec3(.40,.25,.16);else if(r>.896)c=mix(vec3(.62,.20,.09),vec3(.74,.27,.10),w);else if(r>.546)c=mix(vec3(.80,.32,.09),vec3(.93,.46,.13),w);else if(r>.191)c=mix(vec3(1.,.60,.14),vec3(1.,.75,.27),n(q*4.+t*.35)*.5+.5);else c=mix(vec3(1.,.93,.70),vec3(1.,.98,.86),w);for(int i=0;i<3;i++){float e=i==0?.896:i==1?.546:.191;c*=1.-.35*(1.-smoothstep(.0,.007,abs(r-e)));}float m=abs(r-d);c=mix(c,vec3(1.),(1.-smoothstep(.004,.010,m))*.95);c*=r<d-.003?.42:1.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),b=new Pa(1,96,-Math.PI/2,Math.PI);for(let x of[0,o]){let R=new Ke(b,f);R.rotation.y=Math.PI+x,h.add(R)}let g=new Ke(new Jn(.191,48,32),new xn({color:"#fff3c4"}));h.add(g);let m=new Ke(new Jn(.5455,64,40,o,Math.PI*2-o),new xn({color:"#ffb347"}));h.add(m);let p=new ki(16756832,3,3);h.add(p);let y=r.load("clouds.webp"),_=new Ke(new Jn(1.008,64,48),new Mn({alphaMap:y,transparent:!0,opacity:0,depthWrite:!1,color:"#fff"}));h.add(_);let v=[[0,15],[12,180],[35,600],[100,1300],[410,1500],[660,1650],[2890,3900],[5150,5200],[6371,5400]],E=x=>{for(let R=1;R<v.length;R++)if(x<=v[R][0]){let P=v[R-1],D=v[R];return P[1]+(D[1]-P[1])*(x-P[0])/(D[0]-P[0])}return 5400},w=[[0,"<b>The surface.</b> Everything that has ever happened to anyone happened up here."],[1,"<b>The crust.</b> If Earth were an apple, this would be about as thick as the skin."],[13,"<b>Deeper than anyone has ever drilled.</b> The record is 12 km, in Russia. The rock got too hot and soft to go on."],[45,"<b>The mantle.</b> Mostly solid rock, but it creeps, about as fast as your fingernails grow. That's what moves the continents."],[660,"<b>The lower mantle.</b> The most common mineral on Earth is down here, and nobody has ever dug any up."],[2890,"<b>The outer core.</b> A spinning ocean of liquid iron. It makes the magnetic field that points your compass and shields us from the Sun."],[5150,"<b>The inner core.</b> A ball of solid iron, about as hot as the surface of the Sun. It's solid because of the crushing pressure."],[6300,"<b>The very centre.</b> 6,371 km down. You'd weigh nothing here, because Earth would be pulling you every way at once."]],S=0,T=-1;yi(e,"How deep",0,1e3,0,1,x=>{let R=x<200?x/200*45:45+(x-200)/800*6326;return`${R===0?0:R<10?R.toFixed(1):Math.round(R).toLocaleString("en-AU")} km, about ${Math.round(E(R)/(R<100?5:100))*(R<100?5:100)} \xB0C`},x=>{S=x<200?x/200*45:45+(x-200)/800*6326;let R=0;w.forEach((P,D)=>{S>=P[0]&&(R=D)}),R!==T&&(T=R,t(w[R][1]))});let M=1;return e.insertAdjacentHTML("beforeend",'<p class="cr">Earth picture by NASA</p>'),n.tick=(x,R)=>{f.uniforms.t.value=R;let P=1-S/6371;if(f.uniforms.d.value+=((S<.2?2:P)-f.uniforms.d.value)*Math.min(1,x*9),M+=((S>.15?0:1)-M)*Math.min(1,x*5),u.material.opacity=M,u.visible=M>.01,m.visible=S>2e3||!0,n.spin=S>.15?0:.16,S<=.15)s=0;else if(s<1){s||(n.y0=n.yaw%6.2832),s=Math.min(1,s+x*.8);let D=1-(1-s)**3;n.yaw=n.y0+(1.02-n.y0)*D}S>.15&&S<60?n.zt=.86:S<=.15&&(n.zt=1)},n}function Em(i,e,t){let n=document.createElement("canvas");i.append(n);let s=n.getContext("webgl2",{antialias:!1}),r=!0,a=.6,o=.16,l=13,c=1,h=null,d=0,u=0,f=1,b=performance.now(),g=0,m=0,p=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}`,y=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec2 res;uniform float t,yaw,pit,dist,disc;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 sky(vec3 d){vec3 c=vec3(0);for(int k=0;k<2;k++){float s=k==0?70.:130.;vec3 g=floor(d*s);float r=h(g+float(k)*7.);if(r>.9935){vec3 q=(g+.5)/s;float a=length(d-normalize(q))*s;c+=mix(vec3(1.,.82,.62),vec3(.7,.84,1.),h(g+3.))*smoothstep(.55,.0,a)*(.5+1.6*h(g+9.));}}
 float b=dot(d,normalize(vec3(.25,.9,.35)));float m=exp(-b*b*16.);float f=n3(d*4.)*.55+n3(d*9.)*.3+n3(d*21.)*.15;c+=m*pow(f,1.6)*vec3(.62,.50,.46)*.95;c*=1.-.75*m*smoothstep(.48,.72,n3(d*6.+5.));return c+vec3(.006,.010,.012);}
void main(){vec2 u=v*vec2(res.x/res.y,1.);if(res.x<res.y)u=v*vec2(1.,res.y/res.x);vec3 ro=dist*vec3(cos(pit)*sin(yaw),sin(pit),cos(pit)*cos(yaw)),f=normalize(-ro),r=normalize(cross(f,vec3(0,1,0))),w=cross(r,f);vec3 rd=normalize(f*2.1+r*u.x+w*u.y);
 vec3 p=ro,d=rd;vec3 hh=cross(p,d);float h2=dot(hh,hh);vec3 col=vec3(0);float tr=1.;bool fell=false;
 for(int i=0;i<150;i++){float r2=dot(p,p),R=sqrt(r2);if(R<1.){fell=true;break;}if(R>dist*1.6&&dot(p,d)>0.)break;float s=clamp((R-.85)*.17,.03,1.1);vec3 a=-1.5*h2*p/(r2*r2*R);vec3 pp=p;d+=a*s;p+=d*s;
  if(disc>.01&&pp.y*p.y<0.){float k=pp.y/(pp.y-p.y);vec3 x=mix(pp,p,k);float q=length(x.xz);if(q>2.6&&q<9.){float an=atan(x.z,x.x),om=3.2/pow(q,1.5);float aa=an+t*om;float ns=n3(vec3(q*2.4,cos(aa)*3.2,sin(aa)*3.2))*.6+n3(vec3(q*6.,cos(aa)*7.,sin(aa)*7.))*.4;float e=smoothstep(2.6,3.3,q)*smoothstep(9.,5.2,q);vec3 vel=normalize(vec3(-x.z,0,x.x));float dop=1.+.62*dot(vel,-normalize(d))/sqrt(q*.42);dop=dop*dop*dop;float hot=pow(3.1/q,1.35);vec3 cc=mix(vec3(1.,.36,.10),vec3(1.,.86,.62),clamp(hot*1.05,0.,1.));cc=mix(cc,vec3(.82,.92,1.),clamp((dop-1.4)*.35,0.,.6));float al=e*(.35+.85*ns)*disc;col+=tr*cc*al*hot*dop*1.75;tr*=1.-clamp(al*.85,0.,.95);}}}
 if(!fell)col+=tr*sky(normalize(d));col=1.-exp(-col*1.25);o=vec4(pow(col,vec3(.4545)),1.);}`,_=(D,O)=>{let V=s.createShader(D);return s.shaderSource(V,O),s.compileShader(V),s.getShaderParameter(V,s.COMPILE_STATUS)||console.warn(s.getShaderInfoLog(V)),V},v=s.createProgram();s.attachShader(v,_(s.VERTEX_SHADER,p)),s.attachShader(v,_(s.FRAGMENT_SHADER,y)),s.linkProgram(v),s.useProgram(v);let E=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,E),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let w=s.getAttribLocation(v,"p");s.enableVertexAttribArray(w),s.vertexAttribPointer(w,2,s.FLOAT,!1,0,0);let S=D=>s.getUniformLocation(v,D),T={res:S("res"),t:S("t"),yaw:S("yaw"),pit:S("pit"),dist:S("dist"),disc:S("disc")},M=()=>{let D=i.getBoundingClientRect(),O=Math.min(devicePixelRatio||1,1.5)*f;n.width=D.width*O,n.height=D.height*O,n.style.width=D.width+"px",n.style.height=D.height+"px"};M();let x=new ResizeObserver(M);x.observe(i),n.style.touchAction="none",n.onpointerdown=D=>{n.setPointerCapture(D.pointerId),h=[D.clientX,D.clientY]},n.onpointermove=D=>{h&&(a-=(D.clientX-h[0])*.008,o=Math.max(-1.45,Math.min(1.45,o+(D.clientY-h[1])*.006)),h=[D.clientX,D.clientY],u=0)},n.onpointerup=n.onpointercancel=()=>h=null,t("That ring over the top is the <b>back</b> of the same flat disc. Gravity bends its light up and over so you can see behind the hole."),yi(e,"How close",0,100,38,1,D=>D>85?"too close":D>55?"close":D>20?"safe-ish":"far",D=>{l=22-D*.165,D>85&&t("Nothing gets out from inside the black part, not even light. That edge is the event horizon.")}),kn(e,"Take the glowing gas away",D=>{c=c>.5?0:1,D.textContent=c?"Take the glowing gas away":"Bring the gas back",t(c?"The gas is brighter on one side because that side is racing towards you.":"With nothing falling in, all you'd see is a hole in the stars, with the stars behind it smeared into a ring.")});let R=1,P=D=>{if(!r)return;requestAnimationFrame(P);let O=Math.min(.1,(D-b)/1e3);b=D,u+=O,u>1.5&&!h&&(a+=O*.07),R+=(c-R)*Math.min(1,O*4),g++,O>.036&&m++,g===45&&(m>18&&f>.4&&(f*=.7,M()),g=m=0),s.viewport(0,0,n.width,n.height),s.uniform2f(T.res,n.width,n.height),s.uniform1f(T.t,D/1e3),s.uniform1f(T.yaw,a),s.uniform1f(T.pit,o),s.uniform1f(T.dist,l),s.uniform1f(T.disc,R),s.drawArrays(s.TRIANGLES,0,3)};return requestAnimationFrame(P),{stop(){r=!1,x.disconnect();let D=s.getExtension("WEBGL_lose_context");D&&D.loseContext()}}}var to=null,Td=0;function Ed(){cancelAnimationFrame(Td),to&&to.stop&&to.stop(),to=null}function Am(i,e,t,n){Ed(),e.innerHTML="",t.innerHTML="",n.innerHTML="";let s=qs[i],r=a=>{n.innerHTML=a};try{to=s.run(e,t,r)||{}}catch(a){console.warn(a),e.innerHTML="",t.innerHTML="",r("This one needs 3D graphics, and this browser has them switched off. Try it on another device.")}}var vi=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},ti=Math.PI*2,eo=null,os=()=>(eo=eo||new(window.AudioContext||window.webkitAudioContext),eo.state==="suspended"&&eo.resume(),eo);function yi(i,e,t,n,s,r,a,o){let l=vi(`<label class="sld"><span>${e}</span><output></output><input type="range" min="${t}" max="${n}" step="${r}" value="${s}"></label>`),c=l.querySelector("input"),h=l.querySelector("output"),d=()=>{h.textContent=a(+c.value),o(+c.value)};return c.oninput=d,i.append(l),d(),c}function Jr(i,e,t,n=0){let s=vi('<div class="chips"></div>');return e.forEach((r,a)=>{let o=vi(`<button>${r}</button>`);o.onclick=()=>{s.querySelectorAll("button").forEach(l=>l.setAttribute("aria-pressed",l===o)),o.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),t(a)},o.setAttribute("aria-pressed",a===n),s.append(o)}),i.append(s),s}function kn(i,e,t,n=""){let s=vi(`<button class="tb ${n}">${e}</button>`);return s.onclick=()=>t(s),i.append(s),s}function Zr(i,e,t={}){let n=document.createElement("canvas");i.append(n);let s=n.getContext("2d"),r=0,a=0,o=Math.min(devicePixelRatio||1,2),l=performance.now(),c=!0,h={c:n,x:s,get W(){return r},get H(){return a}},d=()=>{let g=i.getBoundingClientRect();r=g.width,a=g.height,n.width=r*o,n.height=a*o,n.style.width=r+"px",n.style.height=a+"px",t.fit&&t.fit(r,a)};d();let u=new ResizeObserver(d);u.observe(i);let f=g=>{let m=n.getBoundingClientRect();return[g.clientX-m.left,g.clientY-m.top]};n.style.touchAction="none",n.onpointerdown=g=>{n.setPointerCapture(g.pointerId),t.down&&t.down(...f(g),g)},n.onpointermove=g=>t.move&&t.move(...f(g),g),n.onpointerup=n.onpointercancel=g=>t.up&&t.up(...f(g),g);let b=g=>{if(!c)return;Td=requestAnimationFrame(b);let m=Math.min(.05,(g-l)/1e3);l=g,s.setTransform(o,0,0,o,0,0),e(s,r,a,m,g/1e3)};return Td=requestAnimationFrame(b),h.stop=()=>{c=!1,u.disconnect()},h}var Dx="#93a39a";function Nx(i,e,t){let s=new Float32Array(2080),r=null,a={s:1,a:1,c:1};for(let h=0;h<520;h++){s[h*4]=Math.random(),s[h*4+1]=Math.random();let d=Math.random()*ti;s[h*4+2]=Math.cos(d)*90,s[h*4+3]=Math.sin(d)*90}let o=!1;t("No bird is in charge. Each one just watches the few birds nearest to it."),yi(e,"Don't crash",0,2,1,.05,h=>h<.1?"off":h.toFixed(1),h=>a.s=h),yi(e,"Copy your neighbours",0,2,1,.05,h=>h<.1?"off":h.toFixed(1),h=>a.a=h),yi(e,"Stay close",0,2,1,.05,h=>h<.1?"off":h.toFixed(1),h=>a.c=h);let l=36,c=new Map;return Zr(i,(h,d,u,f,b)=>{if(!o){for(let y=0;y<520;y++)s[y*4]*=d,s[y*4+1]*=u;o=!0}let g=h.createLinearGradient(0,0,0,u);g.addColorStop(0,"#35506b"),g.addColorStop(.55,"#b98a76"),g.addColorStop(1,"#f0c48a"),h.fillStyle=g,h.fillRect(0,0,d,u),c.clear();for(let y=0;y<520;y++){let _=(s[y*4]/l|0)+(s[y*4+1]/l|0)*999;(c.get(_)||c.set(_,[]).get(_)).push(y)}let m=d/2+Math.cos(b*.31)*d*.24,p=u*.42+Math.sin(b*.47)*u*.2;h.strokeStyle="#17181c",h.lineCap="round";for(let y=0;y<520;y++){let _=y*4,v=0,E=0,w=0,S=0,T=0,M=0,x=0,R=s[_]/l|0,P=s[_+1]/l|0;for(let Z=-1;Z<2;Z++)for(let B=-1;B<2;B++){let Q=c.get(R+Z+(P+B)*999);if(Q)for(let ce of Q){if(ce===y||x>14)continue;let be=ce*4,Ge=s[_]-s[be],st=s[_+1]-s[be+1],rt=Ge*Ge+st*st;if(rt<l*l&&(x++,w+=s[be+2],S+=s[be+3],T+=s[be],M+=s[be+1],rt<150)){let Je=1/(rt+4);v+=Ge*Je*2600*a.s,E+=st*Je*2600*a.s}}}if(x&&(v+=(w/x-s[_+2])*2.6*a.a,E+=(S/x-s[_+3])*2.6*a.a,v+=(T/x-s[_])*4.2*a.c,E+=(M/x-s[_+1])*4.2*a.c),v+=(m-s[_])*.55,E+=(p-s[_+1])*.8,r){let Z=s[_]-r[0],B=s[_+1]-r[1],Q=Z*Z+B*B;if(Q<14e3){let ce=(1-Q/14e3)*1500/Math.sqrt(Q+1);v+=Z*ce,E+=B*ce}}s[_+2]+=v*f,s[_+3]+=E*f;let D=Math.hypot(s[_+2],s[_+3])||1,O=D<80?80/D:D>210?210/D:1;s[_+2]*=O,s[_+3]*=O,s[_]+=s[_+2]*f,s[_+1]+=s[_+3]*f;let V=1.1+.7*Math.sin(y*1.7+b*.6),z=(3.2+V*1.4)/Math.hypot(s[_+2],s[_+3]);h.lineWidth=V*1.25,h.beginPath(),h.moveTo(s[_]-s[_+2]*z*.6,s[_+1]-s[_+3]*z*.6),h.lineTo(s[_]+s[_+2]*z*.6,s[_+1]+s[_+3]*z*.6),h.stroke()}if(r){h.save(),h.translate(r[0],r[1]),h.fillStyle="#8d2f1e",h.beginPath();let y=Math.sin(b*14)*5;h.moveTo(0,-9),h.quadraticCurveTo(10,-4-y,23,2-y),h.quadraticCurveTo(9,3,3,5),h.lineTo(0,13),h.lineTo(-3,5),h.quadraticCurveTo(-9,3,-23,2-y),h.quadraticCurveTo(-10,-4-y,0,-9),h.fill(),h.restore()}},{down(h,d){r=[h,d]},move(h,d){r&&(r=[h,d])},up(){r=null}})}function kx(i,e,t){let n=0,s=0,r=Zr(i,(a,o,l,c,h)=>{a.fillStyle="#fbfaf6",a.fillRect(0,0,o,l);let d=l*.5,u=o*.08,f=o*.92;a.strokeStyle="#17201c",a.lineWidth=5,a.beginPath(),a.moveTo(u-13,d),a.lineTo(u+13,d),a.moveTo(u,d-13),a.lineTo(u,d+13),a.stroke(),s?(a.strokeStyle="#e4585a",a.lineWidth=9,a.beginPath(),a.moveTo(o*.55,d),a.lineTo(f-27,d),a.moveTo(f+27,d),a.lineTo(o,d),a.stroke()):(a.fillStyle="#e4585a",a.beginPath(),a.arc(f,d,17,0,ti),a.fill())});return t("<b>1.</b> Hold the phone at arm's length. <b>2.</b> Cover your <b>left</b> eye. <b>3.</b> Stare at the cross with your right eye and slowly bring the phone closer. Somewhere around 20 cm away, the dot vanishes. It's easier with the phone turned sideways."),Jr(e,["The dot","The broken line"],a=>{s=a,t(a?"Same again. This time, when the gap lands in your blind spot, the red line will look <b>whole</b>. Your brain makes up the missing bit.":"<b>1.</b> Hold the phone at arm's length. <b>2.</b> Cover your <b>left</b> eye. <b>3.</b> Stare at the cross with your right eye and slowly bring the phone closer. Somewhere around 20 cm away, the dot vanishes. It's easier with the phone turned sideways.")}),r}function Fx(i,e,t){let n=null,s=0,r=!1,a=0,o=0,l="#787878",c=[2,0],h=[2,3],d=Zr(i,(u,f,b)=>{let g=Math.min(f,b*1.15)/7.7,m=f/2,p=b*.5-g*2.5;u.fillStyle=o?"#fff":"#ece6d8",u.fillRect(0,0,f,b);let y=(M,x)=>[m+(M-x)*g*.62,p+(M+x)*g*.36],_=M=>{u.beginPath(),M.forEach((x,R)=>R?u.lineTo(...x):u.moveTo(...x)),u.closePath(),u.fill()},v=(M,x)=>_([y(M,x),y(M+1,x),y(M+1,x+1),y(M,x+1)]),E=(M,x)=>y(M+.5,x+.5),w=(M,x,R)=>M===R[0]&&x===R[1];if(!o){let M=g*.34,x=y(0,6),R=y(6,6),P=y(6,0);u.fillStyle="#6f6a60",_([x,R,[R[0],R[1]+M],[x[0],x[1]+M]]),u.fillStyle="#918b7e",_([R,P,[P[0],P[1]+M],[R[0],R[1]+M]])}for(let M=0;M<6;M++)for(let x=0;x<6;x++){let R=w(M,x,c)||w(M,x,h);u.fillStyle=o&&!R?"#fff":(M+x)%2===0||o?l:"#dadada",v(M,x)}if(!o){u.save(),u.beginPath(),[y(0,0),y(6,0),y(6,6),y(0,6)].forEach((V,z)=>z?u.lineTo(...V):u.moveTo(...V)),u.clip();let M=E(2.9,2.6);u.globalCompositeOperation="multiply",u.translate(...M),u.scale(2.3*g,g);let x=u.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,"#8c8c8c"),x.addColorStop(.69,"#8c8c8c"),x.addColorStop(1,"#fff"),u.fillStyle=x,u.beginPath(),u.arc(0,0,1,0,ti),u.fill(),u.restore(),u.fillStyle=l,u.fillRect(0,0,0,0),v(...c),v(...h);let R=E(4.55,.75),P=g*.98,D=[R[0],R[1]-P*.8],O=u.createRadialGradient(D[0]+P*.35,D[1]-P*.45,P*.05,D[0],D[1],P*1.08);O.addColorStop(0,"#ffd9a8"),O.addColorStop(.25,"#f79a45"),O.addColorStop(.75,"#d8622a"),O.addColorStop(1,"#8f3818"),u.fillStyle=O,u.beginPath(),u.arc(...D,P,0,ti),u.fill()}u.font=`700 ${g*.44}px Hanken,sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillStyle="#111";let S=E(...c),T=E(...h);if(a){u.fillStyle=l;let M=g*.26;_([[S[0]-M,S[1]],[S[0]+M,S[1]],[T[0]+M,T[1]],[T[0]-M,T[1]]])}u.fillStyle="#111",u.fillText("A",...S),u.fillText("B",...T),n===null&&(n=f*.5,s=b*.5+g*3.2),u.fillStyle=l,u.strokeStyle="#fff",u.lineWidth=2.5,u.beginPath(),u.ellipse(n,s,g*.36,g*.24,0,0,ti),u.fill(),r||u.stroke(),u.fillStyle="#17201c",u.font="600 14px Hanken,sans-serif",!r&&s>b*.5+g*2.6&&u.fillText("drag this patch onto A, then onto B",n,s+g*.55)},{down(u,f){r=!0,n=u,s=f},move(u,f){r&&(n=u,s=f)},up(){r=!1}});return t("A looks dark and B looks light. They're <b>exactly the same grey</b>. Your brain knows B is in shadow, so it brightens it for you. Drag the patch over each one to check."),kn(e,"Join them up",u=>{a^=1,u.textContent=a?"Take the bar away":"Join them up"}),kn(e,"Hide everything else",u=>{o^=1,u.textContent=o?"Bring it back":"Hide everything else"}),e.insertAdjacentHTML("beforeend",'<p class="cr">After an idea by the vision scientist Edward Adelson</p>'),d}function Ux(i,e,t){let n,s,r=3,a=.001,o=0,l=!1,c=[1,1],h=9.81,d=["#ffd36b","#5cc8ff","#ff7d8c","#8ff0a4","#c79bff"],u=(g=2.35,m=2.6)=>{n=[];for(let p=0;p<r;p++)n.push([g+p*a,m,0,0]);s=n.map(()=>[]),o=0};u();let f=g=>{let[m,p,y,_]=g,v=m-p,E=3-Math.cos(2*v);return[y,_,(-h*3*Math.sin(m)-h*Math.sin(m-2*p)-2*Math.sin(v)*(_*_+y*y*Math.cos(v)))/E,2*Math.sin(v)*(y*y*2+h*2*Math.cos(m)+_*_*Math.cos(v))/E]},b=(g,m)=>{let p=f(g),y=(w,S)=>g.map((T,M)=>T+w[M]*S),_=f(y(p,m/2)),v=f(y(_,m/2)),E=f(y(v,m));for(let w=0;w<4;w++)g[w]+=m/6*(p[w]+2*_[w]+2*v[w]+E[w])};return t("These pendulums start <b>almost</b> in the same place, a thousandth of a radian apart. Watch how long they agree. Drag the bottom one to start again."),yi(e,"How many",1,5,3,1,g=>g,g=>{r=g,u()}),yi(e,"How far apart at the start",0,4,1,1,g=>["identical","a hair","a crumb","a finger","a hand"][g],g=>{a=[0,.001,.01,.05,.15][g],u()}),Zr(i,(g,m,p,y)=>{g.fillStyle="#0f1816",g.fillRect(0,0,m,p);let _=Math.min(m,p)*.235,v=m/2,E=p*.46;if(!l){o+=y;for(let w=0;w<8;w++)for(let S of n)b(S,y/8)}n.forEach((w,S)=>{let T=v+Math.sin(w[0])*_,M=E+Math.cos(w[0])*_,x=T+Math.sin(w[1])*_,R=M+Math.cos(w[1])*_,P=s[S];l||(P.push([x,R]),P.length>230&&P.shift()),g.lineCap="round";for(let D=1;D<P.length;D++)g.globalAlpha=D/P.length*.75,g.strokeStyle=d[S],g.lineWidth=2.2,g.beginPath(),g.moveTo(...P[D-1]),g.lineTo(...P[D]),g.stroke();g.globalAlpha=1,g.strokeStyle="#dfe7df",g.lineWidth=2.5,g.beginPath(),g.moveTo(v,E),g.lineTo(T,M),g.lineTo(x,R),g.stroke();for(let[D,O,V]of[[T,M,8],[x,R,11]])g.fillStyle=d[S],g.beginPath(),g.arc(D,O,V,0,ti),g.fill()}),g.fillStyle="#dfe7df",g.beginPath(),g.arc(v,E,5,0,ti),g.fill(),g.fillStyle=Dx,g.font="600 13px Hanken,sans-serif",g.textAlign="center",g.fillText(`${o.toFixed(1)} seconds`,m/2,p-14)},{down(){l=!0},move(g,m,p){if(!l)return;let y=p.target.getBoundingClientRect(),_=y.width,v=y.height,E=Math.min(_,v)*.235,w=g-_/2,S=m-v*.46,T=Math.min(1.98,Math.hypot(w,S)/E),M=Math.atan2(w,S),x=Math.acos(T/2);u(M+x,M-x)},up(){l=!1,o=0}})}function Ox(i,e,t){let n=["EKMFLGDQVZNTOWYHXUSPAIBRCJ","AJDKSIRUXBLHWTMCQGZNPYFVOE","BDFHJLCPRTXVZNYEIWGAKMUSQO"],s=[16,4,21],r="YRUHQSLDPXNGOKMIEBFZCWVJAT",a=65,o=[0,0,0],l="",c="",h=null,d=0,u=S=>S.charCodeAt(0)-a,f=vi('<div class="eng"><div class="rot"></div><svg viewBox="0 0 360 250" aria-hidden="true"></svg><div class="tape"><p><small>You typed</small><b class="a"></b></p><p><small>It came out as</small><b class="b"></b></p></div><div class="kb"></div></div>');i.append(f);let b=f.querySelector(".rot"),g=f.querySelector("svg"),m=f.querySelector(".kb"),p=()=>{b.innerHTML=o.map((S,T)=>`<button data-i="${T}" aria-label="Turn rotor ${T+1}"><i>${String.fromCharCode(a+(S+25)%26)}</i><b>${String.fromCharCode(a+S)}</b><i>${String.fromCharCode(a+(S+1)%26)}</i></button>`).join(""),b.querySelectorAll("button").forEach(S=>S.onclick=()=>{o[S.dataset.i]=(o[S.dataset.i]+1)%26,p()})},y=S=>{o[1]===s[1]?(o[1]=(o[1]+1)%26,o[0]=(o[0]+1)%26):o[2]===s[2]&&(o[1]=(o[1]+1)%26),o[2]=(o[2]+1)%26;let T=S,M=[T];for(let x=2;x>=0;x--)T=(u(n[x][(T+o[x])%26])-o[x]+26)%26,M.push(T);T=u(r[T]),M.push(T);for(let x=0;x<3;x++)T=(n[x].indexOf(String.fromCharCode(a+(T+o[x])%26))-o[x]+26)%26,M.push(T);return M},_=()=>{let S=x=>8+x*9.2,T=[330,250,170,90,30,90,170,250],M="";for(let x=0;x<4;x++){let R=[330,250,170,90][x];M+='<g fill="#7d8f86" font-size="7" font-family=Hanken text-anchor="middle">'+(x?"":[...Array(26)].map((P,D)=>`<text x="346" y="${S(D)+2.5}">${String.fromCharCode(a+D)}</text>`).join(""))+"</g>"}for(let[x,R]of[[290,"III"],[210,"II"],[130,"I"],[60,""]])M+=`<rect x="${x-32}" y="2" width="${R?64:44}" height="244" rx="7" fill="${R?"#1d2b27":"#2b2320"}" stroke="#3b4f48"/>`;if(h){let x=h.map((R,P)=>[P<4?T[P]:P===4?90:[170,250,330][P-5],S(R)]);M+=`<polyline points="${x.slice(0,4).map(R=>R.join()).join(" ")} 40,${x[3][1]} 40,${x[4][1]} ${x.slice(4).map(R=>R.join()).join(" ")}" fill="none" stroke="var(--c)" stroke-width="2.6" stroke-linejoin="round" pathLength="1" class="wire"/><circle cx="330" cy="${x[0][1]}" r="4.5" fill="#fff"/><circle cx="330" cy="${x[7][1]}" r="4.5" fill="var(--c)"/>`}g.innerHTML=M,f.querySelector(".a").textContent=l||" ",f.querySelector(".b").textContent=c||" "},v=S=>{l.length>=26||(h=y(S),l+=String.fromCharCode(a+S),c+=String.fromCharCode(a+h[7]),p(),_(),m.querySelectorAll("button").forEach(T=>T.classList.toggle("lit",T.textContent===c.slice(-1))),l.length===6&&t(`Now press <b>Send it to a friend</b>. The rotors go back to the start and the scramble gets typed in. The same machine turns it back into <b>${l}</b>.`))};m.innerHTML=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(S=>`<div>${[...S].map(T=>`<button>${T}</button>`).join("")}</div>`).join(""),m.querySelectorAll("button").forEach(S=>S.onclick=()=>v(u(S.textContent)));let E=S=>{let T=S.key.toUpperCase();/^[A-Z]$/.test(T)&&!S.metaKey&&!S.ctrlKey&&v(u(T))};addEventListener("keydown",E),t("Type your name. Each letter goes through three rotors, bounces off the end and comes back as a different letter. Then a rotor turns, so the code changes with every single key.");let w=0;return kn(e,"Send it to a friend",()=>{if(!c)return;clearInterval(w);let S=c;o=[0,0,0],l=c="",h=null,p(),_();let T=0;w=setInterval(()=>{if(T>=S.length){clearInterval(w),t(`Your friend set their rotors to A A A, typed in the scramble, and got <b>${c}</b>. Anyone who didn't know the starting letters just had gibberish.`);return}v(u(S[T++]))},330)},"go"),kn(e,"Start again",()=>{clearInterval(w),o=[0,0,0],l=c="",h=null,p(),_(),t("Tap the rotors to pick your own secret starting letters.")}),p(),_(),{stop(){removeEventListener("keydown",E),clearInterval(w)}}}function Bx(i,e,t){let n=[0,2,4,7,9],s=8,r=8,a=[...Array(s)].map(()=>Array(r).fill(0)),o=S=>196*2**((n[S%5]+12*(S/5|0))/12),l=0,c=0,h=!1,d=108,u=!0,f,b=vi('<div class="seq"></div>');i.append(b);let g=[];for(let S=s-1;S>=0;S--)for(let T=0;T<r;T++){let M=vi(`<button aria-label="Note ${S+1}, beat ${T+1}" style="--h:${(S*34+10)%360}"></button>`);M.dataset.r=S,M.dataset.c=T,b.append(M),(g[S]=g[S]||[])[T]=M}let m=(S,T,M)=>{a[S][T]=M,g[S][T].classList.toggle("on",!!M)},p=null;b.style.touchAction="none",b.onpointerdown=S=>{let T=S.target.closest("button");T&&(p=a[T.dataset.r][T.dataset.c]?0:1,m(+T.dataset.r,+T.dataset.c,p),p&&_(+T.dataset.r,os().currentTime),v())},b.onpointermove=S=>{if(p===null)return;let T=document.elementFromPoint(S.clientX,S.clientY);T&&T.dataset.r&&a[T.dataset.r][T.dataset.c]!==p&&(m(+T.dataset.r,+T.dataset.c,p),p&&_(+T.dataset.r,os().currentTime))};let y=()=>p=null;addEventListener("pointerup",y);function _(S,T){let M=os(),x=u?o(S):196*2**(S/12),R=M.createGain();R.connect(M.destination),R.gain.setValueAtTime(0,T),R.gain.linearRampToValueAtTime(.16,T+.008),R.gain.exponentialRampToValueAtTime(8e-4,T+1.5);for(let[P,D,O]of[[1,1,"sine"],[2.002,.28,"sine"],[3.99,.1,"triangle"]]){let V=M.createOscillator(),z=M.createGain();V.type=O,V.frequency.value=x*P,z.gain.value=D,V.connect(z),z.connect(R),V.start(T),V.stop(T+1.6)}}function v(){h||(h=!0,c=os().currentTime+.05,w.textContent="Stop",f=setInterval(()=>{let S=os();for(;c<S.currentTime+.12;){for(let x=0;x<s;x++)a[x][l]&&_(x,c);let T=l,M=(c-S.currentTime)*1e3;setTimeout(()=>{g.forEach(x=>x.forEach((R,P)=>R.classList.toggle("now",P===T)))},Math.max(0,M)),c+=60/d/2,l=(l+1)%r}},30))}let E=()=>{h=!1,clearInterval(f),w.textContent="Play"},w=kn(e,"Play",()=>h?E():v(),"go");return kn(e,"Surprise me",()=>{for(let S=0;S<s;S++)for(let T=0;T<r;T++)m(S,T,Math.random()<.17?1:0);v()}),kn(e,"Clear",()=>{for(let S=0;S<s;S++)for(let T=0;T<r;T++)m(S,T,0)}),Jr(e,["Five friendly notes","Every note next door"],S=>{u=!S,t(S?"These are neighbouring keys on a piano, black and white. Leave your tune exactly as it is, and hear it turn sour.":"Tap any squares you like. Whatever you do, it sounds all right.")}),t("Tap any squares you like. Whatever you do, it sounds all right. These five notes have no clashing neighbours, and music all over the world is built on them."),[[2,0],[4,2],[5,4],[4,6],[0,0],[7,5]].forEach(([S,T])=>m(S,T,1)),{stop(){E(),removeEventListener("pointerup",y)}}}function zx(i,e,t){let n=["\u2660","\u2665","\u2666","\u2663"],s=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],r=[...Array(52).keys()],a=0,o=vi('<div class="deck"></div>');i.append(o);let l=r.map(u=>{let f=vi(`<i class="${u/13|0&&(u/13|0)<3?"r":""}"><b>${s[u%13]}</b>${n[u/13|0]}</i>`);return o.append(f),f}),c=()=>{let u=i.getBoundingClientRect(),f=u.width>640?13:u.height>u.width*1.25?7:9,b=Math.min((u.width-20)/f,(u.height-20)/Math.ceil(52/f)/1.28),g=b*1.28,m=(u.width-f*b)/2,p=Math.max(6,(u.height-Math.ceil(52/f)*g)/2);o.style.setProperty("--w",b-4+"px"),r.forEach((y,_)=>{l[y].style.transform=`translate(${m+_%f*b}px,${p+(_/f|0)*g}px)`,l[y].style.transitionDelay=_*5+"ms"})},h=new ResizeObserver(c);h.observe(i),t("This is a brand new deck, in order. Give it a shuffle.");let d=["There are 80,658,175,170,943,878,571,660,636,856,403,766,975,289,505,440,883,277,824,000,000,000,000 possible orders. That's 8 with 67 zeros after it.","Nobody in history has ever held a deck in that order, and nobody is likely to again. You just made something unique.","If every person alive had shuffled once a second since the Big Bang, we still wouldn't have made a dent in the list.","There are more ways to order a deck of cards than there are atoms on Earth.","Start walking. One step every billion years, right round the equator. Each time you finish a lap, take one drop out of the Pacific. When it's empty, put down one sheet of paper, fill the ocean and start again. When the paper reaches the Sun, there'd still be 8 with 67 zeros seconds left, more or less. (Picture it, thanks to Scott Czepiel.)"];return kn(e,"Shuffle",()=>{for(let u=51;u>0;u--){let f=crypto.getRandomValues(new Uint32Array(1))[0]%(u+1);[r[u],r[f]]=[r[f],r[u]]}c(),t((a?"":"<b>That exact order has almost certainly never existed before.</b> ")+d[a%d.length]),a++},"go"),kn(e,"Back in order",()=>{r.sort((u,f)=>u-f),c()}),{stop(){h.disconnect()}}}function Hx(i,e,t){let n=0,s=null,r=32,a=Zr(i,(l,c,h,d,u)=>{let f=l.createLinearGradient(0,0,0,h);f.addColorStop(0,"#cfe6ea"),f.addColorStop(.62,"#f4e6c8"),f.addColorStop(.62,"#3e8f99"),f.addColorStop(1,"#1c545f"),l.fillStyle=f,l.fillRect(0,0,c,h);let b=n>=r,g=Math.min(c/(b?2.3:1.35),h*1.05)/300,m=(p,y,_,v)=>{l.save(),l.translate(p,y+Math.sin(u*1.1+p)*3),l.rotate(Math.sin(u*.9+p)*.018),l.scale(g,g);let E=0,w=()=>{let T=v?E>=_:E<_;return E++,T},S=(T,M)=>T?["#e8b46a","#efc07c","#dfa75c"][M%3]:["#6d4a30","#7b5538","#604028"][M%3];for(let T=0;T<6;T++){let M=-8+T*9,x=112-T*T*2.6,R=4;for(let P=0;P<R;P++){let D=w();l.fillStyle=S(D,T+P),l.beginPath();let O=-x+P*2*x/R,V=-x+(P+1)*2*x/R,z=Z=>M-Math.pow(Math.abs(Z)/118,3)*26;l.moveTo(O+.8,z(O)),l.quadraticCurveTo((O+V)/2,(z(O)+z(V))/2+(P===0||P===3?1:0),V-.8,z(V)),l.lineTo(V-.8,z(V)+8.4),l.lineTo(O+.8,z(O)+8.4),l.fill()}}for(let[T,M,x,R]of[[-2.5,-128,5,122],[-52,-122,104,4.5]])l.fillStyle=S(w(),1),l.fillRect(T,M,x,R);for(let T=0;T<4;T++){let M=w();l.fillStyle=M?T%2?"#fffdf5":"#f3e9d2":T%2?"#b9a683":"#a8946f",l.beginPath(),l.moveTo(-50+T*25,-116),l.lineTo(-25+T*25,-116),l.quadraticCurveTo(-19+T*25+Math.sin(u*1.6)*3,-76,-26+T*25,-36),l.lineTo(-51+T*25,-36),l.quadraticCurveTo(-44+T*25+Math.sin(u*1.6)*3,-76,-50+T*25,-116),l.fill()}l.strokeStyle=S(w(),0),l.lineWidth=3;for(let T=-3;T<4;T++)l.beginPath(),l.moveTo(T*24,14),l.lineTo(T*24-14,56),l.stroke();l.fillStyle=S(w(),2),l.beginPath(),l.arc(108,-34,7,0,ti),l.fill(),l.fillStyle="#fff",l.beginPath(),l.arc(96,-16,5,0,ti),l.fill(),l.fillStyle="#17201c",l.beginPath(),l.arc(97,-16,2.4,0,ti),l.fill(),l.restore()};if(!b)m(c/2,h*.6,n,!1);else{let p=c>h*1.2;m(p?c*.27:c*.5,p?h*.6:h*.36,r,!1),m(p?c*.73:c*.5,p?h*.6:h*.76,0,!1),l.fillStyle="#17201c",l.font="700 13px Hanken,sans-serif",l.textAlign="center",l.fillText("All new wood, never left the harbour",p?c*.27:c*.5,p?h*.6+62*g+26:h*.36+62*g+14),l.fillStyle="#fff",l.fillText("Rebuilt from every plank you threw out",p?c*.73:c*.5,p?h*.6+62*g+26:h*.76+62*g+18)}}),o=yi(e,"Planks replaced",0,r,0,1,l=>l?`${l} of ${r}`:"none",l=>{n=l,t(l===0?"This is Theseus's ship, kept in the harbour for years. As each plank rots, it gets swapped for a new one. Drag the slider.":l===r?"<b>Every piece is new.</b> But somebody kept the old planks and put them back together. Which one is the real ship?":s===null?"Press the button the moment you think it stops being the same ship.":`You called it at plank ${s}. Keep going to the end.`)});return kn(e,"It's not the same ship now",()=>{if(n===0){t("Nothing's changed yet. Replace a few planks first.");return}s=n,t(`You called it at <b>plank ${n} of ${r}</b>. So was plank ${n-1} fine, and one more plank changed everything? ${n===r?"":"Drag to the end to see where it gets worse."}`)}),a}function Gx(i,e,t){let n=[["Where they live",[["Asia",59,"#e8b43c"],["Africa",19,"#e4585a"],["Europe",9,"#5b8def"],["Latin America",8,"#4aa04e"],["North America",4,"#ab63cf"],["Oceania",1,"#38c5c9"]],"Oceania only just makes it to one. That one covers Australia, New Zealand and all the Pacific islands. (UN, 2024)"],["Age",[["Under 15",25,"#38a9e0"],["15 to 64",65,"#e8b43c"],["65 and over",10,"#ea6fa4"]],"In 1950, about 34 of the hundred were children and only 5 were over 65."],["Electricity",[["Have it at home",92,"#ffd84d"],["Don't",8,"#33403b"]],"Most of the people without power live in sub-Saharan Africa. (UN, 2023)"],["Online",[["Use the internet",74,"#38a9e0"],["Don't",26,"#33403b"]],"In 2005 it was about 16 out of 100. (ITU, 2025)"],["Can read",[["Adults who can read",88,"#8fc4ae"],["Adults who can't",12,"#33403b"]],"Two hundred years ago it was roughly the other way round. (UNESCO, 2024)"]],s=0,r=[...Array(100)].map((h,d)=>({x:Math.random(),y:Math.random(),c:"#888"})),a=()=>{let h=[];for(let[,d,u]of n[s][1])for(let f=0;f<d;f++)h.push(u);return h},o=vi('<div class="leg"></div>');i.append(o);let l=h=>{s=h,o.innerHTML=n[h][1].map(([d,u,f])=>`<span><i style="background:${f}"></i><b>${u}</b> ${d}</span>`).join(""),t(n[h][2])},c=Zr(i,(h,d,u,f)=>{h.clearRect(0,0,d,u);let b=o.offsetHeight+8,g=u-b,m=d>g*1.15?20:10,p=100/m,y=Math.min((d-16)/m,g/p/1.35),_=(d-m*y)/2,v=b+(g-p*y*1.35)/2,E=a();for(let w=0;w<100;w++){let S=r[w],T=_+(w%m+.5)*y,M=v+((w/m|0)+.5)*y*1.35;S.X=S.X===void 0?T:S.X+(T-S.X)*Math.min(1,f*6),S.Y=S.Y===void 0?M:S.Y+(M-S.Y)*Math.min(1,f*6),S.p=(S.p||0)+((E[w]===S.c?0:1)-(S.p||0))*Math.min(1,f*9),E[w]!==S.c&&S.p>.45+w*.004&&(S.c=E[w],S.j=1),S.j=(S.j||0)*Math.exp(-f*5),h.fillStyle=S.c;let x=y*.17,R=S.Y-S.j*y*.3;h.beginPath(),h.arc(S.X,R-y*.34,x,0,ti),h.fill(),h.beginPath(),h.roundRect(S.X-y*.24,R-y*.13,y*.48,y*.62,[y*.2,y*.2,y*.06,y*.06]),h.fill()}});return Jr(e,n.map(h=>h[0]),l),l(0),c}var qs={lens:{name:"Black hole",cta:"Bend some light",how:"Drag to fly around it.",run:Em},peel:{name:"Peel the Earth",cta:"Peel the Earth",how:"Drag to spin it. Slide to go down.",run:Tm},flock:{name:"Murmuration",cta:"Be the hawk",how:"Press and hold to be the hawk.",run:Nx},heart:{name:"Beating heart",cta:"Hold a beating heart",how:"Drag to turn it. Change whose heart it is.",run:Sm},body:{name:"Take the body apart",cta:"Take the body apart",how:"Pick a layer. Drag to spin, pinch to get closer.",run:wm},blind:{name:"Your blind spot",cta:"Find your blind spot",how:"You have one in each eye.",run:kx},checker:{name:"Checker shadow",cta:"Fool your own eyes",how:"Which is darker, A or B?",run:Fx},pendulum:{name:"Chaos",cta:"Start some chaos",how:"Tiny difference, huge difference.",run:Ux},enigma:{name:"Enigma machine",cta:"Send a secret message",how:"The real wiring from three wartime rotors.",run:Ox},music:{name:"No wrong notes",cta:"Make a tune",how:"Turn your sound on.",run:Bx},shuffle:{name:"52 cards",cta:"Shuffle the deck",how:"Make something that has never existed.",run:zx},ship:{name:"Ship of Theseus",cta:"Swap the planks",how:"When does it stop being the same ship?",run:Hx},hundred:{name:"The world as 100 people",cta:"Meet the hundred",how:"Everyone alive, shrunk to 100.",run:Gx},...Object.fromEntries([["lm","Apollo lunar module","In places its walls were only about a third of a millimetre thick."],["satv","Saturn V","It stood 111 metres tall. Only the tiny cone near the top came home."],["issb","International Space Station","It goes round the Earth about every 90 minutes, so the crew see around 16 sunrises a day."],["shuttle","Space Shuttle","Its belly was covered in thousands of tiles, nearly every one a different shape."],["voyager","Voyager","The gold disc on its side carries greetings in 55 languages, in case anyone finds it."],["persev","Perseverance rover","It carries a small piece of a Martian meteorite, so part of Mars went home."],["ingen","Ingenuity","It was built to fly five times on Mars. It flew 72."],["cassini","Cassini","After 13 years at Saturn it was steered into the planet, to keep its moons clean."],["hubble","Hubble Space Telescope","Its mirror was ground slightly wrong. Astronauts flew up and fitted it with corrective optics."],["webb","James Webb Space Telescope","The sunshield is about the size of a tennis court. It was folded up to fit in the rocket."],["amber","Mosquito in amber","Tree resin can hold an insect for tens of millions of years."],["camera","Antique camera","You had to keep very still."]].map(([i,e,t])=>["m:"+i,{name:e,cta:"Pick it up",how:"Drag to turn it. Pinch to get closer.",run:(n,s,r)=>Mm(i,n,s,r,t)}]))};var ze=i=>document.querySelector(i),J=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Hi=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},$s=matchMedia("(prefers-reduced-motion:reduce)").matches,Rm=i=>{for(let e=i.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[i[e],i[t]]=[i[t],i[e]]}return i},dn=i=>i.toLowerCase().normalize("NFD").replace(/[^\w ]/g,"").trim().replace(/ +/g,"-"),Vx={back:'<path d="M15 5l-7 7 7 7"/>',find:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke-linejoin="round"/>',pause:'<path d="M8 6v12M16 6v12"/>',dice:'<path d="M4 8h3.5c4 0 5 8 9 8H20M4 16h3.5c1.3 0 2.300-.9 3.100-2M13.500 9.700c.8-1 1.700-1.700 3-1.700H20M17.500 5.500L20 8l-2.500 2.500M17.500 13.500L20 16l-2.500 2.500"/>',go:'<path d="M9 5l7 7-7 7"/>',ear:'<path d="M5 10v4h3l5 4V6L8 10zM16 9c1.300 1.500 1.300 4.500 0 6M18.500 7c2.500 3 2.500 7 0 10"/>',stop:'<rect x="7" y="7" width="10" height="10" fill="currentColor"/>'},Un=(i,e="")=>`<svg class="i ${e}" viewBox="0 0 24 24" aria-hidden="true">${Vx[i]}</svg>`;document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Un(i.dataset.i)));var Hl=async(i,e)=>(await fetch(i))[e](),Bm=document.documentElement.dataset.next||"",Cm=(document.querySelector('script[src*="orb"]')||{src:""}).src.split("?")[1]||"",zm=Cm?"?"+Cm:"",ls=null,Wx=Hl(`words${Bm}.json`+zm,"json").then(i=>ls=i).catch(()=>null),[Mt,qx,ia]=await Promise.all([Hl(`data${Bm}.json`+zm,"json"),Hl("geo.bin","arrayBuffer"),new Ni().loadAsync("atlas.webp")]),Dl=new Map,$x=i=>{if(!Dl.has(i)){let e=Hl(`geo${i}.bin`,"arrayBuffer");Dl.set(i,e),e.catch(()=>Dl.delete(i))}return Dl.get(i)};ia.colorSpace=wt;ia.flipY=!1;ia.anisotropy=4;ia.minFilter=Nn;ia.needsUpdate=!0;var Ue=[],gt=[],me=[],vt=new Map,Nl=new Set(Mt.clips),Xx=new Set(Mt.a),fs=-33e5;Mt.g.forEach(([i,e,t,n],s)=>{Ue.push({name:i,color:e,desc:t,dir:new Ut(...Mt.gc[s]),col:new Me(e)}),n.forEach(([r,a,o],l)=>{gt.push({name:r,hook:a,g:s,k:gt.length,dir:new Ut(...Mt.sc[gt.length])}),o.forEach(([c,h,d])=>{let u=me.length,f={i:u,name:c,title:h||c,year:Mt.y[u],lit:Xx.has(u)?fs:Mt.y[u],toy:d||"",g:s,s:gt.length-1};me.push(f),vt.set(f.title,f),vt.has(c)||vt.set(c,f)})})});var ea=new Map(Object.entries(Mt.w||{}).map(([i,e])=>[+i,e])),Hm=Mt.th.map(([i,e,t])=>({a:i,b:e,why:t})),Gm=i=>Hm.filter(e=>e.a===i||e.b===i).map(e=>({to:e.a===i?e.b:e.a,why:e.why})),zi=new Set((()=>{try{return JSON.parse(localStorage.getItem("orb.seen")||"[]")}catch{return[]}})()),Gl=i=>{if(!zi.has(i)){zi.add(i);try{localStorage.setItem("orb.seen",JSON.stringify([...zi].slice(-4e3)))}catch{}}},jx=()=>me.filter(i=>zi.has(i.title)).length,Xs=Mt.tr.map(([i,e,t])=>({name:i,hook:e,stops:t.map(([n,s])=>({i:n,txt:s,title:me[n].title,name:me[n].name}))})),Yx=new Set(Xs.flatMap(i=>i.stops.map(e=>e.i))),tt=null,Bl=new Set((()=>{try{return JSON.parse(localStorage.getItem("orb.read")||"[]")}catch{return[]}})()),Kx=i=>{if(!Bl.has(i)){Bl.add(i);try{localStorage.setItem("orb.read",JSON.stringify([...Bl].slice(-6e3)))}catch{}}},$=new fl(ze("#c")),Jx=(i,e,t)=>{let n={};return i.getHSL(n),new Me().setHSL((n.h+(e*7%12-5.5)*.0042+1)%1,$t(n.s+(e*5%12-5.5)*.012,0,1),$t(n.l+(e*5%12-5.5)*.011+(t*7%5-2)*.006,.1,.9))},ge=new Ka(Ru(qx),me.map(i=>Jx(Ue[i.g].col,i.s,i.i)),{lo:ia});ge.addCore(Ue.map(i=>i.dir),Ue.map(i=>i.col));ge.tintAt=i=>.1+.44*En(.5,1.7,i);ge.nearAt=i=>1-En(.45,.75,i);ge.tl.fill(0);ge.th.fill(-.05);ge.h.fill(-.05);$.setSphere(ge);var Zx=new Ht().setFromUnitVectors(Ue[2].dir.clone().lerp(Ue[1].dir,.35).normalize(),new Ut(0,0,1));$.Q.copy(Zx);var Le="all",nt=0,Et=-1,Nt=-1,ae=null,lt=null;var Qt=[],Dd=2026,Zt=null,Js=!1,un=[],Ys=[9,1.13,.345],Vm=()=>{let i=ae.tiles.filter(t=>t&&t.ch),e=i.filter(t=>Bl.has(ae.title+"#"+t.ch.id)).length;return`${i.length} chapter${i.length===1?"":"s"}, all about this one thing.`+(e?` You've read ${e===i.length?"the lot":e}.`:"")},Nd=i=>document.documentElement.style.setProperty("--c",i);function Rn(){let i=ze("#path"),e=ze("#title"),t=ze("#sub"),n=ze("#back"),s=["The Orb"],r="The Orb of Knowledge",a="Spin it, pinch it, tap anything. It never ends.",o="#8fc4ae";ae?(s=["The Orb",...un.map(l=>l.name)],r=ae.name,s.pop(),a=ae.n?Vm():"Opening it up...",o=ae.color,s.length>3&&(s=[s[0],"...",...s.slice(-2)])):nt===1?(r=Ue[Et].name,a=Ue[Et].desc,o=Ue[Et].color):nt===2&&(s=["The Orb",Ue[Et].name],r=gt[Nt].name,a="",o=Ue[Et].color),i.textContent=nt||ae?s.join("  /  "):"",e.textContent=r,t.textContent=a,n.hidden=!(nt||ae),document.body.classList.toggle("root",!nt&&!ae),document.body.classList.toggle("deep",!!ae),Nd(o),$.haloU.c.value.set(o).multiplyScalar(.55),document.title=(nt||ae?r+" \xB7 ":"")+"The Orb of Knowledge",Qx()}function Qx(){let i=ze("#list"),e=[];ae?e=ae.tiles.filter(t=>t&&t.name).map(t=>[t.name,t.open]):nt===0?e=Ue.map((t,n)=>[t.name,()=>co(n)]):nt===1?e=gt.filter(t=>t.g===Et).map(t=>[t.name,()=>lo(t.k)]):e=me.filter(t=>t.s===Nt).map(t=>[t.name,()=>Vt(t)]),i.replaceChildren(...e.map(([t,n])=>{let s=document.createElement("button");return s.textContent=t,s.onclick=n,s}))}function ni(i,e=!0){if(location.hash!==i)try{history[e?"pushState":"replaceState"](null,"",i||location.pathname+location.search)}catch{}}function kd(i=!0){bs(),nt=0,Et=Nt=-1,gs(),$.flyTo(On(),9,1),Rn(),ni("",i),mt()}var On=()=>new Ut(0,0,1).applyQuaternion($.Q.clone().invert());function co(i,e=!0){bs(),gs(),nt=1,Et=i,Nt=-1,$.flyTo(Ue[i].dir,Ys[1]),Rn(),ni("#"+dn(Ue[i].name),e),ge.rip=null,mt({html:`There are 12 groups and 144 topics in <b>${J(Ue[i].name)}</b>. Tap a name to go in.`})}function lo(i,e=!0){bs(),gs(),nt=2,Nt=i,Et=gt[i].g,$.flyTo(gt[i].dir,Ys[2]),Rn(),ni("#"+dn(Ue[Et].name)+"/"+dn(gt[i].name),e),mt({html:J(gt[i].hook)})}function An(i,e=!0,t=!0){bs();let n=me[i];nt=2,Nt=n.s,Et=n.g,Rn(),e?Vt(n,t):$.flyTo(ge.dirs[i],Ys[2])}function ho(){if(Js){Zl();return}if(lt){if(gs(),!ae&&Le==="time"){nt=0,Et=Nt=-1,Rn(),ni("",!1),$.flyTo(On(),9,.9);return}!ae&&Le!=="trails"&&$.flyTo(gt[Nt]?gt[Nt].dir:On(),nt===2?Ys[2]:nt===1?Ys[1]:9,.8);return}if(ae){jl();return}nt===2?co(Et):kd()}ze("#back").onclick=ho;function Wm(){if(ae||lt||Le==="time")return;let i=$.z,e=On(),t=$.nearest(e),n=i>1.42?0:i>.66?1:2,s=me[t].g,r=me[t].s;if(n!==nt||n&&s!==Et||n===2&&r!==Nt){let a=Nt;nt=n,Et=n?s:-1,Nt=n===2?r:-1,Rn(),n===2&&r!==a?mt({html:J(gt[r].hook)}):n===0&&mt()}}var eM=ze("#labels"),Vl={g:[],s:[],t:[],e:[]},hs=new Ut;function no(i,e,t,n,s,r,a,o,l){let c=Vl[i][e];c||(c=document.createElement("div"),c.className="l "+i,eM.append(c),Vl[i][e]=c),c._k!==t&&(c._k=t,c.innerHTML=l?`<b>${J(n)}</b><i>${J(l)}</i>`:J(n)),o&&c._w!==o&&(c._w=o,c.style.width=o+"px"),a=a<.02?0:Math.round(a*50)/50,c._o!==a&&(c._o=a,c.style.opacity=a,c.style.visibility=a?"visible":"hidden"),a&&(i==="g"||i==="e")&&(c._h!==t&&(c._h=t,c._hw=c.offsetWidth/2),s=$t(s,c._hw+8,$.W-c._hw-8)),a&&(c.style.transform=`translate3d(${s.toFixed(1)}px,${r.toFixed(1)}px,0) translate(-50%,-50%)`)}var kl=(i,e)=>{for(let t=e;t<Vl[i].length;t++){let n=Vl[i][t];n._o!==0&&(n._o=0,n.style.opacity=0,n.style.visibility="hidden")}};function tM(){let i=0,e=0,t=0,n=0,s=$.z,r=Le==="play"||Le==="today"||Le==="time"||Le==="trails"||Qt.length;if(ae){if(ae.sphere){let a=ae.sphere,o=a.r[0]*1.75*$.ppr(),l=Math.round($t(o*.78,60,210));for(let c=0;c<ae.tiles.length;c++){let h=ae.tiles[c];if(!h||!h.name)continue;let d=$.project(a.dirs[c],hs);d.z<.2||no("t",t++,"n"+ae.id+c,h.name,d.x,d.y+o*.25*Math.max(d.z,.4),En(.25,.55,d.z)*(lt&&lt.tile!==c?.3:1)*$t(a.lit[c],0,1),l)}}}else{let a=lt?0:1,o=En(1.3,1.55,s)*(r?0:1),l=En(.44,.62,s)*(1-En(1.36,1.6,s))*(Le==="all"||Le==="mine"||Le==="clips"?1:.35),c=1-En(.5,.66,s);if(o>.01)for(let u=0;u<12;u++){let f=$.project(Ue[u].dir,hs),b=o*En(.3,.58,f.z)*a;b>.02&&no("g",i++,u,Ue[u].name,f.x,f.y,b)}if(l>.01)for(let u of gt){let f=$.project(u.dir,hs);if(f.z<.6)continue;let b=l*En(.6,.8,f.z)*(nt===1&&u.g!==Et?.45:1)*a;b>.02&&f.x>-60&&f.x<$.W+60&&f.y>-40&&f.y<$.H+40&&no("s",e++,u.k,u.name,f.x,f.y,b,Math.round($t(.29*$.ppr(),64,170)))}if(c>.01){let u=On(),f=ge.r[0]*2*$.ppr(),b=Math.round($t(f*.86,54,190));for(let g=0;g<me.length&&t<60;g++){if(ge.dirs[g].dot(u)<.93)continue;let m=$.project(ge.dirs[g],hs);if(m.x<-80||m.x>$.W+80||m.y<-60||m.y>$.H+60)continue;let p=me[g].s===Nt?1:.72;no("t",t++,g,me[g].name,m.x,m.y+f*.27,c*p*(lt&&lt.i!==g?.25:1)*$t(ge.lit[g]*1.2-(Le==="time"?.1:0),Le==="time"?0:.35,1),b)}}let h=Le==="play"&&!lt?me.filter(u=>u.toy&&aM(u)).map(u=>({dir:ge.dirs[u.i],txt:qm(u),k:u.i})):lt&&(Le==="time"||Le==="trails")?[]:Qt,d=[];if(s>.5||Qt.length)for(let u of h){let f=$.project(u.dir,hs);if(f.z<.3)continue;let b=f.y;if(Le==="play"||Le==="time"||Le==="trails"){let g=Le==="play"?74:128;if(d.some(m=>Math.abs(m[0]-f.x)<g&&Math.abs(m[1]-b)<(Le==="play"?19:25)))continue}d.push([f.x,b]),no("e",n++,u.txt+(u.sub||""),u.txt,$t(f.x,60,$.W-60),b-16,En(.3,.5,f.z)*(u.o??1),0,u.sub)}}kl("g",i),kl("s",e),kl("t",t),kl("e",n)}var Im=0,Fl=new Set,io=new Set,Fd=i=>new Promise(e=>{let t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i});async function nM(i){if(ae||i-Im<260||$.z>.6||$.fly&&$.fly.t<.55)return;Im=i;let e=On(),t=[];for(let n=0;n<me.length;n++){let s=ge.dirs[n].dot(e);if(s<.95||Fl.has(n)&&ge.slotOf.has(n)||io.has(n))continue;let r=$.project(ge.dirs[n],hs);r.x>-70&&r.x<$.W+70&&r.y>-70&&r.y<$.H+70&&t.push([s,n])}for(let[,n]of t.sort((s,r)=>r[0]-s[0]).slice(0,6-io.size>0?6-io.size:0))io.add(n),(async()=>{try{let s=Mt.ov[n]||me[n].title,r=[s,...t.slice(0,40).map(o=>Mt.ov[o[1]]||me[o[1]].title)];await gi(r);let a=Xt(s);if(a&&a.thumb){let o=await Fd(a.thumb);o&&ge.photo($.R,n,o),Fl.add(n)}else Fl.add(n)}catch{}io.delete(n)})()}$.on.touch=()=>{Wl=performance.now()+14e3};$.on.drag=()=>{Wm()};$.on.tap=(i,e)=>{let t=$.pick(i,e);if(!t){lt&&ho();return}if(ae){if(!ae.sphere)return;let s=$.nearest(t);ae.tiles[s]&&(ae.sphere.ripple(s,.03),ae.tiles[s].open());return}let n=$.nearest(t);if(Le==="play"||Le==="today"||Qt.some(s=>s.act)){let s=1e9,r=null,a=Le==="play"?me.filter(o=>o.toy).map(o=>({dir:ge.dirs[o.i],act:()=>po(o)})):Qt.filter(o=>o.act);for(let o of a){let l=$.project(o.dir,hs);if(l.z<.2)continue;let c=Math.min(Math.hypot(l.x-i,l.y-e),Math.hypot(l.x-i,l.y-16-e));c<s&&(s=c,r=o)}if(r&&s<46){r.act();return}}if(lt){Vt(me[n]);return}if(Le==="time"||Le==="trails"){let s=iM(t);if(s){Ks(),ge.ripple(s.i,.03),Vt(s);return}}ge.ripple(n,$.z>1.3?.055:$.z>.6?.03:.012),$.z>1.42?co(me[n].g):$.z>.66?lo(me[n].s):Vt(me[n])};function iM(i){let e=null,t=-1e9;for(let n of me){if(ge.tl[n.i]<.5)continue;let s=ge.dirs[n.i].dot(i);if(s<.93)continue;let r=(Le==="time"?Math.max(0,1-Math.abs(ql(n.year)-ql(Dd)))*.6:0)-Math.acos(Math.min(1,s))*9;r>t&&(t=r,e=n)}return e}addEventListener("keydown",i=>{if(i.key==="Escape"&&ho(),i.target.matches("input"))return;let e={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[i.key];e&&!lt&&!Js&&($.fly=null,$.vel.set(e[1]*.012,e[0]*.012,0),$.idle=0,setTimeout(Wm,700)),(i.key==="+"||i.key==="=")&&$.zoomTo($.z*.7),i.key==="-"&&$.zoomTo($.z*1.4)});var Wl=performance.now()+5200;var Pm=Rm([...Hm.map(i=>({t:i})),...gt.map(i=>({s:i})),...Rm([...ea.keys()]).slice(0,120).map(i=>({w:i}))]).sort((i,e)=>(e.t?1:0)*Math.random()-(i.t?1:0)*Math.random()),sM=0,Qr=ze("#say"),Lm="",Dm=0;function mt(i){i||(i={html:"Every tile is a real topic. There are 1,728 on the outside, and each one opens up into its own chapters."});let e=(i.tag||"")+i.html,t=performance.now()-Dm<700;Qr.onclick=i.act||null,e!==Lm&&(Lm=e,Dm=performance.now(),Qr.classList.remove("in"),t||Qr.offsetWidth,Qr.innerHTML=(i.tag?`<small>${J(i.tag)}</small>`:"")+`<span>${i.html}</span>`+(i.act?Un("go"):""),t||Qr.classList.add("in"),Qr.disabled=!i.act)}function rM(){if(Le!=="all"||nt||ae||lt||Js)return;$.clearArcs(),Qt=[];let i=Pm[sM++%Pm.length];if(i.w!==void 0){let o=me[i.w];mt({tag:o.name,html:J(ea.get(i.w)),act:()=>An(i.w)}),$.flyTo(ge.dirs[i.w],9,$s?.01:2.6),ge.ripple(i.w,.05),ge.pul[i.w]=1.4,Qt=[{dir:ge.dirs[i.w],txt:o.name,act:()=>{Qt=[],An(i.w)}}];return}if(i.s){mt({tag:i.s.name,html:J(i.s.hook),act:()=>lo(i.s.k)});let o=me.findIndex(l=>l.s===i.s.k);$.flyTo(i.s.dir,9,$s?.01:2.6),ge.ripple(o,.05);return}let{a:e,b:t,why:n}=i.t,s=ge.dirs[e],r=ge.dirs[t],a=s.clone().add(r);a.lengthSq()<.2&&a.copy(s),$.flyTo(a.normalize(),9,$s?.01:2.6),setTimeout(()=>{Le!=="all"||nt||ae||lt||($.arc(s,r,Ue[me[e].g].color),ge.pul[e]=1,setTimeout(()=>ge.pul[t]=1,900),Qt=[e,t].map(o=>({dir:ge.dirs[o],txt:me[o].name,act:()=>{Qt=[],$.clearArcs(),An(o)}})))},$s?0:1300),mt({tag:`${me[e].name} to ${me[t].name}`,html:J(n),act:()=>{Qt=[],$.clearArcs(),An(e)}})}var oo=new Map;for(let i of me)i.toy&&!oo.has(i.toy)&&oo.set(i.toy,i);var aM=i=>oo.get(i.toy)===i,qm=i=>(qs[i.toy]||{}).name||i.name;function ms(i,e={}){Le=i,Qt=[],tt=null,$.clearArcs(),document.querySelectorAll("#modes button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.m===i)),ze("#time").hidden=i!=="time",Gi(),Ks(),document.body.dataset.mode=i,(i!=="all"||e.home)&&(ae&&bs(),gs(),nt=0,Et=Nt=-1,Rn(),ni("",!1),$.flyTo(On(),9,.9));let t=On();if(Wl=performance.now()+6e3,i==="all"&&(ge.set(()=>({lit:1}),t),mt()),i==="play"&&(ge.set(n=>me[n].toy?{lit:1.25,h:.045,beat:1}:{lit:.16,h:0},t),mt({html:`<b>${oo.size} things to play with.</b> Spin the orb and tap a glowing tile, or tap here for the list.`,act:cM})),i==="clips"&&(ge.set(n=>Nl.has(n)?{lit:1.05,h:.028}:{lit:.1,h:0},t),mt({html:`<b>${Nl.size} topics with video.</b> Tap a lit patch to get closer, or tap here for a random clip.`,act:()=>{let n=[...Nl].filter(r=>!zi.has(me[r].title)),s=n[Math.random()*n.length|0]??[...Nl][0];An(s)}})),i==="mine"){let n=jx();ge.set(s=>zi.has(me[s].title)?{lit:1.25,h:.03}:{lit:.07,h:0},t),mt(n?{html:`<b>You've lit up ${n} of 1,728.</b> Everything still dark is something you haven't looked at yet.`,act:lM}:{html:"<b>It's all dark so far.</b> Every topic you open lights up its tile for good."})}i==="time"&&(Dd=2026,ze("#yr").value=1e3,uo(1)),i==="trails"&&(ge.set(n=>Yx.has(n)?{lit:1.1,h:.03}:{lit:.12,h:0},t),mt({html:`<b>${Xs.length} trails to follow</b>, or pick any two things and walk from one to the other.`,act:Yl}),e.quiet||Yl()),i==="today"&&gM()}document.querySelectorAll("#modes button").forEach(i=>i.onclick=()=>{ms(Le===i.dataset.m&&i.dataset.m!=="all"?"all":i.dataset.m,{home:1}),i.scrollIntoView({block:"nearest",inline:"center",behavior:$s?"auto":"smooth"})});ze("#lucky").onclick=()=>{let i=me.filter(t=>!zi.has(t.title)),e=i[Math.random()*i.length|0]||me[Math.random()*me.length|0];Le!=="all"&&Le!=="mine"&&ms("all"),mt({html:"Dropping you somewhere dark..."}),An(e.i)};var oM=(i,e,t)=>{let n=Xt(Mt.ov[i.i]||i.title)||{},s=Hi(`<button class="row">${n.thumb?`<img src="${J(n.thumb)}" alt="" loading="lazy">`:'<i class="ph"></i>'}<span><b>${J(e?qm(i):i.name)}</b>${J(e||n.desc||"")}<small style="--k:${Ue[i.g].color}">${J(gt[i.s].name)}</small></span></button>`);return s.onclick=t,s};async function $m(i,e,t,n,s){sa(`<p class="path">${i}</p><h2>${e}</h2><div class="rows top"></div>`);let r=++Ot,a=at.querySelector(".rows"),o=()=>a.replaceChildren(...t.map(l=>oM(l,n&&n(l),()=>s(l))));o(),await gi(t.map(l=>Mt.ov[l.i]||l.title)).catch(()=>{}),r===Ot&&o()}var cM=()=>$m("Hands-on","Things to play with",[...oo.values()],i=>(qs[i.toy]||{}).how||"",i=>po(i)),lM=()=>$m("My orb","What you've lit up",me.filter(i=>zi.has(i.title)).reverse().slice(0,300),null,i=>Vt(i)),ds=[[0,-33e5],[.07,-1e6],[.13,-3e5],[.19,-7e4],[.26,-12e3],[.34,-4e3],[.42,-1e3],[.5,1],[.58,1e3],[.66,1500],[.75,1750],[.83,1875],[.91,1950],[1,2026]],Xm=i=>{for(let e=1;e<ds.length;e++)if(i<=ds[e][0]){let t=ds[e-1],n=ds[e],s=(i-t[0])/(n[0]-t[0]);return Math.round(t[1]<-6e4?-Math.exp(Math.log(-t[1])+(Math.log(-n[1])-Math.log(-t[1]))*s):t[1]+(n[1]-t[1])*s)}return 2026},hM=i=>{for(let e=1;e<ds.length;e++)if(i<=ds[e][1]){let t=ds[e-1],n=ds[e];return t[0]+(n[0]-t[0])*(t[1]<-6e4?Math.log(i/t[1])/Math.log(n[1]/t[1]):(i-t[1])/(n[1]-t[1]))}return 1},Nm=i=>{let e=10**Math.max(0,Math.floor(Math.log10(i))-1);return Math.round(i/e)*e},_i=i=>i<=-95e4?`${(Nm(-i)/1e6).toString()} million years ago`:i<=-1e4?`${Nm(2026-i).toLocaleString("en-AU")} years ago`:i<0?`${-i} BC`:i<1e3?`AD ${i}`:String(i),ql=i=>Math.log(2042-i),uM=[[-3e5,"Before our own kind of human. Early people are making the first tools."],[-7e4,"Our own species has turned up in Africa."],[-12e3,"The Ice Age. People are spreading out across the world."],[-3500,"The first farmers, villages and pots."],[-1200,"Writing, wheels, bronze and pyramids."],[-500,"Iron, coins and the first alphabets."],[500,"Greece, Rome, the Buddha and Confucius."],[1400,"Castles, mosques and universities."],[1600,"Printing, and ships that cross oceans."],[1760,"Telescopes, microscopes and modern science."],[1870,"Steam, factories and revolutions."],[1945,"Electricity, flying and two world wars."],[1990,"Space, computers and the Cold War."],[2030,"The internet age."]],dM=i=>uM.find(e=>i<e[0])[1],fM=me.slice().sort((i,e)=>i.year-e.year),$l=0,Kl=i=>ls?ls[i.i][0]:"";function jm(i,e=3){if(i.year<=fs)return[];let t=me.filter(r=>r!==i&&r.g!==i.g&&r.year>fs&&r.lit===r.year).map(r=>[Math.abs(ql(r.year)-ql(i.year))+(r.i*7919+i.i*31)%97/9e4,r]).sort((r,a)=>r[0]-a[0]),n=[],s=new Set;for(let[,r]of t)if(!s.has(r.g)&&(s.add(r.g),n.push(r),n.length>=e))break;return n.sort((r,a)=>r.year-a.year)}var pM=i=>i>=1500||i<-1e4?i:i<-1e3?Math.round(i/100)*100:Math.round(i/10)*10||1;function uo(i){let e=Xm(i);Dd=e;{let r=ze("#year"),a=_i(pM(e));r.textContent=a,r.classList.toggle("long",a.length>10)}let t=0;for(let r of me){let a=r.lit<=e;a&&t++;let o=ge.tl[r.i]>.5;(a&&!o||r.lit!==r.year&&r.year<=e&&r._y>zl&&r.year>zl)&&Le==="time"&&(ge.pul[r.i]=1),ge.tl[r.i]=a?1:.03,ge.th[r.i]=a?.014:-.02,ge.beat[r.i]=0,ge.wait[r.i]=0}zl=e,ze("#yn").textContent=e>=2026?"Everything, as of today. Drag back as far as you like.":dM(e);let n=e<-6e4?-e*.35:e<-4e3?-e*.2:e<0?350:e<1500?90:e<1850?25:6,s=fM.filter(r=>r.year<=e&&r.year>e-n&&r.year>fs).slice(-40);if(e<2026){Qt=s.filter(o=>$.project(ge.dirs[o.i],hs).z>.45).slice(-4).map(o=>({dir:ge.dirs[o.i],txt:o.name,sub:_i(o.year),act:()=>{Ks(),Vt(o)}}));let a=s[s.length-1];mt(a?{tag:`${a.name}, ${_i(a.year)}`,html:J(Kl(a)),act:()=>{Ks(),Vt(a)}}:{tag:`${t.toLocaleString("en-AU")} of 1,728 things`,html:"Lit tiles are what people had met, made or worked out by then. Tap one to see how it began."})}else Qt=[],mt({html:"Drag back through 3.3 million years. Tap anything that's lit to see how it began."})}var zl=2026;ze("#yr").oninput=i=>{Ks(),uo(i.target.value/1e3)};function Ks(){$l=0,ze("#yplay").innerHTML=Un("play"),ze("#yplay").setAttribute("aria-label","Play through history")}ze("#yplay").onclick=()=>{if($l){Ks();return}ze("#yr").value>990&&(ze("#yr").value=0),zl=fs,$l=1,ze("#yplay").innerHTML=Un("pause"),ze("#yplay").setAttribute("aria-label","Pause"),$.idle=9};var mM=[[/earthquake|tsunami|landslide/i,"Quakes and giant waves"],[/volcan|erupt/i,"Volcanoes"],[/cyclone|hurricane|typhoon|storm|flood|tornado|heat ?wave|blizzard|monsoon/i,"Wild weather"],[/spacecraft|rocket|astronaut|orbit|lunar|\bmoon\b|\bmars\b|nasa|space (station|probe|agency)/i,"Robots in space"],[/\bpope\b|cardinal|bishop|church|mosque|imam|rabbi/i,"Religions"],[/footbal|cricket|championship|\bcup\b|olympi|tournament|grand prix|league|athlet|tennis|boxer|racing|world series|medal|rugby|baseball|basketball/i,"Sport"],[/\bfilm|actor|actress|television|filmmaker/i,"Film and TV"],[/singer|musician|composer|\bband\b|album|rapper|song|eurovision/i,"Music"],[/novel|writer|poet|author|booker|literature/i,"Writers and words"],[/painter|sculptor|artist|museum/i,"Artists"],[/architect|\bbridge|skyscraper/i,"Big builds"],[/virus|outbreak|epidemic|vaccine|disease|cholera|ebola/i,"Germs and defences"],[/\bwar\b|military|missile|army|ceasefire|offensive|bomb|troops|airstrike|militant|insurg/i,"War"],[/election|president|prime minister|parliament|government|coup|politic|\bking\b|\bqueen\b|referendum|chancellor/i,"Power"],[/court|convict|murder|shooting|police|sentenced|arrest|trial|prison/i,"Law and crime"],[/\bfire\b|crash|collision|derail|sank|capsiz|explosion|collapse|killing at least/i,"Disasters"],[/nobel|physic|chemist|scientist/i,"Atoms and smaller"],[/artificial intelligence|software|computer|robot/i,"AI and robots"],[/species|fossil|dinosaur/i,"Lost beasts"],[/animal|bird|whale/i,"Mammals"],[/econom|bank|trade|market|company/i,"Money"]],ii=(i,e="")=>{let t=vt.get(i);if(t)return t.i;let n=gt.findIndex(r=>r.name==="Media");for(let[r,a]of mM)if(r.test(e)){n=gt.findIndex(o=>o.name===a);break}let s=0;for(let r of i)s=s*31+r.charCodeAt(0)>>>0;return n*12+s%12};async function gM(){if(mt({html:"Fetching today's news..."}),ge.set(()=>({lit:.13,h:0}),On()),Zt||(Zt=await Fu().catch(()=>null)),Le!=="today")return;if(!Zt){mt({html:"Couldn't reach the news just now. Try again in a minute."});return}let i=Zt.news.map(t=>{let n=t.links.find(s=>s.title===t.main)||t.links[0]||{title:t.main||""};return{...t,title:n.title,thumb:n.thumb||(t.links.find(s=>s.thumb)||{}).thumb,i:ii(n.title,t.txt+" "+(n.desc||""))}}),e=new Set;for(let t of i){for(;e.has(t.i);)t.i=Math.floor(t.i/12)*12+(t.i+1)%12;e.add(t.i)}ge.set(t=>e.has(t)?{lit:1.35,h:.07,beat:1}:{lit:.13,h:0},On()),Qt=i.map(t=>({dir:ge.dirs[t.i],txt:t.title,act:()=>Vt({title:t.title,name:t.title,i:vt.has(t.title)?t.i:void 0,at:t.i,news:t.txt})}));for(let t of i)(async()=>{if(t.thumb){let n=await Fd(t.thumb);n&&ge.photo($.R,t.i,n)}})();mt({tag:"In the news",html:J(i[0].txt),act:()=>km(i)}),km(i)}function km(i){let e=new Date().toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"long"});sa(`<p class="path">${J(e)}</p><h2>Today on the orb</h2>
  <h3>In the news</h3><div class="rows">${i.map((n,s)=>`<button class="row" data-n="${s}">${n.thumb?`<img src="${J(n.thumb)}" alt="">`:'<i class="ph"></i>'}<span>${J(n.txt)}<small style="--k:${Ue[me[n.i].g].color}">${J(gt[me[n.i].s].name)}</small></span></button>`).join("")}</div>
  ${Zt.pic&&Zt.pic.src?`<h3>Picture of the day</h3><figure class="pod"><img src="${J(Zt.pic.src)}" alt="${J(Zt.pic.cap)}" loading="lazy"><figcaption>${J(Zt.pic.cap)}<cite>${J([Zt.pic.by,Zt.pic.lic].filter(Boolean).join(", "))}</cite></figcaption></figure>`:""}
  ${Zt.dyk.length?`<h3>Did you know</h3><ul class="dyk">${Zt.dyk.map((n,s)=>`<li><button data-k="${s}">${J(n.txt)}</button></li>`).join("")}</ul>`:""}
  <h3>On this day</h3><div class="rows">${Zt.otd.map((n,s)=>`<button class="row y" data-o="${s}"><b>${J(n.year)}</b><span>${J(n.txt)}</span></button>`).join("")}</div><p class="src">Headlines, facts and dates from Wikipedia's front page, CC BY-SA.</p>`);let t=ze("#sheet .in");t.querySelectorAll("[data-n]").forEach(n=>n.onclick=()=>{let s=i[n.dataset.n];Vt({title:s.title,name:s.title,at:s.i,i:vt.has(s.title)?s.i:void 0,news:s.txt})}),t.querySelectorAll("[data-o]").forEach(n=>n.onclick=()=>{let s=Zt.otd[n.dataset.o].links[0];s&&Vt({title:s.title,name:s.title,at:ii(s.title,Zt.otd[n.dataset.o].txt+" "+s.desc)})}),t.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>{let s=Zt.dyk[n.dataset.k].main;s&&Vt({title:s,name:s,at:ii(s,Zt.dyk[n.dataset.k].txt)})})}var Ym=i=>Math.log(Math.min((Xt(i)||{}).len||2500,45e3)),Km=/^(Order|Species|Genus|Family|Kingdom|Class|Phylum|Taxon|Clade|Type species|Common name|Binomial nomenclature|.* \((biology|taxonomy|unit)\)|Kilogram|Metre|Tonne|Hectare|Celsius|Fahrenheit|Greek|French|German|English|Italian|Spanish|.* language|Noun|Etymology|Encyclop.*|The Guardian|The New York Times|BBC.*|Time \(magazine\))$/i,hn=ze("#sheet"),at=ze("#sheet .in"),Ot=0,Fn=()=>innerWidth>=900;function sa(i){at.innerHTML=i,at.scrollTop=0,hn.classList.add("on"),hn.removeAttribute("inert"),document.body.classList.add("read"),Gi(),lt=lt||{}}function Gi(){let i=hn.classList.contains("on");$.k=ae&&!i?Fn()?.8:$t((innerHeight-470)/(innerWidth*.97),.5,.82):1,$.oxt=i&&Fn()?-Math.min(480,innerWidth*.4)/2:0,$.oyt=i&&!Fn()?-innerHeight*.285:0,!i&&!Fn()&&($.oyt=ae?-2:-innerHeight*(Le==="time"?.075:.012)),!i&&Fn()&&($.oyt=-innerHeight*(Le==="time"?.1:ae?.015:.035)),zd()}function gs(){if(Zs(),Ot++,!hn.classList.contains("on")){lt=null;return}hn.classList.remove("on","full"),hn.setAttribute("inert",""),document.body.classList.remove("read"),lt=null,ge.select(-1),ae&&ae.sphere&&ae.sphere.select(-1),Le!=="today"&&(Qt=[]),Le!=="trails"&&$.clearArcs(),Gi(),Le==="time"&&setTimeout(()=>Le==="time"&&!lt&&uo(ze("#yr").value/1e3),60),Le==="trails"&&IM(),Le==="mine"&&setTimeout(()=>Le==="mine"&&ms("mine"),50),ae&&ae.sphere&&$.zoomTo(9);let i=location.hash;(i.startsWith("#t/")||i.startsWith("#in/"))&&ni(ae?"#in/"+fo(ae.title):nt===2?"#"+dn(Ue[Et].name)+"/"+dn(gt[Nt].name):nt===1?"#"+dn(Ue[Et].name):"",!1),at.querySelectorAll("video").forEach(e=>e.pause())}ze("#sheet .x").onclick=()=>ho();{let i=null,e=0,t=ze("#sheet .grab");t.addEventListener("pointerdown",s=>{i=s.clientY,e=0,t.setPointerCapture(s.pointerId),hn.style.transition="none"}),t.addEventListener("pointermove",s=>{i!==null&&(e=s.clientY-i,hn.style.transform=`translateY(${Math.max(e,hn.classList.contains("full")?0:-innerHeight*.3)}px)`)});let n=()=>{i!==null&&(i=null,hn.style.transition="",hn.style.transform="",e>90?hn.classList.contains("full")?hn.classList.remove("full"):ho():e<-40?hn.classList.add("full"):Math.abs(e)<5&&hn.classList.toggle("full"))};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}at.addEventListener("scroll",()=>{at.scrollTop>70&&!Fn()&&hn.classList.add("full")},{passive:!0});var fo=i=>encodeURIComponent(i.replace(/ /g,"_")),Fm=i=>{try{return decodeURIComponent(i).replace(/_/g," ")}catch{return i}},cs=null;function Zs(){try{speechSynthesis.cancel()}catch{}cs=null}var ta=(i,e="")=>i?i.url?`<a class="ref ${i.tier===1?"t1":""} ${e}" href="${J(i.url)}" target="_blank" rel="noopener" title="${J(i.title||i.name)}">${J(i.name)}${i.year?`, ${J(i.year)}`:""}</a>`:`<span class="ref ${i.tier===1?"t1":""} ${e}" title="${J(i.title||i.name)}">${J(i.name)}${i.year?`, ${J(i.year)}`:""}</span>`:"",Xl=(i,e)=>`${J(e.t)} ${yn(i,e)?ta(i.refs[e.b]):""}`,bM=i=>{let e=i.year<=fs,t=i.lit<i.year&&!e,n=jm(i);return`<div class="when"><p class="yr">${e?"Since the very beginning":t?"Always been with us":_i(i.year)}</p><p class="ev">${t?`<b>${_i(i.year)}</b> `:""}${J(Kl(i))}</p>${n.length?`<div class="ar"><span>Also new around then</span>${n.map(s=>`<button data-i="${s.i}" style="--k:${Ue[s.g].color}">${J(s.name)} <i>${_i(s.year)}</i></button>`).join("")}</div>`:""}</div>`},Jm=(i,e)=>{if(!("speechSynthesis"in window))return"";let t=Hi(`<button class="ear" aria-label="Read it to me">${Un("ear")}</button>`);return t.onclick=()=>{if(cs){Zs(),t.innerHTML=Un("ear");return}cs=new SpeechSynthesisUtterance(i+". "+e()),cs.lang="en-AU",cs.rate=1,cs.onend=()=>{cs=null,t.innerHTML=Un("ear")},speechSynthesis.speak(cs),t.innerHTML=Un("stop")},t},Zm=i=>{if(i.lr)return i.lr;let e=new Map,t=0;for(let s of i.all)for(let r of s.links){let a=e.get(r)||{n:0,at:t++};a.n++,e.set(r,a)}let n=new Set(i.lead.links);return i.lr=[...e].map(([s,r])=>[s,r.n*1.2-r.at*.012+(n.has(s)?2:0)]).sort((s,r)=>r[1]-s[1]).map(s=>s[0]).filter(s=>s!==i.title)},Qm=' <button class="how">How sources get picked</button></p>',Jl=`<p class="src">Lines with a tag are quoted from Wikipedia (CC BY-SA), and got in because there's a strong source behind them.${Qm}`,yM=`<p class="src">The short version is the orb's own words. Lines with a tag are quoted from Wikipedia (CC BY-SA), and got in because there's a strong source behind them.${Qm}`;async function Vt(i,e=!0){let t=++Ot;Zs();let n=i.i!==void 0?me[i.i]:vt.get(i.title),s=n?n.i:void 0,r=s??i.at,a=r!==void 0?me[r].g:ae?ae.g:3,o=Ue[a].color;if(i={...i,i:s},lt=i,ni("#t/"+fo(i.title),e),!ae)r!==void 0&&(nt=2,Et=me[r].g,Nt=me[r].s,Rn(),mt({html:J(gt[Nt].hook)}),ge.select(r),ge.ripple(r,.02),tt||$.clearArcs(),$.oyt=Fn()?0:-innerHeight*.285,$.flyTo(ge.dirs[r],.5,1.15));else if(ae.sphere){let G=ae.title===i.title?0:-1;lt.tile=G,ae.sphere.select(G),G>=0&&$.flyTo(ae.sphere.dirs[G],1.35,.8)}if(Nd(o),Le==="all"&&(Qt=[]),n&&!ls&&await Wx,t!==Ot)return;let l=n&&ls?ls[s]:null,c=Xt(Mt.ov[s]||i.title)||Xt(i.title)||{},h=r!==void 0?`${Ue[a].name}  /  ${gt[me[r].s].name}`:"Beyond the edge of the orb",d=tt&&tt.stops[tt.k]&&tt.stops[tt.k].title===i.title?tt.stops[tt.k]:null,u=l?bM(n):"";document.title=i.name+" \xB7 The Orb of Knowledge",sa(`${d?`<div class="trl"><small>${J(tt.name)}, stop ${tt.k+1} of ${tt.stops.length}</small><p>${J(d.txt)} ${d.r?ta(d.r):tt.walk&&tt.k?'<span class="ref no">no strong source</span>':""}</p></div>`:""}<div class="gal"><div class="sl wait">${c.thumb?`<img src="${J(c.thumb)}" alt="" class="blur">`:""}</div></div><p class="path">${J(h)}</p><h2>${J(i.name)}</h2>${l?"":`<p class="desc">${J(c.desc||"")}</p>`}${Le==="time"?u:""}${s!==void 0&&ea.has(s)?`<p class="wow">${J(ea.get(s))}</p>`:""}${i.news?`<p class="newsline"><b>In the news</b> ${J(i.news)}</p>`:""}<div class="txt">${l?`<p>${J(l[1])}</p>`:'<p class="sk"></p><p class="sk"></p><p class="sk s"></p>'}</div><p class="chk" hidden></p>${Le==="time"?"":u}<div class="acts"></div><div class="more"><p class="sk"></p><p class="sk s"></p></div>${d?RM():""}`),lt=i,at.classList.toggle("ontrail",!!d),d&&CM(),at.querySelectorAll(".ar button").forEach(G=>G.onclick=()=>An(+G.dataset.i));let f=at.querySelector(".acts"),b=at.querySelector(".txt"),g=at.querySelector(".more"),m=at.querySelector(".gal"),p=at.querySelector(".chk");if(n&&n.toy){let G=Hi(`<button class="play">${Un("play")}<span>${J((qs[n.toy]||{}).cta||"Play with it")}</span></button>`);G.onclick=()=>po(n),f.append(G)}let y=ae&&ae.title===i.title,_=Hi(`<button class="inside"><i></i><span>${y?"Back to the orb":"Go inside"}</span></button>`);_.onclick=()=>y?gs():ro(i,a),f.append(_);let v=Jm(i.name,()=>[ea.get(s)||"",b.innerText].join(" "));v&&f.append(v),n&&(Gl(n.title),Le==="mine"&&(ge.tl[s]=1.25,ge.th[s]=.03));let E;try{E=await $r(i.title)}catch{if(t!==Ot)return;g.innerHTML="<p>Couldn't reach the rest just now. Check your connection and tap the tile again.</p>",l||(b.innerHTML=""),m.remove();return}if(t!==Ot)return;if(!E){g.innerHTML="<p>There's no page for this one yet.</p>",b.innerHTML="",m.remove();return}if(n||Gl(i.title),!l){let G=Tl(E,E.lead.s,4);b.innerHTML=(G.length?G:E.lead.s.slice(0,3)).map(he=>`<p>${Xl(E,he)}</p>`).join("")}{let G=new Set,he=[...E.ext.slice(0,3),...Wu(E,l?l[1]+" "+l[0]:E.lead.s.slice(0,8).map(L=>L.t).join(" "),4)].filter(L=>!G.has(L.name)&&G.add(L.name)).slice(0,5),it=()=>{p.innerHTML=`<span>Check it yourself</span> ${he.map(L=>ta(L)).join(" ")}`,p.hidden=!he.length};it(),Vu(E.qid).then(L=>{if(t===Ot){for(let ht of L.reverse())G.has(ht.name)||(G.add(ht.name),he.unshift(ht));he.splice(6),it()}}).catch(()=>{})}Bd(m,E,i,t);let w=Xr(E),S=El(E,i.name,l?l[1]+" "+(ea.get(s)||""):b.innerText,4),T=Al(E,6),M=n&&n.year>fs?{y:n.year,t:Kl(n),own:1}:null,x=[...T.filter(G=>!M||G.y!==M.y),...M?[M]:[]].sort((G,he)=>G.y-he.y),R=w.slice(0,16).map((G,he)=>`<button class="cc" data-c="${he}">${G.pic?`<img src="${J(Za(G.pic))}" alt="" loading="lazy">`:`<i class="ph">${he+1}</i>`}<b>${J(G.name)}</b></button>`).join("");g.innerHTML=(S.length?`<h3>Worth knowing</h3><ul class="facts">${S.map(G=>`<li>${Xl(E,G)}</li>`).join("")}</ul>`:"")+(w.length?`<h3>${w.length===1?"One chapter":w.length+" chapters"} inside</h3><div class="strip">${R}</div>${y?"":`<button class="inside big"><i></i><span>Go inside ${J(i.name)}</span></button>`}`:"")+(x.length>2?`<h3>How it unfolded</h3><ol class="tl">${x.map(G=>`<li${G.own?' class="own"':""}><b>${_i(G.y)}</b><span>${J(G.t)} ${G.own?"":ta(E.refs[G.x.b])}</span></li>`).join("")}</ol>`:"")+'<div class="next"></div>'+Ud(E)+(l?yM:Jl),g.querySelectorAll(".cc").forEach(G=>G.onclick=()=>y?js(ae,w[G.dataset.c]):ro(i,a,w[G.dataset.c].id));let P=g.querySelector(".inside.big");P&&(P.onclick=()=>ro(i,a)),Od(g);let D=Zm(E),O=new Set(D),V=s!==void 0?Gm(s):[],z=V.map(G=>({to:G.to,why:G.why,v:9})),Z=new Set(V.map(G=>G.to));for(let G of me){if(G.i===s||G.g===a||Z.has(G.i)||!O.has(G.title)||G.name.length<4)continue;let he=jr(E,G.name,G.title);he&&he.r&&he.v>-1&&z.push({to:G.i,why:Lu(he.t),r:he.r,v:he.v+Math.random()+(G.name.length>5?1:0)})}z.sort((G,he)=>he.v-G.v);let B=new Map,Q=[];for(let G of z){let he=me[G.to].g;if(!((B.get(he)||0)>=(G.v===9?3:1))&&(B.set(he,(B.get(he)||0)+1),Q.push(G),Q.length>=6))break}let ce=await yl(i.title,14).catch(()=>[]);if(t!==Ot||(await gi([...D.slice(0,26),...ce,...Q.map(G=>Mt.ov[G.to]||me[G.to].title)]).catch(()=>{}),t!==Ot))return;let be=G=>{let he=Xt(G);return he&&he.thumb&&!he.missing},Ge=i.name.toLowerCase(),st=(G,he)=>G.filter(be).map((it,L)=>[Ym(it)-L*he-(Km.test(it)?3:0)-(it.toLowerCase().includes(Ge)?.5:0),it]).sort((it,L)=>L[0]-it[0]).map(it=>it[1]),rt=st(D.slice(0,24),.07)[0]||D[0],Je=st(ce.filter(G=>G!==rt&&G!==i.title),.24)[0]||ce[0],j=Q[0];if(!j){let G=me.filter(it=>it.g!==a&&!zi.has(it.title)),he=G[Math.random()*G.length|0];if(he&&(j={to:he.i,why:"No link at all. You just might like it."}),he&&await gi([Mt.ov[he.i]||he.title]).catch(()=>{}),t!==Ot)return}let ee=G=>{let he=vt.get(G);return he&&ls?ls[he.i][1].split(/(?<=[.!?])\s/)[0]:(Xt(G)||{}).desc||""},ye=(G,he,it,L,ht,He)=>{let Ne=Xt(ht||he)||{};return`<button class="door" data-t="${J(he)}" data-n="${J(it)}" style="--k:${He||o}">${Ne.thumb?`<img src="${J(Ne.thumb)}" alt="" loading="lazy">`:'<i class="ph"></i>'}<span><small>${G}</small><b>${J(it)}</b><em>${J(L||ee(he))}</em></span></button>`},ke=g.querySelector(".next");ke.innerHTML=`<h3>Where next?</h3><div class="doors">${rt?ye("Closer in",rt,rt):""}${Je?ye("Sideways",Je,Je):""}${j?ye("Out of nowhere",me[j.to].title,me[j.to].name,j.why,Mt.ov[j.to],Ue[me[j.to].g].color):""}</div>`+(Q.length>1?`<h3>Threads across the orb</h3><div class="ths">${Q.slice(1).map(G=>`<button class="th" data-i="${G.to}" style="--k:${Ue[me[G.to].g].color}"><b>${J(me[G.to].name)}</b><span>${J(G.why)} ${G.r?`<i class="ref ${G.r.tier===1?"t1":""}">${J(G.r.name)}</i>`:""}</span></button>`).join("")}</div>`:""),ke.querySelectorAll(".door").forEach(G=>G.onclick=()=>xM(G.dataset.t,G.dataset.n)),ke.querySelectorAll(".th").forEach(G=>G.onclick=()=>An(+G.dataset.i)),!ae&&r!==void 0&&!tt&&setTimeout(()=>t===Ot&&_M(r,Q),$.fly?700:0)}var Ud=(i,e,t="Where this comes from",n=8)=>{let s=Rl(i,n,e);return s.length?`<h3>${t}</h3><ul class="srcs">${s.map(r=>`<li><a href="${J(r.url)}" target="_blank" rel="noopener"><b>${J(r.name)}${r.year?`, ${J(r.year)}`:""}</b>${r.title&&r.title!==r.name?`<span>${J(r.title)}</span>`:""}</a></li>`).join("")}</ul>`:""},Od=i=>{let e=i.querySelector(".how");e&&(e.onclick=vM)};function vM(){let i=Hi(`<div class="card2" role="dialog" aria-label="How sources get picked"><div><h2>How sources get picked</h2><p>Every article carries a list of where each line came from. The orb reads that list and only shows you lines backed by someone who'd know.</p><p><b class="ref t1">Dark tags</b> are the best there is: science journals, university presses, museums, NASA, the World Health Organization, governments and Britannica.</p><p><b class="ref">Light tags</b> are good books and big newsrooms, like the BBC, Reuters and the ABC.</p><p>Blogs, fan pages, tabloids and lines with nothing behind them are left out. Tap any tag to read the original.</p><p>The short version at the top of each topic is written for the orb. Its names, dates and numbers were compared with the full article, but a mistake could still have got through, so there are always links to check it with.</p><button class="ok">Got it</button></div></div>`);i.onclick=e=>{(e.target===i||e.target.closest(".ok"))&&i.remove()},document.body.append(i)}function _M(i,e){$.clearArcs(),e.slice(0,6).forEach((t,n)=>$.arc(ge.dirs[i],ge.dirs[t.to],Ue[me[t.to].g].color,n*.18)),e.length&&$.zoomTo(1.02)}function xM(i,e){let t=vt.get(i);t&&!ae?An(t.i):Vt({title:i,name:e,at:t?t.i:ii(i,(Xt(i)||{}).desc||"")})}async function Bd(i,e,t,n,s){let r=[];if(s)r=s.slice();else{let c=e.lead.figs.slice(0,1),h=e.all.flatMap(f=>f.figs).filter(f=>!c.includes(f)),d=h.filter(f=>f.t==="v"),u=h.filter(f=>f.t==="i"&&!f.svg);r=Le==="clips"?[...d.slice(0,3),...c]:[...c,...d.slice(0,3)],r.push(...u.slice(0,10)),r.length<4&&r.push(...h.filter(f=>f.svg).slice(0,4))}{let c=new Set;r=r.filter(h=>!c.has(h.f)&&c.add(h.f))}if(!s&&!r.some(c=>c.t==="i")&&t.i!==void 0&&Mt.ov[t.i]){await gi([Mt.ov[t.i]]).catch(()=>{});let c=Xt(Mt.ov[t.i]);c&&c.thumb&&r.unshift({t:"i",f:"",cap:c.title,src:c.thumb.replace(/\/330px-/,"/960px-")})}if(n!==Ot)return;if(!r.length){i.remove();return}i.innerHTML=`<div class="track">${r.map((c,h)=>`<figure class="sl ${c.t}${c.svg?" svg":""}" data-n="${h}">${c.t==="i"?`<img src="${J(c.src)}" alt="${J(c.cap||t.name)}" ${h?'loading="lazy"':""}>`:`<button class="vid" aria-label="Play the clip">${Un("play")}<em>Clip</em></button>`}<figcaption><span>${J(c.cap)}</span><cite></cite></figcaption></figure>`).join("")}</div>${r.length>1?`<div class="dots">${r.map((c,h)=>`<i class="${c.t}${h?"":" on"}"></i>`).join("")}</div>`:""}`;let a=i.querySelector(".track"),o=[...i.querySelectorAll(".dots i")];a.addEventListener("scroll",()=>{let c=Math.round(a.scrollLeft/a.clientWidth);o.forEach((h,d)=>h.classList.toggle("on",d===c))},{passive:!0}),a.querySelectorAll("img").forEach(c=>{c.onerror=()=>c.closest(".sl").remove(),c.onclick=()=>MM(c,r[c.closest(".sl").dataset.n])}),r.forEach((c,h)=>{if(c.t!=="v")return;let d=a.querySelector(`[data-n="${h}"] .vid`);c.poster&&(d.style.backgroundImage=`url("${c.poster.replace(/"/g,"")}")`),d.onclick=()=>{Zs();let u=document.createElement("video");u.controls=!0,u.playsInline=!0,u.autoplay=!0,u.poster=c.poster||"";let f=[...c.src.filter(b=>/webm/.test(b.type)).sort((b,g)=>Math.abs(b.width-854)-Math.abs(g.width-854)).slice(0,2),...c.src.filter(b=>/mp4|quicktime/.test(b.type)).sort((b,g)=>g.width-b.width).slice(0,2),...c.src.filter(b=>!/webm|mp4|quicktime/.test(b.type))];for(let b of f){let g=document.createElement("source");g.src=b.src,b.type&&(g.type=b.type),u.append(g)}d.replaceWith(u),u.play().catch(()=>{})}});let l=await ku(r.map(c=>c.f).filter(Boolean)).catch(()=>({}));n===Ot&&r.forEach((c,h)=>{let d=l[c.f],u=a.querySelector(`[data-n="${h}"]`);!d||!u||(!c.cap&&d.desc&&(u.querySelector("figcaption span").textContent=d.desc),u.querySelector("cite").innerHTML=`<a href="${J(d.page)}" target="_blank" rel="noopener">${J([d.by||"Wikimedia Commons",d.lic].filter(Boolean).join(", "))}</a>`)})}function MM(i,e){let t=Hi(`<div class="big" role="dialog" aria-label="Picture"><img src="${J(e.big||e.src)}" alt="${J(e.cap)}"><p>${J(e.cap)}</p></div>`);t.onclick=()=>t.remove(),document.body.append(t)}var SM=0,so=[8,12,16,20,24,28,32,40];function bs(){if(!(!ae&&!un.length)){for(let i of un)i.sphere&&i.sphere.dispose();un.length=0,ae=null,$.setSphere(ge),$.arcs.clear(),$.spin=1,Gi()}}function wM(i,e,t){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=new Me(e),a="#"+r.clone().multiplyScalar(.62).getHexString(),o="#"+r.clone().lerp(new Me("#fff"),.22).getHexString(),l=s.createLinearGradient(0,0,190,256);l.addColorStop(0,o),l.addColorStop(1,a),s.fillStyle=l,s.fillRect(0,0,256,256),s.fillStyle="#fffaf0",s.textAlign="center",s.textBaseline="middle";let c=t?136:120,h=()=>s.font=`850 ${c}px Besley, Georgia, serif`;for(h();s.measureText(i).width>190&&c>40;)c-=8,h();return s.globalAlpha=.92,s.fillText(i,128,t?100:96),n}async function ro(i,e,t,n=!0){let s=++SM,r=Ue[e].color;gs(),un.length||(un.base={Q:$.Q.clone(),D:$.D,lvl:nt,cg:Et,cs:Nt});let a={id:s,title:i.title,name:i.name,g:e,color:r,tiles:[],sphere:null,n:0,moons:[]};un.push(a),ae=a,ni("#in/"+fo(i.title)+(t?"/"+dn(t):""),n),Rn(),zd(),mt({html:`Opening up <b>${J(i.name)}</b>...`}),document.body.classList.add("dive"),$.Dt=1.05;let o=null;try{o=await $r(i.title)}catch{}if(ae!==a)return;document.body.classList.remove("dive");let l=o?Xr(o):[];if(!l.length){jl(),mt({html:o?`There's only one page on <b>${J(i.name)}</b>, so there's nothing to open up.`:`Couldn't open <b>${J(i.name)}</b> just now. Check your connection and try again.`});return}a.P=o;let c=vt.get(i.title),h=Al(o,14),d=[{name:"The short version",pic:o.lead.figs.find(w=>w.t==="i")||null,mark:i.name.charAt(0),open:()=>Vt({title:i.title,name:i.name,i:c&&c.i,at:ii(i.title)})},...l.map((w,S)=>({name:w.name,ch:w,pic:w.pic,mark:String(S+1),open:()=>js(a,w)}))];h.length>2&&d.push({name:"How it unfolded",mark:_i(h[0].y).replace(/ (million|billion)? ?years ago/,""),open:()=>Ul(a,"How it unfolded",()=>AM(o,h,c))}),c&&c.toy&&d.push({name:(qs[c.toy]||{}).name||"Play with it",mark:"\u25B6",open:()=>po(c)}),Rl(o,4).length>2&&d.push({name:"Who says so?",mark:"\u201C",open:()=>Ul(a,"Who says so?",()=>`<p class="lead">These are the strongest sources behind ${J(i.name)}, starting with the ones it leans on most.</p>`+Ud(o,null,"The list",24)+Jl)});let u=o.spare.slice(0,14),f=Math.min(40,d.length+Math.min(u.length,Math.max(3,Math.round(d.length*.35)))),b=El(o,i.name,"",5),g=so.find(w=>w>=f)||40;for(;g>8&&d.length+u.length+b.length<g&&so[so.indexOf(g)-1]>=d.length;)g=so[so.indexOf(g)-1];for(let w of u){if(d.length>=g)break;d.push({name:w.t==="v"?"Clip":"",pic:w,open:()=>Ul(a,w.t==="v"?"Clip":"Picture",()=>"",w)})}for(let w of b){if(d.length>=g)break;d.push({name:"Did you know?",mark:"?",open:()=>Ul(a,"Did you know?",()=>`<p class="lead">${Xl(o,w)}</p>`)})}let m=await $x(g).catch(()=>null);if(ae!==a)return;if(!m){jl();return}a.tiles=Array.from({length:g},(w,S)=>d[S]||null),a.n=d.length;let p=[...new Set(l.map(w=>w.up))],y=Ue[e].col,_=a.tiles.map((w,S)=>{let T=y.clone();if(!w)return T.multiplyScalar(.35);let M=w.ch?p.indexOf(w.ch.up):-1;return T.offsetHSL((M*5%9-4)*.011,0,(M*7%5-2)*.03+(S*3%5-2)*.012)}),v=new Ka(Ru(m),_,{bevel:.95});v.addCore([y?Ue[e].dir:0],[Ue[e].col]),v.tintAt=()=>.05,v.nearAt=()=>1,v.th.fill(.02),v.h.fill(-.4),v.lit.fill(0);for(let w=0;w<g;w++)v.tl[w]=a.tiles[w]?1:.02,v.wait[w]=.08+w*.022;a.sphere=v,$.setSphere(v),Gi(),$.Q.identity(),$.D=$.farD()*1.9,$.Dt=$.farD(),$.fly=null,$.vel.set(0,.5,0),$.idle=0,Rn();let E=l[0];if(mt({html:`Spin it and tap any chapter, or start with <b>${J(E.name)}</b>.`,act:()=>js(a,E)}),a.tiles.forEach(async(w,S)=>{if(!w)return;let T=w.pic&&Za(w.pic)?await Fd(Za(w.pic)):null;a.sphere===v&&un.includes(a)&&v.photo($.R,S,T||wM(w.mark||w.name.charAt(0)||"?",r,!!w.mark&&w.mark.length<3))}),t){let w=l.find(S=>dn(S.id)===dn(t));w&&js(a,w,!1)}TM(a)}function jl(){let i=un.pop();if(i&&i.sphere&&($.scene.remove(i.sphere.group),setTimeout(()=>i.sphere.dispose(),50)),document.body.classList.remove("dive"),ae=un[un.length-1]||null,ae&&ae.sphere)$.setSphere(ae.sphere),Gi(),$.D=1.3,$.Dt=$.farD(),Rn(),ni("#in/"+fo(ae.title)),mt({html:`Back inside <b>${J(ae.name)}</b>.`});else{let e=un.base||{lvl:0,cg:-1,cs:-1};ae=null,un.length=0,$.setSphere(ge),$.arcs.clear(),{lvl:nt,cg:Et,cs:Nt}=e,Gi(),e.Q&&$.Q.copy(e.Q),$.D=1.25,$.Dt=nt===2?$.distFor(Ys[2]):nt===1?$.distFor(Ys[1]):$.farD(),Rn(),ni(nt===2?"#"+dn(Ue[Et].name)+"/"+dn(gt[Nt].name):nt===1?"#"+dn(Ue[Et].name):""),mt(nt===2?{html:J(gt[Nt].hook)}:void 0)}}var us=ze("#moons");async function TM(i){let e=i.P,t=Zm(e),n=t.filter(c=>vt.has(c)&&c!==i.title),s=vt.has(i.title)?Gm(vt.get(i.title).i).map(c=>me[c.to].title):[],r=await yl(i.title,12).catch(()=>[]),a=[...new Set([...s.slice(0,3),...r.slice(0,8),...n.slice(0,14),...t.slice(0,14)])].filter(c=>c!==i.title&&!Km.test(c));if(await gi(a.map(c=>{let h=vt.get(c);return h&&Mt.ov[h.i]||c})).catch(()=>{}),!un.includes(i))return;let o=c=>{let h=vt.get(c);return Xt(h&&Mt.ov[h.i]||c)||{}},l=a.filter(c=>o(c).thumb&&!o(c).missing).map((c,h)=>[Ym(c)*.6+(vt.has(c)?1.6:0)+(s.includes(c)?3:0)-h*.05,c]).sort((c,h)=>h[0]-c[0]).slice(0,6).map(c=>c[1]);i.moons=l.map(c=>{let h=vt.get(c);return{title:c,name:h?h.name:c.replace(/ \([^)]*\)$/,""),thumb:o(c).thumb,g:h?h.g:i.g}}),ae===i&&zd()}function zd(){if(!us)return;let i=ae&&ae.sphere?ae.moons:[],e=i.map(c=>c.title).join("|")+innerWidth+"x"+innerHeight;if(us.hidden=!i.length,!i.length||us._k===e)return;us._k=e;let t=Fn()?.8:$t((innerHeight-470)/(innerWidth*.97),.5,.82),n=innerWidth,s=innerHeight,r=Math.min(n,s*.94,s*(Fn()?.76:.8))*t*.485,a=n/2,o=s/2+(Fn()?s*.015:-2),l=Fn()?[[-1,-.62],[1,-.62],[-1.12,0],[1.12,0],[-1,.62],[1,.62]].map(([c,h])=>[a+c*(r+108),o+h*(r+40)]):[-1,1].flatMap(c=>[-1,0,1].map(h=>{let d=h*(n/2-52),u=r+44,f=h?Math.sqrt(Math.max(0,u*u-d*d)):u+2;return[a+d,o+c*Math.max(f,r*.62)+(c<0?-8:2)]}));us.replaceChildren(...i.map((c,h)=>{let d=Hi(`<button style="left:${l[h][0].toFixed(0)}px;top:${l[h][1].toFixed(0)}px;--k:${Ue[c.g].color};--d:${(h*.7).toFixed(1)}s"><i style="background-image:url('${J(c.thumb).replace(/'/g,"%27")}')"></i><span>${J(c.name)}</span></button>`);return d.onclick=()=>Vt({title:c.title,name:c.name,at:ii(c.title,(Xt(c.title)||{}).desc||"")}),d}))}function js(i,e,t=!0){if(ae!==i)return;let n=++Ot;Zs();let s=i.P,r=Xr(s),a=r.indexOf(e),o=i.tiles.findIndex(y=>y&&y.ch===e);lt={title:i.title,name:e.name,tile:o,ch:e},ni("#in/"+fo(i.title)+"/"+dn(e.id),t),o>=0&&(i.sphere.select(o),$.oyt=Fn()?0:-innerHeight*.285,$.flyTo(i.sphere.dirs[o],1.35,.8)),Nd(i.color),document.title=e.name+", "+i.name+" \xB7 The Orb of Knowledge";let l=Tl(s,e.s,e.s.length>26?6:e.s.length>9?5:3,e.raw),c=l.filter(y=>yn(s,y)).length,h=e.s.filter(y=>!y.bad),d=h.length>l.length+1,u=[...new Set(e.links)].map(y=>vt.get(y)).filter(y=>y&&y.title!==i.title).slice(0,7),f=r[(a+1)%r.length],b=a===r.length-1;sa(`<div class="gal">${e.figs.length?'<div class="sl wait"></div>':""}</div><p class="path">${J(i.name)}${e.up&&e.up!==e.name&&!e.name.startsWith(e.up+":")?"  /  "+J(e.up):""}</p><h2>${J(e.name)}</h2>${l.length?`<ul class="facts big">${l.map(y=>`<li>${Xl(s,y)}</li>`).join("")}</ul>`:'<p class="lead">This one is mostly pictures.</p>'}${l.length&&!c?'<p class="warn">Nothing in this chapter has a strong source behind it, so take it with a pinch of salt.</p>':""}<div class="acts"></div><div class="whole" hidden></div>${u.length?`<h3>It mentions</h3><div class="ment">${u.map(y=>`<button data-i="${y.i}" style="--k:${Ue[y.g].color}">${J(y.name)}</button>`).join("")}</div>`:""}<button class="nextc"><small>${b?"That was the last chapter. Back to the start":`Next chapter, ${a+2} of ${r.length}`}</small><b>${J(f.name)}</b>${Un("go")}</button>${Ud(s,[{s:e.s}],"Who says so?",6)}${Jl}`),lt={title:i.title,name:e.name,tile:o,ch:e},e.figs.length?Bd(at.querySelector(".gal"),s,{name:e.name},n,[...e.figs.filter(y=>y.t==="i"&&!y.svg),...e.figs.filter(y=>y.t==="v"),...e.figs.filter(y=>y.t==="i"&&y.svg)].slice(0,12)):at.querySelector(".gal").remove();let g=at.querySelector(".acts"),m=at.querySelector(".whole");if(d){let y=Hi('<button class="inside"><span>Read the whole chapter</span></button>');y.onclick=()=>{m.innerHTML=EM(s,e),m.hidden=!1,y.remove(),m.scrollIntoView({block:"start",behavior:$s?"auto":"smooth"})},g.append(y)}let p=Jm(e.name,()=>(m.hidden?l:h).map(y=>y.t).join(" "));p&&g.append(p),at.querySelectorAll(".ment button").forEach(y=>y.onclick=()=>{let _=me[y.dataset.i];Vt({title:_.title,name:_.name,i:_.i,at:_.i})}),at.querySelector(".nextc").onclick=()=>js(i,f),Od(at),Kx(i.title+"#"+e.id),Gl(i.title),ze("#sub").textContent=Vm()}function EM(i,e){let t="";for(let n of e.S){n.name&&e.S.length>1&&n!==e.S[0]&&(t+=`<h4>${J(qr(n.name))}</h4>`);let s=new Map;for(let r of n.s)r.bad||(s.has(r.p)||s.set(r.p,[]),s.get(r.p).push(r));for(let r of s.values()){let a=[...new Set(r.filter(o=>yn(i,o)).map(o=>i.refs[o.b]))].slice(0,3);t+=`<p${r[0].li?' class="li"':""}>${r.map(o=>yn(i,o)?J(o.t):`<span class="soft">${J(o.t)}</span>`).join(" ")} ${a.map(o=>ta(o)).join(" ")}</p>`}}return(/class="soft"/.test(t)?`<p class="src top">Lines in grey don't have a strong source behind them.</p>`:"")+t+`<p class="src"><a href="${Pu(i.title)}#${encodeURIComponent(e.id)}" target="_blank" rel="noopener">See this chapter in the original article</a></p>`}var AM=(i,e,t)=>{let n=t&&t.year>fs?[{y:t.year,t:Kl(t),own:1}]:[];return`<ol class="tl">${[...e.filter(r=>!n.length||r.y!==t.year),...n].sort((r,a)=>r.y-a.y).map(r=>`<li${r.own?' class="own"':""}><b>${_i(r.y)}</b><span>${J(r.t)} ${r.own?"":ta(i.refs[r.x.b])}</span></li>`).join("")}</ol>`+Jl};function Ul(i,e,t,n){if(ae!==i)return;let s=++Ot;Zs();let r=i.tiles.findIndex(a=>a&&(n?a.pic===n:a.name===e));if(lt={title:i.title,name:e,tile:r},r>=0&&(i.sphere.select(r),$.oyt=Fn()?0:-innerHeight*.285,$.flyTo(i.sphere.dirs[r],1.35,.8)),sa(`${n?'<div class="gal"><div class="sl wait"></div></div>':""}<p class="path">${J(i.name)}</p><h2>${J(n&&(n.cap||"").split(/[.;:]/)[0].slice(0,90)||e)}</h2>${t()}`),lt={title:i.title,name:e,tile:r},n){let a=[...new Set([n,...i.P.spare])];Bd(at.querySelector(".gal"),i.P,{name:i.name},s,a.slice(0,14))}Od(at)}var sn=[vt.get("Coffee"),vt.get("Black hole")].map(i=>({title:i.title,name:i.name}));function Yl(){let i=Ot+1;sa(`<p class="path">Trails</p><h2>Follow a thread</h2><div class="ab"><p>Pick any two things and walk from one to the other.</p><div class="two"><button data-k="0">${J(sn[0].name)}</button><i>to</i><button data-k="1">${J(sn[1].name)}</button></div><div class="acts"><button class="play go">Walk it</button><button class="inside mix">Two at random</button></div><p class="st" aria-live="polite"></p></div><h3>Or take one of these</h3><div class="rows">${Xs.map((t,n)=>{let s=t.stops.map(r=>Xt(Mt.ov[r.i]||r.title)).find(r=>r&&r.thumb);return`<button class="row" data-n="${n}">${s?`<img src="${J(s.thumb)}" alt="">`:'<i class="ph"></i>'}<span><b>${J(t.name)}</b>${J(t.hook)}</span></button>`}).join("")}</div>`),at.querySelectorAll(".row").forEach(t=>t.onclick=()=>Pd(Xs[t.dataset.n])),at.querySelectorAll(".two button").forEach(t=>t.onclick=()=>PM(n=>{sn[+t.dataset.k]=n,Yl()})),at.querySelector(".mix").onclick=()=>{let t=()=>me[Math.random()*me.length|0],n=t(),s=t();for(;n.g===s.g;)s=t();sn=[n,s].map(r=>({title:r.title,name:r.name})),Yl()},at.querySelector(".go").onclick=async()=>{let t=at.querySelector(".st"),n=at.querySelector(".go");if(sn[0].title===sn[1].title){t.textContent="You're already there.";return}t.textContent="Looking for a way through...",n.disabled=!0;let s=Ot,r=await fm(sn[0].title,sn[1].title,me,vt).catch(()=>null);if(s===Ot){if(n.disabled=!1,!r){t.textContent=`Couldn't find a way from ${sn[0].name} to ${sn[1].name} in a few steps. Try another pair.`;return}r[0].name=sn[0].name,r[r.length-1].name=sn[1].name,r[0].txt=`Starting here. There ${r.length===3?"is one stop":`are ${r.length-2} stops`} on the way to ${sn[1].name}.`,r.length===2&&(r[0].txt=`This is a short one. ${sn[0].name} leads straight to ${sn[1].name}.`),Pd({name:`${sn[0].name} to ${sn[1].name}`,stops:r,walk:1})}};let e=Xs.map(t=>Mt.ov[t.stops[0].i]||t.stops[0].title).filter(t=>!Xt(t));e.length&&gi(e).then(()=>{if(Ot===i-1||Ot===i){let t=at.scrollTop;at.querySelectorAll(".row").forEach((n,s)=>{let r=Xs[s].stops[0],a=Xt(Mt.ov[r.i]||r.title);a&&a.thumb&&n.querySelector(".ph")&&n.querySelector(".ph").replaceWith(Hi(`<img src="${J(a.thumb)}" alt="">`))}),at.scrollTop=t}}).catch(()=>{})}function Pd(i){Le!=="trails"&&ms("trails",{quiet:1,home:0}),bs(),tt={name:i.name,stops:i.stops,walk:i.walk,k:0};let e=new Map(i.stops.map((t,n)=>[t.i??ii(t.title),n]));tt.at=i.stops.map(t=>t.i??ii(t.title)),ge.set(t=>e.has(t)?{lit:1.2,h:.03}:{lit:.14,h:0},On()),na(0)}function na(i){let e=tt;if(!e)return;e.k=i;let t=e.stops[i];t.i!==void 0?An(t.i):(bs(),Vt({title:t.title,name:t.name,at:e.at[i]})),$.arcs.clear();let n=r=>ge.dirs[e.at[r]],s=Ue[me[e.at[i]].g].color;i>0&&$.arc(n(i-1),n(i),s),i<e.stops.length-1&&$.arc(n(i),n(i+1),Ue[me[e.at[i+1]].g].color,.6)}var RM=()=>{let i=tt.k,e=tt.stops.length;return`<div class="trb">${i?`<button class="pv" aria-label="Back a stop">${Un("back")}</button>`:""}<button class="nx">${i<e-1?`<small>Next stop</small><b>${J(tt.stops[i+1].name)}</b>`:"<small>That's the end of this one</small><b>Pick another trail</b>"}${Un("go")}</button></div>`},CM=()=>{let i=tt.k,e=at.querySelector(".pv");e&&(e.onclick=()=>na(i-1)),at.querySelector(".nx").onclick=()=>{i<tt.stops.length-1?na(i+1):(tt=null,$.clearArcs(),ms("trails",{home:1}))}};function IM(){if(!tt){$.clearArcs();return}$.flyTo(On(),9,.9),nt=0,Et=Nt=-1,Rn(),Qt=tt.at.map((e,t)=>({dir:ge.dirs[e],txt:`${t+1}. ${tt.stops[t].name}`,act:()=>na(t)})),tt.stops.slice(1).forEach((e,t)=>$.arc(ge.dirs[tt.at[t]],ge.dirs[tt.at[t+1]],Ue[me[tt.at[t+1]].g].color,t*.12));let i=Math.min(tt.k+1,tt.stops.length-1);mt({tag:tt.name,html:`Carry on to stop ${i+1}, <b>${J(tt.stops[i].name)}</b>`,act:()=>na(i)})}function po(i){Js=!0,document.body.classList.add("playing"),Zs();let e=ze("#stage");e.hidden=!1;let t=qs[i.toy]||{};e.style.setProperty("--c",Ue[i.g].color),ze("#stage h2").textContent=t.name||i.name,ze("#stage .how").textContent=t.how||"",Gl(i.title),Am(i.toy,ze("#stage .toy"),ze("#stage .ctl"),ze("#stage .note")),ze("#stage .read").onclick=()=>{Zl(),(!lt||lt.i!==i.i)&&(Le==="play"&&(Le="all",ms("all")),An(i.i))}}function Zl(){Ed(),ze("#stage").hidden=!0,Js=!1,document.body.classList.remove("playing")}ze("#stage .x").onclick=Zl;var Qs=ze("#search"),ps=ze("#q"),Ld=ze("#res"),Um=0,Ad=0,ao=null,PM=i=>{ao=i,Qs.hidden=!1,ps.value="",ps.focus(),Hd("")};ze("#find").onclick=()=>{ao=null,Qs.hidden=!1,ps.value="",ps.focus(),Hd("")};ze("#search .x").onclick=()=>Qs.hidden=!0;var Rd=["Octopus","Black hole","Heart","Enigma machine","Pompeii","Lucid dream","Coffee","Emu War"];function Ol(i,e=""){Ld.innerHTML=(e?`<p class="path">${e}</p>`:"")+i.map(t=>`<button class="row" data-t="${J(t.title)}" data-n="${J(t.name||t.title)}">${t.thumb?`<img src="${J(t.thumb)}" alt="">`:'<i class="ph"></i>'}<span><b>${J(t.name||t.title)}</b>${J(t.desc||"")}${t.k?`<small style="--k:${t.k[1]}">${J(t.k[0])}</small>`:""}</span></button>`).join(""),Ld.querySelectorAll(".row").forEach(t=>t.onclick=()=>{if(Qs.hidden=!0,ao){let s=ao;ao=null,s({title:t.dataset.t,name:t.dataset.n});return}let n=vt.get(t.dataset.t);Le!=="all"&&ms("all"),n?An(n.i):(bs(),Vt({title:t.dataset.t,name:t.dataset.n,at:ii(t.dataset.t,t.textContent)}))})}async function Hd(i){let e=++Ad;if(i=i.trim(),!i){Ol(Rd.map(a=>{let o=vt.get(a);return{title:o.title,name:o.name,desc:gt[o.s].name,k:[Ue[o.g].name,Ue[o.g].color]}}),"Try one of these, or search anything at all"),gi(Rd).then(()=>{e===Ad&&!ps.value&&Ol(Rd.map(a=>{let o=vt.get(a),l=Xt(o.title)||{};return{title:o.title,name:o.name,desc:l.desc,thumb:l.thumb,k:[Ue[o.g].name,Ue[o.g].color]}}),"Try one of these, or search anything at all")}).catch(()=>{});return}let t=i.toLowerCase(),n=me.filter(a=>a.name.toLowerCase().includes(t)).sort((a,o)=>(a.name.toLowerCase().startsWith(t)?0:1)-(o.name.toLowerCase().startsWith(t)?0:1)||a.name.length-o.name.length).slice(0,5).map(a=>({title:a.title,name:a.name,desc:gt[a.s].name,k:[Ue[a.g].name,Ue[a.g].color],thumb:(Xt(a.title)||{}).thumb}));Ol(n);let s=await Nu(i).catch(()=>[]);if(e!==Ad)return;let r=new Set(n.map(a=>a.title));Ol([...n.map(a=>{let o=s.find(l=>l.title===a.title);return o?{...a,thumb:o.thumb,desc:o.desc}:a}),...s.filter(a=>!r.has(a.title))].slice(0,12),s.length||n.length?"":"Nothing by that name. Try another word.")}ps.oninput=()=>{clearTimeout(Um),Um=setTimeout(()=>Hd(ps.value),180)};ps.onkeydown=i=>{if(i.key==="Enter"){let e=Ld.querySelector(".row");e&&e.click()}i.key==="Escape"&&(Qs.hidden=!0,i.stopPropagation())};function eg(){let i=location.hash.slice(1);if(Qs.hidden=!0,Js&&Zl(),!i){(nt||ae||lt)&&kd(!1);return}let e=i.split("/");if(e[0]==="t"){let s=Fm(e[1]||""),r=vt.get(s);r&&!ae?An(r.i,!0,!1):Vt({title:s,name:s,at:r?r.i:ii(s)},!1);return}if(e[0]==="in"){let s=Fm(e[1]||""),r=e[2];if(ae&&ae.title===s){let l=r&&ae.P&&Xr(ae.P).find(c=>dn(c.id)===r);l?js(ae,l,!1):gs();return}let a=un.findIndex(l=>l.title===s);if(a>=0){for(;un.length>a+1;)jl();return}let o=vt.get(s);ro({title:s,name:o?o.name:s},me[ii(s)].g,r,!1);return}let t=Ue.findIndex(s=>dn(s.name)===e[0]);if(t<0)return;let n=gt.find(s=>s.g===t&&dn(s.name)===e[1]);n?lo(n.k,!1):co(t,!1)}addEventListener("popstate",eg);document.addEventListener("gesturestart",i=>{i.target.closest("#sheet .in")||i.preventDefault()});addEventListener("resize",()=>{$.resize(),Gi(),!nt&&!ae&&!lt&&($.Dt=$.farD())});var Om=performance.now(),Cd=0,Id=0;function tg(i){requestAnimationFrame(tg);let e=Math.min(.05,(i-Om)/1e3);if(Om=i,document.hidden||Js)return;let t=i/1e3;if($l){let n=ze("#yr"),s=+n.value+e*1e3/75;n.value=s,(i|0)%2,uo(Math.min(1,s/1e3),!0),s>=1e3&&Ks()}if(!$s&&i>Wl&&Le==="all"&&!nt&&!ae&&!lt&&Qs.hidden&&(Wl=i+9200,rM()),$.tick(e,t),$.tickArcs(e,t),tM(),nM(i),ae){let n=$.D<$.farD()*.9;us._f!==n&&(us._f=n,us.classList.toggle("far",n))}Id++,e>.03&&Cd++,Id===150&&(Cd>70&&$.dpr>1.2&&($.dpr=Math.max(1.1,$.dpr*.75),$.resize()),Id=Cd=0)}$.D=$.farD()*1.7;$.Dt=$.farD();Gi();Rn();requestAnimationFrame(tg);ge.set(()=>({lit:1}),On(),1.05);ze("#load").classList.add("gone");setTimeout(()=>ze("#load").remove(),900);mt();location.hash&&setTimeout(eg,500);window.orb={view:$,main:ge,T:me,G:Ue,S:gt,W:Uu,P_:qu,get inner(){return ae},get trail(){return tt},trails:Xs,openChapter:js,startTrail:Pd,goStop:na,timeSet:uo,slotAt:hM,yearAt:Xm,ytxt:_i,around:jm,goTile:An,openTopic:Vt,goInside:ro,setMode:ms,play:po,home:kd,goGroup:co,goSub:lo,byTitle:vt};export{ii as homeOf};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
