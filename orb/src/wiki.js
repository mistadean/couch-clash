// Everything that comes from Wikipedia: words, pictures, clips, links and today's news.
const A='https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&',RT='https://en.wikipedia.org/api/rest_v1/';
const mem=new Map(),sleep=t=>new Promise(r=>setTimeout(r,t));
let busy=0;const line=[];
async function get(url,tries=3){
  if(mem.has(url))return mem.get(url);
  const p=(async()=>{while(busy>=5)await new Promise(r=>line.push(r));busy++;
    try{for(let n=0;;n++){try{const r=await fetch(url);if(r.status===404)return null;if(!r.ok)throw new Error(r.status);return await r.json()}catch(e){if(n>=tries)throw e;await sleep(500*2**n)}}}
    finally{busy--;const f=line.shift();f&&f()}})();
  mem.set(url,p);p.catch(()=>mem.delete(url));return p}
const q=p=>get(A+new URLSearchParams(p));
const back=j=>{const m={};for(const x of(j.query||{}).normalized||[])m[x.to]=x.from;for(const x of(j.query||{}).redirects||[])m[x.to]=m[x.from]||x.from;return m};
// things we won't pick out and wave at people, though they're still in the full article
export const TOUCHY=/\b(erotic|porn\w*|sexual\w*|sex (?:act|toy|work)\w*|nud(?:e|es|ity)|genital\w*|penis\w*|vagina\w*|vulva\w*|masturbat\w*|orgasm\w*|rap(?:e|ed|ist|ing)|molest\w*|incest\w*|p(?:a)?edophil\w*|suicid\w*|self-harm\w*|overdos\w*|hanged (?:him|her|them)sel\w*|(?:kill|killed|shot|killing) (?:him|her|them)sel\w*|behead\w*|tortur\w*|mutilat\w*)\b/i;
const ok=t=>!TOUCHY.test(t);
const clean=s=>(s||'').replace(/\s*\((?=[^()]*(?:\bpl\.|[əɛɪʊɔæˈːŋʃθð]|\b[A-Z]{2,}-[a-zə]|\b[a-zə]+-[A-Z]{2,}))[^()]*\)/g,'').replace(/\s*\((?:[^()]*?(?:pronounced|listen|IPA|lit\.|Latin:|Greek:|Ancient Greek|Arabic:|Japanese:|Chinese:|German:|French:|\/[^)]*\/)[^()]*|[,;\s]*)\)/gi,'').replace(/\s+([,.;:])/g,'$1').replace(/\(\s*[,;]\s*/g,'(').replace(/ {2,}/g,' ').trim();
const https=u=>u&&(u.startsWith('//')?'https:'+u:u);
export const wikiUrl=t=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));

const info=new Map(); // title -> {title,desc,thumb}
export const known=t=>info.get(t);
export async function thumbs(titles){const need=[...new Set(titles)].filter(t=>!info.has(t));
  for(let i=0;i<need.length;i+=50){const c=need.slice(i,i+50);const j=await q({action:'query',prop:'pageimages|description|info',titles:c.join('|'),redirects:1,piprop:'thumbnail',pithumbsize:330,pilimit:50});const m=back(j);
    for(const p of(j.query||{}).pages||[]){const v={title:p.title,desc:p.description||'',thumb:p.thumbnail&&p.thumbnail.source,missing:p.missing,len:p.length||0};info.set(m[p.title]||p.title,v);info.set(p.title,v)}
    for(const t of c)if(!info.has(t))info.set(t,{title:t,desc:'',missing:true})}
  return titles.map(t=>info.get(t))}

export async function article(title){const j=await q({action:'query',prop:'extracts|description|pageimages|pageprops',titles:title,redirects:1,exintro:1,explaintext:1,piprop:'thumbnail|name',pithumbsize:960,ppprop:'disambiguation'});const p=((j.query||{}).pages||[])[0];
  if(!p||p.missing)return null;return{title:p.title,desc:p.description||'',intro:clean(p.extract),lead:p.thumbnail&&p.thumbnail.source,file:p.pageimage,dis:p.pageprops&&'disambiguation'in p.pageprops}}

