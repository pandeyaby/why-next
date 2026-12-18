/* Data for flaghappnow (What is happening now? is jumping, are sleeping; English, Speaking & Listening, ages 3-4).
   To say what is happening right now, use a helper word and a doing word ending in -ing: the dog is jumping, the birds
   are flying. Use is for one (he is, she is, it is) and are for more than one (they are); I am and you are. Keep the
   helper word in: 'dog jumping' leaves it out. 'is jumping' says it is going on now; 'jumped' says it already happened.
   Brown (1973) A First Language: -ing is one of the first grammatical morphemes children use, and is/are come later, so
   young children often say 'dog jumping' or 'she running' for a while. DfE (2021) Development Matters, Communication and
   Language, 3 and 4 year olds: 'Use longer sentences of four to six words'; NC (2013) English Appendix 2 Year 1. */
const NOWKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],sky:['#e0f2fe','#1e293b'],grass:['#bbf7d0','#14532d'],
 dog:['#b45309','#d97706'],cat:['#6b7280','#9ca3af'],bird:['#2563eb','#60a5fa'],duck:['#eab308','#facc15'],boy:['#7c3aed','#a78bfa'],
 girl:['#db2777','#f472b6'],skin:['#fcd9b6','#f5c9a0'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],helper:['#047857','#6ee7b7'],
 ing:['#b45309','#fcd34d'],ted:['#a16207','#d97706'],slot:['#fef3c7','#334155']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* what is happening now: who, how many (1 = is, more = are), the -ing doing word, the picture */
const NOW=[{who:'dog',n:1,ing:'jumping',pic:'jump'},{who:'birds',n:3,ing:'flying',pic:'fly'},{who:'cat',n:1,ing:'sleeping',pic:'sleep'},
 {who:'ducks',n:2,ing:'swimming',pic:'swim'}];
const say=(W,h)=>`The ${W.who} ${h} ${W.ing}.`;
/* build scenes: drag or tap the helper, then the -ing word */
const BUILD=[NOW[0],NOW[1],NOW[2]];
const HELP=['is','are','am'];
/* now or already happened: pic shows the action going on, or finished */
const WHEN=[{who:'dog',pic:'jump',now:'The dog is jumping.',past:'The dog jumped.',ask:'now',show:'going'},
 {who:'cat',pic:'sleep',now:'The cat is sleeping.',past:'The cat slept.',ask:'past',show:'done'},
 {who:'boy',pic:'run',now:'The boy is running.',past:'The boy ran.',ask:'now',show:'going'},
 {who:'girl',pic:'eat',now:'The girl is eating.',past:'The girl ate.',ask:'past',show:'done'}];
/* Ted the teddy: s = what Ted says, fix = the right sentence, a = true if Ted is right */
const TED=[{s:'The dog is jumping.',fix:'The dog is jumping.',a:true,tag:'ok'},
 {s:'Dog jumping.',fix:'The dog is jumping.',a:false,tag:'helper'},
 {s:'The birds is flying.',fix:'The birds are flying.',a:false,tag:'many'},
 {s:'The cat are sleeping.',fix:'The cat is sleeping.',a:false,tag:'one'},
 {s:'The ducks are swimming.',fix:'The ducks are swimming.',a:true,tag:'ok'}];
const HEAD=['What is happening now?','Build the sentence','One is, more than one are','Now, or already happened?','Is Ted right?'];
const DONE=['The dog is jumping. The birds are flying.','You built 3 sentences about now.','is for one, are for more than one.','is jumping means now. jumped means before.','You can say what is happening now.'];
const SAY=['Look at the pictures. Tap a picture, or drag it up, to hear and see what is happening now.',
 'Build the sentence. Drag the helper word is or are into the first gap, then the -ing word into the second gap. Or tap the words.',
 'Look: one, or more than one? Drag is or are into the gap, or tap it.',
 'Look at the picture. Is it happening now, or did it already happen? Tap the sentence that fits.',
 'Ted the teddy says a sentence. Is Ted right, or not right?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'The dog is jumping right now. Which sentence says it?',a:'The dog is jumping.',o:[['Dog jumping.','helper'],['The dog jumped.','past']]},
 {q:'Three birds are flying now. Which sentence says it?',a:'The birds are flying.',o:[['The birds is flying.','many'],['Birds flying.','helper']]},
 {q:'One cat is sleeping now. Which helper word fits: The cat ___ sleeping?',a:'is',o:[['are','one'],['am','am']]},
 {q:'Which word goes with I: I ___ running?',a:'am',o:[['is','iam'],['are','iam']]},
 {q:'The dog jumped a minute ago. Which sentence tells what already happened?',a:'The dog jumped.',o:[['The dog is jumping.','now'],['The dog jumping.','helper']]},
 {q:'What is missing in "Cat sleeping"?',a:'The helper word is: The cat is sleeping.',o:[['Nothing, it is fine','helper'],['The word are: Cat are sleeping','one']]}];
return{TONE,FONT,NOW,say,BUILD,HELP,WHEN,TED,HEAD,DONE,SAY,QS}})();
