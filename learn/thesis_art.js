/* Data for flagthesis (Writing an argument with a clear thesis; English, ages 14-16). An analytical or argumentative
   essay is controlled by one thesis: a debatable position (not a fact, an announcement or a vague label), usually with
   the reasons that will prove it. Each topic sentence makes a point that advances the thesis (not a plot summary),
   each point is backed by a quotation that actually proves it, and the conclusion answers "so what?" rather than
   repeating the thesis. Harvard College Writing Center, "Developing a Thesis"; Purdue OWL, "Tips and Examples for
   Writing Thesis Statements"; UNC Writing Center, "Conclusions" (the "So what?" game); AQA GCSE English Literature
   8702 AO1 (critical style, informed personal response, quotations to support interpretations). Macbeth quotations
   are from the Folger Shakespeare text, with act and scene. */
const THESKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: what kind of sentence is it? bins: 0 fact, 1 announcement, 2 too vague, 3 arguable thesis */
const SORTS={arg:{bins:['Fact','Announcement','Too vague','Arguable thesis'],cards:[
  ['Macbeth is a tragedy by Shakespeare.',0,'Nobody can disagree with a fact, so there is nothing to prove.'],
  ['This essay will discuss ambition in Macbeth.',1,'It names the topic but takes no position on it.'],
  ['Macbeth is an interesting character.',2,'"Interesting" is a label, not a claim. Interesting how, and why?'],
  ['Macbeth is destroyed less by the witches than by his own ambition, which he chooses to feed.',3,'A reader could disagree (blame the witches), and it says what the essay will prove.'],
  ['Macbeth kills King Duncan in Act 2.',0,'That is plot, which is a fact. It could be evidence, not the thesis.'],
  ['I am going to look at Lady Macbeth.',1,'It announces the subject but says nothing about her.'],
  ['Ambition is bad.',2,'Too broad: it is about life, not the play, and gives no reason.'],
  ['Lady Macbeth seems stronger than her husband, but the play shows her cruelty breaking first.',3,'Debatable and specific: it sets up a "seems, but" argument the essay can prove.']]},
 /* scene 3: does the topic sentence advance the thesis (0) or only retell the plot (1)? */
 topic:{bins:['Advances the thesis','Only retells the plot'],cards:[
  ['In Act 1, Macbeth meets three witches on a heath.',1,'True, but it is plot. It makes no point about his choice.'],
  ['Macbeth\u2019s soliloquy in Act 1 shows he knows the murder is wrong before he does it.',0,'It makes a point that proves the choice is his.'],
  ['Duncan is murdered in Act 2.',1,'Retelling. Which part of the thesis does it prove?'],
  ['After Duncan\u2019s death, Macbeth orders more murders to keep the crown, so the evil is his own choice.',0,'A point that links straight back to "by his own choice".'],
  ['Banquo\u2019s ghost appears at the feast.',1,'Plot again. A topic sentence needs a point, not an event.'],
  ['Even in Act 1, "brave Macbeth" is praised for violence, so the seed of the villain is already there.',0,'It uses the text to make a point about how he becomes a villain.']]}};
