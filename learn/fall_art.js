/* Data for flagfall (Let go and it falls down; Science, Forces & Motion, ages 3-4).
   A thing you let go of falls down to the ground (the Earth pulls it: gravity). It stays up only while something holds
   it up, and falls when that support is taken away. A ball dropped into a bendy tube comes out at the end of the tube,
   not straight below (2 to 4-year-olds often look straight below: the 'gravity bias', Hood 1995, Cognitive Development
   10: 577-598). A big and a small ball let go together land together (from a child's height air makes no difference
   you can see for dense things; Driver et al. 1994 record the idea that heavy things fall faster). Flat, light things
   (paper, a feather, a tissue) float down slowly because the air pushes on them; the same paper scrunched into a ball
   drops fast. Sources: DfE Development Matters 2021 (3 and 4-year-olds: explore and talk about forces they can feel);
   Hood, Carey and Prasada 2000, Child Development 71(6): 1540-1554 (support). */
const FALLKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],ground:['#a16207','#ca8a04'],grass:['#15803d','#4ade80'],
 wood:['#92400e','#d97706'],metal:['#475569','#cbd5e1'],skin:['#d6a77a','#e0b48a'],red:['#dc2626','#f87171'],blue:['#1d4ed8','#60a5fa'],
 tube:['#7c3aed','#c4b5fd'],glow:['#f59e0b','#fbbf24'],paper:['#e5e7eb','#f8fafc'],green:['#16a34a','#4ade80'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: what holds each thing up, the button words, and what we say when it falls */
const HOLD=[{k:'table',thing:'cup',btn:'Take the table away',said:'No table, so the cup falls down. Bump!',tap:'The table holds the cup up. Take the table away.'},
 {k:'hook',thing:'coat',btn:'Take the hook off',said:'No hook, so the coat falls down to the floor.',tap:'The hook holds the coat up. Take the hook off.'},
 {k:'hand',thing:'ball',btn:'Open the hand',said:'The hand let go, so the ball falls down. Bounce!',tap:'The hand holds the ball up. Open the hand.'},
 {k:'string',thing:'apple',btn:'Cut the string',said:'No string, so the apple falls down to the grass.',tap:'The string holds the apple up. Cut the string.'}];
/* scene 1: tubes. top = where the ball goes in, end = the cup at the end of the tube (0 left, 1 middle, 2 right) */
const TUBES=[{top:1,end:1,bend:[]},{top:0,end:2,bend:[[.2,.45],[.8,.6]]},{top:2,end:0,bend:[[.85,.4],[.5,.5],[.15,.7]]}];
const CUPS=['left','middle','right'];
/* scene 2: let go together. [left thing, right thing, left size, right size, left colour, right colour] */
const PAIRS=[{a:'big ball',b:'small ball',ra:1,rb:.45,ca:'red',cb:'blue',ka:'ball',kb:'ball'},
 {a:'brick',b:'toy block',ra:1,rb:.55,ca:'red',cb:'green',ka:'box',kb:'box'},
 {a:'apple',b:'grape',ra:.8,rb:.35,ca:'red',cb:'tube',ka:'apple',kb:'ball'}];
/* scene 3: one floats, one drops. fast: 0 left lands first, 2 right lands first; scrunch: the right paper must be scrunched first */
const FLOATY=[{a:'flat paper',b:'paper ball',ka:'sheet',kb:'sheet',fast:2,scrunch:1},
 {a:'feather',b:'ball',ka:'feather',kb:'ball',fast:2},
 {a:'toy car',b:'tissue',ka:'car',kb:'sheet',fast:0}];
/* scene 4: [card, 0 falls down, 1 held up] */
const SORT=[['A ball you let go of',0],['A cup on a table',1],['A coat on a hook',1],['A spoon pushed off the table',0],
 ['A leaf that comes off a tree',0],['A picture on a string',1],['A toy dropped from the top of the slide',0],['A book on a shelf',1]];
const HEAD=['What holds each thing up? Take it away and see. Tap or drag the table, hook, hand or string.',
 'Where will the ball come out? Tap a cup. Then watch the ball.',
 'Drag the hand up, then let go. Or tap Let go. Then tap which one landed first.',
 'Let go of both. Which one lands first? Some things float down slowly.',
 'Does it fall down, or is it held up? Drag the card into a box, or tap a box.'];
const SAY=['Four pictures: a cup on a table, a coat on a hook, a ball in a hand and an apple on a string. Each one is held up.',
 'A tube starts at the top and goes down to one of three cups: left, middle and right.',
 'A hand holds two things up high, side by side. The ground is at the bottom.',
 'A hand holds two things up high. One of them is light and flat.',
 'A card that says what a thing is doing, and two boxes: Falls down and Held up.'];
const DONE=['Take away what holds it up and it falls down. Down, never up.',
 'The ball falls down, but the tube takes it to the end of the tube.',
 'Big or small, heavy or light: let go together and they land together.',
 'Flat, light things float down slowly. Air pushes on them. A scrunched ball drops fast.',
 'Things fall down when you let go. A table, a hook, a string or a shelf holds things up.'];
/* challenge: picture, question, right answer, wrong options [text, slip tag] */
const QS=[{pic:'hand',q:'Mia lets go of her ball. Where does it go?',a:'Down to the ground',o:[['Up to the sky','up'],['It stays in the air','stays']]},
 {pic:'tube',q:'The ball goes in at the top. The tube bends to the right. Where does the ball come out?',a:'At the end of the tube, on the right',o:[['Straight under the top','below'],['On the left','left']]},
 {pic:'pair',q:'A big ball and a small ball are let go together. Which lands first?',a:'They land together',o:[['The big ball','heavy'],['The small ball','light']]},
 {pic:'feather',q:'A feather and a ball are let go together. Which lands first?',a:'The ball',o:[['The feather','feather'],['They land together','together']]},
 {pic:'hook',q:'The hook holds the coat up. We take the hook off. What happens?',a:'The coat falls down',o:[['The coat stays up','stays'],['The coat goes up','up']]},
 {pic:'sheet',q:'A flat paper floats down slowly. How can you make it fall fast?',a:'Scrunch it into a ball',o:[['Make it flat and wide','flat'],['Hold it up higher','higher']]},
 {pic:'table',q:'Why does the cup not fall down?',a:'The table holds it up',o:[['Cups never fall','never'],['It is too small to fall','small']]},
 {pic:'slide',q:'Sam drops a toy from the top of the slide. Where does it go?',a:'Down to the ground',o:[['It floats like a feather','floatall'],['It goes up','up']]}];
/* challenge feedback for the other slips (the lab names the tube, heavy and feather slips itself) */
const WHY={up:'Things never fall up. The Earth pulls everything down to the ground.',stays:'Nothing is holding it up now, so it cannot stay. It falls down.',
 left:'Follow the tube with your finger. It ends on the right.',light:'Small things do not fall faster either. They land together.',
 together:'Not together! Air pushes on the light feather, so it floats down slowly.',flat:'Flat and wide makes it float even more. Scrunch it into a ball and it drops fast.',
 higher:'Higher up, it still floats down slowly. Scrunch it into a ball to make it fast.',never:'Cups do fall when you knock them off. The table holds the cup up.',
 small:'Small things fall too, like a grape or a raindrop. The table holds the cup up.',floatall:'A toy is not flat and light like a feather. It drops fast, down to the ground.'};
const SORTED=['Falls down: a ball you let go of, a falling leaf, a pushed spoon, a dropped toy.','Held up: a table, a hook, a string or a shelf holds it.'];
/* what the tube and let-go scenes say */
const TUBESAY={below:'The ball falls down, but the tube carries it. Follow the tube with your finger to its end.',other:'Follow the tube from the top all the way to its end.',
 next:'In the cup! Here is a new tube. Where will the ball come out?',last:'In the cup! The ball goes where the tube goes.',first:'First let go: drag the hand up and let go, or tap Let go.'};
/* a coat with sleeves, as x, y pairs in units of its size */
const COAT=[-.4,-1,0,-.6,.4,-1,1.1,-.3,.85,.05,.6,-.35,.7,1,-.7,1,-.6,-.35,-.85,.05,-1.1,-.3];
return {TONE,FONT,HOLD,TUBES,CUPS,PAIRS,FLOATY,SORT,HEAD,SAY,DONE,QS,WHY,SORTED,TUBESAY,COAT}})();
