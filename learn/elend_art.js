/* Data for flagelend (Spelling -le, -el, -al and -il at the end of words, English, ages 7-8). Rules and example words
   from DfE (2013) National Curriculum in England, English Appendix 1: Spelling, Year 2: '-le is the most common spelling
   for this sound at the end of words' (table, apple, bottle, little, middle); '-el is much less common than -le; it is
   used after m, n, r, v, w and more often than not after s' (camel, tunnel, squirrel, travel, towel, tinsel); 'not many
   nouns end in -al, but many adjectives do' (metal, pedal, capital, hospital, animal); 'there are not many of these
   words' for -il (pencil, fossil, nostril). Scene 2's twelve words are a sample to sort, not a word count. */
const ELKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',OK='#15803d',BAD='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const ENDS=['le','el','al','il'];
/* scene 1: one word for each ending [stem, ending, picture] */
const FOUR=[['tab','le','table'],['cam','el','camel'],['met','al','metal'],['penc','il','pencil']];
/* scene 2: words to drop in jars */
const JARWORDS=['apple','camel','pencil','bottle','metal','little','tunnel','middle','fossil','animal','table','towel'];
/* scene 3: [stem, ending] - the letter before decides between -le and -el */
const STEMS=[['tunn','el'],['tab','le'],['cam','el'],['bott','le'],['trav','el'],['midd','le'],['tow','el'],['purp','le']];
/* scene 4: sentences; [shown, right, [choices]] for each misspelt word, plain strings otherwise */
const FIX=[['The',['animle','animal',['animal','animel','animle']],'at the',['hospitle','hospital',['hospitel','hospital','hospitle']],'had a',['metel','metal',['metle','metal','metel']],'tag','.'],
 ['The',['magicle','magical',['magical','magicel','magicle']],'show had a',['fossel','fossil',['fossle','fossel','fossil']],'and a',['pencel','pencil',['pencil','pencle','pencel']],'.']];
const FIXWHY={animal:'Animal is one of the nouns that end -al. Learn it with metal and hospital.',hospital:'Hospital ends -al, like animal and capital.',metal:'Metal ends -al. Not many nouns do, so learn this small group.',
 magical:'Many describing words end -al: magical, musical, natural.',fossil:'Fossil is one of the few words that end -il.',pencil:'Pencil is one of the few -il words, with fossil and nostril.'};
/* scene 5: the spelling checker; words run through 3 questions in order */
const ASK5=['Is it one of the few -il words: pencil, fossil, nostril?','Is it an -al word: animal, metal, hospital, or a describing word like magical?','Is the letter before the ending m, n, r, v or w?'];
const RUNS=[{stem:'nostr',clue:'one of the two holes in your nose',ans:[1],end:'il'},{stem:'music',clue:'a describing word: a ___ show with songs',ans:[0,1],end:'al'},
 {stem:'kenn',clue:'a little house for a dog',ans:[0,0,1],end:'el'},{stem:'pudd',clue:'a small pool of rain on the ground',ans:[0,0,0],end:'le'}];
/* why an answer in the checker is wrong: the word, which question, and whether the answer should have been yes */
function runWhy(R,q,yes){const w=R.stem+R.end,last=R.stem.slice(-1);
 if(q===0)return yes?`${w} is one of the few -il words.`:`${w} is not one of the -il words. Only pencil, fossil and nostril are in that set.`;
 if(q===1)return yes?`${w} is a describing word, so it takes -al.`:`${w} is not an -al word or a describing word.`;
 return yes?`The letter before the gap is ${last}. After m, n, r, v or w, write -el.`:`The letter before the gap is ${last}, not m, n, r, v or w.`}
const QUIZ=[{q:'Table and camel end with the same sound. How are they spelt at the end?',a:'Differently: -le and -el',o:[['The same: both -le','same'],['The same: both -el','same']]},
 {q:'Which spelling of this end sound is the most common?',a:'-le',o:[['-el','el'],['-il','il']]},
 {q:'Which is spelt right?',a:'tunnel',o:[['tunnle','elafter'],['tunnil','il']]},
 {q:'After which letters do we write -el?',a:'m, n, r, v and w',o:[['b, d, p and t','lecommon'],['after any letter','any']]},
 {q:'Which is spelt right?',a:'pencil',o:[['pencle','ilset'],['pencel','ilset']]},
 {q:'Many describing words end the same way, like magical and musical. Which ending?',a:'-al',o:[['-le','aldesc'],['-il','il']]},
 {q:'Which is spelt right?',a:'bottle',o:[['bottel','lecommon'],['bottal','aldesc']]},
 {q:'Which is spelt right?',a:'travel',o:[['travle','elafter'],['traval','aldesc']]}];
