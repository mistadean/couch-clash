import * as THREE from 'three';
import{TileSphere,View,readGeo,ss,clamp,V3}from'./globe.js';
import*as W from'./wiki.js';
import{openToy,TOYS,closeToy}from'./toys.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},slug=s=>s.toLowerCase().normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-');
const ico={back:'<path d="M15 5l-7 7 7 7"/>',find:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke-linejoin="round"/>',pause:'<path d="M8 6v12M16 6v12"/>',dice:'<path d="M4 8h3.5c4 0 5 8 9 8H20M4 16h3.5c1.3 0 2.300-.9 3.100-2M13.500 9.700c.8-1 1.700-1.700 3-1.700H20M17.500 5.500L20 8l-2.500 2.500M17.500 13.500L20 16l-2.500 2.500"/>',go:'<path d="M9 5l7 7-7 7"/>',ear:'<path d="M5 10v4h3l5 4V6L8 10zM16 9c1.300 1.500 1.300 4.500 0 6M18.500 7c2.500 3 2.500 7 0 10"/>',stop:'<rect x="7" y="7" width="10" height="10" fill="currentColor"/>'};
const svg=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ico[n]}</svg>`;
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',svg(b.dataset.i)));

/* ---------- the map of everything ---------- */
const load=async(u,k)=>{const r=await fetch(u);return r[k]()};
const[D,geo,g32,g12,atlas]=await Promise.all([load('data.json','json'),load('geo.bin','arrayBuffer'),load('geo32.bin','arrayBuffer'),load('geo12.bin','arrayBuffer'),new THREE.TextureLoader().loadAsync('atlas.webp')]);
atlas.colorSpace=THREE.SRGBColorSpace;atlas.flipY=false;atlas.anisotropy=4;atlas.minFilter=THREE.LinearMipmapLinearFilter;atlas.needsUpdate=true;
const G=[],S=[],T=[],byTitle=new Map(),clips=new Set(D.clips);
D.g.forEach(([name,color,desc,subs],g)=>{G.push({name,color,desc,dir:new V3(...D.gc[g]),col:new THREE.Color(color)});subs.forEach(([n,h,ts],s)=>{S.push({name:n,hook:h,g,k:S.length,dir:new V3(...D.sc[S.length])});ts.forEach(([a,b,y,toy])=>{const t={i:T.length,name:a,title:b||a,year:y||null,toy:toy||'',g,s:S.length-1};T.push(t);byTitle.set(t.title,t);if(!byTitle.has(a))byTitle.set(a,t)})})});
const wow=new Map(Object.entries(D.w||{}).map(([k,v])=>[+k,v]));
const threads=D.th.map(([a,b,why])=>({a,b,why})),threadOf=i=>threads.filter(t=>t.a===i||t.b===i).map(t=>({to:t.a===i?t.b:t.a,why:t.why}));
const seen=new Set((()=>{try{return JSON.parse(localStorage.getItem('orb.seen')||'[]')}catch(e){return[]}})()),see=t=>{if(seen.has(t))return;seen.add(t);try{localStorage.setItem('orb.seen',JSON.stringify([...seen].slice(-4000)))}catch(e){}};
const seenTiles=()=>T.filter(t=>seen.has(t.title)).length;

const view=new View($('#c'));
const vary=(c,s,i)=>{const h={};c.getHSL(h);return new THREE.Color().setHSL((h.h+((s*7)%12-5.5)*.0042+1)%1,clamp(h.s+((s*5)%12-5.5)*.012,0,1),clamp(h.l+((s*5)%12-5.5)*.011+((i*7)%5-2)*.006,.1,.9))};
const main=new TileSphere(readGeo(geo),T.map(t=>vary(G[t.g].col,t.s,t.i)),{lo:atlas});main.addCore(G.map(g=>g.dir),G.map(g=>g.col));
main.tintAt=z=>.10+.44*ss(.5,1.7,z);main.nearAt=z=>1-ss(.45,.75,z);main.tl.fill(0);main.th.fill(-.05);main.h.fill(-.05);view.setSphere(main);
const from=new THREE.Quaternion().setFromUnitVectors(G[2].dir.clone().lerp(G[1].dir,.35).normalize(),new V3(0,0,1));view.Q.copy(from);

/* ---------- where are we ---------- */
let mode='all',lvl=0,cg=-1,cs=-1,inner=null,topic=null,busyFly=null,marks=[],year=2026,news=null,stage=false;
const stack=[],Z=[9,1.13,.345];
const accent=c=>document.documentElement.style.setProperty('--c',c);
function where(){const p=$('#path'),h=$('#title'),s=$('#sub'),b=$('#back');let P=['The Orb'],t='The Orb of Knowledge',d='Spin it, pinch it, tap anything. It never ends.',c='#8fc4ae';
  if(inner){P=['The Orb',...stack.map(x=>x.name)];t=inner.name;P.pop();d=inner.n?`Inside ${inner.name}: ${inner.n} things it leads to`:'Opening it up...';c=inner.color;if(P.length>3)P=[P[0],'...',...P.slice(-2)]}
  else if(lvl===1){t=G[cg].name;d=G[cg].desc;c=G[cg].color}else if(lvl===2){P=['The Orb',G[cg].name];t=S[cs].name;d='';c=G[cg].color}
  p.textContent=lvl||inner?P.join('  /  '):'';h.textContent=t;s.textContent=d;b.hidden=!(lvl||inner);document.body.classList.toggle('root',!lvl&&!inner);document.body.classList.toggle('deep',!!inner);accent(c);view.haloU.c.value.set(c).multiplyScalar(.55);document.title=(lvl||inner?t+' · ':'')+'The Orb of Knowledge';listing()}
function listing(){const n=$('#list');let L=[];if(inner)L=inner.tiles.map(t=>[t.name,()=>openTopic(t)]);else if(lvl===0)L=G.map((g,i)=>[g.name,()=>goGroup(i)]);else if(lvl===1)L=S.filter(s=>s.g===cg).map(s=>[s.name,()=>goSub(s.k)]);else L=T.filter(t=>t.s===cs).map(t=>[t.name,()=>openTopic(t)]);n.replaceChildren(...L.map(([a,f])=>{const b=document.createElement('button');b.textContent=a;b.onclick=f;return b}))}
function hash(h,push=true){if(location.hash===h)return;try{history[push?'pushState':'replaceState'](null,'',h||location.pathname+location.search)}catch(e){}}
function home(push=true){leaveInner();lvl=0;cg=cs=-1;closeSheet();view.flyTo(facing(),9,1);where();hash('',push);say()}
const facing=()=>new V3(0,0,1).applyQuaternion(view.Q.clone().invert());
function goGroup(g,push=true){leaveInner();closeSheet();lvl=1;cg=g;cs=-1;view.flyTo(G[g].dir,Z[1]);where();hash('#'+slug(G[g].name),push);main.rip=null;say({html:`There are 12 groups and 144 topics in <b>${esc(G[g].name)}</b>. Tap a name to go in.`})}
function goSub(k,push=true){leaveInner();closeSheet();lvl=2;cs=k;cg=S[k].g;view.flyTo(S[k].dir,Z[2]);where();hash('#'+slug(G[cg].name)+'/'+slug(S[k].name),push);say({html:esc(S[k].hook)})}
function goTile(i,open=true,push=true){leaveInner();const t=T[i];lvl=2;cs=t.s;cg=t.g;where();if(open)openTopic(t,push);else view.flyTo(main.dirs[i],Z[2])}
function up(){if(stage){shutToy();return}if(topic){closeSheet();if(!inner)view.flyTo(S[cs]?S[cs].dir:facing(),lvl===2?Z[2]:lvl===1?Z[1]:9,.8);return}if(inner){popInner();return}if(lvl===2)goGroup(cg);else home()}
$('#back').onclick=up;
function resettle(){if(inner||topic||mode==='time')return;const z=view.z,d=facing(),i=view.nearest(d);const L=z>1.42?0:z>.66?1:2,g=T[i].g,s=T[i].s;if(L!==lvl||(L&&g!==cg)||(L===2&&s!==cs)){const was=cs;lvl=L;cg=L?g:-1;cs=L===2?s:-1;where();if(L===2&&s!==was)say({html:esc(S[s].hook)});else if(L===0)say()}}

/* ---------- names floating over the tiles ---------- */
const LB=$('#labels'),pool={g:[],s:[],t:[],e:[]},tmp=new V3();
function put(k,n,key,txt,x,y,o,w,sub){let e=pool[k][n];if(!e){e=document.createElement('div');e.className='l '+k;LB.append(e);pool[k][n]=e}
  if(e._k!==key){e._k=key;e.innerHTML=sub?`<b>${esc(txt)}</b><i>${esc(sub)}</i>`:esc(txt)}if(w&&e._w!==w){e._w=w;e.style.width=w+'px'}
  o=o<.02?0:Math.round(o*50)/50;if(e._o!==o){e._o=o;e.style.opacity=o;e.style.visibility=o?'visible':'hidden'}if(o&&k==='g'){if(e._h!==key){e._h=key;e._hw=e.offsetWidth/2}x=clamp(x,e._hw+8,view.W-e._hw-8)}if(o)e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`}
