import sys,json,re,io,urllib.parse as U,time,random,colorsys
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
D=json.load(open('/home/claude/orb/out/data.json'))
NAMES=[(t[1] if len(t)>1 and t[1] else t[0]) for g in D['g'] for s in g[3] for t in s[2]]
INIT='''(()=>{let q=[],t=0,id=0;window.requestAnimationFrame=f=>{q.push([++id,f]);return id};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};performance.now=()=>t;
window.step=(n,dt=33)=>{for(let k=0;k<n;k++){t+=dt;const c=q;q=[];window.__last=k===n-1;for(const[,f]of c)f(t)}return q.length};
window.skip=()=>{const R=orb.view.R,r=R.render.bind(R);if(R.__s)return;R.__s=1;R.render=(a,b)=>{if(window.__last)r(a,b)}}})()'''
def pic(name,w=330,h=250):
    random.seed(name);hh=random.random();im=Image.new('RGB',(w,h),tuple(int(255*c) for c in colorsys.hsv_to_rgb(hh,.45,.75)));d=ImageDraw.Draw(im)
    for i in range(7):
        x,y,r=random.random()*w,random.random()*h,random.random()*h*.4;d.ellipse([x-r,y-r,x+r,y+r],fill=tuple(int(255*c) for c in colorsys.hsv_to_rgb((hh+random.random()*.2)%1,.6,random.random()*.7+.3)))
    b=io.BytesIO();im.save(b,'JPEG',quality=80);return b.getvalue()
