// The list of games, and one wrapper that makes them all behave the same way for the TV.
import{W,drop}from'./engine.js';import{random}from'./kit.js';import{sizzle,LEN}from'./sizzle.js';import{kitFor,TEAM,bull,ctf,sheep,tilt,speccy,cabana,rubbish}from'./games1.js';import{mow,swoop,brand,mud,flags,bombs}from'./games2.js';import{trolley}from'./trolley.js';import{food}from'./food.js';import{handball}from'./handball.js';import{wall}from'./wallball.js';import{cricket}from'./cricket.js';import{tennis}from'./tennis.js';import{servo}from'./servo.js';import{cleanup}from'./cleanup.js';import{panic}from'./panic.js';
// id, name, teams?, builder, how to play
export const GAMES=[
['sizzle','Sausage Sizzle',1,null,'Cook a snag, put it in bread, add onion or sauce if they asked, then serve it. Pinch from the other stall. Squawk at the seagull.'],
['servo','The Servo',1,servo,'Look at the ticket over each car. Fuel it, feed it, wipe it. Green drop is unleaded, yellow is diesel. Pull the nozzle out before it overflows. Either crew can do any job, and whoever does the most on a car gets the tip.'],
['bull','Bull Rush',0,bull,'Get to the other side without a bull touching you. Get caught and you turn into one. Jump over them or dive past. Last one standing gets a bonus.'],
['ctf','Capture the Flag',1,ctf,'Grab the other team\'s flag and carry it to your circle. Carriers are slower, so throw it to a mate. Get up high when the wave comes.'],
['sheep','Sheep Heist',1,sheep,'Chuck sheep in your pen before the shearer comes, about every 30 seconds. He banks them and the mob bolts. Dive to stop a thief. Gold counts as three.'],
['panic','Bin Night Panic',1,panic,'Two jobs. Sorters put scraps on the coloured squares, throwers toss them in the matching bin while its lid is open. Lids snap shut, bins roll past both crews. Swap jobs at half time.'],
['cabana','Cabana Wars',1,cabana,'Claim the most sand. Take gear from your crate and set it up. Pinch theirs and it becomes yours, up to nine pieces each. The tide is coming in.'],
['rubbish','Hard Rubbish',1,rubbish,'Load your ute with junk from the kerb. Couches are worth five, but you\'ll crawl unless someone stands beside you to help. Nick things off their ute too.'],
['food','Long Lunch',1,food,'Food fight! Every food throws differently. With empty hands, tap to catch what is coming. Four splats and you are covered. Wash off at the tap. When Nan looks out, freeze.'],
['cleanup','Council Cleanup',1,cleanup,'Get the good junk off the kerb, across the road and onto the glowing outlines. Wait on the median. Big things need two: grab an end each. First crew to fill the porch gets a bonus.'],
['mow','Mow Wars',1,mow,'Mow the most lawn in your colour. The big button is a boost. Ram people to spin them out, and dodge the sprinklers.'],
['swoop','Swooping Season',1,swoop,'One team rides between home and school, the other swoops them. Trees are safe, and your helmet blocks one hit. Swap at half time.'],
['trolley','Trolley Derby',1,trolley,'Fill your shopping list for a bonus. Full trolleys are slow but hit harder. Green bags give you a dirty trick for the small button. Raid their boot, and fight for the hot chook.'],
['mud','Stuck in the Mud',1,mud,'Taggers get you stuck. Teammates free you by running into you. Swap at half time.'],
['cricket','Backyard Cricket',1,cricket,'Both crews bat and field at once. Fielders bowl at the other crew\'s bin. Batters time the hit, then run to the esky and back for a run each way. Hit it over the fence: six and out. One hand, one bounce counts.'],
['tennis','Street Tennis',1,tennis,'Get to the ball and hit it. The closer you are, the harder it goes. Stick aims. Long rallies are worth more. Land it on an esky for a bonus. Four good hits loads a Grunt: a flaming shot that bowls people over.'],
['handball','Handball',0,handball,'Let it bounce once in your square, then hit it into someone else\'s. Stick aims. The small shot stays low, but only works on a low ball. Being King scores. Get out and you drop to Dunce.'],
['wall','Wall Ball',0,wall,'Throw at the bricks, catch the rebound. Catch it on the full and the thrower has to run. If you\'re running, touch the wall before another ball hits it, or cop a letter. Spell WALL and everyone gets free shots at you.'],
['tilt','Thong Tilt',0,tilt,'Grab coins on a giant thong that tips with everyone\'s weight. Dive into people to send them for a swim.'],
['speccy','Speccies',0,speccy,'Stand under the ring and catch the footy in the air. Jump off someone\'s head first for six points.'],
['brand','Brandings',0,brand,'Grab a ball and peg it at someone. Long shots are worth two. Don\'t hold it for more than four seconds.'],
['flags','Beach Flags',0,flags,'Stay still until the whistle, then sprint, jump the sand and dive for a flag. There\'s always one too few.'],
['bombs','Pool Bombs',0,bombs,'Climb up and jump in the pool. Higher is better, belly-flops score extra, and so does landing next to someone.']];
export const info=id=>GAMES.find(g=>g[0]===id);
export function build(id,scene,cues){const I=info(id);if(id==='sizzle'){const g=sizzle(scene,cues);g.G.len=LEN;g.team=true;g.TEAM=TEAM;g.names=['Red stall','Blue stall'];return g}
 const k=kitFor(scene,cues,!!I[2]),g=I[3](k);if(!g.M.cols)g.M.cols=k.cols;g.M.spawn=g.M.spawn||[[-5,1],[5,1],[-4,-1.6],[4,-1.6],[-6.5,2.4],[6.5,2.4],[-3,3],[3,3]];g.G=k.G;g.team=!!I[2];g.TEAM=TEAM;g.names=['Red team','Blue team'];
 const own={rigged:g.rigged};g.hooks.rigged=b=>own.rigged&&own.rigged(b);
 g.think=(b,dt)=>{const i=b.I;i.a=0;if(b.by){if(random()<dt*2.2)i.aE=1;return}if(!k.G.on||b.st!=='run'||(b.stuck&&id!=='flags')){i.x=i.y=0;return}g.bot(b,dt,i)};const up=g.update;g.update=dt=>{if(k.G.on&&!k.G.hold)k.G.t+=dt;up(dt)};return g}
export function cleanBody(b){if(b.hold)drop(b);b.by=null;b.move=null;b.seat=null;b.stuck=0;b.prone=0;b.slow=1;b.lowJump=1;b.role=null;b.as=null;b.pts=0;b.served=0;b.party=0;b.worn=null;b.boost=0;b.load=null;b.cg=null;b.home=0;b.wasBull=0;b.sp=0;b.spinT=0;b.boostT=0;b.wonk=0;b.mass=0;b.mag=0;b.spec=null;b.kx=b.kz=0;b.dive=0;b.cool=0;b.peak=0;b.ties=0;b.wait=0;b.got=0;b.shT=0;b.pin=0;b.shI=0;b.safe=0;b.st='run';if(b.bot)b.bot={}}
