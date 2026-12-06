/* Flagship – A memory walk: putting things along a route (Learning to Learn, ages 9-11). Five scenes and a challenge:
   choose a route you know well and walk its stops in order; put each thing on a shopping list at a stop, one per stop,
   in list order; pick the picture that sticks (big, strange and touching the place); walk the route in your head to get
   the list back forwards and then backwards; and sort which jobs suit a memory walk. Not flagmnem (first-letter
   sentences and rhymes), flagmindpic (picturing a text) or flagchunk (grouping). Pictures and data: memwalk_art.js. */
(()=>{const K=MWKIT,{PLACES,ITEMS,DECOY,ROUTES,VIVID,JOBS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* why a challenge answer is wrong, named for the learner */
function coach(tag){let m=K.SLIP[tag]||'Walk the route in your head and look at each place in turn.';
 if(tag==='new')m='A place you saw once has stops you will not remember in order. Use a route you know very well.';
 if(tag==='plain')m='Plain pictures are easy to forget. Big, strange pictures that touch the place stand out.';
 if(tag==='guess')m='Do not guess. Picture the third place and look around it: the thing you put there is waiting.';
 if(tag==='fwd')m='The route goes both ways. Start at the last place and walk back to the first.';
 if(tag==='why')m='A memory walk holds a list, not a reason. Understanding why needs explaining and examples.';
 return m}
VIS.reg('flagmemwalk',c=>{
let A,bar,quiz,round=-1,run=0,grab=null,spots=[];const S={};
const PHASE=['route','place','vivid','recall','jobs','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const dark=()=>A.col.dark;
/* one exit for every action: speak, label the canvas, refresh buttons and canvas, test the goal */
function note(msg,bad){S.line=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);keys();A.redraw();S.check()}
/* ---------- scene 1: choose a route, then walk it in order ---------- */
function chooseRoute(k){const R=ROUTES.find(r=>r.k===k);if(S.route)return;
 if(!R.good)return note('A place you visited once is hard to walk in your head, and its stops come back in a muddle. Pick a route you know very well.',true);
 S.route=k;note('Good choice. You know every stop at home and the order you pass them. Now walk it.',false)}
function walkTo(i){if(!S.route)return note('First choose a route.',true);if(S.walked>=PLACES.length)return;
 if(i!==S.walked)return note(`Keep the same order every time. After the ${S.walked?PLACES[S.walked-1].name:'start'} comes the ${PLACES[S.walked].name}.`,true);
 S.walked++;note(S.walked<PLACES.length?`Stop ${S.walked}: the ${PLACES[i].name}.`:'You walked all five stops in order.',false)}
/* ---------- scene 2: one thing per place, in list order ---------- */
function putItem(it,pl){if(S.at[pl]!=null)return note(`One thing per place. The ${ITEMS[S.at[pl]].name} already waits at the ${PLACES[pl].name}.`,true);
 if(it!==pl)return note(`The list is in order: ${ITEMS[it].name} is thing ${it+1}, so it goes at stop ${it+1}, the ${PLACES[it].name}.`,true);
 S.at[pl]=it;S.sel=null;note(`The ${ITEMS[it].name} wait at the ${PLACES[pl].name}.`,false)}
/* ---------- scene 3: the picture that sticks ---------- */
function pickPicture(kind){const V=VIVID[S.vi];if(!V)return;const P=PLACES[V.i];S.shown=kind;
 if(kind==='plain')return note(`That picture is so normal you may walk past it. Make it big and strange, and make it touch the ${P.name}.`,true);
 if(kind==='apart')return note(`Strange, but it is not at the ${P.name}. When you walk past the ${P.name}, nothing is there to find.`,true);
 S.vi++;S.shown=null;note(`Yes! Big, strange and touching the ${P.name}: that picture will jump out on the walk.`,false)}
/* ---------- scene 4: walk the route and recall, forwards then backwards ---------- */
const stopNow=()=>S.ri<5?S.ri:9-S.ri;
function recallPick(k){if(S.ri>=10)return;const pl=stopNow(),want=ITEMS[pl];
 if(k===DECOY.k)return note(`Cheese was not on the list. Picture the ${PLACES[pl].name}: what strange thing is happening there?`,true);
 if(k!==want.k){const other=ITEMS.findIndex(x=>x.k===k);return note(`The ${ITEMS[other].name} wait at the ${PLACES[other].name}. You are at the ${PLACES[pl].name}: look around it.`,true)}
 S.got[S.ri]=k;S.ri++;note(S.ri===5?'All five, in order! Now walk back from the fridge to the front door.':S.ri===10?'All five backwards too: the walk works both ways.':`The ${want.name}, at the ${PLACES[pl].name}.`,false)}
function choices(){const pl=stopNow(),near=S.ri<5?Math.min(4,pl+1):Math.max(0,pl-1),o=[ITEMS[pl].k,near===pl?ITEMS[(pl+2)%5].k:ITEMS[near].k,DECOY.k],r=S.ri%3;return o.slice(r).concat(o.slice(0,r))}
/* ---------- scene 5: which jobs suit a memory walk ---------- */
function sortJob(j,box){if(S.sorted[j]!=null)return;const J=JOBS[j];
 if(box!==J[1])return note(J[1]===0?`'${J[0]}' is a list in order: just what a memory walk holds.`:`A memory walk can hold the words, but not the reason. '${J[0]}' needs explaining and examples.`,true);
 S.sorted[j]=box;S.sel=null;note(box===0?`Yes: '${J[0]}' is a list in order.`:`Yes: '${J[0]}' needs understanding.`,false)}
/* ---------- drawing ---------- */
function plate(r,tone){const g=A.ctx,D=dark();g.fillStyle=tone==='ok'?(D?'#14532d':'#dcfce7'):tone==='no'?(D?'#450a0a':'#fee2e2'):tone==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=tone==='ok'?OK:tone==='no'?BAD:tone==='on'?PICK:RULE;g.lineWidth=tone?3:1.4;g.stroke()}
function say(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||(dark()?PALE:INK);g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,r,px){const g=A.ctx,f=`700 ${px}${FONT}`,rows=K.wrap(g,t,r.w-20,f);g.font=f;g.fillStyle=dark()?PALE:INK;g.textAlign='left';g.textBaseline='top';const y0=r.y+(r.h-rows.length*px*1.25)/2;rows.forEach((s,i)=>g.fillText(s,r.x+10,y0+i*px*1.25))}
function title(t,won){const g=A.ctx,D=dark(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),hh=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,hh,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=hh+14;
 if(S.line&&!won){const nf=`700 ${px-1}${FONT}`,nr=K.wrap(g,S.line,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);nr.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=nr.length*(px+3)+6}
 return y}
/* the floor plan: stops joined by a dashed path; returns each stop's box */
function plan(top,bottom,mark){const g=A.ctx,ph=bottom-top,ps=Math.min(A.W*.25,ph*.3,120),boxes=PLACES.map(P=>({x:10+P.nx*(A.W-20)-ps/2,y:top+ps*.55+P.ny*(ph-ps*1.1)-ps/2,w:ps,h:ps}));
 g.save();g.strokeStyle=dark()?'#64748b':'#cbd5e1';g.lineWidth=4;g.setLineDash([9,7]);g.beginPath();boxes.forEach((b,i)=>{const x=b.x+ps/2,y=b.y+ps/2;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.restore();
 boxes.forEach((b,i)=>{plate(b,mark?mark(i):'');K.place(g,PLACES[i].k,b.x+ps/2,b.y+ps*.42,ps*.62,dark());say(PLACES[i].name,b.x+ps/2,b.y+ps-12,A.narrow?12:14,null,'center',700);say(String(i+1),b.x+13,b.y+14,13,dark()?'#93c5fd':PICK)});return boxes}
function tray(items,y,h){const n=items.length,w=Math.min(110,(A.W-20-(n-1)*8)/n),x0=(A.W-(n*w+(n-1)*8))/2;return items.map((k,i)=>({x:x0+i*(w+8),y,w,h,k}))}
const SCENE={
 route(y){const g=A.ctx;if(!S.route){const cw=(A.W-30)/2,ch=Math.min(A.H-y-20,cw*1.25);ROUTES.forEach((R,i)=>{const r={x:10+i*(cw+10),y:y+4,w:cw,h:ch};plate(r,S.tried===R.k?'no':'');
   const cx=r.x+cw/2,cy=r.y+ch*.36,u=cw/12;if(R.k==='home'){g.fillStyle='#b45309';g.fillRect(cx-3*u,cy-u,6*u,4.6*u);g.fillStyle='#dc2626';g.beginPath();g.moveTo(cx-4*u,cy-u);g.lineTo(cx,cy-4.4*u);g.lineTo(cx+4*u,cy-u);g.fill();g.fillStyle='#fde68a';g.fillRect(cx-.8*u,cy+1.4*u,1.6*u,2.2*u)}
   else{g.fillStyle=dark()?'#cbd5e1':'#94a3b8';g.fillRect(cx-4.4*u,cy+2.6*u,8.8*u,u);for(let j=0;j<4;j++)g.fillRect(cx-3.8*u+j*2.3*u,cy-1.6*u,u,4.2*u);g.beginPath();g.moveTo(cx-4.6*u,cy-1.6*u);g.lineTo(cx,cy-4.2*u);g.lineTo(cx+4.6*u,cy-1.6*u);g.fill()}
   para(R.name,{x:r.x,y:r.y+ch*.62,w:cw,h:ch*.34},A.narrow?14:17);spots.push({...r,route:R.k})});return}
  const boxes=plan(y,A.H-10,i=>i<S.walked?'ok':S.miss===i?'no':'');boxes.forEach((b,i)=>spots.push({...b,stop:i}))},
 place(y){const trayH=Math.min(84,(A.H-y)*.17),boxes=plan(y,A.H-trayH-18,i=>S.at[i]!=null?'ok':grab&&hit(grab,boxes0[i])?'on':''),g=A.ctx;boxes0=boxes;
  boxes.forEach((b,i)=>{if(S.at[i]!=null)K.item(g,ITEMS[S.at[i]].k,b.x+b.w*.78,b.y+b.h*.26,b.w*.42);spots.push({...b,put:i})});
  tray(ITEMS.map((x,i)=>i).filter(i=>!S.at.includes(i)).map(String),A.H-trayH-8,trayH).forEach(r=>{const i=+r.k;if(grab&&grab.i===i)return;plate(r,S.sel===i?'on':'');K.item(g,ITEMS[i].k,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.62);say(`${i+1}. ${ITEMS[i].name}`,r.x+r.w/2,r.y+r.h-12,12,null,'center',700);spots.push({...r,item:i})});
  if(grab)K.item(g,ITEMS[grab.i].k,grab.x,grab.y,60)},
 vivid(y){const g=A.ctx,V=VIVID[S.vi];if(!V){K.place(g,'sink',A.W/2,y+(A.H-y)*.4,Math.min(A.W*.5,200),dark());K.item(g,'milk',A.W/2,y+(A.H-y)*.3,90);K.burst(g,A.W/2,y+(A.H-y)*.32,80,'#f59e0b');return}
  const P=PLACES[V.i],I=ITEMS[V.i],sh=Math.min((A.H-y)*.36,A.W*.5),cx=A.W/2,cy=y+sh/2+4;plate({x:cx-sh*.7,y,w:sh*1.4,h:sh},'');K.place(g,P.k,cx,cy,sh*.7,dark());
  if(S.shown==='plain')K.item(g,I.k,cx+sh*.5,cy+sh*.28,sh*.3);else if(S.shown==='apart'){K.item(g,I.k,cx+sh*.62,y+sh*.18,sh*.22)}else say('?',cx+sh*.52,cy-sh*.3,36,dark()?'#93c5fd':PICK);
  const oh=Math.min(78,(A.H-y-sh-30)/3-6);V.opts.forEach(([kind,t],n)=>{const r={x:10,y:y+sh+14+n*(oh+8),w:A.W-20,h:oh};plate(r,S.shown===kind?'no':'');para(t,r,A.narrow?14:16);spots.push({...r,pic:kind})})},
 recall(y){const g=A.ctx,trayH=Math.min(90,(A.H-y)*.18),boxes=plan(y,A.H-trayH-18,i=>i===stopNow()&&S.ri<10?'on':''),done=S.ri>=10;
  for(let n=0;n<Math.min(S.ri,10);n++){const pl=n<5?n:9-n,b=boxes[pl];K.item(g,S.got[n],b.x+b.w*(n<5?.78:.22),b.y+b.h*.26,b.w*.36)}
  if(!done){const b=boxes[stopNow()];K.blob(g,b.x+b.w/2,b.y-6,9,9,dark()?'#93c5fd':PICK);say(S.ri<5?'Forwards':'Backwards',A.W/2,A.H-trayH-26,14,dark()?'#93c5fd':PICK);
   tray(choices(),A.H-trayH-8,trayH).forEach(r=>{plate(r,'');K.item(g,r.k,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.6);say(r.k,r.x+r.w/2,r.y+r.h-12,12,null,'center',700);spots.push({...r,recall:r.k})})}},
 jobs(y){const g=A.ctx,binH=Math.min(84,(A.H-y)*.18),gh=A.H-y-binH-24,cw=(A.W-30)/2,ch=Math.min(gh/3-8,110);
  JOBS.forEach((J,j)=>{const r={x:10+(j%2)*(cw+10),y:y+Math.floor(j/2)*(ch+8),w:cw,h:ch};if(grab&&grab.j===j)return;plate(r,S.sorted[j]!=null?'ok':S.sel===j?'on':'');para(J[0],r,A.narrow?13:16);
   if(S.sorted[j]!=null)say(S.sorted[j]?'Understand':'Memory walk',r.x+cw-8,r.y+12,11,dark()?'#86efac':OK,'right');else spots.push({...r,job:j})});
  const by=A.H-binH-10;['Memory walk','Needs understanding'].forEach((t,n)=>{const r={x:10+n*(cw+10),y:by,w:cw,h:binH};plate(r,grab&&hit(grab,r)?'on':'');if(A.narrow)para(t,r,14);else say(t,r.x+cw/2,by+binH/2,18);spots.push({...r,box:n})});
  if(grab){const r={x:grab.x-cw*.4,y:grab.y-ch*.4,w:cw*.8,h:ch*.8};plate(r,'on');para(JOBS[grab.j][0],r,13)}}};
let boxes0=[];
const MET={route:()=>S.walked>=PLACES.length,place:()=>S.at.filter(x=>x!=null).length===ITEMS.length,vivid:()=>S.vi>=VIVID.length,recall:()=>S.ri>=10,jobs:()=>JOBS.every((J,j)=>S.sorted[j]!=null)};
function ask(k){if(k==='route')return S.route?`Walk your route: tap stop ${S.walked+1}.`:'Which route will you use for your memory walk?';
 if(k==='place'){const n=ITEMS.findIndex((x,i)=>!S.at.includes(i));return`Shopping list: put each thing at a stop. Next on the list: ${ITEMS[n].name}.`}
 if(k==='vivid')return`Make a picture of ${ITEMS[VIVID[S.vi].i].name} at the ${PLACES[VIVID[S.vi].i].name}. Which one will you remember?`;
 if(k==='recall')return`The list is hidden. What is waiting at the ${PLACES[stopNow()].name}?`;
 return'Sort each job: is it a list for a memory walk, or does it need understanding?'}
function paint(){const g=A.ctx,k=PHASE[A.step];spots=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=title('Challenge: the memory walk',1);plan(y,A.H-10,()=>'');return}
 const won=MET[k]();SCENE[k](title(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const z=[...spots].reverse().find(r=>hit(p,r));if(!z)return false;
 if(z.item!=null){grab={i:z.item,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.job!=null){grab={j:z.job,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.route)chooseRoute(z.route),S.tried=z.route;else if(z.stop!=null){S.miss=z.stop!==S.walked?z.stop:null;walkTo(z.stop)}
 else if(z.put!=null&&S.sel!=null)putItem(S.sel,z.put);else if(z.pic)pickPicture(z.pic);else if(z.recall)recallPick(z.recall);else if(z.box!=null&&S.sel!=null)sortJob(S.sel,z.box);
 return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const d=grab;grab=null;const tap=Math.hypot(p.x-d.x0,p.y-d.y0)<=12;A.redraw();
 if(d.i!=null){if(tap){S.sel=d.i;return note(`Now tap the stop for the ${ITEMS[d.i].name}.`,false)}const t=spots.find(r=>r.put!=null&&hit(p,r));if(t)putItem(d.i,t.put);return}
 if(tap){S.sel=d.j;return note('Now tap a box for that card.',false)}const t=spots.find(r=>r.box!=null&&hit(p,r));if(t)sortJob(d.j,t.box)}
/* ---------- buttons for every canvas action ---------- */
function keys(){if(!bar)return;bar.innerHTML='';const k=PHASE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(k==='route'){if(!S.route)ROUTES.forEach(R=>b(R.name,()=>{S.tried=R.k;chooseRoute(R.k)}));else if(S.walked<5)PLACES.forEach((P,i)=>b(`Walk to the ${P.name}`,()=>{S.miss=i!==S.walked?i:null;walkTo(i)}))}
 if(k==='place'){const n=S.sel!=null?S.sel:ITEMS.findIndex((x,i)=>!S.at.includes(i));if(n>=0)PLACES.forEach((P,i)=>{if(S.at[i]==null)b(`Put the ${ITEMS[n].name} at the ${P.name}`,()=>putItem(n,i))})}
 if(k==='vivid'&&VIVID[S.vi])VIVID[S.vi].opts.forEach(([kind,t])=>b(t,()=>pickPicture(kind)));
 if(k==='recall'&&S.ri<10)choices().forEach(x=>b(`The ${x}`,()=>recallPick(x)));
 if(k==='jobs'){const j=S.sel!=null?S.sel:JOBS.findIndex((J,i)=>S.sorted[i]==null);if(j>=0){b(`'${JOBS[j][0]}': memory walk`,()=>sortJob(j,0));b(`'${JOBS[j][0]}': needs understanding`,()=>sortJob(j,1))}}}
/* ---------- challenge ---------- */
function nextQ(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(round+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const line=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(line)}
/* ---------- steps ---------- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{route:null,tried:null,walked:0,miss:null,at:[null,null,null,null,null],sel:null,vi:0,shown:null,ri:0,got:[],sorted:{},line:null,bad:false,check:()=>{}})}
function begin(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PHASE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&MET[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};keys();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Choose a route',p:INTRO[0],predict:{q:'Which route makes the best memory walk?',opts:['A new, exciting place','A route you know very well'],ans:1},task:'Choose a route, then walk its five stops in order',
 show:()=>demo(0,[()=>chooseRoute('museum'),()=>chooseRoute('home'),()=>walkTo(1),()=>walkTo(0),()=>walkTo(1),()=>walkTo(2),()=>walkTo(3),()=>walkTo(4)],560),go:()=>begin(0)},
{h:'One thing per place',p:INTRO[1],task:'Put all five things on the list at their stops',show:()=>demo(1,[()=>putItem(0,0),()=>putItem(1,0),()=>putItem(1,1),()=>putItem(2,2),()=>putItem(3,3),()=>putItem(4,4)],620),go:()=>begin(1)},
{h:'Make it stick',p:INTRO[2],predict:{q:'Which picture will you remember best on the walk?',opts:['A neat, normal picture','A big, strange picture that touches the place'],ans:1},task:'Choose a picture for all three stops',
 show:()=>demo(2,[()=>pickPicture('plain'),()=>pickPicture('linked'),()=>pickPicture('linked'),()=>pickPicture('linked')],800),go:()=>begin(2)},
{h:'Walk and remember',p:INTRO[3],predict:{q:'Once the list is on your route, can you say it backwards?',opts:['No, only from the start','Yes, by walking the route the other way'],ans:1},task:'Recall the list forwards, then backwards',
 show:()=>demo(3,[()=>recallPick('cheese'),...[0,1,2,3,4,4,3,2,1,0].map(n=>()=>recallPick(ITEMS[n].k))],400),go:()=>begin(3)},
{h:'Good jobs for it',p:INTRO[4],task:'Sort all six jobs',show:()=>demo(4,[()=>sortJob(0,1),...JOBS.map((J,j)=>()=>sortJob(j,J[1]))],600),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.7,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;bar.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Memory walk lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});keys()}}).start()})})();
