/* ---------- The TV: runs the game ---------- */
function startTV(){
document.body.className='tv';
const P=[];/* people: {id,name,conn,on,heard,score,c} in joining order */
let code='',peer=null,phase='lobby',sound=true,boss=null,picker=null,used={},cur=null,k=0,tried={},passed={},quiet={},said=[],who=null,bubble='',opts=[],votes={},bets={},fans={},note='',T=0,due=0,span=0,step=0,open=false,acts=1,late=false;
const here=()=>P.filter(p=>p.on),lead=()=>{if(!boss||!boss.on||P.indexOf(boss)<0)boss=here()[0]||null;return boss},clean=n=>String(n||'').replace(/[<>&"\\]/g,'').trim().slice(0,10)||'Player';
/* which board is next. Carries on from last time, so nobody gets the same questions twice until they have all been played */
let N=+(get('sp_up')||5)%BOARDS.length,BOARD=BOARDS[N].cats,FINAL=BOARDS[N].final,fresh=true;
const total=16,val=r=>(r+1)*100;
/* ---------- Sound: the host's clips, and a few beeps ---------- */
let ac=null,an=null,clip={},now=null,bins=null;
function wake(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A()}catch(e){return}an=ac.createAnalyser();an.fftSize=256;bins=new Uint8Array(128);an.connect(ac.destination);
  load(Object.keys(LINES).concat(boardClips()))}
  if(ac.state==='suspended')ac.resume();setTimeout(()=>{$('snd').hidden=ac.state==='running'},300)}
const boardClips=()=>{const n=[FINAL.q];BOARD.forEach(c=>c.qs.forEach(q=>n.push(q.q)));return n};
function load(n){n.forEach(f=>{if(!clip[f])fetch('voice/'+clipName(LINES[f]||f)+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b,d=>{clip[f]=d},()=>{})).catch(()=>{})})}
function nextBoard(){boardClips().forEach(f=>delete clip[f]);N=(N+1)%BOARDS.length;BOARD=BOARDS[N].cats;FINAL=BOARDS[N].final;if(ac)load(boardClips())}
function hush(){if(now){const n=now;now=null;n.onended=null;try{n.stop()}catch(e){}}}
/* says a line and gives back roughly how long it takes, so the game keeps time even with no sound */
function voice(f){hush();const b=clip[f],ms=b?b.duration*1000:900+(LINES[f]||f).length*62;if(b&&ac.state==='running'&&sound){const s=now=ac.createBufferSource();s.buffer=b;s.connect(an);s.onended=()=>{if(now===s)now=null};s.start()}return ms}
/* only between games, never in the middle of one */
const check=()=>fresher(()=>phase==='lobby'||phase==='over');setInterval(()=>{if(phase==='lobby'||phase==='over')check()},60000);check();
const any=(f,n)=>f+Math.floor(Math.random()*n);
function tone(a,b,t,v,type,d){if(!ac||!sound||ac.state!=='running')return;const n=ac.currentTime+(d||0),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+t+.02)}
const sfx={buzz:()=>tone(520,780,.16,.16,'square'),yes:()=>[523,659,784].forEach((f,i)=>tone(f,f,.22,.16,'triangle',i*.09)),no:()=>tone(190,80,.42,.2,'sawtooth'),tick:n=>tone(n%2?620:780,n%2?560:700,.05,.07,'triangle'),go:()=>tone(880,1320,.13,.12,'triangle'),pop:()=>tone(700,900,.05,.06,'square'),win:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,f,.35,.16,'triangle',i*.13))};
/* ---------- Connection ---------- */
function room(n){
  const old=get('sp_room');code=old&&/^\d{4}$/.test(old)&&n<4?old:('000'+Math.floor(Math.random()*1e4)).slice(-4);
  if(!window.Peer){status('Phones can\'t join: the page didn\'t load fully. Refresh the TV.');return}
  peer=new Peer(PRE+code,peerOpts());
  peer.on('open',()=>{put('sp_room',code);const keep=LOCAL?['peerport','ai'].filter(q=>QS.get(q)).map(q=>'&'+q+'='+encodeURIComponent(QS.get(q))).join(''):'';joinCard(location.origin+location.pathname+'?join='+code+keep);status('')});
  peer.on('error',e=>{if(e.type==='unavailable-id'){try{peer.destroy()}catch(x){}setTimeout(()=>room(n+1),n<4?2500:100)}else if(e.type!=='peer-unavailable'&&!$('jcode').textContent){status('Can\'t reach the internet. Trying again...');setTimeout(()=>{try{peer.destroy()}catch(x){}room(0)},4000)}});
  peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1000));
  peer.on('connection',c=>{c.on('data',d=>{if(d&&typeof d==='object')hear(c,d)});c.on('close',()=>gone(c));c.on('error',()=>gone(c))});
}
const status=t=>{$('net').textContent=t;$('net').hidden=!t};
function joinCard(url){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),c=$('jqr'),x=c.getContext('2d');c.width=c.height=(n+6)*8;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#14123a';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+3)*8,(i+3)*8,8,8);$('jcode').textContent=code;$('jurl').textContent=LOCAL?location.host:'is.gd/spititout'}
function gone(c){const p=P.find(q=>q.conn===c);if(p&&p.on){p.on=false;left(p)}}
/* somebody's phone dropped off: don't leave everyone waiting for it */
function left(p){if((phase==='hold'||phase==='judge')&&who===p)reopen();else if(phase==='ask')dry();else if(phase==='choice')enough();else if(phase==='bet'||phase==='final')allIn();draw()}
setInterval(()=>{const n=Date.now();P.forEach(p=>{if(p.on&&n-p.heard>11000){p.on=false;left(p)}})},2000);
function hear(c,d){
  if(d.t==='hi'){const id=String(d.id||'').slice(0,40);if(!id)return;let p=P.find(q=>q.id===id);if(!p){if(here().length>=8)return tell(c,{t:'full'});p={id:id,score:0,c:COL[P.length%COL.length]};P.push(p);sfx.pop()}if(p.conn&&p.conn!==c){const o=p.conn;p.conn=null;try{o.close()}catch(e){}}if(d.ver!==VER)check();p.conn=c;p.name=clean(d.name);p.on=true;p.heard=Date.now();return draw()}
  const p=P.find(q=>q.conn===c);if(!p)return;p.heard=Date.now();if(!p.on){p.on=true;draw()}
  if(d.t==='p')return tell(c,{t:'p'});
  if(d.t==='crown'){const q=d.v==null?p:p===lead()?here()[+d.v]:null;if(q){boss=q;draw()}return}
  if(d.t==='pick'&&phase==='board'&&p===chooser())return pick(+d.c,+d.r);
  if(d.t==='buzz'&&phase==='ask'&&open&&d.k===k&&!tried[p.id]){acts++;hush();sfx.buzz();who=p;phase='hold';delete passed[p.id];if(d.typed)wait(15000,slow,1);else wait(HOLD+300,()=>{phase='judge';wait(13000,reopen);draw()},1);return draw()}
  if(d.t==='up'&&phase==='hold'&&who===p){phase='judge';wait(13000,reopen);return draw()}
  if(d.t==='ans'&&(phase==='hold'||phase==='judge')&&who===p&&d.k===k)return answered(d);
  if(d.t==='pass'&&phase==='ask'&&d.k===k){acts++;passed[p.id]=1;dry();return draw()}
  if(d.t==='opt'&&phase==='choice'&&d.k===k&&fans[p.id]==null){acts++;fans[p.id]=+d.v;sfx.pop();enough();return draw()}
  if(d.t==='allow'&&phase==='show')return allow(p,said[+d.v]);
  if(d.t==='ref'&&phase==='ref'&&p===ref())return verdict(!!d.v);
  if(d.t==='bet'&&phase==='bet'&&bets[p.id]==null){bets[p.id]=Math.max(0,Math.min(most(p),Math.round(+d.v)||0));sfx.pop();allIn();return draw()}
  if(d.t==='fin'&&phase==='final'&&!fans[p.id]){fans[p.id]=String(d.v||'').slice(0,60)||'Nothing';sfx.pop();allIn();return draw()}
  if(p!==lead())return;
  if(d.t==='snd'){sound=!sound;if(!sound)hush();draw()}
  if(d.t==='start'&&(phase==='lobby'||phase==='over'))start();
  if(d.t==='next'&&phase==='show')next();
  if(d.t==='lobby'){stop();hush();phase='lobby';draw()}
}
/* ---------- The game ---------- */
const stop=()=>{clearTimeout(T);due=0};
function wait(ms,f,bar){clearTimeout(T);due=bar?Date.now()+ms:0;span=ms;T=setTimeout(()=>{due=0;f()},ms)}
const chooser=()=>picker&&picker.on?picker:lead();
function start(){P.slice().forEach(p=>{if(!p.on)P.splice(P.indexOf(p),1);else p.score=0});used={};const h=here();if(!h.length)return;if(!fresh)nextBoard();fresh=false;put('sp_up',(N+1)%BOARDS.length);picker=h[Math.floor(Math.random()*h.length)];phase='board';voice('hello');turn();draw()}
/* 30 seconds to pick, then it is random. Nobody else can pick for you. If nobody touched a phone last question, it waits */
function turn(){stop();if(acts)wait(30000,()=>{const f=[];BOARD.forEach((c,i)=>c.qs.forEach((q,j)=>{if(!used[i+'-'+j])f.push([i,j])}));const r=f[Math.floor(Math.random()*f.length)];if(r&&here().length)pick(r[0],r[1])},1)}
function board(){stop();cur=null;who=null;if(Object.keys(used).length>=total)return betting();phase='board';voice('pick');turn();draw()}
function pick(c,r){const q=BOARD[c]&&BOARD[c].qs[r];if(!q||used[c+'-'+r])return;used[c+'-'+r]=1;k++;cur={q:q,v:val(r),cat:BOARD[c].name};tried={};passed={};quiet={};said=[];who=null;note='';acts=0;phase='ask';listen(voice(q.q),7000)}
/* nobody can answer until the host has finished talking */
function listen(ms,t){open=false;wait(ms+80,()=>{open=true;sfx.go();wait(t,help,1);draw()});draw()}
const could=()=>here().filter(p=>!tried[p.id]&&!passed[p.id]);
function dry(){if(phase==='ask'&&here().length&&!could().length)help()}
/* back to an open question after a wrong answer, a dropped phone or a mumble */
function reopen(line){const w=who;who=null;bubble='';if(typeof line!=='string'&&w){quiet[w.id]=(quiet[w.id]||0)+1;if(quiet[w.id]>1)tried[w.id]=1;line='what'}if(!here().filter(p=>!tried[p.id]&&!passed[p.id]).length)return help();phase='ask';listen(voice(line),5000)}
/* held the button and said nothing, or ran out of time typing: that counts as wrong */
function slow(){bubble='';late=true;verdict(false)}
function answered(d){const h=String(d.heard||'').slice(0,90);if(d.slow)return slow();if(d.quiet||(!h&&!d.fail))return reopen();bubble=h;if(d.fail){phase='ref';note=d.fail==='day'?'The AI has used up today\'s free allowance.':'The AI didn\'t answer.';stop();return draw()}phase='heard';const ok=!!d.ok;wait(1300,()=>verdict(ok));draw()}
/* only if the AI is down: someone else in the room decides */
const ref=()=>{const o=here().filter(p=>p!==who);return lead()!==who||!o.length?lead():o[0]};
function verdict(ok){const p=who;if(!p)return;if(!late)said.push({p:p,h:bubble||'(not heard)',ok:ok});if(ok){p.score+=cur.v;picker=p;sfx.yes();const l=any('yes',3);note=p.name+' gets '+cur.v;return show(l)}
  tried[p.id]=1;p.score-=cur.v;sfx.no();const more=here().filter(q=>!tried[q.id]&&!passed[q.id]).length;phase='no';const ms=voice(any('no',3));wait(Math.max(1300,ms),()=>{who=null;late=false;if(more)reopen('else0');else help()});draw()}
