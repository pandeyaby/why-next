/* Data and pictures for flagsayno (Saying no in a sentence: not, don't and can't; English, ages 3-4).
   Spoken negation: not after is, are or am; don't before a doing word; can't for not able; not flips the meaning;
   the early forms 'No I want it' and 'I no like it'. Sources: Klima and Bellugi (1966), Syntactic regularities in the
   speech of children, in Lyons and Wales (eds), Psycholinguistic Papers, 183-208 (three stages: no outside the
   sentence, then no or not before the verb, then don't and can't with a subject); Bloom (1970), Language Development
   (nonexistence, rejection, denial); Cameron-Faulkner, Lieven and Theakston (2007), Journal of Child Language 34(2):
   251-282 (I don't and I can't learnt as chunks first); DfE Development Matters 2021 (3 and 4 year olds). */
const NEGKIT=(()=>{
const TONE={ink:['#111827','#f8fafc'],soft:['#374151','#cbd5e1'],bg:['#fffbeb','#111827'],card:['#ffffff','#1f2937'],edge:['#6b7280','#9ca3af'],
 neg:['#9f1239','#fda4af'],negbg:['#fff1f2','#4c0519'],ok:['#166534','#86efac'],okbg:['#dcfce7','#14532d'],warn:['#b45309','#fcd34d'],
 slot:['#1d4ed8','#93c5fd'],slotbg:['#eff6ff','#172554'],verb:['#7c3aed','#c4b5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* step 0: [scene, sentence, which picture fits (0 left, 1 right), [left variant, right variant], words for each picture] */
const PICK=[['dogbox','The dog is not in the box.',1,['in','out'],['the dog in the box','the dog next to the box']],
 ['catbed','The cat is on the bed.',0,['on','off'],['the cat on the bed','the cat on the floor']],
 ['catbed','The cat is not on the bed.',0,['off','on'],['the cat on the floor','the cat on the bed']],
 ['ball','The ball is not red.',1,['red','blue'],['a red ball','a blue ball']]];
/* step 1: [words, the right slot (not goes before word k), scene, variant] */
const SLOT=[[['The','cat','is','on','the','bed.'],3,'catbed','off'],[['We','are','at','home.'],2,'house','out'],
 [['I','am','tired.'],2,'kid','hop'],[['The','cup','is','full.'],3,'cup','empty']];
/* step 2: [sentence with _ , right word, choices, doing word, scene] */
const DONT=[['I _ like peas.',"don't",["don't",'no','not'],'like','peas'],['We _ run inside.',"don't",['no',"don't",'not'],'run','house'],
 ['I _ want a bath.',"don't",['not','no',"don't"],'want','bath'],['We _ eat sand.',"don't",["don't",'not','no'],'eat','sand']];
/* step 3: [scene, variant, sentence, right word, why] */
const CANT=[['jar','high','I _ reach the jar.',"can't",'The jar is too high for Ted, so he is not able to reach it.'],['jar','low','I _ reach the jar.','can','The jar is low down, so Ted is able to reach it.'],
 ['fish','','A fish _ fly.',"can't",'A fish swims, but it is not able to fly.'],['bird','','A bird _ fly.','can','A bird has wings, so it is able to fly.']];
/* step 4: teddy's little-child sentence, then three fixes [text, slip tag]; the first is right */
const TEDDY=[['No I want it.',[["I don't want it.",'ok'],['I want it.','flip'],['No want it.','front']]],
 ['I no like peas.',[["I don't like peas.",'ok'],['I not like peas.','notverb'],['I like peas.','flip']]],
 ['Me no can reach.',[["I can't reach.",'ok'],['I can reach.','flip'],['Me no reach.','front']]],
 ['Cat no is on the bed.',[['The cat is not on the bed.','ok'],['The cat not is on the bed.','order'],['The cat is on the bed.','flip']]]];
const HEAD=['Which picture fits? Listen for not. Tap a picture.','Where does not go? Drag not into a gap, or tap a gap.',
 "Before a doing word, say don't. Drag the word into the gap.","Can or can't? Look at the picture, then pick a word.",'Teddy says it like a baby. Tap the way a big child says it.'];
const SAY=['Two pictures side by side and a sentence under them. One picture fits the sentence.','A sentence with small gaps between the words, and a not card to put in one gap.',
 "A picture, a sentence with a gap and the doing word underlined, and three word cards: don't, no and not.","A picture of what someone can or cannot do, a sentence with a gap, and the words can and can't.",
 'A teddy says a sentence the way a very little child does. Three cards show other ways to say it.'];
const DONE=['Not turns a sentence round: the dog is not in the box means it is out.','Not goes after is, are or am: the cat is not on the bed.',
 "Don't goes before a doing word: I don't like peas, we don't run inside.","Can't means not able: I can't reach the jar. A fish can't fly.",
 "You fixed Teddy: I don't want it. I don't like peas. I can't reach. The cat is not on the bed."];
/* challenge: picture [scene, variant], question, right answer, wrong options [text, slip tag] */
const QS=[{p:['dogbox','out'],q:'Which one fits the picture?',a:'The dog is not in the box.',o:[['The dog is in the box.','flip'],['Not the dog is in the box.','front']]},
 {p:['peas',''],q:'I _ like peas.',a:"don't",o:[['no','noin'],['not','notverb']]},
 {p:['jar','high'],q:'The jar is up high. I _ reach it.',a:"can't",o:[['can','able'],["don't",'dontable']]},
 {p:['catbed','off'],q:'Which one is right?',a:'The cat is not on the bed.',o:[['The cat not is on the bed.','order'],['No the cat is on the bed.','front']]},
 {p:['bath',''],q:"Do you want a bath? Ted shakes his head.",a:"No, I don't.",o:[['No, I do.','mixed'],["Yes, I don't.",'mixed']]},
 {p:['house',''],q:'Which one is right?',a:"We don't run inside.",o:[['We no run inside.','noin'],['We not run inside.','notverb']]},
 {p:['kid','hop'],q:'Ted is jumping about. I am _ tired.',a:'not',o:[["don't",'dontis'],['no','noin']]},
 {p:['fish',''],q:'A fish _ fly.',a:"can't",o:[['can','able'],['not','notverb']]}];
/* ---------- pictures: each is drawn in a box centred on x, with its base at y and about s tall ---------- */
function art(k,kind,v,x,y,s,dark){k.save();k.lineWidth=Math.max(2,s*.025);k.strokeStyle=dark?'#e5e7eb':'#1f2937';k.lineJoin='round';
 const dog=(dx,dy,z)=>{k.fillStyle='#b45309';k.beginPath();k.ellipse(dx,dy,z*.32,z*.18,0,0,7);k.fill();k.beginPath();k.arc(dx+z*.3,dy-z*.16,z*.15,0,7);k.fill();
  k.fillStyle='#78350f';k.beginPath();k.ellipse(dx+z*.2,dy-z*.2,z*.06,z*.11,.5,0,7);k.fill();k.fillStyle='#111827';k.beginPath();k.arc(dx+z*.36,dy-z*.19,z*.025,0,7);k.fill()};
 const cat=(cx,cy,z)=>{k.fillStyle='#6b7280';k.beginPath();k.ellipse(cx,cy,z*.26,z*.15,0,0,7);k.fill();k.beginPath();k.arc(cx-z*.24,cy-z*.14,z*.13,0,7);k.fill();
  k.beginPath();k.moveTo(cx-z*.34,cy-z*.2);k.lineTo(cx-z*.32,cy-z*.36);k.lineTo(cx-z*.22,cy-z*.25);k.moveTo(cx-z*.2,cy-z*.24);k.lineTo(cx-z*.12,cy-z*.36);k.lineTo(cx-z*.12,cy-z*.2);k.fill();
  k.strokeStyle='#6b7280';k.beginPath();k.moveTo(cx+z*.24,cy-z*.04);k.quadraticCurveTo(cx+z*.42,cy-z*.06,cx+z*.4,cy-z*.3);k.stroke();k.strokeStyle=dark?'#e5e7eb':'#1f2937';
  k.fillStyle='#fde047';[-1,1].forEach(d=>{k.beginPath();k.arc(cx-z*.24+d*z*.05,cy-z*.15,z*.025,0,7);k.fill()})};
 const kid=(cx,cy,z,arm)=>{k.fillStyle='#c68642';k.beginPath();k.arc(cx,cy-z*.78,z*.12,0,7);k.fill();k.fillStyle='#2563eb';k.fillRect(cx-z*.1,cy-z*.66,z*.2,z*.32);
  k.fillStyle='#374151';k.fillRect(cx-z*.1,cy-z*.34,z*.08,z*.34);k.fillRect(cx+z*.02,cy-z*.34,z*.08,z*.34);k.strokeStyle='#c68642';k.lineWidth=z*.05;
  k.beginPath();k.moveTo(cx+z*.1,cy-z*.6);k.lineTo(cx+z*.1+(arm||[.15,-.1])[0]*z,cy-z*.6+(arm||[.15,-.1])[1]*z);k.stroke();k.beginPath();k.moveTo(cx-z*.1,cy-z*.6);k.lineTo(cx-z*.22,cy-z*.42);k.stroke()};
 if(kind==='dogbox'){const bw=s*.62,bh=s*.36,bx=x-bw/2-(v==='in'?0:s*.25),by=y-bh;if(v==='in'){dog(x,by+s*.02,s*1.15)}else dog(x+s*.2,y-s*.11,s*.8);
  k.fillStyle='#d97706';k.fillRect(bx,by,bw,bh);k.strokeRect(bx,by,bw,bh);k.beginPath();k.moveTo(bx,by);k.lineTo(bx-s*.08,by-s*.1);k.moveTo(bx+bw,by);k.lineTo(bx+bw+s*.08,by-s*.1);k.stroke()}
 if(kind==='catbed'){const bw=s*.8,bx=x-bw/2-(v==='off'?s*.15:0),by=y-s*.36;k.fillStyle='#93c5fd';k.fillRect(bx,by,bw,s*.18);k.strokeRect(bx,by,bw,s*.18);
  k.fillStyle='#e5e7eb';k.fillRect(bx+s*.04,by-s*.08,s*.2,s*.08);k.fillStyle='#78350f';k.fillRect(bx,by+s*.18,s*.05,s*.18);k.fillRect(bx+bw-s*.05,by+s*.18,s*.05,s*.18);
  if(v==='on')cat(x+s*.05,by-s*.1,s*.9);else cat(x+s*.36,y-s*.1,s*.8)}
 if(kind==='ball'){const g=k.createRadialGradient(x-s*.1,y-s*.4,s*.03,x,y-s*.3,s*.3);g.addColorStop(0,v==='red'?'#fca5a5':'#bfdbfe');g.addColorStop(1,v==='red'?'#dc2626':'#2563eb');
  k.fillStyle=g;k.beginPath();k.arc(x,y-s*.3,s*.28,0,7);k.fill();k.stroke()}
 if(kind==='house'){k.fillStyle='#fde68a';k.fillRect(x-s*.32,y-s*.48,s*.64,s*.48);k.strokeRect(x-s*.32,y-s*.48,s*.64,s*.48);k.fillStyle='#b91c1c';k.beginPath();k.moveTo(x-s*.4,y-s*.48);k.lineTo(x,y-s*.82);k.lineTo(x+s*.4,y-s*.48);k.closePath();k.fill();k.stroke();
  k.fillStyle='#78350f';k.fillRect(x-s*.08,y-s*.26,s*.16,s*.26);if(v==='out')kid(x+s*.5,y,s*.6)}
 if(kind==='kid'){kid(x,y-(v==='hop'?s*.12:0),s*.95,[.18,-.3]);if(v==='hop'){k.strokeStyle=dark?'#fcd34d':'#b45309';[-1,1].forEach(d=>{k.beginPath();k.moveTo(x+d*s*.28,y-s*.2);k.lineTo(x+d*s*.38,y-s*.3);k.stroke()})}}
 if(kind==='cup'){k.fillStyle='#e0f2fe';k.beginPath();k.moveTo(x-s*.22,y-s*.6);k.lineTo(x+s*.22,y-s*.6);k.lineTo(x+s*.17,y);k.lineTo(x-s*.17,y);k.closePath();k.fill();k.stroke();
  if(v!=='empty'){k.fillStyle='#f97316';k.fillRect(x-s*.19,y-s*.5,s*.38,s*.48)}}
 if(kind==='peas'){k.fillStyle='#f8fafc';k.beginPath();k.ellipse(x,y-s*.15,s*.4,s*.13,0,0,7);k.fill();k.stroke();k.fillStyle='#16a34a';
  for(let i=0;i<9;i++){k.beginPath();k.arc(x-s*.2+(i%5)*s*.1,y-s*.18-Math.floor(i/5)*s*.07,s*.04,0,7);k.fill()}}
 if(kind==='bath'){k.fillStyle='#f8fafc';k.beginPath();k.moveTo(x-s*.42,y-s*.4);k.lineTo(x+s*.42,y-s*.4);k.quadraticCurveTo(x+s*.4,y-s*.05,x,y-s*.05);k.quadraticCurveTo(x-s*.4,y-s*.05,x-s*.42,y-s*.4);k.fill();k.stroke();
  k.fillStyle='#93c5fd';[-.2,0,.2].forEach(d=>{k.beginPath();k.arc(x+d*s,y-s*.42,s*.06,0,7);k.fill()})}
 if(kind==='sand'){k.fillStyle='#fcd34d';k.beginPath();k.ellipse(x,y-s*.08,s*.42,s*.1,0,0,7);k.fill();k.fillStyle='#dc2626';k.beginPath();k.moveTo(x-s*.14,y-s*.5);k.lineTo(x+s*.14,y-s*.5);k.lineTo(x+s*.1,y-s*.14);k.lineTo(x-s*.1,y-s*.14);k.closePath();k.fill();k.stroke()}
 if(kind==='jar'){const top=v==='high'?y-s*.98:y-s*.42;k.fillStyle='#a16207';k.fillRect(x+s*.05,top+s*.18,s*.45,s*.05);k.fillStyle='#fef3c7';k.fillRect(x+s*.18,top,s*.18,s*.18);k.strokeRect(x+s*.18,top,s*.18,s*.18);
  k.fillStyle='#ea580c';k.fillRect(x+s*.17,top-s*.04,s*.2,s*.05);kid(x-s*.18,y,s*.7,v==='high'?[.12,-.32]:[.3,-.1]);
  if(v==='high'){k.setLineDash([4,4]);k.strokeStyle=dark?'#fcd34d':'#b45309';k.beginPath();k.moveTo(x-s*.05,y-s*.78);k.lineTo(x+s*.2,top+s*.2);k.stroke();k.setLineDash([])}}
 if(kind==='fish'){k.fillStyle='#93c5fd';k.fillRect(x-s*.45,y-s*.3,s*.9,s*.3);k.fillStyle='#f97316';k.beginPath();k.ellipse(x,y-s*.16,s*.18,s*.09,0,0,7);k.fill();
  k.beginPath();k.moveTo(x+s*.16,y-s*.16);k.lineTo(x+s*.3,y-s*.26);k.lineTo(x+s*.3,y-s*.06);k.closePath();k.fill()}
 if(kind==='bird'){k.fillStyle='#0ea5e9';k.beginPath();k.ellipse(x,y-s*.5,s*.16,s*.1,0,0,7);k.fill();k.beginPath();k.moveTo(x-s*.05,y-s*.52);k.lineTo(x-s*.28,y-s*.78);k.lineTo(x+s*.08,y-s*.56);k.fill();
  k.fillStyle='#f59e0b';k.beginPath();k.moveTo(x+s*.15,y-s*.52);k.lineTo(x+s*.25,y-s*.5);k.lineTo(x+s*.15,y-s*.47);k.fill()}
 if(kind==='teddy'){k.fillStyle='#a16207';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.13,y-s*.86,s*.07,0,7);k.fill()});k.beginPath();k.arc(x,y-s*.74,s*.16,0,7);k.fill();
  k.beginPath();k.ellipse(x,y-s*.33,s*.2,s*.27,0,0,7);k.fill();k.fillStyle='#fde68a';k.beginPath();k.ellipse(x,y-s*.68,s*.07,s*.05,0,0,7);k.fill();
  k.fillStyle='#111827';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.06,y-s*.78,s*.02,0,7);k.fill()})}
 k.restore()}
return {TONE,FONT,PICK,SLOT,DONT,CANT,TEDDY,HEAD,SAY,DONE,QS,art}})();
