/* Data and drawing helpers for flageqshare (Splitting shapes into equal parts; Mathematics, geometry and fractions,
   ages 7-8). Sources: CCSS Mathematics 2.G.3 ('partition circles and rectangles into two, three, or four equal shares,
   describe the shares using the words halves, thirds, half of, a third of ... recognize that equal shares of identical
   wholes need not have the same shape') and 1.G.3; DfE (2013) National Curriculum Year 1-2 fractions (recognise, find and
   name a half, a quarter and a third as one of two, four or three equal parts); NCETM Primary Mastery Spine 3 (3.1:
   equal parts, the whole, unit fractions); Hart (1981) Children's Understanding of Mathematics 11-16 and Watanabe (2002)
   on the 'count the pieces' slip. Slips it targets: calling any one of 2 pieces a half (unequal parts); thinking the
   number of cuts is the number of parts (2 cuts give thirds of a bar but 3 cuts from the middle are needed for a round
   pizza); believing parts must look the same to be equal; and thinking a quarter is bigger than a third because 4 > 3. */
const EQS=(()=>{
const TXT=['Mia cuts a bar of 12 squares into 2 pieces. Drag the red cut line along the bar. When are the 2 pieces halves?',
 'This pizza has 12 small slices marked round the edge. One cut is fixed at the top. Drag the two loose cuts until the 3 parts are the same size.',
 'Paint the 16 squares with 4 colours so each colour has the same amount. Then clear it and do it a different way.',
 'Both squares are the same size. One is cut corner to corner, the other straight down the middle. Is one half bigger? Move the small piece to see.',
 'Two bars the same size. Tap + and − to cut each bar into more or fewer equal parts. One part of each is shaded.'];
const DESC=['A bar of 6 by 2 squares with a red cut line after column 2. The left piece has 4 squares and the right piece has 8.',
 'A round pizza with 12 slice marks. Three cuts come from the middle: one fixed at the top, one at 3 o\'clock and one at 6 o\'clock. The parts have 3, 3 and 6 slices.',
 'An empty grid of 4 by 4 squares and four paint colours: red, blue, green and yellow.',
 'Two equal squares on a grid. The left one has its triangle half shaded; the right one has its rectangle half shaded. A small triangle piece of the left half can be moved.',
 'Two equal bars. Each is cut into 2 equal parts, and the first part of each is shaded.'];
const DONE=['6 squares and 6 squares: 2 equal parts. Each part is one half.',
 '4, 4 and 4 slices: 3 equal parts. Each part is one third. A round pizza needed 3 cuts from the middle.',
 'Two ways to make quarters. Each share is 4 of the 16 squares, even when the shapes look different.',
 'The triangle half turned into the rectangle half, with nothing left over. Same size, different shape.',
 'One third is bigger than one quarter. More equal parts means each part is smaller.'];
const QS=[{q:'A cake is cut into 2 pieces, one big and one small. Is the small piece a half?',a:'No: halves must be equal',o:[['Yes: it is 1 of 2 pieces','count'],['Yes: it is the smaller one','small']]},
 {q:'Which is bigger: one half or one quarter of the same pizza?',a:'One half',o:[['One quarter','four'],['They are the same','same']]},
 {q:'How many straight cuts across a chocolate bar make thirds?',a:'2 cuts',o:[['3 cuts','cuts'],['1 cut','one']]},
 {q:'One square is cut corner to corner. A same-size square is cut down the middle. Which half is bigger?',a:'They are the same size',o:[['The triangle half','look'],['The rectangle half','look2']]},
 {q:'A square is cut into 4 equal parts. What is each part called?',a:'A quarter',o:[['A third','name'],['A four','word']]},
 {q:'How many thirds make a whole pizza?',a:'3',o:[['2','two'],['4','four3']]},
 {q:'A pie is cut into 3 parts: 2 small and 1 big. Is each part a third?',a:'No: thirds must be equal',o:[['Yes: there are 3 parts','count3'],['Only the big part','small3']]}];
const PAINT=[['red','#dc2626'],['blue','#2563eb'],['green','#16a34a'],['yellow','#eab308']];
/* ready-made quarterings of the 4x4 grid (row-major colour indices) */
const PRESET={strips:[0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3],squares:[0,0,1,1,0,0,1,1,2,2,3,3,2,2,3,3],ells:[0,0,0,1,0,2,1,1,2,2,3,1,2,3,3,3]};
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',CUT='#dc2626',SHADE='#f59e0b',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function words(g,s,w,font){g.font=font;const out=[];let cur='';s.split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){out.push(cur);cur=x}else cur=t});if(cur)out.push(cur);return out}
/* instruction card at the top, with the latest reply under it; returns the y where the scene can start */
function head(g,W,narrow,dk,text,win,msg,bad){const s=narrow?16:19,f=`800 ${s}${F}`,L=words(g,text,W-36,f),lh=s*1.28,h=L.length*lh+14;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,W-16,h,12);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';L.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-1,f2=`700 ${s2}${F}`,M=words(g,msg,W-28,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);M.forEach((t,i)=>g.fillText(t,14,y+i*s2*1.3));y+=M.length*s2*1.3+4}return y}
/* a round tap target with a symbol */
function knob(g,x,y,r,sym,dk,off){g.fillStyle=off?(dk?'#334155':'#e2e8f0'):'#1d4ed8';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=off?(dk?'#94a3b8':'#475569'):'#ffffff';g.font=`900 ${Math.round(r*1.2)}${F}`;g.textAlign='center';g.textBaseline='middle';g.fillText(sym,x,y+1)}
const fname=n=>({2:'halves',3:'thirds',4:'quarters',5:'fifths',6:'sixths'})[n];
const one=n=>({2:'one half',3:'one third',4:'one quarter',5:'one fifth',6:'one sixth'})[n];
return{TXT,DESC,DONE,QS,PAINT,PRESET,INK,PALE,OK,NO,RIM,CUT,SHADE,F,rr,words,head,knob,fname,one}})();
