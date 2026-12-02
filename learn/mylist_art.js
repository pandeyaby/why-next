/* Data and pictures for flagmylist (Writing a list: one thing on each line; English, ages 4-5). A list is a form of
   writing with its own features: a heading that says what it is for, one thing on each line from the same left edge,
   naming words rather than sentences, any order unless the job needs one (unlike instructions), and ticking off.
   National Literacy Strategy Framework for Teaching (DfEE 1998), Year 1 Term 1 non-fiction 'signs, labels, captions,
   lists, instructions' and T15 'to make simple lists for planning, reminding, etc.'; Developing Early Writing (DfEE
   2001): by the end of Reception, 'attempt writing for different purposes, using features of different forms such as
   lists, stories and instructions'. */
const MLKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* names shown under each picture */
const NAME={apple:'apple',cup:'cup',hat:'sun hat',rug:'rug',sandwich:'sandwich',banana:'banana',soap:'soap',towel:'towel',duck:'duck',spade:'spade',bucket:'bucket',milk:'milk',eggs:'eggs',bread:'bread',teddy:'teddy',book:'book',pillow:'pillow'};
/* scene 1: which heading? Towel is on two lists, so only the heading says which job */
const HEADS=['Bed time','Bath time','Beach'];
const UNNAMED=[{items:['towel','spade','bucket'],to:2,odd:{0:'spade',1:'spade'}},{items:['teddy','book','pillow'],to:0,odd:{1:'pillow',2:'pillow'}},{items:['towel','soap','duck'],to:1,odd:{0:'soap',2:'soap'}}];
/* scene 2: write each picnic thing on its own line */
const PACK=['rug','apple','cup','banana'];
/* scene 3: the list word or a whole sentence? ok = index of the list word */
const PAIRSW=[{pic:'milk',opts:['milk','I need to get some milk.'],ok:0},{pic:'eggs',opts:['We must buy six eggs.','eggs'],ok:1},{pic:'bread',opts:['bread','Can we get bread?'],ok:0}];
/* scene 4: muddled order; list = order does not matter */
const PAPERS=[{title:'Shop list',lines:['eggs','bread','milk'],list:1,why:'A list can go in any order. You still get eggs, bread and milk.'},
 {title:'How to make a sandwich',lines:['1. Eat it.','2. Put in the jam.','3. Get two slices of bread.'],list:0,why:'Steps must go in order. You cannot eat the sandwich before you make it.'},
 {title:'Picnic',lines:['cup','rug','apple'],list:1,why:'Rug at the top or the bottom, you still pack it. Lists can go in any order.'},
 {title:'Brushing teeth',lines:['1. Rinse.','2. Brush.','3. Put on toothpaste.'],list:0,why:'Toothpaste goes on before you brush. These steps are muddled.'}];
/* scene 5: tick off what is in the basket; milk is found last */
const SHOP=['bread','milk','eggs','apple'],FOUND=['bread','eggs','apple'];
const ASKS=[{q:'Gran finds a list: towel, soap, duck. What should it have at the top?',a:'A heading, like Bath time',o:[['Nothing, the things are enough','head'],['A full stop','sent']]},
 {q:'How do you write the things on a list?',a:'One thing on each line',o:[['All on one long line','line'],['Anywhere on the page','line']]},
 {q:'Which is the best line for a shop list?',a:'milk',o:[['I need to get some milk.','sent'],['Milk is in a carton.','sent']]},
 {q:'Mum moves bread to the top of the shop list. What happens?',a:'It still works: any order is fine',o:[['The list is wrong now','order'],['She must start again','order']]},
 {q:'You have the bread but not the milk yet. What do you tick?',a:'Only bread',o:[['Bread and milk','tick'],['Everything','tick']]},
 {q:'Which needs its lines in the right order?',a:'Steps for making a sandwich',o:[['A shop list','order'],['A picnic list','order']]}];
const INTRO=['Three lists have lost their headings. Pick the heading for each list.',
 'Write the picnic list. Drag each thing onto its own line, or use the buttons.',
 'A list just needs the naming word. Tap the one to write on the shop list.',
 'These papers got muddled. Is each one still OK, or is it muddled?',
 'At the shop, tick each thing that is in the basket. Then find what is left.'];
