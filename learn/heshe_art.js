/* Data for flagheshe (He, she and they: talking about other people; English, ages 3-4).
   Third-person personal pronouns in talk: he/she for one person already named, they for two or more (and for one
   person you do not know), it for a thing; subject form before the doing word (he, she, they), object form after it
   or after to/with/for (him, her, them); possessive his, her, their. Sources: Haas and Owens (1985) ages of
   acquisition (he and she about 31-34 months; they, them, his, her about 35-40; him, their about 41-46); Rispoli
   (1998), Patterns of pronoun case error, Journal of Child Language, 1998 (her-for-she and him-for-he errors); Fitzgerald (2020), Perspectives
   of the ASHA SIGs 5(1): 55-66 (person, number, gender, case); DfE Development Matters 2021 (3 and 4 year olds). */
const HSKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 gap:['#6d28d9','#c4b5fd'],gapbg:['#f5f3ff','#2e1065'],good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],
 verb:['#1d4ed8','#93c5fd'],lit:['#fef3c7','#713f12'],line:['#9ca3af','#64748b']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* people and things: [kind, skin, hair, top colour] (kind picks the drawing; every picture also has its name written under it) */
const WHO={sam:['boy','#f1c27d','#5b3a1a','#2563eb'],mia:['girl','#8d5524','#1f1300','#db2777'],zak:['curly','#c68642','#2b1a0e','#16a34a'],
 nana:['nana','#f6d7b0','#d1d5db','#7c3aed'],grandad:['grandad','#e0ac69','#9ca3af','#b45309'],dog:['dog'],ball:['ball'],kite:['kite'],
 hat:['hat'],bag:['bag'],cup:['cup'],coat:['coat']};
const NAME={sam:'Sam',mia:'Mia',zak:'Zak',nana:'Nana',grandad:'Grandad',dog:'the dog',ball:'the ball',kite:'the kite',hat:'hat',bag:'bag',cup:'cup',coat:'coat'};
/* scenes 0, 1, 2 and 4: [who is in the picture, the sentence with _ for the gap, the right word, the word choices, the doing word to underline] */
const HE=[[['sam'],'Sam is hungry. _ wants toast.','He',['He','She']],[['nana'],'Nana has a book. _ likes reading.','She',['He','She']],
 [['grandad'],'Grandad is digging. _ found a worm.','He',['He','She']],[['mia'],'Mia is on the swing. _ goes up high.','She',['He','She']]];
const MANY=[[['mia','zak'],'Mia and Zak are playing. _ are making a tower.','They',['He','She','They','It']],[['dog'],'The dog is wet. _ shakes and shakes.','It',['He','She','They','It']],
 [['nana','grandad'],'Nana and Grandad sit down. _ are on a bench.','They',['He','She','They','It']],[['ball'],'The ball is red. _ rolls away.','It',['He','She','They','It']],
 [['sam'],'Sam is at the door. _ waves hello.','He',['He','She','They','It']]];
const CASE=[[['sam'],'_ kicked the ball.','He',['He','Him'],'kicked'],[['mia','sam'],'Mia threw the ball to _.','him',['he','him'],'threw'],
 [['mia'],'_ did it!','She',['She','Her'],'did'],[['mia','zak'],'Grandad played with _.','them',['they','them'],'played'],[['zak'],'_ is my friend.','He',['He','Him'],'is']];
/* scene 3: the parrot copies little slips; [who, the words it says, the wrong one, the fix] */
const PARROT=[[['zak'],['Him','is','my','friend.'],0,'He'],[['mia'],['Her','is','running.'],0,'She'],[['mia','zak'],['Them','are','jumping.'],0,'They'],[['sam'],['Give','it','to','he.'],3,'him.']];
const MINE=[[['sam','hat'],'It is _ hat.','his',['his','her','their']],[['nana','bag'],'It is _ bag.','her',['his','her','their']],
 [['mia','zak','kite'],'It is _ kite.','their',['his','her','their']],[['mia','cup'],'It is _ cup.','her',['his','her','their']]];
const HEAD=['Who is it? Drag he or she into the gap. Or tap a word.','One person, more than one, or a thing? Drag the word that fits.',
 'Before the doing word: he, she, they. After it: him, her, them.','The parrot copies slips. Tap the word it got wrong.','Whose is it? Drag his, her or their into the gap.'];
const SAY=['One person in a picture, a sentence with a gap, and the words he and she below.','A picture of people, an animal or a thing, a sentence with a gap, and he, she, they and it below.',
 'A picture, a sentence with a gap and the doing word underlined, and two words below.','A parrot says a sentence with one wrong word. Each word can be tapped.',
 'A person and a thing that belongs to them, a sentence with a gap, and his, her and their below.'];
const DONE=['Say he for a boy or a man, and she for a girl or a woman, once you know who it is.','They is for two or more people. It is for a thing or an animal.',
 'He, she and they come before the doing word. Him, her and them come after it, or after to and with.','You fixed the parrot: He is my friend. She is running. They are jumping. Give it to him.',
 'His, her and their say whose it is: his hat, her bag, their kite.'];
/* challenge: picture, sentence, right answer, wrong options [text, slip tag] */
const QS=[{w:['mia','zak'],q:'Mia and Zak are hungry. _ want lunch.',a:'They',o:[['She','oneperson'],['It','thing']]},
 {w:['nana','sam'],q:'Sam fell over. Nana helped _.',a:'him',o:[['he','subj'],['her','gender']]},
 {w:['mia'],q:'Which one is right?',a:'She did it.',o:[['Her did it.','obj'],['Him did it.','gender']]},
 {w:['grandad','hat'],q:'It is Grandad\'s hat. It is _ hat.',a:'his',o:[['her','gender'],['their','many']]},
 {w:['kite'],q:'The kite is up high. _ is flying.',a:'It',o:[['He','person'],['They','many2']]},
 {w:['zak'],q:'Zak is my friend. _ is kind.',a:'He',o:[['Him','obj'],['She','gender']]},
 {w:['mia','zak'],q:'Come and play with _!',a:'them',o:[['they','subj'],['him','oneperson']]},
 {w:['coat'],q:'Someone left a coat. _ will want it back.',a:'They',o:[['It','thing'],['Him','obj']]},
 {w:['nana','mia','kite'],q:'Nana and Mia have a kite. It is _ kite.',a:'their',o:[['her','oneperson'],['them','objposs']]}];
return {TONE,FONT,WHO,NAME,HE,MANY,CASE,PARROT,MINE,HEAD,SAY,DONE,QS}})();
