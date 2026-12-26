/* Data and pictures for flagrevplan (Planning revision for exams; Learning to Learn, ages 14-16).
   List every topic from the specification and rate each one by a quick self-test, not by how it feels; give the
   weakest topics the most sessions but every topic at least one; spread each topic's sessions out with gaps instead of
   cramming them; leave catch-up slots because plans overrun; and re-test and re-plan every week. Sources: Dunlosky
   and Rawson (2012) Learning and Instruction 22: 271-280 (overconfidence ends study too early); Cepeda et al. (2006)
   Psychological Bulletin 132: 354-380 (distributed practice); Buehler, Griffin and Ross (1994) JPSP 67: 366-381 (the
   planning fallacy); Dunlosky et al. (2013) Psychological Science in the Public Interest 14: 4-58 (practice testing
   high utility, rereading and highlighting low). */
const REVPLANKIT=(()=>{
const HUE={ink:['#111827','#f8fafc'],mute:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],line:['#6b7280','#94a3b8'],
 r:['#b91c1c','#fca5a5'],rbg:['#fee2e2','#450a0a'],a:['#92400e','#fcd34d'],abg:['#fef3c7','#422006'],g:['#166534','#86efac'],gbg:['#dcfce7','#14532d'],
 pick:['#1d4ed8','#93c5fd'],pickbg:['#dbeafe','#1e3a8a'],oops:['#b45309','#fcd34d'],off:['#e5e7eb','#334155']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the five topics: [name, subject, how sure it feels 1-5, quick-quiz score out of 10] */
const TOP=[['Cell biology','Biology',5,4],['Quadratics','Maths',2,8],['Poetry','English',3,6],['Bonding','Chemistry',1,2],['Circuits','Physics',4,9]];
/* red 0-4, amber 5-7, green 8-10 out of 10; feelings 1-2 red, 3 amber, 4-5 green */
const band=q=>q<=4?0:q<=7?1:2,feelBand=f=>f<=2?0:f===3?1:2,BANDS=['Red','Amber','Green'],BK=['r','a','g'];
/* step 1: 12 sessions over two weeks; step 4: 8 sessions in week 2, after new quiz scores */
const SHARE=12,WEEK2=8,NEW=[6,7,8,4,9];
/* step 2: Bonding has 4 sessions in a 14-day run-up, exam on day 15 */
const SPREAD={n:4,days:14,firstBy:4,lastFrom:10};
/* step 3: 7 evenings x 2 slots; 10 sessions to place. Events knock out slots in time order */
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],NEED=10,START_FREE=[0,1,4,5];
const EVENTS=[[3,'Tue: football match runs late'],[7,'Thu: homework takes the whole evening'],[10,'Sat: family visit all day'],[11,'Sat: family visit all day']];
const HEAD=['Tap a topic to see its quiz score, then drag it (or tap a box) to Red, Amber or Green.','Share out 12 sessions with + and −. Weakest topics get the most.',
 'Bonding needs 4 sessions before the exam on day 15. Tap days to place them.','Tap slots to make them free or a session. Keep 10 sessions, then run the week.','New quiz scores after week 1. Share out 8 sessions for week 2.'];
const SAY=['Five topic cards with a feeling score and a hidden quiz score, and three boxes: red, amber and green.','Five topics with their colour and a row of session blocks, plus minus and plus buttons.',
 'A two-week calendar of 14 days, with the exam on day 15.','A week of 7 evenings with 2 slots each, and a button to run the week.','Five topics with new quiz scores and a row of session blocks for week 2.'];
const DONE=['Rate by the quiz, not the feeling: Cell biology felt easy but scored 4, and Quadratics felt hard but scored 8.','Every topic has a session, and the red topics have the most.',
 'Spaced out: a gap of 2 days or more between sessions, starting early and ending close to the exam.','No sessions lost: the free slots after busy days caught the overruns.','Re-tested and re-planned: Bonding is still weakest, so it gets the most; Poetry moved up to green.'];
/* challenge: question, right answer, wrong options [text, slip tag], what to draw */
const QS=[{q:'Chemistry feels easy, but you scored 3/10 on a quick quiz. How much time should it get?',a:'A lot: trust the quiz score',o:[['Very little: it feels easy','feel'],['None: it feels fine','feel2']],d:['card',5,3]},
 {q:'One topic gets 6 sessions. Which plan will you remember best on exam day?',a:'Spread them over three weeks',o:[['All 6 the night before','cram'],['6 hours in a row on Saturday','cram2']],d:['days']},
 {q:'What should you do in a revision session?',a:'Test yourself, then check and fix',o:[['Reread and highlight the notes','reread'],['Copy the notes out neatly','copy']],d:['test']},
 {q:'Your plan fills every slot all week. What is missing?',a:'Free catch-up slots',o:[['Nothing: full is best','packed'],['Even more sessions','more']],d:['week']},
 {q:'A topic you rated green two weeks ago now scores 5/10. What do you do?',a:'Give it more sessions next week',o:[['Leave it: it was green','stale'],['Drop it to save time','skip']],d:['card',4,5]},
 {q:'Where should your list of topics come from?',a:'The exam board specification',o:[['The topics I can remember','memory'],['The topics I enjoy','fav']],d:['list']},
 {q:'20 sessions, 5 topics rated red, red, amber, green, green. Which split fits?',a:'6, 6, 4, 2, 2',o:[['4, 4, 4, 4, 4','even'],['2, 2, 4, 6, 6','backwards']],d:['bars',[6,6,4,2,2]]},
 {q:'You planned 1 hour for Bonding and it took 2. What now?',a:'Plan more time for hard topics',o:[['Planning is pointless','give'],['Skip Bonding from now on','skip']],d:['clock']}];
/* slip messages, by tag (the step slips are in flag_revplan.js) */
const SLIP={feel2:'Feeling fine is not the same as knowing it. Trust the quiz, and give it time.',
 cram2:'Six hours in one go is still massed practice. Spread the sessions over weeks.',
 reread:'Rereading and highlighting feel productive but help little. Test yourself, then check.',copy:'Copying notes is mostly rereading. Close the book and recall it, then check.',
 more:'More sessions with no free slots makes the plan break sooner. Leave catch-up slots.',
 skip:'A weak topic needs more time, not none. Dropping it gives up marks.',
 memory:'A list from memory misses the topics you have forgotten. The specification lists everything that can be tested.',fav:'Liking a topic is not a reason to revise it most. The spec lists everything.',
 even:'Even shares ignore the quiz. The red topics need more, the green ones less.',backwards:'That gives the most time to the topics you already know. Turn it round.',
 give:'An overrun is information. Use it: give hard topics more time next week.'};
/* ---------- pictures ---------- */
function stars(k,x,y,n,size,on,off){k.save();k.font=`${size}${FONT}`;k.textAlign='left';k.textBaseline='middle';for(let i=0;i<5;i++){k.fillStyle=i<n?on:off;k.fillText('★',x+i*size*.95,y)}k.restore()}
function block(k,x,y,w,h,fill,edge){k.save();k.fillStyle=fill;k.strokeStyle=edge;k.lineWidth=2;k.beginPath();k.rect(x,y,w,h);k.fill();k.stroke();k.restore()}
function clock(k,x,y,r,col){k.save();k.strokeStyle=col;k.lineWidth=Math.max(3,r*.08);k.beginPath();k.arc(x,y,r,0,7);k.stroke();k.beginPath();k.moveTo(x,y);k.lineTo(x,y-r*.6);k.moveTo(x,y);k.lineTo(x+r*.45,y+r*.2);k.stroke();k.restore()}
return {HUE,FONT,TOP,band,feelBand,BANDS,BK,SHARE,WEEK2,NEW,SPREAD,DAYS,NEED,START_FREE,EVENTS,HEAD,SAY,DONE,QS,SLIP,stars,block,clock}})();