const cut=(k,n)=>{for(let i=n;i<pool[k].length;i++){const e=pool[k][i];if(e._o!==0){e._o=0;e.style.opacity=0;e.style.visibility='hidden'}}};
function labels(){let g=0,s=0,t=0,e=0;const z=view.z,quiet=mode==='play'||mode==='today'||mode==='time'||marks.length;
  if(!inner){const sheetDim=topic?.0:1;
    const wg=ss(1.3,1.55,z)*(quiet?.0:1),ws=ss(.44,.62,z)*(1-ss(1.36,1.6,z))*(mode==='all'||mode==='mine'||mode==='clips'?1:.35),wt=1-ss(.5,.66,z);
    if(wg>.01)for(let i=0;i<12;i++){const p=view.project(G[i].dir,tmp);const o=wg*ss(.3,.58,p.z)*sheetDim;if(o>.02)put('g',g++,i,G[i].name,p.x,p.y,o)}
    if(ws>.01)for(const q of S){const p=view.project(q.dir,tmp);if(p.z<.6)continue;const o=ws*ss(.6,.8,p.z)*(lvl===1&&q.g!==cg?.45:1)*sheetDim;if(o>.02&&p.x>-60&&p.x<view.W+60&&p.y>-40&&p.y<view.H+40)put('s',s++,q.k,q.name,p.x,p.y,o,Math.round(clamp(.29*view.ppr(),64,170)))}
    if(wt>.01){const f=facing(),px=main.r[0]*2*view.ppr(),w=Math.round(clamp(px*.86,54,190));for(let i=0;i<T.length&&t<60;i++){if(main.dirs[i].dot(f)<.93)continue;const p=view.project(main.dirs[i],tmp);if(p.x<-80||p.x>view.W+80||p.y<-60||p.y>view.H+60)continue;const near=T[i].s===cs?1:.72;put('t',t++,i,T[i].name,p.x,p.y+px*.27,wt*near*(topic&&topic.i!==i?.25:1)*clamp(main.lit[i]*1.2,.35,1),w)}}
    const M=mode==='play'&&!topic?T.filter(q=>q.toy&&toyFirst(q)).map(q=>({dir:main.dirs[q.i],txt:toyName(q),k:q.i})):marks;const taken=[];
    if(z>.5||marks.length)for(const m of M){const p=view.project(m.dir,tmp);if(p.z<.3)continue;let y=p.y;if(mode==='play'||mode==='time'){const w=mode==='time'?128:74;if(taken.some(q=>Math.abs(q[0]-p.x)<w&&Math.abs(q[1]-y)<(mode==='time'?25:19)))continue}taken.push([p.x,y]);put('e',e++,m.txt+(m.sub||''),m.txt,clamp(p.x,60,view.W-60),y-16,ss(.3,.5,p.z)*(m.o??1),0,m.sub)}
  }else if(inner.sphere){const q=inner.sphere,px=q.r[0]*1.75*view.ppr(),w=Math.round(clamp(px*.78,60,210));for(let i=0;i<inner.tiles.length;i++){const p=view.project(q.dirs[i],tmp);if(p.z<.2)continue;put('t',t++,'n'+inner.id+i,inner.tiles[i].name,p.x,p.y+px*.27*Math.max(p.z,.4),ss(.25,.55,p.z)*(topic&&topic.title!==inner.tiles[i].title?.3:1)*clamp(q.lit[i],0,1),w)}}
  cut('g',g);cut('s',s);cut('t',t);cut('e',e)}

/* ---------- close-up pictures for the tiles you're near ---------- */
let photoAt=0;const got=new Set(),wait=new Set();
const pic=u=>new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
async function photos(now){if(inner||now-photoAt<260||view.z>.6||view.fly&&view.fly.t<.55)return;photoAt=now;const f=facing(),L=[];for(let i=0;i<T.length;i++){const d=main.dirs[i].dot(f);if(d<.95||got.has(i)&&main.slotOf.has(i)||wait.has(i))continue;const p=view.project(main.dirs[i],tmp);if(p.x>-70&&p.x<view.W+70&&p.y>-70&&p.y<view.H+70)L.push([d,i])}
  for(const[,i]of L.sort((a,b)=>b[0]-a[0]).slice(0,6-wait.size>0?6-wait.size:0)){wait.add(i);(async()=>{try{const t=D.ov[i]||T[i].title,batch=[t,...L.slice(0,40).map(x=>D.ov[x[1]]||T[x[1]].title)];await W.thumbs(batch);const v=W.known(t);if(v&&v.thumb){const im=await pic(v.thumb);if(im){main.photo(view.R,i,im);got.add(i)}else got.add(i)}else got.add(i)}catch(e){}wait.delete(i)})()}}

/* ---------- tapping ---------- */
view.on.touch=()=>{ticker=performance.now()+14000};view.on.drag=()=>{resettle()};
view.on.tap=(x,y)=>{const d=view.pick(x,y);if(!d){if(topic)up();return}
  if(inner){if(!inner.sphere)return;const i=view.nearest(d);if(inner.tiles[i])openTopic(inner.tiles[i]);return}
  let i=view.nearest(d);
  if(mode==='play'||mode==='today'||marks.some(m=>m.act)){let b=1e9,h=null;const M=mode==='play'?T.filter(q=>q.toy).map(q=>({dir:main.dirs[q.i],act:()=>play(q)})):marks.filter(m=>m.act);for(const m of M){const p=view.project(m.dir,tmp);if(p.z<.2)continue;const r=Math.min(Math.hypot(p.x-x,p.y-y),Math.hypot(p.x-x,p.y-16-y));if(r<b){b=r;h=m}}if(h&&b<46){h.act();return}}
  if(topic){openTopic(T[i]);return}
  main.ripple(i,view.z>1.3?.055:view.z>.6?.03:.012);
  if(view.z>1.42)goGroup(T[i].g);else if(view.z>.66)goSub(T[i].s);else openTopic(T[i])};
