/* Data and pictures for flaganalog (Finding the same link: bird and nest, dog and kennel; Learning to Learn, ages 4-5).
   Picture analogies, A is to B as C is to D: say the link between two pictures as a sentence; pick the picture with
   the same link for a new thing, not one that only goes with it (a bone) or looks like it (another dog); test each
   choice with the link sentence; and make new pairs with one link. Sources: Goswami and Brown (1990) Cognition 36:
   207-226 (bird : nest :: dog : doghouse, analogy chosen over the thematic bone); Goswami and Brown (1989) Cognition 35:
   69-95 (chocolate : melted chocolate :: snowman : melted snowman); Rattermann and Gentner (1998) and Richland,
   Morrison and Holyoak (2006) (look-alike lures, the relational shift); DfE Development Matters (2021). */
const ANALOGKIT=(()=>{
const HUE={ink:['#111827','#f8fafc'],mute:['#374151','#cbd5e1'],bg:['#fff7ed','#0f172a'],card:['#ffffff','#1e293b'],line:['#6b7280','#94a3b8'],
 link:['#6d28d9','#c4b5fd'],linkbg:['#ede9fe','#2e1065'],yes:['#166534','#86efac'],yesbg:['#dcfce7','#14532d'],no:['#b91c1c','#fca5a5'],nobg:['#fee2e2','#450a0a'],
 oops:['#b45309','#fcd34d'],q:['#1d4ed8','#93c5fd'],qbg:['#dbeafe','#1e3a8a'],brown:['#92400e','#d6a46b'],blue:['#2563eb','#60a5fa'],wood:['#b45309','#f59e0b']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* pictures: [emoji or drawn, word]. Drawn ones have no emoji everywhere */
const PIC={bird:['🐦','bird'],nest:['@nest','nest'],dog:['🐶','dog'],kennel:['@kennel','kennel'],bone:['🦴','bone'],dog2:['🐕','another dog'],cat:['🐱','cat'],
 rabbit:['🐰','rabbit'],carrot:['🥕','carrot'],monkey:['🐒','monkey'],banana:['🍌','banana'],tree:['🌳','tree'],monkey2:['🐒','another monkey'],
 glove:['🧤','glove'],hand:['✋','hand'],sock:['🧦','sock'],foot:['🦶','foot'],shoe:['👟','shoe'],sock2:['🧦','another sock'],
 ice:['🧊','ice'],water:['💧','water'],snowman:['⛄','snowman'],puddle:['@puddle','puddle'],snow2:['⛄','another snowman'],scarf:['🧣','scarf'],sun:['☀️','sun'],
 choc:['🍫','chocolate'],mchoc:['@mchoc','runny chocolate'],choc2:['🍫','more chocolate'],cookie:['🍪','biscuit'],
 fish:['🐟','fish'],pond:['@pond','pond'],bug:['🐛','bug'],fish2:['🐠','another fish'],boat:['⛵','boat'],
 cat2:['🐈','another cat'],wool:['🧶','wool'],spider:['🕷️','spider'],web:['🕸️','web']};
/* step 0: name the link. [A, B, right link, two wrong links] */
/* words with no 'a' in front */
const MASS=['ice','water','wool','choc','mchoc','choc2'];
const NAME=[['bird','nest','lives in',['eats','goes on']],['rabbit','carrot','eats',['lives in','melts into']],['glove','hand','goes on',['eats','lives in']],['ice','water','melts into',['goes on','eats']]];
/* steps 1 and 2: same link, new pair. [A, B, link, C, options [picture, tag]]; tag ok is right */
const PAIR=[['bird','nest','lives in','dog',[['kennel','ok'],['bone','goes'],['dog2','looks'],['cat','other']]],
 ['rabbit','carrot','eats','monkey',[['banana','ok'],['tree','goes'],['monkey2','looks'],['carrot','copy']]],
 ['glove','hand','goes on','sock',[['foot','ok'],['shoe','goes'],['sock2','looks'],['hand','copy']]]];
const TRAP=[['ice','water','melts into','snowman',[['puddle','ok'],['snow2','looks'],['scarf','goes'],['sun','other']]],
 ['snowman','puddle','melts into','choc',[['mchoc','ok'],['choc2','looks'],['cookie','goes'],['puddle','copy']]]];
/* step 3: say it and test every card. [A, B, link, C, options [picture, yes?]] */
const TEST=[['bird','nest','lives in','fish',[['pond',1],['bug',0],['fish2',0],['boat',0]]],['rabbit','carrot','eats','cat',[['fish',1],['wool',0],['cat2',0],['carrot',0]]]];
/* step 4: make 3 'lives in' pairs from these cards */
const MAKE={cards:['bird','web','dog','bone','spider','nest','bug','kennel'],pairs:[['bird','nest'],['dog','kennel'],['spider','web']],eats:[['dog','bone'],['bird','bug']]};
const HEAD=['What is the link? Tap the words that fit.','Same link, new pair. Drag a picture to the ? box, or tap it.','Looks the same? Careful! Drag or tap the picture with the same link.',
 'Say it to test it. Tap every card to hear the sentence.','Make your own: tap an animal, then where it lives.'];
const SAY=['Two pictures with an arrow between them, and three link words to choose from.','A pair of pictures with their link, a new picture with a question mark, and four pictures to choose from.',
 'A pair that melts, a new thing with a question mark, and four pictures, one that looks just like it.','A link sentence, a new picture, and four cards to test one by one.','Eight picture cards: animals, homes and food.'];
const DONE=['A bird lives in a nest. A rabbit eats a carrot. A glove goes on a hand. Ice melts into water.','Same link: a dog lives in a kennel, a monkey eats a banana, a sock goes on a foot.',
 'Ice melts into water, so a snowman melts into a puddle. Looking the same is not the link.','You tested every card. Only one made a true sentence each time.','Bird and nest, dog and kennel, spider and web: same link, lives in.'];
/* challenge: question, right answer, wrong options [text, slip tag], pictures to draw */
const QS=[{q:'Bird and nest. Dog and ...?',a:'kennel',o:[['bone','goes'],['another dog','looks']],d:['bird','nest','dog']},
 {q:'Ice melts into water. A snowman melts into ...?',a:'a puddle',o:[['another snowman','looks'],['a scarf','goes']],d:['ice','water','snowman']},
 {q:'A rabbit eats a carrot. A monkey eats ...?',a:'a banana',o:[['a carrot','copy'],['a tree','goes']],d:['rabbit','carrot','monkey']},
 {q:'A glove goes on a hand. A sock goes on ...?',a:'a foot',o:[['a shoe','goes'],['a hand','copy']],d:['glove','hand','sock']},
 {q:'How can you check a choice?',a:'Say the link sentence with it',o:[['Pick the one that looks the same','looks'],['Pick the first one','first']],d:['fish','pond']},
 {q:'A spider lives in a web. A bird lives in ...?',a:'a nest',o:[['a bug','goes'],['another bird','looks']],d:['spider','web','bird']},
 {q:'Is \u2018a dog lives in a bone\u2019 a true sentence?',a:'No',o:[['Yes','goes'],['Only on Sundays','silly']],d:['dog','bone']},
 {q:'A cat eats a fish. A rabbit eats ...?',a:'a carrot',o:[['another rabbit','looks'],['some wool','goes']],d:['cat','fish','rabbit']}];
/* ---------- drawn pictures ---------- */
function drawn(k,key,x,y,s,dark){k.save();const st=dark?'#e5e7eb':'#111827';k.lineWidth=Math.max(2,s*.04);
 if(key==='@nest'){k.fillStyle='#a16207';k.beginPath();k.ellipse(x,y+s*.08,s*.42,s*.2,0,0,7);k.fill();k.strokeStyle='#713f12';for(let i=-3;i<=3;i++){k.beginPath();k.moveTo(x-s*.4,y+s*.02+i*2);k.quadraticCurveTo(x,y+s*.25,x+s*.4,y+s*.02-i*2);k.stroke()}
  k.fillStyle='#bfdbfe';[-.12,.12].forEach(d=>{k.beginPath();k.ellipse(x+d*s,y-s*.06,s*.09,s*.12,0,0,7);k.fill()})}
 if(key==='@kennel'){k.fillStyle='#b45309';k.beginPath();k.moveTo(x-s*.38,y+s*.32);k.lineTo(x-s*.38,y-s*.06);k.lineTo(x,y-s*.38);k.lineTo(x+s*.38,y-s*.06);k.lineTo(x+s*.38,y+s*.32);k.closePath();k.fill();
  k.fillStyle='#7f1d1d';k.beginPath();k.moveTo(x-s*.46,y-s*.02);k.lineTo(x,y-s*.44);k.lineTo(x+s*.46,y-s*.02);k.lineTo(x+s*.38,y-s*.02);k.lineTo(x,y-s*.34);k.lineTo(x-s*.38,y-s*.02);k.closePath();k.fill();
  k.fillStyle='#1f2937';k.beginPath();k.moveTo(x-s*.15,y+s*.32);k.lineTo(x-s*.15,y+s*.08);k.arc(x,y+s*.08,s*.15,Math.PI,0);k.lineTo(x+s*.15,y+s*.32);k.closePath();k.fill()}
 if(key==='@puddle'||key==='@pond'||key==='@mchoc'){const col=key==='@mchoc'?'#78350f':'#60a5fa';k.fillStyle=col;k.beginPath();k.ellipse(x,y+s*.12,s*.44,s*.18,0,0,7);k.fill();
  if(key==='@puddle'){k.fillStyle='#f97316';k.beginPath();k.moveTo(x-s*.05,y+s*.04);k.lineTo(x+s*.22,y+s*.1);k.lineTo(x-s*.05,y+s*.16);k.closePath();k.fill();k.fillStyle='#111827';[-.22,-.14].forEach(d=>{k.beginPath();k.arc(x+d*s,y+s*.1,s*.035,0,7);k.fill()})}
  if(key==='@pond'){k.strokeStyle='#15803d';k.lineWidth=Math.max(2,s*.05);[-.36,-.3,.32].forEach((d,i)=>{k.beginPath();k.moveTo(x+d*s,y+s*.12);k.lineTo(x+d*s+(i-1)*s*.04,y-s*.2);k.stroke()})}
  if(key==='@mchoc'){k.fillStyle='#451a03';k.fillRect(x-s*.12,y-s*.18,s*.24,s*.12)}}
 k.strokeStyle=st;k.restore()}
function pic(k,key,x,y,s,dark){const p=PIC[key];if(!p)return;if(p[0][0]==='@')return drawn(k,p[0],x,y,s,dark);k.save();k.font=`${Math.round(s*.62)}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;k.textAlign='center';k.textBaseline='middle';k.fillText(p[0],x,y+s*.03);k.restore()}
return {MASS,HUE,FONT,PIC,NAME,PAIR,TRAP,TEST,MAKE,HEAD,SAY,DONE,QS,pic}})();
