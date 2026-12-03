/* Flagship – Hearing the last sound in a word (English phonics, ages 4-5). Five scenes and a challenge:
   say a word slowly so its sounds roll past as train carriages, then pick the one heard last; sort pictures by their
   last sound when the first sound is a trap (net, ten); pick the sound, not the last letter (cake, bell, fish);
   tell rhyme from a shared last sound (cat and hat, cat and boat); and I spy things that end with /g/.
   Not flagallit (first sounds), flagrhyme (rhyme) or flagsegbox (every sound in boxes for spelling). Data: lastsnd_art.js. */
(()=>{const L=LSKIT,{TRAIN,BINS,SORT,START,TRICK,PAIRS,KINDS,SPY,SPY_ENDS,SOUNDS,END,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=L;
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* why a challenge answer is wrong */
function slipNote(tag){let m='Say the word slowly and listen to the very end.';
 if(tag==='first')m='That is about the first sound. Listen to the end of the word instead.';
 if(tag==='middle')m='That sound is in the middle. The last sound comes after it.';
 if(tag==='letter')m='Listen, do not look: the last letter is not always the last sound.';
 if(tag==='rhyme')m='Sharing the last sound is not rhyming. Rhymes match from the vowel on: c-at, h-at.';
 if(tag==='double')m='Two letters can make one sound. Bell ends with one /l/.';
 return m}
VIS.reg('flaglastsnd',c=>{c.fig.classList.add('young');
let A,ctl,quiz,turn=-1,run=0,held=null,hits=[];const S={};
const SCENE=['train','sort','trick','pairs','spy','quiz'];
const SHUF=[[1,2,0],[2,0,1],[0,2,1]];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say the outcome, label the canvas, redraw, then test the step goal */
function tell(msg,wrong){S.msg=msg;S.err=!!wrong;if(wrong)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);fillCtl();A.redraw();S.check()}
/* scene 1: roll the sounds past one at a time, then pick the last one */
function slowly(){const T=TRAIN[S.t];if(!T||S.rolling)return;S.slow=0;S.rolling=true;const r0=run;
 T.s.forEach((_,j)=>setTimeout(()=>{if(r0!==run)return;S.slow=j+1;if(j===2)S.rolling=false;c.say(T.s.slice(0,j+1).join(' - '));A.redraw();fillCtl()},(j+1)*300))}
function pickSound(j){const T=TRAIN[S.t];if(!T)return;
 if(S.slow<3)return tell('Tap Say it slowly first, and listen right to the end.',true);
 if(j!==2){S.oops=j;return tell(j===0?`${T.s[0]} is the first sound, at the start of ${T.s.join('-')}. Listen for the end.`:`${T.s[1]} is the middle sound. The last one comes after it.`,true)}
 S.t++;S.slow=0;S.oops=null;tell(`Yes! ${T.s.join('-')} ends with /${T.s[2]}/.`,false)}
/* scene 2: put picture i in bin b */
function sortTo(i,b){if(i==null||S.put[i]!=null)return;const [w,ok]=SORT[i];
 if(b!==ok){S.oops=i;return tell(START[w]===BINS[b]?`${cap(w)} starts with /${BINS[b]}/, but listen to the end: ${SOUNDS[w]}. It ends with /${BINS[ok]}/.`:`Say it slowly: ${SOUNDS[w]}. The last sound is /${BINS[ok]}/.`,true)}
 S.put[i]=b;S.sel=null;S.oops=null;tell(`${cap(w)}: ${SOUNDS[w]}. It ends with /${BINS[b]}/.`,false)}
const nextCard=()=>SORT.findIndex((_,i)=>S.put[i]==null);
/* scene 3: pick option o for the current tricky word */
function pickTrick(o){const T=TRICK[S.k];if(!T)return;const kind=T.opts[o][1];
 if(kind!=='ok'){S.oops=o;return tell(kind==='first'?`/${T.opts[o][0]}/ is the first sound of ${T.w}. Listen to the end. ${T.why}`:T.why,true)}
 S.solved.push(S.k);S.k++;S.oops=null;tell(`Yes: /${T.opts[o][0]}/. ${T.why}`,false)}
/* scene 4: say what pair n is: 0 rhyme, 1 same last sound only, 2 different */
function judgePair(v){const P=PAIRS[S.p];if(!P)return;
 if(v!==P.k){S.oops=v;let m;
  if(P.k===1)m=v===0?`${cap(P.a)} and ${P.b} both end with /${END[P.a]}/, but they do not rhyme. Rhymes match from the vowel on.`:`Say them slowly: ${SOUNDS[P.a]}, ${SOUNDS[P.b]}. Both end with /${END[P.a]}/.`;
  else if(P.k===0)m=`More than the last sound: ${SOUNDS[P.a]} and ${SOUNDS[P.b]} match from the vowel on, so they rhyme.`;
  else m=`${cap(P.a)} ends with /${END[P.a]}/ and ${P.b} ends with /${END[P.b]}/. The last sounds are different.`;
  return tell(m,true)}
 S.p++;S.oops=null;tell(`Yes: ${KINDS[v].toLowerCase()}.`,false)}
/* scene 5: tap picture i if it ends with /g/ */
function spy(i){const w=SPY[i];if(S.found.includes(i))return tell(`You found ${w} already.`,false);
 if(SPY_ENDS[w]!=='g'){S.oops=i;return tell(w==='goat'?'Goat starts with /g/, but it ends with /t/: g-oa-t.':`Say it slowly: ${SOUNDS[w]}. It ends with /${SPY_ENDS[w]}/.`,true)}
 S.found.push(i);S.oops=null;tell(`Yes: ${SOUNDS[w]} ends with /g/.`,false)}
const allG=()=>SPY.filter(w=>SPY_ENDS[w]==='g').length===S.found.length;
/* ---------- drawing ---------- */
const dark=()=>A.col.dark;
function tile(r,state){const g=A.ctx,D=dark();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 L.path(g,r.x,r.y,r.w,r.h,13);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.5;g.stroke()}
function say(t,x,y,w,size,weight,align){const g=A.ctx;g.font=`${weight||800} ${size}${FONT}`;g.fillStyle=dark()?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 const rows=L.wrap(g,t,w-6,g.font).slice(0,3);rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)));return rows.length*(size+4)}
function banner(t,won){const g=A.ctx,D=dark(),fs=A.narrow?16:18,rows=L.wrap(g,t,A.W-40,`800 ${fs}${FONT}`),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');L.path(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f=`700 ${fs-1}${FONT}`,r=L.wrap(g,S.msg,A.W-32,f).slice(0,3);g.font=f;g.fillStyle=S.err?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
const picture=(k,x,y,s)=>L.pic(A.ctx,k,x,y,s,dark());
function cols(n,c,y0,y1,maxH){const rows=Math.ceil(n/c),gap=10,w=(A.W-20-gap*(c-1))/c,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%c)*(w+gap),y:y0+Math.floor(i/c)*(h+gap),w,h}))}
const DRAW={
 train(y){const g=A.ctx,T=TRAIN[S.t];if(!T){const r={x:10,y:y+4,w:A.W-20,h:A.H-y-16};tile(r,'good');TRAIN.forEach((t,i)=>{const cx=A.W*(i+.5)/3;picture(t.w,cx,r.y+r.h*.35,Math.min(90,A.W/4));say(`${t.s.join('-')}: /${t.s[2]}/`,cx,r.y+r.h*.6,A.W/3,A.narrow?16:19)});return}
  const ps=Math.min(120,(A.H-y)*.28);const pr={x:A.W/2-ps*.8,y:y+4,w:ps*1.6,h:ps*1.1};tile(pr,'');picture(T.w,A.W/2,pr.y+pr.h/2,ps*.9);
  const ty=pr.y+pr.h+16,cw=Math.min(96,(A.W-60)/4),th=cw*.9,x0=A.W/2-(cw*4+18)/2;
  g.fillStyle=dark()?'#64748b':'#334155';L.path(g,x0,ty+th*.15,cw*.9,th*.85,10);g.fill();g.fillRect(x0+cw*.15,ty-th*.1,cw*.22,th*.3);
  T.s.forEach((s,j)=>{const r={x:x0+(j+1)*(cw+6),y:ty,w:cw,h:th};tile(r,S.slow>j?(j===2&&S.slow>=3?'sel':'good'):'');if(S.slow>j)say(s,r.x+r.w/2,r.y+r.h/2-17,r.w,30,800);
   hits.push({...r,tap:slowly})});
  const by=ty+th+40,opts=cols(3,3,by,A.H-12,90);SHUF[S.t].forEach((j,n)=>{const r=opts[n];tile(r,S.oops===j?'bad':'');say(T.s[j],r.x+r.w/2,r.y+r.h/2-17,r.w,30);hits.push({...r,tap:()=>pickSound(j)})});
  say(S.slow<3?'Tap the train to say it slowly':'Which sound came last?',A.W/2,by-26,A.W,15,700)},
 sort(y){const g=A.ctx,binH=Math.min(110,(A.H-y)*.26),cards=cols(6,3,y+4,A.H-binH-24,140),bins=cols(2,2,A.H-binH-12,A.H-12,binH);
  bins.forEach((r,b)=>{tile(r,held&&hit(held,r)?'sel':'');say(`Ends with /${BINS[b]}/`,r.x+r.w/2,r.y+8,r.w,A.narrow?15:17);
   const inn=SORT.map((s,i)=>i).filter(i=>S.put[i]===b);inn.forEach((i,n)=>picture(SORT[i][0],r.x+r.w*(n+.5)/3,r.y+r.h*.66,Math.min(r.w/3.4,r.h*.5)));hits.push({...r,bin:b,tap:()=>sortTo(S.sel!=null?S.sel:nextCard(),b)})});
  cards.forEach((r,i)=>{if(S.put[i]!=null)return;const w=SORT[i][0];let rr=r;if(held&&held.i===i)rr={...r,x:held.x-r.w/2,y:held.y-r.h/2};
   tile(rr,S.oops===i?'bad':S.sel===i?'sel':'');picture(w,rr.x+rr.w/2,rr.y+rr.h*.42,Math.min(rr.w,rr.h)*.55);say(w,rr.x+rr.w/2,rr.y+rr.h-26,rr.w,A.narrow?16:18);if(!held)hits.push({...r,card:i})})},
 trick(y){const T=TRICK[S.k],g=A.ctx;const done=S.solved.map(k=>TRICK[k]);
  if(T){const ps=Math.min(110,(A.H-y)*.24),r={x:10,y:y+4,w:A.W-20,h:ps+20};tile(r,'');picture(T.w,r.x+ps*.7,r.y+r.h/2,ps*.85);say(T.w,r.x+ps*1.5,r.y+r.h/2-22,r.w-ps*1.6,40,800,'left');
   cols(3,3,r.y+r.h+12,r.y+r.h+12+80,80).forEach((q,o)=>{tile(q,S.oops===o?'bad':'');say(T.opts[o][0],q.x+q.w/2,q.y+q.h/2-17,q.w,30);hits.push({...q,tap:()=>pickTrick(o)})})}
  const top=T?y+4+Math.min(110,(A.H-y)*.24)+20+104:y+4,rh=Math.min(64,(A.H-top-12)/3);
  done.forEach((D,n)=>{const r={x:10,y:top+n*(rh+6),w:A.W-20,h:rh};tile(r,'good');picture(D.w,r.x+rh*.6,r.y+rh/2,rh*.75);
   const bw=Math.min(70,(r.w-rh*1.4)/3);D.boxes.forEach((b,j)=>{const q={x:r.x+rh*1.3+j*(bw+6),y:r.y+8,w:bw,h:rh-16};g.strokeStyle=dark()?PALE:INK;g.lineWidth=2;g.strokeRect(q.x,q.y,q.w,q.h);say(b,q.x+q.w/2,q.y+q.h/2-11,q.w,20)})})},
 pairs(y){const P=PAIRS[S.p];if(!P){tile({x:10,y:y+4,w:A.W-20,h:A.H-y-16},'good');say('Rhyme: cat, hat. Same last sound: cat, boat.',A.W/2,A.H/2-20,A.W-40,A.narrow?17:20);return}
  const ph=Math.min(150,(A.H-y)*.4),two=cols(2,2,y+4,y+4+ph,ph);[P.a,P.b].forEach((w,i)=>{tile(two[i],'');picture(w,two[i].x+two[i].w/2,two[i].y+ph*.42,ph*.5);say(SOUNDS[w],two[i].x+two[i].w/2,two[i].y+ph-30,two[i].w,A.narrow?17:19)});
  cols(3,1,y+ph+28,A.H-12,66).forEach((r,v)=>{tile(r,S.oops===v?'bad':'');say(KINDS[v],r.x+r.w/2,r.y+r.h/2-11,r.w,A.narrow?17:19);hits.push({...r,tap:()=>judgePair(v)})});
  say(`Pair ${S.p+1} of ${PAIRS.length}`,A.W/2,y+ph+9,200,13,700)},
 spy(y){cols(6,3,y+4,A.H-12,180).forEach((r,i)=>{const w=SPY[i],got=S.found.includes(i);tile(r,got?'good':S.oops===i?'bad':'');picture(w,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.55);
  say(got?`${w} \u2713`:w,r.x+r.w/2,r.y+r.h-28,r.w,A.narrow?17:19);hits.push({...r,tap:()=>spy(i)})})}};
