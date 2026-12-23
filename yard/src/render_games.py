# python3 scene.py <game> <w> <h> <samples> <out>
import sys,json
g=sys.argv[1];sys.argv=['x']+sys.argv[2:]
src=open('/home/claude/bl/yard.py').read();src=src[:src.index("v,f,c=weld(~leaf")]
src=src.replace("d=json.load(open('/home/claude/bl/geo.json'))['yard'][0]","J=json.load(open('/home/claude/bl/m_%s.json'%g));d={'p':sum((m['p'] for m in J['map']),[]),'c':sum((m['c'] for m in J['map']),[])}")
src=src.replace("isc('#6f9a55','#5c8748','#4f8f3a')","isc('#6f9a55','#5c8748','#4f8f3a','#5f9f45','#7cbf4d','#5c9a3c')")
exec(src)
from PIL import Image
full=open('/home/claude/bl/yard.py').read()
i=full.index("def auto(o");exec(full[i:full.index("v,f,c=weld(~leaf")])
v,f,c=weld(~leaf&~bark);o=mesh('props',v,f,c,mat('props',.42,bump=.12,bscale=22,coat=.15,vary=.13));auto(o)
if bark.any():v,f,c=weld(bark);mesh('bark',v,f,c,mat('bark',.8,bump=.7,bscale=9,vary=.3))
i=full.index("def scatter(");exec(full[i:full.index("small=ar<.02")])
if leaf.any():
    tri=P.reshape(-1,3,3)[leaf];lc=tc[leaf];ar=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)/2;v,f,c=weld(leaf);mesh('leafcore',v,f,c*.45,mat('core',.9));sm=ar<.02
    if (~sm).any():scatter(tri[~sm],ar[~sm],lc[~sm],int(min(90000,ar[~sm].sum()*900)),.28 if g!='swoop' else .2,'gumleaf')
    if sm.any():scatter(tri[sm],ar[sm],lc[sm],int(min(40000,ar[sm].sum()*2600)),.12,'shrub')
GR=g in('bull','binnight','rubbish','mow','cricket','swoop','mud','speccy','cleanup','panic','food');SAND=g in('ctf','cabana','flags','sheep')
def plane(w,dd,y,m,cx=0,cz=0):
    o=mesh('pl',to(np.array([[cx-w/2,y,cz+dd/2],[cx+w/2,y,cz+dd/2],[cx+w/2,y,cz-dd/2],[cx-w/2,y,cz-dd/2]],float)),np.array([[0,1,2,3]]),None,m,False);uv=o.data.uv_layers.new(name='UV');uv.data.foreach_set('uv',np.array([0,0,1,0,1,1,0,1],np.float32));return o
