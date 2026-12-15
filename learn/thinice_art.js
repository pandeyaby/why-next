/* Data for flagthinice (Frozen ponds and lakes: stay off the ice; Personal & Social, ages 8-9).
   Sources: RLSS UK 'Water safety near frozen water' (updated Nov 2026) and its winter water safety leaflets: never
   go onto the ice; ice is thin around drainpipes, trees and plants, platforms and the edges of banks; keep dogs on a
   lead and do not throw sticks or toys onto the ice; never go onto the ice to rescue a dog, call it to a place where
   it can climb out (in nearly all cases dogs get out); if someone falls through, shout for help and call 999, do not
   go onto the ice, tell them to keep still, reach from the bank lying down or slide them something that floats such
   as a football or a plastic bottle. London Fire Brigade 'Winter water safety'. Canadian Red Cross ice guidance: at
   least 15 cm of clear, solid ice for one person walking. Ice thicknesses below are a picture of the pattern, not
   measurements of a real pond. */
const ICEKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 bank:['#bbf7d0','#14532d'],ice:['#e0f2fe','#a9bdd3'],iceln:['#60a5fa','#bfdbfe'],water:['#1d4ed8','#0b2545'],bar:['#3b82f6','#93c5fd'],snow:['#ffffff','#e2e8f0'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],sel:['#7c3aed','#c4b5fd'],need:['#b45309','#fcd34d']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif',NEED=15;
/* scene 0: [key, place, cm of ice (a picture of the pattern), x and y on the pond (0-1), why] */
const SPOTS=[['mid','Middle',6,.5,.55,'The middle froze first, but 6 cm is still far too thin to hold you.'],
 ['reeds','By the reeds',2,.18,.62,'Reeds and plants stop the ice growing thick around them.'],
 ['pipe','By the pipe',1,.86,.5,'Water running in from a pipe keeps the ice thin.'],
 ['tree','Under the tree',3,.42,.22,'Ice is thin around trees and branches.'],
 ['edge','By the bank',2,.62,.86,'Ice is always thin at the edge of the bank.'],
 ['snow','Under the snow',3,.72,.3,'Snow on top hides cracks, and it keeps the ice from growing thick.']];
/* scene 1: [what someone does, do it? (1 yes, 0 no), why] */
const SORT=[['Keep the dog on a lead near the pond',1,'A dog on a lead cannot run onto the ice.'],
 ['Throw a stick onto the ice for the dog',0,'Never throw sticks or toys onto the ice. The dog will run out after them.'],
 ['Walk on the path, back from the edge',1,'Banks are slippery in winter. The path keeps you back from the edge.'],
 ['Slide on the ice, just near the edge',0,'The edge is where the ice is thinnest. Never go on it, even a little way.'],
 ['Stay close to your grown-up',1,'Stay where your grown-up can reach you, near water and ice.'],
 ['Stamp on the ice to test it',0,'You cannot test ice by stamping or by looking. It can crack at any time.']];
/* scene 2: rounds; [what happens, [[card, right?, what happens next]]] */
const BALL=[['Your ball rolls onto the ice, 3 steps from the bank.',[['Leave it and tell a grown-up',1,'Good. A ball can be got back later. You cannot.'],
  ['Walk out, it is only 3 steps',0,'The ice by the bank is the thinnest of all. Three steps is enough to fall in.'],
  ['Test it with one foot first',0,'Ice can hold one foot, then crack when your whole weight is on it.']]],
 ['Your friend says: "Let\'s slide on it. It\'s thick!"',[['Say no, and stay on the path',1,'Good. Saying no keeps you both safe. Tell a grown-up if your friend goes on.'],
  ['Slide just once, quickly',0,'Ice can crack on the first slide. There is no safe quick go.'],
  ['Let your friend go first',0,'Then your friend could fall in. Say no, and tell a grown-up.']]],
 ['Someone walked on the ice yesterday and it held them.',[['Still stay off it',1,'Yes. Ice changes every day, and it is thin in other places.'],
  ['Walk where they walked',0,'Ice that held yesterday can crack today, as the weather changes.'],
  ['Walk on it if you are lighter than them',0,'No one can tell by looking how much ice can hold. Stay off.']]]];
