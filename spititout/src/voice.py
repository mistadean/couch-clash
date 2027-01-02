# Records every narrator's clips into ../voice/<narrator>/ from bank.js and narrators.js. Free and offline. Only records what is missing, and deletes what is no longer used.
# python voice.py <folder with the models>            records, newest questions first
# python voice.py <folder> list                       only writes missing.js, so the game never deals a question its narrator has not recorded
# Needs: pip install kokoro-onnx soundfile sherpa-onnx, ffmpeg, kokoro-v1.0.onnx + voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx)
# vits-piper-en_GB-vctk-medium and sherpa-onnx-supertonic-3-tts-int8-2026-05-11 (github.com/k2-fsa/sherpa-onnx, tts-models release), unpacked, all in that folder
import json,os,subprocess,sys
here=os.path.dirname(os.path.abspath(__file__));m=sys.argv[1]
js=open(here+'/bank.js').read()+open(here+'/narrators.js').read()+''';const C=l=>l.reduce((a,c)=>a.concat(c.qs.map(q=>q.q)),[]),F=b=>b.reduce((a,x)=>a.concat(x),[]);
console.log(JSON.stringify({q:C(MORE1.concat(MORE2)).concat(ENDS.map(f=>f.q),C(PICS),C(F(HARD).reverse()),C(F(BOARDS.map(b=>b.cats)).reverse()),BOARDS.map(b=>b.final.q)),says:SAYS}))'''
D=json.loads(subprocess.check_output(['node','-'],input=js.encode()))
def name(t): # must match clipName in shared.js
    d='0123456789abcdefghijklmnopqrstuvwxyz';h,g=5381,52711;u=t.encode('utf-16-le')
    for i in range(0,len(u),2):
        c=u[i]|u[i+1]<<8;h=((h*33&0xffffffff)^c)&0xffffffff;g=(g*31+c)&0xffffffff
    def b36(n):
        o=''
        while n: n,r=divmod(n,36);o=d[r]+o
        return o or '0'
    return b36(h)+b36(g)
path=lambda n,t:f'{here}/../voice/{n}/{name(t)}.mp3'
def cid(t):
    h=5381;u=t.encode('utf-16-le')
    for i in range(0,len(u),2):h=((h*33&0xffffffff)^(u[i]|u[i+1]<<8))&0xffffffff
    n=h%60466176;o=''
    while n:n,r=divmod(n,36);o='0123456789abcdefghijklmnopqrstuvwxyz'[r]+o
    return ('0000'+o)[-5:]
def missing():
    open(here+'/missing.js','w').write('/* Made by voice.py: questions each narrator has not recorded yet */\nconst MISSING='+json.dumps({n:''.join(cid(t) for t in D['q'] if not os.path.exists(path(n,t))) for n in D['says']})+';\n')
if 'list' in sys.argv:missing();sys.exit()
import numpy as np,soundfile as sf,sherpa_onnx as so
from kokoro_onnx import Kokoro
up=lambda r:f'asetrate={int(44100*r)},aresample=44100,atempo={1/r:.3f},'
# supertonic: speaker, language (Greek mode gives the accent), speed, effect. kokoro: voice, speed, effect
V={'yiayia':(1,'el',.98,up(.92)+'vibrato=f=5.5:d=0.1,'),'mitso':(6,'el',1.02,''),'coco':(0,'en',1.05,''),'rex':(5,'en',1.05,''),
'dazza':(25,.8),'barnacle':('bm_lewis',1.0,'acompressor=threshold=-20dB:ratio=6:makeup=6,asoftclip=type=tanh:threshold=0.5,bass=g=4:f=140,'),'blaze':('bm_fable',1.22,'acompressor=threshold=-22dB:ratio=8:makeup=8,asoftclip=type=atan:threshold=0.6,')}
d=m+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'/duration_predictor.int8.onnx',text_encoder=d+'/text_encoder.int8.onnx',vector_estimator=d+'/vector_estimator.int8.onnx',vocoder=d+'/vocoder.int8.onnx',tts_json=d+'/tts.json',unicode_indexer=d+'/unicode_indexer.bin',voice_style=d+'/voice.bin'),num_threads=2)))
K=Kokoro(m+'/kokoro-v1.0.onnx',m+'/voices-v1.0.bin')
def pirate(x): # the West Country 'arrr' accent: rolls every r and turns I into oi
    p=K.tokenizer.phonemize(x.replace('Arrr','Ar'),'en-us')
    for a,b in [('aɪ','ɔ1'),('ɑːɹ','ɑːɹɹ'),('1','ɪ')]:p=p.replace(a,b)
    return p
# Dazza is a real Australian accent: speaker p374 of the VCTK corpus (CC BY 4.0, University of Edinburgh), through a Piper voice
import re,unicodedata,onnxruntime,phonemizer
OZ=m+'/vits-piper-en_GB-vctk-medium/en_GB-vctk-medium.onnx';OC=json.load(open(OZ+'.json'))['phoneme_id_map'];ON=onnxruntime.InferenceSession(OZ)
def outback(t,sid,speed):
    ph=''
    for q in re.split(r'([.!?,;:]+)',t):
        if re.fullmatch(r'[.!?,;:]+',q):ph+=q[-1]+' '
        elif q.strip():ph+=phonemizer.phonemize(q,language='en-gb-x-rp',backend='espeak',with_stress=True,strip=True)
    ids=[1,0]
    for ch in unicodedata.normalize('NFD',ph.strip()):
        if ch in OC:ids+=OC[ch]+[0]
    return ON.run(None,{'input':np.array([ids+[2]],'int64'),'input_lengths':np.array([len(ids)+1],'int64'),'scales':np.array([.5,1/speed,.5],'float32'),'sid':np.array([sid],'int64')})[0].squeeze()
def speak(n,t):
    v=V[n]
    if len(v)==2:return outback(t,*v),22050,'acompressor=threshold=-22dB:ratio=3:makeup=4,'
    if len(v)==3:
        a,sr=K.create(pirate(t) if n=='barnacle' else t,voice=v[0],speed=v[1],lang='en-gb',is_phonemes=n=='barnacle');return a.astype('float32'),sr,v[2]
    for go in range(3): # now and then it drops a word or rambles: try again if the length makes no sense
        g=so.GenerationConfig();g.sid=v[0];g.speed=v[2];g.num_steps=8;g.extra={'lang':v[1]};r=T.generate(t,g);a=np.array(r.samples,'float32');s=len(a)/r.sample_rate
        if .028*len(t)+.25<s<.13*len(t)+1.8:break
    else:print('odd length',n,round(s,1),t,flush=True)
    return a,r.sample_rate,v[3]
keep=set();jobs=[]
for n,s in D['says'].items():
    os.makedirs(f'{here}/../voice/{n}',exist_ok=True);l=[t for k in s.values() for v in k for t in v];keep|={path(n,t) for t in l+D['q']};jobs.append([(n,t) for t in dict.fromkeys(l+D['q'])])
for n in D['says']:
    for f in os.listdir(f'{here}/../voice/{n}'):
        p=f'{here}/../voice/{n}/{f}'
        if p not in keep:os.remove(p)
turn=[x[i] for i in range(max(map(len,jobs))) for x in jobs if i<len(x)]
for n,t in turn:
    p=path(n,t)
    if os.path.exists(p):continue
    a,sr,fx=speak(n,t);sf.write(f'/tmp/v{os.getpid()}.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/v{os.getpid()}.wav','-af',fx+'loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','40k',p+'.part.mp3'],check=True);os.replace(p+'.part.mp3',p)
missing();print('done')
