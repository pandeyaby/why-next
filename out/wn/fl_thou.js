/* Flagship – 1,000 more or less (Mathematics, number and place value, ages 8-9; NC England Year 4 'find 1000 more or
   less than a given number'). Five digit wheels (ten thousands to ones) work like a counter: the learner turns the
   thousands wheel to find 1,000 more and less than 4,562, keeps the zeros in 6,048 and 1,307, rolls 9,350 past 9 thousands
   into 10,350, breaks a ten thousand to find 10,200 − 1,000 = 9,200, and finds the thousands digit in 23,416 (not the
   first digit). Not flagtenmore (base-ten blocks, 10 or 100 more or less) or flag10k (a 0-10,000 number line).
   Data and drawings: thou_art.js. */
(()=>{const K=THO;
/* challenge replies: each names the slip */
function slip(tag){let m='Find the thousands digit, then change it by 1.';
 if(tag==='hund')m='That changes the hundreds digit, so it is only 100 more or less. 1,000 more or less changes the thousands digit.';
 if(tag==='tenk')m='That is 10,000 more: the ten thousands digit changed. Only the thousands digit should change.';
 if(tag==='first')m='The first digit of 42,318 is ten thousands. The thousands digit is the 2, so 1,000 more is 43,318.';
 if(tag==='dir')m='That goes the wrong way. Less means the thousands digit goes down by 1.';
 if(tag==='wrap')m='9 thousands and 1 more make 10 thousands, which is 1 ten thousand and 0 thousands: 10,604, not 1,604.';
 if(tag==='drop')m='Do not just drop the 1. Break 1 ten thousand into 10 thousands, then take 1 away: 9 thousands, so 9,050.';
 if(tag==='ones')m='That takes away 1, not 1,000. Change the thousands digit.';
 if(tag==='place')m='Keep the zeros: they hold the hundreds and tens places. 5,009 has 5 thousands, so 1,000 less is 4,009.';
 if(tag==='inverse')m='Which number has 1,000 added to make 4,560? Go back 1,000: the thousands digit goes down by 1.';return m}
VIS.reg('flagthou',c=>{
let A,pad,quiz,qi=-1,run=0,grab=null,G={};const S={};
const MODE=['basic','zeros','past9','borrow','big','quiz'];
const inR=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const dig=(v,i)=>Math.floor(v/K.PL[i])%10;
function note(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' The wheels show '+K.fmt(S.v)+'.');keys();A.redraw();S.check()}
const goal=()=>{const T=K.TASKS[A.step][S.g];return T?T.s+1000*T.d:null};
const ask=()=>{const T=K.TASKS[A.step][S.g];return T?`Find 1,000 ${T.d>0?'more':'less'} than ${K.fmt(T.s)}.`:''};
function load(gi){const T=K.TASKS[A.step][gi];S.g=gi;S.v=S.from=T.s;S.t=1;S.last=0}
/* turn wheel i one notch: +1 or -1 of its place value, regrouping like a counter */
function turn(i,dir){if(S.won)return;const P=K.PL[i],nv=S.v+dir*P,T=K.TASKS[A.step][S.g];
 if(nv>99999)return note('The counter only goes up to 99,999.',true);
 if(nv<0)return note(`There are not enough to take ${K.fmt(P)} away from ${K.fmt(S.v)}.`,true);
 S.from=S.v;S.v=nv;S.t=0;S.last=dir*P;A.sound.tick();const e=run;A.tween(S,{t:1},320,'out',()=>{if(e===run)A.redraw()});
 const diff=nv-T.s,want=1000*T.d;
 if(nv===goal()){S.g++;if(S.g<K.TASKS[A.step].length){const m=`Yes: ${K.fmt(T.s)} ${T.d>0?'+':'−'} 1,000 = ${K.fmt(nv)}. `;load(S.g);S.from=S.v;return note(m+ask(),false)}
  S.won=1;A.sound.pop();return note(`Yes: ${K.fmt(T.s)} ${T.d>0?'+':'−'} 1,000 = ${K.fmt(nv)}.`,false)}
 if(i!==1){A.sound.miss();return note(i===0?`That was the ten thousands wheel: ${dir>0?'+':'−'}10,000. The thousands wheel is next to it, on the right.`:`That was the ${K.PN[i].toLowerCase()} wheel: ${dir>0?'+':'−'}${K.fmt(P)}, not 1,000. Turn it back, then use the thousands wheel.`,true)}
 if(diff%1000!==0)return note('Another wheel has moved too. Tap Start again, then turn only the thousands wheel.',true);
 if(Math.sign(diff)!==Math.sign(want)&&diff!==0)return note(`That is ${K.fmt(Math.abs(diff))} ${diff>0?'more':'less'}. You need 1,000 ${T.d>0?'more':'less'}.`,true);
 if(Math.abs(diff)>1000)return note(`That is ${K.fmt(Math.abs(diff))} ${diff>0?'more':'less'}: one notch too far. Turn it back one.`,true);
 note(`Now ${K.fmt(nv)}. ${ask()}`,false)}
function restart(){if(S.won)return;const T=K.TASKS[A.step][S.g];S.from=S.v;S.v=T.s;S.t=0;A.tween(S,{t:1},320,'out');note(`Back to ${K.fmt(T.s)}. ${ask()}`,false)}
/* ---- drawing ---- */
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];G={};
 if(m==='quiz'){const y=K.head(g,A.W,A.narrow,dk,'Challenge: 1,000 more or less',1),Q=K.QS[Math.max(0,qi)%K.QS.length],f=`800 ${A.narrow?22:26}${K.F}`,L=K.words(g,Q.q,A.W-40,f);
  g.font=f;g.fillStyle=dk?K.PALE:K.INK;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,A.W/2,(y+A.H)/2+(i-(L.length-1)/2)*30));return}
 const y0=K.head(g,A.W,A.narrow,dk,S.won?K.DONE[A.step]:ask(),S.won,S.msg,S.bad);
 const gap=6,ww=Math.min(92,(A.W-16-4*gap)/5),x0=(A.W-(5*ww+4*gap))/2,ah=Math.max(44,ww*.6),wh=Math.min(ww*1.45,A.H*.24),yA=y0+4,yW=yA+ah+6,yB=yW+wh+6;G.up=[];G.dn=[];G.wh=[];
 const lead=String(S.v).length,show=A.step<2;
 for(let i=0;i<5;i++){const x=x0+i*(ww+gap),r={i,x,y:yW,w:ww,h:wh};G.wh.push(r);G.up.push({i,x,y:yA,w:ww,h:ah});G.dn.push({i,x,y:yB,w:ww,h:ah});
  const hot=grab&&grab.i===i;K.arrow(g,G.up[i],true,hot&&grab.dir>0,dk);K.arrow(g,G.dn[i],false,hot&&grab.dir<0,dk);
  g.save();K.rr(g,x,yW,ww,wh,12);g.fillStyle='#ffffff';g.fill();g.clip();
  const now=dig(S.v,i),was=dig(S.from,i),dh=wh*.62,cy=yW+wh/2,dir=Math.sign(S.v-S.from),moving=now!==was&&S.t<1,ghost=5-i>lead;
  const big=`900 ${Math.round(Math.min(ww*.8,wh*.55))}${K.F}`,sm=`700 ${Math.round(Math.min(ww*.42,wh*.28))}${K.F}`;g.textAlign='center';g.textBaseline='middle';
  const put=(d,yy,main)=>{g.font=main?big:sm;g.fillStyle=main?(ghost?'#94a3b8':K.INK):'#cbd5e1';g.fillText(String(d),x+ww/2,yy)};
  if(moving){const o=(1-S.t)*dh*dir;put(was,cy-dh*dir+o,true);put(now,cy+o,true)}
  else{put((now+9)%10,cy-dh,false);put((now+1)%10,cy+dh,false);put(now,cy,true)}
  g.restore();g.strokeStyle=i===1&&show?K.GOLD:(dk?'#94a3b8':K.RIM);g.lineWidth=i===1&&show?4:1.6;K.rr(g,x,yW,ww,wh,12);g.stroke();
  const f=`700 ${A.narrow?11:13}${K.F}`;g.font=f;g.fillStyle=dk?K.PALE:K.INK;g.textBaseline='top';(A.narrow?[K.PS[i]]:K.words(g,K.PN[i],ww,f)).forEach((t,k)=>g.fillText(t,x+ww/2,yB+ah+6+k*14))}
 const yN=yB+ah+(A.narrow?26:40);g.fillStyle=dk?K.PALE:K.INK;g.font=`900 ${A.narrow?30:38}${K.F}`;g.textAlign='center';g.textBaseline='top';g.fillText(K.fmt(S.v),A.W/2,yN);
 if(S.last){const ok=Math.abs(S.last)===1000,f=`800 ${A.narrow?15:18}${K.F}`;g.font=f;const t=(S.last>0?'+':'−')+K.fmt(Math.abs(S.last));g.fillStyle=ok?(dk?'#86efac':K.OK):(dk?'#fca5a5':K.NO);g.fillText(t,A.W/2,yN+(A.narrow?36:46))}
 A.fx.draw(g)}
