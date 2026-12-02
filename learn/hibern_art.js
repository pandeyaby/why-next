/* Data and pictures for flaghibern (Hibernation: a long winter sleep; Science, ages 5-6).
   British Hedgehog Preservation Society, Hibernation leaflet L2: in winter food (beetles, caterpillars, worms) is hard
   to find, so the hedgehog slows its body: heart about 190 a minute falls to about 20, body about 35 C falls to 10 C or
   less, and it breathes only once every few minutes; nests are dry leaves and grass under hedges, log piles or sheds;
   it wakes now and then, a disturbance can wake it, keeping it in a shed uses its fat faster, and hibernation ends about
   mid-March to early April. BHPS: never give hedgehogs milk (it upsets their tummies) or bread. The Wildlife Trusts: in
   the UK only hedgehogs, dormice and bats truly hibernate; grey squirrels stay active and dig up the nuts they buried;
   swallows migrate to Africa. Hoglets are mostly born in June and July (BHPS). */
const HIBKIT=(()=>{
const INK='#0f172a',SNOW='#f8fafc',OK='#15803d',NO='#b91c1c',EDGE='#94a3b8',HOT='#1d4ed8',FF='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: autumn food. good = real hedgehog food that adds fat */
const MEALS=[{k:'beetle',t:'Beetle',good:1},{k:'milk',t:'Milk',good:0,why:'No milk! Milk gives hedgehogs a bad tummy.'},
 {k:'worm',t:'Worm',good:1},{k:'bread',t:'Bread',good:0,why:'Bread fills a hedgehog up but gives it no fat for winter.'},{k:'grub',t:'Caterpillar',good:1}];
/* scene 2: what goes in a winter nest */
const STUFF=[{k:'leaves',t:'Dry leaves',good:1},{k:'bag',t:'Plastic bag',good:0,why:'A plastic bag is litter. A hedgehog can get stuck in it.'},
 {k:'grass',t:'Dry grass',good:1},{k:'mud',t:'Wet mud',good:0,why:'Wet mud is cold and soggy. A nest needs dry things.'}];
/* scene 3: three dials, awake then hibernating (BHPS figures) */
const DIALS=[{k:'heart',t:'Heart',awake:'About 190 beats a minute',sleep:'About 20 beats a minute: very slow'},
 {k:'temp',t:'Body',awake:'Warm: about 35 \u00b0C',sleep:'Cold: 10 \u00b0C or less'},
 {k:'puff',t:'Breathing',awake:'Lots of breaths',sleep:'One breath every few minutes'}];
/* scene 4: what animals do in winter */
const PLANS=['Sleeps all winter','Flies far away','Stays awake'];
const BEASTS=[{k:'hog',t:'Hedgehog',p:0},{k:'squirrel',t:'Squirrel',p:2,why:'A squirrel does not hibernate. It stays awake and digs up the nuts it hid.'},
 {k:'swallow',t:'Swallow',p:1,why:'A swallow does not sleep all winter. It flies far away to a warm place.'},{k:'dormouse',t:'Dormouse',p:0},
 {k:'robin',t:'Robin',p:2,why:'A robin stays awake all winter. It fluffs up its feathers to keep warm.'},{k:'bat',t:'Bat',p:0}];
/* scene 5: you find a hedgehog asleep in a leaf pile in December */
const ACTS=[{t:'Leave the leaf pile alone',good:1,ok:'Yes. It sleeps on, and keeps its fat.'},
 {t:'Pick it up to say hello',good:0,why:'Waking up uses lots of its fat. Then it may not have enough to last the winter.',burn:1},
 {t:'Take it inside to keep warm',good:0,why:'Inside it wakes up and uses its fat fast. Its own nest is the best place.',burn:1},
 {t:'Out in the day in winter? Tell a grown-up',good:1,ok:'Yes. A hedgehog out in the day in winter may need help.'}];
/* scene 6: the hedgehog's year */
const SEASONS=['Autumn','Winter','Spring','Summer'];
const JOBS=[{k:'grub',t:'Eats lots',s:0},{k:'zzz',t:'Hibernates',s:1},{k:'thin',t:'Wakes up thin and hungry',s:2},{k:'baby',t:'Has babies',s:3}];
const QUIZ=[{q:'Why does a hedgehog hibernate?',a:'There is little food to find in winter',o:[['It is lazy','lazy'],['It only likes the dark','dark']]},
 {q:'A hedgehog is hibernating. What is its heart doing?',a:'Beating very slowly',o:[['Beating very fast to keep warm','fast'],['It has stopped for good','stop']]},
 {q:'What does a squirrel do in winter?',a:'Stays awake and finds the nuts it hid',o:[['Sleeps all winter','squirrel'],['Flies far away','fly']]},
 {q:'You find a hedgehog asleep in a leaf pile in winter. What do you do?',a:'Leave it alone',o:[['Take it inside to get warm','wake'],['Pick it up to look','wake']]},
 {q:'What should a hedgehog eat in autumn?',a:'Beetles and worms',o:[['A bowl of milk','milk'],['Bread','bread']]},
 {q:'How does a hedgehog look when it wakes up in spring?',a:'Thin and hungry',o:[['Fatter than before','fat'],['Just the same','fat']]},
 {q:'What does a swallow do in winter?',a:'Flies far away to a warm place',o:[['Hibernates in a nest','swallow'],['Stays and fluffs up','swallow']]}];
const SAY=['Autumn is here. Soon there will be hardly any bugs to eat. Feed the hedgehog to fill up its fat for winter.',
 'A hedgehog needs a dry, cosy nest under a hedge. Put the right things in the nest.',
 'Now the hedgehog hibernates. Drag it into its nest, then tap each dial to see what its body does.',
 'Not every animal hibernates. Drag each animal to what it does in winter.',
 'It is December. You find a hedgehog asleep in a leaf pile. Tap the two kind things to do.',
 'What does a hedgehog do all year? Drag each job to its season.'];
const SEE=['A hedgehog with an empty fat bar, and five foods: a beetle, milk, a worm, bread and a caterpillar.',
 'An empty nest under a hedge, and four things: dry leaves, a plastic bag, dry grass and wet mud.',
 'A hedgehog outside its nest, and three dials: heart, body and breathing.',
 'Three groups: sleeps all winter, flies far away, stays awake. Six animals to sort.',
 'A hedgehog asleep in a leaf pile, its fat bar, and four things you could do.',
 'Four seasons, autumn, winter, spring and summer, and four hedgehog jobs to match.'];
const DONE=['The fat bar is full. Now the hedgehog can live on its fat all winter.','A dry nest of leaves and grass: cosy, and safe from rain.',
 'Its heart is slow, its body is cold, and it hardly breathes. So it uses very little fat.','Hedgehogs, dormice and bats sleep all winter. Swallows fly away. Squirrels and robins stay awake.',
 'You let it sleep. It keeps its fat for the rest of the winter.','Autumn: eat. Winter: hibernate. Spring: wake up thin. Summer: babies.'];
const box=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const rows=[];let row='';for(const word of String(t).split(' ')){const s=row?row+' '+word:word;if(row&&g.measureText(s).width>w){rows.push(row);row=word}else row=s}if(row)rows.push(row);return rows}
const blob=(g,x,y,rx,ry,c,a)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.fill()};
const pin=(g,x,y,r,c)=>blob(g,x,y,r,r,c);
/* picture k centred on (x,y), about s wide; dk = dark theme; asleep = curled up, eyes shut */
function pic(g,k,x,y,s,dk,asleep){const u=s/10,line=dk?SNOW:INK;g.save();g.lineCap='round';g.lineWidth=Math.max(1.5,u*.5);g.strokeStyle=line;
 if(k==='hog'||k==='thin'||k==='zzz'){const fat=k==='thin'?.75:1,curl=asleep||k==='zzz';g.strokeStyle='#57534e';g.lineWidth=u*.55;
  for(let i=0;i<13;i++){const a=Math.PI*(1.05+i*.075);g.beginPath();g.moveTo(x+Math.cos(a)*3*u*fat,y+Math.sin(a)*2.4*u);g.lineTo(x+Math.cos(a)*4.6*u*fat,y+Math.sin(a)*3.8*u);g.stroke()}
  blob(g,x,y,4*u*fat,(curl?3:2.6)*u,'#78716c');if(!curl){blob(g,x+3.6*u*fat,y+.8*u,1.6*u,1.1*u,'#d6c3a5');pin(g,x+5*u*fat,y+.9*u,.4*u,INK);pin(g,x+3.4*u*fat,y,.32*u,INK)}
  else{g.strokeStyle=line;g.lineWidth=u*.35;g.font=`700 ${Math.round(2.6*u)}${FF}`;g.fillStyle=line;g.textAlign='center';if(k==='zzz')g.fillText('z z',x+4.4*u,y-3.4*u)}}
 if(k==='beetle'){blob(g,x,y,2.4*u,3*u,'#1e3a8a');pin(g,x,y-3.2*u,1.1*u,'#0f172a');g.strokeStyle='#0f172a';[-1,1].forEach(d=>{[-1,0,1].forEach(j=>{g.beginPath();g.moveTo(x+d*2.2*u,y+j*1.4*u);g.lineTo(x+d*3.8*u,y+j*1.8*u);g.stroke()})})}
 if(k==='worm'){g.strokeStyle='#db2777';g.lineWidth=u*1.3;g.beginPath();g.moveTo(x-4*u,y+1*u);g.bezierCurveTo(x-2*u,y-3*u,x,y+3*u,x+2*u,y-1*u);g.quadraticCurveTo(x+3*u,y-2*u,x+4*u,y);g.stroke()}
 if(k==='grub'){for(let i=0;i<5;i++)pin(g,x-3.2*u+i*1.6*u,y+(i%2?-.4*u:.4*u),1.2*u,i===4?'#166534':'#22c55e')}
 if(k==='milk'){g.fillStyle='#e2e8f0';box(g,x-1.8*u,y-2.6*u,3.6*u,6*u,u*.6);g.fill();g.fillStyle='#2563eb';g.fillRect(x-1*u,y-3.8*u,2*u,1.3*u);g.strokeStyle=EDGE;box(g,x-1.8*u,y-2.6*u,3.6*u,6*u,u*.6);g.stroke()}
 if(k==='bread'){g.fillStyle='#d97706';box(g,x-3*u,y-3*u,6*u,6*u,u*1.6);g.fill();g.fillStyle='#fde68a';box(g,x-2.2*u,y-2.2*u,4.4*u,4.6*u,u*1.2);g.fill()}
 if(k==='leaves'){[['#b45309',-1.6,.4,-.7],['#ca8a04',1.4,0,.6],['#9a3412',0,-1.3,0]].forEach(([c,dx,dy,a])=>blob(g,x+dx*u,y+dy*u,1.5*u,2.9*u,c,a))}
 if(k==='grass'){g.strokeStyle='#a3a33a';g.lineWidth=u*.45;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*.7*u,y+3*u);g.quadraticCurveTo(x+i*.2*u,y-1*u,x+i*1.1*u,y-3.4*u);g.stroke()}}
 if(k==='bag'){g.fillStyle='rgba(148,163,184,.55)';box(g,x-2.8*u,y-2*u,5.6*u,5.4*u,u*.8);g.fill();g.strokeStyle=EDGE;g.beginPath();g.arc(x-1.2*u,y-2*u,1*u,Math.PI,0);g.arc(x+1.2*u,y-2*u,1*u,Math.PI,0);g.stroke()}
 if(k==='mud'){blob(g,x,y+1*u,4*u,2*u,'#57381f');blob(g,x-1.2*u,y,1*u,.5*u,'#7dd3fc')}
 if(k==='nest'){blob(g,x,y+1.2*u,5*u,2.6*u,'#92400e');[-3,-1,1,3].forEach(d=>blob(g,x+d*u,y,1.2*u,2*u,'#b45309',d*.3))}
 if(k==='heart'){g.fillStyle='#dc2626';g.beginPath();g.moveTo(x,y+3.4*u);g.bezierCurveTo(x-5*u,y,x-3*u,y-4*u,x,y-1.6*u);g.bezierCurveTo(x+3*u,y-4*u,x+5*u,y,x,y+3.4*u);g.fill()}
 if(k==='temp'){g.fillStyle='#e2e8f0';box(g,x-1*u,y-4*u,2*u,6.4*u,u);g.fill();pin(g,x,y+2.8*u,1.7*u,'#dc2626');g.fillStyle='#dc2626';g.fillRect(x-.45*u,y-(asleep?.2:3)*u,.9*u,(asleep?2.4:5.2)*u)}
 if(k==='puff'){[[-1.6,0,1.6],[.6,-.8,2],[1.8,.8,1.4]].forEach(([dx,dy,r])=>pin(g,x+dx*u,y+dy*u,r*u,'#bae6fd'))}
 if(k==='squirrel'){blob(g,x-2.6*u,y-1*u,1.8*u,3.6*u,'#9ca3af',-.3);blob(g,x+.6*u,y+.8*u,2.2*u,2.6*u,'#6b7280');pin(g,x+1.6*u,y-2*u,1.4*u,'#6b7280');pin(g,x+2.2*u,y-2.3*u,.3*u,INK)}
 if(k==='swallow'){g.fillStyle=dk?'#60a5fa':'#1e40af';g.beginPath();g.moveTo(x-4.4*u,y-2*u);g.lineTo(x,y);g.lineTo(x+4.4*u,y-2*u);g.lineTo(x+1*u,y+1*u);g.lineTo(x+2*u,y+3.6*u);g.lineTo(x,y+1.8*u);g.lineTo(x-2*u,y+3.6*u);g.lineTo(x-1*u,y+1*u);g.closePath();g.fill();pin(g,x,y-.4*u,.9*u,'#b91c1c')}
 if(k==='dormouse'){g.strokeStyle='#d97706';g.lineWidth=u*.9;g.beginPath();g.arc(x-1.4*u,y+.8*u,3.4*u,.4,2.8);g.stroke();blob(g,x,y,3*u,2.4*u,'#f59e0b');pin(g,x+2.2*u,y-1.2*u,1*u,'#f59e0b');pin(g,x+2.7*u,y-.8*u,.3*u,INK)}
 if(k==='robin'){blob(g,x,y,3*u,2.6*u,'#92400e');blob(g,x+1*u,y+.6*u,1.8*u,1.6*u,'#ea580c');pin(g,x+2.2*u,y-1.6*u,1.3*u,'#92400e');pin(g,x+2.6*u,y-1.9*u,.3*u,INK)}
 if(k==='bat'){g.fillStyle=dk?'#94a3b8':'#334155';[-1,1].forEach(d=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*3*u,y-3.4*u,x+d*5*u,y-1*u);g.quadraticCurveTo(x+d*3*u,y-.4*u,x+d*2.4*u,y+1.4*u);g.closePath();g.fill()});pin(g,x,y,1.4*u,dk?'#cbd5e1':'#475569')}
 if(k==='baby'){pic(g,'hog',x-1.4*u,y-.6*u,s*.62,dk);pic(g,'hog',x+2.4*u,y+1.6*u,s*.36,dk)}
 g.restore()}
return{MEALS,STUFF,DIALS,PLANS,BEASTS,ACTS,SEASONS,JOBS,QUIZ,SAY,SEE,DONE,INK,SNOW,OK,NO,EDGE,HOT,FF,box,wrap,pic}})();
