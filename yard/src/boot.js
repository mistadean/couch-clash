if(!Array.prototype.at)Array.prototype.at=function(i){return this[i<0?this.length+i:i]};
import{startTV}from'./main.js';import{startPhone}from'./phone.js';
const h=(location.hash.match(/^#(\d{4})$/)||[])[1],tv=/tizen|web0s|smart-?tv|hbbtv|aft[a-z]|bravia/i.test(navigator.userAgent),small=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
try{if(h||(small&&!tv&&!/[?&]host/.test(location.search)))startPhone(h);else startTV().catch(oops)}catch(e){oops(e)}
function oops(e){document.getElementById('net').textContent='This browser could not start the 3D yard: '+e.message;console.error(e)}
