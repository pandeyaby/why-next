/* Flagship – Counting things you cannot move: rows, circles and scattered (Maths, Counting & Cardinality, ages 4-5).
   Scenes: count a row of ducks from one end; count a ring of biscuits, star the first one and stop when the count
   comes back to it; tick scattered stars; tick fish in a pond, then say how many; check Bo the puppet's counts for a
   missed one or a twice one. Every canvas tap has a button twin, and every result is read out. Data: keeptrack_art.js. */
(()=>{const {TONE,FONT,STARS,FISH,ROW,RING,FISHN,FISHPICK,BO,BOOPT,HEAD,DONE,SAY,QS}=TRACKKIT;
VIS.reg('flagkeeptrack',c=>{c.fig.classList.add('young');
let A,keys,chal,qi=-1,run=0,areas=[];const st={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,near=(p,z)=>p&&Math.hypot(p.x-z.x,p.y-z.y)<=z.r+10;
const NAME=['duck','biscuit','star','fish'],TOTAL=[ROW,RING,STARS.length,FISHN];
/* every result: note on the canvas, live region, canvas label, fresh buttons, task check */
function note(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);keys&&pad();A.redraw();st.check()}
const counted=i=>st.seq.includes(i),full=()=>st.seq.length>=TOTAL[A.step];
/* row: the first duck must be an end one, then each count is the next duck along */
function rowTap(i){if(counted(i))return note('That duck has a number already. It is counted.',true);
 if(!st.seq.length){if(i!==0&&i!==ROW-1)return note('Start at one end of the row, so you know where you began.',true);st.seq.push(i);return note('1!')}
 const dir=st.seq[0]===0?1:-1,want=st.seq[st.seq.length-1]+dir;if(i!==want)return note('Go along to the next duck, so you do not miss one.',true);
 st.seq.push(i);note(full()?`${ROW}! The last number tells how many: ${ROW} ducks.`:`${st.seq.length}!`)}
/* ring: the first biscuit gets a star; stop when the count comes back to it */
function ringTap(i){if(st.stopped)return;
 if(!st.seq.length){st.start=i;st.seq.push(i);return note('1! This biscuit gets a star. It shows where you started.')}
 if(i===st.start)return full()?stopRing():note('That is the star, where you started. Count the biscuits with no number first.',true);
 if(counted(i))return note('That biscuit has a number already. It is counted.',true);
 const last=st.seq[st.seq.length-1];if(i!==(last+1)%RING&&i!==(last+RING-1)%RING)return note('Go round to the next biscuit, so you do not miss one.',true);
 st.seq.push(i);note(full()?`${RING}! The next one is the star. Stop there.`:`${st.seq.length}!`)}
function stopRing(){if(A.step!==1||st.stopped)return;if(!full())return note('Not yet. Some biscuits have no number.',true);st.stopped=true;note(`Back at the star. Stop! There are ${RING} biscuits.`)}
/* scatter (stars and fish): any order, but a ticked one is already counted */
function tickTap(i){const n=NAME[A.step];if(counted(i))return note(`That ${n} has a tick. It is counted already. Find one with no tick.`,true);
 st.seq.push(i);note(full()?`${st.seq.length}! Every ${n} has one tick.`+(A.step===3?' How many fish?':''):`${st.seq.length}!`)}
function pickFish(n){if(A.step!==3||st.ans===FISHN)return;if(!full())return note('Count every fish first. Some have no tick yet.',true);
 if(n!==FISHN)return note(`You said ${FISHN} last, so there are ${FISHN} fish, not ${n}.`,true);st.ans=n;note(`Yes, ${FISHN} fish. The last number you said is how many.`)}
function tapItem(i){const s=A.step;if(s===0)rowTap(i);else if(s===1)ringTap(i);else if(s===2||s===3)tickTap(i)}
/* the next thing a careful counter would touch (button twin of a canvas tap) */
function nextOne(){const s=A.step;if(full())return s===1?stopRing():note(`All counted: ${TOTAL[s]}.`);
 if(s===0)return rowTap(st.seq.length?st.seq[st.seq.length-1]+1:0);if(s===1)return ringTap(st.seq.length?(st.seq[st.seq.length-1]+1)%RING:0);
 for(let i=0;i<TOTAL[s];i++)if(!counted(i))return tickTap(i)}
/* puppet Bo: right, missed one, or counted one twice */
function judge(k){const Q=BO[st.bi];if(A.step!==4||!Q)return;if(k===Q.a){st.bi++;return note('Yes! '+Q.why+(st.bi<BO.length?` ${BO.length-st.bi} more.`:''))}note(boSlip(Q.a,k),true)}
function boSlip(a,k){let m='Look at Bo\'s numbers on each one.';
 if(a===1)m=k===0?'Look again: one star has no number. Bo missed it.':'No star has two numbers. One has none.';
 if(a===2)m=k===0?'Look for one with two numbers on it. Bo counted it twice.':'Every one has a number. One has two numbers.';
 if(a===0)m=k===1?'Every duck has a number. Bo missed none.':'Every duck has just one number. None was counted twice.';return m}
/* ---------- drawing ---------- */
function box(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function text(t,x,y,px,cl,al,wt){K().font=`${wt||800} ${px}${FONT}`;K().fillStyle=cl||col('ink');K().textAlign=al||'left';K().textBaseline='middle';K().fillText(t,x,y)}
function wrap(t,w,px){const k=K(),rows=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function complete(){const s=A.step;if(s===0||s===2)return full();if(s===1)return!!st.stopped;if(s===3)return st.ans===FISHN;if(s===4)return st.bi>=BO.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&complete(),t=s===5?'Challenge: count carefully':ok?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},ok?col('goodbg'):col('card'),ok?col('good'):col('rim'),ok?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(st.msg&&!ok&&s<5){wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,st.oops?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
/* where each thing sits in this scene: {x, y, r} */
function spots(s,y0,y1,kind){const W=A.W,h=y1-y0,r=Math.max(18,Math.min(30,Math.min(W,h)/12));kind=kind||['row','ring','scatter','pond'][s];
 if(kind==='row'){const n=s===4?BO[st.bi].n:ROW,gap=(W-40)/n;return Array.from({length:n},(_,i)=>({x:20+gap*(i+.5),y:y0+h/2,r:Math.min(r*1.3,gap/2-3)}))}
 if(kind==='ring'){const n=s===4?BO[st.bi].n:RING,R=Math.min(W*.34,h*.36),cx=W/2,cy=y0+h/2;return Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return{x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),r}})}
 const P=kind==='pond'?FISH:s===4?STARS.slice(0,BO[st.bi].n):STARS;return P.map(([fx,fy])=>({x:24+fx*(W-48),y:y0+18+fy*(h-36),r}))}
function duck(z){const k=K();k.fillStyle=col('duck');k.beginPath();k.ellipse(z.x,z.y+z.r*.25,z.r,z.r*.62,0,0,7);k.fill();k.beginPath();k.arc(z.x+z.r*.55,z.y-z.r*.45,z.r*.42,0,7);k.fill();
 k.fillStyle=col('beak');k.beginPath();k.moveTo(z.x+z.r*.9,z.y-z.r*.5);k.lineTo(z.x+z.r*1.25,z.y-z.r*.38);k.lineTo(z.x+z.r*.9,z.y-z.r*.28);k.fill();k.fillStyle='#111827';k.beginPath();k.arc(z.x+z.r*.62,z.y-z.r*.55,2.5,0,7);k.fill()}
function biscuit(z){const k=K();k.fillStyle=col('biscuit');k.beginPath();k.arc(z.x,z.y,z.r,0,7);k.fill();k.fillStyle=col('crumb');[[-.4,-.3],[.35,-.2],[0,.35],[-.2,.1],[.4,.35]].forEach(([a,b])=>{k.beginPath();k.arc(z.x+a*z.r,z.y+b*z.r,2.4,0,7);k.fill()})}
function starAt(z,fill,R){const k=K();k.fillStyle=fill;k.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;k.lineTo(z.x+q*Math.cos(a),z.y+q*Math.sin(a))}k.closePath();k.fill()}
function fish(z){const k=K();k.fillStyle=col('fish');k.beginPath();k.ellipse(z.x,z.y,z.r,z.r*.55,0,0,7);k.fill();k.beginPath();k.moveTo(z.x-z.r*.8,z.y);k.lineTo(z.x-z.r*1.4,z.y-z.r*.5);k.lineTo(z.x-z.r*1.4,z.y+z.r*.5);k.fill();
 k.fillStyle='#111827';k.beginPath();k.arc(z.x+z.r*.5,z.y-z.r*.1,2.5,0,7);k.fill()}
function badge(z,t){const R=Math.max(12,z.r*.55),x=z.x+z.r*.7,y=z.y-z.r*.85;K().fillStyle=col('tag');K().beginPath();K().arc(x,y,R,0,7);K().fill();text(t,x,y+1,R*1.1,col('tagtx'),'center',900)}
function tick(z){const k=K(),x=z.x+z.r*.75,y=z.y-z.r*.8;k.fillStyle=col('mark');k.beginPath();k.arc(x,y,12,0,7);k.fill();k.strokeStyle=A.col.dark?'#0f172a':'#ffffff';k.lineWidth=3;k.beginPath();k.moveTo(x-5,y);k.lineTo(x-1,y+4);k.lineTo(x+6,y-5);k.stroke()}
function thing(kind,z){if(kind==='row')duck(z);else if(kind==='ring')biscuit(z);else if(kind==='pond')fish(z);else starAt(z,col('star'),z.r)}
function backdrop(kind,y0,y1){const k=K(),m=(y0+y1)/2;if(kind==='row'){k.fillStyle=col('water');box({x:8,y:m-6,w:A.W-16,h:Math.min(110,(y1-y0)/2)},col('water'),null,0,18)}
 if(kind==='ring'){k.fillStyle=col('plate');k.beginPath();k.arc(A.W/2,(y0+y1)/2,Math.min(A.W*.34,(y1-y0)*.36)+34,0,7);k.fill()}
 if(kind==='scatter')box({x:8,y:y0,w:A.W-16,h:y1-y0},col('sky'),null,0,14);if(kind==='pond')box({x:8,y:y0,w:A.W-16,h:y1-y0},col('water'),null,0,30)}
function scene(y00){const s=A.step,y0=y00+26,y1=A.H-(s>=3?104:12),kind=['row','ring','scatter','pond'][s];backdrop(kind,y0,y1);
 spots(s,y0,y1).forEach((z,i)=>{thing(kind,z);const at=st.seq.indexOf(i);if(at>=0){if(s>=2)tick(z);else badge(z,String(at+1))}
  if(s===1&&i===st.start)starAt({x:z.x,y:z.y+z.r+14},col('mark'),11);areas.push({k:'it',i,...z})});
 text(`Count: ${st.seq.length}`,A.W-16,y00+10,16,col('ink'),'right',800);if(s===3)answers(FISHPICK.map(String),FISHPICK,'n')}
function answers(labels,vals,k){const n=labels.length,gp=8,bw=(A.W-24-gp*(n-1))/n,bh=84,by=A.H-bh-10,px=A.narrow?(n>3?22:14):(n>3?26:17);
 labels.forEach((t,j)=>{const r={x:12+j*(bw+gp),y:by,w:bw,h:bh};box(r,col('pickbg'),col('pick'),2.5,14);const L=wrap(t,bw-12,px);L.forEach((l,q)=>text(l,r.x+bw/2,r.y+bh/2+(q-(L.length-1)/2)*(px+4),px,col('ink'),'center',800));areas.push({k,v:vals[j],...r})})}
function puppet(y0){const Q=BO[st.bi];if(!Q){text('4 counts checked ✓',A.W/2,y0+60,22,col('good'),'center');return}
 const y1=A.H-104,kind=Q.kind;backdrop(kind,y0+24,y1);const last=Math.max(...Q.tags.flat());text(`Bo counts and says "${last}!"`,16,y0+10,16,col('bo'),'left',900);
 spots(4,y0+24,y1,kind).forEach((z,i)=>{thing(kind,z);(Q.tags[i]||[]).forEach((t,j)=>badge({x:z.x+j*z.r*1.1,y:z.y,r:z.r},String(t)))});
 text(`${st.bi+1} of ${BO.length}`,A.W-16,y0+10,14,col('soft'),'right',700);answers(BOOPT,[0,1,2],'bo')}
function draw(){areas=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=banner();if(A.step<4)scene(y);else if(A.step===4)puppet(y);else{const z={x:A.W/2,y:(y+A.H)/2,r:40};starAt(z,col('mark'),40)}A.fx.draw(K())}
/* ---------- pointer: tap a thing or an answer box ---------- */
function down(p){if(A.step>4)return false;return!!areas.find(z=>z.k==='it'?near(p,z):p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h)}
function up(p){if(A.step>4)return;const z=areas.slice().reverse().find(z=>z.k==='it'?near(p,z):p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h);if(!z)return;
 if(z.k==='it')return tapItem(z.i);if(z.k==='n')return pickFish(z.v);if(z.k==='bo')return judge(z.v)}
/* ---------- buttons for everything the canvas does ---------- */
function pad(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s<4&&!full())add(`Count the next ${NAME[s]}`,nextOne);if(s===1)add('Stop: back at the star',stopRing);
 if(s===3)FISHPICK.forEach(n=>add(`${n} fish`,()=>pickFish(n)));if(s===4&&st.bi<BO.length)BOOPT.forEach((t,k)=>add(t,()=>judge(k)));add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Keep track: each one gets one number, and none is missed.';
 if(tag==='middle')m='Start at one end of a row. From the middle you can lose track of where you began.';
 if(tag==='big')m='Size does not matter. Every one gets counted, big or small.';
 if(tag==='round')m='Going round again counts some twice. Stop when you get back to the first one.';
 if(tag==='tired')m='Stop at the first one, the one you started on. Then every one is counted once.';
 if(tag==='fast')m='Fast counting misses some. Tick each one so you know it is counted.';
 if(tag==='order')m='You can start at either end. The same ducks give the same number: 5.';
 if(tag==='small')m='Counting one twice adds an extra number, so the total is too big.';
 if(tag==='bigger')m='Missing one leaves a number out, so the total is too small.';
 if(tag==='fine')m='A slip changes the count. Each one needs one number, no more and no less.';return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){run++;for(const k in st)delete st[k];Object.assign(st,{seq:[],start:null,stopped:false,ans:null,bi:0,msg:null,oops:false,check:()=>{}})}
function open(i){wipe();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pad();A.redraw()}
/* Show me: a careful counter's moves, one at a time */
function demo(i){STEPS[i].go();const tk=run,plan=[];let k=0;
 if(i<4)for(let j=0;j<=TOTAL[i];j++)plan.push(nextOne);if(i===3)plan.push(()=>pickFish(FISHN));if(i===4)BO.forEach(q=>plan.push(()=>judge(q.a)));
 const next=()=>{if(tk!==run||k>=plan.length)return;plan[k++]();setTimeout(next,240)};setTimeout(next,200)}
const STEPS=[
{h:'A row of ducks',p:'The ducks cannot be moved. Tap them one by one.',
 predict:{q:'Six ducks swim in a row. Which duck do you count first?',opts:['Any duck in the middle','A duck at one end'],ans:1},
 task:'Count the row of ducks',show:()=>demo(0),go:()=>open(0)},
{h:'A ring of biscuits',p:'A ring has no end. The first biscuit gets a star.',
 predict:{q:'You count biscuits round a plate. When do you stop?',opts:['When I get back to the first one','When I have been round two times'],ans:0},
 task:'Count round and stop at the star',show:()=>demo(1),go:()=>open(1)},
{h:'Stars all over',p:'Stars are everywhere. A tick shows which ones are counted.',
 predict:{q:'Stars are all over the sky. How do you count each star just once?',opts:['Count very fast','Tick each star as I count it'],ans:1},
 task:'Tick all the stars',show:()=>demo(2),go:()=>open(2)},
{h:'How many fish?',p:'Start on any fish. Tick as you go. The last number tells how many.',task:'Count the fish and pick how many',show:()=>demo(3),go:()=>open(3)},
{h:'Check Bo the puppet',p:'Bo counts too. Did Bo miss one, or count one twice?',task:'Check 4 of Bo\'s counts',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.4,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move:()=>{},up});pad()}}).start()})})();
