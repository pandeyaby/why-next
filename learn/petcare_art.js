/* Data and pictures for flagpetcare (Looking after a pet: what it needs every day; Personal & Social, ages 6-7).
   The five welfare needs come from the Animal Welfare Act 2006, s.9 (England and Wales), as PDSA and RSPCA explain them:
   diet (food and fresh water), environment (a home), company, behaviour (time to do what it likes doing) and health.
   RSPCA rabbit diet: hay and grass about 85%, leafy greens about 10%, pellets about 5%; carrots are sugary, so only a
   small treat. RSPCA: goldfish bowls are unsuitable (a goldfish needs a big tank with a filter); rabbits need a friendly
   rabbit companion; Syrian hamsters live alone. RSPCA: a rabbit that stops eating needs a vet the same day. */
const PETKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',GOOD='#15803d',BAD='#b91c1c',RIM='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: the rabbit's food. zone 0 = most of its food, 1 = a small bit, 2 = not for rabbits */
const ZONES=['Most of its food','Just a small bit','Not for rabbits'];
const FOODS=[{k:'hay',t:'Hay',z:0,ok:'Hay is most of a rabbit\u2019s food: a pile as big as the rabbit, every day.'},
 {k:'greens',t:'Leafy greens',z:1,ok:'Leafy greens: a handful a day.',no:'Greens are good, but only a handful. Hay is the big pile.'},
 {k:'carrot',t:'Carrot',z:1,ok:'A carrot is sweet, so it is only a small treat.',no:'Rabbits in cartoons eat carrots, but carrots are sugary. Only a small treat.'},
 {k:'pellets',t:'Pellets',z:1,ok:'Pellets: just an egg cup full.',no:'Too many pellets make a rabbit fat. Just an egg cup full.'},
 {k:'choc',t:'Chocolate',z:2,ok:'Chocolate is people food. It can make pets very ill.',no:'Never give a pet chocolate. It can make it very ill.'},
 {k:'crisps',t:'Crisps',z:2,ok:'Crisps are people food, not rabbit food.',no:'Crisps are salty people food. Not for rabbits.'}];
/* scene 2: water bowls; need = it must be changed today */
const BOWLS=[{k:'full',t:'Full and clean',need:0},{k:'empty',t:'Empty',need:1},{k:'green',t:'Green and dirty',need:1},{k:'bits',t:'Food bits in it',need:1}];
/* scene 3: homes. each pet has one right home; reasons for the wrong ones */
const HOMES=[{k:'hutch',t:'Small box, no room to hop'},{k:'run',t:'Hutch with a big run'},{k:'bowl',t:'Small round bowl'},{k:'tank',t:'Big tank with a filter'}];
const LODGERS=[{k:'rabbit',t:'Rabbit',home:1,why:{0:'A rabbit needs room to hop, run and stand up tall. A small box is too small.',2:'A rabbit cannot live in water!',3:'A tank is for fish. A rabbit needs a hutch with a big run.'}},
 {k:'fish',t:'Goldfish',home:3,why:{0:'A goldfish lives in water, not a box.',1:'A goldfish lives in water, not a hutch.',2:'A small bowl gets dirty fast and has no room. A goldfish needs a big tank with a filter.'}}];
/* scene 4: company. 0 = needs a friend of its own kind, 1 = likes to live on its own */
const PALS=['Needs a friend like itself','Likes to live alone'];
const CRITTERS=[{k:'rabbit',t:'Rabbit',z:0,no:'A rabbit alone gets lonely, even with toys. It needs another friendly rabbit.'},
 {k:'guinea',t:'Guinea pig',z:0,no:'Guinea pigs chat and snuggle. A guinea pig needs a guinea pig friend.'},
 {k:'hamster',t:'Syrian hamster',z:1,no:'A Syrian hamster likes to live on its own. Two together may fight.'}];
