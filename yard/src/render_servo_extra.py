# extras for the servo picture: asphalt, signs, rocks, spinifex. Runs inside scene.py
def road():
    m=mat('road',.93,'#3b3d42');nt=m.node_tree;b=nt.nodes['Principled BSDF'];L=nt.links.new;N=nt.nodes.new
    q=N('ShaderNodeTexCoord');n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=26;n.inputs['Detail'].default_value=6;L(q.outputs['Object'],n.inputs['Vector'])
    n2=N('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=.55;n2.inputs['Detail'].default_value=5;L(q.outputs['Object'],n2.inputs['Vector'])
    cr=N('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.32;e[0].color=(.025,.026,.03,1);e[1].position=.7;e[1].color=(.1,.1,.105,1);L(n.outputs[0],cr.inputs[0])
    c2=N('ShaderNodeValToRGB');e=c2.color_ramp.elements;e[0].position=.52;e[1].position=.78;e[1].color=(.5,.5,.5,1);L(n2.outputs[0],c2.inputs[0])
    mx=N('ShaderNodeMixRGB');L(c2.outputs[0],mx.inputs[0]);L(cr.outputs[0],mx.inputs[1]);mx.inputs[2].default_value=(.3,.1,.045,1);L(mx.outputs[0],b.inputs['Base Color'])
    u=N('ShaderNodeBump');u.inputs['Strength'].default_value=.5;u.inputs['Distance'].default_value=.02;L(n.outputs[0],u.inputs['Height']);L(u.outputs[0],b.inputs['Normal']);return m
plane(90,2.9,.0225,road(),0,-7.25)
fnt=bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf')
def txt(s,x,y,z,size,c):
    cu=bpy.data.curves.new('t','FONT');cu.body=s;cu.font=fnt;cu.size=size;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.006;cu.offset=size*.004
    o=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(o);o.location=(x,-z,y);o.rotation_euler=(math.pi/2,0,0);cu.materials.append(mat('t'+c,.5,c))
DK,LT='#1d1a20','#fffdf4'
for a in((('THE SERVO',0,2.95,-9.29,.5,DK),('UNLEADED',-.6,2.25,-9.29,.24,LT),('DIESEL',-.6,1.75,-9.29,.24,LT),('218.9',.95,2.25,-9.29,.26,DK),('231.9',.95,1.75,-9.29,.26,DK),('THE BIG PIE',-5.7,.18,-8.38,.3,DK),('ROOS',5.4,1.84,-9.64,.34,DK),('NEXT 96 KM',5.4,1.52,-9.64,.13,DK),('ICE',12.8,1.3,-2.97,.44,LT),('DUNNY',-13.4,1.62,-2.77,.2,DK))):txt(*a)
for s in(-1,1):
    txt('HOT PIES',s*8.1,.42,5.43,.36,DK);txt('COFFEE',s*5.1,.45,5.36,.3,LT);txt('1' if s<0 else '3',s*7.3,2.02,-3.54,.22,LT);txt('2' if s<0 else '4',s*8.9,2.02,-3.54,.22,DK);txt('STOP',s*9.6,1.06,-.775,.15,LT)
import bmesh
V=[];F=[];K=[]
def rock(x,z,q,c):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1);b0=len(V);sd=rng.uniform(0,99)
    for w_ in bm.verts:
        p=np.array(w_.co);k=1+.28*math.sin(p[0]*3.1+sd)*math.cos(p[1]*2.7+sd*2)+rng.normal(0,.05);V.append((x+p[0]*q*k*1.25,max(-.05,p[2]*q*k*.72),z+p[1]*q*k));K.append(np.clip(np.array(c)*rng.uniform(.8,1.2)*(.75+.35*max(0,p[2])),0,1))
    for f_ in bm.faces:
        a_=[v_.index+b0 for v_ in f_.verts];F.append([a_[0],a_[2],a_[1]])
    bm.free()
cs=[hexl(h) for h in('#a8512c','#8f4325','#b8623a','#c47a52')]
def okp(x,z):return not(abs(x)<11 and z>-5.9) and not(-9.4<z<-5.5) and not(11.2<abs(x)<14.8 and -4.8<z<3.4)
for _ in range(56):
    x,z=rng.uniform(-22,22),rng.uniform(-17,7)
    if okp(x,z) and not(abs(x+5.7)<2.2 and abs(z+10.1)<2) and not(abs(x)<1.8 and z>-10.4):rock(x,z,rng.uniform(.18,.62),cs[rng.integers(4)])
for _ in range(1100):
    x,z=rng.uniform(-22,22),rng.uniform(-16,8)
    if not(abs(x)<10.35 and z>-5.8) and not(-8.8<z<-5.7):
        q=rng.uniform(.02,.075);b0=len(V);c=cs[rng.integers(4)];V+=[(x,q,z)]+[(x+math.cos(t)*q*1.3,0,z+math.sin(t)*q*1.3) for t in np.linspace(0,2*math.pi,5,endpoint=False)];K+=[c]*6;F+=[[b0,b0+1+(i+1)%5,b0+1+i] for i in range(5)]
mesh('rocks',to(np.array(V)),np.array(F),np.array(K),mat('rocks',.92,bump=.5,bscale=14,vary=.25),False)
V=[];K=[]
for _ in range(170):
    x,z=rng.uniform(-22,22),rng.uniform(-17,8)
    if not okp(x,z):continue
    R=rng.uniform(.16,.42);cc=hexl(['#c9b26a','#a9a05a','#d8c58a','#8f9a55'][rng.integers(4)])
    for _ in range(70):
        a=rng.uniform(0,2*math.pi);t=rng.uniform(.1,1);h=R*rng.uniform(1,1.9)*(1.15-t*.6);bx,bz=x+math.cos(a)*R*.3*t,z+math.sin(a)*R*.3*t;tx,tz=x+math.cos(a)*R*1.25*t,z+math.sin(a)*R*1.25*t;w_=.018
        V+=[(bx-math.sin(a)*w_,0,bz+math.cos(a)*w_),(bx+math.sin(a)*w_,0,bz-math.cos(a)*w_),(tx,h,tz)];q=np.array(cc)*rng.uniform(.7,1.2);K+=[q*.55,q*.55,np.clip(q*1.2,0,1)]
mesh('spin',to(np.array(V)),np.arange(len(V)).reshape(-1,3),np.array(K),mat('spin',.75),False)
