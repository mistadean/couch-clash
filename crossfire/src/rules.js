/* ---------- The battle itself: no drawing in here, so whole battles can be tested alone. y grows downwards ---------- */
var B=(function(){
  var W=1500,SQHP=70,TIDE=5,G=260,VP=5.9,N0=[];
  var ARMS={shell:{name:'Shell',n:99,r:50,d:40},heavy:{name:'Heavy',n:1,r:92,d:66},cluster:{name:'Cluster',n:1,r:34,d:21},roller:{name:'Roller',n:1,r:50,d:34},fire:{name:'Fire',n:1,r:26,d:14},dome:{name:'Shield',n:1,r:0,d:0}};
  function rnd(a,b){return a+Math.random()*(b-a)}
  function wind(){return Math.round(rnd(-1,1)*Math.abs(rnd(-1,1))*70)}
  function size(w){W=w}
  function alive(s,team){return s.tanks.filter(function(t){return t.team===team&&t.alive})}
  /* one set of specials per squad, shared by its tanks. Called again after a saved battle is loaded */
  function link(s){var a={};size(s.W);s.tanks.forEach(function(t){t.ammo=a[t.team]=a[t.team]||t.ammo});return s}
  /* n players with `per` tanks each. In Squads every stretch of the map holds one tank from each squad */
  function fresh(teams,per){
    per=per||1;var n=teams*per;size(per>1?Math.max(2200,Math.min(2800,1000+n*160)):1500);
    var s={W:W,per:per,tide:per>1?TIDE:5,top:[],sea:830,tanks:[],shots:[],fires:[],round:1,wind:wind(),t:0,phase:'plan',ev:[],still:0,won:null},x,i,k;
    var a=[];for(k=1;k<7;k++)a.push([rnd(18,95)/k*1.25,rnd(.0028,.0045)*k,rnd(0,6.28)]);
    for(x=0;x<=W;x++){var y=600;a.forEach(function(q){y+=Math.sin(x*q[1]+q[2])*q[0]});y=Math.max(400,Math.min(745,y));var e=Math.min(x,W-x);if(e<170)y+=(1-Math.sin(e/170*Math.PI/2))*(905-y);s.top.push(y)}
    var gap=(W-420)/(n-1||1),ord=[],hpx=per>1?SQHP:100;for(k=0;k<per;k++){a=[];for(i=0;i<teams;i++)a.push(i);for(i=teams-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),z=a[i];a[i]=a[j];a[j]=z}a.forEach(function(q,m){ord[q*per+k]=k*teams+m})}
    for(i=0;i<n;i++){x=Math.round(210+gap*ord[i]+(n>1?rnd(-.16,.16)*gap:0));x=Math.max(200,Math.min(W-200,x));
      var m=s.top[x];for(k=-34;k<=34;k++)s.top[x+k]+=(m-s.top[x+k])*(1-Math.pow(Math.abs(k)/34,3));
      s.tanks.push({id:i,team:Math.floor(i/per),max:hpx,x:x,y:m,vx:0,vy:0,hp:hpx,alive:true,air:false,ang:x<W/2?60:120,pow:55,arm:'shell',move:0,left:0,ammo:{heavy:1,cluster:1,roller:1,fire:1,dome:1},dome:false,mad:-1,kills:0,hurt:0,dropX:x})}
    return link(s);
  }
  function gy(s,x){x=Math.max(0,Math.min(W,x));var i=Math.floor(x),f=x-i;return i>=W?s.top[W]:s.top[i]*(1-f)+s.top[i+1]*f}
  function slope(s,x){return Math.atan2(gy(s,x+15)-gy(s,x-15),30)}
  function muzzle(t,s){var a=t.ang*Math.PI/180;return{x:t.x+Math.cos(a)*32,y:t.y-22-Math.sin(a)*32}}
  function shot(s,o,arm,x,y,vx,vy){s.shots.push({o:o,arm:arm,x:x,y:y,vx:vx,vy:vy,t:0,b:0,roll:false})}
  /* everyone's plan goes in, then step() plays it out for everybody at once */
  function begin(s,plans){
    s.tanks.forEach(function(t){
      var p=plans[t.team]||{},up=alive(s,t.team),gun=p.gun!=null&&s.tanks[p.gun].alive?p.gun:up.length?up[0].id:-1,mv=p.moves?p.moves[t.id]:p.move;
      t.was=t.hp;t.go={fire:t.id===gun&&!p.skip};if(!t.alive||p.skip)return;t.left=(mv||0)*78;
      if(t.go.fire){t.ang=p.ang==null?t.ang:p.ang;t.pow=p.pow==null?t.pow:p.pow;t.arm=p.arm&&(p.arm==='shell'||t.ammo[p.arm]>0)?p.arm:'shell'}
    });
    s.phase='move';s.t=0;s.still=0;
  }
  function fireAll(s){
    s.tanks.forEach(function(t){
      if(!t.alive||!t.go.fire)return;
      if(t.arm!=='shell')t.ammo[t.arm]--;
      if(t.arm==='dome'){t.dome=true;s.ev.push({k:'dome',x:t.x,y:t.y});return}
      var a=t.ang*Math.PI/180,m=muzzle(t,s),v=t.pow*VP;shot(s,t.id,t.arm,m.x,m.y,Math.cos(a)*v,-Math.sin(a)*v);s.ev.push({k:'fire',x:m.x,y:m.y,o:t.id,a:a});
    });
  }
  function hurt(s,t,d,o){if(!t.alive||d<=0)return;if(t.dome)d*=.25;t.hp=Math.max(0,t.hp-d);t.hurt+=d;if(o>=0&&s.tanks[o].team!==t.team)t.mad=o;t.by=o}
  function blast(s,x,y,r,d,o,arm){
    s.ev.push({k:'boom',x:x,y:y,r:r,arm:arm,o:o});var i,a=Math.max(0,Math.ceil(x-r)),b=Math.min(W,Math.floor(x+r));
    for(i=a;i<=b;i++){var h=Math.sqrt(Math.max(0,r*r-(i-x)*(i-x)))*.86,lo=Math.max(s.top[i],y-h),cut=y+h-lo;if(cut>0)s.top[i]+=cut}
    s.tanks.forEach(function(t){if(!t.alive)return;var dx=t.x-x,dy=t.y-13-y,q=Math.sqrt(dx*dx+dy*dy),R=r+20;if(q>=R)return;var f=1-q/R;hurt(s,t,d*Math.min(1,.28+f*1.05),o);
      if(!t.dome){var u=q||1;t.vx+=dx/u*(r*2.1)*(.35+f)+(dx===0?rnd(-20,20):0);t.vy-=r*2.4*(.4+f);t.air=true;t.y-=2}});
  }
  function hit(s,p){var a=ARMS[p.arm]||{r:30,d:12};
    if(p.arm==='fire'){blast(s,p.x,p.y,24,8,p.o,'fire');for(var i=-4;i<=4;i++)s.fires.push({x:p.x+i*21+rnd(-6,6),t:rnd(2.1,3),o:p.o});return}
    if(p.arm==='drop')return blast(s,p.x,p.y,30,13,p.o,'drop');
    if(p.arm==='bomblet')return blast(s,p.x,p.y,34,21,p.o,'bomblet');
    blast(s,p.x,p.y,a.r,a.d,p.o,p.arm)}
  function fly(s,p,dt){p.vy+=G*dt;p.vx+=s.wind*dt*(p.arm==='drop'?.6:1);p.x+=p.vx*dt;p.y+=p.vy*dt;p.t+=dt}
  /* if the last tanks go up together, the one that began the round healthiest takes it */
  function lastOut(s){var o=s.tanks.slice().sort(function(a,b){return(b.outAt||s.round)-(a.outAt||s.round)||(b.was||0)-(a.was||0)});s.tie=true;return o[0].team}
  function standing(s){var o=[];s.tanks.forEach(function(t){if(t.alive&&o.indexOf(t.team)<0)o.push(t.team)});return o}
  function step(s,dt){
    s.t+=dt;var i,j,t,p;
    if(s.phase==='move'){
      var busy=false;s.tanks.forEach(function(t){if(!t.alive||!t.left)return;var d=Math.sign(t.left)*Math.min(Math.abs(t.left),74*dt),sl=slope(s,t.x)*Math.sign(d);if(sl<-.85||t.x+d<150||t.x+d>W-150){t.left=0;return}t.x+=d;t.y=gy(s,t.x);t.left-=d;busy=true});
      if(!busy&&s.t>.3){s.phase='hush';s.t=0}
    }else if(s.phase==='hush'){if(s.t>1){s.phase='fly';s.t=0;fireAll(s)}}
    if(s.phase!=='fly')return s.phase;
    for(i=s.shots.length-1;i>=0;i--){p=s.shots[i];if(!p)continue;var dead=false;
      if(p.roll){ /* the roller, once it lands */
        p.t+=dt;p.vx+=Math.sin(slope(s,p.x))*620*dt;p.vx*=1-.5*dt;p.x+=p.vx*dt;p.y=gy(s,p.x)-7;if(p.t>2.6||p.x<5||p.x>W-5||p.y>s.sea)dead=true;
      }else{var up=p.vy<0;fly(s,p,dt);
        if(p.arm==='cluster'&&up&&p.vy>=0){s.shots.splice(i,1);s.ev.push({k:'split',x:p.x,y:p.y});for(j=-2;j<=2;j++)shot(s,p.o,'bomblet',p.x,p.y,p.vx+j*34,rnd(-30,10));continue}
        if(p.x<-500||p.x>W+500){s.shots.splice(i,1);continue}
        if(p.y>s.sea){s.shots.splice(i,1);s.ev.push({k:'splash',x:p.x,y:s.sea});continue}
        if(p.x>=0&&p.x<=W&&p.y>=gy(s,p.x)){if(p.arm==='roller'&&!p.roll){p.roll=true;p.t=0;p.vx*=.55;p.y=gy(s,p.x)-7}else dead=true}
      }
      if(!dead)for(j=0;j<s.tanks.length;j++){t=s.tanks[j];if(!t.alive||(t.id===p.o&&p.t<.3&&!p.b))continue;var dx=p.x-t.x,dy=p.y-(t.y-13),q=Math.sqrt(dx*dx+dy*dy);
        if(t.dome&&q<46&&p.b<4){var nx=dx/(q||1),ny=dy/(q||1),v=p.vx*nx+p.vy*ny;if(v<0){p.vx-=2*v*nx;p.vy-=2*v*ny;p.b++;p.x=t.x+nx*48;p.y=t.y-13+ny*48;p.o=t.id;p.t=0;s.ev.push({k:'ping',x:p.x,y:p.y})}}
        else if(!t.dome&&q<24)dead=true}
      if(!dead&&!p.roll)for(j=i-1;j>=0;j--){var z=s.shots[j];if(z.roll||(z.o===p.o&&z.arm==='bomblet'))continue;if(Math.abs(z.x-p.x)<17&&Math.abs(z.y-p.y)<17){s.shots.splice(i,1);s.shots.splice(j,1);s.ev.push({k:'clash',x:p.x,y:p.y});hit(s,p);dead='gone';i=Math.min(i,s.shots.length);break}}
      if(dead==='gone')continue;
      if(dead){s.shots.splice(i,1);hit(s,p)}
    }
    for(i=s.fires.length-1;i>=0;i--){var f=s.fires[i];f.t-=dt;f.x+=Math.sin(slope(s,f.x))*46*dt;if(f.t<0||f.x<0||f.x>W||gy(s,f.x)>s.sea){s.fires.splice(i,1);continue}}
    s.tanks.forEach(function(t){if(!t.alive)return;
      var near=0;s.fires.forEach(function(f){if(Math.abs(f.x-t.x)<24&&Math.abs(gy(s,f.x)-t.y)<34){near=1;t.fo=f.o}});if(near)hurt(s,t,6.5*dt,t.fo);
      var g=gy(s,t.x);if(!t.air&&t.y<g-1.5){t.air=true}
      if(t.air){t.vy+=G*1.5*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x>=0&&t.x<=W&&t.y>=gy(s,t.x)&&t.vy>=0){t.y=gy(s,t.x);if(t.vy>270){hurt(s,t,(t.vy-270)*.07,t.by==null?-1:t.by);s.ev.push({k:'thud',x:t.x,y:t.y})}t.vy=0;t.air=false}else if(t.x>=0&&t.x<=W&&t.y>gy(s,t.x))t.y=gy(s,t.x)}
      else{t.y=g;t.vx*=Math.max(0,1-3.4*dt);if(Math.abs(slope(s,t.x))>1.0)t.vx+=Math.sin(slope(s,t.x))*300*dt;if(Math.abs(t.vx)<6)t.vx=0;t.x+=t.vx*dt}
      if(t.y-6>s.sea||t.x<-20||t.x>W+20){t.hp=0;t.sunk=true}
      if(t.hp<=0){t.hp=0;t.alive=false;t.outAt=s.round;s.ev.push({k:'out',id:t.id,x:t.x,y:t.y,sunk:!!t.sunk,by:t.by});if(t.by!=null&&t.by>=0&&s.tanks[t.by].team!==t.team)s.tanks[t.by].kills++;if(!t.sunk)blast(s,t.x,t.y-8,58,24,t.id,'tank')}
    });
    var quiet=!s.shots.length&&!s.fires.length&&s.tanks.every(function(t){return!t.alive||(!t.air&&!t.vx)});s.still=quiet?s.still+dt:0;
    if(s.still>.55||s.t>22){s.shots=[];s.fires=[];s.tanks.forEach(function(t){t.dome=false;t.by=null;t.vx=t.vy=0});
      var up2=standing(s);if(up2.length<=1){s.won=up2.length?up2[0]:lastOut(s);s.phase='over'}else{s.round++;s.wind=wind();if(s.round>s.tide)s.sea-=22;s.phase='plan';s.tanks.forEach(function(t){if(t.alive&&t.y-6>s.sea){t.hp=0;t.alive=false;t.sunk=true;t.outAt=s.round;s.ev.push({k:'out',id:t.id,x:t.x,y:t.y,sunk:true})}});up2=standing(s);if(up2.length<=1){s.won=up2.length?up2[0]:lastOut(s);s.phase='over'}}}
    return s.phase;
  }
  /* where a plain shot would come down */
  function path(s,x0,ang,pow,max,keep){var a=ang*Math.PI/180,p={x:x0+Math.cos(a)*32,y:gy(s,x0)-22-Math.sin(a)*32,vx:Math.cos(a)*pow*VP,vy:-Math.sin(a)*pow*VP,t:0},o=[];while(p.t<(max||9)){fly(s,p,1/60);if(keep)o.push(p.x,p.y);if(p.y>s.sea+40||(p.x>=0&&p.x<=W&&p.y>=gy(s,p.x)))break}return keep?o:p}
  function bot(s,team,skill){
    var mine=alive(s,team),foes=s.tanks.filter(function(q){return q.alive&&q.team!==team}),plan={moves:{}},best=null;if(!foes.length||!mine.length)return{};
    mine.forEach(function(t){
      var mv=Math.random()<(t.was!=null&&t.hp<t.was-4?.65:.22)?(Math.random()<.5?-1:1):0,x=t.x+mv*78;if(x<190||x>W-190){mv=0;x=t.x}plan.moves[t.id]=mv;
      var near=foes.filter(function(q){return Math.abs(q.x-x)<1150});if(!near.length)return;
      var e=near[Math.floor(Math.random()*near.length)];if(t.mad>=0&&near.indexOf(s.tanks[t.mad])>=0&&Math.random()<.5)e=s.tanks[t.mad];
      for(var i=0,top={d:1e9};i<(mine.length>1?55:90);i++){var L=e.x<x,an=L?rnd(100,155):rnd(25,80),po=rnd(28,100),p=path(s,x,an,po),d=Math.hypot(p.x-e.x,p.y-e.y);if(Math.abs(p.x-x)<95)d+=300;mine.forEach(function(m){if(m!==t&&Math.abs(p.x-m.x)<80)d+=200});if(d<top.d)top={d:d,an:an,po:po}}
      top.score=top.d+rnd(0,60);if(!best||top.score<best.score){best=top;best.t=t}
    });
    if(!best){plan.gun=mine[0].id;return plan}
    var t=best.t,er=skill*Math.max(.45,1.25-s.round*.12),arm='shell',has=Object.keys(t.ammo).filter(function(k){return t.ammo[k]>0&&k!=='dome'});if(has.length&&s.round>1&&Math.random()<.4)arm=has[Math.floor(Math.random()*has.length)];if(t.ammo.dome&&t.hp<45&&Math.random()<.4)arm='dome';
    plan.gun=t.id;plan.arm=arm;plan.ang=Math.round(Math.max(5,Math.min(175,best.an+rnd(-6,6)*er)));plan.pow=Math.round(Math.max(20,Math.min(100,best.po+rnd(-8,8)*er)));return plan;
  }
  return{get W(){return W},size:size,link:link,alive:alive,tune:function(h,t){SQHP=h;TIDE=t},ARMS:ARMS,fresh:fresh,begin:begin,step:step,gy:gy,slope:slope,path:path,bot:bot,muzzle:muzzle,rnd:rnd};
})();
