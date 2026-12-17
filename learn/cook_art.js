/* Data for flagcook (Cooking changes food: some changes go back, some stay; Science, Matter & Materials, ages 3-4).
   Heating changes food. Some changes go back when the food cools: chocolate and butter melt when warm and go hard
   again when cool (in a new shape), and ice melts into water that can freeze again. Others stay for good: the runny,
   see-through part of an egg turns white and firm, bread browns into crunchy toast, runny cake mix bakes into a soft
   cake, and hard corn kernels pop into popcorn. The fridge makes cooked food cold, not raw again. A grown-up does the
   cooking. DfE (2021) Development Matters, 3 and 4 year olds: 'Talk about the differences between materials and
   changes they notice'; NC (2013) Year 5 reversible and irreversible changes; Driver et al. (1994) Making Sense of
   Secondary Science (children expect cooling or waiting to undo a change). */
const COOKKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],tile:['#fef3c7','#1f2937'],hob:['#374151','#4b5563'],
 pan:['#1f2937','#9ca3af'],glow:['#f97316','#fb923c'],fridge:['#e0f2fe','#164e63'],frim:['#0369a1','#7dd3fc'],choc:['#5b3416','#a0612e'],
 butter:['#facc15','#fde047'],white:['#ffffff','#f8fafc'],raw:['#cbd5e1','#64748b'],yolk:['#f59e0b','#fbbf24'],bread:['#fde68a','#fcd34d'],
 crust:['#b45309','#d97706'],toast:['#92400e','#b45309'],ice:['#7dd3fc','#bae6fd'],water:['#38bdf8','#0ea5e9'],mix:['#fcd9a0','#f5c27a'],
 bowl:['#6d28d9','#a78bfa'],cake:['#d97706','#f59e0b'],corn:['#eab308','#facc15'],back:['#047857','#6ee7b7'],stay:['#7e22ce','#d8b4fe'],
 pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],ted:['#a16207','#d97706']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* each food: its name, its look before heating, after heating and after cooling; back = the change goes back */
const FOOD={choc:{name:'chocolate',raw:'bar',hot:'melt',cold:'set',back:true,heat:'The chocolate melts. Now it is runny.',cool:'The chocolate goes hard again, in a new shape. That change went back.'},
 butter:{name:'butter',raw:'block',hot:'melt',cold:'set',back:true,heat:'The butter melts into a runny pool.',cool:'The butter goes hard again. That change went back.'},
 egg:{name:'egg',raw:'raw',hot:'cooked',cold:'cooked',back:false,heat:'The runny, see-through egg goes white and firm.',cool:'The egg is cold now, but it is still cooked. It did not go back.'},
 bread:{name:'bread',raw:'bread',hot:'toast',cold:'toast',back:false,heat:'The bread goes brown and crunchy. It is toast!',cool:'The toast is cold, but it is still toast. It did not go back.'}};
const HEATED=['choc','butter','egg','bread'];
/* sort: food, its look, label, bin (0 goes back, 1 stays changed) */
const SORT=[['ice','water','Ice melted into water',0],['egg','cooked','Cooked egg',1],['choc','melt','Melted chocolate',0],['bread','toast','Toast',1],
 ['cake','cake','Baked cake',1],['butter','melt','Melted butter',0],['corn','pop','Popcorn',1]];
const BINS=['Goes back when cool','Stays changed'];
/* before and after: heat this; pick what you get. o = [food, look, label, tag] */
const MATCH=[{food:'corn',look:'kernel',name:'hard corn kernels',o:[['corn','pop','Fluffy popcorn','ok'],['corn','kernel','Hard kernels, the same','same'],['choc','melt','A runny puddle','melt']]},
 {food:'cake',look:'mix',name:'runny cake mix',o:[['cake','mix','Runny mix, the same','same'],['cake','cake','A soft cake','ok'],['bread','toast','Toast','other']]},
 {food:'ice',look:'cube',name:'an ice cube',o:[['egg','cooked','A cooked egg','other'],['ice','cube','Ice, the same','same'],['ice','water','Water','ok']]},
 {food:'bread',look:'bread',name:'a slice of bread',o:[['bread','toast','Crunchy toast','ok'],['butter','melt','A runny puddle','melt'],['bread','bread','Bread, the same','same']]}];
/* Ted the teddy says something; a = true if Ted is right */
const TED=[{s:'Melted chocolate goes hard again when it cools.',a:true,why:'Cool it and the chocolate sets hard again. That change goes back.'},
 {s:'Put a cooked egg in the fridge and it goes runny again.',a:false,why:'The fridge makes the egg cold. It stays cooked.'},
 {s:'If you wait a long time, toast turns back into bread.',a:false,why:'Toast stays toast. Waiting does not make it bread again.'},
 {s:'A grown-up does the cooking, because pans are hot.',a:true,why:'Pans, ovens and steam can burn. A grown-up cooks.'},
 {s:'Popcorn can turn back into hard little kernels.',a:false,why:'Once it pops, popcorn stays popcorn.'}];
const HEAD=['Heat each food in the warm pan.','Now cool each one in the fridge.','Sort: goes back, or stays changed?','Heat it. What do you get?','Is Ted the teddy right?'];
const DONE=['Heat changed every food.','Chocolate and butter went back. Egg and toast stayed.','Melted things go back. Cooked things stay.','You know what heat makes.','You can spot changes that go back and ones that stay.'];
const SAY=['A grown-up has a warm pan. Drag each food into the pan, or tap it, to heat it. Watch how it changes.',
 'The foods are hot. Drag each one into the fridge, or tap it, to cool it. Does it go back?',
 'Drag each card into a box: goes back when cool, or stays changed. Or tap a card, then tap a box.',
 'Here is a food before it is heated. Pick what you get after heating.',
 'Ted the teddy says something about cooking. Is Ted right, or not right?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'An egg cooks in a pan. What does the runny part turn into?',a:'Something white and firm',o:[['It stays runny','same'],['Melted chocolate','other']]},
 {q:'Toast goes in the fridge. What comes out?',a:'Cold toast',o:[['Bread again','fridge'],['Runny toast','melt']]},
 {q:'Melted chocolate cools down. What happens?',a:'It goes hard again',o:[['It stays runny for ever','stuck'],['It turns into toast','other']]},
 {q:'Which change can go back?',a:'Butter melting',o:[['Bread turning into toast','pick'],['Corn popping','pick']]},
 {q:'Will cake turn back into runny mix if you wait?',a:'No, it stays cake',o:[['Yes, if you wait','wait'],['Yes, in the fridge','fridge']]},
 {q:'The pan is hot. Who does the cooking?',a:'A grown-up',o:[['Me, on my own','touch'],['My little brother','touch']]}];
return{TONE,FONT,FOOD,HEATED,SORT,BINS,MATCH,TED,HEAD,DONE,SAY,QS}})();
