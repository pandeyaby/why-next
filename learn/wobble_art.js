/* Data for flagwobble (Milk teeth and adult teeth: why a wobbly tooth falls out; Science, The Human Body, ages 6-7):
   colours, the bottom milk teeth in order from the back left to the back right with the age each one usually falls
   out, the milk-or-adult cards, scene text and challenge questions. Ages follow the American Dental Association
   MouthHealthy shedding chart for lower teeth (central incisors 6-7, lateral 7-8, canines 9-12, first molars 9-11,
   second molars 10-12) and NHS guidance (all 20 milk teeth by 2 to 3; first adult back teeth at about 6 or 7). */
const WBKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],gum:['#f9a8b8','#9d4b62'],gumln:['#be185d','#f9a8d4'],
 bone:['#fde7c8','#3b2f22'],boneln:['#b45309','#fbbf24'],milk:['#ffffff','#e2e8f0'],milkln:['#64748b','#94a3b8'],adult:['#fff7d6','#fde68a'],adultln:['#a16207','#fcd34d'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],card:['#ffffff','#1e293b'],onlight:['#1e293b','#0f172a']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* bottom milk teeth, back left to back right: [name, kind, age it usually falls out] */
const JAW=[['back tooth','molar2','10 to 12'],['back tooth','molar1','9 to 11'],['pointy tooth','canine','9 to 12'],['side front tooth','lateral','7 to 8'],
 ['front tooth','central','6 to 7'],['front tooth','central','6 to 7'],['side front tooth','lateral','7 to 8'],['pointy tooth','canine','9 to 12'],['back tooth','molar1','9 to 11'],['back tooth','molar2','10 to 12']];
/* milk or adult cards: [text, 0 milk / 1 adult, why] */
const CARDS=[['20 in a full set',0,'A full set of milk teeth is 20: 10 on top and 10 on the bottom.'],
 ['Up to 32 in a full set',1,'Grown-ups can have up to 32 teeth. The last 4, the wisdom teeth, do not always come through.'],
 ['Start to fall out at about 6',0,'Milk teeth fall out one by one, from about age 6 to about 12.'],
 ['Never grow back if lost',1,'There is no third set. An adult tooth that is lost does not grow back.'],
 ['The six-year molars',1,'The six-year molars are adult teeth. They have to last your whole life.'],
 ['Root melts away before it falls out',0,'The adult tooth growing underneath melts the milk tooth\'s root.']];
const BOXES=['Milk teeth','Adult teeth'];
const HEAD=['Two sets of teeth. Look at the child\'s mouth and the grown-up\'s mouth.',
 'Drag the new adult tooth up, or press the button. Watch the milk tooth.',
 'Tap the two milk teeth that usually fall out first.',
 'Drag each big new back tooth to where it grows in.',
 'Milk teeth or adult teeth? Drag each card to a box, or tap a card and then a box.'];
const TELL=['A child\'s mouth with 20 small milk teeth, and a grown-up\'s mouth with 32 bigger teeth.',
 'A cut-away of the jaw. A milk tooth sits in the gum. A bigger adult tooth is hiding in the jaw below it.',
 'The bottom milk teeth seen from above, in a U shape, with the front teeth at the bottom of the picture.',
 'The bottom milk teeth in a U shape. Two dotted spaces at the very back. Two big new back teeth wait below.',
 'Six cards about teeth and two boxes: Milk teeth and Adult teeth.'];
const WON=['Children have 20 milk teeth. Grown-ups have up to 32 adult teeth.',
 'The adult tooth melted the milk tooth\'s root as it came up. That is why the tooth got wobbly and fell out.',
 'The two bottom front teeth usually go first, at about 6. The back milk teeth stay until about 10 to 12.',
 'The six-year molars grow in behind the last milk teeth. No milk tooth falls out for them.',
 'Milk teeth: 20, they fall out. Adult teeth: up to 32, and they never grow back.'];
const QS=[{q:'Why does a milk tooth get wobbly?',a:'The adult tooth under it melts its root',o:[['It is old and rotten','rot'],['Someone hit it','hit']]},
 {q:'Which milk teeth usually fall out first?',a:'The two bottom front teeth',o:[['The big back teeth','back'],['The pointy teeth','pointy']]},
 {q:'Ben is 6. A big new tooth is coming through behind his last back tooth. No tooth fell out. What is it?',a:'An adult tooth, a six-year molar',o:[['A milk tooth that will fall out','milk'],['An extra tooth that should not be there','extra']]},
 {q:'How many milk teeth does a child have in a full set?',a:'20',o:[['32','count32'],['10','count10']]},
 {q:'Sam loses an adult tooth playing football. What happens?',a:'It does not grow back',o:[['A new one grows in its place','regrow'],['A milk tooth comes back','regrow']]},
 {q:'A milk tooth falls out. What do you see at the bottom of it?',a:'Almost no root',o:[['A long root','root'],['A tiny new tooth','tiny']]}];
/* challenge feedback: the reply to a wrong answer names the slip */
function slipFor(tag){let m='Think about what is growing under the milk tooth.';
 if(tag==='rot')m='A wobbly milk tooth is usually healthy. It wobbles because the adult tooth underneath melts its root.';
 if(tag==='hit')m='Milk teeth wobble on their own. The new adult tooth pushes up and melts the root.';
 if(tag==='back')m='The back milk teeth stay the longest, until about 10 to 12. The bottom front teeth go first.';
 if(tag==='pointy')m='The pointy teeth go later, at about 9 to 12. The bottom front teeth go first, at about 6.';
 if(tag==='milk')m='No tooth fell out, so it is not replacing anything. It is a six-year molar, an adult tooth for life.';
 if(tag==='extra')m='It is meant to be there. Every child gets four six-year molars, behind the last milk teeth.';
 if(tag==='count32')m='32 is the most a grown-up can have. A full set of milk teeth is 20.';
 if(tag==='count10')m='10 is just the bottom row. 10 on top and 10 on the bottom make 20.';
 if(tag==='regrow')m='There is no third set of teeth. A lost adult tooth does not grow back, so look after them.';
 if(tag==='root')m='The root melted away as the adult tooth came up. That is why it fell out so easily.';
 if(tag==='tiny')m='The new tooth stays in the gum and comes up into the gap. The milk tooth has almost no root.';
 return m}
return{PAL,FACE,JAW,CARDS,BOXES,HEAD,TELL,WON,QS,slipFor}})();
