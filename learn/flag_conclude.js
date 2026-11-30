/* Flagship – drawing conclusions from evidence (Science, Working scientifically, ages 7-9; NC England Years 3-4
   "use results to draw simple conclusions, make predictions for new values, suggest improvements"; NGSS 3-5 analysing
   and interpreting data). Scenes: drag the card that answers the question into the answer box (two investigations,
   one where the pattern goes down); tap bars to put numbers into an evidence sentence; drag a dashed bar to predict
   the bounce from a new height between two tested ones, then test it; sort claims into "our results show it" and "we
   cannot tell yet"; sort changes into better and worse tests. Every drag has a button twin.
   Data, words and drawings in learn/concl_art.js. */
(()=>{const {inside,kit,ROUNDS,BOUNCE,CITE,NEW,CLAIMS,FIXES,SORT,DESC,LEARNT,QUIZ}=CONC;
VIS.reg('flagconclude',c=>{let A,K,pad,quiz,qn=-1,gen=0;c.fig.classList.add('young');
const S={},HIT={};const scene=()=>['answer','cite','guess','claim','fix','quiz'][A.step];
/* ---- message strip at the top of the canvas ---- */
function banner(t){const g=A.ctx,H=K.H,w=A.W-20,h=K.rows(t,15,w-20,800)*K.px(15)*1.25+14;
 g.fillStyle=S.tone==='ok'?H.okf:S.tone==='no'?H.nof:H.card;K.round(10,8,w,h,12);g.fill();g.lineWidth=S.tone?2.5:1.2;g.strokeStyle=S.tone==='ok'?H.ok:S.tone==='no'?H.no:H.rim;g.stroke();
 K.say(t,A.W/2,8+h/2,15,{b:800,w:w-20});return 8+h+8}
function reply(t,tone){S.msg=t;S.tone=tone||'';c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();buttons();S.check()}
/* ---- 1: which card answers the question? ---- */
function cardRects(top){const n=4,cols=A.narrow?1:2,gap=8,rows=Math.ceil(n/cols),h=Math.max(46,Math.min(70,(A.H-top-8)/rows-gap)),w=(A.W-20-gap*(cols-1))/cols;
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function paintAnswer(){const R=ROUNDS[Math.min(S.rd,1)],fin=S.rd>=2;const y=banner(fin?LEARNT[0]:S.msg||`Question ${S.rd+1} of 2: ${R.D.q}`);
 const cardsH=A.narrow?4*54+24:2*74+8,boxH=K.px(46),ch=Math.max(110,A.H-y-cardsH-boxH-22);K.chart({x:10,y,w:A.W-20,h:ch},R.D);
 const ab={x:10,y:y+ch+6,w:A.W-20,h:boxH};HIT.box=ab;const placed=S.got;K.card(ab,placed||'Drop the answer here',placed?'ok':S.hot?'sel':'',!placed);
 HIT.cards=cardRects(ab.y+ab.h+8);if(fin)return;R.cards.forEach(([t],i)=>{let r=HIT.cards[i];if(S.grab&&S.grab.i===i)r={...r,x:S.grab.x-r.w/2,y:S.grab.y-r.h/2};K.card(r,t,S.bad===i?'no':S.grab&&S.grab.i===i?'sel':'')})}
function choose(i){if(S.rd>=2)return;const R=ROUNDS[S.rd],[t,s]=R.cards[i];S.hot=0;
 if(s){S.bad=i;A.sound.miss();return reply(slip(s),'no')}
 S.bad=-1;S.got=t;A.sound.pop();const was=S.rd;reply(`Yes: "${t}" answers the question with the pattern.`+(was===0?' Now a second test.':''),'ok');
 const e=gen;setTimeout(()=>{if(e!==gen)return;S.rd++;S.got='';S.msg='';S.tone='';A.redraw();buttons();S.check();c.say(S.rd<2?ROUNDS[1].D.q:LEARNT[0])},S.fast?250:900)}
/* ---- 2: put the numbers in ---- */
function paintCite(){const fin=S.cite.length>=2,y=banner(S.msg||'Tap the bar for each drop to fill in the numbers.');const sentH=K.px(18)*2*1.6+20;
 const mark={};S.cite.forEach(i=>mark[i]='ok');if(S.bad>=0)mark[S.bad]='no';const C=K.chart({x:10,y,w:A.W-20,h:Math.max(140,A.H-y-sentH-14)},BOUNCE,{mark,values:fin});HIT.bars=C.bars;
 const sy=A.H-sentH-4,g=A.ctx;g.fillStyle=K.H.box;K.round(10,sy,A.W-20,sentH,12);g.fill();
 CITE.forEach((b,k)=>{const v=S.cite.includes(b)?BOUNCE.ys[b]:'?',on=!fin&&k===S.cite.length;K.say(`From ${BOUNCE.xs[b]} cm, it bounced ${v} cm.`,A.W/2,sy+14+k*K.px(18)*1.6+K.px(18)*.6,16,{b:800,c:on?K.H.sel:K.H.ink,w:A.W-30})});
 if(fin)K.say('Higher drop, higher bounce.',A.W/2,y+16,14,{b:800,c:K.H.ok})}
function cite(i){if(S.cite.length>=2)return;const want=CITE[S.cite.length];
 if(i!==want){S.bad=i;A.sound.miss();return reply(`That bar is the ${BOUNCE.xs[i]} cm drop. `+slip('bar'),'no')}
 S.bad=-1;S.cite.push(i);A.sound.pop();reply(S.cite.length<2?`From 25 cm it bounced 15 cm. Now the 100 cm drop.`:'15 cm and 60 cm: the numbers show the pattern. That is your evidence.','ok')}
/* ---- 3: predict a new value ---- */
function paintGuess(){const y=banner(S.msg||'Drag the top of the dashed bar to your guess for a 60 cm drop. Then press Test it.');
 const r={x:10,y,w:A.W-20,h:A.H-y-10},C=K.chart(r,BOUNCE),g=A.ctx,cx=C.X(NEW.x),top=C.Y(S.g);HIT.knob={x:cx-30,y:top-26,w:60,h:52};HIT.lane={x:cx-30,y:C.T,w:60,h:C.B-C.T};HIT.Y=C;
 if(S.tested){const rt=C.Y(S.real);g.fillStyle=K.H.bar2;K.round(cx-C.bw/2,rt,C.bw,C.B-rt,4);g.fill();K.say(`${Math.round(S.real)}`,cx,rt-10,12,{b:800})}
 g.setLineDash([6,4]);g.lineWidth=2.5;g.strokeStyle=S.tested&&!S.win?K.H.no:K.H.sel;K.round(cx-C.bw/2-4,top,C.bw+8,C.B-top,4);g.stroke();g.setLineDash([]);
 g.fillStyle=K.H.sel;g.beginPath();g.arc(cx,top,A.narrow?13:11,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2.5;g.stroke();
 K.say(`Your guess: ${S.g} cm`,C.X(4),C.T+10,13,{b:800,c:K.H.sel,al:'left'});K.say('60',cx,C.B+12,11,{b:800,c:K.H.sel})}
function setG(v){if(S.win)return;S.g=Math.max(0,Math.min(70,Math.round(v)));S.tested=false;S.bad=-1;A.redraw();buttons()}
function test(){if(S.win)return;S.tested=true;S.real=0;const e=gen,ok=S.g>=NEW.lo&&S.g<=NEW.hi;A.sound.whoosh&&A.sound.whoosh();
 A.tween(S,{real:NEW.real},S.fast?200:800,'out',()=>{if(e!==gen)return;if(ok){S.win=true;A.sound.pop();reply(`It bounced 36 cm. Your guess, ${S.g} cm, fits the pattern: between 30 cm (50 cm drop) and 45 cm (75 cm drop).`,'ok')}
  else{A.sound.miss();reply(`It bounced 36 cm, not ${S.g} cm. `+slip(S.g<NEW.lo?'low':'high'),'no')}})}
/* ---- 4 and 5: sort one card at a time into two boxes ---- */
const deck=()=>scene()==='claim'?CLAIMS:FIXES,lab=()=>SORT[scene()==='claim'?0:1];
function paintSort(){const D=deck(),Z=S.sort,fin=Z.n>=D.length,y=banner(fin?LEARNT[A.step]:S.msg||(scene()==='claim'?'We tested one ball, from 25 cm to 100 cm. Where does this card go?':'How could we make the bounce test better? Where does this change go?'));
 const binH=Math.max(80,Math.min(130,A.H*.26)),gap=10,bw=(A.W-20-gap)/2,by=A.H-binH-10;HIT.bins=[0,1].map(k=>({x:10+k*(bw+gap),y:by,w:bw,h:binH}));
 const g=A.ctx;HIT.bins.forEach((b,k)=>{g.fillStyle=k?(A.col.dark?'#3b2f0b':'#fef3c7'):(A.col.dark?'#0c2a3d':'#e0f2fe');K.round(b.x,b.y,b.w,b.h,14);g.fill();g.lineWidth=S.over===k?4:2;g.strokeStyle=S.over===k?K.H.sel:K.H.rim;g.stroke();
  K.say((k?'? ':'✓ ')+lab()[k],b.x+b.w/2,b.y+20,13,{b:800,w:b.w-12});K.say(`${Z.tally[k]} card${Z.tally[k]===1?'':'s'}`,b.x+b.w/2,b.y+b.h-16,12,{b:700,c:K.H.soft})});
 const sh=Math.max(80,Math.min(130,by-y-90));if(scene()==='claim')K.drop({x:A.W*.2,y,w:A.W*.6,h:sh},100,60);else K.drop({x:A.W*.2,y,w:A.W*.6,h:sh},75,45);
 if(fin){HIT.card=null;return}const cw=Math.min(A.W-40,420),chh=Math.max(62,Math.min(86,by-y-sh-20));let r={x:(A.W-cw)/2,y:y+sh+8,w:cw,h:chh};HIT.card=r;
 if(S.grab)r={...r,x:S.grab.x-cw/2,y:S.grab.y-chh/2};K.card(r,D[Z.n][0],S.bad===1?'no':S.grab?'sel':'');K.say(`Card ${Z.n+1} of ${D.length}`,A.W/2,r.y+r.h+12,11,{b:700,c:K.H.soft})}
function file(k){const D=deck(),Z=S.sort;if(Z.n>=D.length)return;const [t,want,s]=D[Z.n];S.over=-1;
 if(k!==want){S.bad=1;A.sound.miss();return reply(slip(s),'no')}
 S.bad=-1;Z.tally[k]++;Z.n++;A.sound.pop();reply(why(s)+(Z.n<D.length?' Next card.':''),'ok')}
/* ---- words for each slip and each good choice ---- */
function slip(s){let m='Look at the results again and use the pattern.';
 if(s==='vague')m='True, but it does not answer the question. Say how one thing changed when the other changed.';
 if(s==='like')m='That is what someone likes, not what the results show. A conclusion uses the results.';
 if(s==='flip')m='That turns the pattern round. Look at the bars: as one thing went up, did the other go up or down?';
 if(s==='flipt')m='Look at the bars: the warmer the water, the shorter the time. A shorter time means faster.';
 if(s==='bar')m='Read the number under each bar, then find the right drop height.';
 if(s==='low')m='Too low. 60 cm is higher than 50 cm, so the bounce should be more than 30 cm.';
 if(s==='high')m='Too high. 60 cm is lower than 75 cm, so the bounce should be less than 45 cm.';
 if(s==='away')m='Find 25 °C between 20 °C and 30 °C. The time is between their times.';
 if(s==='all')m='We only tested one ball. To say all balls, we would need to test lots of different balls.';
 if(s==='other')m='We did not test a football. We cannot tell until we test one.';
 if(s==='far')m='We only went up to 100 cm. A roof is far higher than we tested, so we cannot tell.';
 if(s==='shows')m='Our results do show this. Look at the bars: it was what we measured.';
 if(s==='repeat'||s==='eye'||s==='same')m='That would make the test better, not worse. It makes our numbers more trustworthy.';
 if(s==='fair')m='A new ball each time changes two things at once. Then the test is not fair.';
 if(s==='guess')m='Guessing is not evidence. Measure with the ruler.';
 if(s==='floor')m='That changes the floor as well as the height. Change only one thing.';
 if(s==='once')m='One drop from one height gives no pattern at all.';
 if(s==='hope')m='A conclusion says what happened, even if we hoped for something else.';
 if(s==='list')m='Numbers are the evidence, but the conclusion must say what they mean.';
 return m}
function why(s){return{shows:'Yes. We measured that.',all:'Yes, we cannot tell yet: we only tested one ball.',other:'Yes, we cannot tell: no football was tested.',far:'Yes, we cannot tell: that is far beyond 100 cm.',
 repeat:'Yes. Repeats show if one drop was a slip.',eye:'Yes. Reading level with the bounce gives a true number.',same:'Yes. Then only the height changes.',fair:'Yes, worse: it changes two things at once.',
 guess:'Yes, worse: a guess is not a measurement.',floor:'Yes, worse: it changes the floor as well as the height.'}[s]||'Yes.'}
/* ---- drawing, pointer and buttons ---- */
function draw(){const g=A.ctx;K=kit(A);g.fillStyle=K.H.bg;g.fillRect(0,0,A.W,A.H);const k=scene();
 if(k==='quiz'){K.chart({x:A.W*.1,y:A.H*.08,w:A.W*.8,h:A.H*.66},BOUNCE);K.say('Challenge',A.W/2,A.H*.86,20,{b:800});return}
 ({answer:paintAnswer,cite:paintCite,guess:paintGuess,claim:paintSort,fix:paintSort})[k]();A.fx.draw(g)}
function down(p){const k=scene(),take=(i,extra)=>{S.grab=Object.assign({i,x:p.x,y:p.y,x0:p.x,y0:p.y},extra||{});A.redraw();return true};
 if(k==='answer'&&S.rd<2&&!S.got){const i=(HIT.cards||[]).findIndex(r=>inside(p,r));if(i>=0)return take(i)}
 if(k==='cite'){const i=(HIT.bars||[]).findIndex(r=>inside(p,r));if(i>=0){cite(i);return false}}
 if(k==='guess'&&!S.win&&(inside(p,HIT.knob)||inside(p,HIT.lane))){setG(BOUNCE.ymax*(HIT.Y.B-p.y)/(HIT.Y.B-HIT.Y.T));return take(-1)}
 if((k==='claim'||k==='fix')&&HIT.card&&inside(p,HIT.card))return take(0);
 if((k==='claim'||k==='fix')&&HIT.bins){const b=HIT.bins.findIndex(r=>inside(p,r));if(b>=0){file(b);return false}}
 return false}
function move(p){const h=S.grab;if(!h)return;h.x=p.x;h.y=p.y;const k=scene();
 if(k==='guess')return setG(BOUNCE.ymax*(HIT.Y.B-p.y)/(HIT.Y.B-HIT.Y.T));
 if(k==='answer')S.hot=inside(p,HIT.box)?1:0;if(k==='claim'||k==='fix')S.over=(HIT.bins||[]).findIndex(r=>inside(p,r));A.redraw()}
function up(p){const h=S.grab;if(!h)return;S.grab=null;const k=scene(),tap=Math.hypot(p.x-h.x0,p.y-h.y0)<12;
 if(k==='answer'){S.hot=0;if(tap||inside(p,HIT.box))return choose(h.i);return A.redraw()}
 if(k==='guess')return reply(`Your guess: ${S.g} cm for a 60 cm drop. Press Test it when you are ready.`);
 if(k==='claim'||k==='fix'){const b=(HIT.bins||[]).findIndex(r=>inside(p,r));S.over=-1;if(b>=0)return file(b);if(tap)reply('Now tap a box, or drag the card into one.');return A.redraw()}}
function buttons(){if(!pad)return;pad.innerHTML='';const k=scene(),add=(t,f,l)=>{c.el('button',{type:'button',class:'lbtn','aria-label':l||t},pad,t).onclick=f};
 if(k==='answer'&&S.rd<2&&!S.got)ROUNDS[S.rd].cards.forEach(([t],i)=>add(t,()=>choose(i),`Answer: ${t}`));
 if(k==='cite'&&S.cite.length<2)BOUNCE.xs.forEach((x,i)=>add(`${x} cm bar`,()=>cite(i),`The bar for the ${x} centimetre drop`));
 if(k==='guess'&&!S.win){add('Bar up ▲',()=>setG(S.g+3),`Make the guess 3 centimetres higher. It is ${S.g} now`);add('Bar down ▼',()=>setG(S.g-3),`Make the guess 3 centimetres lower. It is ${S.g} now`);add('Test it',test,`Test a 60 centimetre drop. Your guess is ${S.g} centimetres`)}
 if((k==='claim'||k==='fix')&&S.sort.n<deck().length){const t=deck()[S.sort.n][0];lab().forEach((b,i)=>add(b,()=>file(i),`${t} Put it in: ${b}`))}}
function wipe(){gen++;for(const x in S)delete S[x];Object.assign(S,{rd:0,got:'',bad:-1,hot:0,cite:[],g:NEW.start,tested:false,real:0,win:false,sort:{n:0,tally:[0,0]},over:-1,grab:null,msg:'',tone:'',check:()=>{}})}
const finished=i=>()=>{if(A.step===i&&GOAL[i]()&&(!steps[i].predict||A.pred[i]!=null)&&!A.isDone)A.done(LEARNT[i]+A.reveal(i))};
const GOAL=[()=>S.rd>=2,()=>S.cite.length>=2,()=>S.win,()=>S.sort.n>=CLAIMS.length,()=>S.sort.n>=FIXES.length];
function open(i){wipe();S.check=finished(i);c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);buttons();A.redraw()}
function auto(i,acts,ms){steps[i].go();S.fast=true;const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},ms*(j+1)))}
const good=r=>ROUNDS[r].cards.findIndex(x=>!x[1]);
const steps=[
{h:'What did we find out?',p:'We asked a question and did a test. The bars show our results. A conclusion is the answer to the question.',
 predict:{q:'What should a conclusion do?',opts:['Say one thing that happened','Answer the question, using the pattern in all the results'],ans:1},task:'Answer both questions',
 show:()=>auto(0,[()=>choose(good(0)),()=>choose(good(1))],700),go:()=>open(0)},
{h:'Use the numbers',p:'A conclusion is stronger when you give the numbers that show the pattern. That is your evidence.',task:'Fill in both numbers',
 show:()=>auto(1,[()=>cite(0),()=>cite(3)],600),go:()=>open(1)},
{h:'Predict a new result',p:'A pattern lets you predict a result you did not measure. Now drop the ball from 60 cm.',
 predict:{q:'From 60 cm, how high will it bounce?',opts:['Less than 30 cm','Between 30 cm and 45 cm','More than 45 cm'],ans:1},task:'Guess, then test it',
 show:()=>auto(2,[()=>setG(36),()=>test()],600),go:()=>open(2)},
{h:'Only say what you tested',p:'We tested one ball, from 25 cm up to 100 cm. Some claims go further than that.',
 predict:{q:'Can we say that all balls bounce higher from higher up?',opts:['Yes: the pattern was clear','Not yet: we only tested one ball'],ans:1},task:'Sort all 5 claims',
 show:()=>auto(3,CLAIMS.map(x=>()=>file(x[1])),450),go:()=>open(3)},
{h:'Make the test better',p:'Good scientists say how their test could be better next time.',task:'Sort all 6 changes',
 show:()=>auto(4,FIXES.map(x=>()=>file(x[1])),450),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
steps.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
function ask(){qn++;const X=QUIZ[qn%QUIZ.length],all=[[X.a,''],...X.o],r=qn%all.length,list=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${X.q}</b></p><div class="fl-pick" role="group" aria-label="Pick an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');list.forEach(([t,s])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(s,X)});c.say('Challenge: '+X.q);A.cv.setAttribute('aria-label','Challenge: '+X.q);A.redraw()}
function mark(s,X){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),m=s?slip(s):'';
 if(s)A.sound.miss();else A.win();fb.innerHTML=(s?'✗ '+m:'✓ '+X.a)+' <button type="button" class="linkish">Next one →</button>';fb.querySelector('button').onclick=ask;c.say(s?m:'Yes. '+X.a)}
FK.shell(c,{steps,ratio:.7,tall:1.45,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;K=kit(A);const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Conclusions lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();A.gest({down,move,up});buttons()}}).start()})})();
