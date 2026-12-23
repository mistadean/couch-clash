from lib import *
from songs import kk,sn,clap,one,CR,SS,H,HO,TL,TM,TS,RD,K,power
import json
T=lambda d:np.arange(int(d*SR))/SR
def env(d,a=.003,k=8):t=T(d);return np.minimum(1,t/a)*np.exp(-t*k)*np.minimum(1,(d-t)/.01)
def ph(f):return 2*np.pi*np.cumsum(f)/SR
def sw(f0,f1,d,k=8,curve=1,a=.003):t=T(d)/d;return np.sin(ph(f0*(f1/f0)**(t**curve)))*env(d,a,k)
def nz(d,lo,hi,k=8,a=.003):return bp(rng.normal(size=int(d*SR)),lo,hi)*env(d,a,k)*2
def swn(d,f,q=1.2,shape=None):  # noise through a moving filter, for whooshes
    t=T(d);x=rng.normal(size=len(t));fc=np.interp(t/d,np.linspace(0,1,len(f)),f);y=np.zeros(len(t));lo=b=0.;w=2*np.sin(np.pi*fc/SR);r=1/q
    for i in range(len(t)):lo+=w[i]*b;h=x[i]-lo-r*b;b+=w[i]*h;y[i]=b
    e=np.sin(np.pi*(t/d)**.7)**1.5 if shape is None else np.interp(t/d,np.linspace(0,1,len(shape)),shape);y*=e;return y/np.abs(y).max()
def mix(*L):
    n=max(int(o*SR)+len(a) for o,a,g in L);x=np.zeros(n)
    for o,a,g in L:i=int(o*SR);x[i:i+len(a)]+=a*g/(np.abs(a).max()+1e-9)
    return x
def part(fs,d,ks):t=T(d);return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*k) for i,(f,k) in enumerate(zip(fs,ks)))*np.minimum(1,t/.001)
def mar(m,d=.5):f=440*2**((midi(m)-69)/12);return part([f,f*3.93,f*9.2],d,[9,24,50])*[1][0]
def bell(f,d=1.2,k=4):return part([f,f*2.0,f*2.76,f*4.07,f*5.4],d,[k,k*1.4,k*2,k*3,k*4.5])
def formant(src,F,bw=(90,120,170),g=(1,.7,.35)):
    y=np.zeros(len(src));n=len(src);B=16;seg=np.linspace(0,n,B+1).astype(int);win=int(.02*SR)
    for (f0,f1),b,gg in zip(F,bw,g):
        from scipy.signal import lfilter
        zi=np.zeros(2);out=np.zeros(n)
        for s in range(B):
            f=f0+(f1-f0)*s/(B-1);r=np.exp(-np.pi*b/SR);a=[1,-2*r*np.cos(2*np.pi*f/SR),r*r];out[seg[s]:seg[s+1]],zi=lfilter([1-r],a,src[seg[s]:seg[s+1]],zi=zi)
        y+=gg*out/(np.abs(out).max()+1e-9)
    return y
def saw(f,h=.15):p=ph(f)/2/np.pi;s=2*(p%1)-1;return s+h*rng.normal(size=len(f))
def curve(d,pts):t=T(d)/d;return np.interp(t,[p[0] for p in pts],[p[1] for p in pts])
def verb(x,t=.7,w=.18):y=room(np.stack([np.concatenate([x,np.zeros(int(t*.7*SR))])]*2),t,w)[0];return y
def gtr(ns,d,drive=5,sp=.006):
    x=np.zeros((2,int((d+.4)*SR)))
    for i,m in enumerate(ns):add(x,note('electric_guitar_clean',midi(m),d,1,.3)/len(ns)**.5,i*sp)
    return amp(x,drive,95,4300,.5)[0]
