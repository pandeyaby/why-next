/* Data for flagsteporder (Putting steps in order: first, next, then, last; Learning to Learn, ages 5-6).
   Put the steps of a job in an order that works, and tell the order with sequence words: first, next, then, after
   that, last. Some steps must come before others: socks before shoes, bread before jam, jam before the lid. Other
   steps can swap: jam or butter first both work. If a must-come-first step is swapped, the job goes wrong.
   DfE (2013) NC English Appendix 2 Year 2 (time adverbials: first, then, next); Bauer and Mandler (1989). */
const STEPKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],
 slot:['#fef3c7','#334155'],bread:['#d9a066','#e0b27a'],crust:['#a16207','#b4791f'],jam:['#be123c','#fb7185'],butter:['#eab308','#fde047'],
 sock:['#2563eb','#60a5fa'],shoe:['#7c2d12','#c2703e'],skin:['#fcd9b6','#f5c9a0'],plate:['#e0f2fe','#1e293b'],pip:['#7c3aed','#a78bfa']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const WORDS=['First','Next','Then','Last'];
/* step 0: make a jam sandwich: tap the steps in order */
const JAM=[{k:'bread',t:'Get two slices of bread'},{k:'jam',t:'Spread jam on one slice'},{k:'lid',t:'Put the other slice on top'},{k:'cut',t:'Cut it in half'}];
const JAMSTART=[2,0,3,1];
/* step 1: sequence words on a morning job */
const SOCK=[{k:'sock',t:'Put on socks'},{k:'shoe',t:'Put on shoes'},{k:'coat',t:'Put on coat'},{k:'bag',t:'Pick up bag'}];
/* step 2: which must come first? must = index of the step that must come first, or -1 if they can swap */
const PAIRS=[{a:'Put on socks',b:'Put on shoes',must:0,why:'Socks go on before shoes. Shoes go over socks.'},
 {a:'Spread jam',b:'Put the lid on',must:0,why:'The jam goes on before the lid. You cannot spread jam under the lid.'},
 {a:'Spread butter',b:'Spread jam',must:-1,why:'Butter or jam first: both work. These steps can swap.'},
 {a:'Pour water in the cup',b:'Drink the water',must:0,why:'Pour first, then drink. You cannot drink from an empty cup.'},
 {a:'Put on the left shoe',b:'Put on the right shoe',must:-1,why:'Left shoe or right shoe first: both work. These steps can swap.'}];
/* step 3: fix Pip the puppet's order: swap two cards that are in the wrong place */
const PIP=[{name:'a jam sandwich',steps:['Get two slices of bread','Put the other slice on top','Spread jam on one slice','Cut it in half'],bad:[1,2],
  why:'The lid went on before the jam. Swap them: spread the jam, then put the lid on.'},
 {name:'getting dressed',steps:['Put on shoes','Put on socks','Put on coat','Pick up bag'],bad:[0,1],
  why:'The shoes went on before the socks. Swap them: socks first, then shoes.'},
 {name:'a drink of water',steps:['Drink the water','Get a cup','Pour water in the cup'],bad:[0,2],
  why:'Drinking came before pouring. Get a cup, pour, then drink.'}];
/* step 4: Pip says things; a = true if Pip is right */
const SAYS=[{s:'First spread the jam, then put the lid on top.',a:true,why:'Yes! Jam first, then the lid.'},
 {s:'First put the lid on, then spread the jam.',a:false,why:'No. The lid goes on last. Spread the jam first.'},
 {s:'Socks and shoes: it does not matter which goes on first.',a:false,why:'No. Socks must go on before shoes.'},
 {s:'Butter or jam first: both work.',a:true,why:'Yes! Butter and jam can swap.'},
 {s:'Last, cut the sandwich in half.',a:true,why:'Yes! Cutting comes last, when the sandwich is made.'}];
const HEAD=['Make a jam sandwich','First, next, then, last','Must come first, or can swap?','Fix Pip\'s order','Is Pip right?'];
const DONE=['Bread, jam, lid, cut: a jam sandwich!','First, next, then, last: the order in words.','Some steps must come first. Some can swap.','You fixed Pip\'s order.','You can put steps in order.'];
const SAY=['Tap the steps in the order that makes a jam sandwich, or drag them into the order row.',
 'Drag a sequence word, first, next, then or last, onto each step, or tap a word and then a step.',
 'Look at the two steps. Must one come first, or can they swap? Tap your answer.',
 'Pip put the steps in the wrong order. Drag one card onto another to swap them, or tap two cards. Then tap Check.',
 'Pip the puppet says something about steps. Is Pip right?'];
const QS=[{q:'Making a jam sandwich: what comes first?',a:'Get two slices of bread',o:[['Spread jam on one slice','bread'],['Put the other slice on top','lid']]},
 {q:'Which word tells the step that comes at the start?',a:'First',o:[['Last','word'],['Then','word']]},
 {q:'Socks and shoes: which must come first?',a:'Socks',o:[['Shoes','socks'],['They can swap','swap']]},
 {q:'Butter and jam on toast: which must come first?',a:'They can swap',o:[['Butter','canswap'],['Jam','canswap']]},
 {q:'Pip puts the lid on, then spreads the jam. What went wrong?',a:'The jam must go on before the lid',o:[['Nothing, it is fine','lid'],['The bread must come last','bread']]},
 {q:'Which word tells the step that comes at the end?',a:'Last',o:[['First','word'],['Next','word']]}];
return{TONE,FONT,WORDS,JAM,JAMSTART,SOCK,PAIRS,PIP,SAYS,HEAD,DONE,SAY,QS}})();
