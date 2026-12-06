/* Flagship – Context clues: working out a new word (English, ages 8-10; CCSS L.3.4a, L.4.4a, L.5.4a). Five scenes and
   a challenge, all on sentences: tap the words that say what arid means; tap the signal word (is, such as, unlike) that
   shows the kind of clue; read a contrast clue with but, hearing each meaning card read back in place of timid; drag a
   guess into the gap left by scalding and test whether the sentence still makes sense; and sort sentences into strong
   clues and weak clues that need a dictionary. Not flagroot (word parts), flagbatbark (two known meanings) or the
   monitoring and figurative-language labs. Sentences and drawing: ctxclue_art.js. */
(()=>{const Z=CCKIT,{FIND,SIG,OPP,SWAP,CARDS,BINS,QS,TXT,DESC,DONE,INK,PAPER,GOOD,WRONG,LINE,MARK,GOLD,FF,bare,box,lines,chips}=Z;
/* the slip behind each wrong challenge answer */
function slipFor(tag){let m='Read the words round the new word and look for a signal: is, or, but, such as.';
 if(tag==='skip')m='Bats might live in a cave, but the sentence does not say so. The words after or tell you: dark and hard to see in.';
 if(tag==='look')m='How a word looks or sounds can fool you. Use the words round it, then test your guess in the sentence.';
 if(tag==='near')m='Unlike and but point the other way. Leo is the opposite of his tidy sister, so slovenly means messy.';
 if(tag==='wide')m='The examples are all peas, beans and lentils: seeds that grow in pods. A carrot is a vegetable but not a legume.';
 if(tag==='or')m='Or brings the same meaning again in other words. But brings the opposite, so but is the contrast signal.';
 if(tag==='eg')m='Such as brings examples. But brings the opposite, so but is the contrast signal.';
 if(tag==='nocheck')m='Test it: The tiny whale was longer than a bus. That makes no sense, so tiny is wrong. Enormous means very big.';
 if(tag==='weak')m='The sentence only shows that anxious is a feeling. That is a weak clue, so look it up: anxious means worried.';
 if(tag==='one')m='One sentence gives part of a meaning. Meet the word again in other sentences and the meaning fills in.';
 if(tag==='waste')m='Clues still help: each sentence adds a bit more of the meaning. Keep using them, and check in a dictionary when it matters.';
 return m}
VIS.reg('flagctxclue',c=>{
let A,pad,chal,qn=-1,run=0,grab=null;const S={};
const MODE=['find','sig','opp','swap','sort','quiz'];
const inR=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report what happened: spoken, on the canvas label, and on screen */
function note(msg,bad){S.msg=msg;S.bad=!!bad;A.sound[bad?'miss':'pop']();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* scene 1: which words say what arid means? */
function tapFind(k){if(S.got.length>=FIND.want.length)return;S.last=k;
 if(FIND.want.includes(k)){if(!S.got.includes(k))S.got.push(k);S.lastBad=false;const left=FIND.want.filter(w=>!S.got.includes(w));
  return note(left.length?`Yes: ${k} is part of the meaning. One more word.`:'Yes: very dry. The words after or say what arid means.',false)}
 if(k===FIND.sig){S.sigSeen=true;S.lastBad=false;return note('Or is the signal: the meaning comes straight after it. Now tap those words.',false)}
 S.lastBad=true;note(FIND.note[k]||'Look just after the word or.',true)}
/* scene 2: the signal word in each sentence */
function tapSig(k){const Q=SIG[S.si];if(!Q)return;S.last=k;
 if(Q.sig.includes(k)){S.lastBad=false;S.kinds.push(Q.kind);S.si++;return note(`${Q.kind}. ${Q.how}`,false)}
 S.lastBad=true;note(k===bare(Q.word)?'That is the new word. The signal is a small word near it that shows what kind of clue is coming.':'That word is not a signal. Look for is, such as or unlike.',true)}
/* scene 3: read a meaning card back in place of timid */
function pickOpp(i){const K=OPP.cards[i];if(!K||S.oppOk)return;S.opp=i;if(K.ok){S.oppOk=true;return note(K.say,false)}note(K.say,true)}
/* scene 4: drop a guess into the gap */
function putSwap(i){const K=SWAP.cards[i];if(!K||S.swapOk)return;S.gap=i;if(K.ok){if(!S.tried.length){S.okSeen=true;return note(K.say+' Now test a wrong guess too, to see what happens.',false)}
  S.swapOk=true;return note(K.say,false)}if(!S.tried.includes(i))S.tried.push(i);
 if(S.okSeen){S.gap=SWAP.cards.findIndex(x=>x.ok);S.swapOk=true;return note(K.say+' So very hot is the one that fits.',true)}note(K.say,true)}
/* scene 5: strong clue or weak clue? */
function sortCard(i,b){const K=CARDS[i];if(!K||S.bin[i]!=null)return;S.sel=null;
 if(K.bin!==b){S.flash=i;return note((b===0?'Not strong. ':'Not weak. ')+K.why,true)}S.bin[i]=b;S.flash=null;note((b===0?'Strong clue. ':'Weak clue. ')+K.why,false)}
function pickCard(i){if(S.bin[i]!=null)return;S.sel=i;note('Card picked: '+CARDS[i].t+' Now choose a box.',false)}
/* ---- drawing ---- */
const dk=()=>A.col.dark,ink=()=>dk()?'#f1f5f9':INK,blue=()=>dk()?'#93c5fd':MARK,green=()=>dk()?'#86efac':GOOD,red=()=>dk()?'#fca5a5':WRONG;
function header(text,won){const g=A.ctx,s=A.narrow?15:17;g.font=`800 ${s}${FF}`;const rows=lines(g,text,A.W-36),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=won?(dk()?'#14532d':'#dcfce7'):(dk()?'#1e293b':PAPER);box(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=won?GOOD:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+8;
 if(S.msg){const f=s-2;g.font=`700 ${f}${FF}`;const r=lines(g,S.msg,A.W-28).slice(0,4);g.fillStyle=S.bad?red():green();r.forEach((t,i)=>g.fillText(t,14,y+i*f*1.3));y+=r.length*f*1.3+8}return y}
/* one word chip; look: 'new' (the unknown word), 'ok', 'no', 'sig' or plain */
function chip(R,look){const g=A.ctx,fill={new:dk()?'#1e3a8a':'#dbeafe',ok:dk()?'#14532d':'#dcfce7',no:dk()?'#450a0a':'#fee2e2',sig:dk()?'#78350f':'#fef3c7'}[look]||(dk()?'#0f172a':PAPER);
 g.fillStyle=fill;box(g,R.x,R.y,R.w,R.h,8);g.fill();g.strokeStyle={new:blue(),ok:GOOD,no:WRONG,sig:GOLD}[look]||(dk()?'#334155':'#cbd5e1');g.lineWidth=look?2.5:1;g.stroke();
 g.fillStyle=look==='new'?blue():ink();g.textAlign='center';g.textBaseline='middle';g.fillText(R.t,R.x+R.w/2,R.y+R.h/2+1)}
function sentence(text,y,look){const size=A.narrow?17:21,W=A.W-32,R=chips(A.ctx,text,16,y,W,size);
 const last=R[R.length-1],used=last.y+last.h-y;R.forEach(r=>chip(r,look(r)));return{R,bottom:y+used}}
/* a row of cards along the bottom */
function cardRow(list,look,y){const g=A.ctx,n=list.length,gap=8,w=(A.W-16-gap*(n-1))/n,h=A.narrow?58:48;y=y||A.H-h-10;
 return list.map((t,i)=>{const R={i,x:8+i*(w+gap),y,w,h};const st=look(i);g.fillStyle=st==='ok'?(dk()?'#14532d':'#dcfce7'):st==='no'?(dk()?'#450a0a':'#fee2e2'):(dk()?'#1e293b':PAPER);box(g,R.x,R.y,w,h,10);g.fill();
  g.strokeStyle=st==='ok'?GOOD:st==='no'?WRONG:st==='sel'?blue():LINE;g.lineWidth=st?3:1.5;g.stroke();g.font=`800 ${A.narrow?14:16}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='middle';
  const r=lines(g,t,w-12);r.forEach((s,j)=>g.fillText(s,R.x+w/2,R.y+h/2+(j-(r.length-1)/2)*17));return R})}
function drawFind(y){S.words=sentence(FIND.text,y+6,r=>r.k===FIND.word?'new':S.got.includes(r.k)?'ok':r.k===FIND.sig&&S.sigSeen?'sig':r.k===S.last&&S.lastBad?'no':'').R}
function drawSig(y){const g=A.ctx;const Q=SIG[S.si];g.font=`700 ${A.narrow?13:15}${FF}`;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';
 g.fillText(Q?`Sentence ${S.si+1} of 3`:'All three found',16,y);let yy=y+24;
 if(Q)S.words=sentence(Q.text,yy,r=>r.k===bare(Q.word)?'new':r.k===S.last&&S.lastBad?'no':'').R,yy=S.words[S.words.length-1].y+60;else S.words=[];
 S.kinds.forEach((k,i)=>{g.font=`800 ${A.narrow?14:16}${FF}`;const t='\u2713 '+k+': '+SIG[i].sig.join(' '),w=g.measureText(t).width+20;g.fillStyle=dk()?'#14532d':'#dcfce7';box(g,16,yy,w,30,10);g.fill();g.fillStyle=ink();g.fillText(t,26,yy+7);yy+=38})}
function drawOpp(y){const K=OPP.cards[S.opp];const text=OPP.text;S.words=sentence(text,y+6,r=>r.k===OPP.word?(S.oppOk?'ok':'new'):r.k==='but'&&S.opp!=null?'sig':'').R;
 S.cards=cardRow(OPP.cards.map(k=>k.t),i=>i===S.opp?(OPP.cards[i].ok?'ok':'no'):'');if(grab&&grab.m==='opp')ghost(OPP.cards[grab.i].t)}
function drawSwap(y){const word=S.gap!=null?SWAP.cards[S.gap].t:'_______';const text=SWAP.before+' '+word.replace(/ /g,'\u00a0')+', '+SWAP.after;
 S.words=sentence(text,y+6,r=>r.i===3?(S.gap==null?'new':SWAP.cards[S.gap].ok?'ok':'no'):'').R;S.slot=S.words[3];
 const g=A.ctx;g.font=`700 ${A.narrow?13:14}${FF}`;g.fillStyle=dk()?'#cbd5e1':'#334155';g.textAlign='left';g.textBaseline='top';g.fillText('The new word was: scalding',16,S.words[S.words.length-1].y+S.words[0].h+12);
 S.cards=cardRow(SWAP.cards.map(k=>k.t),i=>i===S.gap?(SWAP.cards[i].ok?'ok':'no'):S.tried.includes(i)?'no':'');if(grab&&grab.m==='swap')ghost(SWAP.cards[grab.i].t)}
function drawSort(y){const g=A.ctx,left=CARDS.map((k,i)=>i).filter(i=>S.bin[i]==null),bh=A.narrow?118:104,by=A.H-bh-10,bw=(A.W-24)/2;
 S.bins=BINS.map((t,b)=>{const R={b,x:8+b*(bw+8),y:by,w:bw,h:bh};g.fillStyle=dk()?'#0f172a':'#f8fafc';box(g,R.x,R.y,bw,bh,12);g.fill();g.strokeStyle=b?GOLD:GOOD;g.lineWidth=2;g.stroke();
  g.font=`800 ${A.narrow?13:15}${FF}`;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';lines(g,t,bw-16).forEach((s,j)=>g.fillText(s,R.x+8,R.y+8+j*17));
  const inside=CARDS.map((k,i)=>i).filter(i=>S.bin[i]===b);g.font=`600 ${A.narrow?11:12}${FF}`;g.fillStyle=dk()?'#cbd5e1':'#334155';
  inside.forEach((i,j)=>{const w=CARDS[i].t.split(' ').slice(0,4).join(' ')+'\u2026';g.fillText('\u2713 '+w,R.x+8,R.y+(A.narrow?50:44)+j*16)});return R});
 const room=by-y-8,ch=M.min(A.narrow?54:44,(room-6*(left.length-1))/M.max(1,left.length));let yy=y;
 S.cards=left.map(i=>{const R={i,x:12,y:yy,w:A.W-24,h:ch};const sel=S.sel===i,bad=S.flash===i;g.fillStyle=bad?(dk()?'#450a0a':'#fee2e2'):(dk()?'#1e293b':PAPER);box(g,R.x,R.y,R.w,R.h,10);g.fill();
  g.strokeStyle=bad?WRONG:sel?blue():LINE;g.lineWidth=sel||bad?3:1.3;g.stroke();g.font=`700 ${A.narrow?13:15}${FF}`;g.fillStyle=ink();g.textAlign='left';g.textBaseline='middle';
  const r=lines(g,CARDS[i].t,R.w-20).slice(0,2);r.forEach((s,j)=>g.fillText(s,R.x+10,R.y+R.h/2+(j-(r.length-1)/2)*16));yy+=ch+6;return R});
 if(grab&&grab.m==='sort')ghost(CARDS[grab.i].t.split(' ').slice(0,3).join(' ')+'\u2026')}
const M=Math;
function ghost(t){if(!grab||!grab.p)return;const g=A.ctx;g.font=`800 ${A.narrow?14:16}${FF}`;const w=M.min(A.W*.7,g.measureText(t).width+24),h=40;g.globalAlpha=.9;g.fillStyle=dk()?'#1e3a8a':'#dbeafe';
 box(g,grab.p.x-w/2,grab.p.y-h/2,w,h,10);g.fill();g.strokeStyle=blue();g.lineWidth=2;g.stroke();g.globalAlpha=1;g.fillStyle=ink();g.textAlign='center';g.textBaseline='middle';g.fillText(t,grab.p.x,grab.p.y,w-12)}
const SIGW=['or','but','unlike','such','means'];
const GOAL={find:()=>S.got.length>=FIND.want.length,sig:()=>S.si>=SIG.length,opp:()=>!!S.oppOk,swap:()=>!!S.swapOk&&S.tried.length>0,sort:()=>CARDS.every((k,i)=>S.bin[i]===k.bin)};
const ASK={find:()=>'Tap the words that tell you what arid means',sig:()=>'Tap the signal word that shows the kind of clue',opp:()=>'What does timid mean? Tap or drag a card onto timid',
 swap:()=>S.okSeen&&!S.tried.length?'Now drag in a wrong guess and read the sentence again':'Drag a guess into the gap and read the sentence again',sort:()=>`Strong clue or weak clue? (${Object.keys(S.bin).length} of 4 sorted)`};
function paint(){const g=A.ctx;g.fillStyle=dk()?'#0b1220':'#fcfcfd';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];S.words=[];S.cards=[];S.bins=[];S.slot=null;
 if(m==='quiz'){const y=header('Challenge: look for or, but, unlike, such as',1);if(S.q){S.words=sentence(S.q,y+4,r=>SIGW.includes(r.k)?'sig':'').R;S.words=[]}return}const won=GOAL[m]();const y=header(won?DONE[A.step]:ASK[m](),won);
 ({find:drawFind,sig:drawSig,opp:drawOpp,swap:drawSwap,sort:drawSort})[m](y);A.fx.draw(g)}
/* ---- pointer: tap a word, drag or tap a card, drop on a box ---- */
function press(p){const m=MODE[A.step];const w=(S.words||[]).find(r=>inR(p,r)),k=(S.cards||[]).find(r=>inR(p,r)),b=(S.bins||[]).find(r=>inR(p,r));
 if(m==='find'&&w){tapFind(w.k);return false}if(m==='sig'&&w){tapSig(w.k);return false}
 if((m==='opp'||m==='swap'||m==='sort')&&k){grab={m,i:k.i,p,start:p};return true}
 if(m==='sort'&&b&&S.sel!=null){sortCard(S.sel,b.b);return false}return false}
function drag(p){if(!grab)return;grab.p=p;A.redraw()}
function release(p){if(!grab)return;const G=grab;grab=null;const moved=M.hypot(p.x-G.start.x,p.y-G.start.y)>12;
 if(G.m==='opp'){const tgt=(S.words||[]).find(r=>r.k===OPP.word);if(!moved||inR(p,tgt))pickOpp(G.i);else A.redraw();return}
 if(G.m==='swap'){if(!moved||inR(p,S.slot))putSwap(G.i);else A.redraw();return}
 if(G.m==='sort'){const b=(S.bins||[]).find(r=>inR(p,r));if(moved&&b)sortCard(G.i,b.b);else if(!moved)pickCard(G.i);else A.redraw()}}
/* ---- a button for every tap and drag ---- */
function buttons(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],btn=(t,f,lab)=>{const e=c.el('button',{type:'button',class:'lbtn'},pad,t);if(lab)e.setAttribute('aria-label',lab);e.onclick=f};
 if(m==='find')FIND.text.split(' ').forEach(t=>btn(bare(t),()=>tapFind(bare(t)),'Tap the word '+bare(t)));
 if(m==='sig'){const Q=SIG[S.si];if(Q)Q.text.split(' ').forEach(t=>btn(bare(t),()=>tapSig(bare(t)),'Tap the word '+bare(t)))}
 if(m==='opp')OPP.cards.forEach((k,i)=>btn('Timid means: '+k.t,()=>pickOpp(i)));
 if(m==='swap')SWAP.cards.forEach((k,i)=>btn('Put in: '+k.t,()=>putSwap(i)));
 if(m==='sort'){CARDS.forEach((k,i)=>{if(S.bin[i]==null)btn((S.sel===i?'\u2713 ':'')+'Pick: '+k.t,()=>pickCard(i))});if(S.sel!=null)BINS.forEach((t,b)=>btn('Into: '+t,()=>sortCard(S.sel,b)))}}
/* ---- challenge ---- */
function ask(){qn++;const Q=QS[qn%QS.length];S.q=Q.q;S.msg=null;const opts=[[Q.a,'ok'],...Q.o],k=(qn*2+1)%3,order=opts.slice(k).concat(opts.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m);S.msg=m;S.bad=!ok;A.redraw()}
/* ---- steps ---- */
function reset(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{got:[],sigSeen:false,last:null,lastBad:false,si:0,kinds:[],opp:null,oppOk:false,gap:null,tried:[],okSeen:false,swapOk:false,bin:{},sel:null,flash:null,msg:null,bad:false,test:()=>{}})}
function open(i){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);const k=MODE[i];S.test=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const r=run;acts.forEach((f,j)=>setTimeout(()=>{if(r===run)f()},(j+1)*gap))}
const STEPS=[
{h:'Clues round a new word',p:TXT[0],predict:{q:'You meet a new word, arid. Where is the best clue to what it means?',opts:['In how the word looks','In the words around it'],ans:1},task:'Tap the words that say what arid means',
 show:()=>play(0,[()=>tapFind('desert'),()=>tapFind('or'),()=>tapFind('very'),()=>tapFind('dry')],700),go:()=>open(0)},
{h:'Signal words',p:TXT[1],task:'Find the signal word in all three sentences',show:()=>play(1,[()=>tapSig('glacier'),()=>tapSig('is'),()=>tapSig('such'),()=>tapSig('unlike')],700),go:()=>open(1)},
{h:'A clue that points the other way',p:TXT[2],predict:{q:'Mia was timid, but her brother was bold and loud. Does timid mean bold?',opts:['Yes: timid sits close to bold','No: but means the opposite is coming'],ans:1},task:'Find the meaning of timid',
 show:()=>play(2,[()=>pickOpp(1),()=>pickOpp(2),()=>pickOpp(0)],900),go:()=>open(2)},
{h:'Test your guess',p:TXT[3],task:'Find the guess that fits, and test a wrong one too',show:()=>play(3,[()=>putSwap(1),()=>putSwap(2),()=>putSwap(0)],900),go:()=>open(3)},
{h:'Strong clue or weak clue?',p:TXT[4],predict:{q:'Sam saw a gibbon at the zoo. Can you work out what a gibbon is?',opts:['Yes: the sentence tells you','No: it only says where it was'],ans:1},task:'Sort all four sentences',
 show:()=>play(4,[()=>sortCard(0,0),()=>sortCard(0,1),()=>sortCard(1,0),()=>sortCard(2,1),()=>sortCard(3,0)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.3,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Context clues lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:drag,up:release});buttons()}}).start()})})();
