/* ---------- A phone: one big button ---------- */
function startPhone(pre){
document.body.className='phone';
let id=get('sp_id');const was=!!id&&get('sp_seen')==null;let seen=pile(was);if(!id){id=Math.random().toString(36).slice(2)+Date.now().toString(36);put('sp_id',id)}
let newbie=get('sp_seen')==null&&!was;
fresher(()=>!joined);let asked=false,peer=null,conn=null,code='',want=false,joined=false,tries=0,heard=0,tm=0,st={t:''};
$('nm').value=get('sp_name')||get('xf_name')||'';$('cd').value=pre||'';const err=t=>$('err').textContent=t,send=m=>tell(conn,m);
/* ---------- Connection (same as Crossfire) ---------- */
function net(){try{if(peer)peer.destroy()}catch(e){}if(!window.Peer){stop('The page didn\'t load fully. Refresh and try again.');return}const q=peer=new Peer(peerOpts());q.on('open',()=>{if(q===peer)dial()});q.on('error',e=>{if(q!==peer)return;if(e.type==='peer-unavailable'&&!joined&&tries>1){stop('No game with code '+code+'. Check the numbers on the TV.')}else again()})}
function dial(){if(!want)return;const c=conn=peer.connect(PRE+code,{serialization:'json',reliable:true});if(!c)return again();c.on('open',()=>{tries=0;heard=Date.now();tell(c,{t:'hi',ver:VER,id:id,name:$('nm').value});tell(c,{t:'seen',s:pack8(seen)})});c.on('data',m=>{if(c!==conn)return;heard=Date.now();$('lost').hidden=true;on(m)});const lost=()=>{if(conn===c&&want)again()};c.on('close',lost);c.on('error',lost);setTimeout(()=>{if(conn===c&&!c.open)lost()},7000)}
function stop(t){want=false;clearTimeout(tm);$('go').disabled=false;err(t)}
function again(){clearTimeout(tm);if(joined)$('lost').hidden=false;else err('Still trying to reach the TV...');if(++tries>4&&!joined)return stop('Couldn\'t reach the TV. Check the code, and that this phone is online.');tm=setTimeout(()=>{if(!want)return;if(!peer||peer.destroyed||peer.disconnected||tries%3===0)net();else dial()},1200)}
setInterval(()=>{if(want&&joined){send({t:'p'});if(Date.now()-heard>9000){heard=Date.now();again()}}},3000);
const lockScreen=()=>{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(holding)letGo();return}if(!want)return;lockScreen();if(micOn&&(!stream||stream.getAudioTracks()[0].readyState==='ended'))openMic();else if(actx&&actx.state!=='running')actx.resume();if(!conn||!conn.open)again();else send({t:'p'})});
/* joining is a tap, which is when iPhones are happy to ask for the microphone */
$('join').onsubmit=e=>{e.preventDefault();code=$('cd').value.trim();if(!$('nm').value.trim()){err('Pop your name in first.');$('nm').focus();return}if(!/^\d{4}$/.test(code)){err('Type the 4 numbers from the TV.');return}put('sp_name',$('nm').value.trim());err('Joining...');$('go').disabled=true;want=true;tries=0;openMic();lockScreen();if(!newbie)return net();
  /* nothing remembered on this phone. Either they are new, or the browser forgot them: ask the worker if it knows the name */
  cloud({who:$('nm').value.trim()}).then(r=>{const l=(r&&r.past||[]).slice(0,3);if(!l.length){newbie=false;return net()}err('');$('back').innerHTML='<p><b>Have you played before?</b> Then we can skip the questions you have seen.</p>'+l.map(x=>'<button type="button" data-id="'+esc(x.id)+'">Yes, '+esc($('nm').value.trim())+', last played '+when(x.day)+'</button>').join('')+'<button type="button" data-id="">No, I\'m new</button>';$('back').hidden=false;$('go').hidden=true})};
