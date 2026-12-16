/* Data for flagethlens (Ethical Frameworks and Moral Reasoning; Personal & Social, ages 13-14).
   Three lenses: consequentialism (outcomes for everyone affected, each counting equally: Bentham, Mill 1863),
   deontology (duties and rights; Kant 1785, Groundwork: act only on a maxim you could will as a universal law, and
   treat humanity never merely as a means; Kant 1797, On a Supposed Right to Lie, the murderer at the door) and virtue
   ethics (Aristotle, Nicomachean Ethics II.6-7: a virtue is a settled trait at the mean between two vices, relative
   to the situation). The transplant case is from Thomson (1985), The Trolley Problem, Yale Law Journal 94. The
   happiness points in scene 1 are made-up units that show the method, not real measurements. */
const ETHKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#64748b','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],
 out:['#1d4ed8','#93c5fd'],duty:['#9a3412','#fdba74'],char:['#6d28d9','#c4b5fd'],track:['#cbd5e1','#334155'],band:['#bbf7d0','#166534']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const LENS=[['out','Outcomes','What happens to everyone?'],['duty','Duties','Which rule or duty applies?'],['char','Character','What would a good person do?']];
/* scene 0: should Jay tell Priya her talent-show song is not ready? [reason, lens index] */
const SORT=[['If Jay is honest now, Priya has a week to fix the song.',0],['Jay promised he would always give her his honest opinion.',1],
 ['A good friend is honest, and kind in how they say it.',2],['A white lie now could mean she is laughed at on stage.',0],
 ['Lying to a friend is wrong, even a small lie.',1],['Jay wants to be someone who is truthful but tactful.',2]];
/* scene 1: made-up happiness points per person in each period: today, at the show (next week), a month later */
const WHEN=['Today','At the show','A month later'];
const PLAN=[{name:'Tell her honestly',rows:[['Priya',[-2,3,1]],['Jay',[-1,1,1]],['Audience',[0,1,0]]]},
 {name:'Say it is great',rows:[['Priya',[2,-4,-1]],['Jay',[1,-1,-2]],['Audience',[0,-1,0]]]}];
/* scene 2: Kant's tests. [action, rule for everyone, what happens, passes?] */
const ACTS=[['Lie to get out of trouble','Everyone lies whenever a lie gets them out of trouble.','Then nobody would believe an excuse, so the lie could never work.',false],
 ['Help someone who has dropped their shopping','Everyone helps when they easily can.','Nothing breaks: everyone could live by this rule.',true],
 ['Promise to pay back £5, knowing you will not','Everyone makes promises they mean to break.','Then a promise would mean nothing, and nobody would lend you the £5.',false],
 ['Be friendly to Sam only to borrow his console','Treat a person only as a tool to get what you want.','This uses Sam merely as a means. Kant said: treat people as ends in themselves.',false]];
/* scene 3: Aristotle's mean. [virtue, too little, too much, situation, start position 0-100, what the virtue looks like here] */
const DIAL=[['Courage','Cowardice','Rashness','Older pupils are teasing a Year 7 in the corridor.',8,'Speak up calmly, or fetch a teacher.'],
 ['Generosity','Stinginess','Wastefulness','A friend is doing a sponsored run for charity, and you have £10.',88,'Give what you sensibly can.'],
 ['Truthfulness','False modesty','Boasting','A teacher asks how your group project went.',18,'Say what really went well, and what did not.']];
const LO=38,HI=62;
/* scene 4: three cases; each lens's verdict, and whether they agree */
const CASES=[{q:'A small child is lost and crying in a shopping centre. Should you help them find a member of staff?',v:['Yes: the child and parent are helped, at little cost.','Yes: we have a duty to help someone in need when we can.','Yes: a kind, responsible person would help.'],agree:true},
 {q:'A man with a knife asks where your friend is hiding. Should you lie to him?',v:['Lie: it saves your friend\'s life.','Kant: never lie, even now (you may stay silent).','Protect your friend: there is no virtue in helping a killer.'],agree:false},
 {q:'A surgeon could save five patients by taking the organs of one healthy visitor. Should she?',v:['A simple total says five lives beat one.','No: never kill an innocent or use a person only as a means.','No: a good doctor would never do this.'],agree:false}];
