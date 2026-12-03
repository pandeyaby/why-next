/* Data and drawing helpers for flagglance5 (Seeing 4 and 5 at a glance: dot patterns and five frames; Maths, ages 4-5).
   Subitising up to 5 is the Reception Early Learning Goal for Number (DfE Development Matters 2021; EYFS statutory
   framework 2024: 'subitise (recognise quantities without counting) up to 5'). Conceptual subitising: a 5 seen as
   4 and 1 or 3 and 2, a 4 seen as 2 and 2 (Clements 1999, 'Subitizing: What is it? Why teach it?', Teaching Children
   Mathematics 5(7)). Five frames: fill from the left, a full frame is 5 and one gap is 4 (NCETM Mastering Number). */
const G5KIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* dot colours by theme: [first group, second group] */
const DOTS={light:['#1d4ed8','#ea580c'],dark:['#93c5fd','#fdba74']};
/* dot patterns in a unit box from -1 to 1; g = which colour group each dot is in */
const PAT={
 d4:{p:[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]],g:[0,0,0,0]},
 d5:{p:[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]],g:[0,0,0,0,0]},
 r32:{p:[[-.6,-.4],[0,-.4],[.6,-.4],[-.3,.45],[.3,.45]],g:[0,0,0,1,1]},
 p22:{p:[[-.6,-.35],[-.6,.35],[.6,-.35],[.6,.35]],g:[0,0,1,1]},
 d41:{p:[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]],g:[0,0,1,0,0]},
 t32:{p:[[-.65,-.6],[.05,-.6],[-.3,0],[.15,.65],[.75,.65]],g:[0,0,0,1,1]}};
/* scene 1: quick looks; n = how many */
const FLASH=[{pat:'d4',n:4},{pat:'d5',n:5},{pat:'r32',n:5}];
/* scene 2: five counters scattered on the table, and the dice-5 spots to move them into */
const MESS=[[.08,.12],[.88,.08],[.45,.9],[.62,.42],[.1,.82]];
/* scene 3: what did you see? chip i belongs on card CARDS[i] */
const CARDS=['p22','d41','t32'],CHIPS=['2 and 2 make 4','4 and 1 make 5','3 and 2 make 5'],CHIP_ORDER=[2,0,1];
/* scene 4: build on the five frame */
const FRAME=[5,4];
/* scene 5: four big counters spread out, five tiny counters close together */
const BIG=[[.12,.25],[.78,.2],[.2,.8],[.72,.82]],TINY=[[.36,.3],[.6,.34],[.47,.52],[.33,.74],[.63,.7]];
const ASKS=[{q:'A dice shows a dot in each corner and one in the middle. How many dots?',a:'5',o:[['4','mid'],['6','mid']]},
 {q:'A five frame is full. How many counters?',a:'5',o:[['4','gap'],['10','gap']]},
 {q:'A five frame has one empty box. How many counters?',a:'4',o:[['5','gap'],['1','gap']]},
 {q:'You see 2 orange dots and 2 blue dots. How many dots?',a:'4',o:[['5','parts'],['2','parts']]},
 {q:'4 big counters or 5 tiny counters: which is more?',a:'The 5 tiny counters',o:[['The 4 big counters','size'],['They are the same','size']]},
 {q:'Sam spreads 5 counters far apart. How many now?',a:'Still 5',o:[['More than 5','spread'],['Fewer than 5','spread']]},
 {q:'The dots are all over the place. What should you do?',a:'Count them, or move them into a pattern',o:[['Say the first number you think of','count'],['Say 5: groups are always 5','count']]}];
const INTRO=['Tap the card for a quick look. The dots hide again fast. How many did you see?',
 'Five counters are all over the table. Drag each one into a spot on the dice, or use the buttons.',
 'How did you see it? Drag each label onto its card, or use the buttons.',
 'This is a five frame. Fill it from the left. Make 5, then make 4.',
 'Big counters and tiny counters. Tap each one to count it. Then say which group has more.'];
const ALT=['A card with dots on it, face down. Tap it to see the dots for one second.',
 'Five counters scattered on a table, and a dice face with five empty spots.',
 'Three dot cards in two colours and three labels: 2 and 2 make 4, 4 and 1 make 5, 3 and 2 make 5.',
 'An empty five frame: five boxes in a row, and a pile of counters.',
 'Four big counters spread far apart and five tiny counters close together.'];
const DONE=['You saw 4 and 5 without counting. The pattern did the work.','The same 5 counters. In a dice pattern you see 5 at a glance.','Small groups put together: 2 and 2 make 4, and 4 and 1 or 3 and 2 make 5.','A full five frame is 5. One empty box means 4.','Big or tiny, each counter is one. 5 tiny counters are more than 4 big ones.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* one counter: a filled circle with a darker rim so it shows on both themes */
function dot(g,x,y,r,col,dk){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=dk?'#e2e8f0':'#0f172a';g.lineWidth=Math.max(1.5,r*.12);g.stroke()}
/* pattern k inside a square centred at (x,y) of half-size s */
function pattern(g,k,x,y,s,dk){const P=PAT[k],C=DOTS[dk?'dark':'light'],r=s*.2;P.p.forEach(([a,b],i)=>dot(g,x+a*s,y+b*s,r,C[P.g[i]],dk))}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,DOTS,PAT,FLASH,MESS,CARDS,CHIPS,CHIP_ORDER,FRAME,BIG,TINY,ASKS,INTRO,ALT,DONE,path,wrap,dot,pattern}})();
