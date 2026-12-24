from PIL import Image
import glob,numpy as np,json
B={k:glob.glob(f'/tmp/claude-tool-results/*/*{k}*')[0] for k in ['lbf4t4','6dl1h0','9shqeo','sviv6c','6lwdtv','pvcwgx','c77kdr','33m6y7']}
P=[('lbf4t4','6dl1h0'),('9shqeo','sviv6c'),('6lwdtv','pvcwgx'),('c77kdr','33m6y7')]
T=json.load(open('out/titles.json')); tiles={}
for p,(l,r) in enumerate(P):
    L=Image.open(B[l]).convert('RGB'); R=Image.open(B[r]).convert('RGB')
    for i in range(450):
        n=p*450+i
        if n>=1728: break
        c,q=i%30,i//30; im=(L if c<15 else R).crop(((c%15)*64,q*64,(c%15)*64+64,q*64+64)); tiles[n]=im
import os; os.makedirs('tiles',exist_ok=True)
tr=[];
for n,im in tiles.items():
    a=np.asarray(im).astype(int); d=(np.abs(a-34).max(-1)<=2).mean()
    if d>.1: tr.append(n)
    im.save(f'tiles/{n}.png')
fails=[136,383,630,774,798,1023,1425,1402,1432]
print([ (f,T[f]) for f in fails]); print(len(tr)); print(','.join(map(str,sorted(set(tr+fails)))))
