const $=s=>document.querySelector(s),R=document.documentElement,B=document.body,strip=$('#strip'),sp=$('#spread');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- where it all comes from ---------- */
const SRC=[
['Smithsonian Global Volcanism Program, 2026','40 to 50 eruptions are going on and off at any time, and around 20 are active on a given day. Heard Island has been on the list since 2012.','https://volcano.si.edu/gvp_currenteruptions.cfm'],
['European Commission Joint Research Centre, 2019','14.3% of people live within 100 km of a volcano that has erupted since the last ice age.','https://doi.org/10.3390/ijgi8080341'],
['US Geological Survey','Melted rock is lighter than solid rock, and whether it is runny or sticky decides what happens.','https://www.usgs.gov/faqs/how-do-volcanoes-erupt'],
['Queensland University of Technology, 2020','The pumice raft from Tonga reaches Australia, carrying millions of living things.','https://www.qut.edu.au/news?id=168028'],
['Annual Review of Earth and Planetary Sciences, 2012','How water from the sinking plate makes rock melt.','https://doi.org/10.1146/annurev-earth-042711-105310'],
['University of Oxford, Earth Sciences','How sea water gets locked into the plate and carried down.','https://www.earth.ox.ac.uk/node/3870156'],
['US Geological Survey','The soft drink bottle, and why gas makes volcanoes explode.','https://pubs.usgs.gov/gip/19/downloads/Chapter_1/Activities/SodaBottle_volcano.pdf'],
['US Geological Survey','What volcanic ash is made of.','https://volcanoes.usgs.gov/volcanic_ash/ash.html'],
['Science, 2022','The cloud from Tonga reached 57 km.','https://doi.org/10.1126/science.abo4076'],
['US Geological Survey','How eruptions are measured, with the ash from St Helens, Pinatubo and Yellowstone. Tambora is one step up from Pinatubo on the same scale.','https://www.usgs.gov/observatories/yvo/news/volcanic-explosivity-index-a-tool-comparing-sizes-explosive-volcanic'],
['Progress in Physical Geography, 2003','Tambora in 1815, and the year without a summer that came after it.','https://doi.org/10.1191/0309133303pp379ra'],
['NSW Government, Greater Sydney Water Strategy','Sydney Harbour holds about 500 billion litres, which is half a cubic kilometre.','https://www.water.dcceew.nsw.gov.au/sites/default/files/2025-08/greater-sydney-water-strategy.pdf'],
['Geology, 2020','Budj Bim erupted about 37,000 years ago. If the story remembers it, it is one of the oldest anywhere.','https://doi.org/10.1130/G47166.1']];
$('#sheet ol').innerHTML=SRC.map(([a,b,u],i)=>`<li id="s${i+1}"><i>${i+1}</i><div><a href="${u}" target="_blank" rel="noopener">${a}</a><span>${b}</span></div></li>`).join('');
const C=(t,by,f)=>`<p>${t} <a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${by}</a></p>`;
$('#sheet .cr').innerHTML='<p>The underground picture was drawn for this page. The two eruptions are real photos. The yellow sky behind Mount St Helens and the movement were added.</p>'+C('Mount St Helens, 18 May 1980:','Austin Post, US Geological Survey, public domain','MSH80_eruption_mount_st_helens_05-18-80-dramatic-edit.jpg')+C('Kīlauea, 28 June 2018:','US Geological Survey, public domain','Kilauea_Fissure_8_cone_erupting_on_6-28-2018.jpg')+C('Ash from Mount Soufrière under a microscope:','F. Martin Duncan, York Museums Trust, public domain','Volcanic_dust_Mount_Soufriere_YORYM-TA0019.jpg')+C('Pumice from Mount St Helens, cut out of its background:','James St. John','Pumice_(Mt._St._Helens,_Washington_State,_USA)_1.jpg').replace('</p>',', <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a></p>');
const sheet=$('#sheet');let from=null;const openS=n=>{from=document.activeElement;sheet.hidden=false;sheet.querySelectorAll('li').forEach((l,i)=>l.classList.toggle('on',i+1===n));const l=n&&$('#s'+n);sheet.querySelector('.in').scrollTop=0;if(l)l.scrollIntoView({block:'center'});sheet.querySelector('.x').focus({preventScroll:true})},shutS=()=>{sheet.hidden=true;from&&from.focus({preventScroll:true})};
$('#src').onclick=()=>openS(0);sheet.onclick=e=>{if(e.target===sheet||e.target.closest('.x'))shutS()};sp.addEventListener('click',e=>{const n=e.target.closest('.n');if(n){e.preventDefault();e.stopPropagation();openS(+n.textContent)}});
/* ---------- tap a photo to see the real thing ---------- */
const PIC=[['kil_full.webp?v=1','Kīlauea, Hawaii, 28 June 2018.','US Geological Survey','Kilauea_Fissure_8_cone_erupting_on_6-28-2018.jpg'],['helens.webp?v=1','Mount St Helens, 18 May 1980. This is the photo as it was taken, before we cut it out.','Austin Post, US Geological Survey','MSH80_eruption_mount_st_helens_05-18-80-dramatic-edit.jpg'],['ash.webp?v=1','Ash from Mount Soufrière, under a microscope.','F. Martin Duncan, York Museums Trust','Volcanic_dust_Mount_Soufriere_YORYM-TA0019.jpg']],pic=$('#pic');
sp.addEventListener('click',e=>{const b=e.target.closest('.zoom');if(!b)return;e.stopPropagation();e.preventDefault();from=b;const[s,t,by,f]=PIC[+b.dataset.p],i=pic.querySelector('img');i.src=s;i.alt=t;pic.querySelector('figcaption').innerHTML=`${t} <a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${by}</a>`;pic.hidden=false;pic.querySelector('.x').focus({preventScroll:true})});
const shutP=()=>{pic.hidden=true;from&&from.focus({preventScroll:true})};pic.onclick=e=>{if(!e.target.closest('a'))shutP()};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!pic.hidden)shutP();else if(!sheet.hidden)shutS()}});

