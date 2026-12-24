from mats import rd,wr
import os
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return [x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]+[1]
W='#f1f1ec'
SH={21:('#b4622a',.9),29:(W,.6),7:('#1d1f22',.75),8:(W,.6),15:(W,.55),25:('#cfd0cc',.6),24:('#dfdfd9',.6),1:('#6a6c70',.35,.7),0:('#5a5c60',.35,.7),2:('#1b1c1e',.6),3:('#1b1c1e',.6),12:(W,.6),11:('#2a2c2e',.7),27:('#26272a',.7),28:('#1b1c1e',.7),26:('#7c776d',.6),20:(W,.6),10:('#2a2c2e',.7),9:('#8b8e91',.6),4:('#a9acae',.6),30:('#a9acae',.6),31:('#2a2c2e',.6),13:('#3557a8',.6),5:('#3557a8',.6),14:('#6d7073',.6),6:('#0f141a',.15),23:('#0f141a',.15),22:('#0f141a',.15),18:('#3a3d40',.6),19:('#3a3d40',.6),16:('#3a3d40',.6),17:('#3a3d40',.6)}
IS={17:('#a9682c',.42,.35),4:('#c4c8cc',.45,.35),18:('#f4f4f0',.5),15:('#aeb3b8',.4,.5),3:('#dcdcd6',.42,.25),5:('#8d5526',.42,.35),2:('#e6e5df',.45,.2),11:('#8f9584',.6)}
for f,C,drop in[('shuttle',SH,None),('issb',IS,0)]:
    j,r=rd('dl/plain/%s.glb'%f)
    for i,m in enumerate(j['materials']):
        c=C.get(i,('#bcbfc2',.5));m['pbrMetallicRoughness']={'baseColorFactor':lin(c[0]),'metallicFactor':c[2] if len(c)>2 else 0,'roughnessFactor':c[1]};m['name']='p%d'%i;m.pop('extensions',None);m['doubleSided']=True
    if drop is not None:
        bad={i for i,m in enumerate(j['meshes']) if all(p.get('material')==drop for p in m['primitives'])}
        for n in j['nodes']:
            if n.get('mesh') in bad:n.pop('mesh')
    for k in('extensionsUsed','extensionsRequired'):j.pop(k,None)
    wr('dl/glb/%s_p.glb'%f,j,r)