const HEAD=['Should Jay tell Priya her song is not ready? Drag each reason to the lens it uses.','Outcomes lens: add up everyone. Drag the slider to look further ahead, then tap the better plan.',
 'Duties lens: drag an action into the test machine. Could everyone follow it?','Character lens: drag each marker to the virtue between too little and too much.',
 'Tap each lens to see its answer. Then say: do they agree?'];
const SAY=['A reason card, and three lenses below it: Outcomes, Duties and Character.','Two plans with made-up happiness points for Priya, Jay and the audience, and a time slider below.',
 'Four action cards and a test machine that turns an action into a rule for everyone.','Three dials, each with a vice at each end and a marker to drag.',
 'A case, three lens buttons to reveal their answers, and buttons for agree and disagree.'];
const DONE=['Each lens asks its own question: outcomes for everyone, the duty or rule, or what a good person would do.','Look further ahead and count everyone: the honest plan wins once the show and its aftermath count.',
 'A rule fails Kant\'s test if it would break down when everyone follows it, or if it uses a person merely as a means.','A virtue is the right amount for the situation, between too little and too much.',
 'The lenses often agree. They split on hard cases, and then you must weigh the reasons.'];
/* challenge: question, right answer, wrong options [text, slip tag] */
const QS=[{q:'"It will make the most people better off, counting everyone equally." Which lens is this?',a:'Outcomes',o:[['Duties','dutyout'],['Character','charout']]},
 {q:'"You promised, so you keep it, even if breaking it would turn out a little better." Which lens?',a:'Duties',o:[['Outcomes','outduty'],['Character','charduty']]},
 {q:'"What would an honest, brave person do here?" Which lens?',a:'Character',o:[['Outcomes','outchar'],['Duties','dutychar']]},
 {q:'Does deontology mean doing whatever the law says?',a:'No: duties are moral rules, and a law can be unjust',o:[['Yes: duties are the laws of your country','law'],['Yes, but only for adults','law']]},
 {q:'Does consequentialism mean the ends justify any means?',a:'No: the harm the means cause is part of the outcome too',o:[['Yes: if you mean well, any action is fine','intent'],['Yes: only your own result matters','selfish']]},
 {q:'Does virtue ethics say: do whatever feels right to you?',a:'No: virtues are good habits, built by practice and judgement',o:[['Yes: follow your feelings','feel'],['Yes: do what your friends think','crowd']]},
 {q:'Kant\'s test: "Jump the lunch queue when you are in a hurry." Could everyone do it?',a:'No: if everyone jumped, there would be no queue to jump',o:[['Yes: it saves you time','outtest'],['Yes: one person does no harm','onlyme']]},
 {q:'Most people in a class poll say cheating on homework is fine. Does that make it right?',a:'No: a framework needs reasons, not a vote',o:[['Yes: the majority decides','crowd'],['Yes, if over three quarters agree','crowd']]},
 {q:'Which framework has been proved to be the right one?',a:'None: philosophers still disagree, and each catches things the others miss',o:[['Outcomes, because numbers are objective','onlyone'],['Duties, because rules are clear','onlyone']]}];
const MSG={sorted:'All 6 reasons sorted: 2 for each lens.',judged:'All 3 cases judged: they agree on the easy case and split on the two hard ones.',
 why:{out:'talks about what will happen to people',duty:'names a rule, a promise or a duty',char:'is about what kind of person to be'},
 agreeNo:'Look again: all three say yes, for different reasons.',agreeYes:'Look again: the outcomes lens says one thing and the duties lens says another.',
 okAgree:'Right: they agree, each for its own reason.',okSplit:'Right: they disagree. This is a hard case, so weigh the reasons.',tapAll:'Tap all three lenses first, then decide.'};
return {MSG,TONE,FONT,LENS,SORT,WHEN,PLAN,ACTS,DIAL,LO,HI,CASES,HEAD,SAY,DONE,QS}})();
