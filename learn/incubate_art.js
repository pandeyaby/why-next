/* Data for flagincubate (Stuck? Take a break, then come back (incubation); Learning to Learn, ages 9-10).
   Facts: Sio and Ormerod (2009), Psychological Bulletin 135(1): 94-120, a meta-analysis of 117 studies: a reliable
   positive incubation effect; longer preparation (a real first try) gave bigger effects; low cognitive demand tasks in
   the break (an easy walk, tidying) gave a stronger effect than rest or high-demand tasks. Smith and Blankenship
   (1991), American Journal of Psychology 104(1): 61-87: a misleading first idea causes fixation, and a break helps
   as that idea fades. Wagner, Gais, Haider, Verleger and Born (2004), Nature 427: 352-355: after 8 hours including
   sleep, 13 of 22 people (59%) found the hidden rule in the number reduction task, against 5 of 22 (23%) in each wake
   group; sleep did not help without the first practice. The bubble sizes in scene 2 are a picture of that ordering
   (easy break fades the stuck idea most; rest and another hard task less), not measured values.
   Compound words in the puzzles were checked in the Collins English Dictionary: starfish, swordfish, goldfish,
   starlight, goldsmith, swordsmith; snowball, football, basketball, snowman, footman, footstep; toothbrush, hairbrush,
   paintbrush, toothpaste, haircut. */
const INCKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 work:['#1d4ed8','#93c5fd'],rest:['#047857','#6ee7b7'],back2:['#7c3aed','#c4b5fd'],stuck:['#fde68a','#713f12'],stuckline:['#b45309','#fcd34d'],
 sky:['#1e3a8a','#1e1b4b'],star:['#fef9c3','#fef9c3'],moon:['#fde68a','#fde68a'],dawn:['#fed7aa','#7c2d12'],
 cur:['#be185d','#f9a8d4'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],onwork:['#ffffff','#0f172a']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: where the break goes; [key, slot label, what happens, helps?] */
const SLOTS=[['start','Before you start','A break before you start gives your mind nothing to work on. You come back to a puzzle that is just as new.',0],
 ['early','After 1 minute','After 1 minute you have not really tried yet, so there is no stuck idea to fade and nothing to come back to.',0],
 ['stuck','After 20 minutes of trying','You tried for 20 minutes and wrote down where you got stuck. Now the break lets the stuck idea fade, and you come back with fresh eyes.',1]];
/* scene 2: kinds of break; [key, label, how big the stuck idea is after it (1 = as stuck as before), what happens] */
const BREAKS=[['hard','Another hard puzzle',.7,'Another hard puzzle keeps your mind busy, so the stuck idea only fades a little.'],
 ['still','Sit still, do nothing',.62,'Sitting still helps a bit, but your mind often goes straight back to the stuck idea.'],
 ['easy','An easy walk',.25,'An easy walk leaves your mind free to wander, so the stuck idea fades the most.']];
/* scene 4: one word that goes after all three; tiles to test; the stuck idea; real compound words */
const PUZZLES=[{words:['star','sword','gold'],tiles:['light','smith','fish'],answer:'fish',stuck:'light'},
 {words:['snow','foot','basket'],tiles:['man','step','ball'],answer:'ball',stuck:'man'},
 {words:['tooth','hair','paint'],tiles:['paste','cut','brush'],answer:'brush',stuck:'paste'}];
const REAL=['starfish','swordfish','goldfish','starlight','goldsmith','swordsmith','snowball','football','basketball','snowman','footman','footstep',
 'toothbrush','hairbrush','paintbrush','toothpaste','haircut'];
/* scene 5: [card, 0 = incubation break, 1 = dodging, why] */
const CARDS=[['Tried for 20 minutes, wrote down where I was stuck, walked for 10 minutes, then went back to it',0,'A real try, an easy break and a return: that is incubation.'],
 ['Read the question once, then played games all evening',1,'One quick look is not a real try, and there was no return.'],
 ['Tried 3 ways on a hard sum, slept on it, then tried again at breakfast',0,'A real try, sleep, then a return: sleeping on it counts.'],
 ['Took a break from the problem and never went back to it',1,'A break with no return is just stopping. Set a time to come back.'],
 ['Got stuck, set a 10-minute timer, tidied my desk, then tried again',0,'Stuck after trying, an easy break and a set time to return.']];
const BINS=['Incubation break','Dodging'];
const HEAD=['Drag the Break block to the best place on the plan, or tap it, then a place.',
 'Drag a break card into the Break box. Watch the stuck idea.','Drag the moon across the sky to sleep through the night.',
 'Tap a word to test it on all three. Which one word goes after all three?','Is it an incubation break or dodging? Drag the card into a box, or tap a box.'];
const TELL=['A plan for a hard puzzle with three places a break could go: before you start, after 1 minute, or after 20 minutes of trying.',
 'A thought bubble holds a stuck idea, light. Three break cards: another hard puzzle, sit still, an easy walk.',
 'A night sky with a moon on the left. Drag the moon to the right to sleep until morning.',
 'Puzzle: star, sword, gold. Which one word goes after all three? Tiles: light, smith, fish.',
 'A card describes a break. Two boxes: incubation break and dodging.'];
const WON=['A break helps after a real try. Before you start, or after one minute, there is nothing to come back to.',
 'An easy break fades the stuck idea most. Another hard puzzle keeps it there.',
 'After sleep, 13 of 22 found the shortcut; after staying awake, 5 of 22. Sleep only helped people who had practised first.',
 'The stuck ideas (light, man, paste) each fitted only some words. That is why they kept popping back.',
 'Incubation is a real try, an easy break, then a return. No try, or no return, is dodging.'];
/* challenge: answer a, wrong options [text, slip tag] */
const QS=[{q:'When does a break help most with a hard problem?',a:'After you have really tried and got stuck',o:[['Before you start','early'],['After one quick look','quick']]},
 {q:'Which break helps most when you are stuck?',a:'An easy one, like a walk or tidying',o:[['Another hard puzzle','hard'],['Sitting still doing nothing','still']]},
 {q:'Why can a break help when you are stuck?',a:'A wrong idea that keeps popping back has time to fade',o:[['Your brain switches off completely','off'],['You forget the whole problem','forget']]},
 {q:'In the sleep study, who found the hidden shortcut most often?',a:'People who practised, then slept',o:[['People who stayed awake all night','awake'],['People who slept without practising first','nopractice']]},
 {q:'Mo is stuck after a real try. What should he do before his break?',a:'Write down where he is stuck and set a time to come back',o:[['Close the book and forget it','forgetit'],['Start a new hard problem','hard']]},
 {q:'"man" makes snowman and footman, but not basketman. What does that tell you?',a:'"man" is a wrong idea that only half fits',o:[['"man" must be the answer','halffit'],['The puzzle has no answer','noanswer']]},
 {q:'Ava looks at a puzzle for one minute, then plays games all evening. Is that incubation?',a:'No: she did not really try first or come back',o:[['Yes: any break helps','anybreak'],['Yes, if the games are hard','hard']]}];
return {HUE,FONT,SLOTS,BREAKS,PUZZLES,REAL,CARDS,BINS,HEAD,TELL,WON,QS}})();
