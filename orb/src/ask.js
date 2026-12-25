// Ask the orb. The thinking behind it: find the right pages, get them answered, and dig when they come up short.
// Nothing in here touches the screen.
import{index,rank,like,gather,terms}from'./find.js';
import*as W from'./wiki.js';
import*as P_ from'./page.js';
let I=null,going=null,helper='';
export const on=()=>!!helper,set=u=>{helper=u},words=()=>I;
// the words of every page, and where the AI lives. No address there means it isn't switched on
export function ready(T,short,more){return going||(going=(async()=>{const[p,h]=await Promise.all([fetch('ask/pages.json?v=1').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}),fetch('ask/helper.json?t='+Math.floor(Date.now()/6e4)).then(r=>r.json()).catch(()=>({}))]);
  helper=h.url||'';I=await index(T,p,await short,more,()=>new Promise(r=>setTimeout(r)));return I})().catch(e=>{going=null;throw e}))}

/* ---------- which pages ---------- */
const META=/\b(say|explain|put|tell|simply|simple|simpler|simplest|easy|easier|again|shorter|short|longer|words?|else|similar|related|another|others?|examples?|kids?|child|children|five|year|old|more|detail|details|further|continue|go on|please|thanks|cool|wow|ok|okay|interesting|really|something|surprising|surprise|facts?|give|me|us|about|version|summary)\b/gi,LIKE=/\b(else|similar|related|like (?:that|it|this|them)|others?|another)\b/i,BACK=/\b(it|its|they|them|their|that|this|those|these|he|him|his|she|her|there|then)\b/i;
const more1=q=>[...new Set(terms(q.replace(META,' ')))];
// pages nearest in meaning, worked out by the helper. Handy when nobody used the same words
async function near(q){if(!helper)return[];const c=new AbortController(),t=setTimeout(()=>c.abort(),2500);try{const r=await fetch(helper+'/near',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q}),signal:c.signal});return r.ok?(await r.json()).near||[]:[]}catch(e){return[]}finally{clearTimeout(t)}}
export const points=q=>BACK.test(q);
export async function find(q,past=[],about=null){const last=past[past.length-1]||(about!==null?{q:I.T[about].name,hits:[about],ids:[about]}:null),own=more1(q);
  if(last&&last.hits.length&&!own.length){ // "say that more simply", "what else is like that?"
    if(LIKE.test(q)){const i=last.ids[0]??last.hits[0],R=like(I,i,6);return{kind:'like',of:i,hits:R.map(r=>r.i),R}}
    return{kind:'again',hits:last.hits,R:rank(I,last.q,8).filter(r=>last.hits.includes(r.i))}}
  const boost=new Map();if(about!==null)boost.set(about,60);const back=last&&(!past.length||BACK.test(q)||own.length<2);if(back)(last.ids.length?last.ids:last.hits).slice(0,3).forEach((i,k)=>boost.set(i,16-4*k));
  let R=rank(I,q,12,boost);const N=await near(back?last.q+' '+q:q);
  // put the two lists together: a page that both of them like goes to the front
  if(N.length){const s=new Map();R.forEach((r,k)=>s.set(r.i,(s.get(r.i)||0)+1.15/(4+k)+(boost.has(r.i)?.2:0)));N.forEach((i,k)=>s.set(i,(s.get(i)||0)+1/(4+k)));const by=new Map(R.map(r=>[r.i,r]));R=[...s].sort((a,b)=>b[1]-a[1]).map(([i])=>by.get(i)||{i,s:0,c:0,all:0,L:[]})}
  return{kind:'new',about:about!==null,hits:R.slice(0,6).map(r=>r.i),R:R.slice(0,8)}}

