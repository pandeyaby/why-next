/* Data and pictures for flagbutor (And, but or or? Picking the joining word; English, ages 6-7).
   Co-ordination with and, but and or (DfE 2013, National Curriculum English Appendix 2, Year 2): and adds a part
   that goes along with the first; but joins a surprise or the opposite; or gives a choice, so only one happens.
   The same two parts joined by and or by or mean different things (both, or only one). Young writers use and for
   almost every link before but and other connectives (Bloom, Lahey, Hood, Lifter and Fiess 1980, Journal of Child
   Language 7: 235-261); choosing the connective that fits a gap depends on the meaning link between the two parts
   (Cain, Patson and Andrews 2005, Journal of Child Language 32: 877-892). */
const ABOKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#64748b','#94a3b8'],
 slot:['#0f766e','#5eead4'],slotbg:['#f0fdfa','#134e4a'],good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],
 and:['#1d4ed8','#93c5fd'],but:['#b45309','#fcd34d'],or:['#7e22ce','#d8b4fe'],tilebg:['#ffffff','#1e293b'],line:['#334155','#cbd5e1']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* a round: two parts (each [picture, words]), the joining word that fits, and for scene 3 whether we do both or one */
const R=(a,ta,b,tb,w,pic)=>({a:[a,ta],b:[b,tb],w,pic});
const AND=[R('cat','I have a cat','dog','I have a dog.','and'),R('sun','The sun came out','park','we went to the park.','and'),
 R('cake','Sam ate his cake','milk','he drank his milk.','and'),R('hat','Mia put on her hat','coat','she put on her coat.','and')];
const BUT=[R('sun','I wanted to play outside','rain','it was raining.','but'),R('cat','Nana likes cats','dog','she likes dogs too.','and'),
 R('coat','Mia put on her coat','rain','she still got wet.','but'),R('bed','It was bedtime','book','I was not sleepy.','but')];
const OR=[R('milk','Do you want milk','juice','juice?','or'),R('apple','I ate an apple','pear','I ate a pear.','and'),
 R('ball','I kicked the ball hard','ball','it did not go in.','but'),R('book','Shall we read','paint','shall we paint?','or')];
const SAME=[R('park','We can go to the park','pool','go swimming.','and','both'),R('park','We can go to the park','pool','go swimming.','or','one'),
 R('cake','You can have a cake','apple','an apple.','or','one'),R('cake','You can have a cake','apple','an apple.','and','both')];
/* scene 4: the robot puts and in every gap; w is the word that really fits */
const ROBOT=[R('sun','It was sunny','coat','I wore my big coat.','but'),R('milk','Do you want milk','juice','juice?','or'),
 R('apple','I like apples','pear','I do not like pears.','but'),R('bed','I was tired','bed','I went to bed.','and')];
const TILES=[['and','but'],['and','but'],['and','but','or'],['and','or'],['and','but','or']];
const HEAD=['Drag a joining word into the gap. Or tap it.','Do the parts go together, or is the second part a surprise?',
 'Go together, a surprise, or a choice? Drag and, but or or.','Same two parts. Look at the picture: both, or only one?','The robot says and every time. Drag the word that really fits.'];
const SAY=['Two picture cards with words, a gap between them, and the words and and but below.','Two picture cards, a gap, and the words and and but below.',
 'Two picture cards, a gap, and the words and, but and or below.','A picture that says both or only one, two cards with the same words each time, a gap, and and and or below.',
 'A robot says a sentence with and in the gap. The words and, but and or are below.'];
const DONE=['And adds a part that goes along with the first: I have a cat and I have a dog.','But is for a surprise or the opposite: I wanted to play outside but it was raining.',
 'Or gives a choice, so only one happens: Do you want milk or juice?','The same two parts, a new joining word, a new meaning: and is both, or is only one.',
 'You fixed the robot. And is not for everything: but for a surprise, or for a choice.'];
