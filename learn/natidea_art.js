/* Data and pictures for flagnatidea (Ideas from nature: copying how plants and animals solve problems; Science, ages 6-7).
   Biomimicry for Year 1-2: people solve a problem by copying the part a plant or animal uses for the same job.
   NGSS 1-LS1-1 'use materials to design a solution to a human problem by mimicking how plants and/or animals use their
   external parts to help them survive, grow, and meet their needs' (examples: turtle and acorn shells for protection,
   roots and tails for standing firm, thorns and quills to keep intruders out, eyes and ears to detect them).
   Hook-and-loop: George de Mestral found burdock burrs on his trousers and his dog after a walk in 1941, saw tiny hooks
   under a microscope that catch on loops of fur and cloth, and filed his Swiss patent in 1951 (Velcro Companies, 'Our
   story'; WIPO, 'From a mountain walk to 2,100 patents: the Velcro IP story'). */
const NIKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',GOOD='#15803d',WRONG='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: press the burr on three things; loops = has loops for hooks to catch */
const SURF=[{k:'fur',name:'dog fur',loops:1,say:'It sticks! The hooks catch in the curly hairs of the fur.'},
 {k:'sock',name:'wool sock',loops:1,say:'It sticks! Wool is full of little loops for the hooks to catch.'},
 {k:'glass',name:'window',loops:0,say:'It slides off. Glass is smooth, with no loops to catch. Glue would stick here, so it is not glue.'}];
/* scene 2: two strips for a shoe strap; 'h' = hooks, 'l' = loops */
const STRIP={h:'hooks',l:'loops'};
const PAIRNOTE={hh:'Hooks on hooks slip apart: there is nothing soft for them to catch.',ll:'Loops on loops just lie flat. Nothing grabs them.',hl:'It holds! The hooks catch in the loops, like a burr on fur.'};
/* scene 3: match a problem to nature's idea; ans = key of the right card; why = feedback for each wrong card */
const NATURE={shell:'turtle shell',webfoot:'duck\u2019s webbed feet',thorn:'rose thorns',ears:'rabbit\u2019s big ears',roots:'tree roots'};
const JOBS=[{q:'Keep my head safe if I fall off my bike',pic:'bike',ans:'shell',opts:['shell','webfoot','ears'],why:{webfoot:'Webbed feet push water. They do not keep anything safe from a bump.',ears:'Big ears catch sound. They do not stop a bump.'}},
 {q:'Swim faster in the pool',pic:'swim',ans:'webfoot',opts:['thorn','webfoot','roots'],why:{thorn:'Thorns are sharp. They will not push you through water.',roots:'Roots hold a tree in the ground. They do not help you swim.'}},
 {q:'Keep deer out of the vegetable patch',pic:'deer',ans:'thorn',opts:['ears','shell','thorn'],why:{ears:'Big ears hear the deer, but they do not keep it out.',shell:'A shell keeps you safe inside. It does not keep a deer away from the plants.'}},
 {q:'Hear a quiet sound far away',pic:'quiet',ans:'ears',opts:['ears','roots','webfoot'],why:{roots:'Roots hold on to the soil. They cannot catch a sound.',webfoot:'Webbed feet push water. They cannot catch a sound.'}},
 {q:'Keep a tent standing in the wind',pic:'tent',ans:'roots',opts:['shell','roots','thorn'],why:{shell:'A shell keeps things safe from a bump. It does not hold anything in the ground.',thorn:'Thorns keep animals away. They do not hold a tent down.'}}];
/* scene 4: what to copy; ok = index of the part that does the job */
const COPY=[{make:'a bike helmet',from:'turtle',opts:['its green colour','its hard, curved shell','its slow walk'],ok:1,no:['Colour does not stop a bump. A green helmet is no safer than a red one.','','Walking slowly does not protect a head.']},
 {make:'swim fins',from:'duck',opts:['its yellow feathers','its quack','its wide, webbed feet'],ok:2,no:['Feathers keep a duck warm and dry. They do not push water.','A quack is a sound. It does not push water.','']},
 {make:'a fence',from:'rose',opts:['its sharp thorns','its red flowers','its sweet smell'],ok:0,no:['','Flowers bring bees. They do not keep animals out.','A sweet smell might even bring animals in!']}];
