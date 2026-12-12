/* Flagship – Keeping a chat going: my turn, your turn (English, Speaking & Listening, ages 3-4).
   Five scenes with big targets for small hands: pass the chat ball to whoever talks next (and wait while Bea is still
   talking); sort Pip's replies to 'I have a puppy!' into same thing or something else; pick replies that keep Bea's
   questions going while a chain counts the turns ('Yes.' on its own stops it); pick a question back so Bea gets a
   turn; and put the steps for starting a chat in order (go close, say hi and her name, ask). Every drag or tap has a
   button twin, and every result is read out. Data and sources: chat_art.js. */
(()=>{const {COL,TYPE,FRIENDS,LINES,PUPPY,BINS,ROUNDS,NEWS,START,SLOTS,HEAD,TELL,WON,QS,slipFor}=CHATKIT;
VIS.reg('flagchat',c=>{c.fig.classList.add('young');
let A,pad,quiz,qn=-1,run=0,held=null,spots=[];const S={};
const SCENES=['ball','topic','keep','askback','start','chal'];
const tone=k=>COL[k][A.col.dark?1:0],g=()=>A.ctx,inside=(p,b)=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const who=i=>FRIENDS[i][0],SWAPS=LINES.filter((L,j)=>!j||L[0]!==LINES[j-1][0]).length;
/* say the result, put it on the canvas label and banner, then see if the task is finished */
function tell(text,slip){S.line=text;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* scene 1: the chat ball goes to the friend who talks next */
function pass(to){const next=LINES[S.t+1];if(!next)return;let m;
 if(to===next[0]){S.t++;S.ball=to;S.turns+=LINES[S.t][0]!==LINES[S.t-1][0]?1:0;return tell(`${who(to)}: ${LINES[S.t][1]}`)}
 if(LINES[S.t][2]){m=`${who(LINES[S.t][0])} is still talking. Wait until ${who(LINES[S.t][0])} stops.`;return tell(m,true)}
 m=`${who(LINES[S.t][0])} just talked. Now it is ${who(next[0])}\u2019s turn. Turns go back and forth.`;tell(m,true)}
/* scene 2: the top reply card goes into a box */
function drop(bin){const k=PUPPY[S.k];if(!k)return;let m;
 if(bin===k[1]){S.k++;S.bad=null;return tell(`Yes. ${k[0]} ${k[2]}`)}
 S.bad=bin;m=`Not this box. ${k[2]}`;tell(m,true)}
/* scenes 3 and 4: Pip picks a reply; a good one adds two turns to the chain */
function reply(set,good,i){const R=set[S.r];if(!R)return;const [said,why]=R[2][i];let m;
 if(why===good){S.r++;S.chain+=2;S.miss=null;return tell(`Good turn! Pip: ${said} The chat keeps going.`)}
 S.miss=i;m=`Pip: ${said} The chat stops. ${slipFor(why)}`;tell(m,true)}
/* scene 5: the next card goes into the next place */
function place(i){if(S.order.includes(i)||S.order.length>=3)return;const want=S.order.length,[card,at]=START[i];let m;
 if(at===want){S.order.push(i);S.nope=null;return tell(S.order.length===3?`${card} Bea: A rocket! Want to help?`:`${SLOTS[want]}: ${card}. What comes next?`)}
 S.nope=i;m=at<0?slipFor('shout'):`Not yet. ${slipFor('order')}`;tell(m,true)}
/* drawing */
function box(b,fill,edge,lw,r){A.paint.rrect(b.x,b.y,b.w,b.h,r||18);g().fillStyle=fill;g().fill();g().strokeStyle=edge;g().lineWidth=lw||2;g().stroke()}
function text(t,x,y,px,ink,al,wt){const k=g();k.font=`${wt||800} ${px}${TYPE}`;k.fillStyle=ink||tone('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=g(),out=[];k.font=`800 ${px}${TYPE}`;t.split(' ').forEach(word=>{const L=out.length;if(L&&k.measureText(out[L-1]+' '+word).width<=w)out[L-1]+=' '+word;else out.push(word)});return out}
function block(t,x,y,w,px,ink,max){const rows=lines(t,w,px).slice(0,max||3);rows.forEach((r,n)=>text(r,x,y+(n-(rows.length-1)/2)*(px+6),px,ink));return rows.length}
function header(t,won){const px=A.narrow?18:20,rows=lines(t,A.W-44,px),h=rows.length*(px+8)+18;box({x:8,y:6,w:A.W-16,h},won?tone('goodbg'):tone('tile'),won?tone('good'):tone('rim'),won?3:1.5,16);
 rows.forEach((r,n)=>text(r,24,17+n*(px+8)+px/2,px,null,'left'));let y=h+12;
 if(S.line&&!won){const m=lines(S.line,A.W-36,px-2).slice(0,3);m.forEach((r,n)=>text(r,18,y+n*(px+4)+px/2,px-2,S.slip?tone('stop'):tone('good'),'left',700));y+=m.length*(px+4)+8}return y}
/* a friend: a round face with a name under it */
function face(i,x,y,r,glow){const k=g();k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fillStyle=tone(i?'beabg':'pipbg');k.fill();k.lineWidth=glow?6:3;k.strokeStyle=tone(i?'bea':'pip');k.stroke();
 text(FRIENDS[i][1],x,y+2,Math.round(r*1.05),null,'center',400);text(who(i),x,y+r+18,A.narrow?18:20,tone(i?'bea':'pip'))}
/* a speech bubble with a little tail pointing at the talker */
function bubble(t,x,y,w,i,px){const rows=lines(t,w-28,px).slice(0,3),h=rows.length*(px+6)+26,b={x:x-w/2,y,w,h};box(b,tone(i?'beabg':'pipbg'),tone(i?'bea':'pip'),3,20);
 rows.forEach((r,n)=>text(r,x,y+h/2+(n-(rows.length-1)/2)*(px+6),px));return h}
/* the chain of turns: one bead per turn, coloured by who talked */
function beads(y,n,goal){const r=A.narrow?14:17,gap=r*2+8,x0=A.W/2-(goal-1)*gap/2;for(let j=0;j<goal;j++){const k=g(),on=j<n;k.beginPath();k.arc(x0+j*gap,y,r,0,Math.PI*2);
  k.fillStyle=on?tone(j%2?'pipbg':'beabg'):tone('paper');k.fill();k.lineWidth=on?3:1.5;k.strokeStyle=on?tone(j%2?'pip':'bea'):tone('rim');k.stroke();if(on)text(String(j+1),x0+j*gap,y+1,A.narrow?14:16)}
 text(`${n} turn${n===1?'':'s'}`,A.W/2,y+r+16,A.narrow?16:18,tone('mute'))}
const DRAW={
 ball(y){const r=Math.min(A.W*.16,64),cy=y+r+6,xs=[A.W*.27,A.W*.73];[1,0].forEach(i=>{face(i,xs[i],cy,r,S.ball===i);spots.push({x:xs[i]-r,y:cy-r,w:r*2,h:r*2+30,friend:i})});
  const L=LINES[S.t],by=cy+r+40,h=bubble(L[1]+(L[2]?'  \u2026':''),A.W/2,by,Math.min(A.W-24,520),L[0],A.narrow?19:22);
  const b0=held||{x:xs[S.ball]+(S.ball?-1:1)*r*.95,y:cy+r*.75},br=A.narrow?24:28;const k=g();k.beginPath();k.arc(b0.x,b0.y,br,0,Math.PI*2);k.fillStyle=tone('goodbg');k.fill();k.lineWidth=3;k.strokeStyle=tone('good');k.stroke();
  text('\u26BD',b0.x,b0.y+1,br*1.2,null,'center',400);if(!held)spots.push({x:b0.x-br,y:b0.y-br,w:br*2,h:br*2,ball:1});beads(by+h+34,S.turns,SWAPS)},
 topic(y){const px=A.narrow?18:20,bh=bubble('I have a puppy!',A.W/2,y+2,Math.min(A.W-24,360),1,px),k=PUPPY[S.k],ch=A.narrow?84:80;let top=y+bh+14;
  if(k){const w=Math.min(400,A.W*.9),b={x:A.W/2-w/2,y:top,w,h:ch};if(held){b.x=held.x-w/2;b.y=held.y-ch/2}box(b,tone('pipbg'),tone('pip'),4,18);text('\u{1F43B}',b.x+28,b.y+ch/2,26,null,'center',400);
   block(k[0],b.x+w/2+14,b.y+ch/2,w-80,px);if(!held)spots.push({...b,card:1});top+=ch+16}
  const gap=10,bw=(A.W-20-gap)/2,bh2=Math.max(90,Math.min(A.narrow?190:170,A.H-top-10));BINS.forEach((name,i)=>{const b={x:10+i*(bw+gap),y:top,w:bw,h:bh2},bad=S.bad===i;
   box(b,bad?tone('stopbg'):i?tone('tile'):tone('goodbg'),bad?tone('stop'):i?tone('rim'):tone('good'),bad?4:3);text(i?'\u2194\uFE0F':'\u{1F436}',b.x+bw/2,b.y+30,28,null,'center',400);
   block(name,b.x+bw/2,b.y+68,bw-16,A.narrow?17:19,bad?tone('stop'):null,2);const n=PUPPY.slice(0,S.k).filter(d=>d[1]===i).length;if(n)text('\u2713 '.repeat(n).trim(),b.x+bw/2,b.y+bh2-18,16,tone('good'));spots.push({...b,bin:i})})},
 keep(y){chatScene(y,ROUNDS,7)},
 askback(y){chatScene(y,NEWS,5)},
 start(y){const near=S.order.length===3,r=A.narrow?40:46;face(1,A.W*.78,y+r+6,r,near);text('\u{1F9F1}',A.W*.78+r+(A.narrow?2:16),y+r*1.6,26,null,'center',400);face(0,near?A.W*.52:A.W*.18,y+r+6,r,false);
  const sy=y+2*r+44,gap=8,sw=(A.W-20-2*gap)/3,sh=A.narrow?96:84;SLOTS.forEach((n,j)=>{const b={x:10+j*(sw+gap),y:sy,w:sw,h:sh},got=S.order[j];
   box(b,got!=null?tone('goodbg'):tone('paper'),got!=null?tone('good'):tone('rim'),got!=null?3:2);text(n,b.x+16,b.y+16,16,tone('mute'));
   if(got!=null)block(START[got][0],b.x+sw/2,b.y+sh/2+6,sw-14,A.narrow?14:16,null,4);spots.push({...b,slot:j})});
  const left=near?[]:START.map((_,i)=>i).filter(i=>!S.order.includes(i)),ty=sy+sh+14,cols=A.narrow?1:2,tw=(A.W-20-(cols-1)*10)/cols,th=A.narrow?54:64;
  left.forEach((i,n)=>{const b={x:10+(n%cols)*(tw+10),y:ty+Math.floor(n/cols)*(th+10),w:tw,h:th},bad=S.nope===i;if(held&&held.i===i){b.x=held.x-tw/2;b.y=held.y-th/2}
   box(b,bad?tone('stopbg'):tone('tile'),bad?tone('stop'):tone('pip'),bad?4:3,16);block(START[i][0],b.x+tw/2,b.y+th/2,tw-20,A.narrow?16:18,bad?tone('stop'):null,2);if(!(held&&held.i===i))spots.push({...b,pick:i})})}};
/* scenes 3 and 4: Bea's words on top, the chain of turns, then three reply tiles */
function chatScene(y,set,goal){const R=set[S.r],px=A.narrow?19:21;face(1,A.narrow?44:56,y+40,A.narrow?32:36,true);
 const bw=A.W-(A.narrow?96:124),said=S.r?set[S.r-1][1]+(R?' '+R[0]:''):R[0],bh=bubble(said,A.W-bw/2-10,y+4,bw,1,px);let top=Math.max(y+96,y+bh+16);beads(top+16,Math.min(goal,1+S.chain),goal);top+=64;
 if(!R)return;const th=Math.max(60,Math.min(A.narrow?80:72,(A.H-top-20)/3));R[2].forEach(([said],i)=>{const b={x:10,y:top+i*(th+10),w:A.W-20,h:th},bad=S.miss===i;
  box(b,bad?tone('stopbg'):tone('pipbg'),bad?tone('stop'):tone('pip'),bad?4:3,18);text('\u{1F43B}',b.x+30,b.y+th/2,26,null,'center',400);block(said,b.x+b.w/2+16,b.y+th/2,b.w-90,A.narrow?18:20,bad?tone('stop'):null,2);spots.push({...b,say:i})})}
const OVER={ball:()=>S.t>=LINES.length-1,topic:()=>S.k>=PUPPY.length,keep:()=>S.r>=ROUNDS.length,askback:()=>S.r>=NEWS.length,start:()=>S.order.length===3};
function paintAll(){const part=SCENES[A.step];spots=[];g().fillStyle=tone('paper');g().fillRect(0,0,A.W,A.H);
 if(part==='chal'){const y=header('Challenge: wait your turn, talk about the same thing, and ask one back.',1);face(1,A.W*.32,y+(A.H-y)/2,50,1);face(0,A.W*.68,y+(A.H-y)/2,50,1);return}
 const won=OVER[part]();DRAW[part](header(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(g())}
/* pointer: tap a friend, box, tile or place; or pick up the ball or a card and drop it */
function press(p){const z=[...spots].reverse().find(q=>inside(p,q));if(!z)return false;
 if(z.ball||z.card||z.pick!=null){held={x:p.x,y:p.y,i:z.pick,x0:p.x,y0:p.y};return true}use(z);return false}
function use(z){if(z.friend!=null)pass(z.friend);else if(z.bin!=null)drop(z.bin);else if(z.say!=null)SCENES[A.step]==='keep'?reply(ROUNDS,'go',z.say):reply(NEWS,'ask',z.say);
 else if(z.slot!=null){if(held&&held.i!=null)place(held.i)}else if(z.pick!=null)place(z.pick)}
function drag(p){if(held){held.x=p.x;held.y=p.y;A.redraw()}}
function release(p){if(!held)return;const h=held;held=null;const target=spots.find(q=>inside(h,q)&&(q.friend!=null||q.bin!=null||q.slot!=null));
 if(target){if(target.slot!=null)place(h.i);else use(target)}else if(h.i!=null&&Math.hypot(p.x-h.x0,p.y-h.y0)<12)place(h.i);else A.redraw()}
/* a button for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const part=SCENES[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(part==='ball'&&!OVER.ball())[0,1].forEach(i=>add(`Give the ball to ${who(i)}`,()=>pass(i)));
 if(part==='topic'&&!OVER.topic())BINS.forEach((n,i)=>add(`Put it in ${n}`,()=>drop(i)));
 if(part==='keep'&&ROUNDS[S.r])ROUNDS[S.r][2].forEach(([s],i)=>add(`Pip says: ${s}`,()=>reply(ROUNDS,'go',i)));
 if(part==='askback'&&NEWS[S.r])NEWS[S.r][2].forEach(([s],i)=>add(`Pip says: ${s}`,()=>reply(NEWS,'ask',i)));
 if(part==='start'&&!OVER.start())START.forEach(([t],i)=>{if(!S.order.includes(i))add(`Next: ${t}`,()=>place(i))})}
/* challenge */
function quizNext(){qn++;const Q=QS[qn%QS.length],turn=qn%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(turn),...all.slice(0,turn)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',say=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=quizNext;c.say(say)}
/* steps */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{t:0,ball:1,turns:1,k:0,bad:null,r:0,chain:0,miss:null,order:[],nope:null,line:null,slip:false,check:()=>{}})}
function open(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const part=SCENES[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[part]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const goodAt=(set,tag)=>set.map(R=>R[2].findIndex(x=>x[1]===tag));
const STEPS=[
{h:'My turn, your turn',p:'A chat is like passing a ball. One friend talks, then the other. Wait until your friend stops.',
 predict:{q:'Bea says: I went to the park\u2026 and stops to think. Who talks now?',opts:['Pip, quick, before he forgets','Bea: she has not finished'],ans:1},
 task:'Pass the ball five times',show:()=>play(0,LINES.slice(1).map(L=>()=>pass(L[0])),550),go:()=>open(0)},
{h:'Talk about the same thing',p:'A good turn is about what your friend just said. Something else stops the chat.',
 predict:{q:'Bea says: I have a puppy! Pip says: I like trains. Is that a good turn?',opts:['Yes, it is true','No, it is something else'],ans:1},
 task:'Sort all six cards',show:()=>play(1,PUPPY.map(d=>()=>drop(d[1])),450),go:()=>open(1)},
{h:'Say a bit more',p:'Yes on its own stops the chat. Say yes, then say a bit more.',
 predict:{q:'Bea asks: Do you like cake? Pip just says: Yes. What happens?',opts:['The chat keeps going','The chat stops'],ans:1},
 task:'Keep the chat going for seven turns',show:()=>play(2,goodAt(ROUNDS,'go').map(i=>()=>reply(ROUNDS,'go',i)),650),go:()=>open(2)},
{h:'Ask one back',p:'A question gives your friend a turn. Wow is kind, but on its own it stops the chat.',
 predict:{q:'Bea says: I made a sandcastle. Which reply gives Bea a turn?',opts:['Wow.','Wow! How big was it?'],ans:1},
 task:'Ask Bea two questions',show:()=>play(3,goodAt(NEWS,'ask').map(i=>()=>reply(NEWS,'ask',i)),650),go:()=>open(3)},
{h:'Start a chat',p:'Go close. Say hi and your friend\u2019s name. Then ask about what they are doing.',task:'Put three cards in order',
 show:()=>play(4,[0,1,2].map(i=>()=>place(i)),550),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();quizNext()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.8,tall:1.9,draw:()=>paintAll(),onStep:Z=>{quiz.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Chat lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:drag,up:release});buttons()}}).start()})})();