export async function full(title){const j=await q({action:'query',prop:'extracts',titles:title,redirects:1,explaintext:1,exsectionformat:'wiki'});const p=((j.query||{}).pages||[])[0];return(p&&p.extract)||''}
export function sentences(txt){const out=[];let sec='';for(let l of txt.split('\n')){l=l.trim();const h=l.match(/^=+\s*(.*?)\s*=+$/);if(h){sec=h[1];continue}if(/^(see also|references|notes|further reading|external links|bibliography|sources|gallery|citations|works|filmography|discography)/i.test(sec))continue;if(l.length<50)continue;
    for(const s of clean(l).split(/(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/))if(s.length>40)out.push(s)}return out}
// pick the sentences most likely to make someone say "what?", and that still make sense on their own
const WOW=[[/\b(only|sole)\b/i,2.6],[/\b(largest|smallest|oldest|longest|fastest|deepest|tallest|heaviest|strongest|loudest|hottest|coldest|youngest|rarest|highest|biggest|earliest|most (?:expensive|famous|dangerous|venomous|popular|common|abundant|powerful|valuable|visited|stolen|poisonous|intelligent))\b/i,4],[/\b(first|last)\b/i,1.6],[/\b(despite|surprising|surprisingly|mistakenly|mistaken|accident(?:al|ally)?|myth|misconception|contrary to|strange|bizarre|unusual|mystery|mysterious|unknown|unexplained|secret|legend|rumou?r|hoax|banned|illegal|stolen|cursed|forged|fake)\b/i,3.6],[/\b(never|no one|nobody|cannot|impossible|even though)\b/i,1.8],[/\b(more than|less than|fewer than|up to|as many as|as much as|nearly|almost|over|only) (?:US|A)?(?:\$|£|€)?\d[\d,.]*/i,2.3],[/\b(million|billion|trillion|percent|per cent|times (?:the|as|more|larger|bigger|faster))\b|%/i,1.8],[/\b(eat|eaten|eats|explod\w*|poison\w*|venom\w*|ghosts?|aliens?|gold|king|queen|emperor|pirates?|astronauts?|Moon|dinosaurs?|sharks?|lightning|frozen|underwater|blood|brain)\b/,1.1],[/\b(named after|name (?:comes|derives)|derives? from|comes from|inspired|invented|discovered|originally|nickname\w*)\b/i,1.9],[/\b(?:can|could) (?:survive|live|kill|see|hear|smell|change|regrow|detect|reach|weigh|grow|run|swim|fly|jump|taste|remember|recogni[sz]e|sleep)\b/i,2.8]],
  LEAN=[[/^(?:He|She|They|It|This|These|Those|That|His|Her|Their|Its|There|Such|Here)\b/,-4],[/^(?:However|In addition|Also|Additionally|Furthermore|Moreover|Similarly|Likewise|Thus|Therefore|Hence|Instead|Meanwhile|Subsequently|Eventually|Later|Then|Afterwards?|Finally|Following|After (?:this|that|the)|By (?:this|that|then)|During (?:this|that|the)|At (?:this|that|the) (?:time|point|end)|In the (?:days|weeks|months|years|end|same|following)|As a result|For example|For instance|On the other hand|Another|Both|Some|Others?|Many of|One of these|The (?:former|latter|other|second|third|next|same|two|three|birds|team|event|group|company|project|study|men|crew|paper|film|show|plot|article|section|authors?|researchers))\b/,-3],[/\b(?:he|she|him|his|her|hers)\b/,-1.5],[/\b(?:as of|citation|ibid|et al|pp\.|vol\.|Retrieved|Table \d|Figure \d|Fig\.|hypothes\w*|equation|matrix|theorem|coefficient|respectively|aforementioned|above|below|see also|the article|according to the)\b/i,-2.2],[/[=\\{}<>|^_~]|\bISBN\b|https?:/,-6],[/\d{4}\D.*\d{4}\D.*\d{4}/,-2],[/[;:]/,-.8],[/["“].*["”]/,-.6]];
export function striking(txt,name,skip='',n=4){const low=skip.toLowerCase(),core=name.toLowerCase().replace(/ \([^)]*\)$/,'').replace(/^(the|a) /,''),key=core.split(' ').filter(w=>w.length>3).sort((a,b)=>b.length-a.length)[0]||core,two=new Set();
  for(const m of txt.matchAll(/\b[A-Z][a-zà-ÿ]+(?: [A-Z]\.)? ([A-Z][a-zà-ÿ]{2,})\b/g))if(!core.includes(m[1].toLowerCase()))two.add(m[1]);
  const S=[];sentences(txt).forEach((s,i)=>{if(s.length>215||s.length<52||low.includes(s.toLowerCase().slice(0,60))||!/[.!?]["”’)]?$/.test(s)||TOUCHY.test(s))return;let v=0;for(const[r,w]of WOW)if(r.test(s))v+=w;for(const[r,w]of LEAN)if(r.test(s))v+=w;
    const l=s.toLowerCase();if(l.includes(core))v+=2.6;else if(l.includes(key.slice(0,Math.max(4,key.length-2))))v+=1.7;else v-=.9;
    for(const m of s.matchAll(/(?:^|[^A-Z])\b([A-Z][a-zà-ÿ]{2,})\b/g)){const k=m.index+m[0].length-m[1].length,before=s.slice(0,k),after=s.slice(k+m[1].length);if(two.has(m[1])&&!/[A-Z][\w.à-ÿ-]* $/.test(before)&&!/^ [A-Z]/.test(after)){v-=2;break}}
    if(/\b(is|are|has|have|can)\b/.test(s))v+=.7;v-=Math.abs(s.length-118)/85;v-=Math.min(i,240)/300;S.push([v,s,i])});
  S.sort((a,b)=>b[0]-a[0]);const out=[];for(const[v,s,i]of S){if(v<1.7||out.length>=n)break;if(out.some(o=>Math.abs(o.i-i)<2))continue;out.push({s,i})}return out.map(o=>o.s)}

export async function links(title){ // the things an article mentions, in the order it mentions them, start first
  const j=await q({action:'parse',page:title,redirects:1,prop:'text',section:0,disableeditsection:1,disabletoc:1});const get=h=>{const d=new DOMParser().parseFromString(h,'text/html');d.querySelectorAll('.hatnote,.navbox,.metadata,.infobox .mw-file-description,sup,style,.sidebar,.IPA,.ambox,.thumb').forEach(e=>e.remove());const out=[];for(const a of d.querySelectorAll('p a[href^="/wiki/"],ul a[href^="/wiki/"]')){const t=decodeURIComponent(a.getAttribute('href').slice(6).split('#')[0]).replace(/_/g,' ');if(!/:/.test(t)&&!out.includes(t))out.push(t)}return out};
  let L=j&&j.parse?get(j.parse.text):[];if(L.length<46){const k=await q({action:'query',prop:'links',titles:title,redirects:1,plnamespace:0,pllimit:'max'});const all=((((k.query||{}).pages||[])[0]||{}).links||[]).map(l=>l.title).filter(t=>!L.includes(t));let s=7;for(const c of title)s=(s*31+c.charCodeAt(0))%9973;const pick=[];while(pick.length<70&&all.length){s=(s*137+71)%9973;pick.push(all.splice(s%all.length,1)[0])}L=L.concat(pick)}
  return L.filter(ok).filter(t=>t!==title&&!/^(List of|Lists of|Outline of|Index of|Timeline of|Category|History of the|\d{1,4}( BC)?$|\d+s$|ISBN|Doi|Help|Wikipedia|International Phonetic|Romanization|Latin language|Latin$|English language|Ancient Greek$|Greek language|United States$|United Kingdom$|England$|France$|Germany$)/i.test(t))}
export async function allLinks(title){let out=[],c={};for(let n=0;n<3;n++){const k=await q({action:'query',prop:'links',titles:title,redirects:1,plnamespace:0,pllimit:'max',...c});out=out.concat((((k.query||{}).pages||[])[0]||{}).links||[]);if(!k.continue)break;c=k.continue}return out.map(l=>l.title)}
export async function similar(title,n=20){const j=await q({action:'query',generator:'search',gsrsearch:'morelike:'+title,gsrlimit:n,gsrnamespace:0,prop:'pageimages|description|info',piprop:'thumbnail',pithumbsize:330});const L=((j.query||{}).pages||[]).sort((a,b)=>a.index-b.index);for(const p of L)if(!info.has(p.title))info.set(p.title,{title:p.title,desc:p.description||'',thumb:p.thumbnail&&p.thumbnail.source,len:p.length||0});return L.map(p=>p.title).filter(ok)}
export async function search(s){const j=await q({action:'query',generator:'prefixsearch',gpssearch:s,gpslimit:9,gpsnamespace:0,redirects:1,prop:'pageimages|description|pageprops',piprop:'thumbnail',pithumbsize:120,ppprop:'disambiguation'});return((j.query||{}).pages||[]).filter(p=>!(p.pageprops&&'disambiguation'in p.pageprops)).sort((a,b)=>a.index-b.index).map(p=>({title:p.title,desc:p.description||'',thumb:p.thumbnail&&p.thumbnail.source}))}

const JUNK=/icon|logo|flag of|commons|wikidata|edit-|question_book|symbol|padlock|ambox|portal|crystal|nuvola|gnome|stub|folder|disambig|red_pog|locator|increase|decrease|speaker|sound-|semi-protect|shackle|star_full|wiktionary|signature|_map_marker|blank/i;
export async function media(title){const j=await get(RT+'page/media-list/'+encodeURIComponent(title.replace(/ /g,'_'))+'?redirect=true').catch(()=>null);const out=[];
  for(const i of(j&&j.items)||[]){if(JUNK.test(i.title))continue;const cap=((i.caption||{}).text||'').replace(/\[(?:\d+|[a-z]|note \d+|citation needed)\]/g,'').replace(/\s*\(pictured\)/gi,'').replace(/\s+/g,' ').trim(),f=i.title.replace(/^File:/,'').replace(/_/g,' ');
    if(i.type==='image'){const S=i.srcset||[];if(!S.length)continue;out.push({t:'i',f,cap,src:https(S[0].src),big:https((S[1]||S[0]).src),lead:i.leadImage})}
    else if(i.type==='video')out.push({t:'v',f,cap})}
  return out}
// who made it and what the licence says, plus the playable versions of a clip
const strip=h=>{const d=new DOMParser().parseFromString(h||'','text/html');d.querySelectorAll('style,script,.hlist,table').forEach(e=>e.remove());return(d.body.textContent||'').replace(/\s+/g,' ').trim()};
export async function files(names){const out={};for(let i=0;i<names.length;i+=20){const c=names.slice(i,i+20),j=await q({action:'query',titles:c.map(n=>'File:'+n).join('|'),prop:'videoinfo',viprop:'url|mime|size|derivatives|extmetadata',viurlwidth:960,viextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|ImageDescription'});const m=back(j);
    for(const p of(j.query||{}).pages||[]){const v=(p.videoinfo||[])[0];if(!v)continue;const x=v.extmetadata||{},g=k=>x[k]&&x[k].value;out[(m[p.title]||p.title).replace(/^File:/,'')]={by:strip(g('Artist')).replace(/^(.{4,}?)\s*\1$/,'$1').slice(0,70),lic:strip(g('LicenseShortName')),licu:g('LicenseUrl'),desc:strip(g('ImageDescription')).slice(0,220),page:v.descriptionurl,poster:v.thumburl,url:v.url,mime:v.mime,dur:v.duration,src:(v.derivatives||[]).filter(d=>/^video\//.test(d.type)&&d.width<=1300)}}}return out}

const tidy=t=>t.replace(/\s*\([^)]*pictured\)/i,'').replace(/\s+([,.;:?!])/g,'$1').trim(),cap1=t=>t.charAt(0).toUpperCase()+t.slice(1);
export async function today(){const d=new Date();for(let k=0;k<2;k++){const t=new Date(d-k*864e5),u=`${t.getUTCFullYear()}/${String(t.getUTCMonth()+1).padStart(2,'0')}/${String(t.getUTCDate()).padStart(2,'0')}`;const j=await get(RT+'feed/featured/'+u,1).catch(()=>null)||await get('https://api.wikimedia.org/feed/v1/wikipedia/en/featured/'+u,1).catch(()=>null);
    if(j&&(j.news||[]).length){const pg=p=>{const n=(p.titles||{}).normalized||p.title.replace(/_/g,' ');if(!info.has(n))info.set(n,{title:n,desc:p.description||'',thumb:p.thumbnail&&p.thumbnail.source});return{title:n,desc:p.description||'',thumb:p.thumbnail&&p.thumbnail.source,ex:p.extract||''}};
      const bold=h=>{const m=(h||'').match(/<b[^>]*>.*?href="[^"]*\/([^"\/#?]+)"/s)||(h||'').match(/href="[^"]*\/([^"\/#?]+)"[^>]*>\s*<b/s);return m&&decodeURIComponent(m[1]).replace(/_/g,' ')};
      return{news:j.news.map(n=>({txt:tidy(strip(n.story)),main:bold(n.story),links:(n.links||[]).map(pg)})),
        otd:(j.onthisday||[]).filter(o=>ok(o.text||'')).slice(0,8).map(o=>({year:o.year,txt:tidy(strip(o.text)),links:(o.pages||[]).map(pg)})),
        dyk:(j.dyk||[]).filter(o=>ok(o.text||o.html||'')).slice(0,8).map(o=>({txt:cap1(tidy(strip(o.html||o.text)).replace(/^\.\.\.\s*/,'').replace(/^that\s+/i,'').replace(/\?$/,'.')),main:bold(o.html)})),
        pic:j.image&&{src:(j.image.thumbnail||{}).source,big:(j.image.image||{}).source,cap:strip((j.image.description||{}).html||(j.image.description||{}).text),by:strip((j.image.artist||{}).html||(j.image.artist||{}).text),lic:(j.image.license||{}).type,page:j.image.file_page}}}}return null}
