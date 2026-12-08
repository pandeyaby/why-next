/* Data and pictures for flagallways (Finding every way: keep one, change the other; Learning to Learn, ages 6-8).
   To find every way to make something, work in order: keep one thing the same and change the other through every
   choice, then move on, so nothing is missed or made twice. English (1991, Educational Studies in Mathematics 22,
   451-474): 50 children aged 4-10 dressing toy bears moved from random picks to the 'odometer' strategy (hold one item
   constant and vary the other); English (1993, JRME 24, 255-273) used the same 2 x 3 and 3 x 2 bear problems and
   stressed that outfits sharing one item are still different outfits. */
const AWKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const TOPS=[{k:'red',c:'#dc2626'},{k:'blue',c:'#2563eb'},{k:'yellow',c:'#eab308'}],SHORTS=[{k:'green',c:'#16a34a'},{k:'purple',c:'#9333ea'}];
const BASES=[{k:'cone'},{k:'cup'}],FLAVS=[{k:'strawberry',c:'#f472b6'},{k:'mint',c:'#4ade80'},{k:'chocolate',c:'#92400e'}];
const name=([t,s])=>`${TOPS[t].k} top and ${SHORTS[s].k} shorts`;
/* scene 2: Mia's muddled list (one repeat, two missing) */
const MIA=[[0,0],[1,1],[0,0],[2,0],[1,0]];
/* scene 4: same outfit or a new one? a and b are [top, shorts]; flip = b is said shorts first */
const PAIRS=[{a:[0,1],b:[0,1],flip:1},{a:[1,0],b:[1,1]},{a:[2,0],b:[2,0],flip:1},{a:[0,0],b:[2,0]}];
const ASKS=[{q:'2 tops and 3 pairs of shorts. How many different outfits?',a:'6',o:[['5','add'],['3','shortsonly']]},
 {q:'3 cones and 2 flavours. How many different ice creams?',a:'6',o:[['5','add'],['9','square']]},
 {q:'Mia keeps the red top. What does she change next?',a:'The shorts, one pair at a time',o:[['The top','swaptop'],['Both at once','both']]},
 {q:'You have red top and blue shorts. Is blue shorts and red top a new outfit?',a:'No: it is the same outfit',o:[['Yes: the words are in a new order','order'],['Yes: the shorts come first now','order']]},
 {q:'Red top with green shorts, and red top with blue shorts. Same outfit?',a:'No: the shorts are different',o:[['Yes: both have the red top','share'],['Yes: they both have shorts','share']]},
 {q:'Sam made outfits in a muddle and can\u2019t think of any more. What should he do?',a:'Put them in order to find any gaps',o:[['Stop: he must have them all','stop'],['Make the same ones again','again']]},
 {q:'You look along each shelf in order, box by box. How many boxes do you look in twice?',a:'None',o:[['Every one','every'],['Some, by chance','chance']]},
 {q:'Sam has: red with green, red with purple, blue with green, blue with purple, yellow with green. Which is missing?',a:'Yellow top with purple shorts',o:[['Red top with green shorts','have'],['Blue top with yellow shorts','mix']]}];
const SLIP={add:'Adding 3 and 2 counts the clothes, not the outfits. Each top goes with every pair of shorts: 3, then 3 more.',shortsonly:'That is just one top with every pair of shorts. The second top makes 3 more.',square:'There are only 2 flavours. Each of the 3 cones gets 2 flavours: 2, 2 and 2 makes 6.',
 swaptop:'Keep the top the same and change the shorts. Change the top only when it has worn every pair.',both:'Changing both at once is how ways get missed. Keep one the same and change the other.',share:'Sharing one thing does not make it the same. A different pair of shorts makes a new outfit.',
 stop:'Not thinking of any more does not mean they are all found. Put them in order and look for gaps.',again:'Making the same ones again adds repeats, not new ways. Put them in order to see what is missing.',every:'In order, you look in each box once, so none twice.',chance:'Going in order means you never look in a box twice: you always know which boxes are left.',have:'Sam already has red with green. Keep yellow and change the shorts: yellow with green, then yellow with purple.',mix:'Yellow is a top, not shorts. The shorts are green and purple.'};
const INTRO=['Dress the bear! Tap a top and a pair of shorts, then Save. How many different outfits can you find?',
 'Mia made five outfits in a muddle. Put them in order: each top gets a row. Tap the gaps to fill them, and tap the repeat.',
 'Now ice creams. Tap Keep on a cone or a cup, then give it every flavour before you change.',
 'Are these two the same outfit, or a new one? Look at the clothes, not the order of the words.',
 'Teddy lost his key in one of these boxes. Tap boxes to look inside. Can you look in every box just once?'];
