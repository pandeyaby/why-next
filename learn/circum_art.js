/* Data for flagcircum (Circles: circumference and area; Mathematics, Geometry, ages 12-14): colours, the wheels,
   the target circles, slice counts, the composite shape, scene text and challenge questions. Facts follow KS3
   Mathematics (DfE 2013, 'calculate the perimeter and area of circles' with C = πd = 2πr and A = πr²) and
   CCSS 7.G.4 ('know the formulas for the area and circumference of a circle ... give an informal derivation of the
   relationship between the circumference and area'): the circumference of every circle is π times its diameter,
   π ≈ 3.14159, cutting a circle into many equal sectors and laying them top to tail gives a shape close to a
   rectangle πr long and r high, area scales with r² (double r, four times the area), and a composite perimeter
   counts only the outside edges. */
const CIRCKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],bg:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1f2a3d'],rim:['#1d4ed8','#93c5fd'],ghost:['#94a3b8','#64748b'],slice:['#c2410c','#fdba74'],slice2:['#0e7490','#67e8f9'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#7c3aed','#c4b5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
const PI=Math.PI,r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100;
/* scene 1: wheel diameters (cm); scene 2: target circumferences and the radius that makes each */
const WHEELS=[2,3,4];
const TARGETS=[{c:31.4,r:5},{c:18.8,r:3}];
/* scene 3: how many slices; scene 4: radius range; scene 5: a 10 by 6 rectangle with a semicircle on its right end */
const SLICES=[4,8,16,32];
const RADII=[1,2,3,4,5,6];
const SHAPE={L:10,H:6,edges:[['top','Top edge, 10 cm'],['bottom','Bottom edge, 10 cm'],['left','Left edge, 6 cm'],['arc','Curved edge'],['join','Dashed line, 6 cm']],
 areas:[['74.1 cm²','ok'],['88.3 cm²','whole'],['116.5 cm²','dsq']]};
const BASES=[['πr','ok'],['2πr','full'],['r','rad']];
const HEAD=['Pick a wheel, then drag it along the track (or tap Roll). Watch the rim unroll.','Drag the edge to set the radius, then let go to check it against the target.',
 'Pick how many slices. They are laid top to tail. What is the length of the base?','Drag the edge to change the radius. Watch the circumference and the area.',
 'Tap every edge on the outside of the shape. Then pick its area.'];
const TELL=['A wheel on a measured track, with buttons for wheels 2, 3 and 4 cm across.','A circle with a radius handle and a target circumference.',
 'A circle cut into equal slices, and the same slices laid top to tail in a row.','A circle you can resize, with bars for its circumference and its area.',
 'A 10 by 6 rectangle with a semicircle on its right end. Its edges can be tapped.'];
const WON=['Every wheel rolls just over 3 diameters: C ÷ d ≈ 3.14 every time. That number is π, so C = πd.','C = πd = 2πr: double the radius to get the diameter first.',
 'Half the crust is the base (πr) and the height is r, so the area is πr × r = πr².','Double the radius: the circumference doubles, but the area is 4 times as big.',
 'Perimeter 10 + 10 + 6 + 9.4 = 35.4 cm. Area 60 + 14.1 = 74.1 cm².'];
const QS=[{q:'A wheel is 50 cm across. How far does it roll in one turn? (π ≈ 3.14)',a:'157 cm',o:[['100 cm','twice'],['78.5 cm','radius']]},
 {q:'A circle has radius 4 cm. What is its area?',a:'16π ≈ 50.3 cm²',o:[['8π ≈ 25.1 cm²','twopir'],['64π ≈ 201 cm²','dsq']]},
 {q:'A circle has circumference 31.4 cm. What is its diameter? (π ≈ 3.14)',a:'10 cm',o:[['5 cm','halved'],['98.6 cm','times']]},
 {q:'A semicircle has diameter 8 cm. What is its perimeter?',a:'12.6 + 8 = 20.6 cm',o:[['12.6 cm','nodiam'],['25.1 + 8 = 33.1 cm','half']]},
 {q:'The radius of a circle goes from 3 cm to 6 cm. Its area becomes…',a:'4 times as big',o:[['2 times as big','double'],['6 times as big','double']]},
 {q:'The radius is in cm. Which unit is the area in?',a:'cm²',o:[['cm','units'],['cm³','units']]},
 {q:'A circle has diameter 10 cm. What is its area? (π ≈ 3.14)',a:'78.5 cm²',o:[['314 cm²','dsq'],['31.4 cm²','circ']]}];
function slipFor(tag){let m='Check which formula you need: C = πd for the length round, A = πr² for the space inside.';
 if(tag==='twice')m='Twice across is too short: the rim is a bit more than 3 diameters long. C = π × 50 ≈ 157 cm.';
 if(tag==='radius')m='C = πd uses the diameter. π × 25 uses the radius, so it is half the real answer.';
 if(tag==='twopir')m='8π is 2πr, the circumference. Area is πr²: square the radius, 4 × 4 = 16, so 16π.';
 if(tag==='dsq')m='Square the radius, not the diameter. r = d ÷ 2, so for d = 10 use 5² = 25, not 10² = 100.';
 if(tag==='halved')m='5 cm is the radius. d = C ÷ π = 31.4 ÷ 3.14 = 10 cm.';
 if(tag==='times')m='To get d from C, divide by π, do not multiply: d = 31.4 ÷ 3.14 = 10 cm.';
 if(tag==='nodiam')m='12.6 cm is only the curved part. A semicircle also has a straight edge, its diameter: 12.6 + 8 = 20.6 cm.';
 if(tag==='half')m='A semicircle has half the curve: ½ × π × 8 ≈ 12.6 cm, not the whole 25.1 cm.';
 if(tag==='double')m='Area grows with r × r. Double r and the area is 2 × 2 = 4 times as big.';
 if(tag==='units')m='Area counts squares, so it is in square units: cm².';
 if(tag==='circ')m='31.4 cm is the circumference, π × 10. Area is π × 5² ≈ 78.5 cm².';
 return m}
return{PAL,FACE,PI,r1,r2,WHEELS,TARGETS,SLICES,RADII,SHAPE,BASES,HEAD,TELL,WON,QS,slipFor}})();
