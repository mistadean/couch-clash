from lib import *
import sys
def pick(p,n=8,skip=0):
    f=sorted(glob.glob(p),key=lambda x:-os.path.getsize(x));L=[load(x) for x in f];L=[a for a in L if len(a)>800];L.sort(key=lambda a:-np.abs(a).max());L=L[skip:skip+n];return [a/np.abs(a).max() for a in L]
K=pick('drums/kick/*.wav',5);S=pick('drums/snare/snare-top[0-9]*.wav',7) or pick('drums/snare/*.wav',7);H=pick('drums/hihat/closed-hihat/*.wav',10,4);HO=pick('drums/hihat/half-open-hihat/*.wav',6);CR=pick('drums/crash/crash[0-9]*.wav',4);SS=pick('drums/sidestick/*.wav',5);RD=pick('drums/ride/ride-mid*.wav',6);TL=pick('drums/toms/large-tom[0-9]*.wav',6);TM=pick('drums/toms/medium-tom[0-9]*.wav',6) or TL;TS=pick('drums/toms/small-tom[0-9]*.wav',6) or TM
one=lambda L:L[rng.integers(len(L))]
def kk():
    a=one(K)[:int(.3*SR)];t=np.arange(int(.3*SR))/SR;s=np.sin(2*np.pi*np.cumsum(50+90*np.exp(-t*38))/SR)*np.exp(-t*12);s[:len(a)]+=.8*bp(a,60,7000);return np.tanh(1.3*s)
def sn(v=1):
    a=one(S)[:int(.35*SR)].copy();a=peak(a,200,1,4);a=peak(a,4500,.8,3);t=np.arange(len(a))/SR;return a/np.abs(a).max()*np.exp(-t*3.5)*v*1.7
def clap():
    n=int(.22*SR);x=np.zeros(n)
    for k in range(5):
        d=int(rng.uniform(0,.018)*SR);m=n-d;y=bp(rng.normal(size=m),700+rng.uniform(0,500),3200+rng.uniform(0,1500))*np.exp(-np.arange(m)/SR*rng.uniform(38,60));x[d:]+=y/np.abs(y).max()
    return x/np.abs(x).max()
def shaker(v=1):
    n=int(.07*SR);e=np.interp(np.arange(n),[0,n*.35,n],[0,1,0])**1.5;return bp(rng.normal(size=n),5500,11000)*e*v
class Song:
    def __init__(s,bpm,bars,swing=0):s.b=60/bpm;s.bars=bars;s.n=int(round(bars*4*s.b*SR));s.t={};s.sw=swing
    def tr(s,k):return s.t.setdefault(k,np.zeros((2,s.n)))
    def at(s,bar,beat):
        f=beat*4;i=int(np.floor(f+1e-6));w=s.sw*.25 if abs(f-i)<1e-3 and i%2 else 0;return (bar*4+beat+w)*s.b
    def hit(s,k,a,bar,beat,g=1,pan=0,hum=.004):add(s.tr(k),a,s.at(bar,beat)+rng.normal()*hum,g*rng.uniform(.93,1.04),pan)
    def play(s,k,inst,m,bar,beat,dur,g=1,pan=0,rel=.09,cents=0,hum=.004):add(s.tr(k),note(inst,midi(m) if isinstance(m,str) else m,dur*s.b,1,rel,cents),s.at(bar,beat)+rng.normal()*hum,g*rng.uniform(.92,1.05),pan)
    def chord(s,k,inst,ns,bar,beat,dur,g=1,pan=0,up=False,sp=.011,cents=0,rel=.07):
        for i,m in enumerate(ns[::-1] if up else ns):add(s.tr(k),note(inst,midi(m),dur*s.b,1,rel,cents+rng.normal()*2),s.at(bar,beat)+i*sp+rng.normal()*.002,g*rng.uniform(.85,1.05)/len(ns)**.5,pan)
    def line(s,k,inst,bar,seq,g=1,pan=0,tr=0,leg=.95,rel=.09,cents=0):
        for b,m,d in seq:s.play(k,inst,midi(m)+tr,bar,b,d*leg,g,pan,rel,cents)
def P(x):return[(float(a),b,float(c)) for a,b,c in (y.split(':') for y in x.split())]