addEventListener('keydown',e=>{if(e.key==='Escape')up();if(e.target.matches('input'))return;const r={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];if(r&&!topic&&!stage){view.fly=null;view.vel.set(r[1]*.012,r[0]*.012,0);view.idle=0;setTimeout(resettle,700)}if(e.key==='+'||e.key==='=')view.zoomTo(view.z*.7);if(e.key==='-')view.zoomTo(view.z*1.4)});

/* ---------- the line along the bottom: links you'd never have guessed ---------- */
let ticker=performance.now()+5200,tick0=0;const queue=shuffle([...threads.map(t=>({t})),...S.map(s=>({s})),...shuffle([...wow.keys()]).slice(0,120).map(w=>({w}))]).sort((a,b)=>(b.t?1:0)*Math.random()-(a.t?1:0)*Math.random());let qi=0;
const sayEl=$('#say');
let sayKey='',sayAt=0;
function say(o){if(!o){o={html:'Every tile is a real topic. There are 1,728 on the outside, and every one opens up into more.'}}const key=(o.tag||'')+o.html,quick=performance.now()-sayAt<700;sayEl.onclick=o.act||null;if(key===sayKey)return;sayKey=key;sayAt=performance.now();sayEl.classList.remove('in');if(!quick)void sayEl.offsetWidth;sayEl.innerHTML=(o.tag?`<small>${esc(o.tag)}</small>`:'')+`<span>${o.html}</span>`+(o.act?svg('go'):'');if(!quick)sayEl.classList.add('in');sayEl.disabled=!o.act}
function nextFact(){if(mode!=='all'||lvl||inner||topic||stage)return;view.clearArcs();marks=[];const q=queue[qi++%queue.length];if(q.w!==undefined){const t=T[q.w];say({tag:t.name,html:esc(wow.get(q.w)),act:()=>goTile(q.w)});view.flyTo(main.dirs[q.w],9,calm?.01:2.6);main.ripple(q.w,.05);main.pul[q.w]=1.4;marks=[{dir:main.dirs[q.w],txt:t.name,act:()=>{marks=[];goTile(q.w)}}];return}if(q.s){say({tag:q.s.name,html:esc(q.s.hook),act:()=>goSub(q.s.k)});const i=T.findIndex(t=>t.s===q.s.k);view.flyTo(q.s.dir,9,calm?.01:2.6);main.ripple(i,.05);return}
  const{a,b,why}=q.t,A=main.dirs[a],B=main.dirs[b],m=A.clone().add(B);if(m.lengthSq()<.2)m.copy(A);view.flyTo(m.normalize(),9,calm?.01:2.6);setTimeout(()=>{if(mode!=='all'||lvl||inner||topic)return;view.arc(A,B,G[T[a].g].color);main.pul[a]=1;setTimeout(()=>main.pul[b]=1,900);marks=[a,b].map(i=>({dir:main.dirs[i],txt:T[i].name,act:()=>{marks=[];view.clearArcs();goTile(i)}}));},calm?0:1300);
  say({tag:`${T[a].name} to ${T[b].name}`,html:esc(why),act:()=>{marks=[];view.clearArcs();goTile(a)}})}

/* ---------- what's lit up ---------- */
const toyId=t=>t.toy.split(':')[0]==='m'?t.toy:t.toy,firstToy=new Map();for(const t of T)if(t.toy&&!firstToy.has(t.toy))firstToy.set(t.toy,t);const toyFirst=t=>firstToy.get(t.toy)===t,toyName=t=>(TOYS[t.toy]||{}).name||t.name;
function setMode(m,o={}){mode=m;marks=[];view.clearArcs();document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));$('#time').hidden=m!=='time';lay();stopTime();document.body.dataset.mode=m;if(m!=='all'||o.home){if(inner)leaveInner();closeSheet();lvl=0;cg=cs=-1;where();hash('',false);view.flyTo(facing(),9,.9)}const f=facing();ticker=performance.now()+6000;
  if(m==='all'){main.set(()=>({lit:1}),f);say()}
  if(m==='play'){main.set(i=>T[i].toy?{lit:1.25,h:.045,beat:1}:{lit:.16,h:0},f);say({html:`<b>${firstToy.size} things to play with.</b> Spin the orb and tap a glowing tile, or tap here for the list.`,act:playList})}
  if(m==='clips'){main.set(i=>clips.has(i)?{lit:1.05,h:.028}:{lit:.10,h:0},f);say({html:`<b>${clips.size} topics with video.</b> Tap a lit patch to get closer, or tap here for a random clip.`,act:()=>{const c=[...clips].filter(i=>!seen.has(T[i].title)),i=c[Math.random()*c.length|0]??[...clips][0];goTile(i)}})}
  if(m==='mine'){const n=seenTiles();main.set(i=>seen.has(T[i].title)?{lit:1.25,h:.03}:{lit:.07,h:0},f);say(n?{html:`<b>You've lit up ${n} of 1,728.</b> Everything still dark is something you haven't looked at yet.`,act:mineList}:{html:`<b>It's all dark so far.</b> Every topic you open lights up its tile for good.`})}
  if(m==='time'){year=2026;$('#yr').value=1000;timeSet(1)}
  if(m==='today')today()}
