/* Flagship – Words with two meanings: bat, bark and duck (English, ages 4-5). Five scenes and a challenge:
   match the two pictures that share a word; sort bat sentences to the right bat by their clue words; tap the clue word in
   a sentence; spot a silly picture and swap it for the other meaning; finish a sentence so it means a picture.
   Not flagmeaning or the homophones lab (see and sea): here one spelling and one sound name two things. Data: batbark_art.js. */
(()=>{const K=BBKIT,{PIX,PAIRS,BATS,LINES,CLUES,FITS,MAKES,ASKS,INTRO,ALT,DONE,DARKINK,LITEINK,YES,NO,LINE,HOLD,FF}=K;
/* why a challenge answer is wrong */
function whySlip(tag){let m='Look at the other words in the sentence, then pick the meaning that fits them.';
 if(tag==='one')m='One word can name two things: a bat can fly, and a bat can hit a ball.';
 if(tag==='word')m='The word itself is the same both times. Look at the other words, like flies or tree.';
 if(tag==='small')m='Little words like the and a are in every sentence. Look for a word that tells you more, like cave or ball.';
 if(tag==='stuck')m='That picture does not fit the other words. Try the other meaning.';
 return m}
VIS.reg('flagbatbark',c=>{c.fig.classList.add('young');
let A,row,qa,round=-1,gen=0,grab=null,spots=[];const W={};
const KIND=['pairs','sort','clue','fit','make','quiz'];
const inside=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* every outcome is spoken, set as the canvas label and then checked against the step goal */
function speak(text,wrong){W.line=text;W.wrong=!!wrong;c.say(text);A.cv.setAttribute('aria-label',text);makeButtons();A.redraw();W.tick()}
/* scene 1: tap a tile, then the tile with the same word */
function pickTile(i){if(W.paired[i])return;const k=PAIRS[i];
 if(W.first==null){W.first=i;A.sound.tick();return speak(`That is ${PIX[k].m}. Find the other ${PIX[k].w}.`,false)}
 if(W.first===i){W.first=null;return speak('Pick a different picture.',false)}
 const j=W.first,kj=PAIRS[j];W.first=null;
 if(PIX[kj].w!==PIX[k].w){W.bad=i;A.sound.miss();return speak(`${PIX[kj].m[0].toUpperCase()+PIX[kj].m.slice(1)} and ${PIX[k].m} are different words. Find the other ${PIX[kj].w}.`,true)}
 W.paired[i]=W.paired[j]=1;W.bad=null;A.sound.pop();speak(`Both are called ${PIX[k].w}: ${PIX[kj].m} and ${PIX[k].m}.`,false)}
const pairsLeft=()=>PAIRS.filter((_,i)=>!W.paired[i]).length;
/* scene 2: sentence n goes to bat b */
const nextLine=()=>LINES.findIndex((_,n)=>W.sorted[n]==null);
function sendLine(n,b){if(n<0||W.sorted[n]!=null)return;const S=LINES[n];
 if(b!==S.to){W.bad=b;A.sound.miss();return speak(`Look at the clue: \u201c${S.clue}\u201d. Does ${PIX[BATS[b]].m} do that?`,true)}
 W.sorted[n]=b;W.bad=null;A.sound.pop();speak(`\u201c${S.clue}\u201d tells you: ${PIX[BATS[b]].m}.`,false)}
/* scene 3: tap word w of sentence W.cl */
function tapWord(w){const C=CLUES[W.cl];if(!C)return;const word=C.w[w].replace(/[.!]/g,'');
 if(!C.good.includes(w)){W.bad=w;A.sound.miss();return speak(w===C.w.findIndex(x=>/bark|duck/i.test(x))?`\u201c${word}\u201d is the word with two meanings. Find a word that tells you which one.`:`\u201c${word}\u201d does not tell you which meaning. Try another word.`,true)}
 W.found.push(W.cl);W.cl++;W.bad=null;A.sound.pop();speak(`Yes: \u201c${word}\u201d is a clue. It means ${PIX[C.pic].m}.`,false)}
/* scene 4: say the picture fits (keep) or is silly (swap) */
function judgeFit(n,swap){const F=FITS[n];if(W.fixed[n]!=null)return;
 if(!!swap===!!F.ok){W.bad=n;A.sound.miss();return speak(F.ok?`It fits: \u201c${F.t}\u201d goes with ${PIX[F.pic].m}. Keep it.`:`Look again: does ${PIX[F.pic].m} fit \u201c${F.t}\u201d? It is silly.`,true)}
 W.fixed[n]=swap?F.fix:F.pic;W.bad=null;A.sound.pop();speak(swap?`Silly! Swapped for ${PIX[F.fix].m}.`:'That one makes sense.',false)}
const fitsDone=()=>FITS.every((_,n)=>W.fixed[n]!=null);
/* scene 5: pick ending e for sentence W.mk */
function endWith(e){const M=MAKES[W.mk];if(!M)return;const [txt,ok]=M.opts[e];
 if(!ok){W.bad=e;A.sound.miss();return speak(`\u201c${M.start} ${txt}\u201d makes you think of the other meaning. Look at the picture.`,true)}
 W.made.push(`${M.start} ${txt}`);W.mk++;W.bad=null;A.sound.pop();speak(`\u201c${M.start} ${txt}\u201d: now it means ${PIX[M.pic].m}.`,false)}
/* ---------- drawing ---------- */
function header(t,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,f=`800 ${fs}${FF}`,rs=K.fit(g,t,A.W-40,f),hh=rs.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');K.path(g,10,8,A.W-20,hh,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?YES:LINE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?LITEINK:DARKINK;rs.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=hh+16;
 if(W.line&&!won){const f2=`700 ${fs-1}${FF}`,r2=K.fit(g,W.line,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=W.wrong?(dk?'#fca5a5':NO):(dk?'#86efac':YES);r2.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r2.length*(fs+3)+6}
 return y}
function layout(n,cols,y0,y1,cap){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(cap||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
function panel(b,how){const g=A.ctx,dk=A.col.dark;g.fillStyle={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',sel:dk?'#172554':'#dbeafe'}[how]||(dk?'#1e293b':'#f8fafc');
 K.path(g,b.x,b.y,b.w,b.h,14);g.fill();g.strokeStyle={bad:NO,good:YES,sel:HOLD}[how]||LINE;g.lineWidth=how?3:1.5;g.stroke()}
function text(t,x,y,w,size,bold,left){const g=A.ctx,fs=size||(A.narrow?14:16);g.font=`${bold?800:700} ${fs}${FF}`;g.fillStyle=A.col.dark?LITEINK:DARKINK;g.textAlign=left?'left':'center';g.textBaseline='top';
 K.fit(g,t,w-10,g.font).slice(0,3).forEach((s,i)=>g.fillText(s,x,y+i*(fs+4)))}
const show=(k,b,at,sc)=>K.pic(A.ctx,k,b.x+b.w/2,b.y+b.h*(at||.42),Math.min(b.w,b.h)*(sc||.62),A.col.dark);
const DRAW={
 pairs(y){layout(6,A.narrow?2:3,y+4,A.H-12,170).forEach((b,i)=>{const k=PAIRS[i];panel(b,W.paired[i]?'good':W.first===i?'sel':W.bad===i?'bad':'');show(k,b,.4);
  if(W.paired[i])text(PIX[k].w,b.x+b.w/2,b.y+b.h-30,b.w,A.narrow?16:18,1);spots.push({...b,tap:()=>pickTile(i)})})},
 sort(y){const bs=layout(2,2,y+4,y+(A.narrow?170:180),180),n=nextLine();
  bs.forEach((b,i)=>{panel(b,grab&&inside(grab,b)?'sel':W.bad===i?'bad':'');show(BATS[i],b,.36,.5);text(PIX[BATS[i]].m,b.x+b.w/2,b.y+b.h*.66,b.w,A.narrow?13:15,1);
   const got=W.sorted.filter(v=>v===i).length;if(got)text(`${got} \u2713`,b.x+b.w-24,b.y+8,40,15,1);spots.push({...b,drop:i})});
  if(n<0)return;const top=bs[0].y+bs[0].h+14,home={x:20,y:top,w:A.W-40,h:Math.min(86,A.H-top-10)},at=grab?{...home,x:grab.x-home.w/2,y:grab.y-home.h/2}:home;
  panel(at,'sel');text(LINES[n].t,at.x+at.w/2,at.y+at.h/2-12,at.w,A.narrow?17:19,1);if(!grab)spots.push({...home,lift:1})},
 clue(y){const C=CLUES[Math.min(W.cl,CLUES.length-1)],g=A.ctx;if(W.cl>=CLUES.length){layout(3,3,y+8,A.H-12,170).forEach((b,i)=>{panel(b,'good');show(CLUES[i].pic,b,.45)});return}
  g.font=`800 ${A.narrow?18:22}${FF}`;let x=14,yy=y+10;const hgt=A.narrow?52:58;
  C.w.forEach((w,i)=>{const bw=Math.max(56,g.measureText(w).width+24);if(x+bw>A.W-10){x=14;yy+=hgt+10}const b={x,y:yy,w:bw,h:hgt};panel(b,W.bad===i?'bad':'');
   text(w,b.x+b.w/2,b.y+hgt/2-11,b.w+20,A.narrow?18:22,1);spots.push({...b,tap:()=>tapWord(i)});x+=bw+8});
  text(`Sentence ${W.cl+1} of ${CLUES.length}`,A.W/2,yy+hgt+16,A.W,14)},
 fit(y){layout(4,A.narrow?1:2,y+4,A.H-12,A.narrow?120:170).forEach((b,n)=>{const F=FITS[n],k=W.fixed[n]||F.pic;panel(b,W.fixed[n]!=null?'good':W.bad===n?'bad':'');
  const sq={x:b.x,y:b.y,w:Math.min(b.h,b.w*.36),h:b.h};show(k,sq,.5,.7);text(F.t,b.x+sq.w+8,b.y+14,b.w-sq.w-16,A.narrow?15:17,1,1);
  if(W.fixed[n]==null){const k2={x:b.x+sq.w+8,y:b.y+b.h-46,w:(b.w-sq.w-26)/2,h:38},s2={...k2,x:k2.x+k2.w+10};panel(k2,'');text('Fits',k2.x+k2.w/2,k2.y+10,k2.w,15,1);panel(s2,'');text('Silly: swap',s2.x+s2.w/2,s2.y+10,s2.w,15,1);
   spots.push({...k2,tap:()=>judgeFit(n,0)},{...s2,tap:()=>judgeFit(n,1)})}})},
 make(y){if(W.mk>=MAKES.length){layout(3,1,y+4,A.H-12,90).forEach((b,i)=>{panel(b,'good');const sq={x:b.x,y:b.y,w:b.h,h:b.h};show(MAKES[i].pic,sq,.5,.7);text(W.made[i],b.x+b.h+10,b.y+b.h/2-10,b.w-b.h-20,A.narrow?15:17,1,1)});return}
  const M=MAKES[W.mk],pb={x:A.W/2-80,y:y+4,w:160,h:130};panel(pb,'');show(M.pic,pb,.5,.75);text(`${M.start} ...`,A.W/2,pb.y+pb.h+10,A.W,A.narrow?18:20,1);
  layout(2,A.narrow?1:2,pb.y+pb.h+44,A.H-12,80).forEach((b,e)=>{panel(b,W.bad===e?'bad':'');text(M.opts[e][0],b.x+b.w/2,b.y+b.h/2-10,b.w,A.narrow?16:18,1);spots.push({...b,tap:()=>endWith(e)})})}};
const GOAL={pairs:()=>pairsLeft()===0,sort:()=>nextLine()<0,clue:()=>W.cl>=CLUES.length,fit:fitsDone,make:()=>W.mk>=MAKES.length};
const TODO={pairs:'Tap two pictures with the same word.',sort:'Which bat? Drag the sentence.',clue:'Tap a clue word.',fit:'Fits, or silly?',make:'Pick the ending that fits the picture.'};
function render(){const g=A.ctx,dk=A.col.dark,k=KIND[A.step];spots=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: which meaning?',1);layout(4,4,y+8,A.H-12,140).forEach((b,i)=>{panel(b,'');show(['batfly','batwood','duckbird','duckdown'][i],b,.5)});return}
 const ok=GOAL[k]();DRAW[k](header(ok?DONE[A.step]:TODO[k],ok));A.fx.draw(g)}
/* ---------- pointer ---------- */
function onDown(p){const s=[...spots].reverse().find(b=>inside(p,b));if(!s)return false;
 if(s.lift){grab={x:p.x,y:p.y,ox:p.x,oy:p.y};A.redraw();return true}if(s.tap)s.tap();return false}
function onMove(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function onUp(p){if(!grab)return;const g0=grab;grab=null;A.redraw();if(Math.hypot(p.x-g0.ox,p.y-g0.oy)<=12)return;const t=spots.find(b=>b.drop!=null&&inside(p,b));if(t)sendLine(nextLine(),t.drop)}
/* ---------- buttons for every action ---------- */
function makeButtons(){if(!row)return;row.innerHTML='';const k=KIND[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(k==='pairs')PAIRS.forEach((p,i)=>{if(!W.paired[i])btn(`Pick: ${PIX[p].m}`,()=>pickTile(i))});
 if(k==='sort'){const n=nextLine();if(n>=0)BATS.forEach((b,i)=>btn(`\u201c${LINES[n].t}\u201d \u2192 ${PIX[b].m}`,()=>sendLine(n,i)))}
 if(k==='clue'&&W.cl<CLUES.length)CLUES[W.cl].w.forEach((w,i)=>btn(w,()=>tapWord(i)));
 if(k==='fit')FITS.forEach((F,n)=>{if(W.fixed[n]==null){btn(`Fits: ${F.t}`,()=>judgeFit(n,0));btn(`Silly, swap: ${F.t}`,()=>judgeFit(n,1))}});
 if(k==='make'&&W.mk<MAKES.length)MAKES[W.mk].opts.forEach(([t],e)=>btn(`${MAKES[W.mk].start} ${t}`,()=>endWith(e)))}
/* ---------- challenge ---------- */
function pose(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(round+1)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 qa.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},qa.querySelector('.fl-pick'),v).onclick=()=>answer(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(t,a){qa.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=qa.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const say=good?`Yes: ${a}.`:whySlip(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(say)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in W)delete W[k];Object.assign(W,{paired:{},first:null,sorted:[],cl:0,found:[],fixed:{},mk:0,made:[],bad:null,line:null,wrong:false,tick:()=>{}})}
function begin(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 W.tick=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};makeButtons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'One word, two things',p:INTRO[0],predict:{q:'Can one word name two different things?',opts:['No: one word, one thing','Yes: a bat can fly, or hit a ball'],ans:1},task:'Find all three pairs',
 show:()=>demo(0,[()=>pickTile(0),()=>pickTile(1),()=>pickTile(0),()=>pickTile(3),()=>pickTile(1),()=>pickTile(5),()=>pickTile(2),()=>pickTile(4)],550),go:()=>begin(0)},
{h:'Which bat?',p:INTRO[1],predict:{q:'What tells you which bat it is?',opts:['The word bat','The other words, like flies or ball'],ans:1},task:'Send all four sentences to the right bat',
 show:()=>demo(1,[()=>sendLine(0,1),()=>sendLine(0,0),()=>sendLine(1,1),()=>sendLine(2,0),()=>sendLine(3,1)],650),go:()=>begin(1)},
{h:'Find the clue',p:INTRO[2],task:'Tap a clue word in all three sentences',show:()=>demo(2,[()=>tapWord(0),()=>tapWord(1),()=>tapWord(1),()=>tapWord(2)],700),go:()=>begin(2)},
{h:'Silly or not?',p:INTRO[3],predict:{q:'Sam hears \u201cThe duck swims on the pond\u201d and pictures a child bending down. What should Sam do?',opts:['Keep that picture','Stop: it is silly, try the other duck'],ans:1},task:'Check all four pictures',
 show:()=>demo(3,[()=>judgeFit(0,0),()=>judgeFit(0,1),()=>judgeFit(1,0),()=>judgeFit(2,1),()=>judgeFit(3,0)],700),go:()=>begin(3)},
{h:'Make it mean',p:INTRO[4],task:'Finish all three sentences',show:()=>demo(4,[()=>endWith(1),()=>endWith(0),()=>endWith(1),()=>endWith(1)],700),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>W.tick()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.7,draw:render,onStep:X=>{qa.hidden=X.step!==5;row.hidden=X.step===5;makeButtons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Two meanings lab buttons'},w);qa=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:onDown,move:onMove,up:onUp});makeButtons()}}).start()})})();
