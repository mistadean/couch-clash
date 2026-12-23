import bpy,json,math,sys,time,numpy as np
from mathutils import Vector
W,H,S=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);out=sys.argv[4]
rng=np.random.default_rng(4)
d=json.load(open('/home/claude/bl/geo.json'))['yard'][0]
P=np.array(d['p'],np.float32).reshape(-1,3);C=np.array(d['c'],np.float32).reshape(-1,3)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
to=lambda a:np.stack([a[:,0],-a[:,2],a[:,1]],1)
hexl=lambda h:tuple((lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))
def mesh(name,v,f,col=None,mat=None,smooth=True):
    m=bpy.data.meshes.new(name);m.vertices.add(len(v));m.vertices.foreach_set('co',v.astype(np.float32).ravel());n=len(f);k=f.shape[1]
    m.loops.add(n*k);m.loops.foreach_set('vertex_index',f.astype(np.int32).ravel());m.polygons.add(n);m.polygons.foreach_set('loop_start',np.arange(0,n*k,k,dtype=np.int32));m.update(calc_edges=True)
    if col is not None:
        a=m.color_attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([col,np.ones((len(col),1))],1).astype(np.float32).ravel())
    if smooth:m.polygons.foreach_set('use_smooth',np.ones(n,bool))
    o=bpy.data.objects.new(name,m);sc.collection.objects.link(o)
    if mat:m.materials.append(mat)
    return o
def mat(name,rough=.5,col=None,bump=0,bscale=30,coat=0,trans=0,sheen=0,vary=0,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat;b.inputs['Metallic'].default_value=metal
    if trans:b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=1.33
    if col:b.inputs['Base Color'].default_value=(*hexl(col),1)
    else:
        a=nt.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';src=a.outputs[0]
        if vary:
            n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=3.2;n.inputs['Detail'].default_value=6;g=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(g.outputs['Object'],n.inputs['Vector']);hs=nt.nodes.new('ShaderNodeHueSaturation');r=nt.nodes.new('ShaderNodeMapRange');r.inputs[3].default_value=1-vary;r.inputs[4].default_value=1+vary;nt.links.new(n.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],hs.inputs['Value']);nt.links.new(src,hs.inputs['Color']);src=hs.outputs[0]
        nt.links.new(src,b.inputs['Base Color'])
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bscale;n.inputs['Detail'].default_value=5;g=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(g.outputs['Object'],n.inputs['Vector']);u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.02;nt.links.new(n.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    return m
# split triangles into leafy, barky and everything else by colour
T=P.reshape(-1,9);tc=C.reshape(-1,3,3).mean(1)
def isc(*hs):
    r=np.zeros(len(tc),bool)
    for h in hs:r|=np.abs(tc-np.array(hexl(h))).max(1)<.006
    return r
leaf=isc('#6f9a55','#5c8748','#4f8f3a');bark=isc('#e9ddcb','#d8c7b0')
def weld(sel,rot=True):
    v=P.reshape(-1,3,3)[sel].reshape(-1,3);c=C.reshape(-1,3,3)[sel].reshape(-1,3);k=np.round(np.concatenate([v*2000,c*200],1)).astype(np.int64);u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);f=inv.reshape(-1,3);ok=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);return to(v[i]),f[ok],c[i]
def auto(o,ang=40):
    o.data.set_sharp_from_angle(angle=math.radians(ang))
v,f,c=weld(~leaf&~bark);o=mesh('props',v,f,c,mat('props',.42,bump=.12,bscale=22,coat=.15,vary=.13));auto(o)
v,f,c=weld(bark);mesh('bark',v,f,c,mat('bark',.8,bump=.7,bscale=9,vary=.3))
# leaves scattered over the old foliage blobs
tri=P.reshape(-1,3,3)[leaf];lc=tc[leaf];ar=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)/2
v,f,c=weld(leaf);mesh('leafcore',v,f,c*.45,mat('core',.9))
def scatter(tri,ar,lc,n,size,name):
    i=rng.choice(len(tri),n,p=ar/ar.sum());u=rng.random((n,2));u[u.sum(1)>1]=1-u[u.sum(1)>1];p=tri[i,0]+(tri[i,1]-tri[i,0])*u[:,:1]+(tri[i,2]-tri[i,0])*u[:,1:]
    nn=np.cross(tri[i,1]-tri[i,0],tri[i,2]-tri[i,0]);nn/=np.linalg.norm(nn,axis=1)[:,None]+1e-9;dr=nn*.6+rng.normal(size=(n,3))*.6+np.array([0,-.35,0]);dr/=np.linalg.norm(dr,axis=1)[:,None];sd=np.cross(dr,rng.normal(size=(n,3)));sd/=np.linalg.norm(sd,axis=1)[:,None]
    s=size*rng.uniform(.6,1.35,n)[:,None];p=p+nn*rng.uniform(-.02,.16,n)[:,None]
    v=np.stack([p,p+dr*s*.5+sd*s*.2,p+dr*s,p+dr*s*.5-sd*s*.2],1).reshape(-1,3);c=np.clip(np.repeat(lc[i]*rng.uniform(.75,1.7,(n,1))*np.array([1,1.05,.8])+rng.normal(0,.01,(n,3)),4,0),0,1)
    m=mat(name,.45);nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Subsurface Weight'].default_value=0
    mesh(name,to(v),np.arange(4*n).reshape(-1,4),c,m,False)
