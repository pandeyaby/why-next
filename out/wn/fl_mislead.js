/* Flagship – Spotting misleading graphs and statistics (Maths, Data & Statistics, ages 13-15). Five scenes and a
   challenge, each a trick to undo by hand: drag the start of a truncated vertical axis down to 0 and watch a '3 times'
   gap shrink to 4%; tap the hidden 10-year gaps on a time axis so a 'slowing' curve becomes a straight line; drag a
   pictogram's scale factor until its area, not its height, is doubled (k = \u221a2); drag a window over 24 months to find
   the cherry-picked 30% fall inside a 20% rise; and drag one high pay to see the mean move while the median stays.
   Not flagbgraph or flaghgraph (reading charts) or the correlation lab. Data: mislead_art.js. */
(()=>{const M=MGKIT,{HAPPY,YEARS,TREES,BIKES,PRICE,PICKED,PAY,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=M;
const pct=x=>(x>0?'+':'')+Math.round(x*100)+'%';
/* feedback for each wrong challenge answer, by the trick it misses */
function trickNote(tag){let m='Ask: what is the scale, what was left out, and which average is it?';
 if(tag==='axis')m='Check where the vertical axis starts. Bars that do not start at 0 make small gaps look huge.';
 if(tag==='area')m='Scaling a picture by k in both directions multiplies its area by k\u00b2, so doubling the height makes it look 4 times as big.';
 if(tag==='interval')m='Look at the gaps between the labels: 10 years and 1 year drawn the same width bends the line.';
 if(tag==='window')m='Choosing only the months that suit the claim is cherry-picking. Look at the whole data set.';
 if(tag==='average')m='One extreme value pulls the mean a long way. The median is the middle value and ignores how extreme the top is.';
 return m}
VIS.reg('flagmislead',c=>{
let A,pad,chal,round=-1,gen=0,drag=null,spots=[];const S={};
const KIND=['axis','gaps','area','window','average','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* say it, label the canvas, redraw, and test the goal */
function report(msg,bad){S.msg=msg;S.bad=!!bad;if(bad)A.sound.miss();else A.sound.tick();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---------- the five actions ---------- */
function setBase(b){S.base=clamp(Math.round(b<2?0:b),0,90);const [a,bb]=[HAPPY[0][1],HAPPY[1][1]],looks=(bb-S.base)/(a-S.base);
 report(S.base===0?`Axis from 0: bar B is ${(bb/a).toFixed(2)} times bar A, only about 4% more.`:`Axis starts at ${S.base}: bar B looks ${looks.toFixed(1)} times as tall as bar A.`,false)}
function fixGap(i){if(S.fixed.includes(i))return report('That gap is already spaced by its real years.',false);const span=YEARS[i+1]-YEARS[i];
 if(span===1){S.oops=i;return report(`${YEARS[i]} to ${YEARS[i+1]} is 1 year, the same as the gaps after it. Look for a bigger jump in the labels.`,true)}
 S.fixed.push(i);S.oops=null;report(`${YEARS[i]} to ${YEARS[i+1]} is ${span} years, so it now gets ${span} times the width.`,false)}
function setK(k){S.k=clamp(Math.round(k*100)/100,1,2.2);const a=S.k*S.k;report(`Height \u00d7 ${S.k.toFixed(2)}, area \u00d7 ${a.toFixed(2)}${Math.abs(a-2)<.12?': twice the area, a fair picture of double.':a>2?': it looks more than double.':': it looks less than double.'}`,false)}
function setWin(a,b){a=clamp(Math.round(a),1,23);b=clamp(Math.round(b),a+1,24);S.win=[a,b];const ch=PRICE[b-1]/PRICE[a-1]-1;
 if(a===PICKED[0]&&b===PICKED[1])S.fall=true;if(a===1&&b===24&&S.fall)S.all=true;
 report(`Months ${a} to ${b}: ${PRICE[a-1]} to ${PRICE[b-1]}, a change of ${pct(ch)}.`+(a===PICKED[0]&&b===PICKED[1]?' That is the advert\u2019s window.':''),false)}
function setBoss(v){S.boss=clamp(Math.round(v),27,300);S.moved=true;const pay=[...PAY.slice(0,9),S.boss];
 report(`Boss on \u00a3${S.boss}k: mean \u00a3${M.mean(pay).toFixed(1)}k, median \u00a3${M.median(pay)}k.`,false)}
function pickAvg(w){if(!S.moved)return report('Drag the boss\u2019s dot first and watch both lines.',true);
 if(w==='mean'){S.oops='mean';return report('The mean moves with the boss\u2019s pay: 9 of the 10 people earn less than \u00a345 900. It does not describe a typical worker.',true)}
 S.avg=true;S.oops=null;report('Yes: the median, \u00a323 500, sits among the typical pays and hardly moves when the boss\u2019s pay changes.',false)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark,ink=()=>dk()?PALE:INK;
function box(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 M.rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?2.5:1.2;g.stroke()}
function txt(t,x,y,size,align,weight,col){const g=A.ctx;g.font=`${weight||700} ${size}${FONT}`;g.fillStyle=col||ink();g.textAlign=align||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function top(t,won){const g=A.ctx,D=dk(),fs=A.narrow?15:17,f=`800 ${fs}${FONT}`,rows=M.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+14;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');M.rr(g,10,8,A.W-20,h,10);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,15+i*fs*1.3));let y=h+14;
 if(S.msg&&!won){const f2=`700 ${fs-1}${FONT}`,r=M.lines(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+4}
 return y}
/* a slider drawn on the canvas: label, track and knob; key = which value it drives */
function slider(y,label,v,lo,hi,key){const g=A.ctx,x0=60,x1=A.W-40,kx=x0+(v-lo)/(hi-lo)*(x1-x0);txt(label,x0,y-16,A.narrow?13:14);
 g.strokeStyle=RULE;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x0,y+8);g.lineTo(x1,y+8);g.stroke();g.fillStyle=PICK;g.beginPath();g.arc(kx,y+8,13,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();
 spots.push({x:x0-20,y:y-10,w:x1-x0+40,h:38,knob:key,x0,x1,lo,hi})}
function frameRect(y,foot){return{x:56,y:y+14,w:A.W-80,h:Math.max(80,A.H-y-foot-30)}}
function axes(P,ylo,yhi,ticks,fmt){const g=A.ctx;g.strokeStyle=ink();g.lineWidth=1.6;g.beginPath();g.moveTo(P.x,P.y);g.lineTo(P.x,P.y+P.h);g.lineTo(P.x+P.w,P.y+P.h);g.stroke();
 for(let i=0;i<=ticks;i++){const v=ylo+(yhi-ylo)*i/ticks,yy=P.y+P.h-P.h*i/ticks;g.strokeStyle=RULE;g.lineWidth=.6;g.beginPath();g.moveTo(P.x,yy);g.lineTo(P.x+P.w,yy);g.stroke();txt(fmt?fmt(v):String(Math.round(v)),P.x-6,yy,12,'right',600)}}
const SCENE={
 axis(y){const g=A.ctx,P=frameRect(y,70),b=S.base;axes(P,b,100,5);const bw=P.w*.22;
  HAPPY.forEach(([n,v],i)=>{const h=(v-b)/(100-b)*P.h,x=P.x+P.w*(i?.62:.18);g.fillStyle=i?'#2563eb':'#0d9488';g.fillRect(x,P.y+P.h-h,bw,h);txt(`${n}: ${v}%`,x+bw/2,P.y+P.h-h-12,A.narrow?13:15,'center',800)});
  if(b>0){txt('axis starts at '+b+', not 0',P.x+P.w,P.y+8,12,'right',700,dk()?'#fca5a5':BAD)}
  slider(A.H-44,`Vertical axis starts at ${b}`,b,0,90,'base')},
 gaps(y){const g=A.ctx,P=frameRect(y,64),w=YEARS.slice(1).map((yr,i)=>S.fixed.includes(i)?yr-YEARS[i]:1),tot=w.reduce((s,v)=>s+v,0);axes(P,0,80,4);
  const xs=[P.x];w.forEach(v=>xs.push(xs[xs.length-1]+v/tot*P.w));g.strokeStyle='#16a34a';g.lineWidth=3;g.beginPath();xs.forEach((x,i)=>{const yy=P.y+P.h-TREES[i]/80*P.h;i?g.lineTo(x,yy):g.moveTo(x,yy)});g.stroke();
  xs.forEach((x,i)=>{const yy=P.y+P.h-TREES[i]/80*P.h;g.fillStyle='#16a34a';g.beginPath();g.arc(x,yy,4.5,0,7);g.fill();txt(String(YEARS[i]),x,P.y+P.h+14,A.narrow?10:12,'center',700)});
  txt('trees planted (thousands)',P.x+6,P.y+8,12,'left',700);
  w.forEach((v,i)=>{const r={x:xs[i]+2,y:P.y+P.h+26,w:Math.max(10,xs[i+1]-xs[i]-4),h:30};box(r,S.fixed.includes(i)?'good':S.oops===i?'bad':'');if(r.w>30)txt(S.fixed.includes(i)?`${v} yr`:'gap',r.x+r.w/2,r.y+r.h/2,11,'center',700);spots.push({...r,tap:()=>fixGap(i)})})},
 area(y){const g=A.ctx,P=frameRect(y,92),base=Math.min(P.h*.42,P.w*.2),k=S.k,sz=[base,base*k];
  BIKES.forEach(([yr,v],i)=>{const s=sz[i],x=P.x+(i?P.w*.46:P.w*.02),yy=P.y+P.h;g.strokeStyle=RULE;g.setLineDash([4,4]);g.strokeRect(x,yy-s,s*1.4,s);g.setLineDash([]);M.bike(g,x,yy,s*1.4,s,i?'#2563eb':'#0d9488');
   txt(yr,x,yy+12,A.narrow?12:14,'left',800);txt(`${v}k bikes`,x,yy+28,A.narrow?12:14,'left',700)});
  txt(`area \u00d7 ${(k*k).toFixed(2)}`,P.x+P.w,P.y+10,A.narrow?14:16,'right',800,Math.abs(k*k-2)<.12?(dk()?'#86efac':OK):(dk()?'#fca5a5':BAD));
  slider(A.H-44,`Scale factor of the 2023 picture: ${k.toFixed(2)}`,k,1,2.2,'k')},
 window(y){const g=A.ctx,P=frameRect(y,70),[a,b]=S.win,lo=80,hi=140,X=m=>P.x+(m-1)/23*P.w,Y=v=>P.y+P.h-(v-lo)/(hi-lo)*P.h;axes(P,lo,hi,3);
  g.fillStyle=dk()?'rgba(96,165,250,.18)':'rgba(37,99,235,.12)';g.fillRect(X(a),P.y,X(b)-X(a),P.h);
  g.strokeStyle=dk()?'#94a3b8':'#64748b';g.lineWidth=1.5;g.beginPath();PRICE.forEach((v,i)=>{i?g.lineTo(X(i+1),Y(v)):g.moveTo(X(1),Y(v))});g.stroke();
  g.strokeStyle='#dc2626';g.lineWidth=3.2;g.beginPath();for(let m=a;m<=b;m++){m===a?g.moveTo(X(m),Y(PRICE[m-1])):g.lineTo(X(m),Y(PRICE[m-1]))}g.stroke();
  [1,6,12,18,24].forEach(m=>txt(String(m),X(m),P.y+P.h+12,11,'center',600));
  const ty=A.H-36,hx=m=>X(m);g.strokeStyle=RULE;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(X(1),ty);g.lineTo(X(24),ty);g.stroke();g.strokeStyle=PICK;g.beginPath();g.moveTo(hx(a),ty);g.lineTo(hx(b),ty);g.stroke();
  [[a,'wa'],[b,'wb']].forEach(([m,key])=>{g.fillStyle=PICK;g.beginPath();g.arc(hx(m),ty,13,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();spots.push({x:hx(m)-22,y:ty-22,w:44,h:44,knob:key,X})});
  txt(`months ${a} to ${b}: ${pct(PRICE[b-1]/PRICE[a-1]-1)}`,X(1),ty-24,A.narrow?13:14,'left',800)},
 average(y){const g=A.ctx,P=frameRect(y,90),pay=[...PAY.slice(0,9),S.boss],X=v=>P.x+v/300*P.w,base=P.y+P.h*.7;
  g.strokeStyle=ink();g.lineWidth=1.6;g.beginPath();g.moveTo(P.x,base);g.lineTo(P.x+P.w,base);g.stroke();[0,100,200,300].forEach(v=>txt(`\u00a3${v}k`,X(v),base+16,11,'center',600));
  const cnt={};pay.slice(0,9).forEach(v=>{const key=Math.round(X(v)/14),n=cnt[key]=(cnt[key]||0)+1;g.fillStyle='#0d9488';g.beginPath();g.arc(key*14,base-10-(n-1)*15,7,0,7);g.fill()});
  g.fillStyle='#7c3aed';g.beginPath();g.arc(X(S.boss),base-10,11,0,7);g.fill();txt('boss',X(S.boss),base-32,12,'center',800);spots.push({x:X(S.boss)-24,y:base-36,w:48,h:48,knob:'boss',X0:P.x,W:P.w});
  const mn=M.mean(pay),md=M.median(pay);[[mn,'mean','#dc2626',P.y+12],[md,'median','#15803d',P.y+34]].forEach(([v,n,col,ly])=>{g.strokeStyle=col;g.lineWidth=2.5;g.setLineDash([6,4]);g.beginPath();g.moveTo(X(v),ly+8);g.lineTo(X(v),base);g.stroke();g.setLineDash([]);
   txt(`${n} \u00a3${v.toFixed(1)}k`,P.x+P.w,ly,A.narrow?12:13,'right',800,dk()?(n==='mean'?'#fca5a5':'#86efac'):col)});
  const ch=[['mean','The mean'],['median','The median']],bw=(A.W-30)/2;ch.forEach(([k,t],i)=>{const r={x:10+i*(bw+10),y:A.H-56,w:bw,h:46};box(r,S.avg&&k==='median'?'good':S.oops===k?'bad':'');txt(`${t} is typical`,r.x+r.w/2,r.y+r.h/2,A.narrow?12:16,'center',800);spots.push({...r,tap:()=>pickAvg(k)})})}};
const GOAL={axis:()=>S.base===0,gaps:()=>S.fixed.length===2,area:()=>Math.abs(S.k*S.k-2)<.12,window:()=>!!S.all,average:()=>!!S.avg};
const HEAD={axis:'Advert: "Brand B users are far happier!" Is the gap as big as it looks?',gaps:'Advert: "Growth has slowed right down since 2020!" Check the years.',area:'Advert: "Sales doubled!" Make the picture honest.',window:'Advert: "Prices crashed 30%!" Which months did it use?',average:'Advert: "Average pay here is \u00a345 900!" Is that typical?'};
function paint(){const g=A.ctx,k=KIND[A.step];spots=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: spot the trick',1);['axis','scale','window','average'].forEach((t,i)=>{const r={x:10+i*(A.W-20)/4,y:y+10,w:(A.W-20)/4-8,h:Math.min(110,A.H-y-30)};box(r,'');txt(t,r.x+r.w/2,r.y+r.h/2,A.narrow?12:15,'center',800)});return}
 const won=GOAL[k]();SCENE[k](top(won?DONE[A.step]:HEAD[k],won));A.fx.draw(g)}
/* ---------- pointer: drag a knob, a window handle or the boss's dot; tap a gap or an answer ---------- */
function grab(p){const s=[...spots].reverse().find(r=>within(p,r));if(!s)return false;if(s.knob){drag=s;pull(p);return true}if(s.tap)s.tap();return false}
function pull(p){if(!drag)return;const k=drag.knob;
 if(k==='base'||k==='k'){const v=drag.lo+clamp((p.x-drag.x0)/(drag.x1-drag.x0),0,1)*(drag.hi-drag.lo);k==='base'?setBase(v):setK(v)}
 if(k==='wa'||k==='wb'){const P=frameRect(0,0),m=1+clamp((p.x-P.x)/P.w,0,1)*23;k==='wa'?setWin(Math.min(m,S.win[1]-1),S.win[1]):setWin(S.win[0],Math.max(m,S.win[0]+1))}
 if(k==='boss')setBoss(clamp((p.x-drag.X0)/drag.W,0,1)*300)}
function drop(){drag=null}
/* ---------- buttons for every action ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=KIND[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='axis'){add('Axis start \u221210',()=>setBase(S.base-10));add('Axis start +10',()=>setBase(S.base+10));add('Start the axis at 0',()=>setBase(0))}
 if(k==='gaps')YEARS.slice(1).forEach((yr,i)=>{if(!S.fixed.includes(i))add(`Gap ${YEARS[i]} to ${yr}`,()=>fixGap(i))});
 if(k==='area'){add('Scale factor \u22120.1',()=>setK(S.k-.1));add('Scale factor +0.1',()=>setK(S.k+.1));add('Scale factor \u221a2 (1.41)',()=>setK(1.41))}
 if(k==='window'){add('Show months 13 to 17',()=>setWin(13,17));add('Show all 24 months',()=>setWin(1,24));add('Start one month later',()=>setWin(S.win[0]+1,S.win[1]));add('End one month earlier',()=>setWin(S.win[0],S.win[1]-1))}
 if(k==='average'){add('Boss pay \u221250k',()=>setBoss(S.boss-50));add('Boss pay +50k',()=>setBoss(S.boss+50));add('The mean is typical',()=>pickAvg('mean'));add('The median is typical',()=>pickAvg('median'))}}
/* ---------- challenge ---------- */
function ask(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(round+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:trickNote(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function wipe(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{base:90,fixed:[],k:2,win:[1,24],fall:false,all:false,boss:250,moved:false,avg:false,oops:null,msg:null,bad:false,check:()=>{}})}
function open(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Where does the axis start?',p:INTRO[0],predict:{q:'The axis starts at 90, and bar B looks 3 times as tall as bar A. How much bigger is B\u2019s value really?',opts:['About 3 times','About 4% bigger'],ans:1},task:'Move the axis start down to 0',
 show:()=>play(0,[()=>setBase(60),()=>setBase(30),()=>setBase(0)],600),go:()=>open(0)},
{h:'Unequal intervals',p:INTRO[1],predict:{q:'The line is steep before 2020 and flat after it. Did growth really slow down?',opts:['Yes, it slowed down a lot','No, it grew at the same rate'],ans:1},task:'Fix both gaps that are not 1 year',
 show:()=>play(1,[()=>fixGap(3),()=>fixGap(0),()=>fixGap(1)],700),go:()=>open(1)},
{h:'Pictures that grow',p:INTRO[2],predict:{q:'Sales doubled, so the bike is drawn twice as tall and twice as wide. How many times bigger does it look?',opts:['2 times','4 times'],ans:1},task:'Make the picture\u2019s area exactly double',
 show:()=>play(2,[()=>setK(1.7),()=>setK(1.5),()=>setK(1.41)],600),go:()=>open(2)},
{h:'Cherry-picking',p:INTRO[3],task:'Find the advert\u2019s months, then show all 24',
 show:()=>play(3,[()=>setWin(10,20),()=>setWin(13,17),()=>setWin(1,24)],700),go:()=>open(3)},
{h:'Which average?',p:INTRO[4],predict:{q:'One boss earns \u00a3250k and nine people earn about \u00a323k. Which average describes a typical worker better?',opts:['The mean','The median'],ans:1},task:'Drag the boss\u2019s pay, then pick the fairer average',
 show:()=>play(4,[()=>setBoss(150),()=>setBoss(250),()=>pickAvg('mean'),()=>pickAvg('median')],650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.25,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Misleading graphs lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:grab,move:pull,up:drop});controls()}}).start()})})();
