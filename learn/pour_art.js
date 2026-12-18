/* Data for flagpour (Which holds more? Pouring to compare; Maths, Measurement, ages 3-4).
   To find which container holds more, pour everything from one into the other. If it fills the other and some is left
   over, the first holds more. If it does not fill the other, the first holds less. If it fills the other just to the
   top, they hold the same. A tall, thin cup can hold less than a short, wide bowl, so looking at the height can fool
   you. Capacities here are in small cups of water: tall thin cup 2, short wide bowl 4, stripy mug 3, spotty beaker 3.
   DfE (2021) Development Matters, Mathematics, 3 and 4 year olds: 'Make comparisons between objects relating to size,
   length, weight and capacity'; DfE (2013) National Curriculum Mathematics Year 1 capacity and volume; Piaget and
   Inhelder (children often judge an amount by its height). */
const POURKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],tray:['#fef3c7','#1f2937'],
 glass:['#e0f2fe','#164e63'],edge:['#0369a1','#7dd3fc'],water:['#38bdf8','#0ea5e9'],deep:['#0369a1','#7dd3fc'],
 stripe:['#db2777','#f472b6'],spot:['#7c3aed','#a78bfa'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],
 bo:['#a16207','#d97706'],more:['#047857','#6ee7b7'],less:['#b45309','#fcd34d']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* containers: name, capacity in small cups, shape (tall thin, short wide, mug, beaker) */
const CUP={tall:{name:'tall thin cup',short:'tall cup',cap:2,shape:'tall'},bowl:{name:'short wide bowl',short:'wide bowl',cap:4,shape:'bowl'},
 mug:{name:'stripy mug',short:'mug',cap:3,shape:'mug'},beaker:{name:'spotty beaker',short:'beaker',cap:3,shape:'beaker'}};
/* pour scenes: pour the full source into the empty target; res = what the source does */
const POURS=[{src:'tall',dst:'bowl',res:'less'},{src:'bowl',dst:'tall',res:'more'},{src:'mug',dst:'beaker',res:'same'}];
const RESWORD={more:'holds more',less:'holds less',same:'holds the same'};
/* Bo the bear: guess by looking, then says what the pour showed. guess = taller-looking one */
const BO=[{src:'tall',dst:'bowl',guess:'tall',say:'The tall cup is taller, so it holds more!'},
 {src:'mug',dst:'beaker',guess:'beaker',say:'The beaker is taller, so it holds more!'},
 {src:'bowl',dst:'tall',guess:'bowl',say:'The bowl is wider, so it holds more!'}];
const HEAD=['Look first: which holds more?','Pour the tall cup into the bowl','Pour the bowl into the tall cup','Pour the mug into the beaker','Check what Bo says'];
const DONE=['You looked first. Now pour to check!','The tall cup did not fill the bowl. It holds less.','The bowl filled the tall cup and some was left. It holds more.','The mug filled the beaker just to the top. They hold the same.','Pouring shows which holds more, not how tall it is.'];
const SAY=['Look at the tall thin cup and the short wide bowl. Which do you think holds more? Then press Pour to check.',
 'The tall thin cup is full. Press Pour, or drag the cup onto the bowl, to pour it all into the empty bowl.',
 'Now the short wide bowl is full. Press Pour, or drag the bowl onto the tall cup, to pour it all in.',
 'The stripy mug is full. Press Pour, or drag the mug onto the spotty beaker, to pour it all in.',
 'Bo the bear looks at two containers and guesses. Then we pour. Is Bo right?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'You pour the full tall cup into the bowl. The bowl is not full. What does that show?',a:'The tall cup holds less',o:[['The tall cup holds more','tall'],['They hold the same','same']]},
 {q:'You pour the full bowl into the tall cup. It fills the cup and some is left over. What does that show?',a:'The bowl holds more',o:[['The tall cup holds more','tall'],['They hold the same','same']]},
 {q:'You pour the full mug into the beaker. It fills it just to the top, with nothing left. What does that show?',a:'They hold the same',o:[['The mug holds more','left'],['The beaker holds more','tall']]},
 {q:'Which container holds more: a tall thin cup or a short wide bowl?',a:'You must pour to find out',o:[['The taller one, always','tall'],['The wider one, never the tall one','wide']]},
 {q:'A jug fills a big pan just to the top. Nothing is left in the jug. What does that show?',a:'They hold the same',o:[['The jug holds more','left'],['The pan holds less','left']]},
 {q:'How can you find out which of two cups holds more?',a:'Pour one into the other',o:[['Look at which is taller','tall'],['Look at which is heavier when empty','heavy']]}];
return{TONE,FONT,CUP,POURS,RESWORD,BO,HEAD,DONE,SAY,QS}})();
