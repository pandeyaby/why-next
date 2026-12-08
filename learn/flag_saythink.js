/* Flagship – Speech bubbles and thought bubbles (English, ages 4-5; CCSS RL.1.6 and RL.K.7, NC Year 1 inference from
   what is said and done; Wellman, Hollander and Schult 1996 on thought bubbles). Five scenes and a challenge: follow a
   tail to the speaker even when the bubble sits over someone else; drag a tail from each bubble to who says it; sort
   bubbles by shape into said out loud and thinking; tap a zigzag chat in reading order; and read a speech and a thought
   bubble together to say how a character really feels. Not flagdspeech (inverted commas) or flagnarr (narrative point
   of view). Data and pictures: saythink_art.js. */
(()=>{const K=SAYKIT,{WHO,TAILS,AIMS,AIMCAST,KINDS,BINS,CHAT,ASKORDER,STORIES,FEELS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
const big=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the reply to each kind of wrong challenge answer */
function slipNote(tag){let m='Look at the shape of the bubble and where its tail points.';
 if(tag==='listen')m='The tail points to the one who is talking, not the one who is listening.';
 if(tag==='near')m='Do not go by who is under the bubble. Follow the tail to its point.';
 if(tag==='shape')m='A cloud with little circles under it is a thought bubble. A speech bubble is smooth with one point.';
 if(tag==='hear')m='A thought stays inside a head. Only the one thinking it knows it. The others hear speech bubbles.';
 if(tag==='order')m='Start with the bubble at the top, then go down the page, left to right.';
 if(tag==='say')m='The thought bubble shows how they really feel, even when the words they say are different.';
 return m}
VIS.reg('flagsaythink',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,run=0,drag=null,hits=[];const S={};
const SCENES=['tail','aim','kind','order','true','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const name=k=>WHO[k];
/* speak the result, rewrite the canvas description, repaint and test the step goal */
function tell(msg,wrong){S.note=msg;S.wrong=!!wrong;if(wrong)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* scene 1: tap who is talking in round S.r */
function pickSpeaker(i){const R=TAILS[S.r];if(!R)return;
 if(i!==R.to){S.bad=i;return tell(i===R.over?`The bubble sits over ${name(R.cast[i])}, but follow the tail: it points to ${name(R.cast[R.to])}.`:`Follow the tail to its point. It does not point to ${name(R.cast[i])}.`,true)}
 S.bad=null;S.r++;tell(`Yes: ${name(R.cast[R.to])} says "${R.text}"`,false)}
/* scene 2: point bubble j's tail at character k */
function aim(j,k){if(j==null||j<0||S.tail[j]!=null)return;const [t,who]=AIMS[j];
 if(k!==who){S.bad=j;return tell(who==='dog'||who==='cat'?`${big(name(k))} does not say "${t}". Which animal makes that sound?`:`"${t}" is about red boots. Who is wearing red boots?`,true)}
 S.tail[j]=k;S.sel=null;S.bad=null;tell(`The tail points to ${name(k)}: "${t}"`,false)}
const nextAim=()=>AIMS.findIndex((_,j)=>S.tail[j]==null);
/* scene 3: put bubble i in bin b */
function file(i,b){if(i==null||i<0||S.bin[i]!=null)return;const [t,shape]=KINDS[i];
 if(b!==shape){S.bad=i;return tell(shape?`"${t}" is in a cloud with little circles: a thought. Nobody hears it.`:`"${t}" is in a smooth bubble with a point: it is said out loud.`,true)}
 S.bin[i]=b;S.sel=null;S.bad=null;tell(shape?`A thought: "${t}"`:`Said out loud: "${t}"`,false)}
const nextKind=()=>KINDS.findIndex((_,i)=>S.bin[i]==null);
/* scene 4: tap chat bubble i; it must be the next one in reading order */
function readNext(i){if(S.read.includes(i))return;const want=S.read.length;
 if(i!==want){S.bad=i;return tell(i>want?'Not yet. Find the bubble that is highest on the page and not read yet.':'That one is read already.',true)}
 S.read.push(i);S.bad=null;tell(`${S.read.length}: ${big(name(CHAT[i][0]))} says "${CHAT[i][1]}"`,false)}
/* scene 5: choose how the character in story S.st really feels */
function feel(f){const T=STORIES[S.st];if(!T)return;
 if(f!==T.feel){S.bad=f;return tell(f===0||(T.feel===2&&f===1)?`${big(name(T.who))} says "${T.say}" But the thought bubble says "${T.think}" Read the thought.`:`Read the thought bubble again: "${T.think}"`,true)}
 S.bad=null;S.st++;tell(`Yes: ${name(T.who)} feels ${FEELS[f].toLowerCase()}. The thought bubble told you.`,false)}
/* ---------- drawing ---------- */
const night=()=>A.col.dark;
function panel(r,mode){const g=A.ctx,D=night();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[mode]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[mode]||RULE;g.lineWidth=mode?3:1.4;g.stroke()}
function text(t,x,y,w,size){const g=A.ctx,f=`800 ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=night()?PALE:INK;g.textAlign='center';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)))}
function header(t,won){const g=A.ctx,D=night(),fs=A.narrow?16:18,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.note&&!won){const f2=`700 ${fs-1}${FONT}`,r=K.lines(g,S.note,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.wrong?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
/* a row of characters standing on the floor; returns each one's box and head point */
function cast(list,y0,state){const n=list.length,cw=(A.W-20)/n,s=Math.min(A.H-y0-24,cw*1.25,170),out=[];
 list.forEach((k,i)=>{const r={x:10+i*cw+4,y:A.H-s-22,w:cw-8,h:s+16};if(state)panel(r,state(i));const head=K.who(A.ctx,k,r.x+r.w/2,A.H-14,s*.86,0);out.push({r,head})});return out}
const fontFor=()=>A.narrow?14:17;
const SCENE={
 tail(y){const R=TAILS[S.r];if(!R){const fig=cast(['mia','dog','cat'],y+90);const w=Math.min(A.W*.5,260);K.speech(A.ctx,A.W/2-w/2,y+8,w,64,fig[1].head.x,fig[1].head.y);K.words(A.ctx,'Woof!',A.W/2-w/2,y+8,w,64,fontFor());return}
  const fig=cast(R.cast,y+100,i=>S.bad===i?'bad':''),w=Math.min(A.W*.36,230),h=A.narrow?84:76,bx=Math.max(10,Math.min(A.W-10-w,fig[R.over].r.x+fig[R.over].r.w/2-w/2)),by=Math.max(y+6,fig[0].r.y-h-100);
  K.speech(A.ctx,bx,by,w,h,fig[R.to].head.x,fig[R.to].head.y);K.words(A.ctx,R.text,bx,by,w,h,fontFor());fig.forEach((f,i)=>hits.push({...f.r,tap:()=>pickSpeaker(i)}))},
 aim(y){const n=AIMS.length,gap=10,w=(A.W-20-gap*(n-1))/n,h=A.narrow?78:72,fig=cast(AIMCAST,y+h+70);
  AIMS.forEach(([t,k],j)=>{const r={x:10+j*(w+gap),y:y+6,w,h};let tx=null,ty=null;
   if(S.tail[j]!=null){const f=fig[AIMCAST.indexOf(S.tail[j])];tx=f.head.x;ty=f.head.y}else if(drag&&drag.j===j){tx=drag.x;ty=drag.y}
   K.speech(A.ctx,r.x,r.y,r.w,r.h,tx,ty,S.bad===j?BAD:S.sel===j?PICK:S.tail[j]!=null?OK:null);K.words(A.ctx,t,r.x,r.y,r.w,r.h,A.narrow?13:16);
   if(S.tail[j]==null)hits.push({...r,bubble:j})});
  fig.forEach((f,i)=>hits.push({...f.r,who:AIMCAST[i],tap:()=>aim(S.sel!=null?S.sel:nextAim(),AIMCAST[i])}))},
 kind(y){const bh=Math.min(96,(A.H-y)*.24),cols=3,gap=10,cw=(A.W-20-gap*2)/cols,ch=Math.min(130,(A.H-y-bh-40)/2);
  BINS.forEach((label,b)=>{const r={x:10+b*((A.W-30)/2+10),y:A.H-bh-10,w:(A.W-30)/2,h:bh};panel(r,drag&&inside(drag,r)?'sel':'');const n=KINDS.filter((_,i)=>S.bin[i]===b).length;text(n?`${label} (${n})`:label,r.x+r.w/2,r.y+8,r.w,A.narrow?14:16);
   const ix=r.x+r.w/2-24,iy=r.y+bh*.48;(b?K.thought:K.speech)(A.ctx,ix,iy,48,Math.min(30,bh*.34),ix+10,iy+Math.min(30,bh*.34)+10);
   hits.push({...r,bin:b,tap:()=>file(S.sel!=null?S.sel:nextKind(),b)})});
  KINDS.forEach(([t,shape],i)=>{if(S.bin[i]!=null)return;let r={x:10+(i%cols)*(cw+gap),y:y+6+Math.floor(i/cols)*(ch+gap),w:cw,h:ch};const home=r;
   if(drag&&drag.i===i)r={...r,x:drag.x-r.w/2,y:drag.y-r.h/2};panel(r,S.bad===i?'bad':S.sel===i?'sel':'');
   const bw=r.w*.86,bhh=r.h*.6,bx=r.x+(r.w-bw)/2,by=r.y+6;(shape?K.thought:K.speech)(A.ctx,bx,by,bw,bhh,r.x+r.w*.3,r.y+r.h-8);K.words(A.ctx,t,bx,by,bw,bhh,A.narrow?12:15);
   if(!drag)hits.push({...home,card:i})})},
 order(y){const fig=cast(['ben','mia'],A.H-Math.min(170,(A.H-y)*.36)),top=y+6,rows=CHAT.length,rh=(fig[0].r.y-top-6)/rows,bw=A.W*.55;
  CHAT.forEach(([k,t],i)=>{const left=k==='ben',r={x:left?10:A.W-10-bw,y:top+i*rh,w:bw,h:rh*.86},f=fig[left?0:1];const n=S.read.indexOf(i);
   const bx=Math.max(r.x+r.w*.18,Math.min(r.x+r.w*.82,f.head.x)),by=r.y+r.h,d=Math.hypot(f.head.x-bx,f.head.y-by)||1,q=Math.min(1,rh*.5/d);
   K.speech(A.ctx,r.x,r.y,r.w,r.h,bx+(f.head.x-bx)*q,by+(f.head.y-by)*q,n>=0?OK:S.bad===i?BAD:null);K.words(A.ctx,t,r.x,r.y,r.w,r.h,A.narrow?14:17);
   if(n>=0){const g=A.ctx;g.fillStyle=OK;g.beginPath();g.arc(r.x+16,r.y+14,13,0,7);g.fill();g.fillStyle='#ffffff';g.font=`900 15${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n+1),r.x+16,r.y+15)}
   hits.push({...r,tap:()=>readNext(i)})})},
 true(y){const T=STORIES[S.st]||STORIES[STORIES.length-1],faceH=Math.min(84,(A.H-y)*.2),floor=A.H-faceH-18,s=Math.min(150,(floor-y)*.5),g=A.ctx;
  const me=K.who(g,T.who,A.W*.25,floor,s,S.st>=STORIES.length?T.feel:0);K.who(g,T.other,A.W*.78,floor,s*(T.other==='dog'?.8:1),0);
  const w=Math.min(A.W*.45,230),h=A.narrow?66:70;K.speech(g,10,y+6,w,h,me.x-6,me.y);K.words(g,T.say,10,y+6,w,h,A.narrow?14:16);
  const tw=Math.min(A.W*.47,250),th=h+18,tx=A.W-10-tw;K.thought(g,tx,y+h*.7,tw,th,me.x+14,me.y-4);K.words(g,T.think,tx,y+h*.7,tw,th,A.narrow?13:15);
  FEELS.forEach((f,i)=>{const cw=(A.W-40)/3,r={x:10+i*(cw+10),y:A.H-faceH-8,w:cw,h:faceH},side=!A.narrow,fx=side?r.x+faceH*.5:r.x+r.w/2,fy=side?r.y+faceH/2:r.y+faceH*.33,fr=faceH*(side?.32:.24);panel(r,S.bad===i?'bad':'');g.fillStyle='#fde68a';g.beginPath();g.arc(fx,fy,fr,0,7);g.fill();
   K.face(g,fx,fy,fr*.31,i);if(side)text(f,r.x+faceH+(r.w-faceH)/2,r.y+faceH/2-10,r.w-faceH,16);else text(f,r.x+r.w/2,r.y+faceH*.62,r.w,13);hits.push({...r,tap:()=>feel(i)})})}};
const GOAL={tail:()=>S.r>=TAILS.length,aim:()=>nextAim()<0,kind:()=>nextKind()<0,order:()=>S.read.length===CHAT.length,true:()=>S.st>=STORIES.length};
const ASK={tail:()=>'Who is talking? Follow the tail.',aim:()=>'Give each bubble a tail to who says it.',kind:()=>'Said out loud, or thinking?',order:()=>'Which bubble do you read next?',true:()=>`How does ${name((STORIES[S.st]||STORIES[0]).who)} really feel?`};
function paint(){const g=A.ctx,k=SCENES[A.step];hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: speech or thought?',1),w=Math.min(A.W*.44,220),s=Math.min(150,(A.H-y)*.45),mia=K.who(g,'mia',A.W*.25,A.H-14,s,0),ben=K.who(g,'ben',A.W*.75,A.H-14,s,0);
  K.speech(g,10,y+10,w,70,mia.x,mia.y);K.words(g,'Said out loud',10,y+10,w,70,16);K.thought(g,A.W-10-w,y+10,w,84,ben.x,ben.y);K.words(g,'Only I know this',A.W-10-w,y+10,w,84,15);return}
 const won=GOAL[k]();SCENE[k](header(won?DONE[A.step]:ASK[k](),won));A.fx.draw(g)}