/* scene 5: row a toy boat across the pond; push = how far one stroke moves it (bigger, flatter paddle pushes more water) */
const OARS=[{k:'stick',name:'a thin stick',push:1},{k:'spoon',name:'a spoon',push:2},{k:'webpaddle',name:'a paddle shaped like a webbed foot',push:4}];
const ASKS=[{q:'Why does a burr stick to a dog?',a:'Tiny hooks catch in the fur',o:[['It is covered in glue','glue'],['The dog is wet','glue']]},
 {q:'You make a strap with hooks on both strips. What happens?',a:'It slips apart: hooks need loops',o:[['It holds even better','pair'],['It holds a little more','pair']]},
 {q:'Which animal part could help you make a bike helmet?',a:'A turtle\u2019s hard shell',o:[['A rabbit\u2019s big ears','match'],['A duck\u2019s webbed feet','match']]},
 {q:'To make swim fins like a duck, what do you copy?',a:'The wide, webbed shape of its feet',o:[['Its yellow colour','look'],['The whole duck, feathers and all','look']]},
 {q:'Sam made a fin like a duck\u2019s foot. What should Sam do next?',a:'Test it in the water',o:[['Nothing: it must work','test'],['Paint it yellow','look']]},
 {q:'Which idea would keep deer out of a garden?',a:'A fence with spikes, like thorns',o:[['A fence that looks like a turtle','match'],['A fence painted green','look']]}];
const INTRO=['A walker found burrs stuck to his dog. Look at a burr up close. Then press it on three things.',
 'Make a shoe strap. Pick hooks or loops for each strip, then pull to test it.',
 'People copy nature to solve problems. Pick the plant or animal part for each problem.',
 'Copy the part that does the job. Tap the part to copy.',
 'Row the toy boat across the pond. Try each paddle and see which one pushes most water.'];
const ALT=['A green burr, a magnifying glass, and three things to press it on: dog fur, a wool sock and a window.',
 'A shoe with two strips. Each strip can have hooks or loops. A pull button tests the strap.',
 'A problem card, and three cards from nature: a turtle shell, a duck\u2019s webbed feet, rose thorns, a rabbit\u2019s big ears or tree roots.',
 'An animal or plant, and three parts of it you could copy.',
 'A pond with a toy boat, and three paddles: a thin stick, a spoon, and a paddle shaped like a webbed foot.'];
