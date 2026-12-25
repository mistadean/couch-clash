const $=s=>document.querySelector(s),R=document.documentElement,B=document.body,strip=$('#strip'),sp=$('#spread'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
import*as W_ from'../../src/wiki.js';
const F=(n,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width='+w;
/* the photo library sometimes says it's too busy. Hide the gap, and try again a few times */
document.addEventListener('error',e=>{const m=e.target;if(m.tagName!=='IMG'||!/width=/.test(m.src))return;const n=+(m.dataset.n||0)+1;m.dataset.n=n;m.style.visibility='hidden';if(n<6)setTimeout(()=>{if(m.isConnected)m.src=m.src.replace(/&t=\d+$/,'')+'&t='+n},[0,1500,4000,9000,18000,35000][n])},true);
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.style.visibility=''},true);
/* ---------- the words and pictures. Each topic is just this much ---------- */
const TOPICS={
octopus:{t:'Octopus',orb:'Octopus',c:['#0d3440','#f3fbf8','#ffab86'],
 hero:['Octopus3.jpg','50% 40%','albert kok, CC BY-SA 3.0'],
 intro:'Soft, boneless and clever, with arms that can work things out for themselves.',
 wow:'Its brain is a ring. Every meal it eats goes straight through the middle.',
 on:['Arms that think','Most of its nerve cells aren’t in its head. They’re in its arms, so an arm can get on with a job by itself.'],
 p1:['Octopus shell.jpg','50% 55%','Nick Hobgood, CC BY-SA 3.0','Bring your own house','This little one hides in old shells and coconut halves. If it finds a good one, it carries it along.'],
 a:['No bones at all','The only hard part is a beak. If that fits through a gap, the rest of it can follow.'],
 p2:['Octopus vulgaris 2.jpg','50% 50%','Albert Kok, public domain','Blue blood','Our blood carries oxygen with iron, which turns it red. An octopus uses copper, which turns it blue.'],
 n:[['3','hearts, and two of them only serve the gills'],['8','arms, lined with suckers'],['500 million','nerve cells, about the same as a dog'],['0','bones']],
 more:[
 {c:['#ffb596','#0c2c37','#0b5563'],cols:[
  [{t:'How it works',i:'No skeleton, no shell, and a body that can be nearly any shape it likes.'},{pic:['Octopus vulgaris Cuvier, 1797 2.jpg','50% 50%','Parent Géry, CC BY-SA 3.0'],h:'It runs on jets',x:'It pulls water in over its gills and pushes it out through this funnel. If it pushes hard, it shoots off.'}],
  [{top:1,pic:['Reef1072 - Flickr - NOAA Photo Library.jpg','50% 50%','Becky A. Dayhuff, NOAA, public domain'],h:'It might know your face',x:'In a Seattle aquarium, octopuses could tell two keepers apart, even in matching uniforms.'},{h:'Skin like a screen',x:'Thousands of tiny colour sacs change in an instant. The skin can bump up too, to look like rock or weed.'}],
  [{h:'Arms with a mind',x:'Each one can taste, touch and move without asking first. The brain can still step in and steer.'},{pic:['Octopus cyaneain Kona.jpg','50% 50%','Brocken Inaglory, CC BY-SA 3.0'],h:'Now you see it',x:'This is a day octopus in Hawaii. Its cousin, the mimic octopus, pretends to be a lionfish or a sea snake.'}],
  [{top:1,pic:['Veined Octopus - Amphioctopus Marginatus eating a Crab.jpg','50% 50%','Silke Baron, CC BY 2.0'],h:'What’s for dinner',x:'Mostly crabs and lobsters, cracked open with a hard beak. This one has caught a crab.'},{h:'The ink trick',x:'If something scares it, it squirts out a dark cloud and leaves while the other animal is still confused.'}]]},
 {c:['#0a1a2b','#eff7f6','#ffab86'],cols:[
  [{t:'Its story',i:'Half a billion years in the making. Most of them only live for a year or two.'},{low:1,h:'Breed once, then die',x:'Most males die within a couple of months of mating. Females hold on until their eggs hatch.'}],
  [{top:1,pic:['Enteroctopus dofleini to spawn.jpg','50% 50%','Un-chan, CC BY-SA 2.0 KR'],h:'Mum’s last job',x:'She guards the eggs, stops eating, and dies around when they hatch. One deep-sea mum lasted 53 months.'}],
  [{top:1,pic:['Fish3566 - Flickr - NOAA Photo Library.jpg','50% 50%','Matt Wilson and Jay Clark, NOAA, public domain'],h:'Starting small',x:'This one has just hatched. Babies like it drift along with the plankton.'}],
  [{top:1,pic:['North Pacific Giant Octopus.JPG','50% 50%','Tomomori, CC BY-SA 3.0'],h:'Growing up',x:'The giant Pacific octopus gets the biggest. This one lives in an aquarium in Japan.'}]],
  line:[['530 million','years ago, its ancestor is a small shellfish with a cap for a shell.'],['416 million','years ago, its side of the family moves the shell inside the body.'],['276 million','years ago, octopuses split from squid and cuttlefish.'],['1500 BC','People on Crete paint them all over their pots.'],['1866','Victor Hugo puts a battle with one in a novel.'],['1998','The mimic octopus is found in Indonesia.'],['2009','Some are seen carrying coconut shells to hide in.'],['2010','Paul, an octopus in Germany, picks eight World Cup results in a row.']]}],
 s:[['Natural History Museum, London','https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html'],['PBS Nature','https://www.pbs.org/wnet/nature/group/other-species/octopus/'],['National Geographic','https://www.nationalgeographic.com/magazine/article/octopus-anatomy-cephalopod-disguise-evolution'],['BioEssays, 2011, on where they came from','https://pubmed.ncbi.nlm.nih.gov/21681989'],['ABC News, on Paul the octopus','https://www.goodmorningamerica.com/news/story/paul-octopus-predicted-world-cup-winner-died-11971509']]},
saturn:{t:'Saturn',bleed:1,orb:'Saturn',c:['#0a090b','#f7efdf','#f1c46c'],
 hero:['Saturn during Equinox.jpg','44% 50%','NASA, JPL, Space Science Institute, public domain'],
 intro:'A huge ball of gas wearing rings of ice. You can see them yourself with a backyard telescope.',
 wow:'If you could find a big enough ocean, Saturn would float in it.',
 on:['Wide but wafer thin','The rings reach 282,000 km out from the planet. The main ones are only about 10 metres thick.'],
 p1:['Titan in true color.jpg','50% 50%','NASA, JPL-Caltech, Space Science Institute, public domain','A moon with a sky','Titan is bigger than the planet Mercury, with thick orange air. A probe landed on it in 2005.'],
 a:['What the rings are','Mostly frozen water. The bits run from specks of dust to lumps as big as a mountain.'],
 p2:['Fountains of Enceladus PIA07758.jpg','50% 60%','NASA, JPL, Space Science Institute, public domain','A moon that leaks','Water sprays out of cracks in Enceladus. There’s an ocean under its ice, so it’s a good place to look for life.'],
 n:[['274','moons confirmed by March 2025, more than any other planet'],['755','Earths would fit inside it'],['10.7 hours','is one day there'],['29 years','is one trip round the Sun']],
 s:[['NASA, Saturn facts','https://science.nasa.gov/saturn/facts/'],['The Planetary Society','https://www.planetary.org/worlds/saturn'],['National Geographic','https://www.nationalgeographic.com/science/article/saturn'],['Live Science, for the size of the rings','https://www.livescience.com/space/saturn/saturn-facts-about-the-ringed-planet']]},
heart:{t:'Heart',orb:'Heart',light:1,c:['#ffe9e1','#4a0f16','#c01f33'],
 hero:['Heart anterior exterior view.jpg','50% 20%','Patrick J. Lynch, CC BY 2.5'],
 intro:'A muscle about as big as your fist. It started before you were born and never takes a day off.',
 wow:'Yours will beat about 100,000 times today.',
 on:['Two pumps in one','The right side sends blood to your lungs to load up on oxygen. The left side sends it everywhere else.'],
 p1:['Blausen 0457 Heart SectionalAnatomy.png','50% 40%','Blausen Medical, CC BY 3.0','Four rooms, one way through','Blood moves through four chambers. The valves only open one way, so it can’t run backwards.',1],
 a:['Its own spark','A small patch of cells sets off every beat with a tiny burst of electricity.'],
 p2:['Red White Blood cells.jpg','50% 50%','National Cancer Institute, public domain','What it’s pushing','Red cells carry oxygen and white cells fight germs. This is real blood under a very strong microscope.'],
 n:[['5 litres','of blood, going round and round'],['100,000','beats a day'],['4','valves'],['72','beats a minute, for an average adult']],
 s:[['British Heart Foundation, how a healthy heart works','https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works'],['British Heart Foundation, your heart and circulation','https://www.bhf.org.uk/heart-health/how-your-heart-works/your-heart-and-circulation'],['PBS NOVA','https://www.pbs.org/wgbh/nova/interactive/map-human-heart/app']]},
pyramid:{t:'Great Pyramid',orb:'Great Pyramid of Giza',light:1,c:['#ecd09a','#3b230f','#a33e16'],
 hero:['Great Pyramid of Giza - Pyramid of Khufu.jpg','50% 50%','Douwe C. van der Zee, CC BY-SA 4.0'],
 intro:'King Khufu’s tomb, about 4,500 years old, and the only one of the Seven Wonders still standing.',
 wow:'One of the men who worked on it kept a diary, and we have it.',
 on:['What the diary says','Merer ran a boat crew of about 200. They brought stone for the outer skin. His pages turned up in 2013, in a cave by the Red Sea.'],
 p1:['Kairo Museum Statuette Cheops 03.jpg','50% 22%','Olaf Tausch, CC BY 3.0','Big tomb, tiny king','This is Khufu, who ordered the biggest pyramid in Egypt. The statue is about 7.5 cm tall.'],
 a:['Who built it','Crews who lived in a town beside it. They were fed, and patched up when they got hurt.'],
 p2:['All Gizah Pyramids.jpg','50% 60%','Ricardo Liberato, CC BY-SA 2.0','A family habit','Three kings from one family built their pyramids here, all within about 70 years.'],
 n:[['2.3 million','blocks of stone, roughly'],['146 metres','tall when it was new'],['4,500 years','old, give or take'],['?','How did they lift the last blocks to the top? Nobody is sure']],
 s:[['Egypt Exploration Society','https://www.ees.ac.uk/resource/who-built-the-egyptian-pyramids.html'],['Archaeology magazine, 2025','https://archaeology.org/issues/november-december-2025/collection/great-pyramid-of-giza/secrets-of-the-seven-wonders/'],['National Geographic, on the diary','https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt'],['Discover magazine','https://www.discovermagazine.com/giza-pyramids-1153']]},
coffee:{t:'Coffee',orb:'Coffee',c:['#1c1310','#fbf0e2','#f0a860'],
 hero:['A small cup of coffee.JPG','50% 40%','Julius Schorzman, CC BY-SA 2.0'],
 intro:'The seed of a red fruit, roasted until it’s brown and drowned in hot water.',
 wow:'The first known coffee drinkers wanted to stay awake for prayers.',
 on:['It started in Yemen','That was in the 1400s, with Sufi worshippers who prayed through the night. The plant came from Ethiopia, across the sea.'],
 p1:['Coffee berries.jpg','50% 50%','Cornellier, CC BY-SA 4.0','It isn’t a bean','Coffee grows as a fruit called a cherry. The “bean” is the seed inside it.'],
 a:['Named after a port','Mocha was the harbour in Yemen that coffee sailed from. The name stuck.'],
 p2:['Palestinian women grinding coffee beans.jpg','50% 35%','Keystone View Company, public domain','Before the machine','Grinding used to be done by hand. These women were photographed in the early 1900s.'],
 n:[['1400s','first brewed in Yemen'],['1600s','traders bring it to Europe'],['1,000 years','ago, people in Ethiopia were eating it in fried cakes'],['0','beans in it. They’re seeds']],
 s:[['University of California, Irvine','https://news.uci.edu/?p=26182'],['National University of Singapore, Middle East Institute','https://mei.nus.edu.sg/wp-content/uploads/2018/02/The-Story-of-Coffee-in-the-Middle-East2.pdf']]}};
