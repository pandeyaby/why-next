/* Flagship – Planning revision for exams (Learning to Learn, ages 14-16).
   Five scenes: rate five topics red, amber or green by a quick quiz instead of by feel; share 12 sessions so the weakest
   get most and none get zero; spread one topic's 4 sessions over a 14-day run-up; leave free catch-up slots and run a
   week where things overrun; then re-test and re-plan week 2. Every canvas action has a button twin and every result is
   read out. Data, slips and sources: revplan_art.js. */
(()=>{const K=REVPLANKIT,{HUE,FONT,TOP,band,feelBand,BANDS,BK,SHARE,WEEK2,NEW,SPREAD,DAYS,NEED,START_FREE,EVENTS,HEAD,SAY,DONE,QS,SLIP}=K;
VIS.reg('flagrevplan',c=>{
let A,ctl,quiz,qn=-1,ticket=0,grab=null,zones=[];const S={};
const col=k=>HUE[k][A.col.dark?1:0],ctx=()=>A.ctx,inside=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const total=a=>a.reduce((x,y)=>x+y,0),nm=i=>TOP[i][0],quizBand=i=>band(TOP[i][3]),newBand=i=>band(NEW[i]);
/* report a result everywhere: canvas note, live region, canvas label, buttons, task check */
function tell(t,slip){S.msg=t;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.check()}
/* ---------- scene 0: rate by the quiz ---------- */
function openQuiz(i){if(S.rated[i]!=null)return tell(`${nm(i)} is already rated ${BANDS[S.rated[i]]}.`);S.quizzed.add(i);S.sel=i;
 tell(`${nm(i)}: feels ${TOP[i][2]} out of 5, quiz ${TOP[i][3]} out of 10. Now put it in a box.`)}
function rate(i,b){if(S.rated[i]!=null)return;if(!S.quizzed.has(i)){S.sel=i;return tell(`Quiz first: tap ${nm(i)} to see its score before you rate it.`,true)}
 const q=TOP[i][3],right=quizBand(i);
 if(b!==right){if(b===feelBand(TOP[i][2]))return tell(`That is the feeling talking. ${nm(i)} feels ${TOP[i][2]}/5, but the quiz says ${q}/10, which is ${BANDS[right]}.`,true);
  return tell(`${q}/10 is ${BANDS[right]}: red is 0 to 4, amber 5 to 7, green 8 to 10.`,true)}
 S.rated[i]=b;S.sel=null;const left=TOP.length-Object.keys(S.rated).length;tell(`${nm(i)}: ${BANDS[b]}.${left?` ${left} to go.`:' All five rated.'}`)}
/* ---------- scenes 1 and 4: share out sessions ---------- */
function problems(n,bandOf,want){const out=[],sum=total(n);
 TOP.forEach((t,i)=>{if(n[i]===0)out.push(`${nm(i)} has no session. Even a strong topic needs one, or it fades.`)});
 TOP.forEach((t,i)=>TOP.forEach((u,j)=>{if(bandOf(i)<bandOf(j)&&n[i]<n[j])out.push(`${nm(j)} (${BANDS[bandOf(j)]}) has more sessions than ${nm(i)} (${BANDS[bandOf(i)]}). Give the weakest topics the most.`)}));
 TOP.forEach((t,i)=>{if(bandOf(i)===0&&n[i]<3)out.push(`${nm(i)} is red: it needs at least 3 sessions.`)});
 if(sum<want)out.unshift(`${want-sum} session${want-sum>1?'s':''} still to share out.`);return out}
function shareKey(){return A.step===4?{n:S.n2,bandOf:newBand,want:WEEK2}:{n:S.n,bandOf:quizBand,want:SHARE}}
function shareDone(){const k=shareKey();return total(k.n)===k.want&&!problems(k.n,k.bandOf,k.want).length}
function nudge(i,d){const k=shareKey(),n=k.n;
 if(d>0&&total(n)>=k.want)return tell(`All ${k.want} sessions are used. Take one from a stronger topic first.`,true);
 if(d<0&&!n[i])return tell(`${nm(i)} has no sessions to take away.`,true);
 n[i]+=d;const p=problems(n,k.bandOf,k.want);
 if(!p.length)return tell(`Plan works: ${TOP.map((t,j)=>`${t[0]} ${n[j]}`).join(', ')}.`);
 tell(`${nm(i)}: ${n[i]}. ${p[0]}`,total(n)===k.want)}
/* ---------- scene 2: spread one topic out ---------- */
function spreadIssue(d){for(let k=1;k<d.length;k++)if(d[k]-d[k-1]<2)return `Days ${d[k-1]} and ${d[k]} are next to each other. A wider gap makes each recall harder work, and that makes it last longer.`;
 if(d.length<SPREAD.n)return '';
 if(d[0]>SPREAD.firstBy)return `The first session is day ${d[0]}. Start in the first ${SPREAD.firstBy} days so there is room to space them.`;
 if(d[d.length-1]<SPREAD.lastFrom)return `The last session is day ${d[d.length-1]}, a long time before the exam. Put one on day ${SPREAD.lastFrom} or later.`;return ''}
function pickDay(day){const d=S.days;if(d.includes(day)){S.days=d.filter(x=>x!==day);return tell(`Day ${day} cleared. ${SPREAD.n-S.days.length} to place.`)}
 if(d.length>=SPREAD.n)return tell(`Bonding has ${SPREAD.n} sessions. Tap a placed day to move it.`,true);
 S.days=[...d,day].sort((a,b)=>a-b);const issue=spreadIssue(S.days);if(issue)return tell(issue,true);
 if(S.days.length<SPREAD.n)return tell(`Day ${day} placed. ${SPREAD.n-S.days.length} to place.`);
 const g=S.days.slice(1).map((x,k)=>x-S.days[k]);tell(`Gaps of ${g.join(', ')} days, last one on day ${S.days[S.days.length-1]}. Spaced out.`)}
const spreadDone=()=>S.days.length===SPREAD.n&&!spreadIssue(S.days);
/* ---------- scene 3: catch-up slots ---------- */
const slotName=i=>`${DAYS[i>>1]} ${i%2?'late':'early'}`,booked=()=>14-S.free.size;
function flip(i){S.free.has(i)?S.free.delete(i):S.free.add(i);S.sim=null;S.lost=null;const b=booked();
 tell(`${slotName(i)} is now ${S.free.has(i)?'free':'a session'}. ${b} sessions, ${S.free.size} free.${b>NEED?' That is more than the 10 you need.':''}`,b>NEED)}
/* events take slots in time order; a session pushed out moves to the next free slot later that week, or is lost */
function simulate(){const s=[...Array(14)].map((_,i)=>S.free.has(i)?'F':'S'),moved=[];let lost=0;
 EVENTS.forEach(([e])=>{const was=s[e];s[e]='X';if(was!=='S')return;const j=s.findIndex((v,k)=>k>e&&v==='F');if(j<0)lost++;else{s[j]='M';moved.push(j)}});return {s,lost,moved}}
function runWeek(){if(booked()!==NEED)return tell(`Place exactly ${NEED} sessions first (now ${booked()}).`,true);const r=simulate();S.sim=r.s;S.lost=r.lost;
 if(r.lost)return tell(`Lost ${r.lost} session${r.lost>1?'s':''}: no free slot was left after the overruns. Move free slots later in the week, after busy days.`,true);
 tell('All 10 sessions happened: each overrun moved into a free slot later in the week.')}
/* ---------- drawing ---------- */
function box(z,fill,edge,lw,r){A.paint.rrect(z.x,z.y,z.w,z.h,r||10);ctx().fillStyle=fill;ctx().fill();if(edge){ctx().strokeStyle=edge;ctx().lineWidth=lw||2;ctx().stroke()}}
function text(t,x,y,px,c2,al,wt){const k=ctx();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=ctx(),lines=[''];k.font=`700 ${px}${FONT}`;for(const word of t.split(' ')){const cur=lines[lines.length-1],next=cur?cur+' '+word:word;if(cur&&k.measureText(next).width>w)lines.push(word);else lines[lines.length-1]=next}return lines}
function finished(){const s=A.step;return s===0?Object.keys(S.rated).length===TOP.length:s===1||s===4?shareDone():s===2?spreadDone():s===3?S.sim!=null&&S.lost===0:false}
function header(){const px=A.narrow?15:17,s=A.step,ok=s<5&&finished(),t=s===5?'Challenge: plan your revision.':ok?DONE[s]:HEAD[s],L=wrap(t,A.W-32,px),h=L.length*(px+5)+12;
 box({x:8,y:6,w:A.W-16,h},ok?col('gbg'):col('card'),ok?col('g'):col('line'),ok?3:1.5);L.forEach((r,j)=>text(r,16,12+j*(px+5)+px/2,px));let y=h+10;
 if(S.msg&&!ok&&s<5){wrap(S.msg,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,S.slip?col('oops'):col('g'));y+=px+3});y+=2}return y}
function rateScene(y){const px=A.narrow?15:17,binH=A.narrow?70:80,binY=A.H-binH-10,rowH=Math.min(58,(binY-y-14)/TOP.length-6);
 TOP.forEach((t,i)=>{if(grab&&grab.z.i===i&&grab.x!=null)return;drawRow(i,{x:12,y:y+i*(rowH+6),w:A.W-24,h:rowH},px)});
 if(grab&&grab.x!=null)drawRow(grab.z.i,{x:grab.x-(A.W-24)/2,y:grab.y-rowH/2,w:A.W-24,h:rowH},px,true);
 const bw=(A.W-24-20)/3;BANDS.forEach((b,j)=>{const z={x:12+j*(bw+10),y:binY,w:bw,h:binH};box(z,col(BK[j]+'bg'),col(BK[j]),3);text(b,z.x+bw/2,binY+binH/2,A.narrow?18:20,col(BK[j]),'center',800);zones.push({kind:'bin',j,...z})})}
function drawRow(i,z,px,held){const t=TOP[i],r=S.rated[i],sel=S.sel===i||held;box(z,r!=null?col(BK[r]+'bg'):sel?col('pickbg'):col('card'),r!=null?col(BK[r]):sel?col('pick'):col('line'),sel?3:1.5);
 text(t[0],z.x+10,z.y+z.h*.32,px,col('ink'),'left',800);text(t[1],z.x+10,z.y+z.h*.72,px-3,col('mute'));
 const sx=z.x+z.w*(A.narrow?.42:.45);text('Feel',sx,z.y+z.h*.32,px-3,col('mute'));K.stars(ctx(),sx,z.y+z.h*.72,t[2],px-1,col('a'),col('off'));
 text(S.quizzed.has(i)?`Quiz ${t[3]}/10`:'Quiz ?',z.x+z.w-10,z.y+z.h/2,px,S.quizzed.has(i)?col(BK[quizBand(i)]):col('mute'),'right',800);if(!held&&r==null)zones.push({kind:'row',i,...z})}
function shareScene(y){const k=shareKey(),n=k.n,px=A.narrow?15:17,rowH=Math.min(70,(A.H-y-40)/TOP.length-6),btn=Math.min(44,rowH-6);
 TOP.forEach((t,i)=>{const z={x:12,y:y+i*(rowH+6),w:A.W-24,h:rowH},b=k.bandOf(i);box(z,col('card'),col(BK[b]),2.5);
  const ty=A.narrow?[.2,.5]:[.3,.72];text(t[0],z.x+10,z.y+rowH*ty[0],px,col('ink'),'left',800);text(A.step===4?`${BANDS[b]}: quiz ${TOP[i][3]} → ${NEW[i]}`:`${BANDS[b]}: quiz ${TOP[i][3]}`,z.x+10,z.y+rowH*ty[1],px-3,col(BK[b]));
  const mx=z.x+z.w-2*btn-14,bx0=A.narrow?z.x+10:z.x+z.w*.42,room=A.narrow?mx-bx0-36:mx-bx0-40,bwid=Math.max(5,Math.min(20,room/k.want-2)),by=A.narrow?z.y+rowH*.86-6:z.y+rowH/2-8,bh=A.narrow?12:16;
  for(let s=0;s<n[i];s++)K.block(ctx(),bx0+s*(bwid+2),by,bwid,bh,col(BK[b]),col('ink'));text(String(n[i]),mx-8,z.y+rowH/2,px+3,col('ink'),'right',800);
  [['minus','−',mx],['plus','+',mx+btn+6]].forEach(([kind,g,x])=>{const q={x,y:z.y+(rowH-btn)/2,w:btn,h:btn};box(q,col('pickbg'),col('pick'),2,8);text(g,x+btn/2,q.y+btn/2+1,22,col('pick'),'center',800);zones.push({kind,i,...q})})});
 text(`${total(n)} of ${k.want} sessions shared out`,A.W/2,A.H-16,px-1,col('mute'),'center')}
function spreadScene(y){const px=A.narrow?15:17,cols=7,gw=(A.W-24-6*6)/cols,gh=Math.min(70,gw*1.1);text('Bonding: 4 sessions. Exam on day 15.',12,y+10,px,col('ink'),'left',800);
 for(let d=1;d<=SPREAD.days;d++){const r=(d-1)/cols|0,cI=(d-1)%cols,z={x:12+cI*(gw+6),y:y+28+r*(gh+8),w:gw,h:gh},on=S.days.includes(d);
  box(z,on?col('rbg'):col('card'),on?col('r'):col('line'),on?3:1.5,8);text(String(d),z.x+z.w/2,z.y+16,px-2,col('mute'),'center');if(on){ctx().fillStyle=col('r');ctx().beginPath();ctx().arc(z.x+z.w/2,z.y+z.h*.64,Math.min(11,z.w*.24),0,7);ctx().fill();text('B',z.x+z.w/2,z.y+z.h*.64+1,Math.min(15,z.w*.3),col('rbg'),'center',800)}zones.push({kind:'day',d,...z})}
 const gy=y+28+2*(gh+8)+8;box({x:12,y:gy,w:A.W-24,h:34},col('pickbg'),col('pick'),2,8);text('Day 15: exam',A.W/2,gy+17,px,col('pick'),'center',800);
 const g=S.days.slice(1).map((x,k)=>x-S.days[k]);if(g.length)text(`Gaps: ${g.join(', ')} days`,A.W/2,gy+60,px,col('mute'),'center')}
function weekScene(y){const px=A.narrow?14:16,gw=(A.W-24-6*6)/7,gh=Math.min(56,(A.H-y-150)/2-8);
 DAYS.forEach((d,j)=>text(d,12+j*(gw+6)+gw/2,y+10,px,col('ink'),'center',800));
 for(let i=0;i<14;i++){const j=i>>1,z={x:12+j*(gw+6),y:y+24+(i%2)*(gh+6),w:gw,h:gh},st=S.sim?S.sim[i]:S.free.has(i)?'F':'S';
  const fill=st==='X'?col('rbg'):st==='F'?col('bg'):col('pickbg'),edge=st==='X'?col('r'):st==='F'?col('line'):col('pick');box(z,fill,edge,st==='M'?3.5:2,8);
  text(st==='X'?'✗':st==='F'?'free':st==='M'?'moved':'study',z.x+gw/2,z.y+gh/2,A.narrow?11:13,st==='X'?col('r'):st==='F'?col('mute'):col('pick'),'center',800);zones.push({kind:'slot',i,...z})}
 const by=y+24+2*(gh+6)+6,run={x:A.W/2-90,y:by,w:180,h:44};box(run,col('gbg'),col('g'),2.5,10);text('Run the week ▶',A.W/2,by+22,px+1,col('g'),'center',800);zones.push({kind:'run',...run});
 text(`${booked()} sessions · ${S.free.size} free`,A.W/2,by+62,px,col('ink'),'center');if(S.sim)EVENTS.filter((e,k)=>k<3).forEach(([,t],k)=>text('• '+t,14,by+92+k*(px+6),px-1,col('mute')))}
function challengeScene(y){const Q=QS[qn%QS.length]||QS[0],d=Q.d,mid=y+(A.H-y)/2,px=A.narrow?16:18;
 if(d[0]==='card'){const z={x:A.W/2-140,y:mid-50,w:280,h:100};box(z,col('card'),col('line'),2);text('Feel',z.x+16,mid-18,px,col('mute'));K.stars(ctx(),z.x+70,mid-18,d[1],px+2,col('a'),col('off'));text(`Quiz ${d[2]}/10`,z.x+16,mid+22,px+2,col(BK[band(d[2])]),'left',800)}
 if(d[0]==='days'){for(let k=0;k<21;k++){const z={x:12+(k%7)*((A.W-24)/7),y:mid-60+(k/7|0)*40,w:(A.W-24)/7-4,h:34};box(z,[1,8,15].includes(k)?col('gbg'):col('card'),col('line'),1.5,6)}}
 if(d[0]==='test'){text('?  →  ✓',A.W/2,mid,48,col('g'),'center',800)}
 if(d[0]==='week'){for(let i=0;i<14;i++){const gw=(A.W-24)/7;box({x:12+(i>>1)*gw,y:mid-40+(i%2)*40,w:gw-4,h:34},col('pickbg'),col('pick'),1.5,6)}}
 if(d[0]==='list'){['Topic 1.1','Topic 1.2','Topic 2.1','Topic 2.2'].forEach((t,k)=>text('☐ '+t,A.W/2-70,mid-45+k*30,px,col('ink')))}
 if(d[0]==='bars'){d[1].forEach((v,k)=>{const b=[0,0,1,2,2][k];for(let s=0;s<v;s++)K.block(ctx(),A.W/2-90+s*24,mid-70+k*30,20,20,col(BK[b]),col('ink'))})}
 if(d[0]==='clock')K.clock(ctx(),A.W/2,mid,Math.min(70,(A.H-y)/3),col('ink'))}
function paint(){zones=[];ctx().fillStyle=col('bg');ctx().fillRect(0,0,A.W,A.H);const y=header();[rateScene,shareScene,spreadScene,weekScene,shareScene,challengeScene][A.step](y);A.fx.draw(ctx())}
/* ---------- pointer: drag a topic card to a box; tap cards, boxes, buttons, days and slots ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>inside(p,q));if(!z)return false;grab={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!grab||grab.z.kind!=='row')return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;const z=g.z;
 if(g.x!=null){const bin=zones.find(q=>q.kind==='bin'&&inside(p,q));A.redraw();return bin?rate(z.i,bin.j):tell('Drop the card on Red, Amber or Green.',true)}
 if(z.kind==='row')return openQuiz(z.i);if(z.kind==='bin')return S.sel!=null?rate(S.sel,z.j):tell('Tap a topic card first.',true);
 if(z.kind==='plus')return nudge(z.i,1);if(z.kind==='minus')return nudge(z.i,-1);if(z.kind==='day')return pickDay(z.d);if(z.kind==='slot')return flip(z.i);if(z.kind==='run')return runWeek()}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f,pressed)=>{const b=c.el('button',{type:'button',class:'lbtn'},ctl,t);if(pressed!=null)b.setAttribute('aria-pressed',String(pressed));b.onclick=f};
 if(s===0)TOP.forEach((t,i)=>{if(S.rated[i]!=null)return;if(!S.quizzed.has(i))add(`Quiz: ${t[0]}`,()=>openQuiz(i));else BANDS.forEach((b,j)=>add(`${t[0]}: ${b}`,()=>rate(i,j)))});
 if(s===1||s===4)TOP.forEach((t,i)=>{add(`− ${t[0]}`,()=>nudge(i,-1));add(`+ ${t[0]}`,()=>nudge(i,1))});
 if(s===2)for(let d=1;d<=SPREAD.days;d++)add(`Day ${d}`,()=>pickDay(d),S.days.includes(d));
 if(s===3){for(let i=0;i<14;i++)add(`${slotName(i)}: ${S.free.has(i)?'free':'session'}`,()=>flip(i));add('Run the week',runWeek)}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slipFor(tag){let m='Look again: rate by a quiz, give weak topics most, spread sessions out and leave free slots.';
 if(tag==='feel')m='How sure you feel is a guess. A quiz score of 3/10 says this topic needs a lot of time.';
 if(tag==='cram')m='Cramming feels fine the next day, but spaced sessions are remembered far better weeks later.';
 if(tag==='packed')m='Plans overrun. With no free slots, every overrun costs a session for good.';
 if(tag==='stale')m='Ratings go out of date as you forget. Re-test each week and follow the new score.';
 if(SLIP[tag])m=SLIP[tag];return m}
function nextQ(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,Q){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function reset(){ticket++;grab=null;for(const k in S)delete S[k];Object.assign(S,{msg:null,slip:false,sel:null,quizzed:new Set(),rated:{},n:[0,0,0,0,0],n2:[0,0,0,0,0],days:[],free:new Set(START_FREE),sim:null,lost:null,check:()=>{}})}
function begin(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: plays the right moves one by one */
function demo(i){STEPS[i].go();const t=ticket,moves=[],fill=(target)=>target.forEach((v,k)=>{for(let s=0;s<v;s++)moves.push(()=>nudge(k,1))});
 if(i===0)TOP.forEach((x,k)=>moves.push(()=>openQuiz(k),()=>rate(k,quizBand(k))));
 if(i===1)fill([4,1,2,4,1]);if(i===2)[1,4,8,12].forEach(d=>moves.push(()=>pickDay(d)));
 if(i===3){[8,12,13,0,1,4].forEach(k=>moves.push(()=>flip(k)));moves.push(runWeek)}
 if(i===4)fill([2,1,1,3,1]);moves.forEach((f,k)=>setTimeout(()=>{if(t===ticket)f()},(k+1)*200))}
const STEPS=[
{h:'Rate by a quiz, not a feeling',p:'List every topic from the specification. Rate each one red, amber or green by a short self-test.',
 predict:{q:'Cell biology feels easy (5 out of 5). Should it get the least revision?',opts:['Yes: I feel sure of it','Not yet: test it first'],ans:1},
 task:'Rate all 5 topics',show:()=>demo(0),go:()=>begin(0)},
{h:'Share out the sessions',p:'Weak topics get the most sessions. Strong topics still get one, so they do not fade.',
 task:'Share 12 sessions so the plan works',show:()=>demo(1),go:()=>begin(1)},
{h:'Spread it out',p:'Space each topic\'s sessions across the weeks. Recall after a gap is harder, and it lasts longer.',
 predict:{q:'Bonding gets 4 sessions. Which plan is remembered best on exam day?',opts:['All 4 on day 14, so it is fresh','Spread out: days 1, 4, 8 and 12'],ans:1},
 task:'Place 4 spaced sessions',show:()=>demo(2),go:()=>begin(2)},
{h:'Leave catch-up slots',p:'Plans nearly always take longer than we think. Free slots after busy days catch the overruns.',
 predict:{q:'Mon and Wed are free, and the rest is packed. Will all 10 sessions happen?',opts:['Yes, if I stick to the plan','No: things overrun later in the week'],ans:1},
 task:'Run a week that loses no sessions',show:()=>demo(3),go:()=>begin(3)},
{h:'Re-test and re-plan',p:'At the end of each week, quiz again. Follow the new scores, not last week\'s colours.',
 task:'Share 8 sessions for week 2',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.6,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Revision plan buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
