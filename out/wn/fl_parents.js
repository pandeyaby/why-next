/* Flagship – How animal parents look after their babies (Science, Organisms & Life Processes, ages 4-6).
   Five scenes and a challenge: sort what a parent is doing (food, warm, safe, carry); answer a baby's signal (chicks
   cheep with beaks open wide, so food goes in; a lost lamb bleats and its mum calls back); pick who looks after the
   young, mum, dad or both (penguin dad keeps the egg on his feet; stickleback dad guards the nest; robin mum and dad both
   feed; a cat mum feeds her kittens); sort babies looked after from babies on their own (sea turtle, frog, salmon), with
   the egg counts; and drag each baby to where its parent carries it (pouch, back, mouth, feet).
   Sources: NGSS 1-LS1-2 and its clarification statement; DfE Development Matters 2021; NC Year 2 animals. */
(()=>{const INK='#0f172a',PALE='#f1f5f9',GOOD='#15803d',WRONG='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',TYPE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: [emoji, what the parent does, accepted jobs]; jobs 0 food, 1 warm, 2 safe, 3 carry */
const JOBS=[['🍽️','Food'],['☀️','Warm'],['🛡️','Safe'],['🤲','Carry']];
const ACTS=[['🐦','A bird brings a worm to its chicks',[0]],['🐔','A hen sits on her eggs',[1]],['🐘','Elephants stand round the baby',[2]],
 ['🐄','A cow gives her calf milk',[0]],['🐨','A koala baby rides on mum\'s back',[3]],['🐈','A cat curls round her kittens',[1]]];
const ACTWHY=['Bringing a worm feeds the chicks.','Sitting on eggs keeps them warm so they can hatch.','Standing round the calf keeps it safe from lions.',
 'Milk is the calf\'s food.','Riding on mum\'s back means mum carries the baby.','Curling round the kittens keeps them warm.'];
/* scene 1: a baby's signal and three answers; the first answer is right, slips name the mix-up */
const CALLS=[{e:'🐣',sig:'The chicks cheep and open their beaks wide.',ans:[['Put food in','ok'],['Sing back','noise'],['Fly away','leave']]},
 {e:'🐑',sig:'A lost lamb bleats: "Baa!"',ans:[['Mum calls back and comes','ok'],['Mum keeps eating grass','noise'],['Mum runs off','leave']]},
 {e:'🐱',sig:'A tiny kitten mews. It is cold.',ans:[['Mum curls round it','ok'],['Mum goes out to play','leave'],['Mum mews back and stays away','noise']]}];
const CALLWHY={noise:'The baby is not just making a noise. It is asking for help.',leave:'Leaving does not help. The parent answers the call.'};
/* scene 2: who looks after them: 0 mum, 1 dad, 2 both */
const WHO=['Mum','Dad','Mum and dad'];
const CARERS=[['🐧','Emperor penguin egg',1,'Dad keeps the egg warm on his feet all winter. Mum is at sea, eating.'],
 ['🐟','Stickleback fish eggs',1,'The stickleback dad builds a nest and guards the eggs.'],
 ['🐦','Robin chicks',2,'Robin mums and dads both bring food to the chicks.'],
 ['🐈','Kittens',0,'A cat mum feeds and cleans her kittens. The dad does not help.']];
/* scene 3: [emoji, baby, 0 looked after / 1 on its own, eggs note] */
const ALONE=[['🐢','Sea turtle babies',1,'about 100 eggs, then mum swims away'],['🦆','Ducklings',0,'mum leads them and keeps them warm'],
 ['🐸','Tadpoles',1,'over 1,000 eggs, then left in the pond'],['🦘','Kangaroo joey',0,'mum carries it in her pouch'],
 ['🐠','Salmon babies',1,'eggs left in the gravel'],['🐧','Penguin chick',0,'mum and dad bring it food']];
const ABOX=['Looked after','On their own'];
/* scene 4: drag each baby to where its parent carries it */
const SPOTS=[['🦘','In a pouch'],['🐨','On mum\'s back'],['🐊','In mum\'s mouth'],['🐧','On dad\'s feet']];
const BABIES=[['Kangaroo joey',0],['Penguin egg',3],['Crocodile babies',2],['Koala baby',1]];
const LEAD=['A mum or dad is helping. Is it food, warm, safe or carry? Drag the card, or tap a button.',
 'Babies call for help. Tap what the mum or dad does.','Who looks after these babies: mum, dad, or both?',
 'Some babies are looked after. Some are on their own. Sort them.','Parents carry babies in different places. Drag each baby to its place.'];
const READ=['A card about an animal parent above four big boxes: food, warm, safe and carry.','A baby animal calling, with three choices for what its parent does.',
 'An animal baby with three choices: mum, dad, or mum and dad.','Baby animal cards above two boxes: looked after, and on their own.','Four baby cards and four places: a pouch, a back, a mouth and feet.'];
const WON=['All sorted. Parents feed, warm, guard and carry.','The parents answered every call.','Dads look after babies too.','Babies on their own come from lots of eggs.','Every baby is in its place.'];
const QS=[{q:'A sea turtle lays her eggs in the sand. What does she do next?',a:'Swims back to the sea',o:[['Sits on them to keep them warm','allcare'],['Feeds the babies milk','milk']]},
 {q:'Who keeps the emperor penguin egg warm all winter?',a:'The dad',o:[['The mum','mumonly'],['Nobody, it keeps itself warm','nocare']]},
 {q:'Chicks cheep with their beaks open wide. What do they want?',a:'Food',o:[['To play a game','signal'],['To go to sleep','signal']]},
 {q:'How does a cow feed her calf?',a:'With her milk',o:[['She brings it worms','birdfood'],['The calf finds food on its own','nocare']]},
 {q:'Where does a kangaroo joey ride?',a:'In mum\'s pouch',o:[['In mum\'s mouth','carry'],['On dad\'s feet','carry']]}];
function oops(tag){let m='Look at what the parent does to help the baby.';
 if(tag==='allcare')m='Not every animal looks after its babies. A sea turtle lays her eggs and swims away.';
 if(tag==='milk')m='Only mammals feed milk. A turtle is a reptile, and she does not stay.';
 if(tag==='mumonly')m='Dads help too. The penguin dad keeps the egg warm while mum is at sea.';
 if(tag==='nocare')m='This baby needs a parent. Without help it would get cold or hungry.';
 if(tag==='signal')m='A cheep and a wide-open beak mean "Feed me!"';
 if(tag==='birdfood')m='Birds bring worms. A cow is a mammal, so she feeds her calf milk.';
 if(tag==='carry')m='A kangaroo mum has a pouch on her tummy. The joey rides in it.';
 return m}
VIS.reg('flagparents',c=>{c.fig.classList.add('young');
let A,bar,quiz,qi=-1,gen=0,hold=null,hit=[];const S={};
const SCENE=['jobs','calls','who','alone','carry','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const dk=()=>A.col.dark,ink=()=>dk()?PALE:INK,good=()=>dk()?'#86efac':GOOD,bad=()=>dk()?'#fca5a5':WRONG;
function tell(msg,miss){S.msg=msg;S.miss=!!miss;miss?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* scene 0: card k goes in job box j */
function sortJob(j){const k=S.k;if(k>=ACTS.length)return;S.sel=null;if(!ACTS[k][2].includes(j)){S.err=j;return tell(`Not ${JOBS[j][1].toLowerCase()}. ${ACTWHY[k]}`,true)}
 S.k++;S.err=null;tell(`Yes, ${JOBS[j][1].toLowerCase()}. ${ACTWHY[k]}`)}
/* scene 1: answer n for the current call */
function answer(n){const C=CALLS[S.k];if(!C)return;const t=C.ans[n][1];if(t!=='ok'){S.err=n;return tell(CALLWHY[t],true)}S.k++;S.err=null;tell('Yes! The parent answered the call.')}
/* scene 2: pick who looks after the current babies */
function carer(w){const R=CARERS[S.k];if(!R)return;if(w!==R[2]){S.err=w;return tell(w===0&&R[2]>0?`Not only mum. ${R[3]}`:R[3],true)}S.k++;S.err=null;tell(`Yes. ${R[3]}`)}
/* scene 3: put baby k in box b */
function sortAlone(k,b){if(k==null||k<0||S.put[k]!=null)return;S.sel=null;const R=ALONE[k];if(b!==R[2]){S.err=k;return tell(R[2]?`${R[1]}: ${R[3]}. They look after themselves.`:`${R[1]}: ${R[3]}.`,true)}
 S.put[k]=b;S.err=null;tell(`Yes. ${R[1]}: ${R[3]}.`)}
/* scene 4: baby k to spot s */
function carryTo(k,s){if(k==null||k<0||S.put[k]!=null)return;S.sel=null;const [name,want]=BABIES[k];if(s!==want){S.err=k;return tell(`The ${name.toLowerCase()} does not ride ${SPOTS[s][1].toLowerCase()}. Try again.`,true)}
 S.put[k]=s;S.err=null;tell(`Yes: ${name}, ${SPOTS[s][1].toLowerCase()}.`)}
const nextOpen=list=>list.findIndex((_,k)=>S.put[k]==null);
/* ---------- drawing ---------- */
function round(x,y,w,h,r){const g=A.ctx;g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
function card(r,mood){const g=A.ctx,N=dk(),fill={good:N?'#14532d':'#dcfce7',bad:N?'#450a0a':'#fee2e2',sel:N?'#172554':'#dbeafe'}[mood]||(N?'#1e293b':'#ffffff');
 round(r.x,r.y,r.w,r.h,16);g.fillStyle=fill;g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle={good:GOOD,bad:WRONG,sel:SEL}[mood]||EDGE;g.stroke()}
function lines(t,w,font){const g=A.ctx;g.font=font;const out=[];let cur='';t.split(' ').forEach(word=>{const nx=cur?cur+' '+word:word;if(cur&&g.measureText(nx).width>w){out.push(cur);cur=word}else cur=nx});if(cur)out.push(cur);return out}
function label(t,cx,cy,w,px,col){const g=A.ctx,f=`800 ${px}${TYPE}`,ls=lines(t,w-10,f).slice(0,3);g.font=f;g.fillStyle=col||ink();g.textAlign='center';g.textBaseline='middle';
 ls.forEach((s,i)=>g.fillText(s,cx,cy+(i-(ls.length-1)/2)*(px+4)))}
function pic(e,cx,cy,px){const g=A.ctx;g.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink();g.fillText(e,cx,cy)}
function top(t,won){const g=A.ctx,N=dk(),px=A.narrow?17:20,f=`800 ${px}${TYPE}`,ls=lines(t,A.W-44,f),h=ls.length*(px+6)+16;
 round(10,8,A.W-20,h,14);g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?GOOD:EDGE;g.stroke();
 g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,22,16+i*(px+6)));let y=h+14;
 if(S.msg&&!won){const nf=`700 ${px-2}${TYPE}`,ns=lines(S.msg,A.W-36,nf).slice(0,3);g.font=nf;g.fillStyle=S.miss?bad():good();ns.forEach((s,i)=>g.fillText(s,18,y+i*(px+2)));y+=ns.length*(px+2)+8}
 return y}
function cells(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=12,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH,(y1-y0-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
/* one big prompt card with a picture, then a row of big answer boxes */
function askBoard(y,e,words,opts,pickFn){const nar=A.narrow,bh=nar?62:78,n=opts.length,cols=nar?(n===4?2:1):n,rows=Math.ceil(n/cols),boxTop=A.H-rows*(bh+12)-6;
 const room=boxTop-y-10,ps=Math.min(room*.5,nar?84:110);pic(e,A.W/2,y+ps*.55,ps);label(words,A.W/2,y+ps*1.1+16,A.W-30,nar?18:21);
 cells(n,cols,boxTop,A.H-8,bh).forEach((r,j)=>{let mood=S.err===j?'bad':'';if(hold&&hold.job&&within(hold,r))mood='sel';card(r,mood);label(opts[j],r.x+r.w/2,r.y+r.h/2,r.w,nar?18:20);hit.push({...r,tap:()=>pickFn(j),drop:j})})}
/* cards above drop boxes, for scenes 3 and 4 */
function dropBoard(y,list,heads,draw,place){const nar=A.narrow,nb=heads.length,bcols=nar&&nb>2?2:nb,brows=Math.ceil(nb/bcols),bh=nar?(nb>2?80:96):104;
 const bTop=A.H-brows*(bh+12)-4,bs=cells(nb,bcols,bTop,A.H-8,bh),cs=cells(list.length,nar?2:3,y+4,bTop-12,96);
 bs.forEach((r,b)=>{card(r,hold&&hold.k!=null&&within(hold,r)?'sel':'');const inside=list.map((_,k)=>k).filter(k=>S.put[k]===b);heads[b](r,inside.length);
 inside.forEach((k,n)=>label(typeof list[k][1]==='string'?list[k][1]:list[k][0],r.x+r.w/2,r.y+r.h-12-n*16,r.w,nar?12:14,good()));
  hit.push({...r,box:b,tap:()=>place(S.sel!=null?S.sel:nextOpen(list),b)})});
 cs.forEach((r,k)=>{if(S.put[k]!=null)return;let q=r;if(hold&&hold.k===k)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};card(q,S.err===k?'bad':S.sel===k?'sel':'');draw(k,q);if(!hold)hit.push({...r,k})})}
const SHOW={
 jobs(y){const R=ACTS[S.k];if(!R)return pic('🐣',A.W/2,(y+A.H)/2,80);askBoard(y,R[0],R[1],JOBS.map(j=>`${j[0]} ${j[1]}`),sortJob)},
 calls(y){const C=CALLS[S.k];if(!C)return pic('💛',A.W/2,(y+A.H)/2,80);askBoard(y,C.e,C.sig,C.ans.map(a=>a[0]),answer)},
 who(y){const R=CARERS[S.k];if(!R)return pic('👪',A.W/2,(y+A.H)/2,80);askBoard(y,R[0],R[1],WHO,carer)},
 alone(y){dropBoard(y,ALONE,ABOX.map((t,b)=>(r,n)=>{label(t,r.x+r.w/2,r.y+22,r.w,A.narrow?16:18);if(!n)pic(b?'🌊':'🏡',r.x+r.w/2,r.y+r.h*.55,A.narrow?26:32)}),
  (k,r)=>{pic(ALONE[k][0],r.x+r.w/2,r.y+r.h*.36,Math.min(44,r.h*.42));label(ALONE[k][1],r.x+r.w/2,r.y+r.h*.78,r.w,A.narrow?14:16)},sortAlone)},
 carry(y){dropBoard(y,BABIES,SPOTS.map(s=>r=>{pic(s[0],r.x+r.w/2,r.y+r.h*.28,A.narrow?26:32);label(s[1],r.x+r.w/2,r.y+r.h*.56,r.w,A.narrow?14:16)}),
  (k,r)=>label(BABIES[k][0],r.x+r.w/2,r.y+r.h/2,r.w,A.narrow?16:18),carryTo)}};
const OVER={jobs:()=>S.k>=ACTS.length,calls:()=>S.k>=CALLS.length,who:()=>S.k>=CARERS.length,alone:()=>ALONE.every((_,k)=>S.put[k]!=null),carry:()=>BABIES.every((_,k)=>S.put[k]!=null)};
function ask(s){if(s==='jobs')return`Card ${Math.min(S.k+1,ACTS.length)} of ${ACTS.length}: what is the parent doing?`;if(s==='calls')return`Call ${Math.min(S.k+1,CALLS.length)} of ${CALLS.length}: what does the parent do?`;
 if(s==='who')return`${Math.min(S.k+1,CARERS.length)} of ${CARERS.length}: who looks after them?`;if(s==='alone')return'Looked after, or on their own?';return'Where does the parent carry it?'}
function paint(){const g=A.ctx,s=SCENE[A.step];hit=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=top('Challenge: animal parents',1);['🐧','🐢','🐣','🦘'].forEach((e,i)=>pic(e,A.W*(i+1)/5,y+(A.H-y)/2,Math.min(70,A.W/6)));return}
 const won=OVER[s]();SHOW[s](top(won?WON[A.step]:ask(s),won));A.fx.draw(g)}
/* ---------- pointer: drag a card onto a box, or tap ---------- */
function press(p){const r=[...hit].reverse().find(z=>within(p,z));if(!r)return false;
 if(r.k!=null){hold={k:r.k,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
 if(r.box!=null||r.tap){r.tap();return false}return false}
function slide(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function release(){if(!hold)return;const h=hold;hold=null;if(Math.hypot(h.x-h.x0,h.y-h.y0)<8){S.sel=h.k;S.err=null;A.redraw();return}
 const r=hit.find(z=>within(h,z)&&z.box!=null);if(!r)return A.redraw();SCENE[A.step]==='alone'?sortAlone(h.k,r.box):carryTo(h.k,r.box)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!bar)return;bar.innerHTML='';const s=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(s==='jobs'&&ACTS[S.k])JOBS.forEach((j,n)=>b(j[1],()=>sortJob(n)));
 if(s==='calls'&&CALLS[S.k])CALLS[S.k].ans.forEach((a,n)=>b(a[0],()=>answer(n)));
 if(s==='who'&&CARERS[S.k])WHO.forEach((w,n)=>b(w,()=>carer(n)));
 if(s==='alone'){const k=nextOpen(ALONE);if(k>=0)ABOX.forEach((t,n)=>b(`${ALONE[k][1]}: ${t.toLowerCase()}`,()=>sortAlone(k,n)))}
 if(s==='carry'){const k=nextOpen(BABIES);if(k>=0)SPOTS.forEach((sp,n)=>b(`${BABIES[k][0]}: ${sp[1].toLowerCase()}`,()=>carryTo(k,n)))}}
/* ---------- challenge ---------- */
function pose(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],turn=qi%3,shown=opts.slice(turn).concat(opts.slice(0,turn));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 shown.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:oops(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(m)}
/* ---------- steps ---------- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{k:0,put:{},sel:null,err:null,msg:null,miss:false,check:()=>{}})}
function open(i){reset();c.say(READ[i]);A.cv.setAttribute('aria-label',READ[i]);const s=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,list,ms){STEPS[i].go();const g0=gen;list.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'How parents help',p:LEAD[0],task:'Sort all six cards',show:()=>play(0,[()=>sortJob(2),()=>sortJob(0),()=>sortJob(1),()=>sortJob(2),()=>sortJob(0),()=>sortJob(3),()=>sortJob(1)],480),go:()=>open(0)},
{h:'Babies call for help',p:LEAD[1],predict:{q:'A chick cheeps with its beak open wide. Is it just making a noise?',opts:['Yes, just a noise','No, it is asking for food'],ans:1},task:'Answer all three calls',
 show:()=>play(1,[()=>answer(1),()=>answer(0),()=>answer(0),()=>answer(0)],600),go:()=>open(1)},
{h:'Dads help too',p:LEAD[2],predict:{q:'Do only mums look after babies?',opts:['Yes, only mums','No, some dads do too'],ans:1},task:'Answer all four',
 show:()=>play(2,[()=>carer(0),()=>carer(1),()=>carer(1),()=>carer(2),()=>carer(0)],560),go:()=>open(2)},
{h:'Babies on their own',p:LEAD[3],task:'Sort all six babies',show:()=>play(3,[()=>sortAlone(0,0),()=>sortAlone(0,1),()=>sortAlone(1,0),()=>sortAlone(2,1),()=>sortAlone(3,0),()=>sortAlone(4,1),()=>sortAlone(5,0)],480),go:()=>open(3)},
{h:'Carry the baby',p:LEAD[4],task:'Put all four babies in place',show:()=>play(4,[()=>carryTo(0,1),()=>carryTo(0,0),()=>carryTo(1,3),()=>carryTo(2,2),()=>carryTo(3,1)],560),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.4,draw:X=>{paint()},onStep:X=>{quiz.hidden=X.step!==5;bar.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Animal parents lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:slide,up:release});buttons()}}).start()})})();
