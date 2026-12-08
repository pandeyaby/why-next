/* Data and pictures for flagnumtag (Numbers that count and numbers that are names; Maths, ages 4-5). Number words and
   numerals have different jobs (Fuson 1988; Wiese 2003): a cardinal number tells how many (3 ducks) and counting checks
   it; a nominal number is only a name or label (the number 7 bus, door 12, shirt 9), so counting does not check it and a
   bigger one is not a bigger thing (Montague-Smith and Price 2012); 1st, 2nd and 3rd tell a place in order. */
const NTKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [words, picture, number, job] job 0 = tells how many, 1 = a name */
const CARDS=[['3 ducks','ducks',3,0],['bus number 7','bus',7,1],['4 candles on a cake','cake',4,0],
 ['door number 12','door',12,1],['shirt number 9','shirt',9,1],['5 apples','apples',5,0]];
const BINS=['Tells how many','A name number'];
/* scene 2: tap each thing to count it, then say if the count matches the number */
const CHECK=[{sign:3,pic:'duck',n:3,job:0,w:'ducks'},{sign:7,pic:'bus',n:1,job:1,w:'bus'},{sign:4,pic:'candle',n:4,job:0,w:'candles'},{sign:9,pic:'shirt',n:1,job:1,w:'shirt'}];
const JOBS=['Same: it tells how many','Not the same: it is a name'];
/* scene 3: two pictures; ans 0 = left, 1 = right, 2 = the numbers are only names */
const PAIRS=[{q:'Which bus is bigger?',l:['bus',10],r:['bus',2],ans:2,why:'Both buses are the same size. 10 and 2 are just their names.'},
 {q:'Which cake has more candles?',l:['cake',5],r:['cake',3],ans:0,why:'5 candles is more than 3 candles. Count them: these numbers tell how many.'},
 {q:'Who is the better player?',l:['shirt',9],r:['shirt',4],ans:2,why:'A shirt number is a name. Number 9 is not better than number 4.'}];
const THIRD='The numbers are just names';
/* scene 4: runners at the finish, front first; [shirt number, colour]; place = order across the line */
const RUN=[[8,'#7c3aed'],[1,'#0369a1'],[3,'#b45309']];
const PLACE=['1st','2nd','3rd'];
/* scene 5: a street; [words, picture, number, is a name] */
const STREET=[['door number 8','door',8,true],['6 eggs in a box','eggs',6,false],['bus number 5','bus',5,true],
 ['2 cats','cats',2,false],['shirt number 6','shirt',6,true],['3 birds','birds',3,false]];
const ASKS=[{q:'The number 7 bus comes. How many buses is that?',a:'1 bus',o:[['7 buses','count'],['8 buses','count']]},
 {q:'Bus 10 and bus 2 are at the stop. Which bus is bigger?',a:'You cannot tell from the numbers',o:[['Bus 10','bigger'],['Bus 2, it came first','bigger']]},
 {q:'A cake has 5 candles. What does the 5 tell you?',a:'How many candles',o:[['The name of the cake','name'],['Which cake came first','place']]},
 {q:'The runner in shirt 1 finished last. What place did she get?',a:'Last',o:[['1st, her shirt says 1','place'],['She cannot have a place','place']]},
 {q:'A box says 6 eggs. How can you check it?',a:'Count the eggs',o:[['Read the box again','check'],['Look at the colour of the box','check']]},
 {q:'Your house is number 12. How many houses is that?',a:'1 house',o:[['12 houses','count'],['2 houses','count']]},
 {q:'Which number tells how many?',a:'3 ducks',o:[['Door number 3','name'],['Bus number 3','name']]}];
const INTRO=['Some numbers tell how many. Some numbers are names. Drag each card to its box, or use the buttons.',
 'Tap each thing to count it. Is your count the same as the number?',
 'Look at the two pictures. Choose the answer, or tap the button if the numbers are just names.',
 'A race! The shirt numbers are names. Tap who came 1st, then 2nd, then 3rd.',
 'A walk down the street. Tap every number that is a name.'];
