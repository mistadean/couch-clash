const $=s=>document.querySelector(s),R=document.documentElement,B=document.body,strip=$('#strip'),sp=$('#spread'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const F=(n,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width='+w;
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
 s:[['Natural History Museum, London','https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html'],['PBS Nature','https://www.pbs.org/wnet/nature/group/other-species/octopus/'],['National Geographic','https://www.nationalgeographic.com/magazine/article/octopus-anatomy-cephalopod-disguise-evolution']]},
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
 n:[['2.3 million','blocks of stone, roughly'],['147 metres','tall when it was new'],['4,500 years','old, give or take'],['?','How did they lift the last blocks to the top? Nobody is sure']],
 s:[['Egypt Exploration Society','https://www.ees.ac.uk/resource/who-built-the-egyptian-pyramids.html'],['Archaeology magazine, 2025','https://archaeology.org/issues/november-december-2025/collection/great-pyramid-of-giza/secrets-of-the-seven-wonders/'],['National Geographic, on the diary','https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt'],['Discover magazine','https://www.discovermagazine.com/giza-pyramids-1153']]},
coffee:{t:'Coffee',orb:'Coffee',c:['#1c1310','#fbf0e2','#f0a860'],
 hero:['A small cup of coffee.JPG','50% 40%','Julius Schorzman, CC BY-SA 2.0'],
 intro:'The seed of a red fruit, roasted until it’s brown and drowned in hot water.',
 wow:'The first known coffee drinkers wanted to stay awake for prayers.',
 on:['It started in Yemen','That was in the 1400s, with Sufi worshippers who prayed through the night. The plant came from Ethiopia, across the sea.'],
 p1:['Coffee berries.jpg','50% 50%','Cornellier, CC BY-SA 4.0','It isn’t a bean','Coffee grows as a fruit called a cherry. The “bean” is the seed inside it.'],
 a:['Named after a port','Mocha was the harbour in Yemen that coffee sailed from. The name stuck.'],
 p2:['Palestinian women grinding coffee beans.jpg','50% 35%','Keystone View Company, public domain','Before the machine','Grinding used to be done by hand. These women were photographed in the early 1900s.'],
 n:[['1400s','first brewed in Yemen'],['1600s','coffee houses open across Europe'],['1,000 years','ago, people in Ethiopia were eating it in fried cakes'],['2','seeds in most cherries']],
 s:[['University of California, Irvine','https://news.uci.edu/?p=26182'],['National University of Singapore, Middle East Institute','https://mei.nus.edu.sg/wp-content/uploads/2018/02/The-Story-of-Coffee-in-the-Middle-East2.pdf'],['Britannica','https://www.britannica.com/topic/coffee']]}};
