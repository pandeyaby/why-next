/* Data for flagunitdiv (Dividing a unit fraction by a whole number; Mathematics, ages 10-11).
   1/b ÷ n shares the piece 1/b into n equal parts. Cutting every 1/b of the whole the same way makes b × n equal
   pieces, so each share is 1/(b × n) of the whole: 1/3 ÷ 2 = 1/6 (DfE 2013 National Curriculum, Year 6: 'divide proper
   fractions by whole numbers [for example, 1/3 ÷ 2 = 1/6]'; CCSS 5.NF.B.7a: 'interpret division of a unit fraction by a
   non-zero whole number, and compute such quotients', e.g. (1/3) ÷ 4 = 1/12 because (1/12) × 4 = 1/3). Check by the
   inverse: n × 1/(b × n) = 1/b. Documented slips (Tirosh 2000, JRME 31(1): 5-25; Ma 1999, ch. 3; Lamon 2012 on the
   referent whole): naming the share as a fraction of the piece (1/n) instead of the whole; dividing the denominator
   (1/8 ÷ 2 = 1/4); multiplying instead (1/3 ÷ 4 = 4/3); adding (1/3 ÷ 4 = 1/7); and reversing the order (4 ÷ 1/3). */
const UDKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],piece:['#fde68a','#854d0e'],rest:['#f1f5f9','#334155'],
 share:['#f59e0b','#fbbf24'],cut:['#7c2d12','#fed7aa'],line:['#1e3a8a','#bfdbfe'],mark:['#be185d','#f9a8d4'],pick:['#6d28d9','#c4b5fd'],
 pickbg:['#f5f3ff','#2e1065'],gap:['#e0e7ff','#312e81'],over:['#fecaca','#7f1d1d']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: share the piece 1/b between n friends */
const SHARE=[{b:3,n:2,what:'cake bar',who:'Ava and Ben'},{b:2,n:4,what:'pizza',who:'4 friends'},{b:4,n:3,what:'ribbon',who:'3 children'}];
/* scene 1: put 1/b ÷ n on a number line from 0 to 1 (marks snap to sixtieths) */
const LINE=[{b:2,n:3},{b:5,n:2},{b:3,n:4}];
const GRID=60;
/* scene 2: fill 1/b with copies of the answer 1/(b × n) */
const FILL=[{b:3,n:4},{b:2,n:5},{b:4,n:2}];
/* scene 3: find this many ways to make 1/12 */
const AIM=12,WAYS=3,BMAX=8,NMAX=6;
/* scene 4: [story, 0 fraction ÷ whole number, 1 whole number ÷ fraction, the answer] */
const SORT=[['Half a pizza is shared equally by 3 friends',0,'1/2 ÷ 3 = 1/6 of a pizza each'],
 ['How many half-metre pieces can you cut from 3 m of ribbon?',1,'3 ÷ 1/2 = 6 pieces'],
 ['A quarter of a litre of juice is poured equally into 2 cups',0,'1/4 ÷ 2 = 1/8 of a litre in each cup'],
 ['How many quarter-hour lessons fit into 2 hours?',1,'2 ÷ 1/4 = 8 lessons'],
 ['One third of a garden is split equally into 4 beds',0,'1/3 ÷ 4 = 1/12 of the garden for each bed'],
 ['How many 1/5 kg bags can be filled from 4 kg of rice?',1,'4 ÷ 1/5 = 20 bags'],
 ['A fifth of a cake is shared equally by 2 people',0,'1/5 ÷ 2 = 1/10 of the cake each'],
 ['How many 1/3-cup scoops are in 2 cups of flour?',1,'2 ÷ 1/3 = 6 scoops']];
const BINS=['Fraction ÷ whole number','Whole number ÷ fraction'];
const HEAD=['Cut the shaded piece into equal shares: tap it, or tap Add a cut. Then say what fraction of the whole each share is.',
 'Drag the pink mark to the answer on the line, or use the arrows. Then tap Check.',
 'Fill the dashed space with copies of the answer. Tap the space, or tap Add a piece.',
 'Change the fraction and the divisor with + and −. Find 3 ways to make 1/12.',
 'Is the story a fraction shared by a whole number, or a whole number cut into fraction pieces? Drag or tap.'];
