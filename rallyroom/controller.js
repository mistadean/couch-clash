import {$,avatar,icon,escapeText as esc,logo,saved,save,awake,games,buzz,colours,randomId} from './kit.js'
import {channel} from './link.js'
export function controller(code){
 $('screen').hidden=true
 const pad=$('pad');pad.hidden=false;document.title='RallyRoom · Controller'
 let name=saved('padname',''),face=saved('padface',0),state=null,net=null,last=0,timer,prev='',hello=false,awakeOnce=false
 let key
 try{key=sessionStorage.getItem('rr-identity')||randomId(12);sessionStorage.setItem('rr-identity',key)}catch{key=randomId(12)}
 const brand='<div class="brand"><img src="mark.svg" alt="">RallyRoom</div>'
 function join(msg=''){
  clearInterval(timer);net?.close();net=null;prev='';state=null;hello=false
  pad.innerHTML='<div class="join">'+brand+'<h1>Join the room</h1><p class="soft">'+esc(msg||'Choose your character and enter your name.')+'</p><div class="selectFaces">'+games.map((g,i)=>'<button aria-label="'+g.name+' mascot" data-face="'+i+'" class="'+(face===i?'chosen':'')+'">'+avatar(i)+'</button>').join('')+'</div><form id="login"><input id="name" maxlength="15" placeholder="Your name" aria-label="Your name" autocomplete="nickname" required value="'+esc(name)+'"><button class="go" id="joinPad">Join game</button></form><div id="linkStatus" class="soft" role="status"></div><a href="./">Open TV hub</a></div>'
  pad.querySelectorAll('[data-face]').forEach(b=>b.onclick=()=>{buzz(10);pad.querySelector('.chosen')?.classList.remove('chosen');b.classList.add('chosen');face=+b.dataset.face})
  $('login').onsubmit=e=>{
   e.preventDefault();name=$('name').value.trim()
   if(!name){$('name').focus();return}
   save('padname',name);save('padface',face);awake();awakeOnce=true
   if(!code||!/^[a-z0-9]{8,24}$/i.test(code)){join('Invalid code. Scan the TV again.');return}
   $('joinPad').disabled=true;$('linkStatus').textContent='Connecting to TV…'
   net=channel(code,false,receive,s=>{if(s==='localOnly'&&$('linkStatus'))$('linkStatus').textContent='Waiting for a local TV…'})
   last=Date.now()
   const ping=()=>{
    const age=Date.now()-last
    if(age>20000&&!state){join('Could not reach the TV. Check that both devices are on the same Wi-Fi and scan again.');return}
    if(age>24000&&state){join('Connection lost. Rejoin the game or scan the new TV code.');return}
    if(age>5400&&state&&$('signal')){$('signal').textContent='Reconnecting…';hello=false}
    net?.send('HOSTTV',hello?{kind:'ping'}:{kind:'join',key,name,face})
   }
   timer=setInterval(ping,1100);ping()
  }
 }
 function command(action,arg){buzz(15);net?.send('HOSTTV',{kind:'command',action,arg,round:state.round,match:state.match})}
 function receive(from,s){
  if(!s)return
  if(s.kind==='bye'){join(s.text);return}
  if(s.kind==='rejoin'){hello=false;return}
  if(s.kind!=='state')return
  hello=true;last=Date.now();state=s
  const signal='P'+(s.phase==='lobby'?s.seat+1:s.p+1)+' · '+esc(name)
  const stamp=JSON.stringify(s)
  if(prev===stamp){if($('signal'))$('signal').innerHTML=signal;return}
  prev=stamp
  let g=games[s.chosen],body='',footer=''
  if(s.phase==='lobby'){
   body='<div class="remoteCard" style="background-image:url('+g.id+'.webp)">'+logo(s.chosen)+'</div><div class="row">'+s.names.map((n,i)=>'<span style="color:'+colours[i]+'">'+(n?esc(n):'Waiting for player')+'</span>').join(' · ')+'</div>'
   if(s.lead)body+='<div class="between remoteSelect"><button data-act="change" data-n="'+((s.chosen+3)%4)+'" aria-label="Previous game">'+icon('back')+'</button><b>'+g.name+'</b><button data-act="change" data-n="'+((s.chosen+1)%4)+'" aria-label="Next game">'+icon('forward')+'</button></div><button class="go" data-act="start">'+icon('play')+(s.joined===1?'Play vs CPU':'Start game')+'</button><button class="secondary" data-act="cup">'+icon('cup')+'Party Cup</button>'
   else body+='<p>Player 1 chooses the game. Your controls will appear here.</p>'
   footer=(s.lead?'<button data-act="sound">'+icon(s.sound?'sound':'mute')+' TV sound</button>':'')+'<button data-act="leave">Leave</button>'
  }else if(s.phase==='play'){
   const ready=s.step==='go'
   body='<div class="padlabel"><b>'+g.name+'</b><strong>'+s.score[s.p]+' pts</strong></div><p>'+g.instructions+'</p>'
   if(s.chosen===2&&s.locked&&ready)body+='<h2>Pick locked in</h2><p>Watch the TV.</p>'
   else{
    const disabled=!ready||s.chosen===2&&s.locked
    body+='<div class="taps taps'+s.chosen+'">'+g.buttons.map((word,i)=>'<button class="tap" data-move="'+i+'" '+(disabled?'disabled':'')+'>'+(s.chosen===0?icon(i?'forward':'back'):'')+word+(s.chosen===2&&ready?' <small>'+s.gold[i]+' gold</small>':'')+'</button>').join('')+'</div>'
    if(!ready)body+='<span class="soft">'+(s.step==='intro'?'Get ready…':'Watch the TV')+'</span>'
   }
   footer='<button data-act="pause">'+icon('pause')+' Pause</button>'
  }else if(s.phase==='watch'){body='<h2>Game in progress</h2><p>You can play when the TV returns to the arcade.</p>';footer='<button data-act="leave">Leave</button>'}
  else{
   body='<h1>'+esc(s.phase==='pause'?'Paused':s.result)+'</h1><p>'+s.score.join(' · ')+'</p>'+(s.totals?'<p>Party Cup · '+s.totals.join(' – ')+'</p>':'')
   if(s.phase==='pause')body+='<button class="go" data-act="pause">Resume</button>'
   else if(s.lead)body+='<button class="go" data-act="again">'+s.button+'</button>'
   if(s.lead)body+='<button class="secondary" data-act="home">Back to arcade</button>'
   else body+='<p>Waiting for player 1.</p>'
  }
  pad.style.setProperty('--player',colours[s.phase==='lobby'?s.seat:s.p]||colours[0])
  pad.innerHTML='<div class="padHead">'+brand+'<span id="signal">'+signal+'</span></div><div class="remote">'+body+'</div><div class="padFooter">'+footer+'</div>'
  pad.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
   if(b.dataset.act==='leave'){net.send('HOSTTV',{kind:'leave'});join('You left the room.');return}
   command(b.dataset.act,+b.dataset.n)
  })
  pad.querySelectorAll('[data-move]').forEach(b=>{
   b.onpointerdown=e=>{if(b.disabled)return;e.preventDefault();command('input',+b.dataset.move);if(s.chosen===2)pad.querySelectorAll('.tap').forEach(t=>t.disabled=true)}
   b.onclick=e=>{if(e.detail===0)command('input',+b.dataset.move)}
  })
 }
 document.addEventListener('visibilitychange',()=>{if(awakeOnce&&!document.hidden){awake();hello=false}})
 join()
}
