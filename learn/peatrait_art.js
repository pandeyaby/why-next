/* Data and pictures for flagpeatrait (Traits: inherited and environmental, Science, ages 8-9; NGSS 3-LS3-2).
   A trait can come from the parents (inherited), from what happens during a life (the environment), or from both.
   Pea heights follow Mendel (1866): his tall variety grew about 6-7 feet (about 1.8-2.1 m) and his dwarf variety about
   3/4 to 1 1/2 feet (about 0.25-0.45 m). A pea plant short of water is stunted (NGSS 3-LS3-2 clarification: tall plants
   grown with too little water are stunted); its seeds still carry 'tall', so watered they grow tall again. Flamingo
   chicks hatch grey; the pink comes from carotenoid pigments in their food (algae and brine shrimp), and zoo flamingos
   fade if their food lacks them (Fox 1962; Smithsonian's National Zoo). Lab heights are a simple model, not data. */
const PTRKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* seed packets: what the parents were like */
const SEED={tall:{name:'Tall pea seeds',from:'from tall parents'},dwarf:{name:'Dwarf pea seeds',from:'from short parents'},saved:{name:'Seeds of the dry plant',from:'its parents were tall'}};
const COND={wet:'Watered every day',dry:'Hardly any water'};
/* model height in cm after 10 weeks: Mendel's tall about 190, dwarf about 40; too little water stunts both */
const CM={tall:{wet:190,dry:80},saved:{wet:190,dry:80},dwarf:{wet:40,dry:25}};
/* the three garden scenes: plots (their care) and the packets on the bench */
const BEDS=[{plots:['wet','dry'],packs:['tall']},{plots:['wet','wet'],packs:['tall','dwarf']},{plots:['wet','dry'],packs:['saved']}];
/* scene 4: what each chick is fed */
const FOOD={shrimp:{name:'Shrimp and algae',note:'has pink pigment'},plain:{name:'Plain grain',note:'no pink pigment'}};
/* scene 5: [trait, bin 0 inherited / 1 environment / 2 both, why] */
const CARDS=[['Eye colour',0,'You get eye colour from your parents. Sun, food or practice do not change it.'],
 ['A scar from a fall',1,'A scar comes from something that happened. Your children will not be born with it.'],
 ['How tall you grow',2,'Tall parents often have tall children, but food and sleep while you grow matter too.'],
 ['The language you speak',1,'You learn the language you hear. A baby adopted far away learns that place\u2019s language.'],
 ['Blood group',0,'Blood group comes from your parents and stays the same all your life.'],
 ['A suntan',1,'A tan comes from time in the sun and fades in winter.'],
 ['How heavy a dog is',2,'Some breeds are big, but too much food and too little exercise make any dog heavier.']];
const BINS=['Inherited','Environment','Both'];
const ASKS=[{q:'Two pea plants grew from seeds in the same packet. One was watered and grew tall. One was dry and stayed short. What made the difference?',a:'The water: the environment',o:[['Their parents','parents'],['Nothing: it was luck','luck']]},
 {q:'Dwarf peas and tall peas get the same sun and water. The dwarf peas stay short. Why?',a:'Short is inherited from their parents',o:[['They got less water','care'],['They were planted second','luck']]},
 {q:'A tall pea plant stayed short in a dry summer. Its seeds are watered every day. How do they grow?',a:'Tall, like their tall parents',o:[['Short, like the dry plant','passon'],['They will not grow','nogrow']]},
 {q:'A flamingo chick is grey. What makes it turn pink?',a:'The pink pigment in its food',o:[['Having pink parents','parents'],['Standing in the sun','sun']]},
 {q:'Which trait is changed by the environment, not inherited?',a:'A scar from a fall',o:[['Eye colour','fixed'],['Blood group','fixed']]},
 {q:'How tall a child grows depends on\u2026',a:'Both the parents and the food and sleep they get',o:[['Only the parents','parents'],['Only how much they eat','care']]},
 {q:'Which is the best evidence that the environment changes a trait?',a:'Same seeds, different water, different heights',o:[['I think plants like water','opinion'],['Pea flowers are white or purple','offtopic']]},
 {q:'A puppy from a small breed is given too much food and little exercise. What happens?',a:'It gets heavier, but it is still a small breed',o:[['It turns into a big breed','passon'],['Nothing: weight is only inherited','fixed']]}];
