/* Data for flagfairshare (Is it fair? Equal shares, taking turns and what someone needs; Personal & Social, ages 6-7).
   Fair can mean equal shares (with a left-over one put aside rather than given to one person), equal turns with a
   thing that cannot be split, or giving a needed thing to the person who needs it; and saying so calmly. Sources:
   Fehr, Bernhard and Rockenbach (2008), Egalitarianism in young children, Nature 454: 1079-1083; Shaw and Olson (2012),
   Children discard a resource to avoid inequity, J Exp Psych: General 141(2): 382-395 (6 to 8-year-olds threw an
   extra eraser away rather than give one child more); Rizzo, Elenbaas, Cooley and Killen (2016), Developmental
   Psychology 52(8): 1307-1317 (6 to 8-year-olds shared needed things by need, treats by effort or equally). */
const FSKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],tap:['#0f766e','#5eead4'],tapbg:['#f0fdfa','#134e4a'],
 plate:['#e5e7eb','#334155'],berry:['#dc2626','#f87171'],leaf:['#15803d','#4ade80'],bar:['#2563eb','#60a5fa'],jar:['#a16207','#facc15'],hurt:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* children: [skin, hair, top colour, hair style] */
const KIDS={Ava:['#8d5524','#1f1300','#db2777','bunches'],Ben:['#f1c27d','#7c2d12','#2563eb','short'],Kai:['#c68642','#111827','#16a34a','curly'],Mia:['#e0ac69','#92400e','#7c3aed','bunches'],Zak:['#ffdbac','#facc15','#ea580c','short']};
/* scene 0: [how many strawberries, who shares them] */
const SHARE=[{n:9,who:['Ava','Ben','Kai']},{n:7,who:['Ava','Ben','Kai']},{n:10,who:['Ava','Ben','Kai','Mia']}];
/* scene 1: turns on the one scooter: starting minutes, then who went first yesterday */
const TURNS=[{kind:'bars',who:['Ava','Ben','Kai'],min:[6,1,2]},{kind:'bars',who:['Mia','Zak','Ava'],min:[2,5,1]},{kind:'first',who:['Ava','Ben','Kai'],was:'Ava'}];
/* scene 2: who needs it? [the thing, who is in the picture, what is wrong for each (blank: nothing), who needs it] */
const NEED=[{thing:'plaster',who:['Ben','Mia','Kai'],state:['','cut knee',''],need:[1]},
 {thing:'step',who:['Zak','Ava','Ben'],state:['too short to reach the sink','',''],need:[0]},
 {thing:'help with a coat',who:['Kai','Mia','Zak'],state:['','',"arm in a sling"],need:[2]},
 {thing:'water',who:['Ava','Ben','Kai'],state:['ran a race','ran a race','ran a race'],need:[0,1,2]}];
/* scene 3: fair or not fair? [card, 0 fair / 1 not fair, why] */
const SORT=[['Everyone gets 2 slices of pizza.',0,'Everyone wants pizza, and nobody needs more, so the same each is fair.'],
 ['Sam takes the biggest slice because he cut it.',1,'Cutting the pizza does not mean you get more. Equal slices are fair.'],
 ['Ava goes first today. Ben goes first tomorrow.',0,'Taking turns to go first is fair.'],
 ['Kai has a broken arm, so a grown-up helps him with his coat.',0,'Kai needs the help. Fair is not always the same.'],
 ['Zak keeps the ball all playtime.',1,'One ball, lots of children: take turns with it.'],
 ['The last strawberry is put aside for later.',0,'Putting the extra one aside keeps the shares equal.'],
 ['Ben gets an extra turn because he shouted.',1,'Shouting does not earn an extra turn. Same turns for everyone.'],
 ['Only Mia, who is hurt, gets a plaster.',0,'Mia is the one who needs it, so it is fair.']];
