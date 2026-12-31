/* ---------- The TV: runs the battle, never shows a plan ---------- */
function startTV(){
document.body.className='tv';
const BOTS=['Mags','Dusty','Kev','Boss','Rip','Sal'],P=[];/* people: {id,name,conn,on,heard,plan} in joining order */
let code='',bots=2,skill=1,squads=false,clockS=20,due=0,shownS=-1,seats=[],phase='lobby',wins={},peer=null,left=0,trails=[],pace=1,botPlans={},stamp=0,turnAt=0;
let boss=null;/* the leader stays put until someone takes it, it is passed on, or their phone goes */
const lead=()=>{if(!boss||!boss.on||P.indexOf(boss)<0)boss=P.filter(p=>p.on)[0]||null;return boss},here=()=>P.filter(p=>p.on),up=i=>B.alive(S,i).length>0,clean=n=>String(n||'').replace(/[<>&"\\]/g,'').trim().slice(0,10)||'Player';
const nBots=()=>Math.min(bots,6-Math.min(6,here().length)),seatOf=p=>seats.findIndex(q=>q.pid===p.id);

/* ---------- Connection ---------- */
function room(n){
  const old=get('xf_room');code=old&&/^\d{4}$/.test(old)&&n<4?old:('000'+Math.floor(Math.random()*1e4)).slice(-4);
  if(!window.Peer){status('Phones can\'t join: the page didn\'t load fully. Refresh the TV.');return}
  peer=new Peer(PRE+code,peerOpts());
  peer.on('open',()=>{put('xf_room',code);const keep=['peerhost','peerport','peerpath'].filter(k=>QS.get(k)).map(k=>'&'+k+'='+encodeURIComponent(QS.get(k))).join('');joinCard(location.origin+location.pathname+'?join='+code+keep);status('')});
  peer.on('error',e=>{if(e.type==='unavailable-id'){try{peer.destroy()}catch(x){}setTimeout(()=>room(n+1),n<4?2500:100)}else if(e.type!=='peer-unavailable'&&!$('jcode').textContent){status('Can\'t reach the internet. Trying again...');setTimeout(()=>{try{peer.destroy()}catch(x){}room(0)},4000)}});
  peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1000));
  peer.on('connection',c=>{c.on('data',d=>{if(d&&typeof d==='object')hear(c,d)});c.on('close',()=>gone(c));c.on('error',()=>gone(c))});
}
const status=t=>{$('net').textContent=t;$('net').hidden=!t};
function joinCard(url){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),c=$('jqr'),x=c.getContext('2d');c.width=c.height=(n+6)*8;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#111b1c';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+3)*8,(i+3)*8,8,8);$('jcode').textContent=code;$('jurl').textContent=(location.host+location.pathname).replace(/index\.html$/,'')}
function gone(c){const p=P.find(q=>q.conn===c);if(p&&p.on){p.on=false;changed()}}
setInterval(()=>{const n=Date.now();P.forEach(p=>{if(p.on&&n-p.heard>11000){p.on=false;changed()}});
  /* someone has gone home: once everyone else is ready, don't wait more than 25 seconds for a lost phone */
  if(phase==='turn'&&here().length&&n-turnAt>25000){const h=holdouts();if(h.length&&h.every(p=>!p.on&&n-p.heard>25000)){h.forEach(p=>p.plan={skip:true});ready()}}},2000);
function hear(c,d){
  if(d.t==='hi'){const id=String(d.id||'').slice(0,40);if(!id)return;let p=P.find(q=>q.id===id);if(!p){p={id:id};P.push(p);sfx.tick()}if(p.conn&&p.conn!==c){const o=p.conn;p.conn=null;try{o.close()}catch(e){}}p.conn=c;p.name=clean(d.name);p.on=true;p.heard=Date.now();if(phase!=='lobby'){const s=seatOf(p);if(s>=0){seats[s].name=p.name;WHO[s]=p.name}}changed();sync(p);return}
  const p=P.find(q=>q.conn===c);if(!p)return;p.heard=Date.now();if(!p.on){p.on=true;changed();sync(p)}
  if(d.t==='p')return tell(c,{t:'p'});
  if(d.t==='lock'&&phase==='turn'&&d.r===S.round&&d.g===stamp){const s=seatOf(p);if(s<0||!up(s))return;const mv={};B.alive(S,s).forEach(t=>{const k=d.moves&&+d.moves[t.id];mv[t.id]=k>0?1:k<0?-1:0});const v=(x,a,b,z)=>isFinite(x)&&x!==null?clamp(Math.round(+x),a,b):z;const gt=S.tanks[+d.gun];p.plan={gun:gt&&gt.team===s&&gt.alive?gt.id:B.alive(S,s)[0].id,moves:mv,ang:v(d.ang,2,178,60),pow:v(d.pow,15,100,55),arm:B.ARMS[d.arm]?d.arm:'shell'};sfx.lock();shown();waiting();ready();return}
  if(d.t==='unlock'&&phase==='turn'){p.plan=null;shown();waiting();return}
  if(d.t==='bye'){p.on=false;if(phase==='lobby')P.splice(P.indexOf(p),1);changed();return}
  if(d.t==='crown'){const q=d.v==null?p:p===lead()?here()[+d.v]:null;if(q&&(phase==='lobby'||phase==='over'||seatOf(q)>=0)){boss=q;changed()}return}
  if(p!==lead())return;
  if(d.t==='bots'&&phase==='lobby'){bots=clamp(+d.v||0,0,5);changed()}
  if(d.t==='skill'&&phase==='lobby'){skill=[1.7,1,.5][+d.v]||1;changed()}
  if(d.t==='mode'&&phase==='lobby'){squads=!!d.v;changed()}
  if(d.t==='clock'&&phase==='lobby'){clockS=[0,20,40].indexOf(+d.v)<0?20:+d.v;changed()}
  if(d.t==='snd'){sound=!sound;changed()}
  if(d.t==='start'&&(phase==='lobby'||phase==='over'))start();
  if(d.t==='lobby'&&phase!=='fight')toLobby();
  if(d.t==='skip'&&phase==='turn'){seats.forEach(q=>{if(q.pid){const w=P.find(x=>x.id===q.pid);if(w&&!w.plan)w.plan={skip:true}}});ready()}
}
/* ---------- What each phone is told ---------- */
function sync(p){
  const me=seatOf(p),l=lead()===p,base={lead:l,snd:sound};
  if(phase==='lobby'||(me<0&&phase!=='over'))return tell(p.conn,Object.assign(base,{t:'lobby',late:phase!=='lobby',ppl:here().map(q=>q.name),i:here().indexOf(p),boss:lead()?lead().name:'',bots:nBots(),room:6-Math.min(6,here().length),sq:squads?1:0,clock:clockS,skill:skill===1.7?0:skill===1?1:2}));
  if(phase==='turn'&&!up(me))return tell(p.conn,Object.assign(base,{t:'out',wait:waitNames()}));
  if(phase==='turn')return tell(p.conn,Object.assign(base,turnFor(p,me)));
  if(phase==='fight')return tell(p.conn,Object.assign(base,{t:'fight'}));
  if(phase==='over')tell(p.conn,Object.assign(base,{t:'over',win:seats[S.won].name,won:me===S.won,lead:l}));
}
function turnFor(p,me){
  const top=[],fir=[],q1=v=>Math.round(v*10)/10,own=S.tanks.filter(t=>t.team===me),sp=S.per>1?4:2;for(let x=0;x<=W;x+=sp){top.push(Math.round(S.top[x]));fir.push(Math.round((S.first||S.top)[x]))}
  const tr=trails[me]||[],st=Math.max(1,Math.ceil(tr.length/2/70)),gh=[];for(let i=0;i<tr.length;i+=2*st)gh.push(Math.round(tr[i]),Math.round(tr[i+1]));
  /* everyone's position and health is public. Ammo, last shot and the locked plan go to their owner only */
  return{t:'turn',left:due?Math.max(1000,due-Date.now()):0,g:stamp,r:S.round,wind:S.wind,sea:S.sea,W:W,per:S.per,sp:sp,tide:S.tide,top:top,fir:fir,sc:S.scars.map(q=>[Math.round(q.x),Math.round(q.y),q.r]),me:me,who:seats.map(q=>q.name),ammo:own[0].ammo,gh:gh,
    tk:S.tanks.map(t=>({x:q1(t.x),y:q1(t.y),hp:q1(t.hp),max:t.max,team:t.team,alive:t.alive,ang:t.ang,pow:t.team===me?t.pow:0})),lost:Math.round(own.reduce((n,t)=>n+(t.was==null?0:t.was-t.hp),0)),locked:p.plan&&!p.plan.skip?p.plan:null,wait:waitNames()};
}
/* phones lock themselves in when time is up. Anyone still missing 2 seconds later holds fire. With no phones connected the clock waits */
const TURNSAY=()=>S.round>S.tide?'The sea is rising. Aim on your phones':S.round===S.tide?'The sea starts rising after this round':'Aim on your phones';
setInterval(()=>{if(phase!=='turn'||!due)return;const n=Date.now();if(!here().length){due=Math.max(due,n+10000);return}const s=Math.max(0,Math.ceil((due-n)/1000));if(s!==shownS){shownS=s;say(TURNSAY()+': '+s);if(s<=5&&s>0)sfx.tick()}if(n>due+2000){holdouts().forEach(p=>p.plan={skip:true});ready()}},200);
const holdouts=()=>seats.filter((q,i)=>q.pid&&up(i)).map(q=>P.find(x=>x.id===q.pid)).filter(p=>p&&!p.plan),waitNames=()=>holdouts().map(p=>p.name);
function waiting(){const w=waitNames();here().forEach(p=>tell(p.conn,{t:'wait',w:w,lead:lead()===p}))}
function changed(){shown();if(phase==='turn'){waiting();here().forEach(p=>{if(seatOf(p)<0)sync(p)})}else here().forEach(sync)}

/* ---------- The battle ---------- */
function start(){
  const hs=here().slice(0,6),n=hs.length+nBots();if(n<2||!hs.length)return;
  const spare=BOTS.filter(b=>!hs.some(p=>p.name.toLowerCase()===b.toLowerCase()));seats=hs.map(p=>({pid:p.id,name:p.name}));for(let i=0;i<n-hs.length;i++)seats.push({name:spare[i]});
  play(B.fresh(n,squads?n<4?3:2:1));shout('Aim on your phones',2.2);
}
function play(s){S=s;S.ev=[];WHO=seats.map(q=>q.name);trails=[];bits.length=words.length=rings.length=0;hp=S.tanks.map(t=>t.hp);kicks=S.tanks.map(()=>0);newLand();stamp=Math.floor(Math.random()*1e9);S.tanks.forEach(t=>t.sa=t.ang);$('lobby').hidden=$('over').hidden=true;turn()}
function turn(){
  phase='turn';mode='turn';turnAt=Date.now();due=clockS&&seats.some((q,i)=>q.pid&&up(i))?turnAt+(clockS+(S.round===1?10:0))*1000:0;shownS=-1;P.forEach(p=>p.plan=null);botPlans={};const s=S;seats.forEach((q,i)=>{if(!q.pid)setTimeout(()=>{if(S===s&&phase==='turn'&&!botPlans[i])botPlans[i]=B.bot(S,i,skill)},120+i*130)});
  save();fit();shown();here().forEach(sync);say(TURNSAY());
  if(!holdouts().length){say('Down to the bots');setTimeout(()=>{if(S===s)ready()},pace>1?60:1500)}
}
function ready(){if(phase==='turn'&&!holdouts().length)fire()}
function fire(){
  phase='fight';mode='fight';const pl={};seats.forEach((q,i)=>{if(q.pid){const p=P.find(x=>x.id===q.pid);pl[i]=p&&p.plan||{skip:true}}else pl[i]=botPlans[i]||B.bot(S,i,skill)});
  S.tanks.forEach(t=>t.sa=t.ang);trails=seats.map(()=>[]);B.begin(S,pl);say('Everyone is locked in');shown();here().forEach(p=>tell(p.conn,{t:'fight'}));
}
function events(){let shot=false;S.ev.forEach(e=>{
  if(e.k==='boom')boom(e);
  if(e.k==='fire'){shot=true;kicks[e.o]=11;bit('hot',e.x,e.y,0,0,16,20,.13);for(let i=0;i<6;i++)bit('pale',e.x,e.y,Math.cos(e.a)*rnd(20,130),-Math.sin(e.a)*rnd(20,130),7,18,rnd(.4,1));shake=Math.max(shake,calm?0:4)}
  if(e.k==='splash'){sfx.splash();for(let i=0;i<12;i++)bit('pale',e.x+rnd(-8,8),e.y,rnd(-40,40),-rnd(60,220),6,5,rnd(.4,.9),300)}
  if(e.k==='ping'){sfx.ping();word('Bounced!',e.x,e.y,'#d9f3fa')}
  if(e.k==='clash')word('Direct clash!',e.x,e.y,'#ffd77a');
  if(e.k==='split')bit('hot',e.x,e.y,0,0,14,16,.16);
  if(e.k==='thud')bit('dirt',e.x,e.y,0,-20,16,14,.4);
  if(e.k==='out'){sfx.out();shown();const tm=S.tanks[e.id].team,nm=WHO[tm],more=up(tm),w=more?'one of '+nm+'\'s tanks':nm,W1=w[0].toUpperCase()+w.slice(1),bt=e.by!=null&&e.by>=0?S.tanks[e.by].team:-1,by=bt>=0&&bt!==tm?WHO[bt]:null;shout(e.sunk?W1+' is in the drink':by?by+' takes out '+w:bt===tm?(more?nm+' hit their own tank':nm+' blew up on their own'):W1+' is out',1.9)}
});S.ev=[];if(shot){sfx.fire();sfx.whistle()}}
function roundOver(){
  S.tanks.forEach(t=>{const d=Math.round((t.was==null?t.hp:t.was)-t.hp);if(d>0&&t.alive)word('-'+d,t.x,t.y-20,COL[t.team])});shown();const s=S;
  if(S.phase==='over'){const w=S.won;shout(WHO[w]+' wins',3);sfx.win();wins[WHO[w]]=(wins[WHO[w]]||0)+1;phase='over';save();setTimeout(()=>{if(S===s&&phase==='over')results()},pace>1?50:2400)}
  else setTimeout(()=>{if(S===s&&phase==='fight')turn()},pace>1?20:S.tanks.some(t=>t.alive&&t.was-t.hp>1)?1100:500);
}
function results(){const w=S.won;$('overT').textContent=WHO[w]+' holds the field';$('overP').textContent=(S.tie?'Everyone went up together, so it goes to whoever started the round in the best shape. ':'')+S.round+' rounds.';
  const rows=seats.map((q,i)=>{const m=S.tanks.filter(t=>t.team===i);return{i:i,out:up(i)?99:Math.max.apply(null,m.map(t=>t.outAt||0)),k:m.reduce((n,t)=>n+t.kills,0),left:m.filter(t=>t.alive).length}}).sort((a,b)=>(b.i===w)-(a.i===w)||b.out-a.out);
  $('overB').innerHTML=rows.map(t=>'<div class="res" style="--c:'+COL[t.i]+'"><b>'+esc(WHO[t.i])+'</b><span>'+(t.i===w?'Won'+(S.per>1&&t.left?', '+t.left+' left':''):'Out in round '+t.out)+'</span><span>'+t.k+(t.k===1?' knockout':' knockouts')+'</span></div>').join('');
  $('overW').textContent=tally();$('over').hidden=false;say('');shown();here().forEach(sync)}
const tally=()=>{const k=Object.keys(wins).sort((a,b)=>wins[b]-wins[a]);return k.length?'Wins so far: '+k.map(n=>n+' '+wins[n]).join(', '):''};
function toLobby(){phase='lobby';mode='idle';for(let i=P.length-1;i>=0;i--)if(!P[i].on)P.splice(i,1);seats=[];S=B.fresh(5);WHO=[];hp=S.tanks.map(t=>t.hp);bits.length=0;S.tanks.length=0;newLand();fit();$('over').hidden=true;$('lobby').hidden=false;say('');save();changed()}
function save(){put('xf_tv',JSON.stringify({at:Date.now(),wins:wins,bots:bots,skill:skill,clock:clockS,sq:squads,seats:phase==='turn'?seats:null,S:phase==='turn'?S:null}))}

/* ---------- TV words ---------- */
const say=t=>{$('tvsay').textContent=t};
function shown(){
  const l=lead();document.body.className='tv'+(phase==='lobby'?' lob':'');$('tvfoot').hidden=phase!=='lobby';
  if(phase==='lobby'){const h=here().slice(0,6),b=nBots();$('ppl').innerHTML=h.map((p,i)=>'<li style="--c:'+COL[i]+'">'+esc(p.name)+(p===l?'<small>picks the battle</small>':'')+'</li>').join('')+Array(b+1).join('x').split('').map((_,i)=>'<li class="bot" style="--c:'+COL[h.length+i]+'">Bot</li>').join('');
    $('hint').textContent=!h.length?'Scan the code with your phone to join':h.length+b<2?'One more player or a bot, and you can start':'When everyone is in, '+l.name+' starts the battle';$('modeT').textContent=squads?'Squads: '+(h.length+b<4?'three':'two')+' tanks each on a bigger map':'';$('tally').textContent=tally()}
  $('seats').hidden=phase==='lobby';
  if(phase!=='lobby')$('seats').innerHTML=seats.map((q,i)=>{const mine=S.tanks.filter(t=>t.team===i),t={alive:up(i)},p=q.pid&&P.find(x=>x.id===q.pid),st=phase!=='turn'||!t.alive?'':q.pid?(p&&p.plan?'Locked in':p&&p.on?'Aiming':'Phone lost'):'Locked in';
    return'<div class="'+(t.alive?'':'out ')+(st==='Locked in'?'in':'')+'" style="--c:'+COL[i]+'"><b>'+esc(q.name)+'</b><span class="hps">'+mine.map(k=>'<i><u style="width:'+Math.round(k.hp/k.max*100)+'%"></u></i>').join('')+'</span><small>'+(st||(t.alive?'':'Out'))+'</small></div>'}).join('');
  $('snd').hidden=!sound||!!(ac&&ac.state==='running');
}
['keydown','pointerdown'].forEach(k=>addEventListener(k,()=>{wake();setTimeout(shown,300);const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)try{const q=d.requestFullscreen();if(q&&q.catch)q.catch(()=>{})}catch(e){}}));
if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});

