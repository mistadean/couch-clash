import {randomId} from './kit.js'
let download
function loadPeer(){
 if(window.Peer)return Promise.resolve(window.Peer)
 if(download)return download
 return download=new Promise((ok,fail)=>{
  const s=document.createElement('script')
  s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
  s.onload=()=>ok(window.Peer);s.onerror=()=>{download=null;fail()};document.head.appendChild(s)
 })
}
export function qr(target,text){
 const code=new window.QRCode(0,0)
 code.addData(text);code.make()
 const n=code.getModuleCount(),size=(n+8)*8,c=target.getContext('2d')
 target.width=target.height=size;c.fillStyle='white';c.fillRect(0,0,size,size)
 c.fillStyle='#040c20';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))c.fillRect((x+4)*8,(y+4)*8,8,8)
}
export function joinURL(code){
 const base=window.localTV?.base
 const url=base&&new URL(base).hostname!==location.hostname?base:location.origin+location.pathname
 return url+'?pad='+encodeURIComponent(code)
}
// One transport per browser window. Only the host simulates the game.
export function channel(code,host,receive,report){
 const id=host?'HOSTTV':randomId(14)
 if(window.localTV){
  const uri='/bus?r='+encodeURIComponent(code)+'&id='+id
  const s=new EventSource(uri);let queue=Promise.resolve()
  s.onopen=()=>report('ready');s.onerror=()=>report('retry')
  s.onmessage=e=>{const {from,data}=JSON.parse(e.data);if(host||from==='HOSTTV')receive(from,data)}
  return {send(to,data){
   queue=queue.then(()=>fetch(uri,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to,data})})).catch(()=>report('retry'))
  },close(){s.close()}}
 }
 const local=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('rally-'+code):null
 let here=new Set(),links=new Map(),peer=null,trying=0,stopped=false,candidate=null
 if(local)local.onmessage=e=>{const {to,from,data}=e.data;if(to===id&&(host||from==='HOSTTV')){here.add(from);receive(from,data)}}
 function connect(c){
  let other=host?c.peer.split('-').pop():'HOSTTV'
  if(host&&!c.peer.startsWith('rr4-'+code+'-')){c.close();return}
  c.on('open',()=>{if(here.has(other)){c.close();return}links.set(other,c);report('ready')})
  c.on('data',d=>{if(!here.has(other))receive(other,d)})
  const closed=()=>{if(links.get(other)===c)links.delete(other);if(candidate===c)candidate=null}
  c.on('close',closed);c.on('error',closed)
 }
 const hostID='rr4-'+code+'-HOSTTV'
 async function begin(){
  if(stopped)return
  try{
   const Peer=await loadPeer()
   if(stopped||here.has('HOSTTV'))return
   peer=new Peer('rr4-'+code+'-'+id,{debug:0})
   peer.on('open',()=>{if(host)report('ready');else dial()})
   peer.on('disconnected',()=>{if(!stopped){report('retry');try{peer.reconnect()}catch{}}})
   peer.on('error',e=>{if(!stopped&&e.type!=='peer-unavailable')report('retry')})
   if(host)peer.on('connection',connect)
  }catch{report('localOnly')}
 }
 function dial(){
  if(stopped||host||here.has('HOSTTV')||links.get('HOSTTV')?.open||!peer?.open||Date.now()-trying<7500)return
  trying=Date.now();candidate?.close();candidate=peer.connect(hostID,{reliable:true,serialization:'json'});connect(candidate)
 }
 begin()
 const retry=setInterval(()=>{
  if(peer?.destroyed){peer=null;begin()}
  else if(peer?.disconnected){try{peer.reconnect()}catch{}}
  else dial()
 },2400)
 return {send(to,data){
   if(!here.has(to)&&links.get(to)?.open){try{links.get(to).send(data)}catch{}}
   else local?.postMessage({from:id,to,data})
 },close(){stopped=true;local?.close();clearInterval(retry);peer?.destroy()}}
}

