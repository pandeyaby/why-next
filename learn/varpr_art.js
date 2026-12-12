/* Data for flagvarpr (Practise it different ways: varied practice; Learning to Learn, ages 7-8): colours, the throw
   model, the hoops for each scene, the practice-plan test, the bean-bag study, the school cards, scene text and
   challenge questions. The study scene follows Kerr and Booth (1978, Perceptual and Motor Skills 46, 395-401):
   8-year-olds practised throwing a bean bag either at 3 feet only or at 2 and 4 feet, and were then tested at 3 feet;
   the varied group did significantly better. Results are given in words only, because the lab does not show the
   paper's numbers. In the lab model each push notch carries the bag half a step, so the right push for a distance
   is a pattern you can work out between two distances you have tried (schema theory: Schmidt 1975). */
const VPKIT=(()=>{
const COL={ink:['#1f2937','#f3f4f6'],mute:['#4b5563','#d1d5db'],paper:['#f0f9ff','#0b1220'],tile:['#ffffff','#1f2937'],rim:['#94a3b8','#64748b'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],stop:['#9f1239','#fda4af'],stopbg:['#ffe4e6','#4c0519'],
 bag:['#b45309','#fbbf24'],bagbg:['#fef3c7','#422006'],hoop:['#1d4ed8','#93c5fd'],grass:['#bbf7d0','#14532d'],a:['#7c2d12','#fdba74'],b:['#5b21b6','#c4b5fd']};
const TYPE='px ui-rounded,system-ui,-apple-system,Segoe UI,sans-serif';
const MAXP=12,PER=.5,NSTEP=6;              /* push notches 1-12; each notch carries the bag half a step */
const land=p=>p*PER,pushFor=d=>Math.round(d/PER);
const FIND=[2,4];                           /* scene 1: hit the 2-step hoop, then the 4-step hoop */
const NOTES={2:4,4:8};                      /* scene 2: what you found in scene 1 */
const TESTS=[2,3,4],GOES=6;                 /* scene 3: test-day hoops and practice goes */
const SAM=[3,3,3,3,3,3];
/* a test hoop is hit if you practised that distance, or it sits between two distances you practised */
const hitOnTest=(plan,d)=>plan.includes(d)||(plan.some(x=>x<d)&&plan.some(x=>x>d));
/* scene 4: the study. group: [name, practice distances in feet] */
const GROUPS=[['Group A',[3]],['Group B',[2,4]]];
const FEET=[1,2,3,4,5];
/* scene 5: [card, 0 varied or 1 same way every time, why] */
const CARDS=[['Write because in three different sentences',0,'Each sentence uses the word a new way.'],
 ['Copy because ten times in a row',1,'The same word in the same way, ten times over.'],
 ['Kick at the goal from the left, the middle and the right',0,'Three spots around the goal.'],
 ['Kick from the same spot every time',1,'One spot, one way.'],
 ['Say 7 x 8, then 8 x 7, then 56 shared into 7s',0,'One fact, three ways round.'],
 ['Say 7 x 8 = 56 over and over',1,'The same words each time.']];
const BINS=['Different ways','Same way every time'];
const HEAD=['Drag the bean bag back and let go, or use the buttons. Land it in the hoop.','You found 2 steps and 4 steps. Now the hoop is at 3 steps.',
 'Put six practice goes on the mats. Then tap Test day: hoops at 2, 3 and 4 steps.','Set up the real bean-bag study. Put each group\u2019s practice hoops on the right feet.',
 'Is each one practice in different ways, or the same way every time? Drag a card to a box, or tap a box.'];
const TELL=['A thrower, a bean bag, a push meter and a hoop on a line of steps.','A hoop at 3 steps and your notebook with the pushes for 2 and 4 steps.',
 'Five practice mats from 1 to 5 steps, six bean bags to place, and three test hoops.','Two lanes of feet marks, one for Group A and one for Group B.',
 'A practice card and two boxes: Different ways and Same way every time.'];
const WON=['Each distance needs its own push: further needs a harder push.','You never practised 3 steps, but a push in the middle of 2 and 4 worked it out.',
 'Practice around the target hit all three hoops. All six at 3 steps only knew one push.','Group B did better at 3 feet, even though only Group A practised at 3 feet.',
 'Different ways: change the spot, the sentence or the way round. Same way: just repeat it.'];
const QS=[{q:'Mo wants to hit a hoop at 3 steps on sports day. Which practice helps most?',a:'Throw at 2 steps and at 4 steps',o:[['Throw only at 3 steps, lots of times','same'],['Throw at 10 steps and 20 steps','far']]},
 {q:'Ava practises in different ways and gets fewer in the hoop than Sam today. What does that mean?',a:'It may still help her more on test day',o:[['Her way is not working','feel'],['She should stop practising','feel']]},
 {q:'You only ever practised at 2 steps and 4 steps. Can you hit 3 steps?',a:'Yes: use a push in the middle',o:[['No: I never practised 3','never'],['Yes: use my 4-step push','edge']]},
 {q:'Which is practising a spelling in different ways?',a:'Write it in three different sentences',o:[['Copy it ten times in a row','same'],['Look at it for a long time','same']]},
 {q:'In the bean-bag study, which group did better at 3 feet?',a:'The group that practised at 2 and 4 feet',o:[['The group that practised only at 3 feet','same'],['Both did just the same','never']]},
 {q:'You can hit 2 steps and 3 steps. The hoop moves to 6 steps. What is likely?',a:'You will need a new, harder push',o:[['Your 3-step push will reach it','edge'],['Any push will do','edge']]}];
return{COL,TYPE,MAXP,NSTEP,land,pushFor,FIND,NOTES,TESTS,GOES,SAM,hitOnTest,GROUPS,FEET,CARDS,BINS,HEAD,TELL,WON,QS}})();
