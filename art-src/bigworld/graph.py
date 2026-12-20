import cv2, numpy as np, json, itertools
im=cv2.imread('world2560.png'); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
path=((H>=6)&(H<=32)&(S<=215)&(V>=110)).astype(np.uint8)
path=cv2.dilate(path,np.ones((5,5),np.uint8))
P=np.array([s[:2] for s in json.load(open('stones.json'))])
n=len(P); E=[]
from scipy.spatial import cKDTree
T=cKDTree(P)
for i,j in T.query_pairs(90):
    a,b=P[i],P[j]; d=np.hypot(*(a-b))
    ts=np.linspace(0,1,max(8,int(d/3))); pts=(a[None]+(b-a)[None]*ts[:,None]).astype(int)
    on=path[pts[:,1],pts[:,0]].mean()
    if on>(0.55 if d<52 else 0.85): E.append((d,i,j))
# relative neighbourhood graph pruning
adj={}
for d,i,j in E: adj.setdefault(i,{})[j]=d; adj.setdefault(j,{})[i]=d
keep=[]
for d,i,j in E:
    bad=False
    for k in set(adj[i])&set(adj[j]):
        if max(adj[i][k],adj[j][k])<d: bad=True; break
    if not bad: keep.append((i,j))
deg=np.zeros(n,int)
for i,j in keep: deg[i]+=1; deg[j]+=1
print('edges',len(keep),'deg hist',np.bincount(deg))
vis=im.copy()
for i,j in keep: cv2.line(vis,tuple(P[i].astype(int)),tuple(P[j].astype(int)),(255,0,255),4)
for i in range(n):
    c={0:(0,0,255),1:(0,255,255),2:(255,255,255)}.get(deg[i],(255,0,0))
    cv2.circle(vis,tuple(P[i].astype(int)),7 if deg[i]!=2 else 4,c,-1)
cv2.imwrite('graph_vis.jpg',cv2.resize(vis,(1600,900)))
for q,(x,y) in enumerate([(0,0),(1280,0),(0,720),(1280,720)]): cv2.imwrite(f'gq{q}.jpg',vis[y:y+720,x:x+1280])
json.dump({'P':P.tolist(),'E':keep},open('graph.json','w'))
