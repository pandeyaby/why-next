/* Flagship – Guessing before you learn (Learning to Learn, ages 9-10). The pretesting (prequestion) effect: trying to
   answer before you are taught, even wrongly, helps you remember the right answer, as long as the answer follows soon.
   The learner guesses three facts on a number line and checks each, runs a two-class model (read only versus guess
   first), switches the answer on and off to see a wrong guess fade, sorts thinking guesses from wild ones, and orders a
   study plan. Slips it targets: a wrong guess will stick; guessing wastes time; the guess must be right to help; no
   need to check; any random guess will do. Data and helpers: pretest_art.js. */
(()=>{const {FACTS,CARDS,BINS,PLAN,TXT,DESC,DONE,QS,INK,LIGHT,OK,NO,EDGE,SEL,F,GA,GB,rr,wrap}=DPRE;
/* challenge replies: each names the slip behind the wrong answer */
function slip(tag){let m='Guess first, then see the right answer soon after: that is what helps.';
 if(tag==='mark')m='A pretest is not for marks. Its job is to get your brain ready for the answer, so a wrong guess is fine.';
 if(tag==='read')m='Just reading feels easier, but studies find guessing first, then reading, is remembered better.';
 if(tag==='nofb')m='Without the right answer, you are left with only your guess. The answer must follow.';
 if(tag==='late')m='Check soon, in the same lesson or the same evening. A week later, the wrong guess has had time to settle.';
 if(tag==='wild')m='A random guess is not thinking about the topic. A thinking guess uses what you know, and helps more.';
 if(tag==='skip')m='No guess means no try. Have a go at every question, even the hard ones.';
 if(tag==='stick')m='Once you see the right answer, it wins. The surprise of being wrong makes 3 hearts easier to remember.';
 if(tag==='nothing')m='You will remember something: the right answer, because you were waiting to find out.';
 if(tag==='reread')m='Reading again and again feels like learning but is weak. Try the questions first, then read and check.';
 if(tag==='same')m='Not the same: the guess-first class remembered more, even with most guesses wrong.';return m}
VIS.reg('flagpretest',c=>{
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['guess','race','stick','sort','plan','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---- step 1: guess on a number line, then check ---- */
const fact=()=>FACTS[S.g.i];
function nudge(dir){const g=S.g,Fc=fact();if(!g||g.locked)return;g.v=Math.max(Fc.lo,Math.min(Fc.hi,g.v+dir*Fc.st));A.sound.tick();reply(`Your guess: ${g.v} ${Fc.unit}.`,false)}
function lockIn(){const g=S.g,Fc=fact();if(!g||g.locked||g.all)return;g.locked=true;A.sound.pop();const off=Math.abs(g.v-Fc.a);
 const m=off===0?`Spot on: ${Fc.a} ${Fc.unit}!`:`The answer is ${Fc.a} ${Fc.unit}. You were ${off} away. ${off>Fc.st*3?'A big surprise: that makes it stick.':'Close!'}`;
 if(g.i===FACTS.length-1){g.all=true;return reply(m+' All 3 checked.',false)}reply(m+' Tap Next fact.',false)}
function nextFact(){const g=S.g;if(!g||!g.locked||g.all)return;g.i++;g.locked=false;g.v=fact().start;A.sound.step();reply(`Fact ${g.i+1} of 3: make your guess.`,false)}
/* ---- step 2: run the two-class model ---- */
function runTest(){const r=S.r;if(!r||r.run)return;r.run=true;A.sound.whoosh();A.tween(r,{t:1},1600,'io',()=>reply(DONE[1],false));reply('Running: both classes learn, then take a test a few days later\u2026',false)}
/* ---- step 3: answer on or off ---- */
function setFb(on){const k=S.k;if(!k)return;k.fb=on;k.tried[on?1:0]=true;A.sound.tick();
 reply(on?'Answer shown: 3 hearts. The right answer is strong; the wrong guess fades.':'No answer shown: you only have your guess of 8, and nothing to fix it.',!on)}
/* ---- step 4: sort guesses ---- */
function place(ci,k){const o=S.o;if(o.at[ci]!=null)return;o.pick=null;const C=CARDS[ci];
 if(C.k!==k){o.bad=ci;A.sound.miss();return reply(C.k==='think'?'That guess uses what you know, even though it is wrong. It is a thinking guess.':'That guess does not use anything you know, so it helps less.',true)}
 o.at[ci]=k;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(n<4?`Yes. ${4-n} to go.`:DONE[3],false)}
/* ---- step 5: order the plan ---- */
function slot(pi,si){const p=S.p;p.pick=null;const P=PLAN[pi];if(p.at.includes(pi))return;
 if(P.k<0){p.bad=pi;A.sound.miss();return reply('That card does not belong. Have a go at every question, even the hard ones: a wrong guess is fine.',true)}
 if(P.k!==si){p.bad=pi;A.sound.miss();return reply(si===0?'Start by trying the questions, before you read. That is the pretest.':P.k===2?'Check your answers last, after reading, so you can fix them.':'Read after you guess, so you find the answers you were looking for.',true)}
 p.at[si]=pi;p.bad=-1;A.sound.pop();const n=p.at.filter(x=>x!=null).length;reply(n<3?`Step ${si+1} placed.`:DONE[4],false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:18,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function text(t,x,y,size,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${size}${F}`;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function drawGuess(){const g=A.ctx,dk=A.col.dark,s=S.g,Fc=fact(),y0=banner(s.all?DONE[0]:`Fact ${s.i+1} of 3: ${Fc.q}`,s.all),ink=dk?LIGHT:INK;
 const x0=34,x1=A.W-34,ty=y0+(A.H-y0)*.55,X=v=>x0+(v-Fc.lo)/(Fc.hi-Fc.lo)*(x1-x0);G={X,x0,x1,ty};
 g.strokeStyle=dk?'#94a3b8':'#475569';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x0,ty);g.lineTo(x1,ty);g.stroke();
 [Fc.lo,(Fc.lo+Fc.hi)/2,Fc.hi].forEach(v=>{g.lineWidth=2;g.beginPath();g.moveTo(X(v),ty-8);g.lineTo(X(v),ty+8);g.stroke();text(String(Math.round(v)),X(v),ty+22,A.narrow?13:15,ink,'center',700)});
 const gx=drag&&drag.k?drag.x:X(s.v);g.fillStyle=SEL;g.beginPath();g.arc(gx,ty,16,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=3;g.stroke();
 text(`Guess: ${s.v}`,gx,ty-34,A.narrow?15:17,dk?'#93c5fd':SEL);G.knob={x:gx-28,y:ty-28,w:56,h:56};
 if(s.locked){const ax=X(Fc.a);g.fillStyle=OK;g.beginPath();g.moveTo(ax,ty+34);g.lineTo(ax-11,ty+54);g.lineTo(ax+11,ty+54);g.closePath();g.fill();text(`Answer: ${Fc.a}`,ax,ty+70,A.narrow?15:17,dk?'#86efac':OK)}
 A.fx.draw(g)}
function drawRace(){const g=A.ctx,dk=A.col.dark,r=S.r,y0=banner(r.t>=1?DONE[1]:'Who remembers more a few days later?',r.t>=1),ink=dk?LIGHT:INK,w=(A.W-40)/2,base=A.H-44,top=y0+64;
 [['Class A: just read',GA,.42],['Class B: guess first, then read',GB,.62]].forEach(([lab,col,h],i)=>{const x=16+i*(w+8),L=wrap(g,lab,w-4,`800 ${A.narrow?13:15}${F}`);
  L.forEach((t,k)=>text(t,x+w/2,y0+12+k*17,A.narrow?13:15,ink));
  for(let j=0;j<10;j++){const cx=x+8+j*(w-16)/9.5,cy=y0+18+L.length*17+6;g.fillStyle=dk?'#334155':'#e2e8f0';rr(g,cx-6,cy,12,16,3);g.fill();if(i===1&&j%5!==0){text('\u2717',cx,cy+8,11,dk?'#fca5a5':NO,'center',900)}}
  const bh=(base-top-10)*h*r.t;g.fillStyle=col;rr(g,x+w*.2,base-bh,w*.6,Math.max(bh,1),8);g.fill();
  text(r.t>=1?(i?'Remembered more':'Remembered less'):'',x+w/2,base+16,A.narrow?13:15,ink)});
 g.strokeStyle=dk?'#94a3b8':'#475569';g.lineWidth=2;g.beginPath();g.moveTo(12,base);g.lineTo(A.W-12,base);g.stroke();
 if(r.t>=1)text('A model of the pattern in studies, not real scores',A.W/2,A.H-10,A.narrow?11:13,dk?'#cbd5e1':'#475569','center',600);
 if(!r.run){const b={x:A.W/2-80,y:top+20,w:160,h:48};G.run=b;g.fillStyle=SEL;rr(g,b.x,b.y,b.w,b.h,12);g.fill();text('Run the test',A.W/2,b.y+24,17,'#ffffff')}else G.run=null}
function drawStick(){const g=A.ctx,dk=A.col.dark,k=S.k,fin=k.tried[0]&&k.tried[1],y0=banner(fin?DONE[2]:'Answer shown after the guess?',fin),ink=dk?LIGHT:INK;
 const sw={x:A.W/2-90,y:y0+6,w:180,h:46};G.sw=sw;g.fillStyle=k.fb?OK:(dk?'#475569':'#94a3b8');rr(g,sw.x,sw.y,sw.w,sw.h,23);g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(k.fb?sw.x+sw.w-23:sw.x+23,sw.y+23,18,0,7);g.fill();text(k.fb?'Answer: ON':'Answer: OFF',sw.x+sw.w/2+(k.fb?-14:14),sw.y+23,16,k.fb?'#ffffff':INK);
 const base=A.H-40,top=sw.y+sw.h+40,w=(A.W-40)/2,hs=k.fb?[.22,.9]:[.55,0];
 [['My guess: 8 hearts',NO],['Right answer: 3 hearts',OK]].forEach(([lab,col],i)=>{const x=16+i*(w+8),bh=(base-top)*hs[i];g.fillStyle=col;rr(g,x+w*.2,base-bh,w*.6,Math.max(bh,2),8);g.fill();
  wrap(g,lab,w-4,`800 ${A.narrow?13:15}${F}`).forEach((t,j)=>text(t,x+w/2,base+14+j*16,A.narrow?13:15,ink))});
 text('Memory strength later (a model)',A.W/2,top-18,A.narrow?13:15,ink,'center',700)}
function card(r,t,st){const g=A.ctx;g.fillStyle=st==='no'?'#fee2e2':'#ffffff';rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`700 ${A.narrow?12:14}${F}`,L=wrap(g,t,r.w-12,f).slice(0,4);L.forEach((x,k)=>text(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*15,A.narrow?12:14,INK,'center',700))}
function drawSort(){const g=A.ctx,dk=A.col.dark,o=S.o,n=Object.keys(o.at).length,y0=banner(n===4?DONE[3]:`Sort the guesses (${n} of 4).`,n===4),bw=(A.W-24)/2,bh=Math.max(96,(A.H-y0)*.36);G={bins:[],cards:[]};
 BINS.forEach((B,i)=>{const r={k:B.k,x:8+i*(bw+8),y:y0+4,w:bw,h:bh};G.bins.push(r);const over=drag&&drag.ci!=null&&inside(drag,r);g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:EDGE;g.lineWidth=over?3:1.5;g.stroke();
  const L=wrap(g,B.t,bw-10,`800 ${A.narrow?13:15}${F}`);L.forEach((t,k)=>text(t,r.x+bw/2,r.y+14+k*17,A.narrow?13:15,dk?LIGHT:INK));
  text(`${Object.keys(o.at).filter(ci=>o.at[ci]===B.k).length} placed`,r.x+bw/2,r.y+bh-16,A.narrow?13:15,dk?'#86efac':OK)});
 const cy=y0+bh+14,cw=(A.W-26)/2,ch=Math.min(80,(A.H-cy-16)/2);let j=0;
 CARDS.forEach((C,i)=>{if(o.at[i]!=null)return;const r={ci:i,x:8+(j%2)*(cw+10),y:cy+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.cards.push(r);if(drag&&drag.ci===i)return;card(r,C.n,o.bad===i?'no':o.pick===i?'sel':'')});
 if(drag&&drag.ci!=null)card({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},CARDS[drag.ci].n,'sel')}
function drawPlan(){const g=A.ctx,dk=A.col.dark,p=S.p,n=p.at.filter(x=>x!=null).length,y0=banner(n===3?DONE[4]:`Build the plan (${n} of 3).`,n===3),sh=Math.max(46,Math.min(60,(A.H-y0)/7.5));G={slots:[],cards:[]};
 for(let i=0;i<3;i++){const r={si:i,x:8,y:y0+4+i*(sh+8),w:A.W-16,h:sh};G.slots.push(r);const over=drag&&drag.pi!=null&&inside(drag,r),pi=p.at[i];
  g.fillStyle=pi!=null?(dk?'#14532d':'#dcfce7'):over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=pi!=null?OK:over?SEL:EDGE;g.lineWidth=over?3:1.5;g.stroke();
  text(`${i+1}`,r.x+22,r.y+sh/2,20,dk?LIGHT:INK,'center',900);text(pi!=null?PLAN[pi].t:'',r.x+44,r.y+sh/2,A.narrow?13:15,dk?LIGHT:INK,'left',700)}
 const cy=y0+4+3*(sh+8)+10,cw=(A.W-26)/2,ch=56;let j=0;
 PLAN.forEach((P,i)=>{if(p.at.includes(i))return;const r={pi:i,x:8+(j%2)*(cw+10),y:cy+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.cards.push(r);if(drag&&drag.pi===i)return;card(r,P.t,p.bad===i?'no':p.pick===i?'sel':'')});
 if(drag&&drag.pi!=null)card({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},PLAN[drag.pi].t,'sel')}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: guess first, then check',1);return}
 if(m==='guess'&&S.g)drawGuess();else if(m==='race'&&S.r)drawRace();else if(m==='stick'&&S.k)drawStick();else if(m==='sort')drawSort();else if(m==='plan')drawPlan();A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='guess'&&S.g&&!S.g.locked){if(inside(p,G.knob)||Math.abs(p.y-G.ty)<30){drag={k:true,x:p.x,y:p.y};move(p);return true}return false}
 if(m==='race'){if(inside(p,G.run))runTest();return false}
 if(m==='stick'){if(inside(p,G.sw))setFb(!S.k.fb);return false}
 if(m==='sort'){const w=(G.cards||[]).find(q=>inside(p,q));if(w){drag={ci:w.ci,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>inside(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.k);return false}
 if(m==='plan'){const w=(G.cards||[]).find(q=>inside(p,q));if(w){drag={pi:w.pi,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const sl=(G.slots||[]).find(q=>inside(p,q));if(sl&&S.p.pick!=null)slot(S.p.pick,sl.si);return false}return false}
function move(p){if(!drag)return;drag.x=drag.k?Math.max(G.x0,Math.min(G.x1,p.x)):p.x;drag.y=p.y;if(drag.k){const Fc=fact(),v=Fc.lo+(drag.x-G.x0)/(G.x1-G.x0)*(Fc.hi-Fc.lo);S.g.v=Math.round(v/Fc.st)*Fc.st;S.g.v=Math.max(Fc.lo,Math.min(Fc.hi,S.g.v))}A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.k)return reply(`Your guess: ${S.g.v} ${fact().unit}. Lock it in when you are ready.`,false);const tap=Math.hypot(p.x-d.x0,p.y-d.y0)<10;
 if(d.ci!=null){const bn=G.bins.find(q=>inside(p,q));if(bn)return place(d.ci,bn.k);if(tap){S.o.pick=d.ci;return reply('Picked a guess. Now tap a box.',false)}return A.redraw()}
 if(d.pi!=null){const sl=G.slots.find(q=>inside(p,q));if(sl)return slot(d.pi,sl.si);if(tap){S.p.pick=d.pi;return reply('Picked a step. Now tap a numbered slot.',false)}A.redraw()}}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='guess'&&S.g&&!S.g.all){if(!S.g.locked){b('Lower',()=>nudge(-1));b('Higher',()=>nudge(1));b('Lock in my guess',lockIn)}else b('Next fact',nextFact)}
 if(m==='race'&&S.r&&!S.r.run)b('Run the test',runTest);
 if(m==='stick'&&S.k){b('Answer on',()=>setFb(true));b('Answer off',()=>setFb(false))}
 if(m==='sort'&&S.o){const ci=CARDS.findIndex((_,i)=>S.o.at[i]==null);if(ci>=0)BINS.forEach(B=>b(`${CARDS[ci].n.split('?')[1].trim()} \u2192 ${B.t.split(' (')[0]}`,()=>place(ci,B.k)))}
 if(m==='plan'&&S.p){const si=S.p.at.findIndex(x=>x==null);if(si>=0)PLAN.forEach((P,i)=>{if(!S.p.at.includes(i))b(`Step ${si+1}: ${P.t}`,()=>slot(i,si))})}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>verdict(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function verdict(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+slip(tag))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':slip(tag))}
/* ---- steps ---- */
function clear(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{g:null,r:null,k:null,o:{at:{},pick:null,bad:-1},p:{at:[null,null,null],pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){clear();if(i===0)S.g={i:0,v:FACTS[0].start,locked:false,all:false};if(i===1)S.r={t:0,run:false};if(i===2)S.k={fb:false,tried:{}};
 c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=750;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Guess, then check',p:TXT[0],task:'Guess and check all 3 facts',show:()=>auto(0,[lockIn,nextFact,lockIn,nextFact,lockIn]),go:()=>enter(0,()=>S.g&&S.g.all)},
{h:'Two ways to learn',p:TXT[1],predict:{q:'Most of Class B\u2019s guesses are wrong. Who remembers more a few days later?',opts:['Class A: they did not waste time on wrong guesses','Class B: they guessed first','Both the same'],ans:1},task:'Run the test',show:()=>auto(1,[runTest]),go:()=>enter(1,()=>S.r&&S.r.t>=1)},
{h:'Does a wrong guess stick?',p:TXT[2],predict:{q:'You guessed 8 hearts, then saw the answer, 3. What will you remember later?',opts:['Probably my wrong guess, 8','The right answer, 3','Neither'],ans:1},task:'Try the answer on and off',show:()=>auto(2,[()=>setFb(false),()=>setFb(true)]),go:()=>enter(2,()=>S.k&&S.k.tried[0]&&S.k.tried[1])},
{h:'Thinking guesses',p:TXT[3],task:'Sort all 4 guesses',show:()=>auto(3,CARDS.map((C,i)=>()=>place(i,C.k))),go:()=>enter(3,()=>Object.keys(S.o.at).length===4)},
{h:'Use it',p:TXT[4],task:'Put the 3 study steps in order',show:()=>auto(4,[()=>slot(0,0),()=>slot(1,1),()=>slot(2,2)]),go:()=>enter(4,()=>S.p.at.every(x=>x!=null))},
{h:'Challenge',p:'',go:()=>{clear();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.25,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Pretest lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
