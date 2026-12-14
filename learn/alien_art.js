/* Data for flagalien (Real or alien? Reading made-up words; English, ages 4-6).
   Sources: DfE (2013) National Curriculum in England, English Appendix 1 and Year 1 word reading: apply phonic
   knowledge and skills as the route to decode words; read accurately by blending sounds in unfamiliar words.
   Standards and Testing Agency, Phonics screening check (Year 1, every June since 2012): 40 words, half of them
   pseudo-words shown next to an alien picture so children know they are not real words. Duff, Mengoni, Bailey and
   Snowling (2015), Journal of Research in Reading 38(2): 109-123, on what the check measures. The made-up words below
   were checked against a 370,000-word English list so none is an everyday word; the builder's REAL list holds only
   everyday words a young child may know. */
const ALKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f9fafb','#0f172a'],tile:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 lit:['#fef3c7','#713f12'],good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],pick:['#6d28d9','#c4b5fd'],
 alien:['#16a34a','#4ade80'],robot:['#64748b','#94a3b8'],join:['#1d4ed8','#93c5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: [word, real?, what it means] — every word is sounded out first, then sent to the house (real) or the rocket (alien) */
const SORT=[['sun',1,'The sun shines in the sky.'],['vop',0,''],['dog',1,'A dog says woof.'],['zid',0,''],['hat',1,'You wear a hat.'],['jeb',0,'']];
/* scene 1: [alien word, what the robot said, index of the letter it got wrong, how] */
const ROBOT=[['frop','frog',3,'changed p to g'],['sneep','sleep',1,'changed n to l'],['trab','tab',1,'skipped the r'],['chom','chop',3,'changed m to p']];
/* scene 2: [word, the sound groups] — tap the gap between two letters to join them into one sound */
const JOIN=[['shum',['sh','u','m']],['cheem',['ch','ee','m']],['thock',['th','o','ck']]];
/* scene 3: alien name builder */
const START=['z','v','m'],MID=['e','i','o','u'],END=['p','g','n','sh'];
const REAL=['zip','zig','zen','veg','men','mesh','mop','mug','mush'];
/* scene 4: [word, its sounds, the three readings: right, a skipped sound, a real word that looks like it] */
const LONG=[['blim',['b','l','i','m'],['blim','bim','limb']],['stip',['s','t','i','p'],['stip','sip','step']],['pront',['p','r','o','n','t'],['pront','pont','print']]];
const HEAD=['Tap each letter to say its sound. Then is it a real word or an alien word?','The robot read the alien word wrong. Tap the letter it got wrong.',
 'Two letters can make one sound. Tap the gap between them to join them.','Make an alien name: pick a start, a middle and an end.','Tap each sound, then pick the reading that says them all.'];
const SAY=['A word on letter tiles. Below: a house for real words and a rocket for alien words.','An alien word on tiles. The robot says a real word instead.',
 'An alien word on tiles with gaps between the letters.','Three empty slots for an alien name, with letter tiles below.','A longer alien word on tiles, with three readings below.'];
const DONE=['You can read any word, real or alien: say each sound, then blend.','Every letter counts. Do not change an alien word into a real word.',
 'sh, ch, th, ck and ee are one sound each, in alien words too.','Real words mean something. Alien words do not, but you read them the same way.','Say every sound, even when two letters sit side by side: b-l-i-m, blim.'];
/* challenge: answer, wrong options [text, slip tag], what to draw */
const QS=[{q:'Which one is an alien word?',a:'zid',o:[['sun','realone'],['hat','realone']],w:'zid'},
 {q:'How do you read the alien word vop?',a:'v-o-p, vop',o:[['You cannot read it','cannot'],['Guess a word, like van','guess']],w:'vop'},
 {q:'Bo reads frop as frog. What went wrong?',a:'He changed the p to a g',o:[['Nothing: frog is fine','lexical'],['He read it too slowly','slow']],w:'frop'},
 {q:'How many sounds are in shum?',a:'3: sh, u, m',o:[['4: s, h, u, m','split'],['2: shu, m','lump']],w:'shum'},
 {q:'Which reading of blim says every sound?',a:'blim',o:[['bim','skip'],['limb','lexical']],w:'blim'},
 {q:'How do you read cheem?',a:'ch-ee-m, cheem',o:[['c-h-e-e-m','split'],['cheese','lexical']],w:'cheem'},
 {q:'How can you tell a real word from an alien word?',a:'Ask: does it mean something?',o:[['Real words are short','looks'],['Alien words look odd','looks']],w:'mop'},
 {q:'Which way do you read the sounds?',a:'Left to right',o:[['Right to left','order'],['Any way you like','order']],w:'tazz'}];
return {TONE,FONT,SORT,ROBOT,JOIN,START,MID,END,REAL,LONG,HEAD,SAY,DONE,QS}})();