const DONE=['The burr has tiny hooks. They catch on loops in fur and wool, but slide off smooth glass.','Hooks on one strip, loops on the other. That is how a hook-and-loop strap holds.','Each problem has a plant or animal part that already solves it.','Copy the part that does the job, not the colour or the look.','The wide, webbed paddle pushed the most water. Testing shows the copy works.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const egg=(g,x,y,a,b,c,t)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t||0,0,7);g.fill()};
const slab=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||2);g.fill()};
const stroke=(g,c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* a hook drawn at (x,y) pointing up, size u */
const hook=(g,x,y,u,c)=>{g.strokeStyle=c;g.lineWidth=Math.max(1.5,u*.35);g.beginPath();g.moveTo(x,y+u*2);g.lineTo(x,y);g.arc(x+u*.6,y,u*.6,Math.PI,0);g.stroke()};
const loop=(g,x,y,u,c)=>{g.strokeStyle=c;g.lineWidth=Math.max(1.5,u*.3);g.beginPath();g.ellipse(x,y,u*.7,u*1.1,0,0,7);g.stroke()};
/* picture k centred on (x,y), about s across; dk = dark theme */
function draw(g,k,x,y,s,dk){const u=s/10,ln=dk?PALE:INK;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='burr'){const sp=dk?'#bef264':'#4d7c0f',hk=dk?'#d9f99d':'#3f6212';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;stroke(g,sp,u*.45,[[x,y],[x+Math.cos(a)*4.4*u,y+Math.sin(a)*4.4*u]]);hook(g,x+Math.cos(a)*4.4*u-u*.3,y+Math.sin(a)*4.4*u-u*.6,u*.5,hk)}disc(g,x,y,2.8*u,'#65a30d')}
 if(k==='fur'){slab(g,x-4.6*u,y-3*u,9.2*u,6*u,'#b45309',u);for(let i=0;i<5;i++)for(let j=0;j<3;j++)loop(g,x-3.6*u+i*1.8*u,y-1.8*u+j*1.8*u,u*.7,'#fde68a')}
 if(k==='sock'){g.fillStyle='#7c3aed';g.beginPath();g.moveTo(x-2*u,y-4.4*u);g.lineTo(x+1.4*u,y-4.4*u);g.lineTo(x+1.4*u,y+1.4*u);g.lineTo(x+4.2*u,y+2*u);g.quadraticCurveTo(x+4.6*u,y+4.4*u,x+2*u,y+4.4*u);g.lineTo(x-2*u,y+4.4*u);g.closePath();g.fill();for(let j=0;j<4;j++)for(let i=0;i<2;i++)loop(g,x-1.1*u+i*1.6*u,y-3*u+j*1.8*u,u*.55,'#ddd6fe')}
 if(k==='glass'){slab(g,x-4*u,y-4*u,8*u,8*u,dk?'#334155':'#e0f2fe',u*.4);g.strokeStyle=ln;g.lineWidth=u*.4;rr(g,x-4*u,y-4*u,8*u,8*u,u*.4);g.stroke();stroke(g,ln,u*.3,[[x,y-4*u],[x,y+4*u]]);stroke(g,ln,u*.3,[[x-4*u,y],[x+4*u,y]]);stroke(g,'#ffffff',u*.5,[[x-3*u,y-1.4*u],[x-1.4*u,y-3*u]])}
 if(k==='lens'){g.strokeStyle=ln;g.lineWidth=u*.8;g.beginPath();g.arc(x-u,y-u,3*u,0,7);g.stroke();stroke(g,'#92400e',u*1.2,[[x+1.2*u,y+1.2*u],[x+4*u,y+4*u]])}
 if(k==='shoe'){g.fillStyle='#2563eb';g.beginPath();g.moveTo(x-4.6*u,y+2.6*u);g.lineTo(x-4.6*u,y-1.4*u);g.quadraticCurveTo(x-3*u,y-2.4*u,x-1*u,y-1.6*u);g.lineTo(x+3*u,y+.4*u);g.quadraticCurveTo(x+4.8*u,y+1*u,x+4.8*u,y+2.6*u);g.closePath();g.fill();slab(g,x-4.8*u,y+2.4*u,9.8*u,1.2*u,ln,u*.4)}
 if(k==='shell'){egg(g,x,y+.6*u,4.4*u,3.2*u,'#15803d');g.strokeStyle='#bbf7d0';g.lineWidth=u*.35;[[-2,-.6],[0,-1.2],[2,-.6],[-1,1.4],[1,1.4]].forEach(([a,b])=>{g.beginPath();g.arc(x+a*u,y+b*u,u*.9,0,7);g.stroke()});egg(g,x+4.6*u,y+1*u,1.3*u,1*u,'#a3e635')}
 if(k==='webfoot'){g.fillStyle='#ea580c';g.beginPath();g.moveTo(x,y-4*u);g.lineTo(x-4*u,y+3*u);g.quadraticCurveTo(x-2*u,y+2*u,x-1.4*u,y+3.6*u);g.quadraticCurveTo(x,y+2.4*u,x+1.4*u,y+3.6*u);g.quadraticCurveTo(x+2*u,y+2*u,x+4*u,y+3*u);g.closePath();g.fill();stroke(g,'#9a3412',u*.35,[[x,y-3*u],[x-3.2*u,y+2.6*u]]);stroke(g,'#9a3412',u*.35,[[x,y-3*u],[x,y+2.8*u]]);stroke(g,'#9a3412',u*.35,[[x,y-3*u],[x+3.2*u,y+2.6*u]])}
 if(k==='thorn'){stroke(g,'#166534',u*.9,[[x-4.4*u,y+3*u],[x+4.4*u,y-3*u]]);[[-2.4,1.6,1],[0,0,-1],[2.4,-1.6,1]].forEach(([a,b,s2])=>{g.fillStyle='#b91c1c';g.beginPath();g.moveTo(x+a*u-.7*u,y+b*u-.5*u*s2);g.lineTo(x+a*u+.7*u,y+b*u+.5*u*s2);g.lineTo(x+a*u-1.2*u*s2,y+b*u-2*u);g.closePath();g.fill()});disc(g,x+3.6*u,y-3.4*u,1.4*u,'#e11d48')}
 if(k==='ears'){egg(g,x-1.6*u,y-2*u,1*u,3*u,'#a8a29e',-.15);egg(g,x+1.6*u,y-2*u,1*u,3*u,'#a8a29e',.15);egg(g,x-1.6*u,y-2*u,.5*u,2.2*u,'#fbcfe8',-.15);egg(g,x+1.6*u,y-2*u,.5*u,2.2*u,'#fbcfe8',.15);disc(g,x,y+2*u,2.6*u,'#a8a29e');disc(g,x-.9*u,y+1.6*u,.35*u,INK);disc(g,x+.9*u,y+1.6*u,.35*u,INK)}
 if(k==='roots'){slab(g,x-.8*u,y-4.6*u,1.6*u,4.6*u,'#92400e');egg(g,x,y-4*u,3*u,1.6*u,'#16a34a');stroke(g,'#78350f',u*.5,[[x,y],[x-3.6*u,y+3.6*u]]);stroke(g,'#78350f',u*.5,[[x,y],[x+3.6*u,y+3.6*u]]);stroke(g,'#78350f',u*.5,[[x,y],[x,y+4.4*u]]);stroke(g,'#78350f',u*.4,[[x,y+1*u],[x-4.4*u,y+1.6*u]]);stroke(g,'#78350f',u*.4,[[x,y+1*u],[x+4.4*u,y+1.6*u]]);stroke(g,dk?'#a8a29e':'#57534e',u*.3,[[x-4.6*u,y],[x+4.6*u,y]])}
 if(k==='bike'){g.strokeStyle=ln;g.lineWidth=u*.5;[-2.6,2.6].forEach(d=>{g.beginPath();g.arc(x+d*u,y+1.6*u,2*u,0,7);g.stroke()});stroke(g,'#dc2626',u*.6,[[x-2.6*u,y+1.6*u],[x-.4*u,y-1.6*u],[x+2*u,y-1.6*u],[x+2.6*u,y+1.6*u]]);stroke(g,'#dc2626',u*.6,[[x-.4*u,y-1.6*u],[x+.4*u,y+1.6*u],[x+2*u,y-1.6*u]])}
 if(k==='swim'){g.fillStyle='#0284c7';g.fillRect(x-4.6*u,y,9.2*u,3.6*u);disc(g,x-2.6*u,y-.4*u,1.2*u,'#f59e0b');stroke(g,'#f59e0b',u*.8,[[x-1.6*u,y-.2*u],[x+3.4*u,y-.6*u]]);stroke(g,'#ffffff',u*.3,[[x-4*u,y+1.4*u],[x-2.4*u,y+1*u],[x-.8*u,y+1.4*u],[x+.8*u,y+1*u],[x+2.4*u,y+1.4*u]])}
 if(k==='deer'){egg(g,x,y+.4*u,3*u,1.6*u,'#a16207');disc(g,x+3.2*u,y-1.6*u,1.2*u,'#a16207');[[-2,0],[-1,0],[1.6,0],[2.4,0]].forEach(([a])=>stroke(g,'#a16207',u*.5,[[x+a*u,y+1.4*u],[x+a*u,y+4*u]]));stroke(g,'#78350f',u*.35,[[x+3*u,y-2.6*u],[x+2.4*u,y-4.4*u]]);stroke(g,'#78350f',u*.35,[[x+3.6*u,y-2.6*u],[x+4.4*u,y-4.4*u]]);disc(g,x-4*u,y+3*u,1*u,'#16a34a');disc(g,x-2.4*u,y+3.4*u,.8*u,'#16a34a')}
 if(k==='quiet'){g.strokeStyle=ln;g.lineWidth=u*.45;[1.4,2.6,3.8].forEach(r=>{g.beginPath();g.arc(x-3*u,y,r*u,-.7,.7);g.stroke()});disc(g,x+2.6*u,y,1.6*u,'#facc15');disc(g,x+2.2*u,y-.4*u,.3*u,INK);g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+1*u,y);g.lineTo(x+.2*u,y+.4*u);g.lineTo(x+1*u,y+.7*u);g.fill()}
 if(k==='tent'){g.fillStyle='#ea580c';g.beginPath();g.moveTo(x,y-3.6*u);g.lineTo(x-4*u,y+3*u);g.lineTo(x+4*u,y+3*u);g.closePath();g.fill();stroke(g,ln,u*.3,[[x,y-3.6*u],[x-4.8*u,y+3.4*u]]);stroke(g,ln,u*.3,[[x,y-3.6*u],[x+4.8*u,y+3.4*u]]);stroke(g,'#38bdf8',u*.35,[[x-4.8*u,y-3*u],[x-2.4*u,y-3.4*u]]);stroke(g,'#38bdf8',u*.35,[[x-4.6*u,y-1.6*u],[x-2.8*u,y-1.9*u]])}
 if(k==='turtle'){egg(g,x,y,3.6*u,2.6*u,'#15803d');disc(g,x+4*u,y-.4*u,1.1*u,'#84cc16');[[-2.4,2],[2.4,2],[-2.4,-2],[2.4,-2]].forEach(([a,b])=>egg(g,x+a*u,y+b*u,.9*u,.6*u,'#84cc16'));g.strokeStyle='#bbf7d0';g.lineWidth=u*.3;g.beginPath();g.arc(x,y,1.2*u,0,7);g.stroke()}
 if(k==='duck'){egg(g,x-.6*u,y+1.2*u,3.2*u,2*u,'#facc15');disc(g,x+1.8*u,y-1.6*u,1.6*u,'#facc15');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+3.1*u,y-1.8*u);g.lineTo(x+4.6*u,y-1.3*u);g.lineTo(x+3.1*u,y-.8*u);g.closePath();g.fill();disc(g,x+2.1*u,y-2*u,.35*u,INK);egg(g,x-1*u,y+3.6*u,1.2*u,.5*u,'#ea580c')}
 if(k==='rose'){stroke(g,'#166534',u*.6,[[x,y+4.4*u],[x,y-1*u]]);[[0,2],[0,.4]].forEach(([a,b],i)=>{g.fillStyle='#b91c1c';g.beginPath();g.moveTo(x,y+b*u);g.lineTo(x+(i?1.4:-1.4)*u,y+(b-.6)*u);g.lineTo(x,y+(b-.8)*u);g.fill()});disc(g,x,y-2.4*u,2*u,'#e11d48');disc(g,x,y-2.4*u,.9*u,'#9f1239')}
 if(k==='stick'){stroke(g,'#92400e',u*.6,[[x-4*u,y+3*u],[x+4*u,y-3*u]])}
 if(k==='spoon'){stroke(g,'#64748b',u*.7,[[x-4*u,y+3*u],[x+1*u,y-.8*u]]);egg(g,x+2.4*u,y-1.8*u,1.4*u,2*u,'#94a3b8',-.9)}
 if(k==='webpaddle'){stroke(g,'#92400e',u*.7,[[x-4.4*u,y+3.4*u],[x-.4*u,y+.4*u]]);g.save();g.translate(x+1.4*u,y-1.2*u);g.rotate(-.9);g.fillStyle='#ea580c';g.beginPath();g.moveTo(0,3*u);g.lineTo(-3.2*u,-2.4*u);g.quadraticCurveTo(-1.6*u,-1.6*u,-1*u,-3*u);g.quadraticCurveTo(0,-2*u,1*u,-3*u);g.quadraticCurveTo(1.6*u,-1.6*u,3.2*u,-2.4*u);g.closePath();g.fill();g.restore()}
 g.restore()}
return{SURF,STRIP,PAIRNOTE,NATURE,JOBS,COPY,OARS,ASKS,INTRO,ALT,DONE,INK,PALE,GOOD,WRONG,EDGE,SEL,FACE,rr,lines,draw,hook,loop}})();
