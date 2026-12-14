/* Data for flagloci (Loci; Maths, ages 14-16).
   Sources: DfE (2013) GCSE subject content for mathematics, G2 (use the standard ruler and compass constructions:
   perpendicular bisector of a line segment, bisecting a given angle; know that the perpendicular distance from a
   point to a line is the shortest distance to the line) and its KS3 statement (use these to construct given figures
   and solve loci problems); AQA, Edexcel and OCR GCSE examiner reports on loci questions (the commonest slip is a
   rectangle instead of semicircular ends round a line segment; others are shading the wrong side of a bisector,
   drawing only the boundary when the question says 'within', and rubbing out construction arcs). The lab works on a
   1 m grid in metres; the probe snaps to 0.5 m, and a point counts as on a locus within 0.2 m. */
const LOKIT=(()=>{
const SHADE={ink:['#0f172a','#f1f5f9'],mute:['#334155','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],grid:['#e2e8f0','#334155'],
 hit:['#15803d','#4ade80'],okbg:['#dcfce7','#14532d'],no:['#b91c1c','#fca5a5'],probe:['#7c3aed','#c4b5fd'],feat:['#92400e','#fbbf24'],locus:['#2563eb','#60a5fa'],
 region:['rgba(37,99,235,.16)','rgba(96,165,250,.2)'],ok:['#15803d','#86efac']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the map shows x from -6 to 6 and y from -4.5 to 4.5 (metres) */
const VIEW={x0:-6,x1:6,y0:-4.5,y1:4.5,snap:.5,tol:.2};
/* scenes: features to draw, the condition, and the zones the learner must reach */
const SC=[{post:[0,0],r:3,start:[0,0]},
 {fence:[[-2,0],[2,0]],d:2,start:[0,1]},
 {trees:[[-2,-1],[2,1]],start:[1,-1]},
 {walls:{o:[-4,-3],dir:[[1,0],[.6,.8]]},start:[-1,-2.5]},
 {A:[-2,-2],B:[2,2],C:[1,-2],rc:3,need:3,start:[3,3]}];
const HEAD=['Drag the probe. Find points exactly 3 m from the post on every side: up, down, left and right.',
 'The fence is 4 m long. Find points exactly 2 m from the fence: both sides and past both ends.',
 'Find points the same distance from tree A and tree B, on both sides of the line between them.',
 'Find points the same distance from both walls, near the corner and further out.',
 'A mast must be closer to A than to B, and within 3 m of C. Drag the mast to 3 good spots.'];
const SAY=['Grid map in metres. A post at the centre and a probe you can move.','Grid map with a 4 m fence across the middle and a probe.',
 'Grid map with tree A lower left and tree B upper right, and a probe.','Grid map with two walls meeting at a corner, lower left, and a probe.',
 'Grid map with points A, B and C, the dashed halfway line between A and B, the dashed 3 m circle round C, and a mast.'];
const DONE=['Every point exactly 3 m from a point is on a circle, centre the post, radius 3 m.',
 'The locus round a fence is two straight lines joined by semicircles. Past the ends you measure to the end post.',
 'Points the same distance from A and B lie on the perpendicular bisector of AB.',
 'Points the same distance from two walls lie on the line that bisects the angle between them.',
 'The answer is a region: A\u2019s side of the bisector, on or inside the circle. Within means on or inside.'];
/* challenge: answer, wrong options [text, slip tag], scene to draw */
const QS=[{q:'The locus of points 5 cm from a point P is\u2026',a:'A circle, centre P, radius 5 cm',o:[['A square of side 10 cm round P','sq'],['A circle of radius 2.5 cm','half']],d:0},
 {q:'The locus of points 2 cm from a line segment AB is\u2026',a:'Two parallel lines joined by semicircles at A and B',o:[['A rectangle round AB','rect'],['Two parallel lines only','noends']],d:1},
 {q:'Which construction gives the points equidistant from A and B?',a:'The perpendicular bisector of AB',o:[['The line through A and B','join'],['The bisector of an angle at A','tool']],d:2},
 {q:'Which construction gives the points equidistant from two lines that meet?',a:'The bisector of the angle between them',o:[['A line parallel to one of them','parallel'],['The perpendicular bisector of one line','tool2']],d:3},
 {q:'A point is closer to A than to B. Where is it?',a:'On A\u2019s side of the perpendicular bisector',o:[['On B\u2019s side of the perpendicular bisector','side'],['On the perpendicular bisector','onbis']],d:4},
 {q:'Which shows the points less than 4 m from C?',a:'The region inside the circle, centre C, radius 4 m',o:[['The circle line only','lineonly'],['The region outside the circle','outside']],d:0},
 {q:'A mast must be within 3 km of C and closer to A than B. Where can it go?',a:'Where the two regions overlap',o:[['Anywhere in either region','either'],['Only where the two boundaries cross','cross']],d:4},
 {q:'A goat is tied to a post by a 6 m rope. Where can it graze?',a:'Every point on or inside a circle of radius 6 m',o:[['Only on a circle of radius 6 m','lineonly'],['Inside a circle of radius 3 m','half']],d:0}];
/* challenge feedback for each slip */
const SLIP={sq:'A square\u2019s corners are further than 5 cm from P. Every point the same distance away makes a circle.',half:'The given distance is the radius, not the diameter. Do not halve it.',
 rect:'At the corners of a rectangle you are more than 2 cm from AB. Past A and B the locus curves round: semicircles.',noends:'Points past A and B can be 2 cm away too: the ends are semicircles.',
 join:'Points on line AB (apart from the midpoint) are nearer one end. The halfway line crosses AB at right angles.',tool:'An angle bisector is for two lines. Two points need the perpendicular bisector.',
 parallel:'A parallel line stays the same distance from one wall but moves away from the other.',tool2:'Two lines that meet make an angle: bisect the angle.',
 side:'Closer to A is on A\u2019s side of the bisector, not B\u2019s.',onbis:'On the bisector you are equally far from A and B, so not closer to A.',
 lineonly:'Within, or less than, means the whole region inside, not just the circle line.',outside:'Outside the circle is more than 4 m away.',
 either:'Both conditions must hold, so only the overlap works.',cross:'Points inside both regions work, not only the crossing points.'};
return {SHADE,FONT,VIEW,SC,HEAD,SAY,DONE,QS,SLIP}})();
