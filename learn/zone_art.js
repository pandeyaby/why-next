/* Data for flagzoneout (Catching your mind wandering while you read; Learning to Learn, ages 9-10): colours, the
   passage the eyes read line by line with two thoughts that pull the mind away, three caught-it pages for choosing
   the restart line, the four-paragraph page for placing checkpoints, situations that make the mind wander more or
   less, the catch-it routine, scene text and challenge questions. Sources: Schooler, Reichle and Halpern 2004;
   Reichle, Reineberg and Schooler 2010; Smallwood, Fishman and Schooler 2007; Szpunar, Khan and Schacter 2013;
   Feng, D'Mello and Graesser 2013; Unsworth and McMillan 2013; Thomson et al. 2014; Smallwood et al. 2009; Stothart, Mitchum and Yehnert 2015. */
const ZNKIT=(()=>{
const HUE={text:['#1e293b','#e2e8f0'],faint:['#64748b','#94a3b8'],rule:['#cbd5e1','#475569'],paper:['#fffdf7','#111827'],bg:['#f1f5f9','#020617'],
 eye:['#0369a1','#7dd3fc'],eyebg:['#e0f2fe','#0c4a6e'],cloud:['#fef9c3','#3f3f12'],cloudln:['#a16207','#fde047'],
 right:['#15803d','#86efac'],rightbg:['#dcfce7','#14532d'],oops:['#b91c1c','#fca5a5'],oopsbg:['#fee2e2','#450a0a'],mark:['#7c3aed','#c4b5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: the passage, and the thought that arrives at a line */
const PASSAGE=['An octopus has eight arms.','Each arm can taste what it touches.','It can change colour in a blink.',
 'It hides by matching the rocks.','If it is caught, it squirts dark ink.','Then it jets away to safety.'];
const THOUGHTS={2:'What is for tea?',4:'Was that the doorbell?'};
/* scene 1: [lines, first line the mind left, last line it missed, line where it was caught] */
const PAGES=[
 [['Volcanoes form where hot rock rises.','The melted rock is called magma.','It collects in a chamber underground.','Gas builds up and pushes on it.','Then the magma bursts out as lava.','Ash can fly high into the sky.'],2,3,4],
 [['Bees live together in a hive.','The queen lays all the eggs.','Worker bees collect nectar.','They turn the nectar into honey.','Some bees guard the door.','In winter they huddle to keep warm.'],1,3,4],
 [['The Romans built long, straight roads.','They used layers of stone and sand.','The top was curved so rain ran off.','Soldiers could march fast on them.','Some roads are still used today.','Many towns grew up along them.'],3,4,5]];
const ASTRAY=['Thinking about a party','Thinking about a game','Thinking about a friend'];
/* scene 2: four paragraphs; the mind wanders once in each test reading */
const PARAS=['How seeds travel','Seeds blown by wind','Seeds carried by animals','Seeds that float'];
const TESTS=[1,0,2];
/* scene 3: [situation, 0 more wandering / 1 less, why] */
const WHEN=[['The text is very hard for you',0,'A hard text makes the mind wander more, not less.'],
 ['You love the topic',1,'Interest holds your attention, so the mind wanders less.'],
 ['You have read for a long time without a stop',0,'The longer you go without a stop, the more the mind drifts.'],
 ['You stop to check after each paragraph',1,'Quick checks pull your mind back, so it wanders less.'],
 ['Your phone just buzzed next to you',0,'A buzz can set your mind wandering even if you do not look.'],
 ['You are worried about something',0,'Worries pull the mind away, so it wanders more.']];
const BINS=['More wandering','Less wandering'];
/* scene 4: routine cards (in the order drawn); ROUTE is the right order; JUNK is the trap */
const STEPCARD=['Go back to the first line you cannot remember','Notice: "Wait, what did I just read?"','Turn the page and hope it makes sense later',
 'Read on, and check at the end of the paragraph','Stop reading for a moment'];
const ROUTE=[1,4,0,3],JUNK=2;
const AIM=['Read the page. When a thought pulls you away, tap the cloud to catch it. Or press Next line.',
 'You just caught your mind wandering. Drag the bookmark to the line to start again, or tap that line.',
 'Tap the gaps to put a check after a paragraph. Then test your checks on three readings.',
 'Does this make your mind wander more or less? Pick a card, then a box. Or drag it.',
 'What do you do when you catch it? Put the steps in order. Drag a card to the next slot, or tap it.'];
const DESCRIBE=['A page of six lines about octopuses, with a blue eye marker on the line you are reading.',
 'A page of six lines. The grey lines went past while your mind was away. A bookmark sits at the side.',
 'A page of four paragraphs with a gap after each one. There is always a check at the end of the page.',
 'Six cards about reading, and two boxes: More wandering and Less wandering.',
 'Five step cards and four numbered slots. One card is a trap.'];
const GOT=['Your eyes kept moving while your mind was away, so those lines did not go in. Catch it, then go back.',
 'Go back to the first line you cannot remember. Not the top, and not on from where your eyes are.',
 'A check after every paragraph catches a wander early, so you only reread one paragraph.',
 'Hard or dull texts, long stretches and a buzzing phone make the mind wander more. Checks and interest make it wander less.',
 'Notice, stop, go back to the first line you lost, then read on and check again.'];
const QS=[{q:'Your eyes reached the bottom of the page, but you cannot say what it was about. What happened?',a:'Your mind wandered while your eyes kept moving',o:[['You read it, so it must have gone in','eyes'],['You are bad at reading','lazy']]},
 {q:'You catch your mind wandering on line 9. Lines 6, 7 and 8 went past while you were away. Where do you start again?',a:'Line 6',o:[['Line 9','on'],['Line 1','top']]},
 {q:'When is your mind most likely to wander?',a:'When the text is hard and you have read a long time without a stop',o:[['When you love the topic','interest'],['When you check after each paragraph','check']]},
 {q:'Where should you put your self-checks?',a:'After each paragraph',o:[['Only at the end of the chapter','end'],['Only when a teacher asks','teacher']]},
 {q:'Your phone buzzes on the table while you read. What is most likely?',a:'Your mind is more likely to wander, even if you do not look',o:[['Nothing, as long as you do not pick it up','phone'],['You will read faster','fast']]},
 {q:'Asha\'s mind wandered three times in one chapter. What does that mean?',a:'That is normal. She can catch it and go back',o:[['She is lazy','lazy'],['She should give up on the book','quit']]}];
/* challenge feedback */
/* the reply to a wrong challenge answer, naming the slip */
function whyWrong(tag){let m='Think about what your eyes and your mind were each doing.';
 if(tag==='eyes')m='Eyes moving is not proof it went in. The mind can wander while the eyes keep going.';
 if(tag==='lazy')m='Everyone\'s mind wanders when they read. It is normal, and you can catch it.';
 if(tag==='on')m='Reading on from line 9 skips lines 6, 7 and 8, which never went in.';
 if(tag==='top')m='Lines 1 to 5 went in fine. Go back only to the first line you cannot remember: line 6.';
 if(tag==='interest')m='Interest holds attention. A hard text and a long stretch with no stop make it wander more.';
 if(tag==='check')m='Checks pull your mind back, so they make it wander less, not more.';
 if(tag==='end')m='A check only at the end can mean rereading the whole chapter. Check after each paragraph.';
 if(tag==='teacher')m='You can check yourself. Ask "What did that bit say?" after each paragraph.';
 if(tag==='phone')m='Even a buzz you do not answer can pull your mind away. Put the phone in another room.';
 if(tag==='fast')m='A buzz does not speed you up. It makes your mind more likely to wander.';
 if(tag==='quit')m='Wandering is normal, not a reason to stop. Catch it and go back to the line you lost.';
 return m}
return{whyWrong,HUE,FONT,PASSAGE,THOUGHTS,PAGES,ASTRAY,PARAS,TESTS,WHEN,BINS,STEPCARD,ROUTE,JUNK,AIM,DESCRIBE,GOT,QS}})();
