/* Data and pictures for flagkingdom (Big groups of living things: plants, animals, fungi and micro-organisms;
   Science, ages 10-11). Living things are sorted by features you can observe or test, not by where they live or how
   they look: plants make their own food from light; animals eat other living things and most move about; fungi have
   no green parts, feed on dead or living things by breaking them down and grow from spores; micro-organisms are
   living things too small to see without a microscope. Groups can overlap: yeast is a fungus and a micro-organism.
   Sources: DfE (2013) National Curriculum in England, Science Year 6 Living things and their habitats (classify into
   broad groups including micro-organisms, plants and animals; Linnaeus); Bell (1981) When is an animal, not an
   animal? J. Biol. Educ. 15(3): 213-218; Microbiology Society 'What are microbes?'; UKHSA e-Bug KS2 Microbes. */
const KINGKIT=(()=>{
const HUE={ink:['#111827','#f8fafc'],mute:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],line:['#6b7280','#94a3b8'],
 g0:['#166534','#86efac'],g0bg:['#dcfce7','#14532d'],g1:['#1d4ed8','#93c5fd'],g1bg:['#dbeafe','#1e3a8a'],g2:['#92400e','#fcd34d'],g2bg:['#fef3c7','#422006'],
 g3:['#6d28d9','#c4b5fd'],g3bg:['#ede9fe','#2e1065'],yes:['#166534','#86efac'],yesbg:['#dcfce7','#14532d'],oops:['#b91c1c','#fca5a5'],oopsbg:['#fee2e2','#450a0a'],
 drop:['#e0f2fe','#082f49'],rim:['#0369a1','#7dd3fc'],pick:['#be185d','#f9a8d4']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const GROUPS=['Plants','Animals','Fungi','Micro-organisms'];
const RULE=['make their own food from light','eat other living things','feed on dead things, no green parts','seen only with a microscope'];
/* step 0: [name, group, picture, why it belongs, the slip for the most tempting wrong group [group, text]] */
const SORT=[['Oak tree',0,'tree','Its green leaves make food from light.'],
 ['Toadstool',2,'mush','It has no green parts. It feeds on rotting wood and grows from spores.',[0,'It grows out of the ground, but it has no green parts and cannot make food from light. It is a fungus.']],
 ['Ant',1,'ant','It moves about and eats other living things.'],
 ['Bacteria in yoghurt',3,'rods','Each one is a single cell, far too small to see without a microscope.',[1,'They are tiny, but they do not eat like animals. Each is one cell, seen only with a microscope.']],
 ['Moss',0,'moss','It is green and makes its own food from light, even though it is small.'],
 ['Human',1,'person','People are animals: we move about and eat other living things.',[3,'You can see a person without a microscope! People are animals.']],
 ['Bracket fungus',2,'bracket','It grows on a tree trunk but has no green parts. It feeds on the wood.',[0,'It grows on a tree, but it is not part of the tree and makes no food from light. It is a fungus.']],
 ['Earthworm',1,'worm','It moves through soil and eats dead leaves. Animals do not need legs or a backbone.',[2,'It eats dead leaves, but it moves about and swallows its food. It is an animal.']]];
/* step 1: three tricky living things; [name, picture, answers to the three clue questions, group, done text] */
const CLUES=['Does it make its own food from light?','Does it catch or eat other living things?','Can you see one without a microscope?'];
const MYST=[['Sea anemone','anem',['No','Yes: it stings and catches small animals with its tentacles','Yes'],1,'It looks like a flower, but it catches and eats food, so it is an animal.'],
 ['Venus flytrap','flytrap',['Yes: its green leaves make food from light','It traps flies, but only for extra minerals','Yes'],0,'It catches flies, but it makes its food from light, so it is a plant.'],
 ['Puffball','puff',['No: it has no green parts','No: it soaks up food from rotting leaves','Yes'],2,'It has no green parts and feeds on dead leaves, so it is a fungus. Squeeze it and spores puff out.']];
/* step 2: magnifications and what you see at each */
const ZOOM=[[1,'A drop of pond water looks empty.'],[10,'Tiny specks. Too small to tell what they are.'],[100,'Single-celled living things swim about. Each is about 0.2 mm long.'],
 [400,'Now even smaller dots show up between them.'],[1000,'Bacteria! Each rod is about 0.002 mm long.']];
/* step 3: helpful or harmful microbes; [card, 0 helpful or 1 harmful, why] */
const HELP=[['Bacteria that turn milk into yoghurt',0,'They make the milk thick and sour. That is yoghurt.'],
 ['Bacteria in raw chicken',1,'Some can cause food poisoning. Cook chicken right through and wash your hands.'],
 ['Yeast in bread dough',0,'It makes gas bubbles, so the bread rises.'],
 ['Bacteria that rot dead leaves',0,'They break dead things down into soil, so plants can use them again.'],
 ['Bacteria that cause tooth decay',1,'They make acid that makes holes in teeth. Brush them away.'],
 ['Bacteria in your gut',0,'Most of them help you break down food and keep harmful bacteria out.']];
/* step 4: Venn: 0 fungi only, 1 both, 2 micro-organisms only, 3 neither; [card, region, picture, why] */
const VENN=[['Mushroom',0,'mush','A fungus big enough to see and pick.'],['Yeast',1,'yeast','A fungus made of single cells, too small to see one alone. It is in both groups.'],
 ['Bacteria',2,'rods','Micro-organisms, but not fungi.'],['Daisy',3,'daisy','A plant: it is in neither circle.'],['Bracket fungus',0,'bracket','A big fungus on a tree.']];
const REGION=['Fungi only','Both','Micro-organisms only','Neither'];
const HEAD=['Sort each living thing into its big group. Drag the card to a box, or tap a box.','Tap the clue questions, then tap the group.',
 'Zoom in on a drop of pond water. Tap the living things you find.','Helpful or harmful? Drag each card to a box, or tap a box.','Fungi, micro-organisms, both or neither? Drag the card, or tap a place.'];
const SAY=['A living thing on a card, and four boxes: plants, animals, fungi and micro-organisms.','A mystery living thing, three clue questions, and four group boxes.',
 'A round view of a drop of pond water, with a zoom slider below it.','A card naming a microbe, and two boxes: helpful and harmful.','Two overlapping circles, fungi and micro-organisms, with space outside for neither.'];
const DONE=['Each group has a test: makes food from light, eats other living things, feeds on dead things with no green, or too small to see.',
 'Use the tests, not the looks: the anemone is an animal, the flytrap a plant and the puffball a fungus.',
 'A drop that looks empty is full of micro-organisms. You need a microscope to see them.',
 'Most microbes are harmless or helpful. A few cause illness or tooth decay.',
 'Groups can overlap. Yeast is a fungus and a micro-organism.'];
/* challenge: question, right answer, wrong options [text, slip tag], picture */
const QS=[{q:'A mushroom grows out of the ground. Which group is it in?',a:'Fungi',o:[['Plants','plant'],['Animals','still']],d:'mush'},
 {q:'Is a person an animal?',a:'Yes: we move about and eat other living things',o:[['No: animals are pets and wild beasts','human'],['No: people are in a group of their own','human']],d:'person'},
 {q:'A sea anemone stays in one place and looks like a flower. What is it?',a:'An animal',o:[['A plant','looks'],['A fungus','still']],d:'anem'},
 {q:'Which question best tells a plant from a fungus?',a:'Can it make its own food from light?',o:[['Does it grow in the ground?','ground'],['Is it big or small?','size']],d:'puff'},
 {q:'Why are bacteria called micro-organisms?',a:'They are too small to see without a microscope',o:[['They are all germs','germ'],['They are not alive','alive']],d:'rods'},
 {q:'Which microbe is helping?',a:'Yeast making bread rise',o:[['Bacteria in raw chicken','harm'],['Bacteria that cause tooth decay','harm']],d:'yeast'},
 {q:'Yeast is a fungus made of single cells. Which groups is it in?',a:'Fungi and micro-organisms',o:[['Plants','plant'],['Fungi only, never micro-organisms','overlap']],d:'yeast'},
 {q:'A Venus flytrap catches flies. Is it an animal?',a:'No: it is a plant that makes food from light',o:[['Yes: it eats flies','eats'],['Yes: its leaves move','move']],d:'flytrap'}];
/* challenge slip messages, by tag (the rest are in flag_kingdom.js) */
const SLIP={ground:'Plants and fungi both grow in the ground, so that question cannot tell them apart.',
 size:'Plants and fungi can both be big or small. Ask if it makes food from light.',
 germ:'Not all microbes are germs. Many are harmless or helpful, like yoghurt bacteria.',
 alive:'Bacteria are alive: each one is a living cell that feeds, grows and divides.',
 harm:'That one can make you ill or harm your teeth. Yeast in bread is the helpful one.',
 overlap:'Groups can overlap. A single yeast cell is too small to see, so yeast is a micro-organism too.',
 eats:'It catches flies for extra minerals, but its green leaves make its food from light. It is a plant.',
 move:'Some plants move a little, like a flytrap closing. The test is how it gets its food.'};
/* ---------- pictures: each drawn in a box centred on (x,y) of size s, in the given colour ---------- */
function pic(k,kind,x,y,s,col,soft){k.save();k.fillStyle=col;k.strokeStyle=col;k.lineWidth=Math.max(2,s*.05);k.lineCap='round';k.lineJoin='round';const B=()=>k.beginPath();
 if(kind==='tree'){k.fillRect(x-s*.06,y,s*.12,s*.42);B();k.arc(x,y-s*.12,s*.3,0,7);k.fill()}
 if(kind==='moss'){for(let i=-3;i<=3;i++){B();k.moveTo(x+i*s*.1,y+s*.35);k.lineTo(x+i*s*.1+s*.03,y-s*.05+Math.abs(i)*s*.05);k.stroke()}k.fillRect(x-s*.38,y+s*.33,s*.76,s*.08)}
 if(kind==='mush'){k.fillRect(x-s*.08,y-s*.05,s*.16,s*.42);B();k.arc(x,y-s*.02,s*.34,Math.PI,0);k.closePath();k.fill();k.fillStyle=soft;[-.16,.05,.18].forEach((d,i)=>{B();k.arc(x+d*s,y-s*(.16+i%2*.07),s*.045,0,7);k.fill()})}
 if(kind==='bracket'){k.fillRect(x+s*.18,y-s*.45,s*.14,s*.9);[-.22,0,.2].forEach(d=>{B();k.ellipse(x+s*.05,y+d*s,s*.22,s*.07,0,0,7);k.fill()})}
 if(kind==='puff'){B();k.arc(x,y+s*.08,s*.28,0,7);k.fill();k.fillStyle=soft;[[-.1,0],[.08,.12],[.12,-.04]].forEach(([a,b])=>{B();k.arc(x+a*s,y+b*s,s*.03,0,7);k.fill()});k.fillStyle=col;for(let i=0;i<5;i++){B();k.arc(x-s*.12+i*s*.06,y-s*.3-i%2*s*.08,s*.025,0,7);k.fill()}}
 if(kind==='ant'){[-.22,0,.22].forEach((d,i)=>{B();k.ellipse(x+d*s,y,s*(i===2?.15:.1),s*(i===2?.1:.08),0,0,7);k.fill()});for(const d of [-.06,0,.06])[-1,1].forEach(sg=>{B();k.moveTo(x+d*s,y);k.lineTo(x+d*s*2.5,y+sg*s*.22);k.stroke()});B();k.moveTo(x-s*.28,y-s*.05);k.lineTo(x-s*.38,y-s*.2);k.stroke()}
 if(kind==='worm'){B();k.moveTo(x-s*.38,y+s*.1);k.bezierCurveTo(x-s*.2,y-s*.25,x,y+s*.3,x+s*.18,y);k.quadraticCurveTo(x+s*.3,y-s*.15,x+s*.38,y);k.lineWidth=s*.11;k.stroke()}
 if(kind==='person'){B();k.arc(x,y-s*.28,s*.12,0,7);k.fill();k.fillRect(x-s*.12,y-s*.14,s*.24,s*.3);k.lineWidth=s*.08;B();k.moveTo(x-s*.07,y+s*.15);k.lineTo(x-s*.1,y+s*.42);k.moveTo(x+s*.07,y+s*.15);k.lineTo(x+s*.1,y+s*.42);k.moveTo(x-s*.12,y-s*.1);k.lineTo(x-s*.25,y+s*.1);k.moveTo(x+s*.12,y-s*.1);k.lineTo(x+s*.25,y+s*.1);k.stroke()}
 if(kind==='rods'){[[-.2,-.15,.5],[.1,-.2,-.3],[.18,.12,.9],[-.12,.15,-.8],[0,0,0]].forEach(([a,b,r])=>{k.save();k.translate(x+a*s,y+b*s);k.rotate(r);B();k.ellipse(0,0,s*.11,s*.045,0,0,7);k.fill();k.restore()})}
 if(kind==='yeast'){[[-.12,0,.15],[.1,-.05,.12],[.2,-.14,.06],[-.02,.16,.1]].forEach(([a,b,r])=>{B();k.arc(x+a*s,y+b*s,r*s,0,7);k.fill()})}
 if(kind==='anem'){k.fillRect(x-s*.14,y,s*.28,s*.38);for(let i=0;i<7;i++){const a=Math.PI*(1.1+i*.13);B();k.moveTo(x+Math.cos(a)*s*.1,y);k.quadraticCurveTo(x+Math.cos(a)*s*.35,y+Math.sin(a)*s*.2,x+Math.cos(a)*s*.32,y+Math.sin(a)*s*.42);k.stroke()}}
 if(kind==='flytrap'){B();k.moveTo(x,y+s*.42);k.lineTo(x,y);k.stroke();[-1,1].forEach(d=>{B();k.ellipse(x+d*s*.13,y-s*.12,s*.14,s*.09,d*.5,0,7);k.fill();for(let i=0;i<4;i++){B();k.moveTo(x+d*s*(.05+i*.06),y-s*(.2+i*.02));k.lineTo(x+d*s*(.05+i*.06),y-s*(.3+i*.02));k.stroke()}})}
 if(kind==='daisy'){B();k.moveTo(x,y+s*.42);k.lineTo(x,y);k.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;B();k.ellipse(x+Math.cos(a)*s*.14,y-s*.1+Math.sin(a)*s*.14,s*.08,s*.04,a,0,7);k.fill()}k.fillStyle=soft;B();k.arc(x,y-s*.1,s*.06,0,7);k.fill()}
 if(kind==='para'){B();k.ellipse(x,y,s*.4,s*.16,.2,0,7);k.fill();k.fillStyle=soft;B();k.arc(x+s*.05,y,s*.06,0,7);k.fill();k.strokeStyle=col;k.lineWidth=1.5;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;B();k.moveTo(x+Math.cos(a)*s*.4,y+Math.sin(a)*s*.16);k.lineTo(x+Math.cos(a)*s*.46,y+Math.sin(a)*s*.21);k.stroke()}}
 k.restore()}
return {SLIP,HUE,FONT,GROUPS,RULE,SORT,CLUES,MYST,ZOOM,HELP,VENN,REGION,HEAD,SAY,DONE,QS,pic}})();