/* ---------- Loop ---------- */
let last=0;function frame(now){
  requestAnimationFrame(frame);const raw=Math.min(.25,(now-last)/1000||.016);last=now;const dt=Math.min(raw,.06);watchSpeed(raw);
  if(phase==='fight'&&S.phase!=='plan'&&S.phase!=='over'){
    let k=pace;if(!calm&&pace===1&&S.phase==='fly'&&S.shots.some(p=>!p.roll&&p.vy>0&&p.arm!=='drop'&&S.tanks.some(t=>t.alive&&t.id!==p.o&&Math.abs(t.x-p.x)<75&&Math.abs(t.y-p.y)<95)))k=.38;
    left+=dt*k;while(left>0&&S.phase!=='plan'&&S.phase!=='over'){const was=S.phase;B.step(S,1/120);left-=1/120;if(was==='move'&&S.phase==='hush')say('Quiet...');if(was==='hush'&&S.phase==='fly')say('Fire!')}
    if(S.phase==='hush')S.tanks.forEach(t=>t.sa+=(t.ang-t.sa)*(1-Math.exp(-7*dt)));else if(S.phase==='fly')S.tanks.forEach(t=>t.sa=t.ang);
    S.shots.forEach(p=>{if(!p.roll&&frameN%2)bit(p.arm==='fire'?'flame':'pale',p.x,p.y,0,0,p.arm==='bomblet'?3:4.5,6,.55);if(p.arm!=='bomblet'&&p.arm!=='drop'&&!p.roll&&!p.b&&trails[S.tanks[p.o].team]&&frameN%2)trails[S.tanks[p.o].team].push(p.x,p.y)});
    events();if(frameN%12===0)shown();if(S.phase==='plan'||S.phase==='over'){left=0;events();roundOver()}
  }
  life(dt);aimCam(dt);draw();
}
addEventListener('resize',fit);
const r0=+get('xf_ratio');if(r0>0&&r0<ratio)ratio=r0;
let o=null;try{o=JSON.parse(get('xf_tv'))}catch(e){}if(o&&Date.now()-o.at<6*36e5){wins=o.wins||{};bots=o.bots==null?2:o.bots;skill=o.skill||1;squads=!!o.sq;if(o.clock!=null)clockS=o.clock}else o=null;
if(o&&o.S&&o.seats&&o.S.phase==='plan'&&o.S.per&&o.S.top.length===o.S.W+1){B.link(o.S);seats=o.seats;seats.forEach(q=>{if(q.pid)P.push({id:q.pid,name:q.name,on:false,heard:0})});play(o.S);say('Picking up where you left off. Waiting for your phones')}else toLobby();
aimCam(0);room(0);requestAnimationFrame(frame);
window.crossfire={get S(){return S},get phase(){return phase},get P(){return P},get fps(){return fps},pace:v=>pace=v,get code(){return code}};
}