/* ---------- pointer: drag a tail or a bubble card, or tap ---------- */
function down(p){const z=[...hits].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.bubble!=null||z.card!=null){drag={j:z.bubble,i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const still=Math.hypot(p.x-d.x0,p.y-d.y0)<=12;
 if(d.j!=null){if(still){S.sel=d.j;return tell(`"${AIMS[d.j][0]}": now tap who says it.`,false)}const z=hits.find(r=>r.who&&inside(p,r));if(z)aim(d.j,z.who);else A.redraw();return}
 if(still){S.sel=d.i;return tell(`"${KINDS[d.i][0]}": now tap a box.`,false)}const z=hits.find(r=>r.bin!=null&&inside(p,r));if(z)file(d.i,z.bin);else A.redraw()}
/* ---------- a button for every action ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const k=SCENES[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='tail'&&TAILS[S.r])TAILS[S.r].cast.forEach((w,i)=>add(`${big(name(w))} is talking`,()=>pickSpeaker(i)));
 if(k==='aim'){const j=S.sel!=null?S.sel:nextAim();if(j>=0)AIMCAST.forEach(w=>add(`"${AIMS[j][0]}": tail to ${name(w)}`,()=>aim(j,w)))}
 if(k==='kind'){const i=S.sel!=null?S.sel:nextKind();if(i>=0)BINS.forEach((b,n)=>add(`"${KINDS[i][0]}": ${b.toLowerCase()}`,()=>file(i,n)))}
 if(k==='order')ASKORDER.forEach(i=>{if(!S.read.includes(i))add(`Read "${CHAT[i][1]}" next`,()=>readNext(i))});
 if(k==='true'&&STORIES[S.st])FEELS.forEach((f,n)=>add(`${big(name(STORIES[S.st].who))} feels ${f.toLowerCase()}`,()=>feel(n)))}
/* ---------- challenge ---------- */
function ask(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],turn=(round+2)%3,opts=all.slice(turn).concat(all.slice(0,turn));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const line=right?`Yes: ${a}.`:slipNote(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;drag=null;for(const k in S)delete S[k];Object.assign(S,{r:0,tail:{},sel:null,bin:{},read:[],st:0,bad:null,note:null,wrong:false,check:()=>{}})}
function enter(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENES[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Follow the tail',p:INTRO[0],predict:{q:'The tail of a speech bubble points to…',opts:['The one listening','The one talking'],ans:1},task:'Find who is talking three times',
 show:()=>play(0,[()=>pickSpeaker(2),()=>pickSpeaker(1),()=>pickSpeaker(0),()=>pickSpeaker(2)],600),go:()=>enter(0)},
{h:'Give it a tail',p:INTRO[1],task:'Point every tail at its speaker',
 show:()=>play(1,[()=>aim(0,'cat'),()=>aim(0,'dog'),()=>aim(1,'cat'),()=>aim(2,'mia')],600),go:()=>enter(1)},
{h:'Said or thought?',p:INTRO[2],predict:{q:'Mia has a thought bubble. Can her dog hear what is in it?',opts:['Yes','No'],ans:1},task:'Sort all six bubbles',
 show:()=>play(2,[()=>file(0,1),()=>file(0,0),()=>file(1,1),()=>file(2,0),()=>file(3,1),()=>file(4,0),()=>file(5,1)],450),go:()=>enter(2)},
{h:'Read in order',p:INTRO[3],predict:{q:'Which bubble do you read first?',opts:['The one at the top','The one at the bottom'],ans:0},task:'Tap all four bubbles in order',
 show:()=>play(3,[()=>readNext(2),()=>readNext(0),()=>readNext(1),()=>readNext(2),()=>readNext(3)],550),go:()=>enter(3)},
{h:'What they really feel',p:INTRO[4],task:'Say how Mia and Ben really feel',
 show:()=>play(4,[()=>feel(0),()=>feel(1),()=>feel(1),()=>feel(2)],650),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Speech and thought bubble lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
