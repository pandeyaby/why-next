/* Data for flagclapwords (How many words? One clap for each word; English, ages 3-4).
   A sentence is made of separate words. Clap once for each word: the / dog / runs is three words. Little words like
   a, the, is and to are words too, so they get a clap. A long word like butterfly is still one word: one clap, not one
   for each beat. Words are not the same as beats (syllables) or sounds.
   DfE (2021) Development Matters, Literacy 3-4; Letters and Sounds Phase 1; Tunmer, Bowey and Grieve (1983). */
const CLAPKIT=(()=>{
/* warm paper and ink, flat subject colours (English: tomato), night values for the dark theme */
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#B23F27','#F2A18E'],pickbg:['#FBE5DE','#45241D'],
 slot:['#F3ECDD','#332E27'],sun:['#8A5F12','#E8BE62'],sea:['#2F55B8','#8FAAF0'],leaf:['#5C7A3A','#A9C77F'],
 skin:['#F1C9A5','#E8BC95'],fur:['#C9853F','#DDA066'],fur2:['#8C5A2B','#B57A45'],wing:['#D9553B','#EE8168'],
 wing2:['#C9922A','#E8BE62'],ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
const SMALL=['a','the','is','to','on','in','my'];
/* step 0: clap each word of a short sentence, in order */
const SAYS0=[{pic:'dog',w:['The','dog','runs']},{pic:'ball',w:['I','kick','the','ball']},{pic:'cat',w:['My','cat','sleeps']}];
/* step 1: drag each spoken word into its own clap box; little words count too */
const SAYS1=[{pic:'cat',w:['A','cat','is','on','the','mat']},{pic:'sun',w:['The','sun','is','hot']},{pic:'dog',w:['I','run','to','the','dog']}];
/* step 2: one word or more? long words are still one word; beats = syllables inside the word */
const ONE=[{pic:'butterfly',w:'butterfly',beats:3,n:1},{pic:'elephant',w:'elephant',beats:3,n:1},{pic:'banana',w:'banana',beats:3,n:1},
 {pic:'dogrun',w:'dog runs',beats:2,n:2},{pic:'sun',w:'the sun',beats:2,n:2},{pic:'cat',w:'a big cat',beats:3,n:3}];
/* step 3: how many words? pick the number of claps */
const COUNT=[{pic:'ball',w:['Kick','the','ball']},{pic:'butterfly',w:['The','butterfly','flies']},{pic:'cat',w:['A','cat','sat','on','my','hat']},
 {pic:'elephant',w:['Elephant']},{pic:'dog',w:['The','dog','and','the','cat','run']}];
/* step 4: Ted the teddy says things; ok = Ted is right */
const TED=[{s:'The dog runs. That is three words.',ok:true,why:'Yes! The, dog, runs: three claps for three words.'},
 {s:'A cat is on the mat. A and the do not count, so it is four words.',ok:false,why:'No. Little words count too. A, cat, is, on, the, mat: six words.'},
 {s:'Butterfly is one word, so it gets one clap.',ok:true,why:'Yes! Butterfly is long, but it is one word: one clap.'},
 {s:'Elephant is three words, because it has three beats.',ok:false,why:'No. El-e-phant has three beats, but elephant is one word: one clap.'},
 {s:'The sun is hot. That is four words.',ok:true,why:'Yes! The, sun, is, hot: four claps, and is counts.'}];
const HEAD=['Clap each word','Give every word a clap','One word, or more?','How many words?','Is Ted right?'];
const DONE=['You clapped once for each word.','Every word got a clap, even the little words.','A long word is still one word.',
 'You counted the words in each sentence.','Words: one clap for each one.'];
const SAY=['Say the sentence slowly. Tap each word in order, or tap the words below, and clap once for each word.',
 'Drag each word card into its own clap box, or tap a word card and then a box. Little words get a box too.',
 'Look and listen. Is it one word, or more than one word? Tap your answer.',
 'Say the sentence slowly and clap once for each word. How many words? Tap the number.',
 'Ted the teddy says something about words. Is Ted right?'];
const QS=[{q:'The dog runs. How many words?',a:'3',o:[['2','skip'],['4','beats']]},
 {q:'A cat is on the mat. How many words?',a:'6',o:[['4','little'],['5','little']]},
 {q:'Butterfly. How many claps for this word?',a:'1',o:[['3','beats'],['2','beats']]},
 {q:'The butterfly flies. How many words?',a:'3',o:[['5','beats'],['2','skip']]},
 {q:'Ted says: A and the do not count as words. Is Ted right?',a:'No, little words count too',o:[['Yes, only big words count','little'],['Yes, the does not count','little']]},
 {q:'Elephant. Is it one word or three words?',a:'One word',o:[['Three words','beats'],['Two words','beats']]}];
return{TONE,FONT,SMALL,SAYS0,SAYS1,ONE,COUNT,TED,HEAD,DONE,SAY,QS}})();
/* Drawing for flagclapwords: the clap mark (two hands) and the pictures. Loaded before the lab. */
function clapDraw(g,tone,K){
function clapMark(x,y,s,on){const k=g();k.save();k.translate(x,y);const col=on?tone('sun'):tone('rim');
k.fillStyle=on?tone('sun'):tone('slot');k.strokeStyle=col;k.lineWidth=1.8;k.lineJoin='round';
[-1,1].forEach(d=>{k.save();k.scale(d,1);k.rotate(-.18);k.beginPath();
k.moveTo(s*.08,s*.34);k.lineTo(s*.08,-s*.02);k.lineTo(s*.02,-s*.2);k.quadraticCurveTo(s*.02,-s*.32,s*.09,-s*.32);k.lineTo(s*.12,-s*.12);
k.lineTo(s*.13,-s*.36);k.quadraticCurveTo(s*.14,-s*.46,s*.21,-s*.45);k.lineTo(s*.22,-s*.14);
k.lineTo(s*.25,-s*.34);k.quadraticCurveTo(s*.27,-s*.43,s*.33,-s*.4);k.lineTo(s*.31,-s*.1);
k.lineTo(s*.37,-s*.22);k.quadraticCurveTo(s*.43,-s*.27,s*.45,-s*.19);k.lineTo(s*.36,s*.12);k.quadraticCurveTo(s*.32,s*.34,s*.2,s*.36);k.closePath();
k.fill();k.stroke();k.restore()});
if(on){k.strokeStyle=tone('sun');k.lineWidth=2.5;k.lineCap='round';[[-.78,-.42,-.62,-.32],[-.84,-.02,-.64,-.02],[.78,-.42,.62,-.32],[.84,-.02,.64,-.02]].forEach(([p1,p2,p3,p4])=>{k.beginPath();k.moveTo(s*p1,s*p2);k.lineTo(s*p3,s*p4);k.stroke()})}
k.restore()}
function picture(kind,x,y,s){const k=g();k.save();k.lineWidth=Math.max(2,s*.04);
if(kind==='dog'||kind==='dogrun'){k.fillStyle=tone('fur');k.strokeStyle=tone('fur2');k.beginPath();k.ellipse(x-s*.05,y+s*.08,s*.34,s*.2,0,0,7);k.fill();k.stroke();
k.beginPath();k.arc(x+s*.26,y-s*.1,s*.17,0,7);k.fill();k.stroke();k.beginPath();k.ellipse(x+s*.2,y-s*.25,s*.06,s*.13,.3,0,7);k.fill();k.stroke();
k.fillStyle=tone('ink');k.beginPath();k.arc(x+s*.31,y-s*.13,s*.025*s/Math.max(s,1)+s*.02,0,7);k.fill();k.beginPath();k.arc(x+s*.42,y-s*.07,s*.035,0,7);k.fill();
k.strokeStyle=tone('fur2');[[-.25,.25],[-.1,.27],[.08,.27],[.22,.24]].forEach(([a,b])=>{k.beginPath();k.moveTo(x+s*a,y+s*.2);k.lineTo(x+s*(a+(kind==='dogrun'?.08:0)),y+s*(b+.14));k.stroke()});
k.beginPath();k.moveTo(x-s*.38,y);k.quadraticCurveTo(x-s*.5,y-s*.2,x-s*.42,y-s*.25);k.stroke();
if(kind==='dogrun'){k.fillStyle=tone('ink');k.font='800 '+Math.round(s*.26)+K.FONT;k.textAlign='center';k.fillText('runs',x,y+s*.52)}}
else if(kind==='cat'){k.fillStyle=tone('soft');k.beginPath();k.ellipse(x,y+s*.12,s*.32,s*.22,0,0,7);k.fill();k.beginPath();k.arc(x+s*.22,y-s*.12,s*.16,0,7);k.fill();
k.beginPath();k.moveTo(x+s*.1,y-s*.2);k.lineTo(x+s*.14,y-s*.38);k.lineTo(x+s*.22,y-s*.25);k.fill();k.beginPath();k.moveTo(x+s*.26,y-s*.26);k.lineTo(x+s*.34,y-s*.38);k.lineTo(x+s*.37,y-s*.18);k.fill();
k.fillStyle=tone('card');[-.04,.06].forEach(q=>{k.beginPath();k.arc(x+s*(.22+q),y-s*.13,s*.03,0,7);k.fill()});k.strokeStyle=tone('soft');k.beginPath();k.moveTo(x-s*.3,y+s*.1);k.quadraticCurveTo(x-s*.5,y-s*.1,x-s*.38,y-s*.25);k.stroke()}
else if(kind==='ball'){k.fillStyle=tone('pick');k.strokeStyle=tone('warn');k.beginPath();k.arc(x,y,s*.34,0,7);k.fill();k.stroke();
k.save();k.beginPath();k.arc(x,y,s*.34,0,7);k.clip();k.strokeStyle=tone('card');k.lineWidth=s*.055;
k.beginPath();k.arc(x-s*.42,y,s*.3,-1.1,1.1);k.stroke();k.beginPath();k.arc(x+s*.42,y,s*.3,Math.PI-1.1,Math.PI+1.1);k.stroke();k.restore()}
else if(kind==='sun'){k.fillStyle=tone('wing2');k.strokeStyle=tone('sun');k.beginPath();k.arc(x,y,s*.24,0,7);k.fill();k.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;k.beginPath();k.moveTo(x+Math.cos(a)*s*.3,y+Math.sin(a)*s*.3);k.lineTo(x+Math.cos(a)*s*.44,y+Math.sin(a)*s*.44);k.stroke()}}
else if(kind==='butterfly'){k.fillStyle=tone('wing');k.strokeStyle=tone('warn');[[-1,-.18],[1,-.18]].forEach(([d,q])=>{k.beginPath();k.ellipse(x+d*s*.22,y+q*s,s*.2,s*.17,-d*.4,0,7);k.fill();k.stroke()});
k.fillStyle=tone('wing2');[[-1,.16],[1,.16]].forEach(([d,q])=>{k.beginPath();k.ellipse(x+d*s*.16,y+q*s,s*.14,s*.13,d*.4,0,7);k.fill();k.stroke()});
k.fillStyle=tone('ink');k.beginPath();k.ellipse(x,y,s*.035,s*.3,0,0,7);k.fill();k.strokeStyle=tone('ink');k.lineWidth=2;[-1,1].forEach(d=>{k.beginPath();k.moveTo(x,y-s*.28);k.quadraticCurveTo(x+d*s*.1,y-s*.42,x+d*s*.14,y-s*.4);k.stroke()})}
else if(kind==='elephant'){k.fillStyle=tone('sea');k.strokeStyle=tone('ink');k.beginPath();k.ellipse(x-s*.05,y,s*.32,s*.24,0,0,7);k.fill();k.stroke();
k.beginPath();k.arc(x+s*.26,y-s*.06,s*.17,0,7);k.fill();k.stroke();k.fillStyle=tone('card');k.beginPath();k.ellipse(x+s*.2,y-s*.05,s*.1,s*.13,0,0,7);k.fill();k.strokeStyle=tone('sea');
k.fillStyle=tone('sea');k.beginPath();k.moveTo(x+s*.36,y+s*.02);k.quadraticCurveTo(x+s*.46,y+s*.2,x+s*.36,y+s*.36);k.lineTo(x+s*.3,y+s*.32);k.quadraticCurveTo(x+s*.38,y+s*.2,x+s*.3,y+s*.06);k.fill();
k.fillStyle=tone('ink');k.beginPath();k.arc(x+s*.31,y-s*.1,s*.025,0,7);k.fill();k.fillStyle=tone('sea');[[-.25],[0],[.18]].forEach(([a])=>{k.fillRect(x+s*a-s*.05,y+s*.18,s*.1,s*.2)});k.strokeStyle=tone('ink')}
else if(kind==='banana'){k.strokeStyle=tone('sun');k.fillStyle=tone('wing2');k.lineWidth=s*.16;k.lineCap='round';k.beginPath();k.arc(x,y-s*.12,s*.32,.25*Math.PI,.75*Math.PI);k.stroke()}
k.restore()}
return {clapMark,picture}}
