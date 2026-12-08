/* Data and pictures for flagmemwalk (A memory walk: putting things along a route; Learning to Learn, ages 9-11). The
   method of loci: pick a route you know very well, put one thing at each place as a big, strange picture that touches
   the place, then walk the route in your head to get the list back in order, or backwards. Best for lists in order, not
   for understanding why. Bower 1970; Roediger 1980 (loci gave the best ordered recall); Qureshi et al. 2014; Dresler et
   al. 2017 (six weeks of training: 72-word recall rose from about 26 to about 62). */
const MWKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the home route, in walking order; nx, ny place each stop on the floor plan (0-1) */
const PLACES=[{k:'door',name:'front door',nx:.2,ny:.86},{k:'stairs',name:'stairs',nx:.2,ny:.5},{k:'sofa',name:'sofa',nx:.5,ny:.16},{k:'sink',name:'kitchen sink',nx:.8,ny:.5},{k:'fridge',name:'fridge',nx:.8,ny:.86}];
/* the shopping list, in order: item i goes at place i */
const ITEMS=[{k:'eggs',name:'eggs'},{k:'bread',name:'bread'},{k:'apples',name:'apples'},{k:'milk',name:'milk'},{k:'soap',name:'soap'}];
const DECOY={k:'cheese',name:'cheese'};
/* scene 1: the two routes on offer */
const ROUTES=[{k:'museum',name:'A museum you visited once',good:false},{k:'home',name:'Your home, the way you walk it every day',good:true}];
/* scene 3: three picture choices per stop; kind 'linked' is big, strange and touches the place */
const VIVID=[{i:0,opts:[['plain','A box of eggs sitting by the front door'],['linked','Giant eggs cracking all over the front door, yolk dripping down'],['apart','A huge egg floating in space']]},
 {i:2,opts:[['apart','A giant apple rolling across a field'],['plain','A bag of apples on the floor near the sofa'],['linked','Apples bursting out of the sofa cushions like popcorn']]},
 {i:3,opts:[['linked','A cow sitting in the kitchen sink, squirting milk everywhere'],['plain','A carton of milk next to the sink'],['apart','A glass of milk on a table somewhere']]}];
/* scene 5: jobs to sort; 0 = good for a memory walk (a list in order), 1 = needs understanding */
const JOBS=[['The planets in order from the Sun',0],['Why the Moon seems to change shape',1],['A shopping list',0],['How to solve a new kind of sum',1],['The five points of a talk, in order',0],['Why plants need light',1]];
const ASKS=[{q:'Which route is best for a memory walk?',a:'One you know very well, like your home',o:[['A new place you saw once','new'],['A different route each time','change']]},
 {q:'How many things should go at each place?',a:'One',o:[['Three or four, to save places','crowd'],['As many as you can fit','crowd']]},
 {q:'Milk goes at the sofa. Which picture will you remember best?',a:'A cow on the sofa squirting milk everywhere',o:[['A carton of milk near the sofa','plain'],['A glass of milk floating in space','apart']]},
 {q:'You get stuck on the third thing. What should you do?',a:'Picture the third place on the route and look around it',o:[['Guess any word that comes to mind','guess'],['Give up on the rest of the list','stop']]},
 {q:'Can a memory walk give you the list backwards?',a:'Yes: walk the route the other way',o:[['No, only from the start','fwd'],['Only if you wrote it down','write']]},
 {q:'Which job suits a memory walk best?',a:'Remembering the planets in order',o:[['Understanding why the Moon changes shape','why'],['Learning to ride a bike','skill']]},
 {q:'Why do strange pictures help?',a:'Odd pictures that touch the place stand out, so they are easy to find again',o:[['They are funny, so you can skip the route','skip'],['They do not: plain pictures work better','plain']]},
 {q:'How do people get good at memory walks?',a:'By practising, starting with short lists',o:[['It works perfectly the first time','instant'],['Only people born with a great memory can do it','born']]}];
/* challenge replies that name the slip (the lab adds the rest) */
const SLIP={change:'Keep one route and walk it the same way every time. A new order each time makes the places hard to find.',
 crowd:'One thing per place. Two things at one stop get mixed up or one gets lost.',
 apart:'A strange picture only helps if it touches the place. A thing floating somewhere else is not found on the walk.',
 stop:'The route is still there. Picture the next place and walk on: the rest of the list is waiting at its stops.',
 write:'The route works both ways in your head. Start at the last place and walk back.',
 skill:'Riding a bike is a skill you learn by doing. A memory walk holds a list of things in order.',
 skip:'The picture needs the place. You find each thing by walking the route and looking at each stop.',
 instant:'It takes practice. In one study, people who trained for six weeks remembered far more words than before.',
 born:'It is a skill, not a gift. Memory champions say they use it, and people who practise it get much better.'};
const INTRO=['Choose a route for your memory walk. Then walk it: tap the places in the order you pass them.',
 'Put each thing on the list at a place: the first thing at the first place, and one thing per place. Drag, or use the buttons.',
 'Make a picture for each stop. Pick the one you will remember best.',
 'The list is hidden. Walk the route in your head and pick what is waiting at each place.',
 'Which jobs is a memory walk good for? Drag each card to a box, or use the buttons.'];
const ALT=['A floor plan of a home with five places joined by a path: front door, stairs, sofa, kitchen sink and fridge.',
 'The floor plan with five places and a shopping list of eggs, bread, apples, milk and soap.',
 'One place on the route and three pictures to choose from.',
 'The floor plan with a walker at the front door and the shopping list hidden.',
 'Six cards about jobs to remember, and two boxes.'];
