// Draws the pictures in ../pics. Shapes: world-atlas and us-atlas (public domain maps). Flags: flag-icons (MIT).
// Needs: npm i world-atlas us-atlas topojson-client d3-geo flag-icons playwright. Run from the folder that has node_modules.
import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const req=createRequire(process.cwd()+'/'),out=process.argv[2],{feature}=req('topojson-client'),d3=req('d3-geo'),{chromium}=req(process.argv[3]||'playwright');
const W=feature(JSON.parse(fs.readFileSync(req.resolve('world-atlas/countries-50m.json'))),'countries').features,U=feature(JSON.parse(fs.readFileSync(req.resolve('us-atlas/states-10m.json'))),'states').features;
const shape=(set,name,keep=.01,far=12)=>{const f=set.find(x=>x.properties.name===name);if(!f)throw name;let ps=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;const P=c=>({type:'Polygon',coordinates:c});ps=ps.map(c=>[d3.geoArea(P(c)),c]).sort((a,b)=>b[0]-a[0]);const m=d3.geoCentroid(P(ps[0][1]));
  ps=ps.filter(p=>p[0]>=ps[0][0]*keep&&d3.geoDistance(m,d3.geoCentroid(P(p[1])))*57.3<far);const g={type:'MultiPolygon',coordinates:ps.map(p=>p[1])},pr=d3.geoMercator().rotate([-m[0],0]).fitExtent([[20,20],[620,460]],g);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><path d="'+d3.geoPath(pr)(g)+'" fill="#ffc53a" stroke="#05061f" stroke-width="2"/></svg>'};
const flag=(c,z)=>{const s=fs.readFileSync(path.join(path.dirname(req.resolve('flag-icons/package.json')),'flags/4x3/'+c+'.svg'),'utf8');return '<div style="width:640px;height:480px;overflow:hidden;position:relative"><img style="position:absolute;width:'+640*(z?z[2]:1)+'px;left:'+(z?-z[0]*640*z[2]+320:0)+'px;top:'+(z?-z[1]*480*z[2]+240:0)+'px" src="data:image/svg+xml;base64,'+Buffer.from(s).toString('base64')+'"></div>'};
const J={italy:shape(W,'Italy'),india:shape(W,'India'),chile:shape(W,'Chile',.004),norway:shape(W,'Norway',.003,9),uk:shape(W,'United Kingdom',.002),greece:shape(W,'Greece',.002),madagascar:shape(W,'Madagascar'),vietnam:shape(W,'Vietnam',.001),
 texas:shape(U,'Texas'),florida:shape(U,'Florida'),california:shape(U,'California'),louisiana:shape(U,'Louisiana'),
 f_jm:flag('jm'),f_gr:flag('gr'),f_kr:flag('kr'),f_ke:flag('ke'),f_br:flag('br'),f_ar:flag('ar'),f_za:flag('za'),f_lk:flag('lk'),
 z_ca:flag('ca',[.5,.5,2.6]),z_mx:flag('mx',[.5,.5,3]),z_al:flag('al',[.5,.4,2]),z_bt:flag('bt',[.5,.5,1.9]),
 japan:shape(W,'Japan',.002,11),thailand:shape(W,'Thailand'),cuba:shape(W,'Cuba',.005),iceland:shape(W,'Iceland'),nz:shape(W,'New Zealand',.006,9),portugal:shape(W,'Portugal',.02,4),france:shape(W,'France',.004),croatia:shape(W,'Croatia',.001),
 f_ch:flag('ch'),f_vn:flag('vn'),f_tr:flag('tr'),f_sg:flag('sg'),f_de:flag('de'),f_fi:flag('fi'),f_ph:flag('ph'),f_ie:flag('ie')};
const b=await chromium.launch(process.argv[4]?{executablePath:process.argv[4]}:{}),p=await b.newPage({viewport:{width:640,height:480}});
for(const k in J){const fl=k[1]==='_';await p.setContent('<body style="margin:0;background:transparent">'+J[k]);await p.waitForTimeout(60);await p.screenshot({path:path.join(out,k+(fl?'.jpg':'.png')),omitBackground:!fl,...(fl?{type:'jpeg',quality:82}:{})})}
await b.close();
