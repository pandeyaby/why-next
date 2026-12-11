/* Flagship – Make it, don't just read it: the generation effect (Learning to Learn, ages 9-10).
   A real mini-experiment, then two skills. Read four word pairs whole; make four more from a first-letter clue by
   tapping letter tiles (two wrong taps and the next letter is given); test yourself on all eight (think, show,
   mark yourself) and see your own read and made scores side by side; tap the key word to hide in three facts; and
   sort study cards into just reading, making with a clue, or no clue. Every canvas action also has a button.
   Data, helpers and sources: makeit_art.js. */
(()=>{const M=MAKEKIT;
VIS.reg('flagmakeit',c=>{
let A,T,row,quiz,turn=-1,epoch=0,lift=null,zones=[];const st={};
const ORDER=['read','make','test','hide','clue','chal'],pairs=[...M.READ,...M.MAKE];
const C=k=>M.PAL[k][A.col.dark?1:0],hit=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* one place for every result: note, live region and canvas label */
function note(t,bad){st.say=t;st.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.done()}
/* read round */
function readPair(i){st.seen[i]=1;note(`Read: ${M.READ[i][0]} and ${M.READ[i][1]} (${M.READ[i][2]}).`)}
/* make round: the letter bank for the current word */
function bank(){const w=M.MAKE[st.mk];if(!w)return[];const tiles=[...w[1].slice(1),M.DECOY[st.mk]];const k=w[1].length%tiles.length;return[...tiles.slice(k),...tiles.slice(0,k)]}
function needed(){const w=M.MAKE[st.mk];return w?w[1][st.typed.length+1]:null}
function freeTile(ch){return bank().findIndex((t,i)=>!st.used[i]&&(ch==null?!M.MAKE[st.mk][1].slice(1).includes(t):t===ch))}
function tapLetter(i){const w=M.MAKE[st.mk];if(!w||st.used[i])return;const t=bank()[i];let m;
 if(t===needed()){st.used[i]=1;st.typed+=t;st.slips=0;return wordCheck(w)}
 st.slips++;if(st.slips>=2){const ch=needed(),j=freeTile(ch);st.used[j]=1;st.typed+=ch;st.slips=0;m=`Here is the next letter: ${ch}. Keep making the rest.`;note(m,true);return wordCheck(w,true)}
 m=`Not ${t}. Think: what is the ${w[2]==='rhyme'?'rhyme for':w[2]==='opposite'?'opposite of':'partner of'} ${w[0]}?`;note(m,true)}
function wordCheck(w,quiet){if(st.typed.length<w[1].length-1){if(!quiet)note(`${w[1][0]}${st.typed} \u2026 keep going.`);return}
 st.mk++;st.typed='';st.used={};note(`You made it: ${w[0]} and ${w[1]}.`)}
/* test round: think, show, mark yourself */
function reveal(){if(st.ti>=8)return;st.open=1;const p=pairs[M.TESTORDER[st.ti]];note(`The answer: ${p[0]} goes with ${p[1]}. Did you have it?`)}
function mark(had){if(st.ti>=8||!st.open)return;const n=M.TESTORDER[st.ti],side=n<4?'read':'made';st.score[side]+=had?1:0;st.ti++;st.open=0;
 note(st.ti>=8?verdict():`${had?'Got it':'Not this time'}. Next word.`)}
function verdict(){const r=st.score.read,m=st.score.made;
 if(m>r)return`You remembered ${m} of 4 made words and ${r} of 4 read words. Your made words won, like in most studies.`;
 if(m===r)return`A tie: ${m} and ${r}. With longer lists and a longer wait, made words win in most studies.`;
 return`Read words won this time, ${r} to ${m}. One small test can go either way; across 86 studies, made words win on average.`}
/* hide the key word */
function hideWord(i){const f=M.FACTS[st.hi];if(!f)return;const w=f[0][i];let m;
 if(i===f[1]){st.hi++;st.miss=null;return note(`Good card: "${f[0].map((x,j)=>j===i?x[0]+' _'.repeat(x.length-1):x).join(' ')}".`)}
 st.miss=i;if(M.LITTLE.has(w.toLowerCase()))m='That is a little word. Hiding it leaves nothing to make. Hide the key word.';else m=f[2];note(m,true)}
/* sort clue cards */
const WHY={'0-1':'Nothing is hidden on this card, so you only read it.','0-2':'The whole word is there. This card is just reading.','1-0':'Part of the word is hidden. You make the rest from the first letter.',
 '1-2':'There is a first-letter clue, so you can make it.','2-1':'No letter to start from. For a new word you can only guess.','2-0':'The word is missing, so this is not reading. With no clue it is too hard.'};
function sortCard(b){if(st.ci>=M.CLUE.length)return;const k=M.CLUE[st.ci][1];let m;
 if(b===k){st.ci++;st.miss=null;return note(`Yes: ${M.KINDS[b].toLowerCase()}.`)}st.miss=b;m=WHY[k+'-'+b];note(m,true)}
/* scenes */
const SCENES={
 read(y){const h=Math.min(78,(A.H-y-12-30)/4);M.READ.forEach((p,i)=>{const r={x:12,y:y+4+i*(h+10),w:A.W-24,h},on=st.seen[i];
   T.box(r,on?C('readbg'):C('tile'),on?C('read'):C('edge'),on?3:2);T.text(`${p[0]}  \u2192  ${p[1]}`,r.x+r.w/2,r.y+r.h*.42,A.narrow?20:24,on?C('read'):null,'center',800);
   T.text(on?'\u2713 read':p[2],r.x+r.w/2,r.y+r.h*.78,13,C('soft'));zones.push({...r,read:i})})},
 make(y){if(st.mk>=4){M.MAKE.forEach((p,i)=>T.text(`${p[0]} \u2192 ${p[1]}`,A.W/2,y+30+i*34,20,C('make'),'center',800));return}
  const w=M.MAKE[st.mk],card={x:12,y:y+4,w:A.W-24,h:A.narrow?120:130};T.box(card,C('makebg'),C('make'),3);
  T.text(`${w[0]}  \u2192`,card.x+card.w/2,card.y+30,A.narrow?20:24,null,'center',800);
  const shown=w[1][0]+st.typed+' _'.repeat(w[1].length-1-st.typed.length);T.text(shown,card.x+card.w/2,card.y+70,A.narrow?28:32,C('make'),'center',800);
  T.text(`(${w[2]})  word ${st.mk+1} of 4`,card.x+card.w/2,card.y+card.h-16,13,C('soft'));
  const b=bank(),n=b.length,gap=10,size=Math.min(64,(A.W-24-gap*(n-1))/n),x0=A.W/2-(n*size+(n-1)*gap)/2,ty=card.y+card.h+18;
  b.forEach((t,i)=>{const r={x:x0+i*(size+gap),y:ty,w:size,h:size};T.box(r,st.used[i]?C('sky'):C('tile'),st.used[i]?C('edge'):C('aim'),st.used[i]?1:3);if(!st.used[i]){T.text(t,r.x+r.w/2,r.y+r.h/2,26,C('aim'),'center',800);zones.push({...r,letter:i})}})},
 test(y){const left=st.ti<8;if(left){const p=pairs[M.TESTORDER[st.ti]],card={x:12,y:y+4,w:A.W-24,h:A.narrow?110:120};T.box(card,C('tile'),C('aim'),3);
   T.text(`${p[0]}  \u2192  ${st.open?p[1]:'?'}`,card.x+card.w/2,card.y+card.h*.45,A.narrow?24:28,st.open?C('good'):null,'center',800);T.text(`card ${st.ti+1} of 8`,card.x+card.w/2,card.y+card.h-14,13,C('soft'));
   const by=card.y+card.h+12,bw=(A.W-34)/2;if(!st.open){const r={x:12,y:by,w:A.W-24,h:56};T.box(r,C('aimbg'),C('aim'),3);T.text('Show answer',r.x+r.w/2,r.y+28,19,C('aim'),'center',800);zones.push({...r,show:1})}
   else[[1,'I had it \u2713','good','goodbg'],[0,'I did not \u2717','bad','badbg']].forEach(([v,t,a,b],i)=>{const r={x:12+i*(bw+10),y:by,w:bw,h:56};T.box(r,C(b),C(a),3);T.text(t,r.x+r.w/2,r.y+28,18,C(a),'center',800);zones.push({...r,mark:v})})}
  bars(left?A.H-96:y+10)},
 hide(y){const f=M.FACTS[Math.min(st.hi,2)],done=st.hi>=3,px=A.narrow?20:22,gap=10,hgt=52;let x=12,yy=y+8;
  f[0].forEach((w,i)=>{const wd=T.width(w,px,800)+26;if(x+wd>A.W-12){x=12;yy+=hgt+gap}const r={x,y:yy,w:wd,h:hgt},bad=st.miss===i,key=done&&i===f[1];
   T.box(r,bad?C('badbg'):key?C('goodbg'):C('tile'),bad?C('bad'):key?C('good'):C('aim'),bad||key?4:2.5);T.text(w,r.x+wd/2,r.y+hgt/2,px,bad?C('bad'):null,'center',800);if(!done)zones.push({...r,word:i});x+=wd+gap});
  T.text(done?'\u2713 three good make-it cards':`fact ${st.hi+1} of 3`,A.W/2,yy+hgt+30,14,done?C('good'):C('soft'),'center',800)},
 clue(y){const left=st.ci<M.CLUE.length;let top=y+4;if(left){const w=Math.min(420,A.W-24),h=A.narrow?92:96,r={x:A.W/2-w/2,y:top,w,h};if(lift){r.x=lift.x-w/2;r.y=lift.y-h/2}
   T.box(r,C('tile'),C('aim'),4);T.fit(M.CLUE[st.ci][0],w-24,A.narrow?16:18).slice(0,3).forEach((l,i,a)=>T.text(l,r.x+w/2,r.y+h/2+(i-(a.length-1)/2)*22,A.narrow?16:18));if(!lift)zones.push({...r,grab:1});top+=h+12}
  const n=3,gap=8,bw=(A.W-24-gap*2)/n,bh=Math.min(150,A.H-top-12);M.KINDS.forEach((k,b)=>{const r={x:12+b*(bw+gap),y:top,w:bw,h:bh},bad=st.miss===b,fill=[C('readbg'),C('makebg'),C('badbg')][b],line=[C('read'),C('make'),C('bad')][b];
   T.box(r,bad?C('badbg'):fill,bad?C('bad'):line,bad?4:3);T.fit(k,bw-12,A.narrow?14:16).forEach((l,i,a)=>T.text(l,r.x+bw/2,r.y+bh*.4+(i-(a.length-1)/2)*19,A.narrow?14:16,null,'center',800));
   const got=M.CLUE.slice(0,st.ci).filter(q=>q[1]===b).length;if(got)T.text('\u2713'.repeat(got),r.x+bw/2,r.y+bh-16,15,C('good'));zones.push({...r,bin:b})})}};
function bars(y){const w=A.W-24,lab=A.narrow?86:110,len=w-lab-40;[['Read',st.score.read,'read'],['Made',st.score.made,'make']].forEach(([t,v,k],i)=>{const yy=y+i*38;
 T.text(t,12,yy+14,16,null,'left',800);T.box({x:12+lab,y:yy,w:len,h:28},C('tile'),C('edge'),1.5,8);if(v)T.box({x:12+lab,y:yy,w:len*v/4,h:28},C(k+'bg'),C(k),3,8);T.text(`${v} of 4`,12+lab+len+6,yy+14,15,null,'left',800)})}
const OK={read:()=>M.READ.every((_,i)=>st.seen[i]),make:()=>st.mk>=4,test:()=>st.ti>=8,hide:()=>st.hi>=3,clue:()=>st.ci>=M.CLUE.length};
function paint(){const sc=ORDER[A.step];zones=[];A.ctx.fillStyle=C('sky');A.ctx.fillRect(0,0,A.W,A.H);
 if(sc==='chal'){const y=T.top('Challenge: make it from a clue, then check.',1);T.text('w _ _ e  \u2192  wide',A.W/2,y+(A.H-y)/2,30,C('make'),'center',800);return}
 const won=OK[sc](),msg=won?(sc==='test'?verdict():M.WON[A.step]):M.HEAD[A.step];SCENES[sc](T.top(msg,won,st.say,st.bad));A.fx.draw(A.ctx)}
/* pointer */
function press(p){const z=[...zones].reverse().find(q=>hit(p,q));if(!z)return false;if(z.grab){lift={x:p.x,y:p.y};return true}use(z);return false}
function use(z){if(z.read!=null)readPair(z.read);else if(z.letter!=null)tapLetter(z.letter);else if(z.show)reveal();else if(z.mark!=null)mark(!!z.mark);else if(z.word!=null)hideWord(z.word);else if(z.bin!=null)sortCard(z.bin)}
function slide(p){if(lift){lift.x=p.x;lift.y=p.y;A.redraw()}}
function drop(){if(!lift)return;const at=lift;lift=null;const z=zones.find(q=>q.bin!=null&&hit(at,q));if(z)use(z);else A.redraw()}
/* buttons */
function controls(){if(!row)return;row.innerHTML='';const sc=ORDER[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(sc==='read')M.READ.forEach((p,i)=>btn(`Read ${p[0]} and ${p[1]}`,()=>readPair(i)));
 if(sc==='make'&&!OK.make())bank().forEach((t,i)=>{if(!st.used[i])btn(`Letter ${t}`,()=>tapLetter(i))});
 if(sc==='test'&&!OK.test()){if(!st.open)btn('Show answer',reveal);else{btn('I had it',()=>mark(true));btn('I did not',()=>mark(false))}}
 if(sc==='hide'&&!OK.hide())M.FACTS[st.hi][0].forEach((w,i)=>btn(`Hide ${w}`,()=>hideWord(i)));
 if(sc==='clue'&&!OK.clue())M.KINDS.forEach((k,b)=>btn(`Put in ${k}`,()=>sortCard(b)))}
/* challenge */
function ask(){turn++;const Q=M.QS[turn%M.QS.length],r=turn%3,all=[[Q.a,'ok'],...Q.o],shown=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const pick=quiz.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},pick,t).onclick=()=>respond(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function respond(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:M.slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* steps */
function clear(){epoch++;lift=null;for(const k in st)delete st[k];Object.assign(st,{seen:{},mk:0,typed:'',used:{},slips:0,ti:0,open:0,score:{read:0,made:0},hi:0,ci:0,miss:null,say:null,bad:false,done:()=>{}})}
function enter(i){clear();c.say(M.TELL[i]);A.cv.setAttribute('aria-label',M.TELL[i]);const sc=ORDER[i];
 st.done=()=>{if(A.step===i&&!A.isDone&&OK[sc]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done((sc==='test'?verdict():M.WON[i])+A.reveal(i))};controls();A.redraw()}
function run(i,acts,ms){STEPS[i].go();const e=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e===epoch)f()},(n+1)*ms))}
const spell=()=>tapLetter(freeTile(needed()));
const STEPS=[
{h:'Read round',p:'Here are four word pairs. Read each pair once, then tap it. Later you will be tested.',task:'Read all four pairs',show:()=>run(0,[0,1,2,3].map(i=>()=>readPair(i)),500),go:()=>enter(0)},
{h:'Make round',p:'Now make each partner word yourself. You get the first letter and the rule. Tap the letters.',predict:{q:'In the test, which words will you remember better?',opts:['The ones I read: I saw them spelled right','The ones I make from a clue'],ans:1},
 task:'Make all four words',show:()=>run(1,[()=>tapLetter(freeTile(null)),...Array(13).fill(spell)],300),go:()=>enter(1)},
{h:'Test yourself',p:'Count back from 20 in twos, out loud. Then, for each word, think of its partner before you show the answer. Mark yourself honestly.',task:'Test yourself on all eight',
 show:()=>run(2,M.TESTORDER.flatMap(n=>[reveal,()=>mark(n>=4||n%2===0)]),260),go:()=>enter(2)},
{h:'Hide the key word',p:'To turn notes into make-it cards, hide the word that is the new fact. Tap the word to hide.',predict:{q:'Which word should you hide in "Water freezes at zero degrees Celsius"?',opts:['at','zero'],ans:1},
 task:'Make three good cards',show:()=>run(3,[()=>hideWord(1),()=>hideWord(3),()=>hideWord(3),()=>hideWord(4)],600),go:()=>enter(3)},
{h:'How big a clue?',p:'A make-it card needs a clue that lets you make the word. Sort each card. Drag it to a box, or tap a box.',predict:{q:'Which card helps you learn a new word best?',opts:['The whole word, so I get it right','A first-letter clue'],ans:1},
 task:'Sort all six cards',show:()=>run(4,[()=>sortCard(1),...M.CLUE.map(q=>()=>sortCard(q[1]))],550),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.done()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.45,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;row.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;T=M.tools(A,C);const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Make it lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:press,move:slide,up:drop});controls()}}).start()})})();
