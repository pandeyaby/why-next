/* Flagship – Berries, leaves and mushrooms: ask before you eat what you find (Personal & Social, ages 4-5).
   Five scenes and a challenge: sort things that grew outside from food a grown-up gave you; pick the safe one of two
   look-alikes (bush berries and shop blueberries); answer a friend's myths (a bird ate one, one tiny taste, it is our
   garden) and accept the one case a grown-up has checked; build the 'uh-oh' plan in order with traps (try to be sick,
   keep it a secret); then a garden walk where the picnic is the decoy. Not flagmeds (medicines and cleaners indoors)
   or flagmould (what a fungus is). Data and pictures: askeat_art.js. */
(()=>{const K=AEKIT,{FOUND,BOXES,TWINS,SAYS,REPLY,PLAN,WALK,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
const up1=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the reason a challenge answer is wrong, one per misconception */
function whyNot(tag){let m='Look, do not eat. Ask a trusted grown-up first.';
 if(tag==='taste')m='Do not taste at all. Even a tiny bit of some plants can make you ill.';
 if(tag==='looks')m='Looking like food is not enough. Some harmful berries look just like food.';
 if(tag==='bird')m='Birds are different from people. Birds can eat berries that make people very ill.';
 if(tag==='sick')m='Never try to be sick. Spit it out and tell a grown-up straight away.';
 if(tag==='secret')m='Never keep it a secret. Telling a grown-up now gets help fast.';
 if(tag==='friend')m='Only a trusted grown-up who knows the plant can say it is food.';
 if(tag==='garden')m='Some garden plants can make you ill too. Ask a grown-up first.';
 if(tag==='wash')m='Wash your hands after touching plants and mushrooms, before you eat.';
 return m}
VIS.reg('flagaskeat',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,gen=0,grab=null,zones=[];const S={};
const KIND=['found','twins','says','plan','walk','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report an outcome: speak it, label the canvas, redraw and test the goal */
function note(msg,bad){S.msg=msg;S.bad=!!bad;if(bad)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* scene 1: put thing i in box b */
function drop(i,b){if(i==null||i<0||S.box[i]!=null)return;const [name,,want]=FOUND[i];
 if(b!==want){S.miss=i;return note(want===0?`${up1(name)} grew outside. Nobody has said it is food, so look but do not eat.`:`${up1(name)}: your grown-up gave you this. It is food they know is safe.`,true)}
 S.box[i]=b;S.pick=null;S.miss=null;note(b===0?`${up1(name)}: look, do not eat.`:`${up1(name)}: yes, food to eat.`,false)}
const firstLeft=()=>FOUND.findIndex((_,i)=>S.box[i]==null);
/* scene 2: choose side s (0 = grew outside, 1 = grown-up's food) for the current pair */
function choose(s){const T=TWINS[S.tw];if(!T)return;
 if(s===0){S.miss=0;return note(`They look the same, but ${T.out[0]} grew outside. Only a grown-up can tell, and some look-alikes can make you very ill.`,true)}
 S.tw++;S.miss=null;note(`Yes: ${T.safe[0]}. Your grown-up got them from the shop.`,false)}
/* scene 3: reply r (0 = yes, 1 = no, ask first) to what the friend says */
function answer(r){const Q=SAYS[S.sa];if(!Q)return;const right=Q.ok?0:1;
 if(r!==right){S.miss=r;return note(Q.ok?'This time a trusted grown-up picked them and said they are food, so yes, you can eat them.':Q.why,true)}
 S.sa++;S.miss=null;note(Q.why,false)}
/* scene 4: add card j to the plan */
function place(j){if(j==null||S.used.includes(j))return;const [t,k]=PLAN[j];
 if(typeof k==='string'){S.miss=j;return note(whyNot(k==='more'?'taste':k)+(k==='more'?' Never eat more to check.':''),true)}
 if(k!==S.used.length+1){S.miss=j;return note(S.used.length===0?'First get it out of the mouth: spit it out.':'Tell a grown-up straight away, before anything else.',true)}
 S.used.push(j);S.miss=null;note(`Step ${k}: ${t}.`,false)}
const nextGood=()=>PLAN.findIndex(([,k])=>k===S.used.length+1);
/* scene 5: tap thing i on the garden walk */
function spot(i){const [name,,leave]=WALK[i];if(S.seen.includes(i))return note(`You found the ${name} already.`,false);
 if(!leave){S.miss=i;return note(`The ${name} is from your grown-up. That one is fine, after you wash your hands.`,true)}
 S.seen.push(i);S.miss=null;note(`${up1(name)}: look, do not eat.`,false)}
const leaveCount=()=>WALK.filter(w=>w[2]).length;
/* ---------- drawing ---------- */
const dk=()=>A.col.dark;
function panel(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.4;g.stroke()}
function words(t,x,y,w,size,weight,align){const g=A.ctx,f=`${weight||800} ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=dk()?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)));return rows.length*(size+4)}
function mid(t,cx,cy,w,size){const g=A.ctx,f=`800 ${size}${FONT}`,rows=K.lines(g,t,w-10,f).slice(0,4),lh=size+4;g.font=f;g.fillStyle=dk()?PALE:INK;g.textAlign='center';g.textBaseline='top';
 rows.forEach((s,i)=>g.fillText(s,cx,cy-rows.length*lh/2+i*lh))}
function header(t,won){const g=A.ctx,D=dk(),fs=A.narrow?16:18,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f2=`700 ${fs-1}${FONT}`,r=K.lines(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
const draw1=(k,x,y,s)=>K.pic(A.ctx,k,x,y,s,dk());
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
const PAINT={
 found(y){const bh=Math.min(120,(A.H-y)*.27),cards=grid(6,3,y+4,A.H-bh-24,150),bins=grid(2,2,A.H-bh-12,A.H-12,bh);
  bins.forEach((r,b)=>{panel(r,grab&&inside(grab,r)?'sel':'');words(BOXES[b],r.x+r.w/2,r.y+8,r.w,A.narrow?14:16);
   FOUND.map((f,i)=>i).filter(i=>S.box[i]===b).forEach((i,n)=>draw1(FOUND[i][1],r.x+r.w*(n+.5)/4,r.y+r.h*.7,Math.min(r.w/4.6,r.h*.42)));zones.push({...r,drop:b,tap:()=>drop(S.pick!=null?S.pick:firstLeft(),b)})});
  cards.forEach((r,i)=>{if(S.box[i]!=null)return;let q=r;if(grab&&grab.i===i)q={...r,x:grab.x-r.w/2,y:grab.y-r.h/2};
   panel(q,S.miss===i?'bad':S.pick===i?'sel':'');draw1(FOUND[i][1],q.x+q.w/2,q.y+q.h*.32,Math.min(q.w,q.h)*.42);words(FOUND[i][0],q.x+q.w/2,q.y+q.h*.58,q.w,A.narrow?13:15,700);if(!grab)zones.push({...r,card:i})})},
 twins(y){const T=TWINS[S.tw];if(!T){panel({x:10,y:y+4,w:A.W-20,h:A.H-y-16},'good');TWINS.forEach((t,i)=>{const cx=A.W*(i+.5)/3;draw1(t.safe[1],cx,y+(A.H-y)*.4,Math.min(90,A.W/4.5));words(`Eat: ${t.safe[0]}`,cx,y+(A.H-y)*.62,A.W/3-8,A.narrow?13:15)});return}
  const two=grid(2,2,y+4,A.H-40,A.H);[T.out,T.safe].forEach((side,s)=>{const r=two[s];panel(r,S.miss===s&&s===0?'bad':'');draw1(side[1],r.x+r.w/2,r.y+r.h*.42,Math.min(r.w*.7,r.h*.5));
   words(side[0],r.x+r.w/2,r.y+r.h-46,r.w,A.narrow?15:17);zones.push({...r,tap:()=>choose(s)})});words(`Pair ${S.tw+1} of ${TWINS.length}: which one is safe to eat?`,A.W/2,A.H-30,A.W,14,700)},
 says(y){const Q=SAYS[S.sa];if(!Q){panel({x:10,y:y+4,w:A.W-20,h:A.H-y-16},'good');draw1('friend',A.W/2,y+(A.H-y)*.35,Math.min(110,A.W/4));words('Ask a trusted grown-up who knows.',A.W/2,y+(A.H-y)*.62,A.W-40,A.narrow?17:20);return}
  const g=A.ctx,N=A.narrow,top={x:10,y:y+4,w:A.W-20,h:N?Math.min(300,(A.H-y)*.55):Math.min(190,(A.H-y)*.52)};panel(top,'');
  const fs=N?Math.min(90,top.h*.32):Math.min(110,top.h*.6),bub=N?{x:top.x+10,y:top.y+fs+24,w:top.w-20,h:top.h-fs-34}:{x:top.x+fs*1.2,y:top.y+10,w:top.w-fs*1.2-fs*.9-10,h:top.h-20};
  draw1('friend',N?top.x+top.w*.3:top.x+fs*.6,N?top.y+fs*.6+6:top.y+top.h*.5,fs);draw1(Q.pic,N?top.x+top.w*.7:top.x+top.w-fs*.5,N?top.y+fs*.6+6:top.y+top.h*.5,fs*.8);
  g.fillStyle=dk()?'#0f172a':'#fef9c3';K.rr(g,bub.x,bub.y,bub.w,bub.h,14);g.fill();g.strokeStyle=RULE;g.lineWidth=1.2;g.stroke();
  mid(`"${Q.t}"`,bub.x+bub.w/2,bub.y+bub.h/2,bub.w,N?16:18);
  grid(2,2,top.y+top.h+14,A.H-30,90).forEach((r,v)=>{panel(r,S.miss===v?'bad':'');words(REPLY[v],r.x+r.w/2,r.y+r.h/2-18,r.w,A.narrow?16:18);zones.push({...r,tap:()=>answer(v)})});
  words(`${S.sa+1} of ${SAYS.length}`,A.W/2,A.H-24,200,13,700)},
 plan(y){const sh=Math.min(86,(A.H-y)*.2),slots=grid(3,3,y+4,y+4+sh,sh),cards=grid(6,2,y+sh+30,A.H-12,84);
  slots.forEach((r,n)=>{const j=S.used[n];panel(r,j!=null?'good':grab&&inside(grab,{x:10,y:r.y,w:A.W-20,h:r.h})?'sel':'');mid(j!=null?`${n+1}. ${PLAN[j][0]}`:`${n+1}.`,r.x+r.w/2,r.y+r.h/2,r.w,A.narrow?13:16)});
  zones.push({x:10,y:slots[0].y,w:A.W-20,h:sh,drop:'plan',tap:()=>place(S.pick!=null?S.pick:nextGood())});
  cards.forEach((r,j)=>{if(S.used.includes(j))return;let q=r;if(grab&&grab.i===j)q={...r,x:grab.x-r.w/2,y:grab.y-r.h/2};
   panel(q,S.miss===j?'bad':S.pick===j?'sel':'');mid(PLAN[j][0],q.x+q.w/2,q.y+q.h/2,q.w,A.narrow?15:17);if(!grab)zones.push({...r,card:j})});
  words('Drag a card up to the plan, or tap it',A.W/2,y+sh+10,A.W,13,700)},
 walk(y){const g=A.ctx;g.fillStyle=dk()?'#052e16':'#ecfccb';g.fillRect(0,y,A.W,A.H-y);
  grid(6,3,y+4,A.H-12,260).forEach((r,i)=>{const [name,k]=WALK[i],got=S.seen.includes(i);panel(r,got?'good':S.miss===i?'bad':'');draw1(k,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.52);
   words(got?`${name} \u2713`:name,r.x+r.w/2,r.y+r.h-28,r.w,A.narrow?14:16);zones.push({...r,tap:()=>spot(i)})})}};
const GOAL={found:()=>firstLeft()<0,twins:()=>S.tw>=TWINS.length,says:()=>S.sa>=SAYS.length,plan:()=>S.used.length===3,walk:()=>S.seen.length===leaveCount()};
const ASK={found:'Grew outside, or food from my grown-up?',twins:'Which one is safe to eat?',says:'Is your friend right?',plan:'What do we do first?',walk:'Tap every thing to look at but not eat.'};
function frame(){const g=A.ctx,k=KIND[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: look, do not eat, ask first',1);grid(4,4,y+8,A.H-12,120).forEach((r,i)=>{panel(r,'');draw1(['redbush','mush','bird','flower'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.6)});return}
 const won=GOAL[k]();PAINT[k](header(won?DONE[A.step]:ASK[k],won));A.fx.draw(g)}
/* ---------- pointer: drag cards to a box or the plan, or tap ---------- */
function press(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.card!=null){grab={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function slide(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function release(p){if(!grab)return;const g0=grab;grab=null;A.redraw();const k=KIND[A.step];
 if(Math.hypot(p.x-g0.x0,p.y-g0.y0)<=12){S.pick=g0.i;return note(k==='plan'?`${PLAN[g0.i][0]}: now tap the plan.`:`${up1(FOUND[g0.i][0])}: now tap a box.`,false)}
 const z=zones.find(r=>r.drop!=null&&inside(p,r));if(!z)return;if(k==='plan')place(g0.i);else drop(g0.i,z.drop)}
/* ---------- a button for every action ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const k=KIND[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='found'){const i=S.pick!=null?S.pick:firstLeft();if(i>=0)BOXES.forEach((b,n)=>add(`${up1(FOUND[i][0])}: ${n?'food from my grown-up':'found outside'}`,()=>drop(i,n)))}
 if(k==='twins'&&S.tw<TWINS.length){const T=TWINS[S.tw];add(`Eat ${T.out[0]}`,()=>choose(0));add(`Eat ${T.safe[0]}`,()=>choose(1))}
 if(k==='says'&&S.sa<SAYS.length)REPLY.forEach((t,v)=>add(t,()=>answer(v)));
 if(k==='plan'&&S.used.length<3)PLAN.forEach(([t],j)=>{if(!S.used.includes(j))add(`Add: ${t}`,()=>place(j))});
 if(k==='walk')WALK.forEach(([name],i)=>{if(!S.seen.includes(i))add(`Tap the ${name}`,()=>spot(i))})}
/* ---------- challenge ---------- */
function pose(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(round+1)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:whyNot(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(line)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in S)delete S[k];Object.assign(S,{box:{},pick:null,tw:0,sa:0,used:[],seen:[],miss:null,msg:null,bad:false,check:()=>{}})}
function enter(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Found or given?',p:INTRO[0],task:'Sort all six things',
 show:()=>demo(0,[()=>drop(0,1),()=>drop(0,0),()=>drop(1,1),()=>drop(2,0),()=>drop(3,1),()=>drop(4,0),()=>drop(5,0)],450),go:()=>enter(0)},
{h:'Looks like food',p:INTRO[1],predict:{q:'These berries on a bush look just like blueberries. Can you eat them?',opts:['Yes, they look like food','No, ask a grown-up first'],ans:1},task:'Pick the safe one in all three pairs',
 show:()=>demo(1,[()=>choose(0),()=>choose(1),()=>choose(1),()=>choose(1)],600),go:()=>enter(1)},
{h:'Is my friend right?',p:INTRO[2],predict:{q:'A bird is eating berries from this bush. Are the berries safe for you?',opts:['Yes, birds know what is safe','No, birds are different'],ans:1},task:'Answer all four things your friend says',
 show:()=>demo(2,[()=>answer(0),()=>answer(1),()=>answer(1),()=>answer(1),()=>answer(0)],650),go:()=>enter(2)},
{h:'Uh-oh plan',p:INTRO[3],predict:{q:'Your friend ate a berry they found. Should they try to be sick?',opts:['Yes, to get it out','No, spit it out and tell a grown-up'],ans:1},task:'Put the three plan steps in order',
 show:()=>demo(3,[()=>place(1),()=>place(0),()=>place(2),()=>place(4)],700),go:()=>enter(3)},
{h:'Garden walk',p:INTRO[4],task:'Find all four things to leave alone',show:()=>demo(4,[()=>spot(1),()=>spot(0),()=>spot(2),()=>spot(3),()=>spot(5)],600),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:frame,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Ask before you eat lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:press,move:slide,up:release});buttons()}}).start()})})();
