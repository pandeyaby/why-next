/* Data and drawing helpers for flagwhenthen (Remembering to do something later; Learning to Learn, ages 6-7:
   prospective memory). Sources: Kvavilashvili, Messer and Ebdon (2001), Developmental Psychology 37(3): children aged
   4 to 7 forgot a planned action more often when it came in the middle of a busy activity than at its end; Gollwitzer
   and Sheeran (2006): if-then (when-then) plans help people carry out what they intend; Mahy, Moses and Kliegel (2014),
   Developmental Review: prospective memory improves through childhood, and cues at the right moment help. */
const WTKIT=(()=>{
const INK='#0f172a',LIGHT='#f1f5f9',OK='#15803d',NO='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',F='px system-ui,-apple-system,Segoe UI,sans-serif';
/* step 1: Mo's busy morning; each thing pushes the job a little further out of mind */
const DAY=[{k:'bag',t:'Hang up bag'},{k:'blocks',t:'Build blocks'},{k:'paint',t:'Paint a picture'},{k:'story',t:'Story time'}];
/* step 2: where a reminder goes; right = the place you are at the moment the job can be done */
const SPOTS=[{k:'bed',t:'Under the bed'},{k:'toybox',t:'In the toy box'},{k:'door',t:'By the front door'},{k:'table',t:'On the breakfast table'}];
const JOBS=[{k:'book',t:'Library book',job:'Take the library book to school',spot:2,
  why:{0:'Under the bed you will not see it on the way out.',1:'In the toy box it is hidden, so it reminds no one.',3:'The table is for breakfast. The book needs to go out of the door with you.'},ok:'By the front door: you see it as you go out to school.'},
 {k:'fish',t:'Fish food',job:'Feed the fish at breakfast',spot:3,
  why:{0:'Under the bed you will not see it at breakfast.',1:'In the toy box it is hidden, so it reminds no one.',2:'By the door is for going out. You feed the fish at breakfast.'},ok:'On the breakfast table: you see it just when the fish needs feeding.'}];
/* step 3: when-then plans. good = joins the job to something you will see at the right moment */
const WHENS=[{t:'Later',tag:'vague'},{t:'When I see the classroom door',tag:'ok'},{t:'When I wake up',tag:'early'},{t:'When I put my shoes on',tag:'ok2'}];
const PLANS=[{job:'Give Mrs Lee the letter',when:1},{job:'Take my sun hat outside',when:3}];
/* step 4: when should the reminder ring? */
const TIMES=[{k:'sun',t:'Breakfast'},{k:'school',t:'At school'},{k:'home',t:'Home time'},{k:'moon',t:'Bedtime'}];
const RINGS=[{job:'Water the plant when you get home',k:'plant',at:2,
  why:{0:'Too early. By home time you have forgotten again.',1:'At school there is no plant to water.',3:'Too late. The plant waited all evening, and you are tired.'}},
 {job:'Take your medicine with breakfast',k:'pill',at:0,
  why:{1:'At school you cannot take it with breakfast.',2:'Breakfast is over by home time.',3:'Bedtime is too late: it goes with breakfast.'}}];
/* step 5: the card game from the research. Name each card; hide every animal card when you see it */
const PILE=[{k:'cup',t:'cup'},{k:'dog',t:'dog',ani:1},{k:'car',t:'car'},{k:'ball',t:'ball'},{k:'cat',t:'cat',ani:1},{k:'apple',t:'apple'}];
/* step 6: reminders on the fridge; done jobs come off so the others still stand out */
const NOTES=[{t:'Give the letter',done:1},{t:'Swim bag on Saturday',done:0},{t:'Feed the fish',done:1},{t:'Book back on Friday',done:0}];
const QS=[{q:'Mo says, \u201cI will just remember.\u201d Then Mo plays all morning. What happens?',a:'Mo may forget: busy play pushes the job out',o:[['Mo remembers: Mo said so','just'],['Saying it once is enough','just']]},
 {q:'Where should the library book go the night before?',a:'By the front door',o:[['Under the bed','hidden'],['In the toy box','hidden']]},
 {q:'Which is the best plan?',a:'When I see the classroom door, I give Mrs Lee the letter',o:[['I will do it later','vague'],['When I wake up, I give Mrs Lee the letter','early']]},
 {q:'You need to water the plant when you get home. When should the reminder ring?',a:'At home time',o:[['At breakfast','early'],['At bedtime','late']]},
 {q:'You are busy naming cards and a dog card comes. The job is to hide animals. What do you do?',a:'Stop and hide the dog, then go on',o:[['Keep naming: finish first','busy'],['Hide the next card','busy']]},
 {q:'You gave Mrs Lee the letter. What do you do with the reminder note?',a:'Take it off: the job is done',o:[['Leave it up for ever','old'],['Add another one the same','old']]}];
const TXT=['Mo has a letter for Mrs Lee in the bag. Mo says, \u201cI will just remember.\u201d Tap each thing Mo does this morning, in order.',
 'A reminder works when you see it at the right moment. Drag each job to the place you will be when you can do it, or use the buttons.',
 'Make a when-then plan. Pick the WHEN that you will see just at the right moment. \u201cLater\u201d is not a moment you can see.',
 'A reminder that rings too early is forgotten again. Drag the bell to the time when you can do the job.',
 'The card game: name each card by tapping it. Your job for later: hide every animal card in the box as soon as you see it.',
 'When a job is done, take its reminder off. Then the notes left on the fridge are the jobs still to do.'];
const DESC=['Four pictures of Mo\u2019s morning in a row: hang up bag, build blocks, paint a picture, story time. A thought bubble shows the letter.',
 'Four places: under the bed, in the toy box, by the front door, on the breakfast table. Two jobs to place: the library book and the fish food.',
 'A job card and four WHEN cards: later, when I see the classroom door, when I wake up, when I put my shoes on.',
 'A day in four parts: breakfast, at school, home time and bedtime. A bell to drag to the right time for each job.',
 'A pile of picture cards: a cup, a dog, a car, a ball, a cat and an apple. Tap a card to name it. Drag an animal card to the hide box.',
 'A fridge with four reminder notes. Two jobs are done and two are still to do. Tap the notes for jobs that are done.'];
const DONE=['Story time is over and the letter is still in the bag. Mo was busy and forgot. \u201cI will just remember\u201d is not a plan.',
 'Both reminders are where you will be at the right moment.',
 'Both plans join the job to a moment you will see.',
 'Both bells ring at a time when you can do the job.',
 'Both animals hidden. You stopped in the middle of a busy game to do the job.',
 'Only jobs still to do are left on the fridge.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let line='';for(const word of String(t).split(' ')){const s=line?line+' '+word:word;if(g.measureText(s).width>w&&line){out.push(line);line=word}else line=s}if(line)out.push(line);return out}
const circ=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const box=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||3);g.fill()};
/* one picture, centred at x,y, about s pixels across */
function icon(g,k,x,y,s,dk){const u=s/10,ink=dk?LIGHT:INK;g.save();g.lineWidth=Math.max(1.5,u*.5);g.strokeStyle=ink;
 if(k==='bag'){box(g,x-3*u,y-2*u,6*u,6*u,'#1d4ed8',u);g.beginPath();g.arc(x,y-2*u,1.8*u,Math.PI,0);g.stroke();box(g,x-1.5*u,y,3*u,1.4*u,'#fde047',u*.4)}
 if(k==='blocks'){box(g,x-4*u,y+u,4*u,3*u,'#dc2626');box(g,x,y+u,4*u,3*u,'#2563eb');box(g,x-2*u,y-2.2*u,4*u,3*u,'#16a34a')}
 if(k==='paint'){box(g,x-3.5*u,y-3*u,7*u,6*u,dk?'#e2e8f0':'#ffffff',u*.5);g.strokeRect(x-3.5*u,y-3*u,7*u,6*u);circ(g,x-1.2*u,y-.5*u,1.3*u,'#f59e0b');circ(g,x+1.4*u,y+1*u,1.1*u,'#7c3aed')}
 if(k==='story'){box(g,x-4*u,y-2.5*u,3.9*u,5*u,'#0891b2',u*.4);box(g,x+.1*u,y-2.5*u,3.9*u,5*u,'#0e7490',u*.4)}
 if(k==='letter'||k==='note'){box(g,x-3.5*u,y-2.4*u,7*u,4.8*u,k==='note'?'#fde047':(dk?'#e2e8f0':'#ffffff'),u*.4);g.strokeStyle=INK;g.strokeRect(x-3.5*u,y-2.4*u,7*u,4.8*u);if(k==='letter'){g.beginPath();g.moveTo(x-3.5*u,y-2.4*u);g.lineTo(x,y+.4*u);g.lineTo(x+3.5*u,y-2.4*u);g.stroke()}}
 if(k==='bed'){box(g,x-4.5*u,y-.5*u,9*u,2.5*u,'#7c3aed');box(g,x-4.5*u,y-2.5*u,2.4*u,2*u,dk?'#e2e8f0':'#cbd5e1');box(g,x-4.5*u,y+2*u,u,1.5*u,'#4c1d95');box(g,x+3.5*u,y+2*u,u,1.5*u,'#4c1d95')}
 if(k==='toybox'){box(g,x-4*u,y-1.5*u,8*u,5*u,'#b45309',u*.5);box(g,x-4.3*u,y-2.8*u,8.6*u,1.6*u,'#78350f',u*.5)}
 if(k==='door'){box(g,x-2.6*u,y-4.2*u,5.2*u,8.4*u,'#047857',u*.5);circ(g,x+1.5*u,y,.6*u,'#fde047')}
 if(k==='table'){box(g,x-4.5*u,y-1*u,9*u,1.2*u,'#92400e');box(g,x-4*u,y,u,3.5*u,'#92400e');box(g,x+3*u,y,u,3.5*u,'#92400e');circ(g,x,y-2*u,1.3*u,dk?'#e2e8f0':'#ffffff');g.beginPath();g.arc(x,y-2*u,1.3*u,0,7);g.stroke()}
 if(k==='book'){box(g,x-3*u,y-3.5*u,6*u,7*u,'#b91c1c',u*.5);box(g,x-2*u,y-2*u,4*u,1*u,'#ffffff',u*.3)}
 if(k==='fish'){g.fillStyle='#f97316';g.beginPath();g.ellipse(x-.5*u,y,3*u,2*u,0,0,7);g.fill();g.beginPath();g.moveTo(x+2*u,y);g.lineTo(x+4*u,y-2*u);g.lineTo(x+4*u,y+2*u);g.closePath();g.fill();circ(g,x-2*u,y-.5*u,.5*u,INK)}
 if(k==='sun'){circ(g,x,y,2.2*u,'#f59e0b');for(let i=0;i<8;i++){const a=i*Math.PI/4;g.strokeStyle='#f59e0b';g.beginPath();g.moveTo(x+Math.cos(a)*3*u,y+Math.sin(a)*3*u);g.lineTo(x+Math.cos(a)*4.2*u,y+Math.sin(a)*4.2*u);g.stroke()}}
 if(k==='school'){box(g,x-4*u,y-1*u,8*u,5*u,'#dc2626');g.fillStyle='#991b1b';g.beginPath();g.moveTo(x-4.5*u,y-1*u);g.lineTo(x,y-4*u);g.lineTo(x+4.5*u,y-1*u);g.closePath();g.fill();box(g,x-u,y+1.2*u,2*u,2.8*u,'#fde047')}
 if(k==='home'){box(g,x-3.5*u,y-.5*u,7*u,4.5*u,'#2563eb');g.fillStyle='#1e3a8a';g.beginPath();g.moveTo(x-4.5*u,y-.5*u);g.lineTo(x,y-4.2*u);g.lineTo(x+4.5*u,y-.5*u);g.closePath();g.fill();box(g,x-.9*u,y+1.2*u,1.8*u,2.8*u,'#fde047')}
 if(k==='moon'){circ(g,x,y,3.4*u,'#facc15');circ(g,x+1.6*u,y-1.2*u,3*u,dk?'#1e293b':'#f8fafc')}
 if(k==='plant'){box(g,x-2*u,y+.8*u,4*u,3.2*u,'#b45309',u*.4);g.fillStyle='#16a34a';g.beginPath();g.ellipse(x-1.4*u,y-1.2*u,1.4*u,2.4*u,-.5,0,7);g.fill();g.beginPath();g.ellipse(x+1.4*u,y-1.2*u,1.4*u,2.4*u,.5,0,7);g.fill()}
 if(k==='pill'){box(g,x-2.2*u,y-1*u,4.4*u,5*u,'#ffffff',u*.6);g.strokeStyle=INK;rr(g,x-2.2*u,y-1*u,4.4*u,5*u,u*.6);g.stroke();box(g,x-1.6*u,y-3*u,3.2*u,2*u,'#0891b2',u*.4);box(g,x-1.6*u,y+.6*u,3.2*u,1.6*u,'#dc2626',u*.3)}
 if(k==='bell'){g.fillStyle='#ca8a04';g.beginPath();g.moveTo(x-3*u,y+2*u);g.quadraticCurveTo(x-3*u,y-3.5*u,x,y-3.5*u);g.quadraticCurveTo(x+3*u,y-3.5*u,x+3*u,y+2*u);g.closePath();g.fill();circ(g,x,y+2.6*u,.9*u,'#a16207')}
 if(k==='cup'){box(g,x-2.5*u,y-2.5*u,5*u,5*u,'#0891b2',u*.6);g.strokeStyle='#0891b2';g.lineWidth=u*.8;g.beginPath();g.arc(x+2.8*u,y,1.4*u,-1.4,1.4);g.stroke()}
 if(k==='car'){box(g,x-4*u,y-.5*u,8*u,2.8*u,'#dc2626',u*.6);box(g,x-2.2*u,y-2.4*u,4.4*u,2.2*u,'#dc2626',u*.6);circ(g,x-2.3*u,y+2.4*u,1.1*u,INK);circ(g,x+2.3*u,y+2.4*u,1.1*u,INK)}
 if(k==='ball'){circ(g,x,y,3*u,'#2563eb');g.strokeStyle='#ffffff';g.beginPath();g.arc(x,y,3*u,-.6,.6);g.stroke();g.beginPath();g.arc(x,y,3*u,2.5,3.7);g.stroke()}
 if(k==='apple'){circ(g,x,y+.5*u,2.8*u,'#dc2626');box(g,x-.3*u,y-3.4*u,.6*u,1.6*u,'#78350f');g.fillStyle='#16a34a';g.beginPath();g.ellipse(x+1.2*u,y-2.6*u,1.1*u,.6*u,-.4,0,7);g.fill()}
 if(k==='dog'){circ(g,x,y,2.8*u,'#a16207');g.fillStyle='#78350f';g.beginPath();g.ellipse(x-2.6*u,y-.6*u,1*u,2*u,.3,0,7);g.fill();g.beginPath();g.ellipse(x+2.6*u,y-.6*u,1*u,2*u,-.3,0,7);g.fill();circ(g,x-1*u,y-.6*u,.45*u,INK);circ(g,x+1*u,y-.6*u,.45*u,INK);circ(g,x,y+.9*u,.7*u,INK)}
 if(k==='cat'){g.fillStyle='#64748b';[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*2.6*u,y-1*u);g.lineTo(x+d*2.2*u,y-3.8*u);g.lineTo(x+d*.8*u,y-2.2*u);g.closePath();g.fill()});circ(g,x,y,2.7*u,'#64748b');circ(g,x-1*u,y-.4*u,.45*u,'#fde047');circ(g,x+1*u,y-.4*u,.45*u,'#fde047');circ(g,x,y+.8*u,.4*u,'#f472b6')}
 g.restore()}
return{DAY,SPOTS,JOBS,WHENS,PLANS,TIMES,RINGS,PILE,NOTES,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,icon}})();