const ALT=['A bear, three tops (red, blue, yellow), two pairs of shorts (green, purple) and a Save button.','Mia\u2019s five outfits, and a grid with a row for each top and a column for each pair of shorts.','A cone and a cup with Keep buttons, three flavours, and rows of ice creams.','Two bears side by side with their outfits written under them.','A shelf of twelve boxes in three rows.'];
const DONE=['3 tops and 2 pairs of shorts make 6 outfits: each top goes with both pairs.','In order, the gaps and the repeat are easy to see. Now Mia has all 6, once each.','Keep one, change the other: 3 flavours for the cone, then 3 for the cup, so 6 ice creams.','The same clothes in a different word order are the same outfit. One different item makes a new one.','In order, you look in every box once, so you never look twice and you know when you have checked them all.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const oval=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
/* a bear about s tall, centred on x, feet at y; t, s2 = top and shorts colours (null = none) */
function bear(g,x,y,s,top,sh,dk){const u=s/24,fur='#b45309',dark='#78350f';g.save();
 oval(g,x-5*u,y-1.5*u,3*u,1.6*u,dark);oval(g,x+5*u,y-1.5*u,3*u,1.6*u,dark);
 oval(g,x-6*u,y-3.5*u,2.6*u,3.4*u,fur);oval(g,x+6*u,y-3.5*u,2.6*u,3.4*u,fur);
 oval(g,x,y-9*u,7*u,6.5*u,fur);oval(g,x-8*u,y-11*u,2.3*u,4*u,fur);oval(g,x+8*u,y-11*u,2.3*u,4*u,fur);
 if(sh){g.fillStyle=sh;path(g,x-7.4*u,y-9*u,14.8*u,6.6*u,2.4*u);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-.4*u,y-6.4*u,.8*u,4*u)}
 if(top){g.fillStyle=top;path(g,x-7.2*u,y-15.5*u,14.4*u,7.6*u,3*u);g.fill();oval(g,x-8*u,y-12.6*u,2.4*u,3.4*u,top);oval(g,x+8*u,y-12.6*u,2.4*u,3.4*u,top)}
 oval(g,x-9.5*u,y-22.5*u,2.4*u,2.4*u,fur);oval(g,x+9.5*u,y-22.5*u,2.4*u,2.4*u,fur);oval(g,x-9.5*u,y-22.5*u,1.2*u,1.2*u,dark);oval(g,x+9.5*u,y-22.5*u,1.2*u,1.2*u,dark);
 oval(g,x,y-19*u,6.4*u,5.6*u,fur);oval(g,x,y-17.3*u,3*u,2.2*u,'#fde68a');oval(g,x,y-18.2*u,1.1*u,.8*u,'#1c1917');oval(g,x-2.4*u,y-20.6*u,.8*u,.8*u,'#1c1917');oval(g,x+2.4*u,y-20.6*u,.8*u,.8*u,'#1c1917');
 g.restore()}
/* an ice cream about s tall, centred on x, bottom at y; b = 'cone' or 'cup', f = scoop colour */
function ice(g,x,y,s,b,f){const u=s/24;g.save();
 if(f){oval(g,x,y-15*u,6.6*u,6*u,f);oval(g,x-3*u,y-17.5*u,1*u,.8*u,'rgba(255,255,255,.5)')}
 if(b==='cone'){g.fillStyle='#d97706';g.beginPath();g.moveTo(x-6.6*u,y-12*u);g.lineTo(x+6.6*u,y-12*u);g.lineTo(x,y);g.closePath();g.fill();g.strokeStyle='#92400e';g.lineWidth=.6*u;[-3,0,3].forEach(d=>{g.beginPath();g.moveTo(x+d*u-2*u,y-12*u);g.lineTo(x+d*u+1.4*u,y-5*u);g.stroke()})}
 else{g.fillStyle='#0ea5e9';g.beginPath();g.moveTo(x-7*u,y-12*u);g.lineTo(x+7*u,y-12*u);g.lineTo(x+5*u,y);g.lineTo(x-5*u,y);g.closePath();g.fill();g.fillStyle='#e0f2fe';g.fillRect(x-6*u,y-8*u,12*u,1.6*u)}
 g.restore()}
/* a box on the shelf; open shows its inside, with the key when found */
function box(g,x,y,w,h,open,key,dk){g.save();g.fillStyle=open?(dk?'#334155':'#e2e8f0'):'#a16207';path(g,x,y,w,h,8);g.fill();g.strokeStyle=dk?'#fbbf24':'#713f12';g.lineWidth=2;g.stroke();
 if(!open){g.fillStyle='#ca8a04';g.fillRect(x+w*.12,y+h*.42,w*.76,h*.16)}
 if(key){const cx=x+w/2,cy=y+h/2,r=Math.min(w,h)*.16;g.strokeStyle='#eab308';g.lineWidth=Math.max(3,r*.45);g.beginPath();g.arc(cx-r*1.2,cy,r,0,7);g.stroke();g.beginPath();g.moveTo(cx-r*.2,cy);g.lineTo(cx+r*2,cy);g.lineTo(cx+r*2,cy+r*.9);g.moveTo(cx+r*1.2,cy);g.lineTo(cx+r*1.2,cy+r*.7);g.stroke()}
 g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TOPS,SHORTS,BASES,FLAVS,MIA,PAIRS,ASKS,SLIP,INTRO,ALT,DONE,name,path,wrap,oval,bear,ice,box}})();