def backyard():
    s=Song(104,24,.22);CH={'A':['A2','E3','A3','C#4','E4'],'D':['D3','A3','D4','F#4'],'F':['F#2','C#3','F#3','A3','C#4'],'E':['E2','B2','E3','G#3','B3']}
    R={'A':'A1','D':'D2','F':'F#1','E':'E1'};HI={'A':['A3','C#4','E4'],'D':['A3','D4','F#4'],'F':['A3','C#4','F#4'],'E':['G#3','B3','E4']}
    prog=list('ADFE'*4)+list('DEAFDEAE')
    hook=[P('0:E5:.5 .5:A5:.5 1:C#6:1 2:B5:.5 2.5:A5:.5 3:F#5:1'),P('0:A5:.5 .5:B5:.5 1:A5:1 2:F#5:1 3:E5:.75'),P('0:E5:.5 .5:A5:.5 1:C#6:1 2:B5:.5 2.5:C#6:.5 3:E6:1'),P('0:B5:1.5 1.5:C#6:.5 2:B5:1.4'),
          P('0:E5:.5 .5:A5:.5 1:C#6:1 2:B5:.5 2.5:A5:.5 3:F#5:1'),P('0:A5:.5 .5:B5:.5 1:A5:1 2:F#5:1 3:E5:.75'),P('0:C#6:.5 .5:C#6:.5 1:B5:.5 1.5:A5:.5 2:F#5:1 3:A5:1'),P('0:B5:.5 .5:A5:.5 1:G#5:.5 1.5:E5:.5 2:B5:1.6')]
    brg=[P('0:F#4:.75 .75:A4:.75 1.5:D5:1 2.5:A4:.5 3:B4:1'),P('0:B4:.75 .75:G#4:.75 1.5:E4:1.5 3:G#4:.5 3.5:B4:.5'),P('0:C#5:.75 .75:B4:.75 1.5:A4:1 2.5:E4:.5 3:A4:1'),P('0:A4:.75 .75:F#4:.75 1.5:C#4:2'),
         P('0:F#4:.75 .75:A4:.75 1.5:D5:1 2.5:E5:.5 3:F#5:1'),P('0:E5:.75 .75:D5:.75 1.5:B4:1.5 3:G#4:.5 3.5:B4:.5'),P('0:C#5:.75 .75:E5:.75 1.5:A5:1 2.5:E5:.5 3:C#5:1'),P('0:B4:.75 .75:C#5:.75 1.5:B4:2')]
    for bar,c in enumerate(prog):
        sec=bar//8;v=CH[c]
        for bt,up,g,d in((0,0,1,.7),(.75,1,.55,.2),(1,0,.5,.18),(1.5,1,.8,.4),(2.25,1,.6,.2),(2.5,1,.8,.4),(3,0,.5,.2),(3.5,1,.75,.4)):s.chord('ac','acoustic_guitar_steel',v,bar,bt,d,g*.5,-.45,up)
        for bt in(1,3):s.chord('chop','electric_guitar_clean',HI[c],bar,bt,.16,.6,.5,sp=.004,rel=.04)
        s.chord('chop','electric_guitar_clean',HI[c],bar,2.5,.12,.35,.5,sp=.004,rel=.04)
        r=midi(R[c]);r+=12 if r<28 else 0
        for bt,o,d,g in((0,0,.7,1),(.75,0,.22,.6),(1.5,7,.4,.8),(2,0,.45,.95),(2.75,12,.22,.7),(3.25,7,.22,.65),(3.5,9 if c in'AD' else 10,.45,.75)):s.play('bass','electric_bass_finger',r+o,bar,bt,d,g,0,.05)
        for bt in((0,.75,2.5) if bar%2==0 else (0,1.75,2.5)):s.hit('kick',kk(),bar,bt,1 if bt==0 else .8)
        for bt in(1,3):
            s.hit('snare',one(SS)[:int(.2*SR)] if sec==0 else sn(),bar,bt,.8 if sec==0 else .75)
            if sec:s.hit('clap',clap(),bar,bt,.5,.2)
        for i in range(16):s.hit('hat',shaker([1,.35,.7,.4][i%4]),bar,i/4,.8,.35)
        for i in range(8):s.hit('hat',one(H)[:int(.09*SR)],bar,i/2,.34 if i%2 else .2,-.25)
        if bar in(8,16):s.hit('crash',one(CR)[:int(2.2*SR)],bar,0,.4,.3)
        if bar in(7,15,23):
            for q,bt in enumerate((3,3.25,3.5,3.75)):s.hit('tom',(one(TS) if q<2 else one(TL))[:int(.4*SR)],bar,bt,.5,-.3+q*.2)
        if sec==0:s.line('lead','electric_guitar_clean',bar,[(b,m,d) for b,m,d in hook[bar%8]],.5,.15,-12)
        if sec==1:s.line('wh','whistle',bar,hook[bar%8],.5,0,0,.9,.07,-15);s.line('lead','electric_guitar_clean',bar,hook[bar%8],.36,.2,-12)
        if sec==2:s.line('tw','electric_guitar_jazz',bar,brg[bar%8],.62,-.1);s.line('lead','electric_guitar_clean',bar,brg[bar%8],.4,.25,12)
    t=s.t;g=amp(t['chop'],1.6,150,4200,.55);ld=room(amp(t['lead'],1.7,140,4600,.6),1.3,.12,spring=True);tw=room(amp(t['tw'],2.6,110,4300,.6),1.4,.14,spring=True)
    dr=t['kick']*.8+t['snare']*.55+t['clap']*.5+t['hat']*.32+t['tom']*.5+t['crash']*.35
    m=comp(room(dr,.6,.09),.35,2.5)+wrapf(lambda x:bp(x,120,9000),t['ac'])*.75+g*.5+comp(np.tanh(1.5*wrapf(lambda x:bp(x,40,2400),t['bass'])),.25,3)*.62+ld*.95+tw*.85+room(wrapf(lambda x:bp(x,300,6500),t['wh']),1.5,.16)*.62
    return s,master(m,.15)