const when=d=>new Date(1767225600000+d*864e5).toLocaleDateString('en-AU',{day:'numeric',month:'long'});
$('back').onclick=e=>{const b=e.target.closest('button');if(!b)return;newbie=false;$('back').hidden=true;$('go').hidden=false;err('Joining...');if(!b.dataset.id)return net();id=b.dataset.id;put('sp_id',id);cloud({pile:id,name:$('nm').value.trim()}).then(r=>{if(r&&r.pile){open8(r.pile,seen);put('sp_seen',pack8(seen))}net()})};
/* ---------- Microphone: it only records while the button is held ---------- */
let stream=null,actx=null,node=null,micOn=false,micNo=false,rec=null,level=0;
function openMic(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){micNo=true;return Promise.resolve()}
  try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(s=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=s;if(node)node.disconnect();const src=actx.createMediaStreamSource(s);node=actx.createScriptProcessor(2048,1,1);node.onaudioprocess=e=>{const d=e.inputBuffer.getChannelData(0);if(!rec){level=0;return}rec.push(new Float32Array(d));let m=0;for(let i=0;i<d.length;i+=4)m+=d[i]*d[i];level=Math.sqrt(m/(d.length/4))};src.connect(node);const z=actx.createGain();z.gain.value=0;node.connect(z);z.connect(actx.destination);actx.resume();micOn=true;micNo=false;render()}).catch(()=>{micOn=false;micNo=true;render()})}
/* turns the recording into a small 16 kHz WAV. null if there was nothing to hear */
function pack(r){let n=0;r.forEach(a=>n+=a.length);const all=new Float32Array(n);n=0;r.forEach(a=>{all.set(a,n);n+=a.length});const k=actx.sampleRate/16000,len=Math.min(Math.floor(n/k),8.5*16000);let peak=0;const v=new DataView(new ArrayBuffer(44+len*2)),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  const o=new Float32Array(len);for(let i=0;i<len;i++){let s=0,c=0;for(let j=Math.floor(i*k);j<Math.floor((i+1)*k)&&j<n;j++){s+=all[j];c++}o[i]=c?s/c:0;peak=Math.max(peak,Math.abs(o[i]))}
  if(len<16000*.3||peak<.012)return null;const g=Math.min(12,.85/peak);w(0,'RIFF');v.setUint32(4,36+len*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,len*2,true);for(let i=0;i<len;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,o[i]*g))*32767,true);
  const u=new Uint8Array(v.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}
/* ---------- The button ---------- */
let holding=false,granted=false,letgo=false,shot=null,maxT=0,downAt=0,heldFor=0,test='';
const talk=$('talk');
function press(e){if(e){e.preventDefault();try{talk.setPointerCapture(e.pointerId)}catch(x){}}if(holding||talk.disabled)return;if(actx&&actx.state!=='running')actx.resume();
  if(st.t==='lobby'){if(!micOn){openMic();return}}else if(st.t!=='ask'||!st.can||!st.open)return;
  if(st.t==='ask'){shot={k:st.k,q:st.cat+': '+st.q,key:st.key};send({t:'buzz',k:st.k,typed:!micOn});if(!micOn)return}else shot=null;
  holding=true;downAt=Date.now();granted=letgo=false;rec=[];talk.className='down';$('tl').textContent='Say it';if(navigator.vibrate)try{navigator.vibrate(25)}catch(x){}maxT=setTimeout(letGo,HOLD)}
function letGo(){if(!holding)return;holding=false;letgo=true;heldFor=Date.now()-downAt;if(heldFor<300)rec=null;/* a bump, not an answer */clearTimeout(maxT);talk.className='';$('tl').textContent='...';if(!shot)setTimeout(check,220);else if(granted)finish()}
function drop(){holding=letgo=granted=false;clearTimeout(maxT);rec=null;shot=null;talk.className=''}
/* let go, and the TV said it was my turn: send the recording to the AI, and its verdict to the TV */
function finish(){const s=shot;send({t:'up'});letgo=granted=false;setTimeout(()=>{const a=rec&&pack(rec);rec=null;shot=null;if(!a)return send({t:'ans',k:s.k,quiet:1,slow:heldFor>1500?1:0});ask({q:s.q,a:s.key[0],also:s.key[1],audio:a}).then(r=>send(Object.assign({t:'ans',k:s.k},r)))},220)}
function check(){const a=rec&&pack(rec);rec=null;letgo=false;if(!a){test='Couldn\'t hear you. Hold it the whole time you talk.';return render()}test='Listening...';render();ask({audio:a}).then(r=>{test=r.fail?(r.fail==='day'?'The AI has used up today\'s free allowance. You can still play, someone will judge.':'Couldn\'t reach the AI. Check your internet and try again.'):r.heard?'I heard: “'+r.heard+'”':'Couldn\'t make that out. Try again, a bit closer.';render()})}
talk.addEventListener('pointerdown',press);['pointerup','pointercancel'].forEach(e=>talk.addEventListener(e,letGo));talk.oncontextmenu=e=>e.preventDefault();talk.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
talk.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press()}});talk.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')letGo()});
$('lips').innerHTML=MOUTH;let lo=0;(function frame(){requestAnimationFrame(frame);if(holding){const n='Say it: '+Math.max(1,Math.ceil((HOLD-Date.now()+downAt)/1000));if($('tl').textContent!==n)$('tl').textContent=n}const t=holding?.18+Math.min(.82,level*7):0;lo+=(t-lo)*.35;if(holding!==frame.h||Math.abs(lo-frame.o)>.008||frame.o==null){frame.h=holding;frame.o=lo;gape($('lips'),lo,holding?'#ffcb1f':'')}})();
/* ---------- What the TV says ---------- */
function on(m){if(!m||!m.t||m.t==='p')return;if(m.t==='full'){stop('Eight people are already playing.');return}if(m.ver!==VER&&!asked){asked=true;fresher()}joined=true;$('join').hidden=true;$('play').hidden=false;
  const was=st.t,wk=st.k;st=m;document.documentElement.style.setProperty('--me',m.c);
  if(m.t==='hold'&&m.mine){granted=true;if(letgo)finish()}else if((holding||letgo)&&shot&&!(m.t==='ask'&&m.k===shot.k))drop();
  if(was!==m.t||wk!==m.k){bet=null;}
  if((m.t==='ask'||m.t==='final')&&m.q)spot(m.q);if(m.t==='over'||m.t==='round'||m.t==='lobby')save();
  if(m.t==='ask'&&m.open&&m.can&&!wasOpen&&navigator.vibrate)try{navigator.vibrate(40)}catch(e){}wasOpen=m.t==='ask'&&m.open;
  render()}
