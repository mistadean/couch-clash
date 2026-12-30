/* ---------- A phone: your private aim ---------- */
function startPhone(pre){
document.body.className='phone';
let id=get('xf_id');if(!id){id=Math.random().toString(36).slice(2)+Date.now().toString(36);put('xf_id',id)}
let peer=null,conn=null,code='',want=false,joined=false,tries=0,heard=0,tm=0,st={},wl=null,stamp=0,round=0,locked=false,wait=[];
$('nm').value=get('xf_name')||'';$('cd').value=pre||'';const err=t=>$('err').textContent=t;
const send=m=>tell(conn,m);
/* ---------- Connection ---------- */
function net(){try{if(peer)peer.destroy()}catch(e){}if(!window.Peer){err('The page didn\'t load fully. Refresh and try again.');return}const q=peer=new Peer(peerOpts());q.on('open',()=>{if(q===peer)dial()});q.on('error',e=>{if(q!==peer)return;if(e.type==='peer-unavailable'&&!joined&&tries>1){stop('No battle with code '+code+'. Check the numbers on the TV.')}else again()})}
function dial(){if(!want)return;const c=conn=peer.connect(PRE+code,{serialization:'json',reliable:true});if(!c)return again();c.on('open',()=>{tries=0;heard=Date.now();tell(c,{t:'hi',id:id,name:$('nm').value})});c.on('data',m=>{if(c!==conn)return;heard=Date.now();$('lost').hidden=true;on(m)});const lost=()=>{if(conn===c&&want)again()};c.on('close',lost);c.on('error',lost);setTimeout(()=>{if(conn===c&&!c.open)lost()},7000)}
function stop(t){want=false;clearTimeout(tm);$('go').disabled=false;err(t)}
function again(){clearTimeout(tm);if(joined)$('lost').hidden=false;else err('Still trying to reach the TV...');if(++tries>4&&!joined)return stop('Couldn\'t reach the TV. Check the code, and that this phone is online.');tm=setTimeout(()=>{if(!want)return;if(!peer||peer.destroyed||peer.disconnected||tries%3===0)net();else dial()},1200)}
setInterval(()=>{if(want&&joined){send({t:'p'});if(Date.now()-heard>9000){heard=Date.now();again()}}},3000);
const lockScreen=()=>{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&want){lockScreen();if(!conn||!conn.open)again();else send({t:'p'})}});
$('join').onsubmit=e=>{e.preventDefault();code=$('cd').value.trim();if(!$('nm').value.trim()){err('Pop your name in first.');$('nm').focus();return}if(!/^\d{4}$/.test(code)){err('Type the 4 numbers from the TV.');return}put('xf_name',$('nm').value.trim());err('Joining...');$('go').disabled=true;want=true;tries=0;net();lockScreen()};
/* ---------- What the TV says ---------- */
const only=k=>['joinV','lobbyV','coverV'].forEach(i=>$(i).hidden=i!==k);
function on(m){
  if(!m||!m.t||m.t==='p')return;joined=true;if(m.lead!=null)st.lead=m.lead;if(m.snd!=null)st.snd=m.snd;
  if(m.t==='lobby'){mode='idle';$('panel').hidden=$('seats').hidden=$('bar').hidden=true;only('lobbyV');lobby(m)}
  if(m.t!=='wait'&&m.t!=='turn')$('rules').hidden=true;
  if(m.t==='turn')turn(m);
  if(m.t==='out'){mode='look';locked=true;isOut=true;wait=m.wait;$('panel').hidden=$('seats').hidden=$('bar').hidden=true;outCard()}else if(m.t!=='wait')isOut=false;
  if(m.t==='wait'){wait=m.w;if(isOut)outCard();else if(mode==='plan'&&locked)cover()}
  if(m.t==='fight'){mode='look';locked=true;only('coverV');$('cT').textContent='Look at the TV';$('cP').textContent='Everyone has locked in.';$('cB').innerHTML=''}
  if(m.t==='over'){mode='look';only('coverV');$('cT').textContent=m.won?'You won':m.win+' won';$('cP').textContent=m.lead?'':'Waiting for the next battle.';$('cB').innerHTML='';if(m.lead){btn('Fight again','go',()=>send({t:'start'}));btn('Change the line-up','',()=>send({t:'lobby'}))}}
}
function btn(t,c,f){const b=document.createElement('button');b.textContent=t;b.className=c+' wide';b.onclick=f;$('cB').appendChild(b);return b}
function pick(box,items,cur,f){const e=$(box);e.innerHTML='';items.forEach(([v,n,off])=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.disabled=!!off;b.className=v===cur?'on':'';b.onclick=()=>f(v);e.appendChild(b)})}
function lobby(m){
  $('lT').textContent=m.late?'Battle in progress':'You\'re in';$('lP').textContent=m.late?'You\'ll join the next one.':m.i>5?'Six can play at once. You\'ll get a tank when someone leaves.':m.ppl.length>1?'Playing: '+m.ppl.join(', '):'Others can join with the code on the TV.';document.documentElement.style.setProperty('--me',COL[m.i]||COL[5]);
  $('lead').hidden=!m.lead||m.late;$('lW').hidden=m.lead||m.late;$('lW').textContent=m.ppl[0]+' starts the battle.';if(!m.lead)return;
  pick('foes',[0,1,2,3,4,5].map(n=>[n,n,n>m.room]),m.bots,v=>send({t:'bots',v:v}));pick('skill',[[0,'Badly'],[1,'Decently'],[2,'Too well']],m.skill,v=>send({t:'skill',v:v}));pick('clock',[[0,'No timer'],[20,'20 sec'],[40,'40 sec']],m.clock,v=>send({t:'clock',v:v}));$('play').disabled=m.ppl.length+m.bots<2;$('lS').textContent=m.snd?'TV sound on':'TV sound off';
}
$('play').onclick=()=>send({t:'start'});$('lS').onclick=()=>send({t:'snd'});
function turn(m){
  const fresh=m.g!==stamp,next=fresh||m.r!==round;stamp=m.g;round=m.r;ME=m.me;WHO=m.who.map((n,i)=>i===ME?'You':n);
  const full=a=>{const o=[];for(let x=0;x<=W;x++){const i=x>>1;o.push(x%2?(a[i]+a[i+1])/2:a[i])}return o};
  S={W:W,top:full(m.top),first:full(m.fir),scars:m.sc.map(q=>({x:q[0],y:q[1],r:q[2]})),sea:m.sea,wind:m.wind,round:m.r,shots:[],fires:[],ev:[],tanks:m.tk.map((t,i)=>Object.assign({id:i,vx:0,vy:0,ammo:{}},t))};S.tanks[ME].ammo=m.ammo;
  hp=S.tanks.map(t=>t.hp);ghost=m.gh.length>3?m.gh:null;newLand();const me=S.tanks[ME];document.documentElement.style.setProperty('--me',COL[ME]);
  if(fresh)plan={ang:me.ang,pow:m.pow,arm:'shell',move:0};if(m.locked)plan=Object.assign({},m.locked);else if(next){plan.move=0;if(plan.arm!=='shell'&&!me.ammo[plan.arm])plan.arm='shell'}
  if(next){if(navigator.vibrate)try{navigator.vibrate(m.lost?[60,60,60]:30)}catch(e){}}
  due=m.left?Date.now()+m.left:0;mode='plan';locked=!!m.locked;wait=m.wait;$('panel').hidden=$('seats').hidden=$('bar').hidden=false;seats();fit();if(fresh)aimCam(0);
  if(locked)cover();else{only('');panel(next&&m.lost&&me.alive?'You lost '+m.lost+' last round':'')}
}
/* once you lock in, your aim leaves the screen too, so nobody reads it off your lap */
function cover(){only('coverV');const o=wait.filter(n=>n!==$('nm').value.trim());$('cT').textContent='Locked in';$('cP').textContent=o.length?'Waiting for '+o.join(', ')+'.':'Everyone is ready.';$('cB').innerHTML='';btn('Change my mind','',()=>{send({t:'unlock'});locked=false;only('');panel()});if(st.lead&&o.length)btn('Fire without '+(o.length>1?'them':o[0]),'',()=>send({t:'skip'}))}
let isOut=false;
function outCard(){only('coverV');$('cT').textContent='You\'re out';$('cP').textContent='Watch the rest on the TV.';$('cB').innerHTML='';if(st.lead&&wait.length)btn('Fire without '+(wait.length>1?'them':wait[0]),'',()=>send({t:'skip'}));if(st.lead){let n=0;const b=btn('End this battle','',()=>{if(!n++){b.textContent='Tap again to end it for everyone';return}send({t:'lobby'})})}}
let due=0;const lockText=()=>{const n=due?Math.max(0,Math.ceil((due-Date.now())/1000)):0,t=due?'Lock in '+n:'Lock in';if($('lock').textContent!==t)$('lock').textContent=t;$('lock').style.background=due&&n<=5?'#efe8d6':''};
setInterval(()=>{if(mode!=='plan'||locked)return;lockText();if(due&&Date.now()>=due){$('rules').hidden=true;$('lock').onclick()}},150);
$('lock').onclick=()=>{if(mode!=='plan'||locked)return;locked=true;send(Object.assign({t:'lock',r:round,g:stamp},plan));cover();if(navigator.vibrate)try{navigator.vibrate([20,40,50])}catch(e){}};
/* ---------- Controls ---------- */
const say=t=>$('say').textContent=t;
function seats(){$('seats').innerHTML=S.tanks.map(t=>'<div class="'+(t.alive?'':'out')+'" style="--c:'+COL[t.id]+'">'+esc(WHO[t.id])+'<i><u style="width:'+Math.round(t.hp)+'%"></u></i></div>').join('')}
const keys=Object.keys(B.ARMS);keys.forEach(k=>{const b=document.createElement('button');b.id='w-'+k;b.innerHTML='<svg viewBox="0 0 24 22" fill="currentColor" aria-hidden="true">'+ICON[k]+'</svg>'+B.ARMS[k].name;b.onclick=()=>{plan.arm=k;panel()};$('arms').appendChild(b)});
function panel(tip){const up=S.tanks[ME].alive,me=S.tanks[ME];$('ang').textContent=plan.ang+'°';$('pow').textContent=plan.pow;
  keys.forEach(k=>{const b=$('w-'+k);b.disabled=!up||(k!=='shell'&&!me.ammo[k]);b.className=plan.arm===k&&up?'on':''});[['mL',-1],['m0',0],['mR',1]].forEach(([i,v])=>{$(i).disabled=!up;$(i).className=plan.move===v&&up?'on':''});['pD','pU'].forEach(i=>$(i).disabled=!up);lockText();
  say(tip||'Round '+S.round+(S.round>5?'. The sea is rising':S.round===5?'. The sea rises after this':'')+'. '+TIP[plan.arm])}
