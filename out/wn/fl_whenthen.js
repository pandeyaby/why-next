/* Flagship – Remembering to do something later (Learning to Learn, ages 6-7: prospective memory). Six scenes: Mo's
   busy morning shows that 'I will just remember' fails; put a reminder where you will be at the right moment; build a
   when-then plan; ring a reminder at the time you can do the job; the card game from Kvavilashvili, Messer and Ebdon
   (2001), where an animal card in the middle of a busy pile must be hidden; and take reminders off when jobs are done.
   Not flaglooksay (where a hidden thing is) or flagroutine (daily routines). Data and pictures: whenthen_art.js. */
(()=>{const K=WTKIT,{DAY,SPOTS,JOBS,WHENS,PLANS,TIMES,RINGS,PILE,NOTES,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,icon}=K;
/* challenge replies: each one names the slip behind the wrong answer */
function slipOf(tag){let m='Think about the moment the job can be done, and what you will see then.';
 if(tag==='just')m='Saying \u201cI will just remember\u201d is not a plan. Busy, fun things push the job out of your head.';
 if(tag==='hidden')m='A reminder only works where you will see it. Hidden away, it reminds no one.';
 if(tag==='vague')m='\u201cLater\u201d is not a moment you can see, so nothing will remind you. Join the job to something you will see.';
 if(tag==='early')m='Too early. The job cannot be done yet, and by the time it can, you have forgotten again.';
 if(tag==='late')m='Too late. Ring the reminder at the moment you can do the job.';
 if(tag==='busy')m='Stop when the moment comes, even in the middle of a game. Waiting to finish first is how jobs get forgotten.';
 if(tag==='old')m='Take a reminder off when the job is done, so the notes left are only the jobs still to do.';
 return m}
VIS.reg('flagwhenthen',c=>{c.fig.classList.add('young');
let A,bar,chal,qi=-1,run=0,drag=null,hits=[];const S={};
const MODE=['day','place','plan','ring','cards','fridge','quiz'];
const low=t=>t.charAt(0).toLowerCase()+t.slice(1),inBox=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* every reply goes to the status line, the canvas label and the goal check */
function reply(text,bad){S.msg=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();S.check()}
/* ---- 1: Mo's busy morning ---- */
function doDay(i){if(S.day>=DAY.length)return;if(i!==S.day){A.sound.miss();return reply(`Not yet. First: ${DAY[S.day].t.toLowerCase()}.`,true)}
 S.day++;A.sound.tick();reply(S.day<DAY.length?`${DAY[i].t}. Mo is busy. Is Mo still thinking about the letter?`:'Story time is over. Home time! The letter is still in Mo\u2019s bag.',false)}
/* ---- 2: put each job's reminder in a place (spot index) ---- */
function placeJob(j,s){const J=JOBS[j];if(S.placed[j]!=null)return;S.lift=null;
 if(s!==J.spot){S.wrongAt=s;A.sound.miss();return reply(J.why[s],true)}
 S.placed[j]=s;S.wrongAt=null;A.sound.pop();reply(J.ok,false)}
const nextJob=()=>JOBS.findIndex((_,j)=>S.placed[j]==null);
/* ---- 3: when-then plans ---- */
function pickWhen(w){const p=S.plan;if(p>=PLANS.length)return;const P=PLANS[p];
 if(w!==P.when){S.wrongAt=w;A.sound.miss();const tag=WHENS[w].tag;
  const say=tag==='vague'?'\u201cLater\u201d is not a moment you will see, so nothing reminds you.':tag==='early'?'When you wake up you cannot do this job yet, so it slips away again.':
   p===0?'When you put your shoes on, Mrs Lee is not there. Pick the moment you see her classroom.':'At the classroom door you are coming in, not going out. Pick the moment you get ready to go outside.';
  return reply(say,true)}
 S.made[p]=WHENS[w].t;S.plan++;S.wrongAt=null;A.sound.pop();reply(`${WHENS[w].t}, then I ${low(P.job)}.`,false)}
/* ---- 4: when should the bell ring? (time index) ---- */
function ringAt(t){const r=S.ring;if(r>=RINGS.length)return;const R=RINGS[r];S.lift=null;
 if(t!==R.at){S.wrongAt=t;A.sound.miss();return reply(R.why[t],true)}
 S.rang[r]=t;S.ring++;S.wrongAt=null;A.sound.pop();reply(`${TIMES[t].t}: the bell rings when you can do it.`,false)}
/* ---- 5: the card game ---- */
function nameCard(){const C=PILE[S.card];if(!C)return;
 if(C.ani){S.slips++;A.sound.miss();return reply(`You said \u201c${C.t}\u201d and kept going, but the job was to hide animals! Busy naming pushed the job out. Hide the ${C.t}.`,true)}
 S.card++;A.sound.tick();reply(`${C.t[0].toUpperCase()+C.t.slice(1)}.${S.card<PILE.length?' Next card.':''}`,false)}
function hideCard(){const C=PILE[S.card];if(!C)return;
 if(!C.ani){A.sound.miss();return reply(`A ${C.t} is not an animal. Just name it and go on.`,true)}
 S.hid++;S.card++;A.sound.pop();reply(`You stopped and hid the ${C.t}. ${S.hid<2?'Keep naming, and watch for animals.':'Both animals hidden!'}`,false)}
/* ---- 6: take reminders off the fridge ---- */
function tapNote(n){if(S.off[n])return;const N=NOTES[n];
 if(!N.done){S.wrongAt=n;A.sound.miss();return reply(`\u201c${N.t}\u201d is not done yet. Keep it up.`,true)}
 S.off[n]=1;S.wrongAt=null;A.sound.pop();reply(`\u201c${N.t}\u201d is done, so it comes off.`,false)}
/* ---- drawing ---- */
function banner(text,good){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,font=`800 ${fs}${F}`,lines=wrap(g,text,A.W-40,font),lh=fs*1.28,h=lines.length*lh+16;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,10,8,A.W-20,h,10);g.fill();g.lineWidth=good?2.5:1.2;g.strokeStyle=good?OK:EDGE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?LIGHT:INK;lines.forEach((t,i)=>g.fillText(t,20,16+i*lh));let y=8+h+8;
 if(S.msg&&!good){const f2=`700 ${fs-1}${F}`,l2=wrap(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);l2.forEach((t,i)=>g.fillText(t,16,y+i*(fs+3)));y+=l2.length*(fs+3)+6}
 return y}
/* n cells, cols per row, filling the band from y0 to y1 */
function cells(n,cols,y0,y1,cap){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(cap||1e3,(y1-y0-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
function card(b,state){const g=A.ctx,dk=A.col.dark,fill={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',lift:dk?'#172554':'#dbeafe'}[state]||(dk?'#1e293b':'#f8fafc');
 g.fillStyle=fill;rr(g,b.x,b.y,b.w,b.h,12);g.fill();g.strokeStyle=state==='bad'?NO:state==='good'?OK:state==='lift'?SEL:EDGE;g.lineWidth=state?3:1.5;g.stroke()}
function label(t,x,y,w,size,bold){const g=A.ctx;g.font=`${bold?800:700} ${size||(A.narrow?13:15)}${F}`;g.fillStyle=A.col.dark?LIGHT:INK;g.textAlign='center';g.textBaseline='top';
 wrap(g,t,w-8,g.font).slice(0,3).forEach((s,i)=>g.fillText(s,x,y+i*((size||15)+3)))}
const pic=(k,b,f)=>icon(A.ctx,k,b.x+b.w/2,b.y+b.h*(f||.4),Math.min(b.w,b.h)*.62,A.col.dark);
function sceneDay(y0){const bs=cells(4,A.narrow?2:4,y0+64,A.H-12,170);const g=A.ctx;
 const fade=Math.max(.12,1-S.day/DAY.length),bub={x:A.W/2-70,y:y0+2,w:140,h:54};g.globalAlpha=fade;card(bub,'');icon(g,'letter',A.W/2,y0+29,40,A.col.dark);g.globalAlpha=1;
 bs.forEach((b,i)=>{card(b,i<S.day?'good':S.wrongAt===i?'bad':'');pic(DAY[i].k,b);label(`${i+1}. ${DAY[i].t}`,b.x+b.w/2,b.y+b.h*.72,b.w);hits.push({...b,act:()=>doDay(i)})})}
function scenePlace(y0){const j=nextJob(),mid=y0+(A.H-y0)*.62,bs=cells(4,A.narrow?2:4,y0+4,mid-8,150);
 bs.forEach((b,s)=>{const here=JOBS.findIndex((_,k)=>S.placed[k]===s),over=drag&&inBox(drag,b);card(b,over?'lift':here>=0?'good':S.wrongAt===s?'bad':'');pic(SPOTS[s].k,b,.36);
  if(here>=0)icon(A.ctx,JOBS[here].k,b.x+b.w*.8,b.y+b.h*.2,Math.min(b.w,b.h)*.3,A.col.dark);label(SPOTS[s].t,b.x+b.w/2,b.y+b.h*.7,b.w);hits.push({...b,drop:s,act:()=>j>=0&&placeJob(j,s)})});
 if(j<0)return;const jb={x:A.W/2-90,y:mid+6,w:180,h:Math.min(130,A.H-mid-16)},at=drag?{...jb,x:drag.x-90,y:drag.y-jb.h/2}:jb;
 card(at,'lift');pic(JOBS[j].k,at,.35);label(JOBS[j].job,at.x+at.w/2,at.y+at.h*.66,at.w);if(!drag)hits.push({...jb,grab:'job'})}
function scenePlan(y0){const p=Math.min(S.plan,PLANS.length-1),slot={x:10,y:y0+4,w:A.W-20,h:A.narrow?96:80};card(slot,S.plan>=PLANS.length?'good':'');
 const g=A.ctx,dk=A.col.dark;g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';
 const done=S.made.map((w,i)=>`${w}, then I ${low(PLANS[i].job)}.`);
 const line=S.plan<PLANS.length?`WHEN ... ? THEN I ${low(PLANS[p].job)}.`:'';let row=0;[...done,line].filter(Boolean).forEach(t=>wrap(g,t,slot.w-24,g.font).forEach(l=>{if(row<4)g.fillText(l,22,slot.y+10+row*20);row++}));
 const bs=cells(4,2,slot.y+slot.h+12,A.H-12,110);bs.forEach((b,w)=>{const used=S.made.includes(WHENS[w].t);card(b,used?'good':S.wrongAt===w?'bad':'');label(WHENS[w].t,b.x+b.w/2,b.y+b.h/2-18,b.w,A.narrow?15:17,1);hits.push({...b,act:()=>pickWhen(w)})})}
function sceneRing(y0){const r=Math.min(S.ring,RINGS.length-1),bs=cells(4,4,y0+4,y0+(A.narrow?150:170),170);
 bs.forEach((b,t)=>{const over=drag&&inBox(drag,b),got=S.rang.indexOf(t);card(b,over?'lift':got>=0?'good':S.wrongAt===t?'bad':'');pic(TIMES[t].k,b,.38);label(TIMES[t].t,b.x+b.w/2,b.y+b.h*.72,b.w,A.narrow?12:14);
  if(got>=0)icon(A.ctx,RINGS[got].k,b.x+b.w-16,b.y+18,26,A.col.dark);hits.push({...b,drop:t,act:()=>S.ring<RINGS.length&&ringAt(t)})});
 const top=bs[0].y+bs[0].h+14;if(S.ring>=RINGS.length){RINGS.forEach((R,i)=>{const b={x:10,y:top+i*74,w:A.W-20,h:64};card(b,'good');icon(A.ctx,R.k,b.x+34,b.y+32,44,A.col.dark);icon(A.ctx,'bell',b.x+b.w-30,b.y+32,34,A.col.dark);label(`${R.job}: ${TIMES[R.at].t.toLowerCase()}`,b.x+b.w/2+10,b.y+12,b.w-140,A.narrow?13:15,1)});return}
 const jb={x:10,y:top,w:A.W-20,h:Math.min(140,A.H-top-10)};card(jb,'');
 icon(A.ctx,RINGS[r].k,jb.x+jb.h*.5,jb.y+jb.h/2,jb.h*.55,A.col.dark);label(RINGS[r].job,jb.x+jb.w*.55,jb.y+12,jb.w*.5,A.narrow?14:16,1);
 const bell={x:jb.x+jb.w-80,y:jb.y+jb.h-74,w:66,h:66},at=drag?{...bell,x:drag.x-33,y:drag.y-33}:bell;card(at,'lift');icon(A.ctx,'bell',at.x+33,at.y+33,48,A.col.dark);if(!drag)hits.push({...bell,grab:'bell'})}
function sceneCards(y0){const g=A.ctx,dk=A.col.dark,left=PILE.length-S.card,w=Math.min(A.W*.5,220),h=Math.min(A.H-y0-24,230),front={x:14,y:y0+8,w,h};
 for(let i=Math.min(left,4)-1;i>0;i--){card({x:front.x+i*6,y:front.y+i*6,w,h},'')}
 if(S.card<PILE.length){const at=drag?{...front,x:drag.x-w/2,y:drag.y-h/2}:front;card(at,'lift');pic(PILE[S.card].k,at,.42);label(`Card ${S.card+1} of ${PILE.length}`,at.x+w/2,at.y+h-30,w,13);if(!drag)hits.push({...front,grab:'card',act:nameCard})}
 const hb={x:front.x+w+30,y:front.y+h*.2,w:A.W-front.x-w-44,h:h*.6};card(hb,drag&&inBox(drag,hb)?'lift':S.hid?'good':'');label(`Hide box (${S.hid} of 2)`,hb.x+hb.w/2,hb.y+10,hb.w,A.narrow?13:15,1);
 for(let i=0;i<S.hid;i++)icon(g,PILE.filter(c=>c.ani)[i].k,hb.x+hb.w*(i?.7:.3),hb.y+hb.h*.62,Math.min(hb.w*.35,60),dk);hits.push({...hb,drop:'box',act:hideCard})}
function sceneFridge(y0){const g=A.ctx,dk=A.col.dark,fr={x:10,y:y0+4,w:A.W-20,h:A.H-y0-14};g.fillStyle=dk?'#334155':'#e2e8f0';rr(g,fr.x,fr.y,fr.w,fr.h,16);g.fill();
 const bs=cells(4,2,fr.y+14,fr.y+fr.h-14,140).map(b=>({...b,x:b.x+12,w:b.w-24}));
 bs.forEach((b,n)=>{if(S.off[n])return;card(b,S.wrongAt===n?'bad':'');g.fillStyle='#fde047';rr(g,b.x+6,b.y+6,b.w-12,b.h-12,8);g.fill();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=INK;g.textAlign='center';g.textBaseline='top';wrap(g,NOTES[n].t,b.w-24,g.font).forEach((t,i)=>g.fillText(t,b.x+b.w/2,b.y+18+i*21));
  g.font=`700 ${A.narrow?12:14}${F}`;g.fillText(NOTES[n].done?'Done \u2713':'Still to do',b.x+b.w/2,b.y+b.h-30);hits.push({...b,act:()=>tapNote(n)})})}
function draw(){const g=A.ctx,dk=A.col.dark,m=MODE[A.step];hits=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=banner('Challenge: remember to do it later',1);cells(4,4,y+8,A.H-12,150).forEach((b,i)=>{card(b,'');pic(['letter','door','bell','note'][i],b,.5)});return}
 const goal={day:[S.day>=4?DONE[0]:`Tap what Mo does, in order. (${S.day} of 4)`,S.day>=4],place:[nextJob()<0?DONE[1]:'Where should the reminder go?',nextJob()<0],
  plan:[S.plan>=2?DONE[2]:`Pick the WHEN for plan ${S.plan+1} of 2.`,S.plan>=2],ring:[S.ring>=2?DONE[3]:`When should the bell ring? (${S.ring} of 2)`,S.ring>=2],
  cards:[S.card>=PILE.length?DONE[4]:'Tap a card to name it. Drag an animal to the hide box.',S.card>=PILE.length],fridge:[fridgeDone()?DONE[5]:'Tap the notes for jobs that are done.',fridgeDone()]}[m];
 const y=banner(goal[0],goal[1]);({day:sceneDay,place:scenePlace,plan:scenePlan,ring:sceneRing,cards:sceneCards,fridge:sceneFridge})[m](y);A.fx.draw(g)}
const fridgeDone=()=>NOTES.every((N,n)=>!!S.off[n]===!!N.done);
/* ---- pointer: drag the job card, the bell or the top card; tap anything else ---- */
function down(p){const h=[...hits].reverse().find(b=>inBox(p,b));if(!h)return false;
 if(h.grab){drag={what:h.grab,x:p.x,y:p.y,x0:p.x,y0:p.y,tap:h.act};A.redraw();return true}
 if(h.act)h.act();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const moved=Math.hypot(p.x-d.x0,p.y-d.y0)>12;A.redraw();
 if(!moved){if(d.tap)d.tap();return}
 const t=hits.find(b=>b.drop!=null&&inBox(p,b));if(!t)return;
 if(d.what==='job'&&nextJob()>=0)placeJob(nextJob(),t.drop);if(d.what==='bell')ringAt(t.drop);if(d.what==='card'&&t.drop==='box')hideCard()}
/* ---- a button for every tap and drag ---- */
function controls(){if(!bar)return;bar.innerHTML='';const m=MODE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='day'&&S.day<4)DAY.forEach((d,i)=>add(d.t,()=>doDay(i)));
 if(m==='place'){const j=nextJob();if(j>=0)SPOTS.forEach((s,i)=>add(`${JOBS[j].t}: ${s.t.toLowerCase()}`,()=>placeJob(j,i)))}
 if(m==='plan'&&S.plan<2)WHENS.forEach((w,i)=>add(w.t,()=>pickWhen(i)));
 if(m==='ring'&&S.ring<2)TIMES.forEach((t,i)=>add(`Ring at ${t.t.toLowerCase()}`,()=>ringAt(i)));
 if(m==='cards'&&S.card<PILE.length){add('Name the card',nameCard);add('Hide the card',hideCard)}
 if(m==='fridge')NOTES.forEach((N,n)=>{if(!S.off[n])add(`Take off: ${N.t}`,()=>tapNote(n))})}
/* ---- challenge: every wrong option carries the slip it shows ---- */
function nextQ(){qi++;const Q=QS[qi%QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,order=all.slice(k).concat(all.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const m=right?`Yes: ${a}.`:slipOf(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(m)}
/* ---- steps ---- */
function fresh(){run++;drag=null;for(const k in S)delete S[k];Object.assign(S,{day:0,placed:[],plan:0,made:[],ring:0,rang:[],card:0,hid:0,slips:0,off:{},wrongAt:null,msg:null,bad:false,check:()=>{}})}
function enter(i,ok){fresh();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&ok()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,gap){STEPS[i].go();const my=run;acts.forEach((f,j)=>setTimeout(()=>{if(my===run)f()},(j+1)*gap))}
const STEPS=[
{h:'Just remember?',p:TXT[0],predict:{q:'Mo says, \u201cI will just remember the letter.\u201d After a busy morning, will Mo remember?',opts:['Yes: Mo said so','Maybe not: busy play pushes it out'],ans:1},task:'Tap Mo\u2019s 4 jobs in order',show:()=>demo(0,DAY.map((_,i)=>()=>doDay(i)),600),go:()=>enter(0,()=>S.day>=4)},
{h:'Put the reminder where you will be',p:TXT[1],task:'Place both reminders',show:()=>demo(1,[()=>placeJob(0,0),()=>placeJob(0,2),()=>placeJob(1,3)],800),go:()=>enter(1,()=>nextJob()<0)},
{h:'A when-then plan',p:TXT[2],predict:{q:'Which plan will work better?',opts:['\u201cI will do it later\u201d','\u201cWhen I see the classroom door, I give the letter\u201d'],ans:1},task:'Make both when-then plans',show:()=>demo(2,[()=>pickWhen(0),()=>pickWhen(1),()=>pickWhen(3)],800),go:()=>enter(2,()=>S.plan>=2)},
{h:'Ring at the right time',p:TXT[3],predict:{q:'You water the plant when you get home. Is a reminder at breakfast a good idea?',opts:['Yes: the earlier the better','No: by home time you forget again'],ans:1},task:'Ring the bell at the right time for both jobs',show:()=>demo(3,[()=>ringAt(0),()=>ringAt(2),()=>ringAt(0)],800),go:()=>enter(3,()=>S.ring>=2)},
{h:'Busy in the middle',p:TXT[4],predict:{q:'When is it harder to remember the job: when the animal comes at the end of the pile, or in the middle while you are busy?',opts:['At the end','In the middle, while busy'],ans:1},task:'Name the cards and hide both animals',show:()=>demo(4,[nameCard,hideCard,nameCard,nameCard,hideCard,nameCard],600),go:()=>enter(4,()=>S.card>=PILE.length)},
{h:'Done? Take it off',p:TXT[5],task:'Take off only the notes for jobs that are done',show:()=>demo(5,[()=>tapNote(1),()=>tapNote(0),()=>tapNote(2)],800),go:()=>enter(5,fridgeDone)},
{h:'Challenge',p:'',go:()=>{fresh();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.35,draw,onStep:X=>{chal.hidden=X.step!==6;bar.hidden=X.step===6;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Reminder lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
