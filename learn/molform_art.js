/* Data and drawing helpers for flagmolform (Molecular formula from empirical formula and Mr; Chemistry, ages 16-18).
   Sources: AQA A-level Chemistry 7405 specification 3.1.2.3 (empirical and molecular formula: 'calculate empirical
   formula from data giving composition by mass or percentage by mass' and 'relate the molecular formula of a compound
   to its empirical formula'), 3.1.1.3 (the molecular ion peak gives Mr); OCR A H432 2.1.3(e); AQA data sheet Ar values
   (H 1.0, C 12.0, O 16.0); NIST Chemistry WebBook EI mass spectrum of ethyl acetate (base peak m/z 43, molecular ion
   m/z 88), heights here are rounded. Slips it targets: multiplying only one element's subscript (C4H2); using the
   base peak or the M+1 peak as Mr; dividing the wrong way (n = 0.5); taking Mr itself as n; rounding a non-whole n
   instead of rechecking; assuming the empirical formula is always the molecular formula, or never (CH4O vs CH3). */
const MLF=(()=>{
const AR={C:12.0,H:1.0,O:16.0};
const SUB='₀₁₂₃₄₅₆₇₈₉',sub=n=>n===1?'':String(n).split('').map(d=>SUB[+d]).join('');
const fml=(ef,n)=>ef.map(([e,k])=>e+sub(k*n)).join('');
const mass=ef=>ef.reduce((s,[e,k])=>s+AR[e]*k,0);
const f1=x=>(Math.round(x*10)/10).toFixed(1);
/* one goal list per step: empirical formula, Mr; step 1 needs the spectrum read first */
const TASKS=[[{ef:[['C',1],['H',2]],mr:56}],[{ef:[['C',2],['H',4],['O',1]],mr:88}],[{ef:[['C',1],['H',2],['O',1]],mr:180}],
 [{ef:[['C',1],['H',4],['O',1]],mr:32},{ef:[['C',1],['H',3]],mr:30}],[{ef:[['C',1],['H',2]],mr:42}]];
/* ethyl ethanoate, rounded EI spectrum: [m/z, % of base peak]; 88 is M+, 89 is the small M+1 (carbon-13) */
const PEAKS=[[29,16],[43,100],[45,15],[61,13],[70,12],[73,5],[88,10],[89,0.5]];
const TXT=['A hydrocarbon has empirical formula CH₂ and Mr = 56. Stack copies of the CH₂ unit until the mass matches. Which formula do you get?',
 'Empirical formula C₂H₄O. Read Mr from the mass spectrum: tap the molecular ion peak. Then stack units until the mass matches.',
 'Glucose has empirical formula CH₂O (30.0) and Mr = 180. Drag the two masses into the fraction n = ? ÷ ?, the right way up.',
 'Two compounds. Methanol: CH₄O, Mr = 32. Then ethane: empirical formula CH₃, Mr = 30. Stack units for each.',
 'Analysis gives 85.7% C and 14.3% H by mass, and Mr = 42. The working gives the empirical formula. Now find the molecular formula.'];
const DESC=['A stack holds 1 CH₂ unit, mass 14.0, and a bar compares it with Mr 56. Drag the top of the stack up or down, or use the + and − buttons.',
 'A mass spectrum of a C₂H₄O compound with peaks at m/z 29, 43 (tallest), 45, 61, 70, 73, 88 and a small one at 89. Tap a peak to choose it as Mr.',
 'Two cards, Mr 180 and empirical mass 30.0, and a fraction with an empty top and bottom.',
 'A stack holds 1 CH₄O unit, mass 32.0, against Mr 32.',
 'Working: C 85.7 ÷ 12.0 = 7.14; H 14.3 ÷ 1.0 = 14.3; divide by 7.14 gives 1 : 2.00, so the empirical formula is CH₂. A stack holds 1 CH₂ unit against Mr 42.'];
const DONE=['4 × CH₂ = C₄H₈: 4 × 14.0 = 56. Every subscript is multiplied by n.',
 'M⁺ is at m/z 88, so Mr = 88. n = 88 ÷ 44.0 = 2, so the molecular formula is C₄H₈O₂.',
 'n = Mr ÷ empirical mass = 180 ÷ 30.0 = 6, so glucose is C₆H₁₂O₆.',
 'Methanol: n = 1, so CH₄O is both formulas. Ethane: n = 2, so CH₃ becomes C₂H₆; CH₃ cannot exist as a stable molecule.',
 'CH₂ has mass 14.0 and 42 ÷ 14.0 = 3, so the molecular formula is C₃H₆.'];
const QS=[{q:'Empirical formula CH₂, Mr = 70. What is the molecular formula?',a:'C₅H₁₀',o:[['C₅H₂','only'],['CH₂','same']]},
 {q:'A mass spectrum has its tallest peak at m/z 43, a peak at 58 and a tiny one at 59. What is Mr?',a:'58',o:[['43','base'],['59','m1']]},
 {q:'Empirical formula CH₂O (30.0), Mr = 60. What is n?',a:'2',o:[['0.5','flip'],['30','sub']]},
 {q:'Empirical formula CH, Mr = 78. What is the molecular formula?',a:'C₆H₆',o:[['C₆H','only'],['C₇₈H₇₈','mr']]},
 {q:'Your working gives n = 2.5. What should you do?',a:'Recheck the empirical formula and Mr',o:[['Round n to 3','round'],['Write C₂.₅H₅','half']]},
 {q:'Methanol: empirical formula CH₄O, Mr = 32. What is the molecular formula?',a:'CH₄O',o:[['C₂H₈O₂','double'],['CH₄','drop']]},
 {q:'Empirical formula C₂H₅, Mr = 58. What is the molecular formula?',a:'C₄H₁₀',o:[['C₂H₅','same'],['C₄H₅','only']]}];
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',BLUE='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function words(g,s,w,font){g.font=font;const out=[];let cur='';s.split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){out.push(cur);cur=x}else cur=t});if(cur)out.push(cur);return out}
function head(g,W,narrow,dk,text,win,msg,bad){const s=narrow?15:18,f=`800 ${s}${F}`,L=words(g,text,W-36,f),lh=s*1.28,h=L.length*lh+14;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,W-16,h,12);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';L.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-1,f2=`700 ${s2}${F}`,M=words(g,msg,W-28,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);M.forEach((t,i)=>g.fillText(t,14,y+i*s2*1.3));y+=M.length*s2*1.3+4}return y}
return{AR,sub,fml,mass,f1,TASKS,PEAKS,TXT,DESC,DONE,QS,INK,PALE,OK,NO,RIM,BLUE,F,rr,words,head}})();
