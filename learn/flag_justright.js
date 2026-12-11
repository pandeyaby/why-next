/* Flagship – Too easy, just right, too hard: picking a challenge (Learning to Learn, ages 6-7).
   Five scenes with big tap targets: look at how Mo's three pages of sums went; sort each page into too easy, just
   right or too hard; move Mo up, stay or down a level ladder from how his tries went; open Ruby's three books and pick
   the one with 1 tricky word in 20; and sort goals into easy practice or a just-right challenge. Cards can be dragged
   onto a box as well as tapped. Data and sources: justright_art.js. */
(()=>{const {PAL,FACE,PAGES,BINS,MARK,ROUNDS,MOVE,SAYRES,BOOKS,GOALS,KINDS,HEAD,TELL,WON,QS,slipFor}=JRKIT;
VIS.reg('flagjustright',c=>{c.fig.classList.add('young');
let A,pad,quizBox,qn=-1,run=0,held=null,spots=[];const S={};
const SCENE=['look','sort','ladder','books','goals','chal'];
const col=k=>PAL[k][A.col.dark?1:0],g=()=>A.ctx,inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const SORT_ORDER=[1,0,2];
/* speak one line everywhere it is needed: banner, live region and canvas label; then test the task */
function tell(text,slip){S.msg=text;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* scene 1: look at each page */
function look(i){S.seen[i]=1;S.open=i;const p=PAGES[i],ok=p.tries.filter(t=>t==='ok').length,fix=p.tries.filter(t=>t==='fix').length;
 tell(`${p.name}: ${ok} right first go${fix?`, ${fix} fixed after a hint`:''}${5-ok-fix?`, ${5-ok-fix} still wrong after a hint`:''}. It took ${p.time}.`)}
/* scene 2 and scene 5 share one sorting rule: the card on top goes into a box */
function sortPage(b){if(S.si>=PAGES.length)return;const p=PAGES[SORT_ORDER[S.si]];let m;
 if(b===p.kind){S.si++;S.bad=null;return tell(`Yes! ${p.name} is ${BINS[b].toLowerCase()}.`)}
 S.bad=b;
 if(p.kind===0)m=`Every sum on ${p.name} was right first go, fast. Mo knew them all already, so it is too easy.`;
 else if(p.kind===1)m=b===0?`Mo slipped on 2 sums on ${p.name}, so it is not too easy.`:`Mo fixed his slips on ${p.name} with a hint, so he is not stuck. That is just right.`;
 else m=`On ${p.name} Mo was still wrong after a hint on 4 sums. He is stuck, so it is too hard.`;
 tell(m,true)}
function sortGoal(b){if(S.gi>=GOALS.length)return;const goal=GOALS[S.gi];let m;
 if(b===goal[2]){S.gi++;S.bad=null;return tell(`Yes! "${goal[0]}" needs ${KINDS[b].toLowerCase()}.`)}
 S.bad=b;m=goal[2]===0?`"${goal[0]}" is about getting quick at something you know, so easy practice is the job.`:`"${goal[0]}" is something new, so it needs a just-right challenge with a few slips.`;
 tell(m,true)}
/* scene 3: the ladder */
function climb(move){if(S.ri>=ROUNDS.length)return;const [lv,res]=ROUNDS[S.ri],want=MOVE[res],name=['Down','Stay','Up'][move+1];let m;
 if(move!==want){S.bad=move;
  if(res==='hard')m=move>0?'Mo was stuck even with a hint. A harder level is even more stuck. Go down, or ask for help.':'Staying keeps Mo stuck. He could not fix his slips even with a hint, so go down one.';
  else if(res==='easy')m=move<0?'Every one right first go is too easy. Going down makes it easier still. Go up.':'Mo already knows these, so the same level teaches nothing new. Go up one.';
  else m='Mo slipped but fixed his slips. That is just right, so stay and keep learning here.';
  return tell(m,true)}
 S.bad=null;S.ri++;S.level=lv+move;const next=ROUNDS[S.ri];
 tell(`${name}! Mo is on level ${S.level} now.`+(next?` Next go: ${SAYRES[next[1]]}.`:''))}
/* scene 4: the books */
function openBook(i){S.read[i]=1;S.book=i;const b=BOOKS[i];tell(`${b[0]}: Ruby is stuck on ${b[2]} of 20 words.`)}
function pickBook(){if(S.chose)return;if(!BOOKS.every((_,i)=>S.read[i]))return tell('Open all three books first, so you can compare them.',true);
 const b=BOOKS[S.book];let m;if(b[2]===1){S.chose=1;return tell(`Yes! ${b[0]}: 1 tricky word in 20 is just right. Ruby can work it out.`)}
 m=b[2]===0?`Ruby can read every word in ${b[0]}. Great for fun, but she will not meet a new word.`:`Ruby is stuck on 7 of 20 words in ${b[0]}. Too hard alone: read it with a grown-up.`;tell(m,true)}
/* drawing */
function box(r,fill,line,w,rad){const k=g();A.paint.rrect(r.x,r.y,r.w,r.h,rad||16);k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=w||2;k.stroke()}
function txt(t,x,y,px,colr,al,wt){const k=g();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=colr||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,width,px){const k=g();k.font=`700 ${px}${FACE}`;const out=[];for(const w of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+w).width<=width)out[n-1]+=' '+w;else out.push(w)}return out}
function banner(head,won){const px=A.narrow?17:19,lines=wrap(head,A.W-44,px),h=lines.length*(px+7)+18;
 box({x:10,y:8,w:A.W-20,h},won?col('goodbg'):col('tile'),won?col('good'):col('edge'),won?3:1.5,14);lines.forEach((l,i)=>txt(l,24,18+i*(px+7)+px/2,px,null,'left',800));
 let y=h+14;if(S.msg&&!won){const ls=wrap(S.msg,A.W-40,px-2).slice(0,3);ls.forEach((l,i)=>txt(l,20,y+i*(px+3)+px/2,px-2,S.slip?col('bad'):col('good'),'left',700));y+=ls.length*(px+3)+8}return y}
function grid(n,top,bottom,cols,maxH){const gap=10,rows=Math.ceil(n/cols),w=(A.W-24-gap*(cols-1))/cols,h=Math.min(maxH||170,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:12+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
const tryCol=t=>t==='ok'?col('good'):t==='fix'?col('fix'):col('bad');
/* a page of five sums with a mark beside each */
function sheet(r,p,small){const rows=5,lh=(r.h-34)/rows;txt(p.name,r.x+r.w/2,r.y+16,small?15:17,null,'center',800);
 p.tries.forEach((t,j)=>{const y=r.y+30+j*lh+lh/2;if(!small)txt(p.sums[j],r.x+12,y,Math.min(17,lh*.6),col('soft'),'left',600);
  txt(MARK[t],small?r.x+r.w/2:r.x+r.w-12,y,Math.min(18,lh*.62),tryCol(t),small?'center':'right',800)})}
function bins(names,top,mark){const cols=names.length,list=grid(cols,top,A.H-12,cols,A.narrow?110:120);
 list.forEach((r,b)=>{const bad=S.bad===b;box(r,bad?col('badbg'):col('tile'),bad?col('bad'):col('aim'),bad?3.5:2.5);
  wrap(names[b],r.w-14,A.narrow?16:18).forEach((l,i,a)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(a.length-1)/2)*22,A.narrow?16:18,bad?col('bad'):null,'center',800));
  (mark[b]||[]).forEach((s,i)=>txt(s,r.x+r.w/2,r.y+r.h-12-i*15,13,col('good')));spots.push({...r,bin:b})})}
function lifted(y,w,h,paintIt){const r={x:A.W/2-w/2,y,w,h};if(held){r.x=held.x-w/2;r.y=held.y-h/2}box(r,col('tile'),col('aim'),3.5,16);paintIt(r);if(!held)spots.push({...r,grab:1})}
const DRAW={
 look(y){const list=grid(3,y+4,A.H-12,3,A.H-y-20);list.forEach((r,i)=>{const on=S.seen[i];box(r,on?col('goodbg'):col('tile'),S.open===i?col('aim'):on?col('good'):col('edge'),S.open===i?4:2);
  if(on)sheet(r,PAGES[i],A.narrow);else{txt(PAGES[i].name,r.x+r.w/2,r.y+r.h/2-14,18,null,'center',800);txt('Tap me',r.x+r.w/2,r.y+r.h/2+14,15,col('soft'))}spots.push({...r,page:i})})},
 sort(y){const left=S.si<PAGES.length;if(left)lifted(y,Math.min(260,A.W*.6),A.narrow?150:170,r=>sheet(r,PAGES[SORT_ORDER[S.si]],false));
  const placed=BINS.map((_,b)=>PAGES.filter((p,j)=>SORT_ORDER.indexOf(j)<S.si&&p.kind===b).map(p=>p.name+' \u2713'));bins(BINS,y+(left?(A.narrow?162:182):4),placed)},
 ladder(y){const end=S.ri>=ROUNDS.length,lx=24,lw=Math.min(150,A.W*.34),top=y+6,bot=A.H-100,step=(bot-top)/5;
  for(let lv=5;lv>=1;lv--){const r={x:lx,y:top+(5-lv)*step+3,w:lw,h:step-6},here=lv===(end?S.level:ROUNDS[S.ri][0]);box(r,here?col('goodbg'):col('tile'),here?col('good'):col('edge'),here?3.5:1.5,10);
   txt(`Level ${lv}`+(here?'  Mo':''),r.x+r.w/2,r.y+r.h/2,A.narrow?15:17,here?col('good'):null,'center',here?800:600)}
  const rx=lx+lw+14,rw=A.W-rx-12,card={x:rx,y:top,w:rw,h:bot-top-6};box(card,col('tile'),col('edge'),2,14);
  if(end){wrap(`Mo found his just-right level: ${S.level}.`,rw-20,17).forEach((l,i)=>txt(l,rx+rw/2,top+30+i*24,17,col('good')));}
  else{const res=ROUNDS[S.ri][1],tries=res==='easy'?['ok','ok','ok','ok','ok']:res==='right'?['ok','fix','ok','fix','ok']:['bad','fix','bad','bad','bad'];
   txt('How Mo did:',rx+12,top+20,16,col('soft'),'left',700);const lh=Math.min(30,(card.h-124)/5);
   tries.forEach((t,j)=>txt(MARK[t],rx+rw/2,top+46+j*lh,Math.min(20,lh*.8),tryCol(t)));
   wrap(SAYRES[res],rw-20,15).slice(0,3).forEach((l,i)=>txt(l,rx+rw/2,top+56+5*lh+i*19,15,null))}
  if(end)return;const keys=grid(3,A.H-86,A.H-10,3,74);['Down','Stay','Up'].forEach((n,i)=>{const bad=S.bad===i-1;box(keys[i],bad?col('badbg'):col('aim'),bad?col('bad'):col('aim'),2,18);
   txt(n,keys[i].x+keys[i].w/2,keys[i].y+keys[i].h/2,22,bad?col('bad'):col('sky'),'center',800);spots.push({...keys[i],move:i-1})})},
 books(y){const list=grid(3,y+4,y+(A.narrow?120:130),3,A.narrow?116:126);list.forEach((r,i)=>{const b=BOOKS[i],on=S.book===i,read=S.read[i];
   box(r,read?col('goodbg'):col('tile'),on?col('aim'):read?col('good'):col('edge'),on?4:2);txt(b[1],r.x+r.w/2,r.y+r.h*.34,Math.min(34,r.h*.3));
   wrap(b[0],r.w-12,A.narrow?13:15).slice(0,2).forEach((l,j)=>txt(l,r.x+r.w/2,r.y+r.h*.66+j*17,A.narrow?13:15));spots.push({...r,book:i})});
  const top=y+(A.narrow?132:142);if(S.book==null){txt('Tap a book to open it.',A.W/2,top+30,17,col('soft'));return}
  const b=BOOKS[S.book],cells=grid(20,top,A.H-90,5,30);cells.forEach((r,j)=>{const hard=[3,11,7,15,18,1,9].slice(0,b[2]).includes(j);
   box(r,hard?col('badbg'):col('tile'),hard?col('bad'):col('edge'),hard?3:1,8);txt(hard?'?':'word',r.x+r.w/2,r.y+r.h/2,13,hard?col('bad'):col('soft'),'center',hard?800:500)});
  txt(`${b[2]} of 20 words tricky`,A.W/2,A.H-74,16,b[2]===1?col('good'):null);
  const go={x:A.W/2-110,y:A.H-60,w:220,h:52};box(go,S.chose?col('goodbg'):col('aim'),S.chose?col('good'):col('aim'),2,18);txt(S.chose?'Picked \u2713':'Pick this book',A.W/2,go.y+26,20,S.chose?col('good'):col('sky'),'center',800);if(!S.chose)spots.push({...go,pick:1})},
 goals(y){const left=S.gi<GOALS.length;if(left){const gl=GOALS[S.gi];lifted(y,Math.min(340,A.W*.84),76,r=>{txt(gl[1],r.x+34,r.y+38,30);wrap(gl[0],r.w-80,17).slice(0,2).forEach((l,i,a)=>txt(l,r.x+r.w/2+20,r.y+38+(i-(a.length-1)/2)*21,17))})}
  bins(KINDS,y+(left?90:4),KINDS.map((_,b)=>GOALS.slice(0,S.gi).filter(x=>x[2]===b).map(x=>x[1])))}};
const OVER={look:()=>PAGES.every((_,i)=>S.seen[i]),sort:()=>S.si>=PAGES.length,ladder:()=>S.ri>=ROUNDS.length,books:()=>!!S.chose,goals:()=>S.gi>=GOALS.length};
function draw(){const sc=SCENE[A.step];spots=[];g().fillStyle=col('sky');g().fillRect(0,0,A.W,A.H);
 if(sc==='chal'){const y=banner('Challenge: too easy, just right or too hard?',1);const r={x:A.W/2-70,y:y+20,w:140,h:Math.min(180,A.H-y-40)};box(r,col('tile'),col('good'),3);sheet(r,PAGES[1],true);return}
 const won=OVER[sc]();DRAW[sc](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(g())}
/* pointer: tap a target, or lift the top card and drop it on a box */
function down(p){const r=[...spots].reverse().find(q=>inside(p,q));if(!r)return false;if(r.grab){held={x:p.x,y:p.y};return true}hit(r);return false}
function hit(r){const sc=SCENE[A.step];if(r.page!=null)look(r.page);else if(r.bin!=null)(sc==='sort'?sortPage:sortGoal)(r.bin);else if(r.move!=null)climb(r.move);else if(r.book!=null)openBook(r.book);else if(r.pick)pickBook()}
function move(p){if(held){held.x=p.x;held.y=p.y;A.redraw()}}
function up(){if(!held)return;const at=held;held=null;const r=spots.find(q=>q.bin!=null&&inside(at,q));if(r)hit(r);else A.redraw()}
/* buttons for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const sc=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(sc==='look')PAGES.forEach((p,i)=>b(`Look at ${p.name}`,()=>look(i)));
 if(sc==='sort'&&!OVER.sort())BINS.forEach((n,i)=>b(`Put it in ${n}`,()=>sortPage(i)));
 if(sc==='ladder'&&!OVER.ladder())[['Down',-1],['Stay',0],['Up',1]].forEach(([n,v])=>b(n,()=>climb(v)));
 if(sc==='books'&&!OVER.books()){BOOKS.forEach((x,i)=>b(`Open ${x[0]}`,()=>openBook(i)));b('Pick this book',pickBook)}
 if(sc==='goals'&&!OVER.goals())KINDS.forEach((n,i)=>b(`Put it in ${n}`,()=>sortGoal(i)))}
/* challenge */
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,opts=[[Q.a,'ok'],...Q.o],shown=[...opts.slice(r),...opts.slice(0,r)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>reply(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* steps */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{seen:{},open:null,si:0,gi:0,ri:0,level:2,read:{},book:null,chose:0,bad:null,msg:null,slip:false,check:()=>{}})}
function enter(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const sc=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[sc]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r=run;acts.forEach((f,n)=>setTimeout(()=>{if(r===run)f()},(n+1)*ms))}
const STEPS=[
{h:'How did it go?',p:'Mo did three pages of sums. A tick is right first go. A cross then a tick is a slip he fixed with a hint. A cross is still wrong.',task:'Look at all three pages',show:()=>play(0,[()=>look(0),()=>look(1),()=>look(2)],600),go:()=>enter(0)},
{h:'Sort the pages',p:'Too easy: all right first go. Too hard: stuck, even with a hint. Just right: some slips that you can fix.',predict:{q:'Which page helps Mo learn the most?',opts:['Page A: all right, fast','Page B: some slips, fixed'],ans:1},
 task:'Sort all three pages',show:()=>play(1,[()=>sortPage(0),()=>sortPage(1),()=>sortPage(0),()=>sortPage(2)],650),go:()=>enter(1)},
{h:'Up, stay or down?',p:'After each go, Mo picks his next level. Use how his tries went, not how it felt.',predict:{q:'Mo got 4 wrong, even with a hint. What next?',opts:['Go up: try harder','Go down, or ask for help'],ans:1},
 task:'Choose for all four goes',show:()=>play(2,[()=>climb(1),()=>climb(1),()=>climb(0),()=>climb(1),()=>climb(1),()=>climb(-1)],600),go:()=>enter(2)},
{h:'Just-right books',p:'Ruby wants a book to learn from. On a page of 20 words, how many is she stuck on?',task:'Open all three books, then pick the just-right one',show:()=>play(3,[()=>openBook(0),()=>openBook(2),pickBook,()=>openBook(1),pickBook],650),go:()=>enter(3)},
{h:'Easy has a job too',p:'Easy work is good for getting quick at things you know. New learning needs a just-right challenge.',task:'Sort all four goals',show:()=>play(4,[()=>sortGoal(0),()=>sortGoal(1),()=>sortGoal(1),()=>sortGoal(0),()=>sortGoal(1)],600),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Challenge lab buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