const SLIP={same:'Same sound does not mean same spelling. This end sound has four spellings: -le, -el, -al and -il.',
 el:'-el is much less common. -le is the most common spelling of this end sound.',
 il:'Only a few words end in -il, like pencil, fossil and nostril.',
 elafter:'After m, n, r, v and w we write -el, because -le would look wrong there: camel, tunnel, travel.',
 lecommon:'After most letters, like b, d, p and t, use -le, the most common spelling: table, bottle.',
 any:'-el is not used after any letter. Only after m, n, r, v and w, and often after s.',
 ilset:'Pencil is one of the few words that end -il. Learn pencil, fossil and nostril together.',
 aldesc:'-al is for describing words like magical, and a few nouns like animal and metal.'};
const INTRO=['These four words end with the same sound. Drag the right ending onto each word, or tap an ending and then a word.',
 'Look at the end of each word. Drop it in the jar for its ending, or tap a jar.',
 'Look at the letter before the gap. Choose -le or -el: drag it onto the gap, or tap it.',
 'Six words are spelt wrong. Tap a wrong word, then pick the right spelling.',
 'Run each word through the spelling checker. Answer each question with Yes or No.'];
const ALT=['Four pictures, table, camel, metal and pencil, with a gap at the end of each word and four endings to place.','A word card and four jars labelled -le, -el, -al and -il.',
 'The start of a word with a gap, and two endings, -le and -el, to choose from.','Two sentences with six wrongly spelt words to fix.','A word with a gap and a question with Yes and No answers.'];
const DONE=['One end sound, four spellings: table, camel, metal, pencil.','-le filled the biggest jar. It is the most common spelling of this end sound.',
 'After m, n, r, v and w, write -el. After most other letters, write -le.','-al for animal, metal, hospital and describing words; -il for the few: pencil, fossil, nostril.',
 'Check -il words first, then -al words, then the letter before: m, n, r, v or w means -el. Otherwise use -le.'];
const GOALS={same:'Give each word its ending.',jars:'Which ending does each word have?',before:'-le or -el? Look at the letter before.',fix:'Find and fix the six wrong words.',check:'Run all 4 words through the checker.'};
const rbox=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function cut(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
/* little pictures for scene 1, drawn in a box of size s centred on x, y */
function pic(g,kind,x,y,s,ink){g.save();g.translate(x,y);g.strokeStyle=ink;g.fillStyle=ink;g.lineWidth=Math.max(2,s*.07);g.lineCap='round';g.lineJoin='round';
 if(kind==='table'){g.fillStyle='#b45309';g.fillRect(-s*.42,-s*.18,s*.84,s*.12);g.fillRect(-s*.36,-s*.06,s*.08,s*.4);g.fillRect(s*.28,-s*.06,s*.08,s*.4)}
 if(kind==='camel'){g.fillStyle='#d97706';g.beginPath();g.ellipse(0,0,s*.3,s*.14,0,0,7);g.fill();g.beginPath();g.ellipse(-s*.04,-s*.14,s*.13,s*.12,0,Math.PI,0);g.fill();
  g.fillRect(s*.22,-s*.3,s*.07,s*.3);g.beginPath();g.ellipse(s*.3,-s*.31,s*.09,s*.05,0,0,7);g.fill();[-.2,-.08,.08,.2].forEach(k=>g.fillRect(k*s,s*.08,s*.05,s*.3))}
 if(kind==='metal'){g.fillStyle='#94a3b8';g.beginPath();g.moveTo(-s*.38,s*.2);g.lineTo(-s*.24,-s*.16);g.lineTo(s*.3,-s*.16);g.lineTo(s*.42,s*.2);g.closePath();g.fill();g.strokeStyle='#475569';g.stroke();
  g.strokeStyle='#f8fafc';g.beginPath();g.moveTo(-s*.12,-s*.08);g.lineTo(s*.1,-s*.08);g.stroke()}
 if(kind==='pencil'){g.rotate(-.5);g.fillStyle='#facc15';g.fillRect(-s*.36,-s*.08,s*.56,s*.16);g.fillStyle='#fde68a';g.beginPath();g.moveTo(s*.2,-s*.08);g.lineTo(s*.4,0);g.lineTo(s*.2,s*.08);g.closePath();g.fill();
  g.fillStyle='#0f172a';g.beginPath();g.moveTo(s*.34,-s*.03);g.lineTo(s*.4,0);g.lineTo(s*.34,s*.03);g.closePath();g.fill();g.fillStyle='#f472b6';g.fillRect(-s*.44,-s*.08,s*.08,s*.16)}
 g.restore()}
return{INK,PALE,OK,BAD,EDGE,SEL,FONT,ENDS,FOUR,JARWORDS,STEMS,FIX,FIXWHY,ASK5,RUNS,runWhy,QUIZ,SLIP,INTRO,ALT,DONE,GOALS,rbox,cut,pic}})();
