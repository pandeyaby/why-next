/* Flagship – Digital footprint and reputation (Personal & Social, ages 14-15). Five scenes and a challenge: sort traces
   into active (you chose to share) and passive (collected or posted about you); drag a delete marker along a 30-minute
   timeline and count the copies already out of your hands; set the audience for four posts and see who can see each one;
   apply the five-year test to six possible posts; and choose replies to pressure to post or send images. Not flagfeed
   (filter bubbles and misinformation, ages 12-13) or flagnetsafe (staying safe online, ages 7-9). Data: digifoot_art.js. */
(()=>{const D=DFTKIT,{INK,PALE,GOOD,WARN,EDGE,SEL,FACE,TRACES,SIDES,SPREAD,END,LEVELS,POSTS,VIEWERS,FUTURE,ACTS,PRESS,ASKS,INTRO,ALT,DONE}=D;
function why(tag){let m=D.SLIP[tag]||'Think about who could end up seeing it, and for how long.';
 if(tag==='gone')m='Deleting removes your copy only. Anything screenshotted or shared before then is still out there.';
 if(tag==='settings')m='A private account picks the first audience. Any follower can still screenshot or reshare.';
 if(tag==='active')m='No posts is not no footprint. Searches, location data, cookies and tags by friends are traces too.';
 return m}
VIS.reg('flagdigifoot',c=>{
let A,pad,quizBox,qi=-1,run=0,zones=[];const S={};
const MODE=['trace','delete','audience','future','pressure','quiz'],cur=()=>MODE[A.step];
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txc=()=>dk()?PALE:INK,okc=()=>dk()?'#86efac':GOOD,noc=()=>dk()?'#fca5a5':WARN,qt=t=>`\u2018${t}\u2019`;
function speak(msg,slip){S.note=msg;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* ---------- scenes 1 and 4: sort cards into boxes ---------- */
const cards=()=>cur()==='trace'?TRACES:FUTURE,boxes=()=>cur()==='trace'?SIDES:ACTS;
function lift(i){if(S.put[i]!=null)return speak(`${qt(cards()[i][0])} is sorted already.`,true);S.held=i;speak(`${qt(cards()[i][0])}: which box?`)}
function place(i,b){if(i==null)return speak('Pick a card first, then a box.',true);S.held=null;const[t,want,note]=cards()[i];
 if(b!==want)return speak(`Not ${qt(boxes()[b])}. ${note}`,true);S.put[i]=b;const left=cards().length-Object.keys(S.put).length;speak(`${boxes()[b]}: ${note}`+(left?` ${left} left.`:''))}
/* ---------- scene 2: delete marker on a timeline ---------- */
const copiesAt=m=>SPREAD.filter(e=>e.t<m).length;
function nudge(d){S.mk=Math.max(0,Math.min(END,S.mk+d));S.del=null;speak(`Marker at minute ${S.mk}.`)}
function erase(){const n=copiesAt(S.mk);S.del=S.mk;S.tries[n?'late':'early']=1;
 speak(n?`Deleted at minute ${S.mk}. Your post is gone, but ${n} cop${n>1?'ies':'y'} made before then ${n>1?'are':'is'} still out there: ${SPREAD.filter(e=>e.t<S.mk).map(e=>e.who.toLowerCase()).join('; ')}.`:
  `Deleted at minute ${S.mk}, before anyone copied it. This time it really is gone.`)}
/* ---------- scene 3: audience settings ---------- */
function setLevel(r,l){const P=POSTS[r];S.lvl[r]=l;S.row=r;speak(P.why[l],l!==P.best)}
/* ---------- scene 5: pressure replies ---------- */
function reply(j){const P=PRESS[S.pq];if(!P)return;const[,good,note]=P.opts[j];if(!good)return speak(note,true);S.pq++;speak(note+(S.pq<PRESS.length?' Next message.':''))}
/* ---------- drawing ---------- */
function txt(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FACE}`;g.fillStyle=col||txc();g.textAlign=al||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function wrap(t,x,y,w,px,al,wt){const ls=D.lines(A.ctx,t,w,`${wt||700} ${px}${FACE}`),lh=px*1.25;ls.forEach((s,i)=>txt(s,al==='center'?x+w/2:x,y+lh/2+i*lh,px,txc(),al||'left',wt||700));return ls.length*lh}
const high=(t,w,px)=>D.lines(A.ctx,t,w,`700 ${px}${FACE}`).length*px*1.25;
function card(z,tone){const g=A.ctx,N=dk(),bg={ok:N?'#14532d':'#dcfce7',no:N?'#450a0a':'#fee2e2',on:N?'#172554':'#dbeafe'}[tone]||(N?'#1e293b':'#fff');
 g.fillStyle=bg;D.rr(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=tone?2.5:1.3;g.strokeStyle={ok:GOOD,no:WARN,on:SEL}[tone]||EDGE;g.stroke()}
function banner(t,won){const g=A.ctx,N=dk(),px=A.narrow?14:16,ls=D.lines(g,t,A.W-40,`800 ${px}${FACE}`),h=ls.length*px*1.3+14;
 card({x:10,y:8,w:A.W-20,h},won?'ok':'');ls.forEach((s,i)=>txt(s,20,15+px*.6+i*px*1.3,px));let y=h+12;
 if(S.note&&!won){const ms=D.lines(g,S.note,A.W-32,`700 ${px-1}${FACE}`).slice(0,4);ms.forEach((s,i)=>txt(s,16,y+px*.5+i*(px+3),px-1,S.slip?noc():okc(),'left',700));y+=ms.length*(px+3)+6}
 return y}
const PAINT={
 sort(y){const C=cards(),B=boxes(),nb=B.length,cols=A.narrow?2:3,gap=8,av=A.H-y,ev=cur()==='future'?D.lines(A.ctx,D.EVID,A.W-28,`700 ${A.narrow?11:13}${FACE}`).length*(A.narrow?14:16)+10:0,
   left=C.length-Object.keys(S.put).length,nl=Math.ceil(left/cols),bh=Math.max(Math.min(150,av*.34),Math.min(av*.72,av-ev-20-nl*(64+gap))),cw=(A.W-20-(cols-1)*gap)/cols,nr=Math.ceil(C.length/cols),
   ch=Math.min(64,(av-Math.min(150,av*.34)-ev-20-(nr-1)*gap)/nr),px=A.narrow?12:14;let k=0;
  if(ev)wrap(D.EVID,14,A.H-bh-14-ev+4,A.W-28,A.narrow?11:13,'left',700);
  C.forEach(([t],i)=>{if(S.put[i]!=null)return;const z0={x:10+(k%cols)*(cw+gap),y:y+Math.floor(k/cols)*(ch+gap),w:cw,h:ch};k++;
   const z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-cw/2,y:S.drag.y-ch/2}:z0;card(z,S.held===i?'on':'');wrap(t,z.x+6,z.y+(z.h-high(t,z.w-12,px))/2,z.w-12,px,'center');zones.push({...z0,card:i})});
  const bw=(A.W-20-(nb-1)*8)/nb;B.forEach((t,b)=>{const z={x:10+b*(bw+8),y:A.H-bh-10,w:bw,h:bh};card(z,'');const hh=wrap(t,z.x+4,z.y+4,z.w-8,A.narrow?12:14,'center',800);
   let yy=z.y+hh+8;C.forEach(([s],i)=>{if(S.put[i]===b)yy+=wrap(s,z.x+5,yy,z.w-10,A.narrow?9:11,'center',600)+1});zones.push({...z,box:b})})},
 delete(y){const g=A.ctx,x0=30,x1=A.W-30,ty=y+50,X=m=>x0+(x1-x0)*m/END;S.track={x0,x1,y:ty};
  g.strokeStyle=EDGE;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x0,ty);g.lineTo(x1,ty);g.stroke();
  [0,10,20,30].forEach(m=>txt(`${m} min`,X(m),ty+22,A.narrow?11:13,txc(),'center',600));
  SPREAD.forEach((e,i)=>{const x=X(e.t),hit=S.mk>e.t;g.fillStyle=hit?noc():EDGE;g.beginPath();g.arc(x,ty,8,0,7);g.fill();txt(String(i+1),x,ty-18,A.narrow?12:14,txc(),'center')});
  const mx=X(S.mk);g.fillStyle=WARN;g.beginPath();g.moveTo(mx,ty-6);g.lineTo(mx-12,ty-30);g.lineTo(mx+12,ty-30);g.closePath();g.fill();
  g.strokeStyle=WARN;g.lineWidth=3;g.beginPath();g.moveTo(mx,ty-6);g.lineTo(mx,ty+8);g.stroke();zones.push({x:mx-24,y:ty-40,w:48,h:56,mark:1});
  let yy=ty+44;const px=A.narrow?12:14,n=S.del==null?null:copiesAt(S.del);
  SPREAD.forEach((e,i)=>{const z={x:10,y:yy,w:A.W-20,h:high(e.who,A.W-110,px)+12},on=n!=null&&e.t<S.del;card(z,on?'no':'');txt(`${i+1}`,22,z.y+z.h/2,px);txt(`min ${e.t}`,A.W-18,z.y+z.h/2,px-1,txc(),'right',600);
   wrap(e.who,40,z.y+6,A.W-110,px);yy+=z.h+6});
  const s=n==null?`Marker at minute ${S.mk}. Press Delete to delete there.`:n?`Deleted at ${S.del} min: ${n} cop${n>1?'ies':'y'} still out there.`:`Deleted at ${S.del} min: no copies. Gone.`;
  wrap(s,14,yy+4,A.W-28,px+1,'left',800)},
 audience(y){const px=A.narrow?12:14,lw=(A.W-28)/4;let yy=y;
  POSTS.forEach((P,r)=>{const set=S.lvl[r],ok=set===P.best,th=high(P.t,A.W-30,px),z={x:10,y:yy,w:A.W-20,h:th+54};card(z,set==null?(S.row===r?'on':''):ok?'ok':'no');wrap(P.t,16,yy+6,A.W-32,px,'left',800);
   LEVELS.forEach((L,l)=>{const b={x:14+l*lw,y:yy+th+12,w:lw-6,h:34};card(b,set===l?(ok?'ok':'no'):'');wrap(L,b.x+2,b.y+(34-high(L,b.w-4,A.narrow?10:12))/2,b.w-4,A.narrow?10:12,'center',700);zones.push({...b,lv:l,row:r})});yy+=z.h+6});
  const r=S.row==null?0:S.row,l=S.lvl[r];if(l==null)return;txt(`Who can see it at ${qt(LEVELS[l])}:`,14,yy+12,px,txc(),'left');yy+=28;const w=(A.W-28)/2;
  VIEWERS.forEach(([v,can],i)=>{const yes=can[l]===1;txt(`${yes?'\u2713':'\u2717'} ${v}`,14+(i%2)*w,yy+Math.floor(i/2)*24,px,yes?okc():noc(),'left',700)})},
 pressure(y){const P=PRESS[Math.min(S.pq,PRESS.length-1)],px=A.narrow?13:15,g=A.ctx;let yy=y;
  const mh=high(P.m,A.W-60,px)+16;g.fillStyle=dk()?'#334155':'#e2e8f0';D.rr(g,14,yy,A.W-60,mh,14);g.fill();wrap(P.m,24,yy+8,A.W-80,px,'left',800);yy+=mh+12;
  if(S.pq>=PRESS.length){wrap('All three answered. No promise or timer makes a shared image safe.',14,yy,A.W-28,px,'left',800);return}
  P.opts.forEach(([t],j)=>{const h=high(t,A.W-50,px)+14,z={x:30,y:yy,w:A.W-40,h};card(z,'');wrap(t,40,yy+7,A.W-60,px);zones.push({...z,pick:j});yy+=h+8})}};
const SOLVED={trace:()=>Object.keys(S.put).length===TRACES.length,delete:()=>!!(S.tries.early&&S.tries.late),audience:()=>POSTS.every((P,r)=>S.lvl[r]===P.best),
 future:()=>Object.keys(S.put).length===FUTURE.length,pressure:()=>S.pq>=PRESS.length};
const GOAL={trace:'Which traces did you choose to share, and which were collected or posted about you?',delete:'Delete once before anyone copies it, and once after.',
 audience:'Pick the best audience for each post.',future:'The five-year test: post it, change it or ask first, or don\u2019t post?'};
function draw(){const g=A.ctx,m=cur();zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=banner('Challenge: your footprint, your reputation',1);['Active and passive traces','Copies outlive a delete','Settings pick the first audience','Would you be fine with it in five years?'].forEach((t,i)=>{const z={x:20,y:y+10+i*58,w:A.W-40,h:48};card(z,'');txt(t,z.x+14,z.y+24,A.narrow?14:16)});return}
 const won=SOLVED[m](),goal=m==='pressure'?`Message ${Math.min(S.pq,2)+1} of 3: what is the best reply?`:GOAL[m],y=banner(won?DONE[A.step]:goal,won);
 (m==='trace'||m==='future'?PAINT.sort:PAINT[m])(y);A.fx.draw(g)}
/* ---------- pointer: drag cards and the delete marker, tap choices ---------- */
const find=(p,key)=>[...zones].reverse().find(z=>z[key]!=null&&inside(p,z));
function down(p){const m=cur();
 if(m==='trace'||m==='future'){const z=find(p,'card');if(z){S.drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=find(p,'box');if(b)place(S.held,b.box);return false}
 if(m==='delete'){if(find(p,'mark')||(S.track&&Math.abs(p.y-S.track.y)<30)){S.slide=1;slideTo(p);return true}return false}
 if(m==='audience'){const z=find(p,'lv');if(z)setLevel(z.row,z.lv);return false}
 if(m==='pressure'){const z=find(p,'pick');if(z)reply(z.pick)}return false}
function slideTo(p){const T=S.track,m=Math.round((p.x-T.x0)/(T.x1-T.x0)*END);S.mk=Math.max(0,Math.min(END,m));S.del=null;A.cv.setAttribute('aria-label',`Delete marker at minute ${S.mk}.`);A.redraw()}
function move(p){if(S.slide)return slideTo(p);if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){if(S.slide){S.slide=0;return speak(`Marker at minute ${S.mk}. Press Delete to delete there.`)}const d=S.drag;if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12,b=find(p,'box');
 if(far&&b)place(d.i,b.box);else if(!far)lift(d.i);else A.redraw()}
/* ---------- buttons for everything on the canvas ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const m=cur(),add=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},pad,t);e.onclick=f};
 if(m==='trace'||m==='future'){cards().forEach(([t],i)=>{if(S.put[i]==null)add(t,()=>lift(i),S.held===i)});if(Object.keys(S.put).length<cards().length)boxes().forEach((t,b)=>add(`Put in: ${t}`,()=>place(S.held,b)))}
 if(m==='delete'){add('Marker back 1 minute',()=>nudge(-1));add('Marker on 1 minute',()=>nudge(1));add('Marker on 5 minutes',()=>nudge(5));add(`Delete at minute ${S.mk}`,erase)}
 if(m==='audience')POSTS.forEach((P,r)=>LEVELS.forEach((L,l)=>{if(S.lvl[r]!==P.best)add(`${P.t}: ${L}`,()=>setLevel(r,l))}));
 if(m==='pressure'&&S.pq<PRESS.length)PRESS[S.pq].opts.forEach(([t],j)=>add(t,()=>reply(j)))}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=ASKS[qi%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qi+1)%3,o=all.slice(r).concat(all.slice(0,r));
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 o.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quizBox.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}.`:why(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(msg)}
/* ---------- steps ---------- */
function clear(){run++;for(const k in S)delete S[k];Object.assign(S,{put:{},held:null,drag:null,mk:12,del:null,tries:{},slide:0,track:null,lvl:{},row:null,pq:0,note:null,slip:false,check:()=>{}})}
function enter(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const m=MODE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&SOLVED[m]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Two kinds of trace',p:INTRO[0],predict:{q:'You never post anything. Do you still have a digital footprint?',opts:['No: no posts, no footprint','Yes: traces are collected about you too'],ans:1},
 task:'Sort all 8 traces',show:()=>play(0,TRACES.flatMap(([,b],i)=>[()=>lift(i),()=>place(i,b)]),220),go:()=>enter(0)},
{h:'Delete is not undo',p:INTRO[1],predict:{q:'You delete a photo 20 minutes after sending it. Is it gone?',opts:['Yes: deleted means gone','Not if someone copied it first'],ans:1},
 task:'Delete before the first copy, then after it',show:()=>play(1,[()=>{S.mk=2},()=>erase(),()=>{S.mk=20},()=>erase()],600),go:()=>enter(1)},
{h:'Who can see it?',p:INTRO[2],task:'Set the best audience for all 4 posts',show:()=>play(2,POSTS.map((P,r)=>()=>setLevel(r,P.best)),600),go:()=>enter(2)},
{h:'The five-year test',p:INTRO[3],predict:{q:'Can what you post online help you get a job or a college place?',opts:['No: it can only hurt','Yes: it can help as well as hurt'],ans:1},
 task:'Decide on all 6 posts',show:()=>play(3,FUTURE.flatMap(([,b],i)=>[()=>lift(i),()=>place(i,b)]),220),go:()=>enter(3)},
{h:'Under pressure',p:INTRO[4],task:'Answer all 3 messages',show:()=>play(4,PRESS.map(P=>()=>reply(P.opts.findIndex(o=>o[1]))),800),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.7,draw:()=>draw(),onStep:X=>{quizBox.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Digital footprint lab buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
