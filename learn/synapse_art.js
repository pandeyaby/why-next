/* Data for flagsynapse (Your brain changes when you practise: neuroplasticity; Learning to Learn, ages 8-9).
   Sources: Draganski et al. 2004, Nature 427 (adults who learned to juggle for 3 months showed more grey matter in
   motion areas; it shrank back after 3 months without juggling); Boyke et al. 2008, J Neurosci (the same in people
   about 60 years old); Maguire et al. 2000, PNAS (London taxi drivers: larger back part of the hippocampus);
   Roediger & Karpicke 2006, Psychological Science, Exp 2 (prose recall: read x4 83% after 5 min but 40% after a
   week; read x3 + test 78% / 56%; read + test x3 71% / 61%); Howard-Jones 2014, Nat Rev Neurosci (neuromyths, incl.
   the 10% myth); Cepeda et al. 2006 (spaced practice beats massed); Walker & Stickgold 2004 (sleep and memory).
   Link strengths in scenes 1 and 2 are a picture of the pattern, not measurements. */
const NPKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 brain:['#fce7f3','#3b1d33'],brainln:['#db2777','#f9a8d4'],cell:['#6d28d9','#6d28d9'],cellln:['#4c1d95','#ddd6fe'],link:['#7c3aed','#c4b5fd'],
 spark:['#d97706','#fcd34d'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],sel:['#2563eb','#93c5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif',MAXS=6,FLOOR=2,WEEKS=12;
/* scene 1: practise the fact 7 x 8 = 56; what each practice feels like */
const FEEL=['You have to count up in 8s. Slow!','A bit quicker. The link is getting stronger.','Quicker again.','You almost know it.','You just know it.','Fast and easy: 7 × 8 = 56!'];
/* scene 3: [plan, read/test pattern, % remembered 5 minutes later, % one week later] (Roediger & Karpicke 2006, Exp 2) */
const PLANS=[['Read it 4 times','RRRR',83,40],['Read 3 times, test once','RRRT',78,56],['Read once, test 3 times','RTTT',71,61]];
/* scene 4: [statement, fact? (1 fact, 0 myth), why] */
const MYTHS=[['Your brain changes when you learn something new',1,'Fact. Practice makes the links you use stronger, and builds new ones.'],
 ['You only use 10% of your brain',0,'Myth. Brain scans show every part is used. No part sits idle.'],
 ['Taxi drivers who learned London\'s streets grew a bigger memory area',1,'Fact. Scans found a larger back part of the hippocampus, a memory area.'],
 ['When you grow up, your brain stops changing',0,'Myth. Adults who learned to juggle showed brain changes too, even at age 60.'],
 ['Some people are born bad at maths, and practice cannot help',0,'Myth. Practice builds maths skill in every brain. Everyone starts somewhere.'],
 ['Sleep helps your brain keep what you practised',1,'Fact. While you sleep, your brain makes the day\'s learning stick.']];
/* scene 5: Maya got 4 of 10 spellings: [card, helps? , what happens] */
const NEXT=[['Test herself on the words she got wrong',1,'Testing the hard words makes those links stronger.'],
 ['Practise a little each day, not all at once',1,'Short practice spread over days lasts longer than one long go.'],
 ['Ask her teacher for a new way to learn them',1,'A better strategy plus effort is what makes practice work.'],
 ['Say "I\'m just bad at spelling" and stop',0,'Stopping means the links never get the practice. Not yet is not never.'],
 ['Read the list 10 times the night before',0,'Rereading feels easy but fades fast. Testing herself works better.']];
const HEAD=['Practise 7 × 8 = 56. Drag from one brain cell to the other, or tap Practise.','Drag the week marker along, or tap +1 week. Then review.',
 'Pick a study plan. Tap a card or drag it to the brain.','Myth or fact? Drag the card into a box, or tap a button.','Maya got 4 of 10 spellings right. Not yet! Pick the 3 things that help.'];
const TELL=['Two brain cells: 7 × 8 and 56, joined by a thin link. Practise 6 times.','A link made strong by practice, and a timeline of 12 weeks.',
 'Three study plans for the same page of facts. Try all 3.','6 cards about the brain. Sort each into myth or fact.','Maya\'s spelling test: 4 of 10. 5 cards: 3 help.'];
const WON=['Practice made the link strong. Your brain changed, not just your answer.','Use it or lose it: the link faded, and one review brought it back fast.',
 'Rereading wins after 5 minutes, but testing yourself wins a week later.','The brain keeps changing at every age, and every part of it is used.','Effort plus a good strategy: test yourself, spread it out, ask for a new way.'];
/* challenge: answer, wrong options [text, slip tag], picture */
const QS=[{q:'What happens in your brain when you practise?',a:'Links between brain cells get stronger',o:[['Nothing: brains are fixed','fixed'],['You use up brain cells','useup']],show:'link'},
 {q:'You stop practising a skill for months. What happens?',a:'The links fade, but practice brings them back',o:[['It stays just as strong','stays'],['It is gone for ever','gone']],show:'fade'},
 {q:'Which helps you remember more a week later?',a:'Testing yourself',o:[['Reading it again and again','reread'],['Reading it once','once']],show:'plan'},
 {q:'Do you only use 10% of your brain?',a:'No: every part is used',o:[['Yes, 90% is spare','ten'],['Only when you are asleep','sleep']],show:'brain'},
 {q:'Can a grown-up\'s brain still change?',a:'Yes, at any age',o:[['No, it stops at 18','stop'],['Only if they are clever','clever']],show:'brain'},
 {q:'You got 4 of 10 on a test. What helps most?',a:'Practise the ones you got wrong',o:[['Decide you are bad at it','bad'],['Reread the easy ones','easy']],show:'link'},
 {q:'Which is better for learning spellings?',a:'A little each day',o:[['All of it the night before','cram'],['Only when you feel like it','feel']],show:'plan'},
 {q:'Why did the taxi drivers\' brains change?',a:'They practised finding routes for years',o:[['They were born that way','born'],['They ate special food','food']],show:'brain'}];
return {HUE,FONT,MAXS,FLOOR,WEEKS,FEEL,PLANS,MYTHS,NEXT,HEAD,TELL,WON,QS}})();
