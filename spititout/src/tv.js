/* ---------- The TV: runs the game ---------- */
function startTV(){
document.body.className='tv';
const P=[];/* people: {id,name,conn,on,heard,score,c} in joining order */
let code='',peer=null,phase='lobby',sound=true,boss=null,picker=null,used={},cur=null,k=0,tried={},passed={},quiet={},said=[],who=null,bubble='',opts=[],votes={},bets={},fans={},note='',T=0,due=0,span=0,step=0,open=false,acts=1,late=false;
const here=()=>P.filter(p=>p.on),lead=()=>{if(!boss||!boss.on||P.indexOf(boss)<0)boss=here()[0]||null;return boss},clean=n=>String(n||'').replace(/[<>&"\\]/g,'').trim().slice(0,10)||'Player';
/* the narrator: one for the whole game, picked by the leader in the lobby. Bad is the 18+ version, with its own lines but the same questions */
let nar=CAST.some(c=>c.id===get('sp_nar'))?get('sp_nar'):'yiayia',bad=get('sp_bad')==='1';const host=()=>CAST.filter(c=>c.id===nar)[0],hostName=()=>(bad?'Bad ':'')+host().name;
let round=1,rounds=2,ballot={},log=[],logN=0,claim=null,back='',dd={},star=null,BOARD,FINAL,G1,G2,old=false,dirty=true;
/* ---------- Dealing ----------
   Questions come from a pool of categories. Anything that anyone in the room, or this TV, has seen is left out until nothing new is left. Then it is whatever was seen longest ago.
   p is which host reads the first row, because each clue is recorded by one host only. It comes from where the category sits in bank.js */
const mine=pile(get('sp_up')!=null),flat=b=>b.reduce((l,c)=>l.concat(c.map((x,i)=>({name:x.name,qs:x.qs,p:i%2}))),[]);
const POOL={one:flat(BOARDS.map(b=>b.cats).concat([MORE1])),two:flat(HARD.concat([MORE2])),pic:PICS.map(c=>({name:c.name,qs:c.qs,p:1})),end:BOARDS.map(b=>b.final).concat(ENDS).map(f=>({name:f.name,qs:[f]}))};
const last=q=>here().reduce((d,p)=>Math.max(d,(p.seen||{})[cid(q.q)]||0),mine[cid(q.q)]||0),age=c=>c.qs.reduce((d,q)=>Math.max(d,last(q)),0);
/* has this narrator recorded all of it? Those go first. A new question with no voice still beats a repeat */
let gaps={},gapsOf='';function canSay(c){if(gapsOf!==nar){gaps={};gapsOf=nar;const s=MISSING[nar]||'';for(let i=0;i<s.length;i+=5)gaps[s.slice(i,i+5)]=1}return c.qs.every(q=>!gaps[cid(q.q)])}
function take(l,n,got){const a=l.map((c,i)=>({c:c,d:age(c),v:canSay(c)?0:1,r:Math.random(),i:i}));/* maybes: the later ones are the least likely to have been played */
  a.sort((x,y)=>x.d-y.d||x.v-y.v||(x.d===1?y.i-x.i:x.r-y.r));const out=[],dup=c=>c.qs.some(q=>got[q.a.toLowerCase()]);
  [1,0].forEach(strict=>a.forEach(x=>{if(out.length<n&&out.indexOf(x)<0&&!(strict&&dup(x.c))){out.push(x);x.c.qs.forEach(q=>{got[q.a.toLowerCase()]=1})}}));if(out.some(x=>x.d>1))old=true;return out.map(x=>x.c)}
function deal(){old=false;dirty=false;const got={},pic=take(POOL.pic,1,got);const pics=age(pic[0])>1?[]:pic;G1=take(POOL.one,4-pics.length,got).concat(pics);G2=take(POOL.two,4,got);FINAL=take(POOL.end,1,got)[0].qs[0];setBoard(1)}
function spot(q){const i=cid(q.q),d=today();mine[i]=d;put('sp_seen',pack8(mine));here().forEach(p=>{if(p.seen)p.seen[i]=d})}
/* Loudmouths hide off the cheapest row: one in round one, two in round two, never in the same column */
function setBoard(r){round=r;used={};dd={};BOARD=r===1?G1:G2;const c=[0,1,2,3].sort(()=>Math.random()-.5);for(let i=0;i<r;i++)dd[c[i]+'-'+(1+Math.floor(Math.random()*3))]=1}
deal();
const total=16,val=r=>(r+1)*100*round;
/* ---------- Sound: the host's clips, and a few beeps ---------- */
let ac=null,an=null,clip={},now=null,bins=null;
function wake(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A()}catch(e){return}an=ac.createAnalyser();an.fftSize=256;bins=new Uint8Array(128);an.connect(ac.destination);
  hellos();load(lineup().concat(boardClips()))}
  if(ac.state==='suspended')ac.resume();setTimeout(prompt_,300)}
/* Full screen. A browser only allows it from a real press on the TV itself, so the same press of OK turns on the sound too */
const ROOT=document.documentElement,bigOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),goBig=ROOT.requestFullscreen||ROOT.webkitRequestFullscreen||ROOT.webkitRequestFullScreen;
function big(e){if(e&&e.type==='keydown'&&!(e.key==='Enter'||e.key===' '||e.keyCode===13))return;if(!goBig||bigOn())return;try{const r=goBig.call(ROOT);if(r&&r.catch)r.catch(()=>{})}catch(x){}}
function prompt_(){const s=!ac||ac.state!=='running',f=goBig&&!bigOn()&&phase==='lobby';$('snd').textContent='Press OK on the remote for '+(s&&f?'full screen and sound':s?'sound':'full screen');$('snd').hidden=!s&&!f}
['fullscreenchange','webkitfullscreenchange'].forEach(e=>document.addEventListener(e,()=>prompt_()));
/* every line this narrator might need */
const lineup=()=>Object.keys(SAYS[nar]).reduce((l,f)=>l.concat(SAYS[nar][f][bad?1:0]),[]);
const boardClips=()=>{const n=[FINAL.q],f=b=>b.forEach(c=>c.qs.forEach(q=>{n.push(q.q);if(q.img)new Image().src='pics/'+q.img}));f(G1);if(rounds>1)f(G2);return n};
/* Sounds come a few at a time, because a TV chokes on a hundred at once. Anything urgent jumps the queue, what an earlier narrator still had waiting is dropped, and a file that fails is tried again */
let line=[],busy=0;const coming={};
function load(n,now){const who=nar,l=n.filter(f=>!clip[who+'|'+f]);line=line.filter(j=>j.keep||j.who===nar);const ps=l.map(f=>{const k=who+'|'+f;if(coming[k]){if(now){const at=line.indexOf(coming[k]);if(at>0){line.splice(at,1);line.unshift(coming[k])}}if(coming[k].go||line.indexOf(coming[k])>=0)return coming[k].p}const j={who:who,f:f,k:k,n:0};j.p=new Promise(y=>{j.y=y});coming[k]=j;if(now){j.go=1;busy++;grab(j)}else line.push(j);return j.p});pump();return Promise.all(ps)}
/* every narrator's hello, so swiping through them never waits */
const hellos=()=>CAST.forEach(c=>{const f=SAYS[c.id].hi[0][0],k=c.id+'|'+f;if(clip[k]||coming[k])return;const j={who:c.id,keep:1,f:f,k:k,n:0};j.p=new Promise(y=>{j.y=y});coming[k]=j;line.unshift(j)});
function pump(){while(busy<5&&line.length){const j=line.shift();if(!j.keep&&j.who!==nar){delete coming[j.k];j.y();continue}busy++;j.go=1;grab(j)}}
function grab(j){let over=false;const end=b=>{if(over)return;over=true;clearTimeout(slow);busy--;if(b)clip[j.k]=b;else if(++j.n<3&&(j.keep||j.who===nar)){j.go=0;line.push(j);return setTimeout(pump,400*j.n)}delete coming[j.k];j.y();pump()},slow=setTimeout(()=>end(null),12000);
  fetch('voice/'+j.who+'/'+clipName(j.f)+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const q=ac.decodeAudioData(b,d=>end(d),()=>end(null));if(q&&q.catch)q.catch(()=>{})}).catch(()=>end(null))}
