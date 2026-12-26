/* Data and pictures for flagvote (Taking a vote: one each, counted fairly; Personal & Social, ages 6-7).
   One vote each for everyone in the choice; count with a tally; most votes wins (with two choices, more than half is a
   majority); a secret vote lets people vote for what they really want instead of copying; facts are checked, not
   voted on; a tie is broken fairly; and everyone goes along with the result. Sources: UK Parliament Education Service
   (KS1 and KS2 resources on voting and democracy); DfE (2014) Promoting fundamental British values as part of SMSC in
   schools (democracy); PSHE Association Programme of Study (2020), KS1 and KS2 Living in the wider world (belonging to
   a group, rules, making decisions together). */
const VOTEKIT=(()=>{
const HUE={ink:['#111827','#f8fafc'],mute:['#374151','#cbd5e1'],bg:['#f0fdf4','#0f172a'],card:['#ffffff','#1e293b'],line:['#6b7280','#94a3b8'],
 a:['#1d4ed8','#93c5fd'],abg:['#dbeafe','#1e3a8a'],b:['#be123c','#fda4af'],bbg:['#ffe4e6','#4c0519'],yes:['#166534','#86efac'],yesbg:['#dcfce7','#14532d'],
 oops:['#b45309','#fcd34d'],pick:['#6d28d9','#c4b5fd'],pickbg:['#ede9fe','#2e1065']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the class: [initial, name, shirt colour, skin] */
const KIDS=[['A','Ali','#2563eb','#c68642'],['B','Bea','#db2777','#f1c27d'],['C','Cal','#16a34a','#8d5524'],['D','Dev','#ea580c','#e0ac69'],['E','Eve','#7c3aed','#f6d7b0'],['F','Fin','#0891b2','#a16207']];
/* step 0: two rounds of slips to count; [choice names, the slips in the pile (0 or 1)] */
const COUNT=[[['Tag','Hide'],[0,1,0,0,1,0,1]],[['Park','Zoo'],[1,0,1,1,0,1,0,1]]];
/* step 1: who may vote. [who is in the class, the slips in the box (kid index, or 'dog'), what to tap, the slip text] */
const ONE=[{kids:[0,1,2,3,4],slips:[0,1,2,2,3,4],bad:{slip:3},say:'Cal put in two slips. One vote each, so only one of Cal\'s counts.'},
 {kids:[0,1,2,3,4],slips:[0,1,2,3],bad:{kid:4},say:'Eve is in the class but has no slip. Everyone in the choice gets a vote.'},
 {kids:[0,1,2,3,4],slips:[0,1,'dog',2,3,4],bad:{slip:2},say:'Rex the dog is not part of the class choice. Only the class votes.'}];
/* step 2: what each child really wants (0 painting, 1 football), and who copies the loud friends when hands are up */
const WISH=[0,0,1,0,1,0],LOUD=[2,4],COPY=[0,1],TWO=['Painting','Football'];
/* step 3: vote or check? [card, 0 vote or 1 check, how to check a fact] */
const ASK=[['Which game shall we play?',0,''],['Is it raining?',1,'Look out of the window.'],['What shall we call the class fish?',0,''],['How many legs has a spider got?',1,'Count them in a book: 8.'],['Which story at bedtime?',0,''],['Is the oven on?',1,'Ask a grown-up to look.']];
/* step 4: after the vote. [what happened, options [text, slip tag]; the first is right] */
const AFTER=[['Tag 4 votes, Hide 4 votes. It is a tie!',[['Vote again: just Tag or Hide','ok'],['The loudest one picks','loud'],['Tag, because it came first','first']]],
 ['Hide won. Dev wanted Tag.',[['Dev plays Hide, and asks for Tag next time','ok'],['Dev stops playing and sulks','sulk'],['Dev says the vote does not count','redo']]],
 ['Eve lost. She wants a new vote, and another, and another.',[['The vote is done. Eve can ask next time','ok'],['Keep voting until Eve wins','again'],['Let Eve pick, so she stops asking','some']]]];
/* challenge slip messages, by tag (the step slips are in flag_vote.js) */
const SLIP={fun:'The most votes wins, not the one you think is more fun. 5 is more than 3.',
 recount:'The count is clear: 5 is more than 3. Count again only if a slip was missed.',
 twice:'One vote each. Two slips from Cal means one must not count.',
 count:'Folded slips are still counted. Folding keeps your choice secret, so nobody pushes you.',
 teacher:'A secret vote is not so the teacher picks. It lets you choose freely.',
 fact:'A fact stays true however people vote. Spiders have 8 legs: check it.',
 all:'Most votes wins. With two choices, more than half is enough: 6 out of 10.',
 half:'Half of 10 is 5. 6 is more than 5, so it is more than half.'};
const HEAD=['Count the votes. Drag each slip to its box, or tap it. Then tap the winner.','One vote each! Tap the thing that is not fair.',
 'Hands up or a secret vote? Tap a kind of vote and watch the result.','Vote on it, or check it? Drag each card to a box, or tap it then a box.','After the vote: tap the fair thing to do.'];
const SAY=['Two boxes for two choices, and a pile of voting slips to count into them.','Children in the class at the top, and the voting box with their slips below.',
 'Six children with thought bubbles showing what they really want, and two buttons: hands up, or a secret vote.','Question cards, and two boxes: vote on it, or check it.',
 'What happened in a vote, and three things someone could do next.'];
const DONE=['Count every slip, then the choice with the most votes wins.','One vote each, for everyone who is part of the choice, and nobody else.',
 'With hands up, two children copied their loud friends. A secret vote showed what the class really wants.','Vote on choices and wishes. Check facts: a vote cannot make it rain.',
 'Break a tie fairly, go along with the result, and ask again another time.'];
/* challenge: question, right answer, wrong options [text, slip tag], what to draw */
const QS=[{q:'Tag has 5 votes. Hide has 3. Which game wins?',a:'Tag',o:[['Hide, it is more fun','fun'],['Nobody: count again','recount']],d:['tally',5,3]},
 {q:'Cal puts in 2 slips. What should happen?',a:'Count just 1 for Cal',o:[['Count both','twice'],['Count none for anyone','redo']],d:['slips','C','C']},
 {q:'Why fold your slip so nobody sees it?',a:'So you can vote for what you really want',o:[['So it cannot be counted','count'],['So the teacher can pick','teacher']],d:['box']},
 {q:'Can we vote on how many legs a spider has?',a:'No: we check in a book',o:[['Yes, most votes wins','fact'],['Yes, if everyone votes','fact']],d:['spider']},
 {q:'Football 4, Painting 4. What is fair?',a:'Vote again between the two',o:[['The loudest one picks','loud'],['Football, it came first','first']],d:['tally',4,4]},
 {q:'Your choice lost the vote. What do you do?',a:'Join in, and ask again next time',o:[['Stop playing','sulk'],['Say the vote does not count','redo']],d:['tally',2,6]},
 {q:'10 children vote. Swim gets 6 votes. Is that more than half?',a:'Yes: 6 is more than 5',o:[['No: it needs all 10','all'],['No: 6 is less than half','half']],d:['tally',6,4]},
 {q:'Who gets a vote for the class game?',a:'Everyone in the class, one each',o:[['Only the oldest','some'],['Only the ones who shout','loud']],d:['kids']}];
/* ---------- pictures ---------- */
function kid(k,x,y,s,K,hand,col,dark){const [ini,,shirt,skin]=K;k.save();k.fillStyle=shirt;k.beginPath();k.moveTo(x-s*.28,y);k.quadraticCurveTo(x-s*.3,y-s*.5,x,y-s*.52);k.quadraticCurveTo(x+s*.3,y-s*.5,x+s*.28,y);k.closePath();k.fill();
 k.fillStyle=skin;k.beginPath();k.arc(x,y-s*.72,s*.2,0,7);k.fill();k.fillStyle='#111827';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.07,y-s*.74,s*.025,0,7);k.fill()});
 k.strokeStyle='#111827';k.lineWidth=Math.max(1.5,s*.025);k.beginPath();k.arc(x,y-s*.68,s*.08,.4,Math.PI-.4);k.stroke();
 if(hand){k.strokeStyle=skin;k.lineWidth=s*.09;k.lineCap='round';k.beginPath();k.moveTo(x+s*.22,y-s*.42);k.lineTo(x+s*.36,y-s*.98);k.stroke();if(col){k.fillStyle=col;k.beginPath();k.arc(x+s*.37,y-s*1.02,s*.08,0,7);k.fill()}}
 k.fillStyle='#ffffff';k.font=`800 ${Math.round(s*.24)}${FONT}`;k.textAlign='center';k.textBaseline='middle';k.fillText(ini,x,y-s*.24);k.restore()}
