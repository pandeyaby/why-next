/* Flagship – Ethical Frameworks and Moral Reasoning (Personal & Social, ages 13-14).
   Three lenses on one question. Scene 0 sorts reasons about a white lie into Outcomes, Duties and Character. Scene 1
   adds up made-up happiness points for everyone, with a slider that looks further ahead. Scene 2 feeds actions into
   Kant's test machine (could everyone do it? does it use someone merely as a means?). Scene 3 drags markers along
   Aristotle's dials to the virtue between two vices. Scene 4 reveals each lens's answer to three cases and asks
   whether they agree. Everything can be dragged or tapped, every action has a button, and results are read out.
   Data and sources: ethlens_art.js. */
(()=>{const E=ETHKIT;
VIS.reg('flagethlens',c=>{
let A,pad,chal,qn=-1,tick=0,grip=null,zones=[];const S={};
const hue=n=>E.TONE[n][A.col.dark?1:0],g=()=>A.ctx,isIn=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const LIST=[E.SORT,null,E.ACTS,E.DIAL,E.CASES];
/* tasks: how far the learner has got in each scene */
function solved(){const s=A.step;if(s===0)return S.k>=E.SORT.length;if(s===1)return S.pick===0&&S.when===2;if(s===2)return E.ACTS.every((_,i)=>S.tested[i]!=null);
 if(s===3)return S.pos.every(inBand);if(s===4)return S.k>=E.CASES.length;return false}
const inBand=v=>v>=E.LO&&v<=E.HI;
function speak(t,bad,short){S.msg=short||t;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);rebuild();A.redraw();S.test()}
/* ---------- pen: text and boxes ---------- */
const pen={
 font(px,w){g().font=`${w||700} ${px}${E.FONT}`},
 rows(t,w,px,wt){this.font(px,wt);const out=[];t.split(' ').forEach(word=>{const L=out.length;if(L&&g().measureText(out[L-1]+' '+word).width<=w)out[L-1]+=' '+word;else out.push(word)});return out},
 put(t,x,y,px,col,al,wt){this.font(px,wt);g().fillStyle=col||hue('ink');g().textAlign=al||'left';g().textBaseline='middle';g().fillText(t,x,y)},
 block(t,x,y,w,px,col,al,wt){const L=this.rows(t,w,px,wt),lh=px*1.3;L.forEach((r,i)=>this.put(r,al==='center'?x+w/2:x,y+lh/2+i*lh,px,col,al,wt));return y+L.length*lh},
 tall(t,w,px,wt){return this.rows(t,w,px,wt).length*px*1.3},
 box(z,fill,line,lw,r){A.paint.rrect(z.x,z.y,z.w,z.h,r||12);g().fillStyle=fill;g().fill();if(line){g().strokeStyle=line;g().lineWidth=lw||2;g().stroke()}}};
function banner(){const px=A.narrow?15:17,s=A.step,fin=s<5&&solved(),t=s===5?'Challenge: which lens, and which slip?':fin?E.DONE[s]:E.HEAD[s],h=pen.tall(t,A.W-36,px,800)+14;
 pen.box({x:8,y:6,w:A.W-16,h},fin?hue('goodbg'):hue('card'),fin?hue('good'):hue('rim'),fin?3:1.5,10);let y=pen.block(t,18,13,A.W-36,px,null,'left',800)+8;
 if(S.msg&&!fin&&s<5)y=pen.block(S.msg,12,y,A.W-24,px-1,S.bad?hue('bad'):hue('good'),'left',700)+4;return y}
/* ---------- scene 0: sort the reasons ---------- */
function lensRow(y,h,counts){const gap=8,w=(A.W-24-gap*2)/3;E.LENS.forEach(([k,name,ask],i)=>{const z={x:12+i*(w+gap),y,w,h};pen.box(z,hue('card'),hue(k),3,12);
 pen.put(name,z.x+w/2,y+18,A.narrow?15:17,hue(k),'center',800);pen.block(ask,z.x+6,y+32,w-12,A.narrow?12:13,hue('soft'),'center',600);
 if(counts)pen.put(`${counts[i]} card${counts[i]===1?'':'s'}`,z.x+w/2,y+h-14,13,hue('soft'),'center',700);zones.push({kind:'lens',i,...z})})}
function sortScene(y){const lh=A.narrow?112:104,ly=A.H-lh-10,counts=[0,1,2].map(i=>E.SORT.slice(0,S.k).filter(r=>r[1]===i).length);lensRow(ly,lh,counts);
 if(S.k>=E.SORT.length)return pen.block(E.MSG.sorted,12,y+20,A.W-24,16,hue('good'),'center',800);
 const r=E.SORT[S.k],px=A.narrow?17:19,w=A.W-48,h=pen.tall(r[0],w-24,px,700)+26,lift=grip&&grip.x!=null,z={x:lift?grip.x-w/2:24,y:lift?grip.y-h/2:y+16,w,h};
 pen.put(`Reason ${S.k+1} of 6`,A.W-14,y+6,13,hue('soft'),'right',700);pen.box(z,hue('card'),lift?hue('out'):hue('rim'),lift?3:2,12);pen.block(r[0],z.x+12,z.y+13,w-24,px,null,'left',700);zones.push({kind:'card',...z})}
function place(i){if(A.step!==0||S.k>=E.SORT.length)return;const r=E.SORT[S.k],L=E.LENS;if(i===r[1]){S.k++;return speak(`${L[i][1]}: it asks "${L[i][2]}"`)}
 const why=E.MSG.why[L[r[1]][0]];speak(`Not ${L[i][1]}: this reason ${why}, so it belongs to ${L[r[1]][1]}.`,true)}
/* ---------- scene 1: add up everyone, now and later ---------- */
const upTo=(row,t)=>row[1].slice(0,t+1).reduce((a,b)=>a+b,0),total=(p,t)=>p.rows.reduce((s,r)=>s+upTo(r,t),0),sign=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
function sumScene(y){const gap=10,w=(A.W-24-gap)/2,sy=A.H-72,h=sy-y-30,t=S.when;
 E.PLAN.forEach((p,i)=>{const z={x:12+i*(w+gap),y:y+8,w,h},tot=total(p,t),me=S.pick===i;pen.box(z,me?hue('goodbg'):hue('card'),me?hue('good'):hue('out'),me?3:2,12);
  let yy=pen.block(p.name,z.x+10,z.y+8,w-20,A.narrow?15:17,null,'center',800)+6;const bar=(w-28)/2,rowH=Math.min(40,(h-110)/3);
  p.rows.forEach(r=>{const v=upTo(r,t),mid=z.x+14+bar;pen.put(r[0],z.x+10,yy+9,13,hue('soft'),'left',700);g().fillStyle=v<0?hue('bad'):hue('good');
   const len=Math.min(bar,Math.abs(v)*bar/5);g().fillRect(v<0?mid-len:mid,yy+20,len,10);g().fillStyle=hue('rim');g().fillRect(mid-1,yy+16,2,18);pen.put(sign(v),v<0?mid+8:mid-8,yy+25,14,null,v<0?'left':'right',800);yy+=rowH});
  pen.put('Total',z.x+w/2,z.y+h-42,13,hue('soft'),'center',700);pen.put(sign(tot),z.x+w/2,z.y+h-20,A.narrow?24:28,tot<0?hue('bad'):hue('good'),'center',800);zones.push({kind:'plan',i,...z})});
 const x0=24,x1=A.W-24,tx=i=>x0+(x1-x0)*i/2;g().fillStyle=hue('track');g().fillRect(x0,sy,x1-x0,8);
 E.WHEN.forEach((n,i)=>{pen.put(n,tx(i),sy+34,A.narrow?12:14,i===t?hue('ink'):hue('soft'),i===0?'left':i===2?'right':'center',i===t?800:600);zones.push({kind:'stop',i,x:tx(i)-30,y:sy-24,w:60,h:52})});
 const hx=grip&&grip.kind==='knob'&&grip.x!=null?Math.max(x0,Math.min(x1,grip.x)):tx(t);g().beginPath();g().arc(hx,sy+4,15,0,7);g().fillStyle=hue('out');g().fill();g().strokeStyle=hue('card');g().lineWidth=3;g().stroke();
 zones.push({kind:'knob',x:hx-24,y:sy-20,w:48,h:48});S.track=[x0,x1];pen.put('Made-up happiness points',A.W/2,sy+54,12,hue('soft'),'center',600)}
function look(t){if(A.step!==1)return;S.when=t;S.pick=null;const a=total(E.PLAN[0],t),b=total(E.PLAN[1],t);speak(`${E.WHEN[t]}: honest ${sign(a)}, saying it is great ${sign(b)}.${t<2?' Look further ahead too.':''}`)}
function choose(i){if(A.step!==1)return;const t=S.when,a=total(E.PLAN[0],t),b=total(E.PLAN[1],t);
 if(t<2){S.pick=null;return speak(`${E.WHEN[t]} is not the whole story. Drag the slider to A month later before you decide.`,true)}
 if(i===1){S.pick=null;return speak(`Saying it is great adds up to ${sign(b)} by then: Priya is laughed at and later finds out. The honest plan is ${sign(a)}.`,true)}
 S.pick=0;speak(`Yes: telling her honestly totals ${sign(a)}, against ${sign(b)}. The lie only wins if you stop counting at today.`)}
/* ---------- scene 2: Kant's test machine ---------- */
function kantScene(y){const n=E.ACTS.length,gap=6,cols=A.narrow?1:2,w=(A.W-24-gap*(cols-1))/cols,px=A.narrow?13:15,ch=Math.max(...E.ACTS.map(a=>pen.tall('✓ '+a[0],w-20,px)))+12;
 E.ACTS.forEach((a,i)=>{const lift=grip&&grip.kind==='act'&&grip.i===i&&grip.x!=null,col=i%cols,row=Math.floor(i/cols),z={x:lift?grip.x-w/2:12+col*(w+gap),y:lift?grip.y-ch/2:y+6+row*(ch+gap),w,h:ch},d=S.tested[i];
  pen.box(z,hue('card'),d==null?hue('duty'):d?hue('good'):hue('bad'),2.5,10);pen.block((d==null?'':d?'✓ ':'✗ ')+a[0],z.x+10,z.y+(ch-pen.tall(a[0],w-20,px))/2,w-20,px,null,'left',700);if(!lift)zones.push({kind:'act',i,...z})});
 const my=y+6+Math.ceil(n/cols)*(ch+gap)+8,z={x:12,y:my,w:A.W-24,h:A.H-my-10},last=S.last;pen.box(z,hue('card'),hue('duty'),3,14);zones.push({kind:'machine',...z});
 pen.put('Test machine: could everyone do it?',z.x+12,z.y+18,A.narrow?14:16,hue('duty'),'left',800);
 if(last==null)return pen.block('Drag an action in here, or tap it.',z.x+12,z.y+40,z.w-24,15,hue('soft'),'left',600);
 const a=E.ACTS[last];let yy=pen.block('Rule: '+a[1],z.x+12,z.y+32,z.w-24,A.narrow?13:15,null,'left',700)+2;yy=pen.block(a[2],z.x+12,yy,z.w-24,A.narrow?13:15,hue('soft'),'left',600)+6;
 pen.put(a[3]?'PASSES the test':'FAILS the test',z.x+12,yy+10,A.narrow?17:19,a[3]?hue('good'):hue('bad'),'left',800)}
function feed(i){if(A.step!==2)return;const a=E.ACTS[i];S.tested[i]=a[3];S.last=i;speak(`${a[0]}. Rule for everyone: ${a[1]} ${a[2]} ${a[3]?'It passes.':'It fails.'}`,false,`${a[3]?'Passes':'Fails'}: ${a[0]}.`)}
/* ---------- scene 3: Aristotle's dials ---------- */
function dialScene(y){const n=E.DIAL.length,h=(A.H-y-10)/n;E.DIAL.forEach((d,i)=>{const top=y+i*h,x0=26,x1=A.W-26,v=S.pos[i],hx=x0+(x1-x0)*v/100,ok=inBand(v),ty=top+h-34;
  pen.put(d[0],12,top+12,A.narrow?15:17,ok?hue('good'):hue('char'),'left',800);pen.block(d[3],12,top+24,A.W-24,A.narrow?12:13,hue('soft'),'left',600);
  g().fillStyle=hue('track');g().fillRect(x0,ty,x1-x0,8);if(ok){g().fillStyle=hue('band');g().fillRect(x0+(x1-x0)*E.LO/100,ty-3,(x1-x0)*(E.HI-E.LO)/100,14)}
  pen.put('← '+d[1],x0-14,ty+24,A.narrow?12:13,hue('soft'),'left',700);pen.put(d[2]+' →',x1+14,ty+24,A.narrow?12:13,hue('soft'),'right',700);
  g().beginPath();g().arc(hx,ty+4,14,0,7);g().fillStyle=ok?hue('good'):hue('char');g().fill();g().strokeStyle=hue('card');g().lineWidth=3;g().stroke();
  zones.push({kind:'dial',i,x:x0-14,y:ty-22,w:x1-x0+28,h:44,x0,x1})})}
function judgeDial(i){const d=E.DIAL[i],v=S.pos[i];if(inBand(v))return speak(`${d[0]}: ${d[5]} That is the mean between ${d[1].toLowerCase()} and ${d[2].toLowerCase()}.`);
 speak(v<E.LO?`Too little: that is ${d[1].toLowerCase()}. Move towards the middle.`:`Too much: that is ${d[2].toLowerCase()}. More is not always better.`,true)}
function nudge(i,by){if(A.step!==3)return;S.pos[i]=Math.max(0,Math.min(100,S.pos[i]+by));judgeDial(i)}
/* ---------- scene 4: do the lenses agree? ---------- */
function caseScene(y){if(S.k>=E.CASES.length)return pen.block(E.MSG.judged,12,y+20,A.W-24,16,hue('good'),'center',800);
 const C=E.CASES[S.k],px=A.narrow?15:16;let yy=pen.block(`Case ${S.k+1} of 3: ${C.q}`,12,y+4,A.W-24,px,null,'left',800)+8;const bh=A.narrow?48:52,by=A.H-bh-10,room=(by-10-yy)/3;
 E.LENS.forEach(([k,name],i)=>{const z={x:12,y:yy+i*room,w:A.W-24,h:room-6},open=S.seen[i];pen.box(z,hue('card'),hue(k),2.5,10);
  pen.put(name,z.x+10,z.y+14,A.narrow?14:15,hue(k),'left',800);pen.block(open?C.v[i]:'Tap to see this lens\'s answer',z.x+10,z.y+24,z.w-20,A.narrow?13:14,open?hue('ink'):hue('soft'),'left',open?700:600);zones.push({kind:'reveal',i,...z})});
 const w=(A.W-34)/2;[['They agree',true],['They disagree',false]].forEach(([t,v],i)=>{const z={x:12+i*(w+10),y:by,w,h:bh};pen.box(z,hue('card'),hue('rim'),2.5,12);pen.put(t,z.x+w/2,by+bh/2,A.narrow?16:18,null,'center',800);zones.push({kind:'verdict',v,...z})})}
function reveal(i){if(A.step!==4||S.k>=E.CASES.length)return;S.seen[i]=true;speak(`${E.LENS[i][1]}: ${E.CASES[S.k].v[i]}`)}
function verdict(v){if(A.step!==4||S.k>=E.CASES.length)return;if(!S.seen.every(Boolean))return speak(E.MSG.tapAll,true);const C=E.CASES[S.k];
 if(v!==C.agree)return speak(C.agree?E.MSG.agreeNo:E.MSG.agreeYes,true);
 S.k++;S.seen=[false,false,false];speak(C.agree?E.MSG.okAgree:E.MSG.okSplit)}
function chalArt(y){const lh=A.narrow?112:104;lensRow(y+8,lh);const Q=E.QS[qn%E.QS.length]||E.QS[0],px=A.narrow?16:18,top=y+lh+20;
 const z={x:12,y:top,w:A.W-24,h:pen.tall(Q.q,A.W-48,px,800)+24};pen.box(z,hue('card'),hue('rim'),2,12);pen.block(Q.q,24,top+12,A.W-48,px,null,'left',800);
 if(S.got){const t='✓ '+S.got,b={x:12,y:z.y+z.h+12,w:A.W-24,h:pen.tall(t,A.W-48,px,800)+24};pen.box(b,hue('goodbg'),hue('good'),3,12);pen.block(t,24,b.y+12,A.W-48,px,hue('ink'),'left',800)}}
function draw(){zones=[];g().fillStyle=hue('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
 if(s===0)sortScene(y);else if(s===1)sumScene(y);else if(s===2)kantScene(y);else if(s===3)dialScene(y);else if(s===4)caseScene(y);else chalArt(y);A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>isIn(p,q));if(!z)return false;grip={...z,x:null,y:null,sx:p.x,sy:p.y};return true}
function move(p){if(!grip)return;if(grip.x==null&&Math.hypot(p.x-grip.sx,p.y-grip.sy)<8)return;grip.x=p.x;grip.y=p.y;
 if(grip.kind==='dial')S.pos[grip.i]=Math.round(100*Math.max(0,Math.min(1,(p.x-grip.x0)/(grip.x1-grip.x0))));A.redraw()}
function up(p){const z=grip;grip=null;if(!z)return;const moved=z.x!=null,hitAt=k=>zones.find(q=>q.kind===k&&isIn(p,q));
 if(z.kind==='lens')return place(z.i);if(z.kind==='card'){const L=moved&&hitAt('lens');if(L)return place(L.i);A.redraw();return moved&&speak('Drop the card on one of the three lenses.',true)}
 if(z.kind==='plan')return choose(z.i);if(z.kind==='stop')return look(z.i);
 if(z.kind==='knob'){const[x0,x1]=S.track,t=Math.round(2*Math.max(0,Math.min(1,(p.x-x0)/(x1-x0))));return look(t)}
 if(z.kind==='act'){if(!moved||hitAt('machine'))return feed(z.i);A.redraw();return speak('Drop the action in the test machine.',true)}
 if(z.kind==='dial'){S.pos[z.i]=Math.round(100*Math.max(0,Math.min(1,(p.x-z.x0)/(z.x1-z.x0))));return judgeDial(z.i)}
 if(z.kind==='reveal')return reveal(z.i);if(z.kind==='verdict')return verdict(z.v)}
/* ---------- buttons for everything ---------- */
function rebuild(){if(!pad)return;pad.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(s===0)E.LENS.forEach((L,i)=>add(`Put in ${L[1]}`,()=>place(i)));
 if(s===1){E.WHEN.forEach((n,i)=>add(`Look: ${n}`,()=>look(i)));E.PLAN.forEach((P,i)=>add(`Choose: ${P.name}`,()=>choose(i)))}
 if(s===2)E.ACTS.forEach((a,i)=>add(`Test: ${a[0]}`,()=>feed(i)));
 if(s===3)E.DIAL.forEach((d,i)=>{add(`${d[0]}: less`,()=>nudge(i,-6));add(`${d[0]}: more`,()=>nudge(i,6))});
 if(s===4){E.LENS.forEach((L,i)=>add(`Show the ${L[1]} answer`,()=>reveal(i)));add('They agree',()=>verdict(true));add('They disagree',()=>verdict(false))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Ask which question the reason answers: what happens, which duty, or what a good person would do.';
 if(tag==='dutyout'||tag==='charout')m='It talks about how many people end up better off. That is the Outcomes lens.';
 if(tag==='outduty'||tag==='charduty')m='It keeps the promise even when breaking it would turn out better. Putting the duty first is the Duties lens.';
 if(tag==='outchar'||tag==='dutychar')m='It asks what kind of person to be, not what happens or which rule. That is the Character lens.';
 if(tag==='law')m='Duties are moral rules. A law can be unjust: people who broke unfair laws in protest said duty demanded it.';
 if(tag==='intent')m='Consequentialism judges what actually happens, not what you meant. And the harm of the means is counted too.';
 if(tag==='selfish')m='On the outcomes lens everyone affected counts equally. You count, but no more than anyone else.';
 if(tag==='feel')m='Aristotle said virtues are habits trained by practice, guided by practical wisdom, not by feelings alone.';
 if(tag==='crowd')m='A vote tells you what people think, not what is right. Each lens asks for reasons.';
 if(tag==='outtest')m='Kant\'s test is not about what you gain. If everyone did it, the queue would collapse, so the rule fails.';
 if(tag==='onlyme')m='Kant asks what would happen if everyone acted on your rule, not just you. You are making an exception for yourself.';
 if(tag==='onlyone')m='No framework has been proved right. Each has strengths and hard cases, so careful thinkers use more than one.';
 return m}
function ask(){qn++;S.got=null;const Q=E.QS[qn%E.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>check(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: the three lenses. '+Q.q);A.redraw()}
function check(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);if(ok)S.got=Q.a;ok?A.win():A.sound.miss();A.redraw();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){tick++;grip=null;for(const k in S)delete S[k];Object.assign(S,{k:0,when:0,pick:null,tested:[],last:null,pos:E.DIAL.map(d=>d[4]),seen:[false,false,false],msg:null,bad:false,track:[0,1],test:()=>{}})}
function enter(i){wipe();c.say(E.SAY[i]);A.cv.setAttribute('aria-label',E.SAY[i]);S.test=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(E.DONE[i]+A.reveal(i))};rebuild();A.redraw()}
/* Show me: the moves that solve each scene, spaced out so they can be watched */
function demo(i){STEPS[i].go();const t0=tick,later=(k,f)=>setTimeout(()=>{if(t0===tick)f()},(k+1)*300);
 if(i===0)E.SORT.forEach((r,k)=>later(k,()=>place(E.SORT[S.k][1])));if(i===1){later(0,()=>look(1));later(1,()=>look(2));later(2,()=>choose(0))}
 if(i===2)E.ACTS.forEach((_,k)=>later(k,()=>feed(k)));if(i===3)E.DIAL.forEach((_,k)=>later(k,()=>{S.pos[k]=50;judgeDial(k)}));
 if(i===4){let n=0;E.CASES.forEach(C=>{[0,1,2].forEach(j=>later(n++,()=>reveal(j)));later(n++,()=>verdict(C.agree))})}}
const STEPS=[
{h:'Three lenses',p:'Ethics asks what we ought to do. Three big frameworks each ask a different question about the same choice.',
 task:'Sort all 6 reasons',show:()=>demo(0),go:()=>enter(0)},
{h:'Outcomes: count everyone',p:'Consequentialism judges an act by what it does to everyone affected, now and later.',
 predict:{q:'On the outcomes lens, does Jay\'s own happiness count?',opts:['No: only other people count','Yes: everyone affected counts equally, Jay too'],ans:1},
 task:'Look a month ahead and pick the better plan',show:()=>demo(1),go:()=>enter(1)},
{h:'Duties: Kant\'s tests',p:'Deontology says some acts are wrong even when they turn out well. Kant asked: could everyone act on your rule?',
 predict:{q:'A man with a knife asks where your friend is hiding. On Kant\'s view, may you lie to him?',opts:['Yes: saving a life comes first','No: Kant said never lie, even then'],ans:1},
 task:'Test all 4 actions',show:()=>demo(2),go:()=>enter(2)},
{h:'Character: the middle way',p:'Virtue ethics asks what a good person would do. Aristotle said each virtue sits between two vices.',
 predict:{q:'Is more courage always better?',opts:['Yes: the braver the better','No: too much becomes rashness'],ans:1},
 task:'Set all 3 dials to the virtue',show:()=>demo(3),go:()=>enter(3)},
{h:'When lenses disagree',p:'Try three cases. Do the lenses point the same way?',
 predict:{q:'In everyday choices, do the three lenses usually clash?',opts:['Yes: they almost always clash','No: they often agree and split on hard cases'],ans:1},
 task:'Judge all 3 cases',show:()=>demo(4),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.6,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;rebuild()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});rebuild()}}).start()})})();