const mapBtn=()=>$('bMap').textContent=whole?'Zoom in':'Whole map';mapBtn();$('bMap').onclick=()=>{whole=!whole;put('xf_zoom',whole?'0':'1');mapBtn()};
let sure=0;$('bRules').onclick=()=>{$('rules').hidden=false;sure=0;$('endIt').hidden=!st.lead;$('endIt').textContent='End this battle'};$('endIt').onclick=()=>{if(!sure++){$('endIt').textContent='Tap again to end it for everyone';return}$('rules').hidden=true;send({t:'lobby'})};$('closeRules').onclick=()=>$('rules').hidden=true;$('lR').onclick=()=>{$('rules').hidden=false;$('endIt').hidden=true};
[['mL',-1],['m0',0],['mR',1]].forEach(([i,v])=>$(i).onclick=()=>{plan.move=v;panel(v?'You\'ll roll before you fire. So might they':'')});
const turnBy=(a,p)=>{if(mode!=='plan'||locked)return;plan.ang=clamp(plan.ang+a,2,178);plan.pow=clamp(plan.pow+p,15,100);panel()};
[['aL',1,0],['aR',-1,0],['pD',0,-1],['pU',0,1]].forEach(([i,a,p])=>{let h=0,n=0;const b=$(i),stop=()=>{clearInterval(h);h=0};b.addEventListener('pointerdown',()=>{stop();n=0;h=setInterval(()=>{if(++n>5)turnBy(a,p)},55)});['pointerup','pointerleave','pointercancel'].forEach(e=>b.addEventListener(e,stop));b.onclick=()=>{if(n<6)turnBy(a,p)};b.oncontextmenu=e=>e.preventDefault()});
const minX=x=>clamp(x,151,W-151);
let drag=false;const aim=e=>{const me=S.tanks[ME];const x=minX(me.x+plan.move*78),dx=e.clientX-X(x),dy=Y(B.gy(S,x)-20)-e.clientY,d=Math.hypot(dx,dy);if(d<10)return;let a=Math.atan2(dy,dx)*180/PI;if(a<-90)a=178;plan.ang=Math.round(clamp(a,2,178));plan.pow=Math.round(clamp(d/(Math.min(VW,rect.h*1.6)*.42)*100,15,100));panel()};
cv.addEventListener('pointerdown',e=>{if(mode!=='plan'||locked)return;drag=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}aim(e)});cv.addEventListener('pointermove',e=>{if(drag&&mode==='plan'&&!locked)aim(e)});['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>drag=false));
let last=0;function frame(now){requestAnimationFrame(frame);const raw=Math.min(.25,(now-last)/1000||.016);last=now;if(mode==='look'||(mode==='plan'&&locked))return;life(Math.min(raw,.05));aimCam(Math.min(raw,.05));draw()}
addEventListener('resize',()=>fit());S.tanks.length=0;newLand();fit();aimCam(0);only('joinV');requestAnimationFrame(frame);
window.crossfire={get S(){return S},get mode(){return mode},get plan(){return plan},get locked(){return locked},drop(){try{conn.close()}catch(e){}}};
}
if(TV)startTV();else startPhone(QS.get('join')||'');
