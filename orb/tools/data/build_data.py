import re,json,numpy as np,struct,sys
from scipy.spatial import SphericalVoronoi
rng=np.random.default_rng(7)
txt=open('topics_a.txt').read()+'\n'+open('topics_b.txt').read()
G=[]
for l in txt.split('\n'):
    l=l.strip()
    if not l: continue
    if l.startswith('## '): n,h=l[3:].split('|',1); G[-1]['s'].append({'n':n.strip(),'h':h.strip(),'t':[]})
    elif l.startswith('# '): n,c,d=[x.strip() for x in l[2:].split('|')]; G.append({'n':n,'c':c,'d':d,'s':[]})
    else:
        for x in l.split(';'):
            x=x.strip(); toy=''
            if '!' in x and not x.startswith('Wow!') : x,toy=x.split('!',1)
            m=re.match(r'^(.*?)(?:@(-?\d+))?$',x); b=m.group(1).strip(); y=int(m.group(2)) if m.group(2) else None
            n,ti=(b.split('=',1) if '=' in b and not b.startswith('E = mc²=') else (b,b))
            if b.startswith('E = mc²='): n,ti='E = mc²',b[len('E = mc²='):]
            G[-1]['s'][-1]['t'].append((n,ti,y,toy))
# ---- where the 12 groups sit: icosahedron vertices
ph=(1+5**.5)/2
V=np.array([(0,1,ph),(0,-1,ph),(0,1,-ph),(0,-1,-ph),(1,ph,0),(-1,ph,0),(1,-ph,0),(-1,-ph,0),(ph,0,1),(-ph,0,1),(ph,0,-1),(-ph,0,-1)],float); V/=np.linalg.norm(V[0])
# turn so one vertex is straight up
def rot(a,b):
    v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
V=V@rot(V[0],np.array([0,1,0.])).T
up=[i for i in range(12) if V[i,1]>.9][0]; dn=[i for i in range(12) if V[i,1]<-.9][0]
ur=sorted([i for i in range(12) if .1<V[i,1]<.9],key=lambda i:np.arctan2(V[i,0],V[i,2])); lr=sorted([i for i in range(12) if -.9<V[i,1]<-.1],key=lambda i:np.arctan2(V[i,0],V[i,2]))
# 0 Universe 1 Earth 2 Life 3 Body 4 Mind 5 Society 6 Past 7 Belief 8 Art 9 Rules 10 Inventions 11 Everyday
place={0:up,11:dn}
for g,i in zip([9,1,2,3,10],ur): place[g]=i
for g,i in zip([6,5,4,8,7],lr): place[g]=i
GC=np.array([V[place[g]] for g in range(12)])
M=1728*70; i=np.arange(M)+.5; phi=np.arccos(1-2*i/M); th=np.pi*(1+5**.5)*i
P=np.c_[np.cos(th)*np.sin(phi),np.cos(phi),np.sin(th)*np.sin(phi)]
own=np.argmax(P@GC.T,1)
def balanced(X,k,it=140,seed=0):
    r=np.random.default_rng(seed); c=[X[r.integers(len(X))]]
    for _ in range(k-1):
        d=np.min(((X[:,None]-np.array(c)[None])**2).sum(-1),1); c.append(X[r.choice(len(X),p=d/d.sum())])
    c=np.array(c); w=np.zeros(k); T=len(X)/k; s=((X-X.mean(0))**2).sum(-1).mean()/k
    for t in range(it):
        D=((X[:,None]-c[None])**2).sum(-1)-w[None]; a=D.argmin(1); n=np.bincount(a,minlength=k)
        for j in range(k):
            if n[j]: c[j]=.5*c[j]+.5*X[a==j].mean(0)
        c/=np.linalg.norm(c,axis=1,keepdims=True); w+=s*.35*np.clip((T-n)/T,-1,1)*(1 if t<100 else .5)
    return a,c
tile=np.zeros((1728,3)); sub=np.zeros((144,3)); tg=[]
for g in range(12):
    X=P[own==g]; a,c=balanced(X,12,seed=g)
    # put subgroups in reading order round the face: middle first
    e=np.cross([0,1,0] if abs(GC[g,1])<.9 else [0,0,1],GC[g]); e/=np.linalg.norm(e); f=np.cross(GC[g],e)
    order=sorted(range(12),key=lambda j:(-(round((c[j]@f)*4)),c[j]@e))
    for q,j in enumerate(order):
        Y=X[a==j]; b,d=balanced(Y,12,seed=100+g*12+q); m=Y.mean(0); sub[g*12+q]=m/np.linalg.norm(m)
        o2=sorted(range(12),key=lambda j:(-(d[j]@sub[g*12+q])))
        for r,z in enumerate(o2): tile[(g*12+q)*12+r]=d[z]
