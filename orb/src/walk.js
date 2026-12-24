// Pick any two things, and find a way from one to the other. Every step is something the last page really talks about, with the sentence that does it.
import{q}from'./wiki.js';
import{page,mention}from'./page.js';
// places that link to everything, so they make for dull walks
const HUB=/^(World War I|World War II|Water|Gold|Money|Language|City|Trade|War|Law|Time|Roman Empire|British Empire|Christianity|Islam|Bible|Jerusalem|Istanbul|New York City|Tokyo|English language|University|Electricity|Newspaper|Television|Internet|Wikipedia|Middle Ages|Ancient Egypt|Ancient Greece|Byzantine Empire|Ottoman Empire|Industrial Revolution|Oxygen|Hydrogen|Carbon|Moon|Sun|United Nations|European Union|Cold War|Family|Death|Life)$/;
const DULL=/^(List of|Lists of|Outline of|Index of|Timeline of|History of|Glossary of|\d)|\(disambiguation\)| language$|^(The )?(New York Times|Guardian|BBC.*|Oxford.*|Cambridge.*|Greek|Latin|French|German|English|Italian|Spanish|Arabic|United States|United Kingdom|England|France|Germany|Italy|Spain|China|India|Russia|Japan|Europe|Asia|Africa)$/;
async function into(t){const out=new Set();let c={};for(let n=0;n<4;n++){const j=await q({action:'query',list:'backlinks',bltitle:t,blnamespace:0,bllimit:500,blfilterredir:'nonredirects',...c});for(const b of(j.query||{}).backlinks||[])out.add(b.title);if(!j.continue)break;c=j.continue}return out}
// which of these articles link to any of those?
async function hop(F,O){const out=[],jobs=[];for(let i=0;i<F.length;i+=50)for(let k=0;k<O.length;k+=50)jobs.push((async()=>{let c={};for(let n=0;n<3;n++){const j=await q({action:'query',prop:'links',titles:F.slice(i,i+50).join('|'),pltitles:O.slice(k,k+50).join('|'),pllimit:500,...c});for(const p of(j.query||{}).pages||[])for(const l of p.links||[])out.push([p.title,l.title]);if(!j.continue)break;c=j.continue}})().catch(()=>{}));await Promise.all(jobs);return out}
// try a few at a time and take the first that works
async function firstOf(L,f,wide=3){let i=0,won=null;const run=async()=>{while(i<L.length&&!won){const r=await f(L[i++]).catch(()=>null);if(r&&!won)won=r}};await Promise.all(Array.from({length:wide},run));return won}
export async function walk(A,B,T,by){const on=x=>by.get(x),gA=(on(A)||{}).g,gB=(on(B)||{}).g,luck=new Map(),fun=x=>{if(!luck.has(x)){const t=on(x);luck.set(x,Math.random()*1.1-(HUB.test(x)?3:0)+(t?.9+(t.g!==gA?.7:0)+(t.g!==gB?.5:0):0))}return luck.get(x)};
  const[PA,PB,IB]=await Promise.all([page(A),page(B).catch(()=>null),into(B).catch(()=>new Set())]);if(!PA)return null;
  const links=P=>new Set(P.all.flatMap(s=>s.links)),LA=links(PA),LB=PB?links(PB):new Set(),nm=x=>(on(x)||{}).name||x.replace(/ \([^)]*\)$/,''),say=(P,x)=>{const t=on(x);return t&&mention(P,t.name,x)||mention(P,x,x)},stop=(x,m)=>({title:x,name:nm(x),i:(on(x)||{}).i,txt:m?m.t:'',r:m?m.r:null});
  // everything the first page talks about, with the line that does it
  const near=new Map(),far=new Map();for(const x of LA){if(x===A||x===B||DULL.test(x)||nm(x).length<4)continue;const m=say(PA,x);if(m)(on(x)?near:far).set(x,m)}
  const best=(L,n)=>L.sort((a,b)=>fun(b)-fun(a)).slice(0,n),sayB=x=>page(x).then(P=>P&&say(P,B));
  const one=M=>firstOf(best([...M.keys()].filter(x=>IB.has(x)),8),async x=>{const m=await sayB(x);return m&&[stop(A),stop(x,M.get(x)),stop(B,m)]});
  const two=async(M,Y)=>{const H=(await hop(best([...M.keys()],50),Y)).filter(([u,v])=>u!==v&&u!==B&&v!==A&&M.has(u)),val=([u,v])=>fun(u)+fun(v)+(LB.has(v)?1.2:0),n=new Map();const L=H.sort((a,b)=>val(b)-val(a)).filter(([u,v])=>{const k=(n.get(u)||0)+(n.get('>'+v)||0);n.set(u,(n.get(u)||0)+1);n.set('>'+v,(n.get('>'+v)||0)+1);return k<4}).slice(0,18);
    return firstOf(L,async([u,v])=>{const Pu=await page(u),m1=Pu&&say(Pu,v);if(!m1)return null;const m2=await sayB(v);return m2&&[stop(A),stop(u,M.get(u)),stop(v,m1),stop(B,m2)]})};
  const Y=()=>{const y=[...IB].filter(x=>on(x)&&x!==A&&x!==B),z=new Set(y);for(const x of LB)if(on(x)&&!z.has(x)&&x!==A&&x!==B)y.push(x);return y.sort((a,b)=>fun(b)+(LB.has(b)?1.2:0)-fun(a)-(LB.has(a)?1.2:0)).slice(0,100)};
  // two stops is the most fun, one is fine, and the rest of the world is there if the orb can't manage it
  let p=null;if(near.size)p=await two(near,Y());if(!p)p=await one(near);if(!p)p=await one(far);if(!p&&far.size)p=await two(far,Y());
  if(!p){const y=[...LB].filter(x=>IB.has(x)&&!DULL.test(x)).slice(0,100);if(y.length)p=await two(new Map([...near,...far]),y)}
  if(!p){const m=say(PA,B);if(m)p=[stop(A),stop(B,m)]}
  return p}
