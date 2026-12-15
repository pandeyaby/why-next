/* Data for flagconserve (Moved, not changed: still the same number (conservation); Maths, ages 4-6).
   Conservation of number: moving things (spread out, pushed together, piled, a tower, a ring) does not change how many
   there are unless some are added or taken away, so there is no need to count again; the same holds for juice poured
   into a tall thin glass, a wide bowl or two cups, and for dough rolled into a snake, flattened or cut into bits.
   Sources: NCETM Early Years Cardinality and Counting (conservation key idea; unnecessary recounting as a common error);
   Piaget and Szeminska (1952) The Child's Conception of Number; McGarrigle and Donaldson (1974) Conservation accidents,
   Cognition 3: 341-350 (50 of 80 children aged 4-6 conserved when a 'naughty teddy' moved the row, 13 of 80 when the
   adult did); Piaget and Inhelder (1974) The Child's Construction of Quantities (liquid and amount of clay). */
const CNSKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 red:['#dc2626','#f87171'],blue:['#1d4ed8','#60a5fa'],good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],
 juice:['#f59e0b','#fbbf24'],glass:['#475569','#cbd5e1'],dough:['#f9a8d4','#f472b6'],line:['#9ca3af','#64748b'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],bear:['#92400e','#d97706']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: [counters in each row, what to do with the blue row, the right answer (0 red more, 1 same, 2 blue more), feedback for answers 0 and 2] */
const SPREAD=[{n:5,act:'spread',ans:1,fb:['Red did not change, and blue only moved. Nothing added, nothing taken: still 5 and 5.','The blue row is longer, but no counters were added. Longer does not mean more: still 5 and 5.']},
 {n:6,act:'push',ans:1,fb:['The red row looks longer, but the blue counters are just closer together. Still 6 and 6.','Blue did not get any more. They only moved closer. Still 6 and 6.']}];
/* scene 1: what naughty teddy does to the blue counters */
const TEDDY=[{n:5,trick:'pile',ans:1,say:'Teddy pushed the blue counters into a pile!',fb:['The pile looks small, but teddy only moved them. Nothing added, nothing taken: still the same.','Teddy did not bring any new counters. A pile of 5 is still 5.']},
 {n:4,trick:'tower',ans:1,say:'Teddy built the blue counters into a tower!',fb:['Red did not change. The tower is the same 4 counters, stacked up.','The tower is tall, but it is the same 4 counters. Tall does not mean more.']},
 {n:6,trick:'ring',ans:1,say:'Teddy put the blue counters in a ring!',fb:['A ring looks different, but it is the same 6 counters.','Teddy only moved them round. Nothing added: still 6.']},
 {n:5,trick:'steal',ans:0,say:'Teddy took one blue counter away!',fb:[null,'Blue lost one, so blue cannot have more. Red has 5, blue has 4.'],same:'Teddy took one away! Taking away changes the number. Red has 5, blue has 4.'}];
/* scene 2: where the juice in the right glass is poured */
const POUR=[{to:'tall',name:'a tall thin glass',ans:1,fb:['The juice is lower in the left glass only because that glass is wider. We just poured it: same amount.','The juice is higher because the glass is thin. Nothing was added: same amount.']},
 {to:'bowl',name:'a wide bowl',ans:1,fb:['The juice is low in the bowl because the bowl is wide. It is the same juice: same amount.','The bowl is bigger, but we did not add any juice. Same amount.']},
 {to:'cups',name:'two small cups',ans:1,fb:['Two cups do not make less. Put them back together and it fills the glass again: same amount.','Two cups look like more, but it is the same juice split in two. Same amount.']}];