function nextBoard(){const L=lineup().map(f=>nar+'|'+f).concat(CAST.map(c=>c.id+'|'+SAYS[c.id].hi[0][0]));Object.keys(clip).forEach(f=>{if(L.indexOf(f)<0)delete clip[f]});deal()}
function hush(){turnNo++;if(now){const n=now;now=null;n.onended=null;try{n.stop()}catch(e){}}}
/* says a line and gives back roughly how long it takes, so the game keeps time even with no sound */
/* f is a kind of line, like 'yes', or the words themselves. None of a kind comes back until they have all had a turn */
const bags={};function words(f){const l=SAYS[nar][f]&&SAYS[nar][f][bad?1:0];if(!l)return f;const k=nar+bad+f;if(!(bags[k]||[]).length){const end=bags[k+'last'];bags[k]=l.slice().sort(()=>Math.random()-.5);if(l.length>1&&bags[k][l.length-1]===end)bags[k].reverse()}return bags[k+'last']=bags[k].pop()}
let turnNo=0;const play=b=>{if(!b||ac.state!=='running'||!sound)return;const s=now=ac.createBufferSource();s.buffer=b;s.connect(an);s.onended=()=>{if(now===s)now=null};s.start()};
function voice(f){hush();f=words(f);const k=nar+'|'+f,b=clip[k],ms=b?b.duration*1000:900+f.length*62;if(b)play(b);else if(ac){/* not here yet: fetch it now, and say it late if that is still the thing to say */const me=turnNo,t0=Date.now();load([f],1).then(()=>{if(me===turnNo&&Date.now()-t0<5000)play(clip[k])})}return ms}
/* only between games, never in the middle of one */
const check=()=>fresher(()=>phase==='lobby'||phase==='over');setInterval(()=>{if(phase==='lobby'||phase==='over')check()},60000);check();
function tone(a,b,t,v,type,d){if(!ac||!sound||ac.state!=='running')return;const n=ac.currentTime+(d||0),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+t+.02)}
const sfx={gavel:()=>[0,.22].forEach(d=>{tone(190,70,.16,.42,'square',d);tone(95,50,.2,.4,'sine',d)}),buzz:()=>tone(520,780,.16,.16,'square'),yes:()=>[523,659,784].forEach((f,i)=>tone(f,f,.22,.16,'triangle',i*.09)),no:()=>tone(190,80,.42,.2,'sawtooth'),tick:n=>tone(n%2?620:780,n%2?560:700,.05,.07,'triangle'),loud:()=>{[0,1,2,3,4,5,6,7,8,9].forEach(i=>{tone(i%2?1180:590,i%2?880:1480,.1,.13,'sawtooth',i*.085);tone(i%2?295:440,i%2?440:295,.1,.1,'square',i*.085)});[392,523,659,784,1047,1568].forEach((f,i)=>tone(f,f*1.01,.75,.11,'triangle',.9+i*.035));tone(65,49,.9,.3,'sine',.9)},go:()=>tone(880,1320,.13,.12,'triangle'),pop:()=>tone(700,900,.05,.06,'square'),win:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,f,.35,.16,'triangle',i*.13))};
/* ---------- Connection ---------- */
function room(n){
  const old=get('sp_room');code=old&&/^\d{4}$/.test(old)&&n<4?old:('000'+Math.floor(Math.random()*1e4)).slice(-4);
  if(!window.Peer){status('Phones can\'t join: the page didn\'t load fully. Refresh the TV.');return}
  peer=new Peer(PRE+code,peerOpts());
  peer.on('open',()=>{put('sp_room',code);const keep=LOCAL?['peerport','ai'].filter(q=>QS.get(q)).map(q=>'&'+q+'='+encodeURIComponent(QS.get(q))).join(''):'';joinCard(location.origin+location.pathname+'?join='+code+keep);status('')});
  peer.on('error',e=>{if(e.type==='unavailable-id'){try{peer.destroy()}catch(x){}setTimeout(()=>room(n+1),n<4?2500:100)}else if(e.type!=='peer-unavailable'&&!$('jcode').textContent){status('Can\'t reach the internet. Trying again...');setTimeout(()=>{try{peer.destroy()}catch(x){}room(0)},4000)}});
  peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1000));
  peer.on('connection',c=>{c.on('data',m=>{const d=whole(c,m);if(d&&typeof d==='object')hear(c,d)});c.on('close',()=>gone(c));c.on('error',()=>{if(!c.open)gone(c)})});
}
const status=t=>{$('net').textContent=t;$('net').hidden=!t};
function joinCard(url){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),c=$('jqr'),x=c.getContext('2d');c.width=c.height=(n+6)*8;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#14123a';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+3)*8,(i+3)*8,8,8);$('jcode').textContent=code;$('jurl').textContent=LOCAL?location.host:'is.gd/spititout'}
function gone(c){const p=P.find(q=>q.conn===c);if(p&&p.on){p.on=false;left(p)}}
/* somebody's phone dropped off: don't leave everyone waiting for it */
function left(p){if((phase==='won'||phase==='hold'||phase==='judge')&&who===p)reopen();else if(phase==='contest'){if(here().length&&voters().every(q=>claim.votes[q.id]!=null))wait(300,rule)}else if(phase==='vote'){if(here().length&&here().every(q=>ballot[q.id]))wait(300,count)}else if(phase==='dare'){if(p===star){note=p.name+' dropped out';show()}}else if(phase==='ask')dry();else if(phase==='choice')enough();else if(phase==='bet'||phase==='final')allIn();draw()}
setInterval(()=>{const n=Date.now();P.forEach(p=>{if(p.on&&n-p.heard>11000){p.on=false;left(p)}})},2000);
function hear(c,d){
  if(d.t==='hi'){const id=String(d.id||'').slice(0,40);if(!id)return;let p=P.find(q=>q.id===id);if(!p){if(here().length>=8)return tell(c,{t:'full'});p={id:id,score:0,c:COL[P.length%COL.length]};P.push(p);sfx.pop()}if(p.conn&&p.conn!==c){const o=p.conn;p.conn=null;try{o.close()}catch(e){}}if(d.ver!==VER)check();if(!p.look)dress(p,{v:READY[P.length%READY.length]});p.conn=c;p.name=clean(d.name);p.on=true;p.heard=Date.now();return draw()}
  const p=P.find(q=>q.conn===c);if(!p)return;p.heard=Date.now();if(!p.on){p.on=true;draw()}
  if(d.t==='p')return tell(c,{t:'p'});
  if(d.t==='look'){dress(p,d.l);return}
  if(d.t==='seen'){p.seen=open8(d.s);if(phase==='lobby'||phase==='over'){dirty=true;if(phase==='lobby'){nextBoard();if(ac)load(boardClips())}}return}
  if(d.t==='crown'){const q=d.v==null?p:p===lead()?here()[+d.v]:null;if(q){boss=q;draw()}return}
  if(d.t==='pick'&&phase==='board'&&p===chooser())return pick(+d.c,+d.r);
  if(d.t==='buzz'&&phase==='ask'&&open&&d.k===k&&!tried[p.id]&&(!cur.dd||p===star)){acts++;hush();sfx.buzz();who=p;delete passed[p.id];if(d.typed){phase='hold';wait(15000,slow,1)}else if(way==='mic')talking();else{/* a little extra for the message to travel */phase='won';wait(START+400,slow,1)}return draw()}
  if(d.t==='talk'&&phase==='won'&&who===p&&d.k===k){talking();return draw()}
  if(d.t==='up'&&phase==='hold'&&who===p){phase='judge';wait(13000,reopen);return draw()}
  if(d.t==='ans'&&(phase==='hold'||phase==='judge')&&who===p&&d.k===k)return answered(d);
  if(d.t==='contest')return contest(p,d);
  if(d.t==='ruling'&&phase==='contest'&&voters().indexOf(p)>=0){claim.votes[p.id]=d.v?1:0;sfx.pop();if(voters().every(q=>claim.votes[q.id]!=null))wait(900,rule);return draw()}
  if(d.t==='vote'&&phase==='vote'){ballot[p.id]=+d.v===1?1:2;sfx.pop();if(here().every(q=>ballot[q.id]))wait(700,count);return draw()}
  if(d.t==='dare'&&phase==='dare'&&p===star&&d.k===k){acts++;cur.v=Math.max(50,Math.min(most(p),Math.round(+d.v)||50));sfx.pop();return dared()}
  if(d.t==='pass'&&phase==='ask'&&d.k===k&&!cur.dd){acts++;passed[p.id]=1;dry();return draw()}
  if(d.t==='opt'&&phase==='choice'&&d.k===k&&fans[p.id]==null){acts++;fans[p.id]=+d.v;sfx.pop();enough();return draw()}
  if(d.t==='ref'&&phase==='ref'&&p===ref())return verdict(!!d.v);
  if(d.t==='bet'&&phase==='bet'&&bets[p.id]==null){bets[p.id]=Math.max(0,Math.min(most(p),Math.round(+d.v)||0));sfx.pop();allIn();return draw()}
  if(d.t==='fin'&&phase==='final'&&!fans[p.id]){fans[p.id]=String(d.v||'').slice(0,60)||'Nothing';sfx.pop();allIn();return draw()}
  if(p!==lead())return;
  if(d.t==='nar'&&(phase==='lobby'||phase==='over')&&CAST.some(x=>x.id===d.id)){nar=d.id;bad=!!d.bad;put('sp_nar',nar);put('sp_bad',bad?'1':'0');dirty=true;draw();const n=nar+bad;hush();if(ac)load(SAYS[nar].hi[0],1).then(()=>{if(n===nar+bad&&phase!=='vote'){voice('hi');load(lineup())}});return}
  if(d.t==='way'&&(phase==='lobby'||phase==='over')){way=way==='mic'?'buzz':'mic';put('sp_way',way);sfx.pop();draw()}
  if(d.t==='snd'){sound=!sound;if(!sound)hush();draw()}
  if(d.t==='start'&&(phase==='lobby'||phase==='over'))start();
  if(d.t==='next'&&phase==='show')next();
  if(d.t==='lobby'){stop();hush();phase='lobby';draw()}
}
/* ---------- The game ---------- */
function talking(){phase='hold';wait(HOLD+300,()=>{phase='judge';wait(13000,reopen);draw()},1)}
const stop=()=>{clearTimeout(T);due=0};
function wait(ms,f,bar){clearTimeout(T);due=bar?Date.now()+ms:0;span=ms;T=setTimeout(()=>{due=0;f()},ms)}
const chooser=()=>picker&&picker.on?picker:lead();
function start(){P.slice().forEach(p=>{if(!p.on)P.splice(P.indexOf(p),1);else p.score=0});const h=here();if(!h.length)return;if(dirty)nextBoard();dirty=true;rounds=2;ballot={};log=[];claim=null;if(ac)load(boardClips());phase='vote';wait(voice('vote')+15000,count,1);draw()}
/* single or double? Most votes wins. A tie is a coin toss */
function count(){if(phase!=='vote')return;const v=here().map(p=>ballot[p.id]).filter(Boolean),one=v.filter(x=>x===1).length,two=v.length-one,tie=one===two;rounds=tie?1+Math.floor(Math.random()*2):one>two?1:2;note=(tie?v.length?'It\'s a tie, so we tossed a coin: ':'Nobody voted, so we tossed a coin: ':'')+(rounds>1?'Double it is':'Single it is')+(old?'. Nothing new is left, so some of this is from a while ago':'');phase='voted';sfx.yes();wait(2600,begin);draw()}
function begin(){const h=here();if(!h.length){phase='lobby';return draw()}note='';picker=h[Math.floor(Math.random()*h.length)];phase='board';voice('hello');turn();draw()}
/* 30 seconds to pick, then it is random. Nobody else can pick for you. If nobody touched a phone last question, it waits */
function turn(){stop();if(acts)wait(30000,()=>{const f=[];BOARD.forEach((c,i)=>c.qs.forEach((q,j)=>{if(!used[i+'-'+j])f.push([i,j])}));const r=f[Math.floor(Math.random()*f.length)];if(r&&here().length)pick(r[0],r[1])},1)}
/* double points, and whoever is coming last picks first */
function roundTwo(){setBoard(2);if(ac)load(boardClips());picker=here().sort((a,b)=>a.score-b.score)[0]||null;phase='round';sfx.win();acts=1;wait(voice('round')+2500,board);draw()}
function board(){stop();cur=null;who=null;if(Object.keys(used).length>=total)return round<rounds?roundTwo():betting();phase='board';if(claim)return trial();voice('pick');turn();draw()}
function pick(c,r){const q=BOARD[c]&&BOARD[c].qs[r];if(!q||used[c+'-'+r])return;used[c+'-'+r]=1;k++;spot(q);cur={q:q,v:val(r),cat:BOARD[c].name};tried={};passed={};quiet={};said=[];who=null;note='';acts=0;star=null;if(dd[c+'-'+r]){star=chooser();cur.dd=1;cur.v=Math.max(most(star)>>1,50);phase='dare';sfx.loud();const n=k;setTimeout(()=>{if(k===n&&phase==='dare')voice('loud')},1500);wait(24000,dared,1);return draw()}phase='ask';listen(voice(q.q),7000)}
/* the Loudmouth: bet first, then answer alone */
function dared(){phase='ask';listen(voice(cur.q.q),9000)}
/* nobody can answer until the host has finished talking */
/* two ways to play, the leader picks: the buzzer first and then talk, or hold and talk in one go */
let way=get('sp_way')==='mic'?'mic':'buzz',goes=0;function listen(ms,t){open=false;goes++;wait(ms+80,()=>{open=true;sfx.go();wait(t,help,1);draw()});draw()}
const could=()=>here().filter(p=>!tried[p.id]&&!passed[p.id]&&(!cur.dd||p===star));
function dry(){if(phase==='ask'&&here().length&&!could().length)help()}
/* back to an open question after a wrong answer, a dropped phone or a mumble */
function reopen(line){const w=who;who=null;bubble='';if(typeof line!=='string'&&w){quiet[w.id]=(quiet[w.id]||0)+1;if(quiet[w.id]>1)tried[w.id]=1;line='what'}if(!could().length)return help();phase='ask';listen(voice(line),5000)}
/* won the buzz but never started, held the button and said nothing, or ran out of time typing: that counts as wrong, or people would buzz just to block the others */
function slow(){bubble='';late=true;verdict(false)}
function answered(d){const h=String(d.heard||'').slice(0,90);if(d.slow)return slow();if(d.quiet||(!h&&!d.fail))return reopen();bubble=h;if(d.fail){phase='ref';note=d.fail==='day'?'The AI has used up today\'s free allowance.':'The AI didn\'t answer.';stop();return draw()}phase='heard';const ok=!!d.ok;wait(1300,()=>verdict(ok));draw()}
const record=(p,h,ok,v,q,a,c)=>{const e={id:++logN,p:p,h:h,ok:ok,v:v,q:q,a:a,k:k,c:c};if(c)(c.run=c.run||[]).push(e);log.push(e);log=log.slice(-4)};
/* what a clue is worth to everyone: answers count in order until the first right one, which ends it. The choices only count if nobody was right */
function worth(c){const m={};let won=false;const add=(p,v)=>{m[p.id]=(m[p.id]||0)+v};c.run.forEach(e=>{if(won)return;add(e.p,e.ok?e.v:-e.v);won=e.ok});if(!won)(c.half||[]).forEach(p=>add(p,c.v/2));return m}
/* only if the AI is down: someone else in the room decides */
const ref=()=>{const o=here().filter(p=>p!==who);return lead()!==who||!o.length?lead():o[0]};
function verdict(ok){const p=who;if(!p)return;record(p,late?'':bubble,ok,cur.v,cur.q.q,cur.q.a,cur);if(!late)said.push({p:p,h:bubble||'(not heard)',ok:ok});feel(p,ok);if(ok){p.score+=cur.v;picker=p;sfx.yes();const l='yes';note=p.name+' gets '+cur.v;return show(l)}
  tried[p.id]=1;p.score-=cur.v;sfx.no();const more=could().length;phase='no';const ms=voice('no');wait(Math.max(1300,ms),()=>{who=null;late=false;if(cur.dd){note=p.name+' loses '+cur.v;show()}else if(more)reopen('another');else help()});draw()}
