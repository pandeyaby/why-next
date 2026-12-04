/* Data and pictures for flagfoodsrc (Where our food comes from: plants and animals; Science, ages 5-6). National
   Curriculum Year 2 'Living things and their habitats': animals obtain their food from plants and other animals (a simple
   food chain); KS1 Design and Technology: understand where food comes from. The mix-ups come from the British Nutrition
   Foundation 2017 Healthy Eating Week survey of 5,040 UK children: 29% of 5-7s said cheese comes from plants, 22% said
   pasta comes from animals, 20% said chips come from animals and 18% said fish fingers are made from chicken. */
const FDKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: trace a food back; each link = [right answer, three choices]; end 0 = plant, 1 = animal */
const TRACE=[{food:'cheese',links:[['milk',['bread','milk','apples']],['a cow',['a shop','a tree','a cow']]],end:1},
 {food:'bread',links:[['flour',['flour','butter','milk']],['wheat',['an egg','wheat','a bakery']]],end:0},
 {food:'chips',links:[['potatoes',['chicken','a factory','potatoes']]],end:0}];
const SELLER=['a shop','a bakery','a factory'];
/* scene 2: [food, picture, 0 plant / 1 animal, what it is made from] */
const FOODS=[['pasta','pasta',0,'wheat'],['yoghurt','yoghurt',1,'milk from a cow'],['popcorn','popcorn',0,'maize seeds'],
 ['an egg','egg',1,'a hen'],['jam','jam',0,'fruit and sugar'],['honey','honey',1,'bees']];
const BINS=['From a plant','From an animal'];
/* scene 3: food chains, first link to last; trap cards are not part of any chain */
const CHAINS=[['grass','a cow','milk','me'],['flowers','a bee','honey','me']];
const TRAPS=['a shop','a fridge'];
/* scene 4: match each food to what it was before */
const MATCH=[['chips','potato'],['fish fingers','fish'],['popcorn','maize'],['yoghurt','milk']];
const DECOY='chicken';
/* scene 5: mixed foods; [part, 0 plant / 1 animal, made from] */
const DISHES=[{name:'pizza',parts:[['base',0,'wheat flour'],['tomato sauce',0,'tomatoes'],['cheese',1,'milk']]},
 {name:'fish fingers',parts:[['fish inside',1,'fish such as cod'],['crumbs outside',0,'wheat bread']]}];
const ASKS=[{q:'Where does cheese come from?',a:'Milk, from an animal such as a cow',o:[['A plant','plant'],['The shop','shop']]},
 {q:'Where does pasta come from?',a:'Wheat, a plant',o:[['An animal','animal'],['The cupboard','shop']]},
 {q:'Chips are made from…',a:'Potatoes, a plant',o:[['Chicken','animal'],['A factory, so nothing grew','shop']]},
 {q:'What are fish fingers made from inside?',a:'Fish',o:[['Chicken','looks'],['Bread only','looks']]},
 {q:'A cow gives us milk. What does the cow eat?',a:'Grass, a plant',o:[['Milk','chain'],['Nothing, it just makes milk','chain']]},
 {q:'A cheese pizza is made from…',a:'Plants and an animal: wheat, tomatoes and milk',o:[['Only plants','mixed'],['Only an animal','mixed']]},
 {q:'Honey comes from…',a:'Bees, which are animals',o:[['A plant, it is sweet','plant'],['A jar factory','shop']]}];
const INTRO=['Where does it come from? Pick what each food was made from, step by step, back to a plant or an animal.',
 'Put each food in its box: from a plant or from an animal. Drag it, or use the buttons.',
 'Make a food chain. Tap the cards in order, from the start of the chain to you.',
 'Food can look different from what it was. Tap a food, then tap what it was before.',
 'Some foods are made from plants and animals together. Tap each part, then plant or animal.'];
const ALT=['A food card, an arrow and three choices of what it was made from.',
 'Six foods: pasta, yoghurt, popcorn, an egg, jam and honey, and two boxes: from a plant and from an animal.',
 'Four empty boxes joined by arrows, and cards: grass, a cow, milk, me, flowers, a bee, honey, a shop and a fridge.',
 'Foods on the left: chips, fish fingers, popcorn and yoghurt. What they were before on the right: potato, fish, maize, milk and chicken.',
 'A pizza with a base, tomato sauce and cheese, and fish fingers with fish inside and crumbs outside.'];
