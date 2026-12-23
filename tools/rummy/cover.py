import bpy,math,random
from mathutils import Vector
random.seed(4);bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mat(n,c,r=.4,coat=0,em=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=em
    return m
iv=mat('ivory',(.86,.76,.58),.28,.6);back=mat('back',(.5,.32,.14),.35,.4);C=[mat('r',(.75,.02,.04),.35),mat('b',(.01,.14,.62),.35),mat('o',(.85,.25,.0),.35),mat('k',(.012,.013,.03),.35)];V=mat('v',(.28,.06,.85),.3)
F=bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf')
def tile(x,y,z,rx,ry,rz,v,c,s=1):
    e=bpy.data.objects.new('t',None);S.collection.objects.link(e);e.location=(x,y,z);e.rotation_euler=(rx,ry,rz);e.scale=(s,)*3
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(1.5,2.05,.42);bpy.ops.object.transform_apply(scale=True);m=o.modifiers.new('b','BEVEL');m.width=.17;m.segments=7;o.data.materials.append(iv);bpy.ops.object.shade_smooth();o.parent=e
    def txt(t,yy,size,mt):
        cu=bpy.data.curves.new('x','FONT');cu.body=t;cu.font=F;cu.size=size;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.012;cu.offset=size*.012;q=bpy.data.objects.new('x',cu);S.collection.objects.link(q);q.location=(0,yy,.212);cu.materials.append(mt);q.parent=e
    if v=='J':
        pts=[];
        for i in range(10):
            r=.24 if i%2 else .58;a=math.pi/2+i*math.pi/5;pts.append((math.cos(a)*r,.12+math.sin(a)*r,0))
        me=bpy.data.meshes.new('s');me.from_pydata(pts,[],[list(range(10))]);q=bpy.data.objects.new('s',me);S.collection.objects.link(q);q.location=(0,0,.236);so=q.modifiers.new('s','SOLIDIFY');so.thickness=.03;me.materials.append(V);q.parent=e;txt('JOKER',-.74,.26,C[3])
    else:
        txt(str(v),.22,1.12,C[c]);bpy.ops.mesh.primitive_cylinder_add(radius=.16,depth=.03,location=(0,0,0));q=bpy.context.object;q.location=(0,-.68,.21);q.data.materials.append(C[c]);q.parent=e
bpy.ops.mesh.primitive_plane_add(size=80);p=bpy.context.object;fm=mat('felt',(.012,.17,.075),.95);nt=fm.node_tree;n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=260;bu=nt.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.35;bu.inputs['Distance'].default_value=.02;nt.links.new(n.outputs[0],bu.inputs['Height']);nt.links.new(bu.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal']);p.data.materials.append(fm)
# a run flying in, a set on the table, and a few loose ones
for i,v in enumerate((7,8,9,10)):tile(.9+i*1.42,1.15+i*.16,1.05+math.sin(i*.9)*.12,.55,-.06+i*.04,-.05-i*.03,v if v!=9 else 'J',0,.92)
for i in range(4):tile(.1+i*1.6,-1.75+i*.1,.22,0,0,.06,11,i)
for x,y,rz,v,c in((-3.4,.7,.5,3,1),(-2.2,3.2,-.4,12,2),(8.2,-.9,.35,5,3),(8.9,2.1,-.5,1,1),(-1.6,-3.6,.25,6,0),(5.6,-3.9,-.3,2,2),(1.4,5.6,.2,13,3),(6.6,6.4,-.2,4,0)):tile(x,y,.22,0,0,rz,v,c)
def area(l,t,e,s,c):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=s;d.color=c;o=bpy.data.objects.new('l',d);S.collection.objects.link(o);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler()
area((8,-6,9),(3,0,0),1500,3,(1,.82,.6));area((-3,7,7),(3,1,0),650,4,(.45,.75,1));area((3,-9,4),(3,0,1),260,5,(1,.9,.8))
S.world=bpy.data.worlds.new('w');S.world.use_nodes=True;S.world.node_tree.nodes['Background'].inputs[0].default_value=(.02,.04,.09,1);S.world.node_tree.nodes['Background'].inputs[1].default_value=.7
cd=bpy.data.cameras.new('c');cd.lens=36;cam=bpy.data.objects.new('c',cd);S.collection.objects.link(cam);cam.location=(-.2,-10.2,10.4);t=Vector((1.2,.35,.3));cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler();S.camera=cam;cd.dof.use_dof=True;cd.dof.focus_distance=(Vector((3.5,1,2.4))-cam.location).length;cd.dof.aperture_fstop=1.4
S.render.engine='CYCLES';S.cycles.samples=64;S.cycles.use_denoising=True;S.render.resolution_x=1280;S.render.resolution_y=720;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35;S.render.filepath='/home/claude/rm/cover.png';bpy.ops.render.render(write_still=True)