function help(){if(phase==='choice')return;if(cur.dd){if(star&&star.on&&!tried[star.id]){who=star;return slow()}note='Nobody got it';return show()}stop();who=null;bubble='';if(!here().length){note='No phones connected';return show()}phase='choice';fans={};opts=cur.q.x.concat(cur.q.a).map(o=>[Math.random(),o]).sort((a,b)=>a[0]-b[0]).map(o=>o[1]);const ms=voice('help');wait(ms+8000,tally,1);draw()}
function enough(){if(phase==='choice'&&here().every(p=>fans[p.id]!=null))wait(500,tally)}
function tally(){const ok=P.filter(p=>fans[p.id]!=null&&opts[fans[p.id]]===cur.q.a);ok.forEach(p=>{p.score+=cur.v/2;feel(p,1)});cur.half=ok;note=ok.length?ok.map(p=>p.name).join(', ')+(ok.length>1?' get ':' gets ')+cur.v/2:'Nobody got it';(ok.length?sfx.yes:sfx.no)();show()}
function show(l){phase='show';votes={};who=null;bubble='';if(l)voice(l);wait(claim?2400:said.length?5500:3500,claim?trial:next,1);draw()}
function next(){if(phase==='show')board()}
/* ---------- Contests ----------
   Anyone can question a ruling, once each. If a clue is still live it waits until that clue is finished, so the answer is not given away. Everyone except the person contesting votes. A tie means the ruling stands */