small=ar<.02
scatter(tri[~small],ar[~small],lc[~small],70000,.3,'gumleaf')
if small.any():scatter(tri[small],ar[small],lc[small],16000,.11,'shrub')
# ground and lawn
gm=mat('soil',.95,'#5b8a2c');mesh('ground',np.array([[-90,-60,-.03],[90,-60,-.03],[90,70,-.03],[-90,70,-.03]],float),np.array([[0,1,2,3]]),None,gm,False)
def grass(n,x0,x1,z0,z1,h,w,name,stripe=True,far=False):
    x=rng.uniform(x0,x1,n);z=rng.uniform(z0,z1,n);k=np.ones(n,bool)
    if not far:
        k&=np.hypot(x-6.4,z+3.4)>2.42;k&=~((np.abs(x+7.4)<1.98)&(np.abs(z+4.7)<1.28))
    else:k&=~((np.abs(x)<10.15)&(np.abs(z)<7))
    x,z=x[k],z[k];n=len(x)
    base=np.tile(np.array(hexl('#6fae35')),(n,1))
    if stripe:
        s=(np.floor((x+10.2)/20.4*14)%2)[:,None];base=np.where(s>0,np.array(hexl('#69a934')),np.array(hexl('#83c044')))
    dry=np.zeros(n)
    for a,b,r in[(-.4,-1.4,1.7),(-6.2,1.9,1.5),(7.2,3.1,1.7),(0,2.8,1.1)]:dry=np.maximum(dry,np.clip(1-np.hypot(x-a,z-b)/r,0,1)) if stripe else dry
    base=base*(1-dry[:,None]*.75)+np.array(hexl('#b79a4e'))*dry[:,None]*.75;hh=h*rng.uniform(.55,1.25,n)*(1-dry*.5)
    lean=rng.normal(0,.42,(n,2))+(np.where(s>0,.16,-.22)*np.array([[0,1]]) if stripe else 0);a=rng.uniform(0,math.pi,n);dx,dz=np.cos(a)*w,np.sin(a)*w
    v=np.stack([np.stack([x-dx,0*x,z-dz],1),np.stack([x+dx,0*x,z+dz],1),np.stack([x+lean[:,0]*hh,hh,z+lean[:,1]*hh],1)],1).reshape(-1,3)
    c=(base*rng.uniform(.72,1.3,(n,1)))[:,None,:]*np.array([.45,.45,1.25])[None,:,None];c=np.clip(c.reshape(-1,3),0,1)
    mesh(name,to(v),np.arange(3*n).reshape(-1,3),c,mat(name,.6),False)
grass(900000,-10.1,10.1,-6.7,7.0,.1,.011,'lawn')
grass(260000,-34,34,-34,14,.17,.028,'far',False,True)
# trampoline mat, pool water
def disc(x,z,r,y,m,n=64):
    a=np.linspace(0,2*math.pi,n,endpoint=False);v=np.stack([x+np.cos(a)*r,np.full(n,y),z+np.sin(a)*r],1);mesh('disc',to(v),np.arange(n)[::-1].reshape(1,-1),None,m,False)
