/* ---------- Your character ----------
   A look is a few small numbers, each one a choice from the lists below, plus a photo if you want one. Nothing is tied to being a man or a woman: everything goes with everything.
   The photo is cropped and shrunk on the phone and goes straight to the TV. It never goes to a server */
const SKIN=[['#fbe0cf','#e0b49b','#efcbb5'],['#f0c8ae','#cf9c7e','#e0b296'],['#e3ad86','#bb8058','#d0976e'],['#cf9266','#a86c42','#bd8055'],['#b67b50','#8c5733','#a46a42'],['#925c3b','#6b3f25','#804e31'],['#70432a','#4d2b19','#613822'],['#4f2e1f','#321b11','#432619'],['#8fdc6a','#5fae40','#77c653'],['#6fb9ef','#3f86c4','#569fd9'],['#c9a3f2','#9a6fcc','#b58ae3']];
const HAIRS=[['none','Bald'],['buzz','Buzz cut'],['short','Short'],['quiff','Quiff'],['slick','Slicked'],['comb','Thinning'],['mullet','Mullet'],['afro','Afro'],['curls','Big curls'],['locs','Locs'],['braids','Braids'],['waves','Wavy'],['long','Long'],['bob','Bob and fringe'],['topbun','Top bun'],['hijab','Hijab']];
const HCOL=[['#17121a','#3b3340','#17121a'],['#3b2416','#5c3a24','#3b2416'],['#7a4a22','#9c6633','#5f3817'],['#b4481c','#dd6a2c','#8f3512'],['#e3bd55','#f6e08e','#8a6426'],['#a9a9b3','#d6d6de','#85858f'],['#e85a9b','#ff9cc6','#b83a75'],['#2f6fde','#7aa8ff','#1f4fa8'],['#1f9d55','#63d492','#14703b'],['#8a4fd8','#b98cf2','#6233a3']];
const FACES=[['','Nothing'],['stubble','Stubble'],['tache','Moustache'],['curl','Curly moustache'],['beard','Big beard'],['lash','Lashes'],['freckles','Freckles'],['old','Laugh lines']];
const EXTRAS=[['','Nothing'],['glasses','Glasses'],['bad','Sunnies'],['aid','Hearing aid'],['hoop','Hoops'],['patch','Eye patch'],['aidglasses','Glasses and hearing aid']];
const HATS=[['','No hat'],['cap','Cap'],['beanie','Beanie'],['turban','Turban'],['beret','Beret'],['crown','Crown'],['tricorn','Pirate'],['fedora','Fedora'],['toque','Chef'],['horns','Viking']];
const TOPS=[['shirt','Shirt'],['singlet','Singlet'],['bow','Bow tie'],['chain','Blazer'],['collar','Space suit'],['chef','Chef whites'],['gem','Fancy']];
const TCOL=[['#d92a17','#a81d0e','#ff8d7a'],['#f08a24','#c76a10','#ffc285'],['#ffc53a','#d19a17','#ffe39a'],['#1f9d55','#14703b','#7fdca8'],['#1297a8','#0b6d7a','#7adbe8'],['#2f6fde','#1f4fa8','#94b9ff'],['#8a4fd8','#6233a3','#c8a6f5'],['#e0358b','#a81f63','#ff9ccb'],['#f4f1ea','#d8d3c6','#b9b2a2'],['#26232e','#17151d','#5b566b']];
/* the order of the numbers in a look: skin, hair, hair colour, face, extras, hat, top, top colour */
const PARTS=[['Skin',SKIN],['Hair',HAIRS],['Colour',HCOL],['Face',FACES],['Extras',EXTRAS],['Hats',HATS],['Outfit',TOPS],['Fabric',TCOL]];
const READY=[[2,11,1,5,4,0,3,7],[4,2,0,2,0,0,0,5],[6,7,0,0,1,0,3,2],[1,15,7,5,0,0,0,4],[3,0,0,4,0,0,1,9],[7,9,0,1,0,0,4,1],[0,14,3,6,1,0,1,3],[5,0,0,4,0,3,2,8],[2,5,5,7,3,0,2,9],[1,6,4,1,2,0,1,0],[5,10,0,5,0,0,6,6],[0,3,7,0,6,0,0,2],[8,0,0,0,0,5,4,7],[3,13,9,5,1,0,3,9]];
const PHOTO=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]{100,60000}$/;
/* anything can arrive over the air, so only whole numbers from the lists and a small jpeg get through */
function tidy(l){l=l||{};const v=Array.isArray(l.v)?l.v:[];return{v:PARTS.map((p,i)=>{const n=Math.floor(+v[i]);return n>=0&&n<p[1].length?n:0}),p:typeof l.p==='string'&&PHOTO.test(l.p)?l.p:''}}
function recipe(l,img){const v=l.v,f=FACES[v[3]][0],x=EXTRAS[v[4]][0],h=HATS[v[5]][0],hair=HAIRS[v[1]][0],hc=HCOL[v[2]],tc=TCOL[v[7]],covers=h&&h!=='crown'&&h!=='beret';
  /* under a hat, tall hair would poke through the top */
  const under=covers&&hair!=='hijab'?{quiff:'none',slick:'none',comb:'none',buzz:'none',short:'none',afro:'waves',curls:'waves',topbun:'braids',bob:'waves',long:'waves'}[hair]||hair:hair;
  return{sk:SKIN[v[0]],coat:tc,hair:under,hc:hc,neck:TOPS[v[6]][0],bowc:tc[0]==='#26232e'?'#d92a17':'#17141d',f:f==='lash',old:f==='old',stubble:f==='stubble',tache:f==='tache',curl:f==='curl',freckles:f==='freckles',beard:f==='beard'?[hc[0],hc[1]]:0,glasses:x==='glasses'||x==='aidglasses'?'#17141d':0,aid:x==='aid'||x==='aidglasses',bad:x==='bad',ear:x==='hoop'?'hoop':'',patch:x==='patch',hat:h==='beret'?'':h,beret:h==='beret'?tc[0]:0,hatc:[tc[0],tc[1]],plain:1,eye:['#3b2413','#2c6d5f','#3a5fa8'][(v[0]+v[2])%3],lip:v[0]<8?['#c8536a','#b8434a','#a8504a','#a5483f','#96413a','#8a3a3a','#7a2f35','#6b2a33'][v[0]]:SKIN[v[0]][1],prop:'none',photo:img||null}}
const roll=()=>PARTS.map((p,i)=>{const n=i===0?8:p[1].length;return(i===3||i===4||i===5)&&Math.random()<.55?0:Math.floor(Math.random()*n)});
function faceOf(src,f){if(!src)return f(null);const i=new Image();i.onload=()=>f(i);i.onerror=()=>f(null);i.src=src}
/* draws one into a canvas of any size, using only the top: 0 = all of it */
function bust(c,l,img,o,m,t,cut){const g=c.getContext('2d'),k=c.width/480;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(k,0,0,k,0,(cut||0)*k);person(c,recipe(l,img),o,m,t)}
