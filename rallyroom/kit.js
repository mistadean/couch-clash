export const $=id=>document.getElementById(id)
export const escapeText=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const games=[
 {id:'surf', name:'Reef Rush', art:['REEF','RUSH'], colours:['#ffd022','#03edff'],time:'45 sec',desc:'Dodge the buoys and ride the boost lanes.',goal:'Change lanes before each marker reaches your jet ski. Hit a gold boost for 3 points or take the clear lane for 1. A buoy costs 2 points. Highest score after 45 seconds wins.',instructions:'Steer one lane at a time.',buttons:['Left','Right']},
 {id:'space', name:'Star Pop', art:['STAR','POP'], colours:['#ff56cf','#aa72ff'],time:'30 sec',desc:'Catch the star as it crosses the launch zone.',goal:'Press Pop when the moving star passes through the glowing target. A perfect hit earns 3 points and a close hit earns 1. Miss and your launcher needs a moment to recharge. Your target moves after each hit.',instructions:'Pop when the star enters the ring.',buttons:['Pop']},
 {id:'gold', name:'Vault Dash', art:['VAULT','DASH'], colours:['#b5fb2b','#ffd257'],time:'6 rounds',desc:'Pick a vault in secret. Outguess your rival.',goal:'Three vaults hold different amounts of gold. Secretly pick one each. If you choose the same vault, the alarm trips and neither of you gets anything. The richest explorer after six rounds wins.',instructions:'Pick one vault. Matching picks pay zero.',buttons:['A','B','C']},
 {id:'snow', name:'Snowdown', art:['SNOW','DOWN'],colours:['#61e4ff','#ff663e'],time:'Best of 5',desc:'Wait for the signal. Win the snowball duel.',goal:'Throw the instant the TV says THROW. Watch out for decoys. Throwing early gives the other player the point. Win three duels to take the match.',instructions:'Throw only on the green signal.',buttons:['Throw']}
]
export const colours=['#39ffb8','#ff9add']
const icons={pad:'<path d="M3 11h7V4H3zm11 0h7V4h-7zM3 21h7v-7H3zm11-7h3v3h4v4m-7 0v-1m7-6v1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',players:'<g fill="currentColor" stroke="none"><circle cx="7.5" cy="7" r="3.7"/><circle cx="17.6" cy="7.6" r="3.3"/><path d="M.4 20v-2q0-5.6 7.1-5.6t7.2 5.6v2zM16.5 20v-2.5q0-3-2.2-4.5Q24 11.7 23.7 18v2z"/></g>',time:'<path d="M9 2h6m-3 4V2m7 6 2-2m-9 4v4l2 1"/><circle cx="12" cy="14" r="8"/>',play:'<path stroke="none" fill="currentColor" d="M5 3Q5 1 7.3 2L21 10.6q2 1.4 0 2.9L7.3 22Q5 23 5 21z"/>',pause:'<path stroke-width="6" d="M7 5v14m10-14v14"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',cup:'<path d="M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5m-5 1h10"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',tick:'<path d="m3 12 6 6L21 5"/>'}
export const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">'+icons[id]+'</svg>'
export function logo(index){
 const g=games[index], [hi,accent]=g.colours
 const word=(text,y,w,ink,edge)=>'<text text-anchor="middle" x="226" y="'+y+'" textLength="'+w+'" lengthAdjust="spacingAndGlyphs" fill="'+ink+'" stroke="'+edge+'" stroke-linejoin="round" stroke-width="5">'+text+'</text>'
 const pair=(ink,d=ink)=>word(g.art[0],93,344,ink,ink)+word(g.art[1],180,310,d,d)
 return '<svg viewBox="0 0 454 210" class="logo" aria-label="'+g.name+'" role="img"><g transform="translate(15 0) scale(1 .90) rotate(-7 200 100) skewX(-10)" font-family="Display,sans-serif" font-weight="700" font-style="italic" font-size="103" letter-spacing="-4"><g fill="#030e2e" stroke="#030e2e" stroke-width="20" stroke-linejoin="round"><path d="M22 17H408L363 97H407L363 190 53 193 90 107H36L109 54Z"/><path d="M22 42 96 58 35 38M28 172Q4 116 100 101M333 111Q453 74 422 139"/></g><g transform="translate(-4 7)">'+pair('#051230')+'</g><g fill="'+accent+'"><path d="M0 158Q25 99 105 113 24 118 0 158m13 3q23-33 56-31-27 3-56 31M330 116Q455 45 425 137 411 92 330 116M372 81l24-27-13 24M113 200Q217 176 369 197 245 187 113 200"/></g>'+pair('#fff',hi)+'</g></svg>'
}
export const avatar=(i,cls='')=>'<span class="avatar '+cls+'" style="background-image:url(./'+games[i].id+'.webp)"></span>'
let tid
export function toast(str){$('toast').textContent=str;$('toast').className='show';clearTimeout(tid);tid=setTimeout(()=>$('toast').className='',2600)}
export function saved(k,d){try{return JSON.parse(localStorage.getItem('rr4-'+k))??d}catch{return d}}
export function save(k,v){try{localStorage.setItem('rr4-'+k,JSON.stringify(v))}catch{}}
export function randomId(n=8){
 const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 return Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>chars[v%32]).join('')
}
export const buzz=n=>{try{navigator.vibrate?.(n)}catch{}}
export async function awake(){try{if(window.wake&&!window.wake.released)return; window.wake=await navigator.wakeLock.request('screen')}catch{}}
let ctx,music=0,beat=0
export let sound=saved('sound',true)
export function unlock(){try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}}
export function fx(f=460,volume=.068,dur=.15,end=f,delay=0,type='sine'){
 if(!sound||!ctx)return
 const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+dur+.01)
}
export function audioToggle(){sound=!sound;save('sound',sound);fx(523)}
export function fanfare(){[392,523,659,784,1046].forEach((f,i)=>fx(f,.084,.49,f,i*.092))}
export function musicFor(i){
 clearInterval(music);beat=0;if(i<0)return
 const scale=[[0,7,12,7,5,9,14,12],[0,3,10,15,12,19,17,10],[5,12,0,7,10,5,15,12],[0,12,7,16,9,12,4,7]][i]
 music=setInterval(()=>{let hz=[146.8,123.47,130.81,164.8][i]*2**(scale[beat%8]/12)
 if(beat%2===0)fx(hz/2,.051,.29,hz/2,0,'triangle')
 if(beat%4!==2)fx(hz*(beat%3?2:3),.022,.23,hz*(beat%3?2:3))
 if(beat%4===0)fx(128,.04,.23,35);beat++
 },[228,194,250,295][i])
}
