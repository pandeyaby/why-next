/* Flagship – Looking after a pet: what it needs every day (Personal & Social, ages 6-7). Six scenes, one per need:
   sort a rabbit's food (hay is the big pile, carrots a small treat, people food never); spot bowls that need fresh water;
   give a rabbit and a goldfish the right home; sort pets that need a friend of their own kind from a Syrian hamster that
   lives alone; give each pet the thing it likes doing; spot a poorly pet and tell a grown-up. Then a challenge.
   Not flaggentle (gentle hands) or the dog-safety lab: this one is about meeting a pet's needs. Data: petcare_art.js. */
(()=>{const P=PETKIT,{ZONES,FOODS,BOWLS,HOMES,LODGERS,PALS,CRITTERS,DOINGS,PLAYERS,LOOKS,QUIZ,SAY,SEE,WELL,INK,PALE,GOOD,BAD,RIM,PICK,FONT}=P;
/* the slip behind each wrong challenge answer */
function slipFor(tag){let m='Think about what the pet needs, not what people like.';
 if(tag==='carrot')m='Carrots are sugary. Most of a rabbit\u2019s food is hay, with carrots only as a small treat.';
 if(tag==='pellets')m='Pellets are just an egg cup a day. Hay is the big pile.';
 if(tag==='bowl')m='A small bowl or jar gets dirty fast and has no room. A goldfish needs a big tank with a filter.';
 if(tag==='alone')m='Toys do not talk back. A rabbit alone gets lonely; it needs another friendly rabbit.';
 if(tag==='people')m='People sweets like chocolate can make a dog very ill. Never share them.';
 if(tag==='water')m='Old, dirty water can make a pet ill. It needs fresh, clean water every day.';
 if(tag==='wait')m='A rabbit that stops eating can get very ill fast. Tell a grown-up now, so they can call the vet.';
 return m}
VIS.reg('flagpetcare',c=>{c.fig.classList.add('young');
let A,ctl,quizBox,qn=-1,epoch=0,held=null,zones=[];const G={};
const SCENE=['food','water','home','pals','play','vet','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* one place for feedback: live status, canvas label, then the step goal check */
function tell(msg,oops){G.note=msg;G.oops=!!oops;c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();G.goal()}
const firstLeft=(list,got)=>list.findIndex((_,i)=>got[i]==null);
/* scene 1: put food i into zone z */
function feed(i,z){const F=FOODS[i];if(G.food[i]!=null)return;
 if(z!==F.z){G.miss=z;A.sound.miss();return tell(F.z===2?'No! '+F.ok:F.z===0?'Hay is not a small bit. It is most of a rabbit\u2019s food.':F.no,true)}
 G.food[i]=z;G.miss=null;A.sound.pop();tell(F.ok,false)}
/* scene 2: tap bowl b to change it */
function refill(b){if(G.fresh[b])return;const B=BOWLS[b];
 if(!B.need){G.miss=b;A.sound.miss();return tell('That bowl is full and clean. Leave it.',true)}
 G.fresh[b]=1;G.miss=null;A.sound.pop();tell(`${B.t}: you ask a grown-up and it gets fresh water.`,false)}
const bowlsDone=()=>BOWLS.every((B,b)=>!B.need||G.fresh[b]);
/* scene 3: pet j into home h */
function house(j,h){const Q=LODGERS[j];if(G.home[j]!=null)return;
 if(h!==Q.home){G.miss=h;A.sound.miss();return tell(Q.why[h],true)}
 G.home[j]=h;G.miss=null;A.sound.pop();tell(`${Q.t}: ${HOMES[h].t.toLowerCase()}. ${j?'Room to swim, and the filter keeps the water clean.':'Room to hop, run and stand up tall.'}`,false)}
/* scene 4: pet j into group z */
function group(j,z){const Q=CRITTERS[j];if(G.pal[j]!=null)return;
 if(z!==Q.z){G.miss=z;A.sound.miss();return tell(Q.no,true)}
 G.pal[j]=z;G.miss=null;A.sound.pop();tell(z?`${Q.t}: happy on its own.`:`${Q.t}: it needs a friend like itself.`,false)}
/* scene 5: give thing d to pet p */
function give(d,p){const D=DOINGS[d];if(G.gave[d]!=null)return;
 if(PLAYERS[p].k!==D.who){G.miss=p;A.sound.miss();const owner=PLAYERS.find(x=>x.k===D.who).t.toLowerCase();return tell(`${D.t} is for the ${owner}. What does the ${PLAYERS[p].t.toLowerCase()} like doing?`,true)}
 G.gave[d]=p;G.miss=null;A.sound.pop();tell(`${PLAYERS[p].t}: ${D.t.toLowerCase()}.`,false)}
/* scene 6: tap pet n if it looks poorly */
function check(n){if(G.sick[n])return;const S=LOOKS[n];
 if(!S.sick){G.miss=n;A.sound.miss();return tell(`${S.t}: this pet looks well.`,true)}
 G.sick[n]=1;G.miss=null;A.sound.pop();tell(`${S.t}: that pet looks poorly. Tell a grown-up now.`,false)}
const vetDone=()=>LOOKS.every((S,n)=>!S.sick||G.sick[n]);
/* ---------- painting ---------- */
function topBar(text,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,font=`800 ${fs}${FONT}`,ls=P.lines(g,text,A.W-40,font),h=ls.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');P.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?GOOD:RIM;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?PALE:INK;ls.forEach((t,i)=>g.fillText(t,20,16+i*fs*1.3));let y=h+16;
 if(G.note&&!won){const f2=`700 ${fs-1}${FONT}`,l2=P.lines(g,G.note,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=G.oops?(dk?'#fca5a5':BAD):(dk?'#86efac':GOOD);l2.forEach((t,i)=>g.fillText(t,16,y+i*(fs+3)));y+=l2.length*(fs+3)+6}
 return y}
function grid(n,cols,top,bottom,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||999,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function tile(r,look){const g=A.ctx,dk=A.col.dark,fills={no:dk?'#450a0a':'#fee2e2',yes:dk?'#14532d':'#dcfce7',up:dk?'#172554':'#dbeafe'};
 g.fillStyle=fills[look]||(dk?'#1e293b':'#f8fafc');P.rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={no:BAD,yes:GOOD,up:PICK}[look]||RIM;g.lineWidth=look?3:1.5;g.stroke()}
function words(t,x,y,w,size,heavy){const g=A.ctx,fs=size||(A.narrow?13:15);g.font=`${heavy?800:700} ${fs}${FONT}`;g.fillStyle=A.col.dark?PALE:INK;g.textAlign='center';g.textBaseline='top';
 P.lines(g,t,w-8,g.font).slice(0,3).forEach((s,i)=>g.fillText(s,x,y+i*(fs+3)))}
const art=(k,r,at,sad)=>P.draw(A.ctx,k,r.x+r.w/2,r.y+r.h*(at||.4),Math.min(r.w,r.h)*.6,A.col.dark,sad);
/* the card being carried: drawn at the finger while held, otherwise at its home spot */
function carried(home,k,label,kind){const r=held?{...home,x:held.x-home.w/2,y:held.y-home.h/2}:home;tile(r,'up');art(k,r,.36);words(label,r.x+r.w/2,r.y+r.h*.68,r.w,A.narrow?14:16,1);if(!held)zones.push({...home,grab:kind})}
/* drop targets in a row, each listing what has landed in it */
function bins(names,top,bottom,landed,kinds){const rs=grid(names.length,names.length,top,bottom,170);
 rs.forEach((r,z)=>{tile(r,held&&within(held,r)?'up':G.miss===z?'no':'');words(names[z],r.x+r.w/2,r.y+8,r.w,A.narrow?13:15,1);
  landed.forEach((v,i)=>{if(v!==z)return;const n=landed.slice(0,i).filter(q=>q===z).length,s=Math.min(r.w/2.8,56);P.draw(A.ctx,kinds[i],r.x+s*.7+(n%3)*s,r.y+r.h-s*.8-Math.floor(n/3)*s,s*.9,A.col.dark)});
  zones.push({...r,drop:z})});return rs}
const PAINT={
 food(y){const r=bins(ZONES,y+4,y+(A.narrow?190:180),G.food,FOODS.map(f=>f.k)),i=firstLeft(FOODS,G.food);
  if(i>=0){const top=r[0].y+r[0].h+12,card={x:A.W/2-80,y:top,w:160,h:Math.min(120,A.H-top-10)};carried(card,FOODS[i].k,FOODS[i].t,'food')}},
 water(y){grid(4,A.narrow?2:4,y+6,A.H-12,190).forEach((r,b)=>{const B=BOWLS[b],done=G.fresh[b];tile(r,done?'yes':G.miss===b?'no':'');art(done?'full':B.k,r,.42);
  words(done?'Fresh water':B.t,r.x+r.w/2,r.y+r.h*.7,r.w);zones.push({...r,tap:()=>refill(b)})})},
 home(y){const r=grid(4,A.narrow?2:4,y+4,y+(A.narrow?250:170),150),j=firstLeft(LODGERS,G.home);
  r.forEach((q,h)=>{const who=G.home.indexOf(h);tile(q,held&&within(held,q)?'up':who>=0?'yes':G.miss===h?'no':'');art(HOMES[h].k,q,.36);words(HOMES[h].t,q.x+q.w/2,q.y+q.h*.66,q.w,A.narrow?12:14);
   if(who>=0)P.draw(A.ctx,LODGERS[who].k,q.x+q.w-22,q.y+20,30,A.col.dark);zones.push({...q,drop:h})});
  if(j>=0){const top=r[r.length-1].y+r[0].h+12,card={x:A.W/2-75,y:top,w:150,h:Math.min(110,A.H-top-10)};carried(card,LODGERS[j].k,LODGERS[j].t,'pet')}},
 pals(y){const r=bins(PALS,y+4,y+(A.narrow?200:190),G.pal,CRITTERS.map(q=>q.k)),j=firstLeft(CRITTERS,G.pal);
  if(j>=0){const top=r[0].y+r[0].h+12,card={x:A.W/2-80,y:top,w:160,h:Math.min(120,A.H-top-10)};carried(card,CRITTERS[j].k,CRITTERS[j].t,'pal')}},
 play(y){const r=grid(3,3,y+4,y+(A.narrow?170:180),180),d=firstLeft(DOINGS,G.gave);
  r.forEach((q,p)=>{const got=G.gave.indexOf(p);tile(q,held&&within(held,q)?'up':got>=0?'yes':G.miss===p?'no':'');art(PLAYERS[p].k,q,.38);words(PLAYERS[p].t,q.x+q.w/2,q.y+q.h*.72,q.w,A.narrow?14:16,1);
   if(got>=0)P.draw(A.ctx,DOINGS[got].k,q.x+q.w-20,q.y+20,28,A.col.dark);zones.push({...q,drop:p})});
  if(d>=0){const top=r[0].y+r[0].h+12,card={x:A.W/2-85,y:top,w:170,h:Math.min(120,A.H-top-10)};carried(card,DOINGS[d].k,DOINGS[d].t,'doing')}},
 vet(y){grid(4,2,y+6,A.H-12,170).forEach((r,n)=>{const S=LOOKS[n],hit=G.sick[n];tile(r,hit?'yes':G.miss===n?'no':'');art(S.k,r,.4,S.sad);words(S.t,r.x+r.w/2,r.y+r.h*.72,r.w);
  if(hit)P.draw(A.ctx,'vet',r.x+r.w-22,r.y+22,30,A.col.dark);zones.push({...r,tap:()=>check(n)})})}};
const AIM={food:()=>firstLeft(FOODS,G.food)<0,water:bowlsDone,home:()=>firstLeft(LODGERS,G.home)<0,pals:()=>firstLeft(CRITTERS,G.pal)<0,play:()=>firstLeft(DOINGS,G.gave)<0,vet:vetDone};
const ASK={food:'Drag each food to where it goes.',water:'Tap each bowl that needs fresh water.',home:'Drag each pet to its home.',pals:'Friend or alone? Drag each pet.',play:'Drag each thing to the pet that needs it.',vet:'Tap each pet that looks poorly.'};
function paint(){const g=A.ctx,dk=A.col.dark,m=SCENE[A.step];zones=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=topBar('Challenge: what does the pet need?',1);grid(5,5,y+8,A.H-12,130).forEach((r,i)=>{tile(r,'');art(['hay','full','run','rabbit','vet'][i],r,.5)});return}
 const i=SCENE.indexOf(m),won=AIM[m]();PAINT[m](topBar(won?WELL[i]:ASK[m],won));A.fx.draw(g)}
/* ---------- pointer: drag the waiting card, or tap a tile ---------- */
function press(p){const z=[...zones].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.grab){held={kind:z.grab,x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}
 if(z.tap)z.tap();return false}
function slide(p){if(held){held.x=p.x;held.y=p.y;A.redraw()}}
function release(p){if(!held)return;const h=held;held=null;A.redraw();if(Math.hypot(p.x-h.sx,p.y-h.sy)<=12)return;
 const t=zones.find(r=>r.drop!=null&&within(p,r));if(!t)return;
 if(h.kind==='food')feed(firstLeft(FOODS,G.food),t.drop);if(h.kind==='pet')house(firstLeft(LODGERS,G.home),t.drop);
 if(h.kind==='pal')group(firstLeft(CRITTERS,G.pal),t.drop);if(h.kind==='doing')give(firstLeft(DOINGS,G.gave),t.drop)}
/* ---------- buttons: every drag and tap also has a button ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const m=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(m==='food'){const i=firstLeft(FOODS,G.food);if(i>=0)ZONES.forEach((z,k)=>b(`${FOODS[i].t}: ${z.toLowerCase()}`,()=>feed(i,k)))}
 if(m==='water')BOWLS.forEach((B,k)=>{if(!G.fresh[k])b(`Change: ${B.t.toLowerCase()}`,()=>refill(k))});
 if(m==='home'){const j=firstLeft(LODGERS,G.home);if(j>=0)HOMES.forEach((H,k)=>b(`${LODGERS[j].t}: ${H.t.toLowerCase()}`,()=>house(j,k)))}
 if(m==='pals'){const j=firstLeft(CRITTERS,G.pal);if(j>=0)PALS.forEach((z,k)=>b(`${CRITTERS[j].t}: ${z.toLowerCase()}`,()=>group(j,k)))}
 if(m==='play'){const d=firstLeft(DOINGS,G.gave);if(d>=0)PLAYERS.forEach((q,k)=>b(`${DOINGS[d].t}: ${q.t.toLowerCase()}`,()=>give(d,k)))}
 if(m==='vet')LOOKS.forEach((S,k)=>{if(!G.sick[k])b(`Looks poorly: ${S.t.toLowerCase()}`,()=>check(k))})}
/* ---------- challenge: each wrong answer carries its slip ---------- */
function ask(){qn++;const Q=QUIZ[qn%QUIZ.length],opts=[[Q.a,'ok'],...Q.o],turn=(qn+2)%3,list=opts.slice(turn).concat(opts.slice(0,turn));
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Pick an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quizBox.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),yes=t==='ok';if(yes)A.win();else A.sound.miss();
 const m=yes?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in G)delete G[k];Object.assign(G,{food:[],fresh:{},home:[],pal:[],gave:[],sick:{},miss:null,note:null,oops:false,goal:()=>{}})}
function open(i){reset();c.say(SEE[i]);A.cv.setAttribute('aria-label',SEE[i]);const m=SCENE[i];
 G.goal=()=>{if(A.step===i&&!A.isDone&&AIM[m]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WELL[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,moves,ms){STEPS[i].go();const mine=epoch;moves.forEach((f,k)=>setTimeout(()=>{if(mine===epoch)f()},(k+1)*ms))}
const STEPS=[
{h:'What does a rabbit eat?',p:SAY[0],predict:{q:'What should most of a rabbit\u2019s food be?',opts:['Carrots','Hay'],ans:1},task:'Sort all six foods',
 show:()=>play(0,[()=>feed(0,1),()=>feed(0,0),()=>feed(1,1),()=>feed(2,0),()=>feed(2,1),()=>feed(3,1),()=>feed(4,2),()=>feed(5,2)],550),go:()=>open(0)},
{h:'Fresh water every day',p:SAY[1],task:'Give fresh water to every bowl that needs it',show:()=>play(1,[()=>refill(0),()=>refill(1),()=>refill(2),()=>refill(3)],700),go:()=>open(1)},
{h:'A home that fits',p:SAY[2],predict:{q:'Is a small round bowl a good home for a goldfish?',opts:['Yes: fish are small','No: it needs a big tank with a filter'],ans:1},task:'Find a home for both pets',
 show:()=>play(2,[()=>house(0,0),()=>house(0,1),()=>house(1,2),()=>house(1,3)],800),go:()=>open(2)},
{h:'A friend, or alone?',p:SAY[3],predict:{q:'Bun the rabbit has lots of toys. Is Bun happy living all alone?',opts:['Yes: toys are enough','No: Bun needs a rabbit friend'],ans:1},task:'Sort all three pets',
 show:()=>play(3,[()=>group(0,1),()=>group(0,0),()=>group(1,0),()=>group(2,0),()=>group(2,1)],700),go:()=>open(3)},
{h:'Time to be itself',p:SAY[4],task:'Give each pet its thing to do',show:()=>play(4,[()=>give(0,1),()=>give(0,0),()=>give(1,1),()=>give(2,2)],700),go:()=>open(4)},
{h:'Is it poorly?',p:SAY[5],predict:{q:'Your rabbit has not eaten all morning, but it looks fine. What do you do?',opts:['Wait and see','Tell a grown-up now'],ans:1},task:'Find both poorly pets',
 show:()=>play(5,[()=>check(0),()=>check(1),()=>check(2)],800),go:()=>open(5)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>G.goal()});
FK.shell(c,{steps:STEPS,ratio:.64,tall:1.3,draw:paint,onStep:X=>{quizBox.hidden=X.step!==6;ctl.hidden=X.step===6;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Pet care buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:slide,up:release});buttons()}}).start()})})();