TXT=("The octopus is a soft-bodied, eight-limbed mollusc of the order Octopoda. The order consists of some 300 species and is grouped within the class Cephalopoda with squids, cuttlefish, and nautiloids. "
"Like other cephalopods, an octopus is bilaterally symmetric with two eyes and a beaked mouth at the centre point of the eight limbs. The soft body can radically alter its shape, enabling octopuses to squeeze through small gaps.\n"
"== Biology ==\nThe giant Pacific octopus is often cited as the largest known octopus species, with adults usually weighing around 15 kg. Octopuses have three hearts; a systemic heart that circulates blood around the body and two branchial hearts that pump it through each of the two gills. "
"The only known octopus to be banned from an aquarium was accused of squirting water at the lights and causing a short circuit. Nearly two-thirds of an octopus's neurons are in the nerve cords of its arms. Coffee was once thought to be the only thing that could wake an octopus in captivity.\n== See also ==\n* Squid is a thing that is long enough to be here if it were not filtered out.")
def api(route):
    u=route.request.url;p=U.urlparse(u);q={k:v[0] for k,v in U.parse_qs(p.query).items()}
    J=lambda o:route.fulfill(status=200,headers={'access-control-allow-origin':'*','content-type':'application/json'},body=json.dumps(o))
    T=lambda t,w=330:'https://thumb.wikimedia.org/x/%s/%dpx.jpg'%(U.quote(t),w)
    if 'thumb.wikimedia' in u or 'upload.wikimedia' in u:
        return route.fulfill(status=200,headers={'access-control-allow-origin':'*','content-type':'image/jpeg'},body=pic(p.path.split('/')[-2] if '/' in p.path else u))
    if '/feed/featured/' in u:
        pg=lambda t,d='A thing':{'title':t.replace(' ','_'),'titles':{'normalized':t},'description':d,'extract':'x','thumbnail':{'source':T(t)}}
        return J({'news':[{'story':'<!--x-->A magnitude 7.1 <b><a href="./2026_Chile_earthquake">earthquake</a></b> strikes off the coast of Chile, killing at least 12 people.','links':[pg('2026 Chile earthquake','Earthquake')]},{'story':'In cricket, <b><a href="./Boxing_Day_Test">Australia win the Ashes</a></b> with a game to spare.','links':[pg('Boxing Day Test','Cricket match')]},{'story':'NASA\'s <b><a href="./Artemis_III">Artemis III</a></b> spacecraft enters lunar orbit.','links':[pg('Artemis III','Moon mission')]}],
          'onthisday':[{'year':1914,'text':'The Christmas truce begins along the Western Front.','pages':[pg('Christmas truce')]},{'year':1968,'text':'Apollo 8 enters orbit around the Moon.','pages':[pg('Apollo 8')]}],'dyk':[{'html':'... that the <b><a href="./Emu">emu</a></b> won a war?','text':'... that the emu won a war?'}],
          'image':{'title':'File:X.jpg','thumbnail':{'source':T('potd',640)},'image':{'source':T('potd',1280)},'description':{'text':'A picture of the day with a caption long enough to wrap.'},'artist':{'text':'Somebody'},'license':{'type':'CC BY-SA 4.0'}}})
    if '/page/media-list/' in u:
        n=U.unquote(p.path.split('/')[-1]);S=lambda k:[{'src':'//thumb.wikimedia.org/x/%s%d/500px.jpg'%(U.quote(n),k),'scale':'1x'},{'src':'//thumb.wikimedia.org/x/%s%d/960px.jpg'%(U.quote(n),k),'scale':'2x'}]
        return J({'items':[{'title':'File:%s_%d.jpg'%(n,k),'type':'image','leadImage':k==0,'srcset':S(k),'caption':{'text':'A caption about this picture, number %d, which explains what you are looking at.'%k}} for k in range(5)]+[{'title':'File:%s.webm'%n,'type':'video','caption':{'text':'A clip of it moving.'}}]})
    a=q.get('action')
    if a=='parse':
        random.seed(q['page']);L=random.sample(NAMES,40);return J({'parse':{'text':'<div>'+''.join('<p><a href="/wiki/%s">%s</a></p>'%(U.quote(x.replace(' ','_')),x) for x in L)+'</div>'}})
    if q.get('prop')=='links':
        random.seed(q['titles']);return J({'query':{'pages':[{'title':q['titles'],'links':[{'title':x} for x in random.sample(NAMES,300)]}]}})
    if q.get('prop')=='videoinfo':
        return J({'query':{'pages':[{'title':t,'videoinfo':[{'url':'https://upload.wikimedia.org/x.webm','descriptionurl':'https://commons.wikimedia.org/','mime':'video/webm','duration':22,'thumburl':T(t,500),'derivatives':[],'extmetadata':{'Artist':{'value':'Jane Citizen'},'LicenseShortName':{'value':'CC BY-SA 4.0'}}}]} for t in q['titles'].split('|')]}})
    if q.get('generator')=='search' or q.get('generator')=='prefixsearch':
        random.seed(q.get('gsrsearch') or q.get('gpssearch'));L=random.sample(NAMES,14);return J({'query':{'pages':[{'title':x,'index':i+1,'description':'One short line about it','thumbnail':{'source':T(x)}} for i,x in enumerate(L)]}})
    if 'extracts' in q.get('prop',''):
        t=q['titles'];tx=TXT.replace('octopus',t.lower() if t!='Octopus' else 'octopus');
        if q.get('exintro'):tx=tx.split('\n')[0]
        return J({'query':{'pages':[{'title':t,'extract':tx,'description':'soft-bodied eight-limbed order of molluscs','thumbnail':{'source':T(t,960)},'pageimage':'%s_0.jpg'%t}]}})
    if 'pageimages' in q.get('prop',''):
        return J({'query':{'pages':[{'title':t,'description':'One short line about it','thumbnail':{'source':T(t)}} for t in q['titles'].split('|')]}})
    print('UNMOCKED',u[:150]);route.fulfill(status=404,body='')
class Page:
    def __init__(s,w=390,h=844,dpr=2,touch=True,hash='',man=True,flat=False):
        s.pw=sync_playwright().start();s.b=s.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-3d-apis'] if flat else ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=touch,is_mobile=touch);s.p=s.c.new_page();s.err=[]
        s.p.on('console',lambda m:s.err.append(m.type+': '+m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None);s.p.on('pageerror',lambda e:s.err.append('PAGEERROR '+str(e)[:600]))
        s.p.route(re.compile(r'https://.*'),api)
        if man:s.p.add_init_script(INIT)
        s.t0=time.time();s.p.goto('http://localhost:8123/orb/'+hash,wait_until='load')
    def ready(s):s.p.wait_for_function('window.orb',timeout=60000);s.p.evaluate('window.skip&&skip()')
    def step(s,n=1,dt=33):return s.p.evaluate('([n,d])=>step(n,d)',[n,dt])
    def shot(s,n):s.p.screenshot(path='/home/claude/orb/shots/%s.jpg'%n,type='jpeg',quality=82,timeout=60000)
    def ev(s,e,a=None):return s.p.evaluate(e,a)
    def wait(s,ms):s.p.wait_for_timeout(ms)
    def close(s):s.b.close();s.pw.stop()
