import {$,games,icon,logo,avatar,escapeText as esc,randomId,toast,awake,saved,save,unlock,sound,audioToggle,fx,fanfare,musicFor,colours} from './kit.js'
import {channel,qr,joinURL} from './link.js'
import {Round} from './round.js'
import {Renderer} from './paint.js'
import {controller} from './controller.js'
const params=new URLSearchParams(location.search)
if(params.has('pad'))controller(params.get('pad'))
else host()
function host(){
 const modal=$('modal'),draw=new Renderer($('world'))
 let chosen=0,view='arcade',room='',net=null,networkStatus='',paused=false,round=null,cup=null,party=false,mode='solo',roster=[],last=0,lastStamp='',currentPanel='',pending=false
 const seats=[null,null],marks=saved('records',{})
 let profiles=saved('profiles',[{name:'Player 1',face:0},{name:'Player 2',face:1}])
 let streaks=saved('duels',{})
 const online=p=>p&&Date.now()-p.last<5800
 const active=()=>seats.filter(online).length
 function panel(title,body,id='info',mayClose=true){
  currentPanel=id
  modal.innerHTML='<div class="between"><h2>'+title+'</h2>'+(mayClose?'<button class="icon" id="dismiss" aria-label="Close">'+icon('close')+'</button>':'')+'</div>'+body
  if(!modal.open)modal.showModal()
  if($('dismiss'))$('dismiss').onclick=closePanel
  modal.scrollTop=0
 }
 function closePanel(){
  if(currentPanel==='pause'){pause();return}
  if(currentPanel==='finish'){home();return}
  currentPanel='';modal.close();pending=false
  if(view!=='arcade')selectTab('arcade')
 }
 modal.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
 modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel()}}
 $('covers').innerHTML=games.map((g,i)=>'<div class="art" id="art'+i+'" style="background-image:url('+g.id+'.webp)"></div>').join('')+Array.from({length:30},()=>'<i class="spark" style="--size:'+(1+Math.random()*3)+'px;--time:'+(3+Math.random()*4)+'s;--delay:-'+(Math.random()*8)+'s;--x:'+(28+Math.random()*70)+'%;--y:'+(10+Math.random()*66)+'%"></i>').join('')
 $('shelf').innerHTML=games.map((g,i)=>'<button class="card" aria-label="'+g.name+'" id="card'+i+'"><img src="'+g.id+'.webp" alt="">'+logo(i)+'</button>').join('')
 function choose(i){
  if(round)return
  chosen=(i+4)%4
  games.forEach((g,j)=>{
   $('card'+j).setAttribute('aria-pressed',chosen===j)
   $('art'+j).classList.toggle('active',chosen===j)
  })
  const g=games[chosen]
  $('feature').innerHTML='<div>'+logo(chosen)+'<div class="info"><span>'+icon('players')+'1–2 players</span><span>'+icon('time')+g.time+'</span></div><p>'+g.desc+'</p><div class="actions"><button class="go" id="start">'+icon('play')+'Play now</button><button class="secondary" id="how">How to play</button></div></div>'
  $('start').onclick=()=>lobby(false);$('how').onclick=how
  document.title='RallyRoom · '+g.name;fx(340+chosen*50,.033,.09,480+chosen*45)
  push()
 }
 function how(){
  const g=games[chosen]
  panel(g.name,'<p>'+g.goal+'</p><div class="slot"><div>'+avatar(chosen)+'</div><div>'+g.instructions+'<div class="small">Phone controls · '+g.buttons.join(' / ')+'</div></div></div>'+keys()+'<div class="panelButtons"><button id="playThis" class="go">'+icon('play')+'Play now</button></div>','how')
  $('playThis').onclick=()=>lobby(false)
 }
 function keys(){
  const sets=[['A / D','← / →'],['F','Enter'],['A / S / D','← / ↓ / →'],['F','Enter']][chosen]
  return '<div class="keys small">Keyboard · P1 <kbd>'+sets[0]+'</kbd> P2 <kbd>'+sets[1]+'</kbd><br>Pause with Esc or P.</div>'
 }
 function selectTab(id){
  view=id;for(const tab of ['arcade','cup','records'])$(tab).classList.toggle('on',id===tab)
 }
 function lobby(asCup){
  if(round)return
  party=asCup;selectTab(asCup?'cup':'arcade')
  const count=active(), game=games[chosen]
  const options=asCup?'<div class="miniCards">'+games.map(g=>'<img src="'+g.id+'.webp" alt="'+g.name+'">').join('')+'</div><p>All four games in order. A win is worth 2 points, a draw earns 1 each. Highest total takes the cup.</p>':'<p>'+game.goal+'</p>'
  let phones=count?'<button class="go" id="phoneMatch">'+icon('play')+(count===2?'Play with two phones':'Phone vs CPU')+'</button>':''
  panel(asCup?'Party Cup':game.name,options+'<div class="list">'+phones+'<button class="'+(count?'secondary':'go')+'" id="addPhones">'+icon('pad')+(count?'Manage phones':'Connect phones')+'</button></div><div class="line"></div><div class="between"><b>On this screen</b><button class="mint" id="players">Edit players</button></div><div class="list"><div class="row">'+profiles.map(p=>avatar(p.face)+'<span>'+esc(p.name)+'</span>').join('')+'</div></div><div class="panelButtons"><button id="solo" class="secondary">Play vs CPU</button><button id="same" class="secondary">Two on a keyboard</button></div>'+(asCup?'<p class="small">The TV shows the controls before each game.</p>':keys()),'lobby')
  $('players').onclick=()=>playerEdit(0)
  $('addPhones').onclick=()=>pair(true)
  if($('phoneMatch'))$('phoneMatch').onclick=()=>launch('pad')
  $('solo').onclick=()=>launch('solo');$('same').onclick=()=>launch('same')
 }
 function playerEdit(i){
  const person=profiles[i];let face=person.face
  panel('Player '+(i+1),'<p>Choose a name and a mascot for this TV.</p><input aria-label="Player name" id="playerName" maxlength="15" value="'+esc(person.name)+'"><div class="selectFaces">'+games.map((g,j)=>'<button data-face="'+j+'" class="'+(j===face?'chosen':'')+'" aria-label="'+g.name+' mascot">'+avatar(j)+'</button>').join('')+'</div><div class="panelButtons"><button class="go" id="savePlayer">'+(i===0?'Save and edit player 2':'Save players')+'</button></div>','edit')
  for(let b of modal.querySelectorAll('[data-face]'))b.onclick=()=>{modal.querySelector('.chosen')?.classList.remove('chosen');b.classList.add('chosen');face=+b.dataset.face}
  $('savePlayer').onclick=()=>{profiles[i]={name:$('playerName').value.trim()||'Player '+(i+1),face};save('profiles',profiles);if(!i)playerEdit(1);else lobby(party)}
 }
 function records(){
  selectTab('records')
  const rows=games.map((g,i)=>{const r=marks[i];return '<div class="slot">'+avatar(i)+'<b>'+g.name+'<small>'+(r?esc(r.best)+' · '+r.matches+' played':'No matches yet')+'</small><span>'+(r?r.high+' pts':'–')+'</span></div>'}).join('')
  const stats=Object.entries(streaks).sort((a,b)=>b[1].wins-a[1].wins).slice(0,8).map(([k,p])=>'<div class="slot">'+avatar(p.face)+'<b>'+esc(p.name)+'</b>'+p.wins+' wins · '+p.cups+' cups</div>').join('')
  panel('Records','<p>Best player scores on this TV. CPU scores are excluded.</p><div class="list">'+rows+'</div>'+(stats?'<div class="line"></div><h3>Rivalries</h3><div class="list">'+stats+'</div>':''),'records')
 }
 function volumeUI(){const b=$('volume');b.innerHTML=icon(sound?'sound':'mute');b.title=sound?'Mute':'Turn on sound';b.setAttribute('aria-label',b.title)}
 function soundToggle(){audioToggle();volumeUI();push()}
 function full(){
  if(document.fullscreenElement)document.exitFullscreen()
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>toast('Use full screen in your browser menu.'))
  else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen()
  else toast('Use full screen in your browser menu.')
 }
 $('arcade').onclick=()=>choose(chosen);$('cup').onclick=()=>lobby(true);$('records').onclick=records;$('full').innerHTML=icon('full');$('full').onclick=full
 $('volume').onclick=soundToggle;volumeUI()
 $('connect').onclick=()=>{party=false;pair(false)}
 document.addEventListener('pointerdown',unlock,{once:true})
 document.addEventListener('keydown',unlock,{once:true})
 games.forEach((g,i)=>$('card'+i).onclick=()=>i===chosen?lobby(false):choose(i))
 function netBadge(){
  $('connect').innerHTML=icon('pad')+'<span>'+(active()?active()+'/2 connected':'Connect phones')+'</span>'
  $('connect').setAttribute('aria-label','Connect phones')
  $('connect').classList.toggle('mint',active()>0)
 }
 function pair(fromPlay=false){
  if(window.localTV&&!window.localTV.key){
   panel('Connect phones','<p>Open the game on the Mac that started it, then scan its QR code with your phone.</p>');return
  }
  if(!room){
   room=window.localTV?.key||randomId(8)
   networkStatus='connecting'
   net=channel(room,true,message,s=>{networkStatus=s;pairStatus()})
  }
  pending=fromPlay
  panel('Connect phones','<p>Scan the same code on both phones. Choose your name and character, then use your phone to play.</p><div class="joinBox"><canvas id="qr" aria-label="Scan to join"></canvas><a id="join" target="_blank" rel="noopener"></a></div><div id="network" class="small centred"></div><div class="list" id="seats"></div><div class="panelButtons"><button id="copy" class="secondary">Copy link</button><button id="backPlay" class="go"></button></div><div class="centred"><button class="small" style="margin-top:1em" id="ownCode">Join another TV with a code</button></div>','pair')
  const url=joinURL(room)
  qr($('qr'),url);$('join').href=url;$('join').textContent=window.localTV?'Open controller':room
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('copy').textContent='Copied'}catch{prompt('Controller link',url)}}
  $('backPlay').onclick=()=>{if(active()&&pending)launch('pad');else if(pending)lobby(party);else closePanel()}
  $('ownCode').onclick=()=>{const id=prompt('Enter the code on your TV')?.trim().replace(/\s/g,'');if(id&&/^[a-z0-9]{8}$/i.test(id))location.search='pad='+id.toUpperCase()}
  if(window.localTV)$('ownCode').hidden=true
  else $('ownCode').parentElement.insertAdjacentHTML('beforeend','<p class="small" style="margin-bottom:0">Each phone needs access to this site. For sign-in-free play, <a class="mint" href="https://github.com/mistadean/rallyroom/archive/refs/heads/main.zip">download the Mac version</a>, unzip it and run Play.command with Node.js 20+.</p>')
  pairStatus();seatList()
 }
 function pairStatus(){
  if(!$('network'))return
  $('network').textContent=window.localTV?'Use the same Wi-Fi as this computer.':({ready:'Scan to join or enter the room code on another device.',connecting:'Opening a room…',retry:'Reconnecting to the pairing service…',localOnly:'Online pairing unavailable. Use Play.command on your Mac for Wi-Fi play.'}[networkStatus])
 }
 function seatList(){
  if(currentPanel!=='pair')return
  $('seats').innerHTML=seats.map((s,i)=>'<div class="slot">'+(s?avatar(s.face):icon('pad'))+'<b style="color:'+colours[i]+'">'+(s?esc(s.name):'Player '+(i+1))+'</b><span class="small">'+(s?(online(s)?'Connected':'Offline'):'Waiting')+'</span>'+(s?'<button data-remove="'+i+'" class="icon" title="Remove player" aria-label="Remove player '+(i+1)+'">'+icon('close')+'</button>':'')+'</div>').join('')
  $('backPlay').textContent=pending?(active()===2?'Start match':active()?'Play vs CPU':'Back'):'Done'
  modal.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.remove;net.send(seats[i].id,{kind:'bye',text:'You left this room.'});seats[i]=null;peopleChanged()
  })
 }
 function peopleChanged(){
  netBadge();seatList()
  if(currentPanel==='lobby')lobby(party)
  if(round&&!round.done&&mode==='pad'&&!paused&&roster.some(s=>s.key&&!online(seats.find(q=>q?.key===s.key))))pause()
  push()
 }
 function message(id,d){
  if(!d||typeof d!=='object')return
  let seat=seats.findIndex(s=>s?.id===id)
  if(d.kind==='join'&&typeof d.key==='string'&&/^[A-Z0-9]{12}$/.test(d.key)){
   const former=seats.findIndex(s=>s?.key===d.key)
   if(former!==-1)seat=former
   else if(round){net.send(id,{kind:'bye',text:'A game is in progress. Join after it finishes.'});return}
   if(seat<0)seat=seats.findIndex(s=>!s)
   if(seat<0)seat=seats.findIndex(s=>!online(s)&&Date.now()-s.last>18000)
   if(seat<0){net.send(id,{kind:'bye',text:'Both seats are taken. Remove a player on the TV to make room.'});return}
   seats[seat]={id,key:d.key,last:Date.now(),name:String(d.name||'').trim().slice(0,15)||'Player '+(seat+1),face:games[d.face]&&Number.isInteger(d.face)?d.face:seat}
   peopleChanged();return
  }
  if(seat<0){if(d.kind==='ping')net.send(id,{kind:'rejoin'});return}
  const s=seats[seat],back=!online(s);s.last=Date.now();if(back)peopleChanged()
  if(d.kind==='leave'){if(round)s.last=0;else seats[seat]=null;peopleChanged();return}
  if(d.kind==='ping'){sync(s,seat);return}
  if(d.kind!=='command')return
  const a=d.action,lead=seats.findIndex(online)===seat
  if(!round){
   if(!lead)return
   if(a==='start'||a==='cup'){party=a==='cup';launch('pad')}
   else if(a==='change'&&Number.isInteger(d.arg)&&games[d.arg]){if(modal.open)closePanel();choose(d.arg)}
   else if(a==='sound')soundToggle()
  }else if(mode==='pad'){
   const p=roster.findIndex(x=>x.key===s.key)
   if(p<0)return
   if(a==='input'&&!paused&&d.round===round.round&&d.match===matchId)act(p,d.arg)
   if(a==='pause'&&!round.done)pause()
   if(a==='home'&&lead&&(paused||round.done))home()
   if(a==='again'&&lead&&round.done)advance()
  }
 }
 function sync(s,i){
  if(!s||!net)return
  const p=roster.findIndex(x=>x.key===s.key)
  const state={kind:'state',seat:i,lead:seats.findIndex(online)===i,joined:active(),names:seats.map(a=>online(a)?a.name:''),chosen,sound,mode,phase:'lobby',party,match:matchId}
  if(round){
   state.phase=mode!=='pad'||p<0?'watch':paused?'pause':round.done?'end':'play'
   Object.assign(state,{p,score:round.score,totals:cup&&round.done?cup:null,round:round.round,locked:round.pick[p]!==-1||round.phase!=='go',gold:round.gold,step:round.phase,button:nextLabel(),result:outcome()})
  }
  net.send(s.id,state)
 }
 function push(){seats.forEach(sync)}
 setInterval(()=>{if(!net)return;for(let s of seats)if(s&&!online(s)&&!s.sleep){s.sleep=true;peopleChanged()}else if(online(s))s.sleep=false},1500)
 let matchId=0
 netBadge();choose(0)

 function launch(type){
  if(type==='pad'&&!active())return pair(true)
  mode=type;roster=type==='pad'?seats.filter(online).map(a=>({...a})):profiles.slice(0,type==='same'?2:1)
  if(roster.length===1)roster.push({name:'CPU',face:(roster[0].face+1)%4,cpu:true})
  cup=party?[0,0]:null
  if(party)choose(0)
  begin()
 }
 function begin(){
  pending=false;currentPanel='';modal.close();paused=false;matchId++
  round=new Round(chosen,!!roster[1].cpu);lastStamp=''
  $('screen').hidden=true;$('play').hidden=false
  draw.start(chosen,roster)
  $('hud').innerHTML='<button id="pause" aria-label="Pause">'+icon('pause')+'</button>'
  $('pause').onclick=pause
  const g=games[chosen];$('playInput').innerHTML=[0,1].map(i=>{
   if(roster[i].cpu)return '<div class="small">CPU</div>'
   let keys=chosen===0?[['A','D'],['←','→']]:chosen===2?[['A','S','D'],['←','↓','→']]:[['F'],['Enter']]
   return '<div class="controlRow" style="--player:'+colours[i]+'">'+g.buttons.map((label,a)=>'<button data-key="'+a+'" data-seat="'+i+'">'+(mode!=='pad'?'<kbd>'+keys[i][a]+'</kbd>':'')+label+'</button>').join('')+'</div>'
  }).join('')
  $('playInput').querySelectorAll('button').forEach(b=>b.onpointerdown=e=>{e.preventDefault();act(+b.dataset.seat,+b.dataset.key)})
  awake();unlock();fx(392);last=performance.now();push();schedule()
 }
 function act(p,key){
  if(!round||paused||round.done)return
  const sq=round.seq
  round.input(p,key)
  if(sq!==round.seq){push();lastStamp=''+round.seq}
 }
 let raf=0
 function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
 function frame(now){
  if(!round||paused||round.done)return
  const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now
  const before=Math.ceil(-round.time)
  for(let remain=dt;remain>0;remain-=1/60)round.tick(Math.min(remain,1/60))
  if(before>0&&Math.ceil(-round.time)<before){fx(before===1?784:440,.10,.23);if(before===1&&chosen!==3)musicFor(chosen)}
  if(lastStamp!==String(round.seq)){
   if(chosen===3&&round.cue==='THROW')fx(880,.11,.24,1080)
   lastStamp=String(round.seq);push()
  }
  for(let note of round.events.splice(0)){
   draw.burst(note.player,note.good)
   fx(note.good?640:140,note.good?.055:.075,.23,note.good?960:44,0,note.good?'sine':'triangle')
  }
  draw.paint(round,dt,cup)
  if(round.done){finish();return}
  schedule()
 }
 function pause(){
  if(!round||round.done)return
  if(paused){
   if(mode==='pad'&&roster.some(o=>o.key&&!online(seats.find(s=>s?.key===o.key)))){const note=$('pauseNote');if(note)note.textContent='A controller is offline. Reopen its tab to rejoin, or return to the arcade.';return}
   paused=false;currentPanel='';modal.close();last=performance.now()
   if(chosen!==3&&round.time>=0)musicFor(chosen)
   schedule()
  }else{
   cancelAnimationFrame(raf);paused=true;musicFor(-1)
   panel('Paused','<p id="pauseNote">'+games[chosen].goal+'</p>'+keys()+'<div class="panelButtons"><button class="secondary" id="exitGame">End game</button><button class="secondary" id="muteGame">'+(sound?'Mute':'Sound on')+'</button><button class="go" id="continue">Resume</button></div>','pause',false)
   $('exitGame').onclick=home;$('continue').onclick=pause
   $('muteGame').onclick=()=>{soundToggle();$('muteGame').textContent=sound?'Mute':'Sound on'}
  }
  push()
 }
 function outcome(){
  if(!round)return ''
  const sc=cup&&chosen===3&&round.done?cup:round.score
  return sc[0]===sc[1]?'Draw!':roster[sc[0]>sc[1]?0:1].name+' wins'+(sc===cup?' the cup!':'!')
 }
 function nextLabel(){return cup&&chosen<3?'Next game':cup?'Play cup again':'Rematch'}
 function finish(){
  musicFor(-1);fanfare()
  const sc=round.score
  const rec=marks[chosen]||{high:-1,matches:0}
  rec.matches++
  roster.forEach((player,i)=>{
   if(cup)cup[i]+=sc[i]===sc[1-i]?1:sc[i]>sc[1-i]?2:0
   if(player.cpu)return
   if(sc[i]>rec.high){rec.high=sc[i];rec.best=player.name}
   const k='p:'+player.name.toLowerCase()
   const stats=streaks[k]??={wins:0,cups:0}
   stats.name=player.name;stats.face=player.face
   if(sc[i]>sc[1-i])stats.wins++

  })
  if(cup&&chosen===3&&cup[0]!==cup[1]){
   const champ=roster[cup[0]>cup[1]?0:1]
   if(!champ.cpu)streaks['p:'+champ.name.toLowerCase()].cups++
  }
  marks[chosen]=rec;save('records',marks);save('duels',streaks)
  const results=roster.map((p,i)=>'<div class="slot"><div>'+avatar(p.face)+'</div><b style="color:'+colours[i]+'">'+esc(p.name)+'</b><span>'+sc[i]+' pts</span>'+(cup?'<span class="mint"> · '+cup[i]+' cup pts</span>':'')+'</div>').join('')
  let line=cup?(chosen===3?'Final standings · '+games[chosen].name:'Party Cup · '+(chosen+1)+' / 4 · '+games[chosen].name):games[chosen].name
  panel(esc(outcome()),'<p>'+line+'</p><div class="list">'+results+'</div>'+(cup&&chosen<3?'<p>Up next · '+games[chosen+1].name+'</p>':'')+'<div class="panelButtons"><button id="goHome" class="secondary">Arcade</button><button id="again" class="go">'+nextLabel()+'</button></div>','finish',false)
  $('goHome').onclick=home;$('again').onclick=advance;push()
 }
 function advance(){
  if(mode==='pad'&&roster.some(p=>p.key&&!online(seats.find(s=>s?.key===p.key)))){home();pair(false);return}
  round=null
  if(cup){if(chosen===3)cup=[0,0];choose((chosen+1)%4)}
  begin()
 }
 function home(){
  cancelAnimationFrame(raf)
  modal.close();currentPanel='';paused=false;round=null;party=false;cup=null;roster=[];musicFor(-1)
  $('screen').hidden=false;$('play').hidden=true;selectTab('arcade');choose(chosen);netBadge();push()
 }
 window.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return
  const k=e.key.toLowerCase()
  if(modal.open){if(k==='p'&&paused)pause();return}
  if(round){
   if(k==='escape'||k==='p'){e.preventDefault();pause();return}
   let map=chosen===0?[['a','d'],['arrowleft','arrowright']]:chosen===2?[['a','s','d'],['arrowleft','arrowdown','arrowright']]:[['f'],['enter']]
   map.forEach((keys,p)=>{let a=keys.indexOf(k);if(a>=0){e.preventDefault();if(!roster[p].cpu)act(p,a)}})
   return
  }
  if(k==='arrowleft'||k==='arrowright'){
   e.preventDefault();choose(chosen+(k==='arrowright'?1:-1));$('card'+chosen).focus({preventScroll:true})
  }else if(k==='enter'&&document.activeElement===document.body){e.preventDefault();lobby(false)}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&round&&!round.done&&!paused)pause();if(!document.hidden&&round)awake()})
}