S0=tile.copy()
for _ in range(3):
    sv=SphericalVoronoi(tile,1.0,threshold=1e-9); sv.sort_vertices_of_regions()
    nt=np.array([sv.vertices[r].mean(0) for r in sv.regions]); nt/=np.linalg.norm(nt,axis=1,keepdims=True); tile=.5*tile+.5*nt; tile/=np.linalg.norm(tile,axis=1,keepdims=True)
sv=SphericalVoronoi(tile,1.0,threshold=1e-9); sv.sort_vertices_of_regions()
edge={}
for t,r in enumerate(sv.regions):
    for a,b in zip(r,r[1:]+r[:1]): edge.setdefault((min(a,b),max(a,b)),[]).append(t)
polys=[];gapin,gapsub,gapgrp=.0032,.0088,.021
for t,r in enumerate(sv.regions):
    c=tile[t]; e=np.cross([0,1,0] if abs(c[1])<.9 else [1,0,0],c); e/=np.linalg.norm(e); f=np.cross(c,e)
    def pr(v): k=v@c; return np.array([v@e/k,v@f/k])
    pts=[pr(sv.vertices[q]) for q in r]; 
    ar=sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(pts,pts[1:]+pts[:1])); 
    if ar<0: pts=pts[::-1]; r=r[::-1]
    poly=[np.array(q) for q in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    for n in range(len(r)):
        a,b=pts[n],pts[(n+1)%len(r)]; key=(min(r[n],r[(n+1)%len(r)]),max(r[n],r[(n+1)%len(r)])); o=[x for x in edge[key] if x!=t][0]
        gp=gapgrp if o//144!=t//144 else gapsub if o//12!=t//12 else gapin
        d=b-a; L=np.linalg.norm(d)
        if L<1e-6: continue
        nn=np.array([-d[1],d[0]])/L; off=nn@a+gp/2
        out=[]
        for u,v in zip(poly,poly[1:]+poly[:1]):
            su,sv_=nn@u-off,nn@v-off
            if su>=0: out.append(u)
            if su*sv_<0: out.append(u+(v-u)*su/(su-sv_))
        poly=out
    # drop tiny edges
    q=[]
    for x in poly:
        if not q or np.linalg.norm(x-q[-1])>.004: q.append(x)
    if np.linalg.norm(q[0]-q[-1])<.004: q.pop()
    W=[c+e*x[0]+f*x[1] for x in q]; polys.append(np.array([w/np.linalg.norm(w) for w in W]))
sz=[len(p) for p in polys]; print('sides',np.bincount(sz),'verts',sum(sz))
rad=[np.arccos(np.clip(p@tile[t],-1,1)).max() for t,p in enumerate(polys)]; print('tile radius deg',np.degrees([min(rad),np.mean(rad),max(rad)]))
buf=bytearray(); buf+=struct.pack('<I',1728)
buf+=np.array(sz,np.uint8).tobytes(); 
while len(buf)%2: buf+=b'\0'
buf+=np.round(tile*32000).astype('<i2').tobytes(); buf+=np.round(np.vstack(polys)*32000).astype('<i2').tobytes()
open('../out/geo.bin','wb').write(buf)
names={}
for gi,g in enumerate(G):
    for si,s in enumerate(g['s']):
        for ti,t in enumerate(s['t']): names[t[0]]=gi*144+si*12+ti
al={'Black box':'Black box'}
TH=[]
for l in open('threads.txt'):
    if l.strip(): a,b,c=l.strip().split('|'); TH.append([names[a],names[b],c])
D={'g':[[g['n'],g['c'],g['d'],[[s['n'],s['h'],[[t[0]]+([t[1]] if t[1]!=t[0] or t[2] is not None or t[3] else [])+([t[2] if t[2] is not None else 0] if t[2] is not None or t[3] else [])+([t[3]] if t[3] else []) for t in s['t']]] for s in g['s']]] for g in G],'th':TH,'gc':np.round(GC,4).tolist(),'sc':np.round(sub,4).tolist()}
json.dump(D,open('../out/data.json','w'),ensure_ascii=False,separators=(',',':'))
import os; print('geo',os.path.getsize('../out/geo.bin'),'data',os.path.getsize('../out/data.json')); print(D['g'][0][3][1][2][:3],D['g'][10][3][7][2][:3])
json.dump([t[1] for g in G for s in g['s'] for t in s['t']],open('../out/titles.json','w'),ensure_ascii=False)
# ---- small orbs for going inside a topic: 32 tiles and 12 tiles
def small(C,name,gap):
    sv=SphericalVoronoi(C,1.0,threshold=1e-9); sv.sort_vertices_of_regions(); P2=[]
    for t,r in enumerate(sv.regions):
        c=C[t]; e=np.cross([0,1,0] if abs(c[1])<.9 else [1,0,0],c); e/=np.linalg.norm(e); f=np.cross(c,e)
        pts=[np.array([sv.vertices[q]@e/(sv.vertices[q]@c),sv.vertices[q]@f/(sv.vertices[q]@c)]) for q in r]
        ar=sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(pts,pts[1:]+pts[:1]))
        if ar<0: pts=pts[::-1]
        # subdivide the edges so the big tiles stay round
        k=[];m=1-gap/min(np.linalg.norm((a+b)/2) for a,b in zip(pts,pts[1:]+pts[:1]))
        for a,b in zip(pts,pts[1:]+pts[:1]):
            for s in range(4): k.append((a+(b-a)*s/4)*m)
        W=[c+e*x[0]+f*x[1] for x in k]; P2.append(np.array([w/np.linalg.norm(w) for w in W]))
    s=[len(p) for p in P2]; b=bytearray(struct.pack('<I',len(C)))+np.array(s,np.uint8).tobytes()
    while len(b)%2: b+=b'\0'
    b+=np.round(C*32000).astype('<i2').tobytes()+np.round(np.vstack(P2)*32000).astype('<i2').tobytes(); open('../out/'+name,'wb').write(b); print(name,len(b))
