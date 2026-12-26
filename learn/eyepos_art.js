/* Data for flageyepos (Eyes at the front or the side? Hunters and the hunted; Science, ages 5-7).
   Sources: Heesy (2004), Anatomical Record 281A: 1104-1110 (the more forward the orbits face, the wider the region
   both eyes see); Heesy (2008), Brain, Behavior and Evolution 71(1): 54-67 (animal-eating mammals have more
   forward-facing orbits than non-predators); rabbit field of view nearly 360 degrees with about 10 to 35 degrees seen
   by both eyes and a blind spot in front of the nose and under the chin (Peiffer, Pohm-Thorsen and Corcoran 1994,
   The Biology of the Laboratory Rabbit; House Rabbit Society); people see about 180 to 200 degrees across, with about
   120 to 140 degrees seen by both eyes. The lab is a top-down model: each eye sees a 180-degree fan, and the eyes can
   sit from 15 degrees (front) to 80 degrees (side) from straight ahead. */
const EYKIT=(()=>{
const SHADE={ink:['#0f172a','#f1f5f9'],mute:['#334155','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],line:['#64748b','#94a3b8'],
 grass:['#ecfccb','#1a2e05'],lefty:['rgba(37,99,235,.22)','rgba(96,165,250,.28)'],righty:['rgba(234,88,12,.22)','rgba(251,146,60,.28)'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],no:['#b91c1c','#fca5a5'],hand:['#7c3aed','#c4b5fd'],fur:['#a8a29e','#d6d3d1'],ginger:['#ea580c','#fb923c'],
 bar:['#2563eb','#60a5fa'],bar2:['#9333ea','#c084fc']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const FAN=90,MINA=15,MAXA=80;
/* scene 0: foxes creeping up, [angle from straight ahead in degrees, distance as a share of the view radius] */
const FOXES=[[150,.78],[-130,.7]];
/* scene 1: toy mice in front of the cat */
const MICE=[[0,.72],[40,.62],[-55,.66]];
/* scene 3: [name, eyes 'side' or 'front', hunter or hunted, what it means] */
const FACES=[['Rabbit','side','hunted','Foxes, hawks and stoats hunt rabbits, so a rabbit watches all round.'],
 ['Cat','front','hunter','A cat hunts mice and birds, so it needs to judge how far to pounce.'],
 ['Horse','side','hunted','Wild horses are chased by wolves and big cats, so they watch all round while they eat grass.'],
 ['Fox','front','hunter','A fox pounces on mice in the grass, so it needs to judge how far.'],
 ['Mouse','side','hunted','Cats, owls and foxes hunt mice, so a mouse watches all round.'],
 ['Lion','front','hunter','A lion stalks zebras, so it needs to judge how far to run and leap.']];
const HEAD=['A fox is creeping up. Drag an eye round the head, or use the buttons, until the rabbit can see both foxes.',
 'Tap a mouse to pounce. The cat can only judge how far between the purple lines, where both eyes see.',
 'Drag the eyes all the way to the front, then all the way to the sides. Watch the two bars.',
 'Look at the face. Are the eyes on the sides or at the front? Drag it to a box, or tap a box.',
 'Drag the carrot round the rabbit. Find the two places it cannot see.'];
const SAY=['Top view of a rabbit head with two eyes near the front. Two foxes creep up from behind.',
 'Top view of a cat head. Three toy mice sit in front of it.','Top view of a head with two eyes and two bars: all-round view and both-eyes view.',
 'A rabbit face with eyes on the sides of its head.','Top view of a rabbit head and a carrot beside it.'];
const DONE=['Eyes on the sides see nearly all the way round, so a rabbit spots a fox from almost any side.',
 'Where both eyes see the same thing, the cat can judge how far to pounce. Hunters have eyes at the front.',
 'No animal gets both: more all-round view means less both-eyes view.','Hunted animals mostly have eyes on the sides. Hunters mostly have eyes at the front.',
 'Even side eyes miss a spot right under the nose and a strip behind. A rabbit smells and feels for food there.'];
/* challenge: answer, wrong options [text, slip tag], what to draw */
const QS=[{q:'A rabbit has eyes on the sides of its head. What does that help it do?',a:'See a fox coming from almost any side',o:[['Judge how far to jump','jumpside'],['See in the dark','dark']],d:'rabbit'},
 {q:'A cat has eyes at the front. What does that help it do?',a:'Judge how far to pounce',o:[['See all the way round','frontmore'],['Hide from hunters','hide']],d:'cat'},
 {q:'Which animal is most likely to be hunted?',a:'A deer, with eyes on the sides',o:[['A lion, with eyes at the front','swap'],['A fox, with eyes at the front','swap']],d:'rabbit'},
 {q:'Can an animal have an all-round view and a big both-eyes view?',a:'No: more of one means less of the other',o:[['Yes, if its eyes are big','both'],['Yes, if it runs fast','both']],d:'mid'},
 {q:'Where can a rabbit not see?',a:'Right under its nose',o:[['Off to its sides','sidebad'],['Nowhere: it sees everything','nose']],d:'rabbit'},
 {q:'People have eyes at the front. Do all front-eyed animals hunt?',a:'No: it is mostly, not always',o:[['Yes, always','always'],['Only hunters have front eyes','always']],d:'cat'},
 {q:'Cover one eye and touch two fingertips together. Why is it harder?',a:'One eye cannot judge how far so well',o:[['One eye sees fewer colours','colour'],['Your arm gets tired','tired']],d:'cat'},
 {q:'A horse eats grass, and wolves hunt horses. Where are its eyes?',a:'On the sides of its head',o:[['At the front','swap'],['On top of its head','top']],d:'rabbit'}];
return {SHADE,FONT,FAN,MINA,MAXA,FOXES,MICE,FACES,HEAD,SAY,DONE,QS}})();
