/* Data and pictures for flagtins (Making marks to show how many, Maths, ages 3-4).
   Make one mark for each thing so the marks remember how many; any mark works if there is one for each thing; read the
   marks back by touching and counting each one. DfE Development Matters (2021), three- and four-year-olds: 'experiment
   with their own symbols and marks as well as numerals'. Hughes (1986, Children and Number) 'tins game': children put
   marks on tin lids to show how many bricks were inside, then used the lids to find a tin. */
const TINSKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',GOOD='#15803d',WRONG='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 2: notes for 3 cakes. k = kind of mark, n = how many marks, ok = shows 3, why = the slip if it does not */
const NOTES=[{k:'line',n:3,ok:1,t:'3 lines'},{k:'scrib',n:0,ok:0,why:'scrib',t:'a scribble'},{k:'dot',n:3,ok:1,t:'3 dots'},
 {k:'cake',n:1,ok:0,why:'one',t:'one big cake'},{k:'tick',n:3,ok:1,t:'3 ticks'},{k:'line',n:4,ok:0,why:'more',t:'4 lines'}];
/* scene 3: Hughes's tins game. bricks inside each tin */
const TINS=[{c:'red',col:'#dc2626',n:2},{c:'blue',col:'#2563eb',n:3},{c:'green',col:'#16a34a',n:1}];
const MIX=[2,0,1];
/* scene 4: Sam's notes from the park */
const PARK=[{k:'bird',m:'dot',n:4},{k:'dog',m:'line',n:3}];
/* scene 5: Ben's notes: n things, his marks, and the fix */
const FIX=[{k:'apple',n:5,had:4},{k:'ball',n:3,had:4}];
const ASKS=[{q:'There are 4 ducks. How many marks do you make?',a:'4: one for each duck',o:[['One big duck','one'],['A big scribble','scrib']]},
 {q:'Ava makes 2 marks for one ball. Is that right?',a:'No: one mark for each thing',o:[['Yes: more marks is better','twice'],['Yes: any number is fine','any']]},
 {q:'Which note shows 3 cakes?',a:'\u25cf \u25cf \u25cf',o:[['A scribble','scrib'],['\u25cf \u25cf \u25cf \u25cf','more']]},
 {q:'A lid has 2 marks. How many bricks are in the tin?',a:'2',o:[['1','miss'],['The lid does not tell you','lid']]},
 {q:'Can you make dots in place of lines?',a:'Yes: any mark, one for each thing',o:[['No: only lines count','kind'],['Only if you draw each thing well','kind']]},
 {q:'Sam made 5 marks, one for each bird. How many birds did he see?',a:'5',o:[['4','miss'],['6','twice']]},
 {q:'Why make marks on the lids?',a:'So the marks remember how many',o:[['To make the lids pretty','pretty'],['To make the tins heavy','lid']]},
 {q:'Ben has 5 apples but only 4 marks. What should he do?',a:'Make one more mark',o:[['Rub out a mark','more'],['Nothing: 4 is close','close']]}];
const SLIP={more:'Count the marks: that is one too many. Make one mark for each thing, no more.',miss:'Touch each mark once and say a number. Do not miss one.',
 any:'Not any number: the marks must match the things, one for each.',lid:'The marks on the lid tell you how many bricks are inside. That is their job.',
 kind:'Any mark works, a line, a dot or a tick, if there is one for each thing.',pretty:'The marks have a job: they remember how many, so you do not have to.',
 close:'Close is not right. Match each apple to a mark: one apple has no mark, so add one.'};
const INTRO=['Ducks on the pond! Tap each duck once. Each tap makes one mark on the note.',
 'Here are 3 cakes. Which notes show 3? Drag each note to a box, or tap it and then a box.',
 'The tins game. Tap a lid to make a mark for each brick in that tin. Then close the tins and mix them up.',
 'Sam made marks at the park. Touch each mark to count it. Then tap how many he saw.',
 'Ben made his marks too fast. Match each thing to a mark. Then add a mark or rub one out.'];
const ALT=['Four ducks on a pond and a note for the marks.','Six notes about 3 cakes, and two boxes: Shows 3, and Does not show 3.',
 'Three open tins, red, blue and green, with bricks inside and a lid above each.','Sam\u2019s two notes from the park: birds and dogs, with number buttons 1 to 5.',
 'Ben\u2019s two notes: apples and balls, each with its marks.'];
