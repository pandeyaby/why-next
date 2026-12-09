/* Flagship – I, me, my and you: words for who is talking (English, Speaking & Listening, ages 3-4).
   Ava (a child) and Mum take turns to talk in speech bubbles. Five scenes and a challenge: tap who the word I or you
   points to (it shifts with the speaker); drag I into Ava's sentence instead of her own name; drag I before the doing
   word and me after it; drag my or your when the same hat or cup is talked about by its owner or by the other person;
   and give Ava's answer to a you-question ('Do you want milk?' 'Yes, I do'). Slips are the documented ones: own name
   for I, me for I (Rispoli 1998), and copying the grown-up's you or your (pronoun reversal, Chiat 1982).
   Sources: DfE Development Matters 2021 (3 and 4 year olds, Communication and Language); Rispoli 1998 JSLHR 41;
   Chiat 1982 Journal of Child Language 9; Evans and Demuth 2012 First Language 32. */
(()=>{const PEOPLE=[{e:'🧒',n:'Ava'},{e:'👩',n:'Mum'}],FONT='px system-ui,-apple-system,Segoe UI,sans-serif',
 TONE={ink:['#0f172a','#f1f5f9'],ok:['#15803d','#86efac'],no:['#b91c1c','#fca5a5'],line:['#64748b','#94a3b8'],pick:['#1d4ed8','#93c5fd'],
  bub:['#ffffff','#1e293b'],talk:['#fef3c7','#422006'],okfill:['#dcfce7','#14532d'],nofill:['#fee2e2','#450a0a'],bg:['#fafaf9','#0f172a']};
/* scene 0: who does the word point to? [speaker, sentence, question, answer person, why] */
const POINT=[[0,'I want the ball.','Who wants the ball?',0,'Ava is talking, so I means Ava.'],
 [1,'I am hungry.','Who is hungry?',1,'Mum is talking now, so I means Mum.'],
 [1,'You can have a turn.','Who gets a turn?',0,'Mum is talking to Ava, so you means Ava.'],
 [0,'You are tall!','Who is tall?',1,'Ava is talking to Mum, so you means Mum.']];
/* gap scenes: [speaker, before gap, after gap, right word, slip for each wrong word] */
const NAME=[[0,'','want a drink.','I'],[0,'','can jump.','I'],[0,'','am three.','I'],[0,'','like dogs.','I']];
const NAMEW=['I','Ava','You'];
const CASE=[[0,'','want a turn.','I'],[0,'Help','!','me'],[0,'Look at','!','me'],[0,'','can hop.','I'],[0,'Give it to','.','me'],[0,'','did it!','I']];
const CASEW=['I','me'];
/* scene 3: [speaker, before, after, right, owner, thing] */
const OWN=[[0,'This is','hat.','my',0,'👒'],[1,'Put on','hat, Ava.','your',0,'👒'],[1,'This is','cup.','my',1,'☕'],[0,'Here is','cup, Mum.','your',1,'☕']];
const OWNW=['my','your'];
/* scene 4: Mum asks, Ava answers: [question, replies [text, tag]] with the right reply first */
const ASKS=[['Do you want milk?',[['Yes, I do.','ok'],['Yes, you do.','rev'],['Yes, Ava does.','name']]],
 ['Is this your teddy?',[['Yes, it is my teddy.','ok'],['Yes, it is your teddy.','rev'],['Yes, it is me teddy.','case']]],
 ['Can you see me?',[['Yes, I can see you.','ok'],['Yes, you can see me.','rev'],['Yes, me see you.','case']]]];
const ASKWHY={rev:'That copies Mum. Ava talks about herself, so she says I or my, not you or your.',name:'Ava is talking about herself, so she says I, not Ava.',case:'Me does not go before a doing word, and it is my teddy, not me teddy.'};
const TOP=['Who does the word point to? Tap Ava or Mum.','Ava talks about herself. Drag the word she says into the gap.','I or me? Drag the right word into the gap.',
 'My or your? Look who is talking and whose it is.','Mum asks Ava. Drag Ava\'s answer into her bubble.'];
const SAY=['Ava on the left and Mum on the right. One of them says a sentence, and you tap the person the word points to.',
 'Ava says a sentence with a gap at the start. Word tiles below: I, Ava and You.','Ava says a sentence with a gap. Word tiles below: I and me.',
 'Ava or Mum talks about a hat or a cup, with a gap before it. Word tiles below: my and your.','Mum asks Ava a question. Three answers below for Ava to say.'];
const DONE=['I means the one talking. You means the one they talk to.','Ava says I about herself, not her name.','I comes before the doing word. Me comes after.',
 'The same hat is my hat to Ava and your hat to Mum.','Ava answered with I and my, not by copying you.'];
const QS=[{q:'Ava wants a biscuit. What does she say?',a:'I want a biscuit.',o:[['Me want a biscuit.','case'],['Ava want a biscuit.','name']]},
 {q:'Dad asks, "Do you like cake?" Ava likes cake. What does she say?',a:'Yes, I do.',o:[['Yes, you do.','rev'],['Yes, me do.','case']]},
 {q:'Ava fell over. What does she say to Mum?',a:'Help me!',o:[['Help I!','after'],['Help you!','rev']]},
 {q:'Mum says, "Here is your coat." Ava holds up the coat. What does Ava say?',a:'This is my coat.',o:[['This is your coat.','rev'],['This is me coat.','case']]},
 {q:'Mum says, "I am sleepy." Who is sleepy?',a:'Mum',o:[['Ava','point'],['Both of them','point']]}];
function oops(tag){let m='Look at who is talking, and whose it is.';
 if(tag==='case')m='Me does not go first. Say I before a doing word, and my for things that are yours.';
 if(tag==='name')m='When you talk about yourself, say I, not your own name.';
 if(tag==='rev')m='That copies the grown-up. When you answer, you mean yourself, so say I or my.';
 if(tag==='after')m='After help, the word is me: help me.';
 if(tag==='point')m='I means the one who is talking. Mum is talking, so Mum is sleepy.';
 return m}
VIS.reg('flagime',c=>{c.fig.classList.add('young');
let A,bar,quiz,qi=-1,gen=0,drag=null,zones=[];const st={};
const KIND=['point','name','case','own','ask','quiz'];
const tone=k=>TONE[k][A.col.dark?1:0],inBox=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
function note(t,bad){st.note=t;st.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);tools();A.redraw();st.finish()}
const LIST={name:NAME,case:CASE,own:OWN};
const WORDS={name:NAMEW,case:CASEW,own:OWNW};
/* scene 0: tap person w */
function point(w){const R=POINT[st.n];if(!R)return;if(w!==R[3]){st.wrong=w;return note(`Not ${PEOPLE[w].n}. ${R[4]}`,true)}st.n++;st.wrong=null;note(`Yes, ${PEOPLE[w].n}. ${R[4]}`)}
/* gap scenes: put word w in the gap */
function fill(w){const k=KIND[A.step],R=LIST[k][st.n],W=WORDS[k];if(!R)return;const word=W[w];
 if(word!==R[3]){st.wrong=w;let m;
  if(k==='name')m=word==='Ava'?'Ava is talking about herself, so she says I, not Ava.':'You means the one Ava talks to. About herself, she says I.';
  else if(k==='case')m=word==='me'?`The gap is before the doing word, so Ava is the one doing it: I.`:`The gap is after ${R[1].toLowerCase()}, so it happens to Ava: me.`;
  else m=R[4]===R[0]?`${PEOPLE[R[0]].n} is talking about her own ${R[2].split(/[ ,.]/)[0]}, so she says my.`:`It is ${PEOPLE[R[4]].n}'s, and ${PEOPLE[R[0]].n} is talking to ${PEOPLE[R[4]].n}, so it is your.`;
  return note(m,true)}
 st.n++;st.wrong=null;note(`Yes: ${[R[1],R[3],R[2]].join(' ').trim().replace(/ ([!.,])/,'$1')}`)}
/* scene 4: reply r */
function reply(r){const Q=ASKS[st.n];if(!Q)return;const t=Q[1][r][1];if(t!=='ok'){st.wrong=r;return note(ASKWHY[t],true)}st.n++;st.wrong=null;note(`Yes: "${Q[1][r][0]}"`)}
/* ---------- drawing ---------- */
function rr(x,y,w,h,r){const g=A.ctx;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(t,w,f){const g=A.ctx;g.font=f;const out=[];let line='';for(const word of t.split(' ')){const tr=line?line+' '+word:word;if(line&&g.measureText(tr).width>w){out.push(line);line=word}else line=tr}if(line)out.push(line);return out}
function write(t,x,y,px,col,align){const g=A.ctx;g.font=`800 ${px}${FONT}`;g.fillStyle=col||tone('ink');g.textAlign=align||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function face(i,x,y,px,lit,bad){const g=A.ctx;if(lit||bad){g.beginPath();g.arc(x,y,px*.72,0,7);g.fillStyle=bad?tone('nofill'):tone('talk');g.fill();g.lineWidth=3;g.strokeStyle=bad?tone('no'):tone('pick');g.stroke()}
 g.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=tone('ink');g.fillText(PEOPLE[i].e,x,y);write(PEOPLE[i].n,x,y+px*.98,A.narrow?16:18)}
function banner(t,won){const g=A.ctx,px=A.narrow?17:20,f=`800 ${px}${FONT}`,ls=wrap(t,A.W-44,f);let h=ls.length*(px+6)+16;
 rr(10,8,A.W-20,h,14);g.fillStyle=won?tone('okfill'):tone('bub');g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?tone('ok'):tone('line');g.stroke();
 ls.forEach((s,i)=>write(s,22,16+i*(px+6)+px/2,px,null,'left'));let y=h+14;
 if(st.note&&!won){const nf=`700 ${px-2}${FONT}`,ns=wrap(st.note,A.W-36,nf).slice(0,3);g.font=nf;g.fillStyle=st.bad?tone('no'):tone('ok');g.textAlign='left';g.textBaseline='top';ns.forEach((s,i)=>g.fillText(s,18,y+i*(px+2)));y+=ns.length*(px+2)+8}
 return y}
/* a speech bubble from speaker s holding parts; returns the gap box if the sentence has one */
function bubble(s,y,parts,gapW,gapText,gapMood){const g=A.ctx,px=A.narrow?20:24,f=`800 ${px}${FONT}`;g.font=f;
 const segs=parts.map(p=>p?g.measureText(p).width:0),gw=gapW?Math.max(gapW,g.measureText(gapText||'').width+24):0,inner=segs[0]+(segs[0]?10:0)+gw+(gw&&segs[1]?10:0)+segs[1];
 const w=Math.min(A.W-40,inner+36),h=px*2.4,x=s===0?20:A.W-20-w;rr(x,y,w,h,18);g.fillStyle=tone('talk');g.fill();g.lineWidth=2;g.strokeStyle=tone('line');g.stroke();
 const tx=s===0?x+34:x+w-34;g.beginPath();g.moveTo(tx-10,y+h-1);g.lineTo(tx,y+h+16);g.lineTo(tx+10,y+h-1);g.fillStyle=tone('talk');g.fill();
 let cx=x+18,cy=y+h/2,gap=null;if(parts[0]){write(parts[0],cx,cy,px,null,'left');cx+=segs[0]+10}
 if(gw){gap={x:cx,y:cy-px*.85,w:gw,h:px*1.7};rr(gap.x,gap.y,gap.w,gap.h,10);g.fillStyle=gapMood==='bad'?tone('nofill'):gapMood==='pick'?tone('bub'):tone('bg');g.fill();
  g.setLineDash(gapText?[]:[6,5]);g.lineWidth=2.5;g.strokeStyle=gapMood==='bad'?tone('no'):gapMood==='pick'?tone('pick'):tone('line');g.stroke();g.setLineDash([]);
  if(gapText)write(gapText,gap.x+gap.w/2,cy,px,gapMood==='bad'?tone('no'):null);cx+=gw+10}
 if(parts[1])write(parts[1],cx,cy,px,null,'left');return {gap,bottom:y+h+18}}
function tiles(words,y0,dragOn){const n=words.length,nar=A.narrow,th=nar?60:70,gap=12,tw=Math.min(170,(A.W-20-gap*(n-1))/n),x0=(A.W-(tw*n+gap*(n-1)))/2,y=A.H-th-10,out=[];
 words.forEach((w,i)=>{const b={x:x0+i*(tw+gap),y,w:tw,h:th};out.push(b);if(drag&&drag.w===i)return;const bad=st.wrong===i;rr(b.x,b.y,b.w,b.h,16);
  A.ctx.fillStyle=bad?tone('nofill'):tone('bub');A.ctx.fill();A.ctx.lineWidth=bad?3:2;A.ctx.strokeStyle=bad?tone('no'):tone('pick');A.ctx.stroke();write(w,b.x+b.w/2,b.y+b.h/2,nar?20:24,bad?tone('no'):null);
  zones.push({...b,w0:i,dragOn,tap:()=>dragOn(i)})});
 if(drag){const b=out[drag.w];rr(drag.x-b.w/2,drag.y-b.h/2,b.w,b.h,16);A.ctx.fillStyle=tone('bub');A.ctx.fill();A.ctx.lineWidth=3;A.ctx.strokeStyle=tone('pick');A.ctx.stroke();write(words[drag.w],drag.x,drag.y,A.narrow?20:24)}
 return y}
function people(y,speaker,lit,bad,tapFn){const px=A.narrow?54:68,xs=[A.W*.22,A.W*.78];PEOPLE.forEach((_,i)=>{face(i,xs[i],y,px,lit===i||speaker===i,bad===i);
 if(tapFn)zones.push({x:xs[i]-px*.8,y:y-px*.8,w:px*1.6,h:px*1.9,tap:()=>tapFn(i)})})}
const DRAW={
 point(y){const R=POINT[st.n];if(!R)return people((y+A.H)/2,-1,-1,-1);const py=A.H-(A.narrow?80:96);
  const b=bubble(R[0],y+4,[R[1],''],0);write(R[2],A.W/2,b.bottom+14,A.narrow?19:22,tone('pick'));people(py,R[0],-1,st.wrong,point)},
 name(y){gapScene(y)},case(y){gapScene(y)},own(y){gapScene(y)},
 ask(y){const Q=ASKS[st.n];if(!Q)return people((y+A.H)/2,-1,-1,-1);const g=A.ctx,b=bubble(1,y+4,['👩 '+Q[0],''],0),nar=A.narrow;
  const r2=bubble(0,b.bottom+4,['🧒',''],nar?150:200,'',drag?'pick':'');st.drop=r2.gap;const top=r2.bottom+4,rh=nar?54:60,list=Q[1];
  const rows=list.map((_,i)=>({x:10,y:A.H-(list.length-i)*(rh+10),w:A.W-20,h:rh}));
  if(rows[0].y-top>(nar?130:160))people((top+rows[0].y)/2-6,-1,-1,-1);
  rows.forEach((r,i)=>{if(drag&&drag.w===i)return;const bad=st.wrong===i;rr(r.x,r.y,r.w,r.h,14);g.fillStyle=bad?tone('nofill'):tone('bub');g.fill();g.lineWidth=bad?3:2;g.strokeStyle=bad?tone('no'):tone('pick');g.stroke();
   write(list[i][0],r.x+r.w/2,r.y+r.h/2,nar?19:22,bad?tone('no'):null);zones.push({...r,w0:i,dragOn:reply,tap:()=>reply(i)})});
  if(drag){const r=rows[drag.w];rr(drag.x-r.w/2,drag.y-r.h/2,r.w,r.h,14);g.fillStyle=tone('bub');g.fill();g.lineWidth=3;g.strokeStyle=tone('pick');g.stroke();write(list[drag.w][0],drag.x,drag.y,nar?19:22)}}};
function gapScene(y){const k=KIND[A.step],R=LIST[k][st.n],W=WORDS[k];if(!R)return people((y+A.H)/2,-1,-1,-1);
 const b=bubble(R[0],y+4,[R[1],R[2]],A.narrow?62:76,'',drag?'pick':'');st.drop=b.gap;
 const tTop=A.H-(A.narrow?70:80),mid=(b.bottom+tTop)/2;
 if(k==='own'){const px=A.narrow?40:50;face(0,A.W*.18,mid,px,R[0]===0,false);face(1,A.W*.82,mid,px,R[0]===1,false);
  const ox=R[4]===0?A.W*.18:A.W*.82,g=A.ctx;g.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.fillText(R[5],A.W/2,mid-4);
  g.beginPath();g.moveTo(A.W/2+(ox<A.W/2?-30:30),mid);g.lineTo(ox+(ox<A.W/2?px*.7:-px*.7),mid);g.lineWidth=3;g.strokeStyle=tone('line');g.setLineDash([5,5]);g.stroke();g.setLineDash([]);
  write(`${PEOPLE[R[4]].n}'s`,A.W/2,mid+px*.7,A.narrow?15:17)}
 else people(mid,R[0],-1,-1);tiles(W,tTop,fill)}
const OVER={point:()=>st.n>=POINT.length,name:()=>st.n>=NAME.length,case:()=>st.n>=CASE.length,own:()=>st.n>=OWN.length,ask:()=>st.n>=ASKS.length};
const COUNT={point:POINT,name:NAME,case:CASE,own:OWN,ask:ASKS};
function paint(){const g=A.ctx,k=KIND[A.step];zones=[];st.drop=null;g.fillStyle=tone('bg');g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: I, me, my and you',1);people((y+A.H)/2,-1,-1,-1);return}
 const won=OVER[k]();DRAW[k](banner(won?DONE[A.step]:`${Math.min(st.n+1,COUNT[k].length)} of ${COUNT[k].length}. ${TOP[A.step]}`,won));A.fx.draw(g)}
/* ---------- pointer: drag a tile into the gap, or tap ---------- */
function down(p){const z=[...zones].reverse().find(q=>inBox(p,q));if(!z)return false;if(z.w0!=null){drag={w:z.w0,on:z.dragOn,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;if(Math.hypot(d.x-d.x0,d.y-d.y0)<8||inBox(d,st.drop))return d.on(d.w);A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function tools(){if(!bar)return;bar.innerHTML='';const k=KIND[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(k==='point'&&POINT[st.n])PEOPLE.forEach((p,i)=>add(p.n,()=>point(i)));
 if(LIST[k]&&LIST[k][st.n])WORDS[k].forEach((w,i)=>add(w,()=>fill(i)));
 if(k==='ask'&&ASKS[st.n])ASKS[st.n][1].forEach((r,i)=>add(r[0],()=>reply(i)))}
/* ---------- challenge ---------- */
function pose(){qi++;const Q=QS[qi%QS.length],all=[[Q.a,'ok'],...Q.o],sh=qi%3,opts=all.slice(sh).concat(all.slice(0,sh));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}`:oops(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(m)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in st)delete st[k];Object.assign(st,{n:0,wrong:null,note:null,bad:false,drop:null,finish:()=>{}})}
function enter(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);const k=KIND[i];
 st.finish=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};tools();A.redraw()}
function auto(i,moves,ms){STEPS[i].go();const g0=gen;moves.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Who is talking?',p:TOP[0],predict:{q:'Mum says, "I am hungry." Who is hungry?',opts:['Ava','Mum'],ans:1},task:'Answer all four',
 show:()=>auto(0,[()=>point(0),()=>point(1),()=>point(0),()=>point(1)],520),go:()=>enter(0)},
{h:'Say I, not your name',p:TOP[1],task:'Fill all four gaps',show:()=>auto(1,[()=>fill(1),()=>fill(0),()=>fill(0),()=>fill(0),()=>fill(0)],480),go:()=>enter(1)},
{h:'I or me?',p:TOP[2],predict:{q:'Ava says, "Me want a turn." Is that the right way to say it?',opts:['Yes, that is right','No, it is I want a turn'],ans:1},task:'Fill all six gaps',
 show:()=>auto(2,[()=>fill(1),()=>fill(0),()=>fill(1),()=>fill(1),()=>fill(0),()=>fill(1),()=>fill(0)],420),go:()=>enter(2)},
{h:'My or your?',p:TOP[3],predict:{q:'Mum says, "Put on your hat." Now Ava talks about the same hat. Which does Ava say?',opts:['your hat','my hat'],ans:1},task:'Fill all four gaps',
 show:()=>auto(3,[()=>fill(1),()=>fill(0),()=>fill(1),()=>fill(0),()=>fill(1)],480),go:()=>enter(3)},
{h:'Answer Mum',p:TOP[4],task:'Answer all three',show:()=>auto(4,[()=>reply(1),()=>reply(0),()=>reply(0),()=>reply(0)],560),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.finish()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.35,draw:()=>paint(),onStep:X=>{quiz.hidden=X.step!==5;bar.hidden=X.step===5;tools()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'I, me, my and you lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});tools()}}).start()})})();
