/* Data and pictures for flagaskeat (Berries, leaves and mushrooms: ask before you eat what you find; Personal & Social,
   ages 4-5). The rule follows PHE / National Poisons Information Service, 'Keep your child safe in the garden': teach
   children not to eat anything they find outside without checking first; if a plant has been eaten, take it away, spit
   out what is left, never make the child sick, and keep a piece of the plant to show when getting advice. RHS: 'If it is
   not a food plant, do not eat it'. Birds can eat berries that make people ill, so a bird is no guide. */
const AEKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: found outside (0) or food a grown-up gave me (1) */
const FOUND=[['red berries on a bush','redbush',0],['an apple from my lunchbox','apple',1],['a mushroom in the grass','mush',0],
 ['a banana from home','banana',1],['shiny leaves','leaves',0],['seeds in a pod','pod',0]];
const BOXES=['Found outside: look, do not eat','Food my grown-up gave me'];
/* scene 2: look-alike pairs: [grew outside, grown-up's food]; the second of each pair is safe */
const TWINS=[{out:['dark berries on a bush','darkbush'],safe:['blueberries from the shop','punnet'],w:'berries'},
 {out:['a mushroom in the park','mush'],safe:['mushrooms from the shop','shopmush'],w:'mushroom'},
 {out:['leaves by the path','leaves'],safe:['salad leaves in a bowl','salad'],w:'leaves'}];
/* scene 3: what a friend says; ok = true when the right reply is yes */
const SAYS=[{t:'A bird ate one, so it is safe for us.',pic:'bird',ok:false,why:'Birds can eat some berries that make people very ill. A bird does not know what is safe for you.'},
 {t:'Just one tiny taste is fine.',pic:'redbush',ok:false,why:'Even a tiny bit of some plants can make you ill. Do not taste at all.'},
 {t:'It grows in our garden, so it is safe.',pic:'flower',ok:false,why:'Some garden plants can make you ill too. Ask before you eat anything that grows.'},
 {t:'My grown-up picked these blackberries and says they are safe to eat.',pic:'blackb',ok:true,why:'Yes. A trusted grown-up who knows the plant has said it is food.'}];
const REPLY=['Yes, we can eat it','No, ask a grown-up first'];
/* scene 4: the plan when someone has put a plant in their mouth; step = order, or a trap kind */
const PLAN=[['Spit it out',1],['Try to be sick','sick'],['Tell a grown-up now',2],['Keep it a secret','secret'],['Show the grown-up the plant',3],['Eat more to check','more']];
/* scene 5: a garden walk; leave = true for things to look at but not eat */
const WALK=[['red berries','redbush',true],['picnic sandwich','sandwich',false],['toadstool','mush',true],['purple flowers','flower',true],
 ['water bottle','bottle',false],['ivy berries','darkbush',true]];
const ASKS=[{q:'You find red berries in the park. What do you do?',a:'Look, do not eat, and ask a grown-up',o:[['Eat one to see','taste'],['Take some home to eat','taste']]},
 {q:'Berries on a bush look just like blueberries. Can you eat them?',a:'Not unless a grown-up says they are food',o:[['Yes, they look like food','looks'],['Yes, if they are blue','looks']]},
 {q:'A bird is eating berries from a bush. Are they safe for you?',a:'No, birds are different from people',o:[['Yes, birds know','bird'],['Yes, if it is a big bird','bird']]},
 {q:'Your friend put a mushroom from the grass in their mouth. What first?',a:'Spit it out and tell a grown-up',o:[['Try to be sick','sick'],['Keep it a secret','secret']]},
 {q:'Who can say a plant is safe to eat?',a:'A trusted grown-up who knows',o:[['My friend','friend'],['A bigger child','friend']]},
 {q:'The plant grows in your own garden. Can you eat its berries?',a:'Only if a grown-up says they are food',o:[['Yes, it is our garden','garden'],['Yes, one tiny taste','taste']]},
 {q:'You touched a mushroom on a walk. What do you do before your snack?',a:'Wash my hands',o:[['Lick my fingers','wash'],['Nothing, it is fine','wash']]}];
const INTRO=['Some things are food your grown-up gives you. Some things just grow outside. Drag each one to its box, or use the buttons.',
 'Some berries and mushrooms look just like food from the shop. Tap the one that is safe to eat.',
 'Your friend says something. Is it right? Choose what you say back.',
 'Oh no! A friend put a berry in their mouth. Make the plan: put three steps in order.',
 'A garden walk. Tap every thing to look at but not eat.'];
