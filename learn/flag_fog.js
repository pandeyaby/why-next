/* Flagship – Combining and composing functions (Mathematics, Functions & Modeling, ages 15-17; CCSS HSF-BF.A.1b/1c,
   GCSE A7). Function machines on a conveyor: (1) drag g (add 3) and f (square) into a chain so it computes f(g(2)),
   and watch 2 become 5 become 25 (trap: f first gives 7); (2) run both orders for any input and hunt for the one input,
   x = −1, where f(g(x)) = g(f(x)); (3) drop the right expression into f(g(x)) = □, each checked at x = 2 (traps: x² + 3,
   x + 3² without brackets); (4) combine by subtracting, P(n) = R(n) − C(n), and drag n to break-even (trap: 3n + 30);
   (5) split h(x) = (2x − 1)² into an inner and an outer function (trap: reversed gives 2x² − 1).
   Data and drawing: fog_art.js. */
(()=>{const {MACH,RESULT,PARTS,HSPLIT,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,GC,FC,FONT,fmt,rbox,lines,machine,token,slot,card}=FOGK;
/* challenge replies: one per slip */
function slipOf(tag){let m='Work from the inside out: the inner function acts first, and its whole output goes into the outer one.';
 if(tag==='order')m='That is the other order. In f(g(x)) the inside function g acts first, then f acts on its output.';
 if(tag==='bracket')m='The whole of g(x) must be squared: (x + 3)², not x + 3². Keep the brackets.';
 if(tag==='half')m='You only did one of the two steps. Apply the inside function, then the outside one to that result.';
 if(tag==='both')m='The machines work one after the other: the output of the inner one is the input of the outer one.';
 if(tag==='mult')m='f doubles whatever goes in, so 2(x − 4) = 2x − 8. Both terms are doubled.';
 if(tag==='sign')m='Subtract all of C(n): 6n − (2n + 20) = 6n − 2n − 20. The minus sign reaches the 20 too.';
 if(tag==='add')m='Profit is revenue minus cost, so subtract C(n); do not add it.';
 if(tag==='split')m='Squaring happens last, so x² is the outer function f; the inner g is what gets squared.';return m}
const RUNS={'2x − 1':x=>2*x-1,'x²':x=>x*x,'x − 1':x=>x-1,'2x':x=>2*x};
VIS.reg('flagfog',c=>{let A,pad,quizBox,qn=-1,era=0,grab=null,Z={};const T={};
const SCENES=['chain','order','sub','profit','split','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* every action ends here: one reply read out, shown on the canvas and checked against the step goal */
function tell(text,bad){T.say=text;T.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();T.goal()}
/* ---- 1: build the chain f(g(2)) ---- */
function putIn(k,i){if(T.busy)return;const o=T.slots.indexOf(k);if(o>=0)T.slots[o]=null;const prev=T.slots[i];T.slots[i]=k;if(prev&&o>=0)T.slots[o]=prev;T.ran=null;T.held=null;A.sound.tick();
 tell(`${MACH[k].name} (${MACH[k].rule}) is in slot ${i+1}.`+(T.slots[0]&&T.slots[1]?' Now press Run.':''),false)}
function runChain(){if(T.busy)return;if(!T.slots[0]||!T.slots[1])return tell('Fill both slots first.',true);T.busy=1;T.ride=0;const e=era,[a,b]=T.slots,mid=MACH[a].run(2),end=MACH[b].run(mid);A.sound.whoosh();
 A.tween(T,{ride:3},1000,'io',()=>{if(e!==era)return;T.busy=0;T.ran=end;
  if(a==='g'){T.built=1;A.sound.pop();return tell(`2 → g → ${mid} → f → ${end}. g acted first, so this is f(g(2)) = ${end}.`,false)}
  A.sound.miss();tell(`2 → f → ${mid} → g → ${end}. f acted first, so this is g(f(2)) = ${end}. In f(g(2)) the inside function g goes first.`,true)})}
/* ---- 2: both orders for one input ---- */
const fg=x=>MACH.f.run(MACH.g.run(x)),gf=x=>MACH.g.run(MACH.f.run(x));
function setX(v){T.x=Math.max(-4,Math.min(4,Math.round(v)));T.seen[T.x]=1;A.sound.tick();const a=fg(T.x),b=gf(T.x);if(a===b)T.match=1;
 const n=Object.keys(T.seen).length;tell(`x = ${fmt(T.x)}: f(g(x)) = ${fmt(a)}, g(f(x)) = ${fmt(b)}. ${a===b?'The same!':'Different.'}`+(n<3?` Try ${3-n} more input${n===2?'':'s'}.`:T.match?'':' Can you find the input where they match?'),false)}
/* ---- 3: f(g(x)) as one rule ---- */
function pickRule(i){if(T.ruleOk)return;const R=RESULT[i];T.rule=i;if(!R.ok){A.sound.miss();return tell(R.why,true)}T.ruleOk=1;A.sound.pop();tell(R.why,false)}
/* ---- 4: profit = revenue − cost ---- */
function setN(v){T.n=Math.max(0,Math.min(20,Math.round(v)));const p=3*T.n-30;A.sound.tick();if(p===0)T.even=1;
 tell(`n = ${T.n}: R = ${5*T.n}, C = ${2*T.n+30}, so P = ${5*T.n} − ${2*T.n+30} = ${fmt(p)}. `+(p<0?'A loss.':p>0?'A profit.':'Break-even: no profit, no loss.'),false)}
/* ---- 5: split h(x) = (2x − 1)² ---- */
function place(part,where){if(T.splitOk)return;T[where]=part;T.chosen=null;A.sound.tick();if(!T.inner||!T.outer)return tell(`${part} is the ${where} function. Now fill the other slot.`,false);
 const v=RUNS[T.outer](RUNS[T.inner](3));if(T.inner===HSPLIT.inner&&T.outer===HSPLIT.outer){T.splitOk=1;A.sound.pop();return tell(`f(g(3)) = (2 × 3 − 1)² = 25 = h(3). Inner 2x − 1, outer x².`,false)}
 A.sound.miss();tell(T.inner==='x²'&&T.outer==='2x − 1'?'Reversed: that builds 2x² − 1, and at x = 3 it gives 17, not h(3) = 25. Squaring is done last, so it is the outer one.':`With inner ${T.inner} and outer ${T.outer}, x = 3 gives ${v}, but h(3) = 25. Look at what is inside the brackets.`,true)}
/* ---- drawing ---- */
function top(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${FONT}`,rows=lines(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rbox(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(T.say&&!good){const f2=`700 ${s-2}${FONT}`,r2=lines(g,T.say,A.W-30,f2).slice(0,4);g.font=f2;g.fillStyle=T.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.3));y+=r2.length*(s-2)*1.3+6}return y}
function text(t,x,y,size,col,al){const g=A.ctx;g.font=`800 ${size}${FONT}`;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function drawChain(y0){const g=A.ctx,dk=A.col.dark,sw=Math.min(150,(A.W-120)/2),sh=Math.min(78,A.H*.16),y=y0+30,x1=56,x2=x1+sw+12,ox=x2+sw+34;Z.slots=[{x:x1,y,w:sw,h:sh},{x:x2,y,w:sw,h:sh}];
 g.strokeStyle=EDGE;g.lineWidth=3;g.beginPath();g.moveTo(24,y+sh/2);g.lineTo(ox,y+sh/2);g.stroke();
 Z.slots.forEach((r,i)=>{const k=T.slots[i],over=grab&&grab.k&&within(grab,r);if(k&&!(grab&&grab.k===k))machine(g,r,k,dk,T.busy&&Math.floor(T.ride)===i);else slot(g,r,`slot ${i+1}`,dk,over)});
 text(T.slots[0]&&T.slots[1]?`${MACH[T.slots[1]].name}(${MACH[T.slots[0]].name}(2))`:'f(g(2)) = ?',A.W/2,y+sh+26,A.narrow?18:22,dk?LIGHT:INK);
 if(T.ran!=null&&T.slots[0]&&T.slots[1]){const a=T.slots[0],b=T.slots[1];text(`2 → ${a} → ${MACH[a].run(2)} → ${b} → ${T.ran}`,A.W/2,y+sh+58,A.narrow?16:19,a==='g'?(dk?'#86efac':OK):(dk?'#fca5a5':NO))}
 const xs=[24,x1+sw/2,x2+sw/2,ox];let v=2,px=24;if(T.busy||T.ran!=null){const u=T.busy?T.ride:3,seg=Math.min(2,Math.floor(u));px=xs[seg]+(xs[seg+1]-xs[seg])*(u-seg);if(u>=1.5&&T.slots[0])v=MACH[T.slots[0]].run(2);if(u>=2.5&&T.slots[1])v=MACH[T.slots[1]].run(v)}
 token(g,Math.min(A.W-22,px),y-18,v,dk);Z.cards=[];const cw=Math.min(150,(A.W-40)/2),cy=A.H-sh-16;['g','f'].forEach((k,i)=>{if(T.slots.includes(k)&&!(grab&&grab.k===k))return;const r={k,x:12+i*(cw+16)+8,y:cy,w:cw,h:sh};Z.cards.push(r);if(grab&&grab.k===k)return;machine(g,r,k,dk,T.held===k)});
 if(grab&&grab.k)machine(g,{x:grab.x-cw/2,y:grab.y-sh/2,w:cw,h:sh},grab.k,dk,true)}
function drawOrder(y0){const g=A.ctx,dk=A.col.dark,bw=Math.min(110,(A.W-150)/2),bh=Math.min(60,A.H*.12),rows=[['f(g(x))',['g','f'],fg],['g(f(x))',['f','g'],gf]];
 rows.forEach(([lab,ks,fn],j)=>{const y=y0+18+j*(bh+44);text(lab,12,y-10,16,dk?LIGHT:INK,'left');const x1=58,x2=x1+bw+18;machine(g,{x:x1,y,w:bw,h:bh},ks[0],dk);machine(g,{x:x2,y,w:bw,h:bh},ks[1],dk);
  token(g,26,y+bh/2,T.x,dk);token(g,Math.min(A.W-26,x2+bw+34),y+bh/2,fn(T.x),dk,fg(T.x)===gf(T.x)?(dk?'#4ade80':'#bbf7d0'):null)});
 const ly=A.H-40,lx0=30,lx1=A.W-30,X=v=>lx0+(v+4)/8*(lx1-lx0);Z.line={x:lx0-14,y:ly-26,w:lx1-lx0+28,h:52,X0:lx0,X1:lx1};g.strokeStyle=dk?'#cbd5e1':'#475569';g.lineWidth=3;g.beginPath();g.moveTo(lx0,ly);g.lineTo(lx1,ly);g.stroke();
 for(let v=-4;v<=4;v++){g.beginPath();g.moveTo(X(v),ly-6);g.lineTo(X(v),ly+6);g.stroke();text(fmt(v),X(v),ly+18,13,T.seen[v]?(dk?'#86efac':OK):(dk?'#cbd5e1':'#475569'))}
 const xv=grab&&grab.line?grab.v:T.x;g.fillStyle=SEL;g.beginPath();g.arc(X(xv),ly,13,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();text('input x',lx0,ly-22,13,dk?LIGHT:INK,'left')}
function drawSub(y0){const g=A.ctx,dk=A.col.dark,y=y0+26,bw=Math.min(170,A.W*.45),bx=A.W/2-10;text('f(g(x)) =',bx-10,y+28,A.narrow?20:24,dk?LIGHT:INK,'right');Z.box={x:bx,y,w:bw,h:56};
 if(T.ruleOk)card(g,Z.box,RESULT[T.rule].t,dk,'ok');else slot(g,Z.box,'drop here',dk,grab&&grab.r!=null&&within(grab,Z.box));
 text('f squares, g adds 3. Check at x = 2: f(g(2)) = 25',A.W/2,y+86,A.narrow?13:15,dk?'#cbd5e1':'#475569');
 const cw=Math.min(140,(A.W-40)/3),ch=54,cy=y+120;Z.rules=[];RESULT.forEach((R,i)=>{if(T.ruleOk&&i===T.rule)return;const r={i,x:A.W/2-(3*cw+16)/2+i*(cw+8),y:cy,w:cw,h:ch};Z.rules.push(r);if(grab&&grab.r===i)return;card(g,r,R.t,dk,T.rule===i&&!T.ruleOk?'no':T.held===i?'sel':'');
  if(T.rule===i&&!T.ruleOk)text(`at x = 2: ${R.at2}`,r.x+r.w/2,r.y+r.h+16,13,dk?'#fca5a5':NO)});
 if(grab&&grab.r!=null)card(g,{x:grab.x-cw/2,y:grab.y-ch/2,w:cw,h:ch},RESULT[grab.r].t,dk,'sel')}
function drawProfit(y0){const g=A.ctx,dk=A.col.dark,n=grab&&grab.n?grab.v:T.n,R=5*n,C=2*n+30,P=3*n-30,base=y0+20,ty=A.H-56,lo=-30,hi=100,Y=v=>base+(hi-v)/(hi-lo)*(ty-30-base),bw=Math.min(70,A.W*.16);
 g.strokeStyle=dk?'#cbd5e1':'#475569';g.lineWidth=2;g.beginPath();g.moveTo(20,Y(0));g.lineTo(A.W-20,Y(0));g.stroke();text('0',14,Y(0),12,dk?LIGHT:INK);
 [['R(n)',R,'#2563eb'],['C(n)',C,'#c2410c'],['P(n)',P,P<0?'#b91c1c':'#047857']].forEach(([l,v,col],i)=>{const x=A.W*.2+i*A.W*.27-bw/2;g.fillStyle=col;const y1=Y(Math.max(0,v)),y2=Y(Math.min(0,v));g.fillRect(x,y1,bw,Math.max(2,y2-y1));
  text(l,x+bw/2,Y(0)+(v<0?-12:14),14,dk?LIGHT:INK);text(fmt(v),x+bw/2,v<0?y2+12:y1-12,15,dk?LIGHT:INK)});
 text('P(n) = 5n − (2n + 30)',A.W/2,base+4,A.narrow?14:16,dk?LIGHT:INK);
 const x0=30,x1=A.W-30,X=v=>x0+v/20*(x1-x0);Z.track={x:x0-16,y:ty-6,w:x1-x0+32,h:44,X0:x0,X1:x1};g.strokeStyle=dk?'#cbd5e1':'#475569';g.lineWidth=4;g.beginPath();g.moveTo(x0,ty+16);g.lineTo(x1,ty+16);g.stroke();
 g.fillStyle=SEL;g.beginPath();g.arc(X(n),ty+16,13,0,7);g.fill();text(`n = ${Math.round(n)} cups`,X(n),ty-6,13,dk?LIGHT:INK)}
function drawSplit(y0){const g=A.ctx,dk=A.col.dark,y=y0+20,sw=Math.min(160,(A.W-40)/2);text('h(x) = (2x − 1)²',A.W/2,y+8,A.narrow?20:24,dk?LIGHT:INK);
 Z.where=[{w:'inner',x:A.W/2-sw-6,y:y+40,w2:sw},{w:'outer',x:A.W/2+6,y:y+40,w2:sw}].map(o=>({where:o.w,x:o.x,y:o.y,w:o.w2,h:56}));
 Z.where.forEach(r=>{text(r.where==='inner'?'inner g(x) (first)':'outer f(x) (last)',r.x+r.w/2,r.y+70,13,dk?'#cbd5e1':'#475569');const v=T[r.where];
  if(v)card(g,r,v,dk,T.splitOk?'ok':T.inner&&T.outer?'no':'sel');else slot(g,r,'drop here',dk,grab&&grab.part&&within(grab,r))});
 const cw=Math.min(120,(A.W-40)/2),ch=50;Z.parts=[];PARTS.forEach((t,i)=>{const r={t,x:A.W/2-cw-6+(i%2)*(cw+12),y:y+120+Math.floor(i/2)*(ch+10),w:cw,h:ch};Z.parts.push(r);if(grab&&grab.part===t)return;card(g,r,t,dk,T.chosen===t?'sel':'')});
 if(grab&&grab.part)card(g,{x:grab.x-cw/2,y:grab.y-ch/2,w:cw,h:ch},grab.part,dk,'sel')}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=SCENES[A.step];
 if(m==='quiz'){top('Challenge: compose and combine',1);return}const tried=Object.keys(T.seen).length;
 const head={chain:[T.built?DONE[0]:'Build the chain for f(g(2)), then Run.',T.built],order:[T.match&&tried>=3?DONE[1]:`Try inputs (${tried} so far). Find where both orders match.`,T.match&&tried>=3],
  sub:[T.ruleOk?DONE[2]:'Which expression is f(g(x))?',T.ruleOk],profit:[T.even?DONE[3]:'Drag n to find break-even, where P(n) = 0.',T.even],split:[T.splitOk?DONE[4]:'Inner function first, outer function last.',T.splitOk]}[m];
 const y=top(head[0],head[1]);({chain:drawChain,order:drawOrder,sub:drawSub,profit:drawProfit,split:drawSplit})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=SCENES[A.step];
 if(m==='chain'&&!T.busy){const r=(Z.cards||[]).find(q=>within(p,q))||Z.slots.find((q,i)=>T.slots[i]&&within(p,q)&&(q.k=T.slots[i]));if(r){grab={k:r.k,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
  const s=Z.slots.findIndex(q=>within(p,q));if(s>=0&&T.held)putIn(T.held,s);return false}
 if(m==='order'&&within(p,Z.line)){grab={line:1,v:T.x};move(p);return true}
 if(m==='sub'&&!T.ruleOk){const r=(Z.rules||[]).find(q=>within(p,q));if(r){grab={r:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}if(within(p,Z.box)&&T.held!=null)pickRule(T.held);return false}
 if(m==='profit'&&within(p,Z.track)){grab={n:1,v:T.n};move(p);return true}
 if(m==='split'&&!T.splitOk){const r=(Z.parts||[]).find(q=>within(p,q));if(r){grab={part:r.t,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}const w=(Z.where||[]).find(q=>within(p,q));if(w&&T.chosen)place(T.chosen,w.where)}
 return false}
function move(p){if(!grab)return;if(grab.line){const L=Z.line;grab.v=Math.max(-4,Math.min(4,(p.x-L.X0)/(L.X1-L.X0)*8-4))}else if(grab.n){const L=Z.track;grab.v=Math.max(0,Math.min(20,(p.x-L.X0)/(L.X1-L.X0)*20))}else{grab.x=p.x;grab.y=p.y}A.redraw()}
function up(p){if(!grab)return;const d=grab;grab=null;if(d.line)return setX(d.v);if(d.n)return setN(d.v);const tap=Math.hypot(p.x-d.x0,p.y-d.y0)<10;
 if(d.k){const s=Z.slots.findIndex(q=>within(p,q));if(s>=0)return putIn(d.k,s);if(tap){T.held=d.k;return tell(`Picked ${d.k}. Now tap a slot.`,false)}return A.redraw()}
 if(d.r!=null){if(within(p,Z.box))return pickRule(d.r);if(tap){T.held=d.r;return tell(`Picked ${RESULT[d.r].t}. Now tap the box.`,false)}return A.redraw()}
 if(d.part){const w=Z.where.find(q=>within(p,q));if(w)return place(d.part,w.where);if(tap){T.chosen=d.part;return tell(`Picked ${d.part}. Now tap a slot.`,false)}A.redraw()}}
/* ---- buttons ---- */
function controls(){if(!pad)return;pad.innerHTML='';const m=SCENES[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='chain'&&!T.built){b('g first, then f',()=>{putIn('g',0);putIn('f',1)});b('f first, then g',()=>{putIn('f',0);putIn('g',1)});b('Run 2 through the chain',runChain)}
 if(m==='order'){b('Input down 1',()=>setX(T.x-1));b('Input up 1',()=>setX(T.x+1))}
 if(m==='sub'&&!T.ruleOk)RESULT.forEach((R,i)=>b(`f(g(x)) = ${R.t}`,()=>pickRule(i)));
 if(m==='profit'){b('n down 1',()=>setN(T.n-1));b('n up 1',()=>setN(T.n+1))}
 if(m==='split'&&!T.splitOk)PARTS.forEach(t=>{b(`Inner: ${t}`,()=>place(t,'inner'));b(`Outer: ${t}`,()=>place(t,'outer'))})}
/* ---- challenge ---- */
function quiz(){qn++;const Q=QS[qn%QS.length],all=[[Q.a,'ok'],...Q.o],k=qn%3,list=all.slice(k).concat(all.slice(0,k));
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},quizBox.querySelector('.fl-pick'),v).onclick=()=>verdict(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function verdict(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Right: ${a}.`:slipOf(tag);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(m)}
/* ---- steps ---- */
function fresh(){era++;grab=null;for(const k in T)delete T[k];Object.assign(T,{slots:[null,null],ride:0,ran:null,built:0,held:null,x:0,seen:{},match:0,rule:null,ruleOk:0,n:0,even:0,inner:null,outer:null,chosen:null,splitOk:0,busy:0,say:null,bad:false,goal:()=>{}})}
function open(i,goal){fresh();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);T.goal=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,gap){STEPS[i].go();const e=era;acts.forEach((f,j)=>setTimeout(()=>{if(e===era)f()},Array.isArray(gap)?gap[j]:(j+1)*gap))}
const STEPS=[
{h:'Build f(g(2))',p:TXT[0],predict:{q:'In f(g(2)), which machine works on the 2 first?',opts:['f, because it is written first','g, because it is inside the brackets'],ans:1},task:'Build the chain for f(g(2)) and run it',show:()=>demo(0,[()=>{putIn('f',0);putIn('g',1)},runChain,()=>{putIn('g',0);putIn('f',1)},runChain],[300,600,1750,2050]),go:()=>open(0,()=>T.built)},
{h:'Does order matter?',p:TXT[1],predict:{q:'Will f(g(x)) and g(f(x)) give the same output?',opts:['Yes, always: same two machines','Not usually: the order changes it'],ans:1},task:'Try 3 inputs and find the one where both orders match',show:()=>demo(1,[()=>setX(2),()=>setX(0),()=>setX(-1)],700),go:()=>open(1,()=>T.match&&Object.keys(T.seen).length>=3)},
{h:'One rule for f(g(x))',p:TXT[2],task:'Drop the right expression into the box',show:()=>demo(2,[()=>pickRule(1),()=>pickRule(0)],900),go:()=>open(2,()=>T.ruleOk)},
{h:'Combine: profit',p:TXT[3],predict:{q:'Which is P(n) = 5n − (2n + 30)?',opts:['3n + 30','3n − 30'],ans:1},task:'Find the break-even number of cups',show:()=>demo(3,[()=>setN(4),()=>setN(10)],800),go:()=>open(3,()=>T.even)},
{h:'Split it up',p:TXT[4],predict:{q:'In h(x) = (2x − 1)², which part acts on x first?',opts:['Squaring','Doubling, then taking 1'],ans:1},task:'Put an inner and an outer function in the slots',show:()=>demo(4,[()=>place('x²','inner'),()=>place('2x − 1','outer'),()=>{T.inner=T.outer=null;place('2x − 1','inner')},()=>place('x²','outer')],900),go:()=>open(4,()=>T.splitOk)},
{h:'Challenge',p:'',go:()=>{fresh();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>T.goal()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{quizBox.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Function machine buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