/* scene 5: time to do what it likes doing */
const DOINGS=[{k:'lead',t:'A walk every day',who:'dog'},{k:'dig',t:'A box to dig in',who:'rabbit'},{k:'post',t:'A post to scratch',who:'cat'}];
const PLAYERS=[{k:'dog',t:'Dog'},{k:'rabbit',t:'Rabbit'},{k:'cat',t:'Cat'}];
/* scene 6: well or poorly? */
const LOOKS=[{k:'rabbit',t:'Eating hay, hopping',sick:0},{k:'rabbit',t:'Not eating, hiding',sick:1,sad:1},{k:'dog',t:'Limping on one leg',sick:1,sad:1},{k:'dog',t:'Running, tail wagging',sick:0}];
const QUIZ=[{q:'What should most of a rabbit\u2019s food be?',a:'Hay',o:[['Carrots','carrot'],['Pellets','pellets']]},
 {q:'Which home is right for a goldfish?',a:'A big tank with a filter',o:[['A small round bowl','bowl'],['A jam jar','bowl']]},
 {q:'Bun the rabbit lives alone with lots of toys. What does Bun need?',a:'Another friendly rabbit',o:[['More toys','alone'],['Nothing: Bun is fine','alone']]},
 {q:'Your friend wants to give the dog some chocolate. What do you say?',a:'No: chocolate can make dogs very ill',o:[['Yes, just a little','people'],['Yes, dogs love sweets','people']]},
 {q:'The water bowl is green and dirty. What do you do?',a:'Ask a grown-up to change it for fresh water',o:[['Leave it: there is still water','water'],['Add a little more on top','water']]},
 {q:'Your rabbit has not eaten all morning. What do you do?',a:'Tell a grown-up now',o:[['Wait a few days','wait'],['Give it a carrot and forget it','wait']]}];
const SAY=['Most rabbits in cartoons eat carrots. Is that right? Drag each food to where it goes, or use the buttons.',
 'Pets need fresh, clean water every day. Tap each bowl that needs fresh water.',
 'A home must fit the pet. Drag each pet to its home.',
 'Some pets need a friend of their own kind. Some like to live alone. Drag each pet to its group.',
 'Pets need time to do what they like doing. Drag each thing to the pet that needs it.',
 'A poorly pet cannot tell you. You have to look. Tap each pet that looks poorly.'];
const SEE=['A rabbit and three food zones: most of its food, just a small bit, not for rabbits. Six foods to sort: hay, leafy greens, carrot, pellets, chocolate and crisps.',
 'Four water bowls: one full and clean, one empty, one green and dirty, one with food bits in it.',
 'Four homes: a small box, a hutch with a big run, a small round bowl and a big tank with a filter. A rabbit and a goldfish to place.',
 'Two groups: needs a friend like itself, and likes to live alone. A rabbit, a guinea pig and a Syrian hamster to sort.',
 'A dog, a rabbit and a cat. Three things to give: a walk every day, a box to dig in, a post to scratch.',
 'Four pets: a rabbit eating hay, a rabbit hiding and not eating, a dog limping, a dog running with its tail wagging.'];
const WELL=['Hay is the big pile. Carrots and pellets are small bits. People food is not for rabbits.',
 'All the bowls are fresh and full.','The rabbit has room to hop, and the goldfish has a big clean tank.',
 'Rabbits and guinea pigs get a friend. The Syrian hamster lives alone.','Each pet has its own thing to do.',
 'You spotted both poorly pets. Tell a grown-up, who can call the vet.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';String(t).split(' ').forEach(word=>{const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s});if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const oval=(g,x,y,a,b,c,rot)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot||0,0,7);g.fill()};
