# Makes the host's voice clips in ../voice from bank.js. Free and offline. Needs: pip install kokoro-onnx soundfile, ffmpeg,
# and kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (folder given as the first argument).
import json,os,subprocess,sys,soundfile as sf
from kokoro_onnx import Kokoro
here=os.path.dirname(os.path.abspath(__file__));m=sys.argv[1]
js=open(here+'/bank.js').read()+';console.log(JSON.stringify([BOARDS,LINES]))'
B,L=json.loads(subprocess.check_output(['node','-e',js]))
say={f'b{n}q{c}{r}':q['q'] for n,b in enumerate(B) for c,k in enumerate(b['cats']) for r,q in enumerate(k['qs'])};say.update({f'b{n}final':b['final']['q'] for n,b in enumerate(B)});say.update(L)
k=Kokoro(m+'/kokoro-v1.0.onnx',m+'/voices-v1.0.bin')
for n,t in say.items():
    a,sr=k.create(t,voice='bm_george',speed=1.05,lang='en-gb');sf.write('/tmp/v.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','48k',f'{here}/../voice/{n}.mp3'],check=True)
