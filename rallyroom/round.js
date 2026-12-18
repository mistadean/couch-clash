// Pure match simulation. All times are in seconds on the TV's active clock.
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max))
export class Round{
 constructor(id,cpu=false,rng=Math.random){
  this.id=id;this.cpu=cpu;this.rng=rng;this.time=-3;this.score=[0,0];this.round=1
  this.done=false;this.seq=0;this.notice=[null,null];this.events=[];this.phase='intro'
  this.length=[45,30,0,0][id]
  this.lane=[1,1];this.row=[];this.nextGate=2.7;this.realLane=[1,1];this.shock=[-9,-9]
  this.target=[.5,.5];this.cooldown=[0,0];this.aim=[0,0];this.points=[0,0]
  this.pick=[-1,-1];this.gold=[];this.reveal=0;this.due=0;this.first=-1
  this.cue='';this.cpuAt=0;this.flash=0
 }
 note(player,word,good=true){
  this.notice[player]={t:this.time,word,good};this.events.push({player,good})
 }
 add(p,n){this.score[p]=Math.max(0,this.score[p]+n)}
 signal(){this.seq++}
 setRound(){
  this.first=-1;this.cue='';this.pick=[-1,-1];this.reveal=0;this.phase='go';this.signal()
  const r=this.rng
  if(this.id===2){
   const low=2+Math.floor(r()*4),mid=low+1+Math.floor(r()*4)
   this.gold=[low,mid,mid+1+Math.floor(r()*5)]
   for(let i=2;i>0;i--){let j=Math.floor(r()*(i+1));[this.gold[i],this.gold[j]]=[this.gold[j],this.gold[i]]}
   this.due=this.time+9;this.cpuAt=this.time+1.2+r()*2.7
   let option=r()
   this.secret=this.gold.indexOf(option<.46?Math.max(...this.gold):option<.83?mid:low)
  }
  if(this.id===3){
   this.due=this.time+2.35+r()*3.38
   this.decoy=this.due-(.58+r()*1.3);this.falseWord=['CHILL','FROST','WAIT','ICE','HOLD'][Math.floor(r()*5)]
   this.cpuAt=this.due+.315+r()*.25
  }
 }
 input(p,a){
  if(this.done||this.phase!=='go'||!(p===0||p===1)||!Number.isInteger(a))return
  const t=this.time
  if(this.id===0&&(a===0||a===1)){
   this.lane[p]=clamp(this.lane[p]+(a?1:-1),0,2)
  }else if(this.id===1&&a===0&&t>=this.cooldown[p]){
   const dist=Math.abs(this.aim[p]-this.target[p]),pts=dist<.049?3:dist<=.12?1:0
   this.add(p,pts);this.cooldown[p]=t+(pts?.23:.64)
   if(pts)this.target[p]=(this.target[p]+.23+this.rng()*.32-.1)%.8+.1
   this.note(p,pts===3?'Perfect +3':pts?'+1':'Miss',!!pts)
  }else if(this.id===2&&a>=0&&a<=2&&this.pick[p]===-1){
   this.pick[p]=a;this.signal()
   if(!this.pick.includes(-1))this.cash()
  }else if(this.id===3&&a===0){
   const good=t>=this.due;this.first=p;this.winner=good?p:1-p;this.add(this.winner,1)
   this.cue=good?Math.round((t-this.due)*1000)+' ms':'Too soon!'
   this.note(this.winner,'+1');this.note(1-this.winner,good?'Snowed!':'Early',false)
   this.phase='reveal';this.reveal=t+2;this.signal()
  }
 }
 cash(){
  const clash=this.pick[0]===this.pick[1]&&this.pick[0]!==-1
  this.cue=clash?'Vault locked!':'Gold collected'
  for(let p=0;p<2;p++){
   const win=clash?0:(this.gold[this.pick[p]]||0)
   this.add(p,win);this.note(p,win?'+'+win:this.pick[p]<0?'No pick':'Locked',!!win)
  }
  this.phase='reveal';this.reveal=this.time+2.35;this.signal()
 }
 finish(){this.done=true;this.signal();this.phase='finished'}
 tick(dt){
  if(this.done)return
  const old=this.time,t=this.time+=dt
  if(t<0)return
  if(old<0)this.setRound()
  if(this.phase==='reveal'){
   if(t>=this.reveal){
    if((this.id===2&&this.round===6)||(this.id===3&&Math.max(...this.score)>=3))this.finish()
    else{this.round++;this.setRound()}
   }
   return
  }
  if(this.id===0){
   if(this.nextGate<=44.75&&this.nextGate-t<2.65){
    const boost=Math.floor(this.rng()*3),bad=(boost+(this.rng()<.5?1:2))%3
    const bot=this.rng()
    this.row.push({at:this.nextGate,boost,bad,bot:bot<.48?boost:bot<.76?3-boost-bad:bad})
    this.nextGate+=1.55-.57*t/45
   }
   const row=this.row[0]
   if(row&&this.cpu&&row.at-t<.53)this.lane[1]=row.bot
   for(let p=0;p<2;p++)this.realLane[p]+=(this.lane[p]-this.realLane[p])*(1-Math.exp(-dt*18))
   if(row&&t>=row.at){
    for(let p=0;p<2;p++){
     const pts=this.lane[p]===row.boost?3:this.lane[p]===row.bad?-2:1
     if(pts<0)this.shock[p]=t
     this.add(p,pts);this.note(p,pts>0?'+'+pts:'−2',pts>0)
    }
    this.row.shift()
   }
  }else if(this.id===1){
   for(let p=0;p<2;p++){
    let span=t*(.63+.004*t)
    this.aim[p]=.5-.495*Math.cos(span*Math.PI)
   }
   if(this.cpu&&t>=this.cpuAt&&Math.abs(this.aim[1]-this.target[1])<.112){
    this.cpuAt=t+.5+this.rng()*.8
    if(this.rng()<.88)this.input(1,0)
   }
  }else if(this.id===2){
   if(this.cpu&&t>=this.cpuAt&&this.pick[1]===-1)this.input(1,this.secret)
   if(t>=this.due&&this.phase==='go')this.cash()
  }else{
   const word=t>=this.due?'THROW':t>=this.decoy&&t<this.decoy+.4?this.falseWord:'Ready…'
   if(this.cue!==word){this.cue=word;this.signal()}
   if(this.cpu&&t>=this.cpuAt)this.input(1,0)
   if(this.phase==='go'&&t>=this.due+3){
    this.cue='No throw';this.phase='reveal';this.reveal=t+1.3;this.signal()
   }
  }
  if(this.length&&t>=this.length)this.finish()
 }
}
