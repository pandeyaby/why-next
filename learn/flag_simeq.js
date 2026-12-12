/* Flagship – Simultaneous equations: where two lines cross (Maths, Algebra, ages 13-14; KS3 Algebra, CCSS 8.EE.C.8).
   Six scenes: drag a point to find four pairs that fit x + y = 6 and see they make a line; find the one point on both
   x + y = 6 and y = x + 2; test three pupils' answers in both equations; estimate a crossing between grid lines to
   1 decimal place; draw parallel, identical and crossing pairs (none, infinitely many, one solution); and find the
   number of visits where two gym prices match. Every drag has button twins and every result is read out.
   Data and sources: simeq_art.js. */
(()=>{const {HUE,FONT,G8,G4,GC,ONE,BOTH,CHECK,CANDS,APPROX,KINDS,COST,SPOTS,HEAD,TELL,WON,QS,slipFor}=SQKIT;
VIS.reg('flagsimeq',c=>{
let A,row,chal,qi=-1,gen=0,grab=null,box=null,hot=[];const V={};
const PARTS=['one','both','check','approx','kinds','cost','chal'];
const col=k=>HUE[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const part=()=>PARTS[A.step],fits=(L,x,y)=>Math.abs(L[0]*x+L[1]*y-L[2])<1e-6,f1=v=>String(Math.round(v*10)/10);
const gridOf=()=>({approx:G4,cost:GC})[part()]||G8,lineSet=()=>({one:[ONE],both:BOTH,check:CHECK,approx:APPROX,cost:COST})[part()]||[];
/* y on line L at x (all lines here have b ≠ 0) */
const yAt=(L,x)=>(L[2]-L[0]*x)/L[1];
/* say it, show it, label the canvas, then see if the task is done */
function report(t,wrong){V.msg=t;V.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();V.check()}
/* ---- scenes 1, 2 and 4: a movable point ---- */
function setPt(x,y){const g=gridOf(),s=v=>Math.round(v/g.d)*g.d;V.x=Math.max(0,Math.min(g.x1,s(x)));V.y=Math.max(0,Math.min(g.y1,s(y)));V.x=+V.x.toFixed(1);V.y=+V.y.toFixed(1);judgePt()}
function judgePt(){const x=V.x,y=V.y,P=`(${f1(x)}, ${f1(y)})`;let m;
 if(part()==='one'){const L=ONE[0];if(!fits(L,x,y)){m=`${P}: ${f1(x)} + ${f1(y)} = ${f1(x+y)}, not 6.`;return report(m,true)}
  if(!V.found.some(q=>q[0]===x&&q[1]===y))V.found.push([x,y]);return report(`${P}: ${f1(x)} + ${f1(y)} = 6 \u2713. ${Math.min(4,V.found.length)} of 4 found.`)}
 if(part()==='both'){const a=fits(BOTH[0][0],x,y),b=fits(BOTH[1][0],x,y);
  if(a&&b){V.solved=1;return report(`${P} fits both: ${f1(x)} + ${f1(y)} = 6 and ${f1(y)} = ${f1(x)} + 2.`)}
  if(a){m=`${P} is on x + y = 6 but not on y = x + 2: there y would be ${f1(x+2)}.`;return report(m,true)}
  if(b){m=`${P} is on y = x + 2 but not on x + y = 6: ${f1(x)} + ${f1(y)} = ${f1(x+y)}.`;return report(m,true)}
  m=`${P} is on neither line. Look for the crossing.`;return report(m,true)}
 const ya=yAt(APPROX[0][0],x),yb=yAt(APPROX[1][0],x);
 if(Math.abs(x-5/3)<=.1&&Math.abs(y-7/3)<=.1){V.est=1;return report(`${P}: 2 × ${f1(x)} − 1 = ${f1(ya)} and 4 − ${f1(x)} = ${f1(yb)}. Close to ${f1(y)}, so it is a good estimate.`)}
 m=`At x = ${f1(x)} the lines are at y = ${f1(ya)} and y = ${f1(yb)}. ${Math.abs(ya-yb)<.35?'Nearly there: nudge by 0.1.':'Move to where they cross.'}`;report(m,true)}
/* ---- scene 3: test an answer in both equations ---- */
function test(i){const [x,y]=CANDS[i],a=fits(CHECK[0][0],x,y),b=fits(CHECK[1][0],x,y);V.tested[i]=[a,b];V.sel=i;let m;
 const s1=`2 × ${x} + ${y} = ${2*x+y}${a?' \u2713':', not 7'}`,s2=`${x} + 1 = ${x+1}${b?' \u2713':`, not ${y}`}`;
 if(a&&b)return report(`(${x}, ${y}): ${s1}; ${s2}. It works in both, so it is the solution.`);
 m=`(${x}, ${y}): ${s1}; ${s2}. ${a?'It fits the first equation only.':'It fits the second equation only.'}`;report(m,true)}
/* ---- scene 5: draw a pair ---- */
function pair(i){V.kind[i]=1;V.sel=i;report(`${KINDS[i][0]}: ${KINDS[i][3]}`)}
/* ---- scene 6: costs ---- */
function setV(v){V.v=Math.max(0,Math.min(GC.x1,Math.round(v)));const a=20+5*V.v,b=10*V.v;let m;
 if(a===b){V.even=1;return report(`${V.v} visits: Gym A £${a}, Gym B £${b}. The same cost: v = ${V.v}, C = ${a} fits both.`)}
 m=`${V.v} visit${V.v===1?'':'s'}: Gym A £${a}, Gym B £${b}. ${a<b?'A is cheaper.':'B is cheaper.'} Find where they match.`;report(m,true)}
/* ---- drawing ---- */
function slab(r,fill,line,w){A.paint.rrect(r.x,r.y,r.w,r.h,10);K().fillStyle=fill;K().fill();if(line){K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}}
function word(t,x,y,px,ink,al,wt){const k=K();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=ink||col('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function split(t,w,px){const k=K(),rows=[];k.font=`700 ${px}${FONT}`;for(const s of t.split(' ')){const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)}return rows}
function banner(t,won){const px=A.narrow?15:17,rows=split(t,A.W-40,px),h=rows.length*(px+6)+14;slab({x:8,y:6,w:A.W-16,h},won?col('okbg'):col('card'),won?col('ok'):col('edge'),won?3:1.5);
 rows.forEach((r,i)=>word(r,20,13+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(V.msg&&!won){split(V.msg,A.W-30,px-2).slice(0,3).forEach(r=>{word(r,14,y+px/2,px-2,V.wrong?col('bad'):col('ok'));y+=px+2});y+=6}return y}
/* the axes; returns the plot box with px()/py() and their inverses */
function axes(y,side){const g=gridOf(),avail=A.H-y-12,narrow=A.narrow,size=narrow?Math.min(A.W-56,avail-side):Math.min(avail-30,A.W*.56);
 const r={x:44,y:y+6,w:size,h:size},k=K();r.px=v=>r.x+v/g.x1*r.w;r.py=v=>r.y+r.h-v/g.y1*r.h;r.vx=p=>(p.x-r.x)/r.w*g.x1;r.vy=p=>(r.y+r.h-p.y)/r.h*g.y1;
 slab({x:r.x,y:r.y,w:r.w,h:r.h},col('card'),col('edge'),1);k.lineWidth=1;
 for(let i=0;i<=g.x1;i+=g.sx){k.strokeStyle=col('grid');k.beginPath();k.moveTo(r.px(i),r.y);k.lineTo(r.px(i),r.y+r.h);k.stroke();word(String(i),r.px(i),r.y+r.h+11,12,col('dim'),'center',600)}
 for(let j=0;j<=g.y1;j+=g.sy){k.beginPath();k.moveTo(r.x,r.py(j));k.lineTo(r.x+r.w,r.py(j));k.stroke();word(String(j),r.x-6,r.py(j),12,col('dim'),'right',600)}
 word(g.xl,r.x+r.w,r.y+r.h+26,13,col('dim'),'right',800);word(g.yl,r.x-30,r.y-2,13,col('dim'),'left',800);box=r;hot.push({...r,grid:1});return r}
function line(r,L,ink,label,n,dash){const g=gridOf(),k=K();k.save();k.beginPath();k.rect(r.x,r.y,r.w,r.h);k.clip();k.strokeStyle=ink;k.lineWidth=4;if(dash)k.setLineDash([10,8]);k.beginPath();
 k.moveTo(r.px(0),r.py(yAt(L,0)));k.lineTo(r.px(g.x1),r.py(yAt(L,g.x1)));k.stroke();k.restore();if(label)word(label,r.x+8,r.y+14+n*20,14,ink,'left',800)}
function dot(r,x,y,ink,big){const k=K();k.beginPath();k.arc(r.px(x),r.py(y),big?10:7,0,7);k.fillStyle=ink;k.fill();k.lineWidth=2;k.strokeStyle=col('card');k.stroke()}
function point(r){const k=K(),X=r.px(V.x),Y=r.py(V.y);k.setLineDash([4,4]);k.strokeStyle=col('pt');k.lineWidth=1.5;k.beginPath();k.moveTo(r.x,Y);k.lineTo(X,Y);k.lineTo(X,r.y+r.h);k.stroke();k.setLineDash([]);
 dot(r,V.x,V.y,col('pt'),1);A.paint.label(`(${f1(V.x)}, ${f1(V.y)})`,Math.min(X+14,r.x+r.w-40),Math.max(r.y+12,Y-20),{bg:col('pt'),col:col('card'),font:`800 13${FONT}`})}
/* text to the right of the grid (wide) or under it (narrow) */
function side(r,rows){const n=A.narrow,x=n?14:r.x+r.w+22;let y=n?r.y+r.h+40:r.y+12;const px=n?14:16;rows.forEach(([t,ink])=>{split(t,A.W-x-10,px).forEach(s=>{word(s,x,y,px,ink,'left',700);y+=px+6})});return{x,y}}
const SCENE={
 one(y){const r=axes(y,90);V.found.forEach(([x,yy])=>dot(r,x,yy,col('ok')));if(V.found.length>=4)line(r,ONE[0],col('one'),ONE[1],0);point(r);
  side(r,[[ONE[1],col('one')],[`Found ${Math.min(4,V.found.length)} of 4: ${V.found.map(q=>`(${q[0]}, ${q[1]})`).join(' ')||'none yet'}`,null]])},
 both(y){const r=axes(y,90);BOTH.forEach(([L,t],i)=>line(r,L,col(i?'two':'one'),t,i));point(r);side(r,[['Fits both?',null],[V.solved?'\u2713 x = 2, y = 4':'\u25CB not yet',V.solved?col('ok'):col('dim')]])},
 check(y){const r=axes(y,150);CHECK.forEach(([L,t],i)=>line(r,L,col(i?'two':'one'),t,i));CANDS.forEach(([x,yy],i)=>{const t=V.tested[i];if(t)dot(r,x,yy,t[0]&&t[1]?col('ok'):col('bad'),i===V.sel)});
  const s=side(r,[]),n=A.narrow,bw=n?(A.W-38)/3:Math.min(150,A.W-s.x-12),bh=n?56:58;CANDS.forEach(([x,yy],i)=>{const t=V.tested[i],b=n?{x:14+i*(bw+5),y:s.y-14,w:bw,h:bh}:{x:s.x,y:s.y+i*(bh+10),w:bw,h:bh};
   slab(b,t?(t[0]&&t[1]?col('okbg'):col('badbg')):col('card'),t?(t[0]&&t[1]?col('ok'):col('bad')):col('edge'),t?3:2);word(`(${x}, ${yy})`,b.x+b.w/2,b.y+20,17,null,'center',800);
   word(t?(t[0]&&t[1]?'both \u2713':'one only \u2717'):'Tap to test',b.x+b.w/2,b.y+42,13,null,'center',700);hot.push({...b,cand:i})})},
 approx(y){const r=axes(y,90),k=K();k.strokeStyle=col('grid');k.lineWidth=.5;for(let i=0;i<=40;i++){k.beginPath();k.moveTo(r.px(i/10),r.py(0));k.lineTo(r.px(i/10),r.py(.15));k.stroke()}
  APPROX.forEach(([L,t],i)=>line(r,L,col(i?'two':'one'),t,i));point(r);side(r,[['Snap: 0.1',col('dim')],[V.est?'\u2713 about (1.7, 2.3)':'\u25CB find the crossing',V.est?col('ok'):col('dim')]])},
 kinds(y){const r=axes(y,150);const i=V.sel;if(i!=null){line(r,KINDS[i][1][0],col('one'),KINDS[i][1][1],0);line(r,KINDS[i][2][0],col('two'),KINDS[i][2][1],1,i===1);if(i===2)dot(r,2,5,col('ok'),1)}
  const s=side(r,[]),n=A.narrow,bw=n?(A.W-38)/3:Math.min(170,A.W-s.x-12),bh=n?60:58;KINDS.forEach((Q,j)=>{const b=n?{x:14+j*(bw+5),y:s.y-14,w:bw,h:bh}:{x:s.x,y:s.y+j*(bh+10),w:bw,h:bh},on=V.sel===j;
   slab(b,V.kind[j]?col('okbg'):col('card'),on?col('pt'):V.kind[j]?col('ok'):col('edge'),on?4:2);word(Q[0],b.x+b.w/2,b.y+20,16,null,'center',800);
   word(V.kind[j]?['none','infinite','one'][j]:'Tap to draw',b.x+b.w/2,b.y+42,13,null,'center',700);hot.push({...b,kind:j})})},
 cost(y){const r=axes(y,90),k=K();COST.forEach(([L,t],i)=>line(r,L,col(i?'two':'one'),t,i));const X=r.px(V.v);k.strokeStyle=col('pt');k.lineWidth=3;k.beginPath();k.moveTo(X,r.y);k.lineTo(X,r.y+r.h);k.stroke();
  dot(r,V.v,20+5*V.v,col('one'));dot(r,V.v,10*V.v,col('two'));side(r,[[`v = ${V.v}`,col('pt')],[`A: 20 + 5 × ${V.v} = £${20+5*V.v}`,col('one')],[`B: 10 × ${V.v} = £${10*V.v}`,col('two')]])}};
const DONE={one:()=>V.found.length>=4,both:()=>!!V.solved,check:()=>CANDS.every((_,i)=>V.tested[i]),approx:()=>!!V.est,kinds:()=>KINDS.every((_,i)=>V.kind[i]),cost:()=>!!V.even};
function render(){hot=[];box=null;K().fillStyle=col('back');K().fillRect(0,0,A.W,A.H);const p=part();
 if(p==='chal'){const y=banner('Challenge: the solution is the point that fits both equations.',1);word('ax + by = c',A.W/2,y+(A.H-y)/2,A.narrow?30:44,col('pt'),'center',800);return}
 const won=DONE[p]();SCENE[p](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: drag on the grid moves the point or the visits line; tap a card */
function down(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;if(z.cand!=null){test(z.cand);return false}if(z.kind!=null){pair(z.kind);return false}
 if(z.grid&&['one','both','approx','cost'].includes(part())){grab=1;move(p);return true}return false}
function move(p){if(!grab||!box)return;const g=gridOf();if(part()==='cost')V.v=Math.max(0,Math.min(g.x1,Math.round(box.vx(p))));else{V.x=Math.max(0,Math.min(g.x1,box.vx(p)));V.y=Math.max(0,Math.min(g.y1,box.vy(p)))}A.redraw()}
function up(){if(!grab)return;grab=null;part()==='cost'?setV(V.v):setPt(V.x,V.y)}
/* buttons for everything the canvas does */
function controls(){if(!row)return;row.innerHTML='';const p=part(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f},d=p==='approx'?.1:1;
 if(['one','both','approx'].includes(p)){b(`x − ${d}`,()=>setPt(V.x-d,V.y));b(`x + ${d}`,()=>setPt(V.x+d,V.y));b(`y − ${d}`,()=>setPt(V.x,V.y-d));b(`y + ${d}`,()=>setPt(V.x,V.y+d))}
 if(p==='check')CANDS.forEach(([x,y],i)=>b(`Test (${x}, ${y})`,()=>test(i)));
 if(p==='kinds')KINDS.forEach((Q,i)=>b(`Draw ${Q[0]}`,()=>pair(i)));
 if(p==='cost'){b('One visit fewer',()=>setV(V.v-1));b('One visit more',()=>setV(V.v+1))}}
/* challenge */
function nextQ(){qi++;const Q=QS[qi%QS.length],sh=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(sh),...all.slice(0,sh)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const bx=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},bx,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* steps */
function clean(){gen++;grab=null;for(const k in V)delete V[k];Object.assign(V,{x:1,y:1,found:[],solved:0,tested:{},sel:null,est:0,kind:{},v:0,even:0,msg:null,wrong:false,check:()=>{}})}
function enter(i){clean();if(PARTS[i]==='approx'){V.x=1;V.y=1}c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const p=PARTS[i];
 V.check=()=>{if(A.step===i&&!A.isDone&&DONE[p]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'One equation, many answers',p:'x + y = 6 has two unknowns. A solution is a pair of values, written as a point (x, y).',
 predict:{q:'How many pairs (x, y) make x + y = 6 true?',opts:['Just one: x = 3, y = 3','Lots: they make a straight line'],ans:1},
 task:'Find 4 points that fit x + y = 6',show:()=>demo(0,SPOTS.map(([x,y])=>()=>setPt(x,y)),500),go:()=>enter(0)},
{h:'Two equations at once',p:'Solving simultaneously means finding values that make both equations true at the same time.',
 predict:{q:'How many points fit both x + y = 6 and y = x + 2?',opts:['Lots, like each line on its own','Exactly one: where the lines cross'],ans:1},
 task:'Find the point that fits both',show:()=>demo(1,[()=>setPt(4,2),()=>setPt(2,4)],600),go:()=>enter(1)},
{h:'Check in both equations',p:'Substitute the values into each equation. A true solution works in every one.',
 predict:{q:'(3, 1) makes 2x + y = 7 true. Is it the solution of the pair?',opts:['Yes: it works in the equation','Only if it also works in y = x + 1'],ans:1},
 task:'Test all three answers',show:()=>demo(2,CANDS.map((_,i)=>()=>test(i)),500),go:()=>enter(2)},
{h:'Crossings between grid lines',p:'Lines do not always cross on whole numbers. A graph then gives an estimate, which you can check by substituting.',
 task:'Move the point to the crossing',show:()=>demo(3,[()=>setPt(1.7,2.3)],600),go:()=>enter(3)},
{h:'None, one or infinitely many',p:'Compare gradients first. Different gradients cross once. Same gradient: parallel, or the very same line.',
 predict:{q:'Where do y = 2x + 1 and y = 2x − 3 cross?',opts:['Somewhere off the grid','Nowhere: same gradient, they never meet'],ans:1},
 task:'Draw all three pairs',show:()=>demo(4,KINDS.map((_,i)=>()=>pair(i)),700),go:()=>enter(4)},
{h:'Using it: which gym?',p:'Write each price as an equation: C = 20 + 5v and C = 10v. The crossing is where they cost the same.',
 task:'Find the visits where both gyms cost the same',show:()=>demo(5,[()=>setV(2),()=>setV(4)],600),go:()=>enter(5)},
{h:'Challenge',p:'',go:()=>{clean();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:()=>render(),onStep:Z=>{chal.hidden=Z.step!==6;row.hidden=Z.step===6;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Simultaneous equations lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clean();
  A.gest({down,move,up});controls()}}).start()})})();