const SLIP={parents:'Parents pass on some traits, but here the parents were the same. Look for what was different: water, food or sun.',
 care:'They got the same care, so care cannot explain the difference. The parents were different: that trait is inherited.',
 luck:'It was not luck. Compare the two: change one thing, and that thing explains the difference.',
 nogrow:'Seeds of a short plant grow fine. Water them and they grow like their parents did.',
 sun:'Sun does not turn a flamingo pink. Its food carries the pink pigment.',fixed:'Some traits do change during a life. A scar, a tan and a dog\u2019s weight come from what happens.',
 opinion:'That is an opinion. Evidence is what was seen or measured, like two heights from the same seeds.',offtopic:'True, but it says nothing about what changed a trait. Evidence must compare a change.'};
const INTRO=['Both plots get seeds from the same packet: tall peas. One plot is watered, one is dry. Drag the packet onto each plot, or use the buttons. Then grow.',
 'Now both plots are watered. Plant tall pea seeds in one and dwarf pea seeds in the other. Then grow.',
 'The tall pea plant that was dry made seeds. Plant them in a watered plot. Will they grow short, like their dry parent?',
 'Flamingo chicks are grey. Feed each chick a different food: drag a bowl onto a chick, or use the buttons. Then let them grow up.',
 'Is each trait inherited, changed by the environment, or both? Drag each card into a box, or tap it and then a box.'];
const ALT=['Two garden plots, one watered and one dry, and a packet of tall pea seeds. A ruler shows height in centimetres.',
 'Two watered plots, a packet of tall pea seeds and a packet of dwarf pea seeds, and a ruler in centimetres.',
 'A short pea plant that grew in a dry plot, its seeds, and two plots: one watered and one dry.',
 'Two grey flamingo chicks and two bowls of food: brine shrimp and algae, and plain grain.','Seven trait cards and three boxes: Inherited, Environment and Both.'];
