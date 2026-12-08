/* Data and drawing helpers for flagformtalk (Speaking Formally and Giving Presentations; English, Speaking & Listening,
   ages 11-14). Sources: National Curriculum in England, English programme of study KS3 (DfE 2013), Spoken English:
   'using Standard English confidently in a range of formal and informal contexts', 'giving short speeches and
   presentations, expressing their own ideas and keeping to the point', 'using role, intonation, tone, volume, mood,
   silence, stillness and action to add impact'. DfE English Glossary (2013), Standard English: recognised by a small
   range of forms such as 'those books', 'I did it' and 'I wasn't doing anything'; it is not limited to any accent and
   can be formal or informal. The talk below is a made-up pupil speech to a school council. */
const FTKIT=(()=>{
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
/* step 1: a script with tappable chunks; fix = the Standard English form, why = what the slip is */
const SCRIPT=['Last term ',{k:0,t:'we was',fix:'we were',why:'Standard English: we were (not we was).'},' asked to cut waste, so ',{k:1,t:'I done',fix:'I did',why:'Standard English: I did, or I have done (not I done).'},
 ' a survey of every class. ',{k:2,t:'Them bins',fix:'Those bins',why:'Standard English: those bins (not them bins).'},' by the hall ',{k:3,t:'are always',ok:1},' full, and ',
 {k:4,t:'nobody never',fix:'nobody ever',why:'Standard English uses one negative: nobody ever (not nobody never).'},' empties them on time. ',{k:5,t:'I have',ok:1},' a plan to fix it.'];
/* step 2: three boxes */
const BOXES=[{k:'sf',t:'Standard, formal'},{k:'si',t:'Standard, informal'},{k:'ns',t:'Non-Standard'}];
const LINES=[{t:'I would like to thank the governors.',b:'sf'},{t:'Thanks loads, you lot were brilliant.',b:'si'},{t:'We was well pleased with it.',b:'ns'},
 {t:'The results suggest that most pupils agree.',b:'sf'},{t:'Honestly, it was a total disaster.',b:'si'},{t:'I ain\u2019t done nothing wrong.',b:'ns'}];
const BOXWHY={sf:'Standard grammar and careful, polite words: formal.',si:'The grammar is Standard; the words are chatty. Standard English can be informal.',ns:'It has a non-Standard form (we was, ain\u2019t, a double negative).'};
/* step 3: the talk outline with a gap at the start of each part */
const OUTLINE=[{k:'open',lab:'Opening',rest:'every classroom needs a recycling bin.'},{k:'p1',lab:'Point 1',rest:'our bins overflow by Wednesday.'},
 {k:'p2',lab:'Point 2',rest:'recycling cuts our rubbish bill.'},{k:'end',lab:'Ending',rest:'more bins mean less waste.'}];
const SIGNS=[{t:'Today I want to persuade you that',g:'open'},{t:'Firstly,',g:'p1'},{t:'My second reason is that',g:'p2'},{t:'To sum up,',g:'end'},
 {t:'As you can see in the table above,',g:null,why:'Listeners have no table above: that signpost belongs in writing.'},{t:'Anyway, so yeah,',g:null,why:'Too vague and too chatty: it tells the listener nothing about where the talk is going.'}];
/* step 4: keep to the point; off = wanders away from the talk's purpose */
const DRAFT=[{t:'Every classroom should have a recycling bin.'},{t:'My cousin\u2019s school in Leeds has a really nice canteen.',off:1},{t:'Our survey found the hall bins full by Wednesday.'},
 {t:'Paper and cans are easy to sort.'},{t:'I also think break should be longer.',off:1},{t:'Recycling would cut what we pay for rubbish.'},{t:'Plastic was first invented more than a hundred years ago.',off:1},{t:'Please vote for bins in every room.'}];
const BUDGET=40;
/* step 5: the closing words; a pause is good where an idea ends (after punctuation) */
const PAUSE='Every day, our school throws away three hundred plastic bottles. That is enough to fill this hall by July. So today, I am asking you to act.'.split(' ');
const QS=[{q:'Which of these is Standard English?',a:'We were asked to speak.',o:[['We was asked to speak.','was'],['Me and him was asked.','was']]},
 {q:'Can you speak Standard English with a strong regional accent?',a:'Yes: Standard English is grammar and words, not accent',o:[['No: you need a "posh" accent','accent'],['Only if you slow down','accent']]},
 {q:'"Honestly, it was a total disaster." What is it?',a:'Standard English, but informal',o:[['Non-Standard English','chatty'],['Formal English','formal']]},
 {q:'Why do talks need more signposts than essays?',a:'Listeners cannot go back and re-read',o:[['Talks are always longer','long'],['Signposts sound clever','clever']]},
 {q:'Your talk runs over time. What should you cut first?',a:'Sentences that wander off your point',o:[['Your reasons','reason'],['Your ending','reason']]},
 {q:'Where is the best place for a pause?',a:'Where an idea ends, such as after a full stop',o:[['In the middle of a phrase','mid'],['Never: pauses look nervous','nervous']]},
 {q:'Which is the best opening for a formal talk?',a:'Today I want to persuade you that we need more bins.',o:[['So yeah, bins and that.','chatty'],['As you can see above, bins.','written']]}];
const SLIP={was:'Check the verb: Standard English says we were and he was, never we was.',accent:'Accent is how words sound. Standard English is about grammar and words, so any accent can speak it.',
 chatty:'Look again. The grammar is Standard, so it is Standard English; the words are chatty, so it is informal.',formal:'Chatty words like honestly and total disaster are informal, even when the grammar is Standard.',
 long:'Length is not the reason. A reader can look back; a listener only hears each sentence once.',clever:'Signposts are not for show. They tell the listener where the talk is going.',
 reason:'Your reasons and ending are your point. Cut the sentences that wander off it.',mid:'A pause in the middle of a phrase splits the idea in half. Pause where an idea ends.',
 nervous:'A planned pause gives the listener time to take in a point. It sounds confident, not nervous.',written:'Listeners have nothing above to look at. That phrase belongs in writing.'};
const TXT=['You are giving a talk to the school council. Tap each phrase that is not Standard English to fix it.',
 'Standard and formal are not the same thing. Drag each line into a box, or tap a line and then a box.',
 'Listeners cannot flip back a page. Drag a signpost into each gap so they can follow the talk, or tap a signpost and then a gap.',
 'Your slot is 40 words. Tap the sentences that wander off the point to cut them.',
 'Mark your script. Tap the gaps between words to add two pauses where an idea ends.'];
const DESC=['A speech script on a card with six tappable phrases. Some are not Standard English.','Three boxes: Standard formal, Standard informal and non-Standard. Six lines to sort.',
 'A talk outline in four parts, each starting with a gap, and six signposts to place.','A draft talk of eight sentences and a word budget bar.','The closing lines of the talk, with gaps between the words where you can mark a pause.'];
const DONE=['Standard English is about grammar, not accent.','Standard English can be formal or informal.','Signposts show listeners where the talk is going.','Cut what wanders; keep every reason.','Pause where an idea ends, never mid-phrase.'];
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* lay out a list of words (plain words, or {box} items that keep their text together) across lines; returns boxes */
function flow(g,items,x,y,w,f,lh){g.font=f;const sp=g.measureText(' ').width,out=[];let cx=x,cy=y;
 items.forEach((it,i)=>{const t=typeof it==='string'?it:it.t,tw=g.measureText(t).width+(it.pad||0);if(cx>x&&cx+tw>x+w){cx=x;cy+=lh}out.push({i,it,x:cx,y:cy,w:tw,h:lh});cx+=tw+sp});return out}
/* banner at the top; below it, the last reply in green (good) or red (a slip) */
function header(g,A,S,text,good){const dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!good){const f2=`700 ${s-2}${F}`,more=wrap(g,S.msg,A.W-28,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);more.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.28));y+=more.length*(s-2)*1.28+6}return y}
function chip(g,A,r,t,st){const dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):st==='sel'?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');
 rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`700 ${A.narrow?12:14}${F}`,rows=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';rows.forEach((x,j)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(j-(rows.length-1)/2)*15))}
return{SCRIPT,BOXES,LINES,BOXWHY,OUTLINE,SIGNS,DRAFT,BUDGET,PAUSE,QS,SLIP,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,flow,header,chip}})();
