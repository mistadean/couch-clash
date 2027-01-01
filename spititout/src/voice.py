# Makes the host's voice clips in ../voice from bank.js. Free and offline. Needs: pip install kokoro-onnx soundfile, ffmpeg,
# and kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (folder given as the first argument).
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
here=os.path.dirname(os.path.abspath(__file__));m=sys.argv[1]
js=open(here+'/bank.js').read()+';console.log(JSON.stringify([BOARDS,LINES,HARD,PICS]))'
B,L,H,P=json.loads(subprocess.check_output(['node','-e',js]))
him=[q['q'] for b in [x['cats'] for x in B]+H+[P] for i,c in enumerate(b) for r,q in enumerate(c['qs']) if (i+r)%2==0]+list(L.values())
HER=[q['q'] for b in [x['cats'] for x in B]+H for i,c in enumerate(b) for r,q in enumerate(c['qs']) if (i+r)%2]+list(L.values())+[b['final']['q'] for b in B]
# a picture category always sits in the last column (3), so its rows flip over
pic=[(q['q'],(3+r)%2) for c in P for r,q in enumerate(c['qs'])];him=[t for t in him if t not in dict(pic)]+[t for t,f in pic if not f];HER+=[t for t,f in pic if f]
def name(t): # must match clipName in shared.js
    d='0123456789abcdefghijklmnopqrstuvwxyz';h,g=5381,52711;u=t.encode('utf-16-le')
    for i in range(0,len(u),2):
        c=u[i]|u[i+1]<<8;h=((h*33&0xffffffff)^c)&0xffffffff;g=(g*31+c)&0xffffffff
    def b36(n):
        o=''
        while n: n,r=divmod(n,36);o=d[r]+o
        return o or '0'
    return b36(h)+b36(g)
clips={**{name(t):(t,'bm_george') for t in him},**{'f'+name(t):(t,'bf_emma') for t in HER}}
keep={n+'.mp3' for n in clips}
for f in os.listdir(here+'/../voice'):
    if f not in keep: os.remove(here+'/../voice/'+f)
say={n:c for n,c in clips.items() if not os.path.exists(f'{here}/../voice/{n}.mp3')} # only new or reworded ones
k=Kokoro(m+'/kokoro-v1.0.onnx',m+'/voices-v1.0.bin')
for n,(t,who) in say.items():
    a,sr=k.create(t,voice=who,speed=1.05,lang='en-gb');sf.write('/tmp/v.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','48k',f'{here}/../voice/{n}.mp3'],check=True)