document.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>{setMode(mode===b.dataset.m&&b.dataset.m!=='all'?'all':b.dataset.m,{home:1});b.scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'})});
$('#lucky').onclick=()=>{const dark=T.filter(t=>!seen.has(t.title)),t=dark[Math.random()*dark.length|0]||T[Math.random()*T.length|0];if(mode!=='all'&&mode!=='mine')setMode('all');say({html:'Dropping you somewhere dark...'});goTile(t.i)};

const rowOf=(t,sub,act)=>{const k=W.known(D.ov[t.i]||t.title)||{},b=el(`<button class="row">${k.thumb?`<img src="${esc(k.thumb)}" alt="" loading="lazy">`:'<i class="ph"></i>'}<span><b>${esc(sub?toyName(t):t.name)}</b>${esc(sub||k.desc||'')}<small style="--k:${G[t.g].color}">${esc(S[t.s].name)}</small></span></button>`);b.onclick=act;return b};
async function listSheet(small,h,items,sub,act){openSheet(`<p class="path">${small}</p><h2>${h}</h2><div class="rows top"></div>`);const my=++job,b=SB.querySelector('.rows'),fill=()=>b.replaceChildren(...items.map(t=>rowOf(t,sub&&sub(t),()=>act(t))));fill();await W.thumbs(items.map(t=>D.ov[t.i]||t.title)).catch(()=>{});if(my===job)fill()}
const playList=()=>listSheet('Hands-on','Things to play with',[...firstToy.values()],t=>(TOYS[t.toy]||{}).how||'',t=>play(t)),mineList=()=>listSheet('My orb',"What you've lit up",T.filter(t=>seen.has(t.title)).reverse().slice(0,300),null,t=>openTopic(t));

/* time slider */
const TK=[[0,-10000],[.09,-3000],[.22,-500],[.32,500],[.42,1200],[.52,1500],[.63,1700],[.74,1850],[.87,1950],[1,2026]],yearAt=s=>{for(let i=1;i<TK.length;i++)if(s<=TK[i][0]){const a=TK[i-1],b=TK[i];return Math.round(a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0]))}return 2026},ytxt=y=>y<0?`${-y} BC`:y<1000?`AD ${y}`:String(y);
const dated=T.filter(t=>t.year!==null).sort((a,b)=>a.year-b.year);let tplay=0,lastLit=-1;
function timeSet(s,anim){const y=yearAt(s),was=year;year=y;$('#year').textContent=ytxt(y);let n=0;const A=[];for(const t of T){const on=t.year===null||t.year<=y;if(on)n++;const w=main.tl[t.i]>.5;if(on&&!w&&mode==='time'){main.pul[t.i]=1;A.push(t)}main.tl[t.i]=on?1:.03;main.th[t.i]=on?.014:-.02;main.beat[t.i]=0;main.wait[t.i]=0}
  $('#yn').textContent=y>=2026?'Everything, as of today. Drag back in time.':`${n.toLocaleString('en-AU')} of 1,728 things on the orb`;const near=dated.filter(t=>t.year<=y&&t.year>y-(y<0?700:y<1500?120:y<1850?30:6)).slice(-40);
  if(y<2026){const vis=near.filter(t=>view.project(main.dirs[t.i],tmp).z>.45).slice(-4);marks=vis.map(t=>({dir:main.dirs[t.i],txt:t.name,sub:ytxt(t.year),act:()=>{stopTime();setMode('all');goTile(t.i)}}));const l=near[near.length-1];if(l)say({tag:ytxt(l.year),html:`Just arrived: <b>${esc(near.slice(-3).reverse().map(t=>t.name).join(', '))}</b>`,act:()=>{stopTime();setMode('all');goTile(l.i)}})}
  else{marks=[];say({html:'Drag the years back and watch what people knew disappear.'})}}
$('#yr').oninput=e=>{stopTime();timeSet(e.target.value/1000)};
function stopTime(){tplay=0;$('#yplay').innerHTML=svg('play');$('#yplay').setAttribute('aria-label','Play through history')}
$('#yplay').onclick=()=>{if(tplay){stopTime();return}if($('#yr').value>990)$('#yr').value=0;tplay=1;$('#yplay').innerHTML=svg('pause');$('#yplay').setAttribute('aria-label','Pause');view.idle=9};

/* today */
const KW=[[/earthquake|tsunami|landslide/i,'Quakes and giant waves'],[/volcan|erupt/i,'Volcanoes'],[/cyclone|hurricane|typhoon|storm|flood|tornado|heat ?wave|blizzard|monsoon/i,'Wild weather'],[/spacecraft|rocket|astronaut|orbit|lunar|\bmoon\b|\bmars\b|nasa|space (station|probe|agency)/i,'Robots in space'],[/\bpope\b|cardinal|bishop|church|mosque|imam|rabbi/i,'Religions'],[/footbal|cricket|championship|\bcup\b|olympi|tournament|grand prix|league|athlet|tennis|boxer|racing|world series|medal|rugby|baseball|basketball/i,'Sport'],[/\bfilm|actor|actress|television|filmmaker/i,'Film and TV'],[/singer|musician|composer|\bband\b|album|rapper|song|eurovision/i,'Music'],[/novel|writer|poet|author|booker|literature/i,'Writers and words'],[/painter|sculptor|artist|museum/i,'Artists'],[/architect|\bbridge|skyscraper/i,'Big builds'],[/virus|outbreak|epidemic|vaccine|disease|cholera|ebola/i,'Germs and defences'],[/\bwar\b|military|missile|army|ceasefire|offensive|bomb|troops|airstrike|militant|insurg/i,'War'],[/election|president|prime minister|parliament|government|coup|politic|\bking\b|\bqueen\b|referendum|chancellor/i,'Power'],[/court|convict|murder|shooting|police|sentenced|arrest|trial|prison/i,'Law and crime'],[/\bfire\b|crash|collision|derail|sank|capsiz|explosion|collapse|killing at least/i,'Disasters'],[/nobel|physic|chemist|scientist/i,'Atoms and smaller'],[/artificial intelligence|software|computer|robot/i,'AI and robots'],[/species|fossil|dinosaur/i,'Lost beasts'],[/animal|bird|whale/i,'Mammals'],[/econom|bank|trade|market|company/i,'Money']];
export const homeOf=(title,txt='')=>{const t=byTitle.get(title);if(t)return t.i;let k=S.findIndex(s=>s.name==='Media');for(const[r,n]of KW)if(r.test(txt)){k=S.findIndex(s=>s.name===n);break}let h=0;for(const c of title)h=(h*31+c.charCodeAt(0))>>>0;return k*12+h%12};
async function today(){say({html:"Fetching today's news..."});main.set(()=>({lit:.13,h:0}),facing());if(!news)news=await W.today().catch(()=>null);if(mode!=='today')return;if(!news){say({html:"Couldn't reach the news just now. Try again in a minute."});return}
  const items=news.news.map(n=>{const m=n.links.find(l=>l.title===n.main)||n.links[0]||{title:n.main||''};return{...n,title:m.title,thumb:m.thumb||(n.links.find(l=>l.thumb)||{}).thumb,i:homeOf(m.title,n.txt+' '+(m.desc||''))}});
  const used=new Set();for(const x of items){while(used.has(x.i))x.i=Math.floor(x.i/12)*12+(x.i+1)%12;used.add(x.i)}
  main.set(i=>used.has(i)?{lit:1.35,h:.07,beat:1}:{lit:.13,h:0},facing());marks=items.map(x=>({dir:main.dirs[x.i],txt:x.title,act:()=>openTopic({title:x.title,name:x.title,i:byTitle.has(x.title)?x.i:undefined,at:x.i,news:x.txt})}));
  for(const x of items)(async()=>{if(x.thumb){const im=await pic(x.thumb);if(im)main.photo(view.R,x.i,im)}})();
  say({tag:'In the news',html:esc(items[0].txt),act:()=>todaySheet(items)});todaySheet(items)}
function todaySheet(items){const d=new Date().toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long'});openSheet(`<p class="path">${esc(d)}</p><h2>Today on the orb</h2>
  <h3>In the news</h3><div class="rows">${items.map((x,n)=>`<button class="row" data-n="${n}">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:'<i class="ph"></i>'}<span>${esc(x.txt)}<small style="--k:${G[T[x.i].g].color}">${esc(S[T[x.i].s].name)}</small></span></button>`).join('')}</div>
  ${news.pic&&news.pic.src?`<h3>Picture of the day</h3><figure class="pod"><img src="${esc(news.pic.src)}" alt="${esc(news.pic.cap)}" loading="lazy"><figcaption>${esc(news.pic.cap)}<cite>${esc([news.pic.by,news.pic.lic].filter(Boolean).join(', '))}</cite></figcaption></figure>`:''}
  ${news.dyk.length?`<h3>Did you know</h3><ul class="dyk">${news.dyk.map((x,n)=>`<li><button data-k="${n}">${esc(x.txt)}</button></li>`).join('')}</ul>`:''}
  <h3>On this day</h3><div class="rows">${news.otd.map((x,n)=>`<button class="row y" data-o="${n}"><b>${esc(x.year)}</b><span>${esc(x.txt)}</span></button>`).join('')}</div><p class="src">Headlines, facts and dates from Wikipedia's front page, CC BY-SA.</p>`);
  const B=$('#sheet .in');B.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const x=items[b.dataset.n];openTopic({title:x.title,name:x.title,at:x.i,i:byTitle.has(x.title)?x.i:undefined,news:x.txt})});B.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const l=news.otd[b.dataset.o].links[0];if(l)openTopic({title:l.title,name:l.title,at:homeOf(l.title,news.otd[b.dataset.o].txt+' '+l.desc)})});B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const m=news.dyk[b.dataset.k].main;if(m)openTopic({title:m,name:m,at:homeOf(m,news.dyk[b.dataset.k].txt)})})}

