from t import *
from PIL import Image
P=Page(1200,630,dpr=1,touch=False);P.ready();P.ev('''(()=>{for(const s of["#foot","#top","#labels"])document.querySelector(s).style.display="none";orb.view.oxt=orb.view.ox=270;orb.view.farD=function(){return 4.05};orb.view.Dt=4.05;
const d=document.createElement('div');d.style.cssText='position:fixed;left:62px;top:168px;z-index:50';d.innerHTML='<div style="font:850 86px/1 Besley">The Orb of<br>Knowledge</div><div style="font:500 34px/1.3 Hanken;color:#a7b3aa;margin-top:26px">Everything we know,<br>all joined up. Dive in.</div>';document.body.append(d)})()''');P.step(170);P.wait(500);P.p.screenshot(path='/home/claude/cc/orb/card.jpg',type='jpeg',quality=88)
P.close()
P=Page(620,620,dpr=2,touch=False);P.ready();P.ev('(()=>{for(const s of["#foot","#top","#labels"])document.querySelector(s).style.display="none"})()');P.step(150);P.wait(1800);P.step(2);P.wait(400);P.shot("ic0");P.close()
i=Image.open('shots/ic0.jpg').convert('RGB');w=i.width;c=i.crop((int(w*.085),int(w*.073),int(w*.915),int(w*.903)));c.resize((512,512),Image.LANCZOS).save('/home/claude/orb/shots/icon.png');c.resize((192,192),Image.LANCZOS).save('/home/claude/cc/orb/icon.png')
o=Image.new('RGB',(1200+512,630));o.paste(Image.open('/home/claude/cc/orb/card.jpg'),(0,0));o.paste(Image.open('/home/claude/orb/shots/icon.png'),(1200,0));o.save('shots/ci.jpg')
