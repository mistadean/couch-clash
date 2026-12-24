import numpy as np,os,re,struct,json,sys,trimesh,fast_simplification as fs,time
D='/home/claude/orb/dl/'; names={}
for l in open(D+'bp/assets/BodyParts3D_data/parts_list_e.txt',encoding='utf8',errors='ignore'):
    p=l.rstrip('\n').split('\t')
    if len(p)>=2: names[p[0]]=p[-1]
def load(k):
    b=open(D+f'stl/{k}.stl','rb').read(); n=struct.unpack('<I',b[80:84])[0]
    a=np.frombuffer(b,dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]),count=n,offset=84)['v'].reshape(-1,3)
    q=np.round(a*200).astype(np.int64); key=q[:,0]*(1<<42)+q[:,1]*(1<<21)+q[:,2]; _,i,inv=np.unique(key,return_index=True,return_inverse=True)
    f=inv.reshape(-1,3); f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]; return a[i].astype(np.float32),f.astype(np.int32)
have=[f[:-4] for f in os.listdir(D+'stl') if os.path.getsize(D+'stl/'+f)>200]
nm={k:names.get(k,names.get(k.replace('nsn',''),'?')).lower() for k in have}
R=lambda r,x=None:[k for k in have if re.search(r,nm[k]) and not(x and re.search(x,nm[k]))]
heartx=r'papillary|heart|coronary|interventricular|aorta|pulmonary|vena cava|valve|atri|marginal branch|circumflex|posterolateral'
G={
'bone':(R(r'\bbone\b|vertebra|\brib\b|sacrum|coccyx|sternum|mandible|maxilla|\bfemur|\btibia|\bfibula|humerus|\bradius|\bulna\b|scapula|clavicle|patella|phalanx|metacarpal|metatarsal|\btalus|calcaneus|cuboid|cuneiform|navicular|scaphoid|lunate|triquet|pisiform|trapezi|capitate|hamate|tooth|vomer|\batlas|\baxis|concha|costal cart|manubrium|xiphoid|intervertebral disk',r'muscle|pronator|levator|ligament|tendon|head of|trapezius|flexor|extensor|oblique part|part of|fascia'),110000),
'muscle':(R(r'muscle|gastrocnem|soleus|deltoid|pectoralis|biceps|triceps|rectus|gluteus|vastus|sartorius|trapezius|latissimus|oblique|tibialis|flexor|extensor|adductor|abductor|semitend|semimem|brachi|serratus|platysma|masseter|temporalis|orbicularis|frontalis|gracilis|tensor|peroneus|fibularis|supinator|pronator|levator|scalenus|splenius|psoas|iliacus|infraspin|supraspin|teres|rhomboid|spinalis|longissimus|iliocostalis|multifid|semispinal|interosse|lumbrical|plantaris|popliteus|pectineus|piriform|obturator|gemell|quadrat|sternocleid|intercostal|zygomatic|buccinator|mentalis|procerus|nasalis|risorius|depressor|occipital|diaphragm',heartx+r'|nerve|artery|vein|bone|gyrus|eminence'),140000),
'skin':(['FMA7163'],52000),
'lungs':(R(r'lobe of (left |right )?lung|lobe of lung|trachea|bronch'),26000),
'liver':(['FMA7197'],7000),'stomach':(R(r'^stomach|esophagus|duoden'),8000),'kidneys':(['FMA7204','FMA7205'],7000),
'gut':(R(r'colon|jejun|ileum|small intestine|cecum|caecum|rectum|appendix|^intestin'),30000),'bladder':(['FMA15900'],2500),'spleen':(['FMA7196','FMA7202'],3500),
'brain':(R(r'gyrus|lobule|cuneus|insula\b|operculum|temporal pole|cerebellum|frontal pole|occipital pole|medulla|^pons|midbrain|cortex',r'lung|liver'),90000),
'heart':(R(r'wall of heart|coronary|interventricular|marginal branch|circumflex',r'foramen'),24000),
'vessels':(R(r'aorta|vena cava|pulmonary (artery|vein)|iliac artery|iliac vein|carotid|jugular|femoral artery|femoral vein|subclavian|brachiocephalic|renal artery|renal vein|axillary (artery|vein)|brachial artery|popliteal|tibial artery|radial artery|ulnar artery|portal vein'),36000)}
S=trimesh.Scene();info={}
for g,(ks,target) in G.items():
    t=time.time(); parts=[load(k) for k in ks]; tot=sum(len(f) for _,f in parts); out=[]
    for v,f in parts:
        r=min(1,target/tot); 
        if len(f)*r<60: r=min(1,60/len(f))
        goal=max(60,int(len(f)*r)); n0=0
        for ag in (6,7,8,9):
            if len(f)<=goal*1.15 or len(f)==n0: break
            n0=len(f); v,f=fs.simplify(v,f,target_reduction=float(max(.01,1-goal/len(f))),agg=ag)
        out.append(trimesh.Trimesh(v,f,process=False))
    m=trimesh.util.concatenate(out); m.apply_translation([0,0,0]); m.vertices=np.c_[m.vertices[:,0],m.vertices[:,2],-m.vertices[:,1]]/1000
    m.visual=trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(name=g)); _=m.vertex_normals; S.add_geometry(m,node_name=g,geom_name=g); info[g]=(len(ks),tot,len(m.faces),np.round(m.bounds,3).tolist()); print(g,len(ks),tot,'->',len(m.faces),np.round(m.bounds,2).tolist(),round(time.time()-t,1),flush=True)
os.makedirs('glbraw',exist_ok=True); S.export('glbraw/body.glb',include_normals=True); print(os.path.getsize('glbraw/body.glb')//1024,'KB')
# the heart on its own, sharper
H=trimesh.Scene()
for g,ks,target in [('muscle',['FMA7274'],60000),('coronary',R(r'coronary|interventricular|marginal branch|circumflex',r'foramen'),16000),('aorta',R(r'arch of aorta|ascending aorta|brachiocephalic artery|common carotid|subclavian artery'),9000),('pulmonary',['FMA66326'],14000),('pveins',['FMA66643'],9000),('cava',['FMA4720','FMA10951'],5000)]:
    parts=[load(k) for k in ks]; tot=sum(len(f) for _,f in parts); out=[]
    for v,f in parts:
        r=min(1,target/tot)
        if r<.98: v,f=fs.simplify(v,f,target_reduction=float(1-r),agg=4)
        out.append(trimesh.Trimesh(v,f,process=False))
    m=trimesh.util.concatenate(out); m.vertices=np.c_[m.vertices[:,0],m.vertices[:,2],-m.vertices[:,1]]/100; m.visual=trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(name=g)); _=m.vertex_normals; H.add_geometry(m,node_name=g,geom_name=g); print('H',g,len(ks),len(m.faces),np.round(m.bounds,2).tolist(),flush=True)
H.export('glbraw/heart.glb',include_normals=True)