const ALT=['Six pictures: red berries, an apple, a mushroom, a banana, shiny leaves and seeds in a pod, and two boxes: found outside, and food my grown-up gave me.',
 'Two pictures side by side: dark berries on a bush and blueberries in a shop box.',
 'A friend with a speech bubble and a picture of what they are talking about.',
 'Six step cards and three empty plan boxes numbered 1, 2 and 3.',
 'A garden with red berries, a picnic sandwich, a toadstool, purple flowers, a water bottle and ivy berries.'];
const DONE=['Things that grow outside are for looking. Food your grown-up gives you is for eating.','It looks the same, but only a grown-up can tell. Eat the shop food, not the bush.','Birds, tiny tastes and our own garden do not make a plant safe. A grown-up who knows does.','Spit it out, tell a grown-up now, show them the plant. Never try to be sick.','Leave them all, then wash your hands before you eat your picnic.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const oval=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const box=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||1);g.fill()};
const tri=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
function bush(g,x,y,u,berry){oval(g,x-2*u,y,2.6*u,2.4*u,'#166534');oval(g,x+2*u,y+.2*u,2.6*u,2.4*u,'#15803d');oval(g,x,y-1.6*u,2.8*u,2.4*u,'#16a34a');
 [[-2.6,-.4],[-1,.8],[.6,-1.8],[2.2,.4],[1.2,1.4],[-.4,-.6],[3,-1]].forEach(([a,b])=>dot(g,x+a*u,y+b*u,.55*u,berry))}
/* picture k centred on (x,y), about s across; dk = dark theme */
function pic(g,k,x,y,s,dk){const u=s/10;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='redbush')bush(g,x,y,u,'#dc2626');
 if(k==='darkbush')bush(g,x,y,u,'#1e1b4b');
 if(k==='blackb'){g.fillStyle='#78350f';box(g,x-4*u,y+.4*u,8*u,3.4*u,'#b45309',u*.6);[[-2.4,-.4],[-.8,-1],[.8,-.4],[2.4,-1],[-1.6,.6],[1.6,.6]].forEach(([a,b])=>{dot(g,x+a*u,y+b*u,1*u,'#312e81');dot(g,x+(a-.3)*u,y+(b-.3)*u,.3*u,'#a5b4fc')})}
 if(k==='punnet'){box(g,x-4*u,y-.4*u,8*u,4*u,'#0ea5e9',u*.5);for(let i=-3;i<=3;i+=1.5)dot(g,x+i*u,y-.8*u,1*u,'#1e3a8a');for(let i=-2.2;i<=2.2;i+=1.5)dot(g,x+i*u,y-2*u,1*u,'#3730a3');
  g.fillStyle='#ffffff';g.font=`800 ${1.6*u}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('SHOP',x,y+1.8*u)}
 if(k==='mush'){box(g,x-1*u,y-.6*u,2*u,4*u,'#f5f5f4',u*.6);g.strokeStyle='#a8a29e';g.lineWidth=u*.25;rr(g,x-1*u,y-.6*u,2*u,4*u,u*.6);g.stroke();
  g.fillStyle='#dc2626';g.beginPath();g.ellipse(x,y-.6*u,4*u,2.8*u,0,Math.PI,0);g.closePath();g.fill();[[-2,-1.6],[0,-2.6],[2,-1.4],[-.8,-1]].forEach(([a,b])=>dot(g,x+a*u,y+b*u,.45*u,'#ffffff'))}
 if(k==='shopmush'){box(g,x-4.4*u,y,8.8*u,3.6*u,'#475569',u*.5);[[-2.4,-.2],[0,-.8],[2.4,-.2]].forEach(([a,b])=>{oval(g,x+a*u,y+b*u,1.6*u,1.1*u,'#e7e5e4');g.strokeStyle='#78716c';g.lineWidth=u*.2;g.beginPath();g.ellipse(x+a*u,y+b*u,1.6*u,1.1*u,0,0,7);g.stroke()});
  g.fillStyle='#ffffff';g.font=`800 ${1.6*u}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('SHOP',x,y+2.4*u)}
 if(k==='leaves'){[[-2,0,-.6],[1.6,-.6,.5],[0,1.6,0]].forEach(([a,b,r])=>{g.save();g.translate(x+a*u,y+b*u);g.rotate(r);oval(g,0,0,1.4*u,3.2*u,'#15803d');g.strokeStyle='#bbf7d0';g.lineWidth=u*.25;g.beginPath();g.moveTo(0,-2.8*u);g.lineTo(0,2.8*u);g.stroke();g.restore()})}
 if(k==='salad'){oval(g,x,y+1.2*u,4.4*u,2.2*u,'#f59e0b');[[-2,-.4],[0,-1.2],[2,-.4],[-1,.2],[1,.2]].forEach(([a,b])=>oval(g,x+a*u,y+b*u,1.4*u,1*u,'#4ade80'));box(g,x-4.4*u,y+1.2*u,8.8*u,.6*u,'#b45309')}
 if(k==='apple'){oval(g,x-1*u,y+.6*u,2.4*u,2.8*u,'#dc2626');oval(g,x+1*u,y+.6*u,2.4*u,2.8*u,'#ef4444');g.strokeStyle='#78350f';g.lineWidth=u*.5;g.beginPath();g.moveTo(x,y-2*u);g.lineTo(x+.4*u,y-3.4*u);g.stroke();oval(g,x+1.4*u,y-2.8*u,1*u,.5*u,'#16a34a')}
 if(k==='banana'){g.strokeStyle='#eab308';g.lineWidth=u*2;g.beginPath();g.arc(x,y-3*u,4.4*u,.35*Math.PI,.85*Math.PI);g.stroke();g.strokeStyle='#78350f';g.lineWidth=u*.5;g.beginPath();g.arc(x,y-3*u,4.4*u,.33*Math.PI,.35*Math.PI);g.stroke()}
 if(k==='pod'){g.save();g.translate(x,y);g.rotate(-.3);oval(g,0,0,4.4*u,1.6*u,'#65a30d');[-2.4,-.8,.8,2.4].forEach(a=>dot(g,a*u,0,.8*u,'#d9f99d'));g.restore()}
 if(k==='flower'){g.strokeStyle='#15803d';g.lineWidth=u*.5;g.beginPath();g.moveTo(x,y+4.4*u);g.lineTo(x,y-3.6*u);g.stroke();[-3,-1.6,-.2,1.2,2.6].forEach((b,i)=>{oval(g,x+(i%2?.8:-.8)*u,y+b*u,1*u,.8*u,'#a21caf');dot(g,x+(i%2?.8:-.8)*u,y+b*u,.25*u,'#fdf4ff')})}
 if(k==='bird'){oval(g,x,y+.6*u,3*u,2.2*u,'#92400e');dot(g,x+2.4*u,y-1.2*u,1.6*u,'#92400e');oval(g,x+.4*u,y+1.6*u,1.6*u,1*u,'#fb923c');tri(g,'#f59e0b',[[x+3.8*u,y-1.4*u],[x+5*u,y-.8*u],[x+3.8*u,y-.6*u]]);dot(g,x+2.8*u,y-1.6*u,.35*u,INK);
  tri(g,'#78350f',[[x-2.6*u,y],[x-4.8*u,y-1.2*u],[x-4*u,y+1*u]]);dot(g,x+4.6*u,y-2.6*u,.6*u,'#dc2626')}
 if(k==='sandwich'){box(g,x-4*u,y-2.6*u,8*u,2*u,'#fcd34d',u*.8);box(g,x-4.4*u,y-.8*u,8.8*u,1*u,'#16a34a',u*.4);box(g,x-4*u,y+.1*u,8*u,.8*u,'#ef4444',u*.3);box(g,x-4*u,y+.8*u,8*u,2*u,'#fcd34d',u*.8)}
 if(k==='bottle'){box(g,x-1.6*u,y-2.4*u,3.2*u,6.6*u,'#38bdf8',u*.8);box(g,x-.9*u,y-4*u,1.8*u,1.8*u,'#0369a1',u*.3);box(g,x-1.6*u,y-.2*u,3.2*u,1.6*u,'#e0f2fe')}
 if(k==='friend'){dot(g,x,y-1*u,3*u,'#d6a77a');box(g,x-3.2*u,y-4.4*u,6.4*u,2*u,'#7c2d12',u);dot(g,x-1.1*u,y-1.2*u,.4*u,INK);dot(g,x+1.1*u,y-1.2*u,.4*u,INK);g.strokeStyle=INK;g.lineWidth=u*.35;g.beginPath();g.arc(x,y-.2*u,1.2*u,.2*Math.PI,.8*Math.PI);g.stroke();box(g,x-3*u,y+2.2*u,6*u,2.6*u,'#2563eb',u)}
 g.restore();void dk}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,FOUND,BOXES,TWINS,SAYS,REPLY,PLAN,WALK,ASKS,INTRO,ALT,DONE,rr,lines,pic}})();
