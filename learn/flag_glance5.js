/* Flagship – Seeing 4 and 5 at a glance: dot patterns and five frames (Maths, ages 4-5). Five scenes and a challenge:
   quick looks at dice patterns that hide again too fast to count; move a scattered five into the dice-5 spots; say how
   you saw it (2 and 2, 4 and 1, 3 and 2); fill a five frame from the left to make 5, then 4; and count big and tiny
   counters to find that size does not change how many. Not flagglance (1, 2 or 3 at a glance, ages 3-4), a counting
   lab or a number-bonds lab. Data and dot drawing: glance5_art.js. */
(()=>{const K=G5KIT,{FLASH,MESS,CARDS,CHIPS,CHIP_ORDER,FRAME,BIG,TINY,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* why a challenge answer is wrong */
function slipNote(tag){let m='Look for a pattern, then count to check.';
 if(tag==='mid')m='Four dots sit in the corners. One more in the middle makes 5.';
 if(tag==='gap')m='A five frame has 5 boxes. Full is 5. One empty box means 4.';
 if(tag==='parts')m='Put the two small groups together: 2 and 2 make 4.';
 if(tag==='size')m='Big or tiny, each counter is one. 5 is more than 4.';
 if(tag==='spread')m='Moving counters apart does not change how many. Still 5.';
 if(tag==='count')m='When dots are messy, count them, or move them into a pattern you know.';
 return m}
VIS.reg('flagglance5',c=>{c.fig.classList.add('young');
let A,ctl,quiz,turn=-1,run=0,held=null,hits=[];const S={};
const SCENE=['flash','tidy','parts','frame','size','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const near=(p,q,d)=>Math.hypot(p.x-q.x,p.y-q.y)<=d;
/* report an outcome: canvas label, screen reader, redraw, then test the step goal */
function tell(msg,wrong){S.msg=msg;S.err=!!wrong;if(wrong)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);fillCtl();A.redraw();S.check()}
/* scene 1: flash the card, then answer how many */
function flash(){if(S.r1>=FLASH.length)return;S.show=true;S.seen=true;const r0=run;S.msg='Look!';S.err=false;A.redraw();
 setTimeout(()=>{if(r0===run){S.show=false;A.redraw()}},1100)}
const HOW={d4:'One dot in each corner makes 4.',d5:'Four corners and one in the middle make 5.',r32:'3 on top and 2 below make 5.'};
function answer(n){const F=FLASH[S.r1];if(!F)return;
 if(!S.seen)return tell('Tap the card first for a quick look.',true);
 if(n!==F.n){S.oops=n;let m='Look again. Tap the card for another quick look.';
  if(F.n===4&&n===5)m='Look again: 4 corners and no dot in the middle. That is 4.';
  if(F.n===5&&n===4)m=F.pat==='d5'?'You missed one: there is a dot in the middle too. That makes 5.':'Look again: 3 on top and 2 below. 3 and 2 make 5.';
  return tell(m,true)}
 S.r1++;S.seen=false;S.show=false;S.oops=null;tell(`Yes, ${n}! ${HOW[F.pat]}`,false)}
/* scene 2: move counter i into dice spot j */
function place(i,j){if(i==null||S.at[i]!=null)return;
 if(S.at.includes(j))return tell('That spot has a counter. Use an empty spot.',true);
 S.at[i]=j;S.sel=null;const n=S.at.filter(v=>v!=null).length;tell(n<5?`${n} in the dice. ${5-n} still on the table.`:'All 5 in the dice spots: now you see 5 at a glance.',false)}
const freeCounter=()=>S.at.findIndex(v=>v==null);
/* scene 3: put the next label on card k */
function label(k){const chip=CHIP_ORDER[S.ci];if(chip==null)return;
 if(S.lab[k]!=null)return tell('That card has its label already.',true);
 if(chip!==k){S.oops=k;return tell(['This card has 2 blue and 2 orange: 2 and 2 make 4.','This card has 4 blue and 1 orange in the middle: 4 and 1 make 5.','This card has 3 blue and 2 orange: 3 and 2 make 5.'][k],true)}
 S.lab[k]=chip;S.ci++;S.oops=null;tell(`Yes: ${CHIPS[chip]}.`,false)}
/* scene 4: tap box b of the five frame (add at the left, take from the end) */
const filled=()=>S.box.filter(Boolean).length;
function tapBox(b){const n=filled();
 if(!S.box[b]){if(b!==n)return tell('Fill from the left, so any gap is at the end.',true);S.box[b]=1}
 else{if(b!==n-1)return tell('Take away from the end, so the gap stays at the end.',true);S.box[b]=0}
 frameCheck()}
function frameCheck(){const n=filled(),t=FRAME[S.fi];
 if(t!=null&&n===t){S.fi++;return tell(S.fi===1?'A full five frame: that is 5. Now make 4.':'One empty box: that is 4. You did not need to count.',false)}
 tell(S.fi===0?`Keep going: make 5.`:`Make 4: take one away from the end.`,false)}
/* scene 5: count counter i of group s (0 = big, 1 = tiny), then judge */
function countOne(s,i){const L=S.cnt[s];if(L.includes(i))return tell('Already counted. Touch each counter once.',true);
 L.push(i);tell(`${s?'Tiny':'Big'}: ${L.length}`,false)}
const counted=()=>S.cnt[0].length===BIG.length&&S.cnt[1].length===TINY.length;
function judge(v){if(!counted())return tell('Count both groups first. Tap each counter.',true);
 if(v!==1){S.oops=v;return tell(v===0?'Big counters take up more room, but there are only 4. Each counter is one.':'Count again: 4 big and 5 tiny. 5 is more than 4.',true)}
 S.said=1;S.oops=null;tell('Yes: 5 tiny counters are more than 4 big ones.',false)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark,fsz=n=>A.narrow?n:n+2;
function panel(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.path(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.5;g.stroke()}
function text(t,x,y,w,size,align){const g=A.ctx;g.font=`800 ${size}${FONT}`;g.fillStyle=dk()?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 const rows=K.wrap(g,t,w-8,g.font).slice(0,3);rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)));return rows.length*(size+4)}
function header(t,won){const g=A.ctx,D=dk(),fs=fsz(16),rows=K.wrap(g,t,A.W-40,`800 ${fs}${FONT}`),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.path(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f=`700 ${fs-1}${FONT}`,r=K.wrap(g,S.msg,A.W-32,f).slice(0,3);g.font=f;g.fillStyle=S.err?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
function row(n,y0,h){const gap=10,w=(A.W-20-gap*(n-1))/n;return [...Array(n)].map((_,i)=>({x:10+i*(w+gap),y:y0,w,h}))}
const DRAW={
 flash(y){const g=A.ctx,F=FLASH[S.r1],chipH=58,side=Math.min(A.W-60,A.H-y-chipH-34,250),card={x:A.W/2-side/2,y:y+6,w:side,h:side};
  if(!F){panel(card,'good');text('3 out of 3!',A.W/2,card.y+side/2-12,side,fsz(20));return}
  panel(card,S.show?'':'sel');if(S.show)K.pattern(g,F.pat,A.W/2,card.y+side/2,side*.36,dk());
  else{g.fillStyle=dk()?'#334155':'#e0e7ff';K.path(g,card.x+12,card.y+12,side-24,side-24,10);g.fill();text(S.seen?'Hidden! How many?':'Tap for a quick look',A.W/2,card.y+side/2-12,side-30,fsz(17))}
  if(!S.show)hits.push({...card,tap:flash});
  row(4,A.H-chipH-12,chipH).forEach((r,i)=>{panel(r,S.oops===i+3?'bad':'');text(String(i+3),r.x+r.w/2,r.y+r.h/2-13,r.w,26);hits.push({...r,tap:()=>answer(i+3)})});
  text(`Card ${Math.min(S.r1+1,3)} of 3`,A.W/2,card.y+side+6,200,14)},
 tidy(y){const g=A.ctx,N=A.narrow,h=A.H-y-12,tab=N?{x:10,y,w:A.W-20,h:h*.5}:{x:10,y,w:A.W*.55-15,h},die=N?{x:A.W/2-h*.22,y:y+h*.54,w:h*.44,h:h*.44}:{x:A.W*.55+5,y:y+h/2-Math.min(h,A.W*.45-15)/2,w:Math.min(h,A.W*.45-15),h:Math.min(h,A.W*.45-15)};
  const done=freeCounter()<0;panel(tab,'');text('Table',tab.x+14,tab.y+8,120,15,'left');panel(die,done?'good':'');
  const R=Math.min(die.w*.11,28),spots=K.PAT.d5.p.map(([a,b])=>({x:die.x+die.w/2+a*die.w*.62,y:die.y+die.h/2+b*die.h*.62}));
  spots.forEach((q,j)=>{g.strokeStyle=dk()?'#94a3b8':'#475569';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.arc(q.x,q.y,R+3,0,7);g.stroke();g.setLineDash([]);hits.push({x:q.x-R-8,y:q.y-R-8,w:2*R+16,h:2*R+16,spot:j,tap:()=>place(S.sel!=null?S.sel:freeCounter(),j)})});
  const col=K.DOTS[dk()?'dark':'light'][0];
  MESS.forEach(([a,b],i)=>{if(S.at[i]!=null){const q=spots[S.at[i]];K.dot(g,q.x,q.y,R,col,dk());return}
   let p={x:tab.x+30+a*(tab.w-60),y:tab.y+34+b*(tab.h-56)};if(held&&held.i===i)p={x:held.x,y:held.y};
   if(S.sel===i){g.strokeStyle=PICK;g.lineWidth=4;g.beginPath();g.arc(p.x,p.y,R+7,0,7);g.stroke()}K.dot(g,p.x,p.y,R,col,dk());if(!held)hits.push({x:p.x-R-10,y:p.y-R-10,w:2*R+20,h:2*R+20,ctr:i})})},
 parts(y){const g=A.ctx,N=A.narrow,cardH=Math.min((A.H-y)*.62,230),cards=row(3,y+4,cardH);
  cards.forEach((r,k)=>{const lab=S.lab[k];panel(r,lab!=null?'good':S.oops===k?'bad':held&&inside(held,r)?'sel':'');const s=Math.min(r.w*.4,(r.h-64)*.42);K.pattern(g,CARDS[k],r.x+r.w/2,r.y+(r.h-50)/2+4,s,dk());
   if(lab!=null)text(CHIPS[lab],r.x+r.w/2,r.y+r.h-44,r.w-6,N?13:15);hits.push({...r,card:k,tap:()=>label(k)})});
  const chip=CHIP_ORDER[S.ci];if(chip==null)return;const home={x:A.W/2-110,y:y+cardH+16,w:220,h:Math.min(64,A.H-y-cardH-28)},at=held?{...home,x:held.x-home.w/2,y:held.y-home.h/2}:home;
  panel(at,'sel');text(CHIPS[chip],at.x+at.w/2,at.y+at.h/2-11,at.w,fsz(17));if(!held)hits.push({...home,lift:1})},
 frame(y){const g=A.ctx,bw=Math.min((A.W-40)/5,96),fx=A.W/2-bw*2.5,fy=y+16,col=K.DOTS[dk()?'dark':'light'][0],full=S.fi>=FRAME.length;
  g.lineWidth=3;g.strokeStyle=full?OK:(dk()?PALE:INK);for(let b=0;b<5;b++){const r={x:fx+b*bw,y:fy,w:bw,h:bw};g.fillStyle=dk()?'#1e293b':'#ffffff';g.fillRect(r.x,r.y,r.w,r.h);g.strokeRect(r.x,r.y,r.w,r.h);
   if(S.box[b])K.dot(g,r.x+bw/2,r.y+bw/2,bw*.32,col,dk());hits.push({...r,box:b,tap:()=>tapBox(b)})}
  const ty=fy+bw+24,tray={x:A.W/2-120,y:ty,w:240,h:Math.min(90,A.H-ty-12)};panel(tray,'');text('Counters: drag one to a box',tray.x+tray.w/2,tray.y+8,tray.w,14);
  [0,1,2].forEach(i=>K.dot(g,tray.x+tray.w/2+(i-1)*42,tray.y+tray.h*.62,15,col,dk()));if(!held)hits.push({...tray,lift:1});
  if(held)K.dot(g,held.x,held.y,bw*.32,col,dk())},
 size(y){const g=A.ctx,N=A.narrow,h=A.H-y-12-(counted()?0:0),ph=N?(h-10)/2:h,pw=N?A.W-20:(A.W-30)/2,P=[{x:10,y,w:pw,h:ph},N?{x:10,y:y+ph+10,w:pw,h:ph}:{x:20+pw,y,w:pw,h:ph}];
  const col=K.DOTS[dk()?'dark':'light'];[BIG,TINY].forEach((G,s)=>{const r=P[s],n=S.cnt[s].length;panel(r,n===G.length?'good':'');text(`${s?'Tiny':'Big'} counters${n?': '+n:''}`,r.x+12,r.y+8,r.w,15,'left');
   const rad=s?Math.min(r.w,r.h)*.045:Math.min(r.w,r.h)*.13;G.forEach(([a,b],i)=>{const q={x:r.x+20+a*(r.w-40),y:r.y+32+b*(r.h-52)};K.dot(g,q.x,q.y,Math.max(rad,6),col[s],dk());
    const k=S.cnt[s].indexOf(i);if(k>=0){g.font=`800 ${s?14:20}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=dk()?INK:'#ffffff';if(s){g.fillStyle=dk()?PALE:INK;g.fillText(String(k+1),q.x,q.y-rad-11)}else g.fillText(String(k+1),q.x,q.y)}
    hits.push({x:q.x-24,y:q.y-24,w:48,h:48,cx:q.x,cy:q.y,tap:()=>countOne(s,i)})})})}};
const GOAL={flash:()=>S.r1>=FLASH.length,tidy:()=>freeCounter()<0,parts:()=>S.ci>=CHIP_ORDER.length,frame:()=>S.fi>=FRAME.length,size:()=>counted()&&S.said===1};
const TODO={flash:'How many dots? Do not count: just look.',tidy:'Put each counter in a dice spot.',parts:'Which label fits this card?',frame:'Make 5. Then make 4.',size:'Count each group. Which has more?'};
function paint(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: how many at a glance?',1),cs=row(3,y+8,Math.min(150,A.H-y-20));['d4','d5','p22'].forEach((p,i)=>{panel(cs[i],'');K.pattern(g,p,cs[i].x+cs[i].w/2,cs[i].y+cs[i].h/2,Math.min(cs[i].w,cs[i].h)*.36,dk())});return}
 const ok=GOAL[k]();DRAW[k](header(ok?DONE[A.step]:TODO[k],ok));A.fx.draw(g)}
/* ---------- pointer: drag counters and labels, or tap ---------- */
function pick(p){const c2=hits.filter(r=>inside(p,r)&&(r.tap||r.lift||r.ctr!=null)),dots=c2.filter(r=>r.cx!=null);
 if(dots.length)return dots.sort((a,b)=>Math.hypot(p.x-a.cx,p.y-a.cy)-Math.hypot(p.x-b.cx,p.y-b.cy))[0];return c2[c2.length-1]}
function down(p){const h=pick(p);if(!h)return false;
 if(h.ctr!=null){held={i:h.ctr,x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}
 if(h.lift){held={x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}h.tap();return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){if(!held)return;const h0=held;held=null;A.redraw();const k=SCENE[A.step],tap=Math.hypot(p.x-h0.sx,p.y-h0.sy)<=12;
 if(k==='tidy'){if(tap){S.sel=h0.i;return tell('Now tap an empty spot on the dice.',false)}const s=hits.find(r=>r.spot!=null&&inside(p,r));if(s)place(h0.i,s.spot);return}
 if(tap)return;if(k==='parts'){const c2=hits.find(r=>r.card!=null&&inside(p,r));if(c2)label(c2.card)}
 if(k==='frame'){const b=hits.find(r=>r.box!=null&&inside(p,r));if(b&&!S.box[b.box])tapBox(b.box)}}
/* ---------- a button for every action ---------- */
function fillCtl(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='flash'&&S.r1<FLASH.length){b('Quick look',flash);[3,4,5,6].forEach(n=>b(`${n} dots`,()=>answer(n)))}
 if(k==='tidy'&&freeCounter()>=0)[0,1,2,3,4].forEach(j=>{if(!S.at.includes(j))b(`Move a counter to dice spot ${j+1}`,()=>place(freeCounter(),j))});
 if(k==='parts'&&S.ci<CHIP_ORDER.length)[0,1,2].forEach(j=>{if(S.lab[j]==null)b(`Put "${CHIPS[CHIP_ORDER[S.ci]]}" on card ${j+1}`,()=>label(j))});
 if(k==='frame'&&S.fi<FRAME.length){b('Put a counter in the next box',()=>tapBox(filled()));if(filled())b('Take the last counter away',()=>tapBox(filled()-1))}
 if(k==='size'&&S.said!==1){if(S.cnt[0].length<BIG.length)b('Count the next big counter',()=>countOne(0,S.cnt[0].length));if(S.cnt[1].length<TINY.length)b('Count the next tiny counter',()=>countOne(1,S.cnt[1].length));
  [['The big counters have more',0],['The tiny counters have more',1],['They are the same',2]].forEach(([t,v])=>b(t,()=>judge(v)))}}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(turn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>reply(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:slipNote(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{r1:0,show:false,seen:false,at:[null,null,null,null,null],sel:null,ci:0,lab:{},box:[0,0,0,0,0],fi:0,cnt:[[],[]],said:0,oops:null,msg:null,err:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillCtl();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Quick look',p:INTRO[0],predict:{q:'The dots show for just a moment. Can you say how many without counting?',opts:['No: you must count every dot','Yes: the pattern shows how many'],ans:1},task:'Get all 3 cards right',
 show:()=>play(0,[flash,()=>answer(5),flash,()=>answer(4),flash,()=>answer(5),flash,()=>answer(5)],700),go:()=>open(0)},
{h:'Make a pattern',p:INTRO[1],predict:{q:'5 counters all over the table, or 5 in a dice pattern: which is quicker to see?',opts:['Just as quick: they are both 5','The dice pattern'],ans:1},task:'Move all 5 counters into the dice',
 show:()=>play(1,[()=>place(0,0),()=>place(1,0),()=>place(1,1),()=>place(2,2),()=>place(3,3),()=>place(4,4)],600),go:()=>open(1)},
{h:'How did you see it?',p:INTRO[2],predict:{q:'You see 2 dots and 2 more dots. How many is that?',opts:['You have to count from 1 to know','4: two and two make 4'],ans:1},task:'Put each label on its card',
 show:()=>play(2,[()=>label(0),()=>label(2),()=>label(0),()=>label(1)],700),go:()=>open(2)},
{h:'Five frame',p:INTRO[3],predict:{q:'A five frame has one empty box. How many counters are in it?',opts:['5: there are 5 boxes','4: one box is empty'],ans:1},task:'Make 5, then make 4',
 show:()=>play(3,[()=>tapBox(2),()=>tapBox(0),()=>tapBox(1),()=>tapBox(2),()=>tapBox(3),()=>tapBox(4),()=>tapBox(4)],600),go:()=>open(3)},
{h:'Big or tiny?',p:INTRO[4],predict:{q:'4 big counters or 5 tiny counters: which group has more?',opts:['The big ones: they take up more room','The tiny ones: there are more of them'],ans:1},task:'Count both groups and say which has more',
 show:()=>play(4,[()=>countOne(0,0),()=>countOne(0,0),()=>countOne(0,1),()=>countOne(0,2),()=>countOne(0,3),()=>countOne(1,0),()=>countOne(1,1),()=>countOne(1,2),()=>countOne(1,3),()=>countOne(1,4),()=>judge(0),()=>judge(1)],450),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;fillCtl()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Glance lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});fillCtl()}}).start()})})();
