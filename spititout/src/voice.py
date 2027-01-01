# Makes the host's voice clips in ../voice from bank.js. Free and offline. Needs: pip install kokoro-onnx soundfile, ffmpeg,
# and kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (folder given as the first argument).
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
here=os.path.dirname(os.path.abspath(__file__));m=sys.argv[1]
js=open(here+'/bank.js').read()+';const F=(b,p)=>b.reduce((l,c)=>l.concat(c.map((x,i)=>[x,p==null?i%2:p])),[]);console.log(JSON.stringify({cats:F(BOARDS.map(b=>b.cats).concat(HARD,[MORE1,MORE2])).concat(F([PICS],1)),ends:BOARDS.map(b=>b.final).concat(ENDS),lines:LINES,silly:SILLY}))'
D=json.loads(subprocess.check_output(['node','-e',js]))
# the two hosts swap row by row. She reads every final, and both read all the lines
him=[q['q'] for c,p in D['cats'] for r,q in enumerate(c['qs']) if (p+r)%2==0]+list(D['lines'].values())
HER=[q['q'] for c,p in D['cats'] for r,q in enumerate(c['qs']) if (p+r)%2]+list(D['lines'].values())+[q['q'] for q in D['ends']]
up=lambda r:f'asetrate={int(24000*r)},aresample=24000,atempo={1/r:.3f},'
FX={'helium':up(1.55),'tiny':up(1.3)+'atempo=1.2,','giant':up(.72)+'aecho=0.8:0.6:70:0.3,','sleepy':'atempo=0.72,'+up(.92)}
silly={D['lines'][k]:FX[v] for k,v in D['silly'].items()}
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
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af',silly.get(t,'')+'loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','48k',f'{here}/../voice/{n}.mp3'],check=True)
