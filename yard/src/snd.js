// Sound: one file of effects, three looping tunes. Everything is recorded ahead of time, so a TV only has to play it.
import IDX from'./sfx.json';
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
export const SND={on:get('yard_snd')!=='0',mus:get('yard_mus')===null?2:+get('yard_mus')};const ML=[0,.16,.36];
let AC=null,out,fx,mg,fxB=null,shift=0,live=0,duckV=1;const lastT={};
const grab=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n)));
export const locked=()=>!!AC&&AC.state!=='running';
export function wake(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)();out=AC.createDynamicsCompressor();out.threshold.value=-9;out.ratio.value=6;out.attack.value=.003;out.release.value=.16;out.connect(AC.destination);fx=AC.createGain();fx.gain.value=.8;fx.connect(out);mg=AC.createGain();mg.gain.value=ML[SND.mus];mg.connect(out);
  // a click at the front of the file shows how far this browser shifts mp3s, so every sound starts on time
  grab('snd/sfx.mp3?v=2').then(b=>{const a=b.getChannelData(0),n=b.sampleRate*.098|0;let p=0,m=0;for(let i=0;i<n;i++)if(Math.abs(a[i])>m){m=Math.abs(a[i]);p=i}shift=p/b.sampleRate-.05;fxB=b}).catch(()=>{});if(want)start(want)}catch(e){AC=null}
 if(AC&&AC.state!=='running')AC.resume().catch(()=>{})}
export function sfx(n,v=1,r=1){if(!fxB||!SND.on||AC.state!=='running'||live>20)return;const i=IDX[n],t=AC.currentTime;if(!i||t-(lastT[n]||-1)<.045)return;lastT[n]=t;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=fxB;s.playbackRate.value=r*(.97+Math.random()*.06);g.gain.value=v;s.connect(g);g.connect(fx);live++;s.onended=()=>{live--;g.disconnect()};s.start(t,Math.max(0,i[0]+shift),i[1])}
// the grill: a quiet frying bed that follows how many snags are on
let fr=null;export function fry(v){if(!fxB||AC.state!=='running')return;if(!SND.on)v=0;if(!fr){if(!v)return;const s=AC.createBufferSource(),g=AC.createGain(),i=IDX.fry;s.buffer=fxB;s.loop=true;s.loopStart=i[0]+shift+.02;s.loopEnd=i[0]+shift+i[1]-.02;g.gain.value=0;s.connect(g);g.connect(fx);s.start(0,s.loopStart);fr={s,g,v:0}}if(fr.v!==v){fr.v=v;fr.g.gain.setTargetAtTime(v,AC.currentTime,.15);if(!v){const f=fr;fr=null;f.s.stop(AC.currentTime+.8);f.s.onended=()=>f.g.disconnect()}}}
/* music */
const LEN={backyard:2442462/44100,smoko:2490353/44100,swoop:2581463/44100};const bufs={};let want=null,cur=null;
const need=n=>bufs[n]=bufs[n]||grab('snd/'+n+'.mp3').catch(()=>{delete bufs[n];return null});
const trim=n=>{for(const k in bufs)if(k!==n&&(!cur||cur.n!==k))delete bufs[k]};
export const prep=n=>{if(AC){trim(n);need(n)}};
function stop(f){if(!cur)return;const c=cur,t=AC.currentTime;cur=null;c.g.gain.setTargetAtTime(0,t,f/3);c.s.stop(t+f*1.6);c.s.onended=()=>c.g.disconnect()}
function start(n){trim(n);need(n).then(b=>{if(!b||want!==n||(cur&&cur.n===n))return;stop(.4);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=.27;s.loopEnd=.27+LEN[n];g.gain.value=1;s.connect(g);g.connect(mg);s.start(0,.27);cur={n,s,g}})}
export function music(n,fade=.5){if(want===n)return;want=n;if(!AC)return;if(!n)stop(fade);else start(n)}
export const speed=r=>{if(cur&&cur.r!==r){cur.r=r;cur.s.playbackRate.setTargetAtTime(r,AC.currentTime,.4)}};
const lvl=()=>{if(AC)mg.gain.setTargetAtTime(ML[SND.mus]*duckV,AC.currentTime,.12)};
export const duck=v=>{if(v!==duckV){duckV=v;lvl()}};
export function setSnd(k,v){if(k==='mus'){SND.mus=Math.min(2,Math.max(0,v|0));put('yard_mus',SND.mus);lvl()}else{SND.on=!!v;put('yard_snd',v?1:0)}}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend().catch(()=>{}):AC.resume().catch(()=>{})});