from itertools import combinations
fc=[]
for a,b,c in combinations(range(12),3):
    if V[a]@V[b]>.4 and V[b]@V[c]>.4 and V[a]@V[c]>.4: x=V[a]+V[b]+V[c]; fc.append(x/np.linalg.norm(x))
C32=np.vstack([V,np.array(fc)]); 
R0=rot(np.array([0,1,0.]),np.array([.35,.9,.25])/np.linalg.norm([.35,.9,.25])); C32=C32@R0.T
# even up hexagon and pentagon sizes a little
for _ in range(30):
    sv=SphericalVoronoi(C32,1.0,threshold=1e-9); sv.sort_vertices_of_regions(); ce=np.array([sv.vertices[r].mean(0) for r in sv.regions]); ce/=np.linalg.norm(ce,axis=1,keepdims=True); C32=ce
C32=C32[np.argsort(-C32[:,2])]; small(C32,'geo32.bin',.022); C12=V@R0.T; C12=C12[np.argsort(-C12[:,2])]; small(C12,'geo12.bin',.03)
CL='1 2 3 6 8 c e f i k l m q w x y z 10 12 16 1d 1g 1h 1j 1m 1t 1z 25 2a 2b 2c 2d 2e 2f 2g 2i 2l 2o 2q 2r 2s 2t 2u 2v 2w 2x 2z 31 32 34 37 3h 3t 44 46 4c 4d 4e 4f 4j 4s 4t 4v 4x 4y 50 54 55 57 59 5c 5d 5e 5f 5h 5j 5k 5m 5v 5z 63 6c 6f 6u 75 76 7a 7c 7e 7g 7j 7k 7o 7u 7w 80 88 8c 8n 8o 8r 8y 8z 90 91 92 93 94 99 9b 9d 9e 9f 9h 9j 9l 9o 9q 9u 9v a0 a1 a2 a3 a4 a5 a6 a7 aa ad am ao au az ba bc bg bs bw c0 c5 cn cw cy d2 d6 d8 da de dm e0 e1 e3 e4 ec ei er ev ew ex ey f0 f4 f9 fg fi fn fp g0 gd h0 h2 hb ho i4 ih io iq jf jl jv kf lf lr lu ly m0 ma ml mw mx my nc ne nh ni nj np o5 o7 of os ow ox oy p3 p6 pm pn pp q8 qb ql qn qx r0 r1 ra rs rz s1 si sk sn st tg tv uk ur uu uw uy uz v5 vp vt w6 wr ws wz x2 x3 x7 x9 xf xn xo xp xq xv xx y0 y4 y7 yo yp yq yt yu yv z3 z4 z7 z8 z9 zb zo zr 10e 10h 10u 113 117 11a 11f 11h 11i 11l 11n 11q 11r 11s 121 122 126 129 12d 12i 12q 12t 12x 13e 13j 13o 13r 13u 13x 13z 141 147 14d 14f 14h 14l 14m 14n 14s 14v 14x 150 15b 15l 162 169 16d 16p 16q 16w 174 175 178 17e 17i 17o 17q 17y 181 18m 18v 18x 193 19e 19j 19r 19v 19y 1a1 1a7 1a8 1aa 1af 1ah 1al 1ao 1ap 1aq 1b0 1bb 1bc 1bd 1be 1br'.split()
D['clips']=[int(x,36) for x in CL]; ov={k:v[1:] for k,v in json.load(open('../out/over.json')).items()}; tl=[t[1] for g in G for s in g['s'] for t in s['t']]
D['ov']={tl.index(k):v for k,v in ov.items()}
json.dump(D,open('../out/data.json','w'),ensure_ascii=False,separators=(',',':')); print('data',os.path.getsize('../out/data.json'),len(D['clips']))