const DONE=['Same seeds, different water, different plants. The environment changed their height.','Same care, different parents, different heights. Tall or dwarf is inherited.',
 'The dry spell was not passed on. Seeds of the short plant grew tall when watered, because their parents were tall peas.',
 'Same kind of chick, different food, different colour. Flamingo pink comes from the food.','Some traits come from parents, some from what happens, and many from both.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function rows(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const leaf=(g,x,y,r,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.ellipse(r*.9,0,r,r*.5,0,0,7);g.fill();g.restore()};
/* a pea plant h px tall, base at x,y; dry = stunted and yellowing; t = growth 0..1; s = leaf size */
function pea(g,x,y,h,dry,t,s,dk){if(t<=0||h<=0)return;const top=y-h*t,green=dk?'#4ade80':'#15803d',pale=dk?'#bef264':'#a16207',n=Math.max(2,Math.round(h*t/26));
 g.save();g.strokeStyle=dry?(dk?'#a3e635':'#65a30d'):green;g.lineWidth=Math.max(2,s*.22);g.lineCap='round';g.beginPath();g.moveTo(x,y);
 for(let i=1;i<=n;i++){const yy=y-(y-top)*i/n,xx=x+(i%2?1:-1)*s*.18+(dry?i*s*.08:0);g.lineTo(xx,yy)}g.stroke();
 for(let i=1;i<=n;i++){const yy=y-(y-top)*i/n,xx=x+(i%2?1:-1)*s*.18+(dry?i*s*.08:0),r=s*(dry?.42:.6),c=dry&&i<n/2?pale:green;
  leaf(g,xx,yy,r,dry?-.2:-.55,c);leaf(g,xx,yy,r,dry?Math.PI+.2:Math.PI+.55,c);
  if(!dry&&t>.9&&i%2===0&&i<n){g.fillStyle=dk?'#86efac':'#4d7c0f';g.beginPath();g.ellipse(xx+s*.5,yy+s*.55,s*.16,s*.42,.3,0,7);g.fill()}}
 if(t>.9)dot(g,x+(dry?n*s*.08:0),top-s*.15,s*.28,dk?'#f0abfc':'#a21caf');g.restore()}
/* a plot of soil: wet (dark, drops) or dry (pale, cracks) */
function plot(g,x,y,w,h,cond,dk){g.fillStyle=cond==='wet'?(dk?'#57351c':'#78350f'):(dk?'#a16207':'#d6a85c');rr(g,x,y,w,h,8);g.fill();
 g.strokeStyle=cond==='wet'?(dk?'#7dd3fc':'#0369a1'):(dk?'#451a03':'#92400e');g.lineWidth=2;
 if(cond==='wet')for(let i=0;i<3;i++){const dx=x+w*(.25+i*.25),dy=y+h*.5;g.fillStyle=dk?'#7dd3fc':'#38bdf8';g.beginPath();g.moveTo(dx,dy-6);g.quadraticCurveTo(dx+5,dy+2,dx,dy+4);g.quadraticCurveTo(dx-5,dy+2,dx,dy-6);g.fill()}
 else{g.beginPath();g.moveTo(x+w*.2,y+h*.3);g.lineTo(x+w*.3,y+h*.6);g.lineTo(x+w*.25,y+h*.85);g.moveTo(x+w*.65,y+h*.2);g.lineTo(x+w*.6,y+h*.55);g.lineTo(x+w*.75,y+h*.8);g.stroke()}}
/* a seed packet */
function packet(g,x,y,w,h,k,dk){g.fillStyle=k==='dwarf'?(dk?'#be185d':'#fbcfe8'):k==='saved'?(dk?'#78350f':'#fde68a'):(dk?'#166534':'#bbf7d0');rr(g,x,y,w,h,6);g.fill();g.strokeStyle=dk?'#e2e8f0':'#334155';g.lineWidth=1.5;g.stroke();
 for(let i=0;i<3;i++)dot(g,x+w*(.3+i*.2),y+h*.72,Math.max(2.5,w*.05),dk?'#d9f99d':'#4d7c0f')}
/* a flamingo: chick (round, fluffy) or grown; col = feather colour */
function bird(g,x,y,s,col,grown){g.save();g.strokeStyle='#be185d';g.lineWidth=Math.max(1.5,s*.05);g.lineCap='round';
 if(!grown){g.strokeStyle='#475569';g.beginPath();g.moveTo(x-s*.1,y+s*.3);g.lineTo(x-s*.1,y+s*.6);g.moveTo(x+s*.1,y+s*.3);g.lineTo(x+s*.1,y+s*.6);g.stroke();
  dot(g,x,y,s*.38,col);dot(g,x+s*.3,y-s*.35,s*.2,col);dot(g,x+s*.36,y-s*.4,s*.04,'#0f172a');g.fillStyle='#334155';g.beginPath();g.moveTo(x+s*.46,y-s*.36);g.lineTo(x+s*.64,y-s*.28);g.lineTo(x+s*.46,y-s*.26);g.fill();g.restore();return}
 g.strokeStyle=col==='#e5e7eb'||col==='#f1f5f9'?'#94a3b8':'#db2777';g.beginPath();g.moveTo(x-s*.05,y+s*.15);g.lineTo(x-s*.05,y+s*.9);g.moveTo(x+s*.08,y+s*.15);g.lineTo(x+s*.16,y+s*.5);g.lineTo(x+s*.05,y+s*.9);g.stroke();
 g.fillStyle=col;g.beginPath();g.ellipse(x,y,s*.4,s*.22,-.15,0,7);g.fill();if(col==='#f1f5f9'){g.save();g.strokeStyle='#64748b';g.lineWidth=1.5;g.stroke();g.restore()}g.strokeStyle=col;g.lineWidth=s*.09;g.beginPath();g.moveTo(x+s*.3,y-s*.1);g.bezierCurveTo(x+s*.55,y-s*.4,x+s*.1,y-s*.6,x+s*.32,y-s*.85);g.stroke();
 dot(g,x+s*.36,y-s*.88,s*.1,col);g.fillStyle='#1e293b';g.beginPath();g.moveTo(x+s*.42,y-s*.9);g.lineTo(x+s*.6,y-s*.8);g.lineTo(x+s*.5,y-s*.7);g.fill();g.restore()}
/* a food bowl */
function bowl(g,x,y,w,k,dk){g.fillStyle=k==='shrimp'?'#f472b6':'#e7d7a8';for(let i=0;i<5;i++)dot(g,x-w*.3+i*w*.15,y-w*.12,w*.09,k==='shrimp'?(i%2?'#fb7185':'#f9a8d4'):(i%2?'#d6c08a':'#eadcb0'));
 g.fillStyle=dk?'#64748b':'#475569';g.beginPath();g.moveTo(x-w/2,y-w*.1);g.lineTo(x+w/2,y-w*.1);g.lineTo(x+w*.35,y+w*.2);g.lineTo(x-w*.35,y+w*.2);g.closePath();g.fill()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,SEED,COND,CM,BEDS,FOOD,CARDS,BINS,ASKS,SLIP,INTRO,ALT,DONE,rr,rows,dot,pea,plot,packet,bird,bowl}})();
