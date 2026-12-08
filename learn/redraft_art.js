/* Data for flagredraft (Planning, Revising and Editing Writing, English, ages 11-14). One task runs through the lab:
   a letter persuading the head teacher to start a school vegetable garden. Plan (keep only ideas that serve the
   purpose and the reader), revise (cut, move, add evidence, choose words for the reader), then edit (proofread
   for spelling, punctuation and grammar), in that order. KS3 English programme of study (DfE 2013): plan, draft,
   edit and proofread, reflecting on whether the draft achieves its intended impact, restructuring, and amending
   grammar and vocabulary. Sommers (1980): student writers treat revision as changing words; experienced writers
   rework ideas and structure. Faigley and Witte (1981): surface changes versus meaning changes. Evidence card:
   Savoie-Roskos, Wengreen and Durward (2017), a systematic review of gardening programmes and children's vegetable intake. */
const REDKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const TASK='Task: a letter to your head teacher asking for a school vegetable garden. Purpose: persuade. Reader: the head.';
/* scene 1: plan. [idea, 0 use / 1 cut, why] */
const IDEAS=[['Pupils who grow vegetables are more willing to eat them',0,'A reason the head cares about: pupils\u2019 health.'],
 ['The empty patch behind the hall gets sun all afternoon',0,'It shows the plan is practical: there is a place.'],
 ['My favourite vegetable is sweetcorn',1,'True, but it does nothing to persuade the head.'],
 ['Parents have offered to help on Saturdays',0,'It answers the head\u2019s worry: who will do the work?'],
 ['Last year our class went to the zoo',1,'Off-topic: it has nothing to do with the garden.'],
 ['Science classes could use it to study plant growth',0,'It links the garden to lessons, which the head plans.'],
 ['It would be cool',1,'Too vague for this reader: it gives no reason.']];
/* scene 2: a draft paragraph. k: top = the main point, keep = support, cut = off-topic */
const DRAFT=[['The empty patch behind the hall gets sun all afternoon.','keep'],['My cousin\u2019s school has a swimming pool.','cut'],
 ['I am writing to ask for a vegetable garden at our school.','top'],['Parents have offered to help on Saturdays.','keep'],['Science classes could use it to watch plants grow.','keep']];
/* scene 3: revise words for the reader and add evidence. [option, right?, why] */
const SWAPS=[{pre:'',w:'Loads of',post:' pupils want to grow food.',opts:[['Many',1,'Clear and formal: right for a head teacher.'],['A plethora of',0,'Fancier is not better. It sounds showy; plain and formal works best.'],['Tons of',0,'Still chatty. A letter to the head needs a formal word.']]},
 {pre:'We could grow ',w:'stuff',post:' for the canteen.',opts:[['vegetables',1,'Precise: the reader knows exactly what you mean.'],['things',0,'Still vague. Name what you would grow.'],['bits',0,'Vague and chatty. Name what you would grow.']]},
 {pre:'The patch is ',w:'kinda',post:' empty now.',opts:[['mostly',1,'Formal and exact.'],['sort of',0,'Still chatty, and it makes you sound unsure.'],['kind of',0,'The same chatty phrase spelt out. Choose a formal word.']]},
 {pre:'',w:'+ Add evidence here',post:'',opts:[['A 2017 review of studies found that gardening projects can help children eat more vegetables.',1,'Evidence from research gives the head a reason to agree.'],['Everyone knows gardens are great.',0,'Not evidence: who knows it, and how?'],['I would really, really love a garden.',0,'A feeling, not evidence. The head needs a reason.']]}];
/* scene 4: proofread. Option 0 is always 'keep it as it is' */
const KEEP='Keep it as it is';
const EDITS=[{t:'Their is an empty patch behind the hall.',opts:[[KEEP,0,'\u2018Their\u2019 means belonging to them. Here you need \u2018There\u2019.'],['There is an empty patch behind the hall.',1,'Yes: \u2018there is\u2019, not \u2018their\u2019.'],['They\u2019re is an empty patch behind the hall.',0,'\u2018They\u2019re\u2019 means \u2018they are\u2019. \u2018They are is\u2019 makes no sense.']]},
 {t:'The patch gets sun all afternoon.',opts:[[KEEP,1,'Yes: this line is correct. Do not change what is right.'],['The patch get\u2019s sun all afternoon.',0,'A verb takes no apostrophe: \u2018gets\u2019 is right.'],['The patch gets sun all afternoon,',0,'A sentence ends with a full stop, not a comma.']]},
 {t:'The school should of used it years ago.',opts:[[KEEP,0,'\u2018Should of\u2019 is a slip from the sound of \u2018should\u2019ve\u2019, which means \u2018should have\u2019.'],['The school should have used it years ago.',1,'Yes: \u2018should have\u2019.'],['The school should off used it years ago.',0,'\u2018Off\u2019 is still wrong. The verb needs \u2018have\u2019.']]},
 {t:'A garden would help pupils eat well, it would also help science lessons.',opts:[[KEEP,0,'A comma cannot join two full sentences. That is a comma splice.'],['A garden would help pupils eat well. It would also help science lessons.',1,'Yes: two sentences, two full stops.'],['A garden would help pupils eat well it would also help science lessons.',0,'Now nothing separates the two sentences. Use a full stop.']]},
 {t:'The patch has lost it\u2019s grass.',opts:[[KEEP,0,'\u2018It\u2019s\u2019 means \u2018it is\u2019. \u2018Lost it is grass\u2019 makes no sense.'],['The patch has lost its grass.',1,'Yes: \u2018its\u2019 shows belonging, with no apostrophe.'],['The patch has lost its\u2019 grass.',0,'\u2018Its\u2019 never takes an apostrophe at the end.']]},
 {t:'Parents have offered to help on saturdays.',opts:[[KEEP,0,'Days of the week need a capital letter.'],['Parents have offered to help on Saturdays.',1,'Yes: capital S for a day of the week.'],['parents have offered to help on Saturdays.',0,'Now the sentence has lost the capital at its start.']]}];