/* ---- pointer: tap an arrow, or drag a wheel up or down ---- */
function down(p){if(MODE[A.step]==='quiz'||S.won)return false;
 const u=G.up.find(r=>inR(p,r));if(u){turn(u.i,1);return false}const d=G.dn.find(r=>inR(p,r));if(d){turn(d.i,-1);return false}
 const w=G.wh.find(r=>inR(p,r));if(w){grab={i:w.i,y0:p.y,dir:0};return true}return false}
function move(p){if(!grab)return;const dy=grab.y0-p.y;grab.dir=dy>18?1:dy<-18?-1:0;A.redraw()}
function up(){if(!grab)return;const g=grab;grab=null;if(g.dir)turn(g.i,g.dir);else A.redraw()}
/* ---- buttons ---- */
function keys(){if(!pad)return;pad.innerHTML='';if(MODE[A.step]==='quiz'||S.won)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 [1,2,0].forEach(i=>{b(`${K.PN[i]} up`,()=>turn(i,1));b(`${K.PN[i]} down`,()=>turn(i,-1))});b('Start again',restart)}
/* ---- challenge ---- */
function next(){qi++;const Q=K.QS[qi%K.QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,opts=all.slice(k).concat(all.slice(0,k));
 quiz.innerHTML='';const p=c.el('p',{},quiz,'');p.innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},quiz),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz,'');
 opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a}.`:'\u2717 '+slip(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=next;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{v:0,from:0,t:1,g:0,last:0,won:0,msg:null,bad:false,check:()=>{}})}
function begin(i){wipe();load(0);c.say(K.DESC[i]);A.cv.setAttribute('aria-label',K.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&S.won&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};keys();A.redraw()}
function play(i,moves){STEPS[i].go();const e=run;moves.forEach(([w,d],k)=>setTimeout(()=>{if(e===run)d==='r'?restart():turn(w,d)},400+k*650))}
const STEPS=[
{h:'Only one wheel moves',p:K.TXT[0],predict:{q:'What is 1,000 more than 4,562?',opts:['4,662','5,562','4,563'],ans:1},task:'Find 1,000 more, then 1,000 less',show:()=>play(0,[[2,1],[2,-1],[1,1],[1,-1]]),go:()=>begin(0)},
{h:'Zeros hold places',p:K.TXT[1],task:'Find 7,048, then 307',show:()=>play(1,[[1,1],[1,-1]]),go:()=>begin(1)},
{h:'Past 9 thousands',p:K.TXT[2],predict:{q:'What is 1,000 more than 9,350?',opts:['1,350','9,450','10,350'],ans:2},task:'Find 1,000 more than 9,350',show:()=>play(2,[[1,1]]),go:()=>begin(2)},
{h:'No thousands to take',p:K.TXT[3],predict:{q:'What is 1,000 less than 10,200?',opts:['10,100','9,200','11,200'],ans:1},task:'Find 1,000 less than 10,200',show:()=>play(3,[[1,-1]]),go:()=>begin(3)},
{h:'Five-digit numbers',p:K.TXT[4],task:'Find 1,000 more, then 1,000 less',show:()=>play(4,[[0,1],[0,-1],[1,1],[1,-1]]),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.12,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;keys()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Digit wheel buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});keys()}}).start()})})();
