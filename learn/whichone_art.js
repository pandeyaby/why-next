/* Data for flagwhichone (Which ball? Size and colour words that say which one; English, ages 3-4).
   When two things have the same name, a describing word (an adjective) tells which one: the big ball or the small ball,
   the red cup or the blue cup. Sometimes one word is not enough, so two words, like the big red ball, pick exactly one.
   Listen for every describing word before you choose. Put the describing words before the thing: the big red ball.
   DfE (2021) Development Matters, Communication and Language, 3 and 4 year olds; EYFS ELG Speaking. */
const WHICHKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 mat:['#EFE6D2','#332E27'],red:['#C8374A','#EE7A88'],blue:['#2F55B8','#8FAAF0'],yellow:['#9A7208','#F0C95A'],
 green:['#3F7A2E','#9CCB7A'],edge:['#1E2230','#F6EFE2'],slot:['#FFFDF8','#27231E'],
 ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* an object: [kind, size, colour]; kind is ball, cup or car */
const nm=o=>(o[1]?o[1]+' ':'')+o[2]+' '+o[0];
/* step 0: a size word tells which one (two things, same colour) */
const SIZE=[{ask:['big','','ball'],objs:[['ball','big','red'],['ball','small','red']]},
 {ask:['small','','cup'],objs:[['cup','small','blue'],['cup','big','blue']]},
 {ask:['big','','car'],objs:[['car','small','green'],['car','big','green']]}];
/* step 1: a colour word tells which one (two things, same size) */
const COLOUR=[{ask:['','blue','cup'],objs:[['cup','','red'],['cup','','blue']]},
 {ask:['','yellow','ball'],objs:[['ball','','yellow'],['ball','','green']]},
 {ask:['','red','car'],objs:[['car','','blue'],['car','','red']]}];
/* step 2: two words pick exactly one (four things) */
const TWO=[{ask:['big','red','ball'],objs:[['ball','big','red'],['ball','big','blue'],['ball','small','red'],['ball','small','blue']]},
 {ask:['small','blue','cup'],objs:[['cup','big','blue'],['cup','small','red'],['cup','small','blue'],['cup','big','red']]},
 {ask:['big','green','car'],objs:[['car','small','green'],['car','big','red'],['car','big','green'],['car','small','red']]}];
/* step 3: build the words: put the describing words before the thing */
const BUILD=[{words:['big','red','ball'],order:['big','red','ball']},{words:['small','blue','cup'],order:['small','blue','cup']},
 {words:['big','green','car'],order:['big','green','car']}];
/* step 4: Ted the teddy */
const TED=[{s:'The big red ball is big and red.',ok:true,why:'Yes! Big and red are both describing words. They tell which ball.'},
 {s:'I want the big red ball. I picked the big blue ball. Big is enough.',ok:false,why:'No. The big blue ball is big, but it is blue, not red. Listen for every describing word.'},
 {s:'Ball big red is the right way to say it.',ok:false,why:'No. The describing words go before the thing: the big red ball.'},
 {s:'If two balls are big, the word big does not tell which one. I need a colour word too.',ok:true,why:'Yes! Sometimes one word is not enough. Two words, like big red, pick exactly one.'},
 {s:'The small blue cup is the small cup that is blue.',ok:true,why:'Yes! Small and blue both tell which cup.'}];
const HEAD=['Big or small?','Which colour?','Two words: size and colour','Put the words in order','Is Ted right?'];
const DONE=['A size word tells which one.','A colour word tells which one.','Two words pick exactly one.',
 'The describing words go before the thing.','Describing words say which one.'];
const SAY=['Read the words at the top. Tap the thing they ask for.',
 'Read the colour word. Tap the thing it asks for.',
 'Listen for both words, the size and the colour. Tap the thing that matches both, or drag it to the basket.',
 'Tap the words in order to build the phrase: describing words first, then the thing.',
 'Ted the teddy says something about describing words. Is Ted right?'];
const QS=[{q:'There is a big red ball and a small red ball. Which one is the big ball?',a:'The big red ball',o:[['The small red ball','other'],['Both balls','both']]},
 {q:'There are two big balls: one red and one blue. Which words pick only the red one?',a:'The big red ball',o:[['The big ball','one'],['The red','order']]},
 {q:'Which is the right way to say it?',a:'The big red ball',o:[['The ball big red','order'],['Big ball red the','order']]},
 {q:'Ted wants the big red ball. He picks the big blue ball. Is Ted right?',a:'No, it is blue, not red',o:[['Yes, it is big','one'],['Yes, big is enough','one']]},
 {q:'There is a red cup and a blue cup. Which one is the blue cup?',a:'The blue cup',o:[['The red cup','other'],['Both cups','both']]},
 {q:'Where do the describing words go?',a:'Before the thing: the big red ball',o:[['After the thing: the ball big red','order'],['Anywhere','order']]}];
return{TONE,FONT,nm,SIZE,COLOUR,TWO,BUILD,TED,HEAD,DONE,SAY,QS}})();
/* Drawing for flagwhichone: balls, cups and cars in two sizes and colours. Loaded before the lab. */
function whichDraw(g,tone,K){
function rr(x,y,w,h,r){const k=g();k.beginPath();k.moveTo(x+r,y);k.arcTo(x+w,y,x+w,y+h,r);k.arcTo(x+w,y+h,x,y+h,r);k.arcTo(x,y+h,x,y,r);k.arcTo(x,y,x+w,y,r);k.closePath()}
function obj(o,x,y,r){const k=g(),[kind,size,col]=o,s=size==='small'?.62:1,R=r*s;k.save();k.fillStyle=tone(col);k.strokeStyle=tone('edge');k.lineWidth=2;k.lineJoin='round';
const base=y+r;k.beginPath();
if(kind==='ball'){k.arc(x,base-R,R,0,7);k.fill();k.stroke();k.strokeStyle=tone('card');k.lineWidth=2.5;k.beginPath();k.arc(x,base-R,R*.55,.3,2.2);k.stroke()}
else if(kind==='cup'){k.moveTo(x-R*.75,base-R*1.7);k.lineTo(x+R*.75,base-R*1.7);k.lineTo(x+R*.55,base);k.lineTo(x-R*.55,base);k.closePath();k.fill();k.stroke();
 k.beginPath();k.arc(x+R*.82,base-R*.85,R*.38,-1.4,1.4);k.stroke()}
else{const w=R*2,h=R*.7;rr(x-w/2,base-h-R*.2,w,h,R*.18);k.fill();k.stroke();k.beginPath();rr(x-w*.25,base-h-R*.85,w*.55,R*.7,R*.12);k.fill();k.stroke();
 k.fillStyle=tone('edge');[-.5,.5].forEach(q=>{k.beginPath();k.arc(x+q*w*.5,base-R*.15,R*.22,0,7);k.fill()})}
k.restore()}
return {obj}}