const DONE=['4 ducks, 4 marks. One mark for each duck, so the note shows how many.','Lines, dots or ticks all work, if there is one for each cake.',
 'The marks remembered for you, so you found the tin with 3 without opening them all.','You touched each mark once and counted. The last number is how many.',
 'Now each thing has one mark. Too many or too few marks would tell the wrong number.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function fit(g,t,w,font){g.font=font;const rows=[];let line='';for(const wd of String(t).split(' ')){const s=line?line+' '+wd:wd;if(line&&g.measureText(s).width>w){rows.push(line);line=wd}else line=s}if(line)rows.push(line);return rows}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
/* one mark of a kind, centred on x, y, about s tall */
function mark(g,k,x,y,s,col){g.save();g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineWidth=Math.max(3,s*.14);g.beginPath();
 if(k==='line'){g.moveTo(x,y-s/2);g.lineTo(x,y+s/2);g.stroke()}
 if(k==='dot')disc(g,x,y,s*.22,col);
 if(k==='tick'){g.moveTo(x-s*.3,y);g.lineTo(x-s*.05,y+s*.3);g.lineTo(x+s*.35,y-s*.35);g.stroke()}
 g.restore()}
function scribble(g,x,y,w,h,col){g.save();g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(x,y+h/2);for(let i=1;i<=14;i++)g.lineTo(x+w*i/14,y+h*(.5+.42*Math.sin(i*2.1)*Math.cos(i*.7)));g.stroke();g.restore()}
/* pictures: duck, cake, brick, apple, ball, bird, dog; centred on x, y, about s across */
function pic(g,k,x,y,s){const u=s/20;g.save();
 if(k==='duck'){disc(g,x-1*u,y+2*u,7*u,'#facc15');disc(g,x+5*u,y-4*u,4.4*u,'#facc15');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+9*u,y-5*u);g.lineTo(x+13*u,y-3.4*u);g.lineTo(x+9*u,y-2*u);g.fill();disc(g,x+6*u,y-5*u,1*u,'#0f172a')}
 if(k==='cake'){g.fillStyle='#f472b6';rr(g,x-8*u,y-2*u,16*u,9*u,2*u);g.fill();g.fillStyle='#fef3c7';rr(g,x-8*u,y-5*u,16*u,4*u,2*u);g.fill();disc(g,x,y-7*u,2.2*u,'#dc2626')}
 if(k==='apple'){disc(g,x-2.4*u,y+1*u,6*u,'#dc2626');disc(g,x+2.4*u,y+1*u,6*u,'#dc2626');g.fillStyle='#16a34a';g.beginPath();g.ellipse(x+3*u,y-6.5*u,3*u,1.5*u,-.5,0,7);g.fill()}
 if(k==='ball'){disc(g,x,y,8*u,'#2563eb');g.strokeStyle='#fde047';g.lineWidth=1.8*u;g.beginPath();g.moveTo(x-8*u,y);g.quadraticCurveTo(x,y+5*u,x+8*u,y);g.stroke()}
 if(k==='bird'){disc(g,x,y+1*u,6*u,'#0ea5e9');disc(g,x+5*u,y-4*u,3.6*u,'#0ea5e9');g.fillStyle='#f59e0b';g.beginPath();g.moveTo(x+8*u,y-4.6*u);g.lineTo(x+11.5*u,y-3.6*u);g.lineTo(x+8*u,y-2.6*u);g.fill();disc(g,x+5.6*u,y-4.8*u,.9*u,'#0f172a')}
 if(k==='dog'){g.fillStyle='#a16207';rr(g,x-8*u,y-2*u,13*u,7*u,3*u);g.fill();disc(g,x+6*u,y-3*u,4.4*u,'#a16207');g.fillRect(x-7*u,y+4*u,2.4*u,4*u);g.fillRect(x+1*u,y+4*u,2.4*u,4*u);disc(g,x+8*u,y-4*u,.9*u,'#0f172a')}
 if(k==='brick'){g.fillStyle='#f97316';rr(g,x-6*u,y-4*u,12*u,8*u,1.5*u);g.fill();disc(g,x-2.6*u,y-4*u,1.6*u,'#fdba74');disc(g,x+2.6*u,y-4*u,1.6*u,'#fdba74')}
 g.restore()}
/* a tin: body w x h at x, y; open shows n bricks inside */
function tin(g,x,y,w,h,col,open,n){g.save();g.fillStyle=col;rr(g,x,y,w,h,8);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x+w*.12,y+6,w*.1,h-12);
 if(open){g.fillStyle='rgba(15,23,42,.35)';g.beginPath();g.ellipse(x+w/2,y+4,w/2-4,8,0,0,7);g.fill();for(let i=0;i<n;i++)pic(g,'brick',x+w*(n===1?.5:.25+.5*i/(n-1)),y+h*.55,Math.min(w*.34,34))}
 g.restore()}
return{INK,PALE,GOOD,WRONG,EDGE,SEL,FONT,NOTES,TINS,MIX,PARK,FIX,ASKS,SLIP,INTRO,ALT,DONE,rr,fit,disc,mark,scribble,pic,tin}})();
