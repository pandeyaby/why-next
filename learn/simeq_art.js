/* Data for flagsimeq (Simultaneous equations: where two lines cross; Maths, Algebra, ages 13-14): colours, the lines
   for each scene, the pairs to test, scene text and challenge questions. Curriculum: DfE National Curriculum KS3 Maths
   (2013) Algebra "use linear and quadratic graphs to estimate values of y for given values of x and vice versa and to
   find approximate solutions of simultaneous linear equations"; CCSS 8.EE.C.8a "solutions to a system of two linear
   equations in two variables correspond to points of intersection of their graphs, because points of intersection
   satisfy both equations simultaneously" and 8.EE.C.8b "solve simple cases by inspection, for example 3x + 2y = 5 and
   3x + 2y = 6 have no solution". A line is [a, b, c] for ax + by = c. Every answer below was checked by substitution. */
const SQKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#475569','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1e293b'],one:['#1d4ed8','#93c5fd'],two:['#b45309','#fbbf24'],pt:['#7c3aed','#c4b5fd'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],
 bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const G8={x1:8,y1:8,sx:1,sy:1,xl:'x',yl:'y',d:1},G4={x1:4,y1:4,sx:1,sy:1,xl:'x',yl:'y',d:.1},GC={x1:8,y1:80,sx:1,sy:10,xl:'visits',yl:'£',d:1};
/* [line, how it is written] */
const ONE=[[1,1,6],'x + y = 6'];
const BOTH=[ONE,[[-1,1,2],'y = x + 2']];          /* cross at (2, 4) */
const CHECK=[[[2,1,7],'2x + y = 7'],[[-1,1,1],'y = x + 1']];
const CANDS=[[3,1],[1,2],[2,3]];                   /* (3, 1) fits the first only, (1, 2) the second only, (2, 3) both */
const APPROX=[[[-2,1,-1],'y = 2x − 1'],[[1,1,4],'x + y = 4']]; /* cross at (5/3, 7/3) */
/* [name, line 1, line 2, what happens] */
const KINDS=[['Pair A',[[-2,1,1],'y = 2x + 1'],[[-2,1,-3],'y = 2x − 3'],'Parallel: same gradient 2, different intercepts. They never meet, so there is no solution.'],
 ['Pair B',[[-1,1,1],'y = x + 1'],[[-2,2,2],'2y = 2x + 2'],'The same line twice: divide 2y = 2x + 2 by 2. Every point on it fits both, so there are infinitely many solutions.'],
 ['Pair C',[[-2,1,1],'y = 2x + 1'],[[1,1,7],'y = 7 − x'],'Different gradients, so they cross once: x = 2, y = 5. Check: 2 × 2 + 1 = 5 and 7 − 2 = 5.']];
const COST=[[[-5,1,20],'Gym A: C = 20 + 5v'],[[-10,1,0],'Gym B: C = 10v']]; /* same cost at v = 4, C = 40 */
const SPOTS=[[0,6],[2,4],[4,2],[6,0]];
const HEAD=['Drag the point, or use the buttons. Find 4 points (x, y) that make x + y = 6 true.','Now there are two lines. Find the one point that fits both equations.',
 'Three pupils each say they have solved this pair. Tap each answer to test it in both equations.','These lines cross between grid lines. Move the point to the crossing, to 1 decimal place.',
 'Tap each pair of equations to draw both lines. How many solutions does each pair have?','Gym A costs £20 to join plus £5 a visit. Gym B costs £10 a visit. Drag the line along the visits.'];
const TELL=['A grid from 0 to 8 with a movable point and the equation x + y = 6.','A grid with two lines, x + y = 6 and y = x + 2, and a movable point.',
 'Two lines, 2x + y = 7 and y = x + 1, and three answer cards: (3, 1), (1, 2) and (2, 3).','A grid from 0 to 4 with the lines y = 2x − 1 and x + y = 4 and a movable point.',
 'Three pairs of equations to draw on one grid.','A cost graph: visits along the bottom, cost in pounds up the side, one line for each gym.'];
const WON=['All four fit, and they sit on one straight line: the graph of x + y = 6 is every pair that fits.','(2, 4) is on both lines, so x = 2, y = 4 solves both equations at once.',
 'Only (2, 3) works in both. Fitting one equation is not enough.','About (1.7, 2.3). A graph gives an estimate; exactly, x = 5/3 and y = 7/3.',
 'Parallel: none. Same line: infinitely many. Crossing: exactly one.','At 4 visits both cost £40: v = 4, C = 40 solves both equations.'];
const QS=[{q:'The lines y = x + 1 and y = 5 − x cross at (2, 3). What does that tell you?',a:'x = 2, y = 3 makes both equations true',o:[['Only y = x + 1 is true there','one'],['x = 3 and y = 2','swap']]},
 {q:'Which pair solves x + y = 10 and x − y = 4?',a:'x = 7, y = 3',o:[['x = 6, y = 4','one'],['x = 3, y = 7','swap']]},
 {q:'How many solutions do y = 3x + 2 and y = 3x − 1 have?',a:'None: the lines are parallel',o:[['Exactly one','par'],['Infinitely many','par']]},
 {q:'How many solutions do y = 2x and 4x − 2y = 0 have?',a:'Infinitely many: it is the same line',o:[['None','same'],['Exactly one','same']]},
 {q:'Two lines on a graph cross at about (1.7, 2.3). That answer is…',a:'an estimate, to check in both equations',o:[['exact, because it came from the graph','approx'],['wrong, because answers must be whole numbers','approx']]},
 {q:'Taxi A costs £3 plus £2 a mile. Taxi B costs £1 plus £3 a mile. After how many miles do they cost the same?',a:'2 miles',o:[['7 miles','axis'],['4 miles','calc']]},
 {q:'How do you check that (4, 1) solves x + 2y = 6 and 2x − y = 7?',a:'Substitute x = 4, y = 1 into both equations',o:[['Substitute into the first equation only','one'],['Draw one of the lines and see if it passes (4, 1)','one']]}];
function slipFor(tag){let m='The solution is the point on both lines: one pair of values that makes both equations true.';
 if(tag==='one')m='Fitting one equation is not enough. The solution must make both equations true, so test it in both.';
 if(tag==='swap')m='The point is written (x, y): x first, along; y second, up. Swapping them gives a different point.';
 if(tag==='par')m='Same gradient, different intercept: the lines are parallel and never meet, so there is no solution.';
 if(tag==='same')m='Divide 4x − 2y = 0 by 2 and rearrange: y = 2x. It is the same line, so every point on it fits both.';
 if(tag==='approx')m='Reading a crossing between grid lines gives an estimate. Substitute it to see how close it is; it need not be a whole number.';
 if(tag==='axis')m='£7 is the cost, read up the side. The question asks for the miles, read along the bottom: 2 miles.';
 if(tag==='calc')m='Set the costs equal: 3 + 2m = 1 + 3m, so m = 2. At 4 miles A is £11 and B is £13.';
 return m}
return{HUE,FONT,G8,G4,GC,ONE,BOTH,CHECK,CANDS,APPROX,KINDS,COST,SPOTS,HEAD,TELL,WON,QS,slipFor}})();