/* scene 3: what happens to the right ball of dough */
const ROLL=[{to:'snake',ans:1,fb:['The ball looks fatter, but the snake is the same dough, just longer. Same amount.','The snake is longer, but it is the same dough. Roll it back and you get the same ball.']},
 {to:'flat',ans:1,fb:['The ball is taller, but the pancake is the same dough, just flat. Same amount.','The pancake is wider, but nothing was added. Same amount.']},
 {to:'bits',ans:1,fb:['Lots of bits are still all the dough. Squash them back and you get the same ball.','More pieces is not more dough. Squash them together: the same ball.']},
 {to:'pinch',ans:0,fb:[null,'Teddy took some dough away, so the right side has less, not more.'],same:'Teddy pinched a bit off! Taking some away changes the amount: the left ball has more.'}];
/* scene 4: does it change how many? [card, 0 same / 1 changed] */
const SORT=[['Spread them out',0],['Add one more',1],['Pile them up',0],['Eat one',1],['Pour into a tall glass',0],['Roll the dough into a snake',0],['Give one away',1],['Push them close together',0]];
const HEAD=['Two rows, the same number. Drag the blue counters to move them. Then tap who has more.','Naughty teddy messed up the blue counters. Tap counters to count if you want. Then tap who has more.',
 'Both glasses have the same juice. Drag the right glass to pour it. Then tap who has more.','Two balls of dough, the same size. Drag across the right ball to change it. Then tap who has more.',
 'Does it change how many? Drag the card into a box, or tap a box.'];
const SAY=['Two rows of counters, red on top and blue below, matched one to one. Below them, three answer buttons.','A red row and the blue counters that teddy moved. Each counter can be tapped to count it.',
 'Two glasses with the same amount of juice, and an empty container on the right.','Two balls of dough on a balance that is locked.','A card that says what happens to some counters, and two boxes: Same and Changed.'];
const DONE=['Spreading out or pushing together does not change how many. Still the same number.','Piles, towers and rings are the same counters moved. Only taking one away changed the number.',
 'Poured juice is the same amount, in a tall glass, a wide bowl or two cups.','Rolled, flat or in bits, it is the same dough. Only taking some away changed it.',
 'Moving things keeps the same number. Adding or taking away changes it.'];
/* challenge: picture, question, right answer, wrong options [text, slip tag] */
const QS=[{pic:{k:'rows',r:6,b:6,lay:'spread'},q:'Red has 6. The blue row was spread out. How many blue counters?',a:'6',o:[['More than 6','long'],['Fewer than 6','dense']]},
 {pic:{k:'rows',r:5,b:5,lay:'push'},q:'The blue row was pushed together. Which row has more?',a:'The same',o:[['Red: its row is longer','long'],['Blue: they are close together','dense']]},
 {pic:{k:'glass',to:'tall'},q:'The right glass was poured into a tall thin glass. Which has more juice?',a:'The same',o:[['The tall glass: the juice is higher','tall'],['The left glass: it is wider','wide']]},
 {pic:{k:'dough',to:'bits'},q:'One ball of dough was cut into bits. Which has more dough?',a:'The same',o:[['The bits: there are more pieces','pieces'],['The ball: the bits are small','small']]},
 {pic:{k:'rows',r:7,b:7,lay:'pile'},q:'There were 7 blue counters. Teddy piled them up. Do you need to count again?',a:'No: nothing was added or taken away, so still 7',o:[['Yes: piling them might change the number','recount'],['There are fewer now','dense']]},
 {pic:{k:'rows',r:5,b:6,lay:'row'},q:'Red had 5 and blue had 5. Then one blue counter was added. Which has more?',a:'Blue',o:[['The same: we only moved them','changed'],['Red','short']]},
 {pic:{k:'dough',to:'snake'},q:'One ball was rolled into a long snake. Which has more dough?',a:'The same',o:[['The snake: it is longer','long2'],['The ball: it is fatter','wide']]},
 {pic:{k:'glass',to:'cups'},q:'The right glass was poured into two small cups. Which has more juice?',a:'The same',o:[['The two cups: there are two of them','pieces'],['The glass: the cups are small','small']]}];
return {TONE,FONT,SPREAD,TEDDY,POUR,ROLL,SORT,HEAD,SAY,DONE,QS}})();