// longer articles are nearly always the more interesting door
const rich=x=>Math.log(Math.min((W.known(x)||{}).len||2500,45000)),DULL=/^(Order|Species|Genus|Family|Kingdom|Class|Phylum|Taxon|Clade|Type species|Common name|Binomial nomenclature|.* \((biology|taxonomy|unit)\)|Kilogram|Metre|Tonne|Hectare|Celsius|Fahrenheit|Greek|French|German|English|Italian|Spanish|.* language|Noun|Etymology|Encyclop.*|The Guardian|The New York Times|BBC.*|Time \(magazine\))$/i;

/* ---------- the page that slides up ---------- */
const sheet=$('#sheet'),SB=$('#sheet .in');let job=0;
const wide=()=>innerWidth>=900;
function openSheet(h){SB.innerHTML=h;SB.scrollTop=0;sheet.classList.add('on');sheet.removeAttribute('inert');document.body.classList.add('read');lay();topic=topic||{}}
function lay(){const o=sheet.classList.contains('on');view.oxt=o&&wide()?-(Math.min(480,innerWidth*.4))/2:0;view.oyt=o&&!wide()?-innerHeight*.285:0;if(!o&&!wide())view.oyt=-innerHeight*(mode==='time'?.075:.012);if(!o&&wide())view.oyt=-innerHeight*(mode==='time'?.10:.035)}
function closeSheet(){hush();job++;if(!sheet.classList.contains('on')){topic=null;return}sheet.classList.remove('on','full');sheet.setAttribute('inert','');document.body.classList.remove('read');topic=null;main.select(-1);if(inner&&inner.sphere)inner.sphere.select(-1);if(mode!=='today')marks=[];view.clearArcs();lay();if(mode==='mine')setTimeout(()=>mode==='mine'&&setMode('mine'),50);const h=location.hash;if(h.startsWith('#t/'))hash(inner?'#in/'+enc(inner.title):lvl===2?'#'+slug(G[cg].name)+'/'+slug(S[cs].name):lvl===1?'#'+slug(G[cg].name):'',false);SB.querySelectorAll('video').forEach(v=>v.pause())}
$('#sheet .x').onclick=()=>up();
{let y0=null,h=0;const g=$('#sheet .grab');g.addEventListener('pointerdown',e=>{y0=e.clientY;h=0;g.setPointerCapture(e.pointerId);sheet.style.transition='none'});g.addEventListener('pointermove',e=>{if(y0===null)return;h=e.clientY-y0;sheet.style.transform=`translateY(${Math.max(h,sheet.classList.contains('full')?0:-innerHeight*.3)}px)`});const e=()=>{if(y0===null)return;y0=null;sheet.style.transition='';sheet.style.transform='';if(h>90){if(sheet.classList.contains('full'))sheet.classList.remove('full');else up()}else if(h<-40)sheet.classList.add('full');else if(Math.abs(h)<5)sheet.classList.toggle('full')};g.addEventListener('pointerup',e);g.addEventListener('pointercancel',e)}
SB.addEventListener('scroll',()=>{if(SB.scrollTop>70&&!wide())sheet.classList.add('full')},{passive:true});
const enc=t=>encodeURIComponent(t.replace(/ /g,'_')),dec=t=>{try{return decodeURIComponent(t).replace(/_/g,' ')}catch(e){return t}};
let voice=null;function hush(){try{speechSynthesis.cancel()}catch(e){}voice=null}
async function openTopic(t,push=true){
  const my=++job;hush();const tile=t.i!==undefined?T[t.i]:byTitle.get(t.title),i=tile?tile.i:undefined,home=i??t.at,g=home!==undefined?T[home].g:inner?inner.g:3,col=G[g].color;t={...t,i};topic=t;hash('#t/'+enc(t.title),push);
  if(!inner){if(home!==undefined){lvl=2;cg=T[home].g;cs=T[home].s;where();say({html:esc(S[cs].hook)});main.select(home);main.ripple(home,.02);view.clearArcs();view.oyt=wide()?0:-innerHeight*.285;view.flyTo(main.dirs[home],.5,1.15)}}else if(inner.sphere){const k=inner.tiles.findIndex(x=>x.title===t.title);inner.sphere.select(k);if(k>=0)view.flyTo(inner.sphere.dirs[k],1.35,.8)}
  accent(col);if(mode==='all')marks=[];
  const kn=W.known(t.title)||{},path=home!==undefined?`${G[g].name}  /  ${S[T[home].s].name}`:'Beyond the edge of the orb';
  document.title=t.name+' · The Orb of Knowledge';openSheet(`<div class="gal"><div class="sl wait">${kn.thumb?`<img src="${esc(kn.thumb)}" alt="" class="blur">`:''}</div></div><p class="path">${esc(path)}</p><h2>${esc(t.name)}</h2><p class="desc">${esc(kn.desc||'')}</p>${i!==undefined&&wow.has(i)?`<p class="wow">${esc(wow.get(i))}</p>`:''}${t.news?`<p class="newsline"><b>In the news</b> ${esc(t.news)}</p>`:''}<div class="acts"></div><div class="txt"><p class="sk"></p><p class="sk"></p><p class="sk s"></p></div><div class="more"></div>`);topic=t;
  const acts=SB.querySelector('.acts'),txt=SB.querySelector('.txt'),more=SB.querySelector('.more'),gal=SB.querySelector('.gal');
  if(tile&&tile.toy){const b=el(`<button class="play">${svg('play')}<span>${esc((TOYS[tile.toy]||{}).cta||'Play with it')}</span></button>`);b.onclick=()=>play(tile);acts.append(b)}
  const ins=el(`<button class="inside"><i></i><span>Go inside</span></button>`);ins.onclick=()=>goInside(t,g);acts.append(ins);
  const media=W.media(t.title).catch(()=>[]);let a;try{a=await W.article(t.title)}catch(e){if(my!==job)return;txt.innerHTML='<p>Couldn\'t reach Wikipedia just now. Check your connection and tap the tile again.</p>';gal.remove();return}
  if(my!==job)return;if(!a){txt.innerHTML='<p>There\'s no page for this one yet.</p>';gal.remove();return}
  see(tile?tile.title:t.title);if(mode==='mine'&&i!==undefined){main.tl[i]=1.25;main.th[i]=.03}
  if(a.desc)SB.querySelector('.desc').textContent=a.desc.charAt(0).toUpperCase()+a.desc.slice(1);
  const S1=W.sentences(a.intro),cutAt=S1.length>3?(S1[0]+S1[1]).length>330?2:3:S1.length,first=S1.slice(0,cutAt).join(' ')||a.intro,rest=S1.slice(cutAt).join(' ');
  txt.innerHTML=(tile&&tile.year!==null?`<p class="since">On the orb since <b>${ytxt(tile.year)}</b></p>`:'')+`<p>${esc(first)}</p>`+(rest?`<button class="rd">Read more</button><p class="rest" hidden>${esc(rest)}</p>`:'');const rd=txt.querySelector('.rd');if(rd)rd.onclick=()=>{rd.nextSibling.hidden=false;rd.remove()};
  if('speechSynthesis'in window){const b=el(`<button class="ear" aria-label="Read it to me">${svg('ear')}</button>`);b.onclick=()=>{if(voice){hush();b.innerHTML=svg('ear');return}voice=new SpeechSynthesisUtterance(t.name+'. '+first+' '+rest);voice.lang='en-AU';voice.rate=1;voice.onend=()=>{voice=null;b.innerHTML=svg('ear')};speechSynthesis.speak(voice);b.innerHTML=svg('stop')};acts.append(b)}
  gallery(gal,await media,a,t,my);if(my!==job)return;
  const cur=i!==undefined?threadOf(i):[];const box=el('<div></div>');more.append(box);
  const[full,sim,lk,all]=await Promise.all([W.full(t.title).catch(()=>''),W.similar(t.title,14).catch(()=>[]),W.links(t.title).catch(()=>[]),W.allLinks(t.title).catch(()=>[])]);if(my!==job)return;
  const strike=W.striking(full,a.title,first+' '+rest,3);
  // threads: other tiles on the orb that this page mentions, with the sentence that explains why
  const sen=W.sentences(full),A=new Set(all),th=[],hit=new Set(cur.map(c=>c.to));for(const c of cur)th.push({to:c.to,why:c.why,own:1});
  const cand=T.filter(q=>q.i!==i&&!hit.has(q.i)&&q.g!==g&&A.has(q.title)&&q.name.length>3);const sc=[];for(const q of cand){const n=q.name.toLowerCase().replace(/^(the|a) /,''),re=new RegExp('\\b'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(s|es)?\\b','i');const s=sen.find(x=>re.test(x)&&!W.TOUCHY.test(x)&&x.length<240&&x.length>45&&!/^(He|She|They|It|This|These|His|Her|Their|Its)\b/.test(x))||sen.find(x=>re.test(x)&&!W.TOUCHY.test(x)&&x.length<250);if(s)sc.push({to:q.i,why:W.plain(s),v:(q.name.length>5?1:0)+Math.random()+(/\b(because|named|inspired|first|led to|used|caused|origin|believed)\b/i.test(s)?1.2:0)})}
  sc.sort((x,y)=>y.v-x.v);const gg=new Set();for(const x of sc){if(th.length>=6)break;const k=T[x.to].g;if([...gg].filter(q=>q===k).length)continue;gg.add(k);th.push(x)}for(const x of sc){if(th.length>=5)break;if(!th.includes(x))th.push(x)}
  await W.thumbs([...lk.slice(0,24),...th.map(x=>D.ov[x.to]||T[x.to].title)]).catch(()=>{});if(my!==job)return;
  const ok=x=>{const k=W.known(x);return k&&k.thumb&&!k.missing},nl=t.name.toLowerCase(),best=(L,w)=>L.filter(ok).map((x,n)=>[rich(x)-n*w-(DULL.test(x)?3:0)-(x.toLowerCase().includes(nl)?.5:0),x]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]);const D1=best(lk.slice(0,24),.07)[0]||lk[0],D2=best(sim.filter(x=>x!==D1&&x!==t.title),.24)[0]||sim[0],D3=th[0]||await(async()=>{for(const via of[D1,D2]){if(!via)continue;const B=new Set(await W.allLinks(via).catch(()=>[])),q=T.filter(q=>q.g!==g&&q.i!==i&&B.has(q.title)&&!seen.has(q.title));if(q.length){const r=q[Math.random()*q.length|0];await W.thumbs([D.ov[r.i]||r.title]).catch(()=>{});return{to:r.i,why:`Two steps away, by way of ${via}.`}}}const q=T.filter(q=>q.g!==g&&!seen.has(q.title)),r=q[Math.random()*q.length|0];return r&&{to:r.i,why:'No link at all. You just might like it.'}})();if(my!==job)return;
  const card=(lab,title,name,why,key,c)=>{const k=W.known(key||title)||{};return`<button class="door" data-t="${esc(title)}" data-n="${esc(name)}" style="--k:${c||col}">${k.thumb?`<img src="${esc(k.thumb)}" alt="" loading="lazy">`:'<i class="ph"></i>'}<span><small>${lab}</small><b>${esc(name)}</b><em>${esc(why||k.desc||'')}</em></span></button>`};
  box.innerHTML=(strike.length?`<h3>Worth knowing</h3><ul class="facts">${strike.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:'')+`<h3>Three doors out</h3><div class="doors">${D1?card('Closer in',D1,D1):''}${D2?card('Sideways',D2,D2):''}${D3?card('Out of nowhere',T[D3.to].title,T[D3.to].name,D3.why,D.ov[D3.to],G[T[D3.to].g].color):''}</div>`+(th.length>1?`<h3>Threads across the orb</h3><div class="ths">${th.slice(D3===th[0]?1:0).map(x=>`<button class="th" data-i="${x.to}" style="--k:${G[T[x.to].g].color}"><b>${esc(T[x.to].name)}</b><span>${esc(x.why)}</span></button>`).join('')}</div>`:'')+`<button class="inside big"><i></i><span>Go inside ${esc(t.name)}</span></button><p class="src">Words and pictures from Wikipedia and Wikimedia Commons, CC BY-SA unless a picture says otherwise. <a href="${W.wikiUrl(a.title)}" target="_blank" rel="noopener">Read the full article</a></p>`;
  box.querySelectorAll('.door').forEach(b=>b.onclick=()=>jump(b.dataset.t,b.dataset.n));box.querySelectorAll('.th').forEach(b=>b.onclick=()=>goTile(+b.dataset.i));box.querySelector('.inside').onclick=()=>goInside(t,g);
  if(!inner&&home!==undefined&&!view.fly)threadsOut(home,th);else if(!inner&&home!==undefined)setTimeout(()=>my===job&&threadsOut(home,th),900)}
function threadsOut(i,th){view.clearArcs();th.slice(0,6).forEach((x,n)=>view.arc(main.dirs[i],main.dirs[x.to],G[T[x.to].g].color,n*.18));if(th.length)view.zoomTo(1.02)}
function jump(title,name){const t=byTitle.get(title);if(t&&!inner)goTile(t.i);else openTopic({title,name,at:t?t.i:homeOf(title,((W.known(title)||{}).desc||''))})}

/* pictures and clips */
async function gallery(box,M,a,t,my){let L=[];const lead=M.find(m=>m.lead)||(a.file&&M.find(m=>m.f===a.file.replace(/_/g,' ')));const vids=M.filter(m=>m.t==='v'),im=M.filter(m=>m.t==='i'&&m!==lead&&!/\.svg$/i.test(m.f)),sv=M.filter(m=>m.t==='i'&&m!==lead&&/\.svg$/i.test(m.f));
  if(lead)L.push(lead);else if(a.lead)L.push({t:'i',f:(a.file||'').replace(/_/g,' '),cap:'',src:a.lead,big:a.lead});{const c=im.filter(m=>m.cap),n=im.filter(m=>!m.cap);im.length=0;im.push(...c,...(c.length>3?[]:n.slice(0,5-c.length)))}if(mode==='clips')L=[...vids.slice(0,3),...L];else L.push(...vids.slice(0,3));L.push(...im.slice(0,10));if(L.length<5)L.push(...sv.slice(0,4));
  if(!L.length&&t.i!==undefined&&D.ov[t.i]){await W.thumbs([D.ov[t.i]]).catch(()=>{});const k=W.known(D.ov[t.i]);if(k&&k.thumb)L.push({t:'i',f:'',cap:k.title,src:k.thumb.replace(/\/330px-/,'/960px-'),big:k.thumb})}
  if(my!==job)return;if(!L.length){box.remove();return}
  box.innerHTML=`<div class="track">${L.map((m,n)=>`<figure class="sl ${m.t}" data-n="${n}">${m.t==='i'?`<img src="${esc(m.src)}" srcset="${esc(m.src)} 1x, ${esc(m.big)} 2x" alt="${esc(m.cap||t.name)}" ${n?'loading="lazy"':''}>`:`<button class="vid" aria-label="Play the clip">${svg('play')}<em>Clip</em></button>`}<figcaption><span>${esc(m.cap)}</span><cite></cite></figcaption></figure>`).join('')}</div>${L.length>1?`<div class="dots">${L.map((m,n)=>`<i class="${m.t}${n?'':' on'}"></i>`).join('')}</div>`:''}`;
  const tr=box.querySelector('.track'),dots=[...box.querySelectorAll('.dots i')];tr.addEventListener('scroll',()=>{const n=Math.round(tr.scrollLeft/tr.clientWidth);dots.forEach((d,k)=>d.classList.toggle('on',k===n))},{passive:true});
  tr.querySelectorAll('img').forEach(im=>{im.onerror=()=>im.closest('.sl').remove();im.onclick=()=>big(im,L[im.closest('.sl').dataset.n])});
  const F=await W.files(L.map(m=>m.f).filter(Boolean)).catch(()=>({}));if(my!==job)return;L.forEach((m,n)=>{const f=F[m.f],s=tr.querySelector(`[data-n="${n}"]`);if(!f||!s)return;if(!m.cap&&f.desc)s.querySelector('figcaption span').textContent=f.desc;s.querySelector('cite').innerHTML=`<a href="${esc(f.page)}" target="_blank" rel="noopener">${esc([f.by||'Wikimedia Commons',f.lic].filter(Boolean).join(', '))}</a>`;
    if(m.t==='v'){const b=s.querySelector('.vid');if(f.poster)b.style.backgroundImage=`url("${f.poster.replace(/"/g,'')}")`;b.onclick=()=>{hush();const v=document.createElement('video');v.controls=true;v.playsInline=true;v.autoplay=true;v.poster=f.poster||'';const srcs=[...f.src.filter(d=>/webm/.test(d.type)).sort((x,y)=>Math.abs(x.width-854)-Math.abs(y.width-854)).slice(0,2),...f.src.filter(d=>/mp4|quicktime/.test(d.type)).sort((x,y)=>y.width-x.width).slice(0,2)];for(const d of srcs){const o=document.createElement('source');o.src=d.src;o.type=d.type;v.append(o)}const o=document.createElement('source');o.src=f.url;v.append(o);b.replaceWith(v);v.play().catch(()=>{})}}})}
function big(im,m){const o=el(`<div class="big" role="dialog" aria-label="Picture"><img src="${esc(m.big||m.src)}" alt="${esc(m.cap)}"><p>${esc(m.cap)}</p></div>`);o.onclick=()=>o.remove();document.body.append(o)}

/* ---------- going inside a topic: a new orb made of everything it leads to ---------- */
let innerId=0;
function leaveInner(){if(!inner&&!stack.length)return;for(const x of stack)x.sphere&&x.sphere.dispose();stack.length=0;inner=null;view.setSphere(main);view.arcs.clear();view.spin=1}
async function goInside(t,g){const id=++innerId,col=G[g].color;closeSheet();if(stack.length===0)stack.base={Q:view.Q.clone(),D:view.D,lvl,cg,cs};const me={id,title:t.title,name:t.name,g,color:col,tiles:[],sphere:null,n:0};stack.push(me);inner=me;hash('#in/'+enc(t.title));where();say({html:`Opening up <b>${esc(t.name)}</b>...`});document.body.classList.add('dive');view.Dt=1.05;
  let L=[];try{const[a,b]=await Promise.all([W.links(t.title),W.similar(t.title,18)]);const m=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])m.push(a[i]);if(i%3===1&&b[i/3|0])m.push(b[i/3|0])}L=[...new Set(m)].slice(0,100);await W.thumbs(L);const nn=L.map((x,n)=>[rich(x)-n*.014-(DULL.test(x)?4:0),x,n]).sort((a,b)=>b[0]-a[0]).filter(q=>(W.known(q[1])||{}).thumb).slice(0,40).sort((a,b)=>a[2]-b[2]).map(q=>q[1]);if(nn.length>=12)L=nn}catch(e){}
  if(inner!==me)return;document.body.classList.remove('dive');const have=new Set(),pick=[];const add=x=>{const k=W.known(x);if(!k||k.missing||have.has(k.title)||k.title===t.title)return;have.add(k.title);pick.push({title:k.title,name:k.title.replace(/ \([^)]*\)$/,''),desc:k.desc,thumb:k.thumb,at:homeOf(k.title,k.desc)})};for(const x of L)if((W.known(x)||{}).thumb)add(x);if(pick.length<12)for(const x of L)add(x);
  if(pick.length<4){popInner();say({html:`There's not enough linked from <b>${esc(t.name)}</b> to open it up.`});return}
  const n=pick.length>=30?32:12;while(pick.length<n)pick.push(pick[pick.length%Math.max(1,pick.length-1)]);me.tiles=pick.slice(0,n);me.n=new Set(me.tiles.map(x=>x.title)).size;
  const sp=new TileSphere(readGeo(n===32?g32:g12),me.tiles.map(x=>byTitle.has(x.title)?G[byTitle.get(x.title).g].col.clone():G[g].col.clone().offsetHSL((Math.random()-.5)*.05,0,(Math.random()-.5)*.08)),{bevel:.95});sp.addCore([G[g].dir],[G[g].col]);sp.tintAt=()=>.06;sp.nearAt=()=>1;sp.tl.fill(1);sp.th.fill(.02);sp.h.fill(-.4);sp.lit.fill(0);for(let i=0;i<n;i++)sp.wait[i]=.1+i*.028;me.sphere=sp;view.setSphere(sp);view.D=view.farD()*1.9;view.Dt=view.farD();view.fly=null;view.vel.set(.0,2.2,0);view.idle=0;where();say({html:`<b>${me.n} things</b> connected to ${esc(t.name)}. Every one of these opens up too.`});
  me.tiles.forEach(async(x,i)=>{if(!x.thumb)return;const im=await pic(x.thumb);if(im&&inner&&me.sphere)me.sphere.photo(view.R,i,im)})}