function contest(p,d){const e=log.filter(x=>x.id===+d.id)[0];if(!e||e.done||claim||['lobby','vote','voted'].indexOf(phase)>=0)return;e.done=true;claim={e:e,by:p,why:WHY[e.ok?1:0][+d.v]||WHY[e.ok?1:0][0],votes:{}};if(phase==='show'||phase==='board'||phase==='over')return trial();draw()}
const voters=()=>{const v=here().filter(p=>p!==claim.by);return v.length?v:here()};
function trial(){back=phase;phase='contest';note='';who=null;bubble='';sfx.gavel();wait(voice('contest')+40000,rule,1);draw()}
function rule(){if(phase!=='contest')return;let y=0,n=0;voters().forEach(p=>{const v=claim.votes[p.id];if(v===1)y++;if(v===0)n++});const e=claim.e,won=y>n,was={};
  /* a granted contest scores the clue again from the start. If that answer was right the clue ended there, so whatever anyone won or lost on it afterwards is undone */
  if(won){P.forEach(p=>{was[p.id]=p.score});const a=e.c&&worth(e.c);e.ok=!e.ok;if(a){const b=worth(e.c);P.forEach(p=>{p.score+=(b[p.id]||0)-(a[p.id]||0)});let end=false;e.c.run.forEach(x=>{if(end)x.done=true;if(x.ok)end=true})}else e.p.score+=e.ok?2*e.v:-2*e.v;if(e.ok&&e.k===k&&back!=='over')picker=e.p;feel(e.p,e.ok)}
  claim.won=won;const moved=won?P.filter(p=>p.score!==was[p.id]).sort((a,b)=>(b===e.p)-(a===e.p)):[];note=won?moved.map(p=>p.name+' '+(p.score>was[p.id]?'+':'−')+Math.abs(p.score-was[p.id])).join(', '):y===n&&y?'It\'s a tie, so the ruling stands':'The ruling stands';phase='ruled';sfx.gavel();(won?sfx.yes:sfx.no)();voice(won?'grant':'deny');wait(won&&moved.length>1?5200:3600,()=>{const b=back;claim=null;note='';if(b==='over'){phase='over';stop();draw()}else board()});draw()}
