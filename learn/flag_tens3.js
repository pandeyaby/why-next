/* Flagship – Mentally adding and subtracting tens with a 3-digit number (Mathematics, ages 7-8; NC England Y3 'add and
   subtract numbers mentally, including a three-digit number and tens'). The learner moves base-ten rods on a place value
   chart: 354 + 40 and 462 - 30 move only the tens digit; 382 + 50 fills the tens column, so 10 tens are swapped for a
   hundred; 415 - 30 runs out of tens, so a hundred is broken into 10 tens; 247 + ? = 297 finds the missing tens.
   Data and drawings: tens3_art.js. */
(()=>{const P=TN3;
VIS.reg('flagtens3',c=>{c.fig.classList.add('young');
let A,pad,quiz,qi=-1,run=0,grab=null,R={};const W={};
const ROLE=['k','k','k','k','k','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const val=s=>s.h*100+s.t*10+s.o;
/* what this chart step allows: 'add', 'take' or 'both' (the missing-tens step) */
const modeOf=k=>k.goal!=null?'both':k.d>0?'add':'take';
function note(msg,bad){W.msg=msg;W.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+` The chart shows ${val(W.k.st)}.`);buttons();A.redraw();W.test()}
/* ---- chart actions (drag and buttons both call these) ---- */
function addTen(){const k=W.k;if(!k||k.fin)return;const m=modeOf(k);
 if(m==='take'){A.sound.miss();return note(`This sum takes tens away, so a ten must come out. Drag a ten rod from the tens column to the tray.`,true)}
 if(m==='add'&&k.moved>=k.need){A.sound.miss();return note(`You have added all ${k.need} tens already. ${k.need} tens is ${k.need*10}.`,true)}
 if(k.st.t>=10){A.sound.miss();return note(`The tens column has 10 tens, and a column can only show 0 to 9. Swap 10 tens for 1 hundred first.`,true)}
 k.st.t++;k.moved+=1;A.sound.pop();
 if(k.st.t===10)return note(`10 tens! Ten tens make one hundred. Drag the bundle of tens to the hundreds column.`,false);
 finishOr(`${k.st.t} tens now. The chart shows ${val(k.st)}.`)}
function takeTen(){const k=W.k;if(!k||k.fin)return;const m=modeOf(k);
 if(m==='add'){A.sound.miss();return note(`This sum adds tens, so tens go in, not out. Drag a ten from the tray.`,true)}
 if(m==='take'&&k.moved>=k.need){A.sound.miss();return note(`You have taken away all ${k.need} tens already.`,true)}
 if(k.st.t===0){A.sound.miss();return note(`There are no tens left to take. Break 1 hundred into 10 tens: drag a hundred square into the tens column.`,true)}
 k.st.t--;k.moved+=1;A.sound.pop();finishOr(`${k.st.t} ${k.st.t===1?'ten':'tens'} left. The chart shows ${val(k.st)}.`)}
function bundle(){const k=W.k;if(!k||k.fin)return;
 if(k.st.t<10){A.sound.miss();return note(`There are only ${k.st.t} tens. You need 10 tens to make 1 hundred.`,true)}
 k.st.t-=10;k.st.h+=1;A.sound.pop();finishOr(`Swapped: 10 tens became 1 hundred. Now there are ${k.st.h} hundreds and ${k.st.t} tens.`)}
function breakOne(){const k=W.k;if(!k||k.fin)return;const left=k.need-k.moved;
 if(modeOf(k)!=='take'){A.sound.miss();return note(`You are adding tens, so you do not need to break a hundred.`,true)}
 if(k.st.h===0){A.sound.miss();return note(`There are no hundreds to break.`,true)}
 if(k.st.t>=left){A.sound.miss();return note(`You still have ${k.st.t} tens, which is enough to take ${left} away. Break a hundred only when the tens run out.`,true)}
 k.st.h--;k.st.t+=10;A.sound.pop();note(`1 hundred became 10 tens. Now there are ${k.st.h} hundreds and ${k.st.t} tens. Take the tens away.`,false)}
function finishOr(msg){const k=W.k,ok=k.goal!=null?val(k.st)===k.goal:k.moved===k.need&&k.st.t<10;
 if(ok){k.fin=true;return note(P.DONE[k.i],false)}
 if(k.goal!=null){const v=val(k.st);return note(msg+(v>k.goal?` That is past ${k.goal}. Take a ten out.`:` Keep going to ${k.goal}.`),v>k.goal)}
 note(msg+(k.moved<k.need?` ${k.need-k.moved} more to go.`:''),false)}
/* ---- canvas ---- */
function paintChart(){const k=W.k,g=A.ctx,dk=A.col.dark,sgn=k.d<0?'\u2212':'+';
 const ask=k.goal!=null?`${k.s} + ? = ${k.goal}`:`${k.s} ${sgn} ${Math.abs(k.d)*10} = ${k.fin?k.s+k.d*10:'?'}`;
 const y0=P.banner(A,k.fin?P.DONE[k.i]:k.goal!=null?`Make ${k.goal}. Then count the tens you added.`:`${ask}   ${Math.abs(k.d)*10} is ${Math.abs(k.d)} tens.`,k.fin?'ok':'',k.fin?null:W.msg,W.bad);
 const big=A.narrow?26:34;g.font=`900 ${big}${P.F}`;g.fillStyle=dk?P.LIGHT:P.INK;g.textAlign='center';g.textBaseline='top';g.fillText(ask+(k.goal!=null&&k.fin?`   ? = ${k.moved>0?(val(k.st)-k.s):0}`:''),A.W/2,y0);
 const ty=A.H-62,box={x:8,y:y0+big+8,w:A.W-16,h:ty-(y0+big+8)-8};
 const over=grab&&grab.at?(inside(grab.at,R.H)?'H':inside(grab.at,R.T)?'T':null):null;
 R=P.chart(g,A,box,k.st,k.was,over,grab&&grab.from);R.tray={x:8,y:ty,w:A.W-16,h:54};
 P.tray(g,A,R.tray,modeOf(k),k.d<0?k.moved:0,dk,grab&&grab.at&&inside(grab.at,R.tray));
 if(grab&&grab.at){const p=grab.at;if(grab.from==='H')P.flat(g,p.x-22,p.y-22,44,dk,true);else if(grab.from==='T'&&k.st.t>=10&&grab.all){for(let j=0;j<10;j++)P.rod(g,p.x-30+j*6,p.y-30,5,60,dk,true)}else P.rod(g,p.x-6,p.y-30,12,60,dk,true)}}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(ROLE[A.step]==='quiz'){const y=P.banner(A,'Challenge: add and take away tens in your head','ok');g.font=`900 ${A.narrow?24:30}${P.F}`;g.fillStyle=dk?P.LIGHT:P.INK;g.textAlign='center';g.textBaseline='top';
  ['Hundreds','Tens','Ones'].forEach((t,i)=>{g.font=`800 ${A.narrow?14:16}${P.F}`;g.fillText(t,A.W*(i+1)/4,y+20)});g.font=`900 ${A.narrow?36:46}${P.F}`;['5','8','5'].forEach((t,i)=>g.fillText(t,A.W*(i+1)/4,y+44));return}
 if(W.k)paintChart();A.fx.draw(g)}
/* ---- pointer: drag a rod in from the tray, a rod out to the tray, the full bundle up to hundreds, or a hundred down ---- */
function down(p){const k=W.k;if(!k||k.fin||ROLE[A.step]!=='k')return false;
 if(inside(p,R.tray)){grab={from:'tray',at:p,x0:p.x,y0:p.y};A.redraw();return true}
 if(inside(p,R.T)&&k.st.t>0){grab={from:'T',all:k.st.t>=10,at:p,x0:p.x,y0:p.y};A.redraw();return true}
 if(inside(p,R.H)&&k.st.h>0){grab={from:'H',at:p,x0:p.x,y0:p.y};A.redraw();return true}return false}
function move(p){if(!grab)return;grab.at=p;A.redraw()}
function up(p){if(!grab)return;const g0=grab,tap=Math.hypot(p.x-g0.x0,p.y-g0.y0)<10;grab=null;A.redraw();
 if(tap){if(g0.from==='tray')return addTen();if(g0.from==='T')return W.k.st.t>=10?bundle():takeTen();if(g0.from==='H')return breakOne();return}
 if(g0.from==='tray'&&inside(p,R.T))return addTen();
 if(g0.from==='T'&&inside(p,R.tray))return takeTen();
 if(g0.from==='T'&&inside(p,R.H))return bundle();
 if(g0.from==='H'&&inside(p,R.T))return breakOne();
 if(g0.from==='tray'&&inside(p,R.H)){A.sound.miss();return note('A ten rod goes in the tens column, not with the hundreds.',true)}}
/* ---- buttons ---- */
function buttons(){if(!pad)return;pad.innerHTML='';const k=W.k;if(!k||k.fin||ROLE[A.step]!=='k')return;const m=modeOf(k);
 const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m!=='take')b('Add a ten',addTen);if(m!=='add')b('Take away a ten',takeTen);
 if(m==='add'||m==='both')b('Swap 10 tens for 1 hundred',bundle);if(m==='take')b('Break 1 hundred into 10 tens',breakOne)}
/* ---- challenge ---- */
function why(tag){let m='Find the tens digit first. Only the tens move, unless the tens pass 9 or run out.';
 if(tag==='ones')m='You changed the ones digit. 40 is 4 tens, not 4 ones, so it is the tens digit that moves.';
 if(tag==='hund')m='You changed the hundreds digit. The number you add or take is tens, so the tens digit moves.';
 if(tag==='lost')m='8 tens and 5 tens is 13 tens. 10 of them make a new hundred, so the hundreds digit goes up from 3 to 4.';
 if(tag==='join')m='You wrote 13 in the tens place. A place can only hold one digit: 13 tens is 1 hundred and 3 tens.';
 if(tag==='flip')m='You took the smaller digit from the bigger one. There are not enough tens, so break 1 hundred into 10 tens first.';
 if(tag==='kept')m='You broke a hundred into tens but kept the hundreds digit the same. Breaking one leaves 1 hundred fewer.';
 if(tag==='value')m='5 is the number of tens. 5 tens is 50, so 247 + 50 = 297.';
 if(tag==='place')m='500 is 5 hundreds. Only the tens digit changed, from 4 to 9: that is 5 tens, which is 50.';return m}
function ask(){qi++;const T=P.QS[qi%P.QS.length],all=[[T.a,'ok'],...T.o],r=(qi+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(tag,T)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function mark(tag,T){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 fb.innerHTML=(good?`\u2713 Yes: ${T.q.replace('?',T.a)}.`:'\u2717 '+why(tag))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(good?'Yes.':why(tag))}
/* ---- steps ---- */
function fresh(){run++;grab=null;for(const x in W)delete W[x];Object.assign(W,{k:null,msg:null,bad:false,test:()=>{}})}
function open(i){fresh();const T=P.TASKS[i],st=P.split(T.s);W.k={i,s:T.s,d:T.d||0,goal:T.goal,need:Math.abs(T.d||0),moved:0,st,was:P.split(T.s),fin:false};
 c.say(P.DESC[i]);A.cv.setAttribute('aria-label',P.DESC[i]);
 W.test=()=>{if(A.step===i&&!A.isDone&&W.k&&W.k.fin&&(!STEPS[i].predict||A.pred[i]!=null))A.done(P.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts){STEPS[i].go();const e=run;let t=0;acts.forEach(f=>{t+=650;setTimeout(()=>{if(e===run)f()},t)})}
const STEPS=[
{h:'Only the tens move',p:P.TXT[0],predict:{q:'354 + 40. Which digit changes?',opts:['The ones digit','The tens digit','The hundreds digit'],ans:1},task:'Add 4 tens to make 354 + 40',show:()=>demo(0,[addTen,addTen,addTen,addTen]),go:()=>open(0)},
{h:'Take tens away',p:P.TXT[1],predict:{q:'462 \u2212 30 = ?',opts:['459','432','162'],ans:1},task:'Take 3 tens away from 462',show:()=>demo(1,[takeTen,takeTen,takeTen]),go:()=>open(1)},
{h:'Ten tens make a hundred',p:P.TXT[2],predict:{q:'382 + 50 = ?',opts:['332','432','3132'],ans:1},task:'Add 5 tens, and swap when the tens column is full',show:()=>demo(2,[addTen,addTen,bundle,addTen,addTen,addTen]),go:()=>open(2)},
{h:'Break a hundred',p:P.TXT[3],predict:{q:'415 \u2212 30 = ?',opts:['425','385','485'],ans:1},task:'Take 3 tens away from 415',show:()=>demo(3,[takeTen,breakOne,takeTen,takeTen]),go:()=>open(3)},
{h:'Find the missing tens',p:P.TXT[4],task:'Make the chart show 297',show:()=>demo(4,[addTen,addTen,addTen,addTen,addTen]),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>W.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.3,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Place value chart buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});buttons()}}).start()})})();