def sandbump(m,st=.5):
    nt=m.node_tree;b=nt.nodes['Principled BSDF'];q=nt.nodes.new('ShaderNodeTexCoord');a=nt.nodes.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=1.6;a.inputs['Detail'].default_value=9;a.inputs['Roughness'].default_value=.62;nt.links.new(q.outputs['Object'],a.inputs['Vector']);u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=st;u.inputs['Distance'].default_value=.3;nt.links.new(a.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
def water(name,scale=1.7,deep=(.015,.3,.6,1),foam=(.3,.8,.97,1),w=.07,em=.12):
    wm=mat(name,.08,'#22a9e0',coat=1);nt=wm.node_tree;b=nt.nodes['Principled BSDF'];q=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale*1.2;nt.links.new(q.outputs['Object'],n.inputs['Vector']);u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.35;u.inputs['Distance'].default_value=.12;nt.links.new(n.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    mx=nt.nodes.new('ShaderNodeVectorMath');mx.operation='MULTIPLY_ADD';mx.inputs[1].default_value=(.5/scale,)*3;nt.links.new(n.outputs[1],mx.inputs[0]);nt.links.new(q.outputs['Object'],mx.inputs[2]);vo=nt.nodes.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=scale;nt.links.new(mx.outputs[0],vo.inputs['Vector']);cr=nt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=foam;cr.color_ramp.elements[1].position=w;cr.color_ramp.elements[1].color=deep;nt.links.new(vo.outputs[0],cr.inputs[0]);nt.links.new(cr.outputs[0],b.inputs['Base Color']);nt.links.new(cr.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=em;return wm
if J['g']:
    im=bpy.data.images.load('/home/claude/bl/g_%s.png'%g);m=mat('gnd',.9 if not g=='bombs' else .55,'#ffffff');nt=m.node_tree;t=nt.nodes.new('ShaderNodeTexImage');t.image=im;t.extension='EXTEND';uvn=nt.nodes.new('ShaderNodeUVMap');uvn.uv_map='UV';nt.links.new(uvn.outputs[0],t.inputs['Vector']);nt.links.new(t.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']);w,dd=J['g']['w'],J['g']['d'];sandbump(m,.55 if SAND else .12);plane(w,dd,0,m)
    px=np.array(Image.open('/home/claude/bl/g_%s.png'%g).convert('RGB').filter(__import__('PIL.ImageFilter',fromlist=['x']).BoxBlur(2)),np.float32)/255
if J['out']:
    og=np.array(hexl(J['out']));isg=og[1]>og[0]*1.05;m=mat('out',.95,J['out'])
    if not isg:sandbump(m,.6)
    plane(180,140,-.05,m)
    if isg:
        n=230000;x=rng.uniform(-34,34,n);z=rng.uniform(-34,14,n);k=~((np.abs(x)<10.4)&(np.abs(z)<7.4));x,z=x[k],z[k];n=len(x);h=.17*rng.uniform(.5,1.2,n);l=rng.normal(0,.42,(n,2));a=rng.uniform(0,math.pi,n);dx,dz=np.cos(a)*.028,np.sin(a)*.028
        v=np.stack([np.stack([x-dx,0*x-.05,z-dz],1),np.stack([x+dx,0*x-.05,z+dz],1),np.stack([x+l[:,0]*h,h,z+l[:,1]*h],1)],1).reshape(-1,3);c=((og*rng.uniform(.7,1.25,(n,1)))[:,None,:]*np.array([.5,.5,1.2])[None,:,None]).reshape(-1,3);mesh('far',to(v),np.arange(3*n).reshape(-1,3),np.clip(c,0,1),mat('far',.6),False)
if GR:
    n=900000;x=rng.uniform(-10.25,10.25,n);z=rng.uniform(-7.25,7.25,n);H_,W_=px.shape[:2];c=px[np.clip(((z/dd+.5)*H_).astype(int),0,H_-1),np.clip(((x/w+.5)*W_).astype(int),0,W_-1)];k=((c[:,1]>c[:,0]*1.07)&(c[:,1]>c[:,2]*1.25))|((c.min(1)>.8)&(g not in('panic','swoop','rubbish','cleanup')));k&=~((g=='panic')&(z>.12)&(z<1.08));x,z,c=x[k],z[k],c[k];n=len(x);lin=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);h=.1*rng.uniform(.5,1.2,n);l=rng.normal(0,.4,(n,2));a=rng.uniform(0,math.pi,n);dx,dz=np.cos(a)*.011,np.sin(a)*.011
    v=np.stack([np.stack([x-dx,0*x,z-dz],1),np.stack([x+dx,0*x,z+dz],1),np.stack([x+l[:,0]*h,h,z+l[:,1]*h],1)],1).reshape(-1,3);c=((lin*rng.uniform(.72,1.25,(n,1)))[:,None,:]*np.array([.5,.5,1.22])[None,:,None]).reshape(-1,3);mesh('lawn',to(v),np.arange(3*n).reshape(-1,3),np.clip(c,0,1),mat('lawn',.6),False)
for q in J['sea']:
    x,y,z=q['p'];plane(q['w'],q['d'],y+(.03 if y>-1 else 0),water('sea',.62 if g!='tilt' else .42,(.006,.2,.5,1),(.05,.46,.74,1),w=.045,em=.03),x,z)
if SAND and g!='sheep':
    V=[];F=[];K=[]
    for _ in range(420):
        x,z=rng.uniform(-14,14),rng.uniform(-4.6,8);q=rng.uniform(.03,.085);b0=len(V);c=[hexl(h) for h in('#fff3dc','#f2b9a0','#c98f5a','#e9d3b0')][rng.integers(4)];V+=[(x,q*.7,z)]+[(x+math.cos(t)*q,.0,z+math.sin(t)*q) for t in np.linspace(0,2*math.pi,7,endpoint=False)];K+=[c]*8;F+=[[b0,b0+1+(i+1)%7,b0+1+i] for i in range(7)]
    mesh('shells',to(np.array(V)),np.array(F),np.array(K),mat('shells',.35))
if g=='tilt':
    V=[];F=[];K=[]
    for ix,iz in((-13,-9),(12,-11),(15,3),(-15,4)):
        near=P[(np.hypot(P[:,0]-ix,P[:,2]-iz)<4)];tp=near[near[:,1].argmax()]
        for a in np.linspace(0,2*math.pi,11,endpoint=False)+rng.uniform(0,1):
            pr=None
            for t in np.linspace(0,1,14):
                R=2.3*t;c0=tp+np.array([math.cos(a)*R,.75*math.sin(t*2.6)-1.1*t*t,math.sin(a)*R]);sd=np.array([-math.sin(a),0,math.cos(a)])*(.42*math.sin(min(1,t*1.15+.06)*math.pi)**.7+.01);b0=len(V);dr=np.array([0,-.16,0]);V+=[c0,c0+sd+dr,c0-sd+dr];k=np.array(hexl('#4f9a2e'))*rng.uniform(.6,1.3);K+=[k*1.2,k*.8,k*.8]
                if pr is not None:F+=[[pr,b0,b0+1],[pr,b0+1,pr+1],[pr,pr+2,b0+2],[pr,b0+2,b0]]
                pr=b0
    mesh('palms',to(np.array(V)),np.array(F),np.clip(np.array(K),0,1),mat('palm',.45),False)
if g=='bombs':
    a=np.linspace(0,2*math.pi,72,endpoint=False);mesh('pool',to(np.stack([np.cos(a)*3.45,np.full(72,.44),1.9+np.sin(a)*3.45],1)),np.arange(72)[::-1].reshape(1,-1),None,water('pw',1.7,(.02,.36,.68,1),w=.085,em=.18),False)
if g=='servo':exec(open('/home/claude/det/servo_extra.py').read())
tail=full[full.index("s=bpy.data.lights.new"):]
tail=tail.replace("e=24.2;pos=Vector((0,-(e*.768-.7),e*.64));tgt=Vector((0,.7,0))","e=24.2*1.05;pos=Vector((0,-(e*.768-1.1),e*.64));tgt=Vector((0,1.1,0))")
tail=tail.replace("exposure=.72","exposure=%s"%(-.05 if SAND else .1 if g=='tilt' else .5)).replace("adaptive_threshold=.03","adaptive_threshold=.06")
exec(tail)