/* ---------- The final ---------- */
const most=p=>Math.max(400*round,p.score);
function betting(){phase='bet';bets={};fans={};k++;note='';const ms=voice('bet');wait(ms+30000,finalQ,1);draw()}
function allIn(){const h=here();if(!h.length)return;if(phase==='bet'&&h.every(p=>bets[p.id]!=null))wait(500,finalQ);if(phase==='final'&&h.every(p=>fans[p.id]))wait(500,mark)}
function finalQ(){phase='final';spot(FINAL);const ms=voice(FINAL.q);wait(ms+40000,mark,1);draw()}
function mark(){if(phase==='mark')return;stop();phase='mark';step=-1;const row=here().slice().sort((a,b)=>a.score-b.score);draw();
  Promise.all(row.map(p=>fans[p.id]&&fans[p.id]!=='Nothing'?ask({q:FINAL.name+': '+FINAL.q,a:FINAL.a,also:FINAL.also,text:fans[p.id]}).then(r=>({p:p,h:fans[p.id],ok:r.fail?fans[p.id].toLowerCase().indexOf(FINAL.a.toLowerCase())>=0:!!r.ok})):{p:p,h:'No answer',ok:false})).then(a=>{if(phase!=='mark')return;said=a;const one=()=>{if(++step>=said.length){return wait(3200,over)}const s=said[step],b=bets[s.p.id]||0;s.b=b;s.p.score+=s.ok?b:-b;feel(s.p,s.ok);record(s.p,s.h,s.ok,b,FINAL.q,FINAL.a);(s.ok?sfx.yes:sfx.no)();draw();wait(2600,one)};wait(700,one)})}
