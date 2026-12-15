/* Flagship – Is it fair? Equal shares, taking turns and what someone needs (Personal & Social, ages 6-7).
   Scenes: deal strawberries onto plates until the shares are equal, with spare ones in a jar; drag turn bars on one
   scooter until the turns are the same and pick who goes first today; give a plaster, a step, help or water to the
   child who needs it; sort cards into Fair and Not fair; and pick the calm words (or a grown-up) when something is
   not fair. Every canvas action has a button twin and every result is read out. Data and sources: fairshare_art.js. */
(()=>{const {TONE,FONT,KIDS,SHARE,TURNS,NEED,SORT,SAYIT,HEAD,SAY,DONE,QS}=FSKIT;
VIS.reg('flagfairshare',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,drag=null,hot=[];const R={};
const ink=k=>TONE[k][A.col.dark?1:0],ctx=()=>A.ctx,over=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const LISTS=[SHARE,TURNS,NEED,SORT,SAYIT],cur=()=>{const L=LISTS[A.step];return L&&L[R.i]};
/* every round of this scene finished? */
function sceneDone(){return A.step<5&&R.i>=LISTS[A.step].length}
/* say what happened: canvas note, live region, canvas label, fresh buttons, then test the task */
function speak(t,bad){R.msg=t;R.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();R.test()}
function begin(){const r=cur();R.given=[];R.drop=null;if(!r)return;if(A.step===0){R.bowl=r.n;R.plates=r.who.map(()=>0);R.jar=0}if(A.step===1&&r.kind==='bars')R.min=r.min.slice()}
const same=L=>L.every(v=>v===L[0]),list=(who,L)=>who.map((n,j)=>`${n} ${L[j]}`).join(', ');
/* ---------- scene 0: share the strawberries ---------- */
function give(j){const r=cur();if(!r||A.step!==0)return;if(!R.bowl)return speak('The bowl is empty. Tap a strawberry on a plate to put it back.',true);
 R.bowl--;R.plates[j]++;judgeShare(j)}
function takeBack(j){if(A.step!==0||!R.plates[j])return;R.plates[j]--;R.bowl++;speak(`Put back. ${list(cur().who,R.plates)}. Bowl: ${R.bowl}.`)}
function toJar(){const r=cur();if(!r||A.step!==0||!R.bowl)return;const k=r.who.length;if(R.bowl>=k)return speak(`There are ${R.bowl} left: enough for one more each. Share them out first.`,true);
 if(!same(R.plates))return speak('Make the plates equal first, then put the spare one in the jar.',true);R.bowl--;R.jar++;judgeShare(-1)}
/* is the share fair yet? */
function judgeShare(j){const r=cur(),k=r.who.length,top=Math.max(...R.plates);
 if(!R.bowl&&same(R.plates)){R.i++;const each=top,jar=R.jar;begin();return speak(`Fair! ${each} each${jar?`, and ${jar} in the jar for later`:''}.`)}
 const q=Math.floor(r.n/k);if(j>=0&&R.plates[j]>q)return speak(`${r.who[j]} has ${R.plates[j]}, more than a fair share of ${q}. Tap it to put it back. Spare ones go in the jar.`,true);
 if(!R.bowl)return speak(`Not fair yet: ${list(r.who,R.plates)}. Tap a strawberry to put it back.`,true);
 if(R.bowl<k&&same(R.plates))return speak(`${R.bowl} left: not enough for one each. What is fair? Put ${R.bowl>1?'them':'it'} in the jar.`);
 speak(`${list(r.who,R.plates)}. Bowl: ${R.bowl}.`)}
/* ---------- scene 1: turns on the scooter ---------- */
function setMin(j,v){const r=cur();if(!r||A.step!==1||r.kind!=='bars')return;R.min[j]=Math.max(1,Math.min(6,v));if(same(R.min)){R.i++;const m=R.min[0];begin();return speak(`Fair: ${m} minute${m>1?'s':''} each on the scooter.`)}
 speak(`${list(r.who,R.min.map(v=>v+' min'))}. Not the same yet.`)}
function goFirst(j){const r=cur();if(!r||A.step!==1||r.kind!=='first')return;if(r.who[j]===r.was)return speak(`${r.was} went first yesterday. Today someone else should go first.`,true);R.i++;begin();speak(`Fair: ${r.who[j]} goes first today, because ${r.was} went first yesterday.`)}
/* ---------- scene 2: who needs it? ---------- */
function hand(j){const r=cur();if(!r||A.step!==2)return;const nm=r.who[j];if(R.given.includes(j))return speak(`${nm} already has it.`,true);
 if(!r.need.includes(j))return speak(`${nm} does not need ${r.thing==='help with a coat'?'help':'a '+r.thing}. ${r.need.length>1?'':'Give it to the one who needs it.'}`,true);
 R.given.push(j);if(r.need.every(k=>R.given.includes(k))){R.i++;begin();return speak(r.need.length>1?'Fair: they all ran, so they all need water.':`Fair: ${nm} has ${r.state[j]}, so ${nm} needs it. The others do not.`)}
 speak(`Yes, ${nm} needs water. Who else ran?`)}
/* ---------- scene 3: fair or not fair ---------- */
function bin(k){const r=cur();if(!r||A.step!==3)return;if(k===r[1]){R.i++;begin();return speak(`${k?'Not fair':'Fair'}. ${r[2]}`)}speak(`Look again. ${r[2]}`,true)}
/* ---------- scene 4: what to say ---------- */
function pick(j){const r=cur();if(!r||A.step!==4)return;const tag=r.c[j][1];if(tag==='ok'){R.i++;begin();return speak(R.i<3?'Yes! Calm words and a fix help everyone.':'Yes! When asking nicely does not work, a grown-up can help.')}speak(why(tag),true)}
/* ---------- drawing ---------- */
function rr(z,fill,edge,lw,rad){A.paint.rrect(z.x,z.y,z.w,z.h,rad||12);ctx().fillStyle=fill;ctx().fill();if(edge){ctx().strokeStyle=edge;ctx().lineWidth=lw||2;ctx().stroke()}}
function say(t,x,y,px,cl,al,wt){const k=ctx();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=cl||ink('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function fold(t,w,px){const k=ctx(),out=[''];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const L=out.length-1,try_=out[L]?out[L]+' '+s:s;if(out[L]&&k.measureText(try_).width>w)out.push(s);else out[L]=try_}return out}
function banner(){const px=A.narrow?16:18,i=Math.min(A.step,4),ok=sceneDone(),t=A.step===5?'Challenge: what is fair?':ok?DONE[i]:HEAD[i],L=fold(t,A.W-36,px),h=L.length*(px+6)+12;
 rr({x:8,y:6,w:A.W-16,h},ok?ink('goodbg'):ink('card'),ok?ink('good'):ink('rim'),ok?3:1.5);L.forEach((s,j)=>say(s,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(R.msg&&!ok&&A.step<5){fold(R.msg,A.W-24,px-2).slice(0,3).forEach(s=>{say(s,12,y+px/2,px-2,R.bad?ink('warn'):ink('good'),'left',700);y+=px+3});y+=2}return y}
/* a child h tall, feet at y+h; the name (and any problem) is written under */
function kid(nm,x,y,h,note){const k=ctx(),[skin,hair,top,style]=KIDS[nm],r=h*.17,hy=y+r+2;k.fillStyle=ink('soft');k.fillRect(x-h*.11,y+h*.68,h*.08,h*.3);k.fillRect(x+h*.03,y+h*.68,h*.08,h*.3);
 k.fillStyle=top;A.paint.rrect(x-h*.19,hy+r*.9,h*.38,h*.4,h*.07);k.fill();if(style==='bunches'){k.fillStyle=hair;[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*1.1,hy,r*.42,0,7);k.fill()})}
 k.fillStyle=skin;k.beginPath();k.arc(x,hy,r,0,7);k.fill();k.fillStyle=hair;if(style==='curly')for(let a=-2.7;a<=-.4;a+=.45){k.beginPath();k.arc(x+Math.cos(a)*r*.9,hy+Math.sin(a)*r*.9,r*.3,0,7);k.fill()}else{k.beginPath();k.arc(x,hy,r*1.03,Math.PI*1.08,Math.PI*1.92);k.fill()}
 k.fillStyle='#111827';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*.36,hy-r*.05,r*.11,0,7);k.fill()});k.strokeStyle='#111827';k.lineWidth=2;k.beginPath();k.arc(x,hy+r*.25,r*.34,.35,Math.PI-.35);k.stroke();
 if(note==='cut knee'){k.fillStyle=ink('hurt');k.fillRect(x+h*.03,y+h*.8,h*.08,h*.06)}if(note==='arm in a sling'){k.fillStyle='#ffffff';k.beginPath();k.moveTo(x-h*.2,hy+r*1.2);k.lineTo(x+h*.12,hy+r*2.6);k.lineTo(x-h*.2,hy+r*2.8);k.closePath();k.fill();k.strokeStyle=ink('rim');k.stroke()}
 say(nm,x,y+h+11,A.narrow?14:15,ink('soft'),'center',700);if(note)fold(note,h*1.5,12).forEach((s,j)=>say(s,x,y+h+27+j*14,12,ink('warn'),'center',700))}
function berry(x,y,s){const k=ctx();k.fillStyle=ink('berry');k.beginPath();k.moveTo(x,y+s);k.quadraticCurveTo(x-s*1.1,y,x-s*.6,y-s*.5);k.lineTo(x+s*.6,y-s*.5);k.quadraticCurveTo(x+s*1.1,y,x,y+s);k.fill();k.fillStyle=ink('leaf');k.fillRect(x-s*.5,y-s*.75,s,s*.3)}
function heap(n,cx,cy,w,s){const per=Math.max(1,Math.floor(w/(s*2.4)));for(let j=0;j<n;j++)berry(cx+((j%per)-(Math.min(n,per)-1)/2)*s*2.4,cy+Math.floor(j/per)*s*2.2,s)}
function shareScene(y){const r=cur(),k=r.who.length,col=(A.W-16)/k,s=A.narrow?7:9,bw=Math.min(190,A.W*.48),jw=Math.min(110,A.W*.28);
 const bz={x:12,y:y,w:bw,h:62};rr(bz,ink('plate'),ink('rim'),2,30);heap(R.bowl,bz.x+bw/2,y+18,bw-20,s);say(`Bowl: ${R.bowl}`,bz.x+bw/2,y+74,13,ink('soft'),'center',700);hot.push({kind:'bowl',...bz});
 const jz={x:A.W-jw-12,y:y,w:jw,h:62};rr(jz,ink('card'),ink('jar'),3,10);heap(R.jar,jz.x+jw/2,y+22,jw-16,s);say(`Jar: ${R.jar}`,jz.x+jw/2,y+74,13,ink('soft'),'center',700);hot.push({kind:'jar',...jz});
 const ky=y+92,h=Math.min(86,A.H-ky-150);r.who.forEach((nm,j)=>{const x=8+col*(j+.5);kid(nm,x,ky,h);const pz={x:x-col/2+5,y:ky+h+22,w:col-10,h:A.H-ky-h-34};rr(pz,ink('plate'),ink('rim'),2,18);
  heap(R.plates[j],x,pz.y+16,pz.w-10,s);say(String(R.plates[j]),x,pz.y+pz.h-14,16,ink('ink'));hot.push({kind:'plate',j,...pz})})}
function turnScene(y){const r=cur();if(r.kind==='first'){say(`Yesterday ${r.was} went first. Who should go first today? Tap a child.`,A.W/2,y+14,A.narrow?14:16,ink('soft'),'center',700);
  const col=(A.W-16)/3,h=Math.min(120,A.H-y-90);r.who.forEach((nm,j)=>{const x=8+col*(j+.5);kid(nm,x,y+40,h);hot.push({kind:'first',j,x:x-col/2+4,y:y+34,w:col-8,h:h+30})});return}
 const x0=A.narrow?64:84,unit=(A.W-x0-34)/6,rowH=Math.min(92,(A.H-y-40)/3);r.who.forEach((nm,j)=>{const ty=y+j*rowH,cy=ty+rowH/2;kid(nm,x0/2-2,ty+4,rowH-34);
  const e=x0+R.min[j]*unit;rr({x:x0,y:cy-14,w:e-x0,h:28},ink('bar'),null,0,8);const lab=`${R.min[j]} min`;e-x0>64?say(lab,x0+8,cy,14,A.col.dark?'#0f172a':'#ffffff','left'):say(lab,e+24,cy,14,ink('ink'),'left');ctx().fillStyle=ink('card');ctx().strokeStyle=ink('tap');ctx().lineWidth=4;ctx().beginPath();ctx().arc(e,cy,17,0,7);ctx().fill();ctx().stroke();
  hot.push({kind:'bar',j,x0,unit,x:x0,y:cy-26,w:A.W-x0,h:52})});for(let m=1;m<=6;m++)say(String(m),x0+m*unit,y+3*rowH+6,12,ink('soft'),'center',700);say('minutes',x0,y+3*rowH+6,12,ink('soft'),'right',700)}
function thingTile(r,x,y){const z={x:x-70,y,w:140,h:52};rr(z,ink('tapbg'),ink('tap'),3);say(r.thing==='water'?'Water':r.thing==='help with a coat'?'Help':cap(r.thing),x,y+26,18);return z}
const cap=t=>t[0].toUpperCase()+t.slice(1);
function needScene(y){const r=cur(),col=(A.W-16)/3,h=Math.min(110,A.H-y-140);r.who.forEach((nm,j)=>{const x=8+col*(j+.5);kid(nm,x,y+4,r.state[j]==='too short to reach the sink'?h*.78:h,r.state[j]);
  if(R.given.includes(j))say('✓ '+(r.thing==='help with a coat'?'help':r.thing),x,y+h+62,14,ink('good'));hot.push({kind:'kid',j,x:x-col/2+4,y,w:col-8,h:h+50})});
 const at=drag&&drag.kind==='thing'&&drag.x!=null?{x:drag.x,y:drag.y-26}:{x:A.W/2,y:Math.min(A.H-64,y+h+96)};hot.push({kind:'thing',...thingTile(r,at.x,at.y)})}
function sortScene(y){if(R.i>=SORT.length)return;const r=SORT[R.i],bw=(A.W-36)/2,bh=A.narrow?80:88,by=A.H-bh-12;[['Fair',0],['Not fair',1]].forEach(([t,k],j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:bh};rr(z,ink('card'),ink('tap'),3);say(t,z.x+bw/2,by+bh/2,A.narrow?18:20);hot.push({kind:'bin',k,...z})});
 const cw=Math.min(320,A.W-40),L=fold(r[0],cw-24,A.narrow?17:19),ch=L.length*24+26,base=drag&&drag.kind==='card'&&drag.x!=null?{x:drag.x-cw/2,y:drag.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...base,w:cw,h:ch};
 rr(z,ink('goodbg'),ink('rim'),2.5);L.forEach((s,q)=>say(s,z.x+cw/2,z.y+ch/2+(q-(L.length-1)/2)*24,A.narrow?17:19));hot.push({kind:'card',...z});say(`${R.i+1} of ${SORT.length}`,A.W-12,y+4,14,ink('soft'),'right',700)}
function sayScene(y){const r=cur(),px=A.narrow?15:17,L=fold(r.p,A.W-40,px);L.forEach((s,j)=>say(s,A.W/2,y+10+j*(px+6),px,ink('ink')));let yy=y+L.length*(px+6)+18;const bh=A.narrow?60:62;
 r.c.forEach(([t],j)=>{const z={x:16,y:yy,w:A.W-32,h:bh};rr(z,ink('tapbg'),ink('tap'),2.5,18);fold(t,A.W-60,px).forEach((s,q,F)=>say(s,A.W/2,yy+bh/2+(q-(F.length-1)/2)*(px+4),px));hot.push({kind:'say',j,...z});yy+=bh+10})}
function quizScene(y){const Q=QS[qi%QS.length]||QS[0],col=(A.W-16)/Q.w.length,h=Math.min(120,A.H-y-80);Q.w.forEach((nm,j)=>kid(nm,8+col*(j+.5),y+8,h));const ty=Math.min(A.H-56,y+h+48),z={x:A.W/2-80,y:ty,w:160,h:44};rr(z,ink('tapbg'),ink('tap'),2.5);say(cap(Q.t),A.W/2,ty+22,17)}
function allDone(y){const s=Math.min(A.step,4),px=A.narrow?15:17;say('All done ✓',A.W/2,y+20,19,ink('good'));fold(DONE[s],A.W-30,px).forEach((t,j)=>say(t,A.W/2,y+54+j*(px+10),px))}
function draw(){hot=[];ctx().fillStyle=ink('bg');ctx().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
 if(s===5)quizScene(y);else if(sceneDone())allDone(y);else{if(s!==3)say(`${R.i+1} of ${LISTS[s].length}`,A.W-12,y-2,13,ink('soft'),'right',700);[shareScene,turnScene,needScene,sortScene,sayScene][s](y+12)}A.fx.draw(ctx())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4||sceneDone())return false;const z=hot.slice().reverse().find(q=>over(p,q));if(!z)return false;drag={kind:z.kind,z,x0:p.x,y0:p.y,x:null,y:null};return true}