function help(){if(phase==='choice')return;stop();who=null;bubble='';if(!here().length){note='No phones connected';return show()}phase='choice';fans={};opts=cur.q.x.concat(cur.q.a).map(o=>[Math.random(),o]).sort((a,b)=>a[0]-b[0]).map(o=>o[1]);const ms=voice('help');wait(ms+8000,tally,1);draw()}
function enough(){if(phase==='choice'&&here().every(p=>fans[p.id]!=null))wait(500,tally)}
function tally(){const ok=P.filter(p=>fans[p.id]!=null&&opts[fans[p.id]]===cur.q.a);ok.forEach(p=>{p.score+=cur.v/2;p.half=k});note=ok.length?ok.map(p=>p.name).join(', ')+(ok.length>1?' get ':' gets ')+cur.v/2:'Nobody got it';(ok.length?sfx.yes:sfx.no)();show()}
function show(l){phase='show';votes={};who=null;bubble='';if(l)voice(l);wait(said.some(s=>!s.ok)?7000:3500,next,1);draw()}
function next(){if(phase==='show')board()}
function allow(p,s){if(!s||s.ok||(s.p===p&&here().length>1))return;const i=said.indexOf(s);votes[i]=votes[i]||{};votes[i][p.id]=1;const need=Math.max(1,Math.ceil(here().filter(q=>q!==s.p).length/2));if(Object.keys(votes[i]).length>=need){s.ok=true;s.p.score+=cur.v*2-(s.p.half===k?cur.v/2:0)/* their lost points back, plus the win */;picker=s.p;note=s.p.name+' gets '+cur.v;voice('allow');wait(4500,next,1)}draw()}
/* ---------- The final ---------- */
const most=p=>Math.max(200,p.score);
function betting(){phase='bet';bets={};fans={};k++;note='';const ms=voice('bet');wait(ms+30000,finalQ,1);draw()}
function allIn(){const h=here();if(!h.length)return;if(phase==='bet'&&h.every(p=>bets[p.id]!=null))wait(500,finalQ);if(phase==='final'&&h.every(p=>fans[p.id]))wait(500,mark)}
function finalQ(){phase='final';const ms=voice(FINAL.q);wait(ms+40000,mark,1);draw()}
function mark(){if(phase==='mark')return;stop();phase='mark';step=-1;const row=here().slice().sort((a,b)=>a.score-b.score);draw();
  Promise.all(row.map(p=>fans[p.id]&&fans[p.id]!=='Nothing'?ask({q:FINAL.name+': '+FINAL.q,a:FINAL.a,also:FINAL.also,text:fans[p.id]}).then(r=>({p:p,h:fans[p.id],ok:r.fail?fans[p.id].toLowerCase().indexOf(FINAL.a.toLowerCase())>=0:!!r.ok})):{p:p,h:'No answer',ok:false})).then(a=>{if(phase!=='mark')return;said=a;const one=()=>{if(++step>=said.length){return wait(3200,over)}const s=said[step],b=bets[s.p.id]||0;s.b=b;s.p.score+=s.ok?b:-b;(s.ok?sfx.yes:sfx.no)();draw();wait(2600,one)};wait(700,one)})}
