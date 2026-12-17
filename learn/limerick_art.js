/* Data for flaglimerick (Limericks: five lines, AABBA and a bouncy beat; English, ages 8-10).
   A limerick is a short, funny poem of five lines. Lines 1, 2 and 5 are long and rhyme with each other (A); lines 3
   and 4 are short and rhyme with each other (B): the rhyme scheme AABBA. Long lines have three strong beats and short
   lines two, in a bouncy da-da-DUM (anapaestic) rhythm: there WAS an old MAN with a BEARD. Rhyme is about the end
   sound, not the spelling: beard rhymes with weird, not with heard. Edward Lear made the form famous in A Book of
   Nonsense (1846); his "There was an Old Man with a beard" is in the public domain. The other limericks here are new. */
const LIMKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],a:['#6d28d9','#c4b5fd'],abg:['#f5f3ff','#2e1065'],
 b:['#c2410c','#fdba74'],bbg:['#fff7ed','#431407'],beat:['#0f766e','#5eead4'],beatbg:['#ccfbf1','#134e4a'],chip:['#ffffff','#0f172a']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: Lear (1846). g = rhyme group; line 1 is labelled for the child */
const LEAR=[{t:'There was an Old Man with a beard,',end:'beard',g:'A'},
 {t:'Who said, "It is just as I feared!',end:'feared',g:'A',why:'"Feared" ends like "beard": same sound, so A.'},
 {t:'Two Owls and a Hen,',end:'Hen',g:'B',why:'"Hen" does not sound like "beard". A new sound: B.'},
 {t:'Four Larks and a Wren,',end:'Wren',g:'B',why:'"Wren" rhymes with "Hen", so it is B too.'},
 {t:'Have all built their nests in my beard!"',end:'beard',g:'A',why:'"Beard" again: back to the A sound.'}];
/* scene 1: tap the strong beats */
const BEATS=[{syl:['There','was','an','old','Man','with','a','beard'],hit:[1,4,7],say:'there WAS an old MAN with a BEARD'},
 {syl:['Two','Owls','and','a','Hen'],hit:[1,4],say:'two OWLS and a HEN'}];
/* scene 2: rhyme by sound, not spelling */
const SOUND=[['feared',1,'"Feared" ends "eerd", just like "beard".'],['heard',0,'"Heard" looks like "beard", but it sounds like "bird".'],
 ['weird',1,'"Weird" ends "eerd" too. Different letters, same sound.'],['bead',0,'"Bead" has no "rd" sound at the end.'],
 ['cleared',1,'"Cleared" ends "eerd": it rhymes.'],['bear',0,'"Bear" starts like "beard" but ends "air".']];
/* scene 3: choose line 5. tags: ok, new (new rhyme), long (rhymes but breaks the beat) */
const FINISH=[{a:'tail',lines:['A dog with a very long tail','Would wag it so hard in a gale','It lifted him high,','Right up to the sky,'],
 opts:[['And then he came down on a hill.','new'],['And he landed at last in a pail.','ok'],['And after a very long time up there he came gently back down into a pail.','long']]},
 {a:'shoes',lines:['A girl who was fond of her shoes','Had seventeen pairs she could choose.','She wore them in bed,','On her hands and her head,'],
 opts:[['But at night she would line them in twos, and the next day she put on all of the shoes.','long'],['And she never once went for a ride.','new'],['And still had a few pairs to lose!','ok']]}];
/* scene 4: build AABBA. g X = does not fit */
const NEED=['A','A','B','B','A'];
const BUILD=[{t:'A frog who was learning to sing',end:'sing',g:'A'},{t:'Would croak out a song every spring.',end:'spring',g:'A'},
 {t:'The ducks flew away,',end:'away',g:'B'},{t:'The geese would not stay,',end:'stay',g:'B'},
 {t:'But the snails thought it quite a fine thing.',end:'thing',g:'A'},{t:'He sang it all summer as well.',end:'well',g:'X'}];
const SHOW=[3,0,5,2,4,1];
const HEAD=['Lear (1846). Which lines rhyme? Label lines 2 to 5.','Clap the line. Tap the strong beats.','Rhyme by sound. Which words rhyme with "beard"?',
 'Pick the best last line.','Build a limerick: tap lines in AABBA order.'];
const DONE=['A A B B A: lines 1, 2 and 5 rhyme; lines 3 and 4 rhyme.','Long lines: 3 beats. Short lines: 2 beats.',
 'Rhymes are about sound, not spelling.','Line 5 rhymes with lines 1 and 2 and keeps 3 beats.','You built a limerick: A A B B A.'];
const SAY=['A limerick by Edward Lear. Label each line A if it rhymes with beard, or B for a new sound.','Tap the strong beats in each line.',
 'Sort each word: does it rhyme with beard?','Pick the last line that rhymes with lines 1 and 2 and keeps the beat.','Tap the lines in order to build a limerick with the pattern A A B B A.',
 'Challenge: limerick questions.'];
const QS=[{q:'Which rhyme pattern does a limerick use?',a:'AABBA',o:[['ABABA','abab'],['AABBC','newend']]},
 {q:'Which word rhymes with "beard"?',a:'weird',o:[['heard','spell'],['bear','spell']]},
 {q:'How many strong beats are in a long line of a limerick?',a:'3',o:[['8: one for each part of a word','syll'],['5: one for each line','lines']]},
 {q:'Which lines of a limerick are short?',a:'Lines 3 and 4',o:[['Lines 1 and 2','short'],['Line 5','short']]},
 {q:'Line 5 of a limerick rhymes with ...',a:'lines 1 and 2',o:[['lines 3 and 4','b5'],['nothing: it is a new sound','newend']]},
 {q:'A limerick is ...',a:'a short, funny poem of five lines',o:[['a long, sad story poem','mood'],['a list of words that rhyme','list']]}];
return {TONE,FONT,LEAR,BEATS,SOUND,FINISH,NEED,BUILD,SHOW,HEAD,DONE,SAY,QS}})();
