/* Flagship – Standard form: A × 10ⁿ (Mathematics, Number Representation & Place Value, ages 12-14).
   A place value strip with a pink decimal point the learner drags from gap to gap. The digits stay in their
   columns; only the point moves, and the readout A × 10ⁿ keeps the value the same, so n is seen to count the
   places the point moved. Five scenes: write big numbers in standard form; sort cards into standard form or not;
   write small numbers (negative powers); turn standard form back into ordinary numbers; and order four numbers by
   comparing powers first. Every drag has a button twin and every result is read out. Data: stdform_art.js. */
(()=>{const {HUE,FONT,sup,dec,BIG,SMALL,BACK,CARDS,BINS,ORDER,HEAD,TELL,WON,QS}=SFKIT;
VIS.reg('flagstdform',c=>{
let A,ctl,quiz,qn=-1,run=0,hold=null,zones=[],strip=null;const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const SETS=[BIG,null,SMALL,BACK],cur=()=>(SETS[A.step]||[])[S.k],isStrip=()=>A.step===0||A.step===2||A.step===3;
/* columns of the strip for number [d, p]: one spare place each side so the point can overshoot */
const cols=([d,p])=>({hi:Math.max(p,0)+1,lo:Math.min(p-d.length+1,0)-1});
const aStr=()=>{const N=cur();return dec(N[0],N[1]-S.pt)},num=N=>dec(N[0],N[1]);
const goal=()=>A.step===3?0:cur()[1];
/* is the scene finished? */
function complete(){const i=A.step;if(isStrip())return S.k>=SETS[i].length;if(i===1)return S.card>=CARDS.length;if(i===4)return S.order.length===ORDER.length;return false}
/* say what happened: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- strip actions ---------- */
function setPt(v,quiet){const N=cur();if(!N)return;const {hi,lo}=cols(N),was=S.pt;S.pt=Math.max(lo,Math.min(hi,v));
 if(!quiet&&S.pt!==was){A.sound.tick();const t=`${aStr()} × 10${sup(S.pt)}`;c.say(t);A.cv.setAttribute('aria-label',`Point moved. The strip reads ${t}, still equal to ${num(N)}.`)}A.redraw()}
function zerosIn(N){const s=num(N).replace(/,/g,'');return N[1]>=0?(s.match(/0/g)||[]).length:s.split('.')[1].search(/[1-9]/)}
function check(){const N=cur();if(!N)return;const a=aStr(),av=parseFloat(a.replace(/,/g,'')),n=N[1];
 if(A.step===3){if(S.pt!==0)return tell(`Not yet: it still says × 10${sup(S.pt)}. Keep moving the point ${S.pt>0?'right':'left'} until the power is 0.`,true);
  S.k++;nextStart();return tell(`${dec(N[0],0)} × 10${sup(n)} = ${num(N)}. The point moved ${Math.abs(n)} place${Math.abs(n)===1?'':'s'} ${n>0?'right':'left'}${n>0&&N[0].length<=n?', and zeros fill the empty places':''}.${S.k<BACK.length?' Next one.':''}`)}
 if(av>=10)return tell(`${a} × 10${sup(S.pt)} does equal ${num(N)}, but ${a} is 10 or more. Move the point left.`,true);
 if(av<1)return tell(`${a} × 10${sup(S.pt)} does equal ${num(N)}, but ${a} is less than 1. Move the point right.`,true);
 const z=zerosIn(N),k=Math.abs(n),tip=z!==k?` It has ${z} zero${z===1?'':'s'}${n<0?' after the point':''}, so count the places moved, not the zeros.`:'';
 S.k++;nextStart();tell(`${num(N)} = ${a} × 10${sup(n)}. The point moved ${k} place${k===1?'':'s'} ${n>0?'left':'right'}, so n = ${n}.${tip}${S.k<SETS[A.step].length?' Next number.':''}`)}
/* ---------- sort and order actions ---------- */
function sortCard(b){const C=CARDS[S.card];if(!C)return;S.pick=null;
 if(b===C[1]){S.card++;S.sorted[b]++;return tell(`${BINS[b]}. ${C[2]}`)}
 tell(b===0?`Not standard form. ${C[2]}`:`It is standard form. ${C[2]}`,true)}
const val=O=>O[1]*Math.pow(10,O[2]);
function pickOrder(i){if(S.order.includes(i))return tell(`${ORDER[i][0]} is on the line already.`,true);
 const left=ORDER.map((_,j)=>j).filter(j=>!S.order.includes(j)),s=left.reduce((m,j)=>val(ORDER[j])<val(ORDER[m])?j:m,left[0]),O=ORDER[i],M=ORDER[s];
 if(i===s){S.order.push(i);return tell(`${O[0]} is the smallest left.${S.order.length<ORDER.length?' Next?':''}`)}
 if(O[2]>M[2]&&O[1]<M[1])return tell(`Compare the powers first. 10${sup(O[2])} is bigger than 10${sup(M[2])}, so ${O[0]} is bigger than ${M[0]}, even though ${O[1]} is less than ${M[1]}.`,true);
 if(O[2]<0&&M[2]<0)return tell(`${M[2]} is less than ${O[2]}, so 10${sup(M[2])} is smaller than 10${sup(O[2])}. ${M[0]} is smaller.`,true);
 tell(`${O[0]} is not the smallest left. Find the smallest power.`,true)}
/* ---------- drawing ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||10);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px,wt){const k=X(),out=[];k.font=`${wt||700} ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function banner(){const px=A.narrow?15:17,i=Math.min(A.step,4),won=A.step<5&&complete(),t=A.step===5?'Challenge: A × 10ⁿ with 1 ≤ A < 10.':won?WON[i]:HEAD[i],L=wrap(t,A.W-36,px,800),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(S.note&&!won&&A.step<5){wrap(S.note,A.W-24,px-2).slice(0,4).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'),'left',700);y+=px+3});y+=2}return y}
/* the place value strip: digits fixed in their columns, the pink point in one of the gaps */
function stripScene(y){const N=cur(),set=SETS[A.step];
 if(!N){let ly=y+14;txt(`All ${set.length} done ✓`,A.W/2,ly,17,hue('ok'),'center',800);ly+=30;
  set.forEach(M=>{const s=A.step===3?`${dec(M[0],0)} × 10${sup(M[1])} = ${num(M)}`:`${num(M)} = ${dec(M[0],0)} × 10${sup(M[1])}`;txt(s,A.W/2,ly,A.narrow?16:19,hue('ink'),'center',800);ly+=32});return}
 const [d,p]=N,{hi,lo}=cols(N),m=hi-lo+1,cw=Math.min(54,(A.W-24)/m),x0=(A.W-cw*m)/2,last=p-d.length+1;
 txt(`${A.step===3?'Write as an ordinary number':'Write in standard form'}: ${A.step===3?dec(d,0)+' × 10'+sup(p):num(N)}   (${S.k+1} of ${set.length})`,A.W/2,y+12,A.narrow?14:16,hue('dim'),'center',800);
 const ty=y+34,ch=Math.min(64,cw*1.25);
 for(let i=0;i<m;i++){const q=hi-i,x=x0+i*cw;txt(`10${sup(q)}`,x+cw/2,ty+8,A.narrow?11:12,hue('head'),'center',700);
  box({x:x+1,y:ty+18,w:cw-2,h:ch},hue('cell'),hue('edge'),1,6);
  const sig=q<=p&&q>=last,need=(q>=S.pt&&q<=Math.max(p,S.pt))||(q<S.pt&&q>=last);
  if(sig)txt(d[p-q],x+cw/2,ty+18+ch/2,Math.min(30,cw*.7),hue('ink'),'center',800);else if(need)txt('0',x+cw/2,ty+18+ch/2,Math.min(30,cw*.7),hue('zero'),'center',800)}
 const gx=x0+(hi-S.pt+1)*cw,py=ty+18+ch-8,k=X();strip={x:x0,y:ty,w:cw*m,h:ch+60,cw,hi,lo,x0};
 k.fillStyle=hue('point');k.beginPath();k.arc(hold?hold.x:gx,py,Math.max(6,cw*.16),0,7);k.fill();
 k.beginPath();const hx=hold?hold.x:gx;k.moveTo(hx,py+14);k.lineTo(hx-12,py+34);k.lineTo(hx+12,py+34);k.closePath();k.fill();
 const ry=ty+ch+70,a=aStr(),av=parseFloat(a.replace(/,/g,'')),okA=av>=1&&av<10;
 txt(`${a} × 10${sup(S.pt)}`,A.W/2,ry,A.narrow?24:30,hue('ink'),'center',800);
 txt(A.step===3?(S.pt===0?'Power 0: this is the ordinary number':`still × 10${sup(S.pt)}`):okA?'1 ≤ A < 10 ✓':av>=10?'A is 10 or more':'A is less than 1',A.W/2,ry+30,A.narrow?14:16,A.step===3?hue('dim'):okA?hue('ok'):hue('bad'),'center',800);
 const mv=S.pt-S.start;txt(mv?`Point moved ${Math.abs(mv)} place${Math.abs(mv)===1?'':'s'} ${mv>0?'left':'right'}`:'Point not moved yet',A.W/2,ry+56,A.narrow?13:14,hue('dim'),'center',700);
 zones.push({kind:'strip',...strip})}
function chip(r,label,line,lw){box(r,hue('card'),line,lw||2.5,12);txt(label,r.x+r.w/2,r.y+r.h/2,A.narrow?18:22,hue('ink'),'center',800)}
function sortScene(y){const C=CARDS[Math.min(S.card,CARDS.length-1)],done=S.card>=CARDS.length,bh=74,by=A.H-bh-10,gap=10,bw=(A.W-20-gap)/2;
 if(!done){const held=hold&&hold.x!=null,w=Math.min(A.W-60,300),h=70,r={x:held?hold.x-w/2:(A.W-w)/2,y:held?hold.y-h/2:y+30,w,h};
  txt(`Card ${S.card+1} of ${CARDS.length}`,A.W/2,y+12,13,hue('dim'),'center',700);chip(r,C[0],S.pick||held?hue('sel'):hue('edge'),S.pick||held?3.5:2);zones.push({kind:'card',...r});if(!held)txt('Is A at least 1 and less than 10?',A.W/2,(y+100+by)/2,A.narrow?15:17,hue('dim'),'center',700)}
 else{txt('All 6 sorted ✓',A.W/2,y+14,17,hue('ok'),'center',800);CARDS.forEach(([t,b],j)=>txt(`${b?'✗':'✓'} ${t}`,A.W/2,y+42+j*24,A.narrow?14:16,hue(b?'dim':'ink'),'center',700))}
 BINS.forEach((label,b)=>{const r={x:10+b*(bw+gap),y:by,w:bw,h:bh},lit=hold&&hold.over===b;box(r,hue('card'),lit||S.pick?hue('sel'):b?hue('bad'):hue('ok'),lit?3.5:2,12);
  txt(label,r.x+bw/2,r.y+bh/2-10,A.narrow?14:16,hue('ink'),'center',800);txt(`${S.sorted[b]} card${S.sorted[b]===1?'':'s'}`,r.x+bw/2,r.y+bh/2+13,12,hue('dim'),'center',700);zones.push({kind:'bin',key:b,...r})})}
function orderScene(y){const two=A.narrow,gap=10,cw=two?(A.W-30)/2:(A.W-50)/4,chh=58;
 ORDER.forEach((O,i)=>{if(S.order.includes(i))return;const r={x:10+(two?i%2:i)*(cw+gap),y:y+10+(two?Math.floor(i/2)*(chh+gap):0),w:cw,h:chh};chip(r,O[0],hue('sel'),2);zones.push({kind:'order',key:i,...r})});
 const ly=y+(two?2*(chh+gap):chh+gap)+40,lx=20,lw=A.W-40,k=X();k.strokeStyle=hue('edge');k.lineWidth=3;k.beginPath();k.moveTo(lx,ly);k.lineTo(lx+lw,ly);k.stroke();
 txt('smallest',lx,ly+18,12,hue('dim'),'left',700);txt('largest',lx+lw,ly+18,12,hue('dim'),'right',700);
 S.order.forEach((i,j)=>{const x=lx+lw*(j+.5)/4;k.fillStyle=hue('ok');k.beginPath();k.arc(x,ly,7,0,7);k.fill();txt(ORDER[i][0],x,ly-22-(j%2)*24,A.narrow?14:16,hue('ink'),'center',800)});
 if(complete())txt('Powers first: −5, −2, 3, 5',A.W/2,ly+48,A.narrow?14:16,hue('ok'),'center',800)}
function draw(){zones=[];strip=null;X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner();
 if(A.step===5){txt('A × 10ⁿ',A.W/2,y+(A.H-y)*.38,A.narrow?40:54,hue('ink'),'center',800);txt('1 ≤ A < 10, and n counts the places the point moves',A.W/2,y+(A.H-y)*.38+46,A.narrow?13:15,hue('dim'),'center',700);return}
 if(isStrip())stripScene(y);else if(A.step===1)sortScene(y);else orderScene(y);A.fx.draw(X())}
/* ---------- pointer: drag the point or the card, tap cards and boxes ---------- */
const ptAt=x=>strip.hi-Math.round((x-strip.x0)/strip.cw)+1;
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>inside(p,q));if(!z)return false;
 if(z.kind==='strip'){if(!cur())return false;hold={key:'pt',x:p.x};setPt(ptAt(p.x));return true}
 if(z.kind==='order'){pickOrder(z.key);return false}
 if(z.kind==='card'){hold={key:'card',x:null,y:null,over:null,x0:p.x,y0:p.y};return true}
 if(z.kind==='bin'){if(S.pick)sortCard(z.key);else tell('First tap the card, then tap a box.',true);return false}return false}
function move(p){if(!hold)return;if(hold.key==='pt'){hold.x=Math.max(strip.x0+strip.cw,Math.min(strip.x0+strip.w,p.x));setPt(ptAt(p.x));return}
 if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<8)return;hold.x=p.x;hold.y=p.y;const z=zones.find(q=>q.kind==='bin'&&inside(p,q));hold.over=z?z.key:null;A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;if(h.key==='pt'){const t=`The strip reads ${aStr()} × 10${sup(S.pt)}. Press Check when one digit, not 0, is in front of the point.`;S.note=null;c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();return}
 const z=h.x!=null&&zones.find(q=>q.kind==='bin'&&inside(p,q));if(z)return sortCard(z.key);
 if(h.x==null){S.pick=true;return tell('Card picked. Now tap a box.')}tell('Drop the card on one of the boxes.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(isStrip()&&cur()){add('◀ Point left',()=>setPt(S.pt+1));add('Point right ▶',()=>setPt(S.pt-1));add('Check',check)}
 if(A.step===1&&S.card<CARDS.length)BINS.forEach((label,b)=>add(`${CARDS[S.card][0]}: ${label.toLowerCase()}`,()=>sortCard(b)));
 if(A.step===4)ORDER.forEach((O,i)=>{if(!S.order.includes(i))add(`Next smallest: ${O[0]}`,()=>pickOrder(i))});
 add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Standard form is A × 10ⁿ with 1 ≤ A < 10; n counts the places the point moves.';
 if(tag==='notstd')m='Same value, but A must be at least 1 and less than 10. Move the point one more place and change n by one.';
 if(tag==='zeros')m='Do not count the zeros. Count the places the point moves: 4,700,000 → 4.7 is 6 places, so 10⁶.';
 if(tag==='zerosneg')m='0.0039 has 2 zeros after the point, but the point moves 3 places to reach 3.9, so the power is −3.';
 if(tag==='sign')m='A positive power makes a big number. 0.0039 is small, so the power is negative: 3.9 × 10⁻³.';
 if(tag==='negnum')m='A negative power makes a small number, not a negative one. 6 × 10⁻² = 6 ÷ 100 = 0.06.';
 if(tag==='offone')m='Move the point exactly as many places as the power, filling the gaps with zeros. Count the hops again.';
 if(tag==='under1')m='0.95 is less than 1, so it is not standard form. Move the point right one place: 9.5 × 10⁻⁴.';
 if(tag==='compareA')m='Compare the powers first. 10⁵ is ten times 10⁴, so 2 × 10⁵ = 200,000 beats 9 × 10⁴ = 90,000.';
 if(tag==='equal')m='They are not equal: work out both, or compare the powers first.';
 if(tag==='negpow')m='−6 is less than −4, so 10⁻⁶ is smaller: 0.000003 is smaller than 0.0003.';
 if(tag==='addzeros')m='Do not just add 5 zeros to 708. Move the point 5 places right from 7.08: 708,000.';
 if(tag==='digits')m='300,000,000 has 9 digits, but the point moves 8 places to reach 3, so it is 3 × 10⁸.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(i){run++;hold=null;for(const k in S)delete S[k];const N=(SETS[i]||[])[0],st=N?(i===3?N[1]:0):0;
 Object.assign(S,{k:0,pt:st,start:st,card:0,sorted:[0,0],pick:null,order:[],note:null,bad:false,test:()=>{}})}
function nextStart(){const N=cur();if(!N)return;const st=A.step===3?N[1]:0;S.pt=st;S.start=st}
function begin(i){reset(i);c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: play the right moves one at a time */
function auto(i){STEPS[i].go();const r=run,acts=[];
 if(isStrip())SETS[i].forEach(N=>{const from=i===3?N[1]:0,to=i===3?0:N[1],s=Math.sign(to-from);for(let v=from+s;s&&v!==to+s;v+=s){const w=v;acts.push(()=>setPt(w))}acts.push(check)});
 if(i===1)CARDS.forEach(C=>acts.push(()=>sortCard(C[1])));
 if(i===4)ORDER.map((_,j)=>j).sort((a,b)=>val(ORDER[a])-val(ORDER[b])).forEach(j=>acts.push(()=>pickOrder(j)));
 acts.forEach((f,k)=>setTimeout(()=>{if(r===run)f()},(k+1)*150))}
const STEPS=[
{h:'Big numbers',p:'Standard form writes a number as A × 10ⁿ, where A is at least 1 and less than 10. Moving the point left divides A by 10, so n goes up by 1 to keep the value the same.',
 predict:{q:'3,400,000 = 3.4 × 10 to the power of…',opts:['5, because it has 5 zeros','6, because the point moves 6 places'],ans:1},
 task:'Write all 3 big numbers in standard form',show:()=>auto(0),go:()=>begin(0)},
{h:'Is it standard form?',p:'34 × 10⁵ equals 3,400,000. But is it written in standard form?',
 predict:{q:'Is 34 × 10⁵ in standard form?',opts:['Yes, it equals 3,400,000','No, 34 is not less than 10'],ans:1},
 task:'Sort all 6 cards',show:()=>auto(1),go:()=>begin(1)},
{h:'Small numbers',p:'For a number less than 1, the point moves right to reach A, and n is negative.',
 predict:{q:'0.0052 = 5.2 × 10 to the power of…',opts:['−2, because there are 2 zeros after the point','−3, because the point moves 3 places'],ans:1},
 task:'Write all 3 small numbers in standard form',show:()=>auto(2),go:()=>begin(2)},
{h:'Back to ordinary numbers',p:'To undo standard form, move the point n places: right for a positive power, left for a negative one. Zeros fill the empty places.',
 predict:{q:'What is 2.5 × 10⁻³?',opts:['−2500','0.0025'],ans:1},
 task:'Turn all 3 into ordinary numbers',show:()=>auto(3),go:()=>begin(3)},
{h:'Order them',p:'To compare numbers in standard form, look at the powers first. Only if the powers match do you compare A.',
 task:'Put all 4 numbers in order, smallest first',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset(5);ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.25,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Standard form buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset(0);
  A.gest({down,move,up});buttons()}}).start()})})();