function over(){phase='over';sfx.win();voice('win');draw()}
/* ---------- What each phone is told ---------- */
function sync(p){
  const l=lead()===p,m={ver:VER,t:phase,k:k,lead:l,snd:sound,me:p.name,c:p.c,s:p.score,boss:lead()?lead().name:''},w=who?who.name:'';
  if(phase==='lobby'){m.ppl=here().map(q=>q.name);m.i=here().indexOf(p)}
  if(phase==='board'){const ch=chooser();m.pick=ch===p;m.who=ch?ch.name:'';if(m.pick){m.cats=BOARD.map(c=>c.name);m.used=used;m.rows=BOARD[0].qs.length}}
  if(cur){m.cat=cur.cat;m.v=cur.v}
  if(phase==='ask'){m.q=cur.q.q;m.open=open;m.can=!tried[p.id];m.passed=!!passed[p.id];m.key=[cur.q.a,cur.q.also]}
  if(phase==='hold'||phase==='judge'||phase==='heard'||phase==='no'){m.mine=who===p;m.who=w;m.q=cur.q.q;m.late=late}
  if(phase==='ref'){m.ref=ref()===p;m.who=w;m.h=bubble;m.a=cur.q.a;m.by=ref()?ref().name:''}
  if(phase==='choice'){m.opts=opts;m.got=fans[p.id];m.v=cur.v/2}
  if(phase==='show'){m.a=cur.q.a;m.note=note;m.said=said.map((s,i)=>({n:s.p.name,h:s.h,ok:s.ok,mine:s.p===p&&here().length>1,v:!!(votes[i]&&votes[i][p.id])}))}
  if(phase==='bet'){m.cat=FINAL.name;m.max=most(p);m.got=bets[p.id]}
  if(phase==='final'){m.q=FINAL.q;m.got=fans[p.id];m.b=bets[p.id]||0}
  if(phase==='over'){const r=rank();m.place=r.indexOf(p)+1;m.win=r[0]?r[0].name:''}
  tell(p.conn,m)}
