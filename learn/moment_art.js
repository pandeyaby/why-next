/* Data for flagmoment (Moments: the turning effect of a force; Science, ages 12-14).
   Physics: moment = force x perpendicular distance from the pivot to the line of action of the force (N m); with the
   force at angle t to the spanner, the perpendicular distance is d sin t, so a pull along the spanner gives 0 N m.
   Principle of moments: an object balances when the total clockwise moment about the pivot equals the total
   anticlockwise moment. Sources: DfE (2013) National Curriculum KS3 science, physics, forces: 'moment as the turning
   effect of a force'; AQA GCSE Physics 8463, 'Moments, levers and gears' (M = F d, d the perpendicular distance; balanced object:
   sum of anticlockwise moments = sum of clockwise moments); OpenStax College Physics 2e section 9.2 (torque and the
   perpendicular lever arm r sin t). All the numbers below were checked with exact arithmetic. */
const TQKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 steel:['#64748b','#94a3b8'],beam:['#92400e','#d97706'],push:['#b91c1c','#fca5a5'],perp:['#1d4ed8','#93c5fd'],good:['#166534','#86efac'],
 goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],acw:['#6d28d9','#c4b5fd'],cw:['#0f766e','#5eead4'],pivot:['#374151','#e2e8f0']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: the bolt needs NEED N m; the spanner is 0.5 m long */
const NEED=60,FORCES=[100,150,200,300],SPOTS=[.1,.2,.3,.4,.5];
/* scene 1: 200 N at 0.4 m, at these angles to the spanner (degrees) */
const ANG_F=200,ANG_D=.4,ANGLES=[90,60,30,0];
/* scene 2: call the see-saw; [left people [N, m]], [right people], what happens: L = left side down, B = balances, R = right side down */
const CALL=[[[[600,1]],[[300,2]],'B'],[[[400,1.5]],[[300,2.5]],'R'],[[[500,2]],[[600,1.5]],'L']];
/* scene 3: 400 N sits 1.5 m left; balance it with one of these, on a peg 0.5 to 2.5 m right */
const FIXED=[400,1.5],TRAY=[240,300,400,600],PEGS=[.5,1,1.5,2,2.5];
/* scene 4: two people on the left; one adjustable weight at a fixed distance on the right; [left, right distance, answer] */
const TWO=[[[[300,2],[200,.5]],2,350],[[[450,1],[150,2.5]],1.5,550]];
const HEAD=['A tight bolt needs 60 N m to turn. Pick a force, tap where you push, then Push.','Same push, 200 N at 0.4 m. Change the angle and watch the blue perpendicular distance.',
 'Work out each side, then call it: which side goes down?','400 N sits 1.5 m left. Drag one weight onto a peg on the right to balance it.',
 'Two people on the left. Change the weight on the right until the see-saw balances.'];
const SAY=['A spanner on a bolt. A red arrow shows your push; the bolt needs 60 newton metres.','A spanner with a 200 newton push at 0.4 metres. A blue line shows the perpendicular distance.',
 'A see-saw with people on each side, labelled with their weights and distances.','A see-saw with 400 newtons at 1.5 metres on the left and weights to place on the right.',
 'A see-saw with two people on the left and one weight to adjust on the right.'];
const DONE=['Moment = force × distance. Push further from the bolt and a smaller force does the job.','Only the perpendicular distance counts: d × sin(angle). Pulling along the spanner gives 0 N m.',
 'The heavier side does not always go down. Compare force × distance on each side.','Balanced when clockwise moment = anticlockwise moment: 240 × 2.5 = 300 × 2 = 400 × 1.5 = 600 × 1 = 600 N m.',
 'Add up every moment on each side. Balanced when the totals are equal.'];
/* challenge: answer, wrong options [text, slip tag] */
const QS=[{q:'A 20 N push acts 0.3 m from a hinge, at right angles. What is its moment?',a:'6 N m',o:[['20.3 N m','add'],['66.7 N m','divide']]},
 {q:'Which way undoes a tight bolt with the smallest force?',a:'Push at right angles, at the end of a long spanner',o:[['Push at right angles, near the bolt','near'],['Pull along the spanner, at its end','along']]},
 {q:'400 N sits 1.5 m left of the pivot. 300 N sits 2 m right. What happens?',a:'It balances',o:[['The 400 N side goes down','heavier'],['The 300 N side goes down','farther']]},
 {q:'600 N sits 1 m left of the pivot. Where must 200 N sit on the right to balance it?',a:'3 m from the pivot',o:[['1 m from the pivot','same'],['0.33 m from the pivot','inverse']]},
 {q:'What is the unit of a moment?',a:'N m (newton metre)',o:[['N/m (newton per metre)','units'],['N (newton)','units']]},
 {q:'A 50 N pull acts along a 0.4 m spanner, straight towards the bolt. What is its moment?',a:'0 N m',o:[['20 N m','perp'],['50 N m','forceonly']]},
 {q:'Left: 300 N at 2 m and 200 N at 1 m. Right: one person at 2 m. What weight balances it?',a:'400 N',o:[['300 N','sum'],['250 N','avg']]},
 {q:'Why is a door handle far from the hinges?',a:'More distance gives more moment for the same push',o:[['It makes the door lighter','lighter'],['It makes your push a bigger force','forcebig']]}];
return {TONE,FONT,NEED,FORCES,SPOTS,ANG_F,ANG_D,ANGLES,CALL,FIXED,TRAY,PEGS,TWO,HEAD,SAY,DONE,QS}})();
