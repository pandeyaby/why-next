/* Flagship – Simple design problems: needs, criteria and constraints (Science, ages 8-11; NGSS 3-5-ETS1-1). Five
   scenes and a challenge: sort needs from solution ideas; sort Mia's crayon-carrier brief into criteria (what it must
   do) and constraints (limits on materials, time and cost); swap fuzzy criteria for ones a test can check; tick three
   carriers against the brief and pick the one that meets every criterion inside every constraint; then write a whole
   brief for a new problem, leaving out a solution idea and fuzzy words. Not flagdesign (comparing two tested designs),
   flagshapejob (sketching a shape for the job) or flagcrit (success criteria for a piece of work). Pictures: dbrief_art.js. */
(()=>{const D=DBKIT,{NEEDS,NBINS,RULES,RBINS,VAGUE,DESIGNS,ROWS,BRIEF,BBINS,ASKS,INTRO,ALT,DONE,INK,SNOW,GOOD,WRONG,EDGE,SEL,TYPE}=D;
/* the reply for each kind of slip, shared by the challenge, the fuzzy-criteria scene and the carrier check */
function why(tag){let m='A brief has a need, criteria (what it must do) and constraints (limits on making it).';
 if(tag==='idea')m='That is a solution idea. A design problem starts with the need: what is wrong, or what someone wants.';
 if(tag==='swap')m='Criteria are what the design must do. Constraints limit how you make it: materials, time and cost.';
 if(tag==='vague')m='Too fuzzy to test. A criterion should name something you can count, time or try, like holds 12 crayons.';
 if(tag==='looks')m='Looking strong is a guess. A test, like loading it with all 12 crayons, shows if it is strong.';
 if(tag==='guess')m='What someone thinks is not a test. Shake it upside down 5 times and count what falls out.';
 if(tag==='best')m='Working best is not enough. A design that breaks a constraint does not solve this problem.';
 if(tag==='fail')m='Keeping to the limits is not enough. A design that fails a criterion does not do the job.';
 if(tag==='ignore')m='Constraints are part of the problem from the start. Write them down before you build.';
 return m}
VIS.reg('flagdbrief',c=>{
let A,pad,quiz,turn=-1,gen=0,hold=null,zones=[];const S={};
const KEY=['need','rule','fuzzy','check','brief','quiz'];
const dark=()=>A.col.dark,hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function say(msg,bad){S.msg=msg;S.err=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---------- sorting scenes (need, rule, brief) ---------- */
const DECK=()=>A.step===0?NEEDS:A.step===1?RULES:BRIEF,BOXES=()=>A.step===0?NBINS:A.step===1?RBINS:BBINS;
const unplaced=()=>DECK().findIndex((_,i)=>S.put[i]==null);
function place(i,b){const L=DECK();if(i==null||i<0||S.put[i]!=null)return;const card=L[i],want=card[1];
 if(b!==want){S.bad=i;S.pick=null;
  if(A.step===0)return say(want?`\u201c${card[0]}\u201d is an idea for fixing something, not the need. Ask: what is wrong?`:`\u201c${card[0]}\u201d says what is wrong, so it is the need, not an idea.`,true);
  if(A.step===1)return say(want?`\u201c${card[0]}\u201d is a limit on ${card[2]==='time'?'time':card[2]==='cost'?'cost':'materials'}, so it is a constraint. It is not a job the carrier does.`:`\u201c${card[0]}\u201d is a job the carrier must do, so it is a criterion.`,true);
  if(want===3)return say(why(card[2]),true);
  return say(want===0?'This one says what is needed, so it is the need.':want===1?`\u201c${card[0]}\u201d is a job the design must do: a criterion you can test.`:`\u201c${card[0]}\u201d limits how you make it: a constraint.`,true)}
 S.put[i]=b;S.bad=null;S.pick=null;say(`${card[0]}: ${BOXES()[b].split(':')[0].toLowerCase()}.`,false)}
/* ---------- fuzzy criteria ---------- */
function rewrite(j){const V=VAGUE[S.v];if(!V)return;const [t,tag]=V.opts[j];if(tag!=='ok'){S.bad=j;return say(why(tag),true)}
 S.bad=null;S.v++;say(`\u201c${V.say}\u201d becomes \u201c${t}\u201d. A test can check that.`,false)}
/* ---------- carrier check ---------- */
function test(i){const d=DESIGNS[i];if(!d)return;S.on=i;S.seen[i]=1;S.bad=null;const miss=ROWS.filter((_,r)=>!(r<3?d.crit[r]:d.cons[r-3]));
 say(miss.length?`${d.name}: fails ${miss.join(' and ')}.`:`${d.name}: every criterion met and every constraint kept.`,false)}
function choose(i){const d=DESIGNS[i];if(Object.keys(S.seen).length<3){S.bad=null;return say('Check all three carriers against the brief first.',true)}
 if(!d.cons.every(Boolean)){S.bad=i;S.on=i;return say(`${d.name} does the jobs, but it is ${d.note[3]} and costs ${d.note[5]}. ${why('best')}`,true)}
 if(!d.crit.every(Boolean)){S.bad=i;S.on=i;return say(`${d.name} keeps to the limits, but ${d.note[1]}. ${why('fail')}`,true)}
 S.won=i;S.on=i;S.bad=null;say(`${d.name}: it meets all three criteria and keeps all three constraints, so it solves the problem.`,false)}
/* ---------- drawing ---------- */
function box(r,state){const g=A.ctx,N=dark();g.fillStyle={bad:N?'#450a0a':'#fee2e2',good:N?'#14532d':'#dcfce7',sel:N?'#172554':'#dbeafe'}[state]||(N?'#1e293b':'#ffffff');
 D.rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle={bad:WRONG,good:GOOD,sel:SEL}[state]||EDGE;g.lineWidth=state?3:1.3;g.stroke()}
function words(t,x,y,w,size,col,max){const g=A.ctx,f=`800 ${size}${TYPE}`,rows=D.wrap(g,t,w-10,f).slice(0,max||3);g.font=f;g.fillStyle=col||(dark()?SNOW:INK);g.textAlign='center';g.textBaseline='top';
 rows.forEach((s,k)=>g.fillText(s,x,y+k*(size+3)));return rows.length*(size+3)}
function centred(t,r,size){const g=A.ctx,n=D.wrap(g,t,r.w-10,`800 ${size}${TYPE}`).slice(0,4).length;words(t,r.x+r.w/2,r.y+(r.h-n*(size+3))/2+1,r.w,size,null,4)}
function banner(t,won){const g=A.ctx,N=dark(),fs=A.narrow?15:18,f=`800 ${fs}${TYPE}`,rows=D.wrap(g,t,A.W-40,f),h=rows.length*fs*1.3+14;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');D.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?GOOD:EDGE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?SNOW:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((s,k)=>g.fillText(s,20,15+k*fs*1.3));let y=h+14;
 if(S.msg&&!won){const f2=`700 ${fs-2}${TYPE}`,r2=D.wrap(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.err?(N?'#fca5a5':WRONG):(N?'#86efac':GOOD);r2.forEach((s,k)=>g.fillText(s,16,y+k*(fs+2)));y+=r2.length*(fs+2)+6}
 return y}
function sorter(y){const L=DECK(),B=BOXES(),n=B.length,cols=A.narrow&&n>2?2:n,brow=Math.ceil(n/cols),gap=8,bw=(A.W-20-gap*(cols-1))/cols,bh=A.narrow?(n>2?74:120):(n>2?70:90),top=A.H-brow*(bh+gap)-2;
 B.forEach((label,b)=>{const r={x:10+(b%cols)*(bw+gap),y:top+Math.floor(b/cols)*(bh+gap),w:bw,h:bh};box(r,hold&&hit(hold,r)?'sel':'');const got=L.filter((_,i)=>S.put[i]===b).length;
  words(label+(got?` (${got})`:''),r.x+r.w/2,r.y+8,r.w,A.narrow?13:15,null,2);
  L.forEach((card,i)=>{if(S.put[i]!==b)return;const k=L.slice(0,i).filter((_,j)=>S.put[j]===b).length;A.ctx.fillStyle=GOOD;A.ctx.beginPath();A.ctx.arc(r.x+16+k*16,r.y+r.h-14,6,0,7);A.ctx.fill()});
  zones.push({...r,bin:b,tap:()=>place(S.pick!=null?S.pick:unplaced(),b)})});
 const left=L.map((_,i)=>i).filter(i=>S.put[i]==null),cc=3,cw=(A.W-20-gap*(cc-1))/cc,rows=Math.max(1,Math.ceil(L.length/cc)),ch=Math.min(A.narrow?124:84,(top-y-8)/rows-gap);
 L.forEach((card,i)=>{const home0={x:10+(i%cc)*(cw+gap),y:y+2+Math.floor(i/cc)*(ch+gap),w:cw,h:ch};if(S.put[i]!=null){box(home0,'good');centred(card[0],{...home0,h:home0.h-20},A.narrow?12:14);words('\u2192 '+B[S.put[i]].split(':')[0],home0.x+home0.w/2,home0.y+home0.h-20,home0.w,A.narrow?12:13,dark()?'#86efac':GOOD,1);return}const home={x:10+(i%cc)*(cw+gap),y:y+2+Math.floor(i/cc)*(ch+gap),w:cw,h:ch};let r=home;if(hold&&hold.i===i)r={...home,x:hold.x-cw/2,y:hold.y-ch/2};
  box(r,S.bad===i?'bad':S.pick===i?'sel':'');centred(card[0],r,A.narrow?12:14);if(!hold)zones.push({...home,card:i})});
 return left.length}
function fuzzy(y){const g=A.ctx,N=dark(),V=VAGUE[Math.min(S.v,VAGUE.length-1)],end=S.v>=VAGUE.length,room=end?0:(A.narrow?3*66:3*54),top=A.H-room;
 const card={x:10,y:y+2,w:A.W*.62,h:A.narrow?96:84};box(card,end?'good':'sel');
 words(end?'All three fixed':'Fuzzy criterion',card.x+card.w/2,card.y+10,card.w,A.narrow?13:14,N?'#93c5fd':SEL,1);words(end?'Count it, shake it, time it':`\u201c${V.say}\u201d`,card.x+card.w/2,card.y+34,card.w,A.narrow?16:20,null,2);
 const ts=Math.min(card.h*.95,A.W-card.w-40,100),tx=card.x+card.w+(A.W-card.x-card.w)/2,ty=card.y+card.h/2,last=VAGUE[S.v-1];
 if(last)D.tool(g,tx,ty-6,ts*.8,last.test,N);else words('?',tx,ty-ts*.35,ts,Math.round(ts*.6),EDGE,1);
 let ry=card.y+card.h+12;const rh=A.narrow?62:44;VAGUE.forEach((x,j)=>{if(j>=S.v)return;const r={x:10,y:ry,w:A.W-20,h:rh};box(r,'good');centred(`\u2713 ${x.say.replace('.','')} \u2192 ${x.opts[0][0]}`,r,A.narrow?13:15);ry+=rh+8});
 if(end)return;V.opts.forEach(([t],j)=>{const r={x:10,y:top+j*(room/3),w:A.W-20,h:room/3-8};box(r,S.bad===j?'bad':'');centred(t,r,A.narrow?13:16);zones.push({...r,tap:()=>rewrite(j)})})}
function checker(y){const g=A.ctx,N=dark(),tw=(A.W-36)/3,th=A.narrow?132:112,sz=A.narrow?12:14,all=Object.keys(S.seen).length===3,pickH=all&&S.won==null?(A.narrow?54:46):0;
 DESIGNS.forEach((d,i)=>{const home={x:10+i*(tw+8),y:y+2,w:tw,h:th};let r=home;if(hold&&hold.d===i)r={...home,x:hold.x-tw/2,y:hold.y-th/2};
  box(r,S.won===i?'good':S.bad===i?'bad':S.on===i?'sel':'');D.carrier(g,r.x+r.w/2,r.y+th-44,Math.min(th*.5,tw*.5),d.kind,N,d.kind==='cup'&&!!S.seen[i]);
  words((S.seen[i]?'\u2713 ':'')+d.name,r.x+r.w/2,r.y+th-38,r.w,sz,null,2);if(!hold)zones.push({...home,design:i})});
 const by=y+th+12,bh=A.H-by-pickH-10,board={x:10,y:by,w:A.W-20,h:bh};S.board=board;box(board,hold&&hit(hold,board)?'sel':'');
 const d=DESIGNS[S.on],rh=Math.min(A.narrow?44:32,(bh-34)/6),fs=A.narrow?12:14;words(d?`Check board: ${d.name}`:'Check board: drag a carrier here',A.W/2,by+6,A.W-40,fs+1,null,1);
 ROWS.forEach((row,k)=>{const ry=by+28+k*rh,ok=d?(k<3?d.crit[k]:d.cons[k-3]):null;g.font=`700 ${fs}${TYPE}`;g.textAlign='left';g.textBaseline='middle';g.fillStyle=N?SNOW:INK;
  g.fillText((k<3?'Criterion: ':'Limit: ')+row,22,ry+rh/2);if(d){g.textAlign='right';g.fillStyle=ok?(N?'#86efac':GOOD):(N?'#fca5a5':WRONG);g.fillText(`${ok?'\u2713':'\u2717'} ${d.note[k]}`,A.W-22,ry+rh/2)}
  if(k===2){g.strokeStyle=EDGE;g.lineWidth=1;g.beginPath();g.moveTo(20,ry+rh);g.lineTo(A.W-20,ry+rh);g.stroke()}});
 if(pickH){const pw=(A.W-36)/3;DESIGNS.forEach((x,i)=>{const r={x:10+i*(pw+8),y:A.H-pickH-4,w:pw,h:pickH-6};box(r,S.bad===i?'bad':'');centred(`Pick: ${x.name}`,r,A.narrow?12:14);zones.push({...r,tap:()=>choose(i)})})}}
const GOAL={need:()=>A.step===0&&unplaced()<0,rule:()=>A.step===1&&unplaced()<0,fuzzy:()=>S.v>=VAGUE.length,check:()=>S.won===2,brief:()=>A.step===4&&unplaced()<0};
const ASK={need:()=>'Is it the need, or an idea for a solution?',rule:()=>'Is it a job it must do, or a limit on making it?',fuzzy:()=>`Make criterion ${Math.min(S.v+1,3)} of 3 testable`,
 check:()=>Object.keys(S.seen).length<3?`Check each carrier (${Object.keys(S.seen).length} of 3)`:'Which carrier solves the problem?',brief:()=>'Write the plant brief'};
function paint(){const g=A.ctx,k=KEY[A.step];zones=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: needs, criteria and constraints',1);D.carrier(g,A.W*.28,A.H-24,Math.min(A.H-y-60,A.W*.3,140),'box',dark(),false);D.plant(g,A.W*.72,A.H-24,Math.min(A.H-y-60,A.W*.34,160),true,dark());return}
 const won=GOAL[k](),y=banner(won?DONE[A.step]:ASK[k](),won);
 if(k==='need'||k==='rule'||k==='brief')sorter(y);if(k==='fuzzy')fuzzy(y);if(k==='check')checker(y);
 if(k==='brief'&&!won&&A.W>460)D.plant(g,A.W-40,y+40,60,false,dark());A.fx.draw(g)}
/* ---------- pointer: drag a card to a box or a carrier to the board; tap anything ---------- */
function down(p){const z=[...zones].reverse().find(r=>hit(p,r));if(!z)return false;
 if(z.card!=null||z.design!=null){hold={i:z.card,d:z.design,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<=12;
 if(h.d!=null){if(tap||hit(p,S.board))return test(h.d);A.redraw();return}
 if(tap){S.pick=h.i;return say(`\u201c${DECK()[h.i][0]}\u201d: now tap a box.`,false)}const z=zones.find(r=>r.bin!=null&&hit(p,r));if(z)place(h.i,z.bin);else A.redraw()}
/* ---------- a button for every canvas action ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=KEY[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='need'||k==='rule'||k==='brief'){const i=S.pick!=null?S.pick:unplaced();if(i>=0)BOXES().forEach((b,n)=>add(`${DECK()[i][0]} \u2192 ${b.split(':')[0]}`,()=>place(i,n)))}
 if(k==='fuzzy'&&VAGUE[S.v])VAGUE[S.v].opts.forEach(([t],j)=>add(t,()=>rewrite(j)));
 if(k==='check'){DESIGNS.forEach((d,i)=>add(`Check: ${d.name}`,()=>test(i)));if(Object.keys(S.seen).length===3&&S.won==null)DESIGNS.forEach((d,i)=>add(`Pick: ${d.name}`,()=>choose(i)))}}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(turn+1)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Yes: ${a}.`:why(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function fresh(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{put:{},pick:null,bad:null,v:0,seen:{},on:null,won:null,board:null,msg:null,err:false,check:()=>{}})}
function open(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KEY[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Start with the need',p:INTRO[0],predict:{q:'Mia says: \u201cMy crayons keep spilling.\u201d What should a designer do first?',opts:['Start building a box straight away','Say clearly what the problem is'],ans:1},task:'Sort all six cards',
 show:()=>demo(0,[()=>place(1,0),()=>place(0,0),()=>place(1,1),()=>place(2,0),()=>place(3,1),()=>place(4,0),()=>place(5,1)],420),go:()=>open(0)},
{h:'Criteria or constraints?',p:INTRO[1],predict:{q:'\u201cMake it in 20 minutes.\u201d Is that a job the carrier must do, or a limit on making it?',opts:['A job it must do','A limit on making it'],ans:1},task:'Sort Mia\u2019s brief',
 show:()=>demo(1,[()=>place(3,0),()=>place(0,0),()=>place(1,1),()=>place(2,0),()=>place(3,1),()=>place(4,0),()=>place(5,1)],420),go:()=>open(1)},
{h:'Make it testable',p:INTRO[2],task:'Fix all three fuzzy criteria',show:()=>demo(2,[()=>rewrite(1),()=>rewrite(0),()=>rewrite(0),()=>rewrite(0)],650),go:()=>open(2)},
{h:'Check the carriers',p:INTRO[3],predict:{q:'The metal tin does every job, but costs 8 tokens. The limit is 5. Does it solve this design problem?',opts:['Yes, it works best','No, it breaks a limit'],ans:1},task:'Check all three, then pick one',
 show:()=>demo(3,[()=>test(0),()=>test(1),()=>test(2),()=>choose(0),()=>choose(2)],600),go:()=>open(3)},
{h:'Write a brief',p:INTRO[4],task:'Place all seven cards',
 show:()=>demo(4,[()=>place(3,1),()=>place(0,0),()=>place(1,1),()=>place(2,2),()=>place(3,3),()=>place(4,1),()=>place(5,2),()=>place(6,3)],400),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.55,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Design brief lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
