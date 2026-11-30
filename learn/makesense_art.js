/* Data and drawing helpers for flagmakesense (Does my answer make sense?; Learning to Learn, ages 6-7). Sources:
   IREM de Grenoble (1980) 'L'age du capitaine' (most young pupils answered 'how old is the captain?' from the animal
   numbers); Reusser (1988) and Verschaffel, Greer and De Corte (2000) Making Sense of Word Problems (the suspension of
   sense-making: using every number because a sum is expected); EEF (2021) Metacognition and Self-regulated Learning
   (monitoring an answer); NC England (2013) Mathematics aims ('reason mathematically') and Y2 ('check calculations'). */
const DSNS=(()=>{
/* more or fewer: start number, change, Robo's answer */
const DIR=[{s:9,ch:-4,a:13,t:'Robo has 9 grapes. He eats 4. Robo says: 13 grapes are left.'},
 {s:6,ch:5,a:11,t:'6 birds sit on a wall. 5 more birds come. Robo says: now there are 11 birds.'},
 {s:15,ch:-7,a:22,t:'15 cars are in the car park. 7 cars drive away. Robo says: 22 cars are left.'}];
/* could it be true in real life? */
const REAL=[{k:'dog',t:'A dog has 4 legs.',ok:1,why:'Yes, a dog has 4 legs. That can be true.'},
 {k:'gran',t:'Gran is 6. Her grandson is 7.',ok:0,why:'A gran is always older than her grandson. Gran cannot be 6.'},
 {k:'cat',t:'Our cat is taller than our house.',ok:0,why:'A cat is much smaller than a house. That cannot be true.'},
 {k:'spider',t:'A spider has 8 legs.',ok:1,why:'Yes, a spider has 8 legs. That can be true.'},
 {k:'bus',t:'The bus has 2000 wheels.',ok:0,why:'A bus has a few wheels, not 2000. That cannot be true.'},
 {k:'class',t:'My class has 30 children.',ok:1,why:'Lots of classes have about 30 children. That can be true.'}];
/* can the story tell us? two questions about one boat */
const BOAT=[{q:'How old is the captain?',a:'tell',o:[['8','add'],['2','take'],['The story does not tell us','tell']],why:'The story is about sheep and goats. It says nothing about how old the captain is.'},
 {q:'How many animals are on the boat?',a:'8',o:[['8','8'],['2','take2'],['The story does not tell us','no']],why:'5 sheep and 3 goats make 8 animals. This time the story does tell us.'}];
/* Robo's homework: sort */
const HW=[{t:'10 sweets. I eat 2. Now I have 12.',ok:0,why:'Eating takes some away, so there must be fewer than 10, not 12.'},
 {t:'7 ducks. 3 more come. Now there are 10.',ok:1},
 {t:'There are 8 eggs. 11 of them are broken.',ok:0,why:'11 is more than all 8 eggs. Some can never be more than all.'},
 {t:'My teacher is 200 years old.',ok:0,why:'Nobody lives to 200. That cannot be true in real life.'},
 {t:'5 children have 2 shoes each. That is 10 shoes.',ok:1},
 {t:'4 frogs and 3 ducks. The pond is 7 years old.',ok:0,why:'The story does not tell us how old the pond is. Adding 4 and 3 counts animals, not years.'}];
const QS=[{q:'Mia has 12 stickers. She gives away 5. She says she has 17 now. Does that make sense?',a:'No, giving away leaves fewer than 12',o:[['Yes, she used both numbers','sum'],['Yes, 17 is a big number','big']]},
 {q:'There are 6 apples. Tom says 9 of them are red. Does that make sense?',a:'No, 9 is more than all 6 apples',o:[['Yes, 9 is close to 6','close'],['Yes, red apples are common','real']]},
 {q:'There are 3 cats and 4 dogs at the vet. How old is the vet?',a:'The story does not tell us',o:[['7','sum'],['1','sum']]},
 {q:'Sam says his baby sister is 40 years old. Does that make sense?',a:'No, a baby is not 40',o:[['Yes, 40 is a real number','real'],['Yes, if he counted','sum']]},
 {q:'8 bees are on a flower. 2 more come. Which answer makes sense?',a:'10 bees',o:[['6 bees','dir'],['82 bees','digits']]},
 {q:'Robo did a sum with all the numbers. Is his answer right?',a:'Maybe. Check it makes sense',o:[['Yes, always','sum'],['Yes, if it is a big number','big']]}];
const TXT=['Robo the robot did some sums. Is each answer more or fewer than the start? Then say if it makes sense.',
 'There are 10 children. Robo says 13 of them have a hat. Give out Robo\'s 13 hats. What happens?',
 'Could it be true in real life? Tap the 3 things that cannot be true.',
 'A boat has 5 sheep and 3 goats. Answer the questions. Careful: one question is a trick.',
 'Help Robo check his homework. Drag each answer into a box, or tap it and then a box.'];
const DESC=['A number track from 0 to 25. A story and Robo\'s answer sit above it. Pick fewer or more, then say if the answer makes sense.',
 'Ten children stand in two rows. A pile of 13 hats is below them. Drag a hat onto a child, or use the button.',
 'Six cards, each with a sentence and a picture: a dog, a gran, a cat and a house, a spider, a bus and a class. Tap the ones that cannot be true.',
 'A boat with 5 white sheep, 3 brown goats and a captain in a hat. Pick an answer to each question.',
 'Two boxes: makes sense and cannot be right. Six of Robo\'s answers to sort.'];
const DONE=['All 3 checked. Taking away gives fewer. Adding gives more.','13 of 10 cannot be right: some can never be more than all.','You found all 3 that cannot be true.','You saw the trick: the story does not say how old the captain is.','Robo\'s homework is checked. 4 answers could not be right.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',ROBO='#0e7490',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* Robo: a friendly box robot centred on x, feet on y, height h */
function robo(g,x,y,h,dk){const u=h/4;g.lineWidth=2;g.strokeStyle=dk?LIGHT:INK;g.fillStyle=ROBO;rr(g,x-u*.8,y-u*2.2,u*1.6,u*2.2,u*.3);g.fill();g.stroke();
 g.fillStyle='#e0f2fe';rr(g,x-u*.9,y-u*4,u*1.8,u*1.6,u*.35);g.fill();g.stroke();g.fillStyle=INK;[-.38,.38].forEach(k=>{g.beginPath();g.arc(x+k*u,y-u*3.3,u*.17,0,7);g.fill()});
 g.beginPath();g.moveTo(x,y-u*4);g.lineTo(x,y-u*4.5);g.stroke();g.fillStyle='#f59e0b';g.beginPath();g.arc(x,y-u*4.6,u*.17,0,7);g.fill();
 g.strokeStyle=INK;g.beginPath();g.moveTo(x-u*.4,y-u*2.8);g.lineTo(x+u*.4,y-u*2.8);g.stroke()}
function kid(g,x,y,u,col,dk,hat){g.fillStyle=col;rr(g,x-u*.42,y,u*.84,u*1.1,u*.3);g.fill();g.fillStyle='#f3d2b3';g.strokeStyle=dk?LIGHT:INK;g.lineWidth=1.5;g.beginPath();g.arc(x,y-u*.42,u*.42,0,7);g.fill();g.stroke();
 if(hat)hatAt(g,x,y-u*.78,u*.9)}
function hatAt(g,x,y,s){g.fillStyle='#dc2626';g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.moveTo(x-s*.45,y);g.lineTo(x,y-s*.6);g.lineTo(x+s*.45,y);g.closePath();g.fill();g.stroke();g.fillStyle='#fde047';g.beginPath();g.arc(x,y-s*.6,s*.1,0,7);g.fill()}
function legs(g,x,y,r,n,col){g.strokeStyle=col;g.lineWidth=2.5;for(let i=0;i<n;i++){const a=Math.PI*(.15+.7*i/(n-1));g.beginPath();g.moveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.3);g.lineTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.1);g.stroke()}}
/* card pictures, centred on x,y with size s */
function icon(g,k,x,y,s,dk){const ink=dk?LIGHT:INK;g.strokeStyle=ink;g.lineWidth=2;g.lineCap='round';
 if(k==='dog'){g.fillStyle='#b45309';g.beginPath();g.ellipse(x,y,s*.3,s*.16,0,0,7);g.fill();g.beginPath();g.arc(x+s*.32,y-s*.12,s*.12,0,7);g.fill();[-.2,-.08,.08,.2].forEach(d=>{g.strokeStyle='#b45309';g.lineWidth=4;g.beginPath();g.moveTo(x+d*s,y+s*.1);g.lineTo(x+d*s,y+s*.3);g.stroke()})}
 if(k==='spider'){legs(g,x-1,y,s*.3,4,ink);g.save();g.translate(2*x,0);g.scale(-1,1);legs(g,x-1,y,s*.3,4,ink);g.restore();g.fillStyle=dk?'#e2e8f0':'#111827';g.beginPath();g.arc(x,y,s*.15,0,7);g.fill()}
 if(k==='gran'){kid(g,x-s*.18,y-s*.05,s*.32,'#7c3aed',dk);g.fillStyle='#e5e7eb';g.beginPath();g.arc(x-s*.18,y-s*.22,s*.13,Math.PI,0);g.fill();kid(g,x+s*.2,y+s*.02,s*.26,'#2563eb',dk)}
 if(k==='cat'){g.fillStyle=dk?'#334155':'#e2e8f0';g.fillRect(x-s*.05,y-s*.15,s*.4,s*.45);g.strokeRect(x-s*.05,y-s*.15,s*.4,s*.45);g.beginPath();g.moveTo(x-s*.1,y-s*.15);g.lineTo(x+s*.15,y-s*.38);g.lineTo(x+s*.4,y-s*.15);g.closePath();g.fillStyle='#b91c1c';g.fill();
  g.fillStyle='#f97316';g.beginPath();g.arc(x-s*.25,y+s*.22,s*.08,0,7);g.fill();g.beginPath();g.arc(x-s*.25,y+s*.11,s*.06,0,7);g.fill()}
 if(k==='bus'){g.fillStyle='#facc15';rr(g,x-s*.38,y-s*.18,s*.76,s*.36,6);g.fill();g.stroke();g.fillStyle='#bae6fd';[-.26,-.08,.1].forEach(d=>g.fillRect(x+d*s,y-s*.12,s*.13,s*.12));g.fillStyle=INK;[-.22,.22].forEach(d=>{g.beginPath();g.arc(x+d*s,y+s*.2,s*.08,0,7);g.fill()})}
 if(k==='class'){[[-.24,'#2563eb'],[0,'#16a34a'],[.24,'#db2777']].forEach(([d,c])=>kid(g,x+d*s,y,s*.22,c,dk))}}
function sheep(g,x,y,r,goat){g.fillStyle=goat?'#92400e':'#ffffff';g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,r,r*.7,0,0,7);g.fill();g.stroke();g.fillStyle=goat?'#78350f':'#334155';g.beginPath();g.arc(x+r*.95,y-r*.3,r*.38,0,7);g.fill()}
return{DIR,REAL,BOAT,HW,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,ROBO,F,rr,wrap,robo,kid,hatAt,icon,sheep}})();