const GOAL={train:()=>S.t>=TRAIN.length,sort:()=>nextCard()<0,trick:()=>S.k>=TRICK.length,pairs:()=>S.p>=PAIRS.length,spy:allG};
const TODO={train:'Say it slowly. Which sound is last?',sort:'Which box? Listen to the last sound.',trick:'Which sound do you hear at the very end?',pairs:'Rhyme, or only the same last sound?',spy:'I spy something that ends with /g/.'};
function paint(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: listen to the end',1);cols(4,4,y+8,A.H-12,120).forEach((r,i)=>{tile(r,'');picture(['dog','cake','boat','fish'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.6)});return}
 const ok=GOAL[k]();DRAW[k](banner(ok?DONE[A.step]:TODO[k],ok));A.fx.draw(g)}
/* ---------- pointer: drag pictures into boxes, or tap ---------- */
function down(p){const h=[...hits].reverse().find(r=>hit(p,r));if(!h)return false;
 if(h.card!=null){held={i:h.card,x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}if(h.tap)h.tap();return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){if(!held)return;const h0=held;held=null;A.redraw();
 if(Math.hypot(p.x-h0.sx,p.y-h0.sy)<=12){S.sel=h0.i;return tell(`Say ${SORT[h0.i][0]} slowly. Now tap a box.`,false)}
 const b=hits.find(r=>r.bin!=null&&hit(p,r));if(b)sortTo(h0.i,b.bin)}
/* ---------- a button for every action ---------- */
function fillCtl(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='train'&&S.t<TRAIN.length){const T=TRAIN[S.t];b(`Say ${T.w} slowly`,slowly);SHUF[S.t].forEach(j=>b(`Last sound: ${T.s[j]}`,()=>pickSound(j)))}
 if(k==='sort'){const i=S.sel!=null?S.sel:nextCard();if(i>=0)BINS.forEach((s,n)=>b(`Put ${SORT[i][0]} in ends with /${s}/`,()=>sortTo(i,n)))}
 if(k==='trick'&&S.k<TRICK.length)TRICK[S.k].opts.forEach(([t],o)=>b(`Last sound: ${t}`,()=>pickTrick(o)));
 if(k==='pairs'&&S.p<PAIRS.length)KINDS.forEach((t,v)=>b(t,()=>judgePair(v)));
 if(k==='spy')SPY.forEach((w,i)=>{if(!S.found.includes(i))b(`Tap ${w}`,()=>spy(i))})}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(turn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>reply(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:slipNote(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{t:0,slow:0,rolling:false,put:{},sel:null,k:0,solved:[],p:0,found:[],oops:null,msg:null,err:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillCtl();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Say it slowly',p:INTRO[0],task:'Find the last sound in cat, sun and dog',
 show:()=>play(0,[slowly,()=>{},()=>{},()=>pickSound(0),()=>pickSound(2),slowly,()=>{},()=>{},()=>pickSound(2),slowly,()=>{},()=>{},()=>pickSound(2)],350),go:()=>open(0)},
{h:'Sort by the end',p:INTRO[1],predict:{q:'Net starts with /n/. Which box does net go in?',opts:['Ends with /n/','Ends with /t/'],ans:1},task:'Sort all six pictures',
 show:()=>play(1,[()=>sortTo(2,1),()=>sortTo(2,0),()=>sortTo(3,1),()=>sortTo(0,0),()=>sortTo(1,1),()=>sortTo(4,0),()=>sortTo(5,1)],600),go:()=>open(1)},
{h:'Sound, not letter',p:INTRO[2],predict:{q:'Cake ends with the letter e. What sound do you hear at the very end?',opts:['/e/, like in egg','/k/'],ans:1},task:'Find the last sound in cake, bell and fish',
 show:()=>play(2,[()=>pickTrick(1),()=>pickTrick(0),()=>pickTrick(1),()=>pickTrick(0),()=>pickTrick(0)],700),go:()=>open(2)},
{h:'Rhyme or not?',p:INTRO[3],predict:{q:'Cat and boat both end with /t/. Do they rhyme?',opts:['Yes: same last sound means they rhyme','No: they only share the last sound'],ans:1},task:'Sort all four pairs',
 show:()=>play(3,[()=>judgePair(0),()=>judgePair(1),()=>judgePair(0),()=>judgePair(1),()=>judgePair(2)],700),go:()=>open(3)},
{h:'I spy /g/',p:INTRO[4],task:'Find all three things that end with /g/',show:()=>play(4,[()=>spy(1),()=>spy(0),()=>spy(2),()=>spy(4)],650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;fillCtl()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Last sound lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});fillCtl()}}).start()})})();