disc(-7,1.6,1.56,.73,mat('mat',.7,'#1c1f24',bump=.25,bscale=60))
wm=mat('water',.05,'#22a9e0',coat=1);nt=wm.node_tree;b=nt.nodes['Principled BSDF'];g=nt.nodes.new('ShaderNodeTexCoord')
w=nt.nodes.new('ShaderNodeTexNoise');w.inputs['Scale'].default_value=2.2;w.inputs['Detail'].default_value=2;nt.links.new(g.outputs['Object'],w.inputs['Vector']);u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.3;u.inputs['Distance'].default_value=.1;nt.links.new(w.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
mx=nt.nodes.new('ShaderNodeVectorMath');mx.operation='MULTIPLY_ADD';mx.inputs[1].default_value=(.35,.35,.35);nt.links.new(w.outputs[1],mx.inputs[0]);nt.links.new(g.outputs['Object'],mx.inputs[2])
vo=nt.nodes.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=1.7;nt.links.new(mx.outputs[0],vo.inputs['Vector']);cr=nt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=(.3,.8,.97,1);cr.color_ramp.elements[1].position=.085;cr.color_ramp.elements[1].color=(.02,.36,.68,1);nt.links.new(vo.outputs[0],cr.inputs[0]);nt.links.new(cr.outputs[0],b.inputs['Base Color']);nt.links.new(cr.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.18;disc(6.4,-3.4,2.22,.68,wm)
# garden detail, all flat or hard against the fence so it never lies about what you can walk on
def slab(x,z,a,r,m):
    n=9;an=np.linspace(0,2*math.pi,n,endpoint=False)+rng.uniform(-.2,.2,n);rr=r*rng.uniform(.82,1.12,n);X=x+np.cos(an)*rr*1.25;Z=z+np.sin(an)*rr*.85
    top=np.stack([X,np.full(n,.055),Z],1);bot=np.stack([X*1.0+(X-x)*.06,np.full(n,-.02),Z+(Z-z)*.06],1);v=to(np.concatenate([top,bot]));me=bpy.data.meshes.new('slab');me.from_pydata(v.tolist(),[],[list(range(n))[::-1]]+[[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]);me.materials.append(m);o=bpy.data.objects.new('slab',me);sc.collection.objects.link(o);bv=o.modifiers.new('b','BEVEL');bv.width=.02;bv.segments=3
st=mat('stone',.85,'#c9bfa9',bump=.6,bscale=14)
for x,z in[(-7.6,-2.95),(-6.6,-2.35),(-5.5,-2.0),(-4.3,-1.85),(-3.1,-1.75),(-2.0,-1.7)]:slab(x,z,0,.36,st)
SP=[(x,-6.42,.3) for x in np.arange(3.2,4,.4)]+[(-9.82,z,.27) for z in np.arange(3.6,6.4,.36)]+[(9.84,z,.24) for z in np.arange(4.3,6.3,.36)]+[(-3.0,-6.35,.28)]
tt=[]
for x,z,q in SP:
    for _ in range(260):
        a=rng.normal(size=3);a/=np.linalg.norm(a);a[1]=abs(a[1]);p=np.array([x,.02,z])+a*np.array([q,q*1.9,q]);t1=np.cross(a,rng.normal(size=3));t1/=np.linalg.norm(t1);t2=np.cross(a,t1);tt.append([p,p+t1*.05,p+t2*.05])
tt=np.array(tt);scatter(tt,np.ones(len(tt)),np.tile(np.array(hexl('#4f8f3a')),(len(tt),1)),9000,.13,'hedge')
def petals(pts,cols,r):
    V=[];F=[];K=[]
    for (x,y,z),c in zip(pts,cols):
        b0=len(V);V.append((x,y+.012,z));K.append(hexl('#ffd23a'))
        for i in range(12):
            a=i/12*2*math.pi;q=r*(1 if i%2 else .45);V.append((x+math.cos(a)*q,y,z+math.sin(a)*q));K.append(hexl(c))
        F+=[[b0,b0+1+(i+1)%12,b0+1+i] for i in range(12)]
    mesh('fl',to(np.array(V)),np.array(F),np.array(K),mat('fl',.6),False)
pp=[];cc=[]
for _ in range(150):
    x,z=rng.uniform(-9.6,9.6),rng.uniform(-6.2,6.4)
    if np.hypot(x-6.4,z+3.4)<2.7 or (abs(x+7.4)<2.1 and abs(z+4.7)<1.5) or np.hypot(x+7,z-1.6)<1.9:continue
    if rng.random()<.6 or abs(x)>8 or abs(z)>5:pp.append((x,.12,z));cc.append('#ffffff' if rng.random()<.75 else '#ffe06a')
for x,z,q in SP:
    for _ in range(5):pp.append((x+rng.uniform(-.2,.2),q*1.95+rng.uniform(-.1,.06),z+rng.uniform(-.15,.2)));cc.append(rng.choice(['#ff6f9c','#ffffff','#ff9a3d','#b57aff']))
petals(pp,cc,.065)
# light: same sun direction as the live characters
s=bpy.data.lights.new('sun','SUN');s.energy=4.9;s.angle=math.radians(3);s.color=(1,.9,.74);so=bpy.data.objects.new('sun',s);sc.collection.objects.link(so);so.rotation_euler=Vector((-9,-9,19)).to_track_quat('Z','Y').to_euler()
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[0].default_value=(.42,.68,1,1);bg.inputs[1].default_value=.95
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;e=24.2;pos=Vector((0,-(e*.768-.7),e*.64));tgt=Vector((0,.7,0));co.location=pos;co.rotation_euler=(pos-tgt).to_track_quat('Z','Y').to_euler();cam.sensor_fit='VERTICAL';cam.angle_y=math.radians(32)
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=S;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.caustics_refractive=False;cy.adaptive_threshold=.03;sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.72
sc.render.filepath=out;sc.render.image_settings.file_format='PNG';t=time.time();bpy.ops.render.render(write_still=True);print('render s',round(time.time()-t))