const slab=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||2);g.fill()};
/* draw picture k centred on (x,y), about s across; dk = dark theme; sad = droopy pose */
function draw(g,k,x,y,s,dk,sad){const u=s/10,ink=dk?PALE:INK;g.save();g.lineWidth=Math.max(1.5,u*.45);g.strokeStyle=ink;g.lineCap='round';
 if(k==='rabbit'){const fur=dk?'#d6d3d1':'#a8a29e';oval(g,x,y+1.5*u,3.4*u,2.6*u,fur);dot(g,x+2.6*u,y-.6*u,1.9*u,fur);
  oval(g,x+2*u,y-(sad?2*u:3.6*u),.7*u,sad?1.6*u:2.2*u,fur,sad?-1.1:-.2);oval(g,x+3.2*u,y-(sad?2*u:3.6*u),.7*u,sad?1.6*u:2.2*u,fur,sad?1.1:.2);dot(g,x-3.2*u,y+1*u,1*u,'#ffffff');dot(g,x+3.2*u,y-.9*u,.38*u,INK);dot(g,x+4.3*u,y-.2*u,.32*u,'#f472b6')}
 if(k==='guinea'){oval(g,x,y+.6*u,4*u,2.7*u,'#b45309');oval(g,x-1.5*u,y+.2*u,1.6*u,1.4*u,'#ffffff');dot(g,x+2.9*u,y-.4*u,.4*u,INK);oval(g,x+1.8*u,y-1.8*u,.8*u,.5*u,'#78350f')}
 if(k==='hamster'){dot(g,x,y+.6*u,3.4*u,'#f59e0b');oval(g,x,y+1.6*u,2.2*u,1.6*u,'#fef3c7');dot(g,x-2.2*u,y-2.4*u,.9*u,'#f59e0b');dot(g,x+2.2*u,y-2.4*u,.9*u,'#f59e0b');dot(g,x-1*u,y-.3*u,.38*u,INK);dot(g,x+1*u,y-.3*u,.38*u,INK)}
 if(k==='fish'){oval(g,x-.6*u,y,3.1*u,2*u,'#f97316');g.fillStyle='#f97316';g.beginPath();g.moveTo(x+2*u,y);g.lineTo(x+4.3*u,y-2.1*u);g.lineTo(x+4.3*u,y+2.1*u);g.closePath();g.fill();dot(g,x-2.2*u,y-.5*u,.45*u,INK)}
 if(k==='dog'){const c='#92400e';oval(g,x-.5*u,y+1.2*u,3.6*u,2*u,c);dot(g,x+3*u,y-1.2*u,1.9*u,c);oval(g,x+2*u,y-1.2*u,.8*u,1.6*u,'#451a03',.3);dot(g,x+3.6*u,y-1.6*u,.38*u,PALE);dot(g,x+4.8*u,y-.8*u,.45*u,INK);
  g.strokeStyle=c;g.lineWidth=u*.9;[-3,-1.4,.6,2.2].forEach((d,i)=>{g.beginPath();g.moveTo(x+d*u,y+2.6*u);g.lineTo(x+d*u+(sad&&i===3?1.2*u:0),y+(sad&&i===3?3.6*u:4.4*u));g.stroke()});
  g.beginPath();g.moveTo(x-4*u,y+.6*u);g.lineTo(x-5*u,sad?y+2.4*u:y-1.6*u);g.stroke()}
 if(k==='cat'){g.fillStyle='#64748b';[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*2.5*u,y-1.2*u);g.lineTo(x+d*2.1*u,y-3.9*u);g.lineTo(x+d*.7*u,y-2.3*u);g.closePath();g.fill()});dot(g,x,y,2.7*u,'#64748b');dot(g,x-1*u,y-.4*u,.42*u,'#fde047');dot(g,x+1*u,y-.4*u,.42*u,'#fde047')}
 if(k==='hay'){g.strokeStyle='#ca8a04';g.lineWidth=u*.5;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(x+i*.8*u,y+3*u);g.quadraticCurveTo(x+i*.3*u,y,x+i*.9*u-.8*u,y-3*u);g.stroke()}}
 if(k==='greens'){[[-1.6,.2,-.6],[1.4,0,.6],[0,-1,0]].forEach(([dx,dy,r])=>oval(g,x+dx*u,y+dy*u,1.6*u,3*u,'#16a34a',r))}
 if(k==='carrot'){g.fillStyle='#ea580c';g.beginPath();g.moveTo(x-1.4*u,y-2*u);g.lineTo(x+1.4*u,y-2*u);g.lineTo(x,y+4*u);g.closePath();g.fill();oval(g,x-.8*u,y-3*u,.6*u,1.4*u,'#16a34a',-.4);oval(g,x+.8*u,y-3*u,.6*u,1.4*u,'#16a34a',.4)}
 if(k==='pellets'){for(let i=0;i<7;i++)oval(g,x+((i%4)-1.5)*1.6*u,y+(i<4?.8*u:-.8*u),.7*u,.45*u,'#65a30d',i)}
 if(k==='choc'){slab(g,x-3*u,y-2*u,6*u,4*u,'#78350f',u*.4);g.strokeStyle='#451a03';g.beginPath();g.moveTo(x,y-2*u);g.lineTo(x,y+2*u);g.moveTo(x-3*u,y);g.lineTo(x+3*u,y);g.stroke()}
 if(k==='crisps'){slab(g,x-2.6*u,y-3.4*u,5.2*u,6.8*u,'#dc2626',u*.8);oval(g,x,y,1.6*u,1.1*u,'#fde047')}
 if(k==='full'||k==='empty'||k==='green'||k==='bits'){slab(g,x-4*u,y,8*u,2.4*u,'#475569',u);const w={full:'#38bdf8',green:'#4d7c0f',bits:'#38bdf8'}[k];if(w)oval(g,x,y,3.8*u,1*u,w);
  if(k==='bits')[-1.6,0,1.4].forEach(d=>dot(g,x+d*u,y,.45*u,'#78350f'));if(k==='empty'){g.strokeStyle=RIM;g.beginPath();g.ellipse(x,y,3.8*u,1*u,0,0,7);g.stroke()}}
 if(k==='hutch'){slab(g,x-2.6*u,y-2.4*u,5.2*u,4.8*u,'#92400e',u*.4);g.strokeStyle=PALE;g.strokeRect(x-1.6*u,y-1.4*u,3.2*u,2.6*u)}
 if(k==='run'){slab(g,x-4.6*u,y-2*u,3.6*u,4*u,'#92400e',u*.4);g.strokeStyle=dk?PALE:'#334155';g.lineWidth=u*.25;g.strokeRect(x-1*u,y-.6*u,5.6*u,2.6*u);for(let i=0;i<6;i++){g.beginPath();g.moveTo(x-1*u+i*1.1*u,y-.6*u);g.lineTo(x-1*u+i*1.1*u,y+2*u);g.stroke()}oval(g,x+2*u,y+1.6*u,2.4*u,.35*u,'#16a34a')}
 if(k==='bowl'){g.strokeStyle=dk?PALE:'#334155';g.lineWidth=u*.4;g.beginPath();g.arc(x,y,2.4*u,0,7);g.stroke();oval(g,x,y+.6*u,2*u,1.4*u,'#7dd3fc')}
 if(k==='tank'){slab(g,x-4.6*u,y-2.8*u,9.2*u,5.6*u,'#7dd3fc',u*.4);g.strokeStyle=dk?PALE:'#334155';g.lineWidth=u*.35;rr(g,x-4.6*u,y-2.8*u,9.2*u,5.6*u,u*.4);g.stroke();slab(g,x+3*u,y-2.4*u,1*u,3.2*u,'#334155',u*.2);oval(g,x-3*u,y+1.6*u,.5*u,1.4*u,'#16a34a')}
 if(k==='lead'){g.strokeStyle='#dc2626';g.lineWidth=u*.7;g.beginPath();g.arc(x-1*u,y+1*u,2*u,0,7);g.moveTo(x+1*u,y+1*u);g.quadraticCurveTo(x+3*u,y-3*u,x+4*u,y-2*u);g.stroke()}
 if(k==='dig'){slab(g,x-3.8*u,y-1*u,7.6*u,3.4*u,'#a16207',u*.4);oval(g,x,y-1*u,3.4*u,1*u,'#78350f')}
 if(k==='post'){slab(g,x-3.4*u,y+2.6*u,6.8*u,1.2*u,'#57534e');slab(g,x-.9*u,y-3.6*u,1.8*u,6.4*u,'#d6d3d1');g.strokeStyle='#78716c';for(let i=0;i<5;i++){g.beginPath();g.moveTo(x-.9*u,y-3*u+i*1.2*u);g.lineTo(x+.9*u,y-2.6*u+i*1.2*u);g.stroke()}}
 if(k==='vet'){dot(g,x,y,3.4*u,'#dc2626');slab(g,x-.7*u,y-2.2*u,1.4*u,4.4*u,'#ffffff');slab(g,x-2.2*u,y-.7*u,4.4*u,1.4*u,'#ffffff')}
 g.restore()}
return{ZONES,FOODS,BOWLS,HOMES,LODGERS,PALS,CRITTERS,DOINGS,PLAYERS,LOOKS,QUIZ,SAY,SEE,WELL,INK,PALE,GOOD,BAD,RIM,PICK,FONT,rr,lines,draw}})();
