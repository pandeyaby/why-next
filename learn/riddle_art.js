/* Data for flagriddle (Riddles and jokes: one word, two meanings; English, English Thinking, ages 8-9): colours,
   the five scenes (riddles, meaning cards, sort cards, riddle frames and joke explanations), scene text and challenge
   questions. A word riddle hangs on a trick word: the question sets up one meaning and the answer switches to the
   other; some riddles use two words that sound the same (read and red, eight and ate); a joke with no second meaning is
   just silly. McGhee (1979, 2002): the riddle stage from about 6 or 7 to 10 or 11; Zipke (2008), The Reading Teacher
   62(2): 128-137: third graders taught with riddles and ambiguous words improved comprehension monitoring; CCSS
   L.3.5a. */
const RIDKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],bg:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 q:['#1d4ed8','#93c5fd'],qbg:['#dbeafe','#1e3a5f'],a:['#a21caf','#f0abfc'],abg:['#fae8ff','#4a044e'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],aim:['#c2410c','#fdba74'],pick:['#7c3aed','#c4b5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: tap the trick word; 'same' words keep their meaning, the rest are little words */
const TRICK=[{q:'What has hands but cannot clap?',a:'A clock.',w:'hands',same:'clap',m:['the hands at the end of your arms','the hands that point on a clock']},
 {q:'What has teeth but cannot bite?',a:'A comb.',w:'teeth',same:'bite',m:['the teeth in your mouth','the thin teeth of a comb']},
 {q:'What has an eye but cannot see?',a:'A needle.',w:'eye',same:'see',m:['an eye you see with','the hole in a needle for the thread']}];
/* scene 2: put each meaning where it belongs: [question meaning, answer meaning, wrong card] */
const FLIP=[{q:'Which bank has no money?',a:'A river bank.',w:'bank',cards:['a place that keeps money','the land at the side of a river','a bench in a park']},
 {q:'What has four wheels and flies?',a:'A rubbish truck.',w:'flies',cards:['moves through the air','small buzzing insects','falls down']}];
/* scene 3: sort jokes: 0 one word two meanings, 1 sounds like another word, 2 just silly */
const BINS=['Two meanings','Sounds alike','Just silly'];
const SORT=[['What has legs but cannot walk? A table.',0,'legs'],['What is black and white and read all over? A newspaper.',1,'read and red'],
 ['Why do fish live in salt water? Pepper makes them sneeze.',2,''],['What has a neck but no head? A bottle.',0,'neck'],
 ['Why is 6 afraid of 7? Because 7 8 9.',1,'eight and ate'],['Why did the elephant paint its toes red? To hide in the strawberries.',2,'']];
/* scene 4: pick the answer that makes a riddle: [answer, 'ok' | 'same' | 'none'] */
const BUILD=[{q:'What has a bark but no bite?',w:'bark',m:'a tree\u2019s rough outside',opts:[['A dog','same'],['A tree','ok'],['A cat','none']]},
 {q:'What has a ring but no finger?',w:'ring',m:'the sound a phone makes',opts:[['A phone','ok'],['A hand','same'],['A sock','none']]},
 {q:'What has a trunk but no leaves?',w:'trunk',m:'an elephant\u2019s long nose',opts:[['An oak tree','same'],['A fish','none'],['An elephant','ok']]}];
/* scene 5: pick the explanation that names both meanings */
const WHY=[{j:'Why was the maths book sad? It had too many problems.',opts:[['Problems are sums, and problems are troubles','ok'],['Maths books are sad','literal'],['It had too many pages','miss']]},
 {j:'What room has no doors or windows? A mushroom.',opts:[['It is just silly','silly'],['A room in a house, and the room at the end of mushroom','ok'],['Mushrooms grow in rooms','literal']]}];
const HEAD=['Tap the trick word: the one that means something new in the answer.','Drag each meaning to the question or the answer, or tap it, then tap a box.','Drag each joke to its box, or tap it, then tap a box.','Pick the answer that makes it a riddle.','Tap the best way to explain the joke.'];
const TELL=['A riddle with each word of the question as a button, and its answer below.','A riddle, a box for what the question makes you think, a box for what the answer means, and three meaning cards.','Six joke cards and three boxes: two meanings, sounds alike, and just silly.','A riddle question with three answer cards to choose from.','A joke and three ways to explain it.'];
const WON=['The trick word means one thing in the question and a new thing in the answer: hands, teeth and eye.','The question makes you think of one meaning. The answer switches to the other. That switch is the joke.','Two meanings: one word does two jobs. Sounds alike: two words that sound the same. Just silly: no word trick at all.','A riddle answer must switch to the other meaning. A dog has a bark and a bite, so it is no trick: a tree is.','To explain a riddle, name the trick word and say both meanings.'];
const QS=[{q:'\u2018What has a tongue but cannot talk? A shoe.\u2019 Which word does the trick?',a:'tongue',o:[['talk','verb'],['shoe','answer']]},
 {q:'\u2018What is black and white and read all over? A newspaper.\u2019 What kind of trick is it?',a:'Two words that sound the same: read and red',o:[['One word with two meanings','sametype'],['No trick: it is just silly','silly']]},
 {q:'Which answer makes \u2018What has a neck but no head?\u2019 a riddle?',a:'A bottle',o:[['A giraffe','samemean'],['A table','nomean']]},
 {q:'\u2018Why did the elephant paint its toes red? To hide in the strawberries.\u2019 Why is it funny?',a:'It is just silly: no word has two meanings',o:[['The word red has two meanings','fake2'],['Elephants really hide in strawberries','literal']]},
 {q:'Mia does not laugh at \u2018What has a bark but no bite? A tree.\u2019 What could she be missing?',a:'That bark is also the rough outside of a tree',o:[['That dogs bark','knownmean'],['That trees cannot bite','surface']]},
 {q:'\u2018Which bank has no money? A river bank.\u2019 In the question, what do you think bank means first?',a:'A place that keeps money',o:[['The side of a river','swap'],['A bench','wrongdef']]},
 {q:'\u2018Why is 6 afraid of 7? Because 7 8 9.\u2019 Which words sound the same?',a:'eight and ate',o:[['six and sticks','pair6'],['seven and heaven','pair7']]}];
function slipFor(tag){const S={verb:'Talk means the same thing for a person and a shoe. Tongue does the trick: the tongue in your mouth and the tongue of a shoe.',
 answer:'Shoe is the answer. The trick word is in the question: tongue, which a shoe has too.',
 sametype:'Read and red are two different words that sound the same. That is a sound-alike trick, not one word with two meanings.',
 silly:'There is a trick: read sounds like red, so a newspaper is black and white and \u2018red\u2019 all over.',
 samemean:'A giraffe has a neck and a head, so the answer keeps the same meaning: no switch, no riddle.',
 nomean:'A table has no neck at all. The answer needs the other meaning of neck: the thin top of a bottle.',
 fake2:'Red means one thing here: the colour. No word switches meaning, so it is a silly joke, not a word trick.',
 literal:'Elephants do not really hide in strawberries. It is funny because it is silly.',
 knownmean:'Mia already knows that dogs bark. To get the joke she needs the second meaning: the bark of a tree.',
 surface:'Trees cannot bite, but that is not the trick. The trick is that bark has two meanings.',
 swap:'The side of a river is what the answer means. The question makes you think of money first.',
 wrongdef:'A bench is not a meaning of bank. In the question you think of a bank that keeps money.',
 pair6:'Six is not in the answer. Say \u20187 8 9\u2019 aloud: seven ATE nine. Eight sounds like ate.',
 pair7:'Seven means seven both times. The trick is 8: eight sounds like ate, so seven ate nine.'};
 return S[tag]||'Find the word that does two jobs, and say both of its meanings.'}
return{PAL,FACE,TRICK,FLIP,BINS,SORT,BUILD,WHY,HEAD,TELL,WON,QS,slipFor}})();
