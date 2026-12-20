import cv2, numpy as np, json, math
from scipy.spatial import cKDTree
G=json.load(open('graph.json')); P=[tuple(p) for p in G['P']]; adj={i:set() for i in range(len(P))}
for i,j in G['E']: adj[i].add(j); adj[j].add(i)
im=cv2.imread('world2560.png'); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
path=cv2.dilate(((H>=6)&(H<=32)&(S<=215)&(V>=110)).astype(np.uint8),np.ones((7,7),np.uint8))
def cover(a,b):
    a=np.array(a);b=np.array(b); d=np.hypot(*(a-b)); ts=np.linspace(0,1,max(8,int(d/3))); q=(a[None]+(b-a)[None]*ts[:,None]).astype(int); return path[q[:,1],q[:,0]].mean()
D=lambda i,j: math.dist(P[i],P[j])
def near_hops(i,h):
    s={i}; f={i}
    for _ in range(h): f={k for x in f for k in adj[x]}-s; s|=f
    return s
# 1. join loose ends
for it in range(2):
    T=cKDTree(P)
    for i in [k for k in adj if len(adj[k])==1]:
        if len(adj[i])!=1: continue
        excl=near_hops(i,4); best=None
        for j in T.query_ball_point(P[i],150):
            if j in excl or j==i or not adj[j] and j not in adj: continue
            # direction: continue away from neighbour
            nb=next(iter(adj[i])); v1=np.subtract(P[i],P[nb]); v2=np.subtract(P[j],P[i])
            if np.dot(v1,v2)<=0: continue
            c=cover(P[i],P[j])
            if c<0.75: continue
            sc=D(i,j)*(1.5-c)
            if best is None or sc<best[0]: best=(sc,j)
        if best: adj[i].add(best[1]); adj[best[1]].add(i)

MANUAL=[[(370,352),(450,365),(500,372),(540,405),(610,418),(680,420)],
 [(413,243),(470,205),(560,175),(650,150),(720,122)],
 [(272,218),(225,205),(190,200)],
 [(1105,120),(1180,95),(1260,85),(1352,80)],
 [(1352,80),(1420,90),(1488,112)]]
def nearest(pt,r=110):
    b=None
    for i in adj:
        d=math.dist(P[i],pt)
        if d<r and (b is None or d<b[0]): b=(d,i)
    return b[1] if b else None
for L in MANUAL:
    ids=[]
    for k,pt in enumerate(L):
        i=nearest(pt) if k in (0,len(L)-1) else None
        if i is None: i=len(P); P.append(pt); adj[i]=set()
        ids.append(i)
    for a,b in zip(ids,ids[1:]): adj[a].add(b); adj[b].add(a)
# drop edges that cross another edge (keep the shorter one)
def cross(p1,p2,p3,p4):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    return o(p1,p2,p3)*o(p1,p2,p4)<0 and o(p3,p4,p1)*o(p3,p4,p2)<0
EL=sorted({tuple(sorted((i,j))) for i in adj for j in adj[i]},key=lambda e:-D(*e))
from scipy.spatial import cKDTree as KD
for (a,b) in EL:
    if b not in adj.get(a,()): continue
    mid=np.add(P[a],P[b])/2; r=D(a,b)
    for c in [i for i in adj if math.dist(P[i],mid)<r+60]:
        hit=False
        for d in list(adj[c]):
            if len({a,b,c,d})<4: continue
            if cross(P[a],P[b],P[c],P[d]) and D(c,d)<=r: hit=True; break
        if hit: adj[a].discard(b); adj[b].discard(a); break
SPEC={'B':(1280,616,150),'S0':(360,664,44),'S1':(704,320,44),'S2':(1352,80,44),'S3':(1960,336,44),'S4':(2256,616,44),'S5':(515,960,44),'S6':(1288,1240,44),'S7':(2136,872,44)}
# 2. carve specials: drop stones inside their radius, connect boundary
for k,(x,y,r) in SPEC.items():
    inside=[i for i in adj if math.dist(P[i],(x,y))<r]
    bnd=set(j for i in inside for j in adj[i] if j not in inside)
    for i in inside:
        for j in adj.pop(i): 
            if j in adj: adj[j].discard(i)
    sid=len(P); P.append((x,y)); adj[sid]=set()
    if not bnd:  # hook to the nearest few stones that are on a path towards it
        cand=sorted([i for i in adj if i!=sid and math.dist(P[i],(x,y))<170],key=lambda i:math.dist(P[i],(x,y)))
        for i in cand:
            if all(abs(math.atan2(P[i][1]-y,P[i][0]-x)-math.atan2(P[j][1]-y,P[j][0]-x))%(2*math.pi)>1.0 for j in bnd): 
                if cover(P[i],(x,y))>0.35 or len(bnd)==0: bnd.add(i)
            if len(bnd)>=2: break
    for j in bnd: adj[sid].add(j); adj[j].add(sid)
    SPEC[k]=(x,y,r,sid)