function popInner(){const x=stack.pop();if(x&&x.sphere){view.scene.remove(x.sphere.group);setTimeout(()=>x.sphere.dispose(),50)}document.body.classList.remove('dive');inner=stack[stack.length-1]||null;if(inner&&inner.sphere){view.setSphere(inner.sphere);view.D=1.3;view.Dt=view.farD();where();hash('#in/'+enc(inner.title));say({html:`Back inside <b>${esc(inner.name)}</b>.`})}
  else{const b=stack.base||{lvl:0,cg:-1,cs:-1};inner=null;stack.length=0;view.setSphere(main);view.arcs.clear();({lvl,cg,cs}=b);if(b.Q)view.Q.copy(b.Q);view.D=1.25;view.Dt=lvl===2?view.distFor(Z[2]):lvl===1?view.distFor(Z[1]):view.farD();where();hash(lvl===2?'#'+slug(G[cg].name)+'/'+slug(S[cs].name):lvl===1?'#'+slug(G[cg].name):'');say(lvl===2?{html:esc(S[cs].hook)}:undefined)}}

/* ---------- playing with things ---------- */
function play(t){stage=true;document.body.classList.add('playing');hush();const s=$('#stage');s.hidden=false;const o=TOYS[t.toy]||{};s.style.setProperty('--c',G[t.g].color);$('#stage h2').textContent=o.name||t.name;$('#stage .how').textContent=o.how||'';see(t.title);openToy(t.toy,$('#stage .toy'),$('#stage .ctl'),$('#stage .note'));$('#stage .read').onclick=()=>{shutToy();if(!topic||topic.i!==t.i){if(mode==='play')mode='all',setMode('all');goTile(t.i)}}}
function shutToy(){closeToy();$('#stage').hidden=true;stage=false;document.body.classList.remove('playing')}
$('#stage .x').onclick=shutToy;