const ALT=['Three lists with no heading. One has towel, spade and bucket. One has teddy, book and pillow. One has towel, soap and duck. Three heading cards: Bed time, Bath time, Beach.',
 'A note pad with the heading Picnic and four empty lines. Four cards to write: rug, apple, cup and banana.',
 'A shop list and a picture of the next thing. Two cards: the naming word, and a whole sentence.',
 'Four papers with their lines mixed up: two lists and two sets of steps.',
 'A shop list with bread, milk, eggs and apple, and a basket with bread, eggs and an apple in it.'];
const DONE=['Towel was on two lists. Only the heading told you which job each list is for.','One thing on each line, all starting at the left edge, so your eye runs down the list.','Naming words only: milk, eggs, bread. No sentences, so no full stops.','Lists can go in any order. Steps cannot.','Ticks show what you have. The one with no tick is what you still need.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const oval=(g,x,y,a,b,c,t)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t||0,0,7);g.fill()};
const box=(g,x,y,w,h,c,r)=>{g.fillStyle=c;path(g,x,y,w,h,r||2);g.fill()};
/* picture k centred on (x,y), about s across; dk = dark theme */
function pic(g,k,x,y,s,dk){const u=s/10;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='apple'){dot(g,x,y+.6*u,3.4*u,'#dc2626');box(g,x-.3*u,y-4*u,.6*u,1.8*u,'#78350f');oval(g,x+1.2*u,y-3.4*u,1.2*u,.6*u,'#16a34a',-.5)}
 if(k==='cup'){g.fillStyle='#2563eb';g.beginPath();g.moveTo(x-3*u,y-2.6*u);g.lineTo(x+2.2*u,y-2.6*u);g.lineTo(x+1.6*u,y+3*u);g.lineTo(x-2.4*u,y+3*u);g.closePath();g.fill();g.strokeStyle='#2563eb';g.lineWidth=u*.8;g.beginPath();g.arc(x+2.4*u,y,1.4*u,-1.3,1.3);g.stroke()}
 if(k==='hat'){oval(g,x,y+1.4*u,4.6*u,1.3*u,'#eab308');oval(g,x,y-.2*u,2.4*u,2.2*u,'#ca8a04');box(g,x-2.3*u,y+.2*u,4.6*u,.8*u,'#dc2626')}
 if(k==='rug'){box(g,x-4*u,y-2.6*u,8*u,5.2*u,'#dc2626',u*.4);g.fillStyle=PALE;[-2,0,2].forEach(d=>g.fillRect(x+d*u-.4*u,y-2.6*u,.8*u,5.2*u))}
 if(k==='sandwich'){g.fillStyle='#fbbf24';g.beginPath();g.moveTo(x-3.8*u,y+2.6*u);g.lineTo(x+3.8*u,y+2.6*u);g.lineTo(x,y-3.4*u);g.closePath();g.fill();g.strokeStyle='#16a34a';g.lineWidth=u*.7;g.beginPath();g.moveTo(x-2.8*u,y+1.4*u);g.lineTo(x+2.8*u,y+1.4*u);g.stroke()}
 if(k==='banana'){g.strokeStyle='#eab308';g.lineWidth=u*1.8;g.beginPath();g.arc(x,y-3*u,5*u,.5,2.6);g.stroke()}
 if(k==='soap'){box(g,x-3.2*u,y-1.4*u,6.4*u,3.6*u,'#ec4899',u*1.2);[[-2,-3.2,.9],[.6,-3.8,.7],[2.4,-2.8,.6]].forEach(([a,b,r])=>{g.strokeStyle='#38bdf8';g.lineWidth=u*.35;g.beginPath();g.arc(x+a*u,y+b*u,r*u,0,7);g.stroke()})}
 if(k==='towel'){box(g,x-3*u,y-3.4*u,6*u,7*u,'#0d9488',u*.5);box(g,x-3*u,y-3.4*u,6*u,1.6*u,'#115e59',u*.5);g.fillStyle=PALE;g.fillRect(x-3*u,y+2*u,6*u,.5*u)}
 if(k==='duck'){oval(g,x-.6*u,y+1*u,3.2*u,2*u,'#facc15');dot(g,x+1.8*u,y-1.8*u,1.6*u,'#facc15');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+3.1*u,y-2*u);g.lineTo(x+4.6*u,y-1.5*u);g.lineTo(x+3.1*u,y-1*u);g.closePath();g.fill();dot(g,x+2.1*u,y-2.2*u,.35*u,INK)}
 if(k==='spade'){box(g,x-.4*u,y-4.4*u,.8*u,5*u,'#78350f');g.fillStyle='#dc2626';g.beginPath();g.moveTo(x-2*u,y+.4*u);g.lineTo(x+2*u,y+.4*u);g.quadraticCurveTo(x+2*u,y+4*u,x,y+4.4*u);g.quadraticCurveTo(x-2*u,y+4*u,x-2*u,y+.4*u);g.fill()}
 if(k==='bucket'){g.fillStyle='#2563eb';g.beginPath();g.moveTo(x-3.2*u,y-2*u);g.lineTo(x+3.2*u,y-2*u);g.lineTo(x+2.4*u,y+3.6*u);g.lineTo(x-2.4*u,y+3.6*u);g.closePath();g.fill();g.strokeStyle=dk?PALE:INK;g.lineWidth=u*.4;g.beginPath();g.arc(x,y-2*u,3*u,Math.PI,0);g.stroke()}
 if(k==='milk'){box(g,x-2.2*u,y-2*u,4.4*u,6*u,'#e2e8f0',u*.3);g.fillStyle='#e2e8f0';g.beginPath();g.moveTo(x-2.2*u,y-2*u);g.lineTo(x,y-4.2*u);g.lineTo(x+2.2*u,y-2*u);g.closePath();g.fill();box(g,x-2.2*u,y,4.4*u,1.6*u,'#2563eb');g.strokeStyle=RULE;g.lineWidth=u*.25;path(g,x-2.2*u,y-2*u,4.4*u,6*u,u*.3);g.stroke()}
 if(k==='eggs'){[-2.2,0,2.2].forEach(d=>{oval(g,x+d*u,y,1.1*u,1.5*u,'#fff7ed');g.strokeStyle='#92400e';g.lineWidth=u*.25;g.beginPath();g.ellipse(x+d*u,y,1.1*u,1.5*u,0,0,7);g.stroke()});box(g,x-3.8*u,y+.8*u,7.6*u,2.4*u,'#a16207',u*.4)}
 if(k==='bread'){oval(g,x,y-1*u,3.8*u,2.4*u,'#d97706');box(g,x-3.8*u,y-1*u,7.6*u,3.6*u,'#d97706',u*.6);g.strokeStyle='#92400e';g.lineWidth=u*.35;[-1.6,0,1.6].forEach(d=>{g.beginPath();g.moveTo(x+d*u-.6*u,y-2.4*u);g.lineTo(x+d*u+.6*u,y-.8*u);g.stroke()})}
 if(k==='teddy'){const b='#a16207';dot(g,x-2.4*u,y-3*u,1.2*u,b);dot(g,x+2.4*u,y-3*u,1.2*u,b);dot(g,x,y-1.4*u,2.6*u,b);oval(g,x,y+2.6*u,2.8*u,2.2*u,b);dot(g,x-.9*u,y-1.8*u,.35*u,INK);dot(g,x+.9*u,y-1.8*u,.35*u,INK);oval(g,x,y-.6*u,.9*u,.6*u,'#fde68a')}
 if(k==='book'){box(g,x-3.6*u,y-3*u,3.4*u,6*u,'#7c3aed',u*.3);box(g,x+.2*u,y-3*u,3.4*u,6*u,'#6d28d9',u*.3);g.fillStyle=PALE;[-1.6,-.4,.8].forEach(d=>{g.fillRect(x-3*u,y+d*u,2.2*u,.35*u);g.fillRect(x+.8*u,y+d*u,2.2*u,.35*u)})}
 if(k==='pillow'){box(g,x-4*u,y-2.2*u,8*u,4.4*u,'#93c5fd',u*1.6);g.strokeStyle='#2563eb';g.lineWidth=u*.3;path(g,x-4*u,y-2.2*u,8*u,4.4*u,u*1.6);g.stroke()}
 g.restore()}
return{NAME,HEADS,UNNAMED,PACK,PAIRSW,PAPERS,SHOP,FOUND,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT,path,wrap,pic}})();