function over(){if(claim){phase='over';wait(1500,trial);return draw()}phase='over';sfx.win();voice('win');draw()}
/* ---------- What each phone is told ---------- */
function sync(p){
  const l=lead()===p,m={ver:VER,t:phase,k:k,n:goes,lead:l,snd:sound,me:p.name,c:p.c,s:p.score,boss:lead()?lead().name:''},w=who?who.name:'';
  m.nar=nar;m.bad=bad;m.mic=way==='mic';if(phase==='lobby'){m.ppl=here().map(q=>q.name);m.i=here().indexOf(p)}
  if(phase==='board'){const ch=chooser();m.pick=ch===p;m.who=ch?ch.name:'';if(m.pick){m.cats=BOARD.map(c=>c.name);m.used=used;m.rows=BOARD[0].qs.length;m.mul=round}}
  if(cur){m.cat=cur.cat;m.v=cur.v}
  if(phase==='ask'){m.q=cur.q.q;m.open=open;m.can=!tried[p.id]&&(!cur.dd||p===star);m.dd=cur.dd;m.star=star?star.name:'';m.img=!!cur.q.img;m.passed=!!passed[p.id];m.key=[cur.q.a,cur.q.also]}
  if(phase==='won'&&who===p)m.key=[cur.q.a,cur.q.also];
  if(phase==='won'||phase==='hold'||phase==='judge'||phase==='heard'||phase==='no'){m.mine=who===p;m.who=w;m.q=cur.q.q;m.late=late}
  if(['lobby','vote','voted','contest','ruled'].indexOf(phase)<0){m.log=log.filter(e=>!e.done).map(e=>({id:e.id,n:e.p===p?'You':e.p.name,h:e.h,ok:e.ok})).reverse();m.wait=!!claim}
  if(phase==='contest'){const e=claim.e;m.by=claim.by.name;m.why=claim.why;m.n=e.p.name;m.h=e.h;m.ok=e.ok;m.cq=e.q;m.a=e.a;m.can=voters().indexOf(p)>=0;m.got=claim.votes[p.id];m.in=voters().filter(q=>claim.votes[q.id]!=null).length;m.of=voters().length}
  if(phase==='ruled'){m.won=claim.won;m.note=note}
  if(phase==='vote')m.got=ballot[p.id];
  if(phase==='voted')m.note=note;
  if(phase==='dare'){m.mine=p===star;m.star=star.name;m.max=most(p)}
  if(phase==='ref'){m.ref=ref()===p;m.who=w;m.h=bubble;m.a=cur.q.a;m.by=ref()?ref().name:''}
  if(phase==='choice'){m.opts=opts;m.got=fans[p.id];m.v=cur.v/2}
  if(phase==='show'){m.a=cur.q.a;m.note=note;}
  if(phase==='bet'){m.cat=FINAL.name;m.max=most(p);m.got=bets[p.id]}
  if(phase==='final'){m.q=FINAL.q;m.got=fans[p.id];m.b=bets[p.id]||0}
  if(phase==='over'){const r=rank();m.place=r.indexOf(p)+1;m.win=r[0]?r[0].name:''}
  tell(p.conn,m)}