function move(p){if(!drag)return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;drag.x=p.x;drag.y=p.y;const z=drag.z;
 if(drag.kind==='bar'){const v=Math.round((p.x-z.x0)/z.unit);if(v!==R.min[z.j]&&v>=1&&v<=6){R.min[z.j]=v;A.redraw()}return}A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z,tap=d.x==null,target=k=>hot.find(q=>q.kind===k&&over(p,q));
 if(d.kind==='plate'){if(tap)return takeBack(z.j);return A.redraw()}
 if(d.kind==='bowl'){if(tap)return speak('Tap a plate to give that child one, or drag a strawberry onto a plate.');const t=target('plate');if(t)return give(t.j);if(target('jar'))return toJar();return A.redraw()}
 if(d.kind==='jar'){if(tap)return toJar();return A.redraw()}
 if(d.kind==='bar'){return setMin(z.j,tap?Math.round((p.x-z.x0)/z.unit):R.min[z.j])}
 if(d.kind==='first')return tap&&goFirst(z.j);
 if(d.kind==='kid')return tap&&hand(z.j);
 if(d.kind==='thing'){const t=target('kid');if(t&&!tap)return hand(t.j);A.redraw();return speak('Drop it on the child who needs it, or tap that child.',true)}
 if(d.kind==='bin')return tap&&bin(z.k);
 if(d.kind==='card'){if(tap)return A.redraw();const t=target('bin');if(t)return bin(t.k);A.redraw();return speak('Drop the card in a box.',true)}
 if(d.kind==='say')return tap&&pick(z.j);A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const s=A.step,r=cur();if(s>4)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(r&&s===0){r.who.forEach((nm,j)=>b(`Give ${nm} one`,()=>give(j)));r.who.forEach((nm,j)=>b(`Take one back from ${nm}`,()=>takeBack(j)));b('Put one in the jar',toJar)}
 if(r&&s===1&&r.kind==='bars')r.who.forEach((nm,j)=>{b(`${nm}: 1 minute less`,()=>setMin(j,R.min[j]-1));b(`${nm}: 1 minute more`,()=>setMin(j,R.min[j]+1))});
 if(r&&s===1&&r.kind==='first')r.who.forEach((nm,j)=>b(`${nm} goes first`,()=>goFirst(j)));
 if(r&&s===2)r.who.forEach((nm,j)=>b(`Give it to ${nm}`,()=>hand(j)));
 if(r&&s===3){b('Fair',()=>bin(0));b('Not fair',()=>bin(1))}
 if(r&&s===4)r.c.forEach(([t],j)=>b(t,()=>pick(j)));
 b('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Ask: does everyone want it the same, or does someone need it more?';
 if(tag==='first')m='Getting there first or asking first does not make it yours. Share it or take turns.';
 if(tag==='more')m='That gives one child more for no reason. Equal shares are fair here.';
 if(tag==='same')m='Fair is not always the same. Give a needed thing to the one who needs it.';
 if(tag==='none')m='Zak needs it to reach. Leaving everyone out does not help anyone.';
 if(tag==='grab')m='Grabbing or pushing can hurt, and then nobody has fun. Use calm words first.';
 if(tag==='loud')m='Shouting and calling names makes it worse. Say it calmly and ask for a fix.';
 if(tag==='quiet')m='Your feelings matter too. Say it calmly so it can be fixed, or ask a grown-up.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label',`Challenge picture: ${Q.w.join(', ')} and ${Q.t}. ${Q.q}`);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){gen++;drag=null;for(const k in R)delete R[k];Object.assign(R,{i:0,msg:null,bad:false,given:[],test:()=>{}})}
