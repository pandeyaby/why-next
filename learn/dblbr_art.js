/* Data and drawing helpers for flagdblbr (Expanding double brackets; Maths, ages 13-14). Every term in the first bracket
   multiplies every term in the second, so (a + b)(c + d) = ac + ad + bc + bd: four products, then collect like terms
   (England's National Curriculum KS3: 'multiplying a single term over a bracket ... expanding products of two or more
   binomials'; DfE GCSE Mathematics subject content 2013, A4: 'expanding products of two or more binomials'; CCSS
   A-APR.A.1 adds and multiplies polynomials). Signs belong to their terms: +4 × −3 = −12. (x + 5)² means (x + 5)(x + 5),
   so it has a middle term 10x; (x + a)(x + b) = x² + (a + b)x + ab. A wrong expansion can agree with the right one at
   one value of x, so one number check is not a proof, but one value that disagrees shows it is wrong. */
const XBKIT=(()=>{
const INK='#0f172a',CARD='#ffffff',YES='#15803d',NO='#b91c1c',RIM='#94a3b8',PEN='#1d4ed8',AMB='#b45309',PLUM='#7c3aed',FN='px system-ui,-apple-system,Segoe UI,sans-serif';
/* handshake scenes: A and B are the two brackets; P[i*2+j] is term A[i] times term B[j] */
const HS=[{A:['x','+ 3'],B:['x','+ 2'],P:[['x × x','x²'],['x × 2','2x'],['3 × x','3x'],['3 × 2','6']],sum:'x² + 2x + 3x + 6',end:'x² + 5x + 6',
  check:'Check with x = 10: (10 + 3)(10 + 2) = 13 × 12 = 156, and 100 + 50 + 6 = 156.'},
 {A:['x','+ 5'],B:['x','+ 5'],P:[['x × x','x²'],['x × 5','5x'],['5 × x','5x'],['5 × 5','25']],sum:'x² + 5x + 5x + 25',end:'x² + 10x + 25',
  check:'Check with x = 3: (3 + 5)² = 64, and 9 + 30 + 25 = 64. But 3² + 25 = 34, so x² + 25 is wrong.'}];
/* grid scenes: top terms across, side terms down; cell k = side r, top c (k = r*2 + c); each option is [text, slip or null] */
const GR=[{top:['x','+ 4'],side:['x','− 3'],cells:[
  {ask:'x × x',o:[['x²',null],['2x','x × x is x squared, x². 2x would be x + x.'],['x','x × x is x², not x. Only x × 1 is x.']]},
  {ask:'4 × x',o:[['+4x',null],['4 + x','Each box is a product, not a sum: 4 × x = 4x.'],['+4','Keep the x: 4 × x is 4x, not 4.']]},
  {ask:'x × −3',o:[['−3x',null],['+3x','The sign goes with the 3: x × −3 = −3x.'],['x − 3','Each box is a product: x × −3 = −3x.']]},
  {ask:'4 × −3',o:[['−12',null],['+12','Positive times negative is negative: 4 × −3 = −12.'],['+1','That is 4 + −3. The box needs 4 × −3 = −12.']]}],
  done:['x²','+4x','−3x','−12'],collect:[['x² + x − 12',null],['x² − 12','The x terms do not vanish: −3x + 4x = +x. Only opposite terms such as −3x and +3x cancel.'],['x² + 7x − 12','Collect with the signs: −3x + 4x = +1x, not 7x.']],
  final:'x² + 4x − 3x − 12 = x² + x − 12'},
 {top:['2x','+ 1'],side:['x','− 4'],cells:[
  {ask:'2x × x',o:[['2x²',null],['2x','x × x is x², so 2x × x = 2x².'],['x²','Keep the 2: 2x × x = 2x².']]},
  {ask:'1 × x',o:[['+x',null],['+1','Keep the x: 1 × x = x.'],['x + 1','Each box is a product: 1 × x = x.']]},
  {ask:'2x × −4',o:[['−8x',null],['+8x','The sign goes with the 4: 2x × −4 = −8x.'],['2x − 4','Each box is a product: 2x × −4 = −8x.']]},
  {ask:'1 × −4',o:[['−4',null],['+4','Positive times negative is negative: 1 × −4 = −4.'],['−3','That is 1 + −4. The box needs 1 × −4 = −4.']]}],
  done:['2x²','+x','−8x','−4'],collect:[['2x² − 7x − 4',null],['2x² − 9x − 4','Collect with the signs: −8x + x = −7x, not −9x.'],['x² − 7x − 4','The first box is 2x × x = 2x², so the answer starts with 2x².']],
  final:'2x² + x − 8x − 4 = 2x² − 7x − 4'}];
/* number check for (x + 3)(x − 1): which expansions survive every value of x? */
const NC={show:'(x + 3)(x − 1)',f:x=>(x+3)*(x-1),c:[{t:'x² + 2x − 3',f:x=>x*x+2*x-3,ok:1},{t:'x² − 3',f:x=>x*x-3},{t:'x² − 2x − 3',f:x=>x*x-2*x-3}],lo:-4,hi:6};
const QS=[{q:'Expand (x + 4)(x + 5).',g:'x|+4|x|+5|x²|+4x|+5x|+20',a:'x² + 9x + 20',o:[['x² + 20','two'],['x² + 9x + 9','add']]},
 {q:'Expand (x − 3)(x + 7).',g:'x|−3|x|+7|x²|−3x|+7x|−21',a:'x² + 4x − 21',o:[['x² − 4x − 21','sign'],['x² + 4x + 21','sign']]},
 {q:'Expand (x + 6)².',g:'x|+6|x|+6|x²|+6x|+6x|+36',a:'x² + 12x + 36',o:[['x² + 36','sq'],['x² + 6x + 36','half']]},
 {q:'Expand (2x + 3)(x + 1).',g:'2x|+3|x|+1|2x²|+3x|+2x|+3',a:'2x² + 5x + 3',o:[['x² + 5x + 3','coef'],['2x² + 3','two']]},
 {q:'In the grid for (x + 2)(x + 8), what goes in the x-by-x box?',g:'x|+2|x|+8|x²|+2x|+8x|+16',a:'x²',o:[['2x','xx'],['x','xx']]},
 {q:'Expand (x − 5)(x − 2).',g:'x|−5|x|−2|x²|−5x|−2x|+10',a:'x² − 7x + 10',o:[['x² − 7x − 10','sign'],['x² + 7x + 10','sign']]},
 {q:'Ana says (x + 1)(x + 2) = x² + 2, because both give 2 when x = 0. Is she right?',a:'No: at x = 1 they give 6 and 3',o:[['Yes: they agree at x = 0','one'],['Yes: the numbers 1 and 2 multiply to 2','two']]}];
const TXT=['Every term in the first bracket shakes hands with every term in the second. Drag from a term in one bracket to a term in the other, or tap one and then the other.',
 'The grid method keeps the four products tidy. Tap a box, then choose what goes in it. The signs travel with their numbers. Then collect the like terms.',
 '(x + 5)² means (x + 5)(x + 5). Shake hands again and see what squaring a bracket really gives.',
 'With a number in front of x, multiply the numbers and the letters: 2x × x = 2x². Fill the grid, then collect.',
 'Put a number in for x to check an expansion. Drag the dot along the line, or use the buttons. A value that disagrees shows an expansion is wrong.'];
const DESC=['The brackets (x + 3)(x + 2), with each term as a button. Join a term in the first bracket to a term in the second.',
 'A grid with x and +4 across the top and x and −3 down the side. Four empty boxes.',
 'The brackets (x + 5)(x + 5), with each term as a button. Join every pair.',
 'A grid with 2x and +1 across the top and x and −4 down the side. Four empty boxes.',
 'A number line for x from −4 to 6, the value of (x + 3)(x − 1) and three possible expansions.'];
const DONE=['Four products: x² + 2x + 3x + 6 = x² + 5x + 6.','x² + 4x − 3x − 12 = x² + x − 12.','(x + 5)² = x² + 10x + 25: the two 5x terms make 10x.',
 '2x² + x − 8x − 4 = 2x² − 7x − 4.','x² − 3 and x² − 2x − 3 both fail. Only x² + 2x − 3 matches for every x.'];
const ss=n=>n<0?'\u2212'+(-n):String(n);
function rbox(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function fold(g,t,w){const out=[];let cur='';t.split(' ').forEach(s=>{const n=cur?cur+' '+s:s;if(cur&&g.measureText(n).width>w){out.push(cur);cur=s}else cur=n});if(cur)out.push(cur);return out}
/* an arc from one term chip to another, bowed above (up) or below */
function bow(g,a,b,up,col,lw){const mx=(a.x+b.x)/2,h=M.min(54,M.abs(b.x-a.x)*.3+16),y0=up?a.y:a.y+a.h,cy=up?y0-h:y0+h;g.strokeStyle=col;g.lineWidth=lw||3;g.beginPath();
 g.moveTo(a.x+a.w/2,y0);g.quadraticCurveTo(mx+(a.w-b.w)/4,cy,b.x+b.w/2,y0);g.stroke()}
const M=Math;
return{INK,CARD,YES,NO,RIM,PEN,AMB,PLUM,FN,HS,GR,NC,QS,TXT,DESC,DONE,ss,rbox,fold,bow}})();