/* ---------- size: one page size drives everything ---------- */
let u=.6,mode='',vw=0,vh=0,phone=false,ST=[0];const W=()=>2000*u,H=()=>1000*u;
function size(){vw=strip.clientWidth;vh=innerHeight;const wide=Math.min((vw-36)/2000,(vh-90)/1000),page=vw<vh&&vw/1000>=.7;phone=wide<.6;B.classList.toggle('phone',phone);
  u=!phone?wide:page?Math.min(vw,vh)/1000:Math.max(vh>520?.52:.56,Math.min(vh/1000,vw/(vw>vh?1000:520)));R.style.fontSize=u*10+'px';B.classList.toggle('tall',phone&&H()>vh+2);
  const max=Math.max(0,W()-vw);ST=(page?[0,1000]:[0,490,955,2000]).map(x=>Math.min(x*u,max)).filter((x,i,a)=>!i||x-a[i-1]>140*u);if(ST.length>1||max>4)ST[Math.max(1,ST.length-1)]=max;
  sp.querySelectorAll('.stop').forEach(e=>e.remove());for(const x of ST){const i=document.createElement('i');i.className='stop';i.style.left=x+'px';sp.append(i)}$('#whole').hidden=!phone||(max<3&&H()<=vh+2)}
const step=d=>{const x=strip.scrollLeft,t=d>0?ST.find(v=>v>x+9):[...ST].reverse().find(v=>v<x-9);if(t!==undefined)strip.scrollTo({left:t,behavior:calm?'auto':'smooth'})};
addEventListener('keydown',e=>{if(mode==='read'&&sheet.hidden&&pic.hidden&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
let wl=0;strip.addEventListener('wheel',e=>{if(mode!=='read'||ST.length<2||B.classList.contains('tall')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();const n=performance.now();if(n-wl>520&&Math.abs(e.deltaY)>4){wl=n;step(e.deltaY)}},{passive:false});
const whole=()=>{const s=Math.min((vw-16)/W(),(vh-90)/H(),1);return[s,(vw-W()*s)/2+strip.scrollLeft,(vh-H()*s)/2-(phone?Math.max(0,(vh-H())/2):(vh-H())/2)]};
const tf=(s,x,y)=>`translate(${x}px,${y}px) scale(${s})`;
const RECT='polygon(-3% -3%,50% -3%,103% -3%,103% 112%,50% 112%,-3% 112%)',HEX='polygon(65.750% 15.450%,77.500% 1.900%,89.250% 15.450%,89.250% 42.550%,77.500% 56.100%,65.750% 42.550%)';
const go=(t,ms)=>{sp.style.transition=ms?`transform ${ms}ms var(--ease),clip-path ${ms}ms var(--ease)`:'none';sp.style.transform=t;if(!ms)sp.offsetWidth};
function setMode(m,ms=700,x=null){const was=mode;mode=m;
  B.classList.toggle('far',phone&&m==='whole');if(!phone){B.classList.remove('read');go('none',0);return}
  $('#whole').setAttribute('aria-label',m==='read'?'See both pages':'Go closer');
  if(m==='whole'){B.classList.remove('read');const[s,a,b]=whole();go(tf(s,a,b),ms)}
  else{if(x!==null){strip.scrollLeft=x;const[s,a,b]=whole();go(tf(s,a,b),0)}go('translate(0px,0px) scale(1)',ms);clearTimeout(setMode.t);setMode.t=setTimeout(()=>{if(mode==='read'){B.classList.add('read');sp.style.transition=sp.style.transform=''}},ms)}}
$('#whole').onclick=()=>mode==='read'?setMode('whole'):setMode('read',700,strip.scrollLeft);
sp.addEventListener('click',e=>{if(!phone||mode!=='whole'||e.defaultPrevented)return;const r=sp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W()-vw/2;setMode('read',700,[...ST].sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0])});

/* ---------- photos that move ---------- */
function alive(box,src,flow,amp,speed){const img=box.querySelector('img')||{style:{}};if(calm)return;const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
  const L=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s});
  Promise.all([L(src),L(flow)]).then(([a,b])=>{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
    gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D a,b;uniform float t;uniform vec2 k;void main(){vec3 f=texture2D(b,v).rgb;vec2 d=(f.rg*2.-1.)*f.b*k;float n=.42*sin(v.x*6.3+1.7*sin(v.y*5.1)),q=fract(t+n),r=fract(q+.5);vec4 A=texture2D(a,v-d*(q-.5)),C=texture2D(a,v-d*(r-.5)+vec2(.0007));gl_FragColor=mix(A,C,abs(q*2.-1.));}`));
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
    [[a,true],[b,false]].forEach(([im,pm],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pm);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)});
    gl.uniform1i(gl.getUniformLocation(p,'a'),0);gl.uniform1i(gl.getUniformLocation(p,'b'),1);gl.uniform2f(gl.getUniformLocation(p,'k'),amp/a.width,amp/a.height);const T=gl.getUniformLocation(p,'t');
    cv.width=a.width;cv.height=a.height;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);let on=true,t0=0;box.append(cv);new IntersectionObserver(e=>on=e[0].isIntersecting).observe(box);cv.addEventListener('webglcontextlost',()=>{cv.remove();img.style.visibility=''});
    const f=t=>{requestAnimationFrame(f);if(!on||document.hidden||t-t0<30)return;t0=t;gl.uniform1f(T,t/1000*speed);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);img.style.visibility='hidden'};requestAnimationFrame(f)}).catch(()=>{})}
alive($('#cloud'),'cloud.webp?v=1','flow.png?v=1',74,.13);alive($('#kil'),'kilauea.webp?v=1','kflow.png?v=1',46,.22);
alive($('#m1'),'m1.webp?v=1','m1f.png?v=1',44,.30);alive($('#m2'),'m2.webp?v=1','m2f.png?v=1',26,.24);

/* ---------- opening: a tile from the orb unfolds into the spread ---------- */
size();const im=$('.art');const ready=Promise.race([Promise.all([im.decode?im.decode().catch(()=>{}):0,document.fonts.ready]),new Promise(r=>setTimeout(r,6000))]);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
ready.then(async()=>{if(calm||new URLSearchParams(location.search).has('still')){B.classList.remove('wait');setMode(phone?'read':'whole',0);busy=false;return}
  const[s,a,b]=phone?whole():[1,0,0];sp.style.clipPath=HEX;sp.style.transform='none';const r=sp.getBoundingClientRect(),K=Math.min(.56*vw,300)/(.235*W());go(tf(K,vw/2-.775*W()*K-r.left,vh/2-.29*H()*K-r.top),0);B.classList.remove('wait');await wait(700);
  sp.style.clipPath=RECT;go(phone?tf(s,a,b):'translate(0px,0px) scale(1)',1100);mode='whole';await wait(1150);sp.style.clipPath='';if(phone){await wait(450);if(mode==='whole')setMode('read',900,0);await wait(950)}else setMode('whole',0);busy=false});
let rs,busy=true;const fit=()=>{clearTimeout(rs);rs=setTimeout(()=>{if(busy)return fit();const f=strip.scrollLeft/W(),was=phone;size();if(phone){if(mode==='read'||!was){B.classList.add('read');mode='read';sp.style.transition=sp.style.transform='';strip.scrollLeft=f*W()}else setMode('whole',0)}else setMode('whole',0)},120)};addEventListener('resize',fit);
window.book={setMode,size,get mode(){return mode}};
