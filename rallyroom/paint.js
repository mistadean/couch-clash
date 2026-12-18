import {games,colours} from './kit.js'
const TAU=Math.PI*2
const crop=[[.686,.304,.365],[.664,.323,.393],[.67,.267,.364],[.647,.307,.45]]
export class Renderer{
 constructor(canvas){
  this.c=canvas.getContext('2d')
  this.pics=games.map(g=>{const img=new Image();img.src=g.id+'.webp';return img})
  this.specks=Array.from({length:165},()=>[Math.random()*1440,Math.random()*810,Math.random()*3+1])
  this.parts=[]
 }
 start(id,players){this.id=id;this.people=players;this.parts=[]}
 rect(x,y,w,h,fill,r=0,edge=null,line=2){
  const c=this.c;c.fillStyle=fill;c.beginPath()
  if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
  c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=line;c.stroke()}
 }
 circle(x,y,r,fill,edge=null,stroke=2){
  const c=this.c;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill()
  if(edge){c.strokeStyle=edge;c.lineWidth=stroke;c.stroke()}
 }
 path(points,fill,stroke=null,width=2){
  const c=this.c;c.beginPath();for(let j=0;j<points.length;j+=2)j?c.lineTo(points[j],points[j+1]):c.moveTo(points[j],points[j+1])
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 gradient(y,len,...col){const f=this.c.createLinearGradient(0,y,0,y+len);col.forEach((v,i)=>f.addColorStop(i/(col.length-1),v));return f}
 text(txt,x,y,size,ink='#fff',align='center',max=1330,display=false){
  const c=this.c;c.save();c.font=(display?'italic 700 '+size+'px Display':'700 '+size+'px DM')+',sans-serif'
  c.textAlign=align;c.textBaseline='middle';c.shadowColor='#00102785';c.shadowBlur=5;c.shadowOffsetY=size*.065;c.fillStyle=ink;c.fillText(txt,x,y,max);c.restore()
 }
 face(p,x,y,r){
  let i=this.people[p].face,im=this.pics[i],col=colours[p],c=this.c
  this.circle(x,y,r+5,'#072345',col,4)
  if(im.naturalWidth){
   const [cx,cy,w]=crop[i],h=im.naturalHeight;let d=w*h
   c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip()
   c.drawImage(im,im.naturalWidth*cx-d/2,h*cy-d/2,d,d,x-r,y-r,r*2,r*2);c.restore()
  }
 }
 burst(player,good){
  for(let j=0;j<25;j++){let a=Math.random()*TAU,s=Math.random()*360;this.parts.push({x:player?1080:360,y:536,dx:Math.cos(a)*s,dy:Math.sin(a)*s-195,colour:good?[colours[player],'#fff','#ffce30'][j%3]:'#ff657b',size:2+Math.random()*6,life:.8})}
 }
 backdrop(g,t){
  const c=this.c,im=this.pics[g]
  this.rect(0,0,1440,810,'#070d2b')
  if(im.naturalWidth)c.drawImage(im,0,0,1440,810)
  const wash=['#05254f4d','#110b3a8a','#031e29a6','#16468362'][g]
  this.rect(0,0,1440,810,this.gradient(0,810,'#071128ce',wash,wash,'#020a1bf2'))
  if(g>0)for(let [x,y,r] of this.specks){
   if(g===3)this.circle(x+Math.cos(y+t)*13,(y+t*23*r)%820,r*1.35,'#ffffffe3')
   else this.circle(x,(y+840-(t*12*r)%840)%840,Math.max(.3,r*(.8+.48*Math.sin(t*2+x))),g===2?'#ffdb6885':'#ffffff99')
  }
 }
 hud(m,cup){
  const t=Math.max(0,m.time)
  for(let i=0;i<2;i++){
   const x=i?945:34
   this.rect(x,28,461,92,'#030d23e8',26,'#ffffff42')
   this.face(i,x+50,74,32);this.text(this.people[i].name,x+102,cup?60:74,32,colours[i],'left',226)
   if(cup)this.text(cup[i]+' CUP PTS',x+103,94,19,'#c8d5ee','left')
   this.text(m.score[i],x+413,75,45,'white','right',88,true)
  }
  this.text(games[m.id].name.toUpperCase(),720,49,32,'#fff','center',400,true)
  const message=m.length?Math.max(0,Math.ceil(m.length-t))+'s':m.id===2?'Vault '+m.round+' / 6':'First to 3'
  this.text(message,720,94,36,m.length&&m.length-t<6?'#ffeb84':'#fff')
  if(m.length)this.rect(0,0,1440*Math.max(0,1-t/m.length),7,'#39ffb8')
 }
 ocean(m,t){
  const c=this.c
  this.rect(0,185,1440,625,this.gradient(185,625,'#159ebd','#05799d','#034877','#021331'))
  this.rect(0,117,1440,72,this.gradient(117,72,'#ffd78000','#ffd6838c'))
  for(let j=0;j<120;j++){
   const s=(j/120+t*.29)%1,y=189+s*s*620,x=(Math.sin(j*171.31)*700+720+Math.sin(t*3+j)*12)
   this.rect(x,y,16+40*s,1+1.9*s,j%5?'#aaf5ff42':'#ffedb789',2)
  }
  for(let p=0;p<2;p++){
   const x=p?1080:360,col=colours[p],pos=(z,lane)=>x+lane*(41+136*z),height=z=>189+416*z
   for(let i=-1;i<=1;i++){
    this.path([pos(0,i-.48),189,pos(0,i+.48),189,pos(1.5,i+.48),810,pos(1.5,i-.48),810],i===0?'#00dbe221':'#204a9d29')
   }
   for(let i=-1.5;i<=1.5;i++){
    const outer=Math.abs(i)>1
    this.path([pos(0,i),189,pos(1.5,i),810],null,outer?col+'cc':'#b4f8ff66',outer?4:2)
    for(let j=0;j<10;j++){let z=((j/10+t*.47)%1)**2*1.4;this.path([pos(z,i),height(z),pos(z+z*.07,i),height(z+z*.07)],null,outer?'white':'#ffffffa3',1+z*4)}
   }
   for(let j=m.row.length-1;j>=0;j--){
    const row=m.row[j],z=Math.max(0,1-(row.at-t)/2.65)**1.6,y=height(z),sc=.25+.8*z
    for(let lane=-1;lane<=1;lane++){
     const x1=pos(z,lane);c.save();c.translate(x1,y);c.scale(sc,sc)
     if(lane+1===row.boost){
      c.shadowColor='#ffbc13';c.shadowBlur=23
      this.path([-48,-20,48,-20,60,22,-60,22],'#ff9616','#ffe358',4);c.shadowBlur=0
      for(let o of [-16,4])this.path([-33,o+10,0,o-4,33,o+10,33,o+19,0,o+6,-33,o+19],'#fff7ac')
     }else if(lane+1===row.bad){
      c.save();c.scale(1,.28);this.circle(0,1,45,'#04214b99','#adfbff',4);c.restore()
      this.rect(-6,-72,12,42,'#b43149',4);this.circle(0,-75,10,'#ffdd7b','#ff3a1d',4)
      this.path([-31,-1,-22,-53,22,-53,31,-1],this.gradient(-54,54,'#ff8769','#fb2929','#af173f'),'#762045',3)
      this.path([-24,-42,24,-42,27,-25,-27,-25],'white')
      this.rect(-39,-12,78,17,'#ff4b38',8,'#931a37',3);this.rect(-15,-52,6,45,'#ffffff77',3)
     }
     c.restore()
    }
   }
   const lane=m.realLane[p]-1,xx=pos(1,lane),yy=height(1)+Math.sin(t*11)*3
   const wake=col+'77'
   this.path([xx-21,yy-5,xx+22,yy-5,xx+95,810,xx-106,810],this.gradient(yy,195,'#ffffffdb',wake,'#36cce400'))
   for(let j=0;j<40;j++){
    let u=(j*.293+t*2.8)%1
    this.circle(xx+(j%2?1:-1)*(25+u*(34+j*1.1)),yy+u*112+Math.sin(j)*18,2+(1-u)*6,'#ffffffa8')
   }
   c.save();c.translate(xx,yy);c.rotate((m.lane[p]-m.realLane[p])*.27+(t-m.shock[p]<.35?.18*Math.sin(t*60):0))
   this.path([-44,22,-48,-17,-22,-69,0,-93,23,-69,49,-17,44,22],col,'#05204d',6)
   this.rect(-44,-26,88,47,'#102f61',14,col,5);this.rect(-31,0,62,10,'#80feff',5)
   this.face(p,0,-52,37);c.restore()
  }
 }
 star(x,y,r,fill){
  const points=[]
  for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,b=i%2?r*.52:r;points.push(x+Math.cos(a)*b,y+Math.sin(a)*b)}
  this.path(points,fill,'#fff7b8',3.4)
 }
 orbit(m,t){
  const c=this.c
  for(let p=0;p<2;p++){
   const x=p?1080:360,col=colours[p],a=m.aim[p],tgt=m.target[p],cool=t<m.cooldown[p]
   this.rect(x-316,200,632,431,'#0d0c37c9',50,col+'75',3)
   this.face(p,x,280,44)
   this.text(cool?'Recharge':'Time your pop',x,569,30,cool?'#ff9baa':col)
   this.rect(x-262,424,524,14,'#a0c6ff47',7)
   for(let i=0;i<11;i++)this.circle(x-260+52*i,431,5,'#d7e8ff96')
   c.shadowColor=col;c.shadowBlur=24
   this.circle(x-260+tgt*520,431,62+Math.sin(5*t)*2,col+'25',col,7)
   this.circle(x-260+tgt*520,431,25,'#ffffff2c','#ffffffae',2)
   c.shadowBlur=0;c.save();c.translate(x-260+a*520,431);c.rotate(t*2.8)
   c.shadowColor='#ffbd24';c.shadowBlur=23;this.star(0,0,36,cool?'#ec6c53':'#ffcf39');c.restore()
  }
 }
 vault(m,t){
  const c=this.c,open=m.phase==='reveal'
  this.rect(145,185,1150,409,'#022125bd',47,'#c1ffae55')
  this.text(open?m.cue:'Choose a vault  ·  '+Math.max(1,Math.ceil(m.due-t))+'s',720,248,49,'white','center',1080,true)
  for(let j=0;j<3;j++){
   let x=370+j*350,y=450+Math.sin(t*2.1+j)*4
   let seats=m.pick.map((v,i)=>v===j?i:-1).filter(n=>n>=0)
   let lit=open&&seats.length===1
   const gold=this.gradient(y-100,140,'#fffc8f','#ffb313','#f48907','#ffec6c')
   if(lit){c.shadowBlur=42;c.shadowColor='#fff06e'}
   this.rect(x-113,y-112-(lit?35:0),226,90,gold,24,'#64330a',6)
   this.rect(x-101,y-98-(lit?35:0),202,72,this.gradient(y-116,90,'#ba6535','#7b3019'),13)
   if(lit){for(let k=-3;k<4;k++)this.circle(x+k*27,y-50-Math.sin(k*3)*13,24,'#ffd528','#fff9a3',3)}
   this.rect(x-111,y-52,222,111,gold,17,'#54230e',6);c.shadowBlur=0
   this.rect(x-99,y-38,198,84,'#85421e',8)
   for(let off of [-80,61])this.rect(x+off,y-108,19,159,gold,5)
   this.text('ABC'[j],x,y+3,58,'white','center',96,true)
   this.text(m.gold[j]+' gold',x,y+101,35,'#ffe66e')
   if(open)seats.forEach((p,n)=>this.face(p,x+(n-(seats.length-1)/2)*65,y-114,29))
  }
  for(let p=0;p<2;p++)this.text(open?(m.pick[p]<0?'No pick':'Vault '+'ABC'[m.pick[p]]):m.pick[p]===-1?'Choosing…':'Locked in',p?1080:360,659,33,colours[p])
 }
 snow(m,t){
  const c=this.c
  const go=m.cue==='THROW',open=m.phase==='reveal'
  this.rect(380,186,680,163,go?'#27ff9e':'#071b3ce8',45,go?'white':'#a5d7ff77',4)
  this.text(m.cue||'Ready…',720,266,78,go?'#071c32':'#fff','center',630,true)
  for(let p=0;p<2;p++){
   const x=p?1080:360
   this.face(p,x,484+Math.sin(t*2+p)*7,85)
   for(let j=-2;j<3;j++){
    this.circle(x+j*78,630,67,'#bbdafa');this.circle(x+j*78,613,62,'#fff')
   }
   this.text('● '.repeat(m.score[p])+'○ '.repeat(3-m.score[p]),x,625,42,'#09346a')
  }
  if(open&&m.first!==-1){
   const k=Math.min(1,(t-m.reveal+2)*2.35)
   const x=m.winner===1?1080-k*720:360+k*720,y=487-520*k*(1-k)
   if(k<1)this.circle(x,y,43,'white','#afdafe',4)
   else for(let i=0;i<16;i++)this.circle(x+Math.cos(i*2.4)*i*5,y+Math.sin(i*2.4)*i*4,17+i,'#f3faffef')
  }
 }
 paint(m,dt,cup){
  const c=this.c,t=Math.max(0,m.time)
  c.lineJoin='round';this.backdrop(m.id,t)
  if(m.id===0)this.ocean(m,t)
  else if(m.id===1)this.orbit(m,t)
  else if(m.id===2)this.vault(m,t)
  else this.snow(m,t)
  for(const a of this.parts){
   a.x+=a.dx*dt;a.dy+=dt*810;a.y+=a.dy*dt;a.life-=dt
   this.circle(a.x,a.y,a.size*Math.max(a.life,0),a.colour)
  }
  this.parts=this.parts.filter(a=>a.life>0)
  m.notice.forEach((n,p)=>{
   if(!n||t-n.t>.68)return
   const y=[440,384,335,391][m.id]
   this.text(n.word,p?1080:360,y-(t-n.t)*99,53,n.good?'#fff8a4':'#ffb9b3','center',390,true)
  })
  this.hud(m,cup)
  if(m.time<0){
   this.rect(0,130,1440,608,'#02132c80');this.rect(54,180,1332,518,'#04122aee',52,'#ffffff30',2)
   this.text(games[m.id].instructions,720,252,47,'#fff','center',1300)
   this.circle(720,444,119,'#061333f0','#31ffae',9)
   this.text(Math.ceil(-m.time),720,448,135,'#fff','center',300,true)
   this.text(['Gold +3   ·   Clear +1   ·   Red −2','Perfect +3   ·   Close +1','Six rounds   ·   Biggest haul wins','False start gives your rival a point'][m.id],720,633,34,'#edffff')
  }
 }
}

