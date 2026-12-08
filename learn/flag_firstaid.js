/* Flagship – First aid for small hurts: cuts, nosebleeds and burns (Personal & Social, ages 8-10). Five scenes and a
   challenge: put the four steps for a small cut in order (wash hands, press, rinse, dry and cover); for a nosebleed choose
   lean forward over tip back, pinch the soft part not the bony top, and set a dial to 10-15 minutes; for a burn drag cool
   running water (not ice, butter, cream or a plaster) onto the hand and set the dial to 20 minutes; sort hurts into
   small (first aid) or get help now (999); and find the wrong tips in Jay's list. Not flagemcall (making the call),
   flagkitchen or flagfwork (staying away from hot things). Data, figures and the timer dial: firstaid_art.js. */
(()=>{const K=AIDKIT,{INK,PALE,OK,BAD,RULE,PICK,RED,FONT,CUT,DEAL,BURN,HELP,TIPS,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Think about what each step does: press stops bleeding, water cools a burn, leaning forward keeps blood out of the throat.';
 if(tag==='back')m='Tipping the head back sends blood down the throat, which can make you sick. Sit, lean forward and pinch the soft part.';
 if(tag==='short')m='1 minute is far too short. A burn needs cool running water for 20 minutes, even when it stops hurting.';
 if(tag==='check')m='Letting go to check lets it start again. Keep pinching for 10 to 15 minutes without letting go.';
 return m}
VIS.reg('flagfirstaid',c=>{
let A,ctl,quiz,qn=-1,gen=0,drag=null,zones=[];const S={};
const SCENE=['cut','nose','burn','help','fix','quiz'];
const within=(p,z)=>!!z&&(z.r?Math.hypot(p.x-z.x,p.y-z.y)<=z.r:p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h);
const dk=()=>A.col.dark,ink=()=>dk()?PALE:INK,yes=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,blood=()=>dk()?'#f87171':RED;
/* every action: speak it, describe the canvas, redraw, then test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: the steps for a cut ---------- */
function place(j){if(S.placed>=CUT.length||j<S.placed)return;if(j!==S.placed)return say(CUT[j].early,true);
 S.placed++;say(`Step ${j+1}: ${CUT[j].t}.`+(S.placed===CUT.length?' All four steps are in order.':''))}
/* ---------- scene 2: a nosebleed ---------- */
function pose(k){if(S.sub!=='pose')return;if(k==='back')return say('Tipping the head back sends the blood down the throat, which can make Mo feel sick. Sit down and lean forward.',true);
 S.sub='pinch';say('Yes! Sit down and lean forward, so the blood comes out of the nose and not down the throat. Now, where do you pinch?')}
function pinch(k){if(S.sub!=='pinch')return;if(k==='bony')return say('That is the hard, bony top of the nose. Pinching there does not press on the bleeding. Pinch the soft part just above the nostrils.',true);
 S.sub='time';S.min=0;say('Yes! Pinch the soft part, just above the nostrils, and breathe through your mouth. Now set the timer: how long?')}
/* ---------- scene 3: a burn ---------- */
function treat(i){if(S.sub!=='treat')return;const B=BURN[i];if(!B.ok)return say(B.why,true);
 S.sub='time';S.min=0;say('Yes! Cool running water takes the heat out of the skin. Now set the timer: how long?')}
/* the timer, shared by the nosebleed and the burn */
function setMin(m){if(S.sub!=='time')return;S.min=Math.max(0,Math.min(55,m));const t=S.min,k=SCENE[A.step];
 if(k==='nose'){if(t>=10&&t<=15){S.sub='done';return say(`Yes! ${t} minutes. Pinch for 10 to 15 minutes, without letting go to check.`)}
  if(t>15)return say('If it is still bleeding after 15 minutes, get a grown-up: Mo needs to go to hospital (A&E). Set 10 to 15 minutes.',true);
  return say(`${t} minutes is not long enough. Keep pinching for 10 to 15 minutes.`)}
 if(t>=20){S.sub='done';return say(`Yes! ${t} minutes: at least 20 minutes under cool running water. After that a grown-up lays cling film over it and checks it.`)}
 say(`${t} minutes is not long enough. Keep it under the water for 20 minutes, even if it stops hurting.`)}
/* ---------- scene 4: small, or get help now? ---------- */
function sort(big){const H=HELP[S.hi];if(!H)return;if(!!big!==!!H.big)return say(`${H.big?'This one is not small':'This one is small'}. ${H.why}`,true);
 S.piles[big?1:0]++;S.hi++;say(`Yes! ${H.why}`)}
/* ---------- scene 5: Jay's tips ---------- */
function check(i){const R=TIPS[i];if(!R||S.fixed[i])return;S.tapped=i;if(!R.fix)return say(`That tip is right: ${R.why}. Find a tip Jay got wrong.`,true);
 S.fixed[i]=1;say(`Jay got that wrong. ${R.fix}: ${R.why}.`)}
/* ---------- drawing ---------- */
function rbox(x,y,w,h,fill,line,lw,dash){const g=A.ctx;A.paint.rrect(x,y,w,h,Math.min(12,h/3));if(fill){g.fillStyle=fill;g.fill()}if(line){g.save();if(dash)g.setLineDash([6,5]);g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke();g.restore()}}
function txt(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function lines(t,x,y,w,px,col,al){const rs=K.wrap(A.ctx,t,w,`700 ${px}${FONT}`);rs.forEach((r,i)=>txt(r,x,y+(i-(rs.length-1)/2)*(px+4),px,col,al));return rs.length}
const card=()=>dk()?'#1e293b':'#fff';
function top(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rs=K.wrap(g,t,A.W-44,f),h=rs.length*px*1.3+16;
 rbox(10,8,A.W-20,h,won?(D?'#14532d':'#dcfce7'):card(),won?OK:RULE,won?2.5:1.2);g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rs.forEach((s,i)=>g.fillText(s,22,16+i*px*1.3));let y=h+16;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ms=K.wrap(g,S.msg,A.W-36,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?no():yes();ms.forEach((s,i)=>g.fillText(s,18,y+i*(px+3)));y+=ms.length*(px+3)+6}
 return y}
function grid(items,y,cols,h,fn){const gap=10,w=(A.W-30-(cols-1)*gap)/cols;items.forEach((it,n)=>{const z={x:15+(n%cols)*(w+gap),y:y+Math.floor(n/cols)*(h+gap),w,h};fn(z,it);zones.push(z)})}
function ghost(t){if(!drag)return;const w=Math.min(240,A.W*.6),h=64;rbox(drag.x-w/2,drag.y-h/2,w,h,card(),PICK,3);lines(t,drag.x,drag.y,w-16,A.narrow?14:16)}
function timer(y,label){const r=Math.min(A.W*.3,(A.H-y-60)/2.2),x=A.W/2,cy=y+r+10;K.dial(A.ctx,x,cy,r,S.min,dk(),dk()?'#60a5fa':PICK);zones.push({x,y:cy,r:r+12,dial:1});
 txt(`${label}: ${S.min} minutes`,x,cy+r+28,A.narrow?17:20,ink(),'center',800)}
const DRAW={
 cut(y){const rh=Math.min(58,(A.H-y)*.11),px=A.narrow?14:16;
  CUT.forEach((C,i)=>{const z={x:15,y:y+i*(rh+6),w:A.W-30,h:rh};const on=i<S.placed;rbox(z.x,z.y,z.w,z.h,on?(dk()?'#14532d':'#dcfce7'):card(),on?OK:RULE,on?2:1.5,!on);
   txt(String(i+1),z.x+22,z.y+rh/2,20,on?yes():ink(),'center',800);if(on)lines(C.t,z.x+44,z.y+rh/2,z.w-56,px,ink(),'left');else if(i===S.placed)txt('Next step goes here',z.x+44,z.y+rh/2,px,ink(),'left',600)});
  const sy=y+4*(rh+6);zones.push({x:0,y,w:A.W,h:sy-y,slot:1});if(S.placed>=CUT.length)return;
  const left=DEAL.filter(j=>j>=S.placed&&!(drag&&drag.i===j)),ch=Math.min(78,(A.H-sy-30)/2);
  grid(left,A.H-2*(ch+10)-6,2,ch,(z,j)=>{rbox(z.x,z.y,z.w,z.h,card(),PICK,2);lines(CUT[j].t,z.x+z.w/2,z.y+z.h/2,z.w-16,px);z.cut=j});ghost(drag&&CUT[drag.i].t)},
 nose(y){const g=A.ctx,D=dk();if(S.sub==='pose'){const cw=(A.W-40)/2,ch=Math.min(A.H-y-20,cw*1.15),r=Math.min(cw,ch)*.22;
   [['back',.45,'Tip head back'],['fwd',-.4,'Lean forward']].forEach(([k,tilt,lab],i)=>{const z={x:15+i*(cw+10),y:y+4,w:cw,h:ch,pose:k};rbox(z.x,z.y,z.w,z.h,card(),PICK,2);
    const hx=z.x+cw/2,hy=z.y+ch*.42;K.head(g,hx,hy,r,tilt,D);g.strokeStyle=blood();g.fillStyle=blood();g.lineWidth=3;
    if(k==='fwd'){for(let d=0;d<3;d++){g.beginPath();g.arc(hx+r*1.15,hy+r*(.7+d*.35),3.5,0,7);g.fill()}}
    else{g.save();g.setLineDash([5,4]);g.beginPath();g.moveTo(hx+r*.55,hy+r*.1);g.quadraticCurveTo(hx+r*.1,hy+r*.6,hx,hy+r*1.4);g.stroke();g.restore()}
    txt(lab,hx,z.y+ch-22,A.narrow?16:19,ink(),'center',800);zones.push(z)});return}
  if(S.sub==='pinch'){const r=Math.min(A.W*.3,(A.H-y)*.38),fz=K.face(g,A.W/2,y+r+14,r,D);
   [['bony',fz.bony],['soft',fz.soft]].forEach(([k,z])=>{rbox(z.x,z.y,z.w,z.h,null,dk()?'#fbbf24':'#b45309',2.5,1);zones.push({...z,spot:k})});
   txt('Tap where to pinch',A.W/2,y+2*r+44,A.narrow?16:18,ink(),'center',800);return}
  timer(y,'Pinch for')},
 burn(y){const g=A.ctx;if(S.sub==='treat'){const s=Math.min(A.W*.22,(A.H-y)*.2),hy=y+s+12;K.hand(g,A.W/2,hy,s,dk());zones.push({x:A.W/2-s,y:hy-s,w:2*s,h:1.6*s,on:1});
   const left=BURN.map((b,i)=>i).filter(i=>!(drag&&drag.i===i)),cols=A.narrow?2:3,rows=Math.ceil(BURN.length/cols),ch=Math.min(62,(A.H-hy-s*.6-30)/rows);
   grid(left,A.H-rows*(ch+10)-6,cols,ch,(z,i)=>{rbox(z.x,z.y,z.w,z.h,card(),PICK,2);lines(BURN[i].t,z.x+z.w/2,z.y+z.h/2,z.w-12,A.narrow?15:17);z.burn=i});ghost(drag&&BURN[drag.i].t);return}
  timer(y,'Cool water for')},
 help(y){const H=HELP[S.hi],bh=Math.min(110,(A.H-y)*.26),by=A.H-bh-10,bw=(A.W-40)/2;
  ['Small: first aid','Get help now: 999'].forEach((t,i)=>{const z={x:15+i*(bw+10),y:by,w:bw,h:bh,bin:i};rbox(z.x,z.y,z.w,z.h,card(),i?blood():OK,3);
   lines(t,z.x+bw/2,z.y+bh*.38,bw-16,A.narrow?15:18,ink());txt(`${S.piles[i]} sorted`,z.x+bw/2,z.y+bh*.75,A.narrow?14:16,ink(),'center',600);zones.push(z)});
  if(!H)return;const cw=Math.min(A.W-60,360),ch=Math.min(120,by-y-24),cx=(A.W-cw)/2;
  if(!drag){rbox(cx,y+8,cw,ch,card(),PICK,2.5);lines(H.t,A.W/2,y+8+ch/2,cw-24,A.narrow?17:20);zones.push({x:cx,y:y+8,w:cw,h:ch,card:1})}else ghost(H.t)},
 fix(y){const rh=Math.min(64,(A.H-y-14)/TIPS.length),px=A.narrow?15:18,D=dk();A.ctx.fillStyle=D?'#1e293b':'#fffbeb';A.ctx.fillRect(10,y,A.W-20,rh*TIPS.length+8);
  TIPS.forEach((R,i)=>{const ry=y+4+i*rh,z={x:10,y:ry,w:A.W-20,h:rh,tip:i},g=A.ctx;g.strokeStyle='#93c5fd';g.lineWidth=1.5;g.beginPath();g.moveTo(10,ry+rh);g.lineTo(A.W-10,ry+rh);g.stroke();
   if(S.tapped===i&&!S.fixed[i]){g.fillStyle='rgba(185,28,28,.16)';g.fillRect(z.x,z.y,z.w,z.h)}
   if(S.fixed[i]){txt('\u2717 '+R.s,24,ry+rh*.3,px-1,no(),'left',600);txt('\u2192 '+R.fix,40,ry+rh*.72,px,yes(),'left',800)}else txt(R.s,24,ry+rh/2,px,ink(),'left',700);zones.push(z)})}};
const OVER={cut:()=>S.placed>=CUT.length,nose:()=>S.sub==='done',burn:()=>S.sub==='done',help:()=>S.hi>=HELP.length,fix:()=>TIPS.every((R,i)=>!R.fix||S.fixed[i])};
function ask(k){if(k==='cut')return'Sam cut a knee. What is the next step?';if(k==='help')return'Small hurt, or get help now?';if(k==='fix')return'Tap each tip Jay got wrong.';
 if(k==='nose')return S.sub==='pose'?'Mo has a nosebleed. How should Mo sit?':S.sub==='pinch'?'Where should Mo pinch?':'Drag the dial: how many minutes?';
 return S.sub==='treat'?'Ana burnt a hand on a hot pan. What goes on it?':'Drag the dial: how many minutes?'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: first aid for small hurts',1),s=Math.min(A.W*.16,(A.H-y)*.3);K.hand(g,A.W*.3,y+(A.H-y)*.5,s,dk());K.face(g,A.W*.7,y+(A.H-y)*.48,s*1.2,dk());return}
 const won=OVER[k]();DRAW[k](top(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: drag cards to their place, drag the dial hand, or tap ---------- */
function angleMin(p,z){let a=Math.atan2(p.y-z.y,p.x-z.x)+Math.PI/2;if(a<0)a+=Math.PI*2;return Math.round(a/(Math.PI*2)*12)%12*5}
function down(p){const z=[...zones].reverse().find(r=>within(p,r)&&!r.slot&&!r.on);if(!z)return false;
 if(z.dial){if(S.sub!=='time')return false;drag={dial:z};S.min=angleMin(p,z);A.redraw();return true}
 if(z.cut!=null||z.burn!=null||z.card){drag={i:z.cut!=null?z.cut:z.burn,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.pose)pose(z.pose);else if(z.spot)pinch(z.spot);else if(z.bin!=null)sort(z.bin);else if(z.tip!=null)check(z.tip);return false}
function move(p){if(!drag)return;if(drag.dial){S.min=angleMin(p,drag.dial);A.redraw();return}drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.dial)return setMin(S.min);A.redraw();const k=SCENE[A.step],tap=Math.hypot(p.x-d.x0,p.y-d.y0)<=12;
 if(k==='cut'){if(tap||within(p,zones.find(r=>r.slot)))return place(d.i)}
 else if(k==='burn'){if(tap||within(p,zones.find(r=>r.on)))return treat(d.i)}
 else if(k==='help'){const b=zones.find(r=>r.bin!=null&&within(p,r));if(b)return sort(b.bin);if(tap)return say('Now tap or drag the card into a box.')}
 say('Drop the card in the right place.',true)}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='cut'&&S.placed<CUT.length)DEAL.filter(j=>j>=S.placed).forEach(j=>b(CUT[j].t,()=>place(j)));
 if(k==='nose'&&S.sub==='pose'){b('Tip head back',()=>pose('back'));b('Lean forward',()=>pose('fwd'))}
 if(k==='nose'&&S.sub==='pinch'){b('Pinch the hard top',()=>pinch('bony'));b('Pinch the soft part',()=>pinch('soft'))}
 if(k==='burn'&&S.sub==='treat')BURN.forEach((B,i)=>b(B.t,()=>treat(i)));
 if((k==='nose'||k==='burn')&&S.sub==='time'){b('Add 5 minutes',()=>setMin(S.min+5));if(S.min>0)b('Take off 5 minutes',()=>setMin(S.min-5))}
 if(k==='help'&&HELP[S.hi]){b('Small: first aid',()=>sort(0));b('Get help now: 999',()=>sort(1))}
 if(k==='fix')TIPS.forEach((R,i)=>{if(!S.fixed[i])b(`Check: ${R.s}`,()=>check(i))})}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%all.length,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const msg=ok?`Yes: ${a}.`:coach(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function fresh(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{placed:0,sub:'pose',min:0,hi:0,piles:[0,0],fixed:{},tapped:null,msg:null,bad:false,test:()=>{}})}
function open(i){fresh();if(SCENE[i]==='burn')S.sub='treat';c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'A small cut',p:INTRO[0],task:'Put all four steps in order',show:()=>demo(0,[()=>place(3),()=>place(0),()=>place(1),()=>place(2),()=>place(3)],700),go:()=>open(0)},
{h:'A nosebleed',p:INTRO[1],predict:{q:'Mo has a nosebleed. Which way should Mo\u2019s head go?',opts:['Tip it back to keep the blood in','Lean forward'],ans:1},task:'Help Mo stop the nosebleed',
 show:()=>demo(1,[()=>pose('back'),()=>pose('fwd'),()=>pinch('bony'),()=>pinch('soft'),()=>setMin(5),()=>setMin(10)],620),go:()=>open(1)},
{h:'A burn',p:INTRO[2],predict:{q:'How long should Ana\u2019s burn go under cool running water?',opts:['About 1 minute, until it stops hurting','20 minutes'],ans:1},task:'Cool Ana\u2019s burn the right way',
 show:()=>demo(2,[()=>treat(2),()=>treat(1),()=>setMin(10),()=>setMin(20)],700),go:()=>open(2)},
{h:'Small, or get help now?',p:INTRO[3],predict:{q:'A nosebleed started after a hard hit on the head. What now?',opts:['Pinch it and wait: it is just a nosebleed','Get help now: a hit on the head needs a check'],ans:1},task:'Sort all seven hurts',
 show:()=>demo(3,[1,0,1,0,1,0,1,1].map(v=>()=>sort(v)),480),go:()=>open(3)},
{h:'Fix Jay\u2019s tips',p:INTRO[4],task:'Find all three wrong tips',show:()=>demo(4,[()=>check(1),()=>check(0),()=>check(2),()=>check(4)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{fresh();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'First aid lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});buttons()}}).start()})})();