/* scenes 2, 4 and 5: rounds of three options; ok marks the right one, why explains every choice */
const ROUNDS={build:[
  {label:'Concession',q:'Start with what a reader on the other side would say.',opts:[
   {s:'Although I like Macbeth,',why:'Your own feelings are not a point about the play.'},
   {s:'Although Macbeth is called \u201cbrave\u201d in Act 1,',ok:1,why:'It admits the best case for "hero", so your position looks fair and strong.'},
   {s:'Although Macbeth is a play,',why:'A fact everyone accepts is not a concession anyone would argue.'}]},
  {label:'Position',q:'Now take a side that someone could disagree with.',opts:[
   {s:'he does some things,',why:'Too vague: it takes no side.'},
   {s:'he is a character,',why:'A fact, so there is nothing to argue.'},
   {s:'he becomes a villain by his own choice,',ok:1,why:'A clear, debatable position.'}]},
  {label:'Reasons',q:'Say how the essay will prove it.',opts:[
   {s:'because he kills Duncan knowing it is wrong, then kills again to stay king.',ok:1,why:'Two reasons, and each can become a paragraph.'},
   {s:'because he is bad.',why:'Circular: "villain because bad" proves nothing.'},
   {s:'because the play is very long.',why:'Off the point: length has nothing to do with being a villain.'}]}],
 quote:[
  {label:'Topic sentence',q:'Macbeth knows the murder is wrong before he commits it.',opts:[
   {s:'\u201cFair is foul, and foul is fair\u201d (the witches, 1.1)',why:'The witches say it, about the mood of the play, not Macbeth\u2019s conscience.'},
   {s:'\u201cOut, damned spot!\u201d (Lady Macbeth, 5.1)',why:'That is Lady Macbeth\u2019s guilt, long after the murder.'},
   {s:'\u201cI have no spur / To prick the sides of my intent, but only / Vaulting ambition\u201d (Macbeth, 1.7)',ok:1,why:'He admits he has no reason except ambition, before the murder.'}]},
  {label:'Topic sentence',q:'Lady Macbeth calls on dark spirits to make her cruel.',opts:[
   {s:'\u201cCome, you spirits / That tend on mortal thoughts, unsex me here\u201d (Lady Macbeth, 1.5)',ok:1,why:'She asks spirits to take away her softness: exactly the point.'},
   {s:'\u201cIs this a dagger which I see before me\u201d (Macbeth, 2.1)',why:'Macbeth speaks it, so it cannot prove a point about her.'},
   {s:'\u201cTomorrow, and tomorrow, and tomorrow\u201d (Macbeth, 5.5)',why:'Wrong speaker and wrong moment: this is Macbeth near the end.'}]},
  {label:'Topic sentence',q:'By the end, Macbeth finds his life meaningless.',opts:[
   {s:'\u201cFor brave Macbeth\u2014well he deserves that name\u201d (the Captain, 1.2)',why:'Praise from Act 1 shows the opposite moment.'},
   {s:'\u201cLook like th\u2019 innocent flower, / But be the serpent under \u2019t\u201d (Lady Macbeth, 1.5)',why:'Advice about hiding evil, not his despair.'},
   {s:'\u201ca tale / Told by an idiot, full of sound and fury, / Signifying nothing\u201d (Macbeth, 5.5)',ok:1,why:'He says life means nothing: it proves the point.'}]}],
 end:[
  {label:'Conclusion',q:'Thesis: Macbeth becomes a villain by his own choice.',opts:[
   {s:'To sum up, Macbeth becomes a villain by his own choice, because he kills Duncan and then kills again.',why:'This only repeats the thesis. Ask: so what?'},
   {s:'Because Macbeth chooses evil while knowing it is wrong, the play warns that ambition is dangerous inside anyone, not only in witches.',ok:1,why:'It answers "so what?": why the argument matters.'},
   {s:'Also, Macduff is the real hero of the play.',why:'A brand-new claim at the end, with no evidence, weakens the essay.'}]},
  {label:'Conclusion',q:'Thesis: Phones should be kept out of classrooms because they split attention, even when face down.',opts:[
   {s:'Phones are also expensive, and some students lose them.',why:'A new point that the essay never argued.'},
   {s:'So phones should be kept out of classrooms because they split attention, even when face down.',why:'A copy of the thesis adds nothing new.'},
   {s:'If attention is what learning needs, then a phone-free room is not a punishment but a way to protect it.',ok:1,why:'It widens the point and says why it matters.'}]}]};
