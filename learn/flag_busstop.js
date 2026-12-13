/* Flagship – Short division: the bus stop method (Mathematics, Multiplication & Division, ages 9-10).
   Place value counters sit in columns above a bus stop. The learner shares one column at a time between the groups,
   biggest place first, and drags whatever is left over into the next column, where it turns into ten times as many
   smaller counters (the small carried digit). Five scenes: no exchange (639 ÷ 3), one exchange (856 ÷ 4), a zero in
   the answer (618 ÷ 6), a first digit smaller than the divisor (2457 ÷ 6 = 409 r 3) and a remainder in context with
   a multiply-back check (125 sweets in bags of 8). Every tap and drag has a button twin and every result is spoken.
   Data and sources: busstop_art.js. */
(()=>{const {HUE,FONT,PLACE,SCENES,HEAD,TELL,WON,QS}=DVKIT;
VIS.reg('flagbusstop',c=>{
let A,ctl,quiz,qn=-1,round=0,hold=null,zones=[];const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const scene=()=>SCENES[Math.min(A.step,4)],places=()=>PLACE.slice(4-S.n),nm=(i,k)=>{const w=places()[i][1];return k===1?w.replace(/s$/,''):w};
const curCol=()=>{const i=S.shared.indexOf(false);return i<0?S.n:i};
const waiting=()=>S.shared.findIndex((s,j)=>s&&S.left[j]>0&&j<S.n-1&&!S.moved[j]);
const allShared=()=>S.shared.every(Boolean),finished=()=>allShared()&&(!scene().check||S.checked);
/* tell the learner what happened: note on canvas, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* share column i between the groups */
function share(i){const d=scene().d,cur=curCol();
 if(allShared())return tell(scene().check&&!S.checked?'Every column is shared. Press Check to multiply back.':'Every column is shared already.');
 if(i!==cur){let m=`Share the ${nm(cur)} next. Short division goes from left to right, one place at a time.`;
  if(i===S.n-1&&cur===0)m=`Not the ones first. Short division starts with the biggest place, the ${nm(0)}, on the left.`;
  else if(i<cur)m=`The ${nm(i)} are shared already. Now share the ${nm(cur)}.`;
  return tell(m,true)}
 const w=waiting();if(w>=0){const m=`First swap the ${S.left[w]} left-over ${nm(w,S.left[w])} for ${S.left[w]*10} ${nm(w+1)}: drag them into the next column, or press the Swap button.`;return tell(m,true)}
 const have=S.have[i],q=Math.floor(have/d),left=have%d;S.q[i]=q;S.left[i]=left;S.shared[i]=true;S.pop=i;
 A.fx.add(10,k=>({x:A.W*(.2+.6*Math.random()),y:A.H*.72,vx:(Math.random()-.5)*120,vy:-90*Math.random(),g:260,life:.6,r:2.5,col:hue(places()[i][0]),drag:.4}));A.kick();
 let t;if(q===0&&S.q.slice(0,i).every(v=>!v))t=`${have} ${nm(i,have)} cannot be shared between ${d}: each group would get none. Write nothing yet, and swap them for ${nm(i+1)}.`;
 else if(q===0)t=`${have} ${nm(i,have)} cannot be shared between ${d}, so write 0 in the ${nm(i)} place. Then swap ${have===1?'it':'them'} for ${nm(i+1)}.`;
 else t=`${have} ${nm(i,have)} ÷ ${d} = ${q} ${nm(i,q)} each. Write ${q} above the ${nm(i)} digit.`;
 if(left&&i<S.n-1&&q)t+=` ${left} ${nm(i,left)} left over.`;
 if(i===S.n-1)t+=left?` ${left} left over is the remainder: it is smaller than ${d}, so no group can get another one.`:' Nothing is left over.';
 tell(t)}
/* swap what is left in column i for ten times as many of the next place */
function swap(i){
 if(!S.shared[i])return tell(`Share the ${nm(i)} first. Then swap whatever is left over.`,true);
 if(i===S.n-1)return tell('There is no smaller place than ones. What is left here is the remainder.',true);
 if(!S.left[i]||S.moved[i])return tell(`Nothing is left over in the ${nm(i)} to swap.`,true);
 const k=S.left[i];S.have[i+1]+=k*10;S.carry[i+1]=k;S.moved[i]=true;S.left[i]=0;
 tell(`${k} ${nm(i,k)} swapped for ${k*10} ${nm(i+1)}. Now there are ${S.have[i+1]} ${nm(i+1)} to share: write the small ${k} before the ${S.dig[i+1]}.`)}
function check(){if(!allShared())return tell('Share every column first, then check.',true);
 const {a,d}=scene(),q=Math.floor(a/d),r=a%d;S.checked=true;tell(`Check: ${q} × ${d} = ${q*d}, and ${q*d} + ${r} = ${a} ✓ The answer and remainder are right.`)}
/* ---------- drawing ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||10);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px,wt){const k=X(),rows=[];k.font=`${wt||700} ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function banner(){const px=A.narrow?15:17,i=Math.min(A.step,4),won=A.step<5&&finished(),t=A.step===5?'Challenge: share left to right, swap what is left, and check by multiplying.':won?WON[i]:HEAD[i],rows=wrap(t,A.W-36,px,800),h=rows.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);rows.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+12;
 if(S.note&&!won&&A.step<5){wrap(S.note,A.W-24,px-2).slice(0,4).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'));y+=px+3});y+=2}return y}
/* the longest label that fits the width */
function fitLabel(opts,w,px){X().font=`800 ${px}${FONT}`;return opts.find(t=>X().measureText(t).width<=w)||opts[opts.length-1]}
/* counters left in a column, packed into the biggest grid that fits */
function counters(r,n,col){if(!n)return;let best=0,per=1;for(let k=1;k<=n;k++){const rows=Math.ceil(n/k),cell=Math.min((r.w-8)/k,(r.h-6)/rows);if(cell>best){best=cell;per=k}}
 const rad=Math.max(2.5,Math.min(11,best*.4)),k=X();for(let j=0;j<n;j++){const cx=r.x+4+best*(j%per+.5)+((r.w-8)-best*per)/2,cy=r.y+3+best*(Math.floor(j/per)+.5);
  k.beginPath();k.arc(cx,cy,rad,0,7);k.fillStyle=col;k.fill();k.strokeStyle=hue('card');k.lineWidth=1;k.stroke()}}
function board(y,h){const n=S.n,gap=6,w=(A.W-20-gap*(n-1))/n,cur=curCol(),wt=waiting();
 places().forEach(([key,name,val],i)=>{const r={x:10+i*(w+gap),y,w,h},lit=hold&&hold.over===i,live=i===cur&&wt<0&&A.step<5,src=i===wt;
  box(r,hue('card'),lit?hue('cur'):live||src?hue('cur'):hue('edge'),lit||live||src?3:1.5,10);
  txt(fitLabel([`${name} (${val})`,name,`${val}s`],w-6,A.narrow?12:13),r.x+w/2,r.y+12,A.narrow?12:13,hue(key),'center',800);
  const n0=S.shared[i]?S.left[i]:S.have[i];counters({x:r.x,y:r.y+22,w,h:h-40},n0,hue(key));
  txt(S.shared[i]?(S.left[i]?`${S.left[i]} left over`:'shared ✓'):`${S.have[i]} to share`,r.x+w/2,r.y+h-10,12,S.shared[i]&&!S.left[i]?hue('ok'):hue('dim'),'center',700);
  zones.push({...r,col:i})});
 if(wt>=0&&!hold){const a=zones[wt],b=zones[wt+1],k=X(),yy=y+h/2;k.strokeStyle=hue('cur');k.lineWidth=3;k.beginPath();k.moveTo(a.x+a.w-8,yy);k.lineTo(b.x+12,yy);k.stroke();
  k.beginPath();k.moveTo(b.x+12,yy);k.lineTo(b.x+4,yy-6);k.lineTo(b.x+4,yy+6);k.closePath();k.fillStyle=hue('cur');k.fill();txt('drag',(a.x+a.w+b.x)/2,yy-12,12,hue('cur'),'center',800)}
 if(hold&&hold.x!=null){const k=X();k.beginPath();k.arc(hold.x,hold.y,12,0,7);k.fillStyle=hue(places()[hold.from][0]);k.fill();k.strokeStyle=hue('cur');k.lineWidth=3;k.stroke()}}
function busStop(y,h){const {d}=scene(),n=S.n,px=A.narrow?24:28,sw=px*1.15,wide=sw*(n+1.6),x0=(A.W-wide)/2+sw*1.2,base=y+h*.68,k=X();
 txt(String(d),x0-sw*.75,base,px,hue('ink'),'center',800);k.strokeStyle=hue('ink');k.lineWidth=2.5;k.beginPath();k.moveTo(x0-sw*.3,base+px*.62);k.quadraticCurveTo(x0-sw*.05,base,x0-sw*.3,base-px*.62);k.lineTo(x0+sw*(n+.1),base-px*.62);k.stroke();
 S.dig.forEach((g,i)=>{const cx=x0+sw*(i+.5),key=places()[i][0];txt(String(g),cx,base,px,hue(key),'center',800);
  if(S.carry[i])txt(String(S.carry[i]),cx-px*.42,base-px*.36,Math.round(px*.5),hue('cur'),'center',800);
  const lead=S.q.slice(0,i+1).every(v=>!v);if(S.shared[i]&&!(lead&&S.q[i]===0))txt(String(S.q[i]),cx,base-px*1.25,px,hue(key),'center',800)});
 if(allShared()&&S.left[n-1])txt(`r ${S.left[n-1]}`,x0+sw*(n+.25),base-px*1.25,Math.round(px*.8),hue('cur'),'left',800)}
function plates(y,h){const {d,a}=scene(),cols=Math.min(d,4),rows=Math.ceil(d/cols),gap=6,w=(A.W-20-gap*(cols-1))/cols,ph=Math.min(70,(h-gap*(rows-1))/rows);
 let each=0;places().forEach(([,, v],i)=>{if(S.shared[i])each+=S.q[i]*+v});const label=scene().check?'bag':'group';
 for(let g=0;g<d;g++){const r={x:10+(g%cols)*(w+gap),y:y+Math.floor(g/cols)*(ph+gap),w,h:ph};box(r,hue('plate'),hue('edge'),1.2,12);
  txt(fitLabel([`${label} ${g+1}: ${each}`,`${g+1}: ${each}`,String(each)],w-12,12),r.x+6,r.y+11,12,hue('ink'),'left',800);let yy=r.y+26;const k=X();
  places().forEach(([key],i)=>{const q=S.shared[i]?S.q[i]:0;if(!q)return;const dr=Math.min(3.4,(w-16)/(q*2.6));for(let j=0;j<q;j++){k.beginPath();k.arc(r.x+10+j*dr*2.6,yy,dr,0,7);k.fillStyle=hue(key);k.fill()}yy+=dr*2.6+2})}
 if(a%d&&allShared())txt(`${a%d} left over`,A.W-12,y+rows*(ph+gap)+8,12,hue('cur'),'right',800)}
function draw(){zones=[];X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner();
 if(A.step===5){const rows=['1  Share the biggest place first.','2  Swap what is left for ten of the next place.','3  Write 0 if a place cannot be shared.','4  Remainder smaller than the divisor.','5  Check: answer × divisor + remainder.'];
  let yy=y+20;const px=A.narrow?14:16;rows.forEach((t,i)=>{wrap(t,A.W-40,px,800).forEach(r=>{txt(r,20,yy,px,hue(['th','h','t','o','cur'][i]),'left',800);yy+=px+6});yy+=8});
  const ex=[['618 ÷ 6','103','1 ten cannot be shared: write 0'],['856 ÷ 4','214','swap 1 ten for 10 ones'],['125 ÷ 8','15 r 5','15 × 8 + 5 = 125']];
  ex.forEach(([q,a,why],i)=>{const r={x:14,y:yy+8+i*58,w:A.W-28,h:50};if(r.y+r.h>A.H-6)return;box(r,hue('card'),hue('edge'),1.5,10);txt(`${q} = ${a}`,r.x+12,r.y+17,px+2,hue('ink'),'left',800);txt(why,r.x+12,r.y+37,13,hue('dim'),'left',700)});return}
 const room=A.H-y-8,bh=room*.36,sh=room*.24;board(y,bh);busStop(y+bh,sh);plates(y+bh+sh+4,room-bh-sh-6);A.fx.draw(X())}
/* ---------- pointer: tap a column to share it; drag a left-over column into the next one to swap ---------- */
function down(p){const z=zones.find(q=>inside(p,q));if(!z||A.step>4)return false;const i=z.col;
 if(S.shared[i]&&S.left[i]>0&&i<S.n-1&&!S.moved[i]){hold={from:i,x:null,y:null,over:null};return true}
 share(i);return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;const z=zones.find(q=>inside(p,q));hold.over=z?z.col:null;A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;const z=p&&zones.find(q=>inside(p,q));
 if(h.x==null||(z&&z.col===h.from+1))return swap(h.from);
 tell(z&&z.col!==h.from?`Swap into the very next column, the ${nm(h.from+1)}: one place down is worth ten times less.`:'Drop the left-over counters on the next column to swap them.',!!(z&&z.col!==h.from))}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 const w=waiting(),cur=curCol();if(w>=0)add(`Swap ${S.left[w]} ${nm(w,S.left[w])} for ${S.left[w]*10} ${nm(w+1)}`,()=>swap(w));
 else if(cur<S.n)add(`Share the ${nm(cur)}`,()=>share(cur));
 if(scene().check&&allShared()&&!S.checked)add('Check by multiplying',check);
 add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Share one place at a time from the left, swap what is left, and check by multiplying back.';
 if(tag==='zero')m='The 0 went missing. 2 tens cannot be shared between 7, so write 0 in the tens place: 103, not 13.';
 if(tag==='place')m='The 0 is in the wrong place. 7 hundreds ÷ 7 = 1, 2 tens ÷ 7 = 0 (swap them), 21 ones ÷ 7 = 3: 103.';
 if(tag==='carry')m='The 1 left-over ten was not swapped. Swap it for 10 ones: 16 ones ÷ 4 = 4, so 96 ÷ 4 = 24.';
 if(tag==='stop')m='You stopped after the tens. Swap the left-over ten for ones and share the ones too.';
 if(tag==='big')m='A remainder must be smaller than the divisor. 7 is more than 6, so one more 6 fits: 61 ÷ 6 = 10 r 1.';
 if(tag==='order')m='The remainder goes after the answer, as r 1. The real slip is that 7 is bigger than 6.';
 if(tag==='down')m='18 minibuses leave 6 children behind. Everyone must go, so round up to 19.';
 if(tag==='raw')m='You cannot order 18 r 6 minibuses. Decide what the remainder means: 6 children still need a seat, so 19.';
 if(tag==='wrongop')m='Multiply the answer, not the starting number: 822 × 6 should give back 4932.';
 if(tag==='add')m='Division is undone by multiplying, not adding: 822 × 6 = 4932.';
 if(tag==='digits')m='3 thousands cannot be shared between 7, so they become 35 hundreds. The answer starts in the hundreds: 504.';
 if(tag==='dropzero')m='The 0 still counts as a digit. 3528 ÷ 7 = 504, which has 3 digits.';
 if(tag==='right')m='Short division starts on the left, with the biggest place: the 8 hundreds.';
 if(tag==='mid')m='Start with the biggest place on the left, the 8 hundreds, not the tens.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(i){round++;hold=null;for(const k in S)delete S[k];const sc=SCENES[i],dig=String(sc.a).split('').map(Number),n=dig.length;
 Object.assign(S,{n,dig,have:dig.slice(),q:Array(n).fill(null),left:Array(n).fill(0),carry:Array(n).fill(0),shared:Array(n).fill(false),moved:Array(n).fill(false),checked:false,note:null,bad:false,test:()=>{}})}
function begin(i){reset(i);c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function auto(i){STEPS[i].go();const r=round,n=S.n,acts=[];for(let j=0;j<n;j++){acts.push(()=>share(j));if(j<n-1)acts.push(()=>{if(S.left[j]>0&&!S.moved[j])swap(j)})}
 if(SCENES[i].check)acts.push(check);acts.forEach((f,k)=>setTimeout(()=>{if(r===round)f()},(k+1)*380))}
const STEPS=[
{h:'Share the biggest place first',p:'Short division shares a number one place at a time. The bus stop holds the number you are dividing.',
 predict:{q:'639 ÷ 3. Which place do you share first?',opts:['The ones, like when you add','The hundreds, the biggest place on the left'],ans:1},
 task:'Share all three columns',show:()=>auto(0),go:()=>begin(0)},
{h:'Swap what is left over',p:'Sometimes a column does not share out exactly. The left-over counters are not wasted.',
 predict:{q:'856 ÷ 4: 5 tens shared between 4 leaves 1 ten. What happens to it?',opts:['It is the remainder, so write r 1 at the end','Swap it for 10 ones and share them too'],ans:1},
 task:'Share every column and swap the left-over ten',show:()=>auto(1),go:()=>begin(1)},
{h:'A zero in the answer',p:'What if a column has fewer counters than there are groups?',
 predict:{q:'What is 618 ÷ 6?',opts:['13','103'],ans:1},
 task:'Share every column',show:()=>auto(2),go:()=>begin(2)},
{h:'When the first digit is too small',p:'A 4-digit number divided by a 1-digit number does not always give a 4-digit answer.',
 predict:{q:'How many digits will the answer to 2457 ÷ 6 have?',opts:['4, one for each digit','3, because 2 thousands cannot be shared between 6'],ans:1},
 task:'Share every column',show:()=>auto(3),go:()=>begin(3)},
{h:'Remainders and checking',p:'125 sweets are packed into bags of 8. Each bag is one group.',
 predict:{q:'125 ÷ 8 = 15 r 5. What does the r 5 mean here?',opts:['5 more full bags','5 sweets left over, not enough for a bag'],ans:1},
 task:'Share every column, then check',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset(4);ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.78,tall:1.55,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Short division buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset(0);
  A.gest({down,move,up});buttons()}}).start()})})();