const SAY=['A bar split into equal parts. One part is shaded: that is the piece to share.',
 'A number line from 0 to 1, with a pink mark you can move.',
 'A bar with a dashed space the size of the starting fraction, and pieces the size of the answer.',
 'A bar model with a fraction and a divisor you can change, and the division written below.',
 'A story card and two boxes: fraction ÷ whole number, and whole number ÷ fraction.'];
const DONE=['Share 1/b between n and each share is 1/(b × n) of the whole: the whole is now cut into b × n pieces.',
 'Sharing makes it smaller: 1/b ÷ n sits between 0 and 1/b, at the end of the first of n equal jumps.',
 'n copies of 1/(b × n) fill 1/b exactly. Multiplying back is the check.',
 'The divisor multiplies the bottom number: 1/b ÷ n = 1/(b × n). The top stays 1.',
 'A fraction shared by a whole number gets smaller. A whole number cut into fraction pieces asks how many fit.'];
/* challenge: question, right answer, wrong options [text, slip tag]; pic = the bar to draw [b, n] */
const QS=[{q:'1/4 ÷ 2 = ?',a:'1/8',o:[['1/2','divbottom'],['2/4','times']],pic:[4,2]},
 {q:'1/3 ÷ 5 = ?',a:'1/15',o:[['5/3','times'],['1/8','add']],pic:[3,5]},
 {q:'Half a melon is shared equally by 4 children. What fraction of the whole melon does each child get?',a:'1/8',o:[['1/4','piece'],['8','flip']],pic:[2,4]},
 {q:'Is 1/6 ÷ 2 bigger or smaller than 1/6?',a:'Smaller',o:[['Bigger','bigger'],['The same','same']],pic:[6,2]},
 {q:'Which multiplication checks that 1/2 ÷ 4 = 1/8?',a:'4 × 1/8 = 1/2',o:[['8 × 1/2 = 4','checkwrong'],['1/2 × 4 = 2','times']],pic:[2,4]},
 {q:'1/3 of a ribbon is cut into 2 equal pieces. What fraction of the whole ribbon is each piece?',a:'1/6',o:[['1/2','piece'],['2/3','times']],pic:[3,2]},
 {q:'Which division makes 1/12?',a:'1/4 ÷ 3',o:[['1/9 ÷ 3','add'],['1/24 ÷ 2','divbottom']],pic:[4,3]},
 {q:'A quarter of a pizza is shared equally by 2. What does each person get?',a:'1/8 of the pizza',o:[['1/2 of the pizza','piece'],['1/6 of the pizza','add']],pic:[4,2]}];
/* challenge feedback for slips the lab does not write itself */
const WHY={bigger:'Sharing a piece among 2 gives each person less, so 1/6 ÷ 2 = 1/12 is smaller than 1/6.',
 same:'It changes: shared among 2, each part is half as big. 1/6 ÷ 2 = 1/12.',
 flip:'8 answers 4 ÷ 1/2 (how many halves fit in 4). Here half a melon is shared by 4, so it is 1/2 ÷ 4 = 1/8.',
 checkwrong:'Multiply the answer by the divisor and you get back to the start: 4 × 1/8 = 4/8 = 1/2.'};
/* lab messages that take numbers */
const T={share:(b,n,w,who)=>`1/${b} of a ${w} is left. Share it equally between ${who}: cut the piece into ${n}.`,
 fair:(n,bn)=>`${n} equal shares. Now the whole bar is cut the same way: ${bn} pieces this size.`,
 ask:'What fraction of the whole bar is one share?',over:(k,n)=>`${k} pieces for ${n}: that is not one each. Remove a cut.`,
 lineSet:(b,n)=>`Where is 1/${b} ÷ ${n}? Share the 0 to 1/${b} part into ${n} equal jumps.`,
 fillSet:(b,n)=>`Does 1/${b} ÷ ${n} = 1/${b*n}? Fill 1/${b} with pieces of 1/${b*n}.`,
 filled:(b,n)=>`${n} × 1/${b*n} = ${n}/${b*n} = 1/${b}. It fills 1/${b} exactly, so 1/${b} ÷ ${n} = 1/${b*n}.`,
 spill:(b)=>`Too many: the pieces spill past 1/${b}. Take one away.`};
return {TONE,FONT,SHARE,LINE,GRID,FILL,AIM,WAYS,BMAX,NMAX,SORT,BINS,HEAD,SAY,DONE,QS,WHY,T}})();
