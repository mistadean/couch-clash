import numpy as np,subprocess,glob,os,functools
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=44100;rng=np.random.default_rng(7)
@functools.lru_cache(None)
def load(p,mono=True):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).astype(np.float64)
    if not len(a):return a
    k=np.argmax(np.abs(a)>np.abs(a).max()*.06);return a[max(0,k-60):]
N=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];AL={'C#':'Db','D#':'Eb','F#':'Gb','G#':'Ab','A#':'Bb'}
def midi(s):
    n,o=s[:-1],int(s[-1]);return N.index(AL.get(n,n))+12*(o+1)
def name(m):return N[m%12]+str(m//12-1)
def rate(a,r):
    x=np.arange(0,len(a)-1,r);return np.interp(x,np.arange(len(a)),a)
def note(inst,m,dur,vel=1,rel=.09,cents=0):
    src=77 if inst=='electric_guitar_clean' and 70<=m<=76 else m   # those seven samples ring an octave and a fifth high
    if src!=m:cents+=100*(m-src)
    a=load(f'fr/{inst}/{name(src)}.mp3');a=rate(a,2**(cents/1200)) if cents else a
    n=int((dur+rel)*SR);a=a[:n].copy();r=int(rel*SR)
    if len(a)>=n and r:a[-r:]*=np.linspace(1,0,r)**1.5
    a[-200:]*=np.linspace(1,0,200);return a/ (np.abs(a).max()+1e-9)*vel
def add(b,a,t,g=1,pan=0):
    i=int(t*SR);L=b.shape[1];l=g*np.cos((pan+1)*np.pi/4)*1.414;r=g*np.sin((pan+1)*np.pi/4)*1.414
    while i<0:i+=L
    i%=L;n=min(len(a),L);j=min(n,L-i);b[0,i:i+j]+=a[:j]*l;b[1,i:i+j]+=a[:j]*r   # tails wrap round, so the loop has no seam
    if j<n:b[0,:n-j]+=a[j:n]*l;b[1,:n-j]+=a[j:n]*r
def wrapf(f,b,pad=SR):
    pad=min(pad,b.shape[1])
    x=np.concatenate([b[:,-pad:],b],1);return f(x)[:,pad:]
def bp(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
def peak(x,f,q,db):
    A=10**(db/40);w=2*np.pi*f/SR;al=np.sin(w)/2/q;b=np.array([1+al*A,-2*np.cos(w),1-al*A]);a=np.array([1+al/A,-2*np.cos(w),1-al/A]);return sosfilt(np.array([[*b/a[0],1,*a[1:]/a[0]]]),x)
def amp(b,drive,lo=95,hi=4300,out=.5,mid=3):
    def f(x):
        x=bp(x,lo,None);y=resample_poly(x,2,1,axis=1);y=np.tanh(drive*y+.12)-np.tanh(.12);y=resample_poly(y,1,2,axis=1);y=peak(y,2300,.8,mid-5);y=peak(y,180,.8,2);y=peak(y,3600,1.2,1.5);return bp(y,70,hi*1.35,2)*out
    return wrapf(f,b)
def room(b,t=1.1,wet=.2,lo=250,hi=6000,pre=.012,spring=False,seed=3):
    r=np.random.default_rng(seed);n=int(t*1.4*SR);e=10**(-3*np.arange(n)/SR/t);ir=bp(r.normal(size=(2,n))*e,lo,hi)
    if spring: # chirpy echoes of a spring tank
        for k in range(1,7):
            m=int(.05*SR);c=np.sin(2*np.pi*np.cumsum(np.geomspace(3500,300,m))/SR)*np.hanning(m)*3*.72**k
            for ch in(0,1):
                i=int((.037+.003*ch)*k*SR);ir[ch,i:i+m]+=c
    ir/=np.sqrt((ir**2).sum(1)).mean();ir=np.concatenate([np.zeros((2,int(pre*SR))),ir],1);p=min(b.shape[1],ir.shape[1])
    x=np.concatenate([b[:,-p:],b],1);return b+wet*np.stack([fftconvolve(x[c],ir[c])[p:p+b.shape[1]] for c in(0,1)])
def comp(b,thr=.25,ratio=3,att=.005,rel=.12):
    k=int(.004*SR);x=np.abs(b).max(0);n=len(x)//k+1;p=np.pad(x,(0,n*k-len(x))).reshape(n,k).max(1);e=np.zeros(n);v=p.mean();ca,cr=np.exp(-.004/att),np.exp(-.004/rel)
    for rep in(0,1):
        for i in range(n):
            c=ca if p[i]>v else cr;v=c*v+(1-c)*p[i];e[i]=v
    g=np.where(e>thr,(e/thr)**(1/ratio-1),1);return b*np.interp(np.arange(b.shape[1]),np.arange(n)*k+k/2,g)
def master(b,rms=.16):
    b=wrapf(lambda x:peak(peak(peak(bp(x,32),2000,.7,-3.5),95,.8,2.5),9500,.5,6),b);b=comp(b,.3,2.2,.01,.18);b*=rms/np.sqrt((b**2).mean());return np.tanh(b*1.05)*.93
def wav(p,b):
    import wave;b=np.atleast_2d(b);d=(np.clip(b,-1,1)*32767).astype('<i2').T.tobytes();w=wave.open(p,'wb');w.setnchannels(b.shape[0]);w.setsampwidth(2);w.setframerate(SR);w.writeframes(d);w.close()
