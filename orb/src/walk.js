// Pick any two things, and find a way from one to the other. Every step is a real link in what the last page says, and the sentence comes with it.
import{q}from'./wiki.js';
import{page,mention}from'./page.js';
// places that link to everything, so they make for dull walks
const HUB=/^(World War I|World War II|Water|Gold|Money|Language|City|Trade|War|Law|Time|Roman Empire|British Empire|Christianity|Islam|Bible|Jerusalem|Istanbul|New York City|Tokyo|English language|University|Electricity|Newspaper|Television|Internet|Wikipedia|Middle Ages|Ancient Egypt|Ancient Greece|Byzantine Empire|Ottoman Empire|Industrial Revolution|Oxygen|Hydrogen|Carbon|Moon|Sun|United Nations|European Union|Cold War|Family|Death|Life)$/;
const DULL=/^(List of|Lists of|Outline of|Index of|Timeline of|History of|Glossary of|\d)|\(disambiguation\)| language$|^(The )?(New York Times|Guardian|BBC.*|Oxford.*|Cambridge.*|Greek|Latin|French|German|English|Italian|Spanish|Arabic|United States|United Kingdom|Great Britain|England|France|Germany|Italy|Spain|China|India|Russia|Japan|Canada|Mexico|Brazil|Europe|Asia|Africa|London|Paris|California|Common name|Species|Genus)$/;
async function into(t){const out=new Set();let c={};for(let n=0;n<4;n++){const j=await q({action:'query',list:'backlinks',bltitle:t,blnamespace:0,bllimit:500,blfilterredir:'nonredirects',...c});for(const b of(j.query||{}).backlinks||[])out.add(b.title);if(!j.continue)break;c=j.continue}return out}
// pages whose own words use the name, rather than having it in a box at the bottom
const says=async n=>{const j=await q({action:'query',list:'search',srsearch:`insource:"${n.replace(/"/g,'')}"`,srnamespace:0,srlimit:500,srprop:'',srinfo:''});return new Set(((j.query||{}).search||[]).map(x=>x.title))};
// which of these articles link to any of those?
async function hop(F,O){const out=[],jobs=[];for(let i=0;i<F.length;i+=50)for(let k=0;k<O.length;k+=50)jobs.push((async()=>{let c={};for(let n=0;n<3;n++){const j=await q({action:'query',prop:'links',titles:F.slice(i,i+50).join('|'),pltitles:O.slice(k,k+50).join('|'),pllimit:500,...c});for(const p of(j.query||{}).pages||[])for(const l of p.links||[])out.push([p.title,l.title]);if(!j.continue)break;c=j.continue}})().catch(()=>{}));await Promise.all(jobs);return out}
// try a few at a time, and keep the best of the first handful that work
async function bestOf(L,f,want=3,wide=3){let i=0;const won=[],worth=P=>P.reduce((n,s)=>n+(s.v||0)+(s.r?1.5:0),0)/P.length,t0=Date.now();const run=async()=>{while(i<L.length&&won.length<want&&!(won.length&&Date.now()-t0>3e3)){const r=await f(L[i++]).catch(()=>null);if(r)won.push(r)}};await Promise.all(Array.from({length:wide},run));return won.sort((a,b)=>worth(b)-worth(a))[0]||null}
export async function walk(A,B,T,by){const on=x=>by.get(x),gA=(on(A)||{}).g,gB=(on(B)||{}).g,luck=new Map(),nm=x=>(on(x)||{}).name||x.replace(/ \([^)]*\)$/,''),fun=x=>{if(!luck.has(x)){const t=on(x);luck.set(x,Math.random()*1.2-(HUB.test(x)?2.5:0)+(t?1.4+(t.g!==gA?.6:0)+(t.g!==gB?.4:0):0))}return luck.get(x)};
  const say=(P,x,sure)=>mention(P,nm(x),x,1)||(nm(x).length>4&&(sure||P.all.some(s=>s.links.includes(x)))?mention(P,nm(x),x):null),stop=(x,m)=>({title:x,name:nm(x),i:(on(x)||{}).i,txt:m?m.t:'',r:m?m.r:null,v:m?m.v:0}),fine=x=>x!==A&&x!==B&&!DULL.test(x)&&nm(x).length>2;
  // everything a page talks about, with the line that does it
  const talks=P=>{const M=new Map();for(const x of new Set(P.all.flatMap(s=>s.links)))if(fine(x)&&!M.has(x)){const m=say(P,x);if(m)M.set(x,m)}return M};
  const[PA,PB,IB,SB]=await Promise.all([page(A),page(B).catch(()=>null),into(B).catch(()=>new Set()),says(nm(B)).catch(()=>new Set())]);if(!PA)return null;
  const LB=new Set(PB?PB.all.flatMap(s=>s.links):[]),toB=x=>IB.has(x)||SB.has(x),near=talks(PA),val=(x,m)=>fun(x)+(m?m.v*.35+(m.r?.8:0):0),goes=x=>(LB.has(x)?1.2:0)+(SB.has(x)?1:0)+(IB.has(x)?.6:0);
  const sayB=x=>page(x).then(P=>P&&say(P,B,IB.has(x)));let p=null;
  // first, a spread of places the first page leads to
  const U=[...near].sort((a,b)=>val(b[0],b[1])-val(a[0],a[1])),used=new Set(),pick=[];for(const u of U){const g=(on(u[0])||{}).g??'x';if(used.has(g)&&pick.length<6&&U.length>12&&Math.random()<.6)continue;used.add(g);pick.push(u);if(pick.length>=7)break}
  const from=(await Promise.all(pick.map(async([u,m])=>{const P=await page(u).catch(()=>null);return P&&[u,m,talks(P)]}))).filter(Boolean);
  // two stops: somewhere it leads to that also talks about where we're going
  const two=[];for(const[u,mu,M]of from)for(const[v,mv]of M)if(v!==u&&toB(v)&&!near.has(v))two.push([val(u,mu)+val(v,mv)+goes(v),u,mu,v,mv]);const cap=(L,k)=>{const n=new Map();return L.sort((a,b)=>b[0]-a[0]).filter(r=>{const a=n.get(r[1])||0,b=n.get('>'+r[3])||0;n.set(r[1],a+1);n.set('>'+r[3],b+1);return a<3&&b<2}).slice(0,k)};
  p=await bestOf(cap(two,9),async([,u,mu,v,mv])=>{const m=await sayB(v);return m&&[stop(A),stop(u,mu),stop(v,mv),stop(B,m)]});
  // one stop
  if(!p)p=await bestOf([...near].filter(([x])=>toB(x)).sort((a,b)=>val(b[0],b[1])+goes(b[0])-val(a[0],a[1])-goes(a[0])).slice(0,8),async([x,mx])=>{const m=await sayB(x);return m&&[stop(A),stop(x,mx),stop(B,m)]});
  // three stops, the long way round
  if(!p){const W=[];for(const[u,mu,M]of from)for(const[w,mw]of M)if(w!==u&&!near.has(w))W.push([val(u,mu)+val(w,mw),u,mu,w,mw]);W.sort((a,b)=>b[0]-a[0]);const ws=[...new Set(W.map(r=>r[3]))].slice(0,100),Y=[...new Set([...IB,...LB])].filter(x=>fine(x)&&(on(x)||LB.has(x)&&IB.has(x))).sort((a,b)=>fun(b)+goes(b)-fun(a)-goes(a)).slice(0,100),H=new Map();for(const[w,v]of await hop(ws,Y))if(w!==v){if(!H.has(w))H.set(w,[]);H.get(w).push(v)}
    const L=[];for(const[s,u,mu,w,mw]of W)if(H.has(w))for(const v of H.get(w).filter(v=>v!==u).sort((a,b)=>fun(b)+goes(b)-fun(a)-goes(a)).slice(0,2))L.push([s+fun(v)+goes(v),u,mu,w,mw,v]);
    p=await bestOf(cap(L,16),async([,u,mu,w,mw,v])=>{const Pw=await page(w),m1=Pw&&say(Pw,v);if(!m1)return null;const m2=await sayB(v);return m2&&[stop(A),stop(u,mu),stop(w,mw),stop(v,m1),stop(B,m2)]},2,4)}
  if(!p){const m=say(PA,B);if(m)p=[stop(A),stop(B,m)]}
  return p}