/* ---------- pour a topic into the design ---------- */
let cur='octopus';/* no decent photo? draw a pattern in the page's own colours. The topic's name decides which one, so it never changes */
const art=(t,k,c)=>{let s=k*7919+17;for(const x of t)s=(s*31+x.codePointAt(0))%1000003;const R=()=>(s=(s*48271)%2147483647)/2147483647,P=[],kind=(s+k)%5,x0=30+R()*52,y0=16+R()*26,ph=R()*6;
 if(kind===0)for(let r=6;r<130;r+=5.5)P.push(`<circle cx="${x0}" cy="${y0}" r="${r}" fill="${r<7?c:'none'}" stroke="${c}" stroke-width="${(.5+1.7*Math.abs(Math.sin(r*.21+ph))).toFixed(2)}"/>`);
 else if(kind===1)for(let y=4;y<100;y+=7)for(let x=4;x<112;x+=7)P.push(`<circle cx="${x}" cy="${y}" r="${(.5+2.5*Math.abs(Math.sin(x*.045+ph)*Math.cos(y*.06+ph))).toFixed(2)}" fill="${c}"/>`);
 else if(kind===2)for(let y=-6;y<104;y+=5.5){let d='M-2 '+y;for(let x=0;x<=114;x+=6)d+=` L${x} ${(y+4.5*Math.sin(x*.07+y*.05+ph)+2*Math.sin(x*.16-y*.08)).toFixed(1)}`;P.push(`<path d="${d}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="${(.6+1.5*Math.abs(Math.sin(y*.09+ph))).toFixed(2)}"/>`)}
 else if(kind===3)for(let a=0;a<360;a+=9){const q=(a+ph*20)*Math.PI/180,w=.032;P.push(`<path d="M${x0} ${y0}L${(x0+160*Math.cos(q-w)).toFixed(1)} ${(y0+160*Math.sin(q-w)).toFixed(1)}L${(x0+160*Math.cos(q+w)).toFixed(1)} ${(y0+160*Math.sin(q+w)).toFixed(1)}z" fill="${c}"/>`)}
 else for(let y=0;y<100;y+=14)for(let x=0;x<112;x+=14)P.push(R()<.5?`<path d="M${x+7} ${y}A7 7 0 0 1 ${x} ${y+7}M${x+14} ${y+7}A7 7 0 0 0 ${x+7} ${y+14}"`:`<path d="M${x+7} ${y}A7 7 0 0 0 ${x+14} ${y+7}M${x} ${y+7}A7 7 0 0 1 ${x+7} ${y+14}"`,` fill="none" stroke="${c}" stroke-width="2.4"/>`);
 return`<svg class="art" viewBox="0 0 112 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${P.join('')}</svg>`};
