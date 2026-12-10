/* Flagship – Growth Through Adversity (Personal & Social, Self-Regulation & Resilience, ages 13-14).
   Five scenes and a challenge: match three people's stories to their wellbeing lines after a setback (resilience is a
   short dip, not a flat line; recovery is a long dip; a line that stays low means get help; Bonanno 2004); sort what
   people say months later into growth or not growth (toxic positivity and denial are not growth, and sadness can sit
   beside growth); place growth statements in the three broad areas (self, relationships, philosophy of life; Tedeschi
   and Calhoun 1996); put the working-through process in order (the struggle, not the event, drives growth; Tedeschi
   and Calhoun 2004); and answer three friends without minimising ('at least', 'everything happens for a reason'). Data: ptg_art.js. */
(()=>{const {TYPE,FACE,PAL,LINES,STORIES,SAYS,SAYBINS,AREAS,GROW,AREAWHY,FLOW,RIGHT,TRAP,FRIENDS,REPLYWHY,GOAL,TELL,DONE,QS}=PTGKIT;
/* the reply to a wrong challenge answer, naming the slip */
function slipNote(tag){let m='Look again at what growth and support really mean.';
 if(tag==='flat')m='Resilient people do get upset. Resilience is the quick return, not a flat line.';
 if(tag==='alone')m='Resilience often comes from support. Leaning on people is part of it.';
 if(tag==='sad')m='Growth does not wipe out sadness. Both can be true at once.';
 if(tag==='glad')m='No one has to be glad a bad thing happened. Growth is about what changed in you, not thanking the event.';
 if(tag==='atleast'||tag==='reason')m=REPLYWHY[tag];
 if(tag==='event')m='The event is not what grows you. The struggle to make sense of it is.';
 if(tag==='deny')m='Pretending it did not happen leaves nothing to work through, so nothing grows.';
 if(tag==='area')m='Making time for what matters is about your values, so it is how you see life.';
 if(tag==='notg')m='A real change in what you value is growth, in the area of how you see life.';
 if(tag==='bright')m='Low for weeks, cut off and not sleeping are signs to get help, not to cheer them up.';
 if(tag==='wait')m='Growth is not automatic. Help them reach a trusted adult, a GP or Childline.';
 if(tag==='always')m='Thinking positively does not guarantee growth. Many people grow, but not everyone, and that is not a failure.';
 return m}
VIS.reg('flagptg',c=>{
let A,row,chal,qn=-1,epoch=0,held=null,hits=[];const S={};
const PART=['paths','says','areas','flow','chat','quiz'];
const col=k=>PAL[k][A.col.dark?1:0],within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say what happened, out loud and in the canvas description, then check whether the scene is finished */
function feedback(text,wrong){S.msg=text;S.wrong=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* scene 0: the current story goes on line li */
function matchLine(li){const s=STORIES[S.i];if(!s)return;if(li!==s[1]){S.miss=li;return feedback(`Not line ${LINES[li].k}. Look at how deep the dip is and whether it comes back.`,true)}
 S.miss=null;S.i++;feedback(`Yes, line ${LINES[li].k}: ${s[2]}.`)}
/* scenes 1 and 2: the current card goes in box b */
function place(b){const part=PART[A.step],deck=part==='says'?SAYS:GROW,card=deck[S.i];if(!card)return;
 if(b!==card[1]){S.miss=b;const why=part==='says'?(card[1]===0?`This is growth. ${card[2]}`:`This is not growth. ${card[2]}`):`Not ${AREAS[b]}. ${AREAWHY[card[1]]}`;return feedback(why,true)}
 S.miss=null;S.i++;(S.box[b]=S.box[b]||[]).push(card[0]);feedback(part==='says'?`Yes. ${card[2]}`:`Yes. ${AREAWHY[b]}`)}
/* scene 3: tap card k; it must be the next step, and the trap never is */
function stepTap(k){if(S.i>=RIGHT.length||S.order.includes(k))return;
 if(k===TRAP){S.miss=k;return feedback('That is the trap. Telling yourself it was for the best skips the working through, and growth comes from the working through.',true)}
 if(k!==RIGHT[S.i]){S.miss=k;return feedback(S.i===0?'First the hard thing hurts and keeps coming back. Growth starts with that struggle.':'Not yet. You cannot notice a change before you have worked through it.',true)}
 S.miss=null;S.order.push(k);S.i++;feedback(`Step ${S.i}: ${FLOW[k]}`)}
/* scene 4: reply r to the current friend */
function answer(r){const f=FRIENDS[S.i];if(!f)return;const tag=f[1][r][1];if(tag!=='ok'){S.miss=r;return feedback(REPLYWHY[tag],true)}
 S.miss=null;S.sent.push([f[0],f[1][r][0]]);S.i++;feedback('Sent. That reply stays with how they feel.')}
/* ---------- drawing helpers ---------- */
function box(x,y,w,h,r,fill,stroke,lw){const g=A.ctx;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=lw||1.5;g.strokeStyle=stroke;g.stroke()}}
function lines(t,maxW,font){const g=A.ctx;g.font=font;const out=[];let cur='';t.split(' ').forEach(w=>{const tryIt=cur?cur+' '+w:w;if(cur&&g.measureText(tryIt).width>maxW){out.push(cur);cur=w}else cur=tryIt});if(cur)out.push(cur);return out}
function text(t,x,y,px,colour,align,weight){const g=A.ctx;g.font=(weight||TYPE)+px+FACE;g.fillStyle=colour||col('ink');g.textAlign=align||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,x,y,maxW,px,colour,align){const f=TYPE+px+FACE,ls=lines(t,maxW,f);ls.forEach((s,i)=>text(s,x,y+i*(px+5)+px/2,px,colour,align));return ls.length*(px+5)}
function header(t,won){const px=A.narrow?15:17,w=A.W-20,ls=lines(t,w-24,'700 '+px+FACE),h=ls.length*(px+5)+14;
 box(10,8,w,h,12,won?col('goodbg'):col('card'),won?col('good'):col('edge'),won?2.5:1.2);ls.forEach((s,i)=>text(s,22,15+i*(px+5)+px/2,px,null,'left','700 '));let y=h+14;
 if(S.msg&&!won)y+=para(S.msg,16,y,A.W-32,px-1,S.wrong?col('warn'):col('good'))+6;return y}
/* a card that can be picked up; returns its rectangle */
function chip(t,cx,cy,w,lift){const px=A.narrow?15:17,ls=lines(t,w-24,TYPE+px+FACE),h=Math.max(52,ls.length*(px+5)+22),x=cx-w/2,y=cy-h/2;
 box(x,y,w,h,14,col('card'),lift?col('focus'):col('edge'),lift?3:2);ls.forEach((s,i)=>text(s,cx,y+11+i*(px+5)+px/2,px,null,'center'));return {x,y,w,h}}
/* ---------- scene painters ---------- */
function chartXY(r,t,v){return [r.x+t*r.w,r.y+(1-v)*r.h]}
function levelAt(L,t){const p=L.pts;for(let i=1;i<p.length;i++)if(t<=p[i][0]){const u=(t-p[i-1][0])/(p[i][0]-p[i-1][0]||1);return p[i-1][1]+u*(p[i][1]-p[i-1][1])}return p[p.length-1][1]}
const PAINT={
 paths(y){const g=A.ctx,cardH=A.narrow?100:80,r={x:40,y:y+26,w:A.W-64,h:A.H-y-cardH-76};S.chart=r;g.lineCap='round';
  g.strokeStyle=col('edge');g.lineWidth=1.5;g.beginPath();g.moveTo(r.x,r.y);g.lineTo(r.x,r.y+r.h);g.lineTo(r.x+r.w,r.y+r.h);g.stroke();
  const [sx]=chartXY(r,.2,0);g.setLineDash([4,4]);g.beginPath();g.moveTo(sx,r.y);g.lineTo(sx,r.y+r.h);g.stroke();g.setLineDash([]);
  text('setback',sx+5,r.y-12,13,col('soft'));text('wellbeing',r.x-30,r.y-12,13,col('soft'));
  [['before',.06],['months',.5],['a year',.92]].forEach(([s,t])=>text(s,r.x+t*r.w,r.y+r.h+12,13,col('soft'),'center'));
  LINES.forEach((L,li)=>{const owner=STORIES.findIndex((s,i)=>i<S.i&&s[1]===li);g.beginPath();L.pts.forEach(([t,v],i)=>{const [x,yy]=chartXY(r,t,v);i?g.lineTo(x,yy):g.moveTo(x,yy)});
   g.setLineDash(L.dash);g.lineWidth=owner>=0?5.5:4.5;g.strokeStyle=col(L.col);g.stroke();g.setLineDash([]);
   const [lx,ly]=chartXY(r,.58,levelAt(L,.58)),z={x:lx-24,y:ly-24,w:48,h:48};box(lx-19,ly-19,38,38,19,S.miss===li?col('warnbg'):col('card'),col(L.col),3);text(L.k,lx,ly+1,18,col('ink'),'center','800 ');
   if(owner>=0){const who=STORIES[owner][3];A.ctx.font='700 14'+FACE;const tw=A.ctx.measureText(who).width;box(lx+22,ly-12,tw+12,24,8,col('card'),col(L.col),1.5);text(who,lx+28,ly,14,col('ink'),'left','700 ')}hits.push({...z,tap:()=>matchLine(li)})});
  const s=STORIES[S.i];if(!s)return;const cy=A.H-cardH/2-10;
  if(held)S.card=chip(s[0],held.x,held.y,Math.min(A.W-30,560),1);else{S.card=chip(s[0],A.W/2,cy,Math.min(A.W-30,560));hits.push({...S.card,grab:true})}},
 says(y){sorter(y,SAYS,SAYBINS)},areas(y){sorter(y,GROW,AREAS)},
 flow(y){const n=FLOW.length,gap=10,h=Math.min(A.narrow?82:66,(A.H-y-14-gap*(n-1))/n);
  FLOW.forEach((t,k)=>{const at=S.order.indexOf(k),x=12,yy=y+6+k*(h+gap),w=A.W-24,bad=S.miss===k;
   box(x,yy,w,h,12,at>=0?col('goodbg'):bad?col('warnbg'):col('card'),at>=0?col('good'):bad?col('warn'):col('edge'),at>=0||bad?2.5:1.5);
   box(x+10,yy+h/2-17,34,34,17,at>=0?col('good'):col('ground'),col('edge'),1);text(at>=0?String(at+1):'?',x+27,yy+h/2+1,16,at>=0?col('ground'):col('soft'),'center','800 ');
   const px=A.narrow?14:16,ls=lines(t,w-72,TYPE+px+FACE);ls.forEach((s,i)=>text(s,x+56,yy+h/2+(i-(ls.length-1)/2)*(px+4),px));hits.push({x,y:yy,w,h,tap:()=>stepTap(k)})})},
 chat(y){const g=A.ctx,f=FRIENDS[S.i],px=A.narrow?15:16;let yy=y+4;
  if(!f){S.sent.forEach(([m,r])=>{yy+=bubble(m,yy,0,1)+6;yy+=bubble(r,yy,1,1)+10});return}yy+=bubble(f[0],yy,0,1)+8;const slot={x:A.W*.3,y:yy,w:A.W*.7-12,h:46};S.slot=slot;
  box(slot.x,slot.y,slot.w,slot.h,16,held?col('card'):col('ground'),held?col('focus'):col('edge'),2);g.setLineDash([]);text('your reply goes here',slot.x+slot.w/2,slot.y+slot.h/2,14,col('soft'),'center');
  const rows=f[1].length,rh=A.narrow?66:54,top=A.H-rows*(rh+8)-4;
  f[1].forEach(([t,tag],i)=>{const r={x:12,y:top+i*(rh+8),w:A.W-24,h:rh};if(held&&held.k===i)return;const bad=S.miss===i;
   box(r.x,r.y,r.w,r.h,14,bad?col('warnbg'):col('card'),bad?col('warn'):col('focus'),bad?3:2);const ls=lines(t,r.w-28,TYPE+px+FACE);ls.forEach((s,j)=>text(s,r.x+r.w/2,r.y+r.h/2+(j-(ls.length-1)/2)*(px+4),px,null,'center'));
   hits.push({...r,grab:true,k:i,tap:()=>answer(i)})});
  if(held)chip(f[1][held.k][0],held.x,held.y,A.W-24,1)}};
/* speech bubble: side 0 friend on the left, 1 you on the right; fade dims older messages */
function bubble(t,y,side,fade){const px=A.narrow?15:16,maxW=A.W*.68,ls=lines(t,maxW-26,TYPE+px+FACE),w=Math.min(maxW,Math.max(...ls.map(s=>A.ctx.measureText(s).width))+28),h=ls.length*(px+4)+16,x=side?A.W-12-w:12;
 A.ctx.globalAlpha=fade<1?.8:1;box(x,y,w,h,14,side?col('goodbg'):col('card'),side?col('good'):col('edge'),1.5);ls.forEach((s,i)=>text(s,x+14,y+8+i*(px+4)+px/2,px));A.ctx.globalAlpha=1;return h}
/* one card at a time over two or three boxes */
function sorter(y,deck,bins){const n=bins.length,gap=8,bw=(A.W-24-gap*(n-1))/n,bh=A.narrow?118:104,by=A.H-bh-8,card=deck[S.i];S.bins=[];
 bins.forEach((name,b)=>{const r={x:12+b*(bw+gap),y:by,w:bw,h:bh},bad=S.miss===b,hot=held&&within(held,r);S.bins.push(r);
  box(r.x,r.y,r.w,r.h,14,bad?col('warnbg'):col('ground'),bad?col('warn'):hot?col('focus'):col('edge'),bad||hot?3:2);
  const px=A.narrow?(n>2?13:15):16;para(name,r.x+r.w/2,r.y+8,r.w-12,px,col('ink'),'center');const got=(S.box[b]||[]).length;text(got?`${got} card${got>1?'s':''}`:'',r.x+r.w/2,r.y+r.h-16,13,col('soft'),'center');
  hits.push({...r,tap:()=>place(b)})});
 if(!card)return;const cw=Math.min(A.W-30,480),mid=(y+by)/2;
 if(held)S.card=chip(card[0],held.x,held.y,cw,1);else{S.card=chip(card[0],A.W/2,mid,cw);hits.push({...S.card,grab:true})}
 text(`card ${S.i+1} of ${deck.length}`,A.W/2,S.card.y-12,13,col('soft'),'center')}
const FINISHED={paths:()=>S.i>=STORIES.length,says:()=>S.i>=SAYS.length,areas:()=>S.i>=GROW.length,flow:()=>S.i>=RIGHT.length,chat:()=>S.i>=FRIENDS.length};
function paint(){const g=A.ctx,part=PART[A.step];hits=[];g.fillStyle=col('ground');g.fillRect(0,0,A.W,A.H);
 if(part==='quiz'){const y=header('Challenge: growth through adversity',1);para('Answer below. Each wrong answer tells you which slip it was.',A.W/2,y+20,A.W-40,16,col('soft'),'center');return}
 const won=FINISHED[part]();PAINT[part](header(won?DONE[A.step]:GOAL[A.step],won));A.fx.draw(g)}
/* ---------- pointer: pick up a card and drop it, or tap ---------- */
function down(p){const z=[...hits].reverse().find(q=>within(p,q));if(!z)return false;if(z.grab){held={k:z.k,x:p.x,y:p.y,x0:p.x,y0:p.y,tap:z.tap};return true}z.tap();return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(){if(!held)return;const h=held;held=null;const part=PART[A.step],still=Math.hypot(h.x-h.x0,h.y-h.y0)<8;
 if(part==='chat'){if(still||within(h,S.slot))return answer(h.k);return A.redraw()}
 if(part==='paths'){if(still)return A.redraw();const r=S.chart,t=Math.max(0,Math.min(1,(h.x-r.x)/r.w));let best=-1,gapY=70;
  LINES.forEach((L,li)=>{const d=Math.abs(chartXY(r,t,levelAt(L,t))[1]-h.y);if(d<gapY){gapY=d;best=li}});return best>=0?matchLine(best):A.redraw()}
 const b=(S.bins||[]).findIndex(r=>within(h,r));if(b>=0)return place(b);A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!row)return;row.innerHTML='';const part=PART[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(part==='paths'&&STORIES[S.i])LINES.forEach((L,li)=>add('Line '+L.k,()=>matchLine(li)));
 if(part==='says'&&SAYS[S.i])SAYBINS.forEach((b,i)=>add(b,()=>place(i)));
 if(part==='areas'&&GROW[S.i])AREAS.forEach((b,i)=>add(b,()=>place(i)));
 if(part==='flow'&&S.i<RIGHT.length)FLOW.forEach((t,k)=>{if(!S.order.includes(k))add(t,()=>stepTap(k))});
 if(part==='chat'&&FRIENDS[S.i])FRIENDS[S.i][1].forEach((r,i)=>add(r[0],()=>answer(i)))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=QS[qn%QS.length],all=[[Q.a,'ok'],...Q.o],turn=qn%3,opts=all.slice(turn).concat(all.slice(0,turn));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipNote(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(m)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in S)delete S[k];Object.assign(S,{i:0,miss:null,msg:null,wrong:false,box:[],order:[],sent:[],check:()=>{}})}
function open(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const part=PART[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[part]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,moves,ms){STEPS[i].go();const e0=epoch;moves.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Resilience is not a flat line',p:'After a setback, people follow different paths. Read each story and find its line on the chart.',predict:{q:'Jaz is resilient. Does her line dip after the setback?',opts:['No, it stays flat','Yes, it dips, then comes back'],ans:1},
 task:'Match all three stories',show:()=>demo(0,[()=>matchLine(1),()=>matchLine(2),()=>matchLine(0),()=>matchLine(1)],600),go:()=>open(0)},
{h:'Growth or not?',p:'Months after a hard time, six people say how they are. Decide which ones show real growth.',predict:{q:'Can someone still feel sad about it and be growing?',opts:['No, growth means feeling fine','Yes, both can be true'],ans:1},
 task:'Sort all six cards',show:()=>demo(1,[()=>place(1),()=>place(0),()=>place(1),()=>place(0),()=>place(1),()=>place(0),()=>place(1)],520),go:()=>open(1)},
{h:'Three areas of growth',p:'Growth after a hard time tends to show up in three areas. Put each statement in its area.',task:'Place all six cards',
 show:()=>demo(2,[()=>place(1),()=>place(0),()=>place(1),()=>place(2),()=>place(1),()=>place(2),()=>place(0)],520),go:()=>open(2)},
{h:'The struggle, not the event',p:'Growth has an order. Tap the steps from first to last, and leave out the trap.',predict:{q:'Is it the bad event itself that makes people grow?',opts:['Yes, the event does it','No, working through it does'],ans:1},
 task:'Tap the three steps in order',show:()=>demo(3,[()=>stepTap(2),()=>stepTap(1),()=>stepTap(3),()=>stepTap(0)],650),go:()=>open(3)},
{h:'Support without minimising',p:'Three friends message you about something hard. Choose the reply that helps.',predict:{q:'Your friend failed a big test. You say, "At least it was not the final exam." Does that help?',opts:['Yes, it cheers them up','Not really, it skips how they feel'],ans:1},
 task:'Reply to all three friends',show:()=>demo(4,[()=>answer(1),()=>answer(0),()=>answer(0),()=>answer(0)],650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.6,draw:()=>paint(),onStep:X=>{chal.hidden=X.step!==5;row.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Growth lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