X={}
X['pop']=verb(mix((0,mar('E6'),1),(.07,mar('A6'),1)),.4,.08)
X['big']=verb(mix((0,mar('A5'),1),(.065,mar('C#6'),1),(.13,mar('E6'),1),(.195,mar('A6',.8),1.1),(.195,clap(),.35)),.6,.14)
X['bad']=mix((0,gtr(['E3','A#3'],.12,4),1),(.17,gtr(['D3','G#3'],.26,4),1))
X['tick']=one(SS)[:int(.2*SR)]
X['late']=mix((0,mar('A5',.12),1),(0,one(SS)[:int(.1*SR)],.6))
X['go']=mix((0,one(CR)[:int(1.6*SR)]*np.linspace(1,0,int(1.6*SR))[:len(one(CR)[:int(1.6*SR)])] if len(set(map(len,[c[:int(1.6*SR)] for c in CR])))==1 else one(CR)[:int(1.6*SR)],.55),(0,kk(),1),(0,gtr(power('A2')+['C#4'],.9,5),.8))
j=[(0,['A3','E4','A4'],.18),(.2,['A3','E4','A4'],.1),(.32,['C4','G4','C5'],.2),(.55,['D4','A4','D5'],.3),(.9,['A3','E4','A4','C#5'],1.5)]
X['win']=verb(mix(*[(o,gtr(n,d,5.5),.9) for o,n,d in j],*[(o,kk(),.9) for o in(0,.32,.55,.9)],*[(o,sn(),.7) for o in(.2,.77,.9)],(.9,one(CR)[:int(2*SR)],.6),(.9,clap(),.6)),.8,.1)
def koo(d,f0,f1,am=0):
    t=T(d);f=curve(d,[(0,f0*.7),(.3,f1),(.7,f1*.95),(1,f0*.75)]);s=np.sin(ph(f))+.75*np.sin(2*ph(f)+.4)+.5*np.sin(3*ph(f))+.3*np.sin(4*ph(f))+.12*np.sin(5*ph(f))
    return np.tanh(1.3*s)*np.sin(np.pi*np.minimum(1,t/d))**.6*(1-am*.5*(1+np.sin(2*np.pi*31*t)))+.05*bp(rng.normal(size=len(t)),900,3500)