/* ---------- search: every page on Wikipedia ---------- */
const fb=$('#search'),fi=$('#q'),fr=$('#res');let ft=0,fn=0;
$('#find').onclick=()=>{fb.hidden=false;fi.value='';fi.focus();results('')};$('#search .x').onclick=()=>fb.hidden=true;
const start=['Octopus','Black hole','Heart','Enigma machine','Pompeii','Lucid dream','Coffee','Emu War'];
function draw(L,h=''){fr.innerHTML=(h?`<p class="path">${h}</p>`:'')+L.map(x=>`<button class="row" data-t="${esc(x.title)}" data-n="${esc(x.name||x.title)}">${x.thumb?`<img src="${esc(x.thumb)}" alt="">`:'<i class="ph"></i>'}<span><b>${esc(x.name||x.title)}</b>${esc(x.desc||'')}${x.k?`<small style="--k:${x.k[1]}">${esc(x.k[0])}</small>`:''}</span></button>`).join('');fr.querySelectorAll('.row').forEach(b=>b.onclick=()=>{fb.hidden=true;const t=byTitle.get(b.dataset.t);if(mode!=='all')setMode('all');if(t)goTile(t.i);else{leaveInner();openTopic({title:b.dataset.t,name:b.dataset.n,at:homeOf(b.dataset.t,b.textContent)})}})}
async function results(s){const my=++fn;s=s.trim();if(!s){draw(start.map(n=>{const t=byTitle.get(n);return{title:t.title,name:t.name,desc:S[t.s].name,k:[G[t.g].name,G[t.g].color]}}),'Try one of these, or search anything at all');W.thumbs(start).then(()=>{if(my===fn&&!fi.value)draw(start.map(n=>{const t=byTitle.get(n),k=W.known(t.title)||{};return{title:t.title,name:t.name,desc:k.desc,thumb:k.thumb,k:[G[t.g].name,G[t.g].color]}}),'Try one of these, or search anything at all')}).catch(()=>{});return}
  const l=s.toLowerCase(),loc=T.filter(t=>t.name.toLowerCase().includes(l)).sort((a,b)=>(a.name.toLowerCase().startsWith(l)?0:1)-(b.name.toLowerCase().startsWith(l)?0:1)||a.name.length-b.name.length).slice(0,5).map(t=>({title:t.title,name:t.name,desc:S[t.s].name,k:[G[t.g].name,G[t.g].color],thumb:(W.known(t.title)||{}).thumb}));draw(loc);
  const r=await W.search(s).catch(()=>[]);if(my!==fn)return;const has=new Set(loc.map(x=>x.title));draw([...loc.map(x=>{const y=r.find(z=>z.title===x.title);return y?{...x,thumb:y.thumb,desc:y.desc}:x}),...r.filter(x=>!has.has(x.title))].slice(0,12),r.length||loc.length?'':'Nothing by that name. Try another word.')}
