/* Flagship – Moving breaks: get up, move, then get back to work (Learning to Learn, ages 8-9).
   Five scenes and a challenge: tap the children whose attention has drifted; sort moving breaks from still breaks;
   drag a bar to guess what a classroom study found after a 10-minute moving break (Mahar et al. 2006), then check;
   choose what to do in three moments (reading one line again, right after a break, a friend who says breaks waste
   time); and build the plan notice, move, go straight back while leaving out the traps. Not flagtime (ordering jobs and
   switching costs) or flagscreenoff (switching screens off). Data and pictures: movebrk_art.js. */
(()=>{const M=MBKIT,{KIDS,BREAKS,BINS,STUDY,CASES,PLAN,QUIZ,INTRO,ALT,DONE,INK,PALE,GOOD,WARN,EDGE,SEL,FACE}=M;
/* one reply per slip, used by the challenge and by the choice scene */
function slip(tag){let m='A short moving break, then straight back to the same work.';
 if(tag==='push')m='Reading it again and again while your attention has drifted rarely helps. Move for 2 minutes, then come back.';
 if(tag==='screen')m='A screen keeps you sitting still and is hard to stop, so it is not a moving break.';
 if(tag==='long')m='Keep the break short, then go straight back to the same work.';
 if(tag==='waste')m='In the study, children were on task more after a short moving break, so it did not waste learning time.';
 if(tag==='wild')m='Moving did not make children too wild: they were on task more afterwards, about 79 in 100 looks, up from 71.';
 if(tag==='quit')m='A break is short. You come back and carry on, not stop for the day.';
 if(tag==='still')m='Lying down keeps you still. A moving break gets your body moving: stretch, jump or walk.';
 if(tag==='sign')m='That child is working. Look for wriggling, staring, yawning or reading the same line again.';
 if(tag==='clever')m='A moving break helps you settle back to work. It does not make you cleverer by itself.';
 return m}
VIS.reg('flagmovebrk',c=>{c.fig.classList.add('young');
let A,ctl,chal,qn=-1,run=0,hold=null,hot=[];const S={};
const SCENE=['drift','sort','study','choose','plan','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* tell the learner what happened, on the canvas and to screen readers */
function tell(text,wrong){S.say=text;S.wrong=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(text);A.cv.setAttribute('aria-label',text);pads();A.redraw();S.test()}
/* scene 1: tap child i */
function tapKid(i){const [who,,drift]=KIDS[i];if(S.found.includes(i))return tell(`You already found ${who.split(' ')[0]}.`,false);
 if(!drift){S.oops=i;return tell(`${who}: that child is working. ${slip('sign').split('. ')[1]}`,true)}
 S.found.push(i);S.oops=null;tell(`${who}: a sign that attention has drifted.`,false)}
const drifters=()=>KIDS.filter(k=>k[2]).length;
/* scene 2: put break i in bin b */
function file(i,b){if(i==null||i<0||S.bin[i]!=null)return;const [name,,want]=BREAKS[i];
 if(b!==want){S.oops=i;return tell(want===1?`${name} keeps you sitting still, so it is a still break.`:`${name} gets your body moving, so it is a moving break.`,true)}
 S.bin[i]=b;S.sel=null;S.oops=null;tell(`${name}: ${BINS[b].toLowerCase()}.`,false)}
const nextBreak=()=>BREAKS.findIndex((_,i)=>S.bin[i]==null);
/* scene 3: set the guess (out of 100), then check it against the study */
function guess(v){if(S.checked)return;S.guess=Math.max(40,Math.min(100,Math.round(v)));A.cv.setAttribute('aria-label',`Your guess: about ${S.guess} in 100 looks on task after the break.`);pads();A.redraw()}
function check(){if(S.checked)return;S.checked=true;const d=S.guess-STUDY.after,dir=S.guess<STUDY.before?'You guessed fewer than before the break, but':Math.abs(d)<=3?'Very close:':'';
 tell(`${dir} ${dir?'t':'T'}he study found about ${STUDY.after} in 100 looks on task after the break, up from ${STUDY.before}. The children who had been off task most went up about ${STUDY.low}.`.trim(),false)}
/* scene 4: answer option k of the current case */
function pick(k){const C=CASES[S.ci];if(!C)return;const opts=S.order;const [text,tag]=opts[k];
 if(tag!=='ok'){S.oops=k;return tell(slip(tag),true)}S.ci++;S.oops=null;S.order=shuffle(S.ci);tell(`Yes: ${C.a}.`,false)}
function shuffle(ci){const C=CASES[ci];if(!C)return[];const all=[[C.a,'ok'],...C.o],r=(ci+1)%3;return all.slice(r).concat(all.slice(0,r))}
/* scene 5: add plan card j */
function add(j){if(j==null||S.plan.includes(j))return;const [t,k]=PLAN[j];
 if(typeof k==='string'){S.oops=j;return tell(slip(k),true)}
 if(k!==S.plan.length+1){S.oops=j;return tell(S.plan.length===0?'First notice that your attention has drifted.':'Move first, then go back to the work.',true)}
 S.plan.push(j);S.sel=null;S.oops=null;tell(`Step ${k}: ${t}.`,false)}
const nextStep=()=>PLAN.findIndex(([,k])=>k===S.plan.length+1);
/* ---------- drawing ---------- */
const dark=()=>A.col.dark;
function card(r,mode){const g=A.ctx,D=dark();g.fillStyle={no:D?'#450a0a':'#fee2e2',yes:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[mode]||(D?'#1e293b':'#ffffff');
 M.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={no:WARN,yes:GOOD,sel:SEL}[mode]||EDGE;g.lineWidth=mode?3:1.3;g.stroke()}
function text(t,x,y,w,size,opt){const g=A.ctx,o=opt||{},f=`${o.weight||700} ${size}${FACE}`,rows=M.wrap(g,t,w-10,f).slice(0,o.max||3),lh=size+4;g.font=f;g.fillStyle=o.col||(dark()?PALE:INK);g.textAlign=o.align||'center';g.textBaseline='top';
 const y0=o.mid?y-rows.length*lh/2:y;rows.forEach((s,i)=>g.fillText(s,x,y0+i*lh));return rows.length*lh}
function banner(t,won){const g=A.ctx,D=dark(),fs=A.narrow?16:18,f=`800 ${fs}${FACE}`,rows=M.wrap(g,t,A.W-44,f),h=rows.length*(fs+5)+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');M.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?GOOD:EDGE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,22,16+i*(fs+5)));let y=h+14;
 if(S.say&&!won)y+=text(S.say,16,y,A.W-24,fs-2,{align:'left',col:S.wrong?(D?'#fca5a5':WARN):(D?'#86efac':GOOD)})+6;return y}
function cells(n,cols,top,bottom,cap){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(cap||999,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
const DRAW={
 drift(y){cells(6,A.narrow?2:3,y+4,A.H-10,230).forEach((r,i)=>{const [who,pose]=KIDS[i],got=S.found.includes(i);card(r,got?'yes':S.oops===i?'no':'');
  M.kid(A.ctx,r.x+r.w/2,r.y+r.h*.5,Math.min(r.h*.42,r.w*.5),pose,dark());text(got?who+' \u2713':who,r.x+r.w/2,r.y+r.h-(A.narrow?44:40),r.w,A.narrow?13:14,{max:2});hot.push({...r,tap:()=>tapKid(i)})})},
 sort(y){const bh=Math.min(110,(A.H-y)*.26),cs=cells(6,3,y+4,A.H-bh-22,150),bins=cells(2,2,A.H-bh-10,A.H-10,bh);
  bins.forEach((r,b)=>{card(r,hold&&hit(hold,r)?'sel':'');text(BINS[b],r.x+r.w/2,r.y+8,r.w,A.narrow?15:17,{weight:800});
   BREAKS.forEach((br,i)=>{if(S.bin[i]!==b)return;const n=BREAKS.filter((_,j)=>S.bin[j]===b&&j<i).length;M.thing(A.ctx,br[1],r.x+r.w*(n+.5)/3,r.y+r.h*.66,Math.min(r.w/4,r.h*.5),dark())});
   hot.push({...r,bin:b,tap:()=>file(S.sel!=null?S.sel:nextBreak(),b)})});
  cs.forEach((r,i)=>{if(S.bin[i]!=null)return;let q=r;if(hold&&hold.i===i)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};card(q,S.oops===i?'no':S.sel===i?'sel':'');
   M.thing(A.ctx,BREAKS[i][1],q.x+q.w/2,q.y+q.h*.36,Math.min(q.w*.5,q.h*.5),dark());text(BREAKS[i][0],q.x+q.w/2,q.y+q.h*.66,q.w,A.narrow?12:14,{max:2});if(!hold)hot.push({...r,card:i})})},
 study(y){const g=A.ctx,D=dark(),base=A.H-50,top=y+30,span=base-top,bw=Math.min(120,A.W*.22),xs=[A.W*.3,A.W*.7],hgt=v=>span*v/100;
  seg2([[40,base],[A.W-30,base]]);[50,75,100].forEach(v=>{const yy=base-hgt(v);g.strokeStyle=D?'#334155':'#e2e8f0';g.lineWidth=1;g.beginPath();g.moveTo(40,yy);g.lineTo(A.W-30,yy);g.stroke();text(String(v),34,yy-8,40,12,{align:'right'})});
  g.fillStyle=D?'#60a5fa':'#2563eb';g.fillRect(xs[0]-bw/2,base-hgt(STUDY.before),bw,hgt(STUDY.before));text(`Before: ${STUDY.before}`,xs[0],base-hgt(STUDY.before)-24,bw+40,15,{weight:800});
  const gv=S.guess;g.fillStyle=D?'#fdba74':'#c2410c';g.fillRect(xs[1]-bw/2,base-hgt(gv),bw,hgt(gv));g.fillStyle=D?PALE:INK;M.rr(g,xs[1]-bw/2-6,base-hgt(gv)-8,bw+12,16,8);g.fill();
  if(S.checked)text(`Guess ${gv}`,xs[1],base-26,bw-4,14,{weight:800,col:D?INK:'#ffffff',max:2});else text(`Drag me: ${gv}`,xs[1],base-hgt(gv)-34,bw+60,15,{weight:800});
  if(S.checked){const yy=base-hgt(STUDY.after);g.setLineDash([6,4]);g.strokeStyle=GOOD;g.lineWidth=3;g.beginPath();g.moveTo(xs[1]-bw/2-10,yy);g.lineTo(xs[1]+bw/2+10,yy);g.stroke();g.setLineDash([]);
   text(`Green line: the study found ${STUDY.after}`,A.W/2,base+26,A.W-20,13,{weight:800,col:D?'#86efac':GOOD})}
  text('Before the break',xs[0],base+8,bw+60,13);text('After the break',xs[1],base+8,bw+60,13);text('On task, out of 100 looks',A.W/2,top-24,A.W,13);
  hot.push({x:xs[1]-bw/2-20,y:top-10,w:bw+40,h:span+20,bar:1,base,span})},
 choose(y){const C=CASES[S.ci],g=A.ctx;if(!C){card({x:10,y:y+4,w:A.W-20,h:A.H-y-14},'yes');text('Short, moving, then straight back to the same work.',A.W/2,(y+A.H)/2,A.W-40,A.narrow?18:22,{weight:800,mid:1});return}
  const qh=A.narrow?110:84;card({x:10,y:y+4,w:A.W-20,h:qh},'');M.kid(g,48,y+4+qh*.62,qh*.6,'reread',dark());text(C.q,A.W/2+30,y+4+qh/2,A.W-120,A.narrow?16:18,{weight:800,mid:1});
  cells(3,1,y+qh+16,A.H-30,70).forEach((r,k)=>{card(r,S.oops===k?'no':'');text(S.order[k][0],r.x+r.w/2,r.y+r.h/2,r.w,A.narrow?15:17,{mid:1});hot.push({...r,tap:()=>pick(k)})});
  text(`${S.ci+1} of ${CASES.length}`,A.W/2,A.H-24,120,13)},
 plan(y){const sh=Math.min(80,(A.H-y)*.2),slots=cells(3,3,y+4,y+4+sh,sh),cs=cells(6,2,y+sh+30,A.H-10,80);
  slots.forEach((r,n)=>{const j=S.plan[n];card(r,j!=null?'yes':hold&&hit(hold,{x:10,y:r.y,w:A.W-20,h:r.h})?'sel':'');text(j!=null?`${n+1}. ${PLAN[j][0]}`:`Step ${n+1}`,r.x+r.w/2,r.y+r.h/2,r.w,A.narrow?12:15,{mid:1,max:4})});
  hot.push({x:10,y:slots[0].y,w:A.W-20,h:sh,bin:'plan',tap:()=>add(S.sel!=null?S.sel:nextStep())});
  cs.forEach((r,j)=>{if(S.plan.includes(j))return;let q=r;if(hold&&hold.i===j)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};card(q,S.oops===j?'no':S.sel===j?'sel':'');text(PLAN[j][0],q.x+q.w/2,q.y+q.h/2,q.w,A.narrow?14:16,{mid:1});if(!hold)hot.push({...r,card:j})});
  text('Drag a card up to the plan, or tap it',A.W/2,y+sh+10,A.W,13)}};
function seg2(pts){const g=A.ctx;g.strokeStyle=dark()?PALE:INK;g.lineWidth=2;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
const WON={drift:()=>S.found.length===drifters(),sort:()=>nextBreak()<0,study:()=>!!S.checked,choose:()=>S.ci>=CASES.length,plan:()=>S.plan.length===3};
const ASK={drift:'Whose attention has drifted? Tap them.',sort:'Moving break or still break?',study:'After the break: more on task, or less?',choose:'What is the best thing to do?',plan:'Notice, move, go back: make the plan.'};
function paint(){const g=A.ctx,k=SCENE[A.step];hot=[];g.fillStyle=dark()?'#0f172a':'#f8fafc';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: notice, move, go back',1);cells(3,3,y+10,A.H-12,180).forEach((r,i)=>{card(r,'');M.kid(g,r.x+r.w/2,r.y+r.h*.55,Math.min(r.h*.6,r.w*.6),['jump','stretch','walk'][i],dark())});return}
 const won=WON[k]();DRAW[k](banner(won?DONE[A.step]:ASK[k],won));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const z=[...hot].reverse().find(r=>hit(p,r));if(!z)return false;
 if(z.bar){if(S.checked)return false;S.dragBar=z;guess(100*(z.base-p.y)/z.span);return true}
 if(z.card!=null){hold={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(S.dragBar){guess(100*(S.dragBar.base-p.y)/S.dragBar.span);return}if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){if(S.dragBar){S.dragBar=null;return}if(!hold)return;const h=hold;hold=null;A.redraw();const k=SCENE[A.step];
 if(Math.hypot(p.x-h.x0,p.y-h.y0)<=12){S.sel=h.i;return tell(k==='plan'?`${PLAN[h.i][0]}: now tap the plan.`:`${BREAKS[h.i][0]}: now tap a box.`,false)}
 const z=hot.find(r=>r.bin!=null&&hit(p,r));if(!z)return;if(k==='plan')add(h.i);else file(h.i,z.bin)}
/* ---------- buttons for every canvas action ---------- */
function pads(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='drift')KIDS.forEach(([who],i)=>{if(!S.found.includes(i))b(`Tap ${who.split(' ')[0]}`,()=>tapKid(i))});
 if(k==='sort'){const i=S.sel!=null?S.sel:nextBreak();if(i>=0)BINS.forEach((n,bn)=>b(`${BREAKS[i][0]}: ${n.toLowerCase()}`,()=>file(i,bn)))}
 if(k==='study'&&!S.checked){b('Guess lower (−5)',()=>guess(S.guess-5));b('Guess higher (+5)',()=>guess(S.guess+5));b('Check with the study',check)}
 if(k==='choose'&&S.ci<CASES.length)S.order.forEach(([t],j)=>b(t,()=>pick(j)));
 if(k==='plan'&&S.plan.length<3)PLAN.forEach(([t],j)=>{if(!S.plan.includes(j))b(`Add: ${t}`,()=>add(j))})}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=QUIZ[qn%QUIZ.length],all=[[Q.a,'ok'],...Q.o],r=qn%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Yes: ${a}.`:slip(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{found:[],bin:{},sel:null,guess:60,checked:false,ci:0,order:shuffle(0),plan:[],oops:null,say:null,wrong:false,dragBar:null,test:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&WON[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const good=k=>S.order.findIndex(o=>o[1]==='ok');
const STEPS=[
{h:'Spot the drift',p:INTRO[0],task:'Find all four children whose attention has drifted',
 show:()=>play(0,[()=>tapKid(1),()=>tapKid(0),()=>tapKid(2),()=>tapKid(3),()=>tapKid(5)],420),go:()=>open(0)},
{h:'Moving or still?',p:INTRO[1],task:'Sort all six breaks',
 show:()=>play(1,[()=>file(1,0),()=>file(0,0),()=>file(1,1),()=>file(2,0),()=>file(3,1),()=>file(4,0),()=>file(5,1)],400),go:()=>open(1)},
{h:'What the study found',p:INTRO[2],predict:{q:'After 10 minutes of moving, were the children on task more or less?',opts:['Less: they were too excited to settle','More'],ans:1},task:'Make your guess, then check it with the study',
 show:()=>play(2,[()=>guess(65),()=>guess(75),()=>check()],600),go:()=>open(2)},
{h:'What would you do?',p:INTRO[3],predict:{q:'You keep reading the same line. Is reading it again and again the best fix?',opts:['Yes, keep going','No, a short moving break can help'],ans:1},task:'Answer all three',
 show:()=>play(3,[()=>pick((good()+1)%3),()=>pick(good()),()=>pick(good()),()=>pick(good())],650),go:()=>open(3)},
{h:'Make the plan',p:INTRO[4],task:'Put the three steps in order',
 show:()=>play(4,[()=>add(1),()=>add(0),()=>add(2),()=>add(4)],650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.55,draw:paint,onStep:X=>{chal.hidden=X.step!==5;ctl.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Moving breaks lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});pads()}}).start()})})();
