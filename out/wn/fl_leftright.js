/* Flagship – Left and right (Maths, Geometry, ages 4-6). Five scenes and a challenge: find the hand whose thumb and
   finger make an L you can read, then put a star on it; place toys on the left or right of a teddy; tap Pip's left and
   right while his back is to you; tap them again when he faces you (his left is now on your right, and a balloon shows
   it); and steer a car that turns right while driving towards you. Not flagprep (on, under, next to), flagturn
   (quarter turns) or the route lab (landmarks in order). Pictures and data: leftright_art.js. */
(()=>{const K=LRKIT,{SHELF,BACK_ASK,FACE_ASK,DRIVE,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
const word=s=>s==='L'?'left':'right';
/* the reason a challenge answer is wrong, named for the learner */
function why(tag){let m='Hold your hands out, palms down, thumbs out. The L hand is your left.';
 if(tag==='L')m='Look again: the right hand makes a back-to-front L. The L you can read is on your left hand.';
 if(tag==='page')m='Left and right go with the person. Someone facing you has their left and right swapped on your side.';
 if(tag==='flip')m='Mia faces the same way as you, so her left is on your left. Only swap when someone faces you.';
 if(tag==='driver')m='Think like the driver. A car coming towards you faces the other way, so its right is your left.';
 if(tag==='write')m='Some people write with the left hand and some with the right, so the writing hand does not tell you.';
 if(tag==='fixed')m='A window can be on either side. Left and right go with your body, not with the room.';
 if(tag==='swap')m='Left and right are a pair of sides. Use your L hand to check which one is which.';
 return m}
VIS.reg('flagleftright',c=>{c.fig.classList.add('young');
let A,ctl,quiz,round=-1,gen=0,drag=null,zones=[];const S={};
const KIND=['hands','shelf','back','face','car','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report the result of an action: live region, canvas label, redraw, goal check */
function reply(msg,bad){S.note=msg;S.bad=!!bad;if(bad)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* ---------- scene 1: the L hand, then a star and a ring ---------- */
function pickHand(h){if(S.found&&h==='L')return reply('Yes, that is the L hand: your left hand.',false);
 if(h==='R')return reply('That L is back to front, so this is your right hand. Find the L you can read.',true);
 S.found=true;reply('Yes! Thumb and finger make an L you can read. That is your left hand.',false)}
function stick(k,h){if(S.on[k])return;if(!S.found)return reply('First tap the hand that makes the L you can read.',true);
 const want=k==='star'?'L':'R';if(h!==want)return reply(k==='star'?'That is your right hand, with the back-to-front L. The star goes on your left hand.':'That is your left hand, the L hand. The ring goes on your right hand.',true);
 S.on[k]=h;reply(`The ${k} is on your ${word(h)} hand.`,false)}
/* ---------- scene 2: toys beside the teddy (side -1 = your left) ---------- */
function place(side){const T=SHELF[S.si];if(!T)return;
 if(side!==T.side){S.hint=true;return reply(`That is the ${side<0?'left':'right'} side. Hold up your L hand: the ${T.name} goes on the ${T.side<0?'left':'right'}.`,true)}
 S.put.push({k:T.k,side});S.si++;reply(`The ${T.name} is on the ${side<0?'left':'right'} of the teddy.`,false)}
/* ---------- scenes 3 and 4: tap one of Pip's parts ---------- */
function tapPart(part,own){const front=A.step===3,list=front?FACE_ASK:BACK_ASK,i=front?S.fi:S.bi,want=list[i];if(!want)return;
 if(front&&S.turned)return reply('Turn Pip back to face you first.',true);
 if(part!==want[0])return reply(`That is Pip\u2019s ${part}. Find his ${want[0]}.`,true);
 if(own!==want[1]){const m=front?`That one is on your ${own==='L'?'right':'left'}, but Pip faces you, so it is his ${word(own)} ${part}. His left hand holds the balloon.`:`That is Pip\u2019s ${word(own)} ${part}. With his back to you, his left is on your left.`;return reply(m,true)}
 if(front)S.fi++;else S.bi++;reply(`Yes: Pip\u2019s ${word(own)} ${part}.`,false)}
function turnPip(){S.turned=!S.turned;reply(S.turned?'Now you see Pip\u2019s back. The balloon hand, his left, is on your left.':'Pip faces you again. The balloon hand, his left, is on your right.',false)}
/* ---------- scene 5: which road does the car turn into? (-1 = the road on the screen's left) ---------- */
const goal=D=>(D.turn==='right'?1:-1)*(D.from==='up'?1:-1);
function steer(arm){const D=DRIVE[S.di];if(!D||S.moving)return;
 if(arm!==goal(D)){const m=D.from==='down'?`The car drives towards you. Be the driver: its ${D.turn} is your ${D.turn==='right'?'left':'right'}.`:`The car drives away from you, the way you face, so its ${D.turn} is your ${D.turn} too.`;return reply(m,true)}
 S.ride={from:D.from,arm,t:0};S.moving=true;S.di++;A.tween(S.ride,{t:1},650,'io',()=>{S.moving=false;A.redraw()});
 reply(`Yes: turning ${D.turn}, the car goes into the road on the screen\u2019s ${arm<0?'left':'right'}.`,false)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark;
function card(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.path(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.5;g.stroke()}
function text(t,x,y,size,align,col){const g=A.ctx;g.font=`800 ${size}${FONT}`;g.fillStyle=col||(dk()?PALE:INK);g.textAlign=align||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function header(t,won){const g=A.ctx,D=dk(),fs=A.narrow?16:18,f=`800 ${fs}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.path(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+14;
 if(S.note&&!won){const nf=`700 ${fs-1}${FONT}`,nr=K.wrap(g,S.note,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);nr.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=nr.length*(fs+3)+6}
 return y}
const SKIN='#e0ac80';
const PAINT={
 hands(y){const cw=(A.W-30)/2,ch=Math.min((A.H-y)*.56,cw*1.3),u=Math.min(cw/10.6,ch/12.4);
  ['L','R'].forEach((h,n)=>{const r={x:10+n*(cw+10),y:y+2,w:cw,h:ch},cx=r.x+cw/2,cy=r.y+ch*.46;
   card(r,S.found&&h==='L'?'good':drag&&inside(drag,r)?'sel':'');K.hand(A.ctx,h,cx,cy,u,SKIN,S.found,h==='L'?OK:RULE);
   if(S.found)text(h==='L'?'Left: L':'Right',cx,r.y+ch-18,A.narrow?17:19);
   ['star','ring'].forEach((k,j)=>{if(S.on[k]===h)K.toy(A.ctx,k,cx+(h==='L'?-1:1)*1.9*u,cy+2.4*u,u*3)});
   zones.push({...r,hand:h})});
  const ts=Math.min(84,(A.H-y-ch-24)*.8),ty=y+ch+16;
  ['star','ring'].forEach((k,n)=>{if(S.on[k])return;const r={x:A.W/2+(n?8:-8-ts*1.2),y:ty,w:ts*1.2,h:ts};let q=r;if(drag&&drag.k===k)q={...r,x:drag.x-r.w/2,y:drag.y-r.h/2};
   card(q,S.pick===k?'sel':'');K.toy(A.ctx,k,q.x+q.w/2,q.y+q.h/2,Math.min(q.w,q.h)*.75);if(!drag)zones.push({...r,sticker:k})})},
 shelf(y){const g=A.ctx,sy=y+(A.H-y)*.42,tw=Math.min(110,A.W*.24),ts=Math.min(100,(A.H-y)*.24);
  g.fillStyle=dk()?'#a16207':'#b45309';g.fillRect(10,sy,A.W-20,12);K.toy(g,'teddy',A.W/2,sy-ts*.5,ts);
  [-1,1].forEach(side=>{const r={x:side<0?10:A.W/2+tw/2,y:sy-ts*1.25,w:A.W/2-tw/2-10,h:ts*1.2};
   card(r,drag&&inside(drag,r)?'sel':'');const here=S.put.filter(p=>p.side===side);here.forEach((p,n)=>K.toy(g,p.k,r.x+r.w*(n+.5)/2,r.y+r.h*.55,Math.min(ts*.8,r.w/2.4)));
   zones.push({...r,side})});
  if(S.hint){K.hand(g,'L',40,sy+52,4.4,SKIN,true,OK);text('= left',72,sy+52,18,'left')}
  const T=SHELF[S.si];if(!T)return;const r={x:A.W/2-ts*.8,y:sy+30,w:ts*1.6,h:ts*1.2};let q=r;if(drag)q={...r,x:drag.x-r.w/2,y:drag.y-r.h/2};
  card(q,'');K.toy(g,T.k,q.x+q.w/2,q.y+q.h/2,ts*.85);if(!drag)zones.push({...r,toy:1})},
 back(y){figure(y,false)},face(y){figure(y,!S.turned)},
 car(y){const g=A.ctx,top=y+4,bot=A.H-10,cy=(top+bot)/2,w=K.roads(g,A.W,cy,top,bot,dk()),cs=Math.min(48,w*.8);
  [-1,1].forEach(arm=>{const r={x:arm<0?10:A.W/2+w/2+4,y:cy-w/2-6,w:A.W/2-w/2-14,h:w+12};g.strokeStyle=S.lastBad===arm?BAD:'rgba(29,78,216,.55)';g.lineWidth=2;g.setLineDash([5,5]);K.path(g,r.x,r.y,r.w,r.h,10);g.stroke();g.setLineDash([]);zones.push({...r,arm})});
  const R=S.ride,D=DRIVE[S.di];
  if(R&&(S.moving||!D)){const sy=R.from==='up'?bot-cs:top+cs,ex=R.arm<0?40:A.W-40,t=R.t;let x,yy,a;
   if(t<.5){x=A.W/2;yy=sy+(cy-sy)*t*2;a=R.from==='up'?-Math.PI/2:Math.PI/2}else{x=A.W/2+(ex-A.W/2)*(t-.5)*2;yy=cy;a=R.arm<0?Math.PI:0}
   K.car(g,x,yy,a,cs);return}
  if(D){K.car(g,A.W/2,D.from==='up'?bot-cs:top+cs,D.from==='up'?-Math.PI/2:Math.PI/2,cs);text(`Turn ${D.turn}`,A.W/2+w/2+8,D.from==='up'?bot-cs:top+cs,A.narrow?17:20,'left')}}};
/* Pip and the six parts you can tap (hands, feet, ears) */
function figure(y,front){const g=A.ctx,u=Math.min(A.W*.8/11,(A.H-y-20)/14),cx=A.W/2,cy=y+u*6.4,parts=K.pip(g,cx,cy,u*10,front,dk());
 if(A.step===3){const h=parts.handL;g.strokeStyle=dk()?PALE:INK;g.lineWidth=1.5;g.beginPath();g.moveTo(h.x,h.y);g.lineTo(h.x+(front?u*.6:-u*.6),h.y-u*3.6);g.stroke();
  g.fillStyle='#dc2626';g.beginPath();g.ellipse(h.x+(front?u*.6:-u*.6),h.y-u*4.8,u*1,u*1.25,0,0,7);g.fill()}
 for(const key in parts){const p=parts[key],r=Math.max(22,u*1.5),part=key.slice(0,-1),own=key.slice(-1);zones.push({x:p.x-r,y:p.y-r,w:2*r,h:2*r,part,own})}
 if(S.flash){const p=parts[S.flash];if(p){g.strokeStyle=S.bad?BAD:OK;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,Math.max(20,u*1.4),0,7);g.stroke()}}}
const DONE_IF={hands:()=>S.found&&S.on.star==='L'&&S.on.ring==='R',shelf:()=>S.si>=SHELF.length,back:()=>S.bi>=BACK_ASK.length,face:()=>S.fi>=FACE_ASK.length,car:()=>S.di>=DRIVE.length};
function ask(k){if(k==='hands')return S.found?'Drag the star to your left hand and the ring to your right hand.':'Which hand makes an L you can read?';
 if(k==='shelf'){const T=SHELF[S.si];return`Put the ${T.name} on the ${T.side<0?'left':'right'} of the teddy.`}
 if(k==='back'||k==='face'){const W=(k==='back'?BACK_ASK[S.bi]:FACE_ASK[S.fi]);return`Tap Pip\u2019s ${word(W[1])} ${W[0]}.`}
 const D=DRIVE[S.di];return`The car drives ${D.from==='up'?'up, away from you':'down, towards you'}. It turns ${D.turn}. Tap the road it goes into.`}
function paint(){const g=A.ctx,k=KIND[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: left, right, and who is facing which way',1);K.pip(g,A.W*.3,y+(A.H-y)*.42,Math.min(A.W*.3,(A.H-y)*.5),true,dk());K.hand(g,'L',A.W*.72,y+(A.H-y)*.45,Math.min(A.W*.26/10.6,(A.H-y)*.4/12.4),SKIN,true,OK);return}
 const won=DONE_IF[k]();PAINT[k](header(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: tap, or drag stickers and toys ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.sticker||z.toy){drag={k:z.sticker||'toy',x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.hand){if(S.pick){const k=S.pick;S.pick=null;stick(k,z.hand)}else pickHand(z.hand)}
 else if(z.side)place(z.side);
 else if(z.part){S.flash=z.part+z.own;tapPart(z.part,z.own)}
 else if(z.arm){const D=DRIVE[S.di];S.lastBad=D&&z.arm!==goal(D)?z.arm:null;steer(z.arm)}
 return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;A.redraw();const target=zones.find(r=>(r.hand||r.side)&&inside(p,r));
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12){if(d.k!=='toy'){S.pick=d.k;reply(`Now tap the hand for the ${d.k}.`,false)}return}
 if(!target)return;if(d.k==='toy')place(target.side);else if(target.hand)stick(d.k,target.hand)}
/* ---------- the same actions as buttons ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=KIND[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='hands'){if(!S.found){b('Hand on the screen\u2019s left',()=>pickHand('L'));b('Hand on the screen\u2019s right',()=>pickHand('R'))}
  else ['star','ring'].forEach(s=>{if(!S.on[s]){b(`Put the ${s} on my left hand`,()=>stick(s,'L'));b(`Put the ${s} on my right hand`,()=>stick(s,'R'))}})}
 if(k==='shelf'&&SHELF[S.si]){const n=SHELF[S.si].name;b(`Put the ${n} on the left`,()=>place(-1));b(`Put the ${n} on the right`,()=>place(1))}
 if(k==='back'||k==='face'){const front=k==='face'&&!S.turned;if(k==='face')b(S.turned?'Turn Pip to face me':'Turn Pip round',turnPip);
  ['hand','foot','ear'].forEach(part=>[-1,1].forEach(sc=>{const own=front?(sc>0?'L':'R'):(sc<0?'L':'R');b(`Pip\u2019s ${part} on the screen\u2019s ${sc<0?'left':'right'}`,()=>{S.flash=part+own;tapPart(part,own)})}))}
 if(k==='car'&&DRIVE[S.di]){b('Road on the screen\u2019s left',()=>steer(-1));b('Road on the screen\u2019s right',()=>steer(1))}}
/* ---------- challenge ---------- */
function nextAsk(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(round+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>answer(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:why(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextAsk;c.say(line)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{found:false,on:{},pick:null,si:0,put:[],hint:false,bi:0,fi:0,turned:false,di:0,ride:null,moving:false,lastBad:null,flash:null,note:null,bad:false,check:()=>{}})}
function enter(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&DONE_IF[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Your L hand',p:INTRO[0],predict:{q:'Hold both hands out, palms down, thumbs out. Which hand makes an L you can read?',opts:['My right hand','My left hand'],ans:1},task:'Find the L hand, then put the star on your left hand and the ring on your right',
 show:()=>demo(0,[()=>pickHand('R'),()=>pickHand('L'),()=>stick('star','L'),()=>stick('ring','R')],700),go:()=>enter(0)},
{h:'Beside the teddy',p:INTRO[1],task:'Put all three toys where you are asked',show:()=>demo(1,[()=>place(1),()=>place(-1),()=>place(1),()=>place(-1)],700),go:()=>enter(1)},
{h:'Pip\u2019s back',p:INTRO[2],task:'Tap the three parts of Pip you are asked for',show:()=>demo(2,[()=>tapPart('hand','L'),()=>tapPart('foot','R'),()=>tapPart('ear','L')],700),go:()=>enter(2)},
{h:'Pip faces you',p:INTRO[3],predict:{q:'Pip turns round to face you and waves his left hand. Which side of the screen is it on now?',opts:['The left side, like before','The right side'],ans:1},task:'Tap the three parts of Pip you are asked for',
 show:()=>demo(3,[()=>tapPart('hand','R'),turnPip,turnPip,()=>tapPart('hand','L'),()=>tapPart('hand','R'),()=>tapPart('foot','L')],650),go:()=>enter(3)},
{h:'Be the driver',p:INTRO[4],predict:{q:'A car drives down the page, towards you, and turns right. Which road does it go into?',opts:['The road on the screen\u2019s right','The road on the screen\u2019s left'],ans:1},task:'Steer the car into the right road four times',
 show:()=>demo(4,[()=>steer(1),()=>steer(-1),()=>steer(-1),()=>steer(1)],900),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();nextAsk()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Left and right lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
