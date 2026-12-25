// Something to look at in an answer: a photo from the pages it used, plus a video or a toy when one of those tiles has one.
// Finds them only. Nothing in here touches the screen.
import*as W from'./wiki.js';
import*as P_ from'./page.js';
import{pick}from'./find.js';
let PK=null;const INFO=new Map(),PAR=[0,1,3]; // the front photo sits by paragraph 0, the other two by 1 and 3, unless the list says otherwise
const load=()=>PK||(PK=fetch('ask/pics.json?v=1').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{PK=null;throw e}));
const plain=h=>(new DOMParser().parseFromString(h||'','text/html').body.textContent||'').replace(/\s+/g,' ').trim();
const FIT=/\b(diagram|chart|graph|schematic|cladogram|infographic|periodic table|phylogen\w*)s?\b|\.svg$/i;
const CQ=p=>W.get('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',prop:'imageinfo',iiprop:'url|size|extmetadata',iiurlwidth:500,iiextmetadatafilter:'Artist|LicenseShortName',...p}));
const FP=(f,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width='+w;
// where each photo is, and who took it. A page keeps a library number for each of its photos, or now and then a file name
async function info(keys){const need=[...new Set(keys)].filter(k=>!INFO.has(k)),ids=need.filter(k=>/^\d+$/.test(k)),nm=need.filter(k=>!/^\d+$/.test(k)),J=await Promise.all([ids.length&&CQ({pageids:ids.join('|')}),nm.length&&CQ({titles:nm.map(n=>'File:'+n).join('|')})]);
  for(const p of J.flatMap(j=>((j||{}).query||{}).pages||[])){const v=(p.imageinfo||[])[0];if(p.missing||!v)continue;const m=v.extmetadata||{},g=k=>plain((m[k]||{}).value),f=p.title.replace(/^File:/,''),x={f,src:v.thumburl||v.url,big:FP(f,1280),fit:FIT.test(f),by:[g('Artist').slice(0,60)||'Wikimedia Commons',g('LicenseShortName')].filter(Boolean).join(', '),page:v.descriptionurl};INFO.set(String(p.pageid),x);INFO.set(f,x)}}
// up to n photos from these tiles, best page first. On each page, the photo beside the paragraph that fits the question wins. No clear winner? The big one from the front
export async function photos(I,ids,q,n=3,was=new Set()){const P=await load(),S=await Promise.all(ids.map(async i=>{const pg=I.pages[i][2];let R=(P[i]||[]).map((x,k)=>{const[id,at]=x.split('@'),p=pg[at===undefined?PAR[k]:+at]||['',''];return{i,id,h:p[0],x:p[1],v:k?0:.1,b:k?1:0}});
    // a few pages let their photos pick themselves: those come from the article
    if(!R.length)R=(await W.media(I.T[i].title).catch(()=>[])).filter(m=>m.t==='i'&&!FIT.test(m.f)&&!/\.(gif|tiff?)$/i.test(m.f)&&!W.TOUCHY.test(m.f+' '+m.cap)).slice(0,3).map((m,k)=>({i,id:m.f,h:'',x:m.cap,v:k?0:.1}));
    for(const y of pick(I,q,R.map(r=>({t:r.h+'. '+r.x})),R.length))R[y.k].v+=y.c;return R.filter(x=>x.id&&x.id!=='-'&&!was.has(x.id)).sort((a,b)=>b.v-a.v)}));
  // one from each page first, then seconds
  const L=[];for(let r=0;r<3;r++)for(const s of S)if(s[r])L.push({...s[r],r});const C=L.slice(0,n+2);await info(C.map(x=>x.id));const seen=new Set();
  return C.filter(x=>{const y=INFO.get(x.id);if(!y||seen.has(y.f))return false;seen.add(y.f);Object.assign(x,y,{k:'i'});return true}).slice(0,n)}
// captions can run on. The first sentence is plenty
const brief=t=>{const s=(t||'').split(/(?<=[^.\s]{3}[.!?])\s+(?=[A-Z“"])/)[0].trim();return s.length>170?s.slice(0,168).replace(/[\s,;]+\S*$/,'')+'…':s};
const best=(I,q,L)=>{const S=pick(I,q,L.map(m=>({t:m.cap+' '+m.f.replace(/\.\w+$/,'').replace(/[-_]/g,' ')})),1)[0];return L[S?S.k:0]};
// the video that fits best. Nothing over ten minutes
export async function clip(I,title,q){const L=(await W.media(title)).filter(m=>m.t==='v'&&!W.TOUCHY.test(m.f+' '+m.cap));if(!L.length)return null;const a=best(I,q,L),F=await W.files([a,...L.filter(m=>m!==a)].slice(0,4).map(m=>m.f));
  for(const m of[a,...L.filter(m=>m!==a)]){const f=F[m.f];if(!f||f.dur>600||!(f.src.length||f.url))continue;return{k:'v',id:m.f,f:m.f,cap:brief(m.cap||f.desc),poster:f.poster,src:f.src.length?f.src.map(d=>({src:d.src,type:(d.type||'').replace(/&quot;/g,'"'),width:d.width||0})):[{src:f.url,type:f.mime||'',width:0}],by:[f.by||'Wikimedia Commons',f.lic].filter(Boolean).join(', '),page:f.page}}return null}
// for an answer that was dug up: a photo from that article. No portraits, and nothing that's only a chart
const WHO=/\b(born|1[89]\d\d|20\d\d)\b.*\)|\b(?:politician|actor|actress|singer|footballer|cricketer|player|author|writer|scientist|physicist|president|minister|king|queen)\b/i;
// ats = the parts of the article the answer leaned on. A picture from one of those beats anything else
export async function fromArticle(I,title,q,was=new Set(),ats=[]){const k=W.known(title)||(await W.thumbs([title]))[0]||{};if(WHO.test(k.desc||''))return[];const P=await P_.page(title);if(!P)return[];const on=new Set(ats),L=[];
  P.all.forEach((s,n)=>{const near=on.has(s===P.lead?'':s.name)?2:s.up&&on.has(s.up.name)||s.kids.some(x=>on.has(x.name))?1:0;for(const m of s.figs)if(m.t==='i'&&!m.svg&&!was.has(m.f)&&!FIT.test(m.f)&&!/\.(gif|tiff?)$/i.test(m.f)&&!W.TOUCHY.test(m.f+' '+m.cap)&&!/\b(portrait|bust|map|flag|coat of arms)\b|\bphotograph of [A-Z]/i.test(m.f+' '+m.cap))L.push({...m,v:near*.3-n*.002})});
  if(!L.length)return[];for(const y of pick(I,q,L.map(m=>({t:m.cap+' '+m.f.replace(/\.\w+$/,'').replace(/[-_]/g,' ')})),L.length))L[y.k].v+=y.c;const a=L.sort((x,y)=>y.v-x.v)[0],F=(await W.files([a.f]).catch(()=>({})))[a.f]||{};
  return[{k:'i',id:a.f,f:a.f,src:a.src,big:FP(a.f,1280),h:'',x:brief(a.cap||F.desc),by:[F.by||'Wikimedia Commons',F.lic].filter(Boolean).join(', '),page:F.page||'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(a.f)}]}