const rank=()=>P.slice().sort((a,b)=>b.score-a.score);
/* ---------- The picture ---------- */
let seen='';
function draw(){
  lead();document.body.className='tv at-'+phase;const big=(a,b,c)=>'<p class="cat">'+a+'</p><h2 class="q'+(b.length>70?' long':'')+'">'+esc(b)+'</h2>'+(c||'');let h='';
  const tag=cur?esc(cur.cat)+' for '+cur.v:'',L=lead();
  if(phase==='lobby')h='<h1>Spit<br>It Out</h1><p class="sub">'+(here().length?esc(L.name)+' starts the game. Wrong answers lose points.':'Scan the code with your phone to play.')+'</p>';
  if(phase==='board'){const ch=chooser();h='<div id="grid">'+BOARD.map((c,i)=>'<div><b>'+esc(c.name)+'</b>'+c.qs.map((q,j)=>'<i class="'+(used[i+'-'+j]?'gone':'')+'">'+(used[i+'-'+j]?'':val(j))+'</i>').join('')+'</div>').join('')+'</div><p class="sub">'+(ch?esc(ch.name)+', pick one on your phone.':'Waiting for a phone.')+'</p>'}
  if(phase==='ask')h=big(tag,cur.q.q,'<p class="sub">'+(open?'Go! Hold the button and say it.':'Listen...')+'</p>');
  if(phase==='hold')h=big(tag,cur.q.q,'<p class="sub"><b class="who" style="background:'+who.c+'">'+esc(who.name)+'</b> is answering</p>');
  if(phase==='judge')h=big(tag,cur.q.q,'<p class="sub">Hmm...</p>');
  if(phase==='heard'||phase==='no'||phase==='ref')h=big(tag,cur.q.q,(bubble?'<div class="bub" style="border-color:'+who.c+'"><small>'+esc(who.name)+'</small>'+esc(bubble)+'</div>':'')+(phase==='no'?'<p class="stamp">'+(late?'Too slow':'Nope')+' −'+cur.v+'</p>':phase==='ref'?'<p class="sub">'+esc(note)+' '+(ref()?esc(ref().name)+' decides.':'')+'</p>':''));
  if(phase==='choice')h=big(esc(cur.cat)+' for '+cur.v/2,cur.q.q,'<div class="opts">'+opts.map(o=>'<div>'+esc(o)+'</div>').join('')+'</div>');
  if(phase==='show')h='<p class="cat">'+esc(cur.q.q)+'</p><h2 class="ans">'+esc(cur.q.a)+'</h2><p class="sub">'+esc(note)+'</p><div class="robs">'+said.filter(s=>!s.ok).map(s=>'<div class="bub sm" style="border-color:'+s.p.c+'"><small>'+esc(s.p.name)+' said</small>'+esc(s.h)+'</div>').join('')+'</div>'+(said.some(s=>!s.ok)?'<p class="tip">Got robbed? Vote to count it on your phones.</p>':'');
  if(phase==='bet')h=big('Final question',FINAL.name,'<p class="sub">Bet on your phone. Keep it secret.</p>');
  if(phase==='final')h=big('Final question: '+FINAL.name,FINAL.q,'<p class="sub">Type your answer on your phone.</p>');
  if(phase==='mark')h='<p class="cat">The answer is</p><h2 class="ans">'+(step<0?'...':esc(FINAL.a))+'</h2>'+(step<0?'':said.slice(0,step+1).map(s=>'<div class="fin" style="border-color:'+s.p.c+'"><b>'+esc(s.p.name)+'</b><span>'+esc(s.h)+'</span><em>'+(s.ok?'+':'−')+s.b+'</em></div>').join(''));
  if(phase==='over'){const r=rank();h='<p class="cat">Winner</p><h2 class="ans">'+(r[0]?esc(r.filter(p=>p.score===r[0].score).map(p=>p.name).join(' and ')):'')+'</h2>'+r.map((p,i)=>'<div class="fin" style="border-color:'+p.c+'"><b>'+(r.findIndex(q=>q.score===p.score)+1)+'. '+esc(p.name)+'</b><em>'+p.score+'</em></div>').join('')}
  if(h!==seen){seen=h;$('main').innerHTML=h}
  const done=phase==='choice'||phase==='final'?fans:phase==='bet'?bets:{};
  $('score').innerHTML=P.map(p=>'<div class="'+(p.on?'':'off')+(who===p?' up':'')+'" style="--c:'+p.c+'"><b>'+esc(p.name)+'</b>'+(phase==='lobby'?'':'<span'+(p.score<0?' class="neg"':'')+'>'+p.score+'</span>')+'<small>'+(!p.on?'phone lost':done[p.id]!=null?'locked in':tried[p.id]&&(phase==='ask'||phase==='hold')?'had a go':passed[p.id]&&phase==='ask'?'passed':phase==='lobby'&&p===L?'leader':'')+'</small></div>').join('');
  here().forEach(sync)}