spec_ids={v[3]:k for k,v in SPEC.items()}
# 3. prune spurs (not specials), keep the main component
for it in range(6):
    for i in [k for k in list(adj) if len(adj[k])<=1 and k not in spec_ids]:
        # walk spur length
        chain=[i]; prev=None; cur=i
        while len(adj[cur])<=2 and len(chain)<6:
            nx=[k for k in adj[cur] if k!=prev]
            if not nx: break
            prev,cur=cur,nx[0]
            if len(adj[cur])>2 or cur in spec_ids: break
            chain.append(cur)
        if len(chain)<6:
            for c in chain:
                for j in adj.pop(c,set()): 
                    if j in adj: adj[j].discard(c)
seen=set(); comps=[]
for s in adj:
    if s in seen: continue
    st=[s]; comp=set()
    while st:
        u=st.pop()
        if u in comp: continue
        comp.add(u); st+=list(adj[u])
    seen|=comp; comps.append(comp)
main=max(comps,key=len); print('components',sorted(map(len,comps))[-5:], 'specials in main',[spec_ids[i] for i in spec_ids if i in main])
for c in comps:
    if c is main: continue
    for i in c: adj.pop(i,None)
# 4. merge close junctions
for i in adj: adj[i].discard(i)
def isJ(i): return len(adj[i])!=2 or i in spec_ids
changed=True
while changed:
    changed=False
    for i in list(adj):
        if i not in adj or not isJ(i): continue
        for j in list(adj[i]):
            if j in adj and isJ(j) and D(i,j)<40 and not (i in spec_ids and j in spec_ids):
                keep,drop=(i,j) if i in spec_ids or j not in spec_ids else (j,i)
                if keep not in adj or drop not in adj: continue
                for k in adj.pop(drop):
                    if k!=keep and k in adj: adj[k].discard(drop); adj[k].add(keep); adj[keep].add(k)
                adj[keep].discard(drop); changed=True; break
        if changed: break
# 5. chains
names={}; JL={}; cnt=0
for i in adj:
    if isJ(i):
        nm=spec_ids.get(i)
        if not nm: cnt+=1; nm='X%d'%cnt
        names[i]=nm; JL[nm]=[round(P[i][0]/2,1),round(P[i][1]/2,1)]
roads=[]; used=set()
for a in names:
    for nb in adj[a]:
        if (a,nb) in used: continue
        chain=[]; prev=a; cur=nb
        while cur not in names:
            chain.append(cur); nx=[k for k in adj[cur] if k!=prev]
            if not nx: break
            prev,cur=cur,nx[0]
        if cur not in names: continue
        used.add((a,chain[0] if chain else cur)); used.add((cur,chain[-1] if chain else a))
        if a==cur: continue
        wp=[[round(P[c][0]/2,1),round(P[c][1]/2,1)] for c in chain]
        # thin waypoints to every 2nd stone
        wp=wp[1::2] if len(wp)>3 else wp
        roads.append([names[a],names[cur],wp])
# dedupe parallel duplicates between same pair
seenp=set(); R2=[]
for r in roads:
    key=tuple(sorted(r[:2]))+(len(r[2]),)
    if key in seenp: continue
    seenp.add(key); R2.append(r)

def rcov(r):
    pts=[JL[r[0]]]+r[2]+[JL[r[1]]]; pts=[(x*2,y*2) for x,y in pts]
    c=[cover(p,q) for p,q in zip(pts,pts[1:])]; return min(c), sum(c)/len(c)
def connected(R):
    g={}
    for a,b,_ in R: g.setdefault(a,set()).add(b); g.setdefault(b,set()).add(a)
    st=['B']; seen=set()
    while st:
        u=st.pop()
        if u in seen: continue
        seen.add(u); st+=list(g.get(u,()))
    return all(k in seen for k in JL if k[0] in 'BS') and len(seen)
R2.sort(key=lambda r: rcov(r)[1])
for r in list(R2):
    mn,av=rcov(r)
    if r[0][0]=='S' or r[1][0]=='S': continue
    if mn<0.55 or av<0.8:
        T2=[q for q in R2 if q is not r]
        if connected(T2)==connected(R2): R2=T2; print('dropped',r[0],r[1],round(mn,2),round(av,2))
used=set(k for r in R2 for k in r[:2]); JL={k:v for k,v in JL.items() if k in used}
# collapse junctions now of degree 2 is not needed: they act as plain junctions
print('junctions',len(JL),'roads',len(R2))
stones=[[round(x/2,1),round(y/2,1)] for (x,y,w,h) in json.load(open('stones.json'))]
json.dump({'J':JL,'ROADS':R2,'STONES':stones},open('map.json','w'))
vis=cv2.resize(im,(1280,720))
for a,b,wp in R2:
    pts=[JL[a]]+wp+[JL[b]]
    for p,q in zip(pts,pts[1:]): cv2.line(vis,tuple(map(int,p)),tuple(map(int,q)),(255,0,255),2)
for k,(x,y) in JL.items():
    cv2.circle(vis,(int(x),int(y)),5 if k[0]=='X' else 9,(255,0,0) if k[0]=='X' else (0,0,255),-1)
cv2.imwrite('roads_vis.jpg',cv2.resize(vis,(1600,900)))