function open(i){wipe();begin();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 R.test=()=>{if(A.step===i&&!A.isDone&&sceneDone()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
/* Show me: the fair moves, one at a time */
function demo(i){STEPS[i].go();const g=gen,acts=[];
 LISTS[i].forEach(r=>{if(i===0){const k=r.who.length,q=Math.floor(r.n/k);for(let t=0;t<q*k;t++)acts.push(()=>give(t%k));for(let t=q*k;t<r.n;t++)acts.push(toJar)}
  if(i===1&&r.kind==='bars')r.who.forEach((_,j)=>acts.push(()=>setMin(j,3)));if(i===1&&r.kind==='first')acts.push(()=>goFirst(r.who.findIndex(n=>n!==r.was)));
  if(i===2)r.need.forEach(j=>acts.push(()=>hand(j)));if(i===3)acts.push(()=>bin(r[1]));if(i===4)acts.push(()=>pick(r.c.findIndex(x=>x[1]==='ok')))});
 const gap=Math.min(300,4800/acts.length);acts.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*gap))}
const STEPS=[
{h:'Share it out',p:'Everyone wants strawberries and nobody needs more. So what is fair?',
 predict:{q:'7 strawberries, 3 children. Each gets 2. What is fair with the last one?',opts:['Give it to Ava: she asked first','Put it in the jar for later'],ans:1},
 task:'Share all 3 bowls fairly',show:()=>demo(0),go:()=>open(0)},
{h:'Take turns',p:'You cannot cut a scooter in half. So take turns.',
 predict:{q:'One scooter and three children. What is fair?',opts:['Whoever gets it first keeps it','Turns of the same time each'],ans:1},
 task:'Make all 3 fair',show:()=>demo(1),go:()=>open(1)},
{h:'What someone needs',p:'Some things are for the person who needs them.',
 predict:{q:'Only Mia has a cut knee. Is it fair that only Mia gets a plaster?',opts:['No: everyone must get one','Yes: Mia is the one who needs it'],ans:1},
 task:'Help all 4',show:()=>demo(2),go:()=>open(2)},
{h:'Fair or not fair?',p:'Fair can mean the same each, turns each, or what each one needs.',
 predict:{q:'Kai has a broken arm, so a grown-up helps him with his coat. Is that fair?',opts:['Not fair: it is not the same','Fair: Kai needs the help'],ans:1},
 task:'Sort all 8 cards',show:()=>demo(3),go:()=>open(3)},
{h:'Say it calmly',p:'When something is not fair, say so and ask for a fix.',
 task:'Choose for all 3',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.test()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});controls()}}).start()})})();
