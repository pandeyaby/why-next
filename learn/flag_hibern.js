/* Flagship – Hibernation: a long winter sleep (Science, ages 5-6). Six scenes: feed a hedgehog real autumn food until
   its fat bar is full (milk and bread are turned away); build a dry nest; drag it into the nest and read three dials as
   its heart, warmth and breathing drop (BHPS figures); sort six animals by what they do in winter; choose the kind thing
   when you find one asleep (waking it drains the fat bar); match its jobs to the four seasons. Then a challenge.
   Not flagmigrate-style route maps or a food chain: this lab is about why and how an animal hibernates. Data: hibern_art.js. */
(()=>{const K=HIBKIT,{MEALS,STUFF,DIALS,PLANS,BEASTS,ACTS,SEASONS,JOBS,QUIZ,SAY,SEE,DONE,INK,SNOW,OK,NO,EDGE,HOT,FF}=K;
/* the slip behind each wrong challenge answer */
function slip(tag){let m='Think about food: in winter there are hardly any bugs, so some animals sleep and live on their fat.';
 if(tag==='lazy'||tag==='dark')m='It is not lazy, and it is not about the dark. In winter there is hardly any food, so it sleeps and lives on its fat.';
 if(tag==='fast')m='When it hibernates its heart slows right down, from about 190 beats a minute to about 20. That saves its fat.';
 if(tag==='stop')m='Its heart never stops. It beats very slowly, about 20 times a minute.';
 if(tag==='squirrel'||tag==='fly')m='A squirrel stays awake all winter. It digs up the nuts it hid in autumn.';
 if(tag==='wake')m='Waking it uses lots of its fat, and inside it burns fat even faster. Leave it in its nest.';
 if(tag==='milk')m='Never give a hedgehog milk: it gives it a bad tummy. Beetles and worms are its real food.';
 if(tag==='bread')m='Bread fills a hedgehog up but gives it no fat for winter. It needs beetles and worms.';
 if(tag==='fat')m='It lived on its fat all winter, so it wakes up thin and hungry.';
 if(tag==='swallow')m='A swallow does not hibernate or stay. It flies far away to a warm place where there are bugs to eat.';
 return m}
VIS.reg('flaghibern',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,drag=null,hot=[];const W={};
const MODE=['feast','nest','slow','who','shh','year','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const nextOf=(list,map)=>list.findIndex((_,i)=>map[i]==null);
/* every reply goes to the live status, the canvas label and the step check */
function reply(msg,bad){W.msg=msg;W.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();W.check()}
function oops(msg){A.sound.miss();reply(msg,true)}
/* scene 1: feed meal i */
function feed(i){const F=MEALS[i];if(W.ate[i])return;if(!F.good){W.miss='m'+i;return oops(F.why)}
 W.ate[i]=1;W.fat++;W.miss=null;A.sound.pop();reply(`${F.t}: yum. The fat bar goes up.`)}
const fedUp=()=>W.fat>=3;
/* scene 2: put thing i in the nest */
function line(i){const S=STUFF[i];if(W.nest[i])return;if(!S.good){W.miss='s'+i;return oops(S.why)}
 W.nest[i]=1;W.miss=null;A.sound.pop();reply(`${S.t} in the nest. Dry and cosy.`)}
const nestBuilt=()=>STUFF.every((S,i)=>!S.good||W.nest[i]);
/* scene 3: tuck it in, then read dial d */
function tuck(){if(W.tucked)return;W.tucked=1;A.sound.pop();reply('It curls up in its nest and starts to hibernate. Tap each dial.')}
function dial(d){const D=DIALS[d];if(!W.tucked)return reply(`${D.t} now, awake: ${D.awake}. Put it in its nest to see what changes.`);
 if(W.read[d])return;W.read[d]=1;A.sound.tick();reply(`${D.t}, hibernating: ${D.sleep}.`)}
const allRead=()=>W.tucked&&DIALS.every((_,d)=>W.read[d]);
/* scene 4: animal j into plan z */
function plan(j,z){const B=BEASTS[j];if(W.plan[j]!=null)return;if(z!==B.p){W.miss='p'+z;return oops(B.why||`A ${B.t.toLowerCase()} hibernates: it sleeps all winter.`)}
 W.plan[j]=z;W.miss=null;A.sound.pop();reply(`${B.t}: ${PLANS[z].toLowerCase()}.`)}
/* scene 5: choose act n */
function act(n){const X=ACTS[n];if(W.kind[n])return;if(!X.good){W.miss='a'+n;W.burn=1;return oops(X.why)}
 W.kind[n]=1;W.burn=0;W.miss=null;A.sound.pop();reply(X.ok)}
const kindDone=()=>ACTS.every((X,n)=>!X.good||W.kind[n]);
/* scene 6: job j into season s */
function season(j,s){const J=JOBS[j];if(W.when[j]!=null)return;if(s!==J.s){W.miss='y'+s;return oops(`${J.t} is not in ${SEASONS[s].toLowerCase()}. ${['In autumn it eats lots.','In winter it hibernates.','In spring it wakes up.','In summer it has babies.'][s]}`)}
 W.when[j]=s;W.miss=null;A.sound.pop();reply(`${SEASONS[s]}: ${J.t.toLowerCase()}.`)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark;
function banner(text,won){const g=A.ctx,fs=A.narrow?16:18,f=`800 ${fs}${FF}`,rows=K.wrap(g,text,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(dk()?'#14532d':'#dcfce7'):(dk()?'#1e293b':'#ffffff');K.box(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:EDGE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk()?SNOW:INK;rows.forEach((t,i)=>g.fillText(t,20,16+i*fs*1.3));let y=h+16;
 if(W.msg&&!won){const f2=`700 ${fs-1}${FF}`,r2=K.wrap(g,W.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=W.bad?(dk()?'#fca5a5':NO):(dk()?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,16,y+i*(fs+3)));y+=r2.length*(fs+3)+6}
 return y}
function cells(n,cols,top,bottom,cap){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(cap||999,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function card(r,state){const g=A.ctx,fill={no:dk()?'#450a0a':'#fee2e2',yes:dk()?'#14532d':'#dcfce7',lift:dk()?'#172554':'#dbeafe'}[state]||(dk()?'#1e293b':'#f8fafc');
 g.fillStyle=fill;K.box(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={no:NO,yes:OK,lift:HOT}[state]||EDGE;g.lineWidth=state?3:1.5;g.stroke()}
function label(t,x,y,w,fs,bold){const g=A.ctx,s=fs||(A.narrow?13:15);g.font=`${bold?800:700} ${s}${FF}`;g.fillStyle=dk()?SNOW:INK;g.textAlign='center';g.textBaseline='top';
 K.wrap(g,t,w-8,g.font).slice(0,3).forEach((q,i)=>g.fillText(q,x,y+i*(s+3)))}
const icon=(k,r,at,sl)=>K.pic(A.ctx,k,r.x+r.w/2,r.y+r.h*(at||.4),Math.min(r.w,r.h)*.6,dk(),sl);
/* a fat bar: n of 3 filled; drained shows a big drop */
function fatBar(x,y,h,n,drained){const g=A.ctx,w=26;g.fillStyle=dk()?'#334155':'#e2e8f0';K.box(g,x,y,w,h,8);g.fill();const f=Math.max(0,Math.min(1,n/3-(drained?.45:0)));
 g.fillStyle=drained?NO:'#f59e0b';K.box(g,x+3,y+3+(h-6)*(1-f),w-6,(h-6)*f,6);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.5;K.box(g,x,y,w,h,8);g.stroke();
 label('Fat',x+w/2,y+h+4,60,A.narrow?12:13,1)}
/* the card waiting to be moved: at the finger while dragged, else at its spot */
function waiting(spot,k,t,kind){const r=drag?{...spot,x:drag.x-spot.w/2,y:drag.y-spot.h/2}:spot;card(r,'lift');icon(k,r,.36);label(t,r.x+r.w/2,r.y+r.h*.68,r.w,A.narrow?14:16,1);if(!drag)hot.push({...spot,grab:kind})}
const lit=(r,key)=>drag&&inside(drag,r)?'lift':W.miss===key?'no':'';
const DRAW={
 feast(y){const big={x:10,y:y+4,w:A.W-70,h:A.narrow?150:170};card(big,lit(big,'hog'));icon('hog',big,.5);fatBar(A.W-50,y+8,big.h-30,W.fat,0);hot.push({...big,drop:'hog'});
  cells(5,A.narrow?3:5,big.y+big.h+12,A.H-10,130).forEach((r,i)=>{const F=MEALS[i];if(W.ate[i])return card(r,'yes'),label('Eaten',r.x+r.w/2,r.y+r.h/2-8,r.w);
   card(r,W.miss==='m'+i?'no':'');icon(F.k,r,.38);label(F.t,r.x+r.w/2,r.y+r.h*.7,r.w);hot.push({...r,grab:'meal',i})})},
 nest(y){const pit={x:A.W*.2,y:y+4,w:A.W*.6,h:A.narrow?130:140};card(pit,lit(pit,'nest'));icon('nest',pit,.55);
  STUFF.forEach((S,i)=>{if(W.nest[i])K.pic(A.ctx,S.k,pit.x+30+i*34,pit.y+28,30,dk())});label('Nest under a hedge',pit.x+pit.w/2,pit.y+pit.h-24,pit.w);hot.push({...pit,drop:'nest'});
  cells(4,A.narrow?2:4,pit.y+pit.h+12,A.H-10,140).forEach((r,i)=>{const S=STUFF[i];if(W.nest[i])return card(r,'yes'),label('In the nest',r.x+r.w/2,r.y+r.h/2-8,r.w);
   card(r,W.miss==='s'+i?'no':'');icon(S.k,r,.38);label(S.t,r.x+r.w/2,r.y+r.h*.7,r.w);hot.push({...r,grab:'stuff',i})})},
 slow(y){const half=(A.W-30)/2,h=A.narrow?120:140,home={x:20+half,y:y+4,w:half,h};card(home,lit(home,'bed')||(W.tucked?'yes':''));icon('nest',home,.72);
  if(W.tucked)K.pic(A.ctx,'zzz',home.x+home.w/2,home.y+home.h*.56,Math.min(home.w,home.h)*.55,dk(),1);label(W.tucked?'Hibernating':'Nest',home.x+home.w/2,home.y+8,home.w,null,1);hot.push({...home,drop:'bed'});
  if(!W.tucked)waiting({x:10,y:y+4,w:half,h},'hog','Hedgehog','hog');
  cells(3,3,y+h+16,A.H-10,150).forEach((r,d)=>{const D=DIALS[d],on=W.tucked&&W.read[d];card(r,on?'yes':'');icon(D.k,r,.32,W.tucked);label(D.t,r.x+r.w/2,r.y+r.h*.58,r.w,null,1);
   label(on?D.sleep:D.awake,r.x+r.w/2,r.y+r.h*.58+(A.narrow?17:19),r.w,A.narrow?12:13);hot.push({...r,tap:()=>dial(d)})})},
 who(y){const r=cells(3,3,y+4,y+(A.narrow?180:170),170),j=nextOf(BEASTS,W.plan);
  r.forEach((q,z)=>{card(q,lit(q,'p'+z));label(PLANS[z],q.x+q.w/2,q.y+8,q.w,null,1);
   BEASTS.forEach((B,i)=>{if(W.plan[i]!==z)return;const n=BEASTS.slice(0,i).filter((_,k)=>W.plan[k]===z).length,s=Math.min(q.w/2.3,60);K.pic(A.ctx,B.k,q.x+q.w/2+(n%2?s*.55:-s*.55),q.y+q.h-s*.75-Math.floor(n/2)*s*.95,s*.95,dk())});
   hot.push({...q,drop:z})});
  if(j>=0){const top=r[0].y+r[0].h+12;waiting({x:A.W/2-80,y:top,w:160,h:Math.min(120,A.H-top-10)},BEASTS[j].k,BEASTS[j].t,'beast')}},
 shh(y){const pile={x:10,y:y+4,w:A.W-70,h:A.narrow?110:120};card(pile,'');K.pic(A.ctx,'leaves',pile.x+pile.w*.3,pile.y+pile.h*.5,Math.min(pile.w,pile.h)*.55,dk());K.pic(A.ctx,'zzz',pile.x+pile.w*.62,pile.y+pile.h*.58,Math.min(pile.w,pile.h)*.6,dk(),1);label('Asleep in the leaves',pile.x+pile.w*.62,pile.y+8,pile.w*.5,A.narrow?12:13,1);
  fatBar(A.W-50,y+8,pile.h-30,3,W.burn);
  cells(4,2,pile.y+pile.h+12,A.H-10,140).forEach((r,n)=>{const X=ACTS[n];card(r,W.kind[n]?'yes':W.miss==='a'+n?'no':'');label(X.t,r.x+r.w/2,r.y+r.h/2-14,r.w,A.narrow?14:16,1);hot.push({...r,tap:()=>act(n)})})},
 year(y){const r=cells(4,A.narrow?2:4,y+4,y+(A.narrow?230:150),130),j=nextOf(JOBS,W.when);
  r.forEach((q,s)=>{const got=W.when.indexOf(s);card(q,lit(q,'y'+s)||(got>=0?'yes':''));label(SEASONS[s],q.x+q.w/2,q.y+8,q.w,null,1);
   if(got>=0){K.pic(A.ctx,JOBS[got].k,q.x+q.w/2,q.y+q.h*.46,Math.min(q.w,q.h)*.36,dk(),JOBS[got].k==='zzz');label(JOBS[got].t,q.x+q.w/2,q.y+q.h-(A.narrow?32:36),q.w,A.narrow?12:13)}hot.push({...q,drop:s})});
  if(j>=0){const top=r[r.length-1].y+r[0].h+12;waiting({x:A.W/2-85,y:top,w:170,h:Math.min(120,A.H-top-10)},JOBS[j].k,JOBS[j].t,'job')}}};
const GOAL={feast:fedUp,nest:nestBuilt,slow:allRead,who:()=>nextOf(BEASTS,W.plan)<0,shh:kindDone,year:()=>nextOf(JOBS,W.when)<0};
const ASK={feast:'Drag food to the hedgehog.',nest:'Drag the right things into the nest.',slow:'Drag the hedgehog into its nest. Then tap each dial.',who:'What does it do in winter? Drag each animal.',shh:'Tap the two kind things to do.',year:'Drag each job to its season.'};
function draw(){const g=A.ctx,m=MODE[A.step];hot=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=banner('Challenge: how do animals get through winter?',1);cells(4,4,y+8,A.H-12,130).forEach((r,i)=>{card(r,'');icon(['hog','nest','squirrel','swallow'][i],r,.5)});return}
 const i=MODE.indexOf(m),won=GOAL[m]();DRAW[m](banner(won?DONE[i]:ASK[m],won));A.fx.draw(g)}
/* ---------- pointer: carry a card to a target, or tap a tile ---------- */
function down(p){const z=[...hot].reverse().find(r=>inside(p,r));if(!z)return false;if(z.grab){drag={kind:z.grab,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.tap)z.tap();return false}
function move(p){if(drag){drag.x=p.x;drag.y=p.y;A.redraw()}}
function up(p){if(!drag)return;const d=drag;drag=null;A.redraw();const t=hot.find(r=>r.drop!=null&&inside(p,r));
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12){if(d.kind==='meal')feed(d.i);if(d.kind==='stuff')line(d.i);return}
 if(!t)return;if(d.kind==='meal'&&t.drop==='hog')feed(d.i);if(d.kind==='stuff'&&t.drop==='nest')line(d.i);if(d.kind==='hog'&&t.drop==='bed')tuck();
 if(d.kind==='beast'&&typeof t.drop==='number')plan(nextOf(BEASTS,W.plan),t.drop);if(d.kind==='job'&&typeof t.drop==='number')season(nextOf(JOBS,W.when),t.drop)}
/* ---------- buttons: every drag and tap has a button too ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='feast')MEALS.forEach((F,i)=>{if(!W.ate[i])b(`Feed: ${F.t.toLowerCase()}`,()=>feed(i))});
 if(m==='nest')STUFF.forEach((S,i)=>{if(!W.nest[i])b(`In the nest: ${S.t.toLowerCase()}`,()=>line(i))});
 if(m==='slow'){if(!W.tucked)b('Put the hedgehog in its nest',tuck);DIALS.forEach((D,d)=>{if(!(W.tucked&&W.read[d]))b(`Look at: ${D.t.toLowerCase()}`,()=>dial(d))})}
 if(m==='who'){const j=nextOf(BEASTS,W.plan);if(j>=0)PLANS.forEach((z,k)=>b(`${BEASTS[j].t}: ${z.toLowerCase()}`,()=>plan(j,k)))}
 if(m==='shh')ACTS.forEach((X,n)=>{if(!W.kind[n])b(X.t,()=>act(n))});
 if(m==='year'){const j=nextOf(JOBS,W.when);if(j>=0)SEASONS.forEach((s,k)=>b(`${JOBS[j].t}: ${s.toLowerCase()}`,()=>season(j,k)))}}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=QUIZ[qi%QUIZ.length],all=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,order=all.slice(k).concat(all.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Pick an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const say=right?`Yes: ${a}.`:slip(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(say)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in W)delete W[k];Object.assign(W,{fat:0,ate:{},nest:{},tucked:0,read:{},plan:[],kind:{},burn:0,when:[],miss:null,msg:null,bad:false,check:()=>{}})}
function enter(i){clear();c.say(SEE[i]);A.cv.setAttribute('aria-label',SEE[i]);const m=MODE[i];
 W.check=()=>{if(A.step===i&&!A.isDone&&GOAL[m]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,moves,ms){STEPS[i].go();const mine=gen;moves.forEach((f,k)=>setTimeout(()=>{if(mine===gen)f()},(k+1)*ms))}
const STEPS=[
{h:'Getting ready in autumn',p:SAY[0],predict:{q:'Why does a hedgehog eat so much in autumn?',opts:['To keep warm today','To store fat for the winter'],ans:1},task:'Fill the fat bar',
 show:()=>demo(0,[()=>feed(1),()=>feed(0),()=>feed(2),()=>feed(4)],600),go:()=>enter(0)},
{h:'A cosy nest',p:SAY[1],task:'Put the two right things in the nest',show:()=>demo(1,[()=>line(1),()=>line(0),()=>line(2)],650),go:()=>enter(1)},
{h:'A very slow body',p:SAY[2],predict:{q:'When a hedgehog hibernates, its heart beats\u2026',opts:['Faster, to keep warm','Very, very slowly'],ans:1},task:'Tuck it in and tap all three dials',
 show:()=>demo(2,[()=>dial(0),tuck,()=>dial(0),()=>dial(1),()=>dial(2)],550),go:()=>enter(2)},
{h:'Who sleeps all winter?',p:SAY[3],predict:{q:'Does a squirrel sleep all winter?',opts:['Yes, like a hedgehog','No: it digs up nuts it hid'],ans:1},task:'Sort all six animals',
 show:()=>demo(3,[()=>plan(0,0),()=>plan(1,0),()=>plan(1,2),()=>plan(2,1),()=>plan(3,0),()=>plan(4,2),()=>plan(5,0)],480),go:()=>enter(3)},
{h:'Shh! Let it sleep',p:SAY[4],predict:{q:'Is it kind to take a sleeping hedgehog inside to keep warm?',opts:['Yes: it is cold outside','No: leave it in its nest'],ans:1},task:'Tap the two kind things',
 show:()=>demo(4,[()=>act(2),()=>act(0),()=>act(3)],700),go:()=>enter(4)},
{h:'A hedgehog\u2019s year',p:SAY[5],task:'Put each job in its season',show:()=>demo(5,[()=>season(0,0),()=>season(1,2),()=>season(1,1),()=>season(2,2),()=>season(3,3)],600),go:()=>enter(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>W.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{chal.hidden=X.step!==6;pad.hidden=X.step===6;controls()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Hibernation buttons'},c.el('div',{class:'fl-below'},A.below));chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