const DONE=['A route you know well, walked in the same order every time.','One thing at each place, in list order.','The best pictures are big, strange and touch the place.','The walk gives the list back in order, and backwards too.','A memory walk holds lists in order. Ideas you need to understand need explaining instead.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const blob=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const bar=(g,x,y,w,h,r,c)=>{g.fillStyle=c;path(g,x,y,w,h,r);g.fill()};
/* a place on the route, about s across */
function place(g,k,x,y,s,dk){const u=s/10;g.save();
 if(k==='door'){bar(g,x-2.6*u,y-4*u,5.2*u,8*u,.6*u,'#92400e');blob(g,x+1.6*u,y,.5*u,.5*u,'#fde047')}
 if(k==='stairs'){g.fillStyle=dk?'#cbd5e1':'#64748b';for(let i=0;i<4;i++)g.fillRect(x-4*u+i*2*u,y+2*u-i*1.6*u,(4-i)*2*u,1.6*u)}
 if(k==='sofa'){bar(g,x-4.4*u,y-1.6*u,8.8*u,3.6*u,.8*u,'#7c3aed');bar(g,x-5*u,y-2.6*u,1.6*u,4.6*u,.6*u,'#6d28d9');bar(g,x+3.4*u,y-2.6*u,1.6*u,4.6*u,.6*u,'#6d28d9');bar(g,x-3.4*u,y-3.4*u,6.8*u,2*u,.6*u,'#8b5cf6')}
 if(k==='sink'){bar(g,x-4*u,y-.4*u,8*u,3*u,1.2*u,'#94a3b8');g.strokeStyle=dk?'#e2e8f0':'#475569';g.lineWidth=.8*u;g.beginPath();g.moveTo(x,y-.4*u);g.lineTo(x,y-3.4*u);g.lineTo(x+2*u,y-3.4*u);g.stroke()}
 if(k==='fridge'){bar(g,x-2.6*u,y-4.4*u,5.2*u,8.8*u,.8*u,dk?'#e2e8f0':'#f8fafc');g.strokeStyle='#64748b';g.lineWidth=.4*u;path(g,x-2.6*u,y-4.4*u,5.2*u,8.8*u,.8*u);g.stroke();g.beginPath();g.moveTo(x-2.6*u,y-1.2*u);g.lineTo(x+2.6*u,y-1.2*u);g.stroke();bar(g,x+1.4*u,y-3.6*u,.5*u,1.8*u,.2*u,'#64748b')}
 g.restore()}
/* a thing on the list, about s across */
function item(g,k,x,y,s){const u=s/10;g.save();
 if(k==='eggs')[-2.4,0,2.4].forEach((d,i)=>{blob(g,x+d*u,y+(i===1?-.6:.4)*u,1.5*u,2*u,'#fefce8');g.strokeStyle='#a16207';g.lineWidth=.3*u;g.beginPath();g.ellipse(x+d*u,y+(i===1?-.6:.4)*u,1.5*u,2*u,0,0,7);g.stroke()});
 if(k==='bread'){bar(g,x-4*u,y-1.6*u,8*u,3.8*u,1.6*u,'#d97706');g.strokeStyle='#92400e';g.lineWidth=.4*u;[-1.6,0,1.6].forEach(d=>{g.beginPath();g.moveTo(x+d*u-.6*u,y-1.2*u);g.lineTo(x+d*u+.6*u,y+.6*u);g.stroke()})}
 if(k==='apples')[-1.8,1.8].forEach(d=>{blob(g,x+d*u,y+.6*u,2.2*u,2.2*u,'#dc2626');blob(g,x+d*u+.8*u,y-2*u,.9*u,.5*u,'#16a34a')});
 if(k==='milk'){bar(g,x-2*u,y-3*u,4*u,6.6*u,.4*u,'#f8fafc');g.fillStyle='#e2e8f0';g.beginPath();g.moveTo(x-2*u,y-3*u);g.lineTo(x,y-4.8*u);g.lineTo(x+2*u,y-3*u);g.fill();bar(g,x-2*u,y-.6*u,4*u,1.8*u,0,'#2563eb');g.strokeStyle='#64748b';g.lineWidth=.3*u;path(g,x-2*u,y-3*u,4*u,6.6*u,.4*u);g.stroke()}
 if(k==='soap'){bar(g,x-3.4*u,y-1.6*u,6.8*u,3.4*u,1.4*u,'#f472b6');[[-1,-3],[1.4,-3.6],[2.8,-2.4]].forEach(([a,b])=>{g.strokeStyle='#0ea5e9';g.lineWidth=.35*u;g.beginPath();g.arc(x+a*u,y+b*u,.8*u,0,7);g.stroke()})}
 if(k==='cheese'){g.fillStyle='#facc15';g.beginPath();g.moveTo(x-4*u,y+2*u);g.lineTo(x+4*u,y+2*u);g.lineTo(x+4*u,y-1*u);g.closePath();g.fill();blob(g,x+2*u,y+.6*u,.6*u,.6*u,'#ca8a04')}
 g.restore()}
/* splash lines round a picture, so a strange picture looks loud */
function burst(g,x,y,r,col){g.save();g.strokeStyle=col;g.lineWidth=Math.max(2,r*.06);g.lineCap='round';for(let i=0;i<10;i++){const a=i*Math.PI/5;g.beginPath();g.moveTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke()}g.restore()}
return{SLIP,INK,PALE,OK,BAD,RULE,PICK,FONT,PLACES,ITEMS,DECOY,ROUTES,VIVID,JOBS,ASKS,INTRO,ALT,DONE,path,wrap,blob,place,item,burst}})();
