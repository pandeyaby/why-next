/* Data and drawing helpers for flagctxclue (Context clues: working out a new word; English, ages 8-10). Context clues are
   the words round an unfamiliar word that show what it means (CCSS L.3.4a, L.4.4a: definitions, examples or
   restatements; L.5.4a: contrasts). Signals: 'is' or 'means' for a definition, 'or' and a pair of commas for a
   restatement, 'but' or 'unlike' for a contrast (the meaning points the other way), 'such as' for examples. A guess is
   tested by putting it in place of the word. Some sentences give a weak clue, so check a dictionary (Beck, McKeown and
   McCaslin 1983: not all contexts are equal). Clue types after Baumann et al. 2002. Word meanings checked against the
   Oxford Learner's Dictionaries: arid (very dry), glacier (a slow-moving mass of ice), crustacean (crab, lobster,
   shrimp), tranquil (quiet and calm), timid (shy and nervous), scalding (hot enough to burn), gibbon (a small ape with
   long arms), dismal (gloomy, sad). */
const CCKIT=(()=>{
const INK='#0f172a',PAPER='#ffffff',GOOD='#15803d',WRONG='#b91c1c',LINE='#94a3b8',MARK='#1d4ed8',GOLD='#b45309',FF='px system-ui,-apple-system,Segoe UI,sans-serif';
/* strip punctuation so a tap on 'arid,' counts as 'arid' */
const bare=w=>w.toLowerCase().replace(/[^a-z']/g,'');
/* scene 1: one sentence, find the words that say what 'arid' means */
const FIND={text:'The desert is arid, or very dry, so few plants grow there.',word:'arid',want:['very','dry'],sig:'or',
 note:{the:'That word just starts the sentence.',desert:'Desert names the place that is arid. Look for words that say what arid means.',is:'Is joins the desert to arid. Read on past arid.',
  arid:'That is the new word itself. The clue is in the words round it.',so:'So tells you what happens because the desert is arid. The meaning came just before it.',few:'Few plants grow there because it is arid. That is a result, not the meaning.',
  plants:'Few plants grow there because it is arid. That is a result, not the meaning.',grow:'Few plants grow there because it is arid. That is a result, not the meaning.',there:'There points back to the desert. Look just after the word or.'}};
/* scene 2: tap the signal word that shows the kind of clue */
const SIG=[{text:'A glacier is a huge river of ice that moves very slowly.',word:'glacier',sig:['is'],kind:'Definition clue',how:'Is tells you what a glacier is: a huge, slow river of ice.'},
 {text:'Kai keeps crustaceans, such as crabs and shrimps, in a tank.',word:'crustaceans',sig:['such','as'],kind:'Example clue',how:'Such as brings examples: crabs and shrimps are crustaceans, animals with a hard outer shell and jointed legs.'},
 {text:'Unlike the noisy hall, the library was tranquil.',word:'tranquil',sig:['unlike'],kind:'Contrast clue',how:'Unlike points the other way: the opposite of noisy, so tranquil means quiet and calm.'}];
/* scene 3: a contrast clue; each meaning card is read back in place of 'timid' */
const OPP={text:'Mia was timid, but her brother was bold and loud.',word:'timid',
 cards:[{t:'shy and easily scared',ok:1,say:'Mia was shy and easily scared, but her brother was bold and loud. That makes sense: but sets two different people side by side.'},
  {t:'bold and loud',tag:'near',say:'Mia was bold and loud, but her brother was bold and loud. That makes no sense: but needs two different things. The clue points the other way.'},
  {t:'very small',tag:'look',say:'Mia was very small, but her brother was bold and loud. Small is not the opposite of bold. Timid looks a bit like tiny, but the clue is the word but.'}]};
/* scene 4: drag a guess into the gap and read the sentence again */
const SWAP={before:'The soup was',after:'so Dad waited for it to cool down.',word:'scalding',
 cards:[{t:'very hot',ok:1,say:'The soup was very hot, so Dad waited for it to cool down. It makes sense: scalding means hot enough to burn.'},
  {t:'very cold',say:'The soup was very cold, so Dad waited for it to cool down. Cold soup does not need to cool down, so this guess is wrong.'},
  {t:'tasty',say:'The soup was tasty, so Dad waited for it to cool down. Why wait for tasty soup to cool? The words cool down point to heat, so this guess is wrong.'}]};
/* scene 5: is the clue strong enough to work the word out, or weak, so check a dictionary? bin 0 strong, 1 weak */
const CARDS=[{t:'Sam saw a gibbon at the zoo.',bin:1,why:'Lots of animals live at a zoo. Nothing here says what a gibbon is, so check a dictionary.'},
 {t:'A gibbon, an ape with very long arms, swung through the trees.',bin:0,why:'The words between the commas say what a gibbon is: an ape with very long arms.'},
 {t:'It was a dismal day.',bin:1,why:'A day could be sunny, busy or dismal. Nothing says which, so check a dictionary.'},
 {t:'The day was dismal: grey, cold and wet, with nothing fun to do.',bin:0,why:'Grey, cold and wet, with nothing fun to do: dismal means gloomy and sad.'}];
const BINS=['Strong clue: work it out','Weak clue: check a dictionary'];
const QS=[{q:'The cave was murky, or dark and hard to see in. What does murky mean?',a:'Dark and hard to see in',o:[['Full of bats','skip'],['Muddy, because it sounds like mud','look']]},
 {q:'Unlike his tidy sister, Leo is slovenly. What does slovenly mean?',a:'Messy and untidy',o:[['Tidy, like his sister','near'],['Slow, because it starts like slow','look']]},
 {q:'Grandma grows legumes, such as peas, beans and lentils. What are legumes?',a:'Plants with seeds in pods, like peas and beans',o:[['Any vegetable at all','wide'],['Leg bones','look']]},
 {q:'Which word is the signal for a contrast clue?',a:'but',o:[['or','or'],['such as','eg']]},
 {q:'You guess that enormous means tiny. How do you test it in: The enormous whale was longer than a bus?',a:'Put tiny in its place and see if the sentence still makes sense',o:[['See if the two words look alike','look'],['No need: a guess is always right','nocheck']]},
 {q:'Ali felt anxious. What does this sentence tell you about anxious?',a:'Only that it is a feeling, so check a dictionary',o:[['Exactly what anxious means','weak'],['That anxious means happy','weak']]},
 {q:'You worked out a new word from one sentence. Do you know it fully now?',a:'Not yet: meeting it again in more sentences fills in the meaning',o:[['Yes: one sentence is always enough','one'],['No, so using clues is a waste of time','waste']]}];
const TXT=['A new word stops you. Do not skip it. Read the whole sentence: the words round a new word often say what it means. Tap the words that tell you what arid means.',
 'Small signal words show what kind of clue is coming. Is or means gives a definition, such as gives examples, and but or unlike gives the opposite. Tap the signal word in each sentence.',
 'A contrast clue points the other way. Tap a meaning card, or drag it onto timid, and the sentence is read again with your card in its place.',
 'Test every guess: put it where the new word was and read the sentence again. If it stops making sense, the guess is wrong. Drag a card into the gap, or tap it.',
 'Some sentences give a strong clue, and some give almost none. When the clue is weak and the word matters, check a dictionary. Drag each card into a box, or tap a card and then a box.'];
const DESC=['The sentence: The desert is arid, or very dry, so few plants grow there. Each word is a button you can tap.',
 'Three sentences, each with a new word in blue: glacier, crustaceans and tranquil. Tap the signal word in each one.',
 'The sentence: Mia was timid, but her brother was bold and loud. Three meaning cards sit below it.',
 'The sentence: The soup was scalding, so Dad waited for it to cool down. Three guess cards sit below it and a gap sits where scalding was.',
 'Four sentence cards and two boxes: strong clue, and weak clue, check a dictionary.'];
const DONE=['Very dry: the words after or say what arid means, and or is the signal.','Is for a definition, such as for examples, unlike for a contrast.',
 'Timid means shy and easily scared: but showed it is the opposite of bold and loud.','Scalding means very hot. Your test showed a wrong guess makes the sentence stop making sense.',
 'Strong clues say what a word means. With a weak clue, a dictionary tells you.'];
/* rounded box */
function box(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
/* break text into lines that fit width w */
function lines(g,t,w){const out=[];let cur='';for(const s of t.split(' ')){const n=cur?cur+' '+s:s;if(cur&&g.measureText(n).width>w){out.push(cur);cur=s}else cur=n}if(cur)out.push(cur);return out}
/* lay the words of a sentence out as tappable chips, wrapping at width w; returns one rect per word */
function chips(g,text,x0,y0,w,size){g.font=`700 ${size}${FF}`;const gap=size*.42,h=size*1.9,out=[];let x=x0,y=y0;
 text.split(' ').forEach((t,i)=>{const cw=g.measureText(t).width+size*.7;if(x>x0&&x+cw>x0+w){x=x0;y+=h+gap*.8}out.push({t,k:bare(t),i,x,y,w:cw,h});x+=cw+gap});return out}
return{INK,PAPER,GOOD,WRONG,LINE,MARK,GOLD,FF,bare,FIND,SIG,OPP,SWAP,CARDS,BINS,QS,TXT,DESC,DONE,box,lines,chips}})();
