/* Flagship – Small things stay out of mouths, noses and ears (Personal & Social, Responsible Decision-Making, ages 3-4).
   Five scenes and a challenge: drag food to the mouth box and small things to a grown-up; drop things onto a coin-sized
   checking circle to see which are small enough to get stuck; choose what to do when a bead or pea is stuck in a nose
   or ear (with poke, sniff, shake and hide as traps); find the tiny batteries and magnets in a room; and sort who must
   tell a grown-up now (a swallowed battery when the child feels fine). Not flagaskeat (plants outside) or flagmeds.
   Data and pictures: smallthings_art.js. */
(()=>{const K=SMTKIT,{MOUTH,BINS,TEST,STUCK,STUCKWHY,ROOM,TELL,TELLBOX,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the reply to a wrong challenge answer, naming the slip */
function slipLine(tag){let m=K.SLIP[tag]||'Only food goes in your mouth, and nothing goes in your nose or ears.';
 if(tag==='fit')m='If it fits in the small circle, it can get stuck in a throat, even if it is smooth.';
 if(tag==='fine')m='Feeling fine does not mean it is safe. Tell a grown-up straight away.';
 if(tag==='nose')m='Nothing goes up your nose. If it is stuck, breathe through your mouth and tell a grown-up.';
 return m}
VIS.reg('flagsmallthings',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,gen=0,hold=null,hits=[];const S={};
const SCENE=['mouth','test','stuck','room','tell','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const dk=()=>A.col.dark,ink=()=>dk()?PALE:INK,good=()=>dk()?'#86efac':OK,bad=()=>dk()?'#fca5a5':BAD;
/* every outcome: speak it, describe the canvas, redraw, then test the task */
function tell(msg,wrong){S.msg=msg;S.wrong=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* scene 0: put card i in box b */
function toBox(i,b){if(i==null||i<0||S.put[i]!=null)return;const [name,,want]=MOUTH[i];S.sel=null;
 if(b!==want){S.miss=i;return tell(want===1?`No! A ${name} is small. It can get stuck in your throat. Give it to a grown-up.`:`A ${name} is food. It can go in your mouth when a grown-up gives it to you.`,true)}
 S.put[i]=b;S.miss=null;tell(b===0?`Yes! A ${name} is food for your mouth.`:`Yes! The ${name} goes to a grown-up.`)}
const nextLeft=(arr,done)=>arr.findIndex((_,i)=>done[i]==null);
/* scene 1: test thing i on the circle */
function tryFit(i){if(i==null||i<0||S.tried[i]!=null)return;const [name,,size]=TEST[i],fits=size<1;S.tried[i]=fits;S.last=i;
 tell(fits?`The ${name} fits in the circle. It is small enough to get stuck. Keep it out of mouths!`:`The ${name} is too big for the circle. It cannot get stuck, but it still stays out of your mouth.`,false)}
/* scene 2: pick card j for the current stuck problem */
function choose(j){const P=STUCK[S.si];if(!P)return;const [,kind]=P.cards[j];
 if(kind!=='ok'){S.miss=j;return tell(STUCKWHY[kind],true)}
 S.si++;S.miss=null;tell(`Yes! ${P.who} tells a grown-up, who can get ${P.what} out safely.`+(S.si<STUCK.length?' Next one.':''))}
/* scene 3: tap thing i in the room */
function spot(i){const [name,,,,danger]=ROOM[i];if(S.found.includes(i))return tell(`You found that ${name} already.`);
 if(!danger){S.miss=i;return tell(`The ${name} is fine to play with. Look for tiny round batteries and tiny magnets.`,true)}
 S.found.push(i);S.miss=null;tell(`${cap(name)}! Do not touch. Tell a grown-up.`)}
const dangerCount=()=>ROOM.filter(r=>r[4]).length;
/* scene 4: put story card i in box b */
function sortTell(i,b){if(i==null||i<0||S.told[i]!=null)return;const [t,,want]=TELL[i];S.sel=null;
 if(b!==want){S.miss=i;return tell(want===0?(/feels fine/.test(t)?'Feeling fine is not enough. A swallowed battery can hurt inside. Tell a grown-up now.':'This needs a grown-up now. Tell them straight away.'):'That is all fine: nothing small is near a mouth, nose or ear.',true)}
 S.told[i]=b;S.miss=null;tell(b===0?'Yes! Tell a grown-up now.':'Yes, all fine.')}
/* ---------- drawing ---------- */
function box(r,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function say2(t,x,y,w,px,wt){const g=A.ctx,f=`${wt||800} ${px}${FONT}`,rows=K.wrap(g,t,w-10,f).slice(0,3);g.font=f;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,x,y+i*(px+4)));return rows.length*(px+4)}
function top(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.wrong?bad():good();ls.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
function cells(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||999,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
const art=(k,x,y,s)=>K.pic(A.ctx,k,x,y,s,dk());
/* two boxes along the bottom and cards above; list = [label, picture, want], placed = done map, act = drop handler */
function sorter(y,list,labels,placed,act,cols){const bh=Math.min(116,(A.H-y)*.28),cs=cells(list.length,cols,y+4,A.H-bh-22,140),bins=cells(2,2,A.H-bh-12,A.H-12,bh);
 bins.forEach((r,b)=>{box(r,hold&&within(hold,r)?'on':'');say2(labels[b],r.x+r.w/2,r.y+8,r.w,A.narrow?15:17);
  list.map((_,i)=>i).filter(i=>placed[i]===b).forEach((i,n)=>art(list[i][1],r.x+r.w*(n+.5)/4,r.y+r.h*.68,Math.min(r.w/4.4,r.h*.44)));hits.push({...r,bin:b,tap:()=>act(S.sel!=null?S.sel:nextLeft(list,placed),b)})});
 cs.forEach((r,i)=>{if(placed[i]!=null)return;let q=r;if(hold&&hold.i===i)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};
  box(q,S.miss===i?'no':S.sel===i?'on':'');const long=list[i][0].length>16;art(list[i][1],q.x+q.w/2,q.y+q.h*(long?.24:.34),Math.min(q.w,q.h)*(long?.32:.44));
  say2(list[i][0],q.x+q.w/2,q.y+q.h*(long?.46:.64),q.w,A.narrow?(long?12:14):(long?14:16),700);if(!hold)hits.push({...r,card:i})})}
const PAINT={
 mouth(y){sorter(y,MOUTH,BINS,S.put,toBox,3)},
 test(y){const g=A.ctx,cs=cells(TEST.length,3,A.H-Math.min(210,(A.H-y)*.44),A.H-10,96),gapH=cs[0].y-y-8,cy=y+gapH/2,R=Math.min(gapH/3.4,A.W/7,58);
  g.beginPath();g.arc(A.W/2,cy-8,R,0,7);g.fillStyle=dk()?'#1e293b':'#fff';g.fill();g.setLineDash([7,5]);g.lineWidth=3;g.strokeStyle=hold&&Math.hypot(hold.x-A.W/2,hold.y-cy)<R*2.2?PICK:ink();g.stroke();g.setLineDash([]);
  hits.push({x:A.W/2-R*2,y:cy-R*2,w:R*4,h:R*4,circle:1});
  if(S.last!=null){const [,k,size]=TEST[S.last];art(k,A.W/2,cy-8,Math.min(R*2*size/(k==='ball'||k==='teddy'||k==='block'?.9:.8),gapH*1.05));
   g.beginPath();g.arc(A.W/2,cy-8,R,0,7);g.setLineDash([7,5]);g.lineWidth=3;g.strokeStyle=size<1?BAD:OK;g.stroke();g.setLineDash([])}
  say2('coin-size circle',A.W/2,cy+R-2,A.W,A.narrow?13:15,700);
  cs.forEach((r,i)=>{let q=r;if(hold&&hold.i===i)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};const t=S.tried[i];box(q,t===true?'no':t===false?'ok':S.sel===i?'on':'');
   art(TEST[i][1],q.x+q.w/2,q.y+q.h*.3,Math.min(q.w,q.h)*.5);say2(TEST[i][0],q.x+q.w/2,q.y+q.h*.56,q.w,A.narrow?12:15,700);
   if(t!=null){g.font=`800 ${A.narrow?12:14}${FONT}`;g.fillStyle=t?bad():good();g.textAlign='center';g.textBaseline='top';g.fillText(t?'fits!':'too big',q.x+q.w/2,q.y+q.h*.78)}
   if(!hold&&t==null)hits.push({...r,card:i})})},
 stuck(y){const P=STUCK[S.si],nar=A.narrow,ch=nar?Math.min(58,(A.H-y)*.14):Math.min(84,(A.H-y)*.22),cardsH=nar?3*ch+20:ch,room=A.H-y-cardsH-(P?54:20),fs=Math.min(A.W*.42,room*.72);
  K.face(A.ctx,A.W/2,y+fs*.66+4,fs,P?P.where:null,dk());if(!P){say2('Tell a grown-up.',A.W/2,A.H-cardsH,A.W,nar?20:24);return}
  say2(`${P.who} has ${P.what} stuck in ${P.pr} ${P.where}.`,A.W/2,y+fs*1.2+8,A.W,nar?16:18);
  cells(3,nar?1:3,A.H-cardsH-10,A.H-10,ch).forEach((r,j)=>{box(r,S.miss===j?'no':'');say2(P.cards[j][0],r.x+r.w/2,r.y+r.h/2-11,r.w,nar?17:19);hits.push({...r,pick:j})})},
 room(y){const g=A.ctx,D=dk(),rm={x:10,y:y+4,w:A.W-20,h:A.H-y-14};g.fillStyle=D?'#1c1917':'#fef9c3';K.rr(g,rm.x,rm.y,rm.w,rm.h,14);g.fill();g.fillStyle=D?'#292524':'#fde68a';g.fillRect(rm.x,rm.y+rm.h*.55,rm.w,rm.h*.45);
  const s=Math.min(rm.w/6,rm.h/3.2,96);ROOM.forEach((o,i)=>{const x=rm.x+o[2]*rm.w,yy=rm.y+o[3]*rm.h,found=S.found.includes(i),sz=o[4]?s*.62:s;
   art(o[1],x,yy,sz);if(found||S.miss===i){g.beginPath();g.arc(x,yy,sz*.62,0,7);g.lineWidth=4;g.strokeStyle=found?OK:BAD;g.stroke()}
   hits.push({x:x-Math.max(30,sz*.6),y:yy-Math.max(30,sz*.6),w:Math.max(60,sz*1.2),h:Math.max(60,sz*1.2),spot:i})})},
 tell(y){sorter(y,TELL,TELLBOX,S.told,sortTell,A.narrow?2:3)}};
const OVER={mouth:()=>MOUTH.every((_,i)=>S.put[i]!=null),test:()=>TEST.every((_,i)=>S.tried[i]!=null),stuck:()=>S.si>=STUCK.length,room:()=>S.found.length>=dangerCount(),tell:()=>TELL.every((_,i)=>S.told[i]!=null)};
function ask(k){if(k==='mouth')return'Food in the mouth box. Small things to a grown-up.';if(k==='test')return'Drag each thing onto the coin-size circle. Does it fit?';
 if(k==='stuck')return'Something is stuck. What is the best thing to do?';if(k==='room')return`Find the tiny batteries and magnets: ${S.found.length} of ${dangerCount()}.`;return'Tell a grown-up now, or all fine?'}
function draw(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: what goes in, and what to do',1),s=Math.min((A.H-y)*.5,A.W/5);['apple','coin','battery'].forEach((p,i)=>art(p,A.W*(i+1)/4,y+(A.H-y)/2,s));return}
 const won=OVER[k]();PAINT[k](top(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: drag a card to a box or the circle; tap cards, boxes, choices and room things ---------- */
function down(p){const z=[...hits].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.card!=null){hold={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
 if(z.bin!=null)z.tap();else if(z.circle&&S.sel!=null)tryFit(S.sel);else if(z.pick!=null)choose(z.pick);else if(z.spot!=null)spot(z.spot);return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(){if(!hold)return;const h=hold;hold=null;const k=SCENE[A.step];
 if(Math.hypot(h.x-h.x0,h.y-h.y0)<8){if(k==='test')return tryFit(h.i);S.sel=h.i;S.miss=null;A.redraw();return}
 const z=hits.find(r=>within(h,r)&&(r.bin!=null||r.circle));if(!z)return A.redraw();if(z.circle)tryFit(h.i);else if(k==='mouth')toBox(h.i,z.bin);else sortTell(h.i,z.bin)}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='mouth'){const i=nextLeft(MOUTH,S.put);if(i>=0)BINS.forEach((t,j)=>b(`${cap(MOUTH[i][0])}: ${t.toLowerCase()}`,()=>toBox(i,j)))}
 if(k==='test')TEST.forEach((t,i)=>{if(S.tried[i]==null)b(`Test the ${t[0]}`,()=>tryFit(i))});
 const P=STUCK[S.si];if(k==='stuck'&&P)P.cards.forEach((cd,j)=>b(cd[0],()=>choose(j)));
 if(k==='room')ROOM.forEach((o,i)=>{if(!S.found.includes(i))b(`Tap the ${o[0]}${ROOM.filter(r=>r[0]===o[0]).length>1?' '+(ROOM.slice(0,i).filter(r=>r[0]===o[0]).length+1):''}`,()=>spot(i))});
 if(k==='tell'){const i=nextLeft(TELL,S.told);if(i>=0)TELLBOX.forEach((t,j)=>b(`${TELL[i][0]} ${t}`,()=>sortTell(i,j)))}}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const m=right?`Yes: ${a}.`:slipLine(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(m)}
/* ---------- steps ---------- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{put:{},tried:{},last:null,si:0,found:[],told:{},sel:null,miss:null,msg:null,wrong:false,test:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Only food in my mouth',p:INTRO[0],task:'Sort all six things',show:()=>demo(0,[()=>toBox(0,1),()=>toBox(0,0),()=>toBox(1,1),()=>toBox(2,0),()=>toBox(3,1),()=>toBox(4,0),()=>toBox(5,1)],520),go:()=>open(0)},
{h:'The coin-size circle',p:INTRO[1],predict:{q:'Is it OK to suck a marble if you do not swallow it?',opts:['Yes, if I do not swallow it','No, it can slip down and get stuck'],ans:1},task:'Test all six things',
 show:()=>demo(1,TEST.map((_,i)=>()=>tryFit(i)),560),go:()=>open(1)},
{h:'Stuck in a nose or ear',p:INTRO[2],predict:{q:'Ben has a bead stuck up his nose. Should he poke it out?',opts:['Yes, poke it out','No, tell a grown-up'],ans:1},task:'Help Ben, Ava and Leo',
 show:()=>demo(2,[()=>choose(0),()=>choose(1),()=>choose(1),()=>choose(2),()=>choose(0)],650),go:()=>open(2)},
{h:'Find the tiny batteries',p:INTRO[3],task:'Find all the tiny batteries and magnets',show:()=>demo(3,[()=>spot(1),()=>spot(0),()=>spot(2),()=>spot(5)],650),go:()=>open(3)},
{h:'Tell a grown-up now',p:INTRO[4],predict:{q:'Sam swallowed a tiny battery. He says "I feel fine!" What now?',opts:['Wait and see','Tell a grown-up straight away'],ans:1},task:'Sort all six cards',
 show:()=>demo(4,[()=>sortTell(0,1),()=>sortTell(0,0),()=>sortTell(1,1),()=>sortTell(2,0),()=>sortTell(3,1),()=>sortTell(4,0),()=>sortTell(5,0)],520),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.25,draw:X=>{draw()},onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Small things lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
