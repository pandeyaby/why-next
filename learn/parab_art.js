/* Data for flagparab (Quadratic functions and parabolas; Mathematics, Algebra, ages 14-16): colours, the five graph
   scenes (the function, the window and what to find), scene text and challenge questions. Features follow CCSS
   F-IF.7a ('graph linear and quadratic functions and show intercepts, maxima, and minima') and F-IF.4, and AQA GCSE
   Mathematics 8300 A11-A12 and A18 (roots, intercepts and turning points of quadratic graphs, plotting from a table):
   the sign of a sets the direction, |a| the width, c is the y-intercept, the axis of symmetry is x = -b/(2a), midway
   between the roots, and the vertex lies on it. */
const PBKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],bg:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1f2a3d'],axis:['#334155','#cbd5e1'],curve:['#1d4ed8','#93c5fd'],ghost:['#94a3b8','#64748b'],mirror:['#c2410c','#fdba74'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#7c3aed','#c4b5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* each scene: [a, b, c] for y = ax² + bx + c, and the window [x0, x1, y0, y1] */
const PLOT={abc:[1,-2,-3],win:[-3,5,-5,6],xs:[-2,-1,0,1,2,3,4]};
const SHAPE={c:1,as:[-2,-1,-0.5,0.5,1,2],win:[-3,3,-5,5]};
const AXIS={abc:[1,-6,5],win:[-1,7,-5,6]};
const CROSS={abc:[1,2,-8],win:[-6,4,-10,6]};
const COUNT={a:1,b:-2,cs:[-3,-2,-1,0,1,2,3],win:[-2,4,-5,5]};
const fmt=n=>(n<0?'\u2212':'')+Math.abs(n);
const eq=(a,b,c)=>'y = '+(a===1?'':a===-1?'\u2212':fmt(a))+'x\u00b2'+(b?(b<0?' \u2212 ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x':'')+(c?(c<0?' \u2212 ':' + ')+Math.abs(c):'');
const HEAD=['Work out y for each x, then tap the point on the grid.','Pick a value of a. Watch the direction and the width.','Drag the dashed line to the axis of symmetry, then tap the vertex.','Tap where the curve crosses the y-axis, then both roots.','Drag up or down, or tap a value of c. Count the roots.'];
const TELL=['A grid from x = \u22123 to 5 with a table of x values from \u22122 to 4 for y = x\u00b2 \u2212 2x \u2212 3.','The curve y = ax\u00b2 + 1 with the grey curve y = x\u00b2 + 1 to compare, and six buttons for a.','The curve y = x\u00b2 \u2212 6x + 5 and a dashed vertical line you can drag.','The curve y = x\u00b2 + 2x \u2212 8 on a grid from x = \u22126 to 4 and y = \u221210 to 6.','The curve y = x\u00b2 \u2212 2x + c and seven buttons for c from \u22123 to 3.'];
const WON=['Seven points, one smooth \u222a curve. The y values repeat in pairs either side of x = 1.','a > 0 opens up (\u222a), a < 0 opens down (\u2229). The bigger |a| is, the narrower the curve.','The axis is x = 3, halfway between the roots 1 and 5, and x = \u2212b \u00f7 2a = 6 \u00f7 2. The vertex (3, \u22124) is the minimum.','The y-intercept is (0, \u22128): c. The roots are \u22124 and 2, from (x + 4)(x \u2212 2) = 0.','Below the x-axis: 2 roots. Touching it: 1 root. Above it: no real roots.'];
const QS=[{q:'Which way does y = \u22123x\u00b2 + 2x + 1 open?',a:'Down (\u2229), because a is negative',o:[['Up (\u222a), because 3 is big','sign'],['Down, because c is positive','cdir']]},
 {q:'Where does y = x\u00b2 \u2212 4x + 7 cross the y-axis?',a:'(0, 7)',o:[['(7, 0)','swap'],['(0, \u22124)','bterm']]},
 {q:'What is the axis of symmetry of y = x\u00b2 + 8x + 3?',a:'x = \u22124',o:[['x = 4','axsign'],['x = \u22128','half']]},
 {q:'A parabola has roots x = \u22121 and x = 7. Where is its axis of symmetry?',a:'x = 3',o:[['x = 6','rootsum'],['x = 7','oneroot']]},
 {q:'y = (x \u2212 5)(x + 2). What are the roots?',a:'x = 5 and x = \u22122',o:[['x = \u22125 and x = 2','rootsign'],['x = 5 only','onlyone']]},
 {q:'Which is narrower: y = 4x\u00b2 or y = 0.5x\u00b2?',a:'y = 4x\u00b2',o:[['y = 0.5x\u00b2','width'],['They are the same width','same']]},
 {q:'The vertex of a \u222a parabola is (2, 3). How many real roots does it have?',a:'None',o:[['Two','vtx'],['One, at x = 2','touch']]}];
function slipFor(tag){const S={sign:'The sign of a sets the direction: a = \u22123 is negative, so it opens down. The 3 only changes the width.',
 cdir:'c moves the curve up or down; it never sets the direction. That comes from the sign of a.',
 swap:'The y-intercept is on the y-axis, where x = 0: (0, c) = (0, 7), not (7, 0).',
 bterm:'At x = 0 the x terms are 0, so y = c = 7. The \u22124 goes with x.',
 axsign:'x = \u2212b \u00f7 2a = \u22128 \u00f7 2 = \u22124. Keep the minus sign in front of b.',
 half:'Divide by 2a: \u22128 \u00f7 2 = \u22124. x = \u22128 forgets the 2a.',
 rootsum:'The axis is the mean of the roots: (\u22121 + 7) \u00f7 2 = 3. 6 is the sum before halving.',
 oneroot:'A root is where the curve crosses; the axis is halfway between the two roots.',
 rootsign:'Set each bracket to 0: x \u2212 5 = 0 gives x = 5, x + 2 = 0 gives x = \u22122. The signs flip.',
 onlyone:'Each bracket gives a root, so there are two: x = 5 and x = \u22122.',
 width:'A bigger |a| makes y grow faster, so y = 4x\u00b2 is the narrow one.',
 same:'Try x = 1: 4x\u00b2 gives 4 but 0.5x\u00b2 gives 0.5. The 4 curve climbs faster, so it is narrower.',
 vtx:'A \u222a curve with its lowest point at y = 3 never comes down to the x-axis, so no real roots.',
 touch:'It would touch the x-axis only if the vertex were on it (y = 0). Here the lowest point is at y = 3.'};
 return S[tag]||'Look at a, b and c in turn and say what each one tells you.'}
return{PAL,FACE,PLOT,SHAPE,AXIS,CROSS,COUNT,fmt,eq,HEAD,TELL,WON,QS,slipFor}})();