const DONE=['Cheese, milk, cow: an animal. Bread, flour, wheat, and chips, potatoes: plants.',
 'Pasta, popcorn and jam come from plants. Yoghurt, eggs and honey come from animals.',
 'Grass, cow, milk, me. Flowers, bee, honey, me. The animals eat plants first.',
 'Chips were potatoes, fish fingers were fish, popcorn was maize and yoghurt was milk.',
 'A pizza and fish fingers come from plants and animals together.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const C=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const B=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||1);g.fill()};
const P=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
function stalk(g,x,y,u,col){g.strokeStyle='#65a30d';g.lineWidth=u*.5;g.beginPath();g.moveTo(x,y+4*u);g.lineTo(x,y-1*u);g.stroke();for(let k=0;k<4;k++){E(g,x-.7*u,y-1*u-k*1.2*u,.7*u,.5*u,col);E(g,x+.7*u,y-1.4*u-k*1.2*u,.7*u,.5*u,col)}}
/* picture for a word, centred on (x,y), about s across */
const DRAW={
 'cheese':(g,x,y,u)=>{P(g,'#facc15',[[x-4*u,y+2.4*u],[x+4*u,y+2.4*u],[x+4*u,y-1*u],[x-4*u,y-3*u]]);C(g,x-1.6*u,y,.7*u,'#ca8a04');C(g,x+1.8*u,y+1*u,.5*u,'#ca8a04')},
 'milk':(g,x,y,u)=>{B(g,x-2.2*u,y-2*u,4.4*u,6*u,'#e0f2fe',u*.6);P(g,'#0369a1',[[x-2.2*u,y-2*u],[x,y-4.2*u],[x+2.2*u,y-2*u]]);B(g,x-2.2*u,y,4.4*u,1.4*u,'#0369a1')},
 'a cow':(g,x,y,u)=>{B(g,x-4*u,y-1.6*u,7*u,3.8*u,'#f8fafc',u);C(g,x-1.6*u,y,1*u,INK);C(g,x+1.4*u,y-.6*u,.8*u,INK);B(g,x+2.4*u,y-3*u,2.6*u,2.6*u,'#f8fafc',u*.6);E(g,x+3.8*u,y-1.2*u,1.2*u,.8*u,'#f9a8d4');
  g.strokeStyle='#475569';g.lineWidth=u*.7;[-3,-1,1,2.6].forEach(a=>{g.beginPath();g.moveTo(x+a*u,y+2.2*u);g.lineTo(x+a*u,y+4.2*u);g.stroke()});g.lineWidth=u*.25;rr(g,x-4*u,y-1.6*u,7*u,3.8*u,u);g.stroke()},
 'bread':(g,x,y,u)=>{E(g,x,y-1*u,4*u,2.4*u,'#d97706');B(g,x-4*u,y-1*u,8*u,3.6*u,'#d97706',u*.6);E(g,x,y-1*u,3*u,1.4*u,'#fcd34d')},
 'flour':(g,x,y,u)=>{B(g,x-3*u,y-3*u,6*u,7*u,'#f5f5f4',u);g.strokeStyle='#a8a29e';g.lineWidth=u*.3;rr(g,x-3*u,y-3*u,6*u,7*u,u);g.stroke();stalk(g,x,y-.4*u,u*.6,'#ca8a04')},
 'wheat':(g,x,y,u)=>{[-2,0,2].forEach(a=>stalk(g,x+a*u,y,u,'#ca8a04'))},
 'chips':(g,x,y,u)=>{P(g,'#dc2626',[[x-3*u,y-.5*u],[x+3*u,y-.5*u],[x+2.2*u,y+4*u],[x-2.2*u,y+4*u]]);[-2,-1,0,1,2].forEach((a,i)=>B(g,x+a*u-.4*u,y-4*u+(i%2)*u,.9*u,4*u,'#fcd34d',u*.2))},
 'potatoes':(g,x,y,u)=>{E(g,x-1.6*u,y+.6*u,2.6*u,2*u,'#a16207');E(g,x+1.8*u,y-.4*u,2.4*u,1.8*u,'#b45309');C(g,x-2*u,y,.3*u,'#78350f');C(g,x+2*u,y-.8*u,.3*u,'#78350f')},
 'pasta':(g,x,y,u)=>{E(g,x,y+1.6*u,4.4*u,1.6*u,'#e5e7eb');g.strokeStyle='#eab308';g.lineWidth=u*.7;for(let k=0;k<4;k++){g.beginPath();g.arc(x+(k-1.5)*1.4*u,y,1.6*u,Math.PI,0);g.stroke()}},
 'yoghurt':(g,x,y,u)=>{P(g,'#f472b6',[[x-3*u,y-2*u],[x+3*u,y-2*u],[x+2.2*u,y+4*u],[x-2.2*u,y+4*u]]);B(g,x-3.4*u,y-3*u,6.8*u,1.2*u,'#e5e7eb',u*.3)},
 'popcorn':(g,x,y,u)=>{P(g,'#dc2626',[[x-3*u,y],[x+3*u,y],[x+2.2*u,y+4.4*u],[x-2.2*u,y+4.4*u]]);[[-2,-.6],[0,-1.2],[2,-.6],[-1,-2.4],[1,-2.4],[0,-3.4]].forEach(([a,b])=>C(g,x+a*u,y+b*u,1.1*u,'#fef9c3'))},
 'egg':(g,x,y,u)=>{E(g,x,y,2.6*u,3.4*u,'#fde68a');g.strokeStyle='#b45309';g.lineWidth=u*.25;g.beginPath();g.ellipse(x,y,2.6*u,3.4*u,0,0,7);g.stroke()},
 'jam':(g,x,y,u)=>{B(g,x-2.6*u,y-2*u,5.2*u,6*u,'#be123c',u*.8);B(g,x-3*u,y-3.4*u,6*u,1.6*u,'#fde68a',u*.4);B(g,x-1.6*u,y,3.2*u,2*u,'#fff1f2',u*.3)},
 'honey':(g,x,y,u)=>{B(g,x-2.8*u,y-2*u,5.6*u,6*u,'#f59e0b',u*.8);B(g,x-3.2*u,y-3.4*u,6.4*u,1.6*u,'#78350f',u*.4);DRAW['a bee'](g,x+2.6*u,y-3.8*u,u*.4)},
 'grass':(g,x,y,u)=>{g.fillStyle='#16a34a';for(let k=-4;k<=4;k+=1.3){g.beginPath();g.moveTo(x+k*u-.6*u,y+3*u);g.lineTo(x+k*u+.3*u,y-2.6*u-(k%2?u:0));g.lineTo(x+k*u+.6*u,y+3*u);g.fill()}},
 'flowers':(g,x,y,u)=>{[[-2.4,'#e11d48'],[0,'#7c3aed'],[2.4,'#ea580c']].forEach(([a,c])=>{g.strokeStyle='#15803d';g.lineWidth=u*.4;g.beginPath();g.moveTo(x+a*u,y+4*u);g.lineTo(x+a*u,y-1*u);g.stroke();
  for(let k=0;k<5;k++)C(g,x+a*u+Math.cos(k*1.26)*1.1*u,y-1.6*u+Math.sin(k*1.26)*1.1*u,.75*u,c);C(g,x+a*u,y-1.6*u,.6*u,'#facc15')})},
 'a bee':(g,x,y,u)=>{E(g,x-1.4*u,y-2.4*u,1.6*u,1.2*u,'#bae6fd');E(g,x+1.4*u,y-2.4*u,1.6*u,1.2*u,'#bae6fd');E(g,x,y,3.4*u,2.2*u,'#facc15');B(g,x-1.6*u,y-2.1*u,1*u,4.2*u,INK);B(g,x+.6*u,y-2.1*u,1*u,4.2*u,INK);C(g,x+3*u,y-.4*u,.4*u,INK)},
 'me':(g,x,y,u)=>{C(g,x,y-2*u,2.4*u,'#d6a77a');B(g,x-2.4*u,y-4.6*u,4.8*u,1.6*u,'#7c2d12',u*.6);C(g,x-.9*u,y-2.2*u,.35*u,INK);C(g,x+.9*u,y-2.2*u,.35*u,INK);B(g,x-2.6*u,y+.6*u,5.2*u,4*u,'#2563eb',u)},
 'a shop':(g,x,y,u)=>{B(g,x-4*u,y-1*u,8*u,5*u,'#e2e8f0',u*.3);P(g,'#dc2626',[[x-4.6*u,y-1*u],[x+4.6*u,y-1*u],[x+3.6*u,y-3.4*u],[x-3.6*u,y-3.4*u]]);B(g,x-1*u,y+1*u,2*u,3*u,'#475569')},
 'a fridge':(g,x,y,u)=>{B(g,x-2.6*u,y-4.4*u,5.2*u,8.8*u,'#cbd5e1',u*.6);B(g,x-2.6*u,y-1.2*u,5.2*u,.4*u,'#64748b');B(g,x+1.4*u,y-3.6*u,.5*u,1.6*u,'#475569');B(g,x+1.4*u,y,.5*u,2*u,'#475569')},
 'fish':(g,x,y,u)=>{E(g,x-.6*u,y,3.4*u,2*u,'#0ea5e9');P(g,'#0284c7',[[x+2.2*u,y],[x+4.4*u,y-2*u],[x+4.4*u,y+2*u]]);C(g,x-2.6*u,y-.4*u,.45*u,INK)},
 'maize':(g,x,y,u)=>{E(g,x,y,1.8*u,3.6*u,'#facc15');for(let k=-2;k<=2;k++)B(g,x-1.6*u,y+k*1.2*u,3.2*u,.2*u,'#ca8a04');P(g,'#65a30d',[[x,y+4*u],[x-3*u,y-2*u],[x-1*u,y+1*u]]);P(g,'#65a30d',[[x,y+4*u],[x+3*u,y-2*u],[x+1*u,y+1*u]])},
 'chicken':(g,x,y,u)=>{E(g,x,y+.6*u,3.2*u,2.4*u,'#e7e5e4');C(g,x+2.4*u,y-2*u,1.6*u,'#e7e5e4');P(g,'#dc2626',[[x+1.6*u,y-3.4*u],[x+2.4*u,y-4.4*u],[x+3.2*u,y-3.4*u]]);P(g,'#f59e0b',[[x+3.8*u,y-2.2*u],[x+5*u,y-1.8*u],[x+3.8*u,y-1.4*u]]);C(g,x+2.8*u,y-2.2*u,.35*u,INK);
  g.strokeStyle='#57534e';g.lineWidth=u*.35;g.beginPath();g.ellipse(x,y+.6*u,3.2*u,2.4*u,0,0,7);g.stroke();g.beginPath();g.arc(x+2.4*u,y-2*u,1.6*u,0,7);g.stroke()},
 'apples':(g,x,y,u)=>{C(g,x-1.8*u,y+.6*u,2.4*u,'#dc2626');C(g,x+1.8*u,y+.6*u,2.4*u,'#ef4444');E(g,x+1.8*u,y-2.4*u,1*u,.5*u,'#16a34a')},
 'a tree':(g,x,y,u)=>{B(g,x-.8*u,y,1.6*u,4.4*u,'#78350f');C(g,x,y-1.6*u,3.4*u,'#16a34a');C(g,x-2*u,y,2*u,'#15803d');C(g,x+2*u,y,2*u,'#15803d')},
 'butter':(g,x,y,u)=>{B(g,x-4*u,y-1*u,8*u,3.4*u,'#fde047',u*.5);B(g,x-4*u,y-1*u,8*u,1*u,'#facc15',u*.5)},
 'a factory':(g,x,y,u)=>{B(g,x-4.4*u,y-.6*u,8.8*u,4.6*u,'#94a3b8',u*.3);B(g,x+1.6*u,y-4.4*u,1.6*u,4*u,'#64748b');P(g,'#94a3b8',[[x-4.4*u,y-.6*u],[x-4.4*u,y-2.6*u],[x-1.4*u,y-.6*u]]);P(g,'#94a3b8',[[x-1.4*u,y-.6*u],[x-1.4*u,y-2.6*u],[x+1.6*u,y-.6*u]])},
 'potato':(g,x,y,u)=>DRAW.potatoes(g,x,y,u),
 'an egg':(g,x,y,u)=>DRAW.egg(g,x,y,u),
 'a bakery':(g,x,y,u)=>DRAW['a shop'](g,x,y,u),
 'fish fingers':(g,x,y,u)=>{[-1.6,0,1.6].forEach(b=>B(g,x-4*u,y+b*u-.6*u,8*u,1.3*u,'#ea580c',u*.4))},
 'pizza':(g,x,y,u)=>{C(g,x,y,4.4*u,'#d97706');C(g,x,y,3.6*u,'#dc2626');[[-1.6,-1],[1.4,-1.6],[0,1.6],[2,1],[-2,1.4]].forEach(([a,b])=>E(g,x+a*u,y+b*u,1*u,.7*u,'#fde047'))}};
function pic(g,k,x,y,s){const f=DRAW[k];if(!f)return;g.save();g.lineCap='round';g.lineJoin='round';f(g,x,y,s/10);g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TRACE,SELLER,FOODS,BINS,CHAINS,TRAPS,MATCH,DECOY,DISHES,ASKS,INTRO,ALT,DONE,rr,lines,pic}})();
