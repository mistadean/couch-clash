import bpy,json,math,numpy as np,time,sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D=json.load(open('geo.json'))['chars'];rng=np.random.default_rng(1);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def weld(p,q=5000):
    v=p.reshape(-1,3);k=np.round(v*q).astype(np.int64);u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);f=inv.reshape(-1,3);ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);return v[i],f[ok]
def process(v,f,target,rem):
    m=bpy.data.meshes.new('m');m.from_pydata(v.tolist(),[],f.tolist());o=bpy.data.objects.new('m',m);sc.collection.objects.link(o)
    if rem:
        r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=rem;r.adaptivity=0;s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=7 if rem>.013 else 3
    dg=bpy.context.evaluated_depsgraph_get();n=len(o.evaluated_get(dg).to_mesh().polygons)*(2 if rem else 1)
    if n>target:
        d=o.modifiers.new('d','DECIMATE');d.ratio=max(.02,target/n);dg=bpy.context.evaluated_depsgraph_get()
    e=bpy.data.meshes.new_from_object(o.evaluated_get(dg));e.calc_loop_triangles();V=np.array([x.co[:] for x in e.vertices],np.float32).reshape(-1,3);F=np.array([t.vertices[:] for t in e.loop_triangles],np.int32).reshape(-1,3);N=np.array([x.normal[:] for x in e.vertices],np.float32).reshape(-1,3)
    bpy.data.objects.remove(o);bpy.data.meshes.remove(m);bpy.data.meshes.remove(e);return V,F,N
blob=bytearray();idx={}
def put(a):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(a.tobytes());return[o,int(a.size)]
hem=rng.normal(size=(56,3));hem/=np.linalg.norm(hem,axis=1)[:,None]
for name,(A,B) in D.items():
    parts={};area=0
    for k in('t','h','aL','aR','lL','lR'):
        if k not in A:continue
        p=np.array(A[k]['p'],np.float32).reshape(-1,3,3);c=np.array(A[k]['c'],np.float32).reshape(-1,3,3)[:,0];c2=np.array(B[k]['c'],np.float32).reshape(-1,3,3)[:,0];q=np.round(c*400).astype(int)
        gs=[]
        for u in np.unique(q,axis=0):
            s=(q==u).all(1);v,f=weld(p[s]);ar=np.linalg.norm(np.cross(p[s][:,1]-p[s][:,0],p[s][:,2]-p[s][:,0]),axis=1).sum()/2
            tint=np.abs(c[s][0]-c2[s][0]).max()>.02;gs.append([v,f,c[s][0],tint,ar,s.sum()]);area+=ar
        parts[k]=gs
    out={}
    for k,gs in parts.items():
        V=[];F=[];N=[];C=[];K=[];b=0
        for v,f,c,tint,ar,n in gs:
            sz=v.max(0)-v.min(0);big=sz.max()>.2 and np.sort(sz)[1]>.09;tg=int(max(70,min(n,5200*ar/area)));rem=(.017 if ar>.35 else .012) if big else 0
            if name=='bin' and k in('h','lL','lR'):rem=0;tg=int(min(n,max(tg,900 if k=='h' else 260)))  # thin parts: a remesh eats the beak and pupils
            try:vv,ff,nn=process(v,f,tg,rem)
            except Exception as e:print(name,k,e);continue
            if len(ff)<8:vv,ff,nn=process(v,f,tg,0)
            V.append(vv);F.append(ff+b);N.append(nn);C.append(np.tile(c,(len(vv),1)));t=0
            if tint:l=c.sum();R=np.array([.694,.0296,.0137]);t=1 if np.abs(c-R).max()<.02 else 2 if l>R.sum() else 3
            K.append(np.full(len(vv),t,np.uint8));b+=len(vv)
        out[k]=[np.concatenate(x) for x in(V,F,N,C,K)]
    # ambient occlusion with the whole character in its rest pose
    hip=A['hip'];off={}
    for k in out:
        o=np.array(A[k]['o']);off[k]=(np.array([0,hip,0]) if k=='t' else o if k in('lL','lR') else o+np.array([0,hip,0]))
    def place(k,v):
        if k in('aL','aR'):
            a=.18*(1 if k=='aL' else -1);v=np.stack([v[:,0]*math.cos(a)-v[:,1]*math.sin(a),v[:,0]*math.sin(a)+v[:,1]*math.cos(a),v[:,2]],1)
        return v+off[k]
    AV=[];AF=[];b=0
    for k,(v,f,n,c,t) in out.items():AV.append(place(k,v));AF.append(f+b);b+=len(v)
    bvh=BVHTree.FromPolygons(np.concatenate(AV).tolist(),np.concatenate(AF).tolist());tot=0;r={}
    for k,(v,f,n,c,t) in out.items():
        w=place(k,v);ao=np.ones(len(v))
        for i in range(len(v)):
            nn=n[i];d=hem*np.sign(hem@nn)[:,None];d=d+nn;d/=np.linalg.norm(d,axis=1)[:,None]+1e-9;h=0;o=Vector(w[i]+nn*.012)
            for q in d[::2]:
                x=bvh.ray_cast(o,Vector(q),.55)
                if x[0] is not None:h+=1-x[3]/.55
            ao[i]=1-h/28
        ao=np.clip(.22+.86*ao**1.25,0,1.04);m=1+.05*np.sin(v[:,0]*23+v[:,1]*17)*np.sin(v[:,2]*19+v[:,1]*11);cc=np.clip(c*(ao*m)[:,None],0,1);tt=np.clip(ao*m,0,1)
        r[k]={'p':put(np.round(v*8000).astype(np.int16)),'n':put(np.round(n*127).astype(np.int8)),'c':put(np.round(cc**.5*255).astype(np.uint8)),'a':put(np.round(tt*255).astype(np.uint8)),'t':put(t),'i':put(f.astype(np.uint16))};tot+=len(f)
    idx[name]=r;print(name,tot,flush=True)
open('chars.bin','wb').write(blob);json.dump(idx,open('chars.json','w'),separators=(',',':'));print(len(blob))
