// Pick any two things, and find a way from one to the other. Every step is a real link, with the sentence that makes it.
import{q,allLinks}from'./wiki.js';
import{page,mention}from'./page.js';
// places that link to everything, so they make for dull walks
const HUB=/^(World War I|World War II|Water|Gold|Money|Language|City|Trade|War|Law|Time|Roman Empire|British Empire|Christianity|Islam|Bible|Jerusalem|Istanbul|New York City|Tokyo|English language|University|Electricity|Newspaper|Television|Internet|Wikipedia|Middle Ages|Ancient Egypt|Ancient Greece|Byzantine Empire|Ottoman Empire|Industrial Revolution|Oxygen|Hydrogen|Carbon|Moon|Sun|United Nations|European Union|Cold War|Family|Death|Life)$/;
const pick=(L,score)=>{let b=null,v=-1e9;for(const x of L){const s=score(x);if(s>v){v=s;b=x}}return b};
async function into(t){const out=new Set();let c={};for(let n=0;n<4;n++){const j=await q({action:'query',list:'backlinks',bltitle:t,blnamespace:0,bllimit:500,blfilterredir:'nonredirects',...c});for(const b of(j.query||{}).backlinks||[])out.add(b.title);if(!j.continue)break;c=j.continue}return out}
// which of these articles link to any of those?
async function hop(from,to){const out=[];const F=from.slice(0,100),O=to.slice(0,50);for(let i=0;i<F.length;i+=50){let c={};for(let n=0;n<3;n++){const j=await q({action:'query',prop:'links',titles:F.slice(i,i+50).join('|'),pltitles:O.join('|'),pllimit:500,...c});for(const p of(j.query||{}).pages||[])for(const l of p.links||[])out.push([p.title,l.title]);if(!j.continue)break;c=j.continue}}return out}
export async function walk(A,B,T,by){const on=x=>by.get(x),gA=(on(A)||{}).g,gB=(on(B)||{}).g,fun=x=>{const t=on(x);return Math.random()*1.1-(HUB.test(x)?3:0)+(t&&t.g!==gA?.7:0)+(t&&t.g!==gB?.5:0)};
  const[LA,IB]=await Promise.all([allLinks(A),into(B)]);const a=LA.filter(x=>on(x)&&x!==B&&x!==A),b=[...IB].filter(x=>on(x)&&x!==A&&x!==B),inB=new Set(b),mids=a.filter(x=>inB.has(x));let path=null;
  const tryPath=async P=>{const st=[];for(let k=0;k<P.length;k++){const t=on(P[k]);let txt='',r=null;if(k){const prev=await page(P[k-1]).catch(()=>null),m=prev&&(mention(prev,t?t.name:P[k],P[k])||mention(prev,P[k],P[k]));if(!m)return null;txt=m.t;r=m.r}st.push({title:P[k],name:t?t.name:P[k].replace(/ \([^)]*\)$/,''),i:t?t.i:undefined,txt,r})}return st};
  // one stop in between is fine, two is more fun
  const two=async()=>{const x=a.slice().sort((p,r)=>fun(r)-fun(p)),y=b.slice().sort((p,r)=>fun(r)-fun(p));const H=(await hop(x,y)).filter(([u,v])=>u!==v&&u!==B&&v!==A);H.sort((p,r)=>fun(r[0])+fun(r[1])-fun(p[0])-fun(p[1]));for(const[u,v]of H.slice(0,7)){const w=await tryPath([A,u,v,B]);if(w)return w}return null};
  if(mids.length<4||Math.random()<.6)path=await two().catch(()=>null);
  if(!path)for(const m of mids.sort((p,r)=>fun(r)-fun(p)).slice(0,7)){path=await tryPath([A,m,B]);if(path)break}
  if(!path)path=await two().catch(()=>null);
  if(!path&&LA.includes(B))path=await tryPath([A,B]);
  // nothing on the orb joins them, so try the rest of the world
  if(!path){const X=LA.filter(x=>IB.has(x)&&!/^(List of|Outline of|\d)|\(disambiguation\)/.test(x));for(const m of X.sort(()=>Math.random()-.5).slice(0,6)){path=await tryPath([A,m,B]);if(path)break}}
  return path}
