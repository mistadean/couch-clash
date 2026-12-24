// Pick any two things, and find a way from one to the other. Every step is something the last page really talks about, with the sentence that does it.
import{q}from'./wiki.js';
import{page,mention}from'./page.js';
// places that link to everything, so they make for dull walks
const HUB=/^(World War I|World War II|Water|Gold|Money|Language|City|Trade|War|Law|Time|Roman Empire|British Empire|Christianity|Islam|Bible|Jerusalem|Istanbul|New York City|Tokyo|English language|University|Electricity|Newspaper|Television|Internet|Wikipedia|Middle Ages|Ancient Egypt|Ancient Greece|Byzantine Empire|Ottoman Empire|Industrial Revolution|Oxygen|Hydrogen|Carbon|Moon|Sun|United Nations|European Union|Cold War|Family|Death|Life)$/;
const DULL=/^(List of|Lists of|Outline of|Index of|Timeline of|History of|Glossary of|\d)|\(disambiguation\)| language$|^(The )?(New York Times|Guardian|BBC.*|Oxford.*|Cambridge.*|Greek|Latin|French|German|English|Italian|Spanish|Arabic|United States|United Kingdom|England|France|Germany|Italy|Spain|China|India|Russia|Japan|Europe|Asia|Africa)$/;
async function into(t){const out=new Set();let c={};for(let n=0;n<4;n++){const j=await q({action:'query',list:'backlinks',bltitle:t,blnamespace:0,bllimit:500,blfilterredir:'nonredirects',...c});for(const b of(j.query||{}).backlinks||[])out.add(b.title);if(!j.continue)break;c=j.continue}return out}
// which of these articles link to any of those?
async function hop(F,O){const out=[],jobs=[];for(let i=0;i<F.length;i+=50)for(let k=0;k<O.length;k+=50)jobs.push((async()=>{let c={};for(let n=0;n<3;n++){const j=await q({action:'query',prop:'links',titles:F.slice(i,i+50).join('|'),pltitles:O.slice(k,k+50).join('|'),pllimit:500,...c});for(const p of(j.query||{}).pages||[])for(const l of p.links||[])out.push([p.title,l.title]);if(!j.continue)break;c=j.continue}})().catch(()=>{}));await Promise.all(jobs);return out}
// try a few at a time, and keep the best of the first handful that work
async function firstOf(L,f,want=4,wide=4){let i=0;const won=[],worth=P=>P.reduce((n,s)=>n+(s.v||0)+(s.r?1:0),0)/P.length,t0=Date.now();const run=async()=>{while(i<L.length&&won.length<want&&!(won.length&&Date.now()-t0>4e3)){const r=await f(L[i++]).catch(()=>null);if(r)won.push(r)}};await Promise.all(Array.from({length:wide},run));return won.sort((a,b)=>worth(b)-worth(a))[0]||null}
export async function walk(A,B,T,by){const on=x=>by.get(x),gA=(on(A)||{}).g,gB=(on(B)||{}).g,luck=new Map(),fun=x=>{if(!luck.has(x)){const t=on(x);luck.set(x,Math.random()*1.1-(HUB.test(x)?3:0)+(t?.9+(t.g!==gA?.7:0)+(t.g!==gB?.5:0):0))}return luck.get(x)};
  const[PA,PB,IB]=await Promise.all([page(A),page(B).catch(()=>null),into(B).catch(()=>new Set())]);if(!PA)return null;
  const links=P=>new Set(P.all.flatMap(s=>s.links)),LA=links(PA),LB=PB?links(PB):new Set(),nm=x=>(on(x)||{}).name||x.replace(/ \([^)]*\)$/,''),say=(P,x)=>mention(P,nm(x),x,1)||(nm(x).length>4?mention(P,nm(x),x):null),stop=(x,m)=>({title:x,name:nm(x),i:(on(x)||{}).i,txt:m?m.t:'',r:m?m.r:null,v:m?m.v:0});
  // everything the first page talks about, with the line that does it
  const near=new Map(),far=new Map();for(const x of LA){if(x===A||x===B||DULL.test(x)||nm(x).length<4)continue;const m=say(PA,x);if(m)(on(x)?near:far).set(x,m)}
  const best=(L,n)=>L.sort((a,b)=>fun(b)-fun(a)).slice(0,n),sayB=x=>page(x).then(P=>P&&say(P,B));
  const one=M=>firstOf(best([...M.keys()].filter(x=>IB.has(x)),8),async x=>{const m=await sayB(x);return m&&[stop(A),stop(x,M.get(x)),stop(B,m)]});
  const two=async(M,Y)=>{const H=(await hop(best([...M.keys()],50),Y)).filter(([u,v])=>u!==v&&u!==B&&v!==A&&M.has(u)),val=([u,v])=>fun(u)+fun(v)+(LB.has(v)?1.2:0),n=new Map();const L=H.sort((a,b)=>val(b)-val(a)).filter(([u,v])=>{const k=(n.get(u)||0)+(n.get('>'+v)||0);n.set(u,(n.get(u)||0)+1);n.set('>'+v,(n.get('>'+v)||0)+1);return k<4}).slice(0,18);
    return firstOf(L,async([u,v])=>{const Pu=await page(u),m1=Pu&&say(Pu,v);if(!m1)return null;const m2=await sayB(v);return m2&&[stop(A),stop(u,M.get(u)),stop(v,m1),stop(B,m2)]})};
  // a longer way round, through a handful of other things on the orb
  const three=async(M,Y)=>{const W=T.filter(t=>t.title!==A&&t.title!==B&&!M.has(t.title)&&!HUB.test(t.title)).map(t=>[Math.random()+(t.g===gA||t.g===gB?.25:0),t.title]).sort((a,b)=>b[0]-a[0]).slice(0,250).map(x=>x[1]),X=best([...M.keys()],50),H1=(await hop(X,W)).filter(([u])=>M.has(u)),mid=[...new Set(H1.map(h=>h[1]))].slice(0,150),H2=await hop(mid,Y.slice(0,50)),via=new Map();for(const[w,v]of H2)if(w!==v){if(!via.has(w))via.set(w,[]);via.get(w).push(v)}
    const n=new Map(),L=H1.filter(([u,w])=>via.has(w)).map(([u,w])=>{const v=via.get(w).filter(v=>v!==u).sort((a,b)=>fun(b)+(LB.has(b)?1.5:0)-fun(a)-(LB.has(a)?1.5:0))[0];return v&&[u,w,v]}).filter(Boolean).sort((a,b)=>fun(b[0])+fun(b[1])+fun(b[2])+(LB.has(b[2])?1.5:0)-fun(a[0])-fun(a[1])-fun(a[2])-(LB.has(a[2])?1.5:0)).filter(([u,w])=>{n.set(u,(n.get(u)||0)+1);n.set('>'+w,(n.get('>'+w)||0)+1);return n.get(u)<4&&n.get('>'+w)<3}).slice(0,24);
    return firstOf(L,async([u,w,v])=>{const Pu=await page(u),m1=Pu&&say(Pu,w);if(!m1)return null;const Pw=await page(w),m2=Pw&&say(Pw,v);if(!m2)return null;const m3=await sayB(v);return m3&&[stop(A),stop(u,M.get(u)),stop(w,m1),stop(v,m2),stop(B,m3)]},2)};
  const Y=()=>{const y=[...IB].filter(x=>on(x)&&x!==A&&x!==B),z=new Set(y);for(const x of LB)if(on(x)&&!z.has(x)&&x!==A&&x!==B)y.push(x);return y.sort((a,b)=>fun(b)+(LB.has(b)?1.2:0)-fun(a)-(LB.has(a)?1.2:0)).slice(0,100)};
  // two stops is the most fun, one is fine, and the rest of the world is there if the orb can't manage it
  let p=null;if(near.size)p=await two(near,Y());if(!p)p=await one(near);if(!p&&near.size)p=await three(near,Y());if(!p)p=await one(far);if(!p&&far.size)p=await two(far,Y());
  if(!p){const y=[...LB].filter(x=>IB.has(x)&&!DULL.test(x)).slice(0,100);if(y.length)p=await two(new Map([...near,...far]),y)}
  if(!p){const m=say(PA,B);if(m)p=[stop(A),stop(B,m)]}
  return p}
