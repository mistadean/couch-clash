from t import *
import sys
ids=sys.argv[1].split(',');dpr=float(sys.argv[2]) if len(sys.argv)>2 else 1.25
P=Page(dpr=dpr);P.ready();P.step(5)
from PIL import Image
out=[]
for n,i in enumerate(ids):
    t0=time.time();P.ev('id=>{const t=orb.T.find(t=>t.toy===id);orb.play(t)}',i);P.wait(700 if ':' in i or i in('heart','body','peel') else 200)
    for k in range(6):
        P.step(4,50);P.wait(120)
    P.shot('toy');out.append(Image.open('shots/toy.jpg').copy());print(i,round(time.time()-t0,1),P.err[-2:]);P.err.clear();P.ev('document.querySelector("#stage .x").click()')
P.close();w,h=out[0].size;c=min(5,len(out));r=-(-len(out)//c);o=Image.new('RGB',(c*(w+8),r*(h+8)),'white')
for n,i in enumerate(out):o.paste(i,((n%c)*(w+8),(n//c)*(h+8)))
k=min(1,1950/o.width);o.resize((int(o.width*k),int(o.height*k)),Image.LANCZOS).save('shots/toys.jpg',quality=88);print(o.size)