def power(m,o=1):
    r=midi(m);return[N[(r+k)%12]+str((r+k)//12-1) for k in((0,7,12) if o else(0,7))]
def smoko():
    s=Song(136,32);hook=[P('0:A4:.5 .5:C#5:.5 1:E5:.5 1.5:E5:1 2.5:F#5:.5 3:E5:1'),P('0:G5:.5 .5:F#5:.5 1:E5:1 2:C#5:.5 2.5:A4:1.2'),P('0:D5:.5 .5:F#5:.5 1:A5:.5 1.5:A5:1 2.5:B5:.5 3:A5:1'),P('0:G5:.5 .5:E5:.5 1:C#5:1 2:A4:1.4'),
      P('0:A4:.5 .5:C#5:.5 1:E5:.5 1.5:E5:1 2.5:F#5:.5 3:E5:1'),P('0:G5:.5 .5:F#5:.5 1:E5:1 2:C#5:.5 2.5:A4:1.2'),P('0:F#5:.5 .5:F#5:.5 1:E5:.5 1.5:D5:1 2.5:B4:.5 3:D5:1'),P('0:E5:1.5 1.5:D5:.5 2:B4:1 3:G#4:.5 3.5:B4:.5')]
    riff=[[(0,'A2',.45),(.75,'A2',.2),(1.5,'C3',.4),(2,'D3',.9),(3,'A2',.4),(3.5,'G2',.45)],[(0,'A2',.45),(.75,'A2',.2),(1.5,'G2',.4),(2,'A2',1.2)],[(0,'D3',.45),(.75,'D3',.2),(1.5,'F3',.4),(2,'G3',.9),(3,'D3',.4),(3.5,'C3',.45)],[(0,'A2',.45),(.75,'A2',.2),(1.5,'G2',.4),(2,'E2',.9),(3,'G2',.9)]]
    prog=['A','G','D','A','A','G','D','E'];RT={'A':'A2','G':'G2','D':'D3','E':'E2'}
    for bar in range(32):
        sec=['riff','hook','break','hook2'][bar//8];q=bar%8;c=prog[q]
        if sec=='riff' or(sec=='break' and q>=4):
            for b,m,d in riff[bar%4]:
                for k,p,ce in(('gL',-.8,-4),('gR',.8,5)):s.chord(k,'electric_guitar_clean',power(m),bar,b,d,1,p,sp=.004,cents=ce,rel=.04)
                bm=midi(m)-12;s.play('bass','electric_bass_pick',bm+(12 if bm<28 else 0),bar,b,d,1,0,.04)
        elif sec!='break':
            for i in range(8):
                r=c if not(q%4==1 and i>=4) else 'A';acc=i in(0,3,6)
                for k,p,ce in(('gL',-.8,-4),('gR',.8,5)):s.chord(k,'electric_guitar_clean' if acc else 'electric_guitar_muted',power(RT[r]),bar,i/2,.45 if acc else .2,1 if acc else .75,p,sp=.004,cents=ce if acc else 0,rel=.04)
                bm=midi(RT[r])-12;bm+=12 if bm<28 else 0;s.play('bass','electric_bass_pick',bm if i!=7 else bm+(2 if r!='E' else 5),bar,i/2,.42,1 if i%2==0 else .8,0,.04)
        else:
            for b,m,d in((0,'A2',.4),(1.5,'A2',.2),(2,'C3',.4),(3.5,'D3',.4)):bm=midi(m)-12;s.play('bass','electric_bass_pick',bm,bar,b,d,1,0,.05)
        # drums
        if sec=='break' and q<4:
            for b in(0,1,2,3):s.hit('kick',kk(),bar,b,.9);s.hit('tom',one(TL)[:int(.4*SR)],bar,b,.5)
            for b in((1,3) if q%2==0 else (1,1.5,3)):s.hit('clap',clap(),bar,b,1,.15);s.hit('clap',clap(),bar,b,.8,-.3)
        else:
            for b in((0,1.5,2) if bar%2==0 else (0,.5,2,2.5)):s.hit('kick',kk(),bar,b,1 if b in(0,2) else .8)
            for b in(1,3):
                s.hit('snare',sn(),bar,b,1)
                if sec!='riff' or q>=4:s.hit('clap',clap(),bar,b,.55,.2)
            for i in range(8):s.hit('hat',one(HO)[:int(.28*SR)] if sec!='riff' else one(H)[:int(.1*SR)],bar,i/2,.55 if i%2==0 else .38,.3)
        if q==0:s.hit('crash',one(CR)[:int(2.5*SR)],bar,0,.7,-.3)
        if q==7:
            for i in range(4 if sec!='break' else 8):b=(3 if sec!='break' else 2)+i/4;s.hit('snare',sn(),bar,b,.45+.08*i);s.hit('tom',one([TS,TM,TL,TL][i%4])[:int(.4*SR)],bar,b,.5,-.4+.25*(i%4))
        if sec in('hook','hook2'):
            s.line('lead','electric_guitar_clean',bar,hook[q],1,0,0,.97,.06);s.line('org','rock_organ',bar,hook[q],.5,.35,0,.95,.05)
            if sec=='hook2':s.line('lead2','electric_guitar_clean',bar,[(b,m,d) for b,m,d in hook[q]],.8,.4,-12,.97,.06)
        if sec=='riff' and q>=4 or sec=='break':
            for m in(['A4','E5']):s.play('org','rock_organ',m,bar,0,3.9,.16,-.3,.1)
    t=s.t;gt=amp(t['gL'],5.5,95,4200,.34)+amp(t['gR'],5,95,4400,.34);ld=room(amp(t['lead'],6,200,4300,.36,4)+amp(t['lead2'],5,180,4000,.2),1,.1)
    dr=t['kick']*.95+t['snare']*.95+t['clap']*.5+t['hat']*.62+t['tom']*.6+t['crash']*.7
    m=comp(room(dr,.5,.1),.4,3)+gt*.8+comp(np.tanh(2*wrapf(lambda x:bp(x,40,2600),t['bass'])),.25,3)*.5+ld*1.0+room(t['org'],.8,.1)*.3
    return s,master(m,.165)

def swoop():
    s=Song(164,40);mel=[P('0:E5:1.5 1.5:F#5:.5 2:G5:1 3:F#5:.5 3.5:E5:.5'),P('0:B4:3 3:D5:1'),P('0:E5:1.5 1.5:D5:.5 2:C5:1 3:B4:.5 3.5:G4:.5'),P('0:A4:3 3:B4:1'),P('0:E5:1.5 1.5:F#5:.5 2:G5:1 3:A5:1'),P('0:B5:3 3:A5:.5 3.5:G5:.5'),P('0:G5:1 1:E5:1 2:C5:1 3:E5:1'),P('0:D#5:2 2:F#5:1 3:B4:1')]
    brg=[P('0:D5:1 1:G5:1 2:B5:1.5 3.5:A5:.5'),P('0:A5:1.5 1.5:F#5:.5 2:D5:2'),P('0:E5:1 1:G5:1 2:B5:1.5 3.5:A5:.5'),P('0:G5:2 2:E5:2'),P('0:D5:1 1:G5:1 2:B5:1.5 3.5:A5:.5'),P('0:A5:1.5 1.5:F#5:.5 2:D5:2'),P('0:F#5:1 1:D#5:1 2:B4:1 3:D#5:1'),P('0:F#5:2 2:A5:1 3:B5:1')]
    CH={'Em':['E3','B3','E4','G4','B4'],'C':['C3','G3','C4','E4','G4'],'D':['D3','A3','D4','F#4','A4'],'B':['B2','F#3','B3','D#4','A4'],'G':['G2','D3','G3','B3','D4']};R={'Em':'E2','C':'C2','D':'D2','B':'B1','G':'G1'}
    pm=['Em','Em','C','D','Em','Em','C','B'];pb=['G','D','Em','C','G','D','B','B']
    for bar in range(40):
        sec=['intro','mel','mel2','br','mel2'][bar//8];q=bar%8;c=(pb if sec=='br' else pm)[q] if sec!='intro' else ('Em' if q%4<2 else ('G' if q%4==2 else 'D'))
        if sec=='intro':
            for i,m in enumerate(['E3','E3','G3','E3','A3','E3','B3','A3'] if q%4<2 else ['G3','G3','B3','G3','D4','G3','B3','A3'] if q%4==2 else ['D3','D3','F#3','D3','A3','D3','B3','D#3']):
                s.play('lead','electric_guitar_clean',midi(m)+0,bar,i/2,.45,1,0,.05);s.play('lead','electric_guitar_jazz',midi(m)+12,bar,i/2,.4,.35,.2,.05)
        for i in range(8):
            if sec=='br':
                if i in(0,3,6):s.chord('rh','electric_guitar_clean',CH[c],bar,i/2,.6,.8,.5,sp=.007)
            else:s.chord('rh','electric_guitar_muted' if i%2==0 else 'electric_guitar_clean',CH[c][1:],bar,i/2,.2,.65 if i%2==0 else .5,.5,up=i%2==1,sp=.004,rel=.04)
            bm=midi(R[c]);bm+=12 if bm<28 else 0;o=[0,0,7,0,12,0,7,5][i] if sec!='br' else [0,0,0,7,0,0,12,7][i];s.play('bass','electric_bass_pick',bm+o,bar,i/2,.42,1 if i%2==0 else .8,0,.04)
        if sec!='intro':
            for b,m,d in(brg if sec=='br' else mel)[q]:
                k=int(d*4) if sec=='mel2' and d>=1.5 else 1   # tremolo picking on the long notes
                for j in range(k):s.play('lead','electric_guitar_clean',m,bar,b+j*d/k,d/k*.98,1 if k==1 else .72+.12*(j%2==0)+.1*j/k,0,.05,hum=.002)
                if sec=='mel2' or sec=='br':s.play('harm','electric_guitar_jazz',midi(m)-12,bar,b,d*.95,.7,-.35,.05)
        for b in((0,1,2,3) if sec=='intro' else (0,2,2.5)):s.hit('kick',kk(),bar,b,.95)
        if sec!='intro' or q>=4:
            for b in(1,1.5,3) if sec!='br' else (1,3):s.hit('snare',sn(),bar,b,.95 if b!=1.5 else .65)
        if sec=='intro':
            for i in range(8):s.hit('tom',one(TL)[:int(.35*SR)],bar,i/2,.7 if i in(0,3,6) else .4,.15)
        for i in range(8):s.hit('hat',one(RD)[:int(.5*SR)] if sec in('mel2','br') else one(H)[:int(.09*SR)],bar,i/2,.42 if i%2==0 else .28,.35)
        if sec=='br':
            for b in(1,3):s.hit('clap',clap(),bar,b,.8,-.2)
        if q==0 and bar:s.hit('crash',one(CR)[:int(2.4*SR)],bar,0,.65,-.3)
        if q==7:
            for i in range(8):s.hit('snare',sn(),bar,2+i/4,.35+.07*i)
    t=s.t;ld=room(amp(t['lead'],2.2,130,5200,.6,3.5),1.9,.26,spring=True);rh=room(amp(t['rh'],1.7,170,4500,.55),1.2,.14,spring=True)
    dr=t['kick']*.8+t['snare']*.95+t['clap']*.45+t['hat']*.7+t['tom']*.65+t['crash']*.7
    m=comp(room(dr,.7,.13),.4,3)+rh*.5+comp(np.tanh(1.6*wrapf(lambda x:bp(x,40,2600),t['bass'])),.25,3)*.5+ld*1.15+amp(t['harm'],2.4,120,3600,.3)*.6
    return s,master(m,.16)
if __name__=='__main__':
    for n in sys.argv[1:] or['backyard','smoko','swoop']:
        s,m=globals()[n]();wav(f'{n}.wav',m);print(n,s.n/SR,'peak',np.abs(m).max(),{k:round(float(np.sqrt((v**2).mean())),3) for k,v in s.t.items()})
