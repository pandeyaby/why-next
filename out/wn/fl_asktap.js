/* Flagship – Stop and ask before you tap: pop-ups, buying and messages (Personal & Social, ages 4-5).
   Five scenes with big tap targets: tap the four things on Mo's tablet to find out what each one is; sort cards into
   fine to tap or stop and ask; tap Buy in a game shop and watch a coin leave the grown-up's purse, then choose to stop
   and ask; tap the three steps for a scary picture in order (stop, turn it over, tell); and sort calls and messages
   into OK with a grown-up there or stop and tell. Cards can be dragged onto a box as well as tapped.
   Data and sources: asktap_art.js. */
(()=>{const {PAL,FACE,SCREEN,BINS,CARDS,STEPS3,SHOWN3,WHO,KINDS,HEAD,TELL,WON,QS,slipFor}=TAPKIT;
VIS.reg('flagasktap',c=>{c.fig.classList.add('young');
let A,pad,quizBox,qn=-1,run=0,held=null,spots=[];const S={};
const SCENE=['look','sort','gems','scary','who','chal'];
const col=k=>PAL[k][A.col.dark?1:0],g=()=>A.ctx,inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say it in the banner, the live region and the canvas label, then re-check the step task */
function tell(text,slip){S.msg=text;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* scene 1: what is each thing on the tablet? */
function peek(i){S.seen[i]=1;S.open=i;const s=SCREEN[i];tell(`${s[0]}: ${s[2]}`)}
/* scene 2 and scene 5: the card on top goes into a box */
function sortCard(b){if(S.ci>=CARDS.length)return;const k=CARDS[S.ci];let m;
 if(b===k[2]){S.ci++;S.bad=null;return tell(`Yes! ${k[0]}: ${BINS[b].toLowerCase()}.`)}
 S.bad=b;m=`${k[3]}`;tell(m,true)}
function sortWho(b){if(S.wi>=WHO.length)return;const k=WHO[S.wi];let m;
 if(b===k[2]){S.wi++;S.bad=null;return tell(`Yes! ${k[3]}`)}
 S.bad=b;if(b===0)m=`Is a grown-up with Mo, and does Mo know them? ${k[3]}`;else m=`${k[3]} No need to stop this one.`;tell(m,true)}
/* scene 3: the gem shop */
function buy(){if(S.asked)return;if(S.purse<=0)return;S.purse--;S.buys++;
 tell(S.buys===1?`Oh no! A real coin left the grown-up\u2019s purse. ${S.purse} coins left.`:`Another real coin gone! ${S.purse} coins left. Each tap costs money.`,S.buys>1)}
function askFirst(){if(S.asked)return;let m;if(!S.buys){m='Tap Buy first, to see where the money comes from.';return tell(m,true)}
 S.asked=1;S.bad=null;tell('Yes! Stop and ask. The grown-up decides about spending money.')}
/* scene 4: three steps in order */
function step3(i){if(S.si>=STEPS3.length||S.did[i])return;let m;
 if(i===S.si){S.did[i]=1;S.si++;S.bad=null;return tell(`${S.si}. ${STEPS3[i][0]}.`+(S.si===3?' You are not in trouble.':''))}
 S.bad=i;if(S.si===0)m='First, stop: hands off. Do not tap anything else.';else m='Next, turn it over or close it, so you cannot see it.';tell(m,true)}
/* drawing helpers */
function box(r,fill,line,w,rad){const k=g();A.paint.rrect(r.x,r.y,r.w,r.h,rad||18);k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=w||2;k.stroke()}
function txt(t,x,y,px,colr,al,wt){const k=g();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=colr||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,width,px){const k=g();k.font=`700 ${px}${FACE}`;const out=[];for(const w of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+w).width<=width)out[n-1]+=' '+w;else out.push(w)}return out}
function head(t,won){const px=A.narrow?18:20,ls=lines(t,A.W-44,px),h=ls.length*(px+8)+16;
 box({x:10,y:8,w:A.W-20,h},won?col('goodbg'):col('tile'),won?col('good'):col('edge'),won?3:1.5,14);ls.forEach((l,i)=>txt(l,24,17+i*(px+8)+px/2,px,null,'left',800));
 let y=h+12;if(S.msg&&!won){const m=lines(S.msg,A.W-40,px-2).slice(0,3);m.forEach((l,i)=>txt(l,20,y+i*(px+4)+px/2,px-2,S.slip?col('bad'):col('good'),'left',700));y+=m.length*(px+4)+8}return y}
function tiles(n,top,bottom,cols,maxH){const gap=12,rows=Math.ceil(n/cols),w=(A.W-24-gap*(cols-1))/cols,h=Math.min(maxH||160,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:12+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function words(t,r,px,colr){lines(t,r.w-20,px).slice(0,3).forEach((l,i,a)=>txt(l,r.x+r.w/2,r.y+r.h*.66+(i-(a.length-1)/2)*(px+4),px,colr))}
/* the tablet frame: returns the glass area */
function tablet(top,bottom){const r={x:14,y:top,w:A.W-28,h:bottom-top};box(r,col('pad'),col('pad'),2,22);const glass={x:r.x+14,y:r.y+14,w:r.w-28,h:r.h-28};box(glass,col('glass'),col('edge'),1,12);return glass}
function bins(names,top,count){tiles(names.length,top,A.H-12,names.length,A.narrow?120:130).forEach((r,b)=>{const bad=S.bad===b,fine=b===0;
 box(r,bad?col('badbg'):fine?col('goodbg'):col('stopbg'),bad?col('bad'):fine?col('good'):col('stop'),bad?4:3);txt(fine?'\u2705':'\u270B',r.x+r.w/2,r.y+30,28);
 lines(names[b],r.w-16,A.narrow?16:18).slice(0,2).forEach((l,i,a)=>txt(l,r.x+r.w/2,r.y+r.h*.62+(i-(a.length-1)/2)*22,A.narrow?16:18,bad?col('bad'):null,'center',800));
 if(count[b])txt('\u2713'.repeat(count[b]),r.x+r.w/2,r.y+r.h-12,14,col('good'));spots.push({...r,bin:b})})}
function topCard(y,k){const w=Math.min(360,A.W*.86),h=A.narrow?92:96,r={x:A.W/2-w/2,y,w,h};if(held){r.x=held.x-w/2;r.y=held.y-h/2}
 box(r,col('tile'),col('aim'),4,18);txt(k[1],r.x+38,r.y+h/2,34);lines(k[0],w-90,18).slice(0,3).forEach((l,i,a)=>txt(l,r.x+w/2+26,r.y+h/2+(i-(a.length-1)/2)*22,18));if(!held)spots.push({...r,grab:1})}
const DRAW={
 look(y){const gl=tablet(y+4,A.H-12);tiles(4,gl.y+10,gl.y+gl.h-10,2,170).forEach((r,i)=>{const R={x:r.x+gl.x-2,y:r.y,w:r.w-gl.x*2+16,h:r.h},on=S.seen[i],s=SCREEN[i];
  R.w=(gl.w-30)/2;R.x=gl.x+10+(i%2)*(R.w+10);box(R,on?(s[3]?col('stopbg'):col('goodbg')):col('tile'),S.open===i?col('aim'):on?(s[3]?col('stop'):col('good')):col('edge'),S.open===i?4:2.5);
  txt(s[1],R.x+R.w/2,R.y+R.h*.3,34);words(s[0],R,A.narrow?15:17);spots.push({...R,peek:i})})},
 sort(y){const left=S.ci<CARDS.length;if(left)topCard(y+2,CARDS[S.ci]);bins(BINS,y+(left?(A.narrow?108:112):4),BINS.map((_,b)=>CARDS.slice(0,S.ci).filter(k=>k[2]===b).length))},
 gems(y){const top=y+4,shop=tiles(2,top,A.H-12,2,A.H-top-20);const sh=shop[0],pu=shop[1];
  box(sh,col('tile'),col('edge'),2);txt('Game shop',sh.x+sh.w/2,sh.y+24,A.narrow?16:18,null,'center',800);txt('\u{1F48E}',sh.x+sh.w/2,sh.y+sh.h*.32,40);txt('100 gems',sh.x+sh.w/2,sh.y+sh.h*.46,A.narrow?16:18);
  const b1={x:sh.x+12,y:sh.y+sh.h*.56,w:sh.w-24,h:58},b2={x:sh.x+12,y:sh.y+sh.h*.56+70,w:sh.w-24,h:64};
  box(b1,S.asked?col('tile'):col('aim'),col('aim'),2,16);txt('Buy',b1.x+b1.w/2,b1.y+29,22,S.asked?col('soft'):col('sky'),'center',800);if(!S.asked)spots.push({...b1,buy:1});
  box(b2,S.asked?col('goodbg'):S.bad==='ask'?col('badbg'):col('stopbg'),S.asked?col('good'):col('stop'),3,16);lines('\u270B Stop and ask',b2.w-14,A.narrow?16:18).forEach((l,i,a)=>txt(l,b2.x+b2.w/2,b2.y+32+(i-(a.length-1)/2)*20,A.narrow?16:18,null,'center',800));if(!S.asked)spots.push({...b2,ask:1});
  box(pu,col('tile'),col('edge'),2);txt('Grown-up\u2019s purse',pu.x+pu.w/2,pu.y+24,A.narrow?15:18,null,'center',800);txt('\u{1F45B}',pu.x+pu.w/2,pu.y+pu.h*.3,40);
  for(let i=0;i<5;i++){const cx=pu.x+pu.w/2+(i%3-1)*(A.narrow?36:44),cy=pu.y+pu.h*.52+Math.floor(i/3)*44,here=i<S.purse;
   const k=g();k.beginPath();k.arc(cx,cy,17,0,7);k.fillStyle=here?col('stop'):col('tile');k.fill();k.strokeStyle=col('edge');k.lineWidth=2;k.stroke();if(here)txt('\u00A3',cx,cy,16,col('sky'),'center',800)}
  txt(`${S.purse} of 5 coins`,pu.x+pu.w/2,pu.y+pu.h-20,A.narrow?15:17,S.purse<5?col('bad'):null)},
 scary(y){const gl=tablet(y+4,y+(A.narrow?150:160));const k=g();if(S.si>=2){k.fillStyle=col('pad');k.fillRect(gl.x,gl.y,gl.w,gl.h);txt('Turned over',gl.x+gl.w/2,gl.y+gl.h/2,18,'#f1f5f9')}
  else{txt('\u{1F479}',gl.x+gl.w/2,gl.y+gl.h/2,54)}
  tiles(3,y+(A.narrow?166:176),A.H-12,A.narrow?1:3,A.narrow?92:150).forEach((r,j)=>{const i=SHOWN3[j],done=S.did[i],bad=S.bad===i;box(r,bad?col('badbg'):done?col('goodbg'):col('tile'),bad?col('bad'):done?col('good'):col('aim'),3);
   txt(done?String(i+1):STEPS3[i][1],A.narrow?r.x+36:r.x+r.w/2,A.narrow?r.y+r.h/2:r.y+r.h*.32,28,done?col('good'):null,'center',800);
   if(A.narrow)txt(STEPS3[i][0],r.x+70,r.y+r.h/2,19,bad?col('bad'):null,'left',800);else words(STEPS3[i][0],r,18,bad?col('bad'):null);spots.push({...r,step:i})})},
 who(y){const left=S.wi<WHO.length;if(left)topCard(y+2,WHO[S.wi]);bins(KINDS,y+(left?(A.narrow?108:112):4),KINDS.map((_,b)=>WHO.slice(0,S.wi).filter(k=>k[2]===b).length))}};
const OVER={look:()=>SCREEN.every((_,i)=>S.seen[i]),sort:()=>S.ci>=CARDS.length,gems:()=>!!S.asked,scary:()=>S.si>=STEPS3.length,who:()=>S.wi>=WHO.length};
function draw(){const sc=SCENE[A.step];spots=[];g().fillStyle=col('sky');g().fillRect(0,0,A.W,A.H);
 if(sc==='chal'){const y=head('Challenge: before you tap, stop and think, and tell someone.',1);txt('\u270B',A.W/2,y+(A.H-y)/2,72);return}
 const won=OVER[sc]();DRAW[sc](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(g())}
/* pointer: tap a target, or lift the top card and drop it on a box */
function down(p){const r=[...spots].reverse().find(q=>inside(p,q));if(!r)return false;if(r.grab){held={x:p.x,y:p.y};return true}hit(r);return false}
function hit(r){const sc=SCENE[A.step];if(r.peek!=null)peek(r.peek);else if(r.bin!=null)(sc==='sort'?sortCard:sortWho)(r.bin);else if(r.buy)buy();else if(r.ask)askFirst();else if(r.step!=null)step3(r.step)}
function move(p){if(held){held.x=p.x;held.y=p.y;A.redraw()}}
function up(){if(!held)return;const at=held;held=null;const r=spots.find(q=>q.bin!=null&&inside(at,q));if(r)hit(r);else A.redraw()}
/* buttons for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const sc=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(sc==='look')SCREEN.forEach((s,i)=>b(`Tap: ${s[0]}`,()=>peek(i)));
 if(sc==='sort'&&!OVER.sort())BINS.forEach((n,i)=>b(`Put it in ${n}`,()=>sortCard(i)));
 if(sc==='gems'&&!OVER.gems()){b('Buy',buy);b('Stop and ask',askFirst)}
 if(sc==='scary'&&!OVER.scary())SHOWN3.forEach(i=>{if(!S.did[i])b(STEPS3[i][0],()=>step3(i))});
 if(sc==='who'&&!OVER.who())KINDS.forEach((n,i)=>b(`Put it in ${n}`,()=>sortWho(i)))}
/* challenge */
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,opts=[[Q.a,'ok'],...Q.o],shown=[...opts.slice(r),...opts.slice(0,r)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>reply(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* steps */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{seen:{},open:null,ci:0,wi:0,purse:5,buys:0,asked:0,si:0,did:{},bad:null,msg:null,slip:false,check:()=>{}})}
function enter(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const sc=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[sc]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r=run;acts.forEach((f,n)=>setTimeout(()=>{if(r===run)f()},(n+1)*ms))}
const STEPS=[
{h:'What is on the screen?',p:'Mo is playing on a tablet. Lots of things pop up. Tap each one to find out what it is.',task:'Tap all four things',show:()=>play(0,[()=>peek(0),()=>peek(1),()=>peek(2),()=>peek(3)],600),go:()=>enter(0)},
{h:'Tap it, or stop and ask?',p:'New things, buying, and people you do not know: stop and ask a grown-up first.',predict:{q:'A sign pops up: You won a prize! Tap here. What should Mo do?',opts:['Tap it to get the prize','Stop and ask a grown-up'],ans:1},
 task:'Sort all six cards',show:()=>play(1,[()=>sortCard(0),()=>sortCard(0),()=>sortCard(1),()=>sortCard(0),()=>sortCard(1),()=>sortCard(1),()=>sortCard(1)],520),go:()=>enter(1)},
{h:'Gems cost money',p:'Some games sell gems or coins. Where does the money come from?',predict:{q:'Are gems in a game free?',opts:['Yes, they are pretend','No, they can cost real money'],ans:1},
 task:'Tap Buy once, then choose what Mo should do',show:()=>play(2,[askFirst,buy,askFirst],700),go:()=>enter(2)},
{h:'Something scary',p:'A scary picture popped up. It is not Mo\u2019s fault. Stop, turn it over, and tell a grown-up.',predict:{q:'Will Mo be in trouble if he tells?',opts:['Yes, he will be told off','No, telling is right'],ans:1},
 task:'Tap the three steps in order',show:()=>play(3,[()=>step3(2),()=>step3(0),()=>step3(1),()=>step3(2)],650),go:()=>enter(3)},
{h:'Who is it?',p:'Only talk online to people you know, with a grown-up there.',task:'Sort all four',show:()=>play(4,[()=>sortWho(1),()=>sortWho(0),()=>sortWho(1),()=>sortWho(1),()=>sortWho(0)],600),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Ask before you tap lab buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