const nth=p=>{const r=rank(),i=r.findIndex(q=>q.score===p.score);return['1st','2nd','3rd'][i]||i+1+'th'};
const rank=()=>P.slice().sort((a,b)=>b.score-a.score);
/* ---------- The picture ---------- */
let seen='';
function draw(){
  lead();document.body.className='tv at-'+phase;const pic=cur&&cur.q.img&&phase!=='dare'?'<img class="pic" src="pics/'+cur.q.img+'" alt="">':'',big=(a,b,c)=>(cur&&cur.q.q===b?pic:'')+'<p class="cat">'+a+'</p><h2 class="q'+(b.length>70?' long':'')+'">'+esc(b)+'</h2>'+(c||'');let h='';
  const tag=cur?esc(cur.cat)+' for '+cur.v:'',L=lead();
  if(phase==='lobby')h='<h1>Spit<br>It Out</h1><p class="sub">'+(here().length?esc(L.name)+' starts the game.':'Scan the code with your phone to play.')+'</p>';
  if(phase==='board'){const ch=chooser();h='<div id="grid">'+BOARD.map((c,i)=>'<div><b>'+esc(c.name)+'</b>'+c.qs.map((q,j)=>'<i class="'+(used[i+'-'+j]?'gone':'')+'">'+(used[i+'-'+j]?'':val(j))+'</i>').join('')+'</div>').join('')+'</div><p class="sub">'+(ch?esc(ch.name)+', pick one on your phone.':'Waiting for a phone.')+'</p>'}
  if(phase==='contest'){const e=claim.e;h='<h2 class="loud">Contest!</h2><p class="cat" style="margin-top:2vh">'+esc(e.q)+'</p><div class="facts"><div><small>'+esc(e.p.name)+' said</small>'+esc(e.h||'Nothing')+'</div><div><small>The answer</small>'+esc(e.a)+'</div><div><small>Marked</small>'+(e.ok?'Right':'Wrong')+'</div></div><p class="sub"><b class="who" style="background:'+claim.by.c+'">'+esc(claim.by.name)+'</b> says: '+esc(claim.why)+'</p><p class="sub">'+voters().filter(q=>claim.votes[q.id]!=null).length+'/'+voters().length+' voted</p>'}
  if(phase==='ruled')h='<h2 class="loud" style="color:'+(claim.won?'#5fe08a':'#ff7a66')+'">Contest '+(claim.won?'granted':'denied')+'</h2><p class="sub">'+esc(note)+'</p>';
  if(phase==='vote'){const n=x=>here().filter(p=>ballot[p.id]===x).length;h='<h2 class="loud">Single or double?</h2><div class="opts"><div><b>Single: '+n(1)+'</b><br>One round and a final</div><div><b>Double: '+n(2)+'</b><br>Two rounds and a final</div></div><p class="sub">Vote on your phone. Most votes wins.</p>'}
  if(phase==='voted')h='<h2 class="loud">'+(rounds>1?'Double':'Single')+'!</h2><p class="sub">'+esc(note)+'</p>';
  if(phase==='round')h='<h2 class="loud">Round two</h2><p class="sub">Harder clues. Double points. '+(chooser()?esc(chooser().name)+' is coming last, so picks first.':'')+'</p>';
  if(phase==='dare')h='<h2 class="loud">Loudmouth!</h2><p class="cat" style="margin-top:3vh">'+esc(cur.cat)+'</p><p class="sub"><b class="who" style="background:'+star.c+'">'+esc(star.name)+'</b> is betting. Nobody can steal it.</p>';
  if(phase==='ask')h=big(tag,cur.q.q,'<p class="sub">'+(!open?'Listen...':cur.dd?'Go, '+esc(star.name)+'! Only you can answer.':way==='mic'?'Go! Hold the button and say it.':'Buzz in!')+'</p>');
  if(phase==='won')h=big(tag,cur.q.q,'<p class="sub"><b class="who" style="background:'+who.c+'">'+esc(who.name)+'</b> won the buzz! Hold to talk...</p>');
  if(phase==='hold')h=big(tag,cur.q.q,'<p class="sub"><b class="who" style="background:'+who.c+'">'+esc(who.name)+'</b> is answering</p>');
  if(phase==='judge')h=big(tag,cur.q.q,'<p class="sub">Hmm...</p>');
  if(phase==='heard'||phase==='no'||phase==='ref')h=big(tag,cur.q.q,(bubble?'<div class="bub" style="border-color:'+who.c+'"><small>'+esc(who.name)+'</small>'+esc(bubble)+'</div>':'')+(phase==='no'?'<p class="stamp">'+(late?'Too slow':'Nope')+' −'+cur.v+'</p>':phase==='ref'?'<p class="sub">'+esc(note)+' '+(ref()?esc(ref().name)+' decides.':'')+'</p>':''));
  if(phase==='choice')h=big(esc(cur.cat)+' for '+cur.v/2,cur.q.q,'<div class="opts">'+opts.map(o=>'<div>'+esc(o)+'</div>').join('')+'</div>');
  if(phase==='show')h=(said.length>1?pic.replace('"pic"','"pic sm"'):pic)+'<p class="cat">'+esc(cur.q.q)+'</p><h2 class="ans">'+esc(cur.q.a)+'</h2><p class="sub">'+esc(note)+'</p><div class="robs">'+said.filter(s=>!s.ok).map(s=>'<div class="bub sm" style="border-color:'+s.p.c+'"><small>'+esc(s.p.name)+' said</small>'+esc(s.h)+'</div>').join('')+'</div>'+'';
  if(phase==='bet')h=big('Final question',FINAL.name,'<p class="sub">Bet on your phone. Keep it secret.</p>');
  if(phase==='final')h=big('Final question: '+FINAL.name,FINAL.q,'<p class="sub">Type your answer on your phone.</p>');
  if(phase==='mark')h='<p class="cat">The answer is</p><h2 class="ans">'+(step<0?'...':esc(FINAL.a))+'</h2>'+(step<0?'':said.slice(0,step+1).map(s=>'<div class="fin" style="border-color:'+s.p.c+'"><b>'+esc(s.p.name)+'</b><span>'+esc(s.h)+'</span><em>'+(s.ok?'+':'−')+s.b+'</em></div>').join(''));
  /* the award ceremony: second, first, third, each on a step as high as their place. They dance in stage() */
  if(phase==='over'){const r=rank();h='<p class="cat">'+(r.filter(p=>p.score===r[0].score).length>1?'It\'s a tie':'Winner')+'</p><h2 class="ans">'+(r[0]?esc(r.filter(p=>p.score===r[0].score).map(p=>p.name).join(' and ')):'')+'</h2><div class="steps">'+[1,0,2].filter(i=>r[i]).map(i=>{const p=r[i],n=nth(p);return'<div class="st s'+n[0]+'" style="--c:'+p.c+'"><canvas data-p="'+P.indexOf(p)+'" width="320" height="500" aria-hidden="true"></canvas><div><em>'+n+'</em><b>'+esc(p.name)+'</b><span>'+p.score+'</span></div></div>'}).join('')+'</div>'}
  if(h!==seen){seen=h;$('main').innerHTML=h}
  const done=phase==='choice'||phase==='final'?fans:phase==='bet'?bets:phase==='vote'?ballot:phase==='contest'?claim.votes:{};
  podiums(done);prompt_();
  here().forEach(sync)}
/* ---------- Podiums ----------
   One per player along the bottom: their character standing behind a desk with their name and score. The desks are kept between draws, so the pictures are not made again each time */
function dress(p,l){p.look=tidy(l);p.img=null;p.old=1;const q=p.look.p;if(q)faceOf(q,i=>{if(p.look.p===q){p.img=i;p.old=1}})}
function podiums(done){const box=$('score');box.className='n'+P.length;[].slice.call(box.children).forEach(e=>{if(!P.some(p=>p.el===e))box.removeChild(e)});
  P.forEach(p=>{if(!p.el){p.el=document.createElement('div');p.el.innerHTML='<canvas width="320" height="405" aria-hidden="true"></canvas><div class="desk"><b></b><span></span><small></small></div>';p.old=1}if(p.el.parentNode!==box)box.appendChild(p.el);
    const e=p.el,d=e.lastChild,low=phase==='lobby';e.className='pod'+(p.on?'':' off')+(who===p||(phase==='dare'&&star===p)?' up':'')+(phase==='board'&&chooser()===p?' turn':'')+(phase==='over'&&rank().indexOf(p)<3?' away':'');e.style.setProperty('--c',p.c);d.children[0].textContent=p.name;d.children[1].textContent=low?'':p.score;d.children[1].className=p.score<0?'neg':'';
    d.children[2].textContent=!p.on?'phone lost':done[p.id]!=null?'locked in':tried[p.id]&&(phase==='ask'||phase==='won'||phase==='hold')?'had a go':passed[p.id]&&phase==='ask'?'passed':low&&p===lead()?'leader':phase==='over'?nth(p):''})}