/* why the right word fits, and the slip each wrong word shows (wrong word > right word) */
const WHY={and:'The two parts go together, so and.',but:'The second part is a surprise or the opposite, so but.',or:'It is a choice and only one happens, so or.'};
const WHY3={and:'We do both, so and.',or:'We only do one, so or.'};
const SLIP={'and>but':'And just adds. Here the second part goes against the first. Try but.','but>and':'But is for a surprise or the opposite. These two parts go together.',
 'or>and':'Or means only one of them. Here both happen.','and>or':'And means both. Here you pick only one.',
 'but>or':'But is for a surprise. Here there is a choice.','or>but':'Or gives a choice. Here the second part is a surprise.'};
/* challenge: sentence, right answer, wrong options [text, slip tag] */
const QS=[{q:'I wanted a swim _ the pool was shut.',a:'but',o:[['and','andclash'],['or','orclash']]},
 {q:'Do you want an apple _ a pear? You can have one.',a:'or',o:[['and','andone'],['but','butchoice']]},
 {q:'I have a cat _ I have a dog. I love them both!',a:'and',o:[['but','butsame'],['or','orboth']]},
 {q:'Sam was tired _ he kept on running.',a:'but',o:[['and','andclash'],['or','orclash']]},
 {q:'Shall we paint _ shall we read?',a:'or',o:[['and','andone'],['but','butchoice']]},
 {q:'Mia brushed her teeth _ she went to bed.',a:'and',o:[['but','butsame'],['or','orboth']]},
 {q:'Tom says: "You can have cake or ice cream." What can you have?',a:'Just one of them',o:[['Both of them','orboth'],['Neither of them','neither']]},
 {q:'Which one is right?',a:'It was cold but we played outside.',o:[['It was cold or we played outside.','orclash'],['It was cold because we played outside.','because']]},
 {q:'The bus was late _ we still got to school on time.',a:'but',o:[['and','andclash'],['or','orclash']]}];
