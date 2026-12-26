/* Flagship – Practise it different ways: varied practice (Learning to Learn, ages 7-8).
   Five scenes: find the push for a 2-step and a 4-step hoop by dragging the bean bag (further needs a harder push);
   land a 3-step hoop first go by working out a push between them; plan six practice goes and see which test hoops
   you can land (all six at 3 steps only knows one push); set up Kerr and Booth's (1978) bean-bag study and run it;
   sort school practice into different ways or the same way every time. Every drag has a button twin and every
   result is read out. Data and sources: varpr_art.js. */
(()=>{const {COL,TYPE,MAXP,NSTEP,land,pushFor,FIND,NOTES,TESTS,GOES,SAM,hitOnTest,GROUPS,FEET,CARDS,BINS,HEAD,TELL,WON,QS}=VPKIT;
VIS.reg('flagvarpr',c=>{
let A,pad,quiz,qn=-1,run=0,grab=null,hot=[];const S={};
const PARTS=['find','between','plan','study','sort','chal'];
const col=k=>COL[k][A.col.dark?1:0],X=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const part=()=>PARTS[A.step],clampPush=v=>Math.max(1,Math.min(MAXP,v));
/* say what happened, show it on the canvas, then see if the task is finished */
function announce(text,slip){S.msg=text;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* ---- scenes 1 and 2: throwing ---- */
const target=()=>part()==='find'?FIND[Math.min(S.found.length,FIND.length-1)]:3;
function setPush(v){S.push=clampPush(v);A.cv.setAttribute('aria-label',`Push ${S.push} of ${MAXP}. The hoop is at ${target()} steps.`);buttons();A.redraw()}
function throwBag(){if(S.fly||over())return;const d=land(S.push);S.fly={t:0,d};A.sound.whoosh();A.tween(S.fly,{t:1},420,'out',()=>{S.fly=null;S.landed=d;judge(d)})}
/* was the throw in the hoop? a hit goes in the notebook */
function judge(d){const aim=target();S.tries++;let m;
 if(d===aim){S.notes[aim]=S.push;if(part()==='find')S.found.push(aim);else S.firstGo=S.tries===1;
  return announce(part()==='find'&&S.found.length<FIND.length?`In! ${aim} steps needs push ${S.push}. Now the hoop moves to ${FIND[1]} steps.`:`In! ${aim} steps needs push ${S.push}.`)}
 m=d<aim?`Too short: it landed at ${d} steps. Try a harder push.`:`Too far: it landed at ${d} steps. Try a softer push.`;
 if(part()==='between'&&S.tries>1)m+=` Look at your notebook: 3 steps is in the middle of 2 and 4.`;announce(m,true)}
/* ---- scene 3: the practice plan ---- */
function addGo(d){if(S.plan.length>=GOES)return announce(`All ${GOES} goes are on the mats. Tap Start again to change them.`,true);S.plan.push(d);S.test=null;S.msg=`${S.plan.length} of ${GOES} goes placed.`;S.slip=false;c.say(`A go at ${d} step${d>1?'s':''}.`);buttons();A.redraw()}
function setPlan(list){S.plan=[...list];S.test=null;buttons();A.redraw()}
function testDay(){let m;if(S.plan.length<GOES){m=`Place all ${GOES} goes first.`;return announce(m,true)}
 S.test=TESTS.map(d=>hitOnTest(S.plan,d));const miss=TESTS.filter((d,i)=>!S.test[i]),all=!miss.length;
 if(S.plan.every(d=>d===3)){m='Sam\u2019s way: only the 3-step hoop. He only knows one push, so 2 and 4 steps miss.';return announce(m,true)}
 if(all&&S.plan.includes(3))return announce('All three in! Now try it with no goes at 3 steps, like the real study.');
 if(all){S.planOk=true;return announce('All three in, with no practice at 3 steps! Your goes around it let you work out 3.')}
 m=`Missed ${miss.join(' and ')} steps: no practice there or on both sides, so you cannot work out that push.`;announce(m,true)}
/* ---- scene 4: the study ---- */
function toggleHoop(g,f){const L=S.lanes[g],i=L.indexOf(f);i<0?L.push(f):L.splice(i,1);S.ran=false;S.msg=`${GROUPS[g][0]}: hoops at ${L.length?L.sort((a,b)=>a-b).join(' and '):'no'} feet.`;S.slip=false;c.say(S.msg);buttons();A.redraw()}
function runStudy(){const [a,b]=S.lanes,same=(L,want)=>L.length===want.length&&want.every(f=>L.includes(f));let m;
 if(b.includes(3)){m='Group B never practised at 3 feet. Their hoops were at 2 and 4 feet.';return announce(m,true)}
 if(!same(a,GROUPS[0][1])){m='Group A practised at 3 feet only. Put one hoop at 3 in their lane.';return announce(m,true)}
 if(!same(b,GROUPS[1][1])){m='Group B practised at 2 feet and at 4 feet.';return announce(m,true)}
 S.ran=true;announce('Test at 3 feet: Group B landed closer to the target, even though only Group A had practised at 3 feet.')}
/* ---- scene 5: sorting cards ---- */
function drop(bin){const k=CARDS[S.k];if(!k)return;if(bin===k[1]){S.k++;S.bad=null;return announce(`Yes: ${BINS[bin]}. ${k[2]}`)}S.bad=bin;announce(`Not this box. ${k[2]}`,true)}
/* ---- drawing ---- */
function rr(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);X().fillStyle=fill;X().fill();X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}
function word(t,x,y,px,ink,align,wt){const k=X();k.font=`${wt||700} ${px}${TYPE}`;k.fillStyle=ink||col('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=X(),rows=[];k.font=`700 ${px}${TYPE}`;for(const piece of t.split(' ')){const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+piece).width<=w)rows[n-1]+=' '+piece;else rows.push(piece)}return rows}
function para(t,x,y,w,px,ink,max){const rows=wrap(t,w,px).slice(0,max||3);rows.forEach((r,n)=>word(r,x,y+(n-(rows.length-1)/2)*(px+5),px,ink));return rows.length}
function top(t,won){const px=A.narrow?17:19,rows=wrap(t,A.W-40,px),h=rows.length*(px+7)+16;rr({x:8,y:6,w:A.W-16,h},won?col('goodbg'):col('tile'),won?col('good'):col('rim'),won?3:1.5);
 rows.forEach((r,n)=>word(r,22,15+n*(px+7)+px/2,px,null,'left'));let y=h+12;
 if(S.msg&&!won){const m=wrap(S.msg,A.W-32,px-2).slice(0,3);m.forEach((r,n)=>word(r,16,y+n*(px+3)+px/2,px-2,S.slip?col('stop'):col('good'),'left',600));y+=m.length*(px+3)+6}return y}
/* the throwing field: steps along the ground, the thrower, the hoop, the bag and the push meter */
function field(y){const k=X(),x0=34,sx=(A.W-x0-26)/(NSTEP+.4),gy=y+Math.max(110,(A.H-y)*.52),px=A.narrow?13:15,aim=target();S.geo={x0,sx,gy};
 k.fillStyle=col('grass');k.fillRect(0,gy,A.W,6);for(let d=1;d<=NSTEP;d++){const x=x0+d*sx;k.fillStyle=col('rim');k.fillRect(x-1,gy-6,2,14);word(String(d),x,gy+20,px,col('mute'))}
 word('steps',x0,gy+20,px,col('mute'));word('\u{1F9D2}',x0-8,gy-26,34,null,'center',400);
 const hx=x0+aim*sx;k.beginPath();k.ellipse(hx,gy-2,sx*.32,8,0,0,Math.PI*2);k.lineWidth=5;k.strokeStyle=col('hoop');k.stroke();word(`${aim}`,hx,gy-22,px+2,col('hoop'));
 let bx=x0+22,by=gy-52;if(S.fly){const t=S.fly.t;bx=x0+22+(S.fly.d*sx-22)*t;by=gy-52+52*t-Math.sin(Math.PI*t)*Math.min(140,(gy-y)*.8)}
 else if(grab&&grab.kind==='bag'){bx=grab.x;by=grab.y;k.setLineDash([5,5]);k.strokeStyle=col('bag');k.lineWidth=2;k.beginPath();k.moveTo(grab.x0,grab.y0);k.lineTo(bx,by);k.stroke();k.setLineDash([])}
 else if(S.landed!=null){word('\u25CF',x0+S.landed*sx,gy-8,14,col('bag'))}
 const br=A.narrow?17:19;k.beginPath();k.arc(bx,by,br,0,Math.PI*2);k.fillStyle=col('bagbg');k.fill();k.lineWidth=3;k.strokeStyle=col('bag');k.stroke();
 if(!S.fly&&!grab)hot.push({x:bx-br-8,y:by-br-8,w:2*br+16,h:2*br+16,bag:1});
 const my=gy+38,cw=Math.min(28,(A.W-120)/MAXP);word(`Push ${S.push}`,14,my+cw/2,px+1,null,'left');for(let i=1;i<=MAXP;i++){const r={x:96+(i-1)*(cw+2),y:my,w:cw,h:cw};rr(r,i<=S.push?col('bag'):col('tile'),col('rim'),1,5)}
 return my+cw+10}
/* the notebook of pushes that landed */
function notebook(y){const px=A.narrow?14:16,rows=[2,3,4],w=Math.min(300,A.W-20),r={x:A.W-w-10,y,w,h:rows.length*(px+10)+34};rr(r,col('tile'),col('rim'),1.5);word('My notebook',r.x+12,y+14,px,col('mute'),'left');
 rows.forEach((d,n)=>{const p=S.notes[d],yy=y+34+n*(px+10);word(`${d} steps:`,r.x+12,yy,px,null,'left');if(p){for(let i=0;i<p;i++){X().fillStyle=col('bag');X().fillRect(r.x+92+i*14,yy-px/2+2,11,px-4)}word(`push ${p}`,r.x+w-10,yy,px,null,'right')}else word('?  work it out',r.x+92,yy,px,col('mute'),'left')})}
const DRAW={
 find(y){field(y)},
 between(y){field(y);notebook(y)},
 plan(y){const k=X(),px=A.narrow?15:17,mw=(A.W-20)/5,mh=Math.max(110,Math.min(180,(A.H-y)*.45)),left=GOES-S.plan.length;
  for(let d=1;d<=5;d++){const r={x:10+(d-1)*mw+3,y,w:mw-6,h:mh},n=S.plan.filter(x=>x===d).length,lit=S.plan.length&&hitOnTest(S.plan,d)&&!n;
   rr(r,n?col('bagbg'):lit?col('goodbg'):col('tile'),n?col('bag'):col('rim'),n?3:1.5);word(`${d}`,r.x+r.w/2,r.y+18,px+3);word('steps',r.x+r.w/2,r.y+38,px-3,col('mute'));
   for(let i=0;i<n;i++){k.beginPath();k.arc(r.x+r.w/2,r.y+r.h-18-i*18,8,0,Math.PI*2);k.fillStyle=col('bag');k.fill()}if(lit)word('work it out',r.x+r.w/2,r.y+r.h-16,px-4,col('good'));hot.push({...r,mat:d})}
  let ty=y+mh+16;const pr={x:10,y:ty,w:Math.min(240,A.W-20),h:44};if(left){const gp=grab&&grab.kind==='pile'?{...pr,x:grab.x-pr.w/2,y:grab.y-22}:pr;rr(gp,col('bagbg'),col('bag'),3);word(`\u25CF Bags left: ${left}`,gp.x+gp.w/2,gp.y+22,px);if(!grab)hot.push({...pr,pile:1})}
  ty+=58;word('Test day:',10,ty+16,px,null,'left');TESTS.forEach((d,i)=>{const x=110+i*Math.min(90,(A.W-120)/3),res=S.test&&S.test[i];k.beginPath();k.ellipse(x,ty+16,24,9,0,0,Math.PI*2);k.lineWidth=4;
   k.strokeStyle=S.test?(res?col('good'):col('stop')):col('hoop');k.stroke();word(`${d}${S.test?(res?' \u2713':' \u2717'):''}`,x,ty+40,px,S.test?(res?col('good'):col('stop')):col('hoop'))})},
 study(y){const px=A.narrow?15:17,lh=Math.max(96,Math.min(130,(A.H-y-40)/2)),lx=A.narrow?14:116,fw=(A.W-lx-14)/FEET.length,dy=A.narrow?10:0;GROUPS.forEach(([name],g)=>{const ly=y+g*(lh+12),r={x:8,y:ly,w:A.W-16,h:lh},win=S.ran&&g===1;
   rr(r,win?col('goodbg'):col('tile'),g?col('b'):col('a'),win?4:2.5);word(name,16,ly+20,px,g?col('b'):col('a'),'left');if(win)word('\u{1F3C6} closer',A.narrow?A.W-20:16,A.narrow?ly+20:ly+lh-18,px-1,col('good'),A.narrow?'right':'left');
   FEET.forEach((f,i)=>{const cx=lx+i*fw+fw/2,cy=ly+lh/2+dy,on=S.lanes[g].includes(f);X().beginPath();X().ellipse(cx,cy,Math.min(30,fw*.42),12,0,0,Math.PI*2);X().lineWidth=on?6:2;X().strokeStyle=on?(g?col('b'):col('a')):col('rim');X().stroke();
    word(`${f} ft`,cx,cy+28,px-2,col('mute'));hot.push({x:cx-fw/2,y:ly+6,w:fw,h:lh-12,lane:g,foot:f})})})},
 sort(y){const k=CARDS[S.k],px=A.narrow?16:18,ch=A.narrow?88:78;let ty=y;
  if(k){const w=Math.min(460,A.W*.92),r={x:A.W/2-w/2,y:ty,w,h:ch};if(grab&&grab.kind==='card'){r.x=grab.x-w/2;r.y=grab.y-ch/2}rr(r,col('bagbg'),col('bag'),3);para(k[0],r.x+w/2,r.y+ch/2,w-24,px);if(!grab)hot.push({...r,card:1});ty+=ch+14}
  const bw=(A.W-26)/2,bh=Math.max(90,Math.min(170,A.H-ty-10));BINS.forEach((name,i)=>{const r={x:10+i*(bw+6),y:ty,w:bw,h:bh},bad=S.bad===i,n=CARDS.slice(0,S.k).filter(d=>d[1]===i).length;
   rr(r,bad?col('stopbg'):i?col('tile'):col('goodbg'),bad?col('stop'):i?col('rim'):col('good'),bad?4:2.5);word(i?'\u{1F501}':'\u{1F500}',r.x+bw/2,r.y+26,24,null,'center',400);para(name,r.x+bw/2,r.y+62,bw-14,px-1,bad?col('stop'):null,2);
   if(n)word('\u2713 '.repeat(n).trim(),r.x+bw/2,r.y+bh-16,15,col('good'));hot.push({...r,bin:i})})}};
const OVER={find:()=>S.found.length>=FIND.length,between:()=>S.notes[3]!=null,plan:()=>!!S.planOk,study:()=>!!S.ran,sort:()=>S.k>=CARDS.length};
const over=()=>part()!=='chal'&&OVER[part()]();
function paint(){hot=[];X().fillStyle=col('paper');X().fillRect(0,0,A.W,A.H);const p=part();
 if(p==='chal'){const y=top('Challenge: practise in different ways, around the target.',1);word('\u{1F9D2} \u25CF  \u2B55',A.W/2,y+(A.H-y)/2,40,null,'center',400);return}
 const won=OVER[p]();DRAW[p](top(won?WON[A.step]+(p==='between'&&S.firstGo?' And first go!':''):HEAD[A.step],won));A.fx.draw(X())}
/* pointer: drag the bag (further drag, harder push), a bag from the pile, or a card; tap mats, hoops and boxes */
function press(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;
 if(z.bag||z.pile||z.card){grab={kind:z.bag?'bag':z.pile?'pile':'card',x:p.x,y:p.y,x0:p.x,y0:p.y,p0:S.push};return true}tap(z);return false}
function tap(z){if(z.mat!=null)addGo(z.mat);else if(z.lane!=null)toggleHoop(z.lane,z.foot);else if(z.bin!=null)drop(z.bin)}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;if(grab.kind==='bag'){S.push=clampPush(Math.round(Math.hypot(p.x-grab.x0,p.y-grab.y0)/(A.W*.03)));A.cv.setAttribute('aria-label',`Push ${S.push}`)}A.redraw()}
function release(p){if(!grab)return;const g=grab;grab=null;if(g.kind==='bag'){Math.hypot(p.x-g.x0,p.y-g.y0)>12?throwBag():A.redraw();return}
 const z=hot.find(q=>within(p,q)&&(q.mat!=null||q.bin!=null));if(z)tap(z);else A.redraw()}
/* a button for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const p=part(),add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if((p==='find'||p==='between')&&!OVER[p]()){add('Softer push',()=>setPush(S.push-1));add('Harder push',()=>setPush(S.push+1));add(`Throw with push ${S.push}`,throwBag)}
 if(p==='plan'&&!S.planOk){for(let d=1;d<=5;d++)add(`A go at ${d} step${d>1?'s':''}`,()=>addGo(d));add('Sam\u2019s plan: all at 3',()=>setPlan(SAM));add('Start again',()=>setPlan([]));add('Test day',testDay)}
 if(p==='study'&&!S.ran){GROUPS.forEach(([name],g)=>FEET.forEach(f=>add(`${name}: hoop at ${f} ft`,()=>toggleHoop(g,f))));add('Run the test at 3 feet',runStudy)}
 if(p==='sort'&&!OVER.sort())BINS.forEach((n,i)=>add(`Put it in ${n}`,()=>drop(i)))}
/* challenge: each wrong answer names the slip */
function slip(tag){let m='Practise around the target in a few different ways.';
 if(tag==='same')m='Doing it the same way every time teaches one push. Change it a little each go, around the target.';
 if(tag==='feel')m='Practice in different ways often feels harder and gets fewer right today. That does not mean it is not working.';
 if(tag==='far')m='Vary around the target: a bit nearer and a bit further, not somewhere far away.';
 if(tag==='never')m='You can work out an in-between you never tried, from the ones on both sides.';
 if(tag==='edge')m='A push only fits its own distance. Further away needs a harder push you have not tried yet.';
 return m}
function quizNext(){qn++;const Q=QS[qn%QS.length],turn=qn%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(turn),...all.slice(0,turn)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',say=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=quizNext;c.say(say)}
/* steps */
function reset(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{push:3,fly:null,landed:null,tries:0,found:[],notes:{},firstGo:false,plan:[],test:null,planOk:false,lanes:[[],[]],ran:false,k:0,bad:null,msg:null,slip:false,check:()=>{}})}
function open(i){reset();if(PARTS[i]==='between')Object.assign(S.notes,NOTES);c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[PARTS[i]]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'How hard to throw',p:'Drag the bean bag: a longer drag is a harder push. Let go to throw. Each distance needs its own push.',
 task:'Land it at 2 steps, then at 4 steps',show:()=>play(0,[()=>setPush(pushFor(2)),throwBag,()=>setPush(pushFor(4)),throwBag],520),go:()=>open(0)},
{h:'Work out the in-between',p:'You practised two distances. Your notebook shows both pushes. The hoop is now between them.',
 predict:{q:'You never practised 3 steps. Can you land it first go?',opts:['No: I never practised 3 steps','Yes: try a push in the middle of 4 and 8'],ans:1},
 task:'Land it at 3 steps',show:()=>play(1,[()=>setPush(pushFor(3)),throwBag],450),go:()=>open(1)},
{h:'Same way, or different ways?',p:'Sam practises at 3 steps every time. Plan your own six goes. Test day has hoops at 2, 3 and 4 steps.',
 predict:{q:'Sam puts all six goes at 3 steps. How many test hoops will he land?',opts:['All three: he practised loads','Just the 3-step hoop'],ans:1},
 task:'Land all three test hoops with no goes at 3 steps',show:()=>play(2,[()=>setPlan([]),...[2,2,2,4,4,4].map(d=>()=>addGo(d)),testDay],300),go:()=>open(2)},
{h:'The real bean-bag study',p:'In 1978, Kerr and Booth tested 8-year-olds. One group threw at 3 feet. One group threw at 2 and 4 feet. Then both threw at 3 feet.',
 predict:{q:'Who threw better at 3 feet?',opts:['Group A: they practised at 3 feet','Group B: they practised at 2 and 4 feet'],ans:1},
 task:'Set up both groups, then run the test',show:()=>play(3,[()=>toggleHoop(0,3),()=>toggleHoop(1,2),()=>toggleHoop(1,4),runStudy],450),go:()=>open(3)},
{h:'Different ways at school',p:'It works for words and facts too. Change it a little each time, around what you want to learn.',
 task:'Sort all six cards',show:()=>play(4,CARDS.map(k=>()=>drop(k[1])),420),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();quizNext()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Practice lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move,up:release});buttons()}}).start()})})();