/* ---------- pour a topic into the design ---------- */
let cur='octopus';const im=(p,w,cls='')=>`<img src="${F(p[0],w)}" alt="" style="object-position:${p[1]}">`;
function fill(k){cur=TOPICS[k]?k:'octopus';const d=TOPICS[cur];sp.style.cssText=`--bg:${d.c[0]};--fg:${d.c[1]};--ac:${d.c[2]}`;document.title=d.t+' · The Orb of Knowledge, as a book';
 const pic=(p,c)=>`<figure class="pic ${c}"><div class="im${p[5]?' zoomed':''}">${im(p,960)}</div><figcaption><h2>${p[3]}</h2><p>${p[4]}</p></figcaption></figure>`;
 sp.className=(d.light?'light ':'')+(d.bleed?'bleed':'');sp.innerHTML=`<div class="hero">${im(d.hero,1280)}</div><div class="veil"></div><section class="head"><h1>${d.t}</h1><p>${d.intro}</p></section><section class="fc"><h2>${d.on[0]}</h2><p>${d.on[1]}</p></section><p class="wow">${d.wow}</p>${pic(d.p1,'p1')}<section class="fa"><h2>${d.a[0]}</h2><p>${d.a[1]}</p></section>${pic(d.p2,'p2')}<div class="nums">${d.n.map(([a,b])=>`<div><b${a.length>6?' class="long"':''}>${a}</b>${b}</div>`).join('')}</div><div class="gutter"></div>`;
 $('#home').href='../../#t/'+encodeURIComponent(d.orb);$('#tabs').innerHTML=Object.entries(TOPICS).map(([q,x])=>`<a href="#${q}" class="${q===cur?'on':''}">${x.t}</a>`).join('')+'<a href="../">Volcano</a>';
 const cr=p=>`<p><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[0].replace(/ /g,'_'))}" target="_blank" rel="noopener">${p[0].replace(/\.\w+$/,'')}</a>, ${p[2]}</p>`;
 $('#sheet .in').innerHTML=`<button class="rb x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>Where this comes from</h2><ol>${d.s.map(([a,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${a}</a></li>`).join('')}</ol><h3>Pictures</h3><div class="cr">${[d.hero,d.p1,d.p2].map(cr).join('')}</div>`;size();strip.scrollLeft=0}
/* ---------- same page sizes, swiping and zooming as the volcano spread ---------- */
let u=.6,mode='',vw=0,vh=0,phone=false,ST=[0];const W=()=>2000*u,H=()=>1000*u;
function size(){vw=strip.clientWidth;vh=innerHeight;const wide=Math.min((vw-36)/2000,(vh-90)/1000),page=vw<vh&&vw/1000>=.7;phone=wide<.6;B.classList.toggle('phone',phone);u=!phone?wide:page?vw/1000:Math.max(vh>520?.52:.56,Math.min(vh/1000,vw/(vw>vh?1000:520)));R.style.fontSize=u*10+'px';B.classList.toggle('tall',phone&&H()>vh+2);
 const max=Math.max(0,W()-vw);ST=(page?[0,1000]:[0,490,1005,2000]).map(x=>Math.min(x*u,max)).filter((x,i,a)=>!i||x-a[i-1]>140*u);if(ST.length>1||max>4)ST[Math.max(1,ST.length-1)]=max;sp.querySelectorAll('.stop').forEach(e=>e.remove());for(const x of ST){const i=document.createElement('i');i.className='stop';i.style.left=x+'px';sp.append(i)}$('#whole').hidden=!phone||(max<3&&H()<=vh+2)}
const whole=()=>{const s=Math.min((vw-16)/W(),(vh-90)/H(),1);return[s,(vw-W()*s)/2+strip.scrollLeft,(vh-H()*s)/2-(vh-H())/2]},go=(t,ms)=>{sp.style.transition=ms?`transform ${ms}ms var(--ease)`:'none';sp.style.transform=t;if(!ms)sp.offsetWidth},tf=(s,x,y)=>`translate(${x}px,${y}px) scale(${s})`;
function setMode(m,ms=600,x=null){mode=m;B.classList.toggle('far',phone&&m==='whole');if(!phone){B.classList.remove('read');go('none',0);return}if(m==='whole'){B.classList.remove('read');go(tf(...whole()),ms)}else{if(x!==null){strip.scrollLeft=x;go(tf(...whole()),0)}go('translate(0px,0px) scale(1)',ms);clearTimeout(setMode.t);setMode.t=setTimeout(()=>{if(mode==='read'){B.classList.add('read');sp.style.transition=sp.style.transform=''}},ms)}}
$('#whole').onclick=()=>mode==='read'?setMode('whole'):setMode('read',600,strip.scrollLeft);
sp.addEventListener('click',e=>{if(!phone||mode!=='whole')return;const r=sp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W()-vw/2;setMode('read',600,[...ST].sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0])});
const step=d=>{const x=strip.scrollLeft,t=d>0?ST.find(v=>v>x+9):[...ST].reverse().find(v=>v<x-9);if(t!==undefined)strip.scrollTo({left:t,behavior:calm?'auto':'smooth'})},sheet=$('#sheet');
addEventListener('keydown',e=>{if(e.key==='Escape')sheet.hidden=true;if(mode==='read'&&sheet.hidden&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
$('#src').onclick=()=>{sheet.hidden=false;sheet.querySelector('.in').scrollTop=0};sheet.onclick=e=>{if(e.target===sheet||e.target.closest('.x'))sheet.hidden=true};
const start=()=>{fill(location.hash.slice(1));setMode(phone?'read':'whole',0)};addEventListener('hashchange',start);let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{const f=strip.scrollLeft/W();size();setMode(phone?(mode==='whole'&&B.classList.contains('far')?'whole':'read'):'whole',0);strip.scrollLeft=f*W()},120)});start();