const ASKS=[{q:'Which of these is an arguable thesis?',a:'Scrooge changes because he fears dying alone, not because he suddenly loves people.',o:[['A Christmas Carol was published in 1843.','fact'],['This essay is about Scrooge.','announce']]},
 {q:'"Macbeth is an interesting play." What is wrong with it as a thesis?',a:'It is too vague: interesting how, and why?',o:[['It is too long','long'],['It names the play','name']]},
 {q:'Which topic sentence advances the thesis "Macbeth becomes a villain by his own choice"?',a:'Macbeth\u2019s Act 1 soliloquy shows he knows the murder is wrong.',o:[['Macbeth meets the witches in Act 1.','plot'],['Macbeth is set in Scotland.','plot']]},
 {q:'A good conclusion should\u2026',a:'say why the argument matters',o:[['repeat the thesis word for word','restate'],['add a new claim to finish strongly','newpoint']]},
 {q:'"Macbeth is a villain because he is bad." What is the problem?',a:'It is circular: the reason repeats the claim',o:[['It has no quotation','quotefirst'],['It is too short','long']]},
 {q:'Your point is "Lady Macbeth calls on spirits to make her cruel." Which quotation proves it?',a:'\u201cCome, you spirits \u2026 unsex me here\u201d',o:[['\u201cIs this a dagger which I see before me\u201d','speaker'],['\u201cFair is foul, and foul is fair\u201d','speaker']]},
 {q:'Why start a thesis with "Although \u2026"?',a:'It admits the other side, so your position looks fair and strong',o:[['It makes the sentence longer','long'],['It shows you are unsure','unsure']]},
 {q:'"This essay will discuss whether Macbeth is a hero." This sentence is\u2026',a:'an announcement, not a thesis',o:[['an arguable thesis','announce'],['a topic sentence','announce']]}];
const SLIP={fact:'A fact cannot be argued: nobody disagrees that the book came out in 1843. A thesis is a position someone could dispute.',
 announce:'It announces the topic but takes no side. A thesis says what you will prove about it.',
 long:'Length is not the problem. A thesis must be debatable and specific, with a reason.',
 name:'Naming the text is fine. The problem is that "interesting" takes no position.',
 plot:'That retells the plot. A topic sentence makes a point that proves part of the thesis.',
 restate:'Repeating the thesis tells the marker nothing new. Answer "so what?": why does the argument matter?',
 newpoint:'A new claim at the end has no evidence. Widen your own argument instead.',
 quotefirst:'A quotation will not fix it. The reason must be different from the claim: say what he does and why it shows villainy.',
 speaker:'Check who speaks it and when. Evidence must prove your point about this character at this moment.',
 unsure:'It is the opposite: dealing with the other side shows you have weighed it and still hold your view.'};
const INTRO=['Is it a thesis? Sort each sentence: a fact, an announcement, too vague, or an arguable thesis. Drag it to a box, or tap a box.',
 'Essay question: "Is Macbeth a hero or a villain?" Build a thesis one part at a time. Drag the best option into the box, or tap it.',
 'Each body paragraph opens with a topic sentence. Does it advance the thesis, or only retell the plot?',
 'A point needs proof. Pick the quotation that proves each topic sentence. Check who speaks it, and when.',
 'The conclusion must answer "So what?" Pick the conclusion that says why the argument matters.'];
const ALT=['A sentence card above four boxes: Fact, Announcement, Too vague, Arguable thesis.','A box for each part of a thesis, with three options to choose from.','The thesis at the top, a topic sentence card, and two boxes: advances the thesis or only retells the plot.','A topic sentence with three quotations to choose from.','A thesis with three possible conclusions.'];
const DONE=['A thesis takes a position someone could disagree with. Facts, announcements and vague labels do not.','Concession, position, reasons: a thesis that also maps the essay.','Every topic sentence should prove part of the thesis. Plot is only evidence.','Matching proof: the right speaker, the right moment, and words that show the point.','A conclusion answers "so what?" It does not copy the thesis or add a new claim.'];
const NUDGE=['Sort all 8 sentences.','Fill all three parts of the thesis.','Sort all 6 topic sentences.','Match a quotation to all 3 topic sentences.','Pick the best conclusion for both essays.'];
const THESIS='Macbeth becomes a villain by his own choice.';
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,SORTS,ROUNDS,ASKS,SLIP,INTRO,ALT,DONE,NUDGE,THESIS,path,wrap}})();