/* simple pictures, about s pixels across, centred on x, y */
function pic(k,kind,x,y,s,dark){const L=dark?'#e2e8f0':'#334155',O=(f,w)=>{k.fillStyle=f;k.fill();k.strokeStyle=L;k.lineWidth=w||1.5;k.stroke()},E=(cx,cy,rx,ry)=>{k.beginPath();k.ellipse(cx,cy,rx,ry,0,0,7)},u=s/10;
 k.save();
 if(kind==='sun'){k.strokeStyle='#d97706';k.lineWidth=u*.7;for(let a=0;a<8;a++){const t=a*Math.PI/4;k.beginPath();k.moveTo(x+Math.cos(t)*u*3.2,y+Math.sin(t)*u*3.2);k.lineTo(x+Math.cos(t)*u*4.6,y+Math.sin(t)*u*4.6);k.stroke()}E(x,y,u*2.6,u*2.6);O('#facc15')}
 else if(kind==='rain'){E(x-u*1.6,y-u,u*2.2,u*1.8);O('#cbd5e1');E(x+u*1.4,y-u*1.2,u*2.6,u*2.2);O('#cbd5e1');k.fillStyle='#2563eb';[-2.4,0,2.4].forEach(d=>{E(x+d*u,y+u*3,u*.6,u*1);k.fill()})}
 else if(kind==='cat'||kind==='dog'){const cat=kind==='cat',f=cat?'#f97316':'#a16207';
  if(cat){k.beginPath();k.moveTo(x-u*3.4,y-u*1.2);k.lineTo(x-u*2.6,y-u*4.4);k.lineTo(x-u*.8,y-u*2.6);k.moveTo(x+u*3.4,y-u*1.2);k.lineTo(x+u*2.6,y-u*4.4);k.lineTo(x+u*.8,y-u*2.6);O(f)}
  E(x,y,u*3.6,u*3.2);O(f);if(!cat){E(x-u*3.4,y,u*1.2,u*2.6);O('#713f12');E(x+u*3.4,y,u*1.2,u*2.6);O('#713f12')}
  k.fillStyle='#111827';[-1,1].forEach(d=>{E(x+d*u*1.3,y-u*.6,u*.45,u*.55);k.fill()});E(x,y+u*.9,u*.6,u*.4);k.fill()}
 else if(kind==='cake'){k.beginPath();k.rect(x-u*4,y-u*.5,u*8,u*4);O('#f9a8d4');k.beginPath();k.rect(x-u*.4,y-u*3.4,u*.8,u*2.9);O('#60a5fa');E(x,y-u*4,u*.6,u*.9);O('#f59e0b',1)}
 else if(kind==='milk'||kind==='juice'){k.beginPath();k.moveTo(x-u*2.6,y-u*4);k.lineTo(x+u*2.6,y-u*4);k.lineTo(x+u*2,y+u*4);k.lineTo(x-u*2,y+u*4);k.closePath();O(kind==='milk'?'#ffffff':'#fb923c',2)}
 else if(kind==='apple'||kind==='pear'){if(kind==='apple'){E(x,y+u*.6,u*3.6,u*3.4);O('#dc2626')}else{E(x,y+u*1.6,u*3.2,u*2.6);O('#84cc16');E(x,y-u*1.4,u*1.9,u*2);O('#84cc16')}
  k.strokeStyle='#713f12';k.lineWidth=u*.6;k.beginPath();k.moveTo(x,y-u*2.6);k.lineTo(x+u*.6,y-u*4.4);k.stroke()}
 else if(kind==='park'){k.beginPath();k.rect(x-u*.8,y,u*1.6,u*4.4);O('#92400e');E(x,y-u*1.4,u*3.8,u*3.2);O('#22c55e')}
 else if(kind==='pool'){k.beginPath();k.rect(x-u*4.4,y-u*2.6,u*8.8,u*5.4);O('#38bdf8');k.strokeStyle='#ffffff';k.lineWidth=u*.6;[-1,1].forEach(d=>{k.beginPath();for(let i=-4;i<=4;i++)k.lineTo(x+i*u,y+d*u*1.2+(i%2?u*.6:-u*.6));k.stroke()})}
 else if(kind==='bed'){k.beginPath();k.rect(x-u*4.4,y-u*.6,u*8.8,u*2.6);O('#818cf8');k.beginPath();k.rect(x-u*4.4,y-u*3,u*1,u*6);O('#a16207');E(x-u*2.2,y-u*1.4,u*1.6,u*.9);O('#ffffff')}
 else if(kind==='book'){k.beginPath();k.moveTo(x,y-u*2.6);k.lineTo(x-u*4.2,y-u*3.4);k.lineTo(x-u*4.2,y+u*3);k.lineTo(x,y+u*3.8);k.lineTo(x+u*4.2,y+u*3);k.lineTo(x+u*4.2,y-u*3.4);k.closePath();O('#fde68a');k.beginPath();k.moveTo(x,y-u*2.6);k.lineTo(x,y+u*3.8);k.stroke()}
 else if(kind==='ball'){E(x,y,u*3.6,u*3.6);O('#ffffff',2);k.fillStyle='#111827';E(x,y,u*1.2,u*1.2);k.fill()}
 else if(kind==='hat'){k.beginPath();k.moveTo(x-u*3,y+u);k.quadraticCurveTo(x,y-u*6.4,x+u*3,y+u);k.closePath();O('#ef4444');E(x,y+u*1.2,u*4.6,u*1);O('#ef4444');E(x,y-u*3.8,u*1,u*1);O('#ffffff')}
 else if(kind==='coat'){k.beginPath();k.moveTo(x-u*2,y-u*4);k.lineTo(x+u*2,y-u*4);k.lineTo(x+u*4,y+u*4);k.lineTo(x-u*4,y+u*4);k.closePath();O('#0d9488');k.fillStyle='#fde68a';[-1.6,0,1.6].forEach(d=>{E(x,y+d*u,u*.5,u*.5);k.fill()})}
 else if(kind==='paint'){E(x,y,u*4.2,u*3.2);O('#fef3c7');['#dc2626','#2563eb','#16a34a'].forEach((f,i)=>{k.fillStyle=f;E(x-u*2+i*u*2,y-u*.8,u*.8,u*.8);k.fill()})}
 k.restore()}
return {TONE,FONT,AND,BUT,OR,SAME,ROBOT,TILES,HEAD,SAY,DONE,WHY,WHY3,SLIP,QS,pic}})();
