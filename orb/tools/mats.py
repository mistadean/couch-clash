import json,struct,sys
def rd(p):
    b=open(p,'rb').read();n=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+n]),b[20+n:]
def wr(p,j,rest):
    s=json.dumps(j,separators=(',',':')).encode();s+=b' '*(-len(s)%4);open(p,'wb').write(b'glTF'+struct.pack('<II',2,20+len(s)+len(rest))+struct.pack('<I',len(s))+b'JSON'+s+rest)
if __name__=='__main__':
    import colorsys
    for f in['shuttle','issb']:
        j,r=rd('dl/plain/%s.glb'%f);print(f,j.get('extensionsUsed'),len(j['materials']))
        for i,m in enumerate(j['materials']):
            c=colorsys.hsv_to_rgb(i*.618%1,.85,.55+.45*((i*7)%3)/2);m['pbrMetallicRoughness']={'baseColorFactor':[*c,1],'metallicFactor':0,'roughnessFactor':.6};m['name']='%d %s'%(i,m.get('name'));print(i,m['name'],'#%02x%02x%02x'%tuple(int(v*255) for v in c),end=' | ')
        print();wr('dl/plain/%s_c.glb'%f,j,r)