/* scenes 3 and 4: [card, right?, what happens] */
const DOG=[['Stay off the ice',1,'You stay on the bank. Never follow a dog onto the ice.'],
 ['Shout for a grown-up',1,'A grown-up is coming to help.'],
 ['Call the dog to the low bank',1,'You move to the low bank and call. The dog swims to you and climbs out.'],
 ['Run out and grab the dog',0,'The ice broke under the dog. It will break under you too. Dogs nearly always get out.'],
 ['Throw a stick for it to fetch',0,'A stick on the ice makes the dog go further out. Call it to the bank.']];
const SAVE=[['Shout for help and call 999',1,'Help is on the way. Say where you are: the pond in the park.'],
 ['Tell Sam: keep still and hold on',1,'Keeping still helps Sam stay warm and hold on to the ice.'],
 ['Slide Sam a football',1,'A football floats. Sam holds it to stay up until help comes.'],
 ['Walk out and pull Sam out',0,'The ice broke under Sam. It will break under you. Then two people are in the water.'],
 ['Jump in to help',0,'Icy water takes your breath away. You could not swim in it.']];
const HEAD=['Tap each spot on the pond to see how thick the ice is.','Do it or don\'t? Tap a card, or drag it to the child.','What do you do? Tap a card, or drag it to the child.',
 'The dog fell through the ice! Pick the 3 right things to do.','Sam fell through the ice! Pick the 3 right things to do.'];
const TELL=['A frozen pond with 6 spots to test: middle, reeds, pipe, tree, bank and snow.','A winter walk by a frozen pond. 6 cards to sort: do it, or don\'t.',
 'Your ball is on the ice. 3 cards.','The dog is in a hole in the ice. 5 cards.','Sam is in a hole in the ice, holding the edge. 5 cards.'];
const WON=['Every spot was too thin, and you cannot see the thin spots from the top. Never go on the ice.','Keep back from the edge, keep dogs on a lead, and never throw things or go onto the ice.',
 'Leave it, say no, stay off. Ice that held once can still crack.','Stay off, shout for a grown-up and call the dog to a low bank. Dogs nearly always get out.',
 'Stay off, shout and call 999, tell them to keep still and slide them something that floats.'];
/* challenge: answer, wrong options [text, slip tag], picture */
const QS=[{q:'Which pond ice is safe to walk on?',a:'None: stay off all pond ice',o:[['Ice that looks white and thick','looks'],['Ice near the edge','edge']],show:'pond'},
 {q:'Where is the ice thinnest?',a:'By reeds, trees, pipes and the bank',o:[['In the middle only','middle'],['It is the same all over','same']],show:'pond'},
 {q:'Your ball rolls onto the ice. What do you do?',a:'Leave it and tell a grown-up',o:[['Walk out quickly to get it','fetch'],['Test the ice with one foot','foot']],show:'ball'},
 {q:'Your dog falls through the ice. What do you do?',a:'Stay off and call it to the bank',o:[['Run out and grab it','followdog'],['Throw a stick to it','stick']],show:'dog'},
 {q:'Someone falls through the ice. What do you do first?',a:'Shout for help and call 999',o:[['Walk out and pull them','pull'],['Jump in to help','jump']],show:'sam'},
 {q:'What could you slide to someone in the water?',a:'A football',o:[['A stone','sinks'],['Nothing: go home, get help later','later']],show:'sam'},
 {q:'The ice held someone yesterday. Is it safe today?',a:'No: stay off',o:[['Yes, it held yesterday','yesterday'],['Yes, if you are lighter','lighter']],show:'pond'},
 {q:'How thick must ice be to hold one person?',a:'At least 15 cm',o:[['About 2 cm','thin'],['Any ice that does not crack','nocrack']],show:'pond'}];
return {HUE,FONT,NEED,SPOTS,SORT,BALL,DOG,SAVE,HEAD,TELL,WON,QS}})();
