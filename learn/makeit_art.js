/* Data and canvas helpers for flagmakeit (Make it, don't just read it: the generation effect; Learning to Learn,
   ages 9-10): colours, the study pairs (four to read, four to make from a clue), the facts for 'hide the key word',
   the clue-strength cards, scene text, challenge questions and small drawing helpers. The effect: words made from a
   cue are remembered better than words read whole (Slamecka and Graf 1978, JEP: Human Learning and Memory 4(6);
   Bertsch, Pesta, Wiscott and McDaniel 2007, Memory & Cognition 35(2): 86 studies, average effect size about 0.40),
   using rules such as opposites and rhymes, as in the original studies. */
const MAKEKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],aimbg:['#dbeafe','#172554'],
 read:['#6d28d9','#c4b5fd'],readbg:['#ede9fe','#2e1065'],make:['#92400e','#fcd34d'],makebg:['#fef3c7','#422006']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* study pairs: [cue, answer, rule]; the first four are read whole, the last four are made from the first letter */
const READ=[['shallow','deep','opposite'],['bread','thread','rhyme'],['thunder','lightning','go together'],['frozen','melted','opposite']];
const MAKE=[['narrow','wide','opposite'],['gloom','room','rhyme'],['nest','egg','go together'],['rough','smooth','opposite']];
const DECOY=['a','n','t','s'];
const TESTORDER=[4,0,6,2,5,1,7,3];
/* facts for 'hide the key word': [words, index of the key word, slip for a content word that is not the new fact] */
const FACTS=[['A spider has eight legs'.split(' '),3,'Spider is what the fact is about. The new part to learn is how many legs.'],
 ['Water freezes at zero degrees Celsius'.split(' '),3,'The new part to learn is the number: at what temperature does water freeze?'],
 ['The largest planet is Jupiter'.split(' '),4,'Largest and planet set up the question. The answer to learn is the planet\u2019s name.']];
const LITTLE=new Set(['a','an','the','is','at','has','of','to','and','in']);
/* clue cards: [card text, kind] kind 0 just reading, 1 making with a clue, 2 no clue for a new word */
const CLUE=[['A caterpillar turns into a pupa.',0],['A caterpillar turns into a p _ _ _.',1],['New word: a caterpillar turns into a _ _ _ _.',2],
 ['New word: a baby kangaroo is called a _ _ _ _.',2],['A baby kangaroo is called a joey.',0],['A baby kangaroo is called a j _ _ _.',1]];
const KINDS=['Just reading','Making with a clue','No clue: too hard'];
const HEAD=['Read round: read each pair once. Tap it when you have read it.','Make round: make each word from its clue. Tap the letters.','Test: what goes with each word? Think first, then check.','Tap the word to hide, to make a make-it card.','Sort each card: just reading, making with a clue, or no clue.'];
const TELL=['Four word pairs to read, like shallow and deep.','A clue word and the first letter of its partner, with letter tiles to tap.','A test card with one word. Think of its partner, then show the answer and mark yourself.','A fact written as word tiles. Tap the key word to hide it.','A study card on top and three boxes: just reading, making with a clue, no clue.'];
const WON=['Reading felt easy. Next, make words instead.','Making took more effort than reading. That effort helps you remember.','','Hide the key word: the new fact you need to make.','Use a clue that lets you make it: not the whole word, and not nothing.'];
const QS=[{q:'Which way of studying usually helps you remember more?',a:'Making the word from a clue',o:[['Reading the whole word','read'],['Reading it faster','read']]},
 {q:'Making a word felt harder than reading it. What does that mean?',a:'The effort is helping you remember',o:[['Making is worse for learning','feel'],['You should stop making','feel']]},
 {q:'Which card is a good make-it card?',a:'The heart pumps bl _ _ _',o:[['The heart pumps blood','whole'],['_ _ _ _ _ _ _ _ _ _','blank']]},
 {q:'You made a word, but it was wrong. What next?',a:'Check the answer straight away',o:[['Keep your answer','nocheck'],['Skip it and move on','nocheck']]},
 {q:'Which word should you hide in: "A spider has eight legs"?',a:'eight',o:[['has','little'],['A','little']]},
 {q:'In 86 studies, what happened on average?',a:'Made words were remembered better',o:[['Read words were remembered better','read'],['There was no difference','read']]},
 {q:'Which clue lets you make a word you just learned?',a:'Its first letter',o:[['The whole word','whole'],['No clue at all','blank']]}];
function slipFor(tag){let m='Make it from a clue, then check the answer.';
 if(tag==='read')m='Reading feels easy, but across many studies words you make yourself are remembered better.';
 if(tag==='feel')m='Harder does not mean worse. The effort of making is what makes it stick.';
 if(tag==='whole')m='With the whole word there, you are only reading. Hide part of it.';
 if(tag==='blank')m='With no clue, you cannot make a new word; you can only guess. Give a first-letter clue.';
 if(tag==='nocheck')m='Always check straight after, so a wrong try gets fixed and does not stick.';
 if(tag==='little')m='That is a little word. Hiding it gives you nothing to make. Hide the key word.';
 return m}
/* drawing helpers bound to one lab: A is the shell, C(key) gives a theme colour */
function tools(A,C){const g=()=>A.ctx;
 const box=(r,fill,line,w,rad)=>{A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);g().fillStyle=fill;g().fill();g().strokeStyle=line;g().lineWidth=w||2;g().stroke()};
 const text=(t,x,y,px,colr,al,wt)=>{const k=g();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=colr||C('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)};
 const fit=(t,w,px)=>{const k=g();k.font=`700 ${px}${FACE}`;const out=[];for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out};
 const width=(t,px,wt)=>{const k=g();k.font=`${wt||700} ${px}${FACE}`;return k.measureText(t).width};
 const top=(t,won,note,miss)=>{const px=A.narrow?17:19,rows=fit(t,A.W-44,px),h=rows.length*(px+8)+16;
  box({x:10,y:8,w:A.W-20,h},won?C('goodbg'):C('tile'),won?C('good'):C('edge'),won?3:1.5);rows.forEach((l,i)=>text(l,24,17+i*(px+8)+px/2,px,null,'left',800));
  let y=h+12;if(note&&!won){const m=fit(note,A.W-40,px-2).slice(0,3);m.forEach((l,i)=>text(l,20,y+i*(px+4)+px/2,px-2,miss?C('bad'):C('good'),'left',700));y+=m.length*(px+4)+8}return y};
 return{box,text,fit,width,top}}
return{PAL,FACE,READ,MAKE,DECOY,TESTORDER,FACTS,LITTLE,CLUE,KINDS,HEAD,TELL,WON,QS,slipFor,tools}})();
