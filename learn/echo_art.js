/* Data for flagecho (Echoes: sound bouncing back; Science, Waves, Light & Sound, ages 5-7).
   An echo is a sound that bounces off a big hard surface and comes back to the ears a moment later. Sound travels
   about 343 m every second in air at 20 C, and the ear hears two sounds as separate only when they are about a tenth
   of a second apart, so a separate echo needs the surface about 17 m away or more (there and back is 34 m). A wall
   5 m away sends the sound back in about 0.03 s, which blends with the clap; a wall 40 m away gives a gap of about a
   quarter of a second; a cliff 170 m away gives about 1 second. Hard, smooth surfaces (stone, brick, tiles, glass)
   reflect most of the sound; soft, porous things (curtains, cushions, carpet, coats, fresh snow) absorb most of it.
   Bats and dolphins find food and their way by echolocation. Children's ideas: Watt and Russell (1990) SPACE Research
   Report: Sound, Liverpool University Press; Eshach and Schwartz (2006) IJSE 28(7): 733-764 (sound as a thing that
   is made, not a travelling disturbance). The lab slows the sound down so it can be seen; real sound is far faster. */
const ECHOKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],sky:['#e0f2fe','#0c4a6e'],grass:['#4d7c0f','#65a30d'],
 ground:['#a16207','#713f12'],ring:['#7c3aed','#c4b5fd'],back:['#c2410c','#fdba74'],stone:['#78716c','#a8a29e'],brick:['#b45309','#d97706'],
 glass:['#0e7490','#67e8f9'],curtain:['#be185d','#f9a8d4'],snow:['#e2e8f0','#f8fafc'],skin:['#f5c7a1','#e7b48f'],shirt:['#2563eb','#60a5fa'],
 pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],night:['#1e1b4b','#020617'],bat:['#334155','#94a3b8'],moth:['#a16207','#fde68a']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: where the wall can stand. m = metres away, ms = how long the slowed-down sound takes to go and come back */
const SPOTS=[{k:'near',x:.34,m:5,ms:380,btn:'Wall close',said:'The wall is 5 metres away. The echo comes back so fast that it mixes into your clap. You hear one clap, not two.'},
 {k:'mid',x:.62,m:40,ms:650,btn:'Wall further',said:'The wall is 40 metres away. Clap ... a short wait ... clap! You hear the echo.'},
 {k:'far',x:.9,m:170,ms:1000,btn:'Wall far away',said:'The cliff is 170 metres away. Clap ... wait about 1 second ... clap! The further the wall, the longer the wait.'}];
/* scene 2: what the wall is made of */
const WALLS=[{k:'brick',name:'brick wall',btn:'Brick wall',hard:true,said:'Brick is hard and smooth. The sound bounces back: echo!'},
 {k:'curtain',name:'thick curtains',btn:'Thick curtains',hard:false,said:'Curtains are soft. They soak the sound up. No echo.'},
 {k:'glass',name:'glass window',btn:'Glass window',hard:true,said:'Glass is hard and smooth. The sound bounces back: echo!'},
 {k:'snow',name:'bank of snow',btn:'Snow bank',hard:false,said:'Fresh snow is soft and full of air. It soaks the sound up. No echo.'}];
/* scene 3: will you hear an echo here? [place, echo?, why] */
const PLACES=[['A long tunnel',1,'The hard tunnel walls bounce your sound back.'],
 ['A bedroom with curtains and a rug',0,'Soft curtains and a rug soak the sound up, and the walls are close.'],
 ['Under a big stone bridge',1,'Hard stone bounces the sound back to you.'],
 ['A wide, empty field',0,'There is no wall for the sound to bounce off. It just goes on.'],
 ['An empty sports hall',1,'Big, hard, bare walls bounce the sound back.'],
 ['A snowy garden',0,'Fresh snow is soft. It soaks the sound up.'],
 ['A swimming pool',1,'Hard tiles and water bounce the sound back.'],
 ['A room full of cushions',0,'Soft cushions soak the sound up.']];
/* scene 4: where the moth is: 0 left, 1 right */
const MOTHS=[1,0,1];
const HEAD=['Clap and listen. Where does the sound go?','Drag the wall. Clap each time.','Change the wall. Clap each time.','Echo or no echo? Sort the places.','The bat squeaks. Where is the moth?'];
const DONE=['Your clap went out, hit the cliff and bounced back. That is an echo.','Far wall: long wait. Close wall: no separate echo.','Hard things bounce sound back. Soft things soak it up.','Echoes need a big, hard surface.','The echo told the bat where the moth was.'];
const SAY=['A child stands in a field, facing a big cliff. Tap Clap and watch the sound go out and come back.',
 'Move the wall close, further and far away. Clap each time and listen for the echo.',
 'Pick what the wall is made of, then the child claps. Does the sound bounce back?',
 'Put each place in Echo or No echo. Drag the card, or tap a box.',
 'It is dark. The bat squeaks and listens. Tap Squeak, then say which side the echo came from.'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'You shout "Hello!" in a tunnel. Then you hear "Hello!" again. What is it?',a:'My own shout bouncing back',o:[['Someone hiding is copying me','copy'],['The wall makes a new, louder shout','louder']]},
 {q:'Where will you hear an echo?',a:'By a big stone cliff',o:[['In a room full of cushions','soft'],['In a wide field with nothing near','open']]},
 {q:'Which wall makes you wait longest for the echo?',a:'A wall far away',o:[['A wall close by','near'],['They all take the same time','same']]},
 {q:'Why is there no echo in a snowy field?',a:'Soft snow soaks the sound up',o:[['Sound is too cold to move','cold'],['Sound cannot go outside','open']]},
 {q:'You clap right next to a wall. Do you hear a separate echo?',a:'No: it comes back so fast it mixes in',o:[['Yes, after a long wait','near'],['Yes, and it is louder than my clap','louder']]},
 {q:'How does a bat find a moth in the dark?',a:'It squeaks and listens for the echo',o:[['It sees well in the dark','eyes'],['The moth calls out to the bat','copy']]}];
return{TONE,FONT,SPOTS,WALLS,PLACES,MOTHS,HEAD,DONE,SAY,QS}})();
