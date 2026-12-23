import sys,json,base64;sys.argv=['x','4']
exec(open('/home/claude/sim2.py').read().split("    pg.goto(")[0]+'''    pg.add_init_script('self.DUMP=1');pg.goto('http://127.0.0.1:8123/yard/index.html?host&still=1&q=1');pg.wait_for_function('window.tv')
    for g in pg.evaluate("dispatchEvent(new KeyboardEvent('keydown',{key:'l'}));tv.GAMES.map(g=>g[0])"):
        d=pg.evaluate("""g=>{tv.loadGame(g);const o={map:[],g:null,out:null,sea:[]};tv.W.scene.traverse(m=>{if(!m.st)return;m.updateWorldMatrix(true,false);const q=m.geometry.parameters;if(m.st==='map'){const e=m.matrixWorld,p=m.geometry.attributes.position,v=[],c=Array.from(m.geometry.attributes.color.array,x=>+x.toFixed(4)),t=m.position.clone();for(let i=0;i<p.count;i++){t.fromBufferAttribute(p,i).applyMatrix4(e);v.push(+t.x.toFixed(4),+t.y.toFixed(4),+t.z.toFixed(4))}o.map.push({p:v,c})}else if(m.st==='ground')o.g={w:q.width,d:q.height,img:m.material.map.image.toDataURL('image/png')};else if(m.st==='out')o.out=m.hex;else o.sea.push({w:q.width,d:q.height,p:m.position.toArray(),c:'#'+m.material.color.getHexString()})});return o}""",g)
        if d['g']:open(f'/home/claude/bl/g_{g}.png','wb').write(base64.b64decode(d['g'].pop('img').split(',')[1]))
        json.dump(d,open(f'/home/claude/bl/m_{g}.json','w'));print(g,sum(len(m['p'])//9 for m in d['map']),d['g'],d['out'],d['sea'],flush=True)
    b.close()
''')
