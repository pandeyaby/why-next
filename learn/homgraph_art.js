/* Data for flaghomgraph (Homographs: same spelling, different sound; English, Phonics & Word Reading, ages 8-9):
   colours, the sound pairs (each with a rhymes-with cue and a tiny picture), the sentences for choosing a sound, the
   read-on-and-fix sentences, the noun-verb stress pairs, the homograph-or-homophone cards, scene text and challenge
   questions. Sounds and stress follow Cambridge Dictionary (record, present, object, desert, permit, tear, wind, bow,
   lead, read, close); the reading habit is CCSS RF.3.4c / RF.4.4c ('use context to confirm or self-correct word
   recognition and understanding, rereading as necessary'). */
const HGKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],line:['#94a3b8','#64748b'],
 afill:['#e0f2fe','#0c4a6e'],aln:['#0369a1','#7dd3fc'],bfill:['#fef3c7','#713f12'],bln:['#b45309','#fcd34d'],word:['#9d174d','#f9a8d4'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],ondot:['#ffffff','#1e293b']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* a homograph and its two sounds: [word, [cue A, meaning A, picture A], [cue B, meaning B, picture B]] */
const PAIRS={tear:['tear',['rhymes with ear','water from your eye','drop'],['rhymes with air','a rip','rip']],
 wind:['wind',['rhymes with pinned','moving air','gust'],['rhymes with find','turn round and round','key']],
 bow:['bow',['rhymes with go','a knot with loops','ribbon'],['rhymes with cow','bend to say thank you','bend']],
 lead:['lead',['rhymes with need','go first, or a dog\'s strap','lead'],['rhymes with bed','the grey part of a pencil','pencil']],
 read:['read',['rhymes with need','now, or every day','book'],['rhymes with bed','in the past, already done','done']],
 close:['close',['rhymes with nose','shut it','door'],['rhymes with dose','near','near']]};
/* scene 2 sentences: [before, word, after, right sound 0/1, the clue word, why] */
const SENT=[['The',"wind",'blew my hat off.',0,'blew','Wind that blows is moving air, said like pinned.'],
 ['A',"tear",'ran down his cheek.',0,'cheek','A tear on your cheek is water from your eye, said like ear.'],
 ['','Wind','up the toy car, then let it go.',1,'up','To wind up a toy you turn the key round and round, said like find.'],
 ['There is a',"tear",'in my coat.',1,'coat','A tear in a coat is a rip, said like air.'],
 ['She has a red',"bow",'in her hair.',0,'hair','A bow in your hair is a knot with loops, said like go.'],
 ['At the end of the show, take a',"bow",'and smile.',1,'show','After a show you bend to say thank you: a bow said like cow.']];
/* scene 3: [words before, word, words after it that are shown, the hidden rest with the clue, right sound, why] */
const READON=[['I','read','the whole book','last night.',1,'Last night is the past, so it is read said like bed.'],
 ['We need more','lead','','for our pencils.',1,'Pencils have lead said like bed: the grey part that writes.'],
 ['I saw a big','tear','','in the tent.',1,'A tear in a tent is a rip, said like air.'],
 ['Please','close','','the door: it is cold.',0,'Close the door means shut it, so close is said like nose.']];
/* scene 4: [sentence before, word, sentence after, syllables, loud syllable, noun or verb, why] */
const STRESS=[['I broke the world','record','.',['re','cord'],0,'noun','The record is a thing, a noun, so the first part is loud: RE-cord.'],
 ['Press the red button to','record','the song.',['re','cord'],1,'verb','To record is a doing word, a verb, so the second part is loud: re-CORD.'],
 ['Gran gave me a birthday','present','.',['pre','sent'],0,'noun','A present is a thing you get, a noun: PRE-sent.'],
 ['Next week we','present','our project to the class.',['pre','sent'],1,'verb','To present is to show it to people, a verb: pre-SENT.'],
 ['I do not','object','to the plan.',['ob','ject'],1,'verb','To object is to say no to it, a verb: ob-JECT.']];