fi.oninput=()=>{clearTimeout(ft);ft=setTimeout(()=>results(fi.value),180)};fi.onkeydown=e=>{if(e.key==='Enter'){const b=fr.querySelector('.row');b&&b.click()}if(e.key==='Escape'){fb.hidden=true;e.stopPropagation()}};

/* ---------- links you can send ---------- */
function route(){const h=location.hash.slice(1);fb.hidden=true;if(stage)shutToy();if(!h){if(lvl||inner||topic)home(false);return}const p=h.split('/');if(p[0]==='t'){const n=dec(p.slice(1).join('/')),t=byTitle.get(n);if(t&&!inner)goTile(t.i,true,false);else openTopic({title:n,name:n,at:t?t.i:homeOf(n)},false);return}if(p[0]==='in'){const n=dec(p.slice(1).join('/'));if(inner&&inner.title===n){closeSheet();return}const k=stack.findIndex(x=>x.title===n);if(k>=0){while(stack.length>k+1)popInner();return}goInside({title:n,name:n},T[homeOf(n)].g);return}
  const g=G.findIndex(x=>slug(x.name)===p[0]);if(g<0)return;const s=S.find(x=>x.g===g&&slug(x.name)===p[1]);if(s)goSub(s.k,false);else goGroup(g,false)}
addEventListener('popstate',route);
document.addEventListener('gesturestart',e=>{if(!e.target.closest('#sheet .in'))e.preventDefault()});

/* ---------- go ---------- */
addEventListener('resize',()=>{view.resize();lay();if(!lvl&&!inner&&!topic)view.Dt=view.farD()});
let last=performance.now(),slow=0,frames=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden||stage)return;const t=now/1000;
  if(tplay){const r=$('#yr'),v=+r.value+dt*1000/46;r.value=v;if((now|0)%2===0||1)timeSet(Math.min(1,v/1000),true);if(v>=1000)stopTime()}
  if(!calm&&now>ticker&&mode==='all'&&!lvl&&!inner&&!topic&&fb.hidden){ticker=now+9200;nextFact()}
  view.tick(dt,t);view.tickArcs(dt,t);labels();photos(now);
  frames++;if(dt>.03)slow++;if(frames===150){if(slow>70&&view.dpr>1.2){view.dpr=Math.max(1.1,view.dpr*.75);view.resize()}frames=slow=0}}
view.D=view.farD()*1.7;view.Dt=view.farD();lay();where();
requestAnimationFrame(loop);main.set(()=>({lit:1}),facing(),1.05);$('#load').classList.add('gone');setTimeout(()=>$('#load').remove(),900);say();
if(location.hash)setTimeout(route,500);
window.orb={view,main,T,G,S,W,goTile,openTopic,goInside,setMode,play,home,goGroup,goSub,byTitle};
