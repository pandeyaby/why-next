/* Flagship – Numbers that count and numbers that are names (Maths, ages 4-5).
   Five scenes and a challenge: sort number cards into 'tells how many' and 'a name number'; tap to count and see that a
   count matches 3 ducks but not bus 7; compare two pictures where a bigger name number is not a bigger bus; a race where
   the place comes from the finish line, not the shirt number; then a street walk where shirt 6 and 6 eggs share a number
   but not a job. Not flagnumer (matching numerals to amounts) or flagenvprint (reading signs). Pictures: numtag_art.js. */
(()=>{const K=NTKIT,{CARDS,BINS,CHECK,JOBS,PAIRS,THIRD,RUN,PLACE,STREET,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* why a challenge answer is wrong, one reply per mix-up */
function whyNot(tag){let m='Ask: does this number tell how many, or is it a name?';
 if(tag==='count')m='A name number does not tell how many. The number 7 bus is one bus, and house 12 is one house.';
 if(tag==='bigger')m='A bigger name number is not a bigger thing. Bus 10 and bus 2 are just names.';
 if(tag==='name')m='This number tells how many. Count them and you get the same number.';
 if(tag==='place')m='A shirt number is a name. Your place comes from when you cross the finish line.';
 if(tag==='check')m='To check a number that tells how many, count the things one by one.';
 return m}
VIS.reg('flagnumtag',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,gen=0,drag=null,hits=[];const S={};
const SCENE=['sort','count','pairs','race','walk','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const big=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* tell the learner what happened: speak it, describe the canvas, repaint and test the goal */
function tell(msg,bad){S.msg=msg;S.bad=!!bad;if(bad)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);pads();A.redraw();S.check()}
/* scene 1: card i into box b (0 = tells how many, 1 = a name number) */
function sortCard(i,b){if(i==null||i<0||S.box[i]!=null)return;const [w,,n,job]=CARDS[i];
 if(b!==job){S.miss=i;return tell(job===0?`${big(w)}: count them and you get ${n}. This number tells how many.`:`${big(w)}: there is only one, so ${n} does not tell how many. It is a name.`,true)}
 S.box[i]=b;S.pick=null;S.miss=null;tell(job===0?`${big(w)}: ${n} tells how many.`:`${big(w)}: ${n} is its name.`,false)}
const nextCard=()=>CARDS.findIndex((_,i)=>S.box[i]==null);
/* scene 2: tap thing j to count it, then judge the sign */
function countOne(j){const T=CHECK[S.ck];if(!T||S.got.includes(j))return;S.got.push(j);S.miss=null;
 tell(S.got.length<T.n?`${S.got.length}...`:`You counted ${T.n}. The sign says ${T.sign}.`,false)}
function judge(v){const T=CHECK[S.ck];if(!T)return;
 if(S.got.length<T.n){S.miss='count';return tell(`Count first: tap each of the ${T.w}.`,true)}
 if(v!==T.job){S.miss=v;return tell(T.job===0?`You counted ${T.n} and the sign says ${T.sign}: the same, so it tells how many.`:`You counted ${T.n} ${T.w}, but the sign says ${T.sign}. It does not tell how many: it is a name.`,true)}
 S.ck++;S.got=[];S.miss=null;tell(T.job===0?`Yes: ${T.sign} ${T.w}. The number tells how many.`:`Yes: one ${T.w}, called number ${T.sign}. It is a name.`,false)}
/* scene 3: answer v for the current pair (0 left, 1 right, 2 just names) */
function compare(v){const P=PAIRS[S.pr];if(!P)return;
 if(v!==P.ans){S.miss=v;return tell(P.ans===2?`${P.why} A bigger name number is not bigger or better.`:`Count the candles: ${P.l[1]} and ${P.r[1]}. These numbers do tell how many.`,true)}
 S.pr++;S.miss=null;tell(P.why,false)}
/* scene 4: tap runner i for the next place */
function finish(i){if(S.order.includes(i))return;const want=S.order.length;
 if(i!==want){S.miss=i;return tell(RUN[i][0]===want+1?`Shirt ${RUN[i][0]} is a name number, not a place. Look at who crossed the line ${want?'next':'first'}.`:`Look at the finish line: who crossed it ${want?'next':'first'}?`,true)}
 S.order.push(i);S.miss=null;tell(`Shirt ${RUN[i][0]} came ${PLACE[want]}.`,false)}
/* scene 5: tap street thing i */
function spot(i){const [w,,n,name]=STREET[i];if(S.seen.includes(i))return tell(`You found ${w} already.`,false);
 if(!name){S.miss=i;return tell(`${big(w)}: ${n} tells how many. Find the numbers that are names.`,true)}
 S.seen.push(i);S.miss=null;tell(`${big(w)}: ${n} is a name.`,false)}
const names=()=>STREET.filter(s=>s[3]).length;
/* ---------- drawing ---------- */
const dark=()=>A.col.dark;
function card(r,state){const g=A.ctx,D=dark();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.4;g.stroke()}
function text(t,x,y,w,size,weight){const g=A.ctx,f=`${weight||800} ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=dark()?PALE:INK;g.textAlign='center';g.textBaseline='top';
 rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)));return rows.length*(size+4)}
function banner(t,won){const g=A.ctx,D=dark(),fs=A.narrow?16:18,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f2=`700 ${fs-1}${FONT}`,r=K.lines(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
const art=(k,x,y,s,n)=>K.pic(A.ctx,k,x,y,s,n);
function cells(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
const PAINT={
 sort(y){const bh=Math.min(110,(A.H-y)*.25),cs=cells(6,3,y+4,A.H-bh-24,150),bins=cells(2,2,A.H-bh-12,A.H-12,bh);
  bins.forEach((r,b)=>{card(r,drag&&within(drag,r)?'sel':'');text(BINS[b],r.x+r.w/2,r.y+8,r.w,A.narrow?15:17);
   CARDS.map((_,i)=>i).filter(i=>S.box[i]===b).forEach((i,n)=>art(CARDS[i][1],r.x+r.w*(n+.5)/3,r.y+r.h*.66,Math.min(r.w/3.6,r.h*.48),CARDS[i][2]));hits.push({...r,bin:b,tap:()=>sortCard(S.pick!=null?S.pick:nextCard(),b)})});
  cs.forEach((r,i)=>{if(S.box[i]!=null)return;let q=r;if(drag&&drag.i===i)q={...r,x:drag.x-r.w/2,y:drag.y-r.h/2};
   card(q,S.miss===i?'bad':S.pick===i?'sel':'');art(CARDS[i][1],q.x+q.w/2,q.y+q.h*.36,Math.min(q.w*.8,q.h*.5),CARDS[i][2]);text(CARDS[i][0],q.x+q.w/2,q.y+q.h*.66,q.w,A.narrow?13:15,700);if(!drag)hits.push({...r,card:i})})},
 count(y){const T=CHECK[S.ck];if(!T){card({x:10,y:y+4,w:A.W-20,h:A.H-y-16},'good');text('Count to check. If the count is not the same, the number is a name.',A.W/2,y+(A.H-y)*.4,A.W-40,A.narrow?17:20);return}
  const g=A.ctx,ss=Math.min(90,A.W*.2);K.sign(g,T.sign,10+ss/2+6,y+ss/2+6,ss,dark());text(`The sign says ${T.sign}`,10+ss/2+6,y+ss+14,ss+40,14,700);
  const x0=ss+40,row={x:x0,y:y+4,w:A.W-x0-10,h:Math.min(A.H-y-110,220)};card(row,'');
  const n=T.n,w=row.w/Math.max(n,2),s=Math.min(w*.8,row.h*.7);
  for(let j=0;j<n;j++){const cx=n===1?row.x+row.w/2:row.x+w*(j+.5),cy=row.y+row.h/2,got=S.got.indexOf(j);art(T.pic,cx,cy,s,T.sign);
   if(got>=0){g.fillStyle=OK;g.beginPath();g.arc(cx+s*.36,cy-s*.36,15,0,7);g.fill();g.fillStyle='#ffffff';g.font=`900 17${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(got+1),cx+s*.36,cy-s*.36)}
   hits.push({x:cx-w/2,y:row.y,w,h:row.h,tap:()=>countOne(j)})}
  const opts=cells(2,2,row.y+row.h+12,A.H-12,80);opts.forEach((r,v)=>{card(r,S.miss===v?'bad':'');text(JOBS[v],r.x+r.w/2,r.y+r.h/2-14,r.w,A.narrow?14:16);hits.push({...r,tap:()=>judge(v)})});
  text(`Sign ${S.ck+1} of ${CHECK.length}`,10+ss/2+6,y+ss+56,ss+40,13,700)},
 pairs(y){const P=PAIRS[S.pr];if(!P){card({x:10,y:y+4,w:A.W-20,h:A.H-y-16},'good');art('bus',A.W*.3,y+(A.H-y)*.4,Math.min(130,A.W/4),10);art('bus',A.W*.7,y+(A.H-y)*.4,Math.min(130,A.W/4),2);
   text('Same size buses: 10 and 2 are names.',A.W/2,y+(A.H-y)*.66,A.W-40,A.narrow?16:19);return}
  const two=cells(2,2,y+4,A.H-96,A.H);[P.l,P.r].forEach(([k,n],s)=>{const r=two[s];card(r,S.miss===s?'bad':'');art(k,r.x+r.w/2,r.y+r.h*.45,Math.min(r.w*.66,r.h*.6),n);
   text(k==='cake'?`${n} candles`:`${k} number ${n}`,r.x+r.w/2,r.y+r.h-34,r.w,A.narrow?15:17);hits.push({...r,tap:()=>compare(s)})});
  const strip={x:10,y:A.H-84,w:A.W-20,h:72};card(strip,S.miss===2?'bad':'');text(THIRD,A.W/2,strip.y+24,strip.w,A.narrow?15:17);hits.push({...strip,tap:()=>compare(2)})},
 race(y){const g=A.ctx,D=dark(),top=y+6,bot=A.H-16,fx=A.W*.78;g.fillStyle=D?'#14532d':'#dcfce7';g.fillRect(10,top,A.W-20,bot-top);
  for(let k=0;k<12;k++){g.fillStyle=k%2?(D?'#f1f5f9':INK):(D?'#0f172a':'#ffffff');g.fillRect(fx-6,top+k*(bot-top)/12,12,(bot-top)/12)}
  text('FINISH',fx,top+4,90,13,900);const lane=(bot-top)/3;
  RUN.forEach((R,i)=>{const cx=fx+30-i*A.W*.22-(S.order.includes(i)?0:0),cy=top+lane*(i+.55),s=Math.min(lane*.92,A.W*.22),r={x:cx-s*.6,y:cy-s*.6,w:s*1.2,h:s*1.2},p=S.order.indexOf(i);
   if(S.miss===i)card(r,'bad');art('runner',cx,cy,s,R);if(p>=0){g.fillStyle=OK;K.rr(g,cx-26,cy+s*.5,52,26,8);g.fill();g.fillStyle='#ffffff';g.font=`900 16${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(PLACE[p],cx,cy+s*.5+13)}
   hits.push({...r,tap:()=>finish(i)})})},
 walk(y){const g=A.ctx;g.fillStyle=dark()?'#1c1917':'#f5f5f4';g.fillRect(0,y,A.W,A.H-y);
  cells(6,3,y+4,A.H-12,240).forEach((r,i)=>{const [w,k,n]=STREET[i],got=S.seen.includes(i);card(r,got?'good':S.miss===i?'bad':'');art(k,r.x+r.w/2,r.y+r.h*.4,Math.min(r.w*.8,r.h*.55),n);
   text(got?`${w} \u2713`:w,r.x+r.w/2,r.y+r.h-36,r.w,A.narrow?13:15);hits.push({...r,tap:()=>spot(i)})})}};
const GOAL={sort:()=>nextCard()<0,count:()=>S.ck>=CHECK.length,pairs:()=>S.pr>=PAIRS.length,race:()=>S.order.length===RUN.length,walk:()=>S.seen.length===names()};
const ASK={sort:'Does the number tell how many, or is it a name?',count:'Count to check the number.',pairs:()=>(PAIRS[S.pr]||{}).q||'',race:'Who came 1st, 2nd and 3rd?',walk:'Tap every number that is a name.'};
function paint(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: how many, or a name?',1);cells(4,4,y+8,A.H-12,120).forEach((r,i)=>{card(r,'');art(['ducks','bus','cake','shirt'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.7,[3,7,4,9][i])});return}
 const won=GOAL[k](),q=typeof ASK[k]==='function'?ASK[k]():ASK[k];PAINT[k](banner(won?DONE[A.step]:q,won));A.fx.draw(g)}
/* ---------- pointer: drag a card to a box, or tap anything ---------- */
function down(p){const z=[...hits].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.card!=null){drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;A.redraw();
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12){S.pick=d.i;return tell(`${big(CARDS[d.i][0])}: now tap a box.`,false)}
 const z=hits.find(r=>r.bin!=null&&within(p,r));if(z)sortCard(d.i,z.bin)}
/* ---------- a button for every action ---------- */
function pads(){if(!pad)return;pad.innerHTML='';const k=SCENE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='sort'){const i=S.pick!=null?S.pick:nextCard();if(i>=0)BINS.forEach((b,n)=>add(`${big(CARDS[i][0])}: ${b.toLowerCase()}`,()=>sortCard(i,n)))}
 if(k==='count'&&S.ck<CHECK.length){const T=CHECK[S.ck];if(S.got.length<T.n)add(`Count the next one (${S.got.length+1})`,()=>countOne([...Array(T.n).keys()].find(j=>!S.got.includes(j))));JOBS.forEach((t,v)=>add(t,()=>judge(v)))}
 if(k==='pairs'&&S.pr<PAIRS.length){const P=PAIRS[S.pr];add(`Left: ${P.l[0]==='cake'?P.l[1]+' candles':P.l[0]+' '+P.l[1]}`,()=>compare(0));add(`Right: ${P.r[0]==='cake'?P.r[1]+' candles':P.r[0]+' '+P.r[1]}`,()=>compare(1));add(THIRD,()=>compare(2))}
 if(k==='race')RUN.forEach(([n],i)=>{if(!S.order.includes(i))add(`Runner in shirt ${n}`,()=>finish(i))});
 if(k==='walk')STREET.forEach(([w],i)=>{if(!S.seen.includes(i))add(`Tap ${w}`,()=>spot(i))})}
/* ---------- challenge ---------- */
function pose(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(round+2)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:whyNot(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(line)}
/* ---------- steps ---------- */
function reset(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{box:{},pick:null,ck:0,got:[],pr:0,order:[],seen:[],miss:null,msg:null,bad:false,check:()=>{}})}
function enter(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const tapAll=n=>[...Array(n).keys()].map(j=>()=>countOne(j));
const STEPS=[
{h:'How many, or a name?',p:INTRO[0],task:'Sort all six cards',
 show:()=>play(0,[()=>sortCard(1,0),()=>sortCard(0,0),()=>sortCard(1,1),()=>sortCard(2,0),()=>sortCard(3,1),()=>sortCard(4,1),()=>sortCard(5,0)],450),go:()=>enter(0)},
{h:'Count to check',p:INTRO[1],predict:{q:'The sign says bus number 7. How many buses will you count?',opts:['7 buses','1 bus'],ans:1},task:'Check all four signs',
 show:()=>play(1,[...tapAll(3),()=>judge(0),()=>judge(0),()=>countOne(0),()=>judge(1),...tapAll(4),()=>judge(0),()=>countOne(0),()=>judge(1)],380),go:()=>enter(1)},
{h:'Bigger number, bigger bus?',p:INTRO[2],predict:{q:'Bus 10 and bus 2 are at the stop. Which bus is bigger?',opts:['Bus 10','They are the same size'],ans:1},task:'Answer all three questions',
 show:()=>play(2,[()=>compare(0),()=>compare(2),()=>compare(0),()=>compare(2)],650),go:()=>enter(2)},
{h:'Shirt or place?',p:INTRO[3],predict:{q:'Does the runner in shirt 1 always come 1st?',opts:['Yes, shirt 1 means 1st','No, look at the finish line'],ans:1},task:'Tap the runners in the order they finished',
 show:()=>play(3,[()=>finish(1),()=>finish(0),()=>finish(1),()=>finish(2)],650),go:()=>enter(3)},
{h:'Number walk',p:INTRO[4],task:'Find all three name numbers',show:()=>play(4,[()=>spot(1),()=>spot(0),()=>spot(2),()=>spot(4)],600),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Number jobs lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});pads()}}).start()})})();