/* the used pile: every clue that comes up goes in, and a copy goes to the worker now and then */
let owed='',sent=false;function spot(q){const i=cid(q),d=today();if(seen[i]===d)return;seen[i]=d;put('sp_seen',pack8(seen));owed+=i+('00'+d.toString(36)).slice(-3);if(owed.length>=64)save()}
function save(){const all=!sent,s=all?pack8(seen):owed;if(!s||sent&&!owed)return;const o=owed;owed='';sent=true;cloud({pile:id,name:($('nm').value||'').trim(),add:s}).then(r=>{if(!r){owed=o+owed;if(all)sent=false}})}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&joined)save()});
/* the contest sheet: which ruling, then why. It sits over the game, so nothing underneath is lost */
let sheet=false,pickd=null;const closeSheet=()=>{sheet=false;pickd=null;$('sheet').hidden=true};
function openSheet(){const L=(st.log||[]);if(!L.length)return closeSheet();sheet=true;if(L.length===1)pickd=L[0];const e=pickd;$('sheet').innerHTML='<div><h2>Contest</h2>'+(e?'<p>'+esc(e.n)+' said “'+esc(e.h||'nothing')+'”. Marked '+(e.ok?'right':'wrong')+'.</p><p><b>Why are you contesting?</b></p>'+WHY[e.ok?1:0].map((w,i)=>'<button data-w="'+i+'">'+w+'</button>').join(''):'<p><b>Which answer?</b></p>'+L.map(x=>'<button data-e="'+x.id+'">'+esc(x.n)+': “'+esc(x.h||'nothing')+'” ('+(x.ok?'right':'wrong')+')</button>').join(''))+'<button data-x="1" class="go">Never mind</button></div>';$('sheet').hidden=false}
$('cont').onclick=()=>{pickd=null;openSheet()};
$('sheet').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)return closeSheet();if(b.dataset.e){pickd=(st.log||[]).filter(x=>x.id===+b.dataset.e)[0];return openSheet()}send({t:'contest',id:pickd.id,v:+b.dataset.w});closeSheet()};
let wasOpen=false,bet=null,nT=0,nAt=0,sure=0;const name5=()=>{const t=Date.now();if(t-nAt>2500){nT=0;nAt=t}if(++nT>=5){nT=0;send({t:'crown'})}};
$('who').addEventListener('pointerdown',name5);
let shown='';
function render(){if(!joined)return;const m=st,msg=(a,b)=>'<h2>'+a+'</h2>'+(b?'<p>'+b+'</p>':''),btn=(t,a,c)=>'<button data-a="'+a+'" class="'+(c||'')+'">'+t+'</button>';let h='',big=false,label='Hold to answer',can=true,f='';
  $('who').textContent=m.me;$('pts').textContent=m.t==='lobby'?'':m.s;
  if(m.t==='lobby'){big=true;label=micOn?'Hold to test':'Turn on the mic';h=msg(micNo?'No microphone':micOn?'Test your mic':'You\'re in',micNo?'You can still play by typing. To talk instead, allow the microphone for this site in your browser settings, then refresh.':esc(test||(micOn?'Hold the button, say anything, then let go. It only records while you hold.':'Tap the button and allow the microphone.')));
    f='<div class="ppl">'+m.ppl.map((n,i)=>'<button data-a="crown" data-v="'+i+'"'+(i===m.i?' class="me"':'')+(m.lead||i===m.i?'':' disabled')+'>'+esc(n)+'</button>').join('')+'</div>'+(m.lead?btn('Start the game','start','go')+'<div>'+btn(m.snd?'TV sound on':'TV sound off','snd')+'</div>':'<p>'+esc(m.boss)+' starts the game.</p>')}
  if(m.t==='board'){h=m.pick?msg('Your pick'):msg(esc(m.who)+' is picking','Look at the TV.');if(m.cats){f='<div class="grid">'+m.cats.map((c,i)=>'<b>'+esc(c)+'</b>'+Array.from({length:m.rows},(_,r)=>'<button data-a="pick" data-c="'+i+'" data-r="'+r+'"'+(m.used[i+'-'+r]?' disabled':'')+'>'+(m.used[i+'-'+r]?'':(r+1)*100*(m.mul||1))+'</button>').join('')).join('')+'</div>'}}
  if(m.t==='ask'){big=true;can=m.can&&m.open;label=!m.can?(m.dd?'Only '+m.star+' can answer':'You\'ve had a go'):!m.open?'Listen first':micOn?'Hold to answer':'Tap to answer';h='<p class="cat">'+esc(m.cat)+' for '+m.v+'</p><h3>'+esc(m.q)+'</h3>';f=m.img?'<p>Look at the picture on the TV.</p>':'';if(!m.dd)f+=m.can?m.passed?'<p>You passed. You can still jump in.</p>':btn('No idea, pass','pass'):''}
  if(m.t==='hold'&&m.mine){if(micOn){big=true;label='Say it';h='<p class="cat">You\'re up</p><h3>'+esc(m.q)+'</h3>'}else h='<h3>'+esc(m.q)+'</h3><form id="ty"><input id="tx" maxlength="60" autocomplete="off" aria-label="Your answer"><button class="go">Answer</button></form>'}
  if(m.t==='hold'&&!m.mine)h=msg(esc(m.who)+' got in first','Get ready. If they\'re wrong, you can steal it.');
  if(m.t==='judge'||m.t==='heard')h=msg(m.mine?'Hmm...':esc(m.who)+' has answered','Look at the TV.');
  if(m.t==='no')h=msg(m.mine?(m.late?'Too slow':'Not that one'):esc(m.who)+(m.late?' was too slow':' got it wrong'),m.mine?'You lose '+m.v+'.':'Get ready to steal it.');
  if(m.t==='ref')h=m.ref?msg('Was '+esc(m.who)+' right?','The AI is out, so you decide. The answer is <b>'+esc(m.a)+'</b>.'+(m.h?' They said “'+esc(m.h)+'”.':''))+'<div class="two">'+btn('Right','ref1','go')+btn('Wrong','ref0')+'</div>':msg(esc(m.by)+' is deciding');
  if(m.t==='choice')h=msg(m.got!=null?'Locked in':'Take a pick','Right gets you '+m.v+'.')+'<div class="col">'+m.opts.map((o,i)=>'<button data-a="opt" data-v="'+i+'"'+(m.got!=null?' disabled':'')+(m.got===i?' class="me"':'')+'>'+esc(o)+'</button>').join('')+'</div>';
  if(m.t==='show'){h=msg(esc(m.a),esc(m.note));if(m.lead)f=btn('Next','next','go')}
  if(m.t==='contest'){h='<p class="cat">'+esc(m.by)+' is contesting</p><h3>'+esc(m.cq)+'</h3><div class="facts"><div><small>'+esc(m.n)+' said</small>'+esc(m.h||'Nothing')+'</div><div><small>The answer</small>'+esc(m.a)+'</div><div><small>Marked</small>'+(m.ok?'Right':'Wrong')+'</div></div><p>Reason: <b>'+esc(m.why)+'</b></p>'+(m.can?'<div class="two rule"><button data-a="deny" class="deny'+(m.got===0?' on':'')+'">Contest denied</button><button data-a="grant" class="grant'+(m.got===1?' on':'')+'">Contest granted</button></div>':'')+'<p class="tally">'+m.in+'/'+m.of+' voted</p>'}
  if(m.t==='ruled')h=msg('Contest '+(m.won?'granted':'denied'),esc(m.note));
  if(m.t==='vote')h=msg('Single or double?','Most votes wins.')+'<div class="col">'+[[1,'Single: one round'],[2,'Double: two rounds']].map(o=>'<button data-a="vote" data-v="'+o[0]+'"'+(m.got===o[0]?' class="me"':'')+'>'+o[1]+'</button>').join('')+'</div>';
  if(m.t==='voted')h=msg(esc(m.note));
  if(m.t==='round')h=msg('Round two','Harder clues, double points.');
  if(m.t==='dare'){if(m.mine){if(bet==null)bet=Math.max(50,Math.round(m.max/2/50)*50);h=msg('Loudmouth!','<b>'+esc(m.cat)+'</b>. Only you can answer. Get it right to win your bet, or lose the lot.')+'<output id="bv">'+bet+'</output><input id="br" type="range" min="50" max="'+m.max+'" step="50" value="'+bet+'" aria-label="Your bet"><div class="two">'+btn('All in','allin')+btn('Bet','dare','go')+'</div>'}else h=msg(esc(m.star)+' found a Loudmouth','They bet, and only they can answer.')}
  if(m.t==='bet'){if(bet==null)bet=Math.round(m.max/2/50)*50;h=m.got!=null?msg('You bet '+m.got,'Waiting for the others.'):msg('Final question','The category is <b>'+esc(m.cat)+'</b>. Get it right to win your bet. Get it wrong and you lose it.')+'<output id="bv">'+bet+'</output><input id="br" type="range" min="0" max="'+m.max+'" step="50" value="'+bet+'" aria-label="Your bet"><div class="two">'+btn('All in','allin')+btn('Bet','bet','go')+'</div>'}
  if(m.t==='final')h=m.got?msg('Locked in','You bet '+m.b+'. Look at the TV.'):'<p class="cat">Your bet: '+m.b+'</p><h3>'+esc(m.q)+'</h3><form id="ty"><input id="tx" maxlength="60" autocomplete="off" aria-label="Your answer"><button class="go">Lock it in</button></form>';
  if(m.t==='mark')h=msg('Look at the TV');
  if(m.t==='over'){h=msg(m.place===1?'You won':esc(m.win)+' won','You finished with '+m.s+'.');if(m.lead)f=btn('Play again','start','go')+btn('Back to the lobby','lobby')}
  const L=m.log||[];$('cont').hidden=!L.length&&!m.wait;$('cont').disabled=!!m.wait;$('cont').textContent=m.wait?'Contest next':'Contest';if(sheet&&(!L.length||m.wait))closeSheet();
  $('end').hidden=!m.lead||m.t==='lobby'||m.t==='over';
  $('talk').hidden=!big||(micNo&&m.t==='lobby');talk.disabled=!can;if(!holding&&!letgo)$('tl').textContent=label;
  const s=h+'|'+f;if(s!==shown){shown=s;$('say').innerHTML=h;$('foot').innerHTML=f;const r=$('br');if(r)r.oninput=()=>{bet=+r.value;$('bv').textContent=bet};const t=$('ty');if(t){t.onsubmit=e=>{e.preventDefault();const v=$('tx').value.trim();if(!v)return;if(st.t==='final')return send({t:'fin',v:v});const q=shot;if(!q)return;t.hidden=true;send({t:'up'});ask({q:q.q,a:q.key[0],also:q.key[1],text:v}).then(r=>send(Object.assign({t:'ans',k:q.k,heard:v},r)))};$('tx').focus()}}}
$('play').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,d=b.dataset;
  if(a==='crown'){if(+d.v===st.i)name5();else if(st.lead)send({t:'crown',v:+d.v})}
  else if(a==='pick')send({t:'pick',c:+d.c,r:+d.r});else if(a==='opt'||a==='vote')send({t:a,k:st.k,v:+d.v});else if(a==='deny'||a==='grant')send({t:'ruling',v:a==='grant'?1:0});else if(a==='pass')send({t:'pass',k:st.k});
  else if(a==='ref1'||a==='ref0')send({t:'ref',v:a==='ref1'});else if(a==='allin'){bet=st.max;$('br').value=bet;$('bv').textContent=bet}else if(a==='bet')send({t:'bet',v:bet});else if(a==='dare')send({t:'dare',k:st.k,v:bet});else send({t:a})});
$('end').onclick=()=>{if(!sure){sure=1;$('end').textContent='Tap again to end it';setTimeout(()=>{sure=0;$('end').textContent='End game'},3000);return}sure=0;$('end').textContent='End game';send({t:'lobby'})};
window.spit={get st(){return st},get mic(){return micOn},get test(){return test}};
}
if(TV)startTV();else startPhone(QS.get('join')||'');