const ALT=['Six cards: 3 ducks, bus number 7, 4 candles on a cake, door number 12, shirt number 9 and 5 apples, and two boxes: tells how many, and a name number.',
 'A number sign and some things to tap and count.',
 'Two pictures side by side, each with a number, and a question.',
 'Three runners crossing a finish line, wearing shirts 8, 1 and 3. Shirt 8 is at the front.',
 'A street with door number 8, a box of 6 eggs, bus number 5, 2 cats, a shirt with number 6 and 3 birds.'];
const DONE=['Ducks, candles and apples: the number tells how many. Bus, door and shirt: the number is a name.',
 'Count to check: 3 ducks and 4 candles match. Bus 7 and shirt 9 are one thing each, so those numbers are names.',
 'Count candles to see which is more. A bigger name number is not a bigger bus or a better player.',
 'Shirt 8 came 1st. Your place comes from the finish line, not from your shirt number.',
 'Door 8, bus 5 and shirt 6 are names. 6 eggs, 2 cats and 3 birds tell how many.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const egg=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const block=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||1);g.fill()};
function digits(g,n,x,y,size,col){g.fillStyle=col;g.font=`900 ${size}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),x,y)}
/* one small thing, about 10u across */
function duck(g,x,y,u){egg(g,x,y+1*u,4*u,2.6*u,'#eab308');disc(g,x+2.6*u,y-2*u,2*u,'#eab308');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+4.2*u,y-2.4*u);g.lineTo(x+6*u,y-1.8*u);g.lineTo(x+4.2*u,y-1.2*u);g.fill();disc(g,x+3*u,y-2.6*u,.45*u,INK)}
function apple(g,x,y,u){disc(g,x-1*u,y+.6*u,2.8*u,'#dc2626');disc(g,x+1*u,y+.6*u,2.8*u,'#ef4444');g.strokeStyle='#78350f';g.lineWidth=u*.6;g.beginPath();g.moveTo(x,y-2*u);g.lineTo(x+.5*u,y-3.6*u);g.stroke();egg(g,x+1.6*u,y-3*u,1.1*u,.55*u,'#16a34a')}
function candle(g,x,y,u){block(g,x-1*u,y-2*u,2*u,6*u,'#60a5fa',u*.4);egg(g,x,y-3.4*u,.9*u,1.5*u,'#f59e0b');egg(g,x,y-3.1*u,.4*u,.8*u,'#fef08a')}
function bird(g,x,y,u){egg(g,x,y+.6*u,3*u,2*u,'#64748b');disc(g,x+2.4*u,y-1.2*u,1.6*u,'#64748b');g.fillStyle='#f59e0b';g.beginPath();g.moveTo(x+3.8*u,y-1.5*u);g.lineTo(x+5.2*u,y-1*u);g.lineTo(x+3.8*u,y-.6*u);g.fill();disc(g,x+2.8*u,y-1.6*u,.4*u,'#ffffff')}
function cat(g,x,y,u){egg(g,x,y+1.4*u,3*u,2.6*u,'#9a3412');disc(g,x,y-2*u,2.2*u,'#9a3412');g.fillStyle='#9a3412';[[-1,1],[1,-1]].forEach(([s])=>{g.beginPath();g.moveTo(x+s*2*u,y-2.8*u);g.lineTo(x+s*1.8*u,y-5*u);g.lineTo(x+s*.6*u,y-3.8*u);g.fill()});disc(g,x-.8*u,y-2.2*u,.4*u,'#fef3c7');disc(g,x+.8*u,y-2.2*u,.4*u,'#fef3c7')}
/* picture k centred on (x,y), about s across; n = the number shown on it */
function pic(g,k,x,y,s,n){const u=s/10;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='duck')duck(g,x,y,u*1.4);
 if(k==='candle')candle(g,x,y,u*1.4);
 if(k==='ducks')[[-3.4,1.8],[2.2,1.8],[-.6,-2]].forEach(([a,b])=>duck(g,x+a*u,y+b*u,u*.5));
 if(k==='apples')[[-3,-1.4],[0,-1.4],[3,-1.4],[-1.5,1.8],[1.5,1.8]].forEach(([a,b])=>apple(g,x+a*u,y+b*u,u*.5));
 if(k==='bus'){block(g,x-5*u,y-3*u,10*u,5.6*u,'#dc2626',u);block(g,x-4.2*u,y-2.2*u,5.2*u,2*u,'#e0f2fe',u*.3);block(g,x+1.6*u,y-2.4*u,2.8*u,2.8*u,INK,u*.3);
  digits(g,n,x+3*u,y-1*u,2.2*u,'#ffffff');disc(g,x-2.8*u,y+2.8*u,1.1*u,INK);disc(g,x+2.8*u,y+2.8*u,1.1*u,INK)}
 if(k==='cake'){block(g,x-4.4*u,y,8.8*u,4*u,'#f472b6',u*.6);block(g,x-4.4*u,y,8.8*u,1*u,'#fdf2f8',u*.4);const m=n||4;
  for(let i=0;i<m;i++)candle(g,x+(i-(m-1)/2)*(7.4/Math.max(m,2))*u*1.2,y-1.6*u,u*.55)}
 if(k==='door'){block(g,x-3.4*u,y-5*u,6.8*u,10*u,'#166534',u*.6);block(g,x-1.8*u,y-4.2*u,3.6*u,2.4*u,'#fef9c3',u*.3);digits(g,n,x,y-3*u,2*u,INK);disc(g,x+2.2*u,y+.6*u,.5*u,'#facc15')}
 if(k==='shirt'){g.fillStyle='#1d4ed8';g.beginPath();g.moveTo(x-2*u,y-4.4*u);g.lineTo(x-5*u,y-2.6*u);g.lineTo(x-3.8*u,y-.4*u);g.lineTo(x-2.6*u,y-1.2*u);g.lineTo(x-2.6*u,y+4.4*u);
  g.lineTo(x+2.6*u,y+4.4*u);g.lineTo(x+2.6*u,y-1.2*u);g.lineTo(x+3.8*u,y-.4*u);g.lineTo(x+5*u,y-2.6*u);g.lineTo(x+2*u,y-4.4*u);g.closePath();g.fill();digits(g,n,x,y+.8*u,4*u,'#ffffff')}
 if(k==='eggs'){block(g,x-5*u,y-5.4*u,10*u,6.6*u,'#d6d3d1',u*.6);for(let i=0;i<(n||6);i++)egg(g,x+(-3.2+(i%3)*3.2)*u,y+(i<3?-3.6:-.8)*u,1.2*u,1.4*u,'#fef3c7');
  block(g,x-5*u,y+1.4*u,10*u,3*u,'#a16207',u*.5);digits(g,n,x,y+2.9*u,2.4*u,'#ffffff')}
 if(k==='cats')[[-2.6,0],[2.6,0]].forEach(([a,b])=>cat(g,x+a*u,y+b*u,u*.7));
 if(k==='birds')[[-3.4,0],[0,-1.4],[3.4,0]].forEach(([a,b])=>bird(g,x+a*u,y+b*u,u*.55));
 if(k==='runner'){const [num,col]=n;disc(g,x,y-4.2*u,1.6*u,'#d6a77a');block(g,x-2.2*u,y-2.6*u,4.4*u,4.6*u,col,u*.6);digits(g,num,x,y-.3*u,2.6*u,'#ffffff');
  g.strokeStyle='#78350f';g.lineWidth=u*.9;g.beginPath();g.moveTo(x-1*u,y+2*u);g.lineTo(x-2.4*u,y+5*u);g.moveTo(x+1*u,y+2*u);g.lineTo(x+2.6*u,y+4.6*u);g.stroke()}
 g.restore()}
/* the number sign shown next to a picture */
function sign(g,n,x,y,s,dark){block(g,x-s/2,y-s/2,s,s,dark?'#fef08a':'#1e293b',s*.18);digits(g,n,x,y+s*.04,s*.55,dark?INK:'#ffffff')}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,CARDS,BINS,CHECK,JOBS,PAIRS,THIRD,RUN,PLACE,STREET,ASKS,INTRO,ALT,DONE,rr,lines,pic,sign}})();
