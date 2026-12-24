# look at a model from a few sides:  python3 view.py file.glb out.jpg
import sys
from playwright.sync_api import sync_playwright
H='''<body style="margin:0;background:#223"><script type="importmap">{"imports":{"three":"/build/node_modules/three/build/three.module.js","three/":"/build/node_modules/three/"}}</script><script type="module">
import*as T from'three';import{GLTFLoader}from'three/examples/jsm/loaders/GLTFLoader.js';import{MeshoptDecoder}from'three/examples/jsm/libs/meshopt_decoder.module.js';
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1500,750);document.body.append(R.domElement);R.setClearColor(0x1b2424);R.autoClear=false;const S=new T.Scene();S.add(new T.HemisphereLight(0xffffff,0x556677,2));const d=new T.DirectionalLight(0xffffff,2.5);d.position.set(2,3,4);S.add(d);
const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);L.load(FILE,g=>{const b=new T.Box3().setFromObject(g.scene),c=b.getCenter(new T.Vector3()),r=b.getSize(new T.Vector3()).length()/2;S.add(g.scene);R.clear();let k=0;for(const v of[[1,.35,1],[-1,.3,.8],[0,0,1],[1,0,0],[0,1,.01],[0,-1,.01],[-.6,-.7,-1],[.4,.8,-1]]){const x=(k%4)*375,y=k<4?375:0;k++;const cam=new T.PerspectiveCamera(30,1,r*.01,r*20);cam.position.set(...v).normalize().multiplyScalar(r*ZZ).add(c);cam.lookAt(c);R.setViewport(x,y,375,375);R.setScissor(x,y,375,375);R.setScissorTest(true);R.render(S,cam)}document.title='done'})
</script>'''
f,o=sys.argv[1:3];z=sys.argv[3] if len(sys.argv)>3 else '2.6'
open('/home/claude/orb/_v.html','w').write(H.replace('FILE',"'/orb/%s'"%f).replace('ZZ',z))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1500,'height':750});g.on('pageerror',lambda e:print(e));g.goto('http://localhost:8124/orb/_v.html');g.wait_for_function("document.title=='done'",timeout=60000);g.wait_for_timeout(300);g.screenshot(path=o,type='jpeg',quality=85,timeout=60000);b.close()
