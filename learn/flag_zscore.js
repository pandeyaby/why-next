/* Flagship – Standardising with z-scores (Mathematics, Data & Statistics, ages 16-18).
   Five scenes: drag a test score along a line marked in standard deviations and watch z and the share below it; tap
   the right z-score where each wrong chip is a real slip (sign, no divide, variance, x ÷ σ); drag a Physics and a
   Chemistry result onto one z line and pick the better one; drag a reaction time to match a z-score (x = μ + zσ, a
   negative z is fast); standardise a data set by taking away the mean, then dividing by the SD. Every drag or tap has
   a button twin. Data and sources: zscore_art.js. */
(()=>{const {PAL,FACE,MEAS,CALC,COMP,REV,SET,fmt,sgn,phi,HEAD,TELL,WON,QS,slipFor}=ZSKIT;
VIS.reg('flagzscore',c=>{
let A,keys,qbox,qi=-1,gen=0,drag=null,hot=[];const st={};
const SC=['meas','calc','comp','rev','set','chal'];
const pc=k=>PAL[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const zOf=(x,m,s)=>(x-m)/s,pct=z=>Math.round(phi(z)*1000)/10;
/* say a line on the banner, in the live region and on the canvas label, then test the task */
function announce(t,wrong){st.line=t;st.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad();A.redraw();st.test()}
/* scene 1: place a score, read its z-score */
function measAt(x){const {mu,sd}=MEAS,z=zOf(x,mu,sd);st.x1=x;const hit=MEAS.targets.find(t=>t===z);let m;
 if(hit!=null){st.got[hit]=1;m=`Yes: ${x} is ${fmt(x-mu)} marks from 60, and ${fmt(x-mu)} ÷ 8 = ${fmt(z)}. z = ${fmt(z)}; about ${pct(z)}% of a normal class score below it.`;return announce(m)}
 const near=MEAS.targets.find(t=>!st.got[t]&&(x===mu+t||x===mu-t*sd));
 if(near!=null&&x===mu+near)m=`${x} is only ${fmt(Math.abs(near))} marks from the mean. z counts SDs: ${fmt(near)} SDs is ${fmt(near)} × 8 = ${fmt(near*sd)} marks, so ${mu+near*sd}.`;
 else if(near!=null)m=`Check the sign: z = ${fmt(near)} is ${near<0?'below':'above'} the mean, so the score is 60 ${near<0?'−':'+'} ${fmt(Math.abs(near*sd))} = ${mu+near*sd}.`;
 else m=`${x}: (${x} − 60) ÷ 8 = ${fmt(z)}, so z = ${fmt(z)}. Keep looking for ${MEAS.targets.filter(t=>!st.got[t]).map(fmt).join(', ')}.`;
 announce(m,near!=null)}
/* scene 2: pick the z-score */
function pickZ(i){const Q=CALC[st.q],ch=Q.chips[i];if(!Q||st.calcDone)return;const [v,tag]=ch;let m;
 if(tag==='ok'){st.solved[st.q]=1;m=`Yes: (${Q.x} − ${Q.mu}) ÷ ${Q.sd} = ${fmt(Q.x-Q.mu)} ÷ ${Q.sd} = ${fmt(Q.z)}.`;if(st.q<CALC.length-1)st.q++;else st.calcDone=1;return announce(m)}
 const gap=fmt(Q.x-Q.mu);m={sign:`${fmt(v)} has the wrong sign: x − μ = ${Q.x} − ${Q.mu} = ${gap}. ${Q.x<Q.mu?'Below the mean gives a negative z.':'Above the mean gives a positive z.'}`,
  nodiv:`${fmt(v)} is the gap in units, x − μ. Divide by the SD ${Q.sd} to count standard deviations.`,
  var:`${fmt(v)} divides by the variance ${fmt(Q.sd*Q.sd)}. Divide by the SD, ${Q.sd}.`,
  xs:`${fmt(v)} is x ÷ σ. Take away the mean first: (${Q.x} − ${Q.mu}) ÷ ${Q.sd}.`}[tag];announce(m,true)}
/* scene 3: two results on one z line */
function place(k,z){const R=COMP[k];if(st.placed[k])return;if(z===R.z){st.placed[k]=1;return announce(`Yes: ${R.name} (${R.x} − ${R.mu}) ÷ ${R.sd} = ${fmt(R.z)}.`)}
 announce(`${R.name} is not at z = ${fmt(z)}. Its gap is ${R.x-R.mu} marks and its SD is ${R.sd}, so z = ${R.x-R.mu} ÷ ${R.sd} = ${fmt(R.z)}.`,true)}
function better(k){if(!(st.placed.a&&st.placed.b))return announce('Place both results on the z line first.',true);
 if(k==='b'){st.best=1;return announce('Yes: Chemistry is 2 SDs above its class, Physics only 1.25. The higher mark and the bigger gap were in Physics, but its spread is wider.')}
 announce('Physics has the higher mark and the bigger gap (20 marks), but its SD is 16, so that is only 1.25 SDs. Chemistry is 2 SDs up.',true)}
/* scene 4: from z back to a value */
function revAt(x){const {mu,sd}=REV,z=zOf(x,mu,sd);st.x4=x;const hit=REV.targets.find(t=>t===z);
 if(hit!=null){st.got[hit]=1;return announce(`Yes: 250 ${hit<0?'−':'+'} ${fmt(Math.abs(hit))} × 30 = ${x} ms, z = ${fmt(hit)}.${hit<0?' Below the mean is a quick time: better, not worse.':''}`)}
 const t=REV.targets.find(t=>!st.got[t]&&(x===mu-t*sd||x===Math.round(mu+t)));
 if(t!=null)announce(x===mu-t*sd?`That is z = ${fmt(-t)}. z = ${fmt(t)} is ${t<0?'below':'above'} the mean: ${mu} ${t<0?'−':'+'} ${fmt(Math.abs(t*sd))} = ${mu+t*sd} ms.`:`Multiply by the SD first: ${fmt(t)} × 30 = ${fmt(t*sd)} ms, so ${mu+t*sd} ms.`,true);
 else announce(`${x} ms has z = (${x} − 250) ÷ 30 = ${fmt(z)}.`)}
/* scene 5: standardise a data set */
function setOp(op){if(st.setDone&&op!=='reset')return;
 if(op==='sub'){if(st.sub)return;st.sub=1;st.order.push('sub');A.tween(st.v,{shift:1},700);return announce(st.div?'Taking 5 away now leaves the mean at 2.5 − 5 = −2.5, not 0. Dividing first changed the mean. Start again: take away the mean first.':'Mean taken away: every value moved 5 left. The new mean is 0. The spread has not changed: SD still 2.',!!st.div)}
 if(op==='div'){if(st.div)return;st.div=1;st.order.push('div');A.tween(st.v,{scale:1},700);
  if(st.sub){st.setDone=1;return announce('Divided by the SD, 2: the values squeeze in. Mean 0, SD 1, and the shape is the same. These are the z-scores.')}
  return announce('Dividing first: the values halve to 1 … 4.5, so the mean is now 2.5, not 5. Take away the mean before you divide.',true)}
 if(op==='reset'){st.sub=st.div=st.setDone=0;st.order=[];st.v.shift=0;st.v.scale=0;announce('Back to the raw data: mean 5, SD 2.')}}
/* dividing first halves the mean too, so taking 5 away afterwards misses 0 */
function setVals(){const {data,mu,sd}=SET,s=st.v,D=1+s.scale*(sd-1);return st.order[0]==='div'?data.map(x=>x/D-mu*s.shift):data.map(x=>(x-mu*s.shift)/D)}
/* drawing */
function rr(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}
function word(t,x,y,px,cl,al,wt){const k=K();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=cl||pc('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=K();k.font=`700 ${px}${FACE}`;const o=[];t.split(' ').forEach(s=>{const n=o.length;if(n&&k.measureText(o[n-1]+' '+s).width<=w)o[n-1]+=' '+s;else o.push(s)});return o}
function head(t,won){const px=A.narrow?15:17,ls=lines(t,A.W-40,px),h=ls.length*(px+6)+14;rr({x:8,y:6,w:A.W-16,h},won?pc('goodbg'):pc('tile'),won?pc('good'):pc('edge'),won?3:1.5);
 ls.forEach((l,i)=>word(l,20,14+i*(px+6)+px/2,px,null,'left',800));let y=h+10;if(st.line&&!won){const m=lines(st.line,A.W-36,px-1).slice(0,3);m.forEach((l,i)=>word(l,18,y+i*(px+2)+px/2,px-1,st.wrong?pc('bad'):pc('good'),'left',700));y+=m.length*(px+2)+6}return y}
/* a horizontal number line; returns a mapper from value to x */
function axis(lo,hi,y,ticks,lab,cl){const x0=24,x1=A.W-24,X=v=>x0+(v-lo)/(hi-lo)*(x1-x0),k=K();k.strokeStyle=cl||pc('axis');k.lineWidth=2;k.beginPath();k.moveTo(x0,y);k.lineTo(x1,y);k.stroke();
 ticks.forEach(v=>{k.beginPath();k.moveTo(X(v),y-6);k.lineTo(X(v),y+6);k.stroke();word(lab(v),X(v),y+18,A.narrow?12:13,pc('soft'),'center',700)});X.inv=px=>lo+(px-x0)/(x1-x0)*(hi-lo);return X}
function bell(X,mu,sd,base,h,upto){const k=K(),pts=[];for(let i=0;i<=120;i++){const v=mu-3.2*sd+6.4*sd*i/120;pts.push([X(v),base-h*Math.exp(-(((v-mu)/sd)**2)/2),v])}
 if(upto!=null){k.beginPath();k.moveTo(pts[0][0],base);pts.filter(p=>p[2]<=upto).forEach(p=>k.lineTo(p[0],p[1]));k.lineTo(X(Math.min(upto,mu+3.2*sd)),base);k.closePath();k.fillStyle=pc('fill');k.fill()}
 k.beginPath();pts.forEach((p,i)=>i?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1]));k.strokeStyle=pc('curve');k.lineWidth=2.5;k.stroke()}
function pin(x,y,t,cl){const k=K();k.beginPath();k.moveTo(x,y);k.lineTo(x-9,y-16);k.lineTo(x+9,y-16);k.closePath();k.fillStyle=cl;k.fill();
 k.font=`800 14${FACE}`;const w=k.measureText(t).width+14,bx=Math.max(4,Math.min(A.W-w-4,x-w/2));rr({x:bx,y:y-44,w,h:26},pc('tile'),cl,2,8);word(t,bx+w/2,y-31,14,cl,'center',800)}
function chips(list,label,top,cb){const n=list.length,gap=6,w=(A.W-16-gap*(n-1))/n;list.forEach((v,i)=>{const r={x:8+i*(w+gap),y:top,w,h:46};rr(r,pc('tile'),pc('edge'),1.5,10);word(label(v),r.x+w/2,r.y+23,A.narrow?14:16,null,'center',800);hot.push({...r,act:()=>cb(i)})})}
function track(y,cb){hot.push({x:0,y:y-60,w:A.W,h:90,slide:cb})}
/* calc scene: the value and the mean on a line marked every SD, with the gap between them */
function gapLine(Q,base){const t=[-3,-2,-1,0,1,2,3],X=axis(Q.mu-3*Q.sd,Q.mu+3*Q.sd,base,t.map(k=>Q.mu+k*Q.sd),v=>fmt(v)),k=K(),a=X(Q.mu),b=X(Q.x);
 k.strokeStyle=pc('aim');k.lineWidth=4;k.beginPath();k.moveTo(a,base-30);k.lineTo(b,base-30);k.stroke();word(`x − μ = ${fmt(Q.x-Q.mu)}`,(a+b)/2,base-46,14,pc('aim'),'center',800);
 [[a,'μ',pc('mean')],[b,'x',pc('aim')]].forEach(([px,l,cl])=>{k.beginPath();k.arc(px,base,7,0,7);k.fillStyle=cl;k.fill();word(l,px,base-14,14,cl,'center',800)});
 word(`each tick is one SD (${Q.sd})`,A.W/2,base+38,13,pc('soft'),'center',700)}
const PAINT={
 meas(y){const {mu,sd,lo,hi}=MEAS,base=A.H-56,X=axis(lo,hi,base,[36,44,52,60,68,76,84],v=>v+(A.narrow?'':` (${sgn((v-mu)/sd)})`));const x=drag&&drag.v!=null?drag.v:st.x1;
  bell(X,mu,sd,base,Math.max(40,Math.min(240,base-y-70)),x);word('mean 60',X(mu),base+36,13,pc('mean'),'center',800);
  if(x!=null){const z=zOf(x,mu,sd);pin(X(x),base,`x = ${x}, z = ${fmt(z)}, ${pct(z)}% below`,pc('aim'))}else word('drag me',X(48),base-14,13,pc('soft'),'center',700);
  word('Targets: '+MEAS.targets.map(t=>`z = ${fmt(t)}${st.got[t]?' ✓':''}`).join('   '),A.W/2,y+10,14,pc('soft'),'center',800);track(base,px=>Math.round(X.inv(px)))},
 calc(y){const Q=CALC[st.q];word(`Score x = ${Q.x}, mean μ = ${Q.mu}, SD σ = ${Q.sd}`,A.W/2,y+16,A.narrow?15:17,null,'center',800);
  word('z = (x − μ) ÷ σ = ?',A.W/2,y+46,17,pc('curve'),'center',800);chips(Q.chips,v=>fmt(v[0]),y+72,pickZ);
  word(`Student ${st.q+1} of 3 `+CALC.map((q,i)=>st.solved[i]?'✓':'○').join(' '),A.W/2,y+140,14,pc('soft'),'center',800);gapLine(Q,Math.max(y+230,A.H-70))},
 comp(y){const top=y+20,gap=(A.H-top-40)/3;[['a',top],['b',top+gap]].forEach(([k,yy])=>{const R=COMP[k],cl=pc(k==='a'?'phy':'chem');
   const X=axis(R.mu-3*R.sd,R.mu+3*R.sd,yy+22,[-2,0,2].map(t=>R.mu+t*R.sd),v=>String(v),cl);word(`${R.name}: mean ${R.mu}, SD ${R.sd}`,24,yy-6,14,cl,'left',800);
   const px=X(R.x);K().beginPath();K().arc(px,yy+22,7,0,7);K().fillStyle=cl;K().fill();word(String(R.x),px,yy+4,13,cl,'center',800);hot.push({x:px-24,y:yy-10,w:48,h:48,grab:k})});
  const zy=top+2*gap+20,Z=axis(-3,3,zy,[-3,-2,-1,0,1,2,3],v=>(A.narrow?'':'z = ')+fmt(v));st.Z=Z;word('shared z line',24,zy-30,14,pc('ink'),'left',800);
  ['a','b'].forEach((k,i)=>{const R=COMP[k],cl=pc(k==='a'?'phy':'chem');if(st.placed[k]){const r={x:Z(R.z)-46,y:zy-24-i*30,w:92,h:26};rr(r,st.best&&k==='b'?pc('goodbg'):pc('tile'),cl,2,8);word(R.name,r.x+46,r.y+13,13,cl,'center',800);hot.push({...r,act:()=>better(k)})}});
  if(drag&&drag.k){const cl=pc(drag.k==='a'?'phy':'chem');K().beginPath();K().arc(drag.px,zy,9,0,7);K().fillStyle=cl;K().fill();word('z = '+fmt(drag.z),drag.px,zy-20,13,cl,'center',800)}},
 rev(y){const {mu,sd,lo,hi}=REV,base=A.H-56,X=axis(lo,hi,base,[160,190,220,250,280,310,340],v=>A.narrow?String(v):`${v} (${sgn((v-mu)/sd)})`);const x=drag&&drag.v!=null?drag.v:st.x4;
  bell(X,mu,sd,base,Math.max(40,Math.min(240,base-y-70)));word('ms',A.W-24,base+36,13,pc('soft'),'right',700);word('← faster        slower →',A.W/2,base+36,13,pc('soft'),'center',700);
  if(x!=null)pin(X(x),base,`${x} ms, z = ${fmt(zOf(x,mu,sd))}`,pc('aim'));else word('drag me',X(250),base-14,13,pc('soft'),'center',700);
  word('Find: '+REV.targets.map(t=>`z = ${fmt(t)}${st.got[t]?' ✓':''}`).join('   '),A.W/2,y+10,14,pc('soft'),'center',800);track(base,px=>Math.round(X.inv(px)/5)*5)},
 set(y){chips(['− mean','÷ SD','Start again'],v=>v,y,i=>setOp(['sub','div','reset'][i]));const base=A.H-60,X=axis(-5,9,base,[-4,-2,0,2,4,6,8],v=>fmt(v)),vals=setVals(),cnt={};
  vals.forEach(v=>{const key=Math.round(v*100);cnt[key]=(cnt[key]||0)+1;K().beginPath();K().arc(X(v),base-14-(cnt[key]-1)*20,8,0,7);K().fillStyle=st.setDone?pc('good'):pc('curve');K().fill()});
  const m=vals.reduce((a,b)=>a+b,0)/vals.length,s=Math.sqrt(vals.reduce((a,b)=>a+(b-m)**2,0)/vals.length);K().setLineDash([6,5]);K().strokeStyle=pc('mean');K().lineWidth=2;K().beginPath();K().moveTo(X(m),base-120);K().lineTo(X(m),base);K().stroke();K().setLineDash([]);
  word(`mean = ${fmt(m)}   SD = ${fmt(s)}`,A.W/2,base-140,16,pc('mean'),'center',800)}};
const DONE={meas:()=>MEAS.targets.every(t=>st.got[t]),calc:()=>!!st.calcDone,comp:()=>!!st.best,rev:()=>REV.targets.every(t=>st.got[t]),set:()=>!!st.setDone};
function draw(){const s=SC[A.step];hot=[];K().fillStyle=pc('bg');K().fillRect(0,0,A.W,A.H);
 if(s==='chal'){const y=head('Challenge: standardise, compare and read z-scores',1);const X=axis(-3,3,A.H-50,[-3,-2,-1,0,1,2,3],v=>'z = '+fmt(v));bell(X,0,1,A.H-50,Math.min(140,A.H-y-90),0);return}
 const won=DONE[s]();PAINT[s](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: drag along a line, drag a result card, or tap a chip */
function press(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;
 if(z.act){z.act();return false}if(z.grab&&!st.placed[z.grab]){drag={k:z.grab,px:p.x,z:0};slide(p);return true}
 if(z.slide){drag={v:null,f:z.slide};slide(p);return true}return false}
function slide(p){if(!drag)return;if(drag.k){drag.px=Math.max(24,Math.min(A.W-24,p.x));drag.z=Math.round(st.Z.inv(drag.px)*4)/4;A.redraw();return}
 const s=SC[A.step],v=drag.f(p.x),lo=s==='meas'?MEAS.lo:REV.lo,hi=s==='meas'?MEAS.hi:REV.hi;drag.v=Math.max(lo,Math.min(hi,v));A.redraw()}
function release(){if(!drag)return;const d=drag;drag=null;if(d.k)place(d.k,d.z);else if(d.v!=null)(SC[A.step]==='meas'?measAt:revAt)(d.v);else A.redraw()}
/* buttons that do everything the canvas does */
function pad(){if(!keys)return;keys.innerHTML='';const s=SC[A.step],b=(t,fn)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=fn};
 if(s==='meas')[52,62,68,72,76].forEach(x=>b(`Score ${x}`,()=>measAt(x)));
 if(s==='calc'&&!st.calcDone)CALC[st.q].chips.forEach((ch,i)=>b(`z = ${fmt(ch[0])}`,()=>pickZ(i)));
 if(s==='comp'){[['a',1.25],['a',2],['b',2],['b',1.25]].forEach(([k,z])=>{if(!st.placed[k])b(`${COMP[k].name} at z = ${fmt(z)}`,()=>place(k,z))});if(st.placed.a&&st.placed.b&&!st.best)['a','b'].forEach(k=>b(`${COMP[k].name} was better`,()=>better(k)))}
 if(s==='rev')[205,295,252,310].forEach(x=>b(`${x} ms`,()=>revAt(x)));
 if(s==='set')[['− mean','sub'],['÷ SD','div'],['Start again','reset']].forEach(([t,o])=>b(t,()=>setOp(o)))}
/* challenge */
function next(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=next;c.say(t)}
/* steps */
function wipe(){gen++;drag=null;for(const k in st)delete st[k];Object.assign(st,{x1:null,x4:null,got:{},q:0,solved:{},calcDone:0,placed:{},best:0,sub:0,div:0,setDone:0,order:[],v:{shift:0,scale:0},line:null,wrong:false,test:()=>{}})}
function open(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SC[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pad();A.redraw()}
function auto(i,list,ms){STEPS[i].go();const g=gen;list.forEach((fn,n)=>setTimeout(()=>{if(g===gen)fn()},(n+1)*ms))}
const STEPS=[
{h:'How many SDs from the mean?',p:'A z-score says how many standard deviations a value is from the mean: z = (x − μ) ÷ σ. Above the mean it is positive; below, negative.',
 predict:{q:'Mean 60, SD 8. How many SDs above the mean is a score of 76?',opts:['16','2'],ans:1},task:'Place the scores with z = 2, z = −1 and z = 1.5',
 show:()=>auto(0,[()=>measAt(62),()=>measAt(76),()=>measAt(52),()=>measAt(72)],650),go:()=>open(0)},
{h:'Work out z',p:'Take away the mean, keep the sign, then divide by the standard deviation. Watch out: σ² is the variance, not the SD.',task:'Find the z-score for all three students',
 show:()=>auto(1,[()=>pickZ(0),()=>pickZ(2),()=>pickZ(1),()=>pickZ(3)],650),go:()=>open(1)},
{h:'Compare two tests',p:'Raw marks from tests with different means and spreads cannot be compared. Their z-scores can.',predict:{q:'Physics 85 (mean 65, SD 16) or Chemistry 78 (mean 66, SD 6): which is better, compared with each class?',opts:['Physics: higher mark, 20 above the mean','Chemistry'],ans:1},
 task:'Put both results on the z line, then tap the better one',show:()=>auto(2,[()=>place('a',2),()=>place('a',1.25),()=>place('b',2),()=>better('a'),()=>better('b')],650),go:()=>open(2)},
{h:'From z back to a value',p:'Turn the formula round: x = μ + zσ. Reaction times have mean 250 ms and SD 30 ms.',predict:{q:'Amir\u2019s reaction time has z = −1.5. Is it a good time?',opts:['No: negative means bad','Yes: below the mean is fast'],ans:1},
 task:'Find the times with z = −1.5 and z = 2',show:()=>auto(3,[()=>revAt(295),()=>revAt(205),()=>revAt(252),()=>revAt(310)],650),go:()=>open(3)},
{h:'Standardise a data set',p:'Standardise every value and the whole set changes: the centre moves to 0 and the spread becomes 1. The order matters.',task:'Get mean 0 and SD 1',
 show:()=>auto(4,[()=>setOp('div'),()=>setOp('reset'),()=>setOp('sub'),()=>setOp('div')],800),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.4,draw:()=>draw(),onStep:Z=>{qbox.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'z-score lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:release});pad()}}).start()})})();