/* ---------- what gets handed to the AI ---------- */
// the first three pages in full, then just the lines that matter from the rest
export function notes(F,q){return F.hits.slice(0,6).map((i,k)=>{const L=I.lines(i),r=F.R.find(r=>r.i===i);let t=[...(r?r.L.slice(0,5).map(x=>x.t):[]),...L];if(k>2){const g=r&&r.L.length?r.L.slice(0,4).sort((a,b)=>a.n-b.n).map(x=>x.t):L.slice(0,3);t=g}return{i,name:I.T[i].name,text:[...new Set(t)].join(' ').slice(0,1900)}})}
// words arrive a few at a time. The three shapes below are the ways different AIs send them, so swapping one for another needs no change here
export async function tell({q,past=[],notes,kind},hear,signal){
  const r=await fetch(helper+'/ask',{method:'POST',headers:{'content-type':'application/json'},signal,body:JSON.stringify({q,kind,past:past.slice(-3).map(t=>({q:t.q,a:(t.text||'').slice(0,700)})),notes:notes.map(n=>({name:n.name,text:n.text}))})});
  if(!r.ok){const e=new Error('ai');e.why=(await r.json().catch(()=>({}))).why||'down';throw e}
  const rd=r.body.getReader(),dc=new TextDecoder();let buf='',out='';for(;;){const{done,value}=await rd.read();buf+=done?'\n':dc.decode(value,{stream:true});let n;while((n=buf.indexOf('\n'))>=0){const l=buf.slice(0,n).trim();buf=buf.slice(n+1);if(!l.startsWith('data:'))continue;const d=l.slice(5).trim();if(!d||d==='[DONE]')continue;let j;try{j=JSON.parse(d)}catch(e){continue}if(j.why){const e=new Error('ai');e.why=j.why;throw e}
    const t=j.response??(j.choices&&j.choices[0]&&j.choices[0].delta&&j.choices[0].delta.content)??(j.delta&&j.delta.text)??'';if(t){out+=t;hear(out)}}if(done)break}
  if(!out.trim()){const e=new Error('ai');e.why='down';throw e}return out}