function slip(k,x,y,w,h,txt,fill,edge,ink,px){k.save();k.fillStyle=fill;k.strokeStyle=edge;k.lineWidth=2.5;k.beginPath();k.rect(x,y,w,h);k.fill();k.stroke();
 k.beginPath();k.moveTo(x+w-12,y);k.lineTo(x+w,y+12);k.stroke();k.fillStyle=ink;k.font=`800 ${px}${FONT}`;k.textAlign='center';k.textBaseline='middle';k.fillText(txt,x+w/2,y+h/2+1);k.restore()}
function paw(k,x,y,r,col){k.save();k.fillStyle=col;k.beginPath();k.ellipse(x,y+r*.25,r*.45,r*.38,0,0,7);k.fill();[[-.45,-.25],[-.15,-.5],[.15,-.5],[.45,-.25]].forEach(([dx,dy])=>{k.beginPath();k.arc(x+dx*r,y+dy*r,r*.17,0,7);k.fill()});k.restore()}
/* tally marks: groups of five, the fifth across the four */
function tally(k,x,y,n,h,col){k.save();k.strokeStyle=col;k.lineWidth=Math.max(3,h*.08);k.lineCap='round';let cx=x;for(let i=0;i<n;i++){const g=i%5;
 if(g<4){k.beginPath();k.moveTo(cx+g*h*.22,y);k.lineTo(cx+g*h*.22,y+h);k.stroke()}else{k.beginPath();k.moveTo(cx-h*.1,y+h*.85);k.lineTo(cx+h*.76,y+h*.15);k.stroke();cx+=h*1.05}}k.restore()}
function ballotBox(k,x,y,w,h,fill,edge){k.save();k.fillStyle=fill;k.strokeStyle=edge;k.lineWidth=3;k.beginPath();k.rect(x,y,w,h);k.fill();k.stroke();k.fillStyle=edge;k.fillRect(x+w*.3,y+6,w*.4,6);k.restore()}
function spider(k,x,y,s,col){k.save();k.strokeStyle=col;k.fillStyle=col;k.lineWidth=Math.max(2,s*.03);k.beginPath();k.arc(x,y,s*.16,0,7);k.fill();
 for(let i=0;i<4;i++)[-1,1].forEach(d=>{k.beginPath();k.moveTo(x,y);k.quadraticCurveTo(x+d*s*.3,y-s*.25+i*s*.12,x+d*s*.45,y-s*.05+i*s*.14);k.stroke()});k.restore()}
return {SLIP,HUE,FONT,KIDS,COUNT,ONE,WISH,LOUD,COPY,TWO,ASK,AFTER,HEAD,SAY,DONE,QS,kid,slip,paw,tally,ballotBox,spider}})();
