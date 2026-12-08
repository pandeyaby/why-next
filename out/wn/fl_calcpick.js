/* Flagship – In your head or on paper? Choosing how to calculate (Maths, Mathematical Thinking, ages 7-8). Five scenes
   and a challenge: sort sums by the way that suits their numbers; count on 499 to 506 on a number line instead of a
   column with exchanges through zero; round 398 to 400, add, then adjust the right way; add 457 + 386 in columns with
   carrying; and estimate to check answers from a pencil, a head and a calculator.
   Not flagtools (concrete tools, 5-6), flagmcalc (measures) or the mental tens/ones labs. Data: calcpick_art.js. */
(()=>{const K=CPKIT,{SUMS,LINE,ROUNDS,COLUMN,CHECKS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,HEAD,COL,FONT}=K;
const WAYS=['In my head','Written column'];
/* why a challenge answer is wrong */
function slipWhy(tag){let m='Look at the numbers before you choose a way.';
 if(tag==='always')m='A column always works, but for easy numbers it is slower and has more places to slip. Look at the numbers first.';
 if(tag==='adjust')m='You added a little too much when you rounded up, so take that much away again.';
 if(tag==='digit')m='Taking the smaller digit from the bigger one in each column is a slip. Close numbers have a small difference: count on.';
 if(tag==='hops')m='Add the hops: up to the next hundred, then on to the number.';
 if(tag==='carry')m='Add the 1 you carried into the next column.';
 if(tag==='trust')m='Any answer, from a pencil or a calculator, needs an estimate. Round the numbers and see if it is close.';
 return m}
VIS.reg('flagcalcpick',c=>{c.fig.classList.add('young');
let A,keys,chal,qn=-1,epoch=0,drag=null,zones=[];const G={};
const PART=['sort','line','round','column','check','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report an outcome: speech, canvas label, buttons, redraw, then the step goal */
function note(msg,bad){G.msg=msg;G.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);makeKeys();A.redraw();G.goal()}
/* scene 1: send the next sum to way w */
const nextSum=()=>SUMS.findIndex((_,i)=>G.put[i]==null);
function place(w){const i=nextSum();if(i<0)return;const S=SUMS[i];
 if(w!==S.to){G.flash=w;A.sound.miss();return note(S.to===0?`${S.t} can be done on paper, but look: ${S.why}`:`That is a lot to hold in your head. ${S.why}`,true)}
 G.put[i]=w;G.flash=null;A.sound.pop();note(`${WAYS[w]}. ${S.why}`,false)}
/* scene 2: tap number n on the line, then choose the gap */
function tapNum(n){if(G.hops>=2)return;const want=G.hops===0?LINE.stop:LINE.b;
 if(n!==want){G.flash=n;A.sound.miss();return note(G.hops===0?(n<LINE.a?'Count on from 499: hop to the right.':`Hop to a friendly number first: the next hundred, ${LINE.stop}.`):`From ${LINE.stop}, hop on to ${LINE.b}.`,true)}
 G.hops++;G.flash=null;A.sound.pop();note(G.hops===1?`499 to 500 is a hop of 1. Now hop on to ${LINE.b}.`:`500 to 506 is a hop of 6. How far is it from 499 to 506?`,false)}
function pickGap(v,tag){if(G.hops<2||G.gap)return;
 if(tag!=='ok'){G.flash='g'+v;A.sound.miss();return note(tag==='digit'?`193 is the 'smaller from bigger' slip: 9 \u2212 6 in the ones. 506 and 499 are close, so the gap is small.`:'Add the two hops: 1 and 6.',true)}
 G.gap=v;G.flash=null;A.sound.pop();note('1 + 6 = 7. Two hops, no exchanging.',false)}
/* scene 3: round, add, adjust for round G.r */
function roundStep(v){const R=ROUNDS[G.r];if(!R)return;const add=R.near+R.b,diff=R.near-R.a;
 if(G.ph===0){if(v!==R.near){G.flash=v;A.sound.miss();return note(`${v} is ${Math.abs(v-R.a)} away from ${R.a}. Pick the hundred that is nearest.`,true)}G.ph=1;A.sound.pop();return note(`${R.a} is ${diff} short of ${R.near}. Now add ${R.near} + ${R.b}.`,false)}
 if(G.ph===1){if(v!==add){G.flash=v;A.sound.miss();return note(`Add the hundreds, then the rest: ${R.near} + ${R.b}. Try again.`,true)}G.ph=2;A.sound.pop();return note(`${R.near} + ${R.b} = ${add}. But you used ${R.near}, not ${R.a}. Put it right.`,false)}
 if(v!==R.a+R.b){G.flash=v;A.sound.miss();return note(`You added ${diff} too many when you used ${R.near}, so take ${diff} away, not add it.`,true)}
 G.done.push(`${R.a} + ${R.b} = ${v}`);G.r++;G.ph=0;G.flash=null;A.sound.pop();note(`${add} \u2212 ${diff} = ${v}. ${G.r<ROUNDS.length?'Now try the next one.':''}`,false)}
const roundChoices=()=>{const R=ROUNDS[G.r];if(!R)return[];const add=R.near+R.b,diff=R.near-R.a;
 return G.ph===0?R.picks.map(v=>[String(v),v]):G.ph===1?[[String(add-100),add-100],[String(add),add],[String(add+10),add+10]]:[[`${add} \u2212 ${diff} = ${add-diff}`,add-diff],[`${add} + ${diff} = ${add+diff}`,add+diff]]};
/* scene 4: choose option o for place G.pl */
function colStep(o){const P=COLUMN.places[G.pl];if(!P)return;const [txt,tag]=P.opts[o];
 if(tag!=='ok'){G.flash=o;A.sound.miss();return note(tag==='two'?'Only one digit fits in each column. Write the ones digit and carry the 1 to the next column.':tag==='lost'?'13 ones is 1 ten and 3 ones. The ten has to go to the tens column, or it is lost.':'Add the 1 you carried: it sits at the top of this column.',true)}
 G.pl++;G.flash=null;A.sound.pop();note([`7 + 6 = 13: write 3, carry 1 ten.`,`5 + 8 + 1 = 14 tens: write 4, carry 1 hundred.`,`4 + 3 + 1 = 8 hundreds. 457 + 386 = 843.`][G.pl-1],false)}
/* scene 5: say answer n makes sense (1) or needs checking (0) */
function verdict(n,ok){const C=CHECKS[n];if(G.seen[n]!=null)return;
 if(ok!==C.ok){G.flash=n;A.sound.miss();return note(C.ok?`Estimate first: ${C.est}`:`Estimate first: ${C.est}`,true)}
 G.seen[n]=ok;G.flash=null;A.sound.pop();note(C.est,false)}
/* ---------- drawing ---------- */
function banner(t,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,rs=K.lines(g,t,A.W-40,`800 ${fs}${FONT}`),h=rs.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');K.path(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?PALE:INK;rs.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(G.msg&&!won){const f=`700 ${fs-1}${FONT}`,r=K.lines(g,G.msg,A.W-32,f).slice(0,4);g.font=f;g.fillStyle=G.bad?(dk?'#fca5a5':BAD):(dk?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
function tile(r,mode){const g=A.ctx,dk=A.col.dark;g.fillStyle={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',sel:dk?'#172554':'#dbeafe'}[mode]||(dk?'#1e293b':'#ffffff');
 K.path(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[mode]||RULE;g.lineWidth=mode?3:1.5;g.stroke()}
function say(t,x,y,w,size,weight,al,ink){const g=A.ctx,fs=size||(A.narrow?15:17);g.font=`${weight||700} ${fs}${FONT}`;g.fillStyle=ink||(A.col.dark?PALE:INK);g.textAlign=al||'center';g.textBaseline='top';
 K.lines(g,t,w-8,g.font).slice(0,4).forEach((s,i)=>g.fillText(s,x,y+i*(fs+4)))}
function cells(n,cols,y0,y1,cap){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(cap||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
function chips(list,y0,cap,act){cells(list.length,A.narrow?1:list.length,y0,A.H-12,cap||64).forEach((r,i)=>{const [t,v]=list[i];tile(r,G.flash===v||G.flash==='g'+v?'bad':'');say(t,r.x+r.w/2,r.y+r.h/2-11,r.w,A.narrow?17:19,800);zones.push({...r,tap:()=>act(v,i)})})}
const ART={
 sort(y){const bins=cells(2,2,y+4,y+(A.narrow?150:150),150),i=nextSum();
  bins.forEach((b,w)=>{tile(b,drag&&hit(drag,b)?'sel':G.flash===w?'bad':'');const g=A.ctx;g.fillStyle=w?COL:HEAD;K.path(g,b.x+10,b.y+10,b.w-20,6,3);g.fill();
   say(WAYS[w],b.x+b.w/2,b.y+22,b.w-10,A.narrow?16:18,800);const done=SUMS.filter((_,k)=>G.put[k]===w).map(S=>S.t);say(done.join(',  '),b.x+b.w/2,b.y+(A.narrow?54:50),b.w-10,A.narrow?14:15,700);zones.push({...b,drop:w})});
  if(i<0)return;const top=bins[0].y+bins[0].h+18,home={x:A.W/2-110,y:top,w:220,h:Math.min(90,A.H-top-12)},at=drag?{...home,x:drag.x-home.w/2,y:drag.y-home.h/2}:home;
  tile(at,'sel');say(SUMS[i].t,at.x+at.w/2,at.y+at.h/2-15,at.w,A.narrow?26:30,800);if(!drag)zones.push({...home,lift:1})},
 line(y){const g=A.ctx,dk=A.col.dark,L0=24,L1=A.W-24,base=y+(A.narrow?150:170),n=LINE.to-LINE.from,step=(L1-L0)/n,X=v=>L0+(v-LINE.from)*step;
  g.strokeStyle=dk?PALE:INK;g.lineWidth=3;g.beginPath();g.moveTo(L0-8,base);g.lineTo(L1+8,base);g.stroke();
  for(let v=LINE.from;v<=LINE.to;v++){const x=X(v),key=v===LINE.a||v===LINE.b||v===LINE.stop;g.lineWidth=key?3:1.5;g.beginPath();g.moveTo(x,base-(key?12:7));g.lineTo(x,base+(key?12:7));g.stroke();
   const r={x:x-step/2,y:base-34,w:step,h:80};if(G.flash===v)tile({x:x-14,y:base+16,w:28,h:30},'bad');
   if(key||!A.narrow||v%2===0)say(String(v),x,base+(v===LINE.stop&&A.narrow?40:20),step*2.2,A.narrow?(key?14:11):(key?16:13),key?800:600);zones.push({...r,tap:()=>tapNum(v)})}
  g.fillStyle=HEAD;g.beginPath();g.arc(X(LINE.a),base,7,0,7);g.fill();
  const hc=dk?'#86efac':OK;if(G.hops>=1)K.hop(g,X(LINE.a),X(LINE.stop),base,'+1',hc,A.narrow?16:18);if(G.hops>=2)K.hop(g,X(LINE.stop),X(LINE.b),base,'+6',hc,A.narrow?16:18);
  say('506 \u2212 499: start at 499',A.W/2,y+6,A.W,A.narrow?16:18,800);
  if(G.hops>=2&&!G.gap)chips(LINE.opts.map(([v,t])=>[String(v),v]),base+60,60,(v,i)=>pickGap(v,LINE.opts[i][1]));
  if(G.gap)say(`506 \u2212 499 = ${G.gap}`,A.W/2,base+70,A.W,A.narrow?24:28,800)},
 round(y){const R=ROUNDS[Math.min(G.r,ROUNDS.length-1)],g=A.ctx,bw=A.W-60,top=y+8;
  if(G.r>=ROUNDS.length){G.done.forEach((t,i)=>say(t,A.W/2,top+20+i*44,A.W,A.narrow?22:26,800));return}
  say(`${R.a} + ${R.b}`,A.W/2,top,A.W,A.narrow?24:28,800);
  const l1=K.bar(g,30,top+44,bw,30,R.a,HEAD,G.ph>=1?OK:BAD);say(String(R.a),30+l1/2,top+50,l1,16,800,'center',INK);
  if(G.ph>=1)say(`+${R.near-R.a}`,30+l1+12,top+80,60,15,800);K.bar(g,30,top+96,bw,30,R.b,COL);say(String(R.b),30+R.b*bw/560/2,top+102,120,16,800,'center',INK);
  say(['Round it','Add','Put it right'][G.ph]+':',A.W/2,top+142,A.W,A.narrow?16:18,800);chips(roundChoices(),top+170,62,v=>roundStep(v))},
 column(y){const g=A.ctx,dk=A.col.dark,cw=A.narrow?64:80,x0=A.W/2-cw*1.5,top=y+(A.narrow?30:36),rowH=A.narrow?50:58,fs=A.narrow?34:40;
  ['H','T','O'].forEach((h,i)=>say(h,x0+cw*i+cw/2,top-24,cw,15,800));
  const pl=G.pl,carry=[pl>=2?1:0,pl>=1?1:0,0];
  [0,1,2].forEach(i=>{const rc={x:x0+cw*i+4,y:top,w:cw-8,h:rowH*3+20};if(2-i===pl&&pl<3)tile(rc,'sel');if(carry[i])say('1',x0+cw*i+cw-14,top+2,20,15,800);
   say(String(COLUMN.a[i]),x0+cw*i+cw/2,top+8,cw,fs,800);say(String(COLUMN.b[i]),x0+cw*i+cw/2,top+8+rowH,cw,fs,800);
   if(2-i<pl)say(String(COLUMN.digits[i]),x0+cw*i+cw/2,top+18+rowH*2,cw,fs,800)});
  say('+',x0-22,top+8+rowH,30,fs,800);g.strokeStyle=dk?PALE:INK;g.lineWidth=3;g.beginPath();g.moveTo(x0-30,top+rowH*2+8);g.lineTo(x0+cw*3,top+rowH*2+8);g.stroke();
  if(pl<3){const P=COLUMN.places[pl];say(`The ${P.name}:`,A.W/2,top+rowH*3+34,A.W,A.narrow?16:18,800);chips(P.opts.map(([t],i)=>[t,i]),top+rowH*3+62,58,(v,i)=>colStep(i))}},
 check(y){cells(4,A.narrow?1:2,y+4,A.H-12,A.narrow?112:170).forEach((r,n)=>{const C=CHECKS[n],v=G.seen[n];tile(r,v!=null?'good':G.flash===n?'bad':'');
   say(C.who,r.x+12,r.y+8,r.w-20,A.narrow?14:15,700,'left');say(C.t,r.x+12,r.y+28,r.w-20,A.narrow?20:22,800,'left');
   const by=r.y+r.h-44,bw=(r.w-34)/2;if(v==null){const k1={x:r.x+10,y:by,w:bw,h:38},k2={x:r.x+20+bw,y:by,w:bw,h:38};tile(k1,'');tile(k2,'');say('Makes sense',k1.x+bw/2,by+10,bw,15,800);say('Check again',k2.x+bw/2,by+10,bw,15,800);
    zones.push({...k1,tap:()=>verdict(n,1)},{...k2,tap:()=>verdict(n,0)})}else say(v?'\u2713 Makes sense':'\u2713 Check again: it is off',r.x+12,by+12,r.w-20,15,800,'left')})}};
const GOAL={sort:()=>nextSum()<0,line:()=>!!G.gap,round:()=>G.r>=ROUNDS.length,column:()=>G.pl>=3,check:()=>CHECKS.every((_,n)=>G.seen[n]!=null)};
const ASK={sort:'In your head, or a written column?',line:'Count on from 499.',round:'Round, add, then put it right.',column:'Work from the ones.',check:'Makes sense, or check again?'};
function draw(){const g=A.ctx,dk=A.col.dark,k=PART[A.step];zones=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: pick the best way',1);cells(3,3,y+8,A.H-12,120).forEach((r,i)=>{tile(r,'');say(['345 + 200','506 \u2212 499','457 + 386'][i],r.x+r.w/2,r.y+r.h/2-12,r.w,A.narrow?16:20,800)});return}
 const ok=GOAL[k]();ART[k](banner(ok?DONE[A.step]:ASK[k],ok));A.fx.draw(g)}
/* ---------- pointer ---------- */
function press(p){const z=[...zones].reverse().find(r=>hit(p,r)&&(r.tap||r.lift));if(!z)return false;
 if(z.lift){drag={x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}z.tap();return false}
function slide(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function lift(p){if(!drag)return;const d0=drag;drag=null;A.redraw();if(Math.hypot(p.x-d0.x0,p.y-d0.y0)<=12)return;const z=zones.find(r=>r.drop!=null&&hit(p,r));if(z)place(z.drop)}
/* ---------- buttons for every action ---------- */
function makeKeys(){if(!keys)return;keys.innerHTML='';const k=PART[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(k==='sort'){const i=nextSum();if(i>=0)WAYS.forEach((w,j)=>b(`${SUMS[i].t}: ${w}`,()=>place(j)))}
 if(k==='line'){if(G.hops<2)[497,499,500,503,505,506,508].forEach(v=>b(`Hop to ${v}`,()=>tapNum(v)));else if(!G.gap)LINE.opts.forEach(([v,t])=>b(`The gap is ${v}`,()=>pickGap(v,t)))}
 if(k==='round')roundChoices().forEach(([t,v])=>b(t,()=>roundStep(v)));
 if(k==='column'&&G.pl<3)COLUMN.places[G.pl].opts.forEach(([t],i)=>b(`${COLUMN.places[G.pl].name}: ${t}`,()=>colStep(i)));
 if(k==='check')CHECKS.forEach((C,n)=>{if(G.seen[n]==null){b(`${C.t}: makes sense`,()=>verdict(n,1));b(`${C.t}: check again`,()=>verdict(n,0))}})}
/* ---------- challenge ---------- */
function pose(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(qn+1)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const s=good?`Yes: ${a}.`:slipWhy(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+s+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(s)}
/* ---------- steps ---------- */
function wipe(){epoch++;drag=null;for(const k in G)delete G[k];Object.assign(G,{put:{},hops:0,gap:0,r:0,ph:0,done:[],pl:0,seen:{},flash:null,msg:null,bad:false,goal:()=>{}})}
function enter(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 G.goal=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};makeKeys();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Look at the numbers',p:INTRO[0],predict:{q:'Is a written column always the best way, because it always works?',opts:['Yes: always use a column','No: look at the numbers first'],ans:1},task:'Sort all six sums',
 show:()=>auto(0,[()=>place(1),()=>place(0),()=>place(1),()=>place(0),()=>place(0),()=>place(1),()=>place(0)],600),go:()=>enter(0)},
{h:'Close numbers: count on',p:INTRO[1],predict:{q:'506 \u2212 499. Which way has fewer steps?',opts:['A column, exchanging through the 0','Count on: 499 to 500, then to 506'],ans:1},task:'Hop to 500, then 506, and find the gap',
 show:()=>auto(1,[()=>tapNum(505),()=>tapNum(500),()=>tapNum(506),()=>pickGap(193,'digit'),()=>pickGap(7,'ok')],700),go:()=>enter(1)},
{h:'Round and put it right',p:INTRO[2],predict:{q:'You work out 398 + 145 as 400 + 145 = 545. What next?',opts:['Add 2 more: 547','Take 2 away: 543'],ans:1},task:'Finish both sums',
 show:()=>auto(2,[()=>roundStep(400),()=>roundStep(545),()=>roundStep(547),()=>roundStep(543),()=>roundStep(300),()=>roundStep(436),()=>roundStep(435)],650),go:()=>enter(2)},
{h:'Messy numbers: columns',p:INTRO[3],task:'Add all three columns',show:()=>auto(3,[()=>colStep(1),()=>colStep(0),()=>colStep(1),()=>colStep(0),()=>colStep(0)],700),go:()=>enter(3)},
{h:'Check with an estimate',p:INTRO[4],task:'Check all four answers',show:()=>auto(4,[()=>verdict(0,1),()=>verdict(0,0),()=>verdict(1,0),()=>verdict(2,1),()=>verdict(3,0)],700),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>G.goal()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw,onStep:X=>{chal.hidden=X.step!==5;keys.hidden=X.step===5;makeKeys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Calculation lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:lift});makeKeys()}}).start()})})();
