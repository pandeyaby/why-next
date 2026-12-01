/* Data and drawing helpers for flagfog (Combining and composing functions; Mathematics, Functions & Modeling, ages
   15-17; CCSS HSF-BF.A.1b combine standard function types by arithmetic operations, HSF-BF.A.1c compose functions;
   DfE GCSE Mathematics subject content A7, used as A7 by AQA 8300 and Edexcel 1MA1: 'interpret the reverse process as the inverse
   function; interpret the succession of two functions as a composite function'). Running example: f(x) = x², g(x) = x + 3,
   so f(g(x)) = (x + 3)² and g(f(x)) = x² + 3; they agree only at x = −1, where (x + 3)² = x² + 3 gives 6x + 9 = 3.
   Profit model: R(n) = 5n, C(n) = 2n + 30, P(n) = R(n) − C(n) = 3n − 30, break-even at n = 10. */
const FOGK=(()=>{
const MACH={f:{name:'f',rule:'square it',sym:'x²',run:x=>x*x},g:{name:'g',rule:'add 3',sym:'x + 3',run:x=>x+3}};
const RESULT=[{t:'(x + 3)²',ok:1,at2:25,why:'Yes: g(x) = x + 3 goes in whole, in brackets, then f squares all of it. At x = 2: 5² = 25.'},
 {t:'x² + 3',ok:0,at2:7,why:'x² + 3 squares first and adds 3 after: that is g(f(x)). At x = 2 it gives 7, not 25.'},
 {t:'x + 3²',ok:0,at2:11,why:'Without brackets only the 3 is squared: x + 9. At x = 2 it gives 11, not 25. Put g(x) in brackets.'}];
const PARTS=['2x − 1','x²','x − 1','2x'];
const HSPLIT={inner:'2x − 1',outer:'x²'};
const QS=[{q:'f(x) = x², g(x) = x + 3. Find f(g(3)).',a:'36',o:[['12','order'],['18','bracket']]},
 {q:'f(x) = x², g(x) = x + 3. Find g(f(3)).',a:'12',o:[['36','order'],['9','half']]},
 {q:'In f(g(x)), which function acts on x first?',a:'g, the inside one',o:[['f, because it is written first','order'],['Both at once','both']]},
 {q:'f(x) = 2x and g(x) = x − 4. Which is f(g(x))?',a:'2x − 8',o:[['2x − 4','order'],['2x − 4x','mult']]},
 {q:'R(n) = 6n and C(n) = 2n + 20. Which is the profit P(n) = R(n) − C(n)?',a:'4n − 20',o:[['4n + 20','sign'],['8n + 20','add']]},
 {q:'h(x) = (5x + 1)². Write h as f(g(x)). Which is g?',a:'g(x) = 5x + 1',o:[['g(x) = x²','split'],['g(x) = 5x','half']]}];
const TXT=['Two function machines: g adds 3, f squares. Drag them into the chain so the chain works out f(g(2)), then press Run.',
 'Both orders side by side. Change the input with the arrows or by dragging the input dot. Is f(g(x)) ever the same as g(f(x))?',
 'Now write f(g(x)) as one rule. Drag the right expression into the box. The check line tests it at x = 2, where f(g(2)) = 25.',
 'A café sells cups of juice. Revenue R(n) = 5n and cost C(n) = 2n + 30. Profit is P(n) = R(n) − C(n). Drag n to find where the profit is zero.',
 'Split h(x) = (2x − 1)² into two machines. Drag an inner function and an outer function into the slots.'];
const DESC=['A chain with two empty slots between an input of 2 and an output. Below are two machines: g, add 3, and f, square it.',
 'Two chains: the top one runs g then f, giving f(g(x)); the bottom one runs f then g, giving g(f(x)). The input starts at x = 0.',
 'The line f(g(x)) = with an empty box, and three expression cards: (x + 3) squared, x squared plus 3, and x plus 3 squared.',
 'A bar chart of revenue, cost and profit for n cups, starting at n = 0. A slider sets n from 0 to 20.',
 'h(x) = (2x − 1) squared, with an inner slot and an outer slot, and four cards: 2x − 1, x squared, x − 1 and 2x.'];
const DONE=['g went first, then f: f(g(2)) = f(5) = 25.','They match only at x = −1. Order matters: f(g(x)) and g(f(x)) are usually different.','f(g(x)) = (x + 3)²: g(x) goes in whole, in brackets.','Break-even at n = 10: P(10) = 3 × 10 − 30 = 0.','Inner g(x) = 2x − 1, outer f(x) = x², so h(x) = f(g(x)).'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',GC='#7c3aed',FC='#0e7490',FONT='px system-ui,sans-serif';
const fmt=v=>String(v).replace('-','−');
function rbox(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function lines(g,s,w,f){g.font=f;const out=[];let cur='';String(s).split(' ').forEach(word=>{const t=cur?cur+' '+word:word;if(cur&&g.measureText(t).width>w){out.push(cur);cur=word}else cur=t});if(cur)out.push(cur);return out}
/* a function machine: coloured box with its letter and rule; hopper on the left, spout on the right */
function machine(g,r,k,dk,lit){const M=MACH[k],col=k==='f'?FC:GC;g.fillStyle=lit?(dk?'#334155':'#e0f2fe'):(dk?'#1e293b':'#ffffff');rbox(g,r.x,r.y,r.w,r.h,12);g.fill();
 g.strokeStyle=col;g.lineWidth=lit?4:3;g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(r.x+6,r.y+r.h*.3);g.lineTo(r.x-8,r.y+r.h*.12);g.lineTo(r.x-8,r.y+r.h*.55);g.closePath();g.fill();
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=dk?LIGHT:INK;g.font=`800 ${Math.min(22,r.h*.34)}${FONT}`;g.fillText(M.name,r.x+r.w/2,r.y+r.h*.36);
 g.font=`700 ${Math.min(15,r.h*.22)}${FONT}`;g.fillText(M.rule,r.x+r.w/2,r.y+r.h*.72)}
/* a number token (circle with value) */
function token(g,x,y,v,dk,col){const s=String(fmt(v));g.font=`800 16${FONT}`;const w=Math.max(30,g.measureText(s).width+16);g.fillStyle=col||(dk?'#facc15':'#fde68a');rbox(g,x-w/2,y-15,w,30,15);g.fill();
 g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;g.stroke();g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+1)}
function slot(g,r,label,dk,over){g.setLineDash([6,5]);g.strokeStyle=over?SEL:EDGE;g.lineWidth=over?3:2;rbox(g,r.x,r.y,r.w,r.h,12);g.stroke();g.setLineDash([]);
 g.font=`700 13${FONT}`;g.fillStyle=dk?'#cbd5e1':'#475569';g.textAlign='center';g.textBaseline='middle';g.fillText(label,r.x+r.w/2,r.y+r.h/2)}
function card(g,r,t,dk,st){g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rbox(g,r.x,r.y,r.w,r.h,10);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();g.font=`800 17${FONT}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';g.fillText(t,r.x+r.w/2,r.y+r.h/2)}
return{MACH,RESULT,PARTS,HSPLIT,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,GC,FC,FONT,fmt,rbox,lines,machine,token,slot,card}})();