// the answer, and what to go and look up if the pages didn't have it all
export function read(s,live){s=s.replace(/<think>[\s\S]*?(<\/think>|$)/g,'').replace(/\*\*|^#+ /gm,'').replace(/\s[—–]\s/g,', ');let look='';const m=s.match(/(?:^|\n|(?<=[.!?\]]) )\s*LOOK ?UP\s*:?\s*(.*)$/im);if(m){look=m[1].replace(/["“”*_\[\]]/g,'').replace(/\.$/,'').trim();s=s.slice(0,m.index)}
  if(live)s=s.replace(/\[[\d,\s]*$/,'').replace(/(?:^|\s)L(?:O(?:O(?:K(?: (?:U(?:P)?)?)?)?)?)?$/,'');s=s.replace(/\b(?:The|These) notes (?:don['’]t|do not) (?:say|explain|mention|cover|tell us)[^.]*?,? but (?:they (?:do )?(?:say|explain|mention|tell us|show)(?: that)? )?(.)/gi,(m,c)=>c.toUpperCase());s=s.split(/(?<=[.!?\]])\s+(?=[A-Z])/).filter(x=>!/\b(?:the|these|your|provided|numbered) (?:notes?|provided text|instructions)\b|LOOK UP line/i.test(x)).join(' ');return{text:s.trim(),look}}

/* ---------- without the AI: the lines that fit best, word for word ---------- */
export const intro=i=>I&&I.pages[i]?I.pages[i][0]:'';
// the pages that fit, each with its own best line. A list of places to look, not an answer
export function closest(F,q){const P=F.R.filter(r=>r.s>0),c=gather(I,q,P.slice(0,5).flatMap((r,p)=>I.lines(r.i).map(t=>({i:r.i,t,p}))),4).c;return{c,L:P.filter((r,k)=>!k||r.all>=.45).slice(0,4).map(r=>({i:r.i,t:r.c>.2&&r.L[0]?r.L[0].t:intro(r.i)}))}}
// "tell me something surprising", "give me the short version", "tell me more"
export function about(i,q,was=new Set()){const p=I.pages[i],L=/surpris|fact|interest/i.test(q)?[p[1],...p[2].map(x=>x[1])]:[(I.short[i]||[])[1]||p[0],p[1],...p[2].map(x=>x[1])];return L.filter(t=>t&&!was.has(t)).slice(0,1).map(t=>({i,t}))}

/* ---------- digging: the whole article, but only lines with a strong source behind them ---------- */
const DUD=/^(List of|Lists of|Index of|Outline of|Category:|Portal:)|\(disambiguation\)$/;
export async function dig(q,look,step=()=>{}){const C=[],add=t=>{if(t&&!DUD.test(t)&&!C.includes(t))C.push(t)};
  const hunt=async(s,n=4)=>{const j=await W.q({action:'query',list:'search',srsearch:s,srlimit:n,srnamespace:0,srprop:'',srinfo:''}).catch(()=>null);return((j&&j.query||{}).search||[]).map(x=>x.title)};
  const w=q.replace(/[^\p{L}\p{N}' -]/gu,' ').split(/\s+/).filter(x=>terms(x).length),[a,b,c]=await Promise.all([look?W.search(look).catch(()=>[]):[],look?hunt(look,2):[],w.length?hunt(w.join(' ')):[]]);
  // the article it was told to try, the best match for that name, and the best match for the question's own words
  if(a[0])add(a[0].title);if(b[0])add(b[0]);for(const t of c)if(C.length<3)add(t);if(!C.length&&w.length>2)(await hunt(w.join(' OR '))).slice(0,2).forEach(add);if(!C.length)return null;step(C[0]);
  const R=(await Promise.all(C.map(async(t,k)=>{const P=await P_.page(t).catch(()=>null);if(!P)return null;
    const L=P.all.flatMap(s=>s.s.map(x=>({x,s}))).filter(({x})=>!x.bad&&P_.good(P,x)&&x.t.length>38&&x.t.length<420&&!W.TOUCHY.test(x.t)).map(({x,s},n)=>({t:x.t,r:P.refs[x.b],at:s===P.lead?'':s.name,n}));return L.length?{title:P.title,k,L}:null}))).filter(Boolean);if(!R.length)return null;
  // with the helper: every line gets marked on how well its meaning fits the question
  if(helper)try{const near=(look?look+'. ':'')+q,T=[];for(const a of R){const most=a.k===R[0].k?120:60;let S=a.L;if(S.length>most){const G=gather(I,near,S,Math.round(most/3)).L.map(x=>x.n),keep=new Set(G),gap=S.length/(most-keep.size);for(let n=0;n<S.length&&keep.size<most;n+=gap)keep.add(Math.floor(n));S=S.filter(x=>keep.has(x.n))}for(const x of S)T.push({...x,a})}
    const B=[];for(let i=0;i<T.length;i+=60)B.push(T.slice(i,i+60));const D=await Promise.all(B.slice(0,5).map(async b=>{const r=await fetch(helper+'/best',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q,lines:b.map(x=>x.a.title+(x.at?', '+x.at:'')+': '+x.t.slice(0,250)+(x.r.title?' ('+x.r.title.slice(0,80)+')':''))})});if(!r.ok)throw 0;return(await r.json()).best.map(([m,i])=>({...b[i],m}))}));
    const M=D.flat().sort((x,y)=>y.m-x.m);for(const a of R){const Z=M.filter(x=>x.a===a).slice(0,5);a.v=Z.reduce((n,x)=>n+x.m,0)/(Z.length||1)+(look&&a.k===0?.02:0)}R.sort((x,y)=>y.v-x.v);const w=R[0],top=M.filter(x=>x.a===w).slice(0,10).sort((x,y)=>x.n-y.n);
    return{title:w.title,lines:top.map(({t,r,at})=>({t,r,at})),n:Math.min(3,top.length),v:1}}catch(e){}
  // without it: go by the words they share
  for(const a of R){const L=a.L,g=gather(I,q,L,4),G=g.L.slice(),K=gather(I,look||q,L.filter(x=>!G.some(y=>y.t===x.t)),5).L,E=gather(I,q,L.filter(x=>!G.some(y=>y.t===x.t)&&!K.some(y=>y.t===x.t)),3).L;for(const x of[...E,...K,...L.slice(0,2)])if(G.length<10&&!G.some(y=>y.t===x.t))G.push(x);a.out={title:a.title,lines:G.map(({t,r,at})=>({t,r,at})),n:Math.min(3,g.L.length+(E.length>1?2:E.length)),v:g.c};a.s=g.c+(look&&a.k<2?.12:0)-.03*a.k}
  return R.sort((x,y)=>y.s-x.s)[0].out}