/* scene 4: what do you say? [the problem, the choices [words, slip tag or 'ok']] */
const SAYIT=[{p:'Zak has had the swing for ages. You want a go.',c:[['Push Zak off the swing.','grab'],["That's not fair. Can we take turns?",'ok'],["You're mean! I hate you!",'loud']]},
 {p:'Ben took 3 biscuits. You and Kai have 1 each.',c:[['Say nothing and walk off sad.','quiet'],['Grab a biscuit from Ben.','grab'],["That's not fair. Can we share them out the same?",'ok']]},
 {p:"You asked Zak nicely, but he still won't share the ball.",c:[['Ask a grown-up to help.','ok'],['Kick the ball away.','grab'],['Shout until he gives up.','loud']]}];
const HEAD=['Share the strawberries fairly. Tap a plate to give it one, or drag one on. Tap a strawberry on a plate to put it back.',
 'One scooter. Drag the end of each bar so the turns are fair.','Who needs it? Drag the thing to the child who needs it, or tap the child.',
 'Fair or not fair? Drag the card into a box, or tap a box.','Something is not fair. What is the best thing to do? Tap it.'];
const SAY=['A bowl of strawberries, a plate for each child, and a jar for spare ones.','Bars that show how long each child rides the scooter, with a handle at the end of each bar.',
 'Three children, one of them hurt or stuck, and a thing they might need.','A card that says what happened, and two boxes: Fair and Not fair.','A problem and three things you could do, each one can be tapped.'];
const DONE=['Equal shares are fair. A spare one goes in the jar, not to one person.','One scooter: take turns of the same time, and take turns to go first.',
 'Give a needed thing to the one who needs it. That is fair, even if it is not the same.','Fair can be the same each, turns each, or what each one needs.',
 'Say it calmly and ask for a fix. If that does not work, ask a grown-up.'];
/* challenge: picture (children and a word), question, right answer, wrong options [text, slip tag] */
const QS=[{w:['Ava','Ben'],t:'6 grapes',q:'Ava and Ben share 6 grapes. What is fair?',a:'3 each',o:[['4 for Ava, 2 for Ben','more'],['Ava gets them all: she saw them first','first']]},
 {w:['Ava','Ben','Kai'],t:'4 stickers',q:'3 children share 4 stickers. Each gets 1. What is fair with the last one?',a:'Put it aside or take turns with it',o:[['Give it to the one who asked first','first'],['Give it to the oldest','more']]},
 {w:['Mia','Zak'],t:'plaster',q:'Mia grazed her hand. Zak is fine. Who gets a plaster?',a:'Mia',o:[['Both: it must be the same','same'],['Zak, because he asked','first']]},
 {w:['Kai','Ben','Ava'],t:'scooter',q:'Kai has had the scooter all morning. What is fair?',a:'Ben and Ava get turns of the same time',o:[['Kai keeps it: he had it first','first'],['Ava gets it all afternoon','more']]},
 {w:['Zak','Mia'],t:'step',q:'Zak cannot reach the tap. Mia can. Is it fair that only Zak gets the step?',a:'Yes: Zak is the one who needs it',o:[['No: Mia must get one too','same'],['No: nobody should get one','none']]},
 {w:['Ben','Kai'],t:'ball',q:'Ben will not share the ball. What should Kai do first?',a:"Say: That's not fair. Can we take turns?",o:[['Grab the ball','grab'],['Shout at Ben','loud']]},
 {w:['Ava','Ben','Kai'],t:'water',q:'Everyone ran a race and is thirsty. Who gets water?',a:'Everyone: they all need it',o:[['Only the one who ran fastest','more'],['Only the one who asked first','first']]},
 {w:['Mia','Zak'],t:'swing',q:'Mia asked Zak nicely for a turn, but he still says no. What next?',a:'Ask a grown-up to help',o:[['Push Zak off','grab'],['Give up and cry','quiet']]}];
return {TONE,FONT,KIDS,SHARE,TURNS,NEED,SORT,SAYIT,HEAD,SAY,DONE,QS}})();