/* whoever is answering or has just been right or wrong stands up and moves. Everyone else holds still, to go easy on the TV */
function pods(t){const s=t/1000,end=phase==='over',top=end?rank().slice(0,3):[];P.forEach((p,i)=>{if(!p.el||!p.look||top.indexOf(p)>=0)return;const mood=p.feel&&p.feel.until>t?p.feel.m:'',me=who===p&&{won:'up',hold:'mic',judge:'hope',heard:'hope'}[phase],go=mood?mood==='yes'?'wave':'head':me||(end?'clap':'rest'),live=go!=='rest';if(!live&&!p.old&&!p.live)return;if(t-(p.at||0)<(end?140:60)&&!p.old)return;p.at=t;p.old=0;p.arms=p.arms||REST.slice();
  const more=figure(p.el.firstChild,recipe(p.look,p.img),go==='mic'?.25+.3*Math.abs(Math.sin(t/110)):go==='wave'||go==='up'?.4:.08,mood||(go==='mic'?'mic':go==='hope'?'think':''),live?t:1500+i*400,p.arms,MOVES[go](s+i*.2));p.live=live||more})}
/* the dance. A new move every four seconds, and the winner always has a different one */
let bits=null,party=0;
function stage(t){if(phase!=='over'){if(party){party=0;bits=null;$('conf').hidden=true}return}
  if(!party){party=t;$('conf').hidden=false;bits=[];for(let i=0;i<70;i++)bits.push([Math.random()*640,-Math.random()*380,Math.random()*6,1.1+Math.random()*1.6,['#ffc53a','#5fe08a','#ff7a66','#7aa8ff','#ff9cc6','#fff'][i%6]]);tune()}
  const s=(t-party)/1000;if(t-(stage.at||0)>55){stage.at=t;[].forEach.call($('main').querySelectorAll('.st canvas'),(c,i)=>{const p=P[+c.dataset.p];if(!p||!p.look)return;c.arms=c.arms||REST.slice();figure(c,recipe(p.look,p.img),.45+.2*Math.sin(s*7),'yes',t,c.arms,MOVES['d'+(Math.floor(s/4)+i)%4](s),1)})}
  if(bits&&t-(stage.b||0)>45){stage.b=t;const c=$('conf'),g=c.getContext('2d');g.clearRect(0,0,640,360);let left=0;bits.forEach(b=>{b[1]+=b[3]*2.2;b[0]+=Math.sin(t/400+b[2])*1.2;if(b[1]>370&&s<14)b[1]=-10;if(b[1]<370)left++;g.fillStyle=b[4];const w=Math.abs(Math.sin(t/170+b[2]))*6+1;g.fillRect(b[0]-w/2,b[1],w,7)});if(!left){bits=null;c.hidden=true}}}
/* something to dance to: about twelve seconds of a made-up tune, in time with the steps, quiet enough to hear the host over */
function tune(){const b=Math.PI/7,n=[262,262,349,392,440,392,349,392];for(let i=0;i<28;i++){const d=i*b;tone(130,45,.16,.2,'sine',d);tone(n[Math.floor(i/4)%4]/2,n[Math.floor(i/4)%4]/2,.14,.07,'square',d+b/2);tone(n[i%8]*2,n[i%8]*2,.13,.045,'triangle',d+(i%3===2?b/2:0))}}
const feel=(p,ok)=>{p.feel={m:ok?'yes':'no',until:Date.now()+3200}};
/* a clock while everyone thinks, twice as fast in the last three seconds */
let tk=0;setInterval(()=>{const l=due-Date.now();if(due&&l>0&&((phase==='ask'&&open)||phase==='won'||phase==='choice')&&(++tk%2||l<3000)&&!now)sfx.tick(tk>>(l<3000?0:1))},500);
let m0=0;function frame(){requestAnimationFrame(frame);let t=0;if(now&&an){an.getByteFrequencyData(bins);for(let i=2;i<40;i++)t+=bins[i];t=Math.min(1,t/38/150)}else if(phase==='judge')t=.12+.08*Math.sin(Date.now()/160);else if(phase==='hold')t=0;m0+=(t-m0)*.45;if(Math.abs(m0-frame.o)>.01||frame.o==null){frame.o=m0}const nw=Date.now();if(nw-(frame.at||0)>30){frame.at=nw;person($('host').firstChild,Object.assign({bad:bad},host()),m0,{show:/ get | gets |allow/.test(note)?'yes':'no',no:'no',judge:'think',ref:'think',choice:'think',dare:'loud',voted:'yes',contest:'think',ruled:claim&&claim.won?'yes':'no',round:'yes',over:'yes'}[phase]||'',nw);pods(nw);stage(nw)}
  const b=due?Math.max(0,(due-Date.now())/span):0;if(b!==frame.b){frame.b=b;$('bar').style.transform='scaleX('+b+')'}}
$('host').innerHTML='<canvas width="480" height="600" aria-hidden="true"></canvas>';['click','keydown','pointerdown'].forEach(e=>addEventListener(e,wake));['click','keydown'].forEach(e=>addEventListener(e,big));wake();prompt_();
if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});
draw();room(0);frame();
window.spit={get phase(){return phase},get P(){return P},get nar(){return nar+(bad?' bad':'')},get code(){return code},get cur(){return cur},get voices(){return Object.keys(clip).length},get N(){return BOARD.map(c=>c.name).join()},get old(){return old},get game(){return{one:G1,two:G2,end:FINAL}},deal:deal,spot:spot,get open(){return open},get dd(){return dd},get round(){return round},set dd(v){dd=v},get picker(){return chooser()},skipTo(n){BOARD.forEach((c,i)=>c.qs.forEach((q,j)=>{if(Object.keys(used).length<n)used[i+'-'+j]=1}));draw()}};
}