L=[(0,koo(.2,420,560,.4),.4),(.23,koo(.2,440,600,.4),.5)];o=.5
for i in range(5):L.append((o,koo(.13,520+20*i,800+30*i),.7+.05*i));o+=.15-.004*i
for i in range(6):L.append((o,koo(.17,640,1010+35*np.sin(i)),1));o+=.2
for i in range(4):L.append((o,koo(.19-.01*i,520-30*i,800-70*i,.3),.75-.14*i));o+=.21
X['kook']=verb(mix(*L),1.6,.22)
X['grab']=mix((0,sw(260,640,.09,14),1),(0,nz(.02,1500,6000,120),.25))
X['throw']=mix((0,swn(.26,[450,1700,900]),1),(0,sw(300,520,.1,20),.25))
X['jump']=mix((0,sw(240,560,.16,11,.7),1),(0,sw(480,1120,.16,18,.7),.2),(0,nz(.05,800,3000,60),.12))
X['land']=mix((0,sw(130,55,.1,30),1),(0,nz(.07,200,1400,50),.5))
X['dive']=swn(.32,[700,1500,500])
X['bonk']=mix((0,part([410,980,1720],.22,[24,40,70]),1),(0,bp(one(TM)[:int(.25*SR)],80,3000),.8),(0,nz(.03,1500,7000,100),.4))
t=T(.9);X['daze']=mix(*[(i*.16,note('bird_tweet',84+[0,3,1,4][i%4],.15,1,.05),.8) for i in range(4)],(0,np.sin(ph(700+160*np.sin(2*np.pi*7*t)))*np.sin(np.pi*t/.9),.25))
t=T(.5);X['boing']=np.sin(ph(170+230*(t/.5)**.6+60*np.sin(2*np.pi*(26-22*t)*t)*np.exp(-t*4)))*env(.5,.003,6)+.35*np.sin(2*ph(170+230*(t/.5)**.6+60*np.sin(2*np.pi*(26-22*t)*t)*np.exp(-t*4)))*env(.5,.003,9)
X['splash']=mix((0,nz(.7,350,5200,6,.008),1),(.05,nz(.9,900,2600,5,.05),.6),(0,sw(190,60,.25,12),.8),*[(.18+.08*i+rng.uniform(0,.03),sw(f,f*1.8,.05,30),.35) for i,f in enumerate((420,610,500,820,700))])
X['bounce']=mix((0,sw(210,120,.09,26),1),(0,nz(.015,600,3000,150),.3))
X['squeak']=mix((0,sw(500,1350,.1,9,.6),1),(.09,sw(1250,700,.09,14),.5))
X['clank']=mix((0,part([523,1187,1720,2790,3900],.5,[11,15,19,26,34]),1),(0,nz(.1,300,2500,30),.8),(.09,part([610,1320,2100,3300],.35,[16,22,30,38]),.45))
X['thud']=mix((0,sw(120,48,.2,16),1),(0,nz(.12,150,1800,28),.6))
X['join']=verb(mix((0,note('electric_guitar_clean',midi('A3'),.2),.7),(.1,note('electric_guitar_clean',midi('E4'),.2),.7),(.2,note('electric_guitar_clean',midi('A4'),.7,1,.3),.9),(.2,clap(),.3)),.7,.15)
t=T(.75);X['whistle']=(np.sin(ph(2350+90*np.sin(2*np.pi*34*t)))*(.6+.4*np.sin(2*np.pi*34*t+1))+.12*bp(rng.normal(size=len(t)),1800,3400))*curve(.75,[(0,0),(.03,1),(.85,1),(1,0)])
def crackle(d,r):x=np.zeros(int(d*SR));k=rng.integers(0,len(x)-400,int(d*r));[x.__setitem__(slice(i,i+300),x[i:i+300]+rng.uniform(.2,1)**2*rng.normal(size=300)*np.exp(-np.arange(300)/rng.uniform(15,60))) for i in k];return bp(x,1800,11000)
X['cook']=mix((0,nz(.9,2600,11000,3.4,.01),1),(0,crackle(.9,90)*env(.9,.01,2.5),.7))
X['ding']=bell(1760,1.1,5)
X['burnt']=mix((0,nz(.8,1200,7000,4),.7),(0,gtr(['D3'],.15,3),.6),(.17,gtr(['C#3'],.35,3),.6))
X['chop']=mix((0,nz(.018,1800,9000,160),.7),(0,part([330,760],.09,[45,70]),1))
t=T(.42);X['squirt']=bp(saw(150-50*t/.42+rng.normal(size=len(t))*4,.9)*(.55+.45*np.sign(np.sin(2*np.pi*(38-30*t)*t))),250,2600)*curve(.42,[(0,0),(.1,1),(.7,.8),(1,0)])
X['gasoff']=mix((0,nz(.02,1500,6000,150),1),(.05,nz(.5,500,3000,7),.5),(.05,sw(240,60,.4,6),.6))
X['gason']=mix((0,nz(.02,2500,8000,150),.8),(.14,nz(.02,2500,8000,150),.8),(.28,swn(.5,[180,500,260],.8),1))
X['serve']=mix((0,nz(.03,2000,8000,110),.4),(.03,bell(2093,.9,6),.8),(.12,bell(2637,1.1,5),1),(.02,part([190,420],.12,[30,45]),.7))
def gull(d,f):t=T(d);ff=curve(d,[(0,f*.75),(.18,f*1.25),(.5,f),(1,f*.7)]);return np.tanh(1.8*(np.sin(ph(ff))+.8*np.sin(2*ph(ff))+.6*np.sin(3*ph(ff))+.3*np.sin(4*ph(ff))))*np.sin(np.pi*t/d)**.5
X['gull']=verb(mix((0,gull(.34,1050),1),(.42,gull(.22,1150),.85),(.68,gull(.2,1100),.75),(.9,gull(.18,1050),.6)),1,.15)
X['order']=mix((0,mar('D6',.3),1),(.08,mar('F#6',.3),.8))
def honk(d,f,F):s=saw(curve(d,[(0,f*.9),(.2,f*1.1),(1,f*.8)]),.35);return formant(s,F)*curve(d,[(0,0),(.08,1),(.7,.8),(1,0)])
X['v_bin']=mix((0,honk(.16,250,[(800,700),(1500,1300),(2600,2500)]),1),(.2,honk(.3,270,[(850,650),(1600,1300),(2700,2500)]),1))
X['v_kev']=mix((0,honk(.32,72,[(380,300),(900,750),(2200,2000)]),1),(.36,honk(.24,62,[(350,280),(800,700),(2100,2000)]),.8))
def oi(f):d=.42;s=saw(curve(d,[(0,f*1.0),(.25,f*1.25),(1,f*.75)]),.06);return formant(s,[(480,330),(820,2150),(2500,2900)],(70,90,140),(1,.8,.4))*curve(d,[(0,0),(.06,1),(.7,.9),(1,0)])
X['v_daz']=np.tanh(2*oi(150))
X['v_snag']=mix((0,honk(.11,430,[(700,900),(1700,1900),(3000,3000)]),1),(.13,honk(.2,520,[(800,600),(1900,1500),(3000,2900)]),1))
def warb(d,a,b,c):t=T(d);f=curve(d,[(0,a),(.35,b),(1,c)]);return(np.sin(ph(f))+.4*np.sin(ph(f*1.5+18))+.2*np.sin(2*ph(f)))*np.sin(np.pi*t/d)**.6*(1+.25*np.sin(2*np.pi*24*t))
X['v_swoop']=verb(mix((0,warb(.18,900,1500,1150),.9),(.2,warb(.13,1300,1900,1500),1),(.35,warb(.26,1700,1000,1250),1),(.6,warb(.2,1100,1650,900),.7)),1,.2)
X['v_roo']=mix((0,nz(.05,1800,5000,50),.8),(.1,nz(.05,1800,5000,50),.8),(.2,honk(.16,200,[(500,450),(1300,1100),(2500,2400)]),.7),(.38,sw(180,400,.18,9),.6))
def scr(d,f):s=np.tanh(2.5*(saw(curve(d,[(0,f*.8),(.3,f*1.15),(1,f*.85)])+rng.normal(size=int(d*SR))*70,.9)));return bp(s,900,6500)*curve(d,[(0,0),(.07,1),(.75,.9),(1,0)])
X['v_shaz']=mix((0,scr(.42,620),1),(.47,scr(.2,700),.7))
t=T(.75);X['v_drop']=mix((0,formant(saw(curve(.75,[(0,50),(.5,66),(1,45)])+rng.normal(size=len(t))*3,.8)*(.6+.4*np.sin(2*np.pi*19*t)),[(420,330),(1000,850),(2300,2100)])*curve(.75,[(0,0),(.15,1),(.8,.8),(1,0)]),1))
t=T(.6);X['baa']=formant(saw(curve(.6,[(0,300),(.2,330),(1,270)])*(1+.05*np.sin(2*np.pi*8.5*t)),.25),[(650,750),(1650,1500),(2500,2500)])*(.65+.35*np.sin(2*np.pi*8.5*t))*curve(.6,[(0,0),(.08,1),(.75,.8),(1,0)])
X['wave']=swn(1.9,[250,900,2200,700],.5,[0,.3,1,.6,.15,0])
def eng(d,pts,r=.5):s=np.tanh(3*(saw(curve(d,pts),.3)+.7*saw(curve(d,[(a,b*.5) for a,b in pts]),0)));return bp(s,60,2300)
X['rev']=eng(.75,[(0,60),(.4,125),(1,95)])*curve(.75,[(0,0),(.05,1),(.7,.9),(1,0)])
X['ram']=mix((0,part([240,610,1130,1900],.3,[18,26,36,48]),.9),(0,nz(.12,300,5000,30),1),(0,sw(150,50,.18,18),1))
X['bell']=mix((0,bell(2900,.5,9),1),(.09,bell(2900,.5,9),.9),(.24,bell(2900,.6,8),1))
X['swoop']=mix((0,swn(.6,[2600,1400,500],2),1),(0,scr(.3,900),.45))
X['kick']=mix((0,sw(170,62,.13,20),1),(0,nz(.03,700,4500,90),.6))
X['thwack']=mix((0,nz(.05,1000,6500,70),1),(0,sw(420,220,.07,35),.8))
t=T(.4);X['splat']=mix((0,nz(.22,200,2200,16),1),(0,sw(140,50,.18,14),.9),*[(.06+.05*i,sw(300+70*i,180,.05,30),.35) for i in range(4)])
X['reverse']=mix(*[(i*.5,np.sin(2*np.pi*1180*T(.27))*curve(.27,[(0,0),(.05,1),(.95,1),(1,0)]),.8) for i in range(4)])
X['falling']=np.sin(ph(1500*(.28)**(T(.8)/.8)))*curve(.8,[(0,0),(.1,.7),(1,.9)])*env(.8,.02,.5)
X['rip']=mix((0,crackle(.28,900)*curve(.28,[(0,.6),(1,1)]),1),(0,nz(.28,900,5000,3),.5))
X['clink']=mix((0,part([1900,3270,4600],.22,[22,30,40]),1),(0,nz(.05,300,2500,55),.6))
X['magpie']=X['v_swoop'][:int(.5*SR)]*np.linspace(1,0,int(.5*SR))**.5
# a two second frying bed that loops without a seam
n=int(2.2*SR);a=bp(rng.normal(size=n),2400,10500)*.25+crackle(2.2,60)*.8;f=int(.2*SR);a[:f]=a[:f]*np.sqrt(np.linspace(0,1,f))+a[-f:]*np.sqrt(np.linspace(1,0,f));X['fry']=a[:n-f]
t=T(.42);X['horn']=bp(np.tanh(1.6*(saw(415+0*t,0)+saw(523+0*t,0))),250,3200)*curve(.42,[(0,0),(.04,1),(.36,1),(.46,.05),(.52,.9),(.92,.9),(1,0)])
LV={'horn':.4,'jump':.32,'land':.35,'bounce':.3,'tick':.55,'grab':.5,'throw':.5,'dive':.45,'pop':.55,'late':.6,'order':.4,'kook':.8,'win':.95,'go':.9,'whistle':.45,'reverse':.35,'falling':.35,'daze':.45,'fry':.5,'ding':.5,'bell':.45,'squeak':.4,'chop':.6,'baa':.45,'magpie':.4,'clink':.5,'wave':.6}
if __name__=='__main__':
    out=[np.zeros(int(.05*SR)),np.array([.9]+[0]*int(.05*SR))];pos=sum(map(len,out));idx={}
    for k,v in X.items():
        v=v-0;m=np.abs(v).max();v=v/m
        e=np.sort(np.convolve(v**2,np.ones(1000)/1000,'same'))[-1]**.5;v=v*min(1,.32/e)   # even out loudness, not just peaks
        v=v*LV.get(k,.7)/.7*.95 if LV.get(k,.7)<=.7 else np.tanh(v*1.2);v=np.clip(v,-.98,.98)
        if k!='fry':
            h=np.where(np.convolve(np.abs(v),np.ones(200)/200,'same')>.0012)[0];v=v[:h[-1]+200];v[-150:]*=np.linspace(1,0,150)
        idx[k]=[round(pos/SR,5),round(len(v)/SR,5)];out+=[v,np.zeros(int(.06*SR))];pos+=len(v)+int(.06*SR);wav(f'one_{k}.wav',v)
    s=np.concatenate(out);wav('sfx.wav',s);json.dump(idx,open('sfx.json','w'),separators=(',',':'));print(len(idx),'sounds',round(len(s)/SR,1),'s; bad',[k for k,v in X.items() if not np.isfinite(v).all()])