/* scene 5: is each change revising or editing? */
const CHANGES=[['Cut a sentence that is off-topic',0,'Deciding what stays is revising.'],['Change \u2018their\u2019 to \u2018there\u2019',1,'Fixing a wrong word form is editing.'],
 ['Move the main point to the start',0,'Changing the order is revising.'],['Add a missing full stop',1,'Punctuation is editing.'],['Swap \u2018stuff\u2019 for \u2018vegetables\u2019',0,'Choosing words for the reader is revising, not just fixing.'],
 ['Add a fact to back up a reason',0,'Adding content is revising.'],['Give Saturday a capital S',1,'Capital letters are editing.']];
const ASKS=[{q:'You have 15 minutes left, and your letter never says what you want. What do you do first?',a:'Add the main point near the start',o:[['Check the spelling','spellfirst'],['Make the words longer and fancier','fancy']]},
 {q:'What is the difference between revising and editing?',a:'Revising improves ideas, order and word choice; editing fixes accuracy',o:[['They are the same thing','same'],['Revising only means fixing spelling','spellfirst']]},
 {q:'Which word suits a letter to a head teacher?',a:'many',o:[['loads of','chatty'],['a plethora of','fancy']]},
 {q:'Which sentence is correct?',a:'The patch has lost its grass.',o:[['The patch has lost it\u2019s grass.','itsx'],['The patch has lost its\u2019 grass.','itsx']]},
 {q:'Why might spell-check miss \u2018their\u2019 written where you meant \u2018there\u2019?',a:'Both are real words, so it is not a spelling error',o:[['Spell-check never misses anything','trust'],['Because \u2018their\u2019 is spelt wrong','trust']]},
 {q:'An idea in your plan is true but does not help persuade your reader. What should you do?',a:'Cut it',o:[['Keep it: every true idea helps','keepall'],['Make it longer','long']]},
 {q:'Which of these is a comma splice?',a:'It is sunny, the patch is empty.',o:[['It is sunny. The patch is empty.','splice'],['It is sunny and the patch is empty.','splice']]},
 {q:'Which question should you ask when you revise?',a:'Does this do its job for this reader?',o:[['Is it as long as possible?','long'],['Have I used hard words?','fancy']]}];
const SLIP={spellfirst:'Fix the big things first. There is no point polishing a sentence you may cut.',fancy:'Fancy is not better. Choose the clearest word that suits the reader.',
 same:'They are different jobs. Revising changes ideas, order and word choice; editing fixes spelling, punctuation and grammar.',chatty:'Too chatty for a head teacher. A formal reader needs formal words.',
 itsx:'\u2018Its\u2019 (belonging) has no apostrophe. \u2018It\u2019s\u2019 means \u2018it is\u2019.',trust:'Spell-check only checks spelling. \u2018Their\u2019 and \u2018there\u2019 are both real words, so read it yourself.',
 keepall:'Keep only what serves your purpose and reader. Extra ideas bury the strong ones.',splice:'That one is correct. A comma splice joins two full sentences with only a comma.',long:'Longer is not better. Ask whether each part does its job for the reader.'};
const INTRO=['Plan first. Which ideas will persuade the head? Drag each idea into Use it or Cut it, or tap it and then a box.',
 'Here is the first draft. Revise it: put the main point first and cut the sentence that does not belong. Drag sentences, or tap one and use the buttons.',
 'Keep revising. Tap each highlighted part, then choose the words that suit a head teacher, and add evidence.',
 'Now edit. Proofread each line: tap it, then keep it or choose the fix. Some lines are already right.',
 'Revising or editing? Drag each change into a box, or tap it and then a box.'];
const ALT=['Seven idea cards for a letter asking for a school garden, and two boxes: Use it and Cut it.','A draft paragraph of five sentences in a column, and a cut pile.',
 'A paragraph with three chatty words highlighted and a space for evidence, with choices for each.','Six lines of a letter to proofread, each with choices: keep it or a fix.',
 'Seven cards describing changes to a draft, and two boxes: Revise and Edit.'];
const DONE=['A plan keeps only ideas that serve the purpose and the reader.','The main point opens the paragraph, and the off-topic sentence is gone.',
 'Clear, formal words and real evidence: written for this reader.','Five slips fixed, and the correct line left alone. Spell-check would have missed most of them.',
 'Revising changes ideas, order and words. Editing fixes accuracy. Revise first, edit last.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function rows(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TASK,IDEAS,DRAFT,SWAPS,KEEP,EDITS,CHANGES,ASKS,SLIP,INTRO,ALT,DONE,rr,rows}})();