const im=(p,w,k=0)=>!p[0]?(TOPICS[cur].soft?(TOPICS[cur].ready?art(TOPICS[cur].t,k,k?'var(--bg)':'var(--ac)'):''):''):`<img src="${F(p[0],w)}" alt="" style="object-position:${p[1]}">`;
/* ---------- topics written in bulk: the words sit in t/<group>.json, the photos pick themselves ---------- */
const PAL=[['#0b2f4a','#f1f8fb','#7fd4ff'],['#ffd9a0','#33210f','#b5451b',1],['#163a34','#f2faf5','#ffd166'],['#ffc6c2','#3d1220','#a81f4b',1],['#1b1f4b','#f3f3ff','#ff9f8a'],['#cfeadf','#0e332c','#0a6b5a',1],['#3a1530','#fdf1f6','#ffb84d'],['#dfe6ff','#17204a','#3140b5',1],['#12262b','#eef8f7','#ff8f6b'],['#f7e36b','#2c2608','#7a3b00',1],['#4a1a17','#fff3ec','#ffc27a'],['#0d2036','#eef5ff','#9be58f']];
const HG={octopus:'ocean',saturn:'planets',heart:'heart-and-blood',pyramid:'ancient-egypt',coffee:'drinks'};let LIST=null,SMALL=0;const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
async function need(k){if(TOPICS[k]&&(!HG[k]||TOPICS[k].group))return;LIST=LIST||await get('list.json?v=3').catch(()=>({}));const g=HG[k]&&LIST[HG[k]]?HG[k]:Object.keys(LIST).find(g=>LIST[g].includes(k));if(!g)return;for(const h in HG)if(HG[h]===g)TOPICS[h].group=g;const j=await get('t/'+g+'.json?v='+(SMALL||6));Object.entries(j).forEach(([t,x],n)=>{const c=PAL[(x.c??n)%PAL.length],none=['','50% 50%',''];TOPICS[t]={t:x.t||t,orb:t,c,light:c[3],soft:1,group:g,intro:x.i,wow:x.w,on:x.on,a:x.b[1],n:x.n,s:[],hero:[...none],p1:[...none,...x.b[0]],p2:[...none,...x.b[2]],pk:x.pk,q:x.q}})}
/* the photo picker: real photos first, big ones, the article's main one for the front. Maps, charts, bones and drawings go to the back of the queue */
const DULL=/\b(map|range|distribution|diagram|chart|graph|skeleton|skull|jaw|fossil|cladogram|drawing|illustration|engraving|painting|stamp|logo|size comparison|comparison|schematic|plate|woodcut|sketch|model|statue|coin|cover|anatomy|x-ray|museum|specimen|preserved|collage|montage|composite|sizes|bacterial|clone librar\w*|phylogen\w*|tree of|reconstruct\w*|restoration|artist|painted|lithograph|pamphlet|figure \d|fig \d)s?\b/i;
const FIT=/\b(diagram|chart|graph|schematic|cladogram|infographic|periodic table|phylogen\w*)s?\b|\.svg$/i,txt=h=>(new DOMParser().parseFromString(h||'','text/html').body.textContent||'').replace(/\s+/g,' ').trim();
const info=p=>{const v=(p.imageinfo||[])[0],m=(v&&v.extmetadata)||{},l=txt((m.LicenseShortName||{}).value);return!v||/fair use|non-free/i.test(l)?null:{id:p.pageid,w:v.width,h:v.height,th:v.thumburl,by:[txt((m.Artist||{}).value).slice(0,60)||'Wikimedia Commons',l].filter(Boolean).join(', ')}};
const row=(f,v,cap,lead,i,base=0)=>{if(!v||v.w<420&&!/\.svg$/i.test(f))return null;const a=v.w/v.h,fit=FIT.test(f);return{f,fit,id:v.id,th:v.th,cap:(c=>c.length>120?'':c)((cap||'').split(/(?<=[^.\s]{3}[.!?])\s+(?=[A-Z“"])/)[0].trim()),by:v.by,a,s:base+(lead?3:0)-(fit?3.6:DULL.test(f+' '+(cap||''))?4:0)-(/\.png$/i.test(f)?.6:0)-(v.w<900&&!fit?2.5:0)-(a<.6||a>2.4?2.5:0)-i*.12+(cap?.4:0),big:(v.w>=1200?1.2:0)+(a>.8&&a<1.95?1:0)-(fit?9:0)}};
const CQ=p=>W_.get('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',prop:'imageinfo',iiprop:'size|extmetadata',iiextmetadatafilter:'Artist|LicenseShortName',...(SMALL?{iiprop:'size|extmetadata|url',iiurlwidth:250}:{}),...p}));
const find=async(words,n=14)=>{const c=await CQ({generator:'search',gsrnamespace:6,gsrlimit:n,gsrsearch:words+' filetype:bitmap filew:>700'}).catch(e=>{if(SMALL)throw e;return{}});return((c.query||{}).pages||[]).sort((a,b)=>a.index-b.index).map((p,i)=>{const f=p.title.replace(/^File:/,'');return/\.(svg|gif|tiff?|webm|pdf|djvu)$/i.test(f)?null:row(f,info(p),'',false,i,-1)}).filter(Boolean)};
async function pool(d){const L=(await W_.media(d.orb)).filter(m=>m.t==='i'&&!/\.(gif|tiff?|webm)$/i.test(m.f)).slice(0,24),I={};
 if(L.length){const j=await CQ({titles:L.map(m=>'File:'+m.f).join('|')});for(const p of(j.query||{}).pages||[])if(!p.missing)I[p.title.replace(/^File:/,'')]=info(p)}
 return L.map((m,i)=>row(m.f,I[m.f],m.cap,m.lead,i)).filter(Boolean)}
/* photos chosen by hand: a library number or a file name each, "-" for none, and "|words" for a label */
async function fixed(pk){const Q=pk.map(x=>{const[f,c]=x.split('|');return{f:f.trim(),c}}),ids=Q.filter(x=>/^\d+$/.test(x.f)).map(x=>x.f),nm=Q.filter(x=>x.f!=='-'&&!/^\d+$/.test(x.f)).map(x=>x.f),I={};
 for(const p of(await Promise.all([ids.length&&CQ({pageids:ids.join('|')}),nm.length&&CQ({titles:nm.map(n=>'File:'+n).join('|')})])).flatMap(j=>((j||{}).query||{}).pages||[]))if(!p.missing){const f=p.title.replace(/^File:/,'');I[f]=I[p.pageid]=[f,info(p)]}
 return Q.map(x=>{const v=I[x.f];return v&&v[1]?row(v[0],v[1],x.c||'',false,0):null})}
async function pick(d){if(d.done)return;d.done=1;const S=[d.hero,d.p1,d.p2],put=(slot,x)=>{if(x){slot[0]=x.f;slot[2]=x.by;slot[6]=x.cap;slot[7]=x.fit}};
 if(d.pk){const P=await fixed(d.pk);P.forEach((x,i)=>put(S[i],x));d.hl=P[0]&&P[0].cap}
 else{const all=await pool(d); /* not enough good ones in the article: look the name up in the photo library itself */
  if(all.filter(x=>x.s>-2).length<3)for(const r of await find(`"${d.orb}"`))if(!all.some(x=>x.f===r.f))all.push(r);
  const take=(fn,min)=>{all.sort((x,y)=>fn(y)-fn(x));return all.length&&fn(all[0])>min?all.shift():null};put(d.hero,take(x=>x.s+x.big,-4));put(d.p1,take(x=>x.s,-6));put(d.p2,take(x=>x.s,-6))}
 d.ready=1}
let pg=0,busy=false;const N=()=>1+(TOPICS[cur].more||[]).length;
const fig=(p,c)=>`<figure class="pic ${c}"><div class="im${p[5]?' zoomed':''}${p[7]?' fit':''}${!p[0]?' none':''}">${im(p,960,c==='p1'?1:2)}</div><figcaption>${p[6]?`<small>${p[6].replace(/[<>&]/g,'')}</small>`:''}<h2>${p[3]}</h2><p>${p[4]}</p></figcaption></figure>`;
/* titles as big as they'll go: real letter widths, so nothing spills over, and never more than about three lines deep */
const ABC='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-',CWS=[70,74,62,74,63,46,69,75,43,40,78,43,109,78,65,74,72,66,58,48,77,68,94,72,71,59,95,85,85,92,84,81,94,101,56,72,97,78,120,95,91,80,91,95,74,81,93,95,129,92,88,81,46],tw=w=>{let s=0;for(const c of w.normalize('NFD').replace(/[\u0300-\u036f]/g,'')){const i=ABC.indexOf(c);s+=(i<0?/['’.,]/.test(c)?35:69:CWS[i])-4.5}return s/100},tsize=t=>{const Q=t.split(' ').map(tw);for(let z=10;z>2.4;z-=.2){let L=1,x=0;for(const w of Q){const a=w*z;if(a>45.2){L=99;break}if(x&&x+.24*z+a>45.2){L++;x=a}else x+=(x?.24*z:0)+a}if(L*z*.86<=26)return z.toFixed(1)}return'2.4'};
/* page one: the big picture */
const big=d=>`<div class="hero">${im(d.hero,1280)}</div><div class="veil"></div>${d.hl?`<small class="hl">${d.hl}</small>`:''}<section class="head"><h1 style="font-size:${tsize(d.t)}rem">${d.t}</h1><p>${d.intro}</p></section><section class="fc"><h2>${d.on[0]}</h2><p>${d.on[1]}</p></section><p class="wow">${d.wow}</p>${fig(d.p1,'p1')}<section class="fa"><h2>${d.a[0]}</h2><p>${d.a[1]}</p></section>${fig(d.p2,'p2')}<div class="nums">${d.n.map(([a,b])=>`<div><b${a.length>6?' class="long"':''}>${a}</b>${b}</div>`).join('')}</div>`;
/* later pages: four columns. Words take what they need and each photo stretches to fill the rest, so any topic fits */
const part=x=>x.t?`<section class="ttl"><h1>${x.t}</h1><p>${x.i}</p></section>`:x.pic?`<figure class="g${x.top?' top':''}${x.end?' end':''}"><div class="im">${im(x.pic,960)}</div>${x.h?`<figcaption><h2>${x.h}</h2><p>${x.x}</p></figcaption>`:''}</figure>`:`<section${x.low?' class="low"':''}><h2>${x.h}</h2><p>${x.x}</p></section>`;
const later=s=>`<div class="cols${s.line?' short':''}">${s.cols.map(c=>`<div class="col">${c.map(part).join('')}</div>`).join('')}</div>${s.line?`<div class="line">${s.line.map(([d,x])=>`<div class="ev"><b>${d}</b>${x}</div>`).join('')}</div>`:''}`;
const ARW=d=>`<svg viewBox="0 0 24 24"><path d="${d>0?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}"/></svg>`;
function draw(n){pg=n;const d=TOPICS[cur],s=n?d.more[n-1]:null,c=s?s.c:d.c;sp.style.cssText=`--bg:${c[0]};--fg:${c[1]};--ac:${c[2]}`;sp.className=n?'later':(d.light&&!d.soft?'light ':'')+(d.bleed?'bleed':'');
 sp.innerHTML=(s?later(s):big(d))+`<div class="gutter"></div>${d.soft?'<button class="soft">Not fully checked yet</button>':''}${n+1<N()?`<button class="turn nx" aria-label="Turn the page">${ARW(1)}</button>`:''}${n?`<button class="turn pv" aria-label="Turn back a page">${ARW(-1)}</button>`:''}`;
 $('#pg').hidden=N()<2;$('#pg span').textContent=`${n+1} of ${N()}`;$('#pg .a').disabled=!n;$('#pg .b').disabled=n+1>=N();try{history.replaceState(null,'','#'+encodeURIComponent(cur)+(n?'/'+(n+1):''))}catch(e){}size()}
/* ---------- turning the page ---------- */
async function turn(dir){const n=pg+dir;if(busy||n<0||n>=N())return;const max=()=>Math.max(0,W()-vw),reading=phone&&mode==='read',to=()=>reading?(dir>0?0:max()):0;
 if(calm||!sp.animate){draw(n);strip.scrollLeft=to();return}
 busy=true;const r=sp.getBoundingClientRect(),k=r.width/W(),was=sp.cloneNode(true),keep=sp.style.transform;draw(n);sp.style.transform=keep;const now=sp.cloneNode(true),P=dir>0?was:now,Q=dir>0?now:was;
 const half=(el,right,cls)=>{const h=document.createElement('div');h.className='half '+cls;const c=el.cloneNode(true);c.style.transform=c.style.transition='none';c.style.left=right?'-100rem':'0';h.append(c);return h},L=document.createElement('div'),leaf=document.createElement('div');L.id='flip';leaf.className='leaf';leaf.append(half(P,true,'front'),half(Q,false,'back'));L.append(half(P,false,'l'),half(Q,true,'r'),leaf);
 const at=x=>`translate(${x}px,${r.top}px) scale(${k})`;L.style.transform=at(r.left);document.body.append(L);sp.style.visibility='hidden';if(reading){strip.style.scrollSnapType='none';strip.scrollLeft=to()}
 const o={duration:950,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'},a='rotateY(0deg)',b='rotateY(-180deg)';if(reading)L.animate([{transform:at(r.left)},{transform:at(-to())}],o);
 leaf.querySelectorAll('.half').forEach(h=>h.animate([{filter:'brightness(1)'},{filter:'brightness(.55)',offset:.5},{filter:'brightness(1)'}],{duration:950}));
 await leaf.animate(dir>0?[{transform:a},{transform:b}]:[{transform:b},{transform:a}],o).finished.catch(()=>{});sp.style.visibility='';if(reading)strip.scrollLeft=to();L.remove();strip.style.scrollSnapType='';busy=false}
sp.addEventListener('click',e=>{const t=e.target.closest('.turn');if(t){e.stopImmediatePropagation();turn(t.classList.contains('nx')?1:-1)}},true);
let t0=null;strip.addEventListener('touchstart',e=>{const c=e.touches[0];t0=e.touches.length>1?null:{x:c.clientX,y:c.clientY,X:c.clientX,Y:c.clientY,s:strip.scrollLeft}},{passive:true});
strip.addEventListener('touchmove',e=>{if(t0){const c=e.touches[0];t0.X=c.clientX;t0.Y=c.clientY}},{passive:true});
for(const ev of['touchend','touchcancel'])strip.addEventListener(ev,()=>{if(!t0||busy)return;const dx=t0.X-t0.x,dy=t0.Y-t0.y,s=t0.s;t0=null;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.3)return;const max=Math.max(0,W()-vw);if(mode==='whole'||(dx<0&&s>=max-6)||(dx>0&&s<=6))turn(dx<0?1:-1)},{passive:true});
function fill(k,n=0){cur=TOPICS[k]?k:'octopus';const d=TOPICS[cur];document.title=d.t+' · The Orb of Knowledge, as a book';
 $('#home').href='../../#t/'+encodeURIComponent(d.orb);$('#askb').href='../../#about/'+encodeURIComponent(d.orb);$('#tabs').innerHTML=Object.entries(TOPICS).filter(([,x])=>x.group===d.group).map(([q,x])=>`<a href="#${encodeURIComponent(q)}" class="${q===cur?'on':''}">${x.t}</a>`).join('')+(!d.group||d.group==='volcanoes'?'<a href="../">Volcano</a>':'');
 {const T=$('#tabs'),o=T.querySelector('.on'),mid=()=>{if(o&&o.isConnected)T.scrollLeft=o.offsetLeft-T.offsetLeft-(T.clientWidth-o.offsetWidth)/2};mid();document.fonts&&document.fonts.ready.then(mid);setTimeout(mid,400)}
 const cr=p=>!p[0]?'':`<p><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[0].replace(/ /g,'_'))}" target="_blank" rel="noopener">${p[0].replace(/\.\w+$/,'')}</a>, ${p[2]}</p>`;
 $('#sheet .in').innerHTML=`<button class="rb x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>Where this comes from</h2>${d.soft?'<p class="nb">I wrote this page from what I know, and it hasn’t been checked line by line yet. These are good places to check it.</p>':''}<ol class="sl">${d.s.map(([a,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${a}</a></li>`).join('')}</ol><h3>Pictures</h3><div class="cr">${[d.hero,d.p1,d.p2,...(d.more||[]).flatMap(s=>s.cols.flat().filter(x=>x.pic).map(x=>x.pic))].map(cr).join('')}</div>`;draw(Math.min(Math.max(0,n),N()-1));strip.scrollLeft=0;if(d.soft&&!d.done)pick(d).catch(()=>{}).then(()=>{if(TOPICS[cur]===d){const x=strip.scrollLeft;fill(cur,pg);strip.scrollLeft=x}});for(const s of d.more||[])for(const x of s.cols.flat())if(x.pic)new Image().src=F(x.pic[0],960)}
/* ---------- same page sizes, swiping and zooming as the volcano spread ---------- */
let u=.6,mode='',vw=0,vh=0,phone=false,ST=[0];const W=()=>2000*u,H=()=>1000*u;
function size(){vw=strip.clientWidth;vh=innerHeight;const wide=Math.min((vw-36)/2000,(vh-90)/1000),page=vw<vh&&vw/1000>=.7;phone=wide<.6;B.classList.toggle('phone',phone);u=!phone?wide:page?vw/1000:Math.max(vh>520?.52:.56,Math.min(vh/1000,vw/(vw>vh?1000:520)));R.style.fontSize=u*10+'px';B.classList.toggle('tall',phone&&H()>vh+2);
 const max=Math.max(0,W()-vw);ST=(page?[0,1000]:[0,490,1005,2000]).map(x=>Math.min(x*u,max)).filter((x,i,a)=>!i||x-a[i-1]>140*u);if(ST.length>1||max>4)ST[Math.max(1,ST.length-1)]=max;sp.querySelectorAll('.stop').forEach(e=>e.remove());for(const x of ST){const i=document.createElement('i');i.className='stop';i.style.left=x+'px';sp.append(i)}$('#whole').hidden=!phone||(max<3&&H()<=vh+2)}
const whole=()=>{const s=Math.min((vw-16)/W(),(vh-90)/H(),1);return[s,(vw-W()*s)/2+strip.scrollLeft,(vh-H()*s)/2-(vh-H())/2]},go=(t,ms)=>{sp.style.transition=ms?`transform ${ms}ms var(--ease)`:'none';sp.style.transform=t;if(!ms)sp.offsetWidth},tf=(s,x,y)=>`translate(${x}px,${y}px) scale(${s})`;
function setMode(m,ms=600,x=null){mode=m;B.classList.toggle('far',phone&&m==='whole');if(!phone){B.classList.remove('read');go('none',0);return}if(m==='whole'){B.classList.remove('read');go(tf(...whole()),ms)}else{if(x!==null){strip.scrollLeft=x;go(tf(...whole()),0)}go('translate(0px,0px) scale(1)',ms);clearTimeout(setMode.t);setMode.t=setTimeout(()=>{if(mode==='read'){B.classList.add('read');sp.style.transition=sp.style.transform=''}},ms)}}
$('#whole').onclick=()=>mode==='read'?setMode('whole'):setMode('read',600,strip.scrollLeft);
sp.addEventListener('click',e=>{if(!phone||mode!=='whole')return;const r=sp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W()-vw/2;setMode('read',600,[...ST].sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0])});
const step=d=>{const x=strip.scrollLeft,t=d>0?ST.find(v=>v>x+9):[...ST].reverse().find(v=>v<x-9);if(t!==undefined&&phone&&mode==='read')strip.scrollTo({left:t,behavior:calm?'auto':'smooth'});else turn(d)},sheet=$('#sheet');
addEventListener('keydown',e=>{if(e.key==='Escape')sheet.hidden=true;if(sheet.hidden&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
/* trusted places to check a page: the same shelf the orb uses */
async function shelf(d){if(d.shelf)return;d.shelf=1;const M=await import('../../src/page.js'),P=await M.page(d.orb),R=[],see=new Set(),add=r=>{if(r&&r.url&&!see.has(r.name)&&R.length<8){see.add(r.name);R.push([r.name+(r.year?', '+r.year:''),r.url])}};add(await M.shelf(P,d.t).catch(()=>null));P.ext.slice(0,3).forEach(add);M.best(P,8).forEach(add);d.s=R;if(TOPICS[cur]===d)sheet.querySelector('.sl').innerHTML=R.map(([a,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${a.replace(/[<>&]/g,'')}</a></li>`).join('')}
sp.addEventListener('click',e=>{if(e.target.closest('.soft')){e.stopImmediatePropagation();$('#src').click()}},true);
$('#src').onclick=()=>{const d=TOPICS[cur];if(d.soft&&!d.s.length){sheet.querySelector('.sl').innerHTML='<li>Finding them…</li>';shelf(d).catch(()=>{sheet.querySelector('.sl').innerHTML='<li>Couldn’t load the list. Check your connection and try again.</li>';d.shelf=0})}sheet.hidden=false;sheet.querySelector('.in').scrollTop=0};sheet.onclick=e=>{if(e.target===sheet||e.target.closest('.x'))sheet.hidden=true};
$('#pg .a').onclick=()=>turn(-1);$('#pg .b').onclick=()=>turn(1);
const start=async()=>{const[k0,n]=location.hash.slice(1).split('/'),k=decodeURIComponent(k0);await need(k).catch(()=>{});fill(k,(+n||1)-1);setMode(phone?'read':'whole',0)};addEventListener('hashchange',start);let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{const f=strip.scrollLeft/W();size();setMode(phone?(mode==='whole'&&B.classList.contains('far')?'whole':'read'):'whole',0);strip.scrollLeft=f*W()},120)});
const tool=new URLSearchParams(location.search).get('tool');if(tool)import('./tools.js?v=16').then(m=>m.run(tool,{TOPICS,need,pick,pool,find,fixed,W_,art,setList:async()=>{SMALL=Date.now();LIST=await get('list.json?v='+Date.now());return LIST}}));else start();