/* a clock while everyone thinks, twice as fast in the last three seconds */
let tk=0;setInterval(()=>{const l=due-Date.now();if(due&&l>0&&((phase==='ask'&&open)||phase==='choice')&&(++tk%2||l<3000)&&!now)sfx.tick(tk>>(l<3000?0:1))},500);
let m0=0;function frame(){requestAnimationFrame(frame);let t=0;if(now&&an){an.getByteFrequencyData(bins);for(let i=2;i<40;i++)t+=bins[i];t=Math.min(1,t/38/150)}else if(phase==='judge')t=.12+.08*Math.sin(Date.now()/160);else if(phase==='hold')t=0;m0+=(t-m0)*.45;if(Math.abs(m0-frame.o)>.01||frame.o==null){frame.o=m0;gape($('host'),m0)}
  const b=due?Math.max(0,(due-Date.now())/span):0;if(b!==frame.b){frame.b=b;$('bar').style.transform='scaleX('+b+')'}}
$('host').innerHTML=MOUTH;['click','keydown','pointerdown'].forEach(e=>addEventListener(e,wake));wake();
if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});
draw();room(0);frame();
window.spit={get phase(){return phase},get P(){return P},get code(){return code},get cur(){return cur},get voices(){return Object.keys(clip).length},get N(){return N},get open(){return open},get picker(){return chooser()},skipTo(n){BOARD.forEach((c,i)=>c.qs.forEach((q,j)=>{if(Object.keys(used).length<n)used[i+'-'+j]=1}));draw()}};
}