/* scene 5 cards: [text, 0 homograph / 1 homophone, why] */
const CARDS=[['wind and wind',0,'Same spelling, two sounds: the wind blows, and you wind a key. A homograph.'],
 ['sea and see',1,'Same sound, two spellings: the sea, and I see. Homophones.'],
 ['tear and tear',0,'Same spelling, two sounds: a tear like ear and a tear like air. A homograph.'],
 ['knight and night',1,'Same sound, two spellings. Homophones.'],
 ['a REcord and to reCORD',0,'Same spelling, the loud part moves. A homograph.'],
 ['pair and pear',1,'Same sound, two spellings. Homophones.']];
const BOXES=['Homograph: same spelling, two sounds','Homophone: same sound, two spellings'];
const HEAD=['One spelling, two sounds. Tap each sound bubble to see what tear means.',
 'Read the whole sentence. Then drag the word to the right sound, or tap a sound.',
 'Choose a sound, then read on. If it does not make sense, go back and fix it.',
 'Which part of the word is loud? Drag the loud dot onto it, or tap a part.',
 'Homograph or homophone? Drag each card to a box, or tap a card and then a box.'];
const TELL=['The word tear with two sound bubbles: rhymes with ear, and rhymes with air.',
 'A sentence with one word picked out in pink, and two sound bubbles below it.',
 'Half a sentence ending in a tricky word, two sound buttons, and the rest of the sentence hidden.',
 'A sentence with a two-part word. Each part is a box, and a big loud dot waits below.',
 'Six cards with word pairs and two boxes: Homograph and Homophone.'];
const WON=['tear has one spelling but two sounds, and each sound has its own meaning.',
 'The letters did not tell you the sound. The other words in the sentence did.',
 'Good readers read on, and if the sentence does not make sense, they go back and fix the sound.',
 'A thing (noun) is loud at the front: a RE-cord. A doing word (verb) is loud at the back: to re-CORD.',
 'Homographs: same spelling, two sounds. Homophones: same sound, two spellings.'];
const QS=[{q:'"The wind was so strong the tree fell." How do you say wind?',a:'Like pinned: moving air',o:[['Like find: turn round','find'],['You cannot tell','cannot']]},
 {q:'Sam reads "I read it" like reed, then sees "yesterday". What should he do?',a:'Go back and say it like red',o:[['Keep going: it is close enough','keep'],['Skip the word','skip']]},
 {q:'"Press play to record." Which part of record is loud?',a:'re-CORD, because it is a verb',o:[['RE-cord','nounverb'],['Both the same','same']]},
 {q:'Which pair is a homograph?',a:'a bow in your hair and take a bow',o:[['sea and see','homophone'],['cat and hat','rhyme']]},
 {q:'"I got a lovely present." Which part of present is loud?',a:'PRE-sent, because it is a thing',o:[['pre-SENT','verbnoun'],['Both the same','same']]},
 {q:'How do you know which way to say a homograph?',a:'Read the rest of the sentence for clues',o:[['Always say the first way you learned','first'],['Look at the spelling','spell']]}];
/* challenge feedback: the reply to a wrong answer names the slip */
function slipFor(tag){let m='Read the rest of the sentence and look for the clue.';
 if(tag==='find')m='Wind like find is a doing word: wind up a toy. Here the wind is strong and knocks a tree down, so it is moving air.';
 if(tag==='cannot')m='The word alone cannot tell you, but the sentence can: strong and fell point to moving air.';
 if(tag==='keep')m='Yesterday means the past, and the past of read is said like red. Close enough changes the meaning, so fix it.';
 if(tag==='skip')m='Skipping loses the meaning. Go back and try the other sound until the sentence makes sense.';
 if(tag==='nounverb')m='Here record is a doing word: to record. Verbs in these pairs are loud at the back: re-CORD.';
 if(tag==='verbnoun')m='A present you get is a thing, a noun. Nouns in these pairs are loud at the front: PRE-sent.';
 if(tag==='same')m='Say it aloud: one part is always louder. Which one depends on noun or verb.';
 if(tag==='homophone')m='sea and see sound the same but are spelt differently. That makes them homophones, not homographs.';
 if(tag==='rhyme')m='cat and hat are different words that rhyme. A homograph is one spelling with two sounds.';
 if(tag==='first')m='The first way you learned can be wrong for this sentence. Check the other words.';
 if(tag==='spell')m='Both sounds have the same spelling, so the spelling cannot tell you. The sentence can.';
 return m}
return{PAL,FACE,PAIRS,SENT,READON,STRESS,CARDS,BOXES,HEAD,TELL,WON,QS,slipFor}})();
