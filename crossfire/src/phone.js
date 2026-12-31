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
  if(!m||!m.t||m.t==='p')return;joined=true;$('cN').textContent=$('nm').value.trim();if(m.lead!=null)st.lead=m.lead;if(m.snd!=null)st.snd=m.snd;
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
/* five quick taps on your own name takes the lead */
let nT=0,nAt=0;const name5=()=>{const t=Date.now();if(t-nAt>2500){nT=0;nAt=t}if(++nT>=5){nT=0;nAt=0;send({t:'crown'})}};
$('cN').addEventListener('pointerdown',name5);$('seats').addEventListener('pointerdown',e=>{const d=e.target.closest('#seats>div');if(d&&[].indexOf.call($('seats').children,d)===ME)name5()});
function names(m){const e=$('lN');e.innerHTML='';if(m.late)return;m.ppl.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.className=i===m.i?'on':'';b.onclick=()=>{if(i===m.i)name5();else if(m.lead)send({t:'crown',v:i})};e.appendChild(b)});$('lH').hidden=!(m.lead&&m.ppl.length>1)}
function lobby(m){
  $('lT').textContent=m.late?'Battle in progress':'You\'re in';$('lP').textContent=m.late?'You\'ll join the next one.':m.i>5?'Six can play at once. You\'ll get a tank when someone leaves.':m.ppl.length>1?'Here so far:':'Others can join with the code on the TV.';document.documentElement.style.setProperty('--me',COL[m.i]||COL[5]);
  $('lead').hidden=!m.lead||m.late;$('lW').hidden=m.lead||m.late;$('lW').textContent=m.boss+' starts the battle.';names(m);if(!m.lead)return;
  pick('foes',[0,1,2,3,4,5].map(n=>[n,n,n>m.room]),m.bots,v=>send({t:'bots',v:v}));pick('skill',[[0,'Badly'],[1,'Decently'],[2,'Too well']],m.skill,v=>send({t:'skill',v:v}));pick('modeP',[[0,'Classic'],[1,'Squads']],m.sq,v=>send({t:'mode',v:v}));$('modeH').textContent=m.sq?(m.ppl.length+m.bots<4?'Three':'Two')+' tanks each on a bigger map. All of them can roll, one fires.':'One tank each.';pick('clock',[[0,'No timer'],[20,'20 sec'],[40,'40 sec']],m.clock,v=>send({t:'clock',v:v}));$('play').disabled=m.ppl.length+m.bots<2;$('lS').textContent=m.snd?'TV sound on':'TV sound off';
}
$('play').onclick=()=>send({t:'start'});$('lS').onclick=()=>send({t:'snd'});
function turn(m){
  const st0=m.sp,fresh=m.g!==stamp,next=fresh||m.r!==round;stamp=m.g;round=m.r;ME=m.me;WHO=m.who.map((n,i)=>i===ME?'You':n);
  const full=a=>{const o=[];for(let x=0;x<=m.W;x++){const i=Math.floor(x/st0),f=x/st0-i;o.push(f?a[i]*(1-f)+a[i+1]*f:a[i])}return o};
  S={W:m.W,per:m.per,tide:m.tide,top:full(m.top),first:full(m.fir),scars:m.sc.map(q=>({x:q[0],y:q[1],r:q[2]})),sea:m.sea,wind:m.wind,round:m.r,shots:[],fires:[],ev:[],tanks:m.tk.map((t,i)=>Object.assign({id:i,vx:0,vy:0,ammo:{}},t))};const own=S.tanks.filter(t=>t.team===ME);own.forEach(t=>t.ammo=m.ammo);
  hp=S.tanks.map(t=>t.hp);ghost=m.gh.length>3?m.gh:null;newLand();document.documentElement.style.setProperty('--me',COL[ME]);
  const sq=S.per>1;document.body.className='phone'+(sq?' sq':'');if(next){whole=sq?get('xf_zoom_sq')!=='1':get('xf_zoom')!=='1';mapBtn()}
  const live=own.filter(t=>t.alive),g0=!fresh&&live.find(t=>t.id===plan.gun)||live[0];if(fresh)plan={gun:g0.id,ang:g0.ang,pow:g0.pow,arm:'shell',moves:{}};if(m.locked)plan=Object.assign({},m.locked);else if(next){if(g0.id!==plan.gun){plan.gun=g0.id;plan.ang=g0.ang;plan.pow=g0.pow}plan.moves={};if(plan.arm!=='shell'&&!m.ammo[plan.arm])plan.arm='shell'}
  const me=myGun();squad();
  if(next){if(navigator.vibrate)try{navigator.vibrate(m.lost?[60,60,60]:30)}catch(e){}}
  due=m.left?Date.now()+m.left:0;mode='plan';locked=!!m.locked;wait=m.wait;$('panel').hidden=$('seats').hidden=$('bar').hidden=false;seats();fit();if(fresh)aimCam(0);
  if(locked)cover();else{only('');panel(next&&m.lost?'You lost '+m.lost+' last round':'')}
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
function seats(){$('seats').innerHTML=WHO.map((n,i)=>'<div class="'+(B.alive(S,i).length?'':'out')+'" style="--c:'+COL[i]+'">'+esc(n)+'<span class="hps">'+S.tanks.filter(t=>t.team===i).map(t=>'<i><u style="width:'+Math.round(t.hp/t.max*100)+'%"></u></i>').join('')+'</span></div>').join('')}
const keys=Object.keys(B.ARMS);keys.forEach(k=>{const b=document.createElement('button');b.id='w-'+k;b.innerHTML='<svg viewBox="0 0 24 22" fill="currentColor" aria-hidden="true">'+ICON[k]+'</svg>'+B.ARMS[k].name;b.onclick=()=>{plan.arm=k;panel()};$('arms').appendChild(b)});
/* Squads: one block per tank. The middle picks who fires, the arrows roll that tank */
function pickGun(id){const t=S.tanks[id];if(!t||!t.alive||locked)return;const o=myGun();if(o===t)return;o.ang=plan.ang;o.pow=plan.pow;plan.gun=id;plan.ang=t.ang;plan.pow=t.pow;panel('Tank '+(id-ME*S.per+1)+' fires this turn')}
function squad(){$('squad').hidden=S.per<2;$('mv').hidden=S.per>1;const e=$('squad');e.innerHTML='';if(S.per<2)return;S.tanks.filter(t=>t.team===ME).forEach((t,i)=>{const d=document.createElement('div');const mk=(h,l,f)=>{const b=document.createElement('button');b.innerHTML=h;b.setAttribute('aria-label',l);b.disabled=!t.alive;b.onclick=f;d.appendChild(b);return b},roll=v=>()=>{plan.moves[t.id]=plan.moves[t.id]===v?0:v;panel(plan.moves[t.id]?'Tank '+(i+1)+' rolls '+(v<0?'left':'right')+' before the shooting':'Tank '+(i+1)+' stays put')};
  t.ui=[mk('‹','Roll tank '+(i+1)+' left',roll(-1)),mk('','Tank '+(i+1)+' fires',()=>pickGun(t.id)),mk('›','Roll tank '+(i+1)+' right',roll(1))];t.ui[1].className='mid';e.appendChild(d)})}
function squadNow(){S.tanks.forEach(t=>{if(!t.ui)return;const n=t.id-ME*S.per+1,on=t.id===plan.gun;t.ui[0].className=plan.moves[t.id]===-1?'on':'';t.ui[2].className=plan.moves[t.id]===1?'on':'';t.ui[1].className='mid'+(on?' on':'');t.ui[1].innerHTML='<b class="num">'+n+'</b>'+(!t.alive?'gone':on?'fires':'')})}
function panel(tip){const me=myGun(),up=!!me&&me.alive;squadNow();$('ang').textContent=plan.ang+'°';$('pow').textContent=plan.pow;
  keys.forEach(k=>{const b=$('w-'+k);b.disabled=!up||(k!=='shell'&&!me.ammo[k]);b.className=plan.arm===k&&up?'on':''});[['mL',-1],['m0',0],['mR',1]].forEach(([i,v])=>{$(i).disabled=!up;$(i).className=(plan.moves[plan.gun]||0)===v&&up?'on':''});['pD','pU'].forEach(i=>$(i).disabled=!up);lockText();
  say(tip||'Round '+S.round+(S.round>S.tide?'. The sea is rising':S.round===S.tide?'. The sea rises after this':'')+'. '+TIP[plan.arm])}
const mapBtn=()=>$('bMap').textContent=whole?'Zoom in':'Whole map';mapBtn();$('bMap').onclick=()=>{whole=!whole;put(S.per>1?'xf_zoom_sq':'xf_zoom',whole?'0':'1');mapBtn()};
let sure=0;$('bRules').onclick=()=>{$('rules').hidden=false;sure=0;$('endIt').hidden=!st.lead;$('endIt').textContent='End this battle'};$('endIt').onclick=()=>{if(!sure++){$('endIt').textContent='Tap again to end it for everyone';return}$('rules').hidden=true;send({t:'lobby'})};$('closeRules').onclick=()=>$('rules').hidden=true;$('lR').onclick=()=>{$('rules').hidden=false;$('endIt').hidden=true};
[['mL',-1],['m0',0],['mR',1]].forEach(([i,v])=>$(i).onclick=()=>{plan.moves[plan.gun]=v;panel(v?'You\'ll roll before you fire. So might they':'')});
const turnBy=(a,p)=>{if(mode!=='plan'||locked)return;plan.ang=clamp(plan.ang+a,2,178);plan.pow=clamp(plan.pow+p,15,100);panel()};
[['aL',1,0],['aR',-1,0],['pD',0,-1],['pU',0,1]].forEach(([i,a,p])=>{let h=0,n=0;const b=$(i),stop=()=>{clearInterval(h);h=0};b.addEventListener('pointerdown',()=>{stop();n=0;h=setInterval(()=>{if(++n>5)turnBy(a,p)},55)});['pointerup','pointerleave','pointercancel'].forEach(e=>b.addEventListener(e,stop));b.onclick=()=>{if(n<6)turnBy(a,p)};b.oncontextmenu=e=>e.preventDefault()});
let drag=false;const aim=e=>{const me=myGun(),x=goX(me),dx=e.clientX-X(x),dy=Y(B.gy(S,x)-20)-e.clientY,d=Math.hypot(dx,dy);if(d<10)return;let a=Math.atan2(dy,dx)*180/PI;if(a<-90)a=178;plan.ang=Math.round(clamp(a,2,178));plan.pow=Math.round(clamp(d/(Math.min(VW,rect.h*1.6)*.42)*100,15,100));panel()};
cv.addEventListener('pointerdown',e=>{if(mode!=='plan'||locked)return;if(S.per>1){let hit=null,bd=30;S.tanks.forEach(t=>{if(t.team!==ME||!t.alive||t.id===plan.gun)return;const d=Math.hypot(X(t.x)-e.clientX,Y(t.y)-20-e.clientY);if(d<bd){bd=d;hit=t}});if(hit){pickGun(hit.id);return}}drag=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}aim(e)});cv.addEventListener('pointermove',e=>{if(drag&&mode==='plan'&&!locked)aim(e)});['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>drag=false));
let last=0;function frame(now){requestAnimationFrame(frame);const raw=Math.min(.25,(now-last)/1000||.016);last=now;if(mode==='look'||(mode==='plan'&&locked))return;life(Math.min(raw,.05));aimCam(Math.min(raw,.05));draw()}
addEventListener('resize',()=>fit());S.tanks.length=0;newLand();fit();aimCam(0);only('joinV');requestAnimationFrame(frame);
window.crossfire={get S(){return S},get mode(){return mode},get plan(){return plan},get locked(){return locked},drop(){try{conn.close()}catch(e){}}};
}
if(TV)startTV();else startPhone(QS.get('join')||'');
