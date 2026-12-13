/* Data for flagpawprint (Whose footprints? Toes, claws, webs and hooves; Science, Organisms & Life Processes, ages 4-6).
   Facts: The Wildlife Trusts ('Identify tracks'; 'Mammal mysteries'): dog and fox prints show four toes with claw marks;
   cat prints show four toes and no claw marks, because cats pull their claws in when they walk; deer walk on tip-toes
   and leave two long pointed toe marks side by side (slots), pointed end forward. Woodland Trust ('Animal tracks in
   snow', 2022): claw marks and the number of toes are the key clues; rabbit tracks are two long back-foot prints and
   two short front-foot prints in a group. RSPB: most garden birds have three toes forward and one back; ducks have
   webbed feet, skin between the three front toes, for paddling. A cat has five toes on each front foot, but the fifth
   (the dewclaw) is high up and does not touch the ground, so its prints show four. Shapes are drawn in a box from -1 to
   1 with the toes at the top (negative y): [x, y, rx, ry, turn] ellipses, so the same numbers draw and hit-test. */
const PAWKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 mud:['#ead7b7','#3a2a1c'],speck:['#dcc49c','#4a3727'],dent:['#5b3a1e','#f0d2a6'],web:['#b08458','#a07a52'],hit:['#1d4ed8','#93c5fd'],onhit:['#ffffff','#0f172a'],
 pick:['#be185d','#f9a8d4'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* every animal in the lab: name, picture, the clue its print gives, and what its print would show if it had been there */
const FEET={
 person:{name:'person',icon:'🧒',clue:'5 toes and no claws',count:'5 toes and no claws. A person made this print, like your own foot.',not:'No person came: there is no big foot with 5 toes.'},
 cat:{name:'cat',icon:'🐱',clue:'4 round toes and no claw marks',count:'4 toes. A cat made this print. A cat has a 5th toe on each front foot, but it is high up, so only 4 touch the ground.',not:'No cat came: there are no small round prints with 4 toes.'},
 dog:{name:'dog',icon:'🐶',clue:'4 toes with claw marks',count:'4 toes with claw marks. A dog made this print.',not:'No dog came: a dog print would show 4 toes with claw marks, and none of these do.'},
 bird:{name:'bird',icon:'🐦',clue:'3 thin toes in front and 1 behind',count:'4 thin toes: 3 point forward and 1 points back. A bird made this print, like a pigeon.',not:'No small bird came.'},
 duck:{name:'duck',icon:'🦆',clue:'3 toes joined by skin, webbed feet',count:'',not:'No duck came: there are no webbed prints.'},
 deer:{name:'deer',icon:'🦌',clue:'2 long pointed marks side by side, its hooves',count:'',not:'No deer came: there are no prints with 2 long pointed marks side by side.'},
 rabbit:{name:'rabbit',icon:'🐰',clue:'2 long back feet and 2 small front feet in a group',count:'',not:'No rabbit came.'}};
const PARTS={
 person:{pads:[[.06,.24,.4,.68,.1]],toes:[[-.26,-.7,.16,.17,0],[.04,-.84,.12,.12,0],[.28,-.8,.11,.11,0],[.48,-.66,.1,.1,0],[.62,-.46,.09,.09,0]]},
 cat:{pads:[[0,.4,.46,.34,0]],toes:[[-.56,-.06,.16,.17,0],[-.21,-.42,.16,.18,0],[.2,-.48,.16,.18,0],[.55,-.1,.16,.17,0]]},
 dog:{pads:[[0,.42,.4,.33,0]],toes:[[-.5,-.08,.14,.21,-.35],[-.18,-.46,.14,.22,-.1],[.18,-.46,.14,.22,.1],[.5,-.08,.14,.21,.35]],claws:1},
 bird:{hub:[0,.25],tips:[[-.58,-.55],[0,-.82],[.58,-.55],[0,.86]]},
 duck:{hub:[0,.48],tips:[[-.7,-.42],[0,-.78],[.7,-.42]],web:1},
 deer:{slots:1},
 rabbit:{pads:[[-.27,-.38,.15,.46,-.05],[.27,-.38,.15,.46,.05],[-.12,.5,.13,.15,0],[.1,.82,.13,.15,0]]}};
/* the five scenes: prints are [animal, size]; bins are animals; trails are [animal, 1 = went right or -1 = went left, what points] */
const SCENES=[{prints:['person','cat','bird']},
 {prints:[['dog',.78],['cat',1.22],['dog',1.08],['cat',.82]],bins:['dog','cat']},
 {prints:[['duck',1],['bird',1],['deer',1],['rabbit',1]],bins:['duck','bird','deer','rabbit']},
 {trails:[['duck',1,'toes'],['deer',-1,'pointed ends of the hooves']]},
 {prints:[['cat',.34,.3,.2],['cat',.5,.22,.2],['duck',.66,.7,-.4],['duck',.82,.62,-.4],['rabbit',.2,.7,.5]],cards:['cat','dog','duck','deer','rabbit','person'],came:['cat','duck','rabbit']}];
const HEAD=['Tap each toe to count it. Who made each print?','Dog or cat? Drag each print to who made it, or tap a print, then a box.',
 'Drag each print to the animal that made it, or tap a print, then an animal.','Which way did it go? Tap an arrow.',
 'Who came to the pond last night? Tap each animal that left prints.'];
const TELL=['Three prints in the mud: a long foot, a round paw and a thin print with lines. Tap the toes to count them.',
 'Four paw prints in the mud, two big and two small, and two boxes: dog and cat.',
 'Four prints in the mud and four animals: duck, bird, deer and rabbit.',
 'A trail of prints goes across the mud. Arrows on the left and right.',
 'Prints in the mud by the pond, and six animal cards: cat, dog, duck, deer, rabbit and person.'];
const WON=['5 toes: a person. 4 round toes: a cat. 3 thin toes in front and 1 behind: a bird.',
 'Claw marks mean a dog, big or small. No claw marks mean a cat, big or small.',
 'Webs: a duck. Thin toes: a bird. Two pointed marks: a deer. Long and short feet in a group: a rabbit.',
 'The toes, or the pointed ends of the hooves, point the way the animal went.',
 'A cat, a duck and a rabbit came to the pond. The prints told you, and nobody saw them!'];
/* challenge: answer a, wrong options [text, slip tag], and the print drawn on the canvas */
const QS=[{q:'A print has 4 toes and claw marks. Who made it?',a:'A dog',o:[['A cat','catclaw'],['A person','toes5']],show:'dog'},
 {q:'A print has 4 round toes and no claw marks. Who made it?',a:'A cat',o:[['A dog','dogclaw'],['A duck','duckweb']],show:'cat'},
 {q:'A print has 3 toes joined by skin. Who made it?',a:'A duck',o:[['A pigeon','pigeon'],['A deer','deerslot']],show:'duck'},
 {q:'A print is 2 long pointed marks side by side. Who made it?',a:'A deer',o:[['A rabbit','rabbit'],['A bird','birdtoe']],show:'deer'},
 {q:'In a trail, the toes all point to the gate. Which way did the animal go?',a:'To the gate',o:[['Away from the gate','heels'],['You cannot tell','cannot']],show:'bird'},
 {q:'Why do cat prints show no claw marks?',a:'Cats pull their claws in when they walk',o:[['Cats have no claws','noclaws'],['The mud hides them','mud']],show:'cat'},
 {q:'Why does a duck have webbed feet?',a:'To push the water when it swims',o:[['To dig holes','dig'],['To climb trees','climb']],show:'duck'},
 {q:'A big print and a small print have the same shape. What does the big one tell you?',a:'A bigger animal of the same kind made it',o:[['A different kind of animal made it','kind'],['The animal was running','run']],show:'dog'}];
return {HUE,FONT,FEET,PARTS,SCENES,HEAD,TELL,WON,QS}})();
