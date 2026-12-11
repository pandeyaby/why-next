/* Flagship – Riddles and jokes: one word, two meanings (English, English Thinking, ages 8-9).
   Five scenes: tap the trick word in a riddle and see both its meanings; put each meaning of bank and flies where it
   belongs, question or answer, to see the switch; sort jokes into two meanings, sounds alike or just silly; pick the
   answer that turns a question into a riddle (a dog keeps the same meaning of bark, so only a tree works); pick the
   explanation that names both meanings. Every drag or tap has a button twin. Data and sources: riddle_art.js. */
(()=>{const {PAL,FACE,TRICK,FLIP,BINS,SORT,BUILD,WHY,HEAD,TELL,WON,QS,slipFor}=RIDKIT;
VIS.reg('flagriddle',c=>{
let A,keys,qbox,qi=-1,gen=0,drag=null,hot=[];const st={};
const SC=['trick','flip','sort','build','why','chal'];
const pc=k=>PAL[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say a line on the banner, in the live region and on the canvas label, then test the task */
function announce(t,wrong){st.line=t;st.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad();A.redraw();st.test()}
/* scene 1: the trick word */
function tapWord(w){const R=TRICK[st.ti];if(!R||st.trickDone)return;const clean=w.replace(/[?.]/g,'');
 if(clean===R.w){const m=`Yes: ${R.w}. In the question you think of ${R.m[0]}. In the answer it means ${R.m[1]}.`;st.ti++;if(st.ti>=TRICK.length)st.trickDone=1;return announce(m)}
 if(clean===R.same)return announce(`‘${clean}’ means the same thing in the question and the answer. Find the word the answer uses in a new way.`,true);
 announce(`Little words like ‘${clean}’ do not do the trick. Look for a thing that ${R.a.replace('.','').toLowerCase()} has.`,true)}
/* scene 2: question meaning or answer meaning */
function putMeaning(card,slot){const R=FLIP[st.fi];if(!R||st.flipDone)return;st.sel=null;
 if(card===2)return announce(`‘${R.cards[2]}’ is not a meaning of ${R.w} here. Try another card.`,true);
 if(card!==slot)return announce(slot===0?`‘${R.cards[card]}’ is what the answer means. The question makes you think of the other meaning first.`:`‘${R.cards[card]}’ is what you think of in the question. The answer switches to the other meaning.`,true);
 st.fill[slot]=1;if(st.fill[0]&&st.fill[1]){const m=`Yes: the question makes you think ${R.w} means ${R.cards[0]}. The answer, ‘${R.a.replace(/\.$/,'')}’, switches it to ${R.cards[1]}. That switch is the joke.`;st.fi++;st.fill={};if(st.fi>=FLIP.length)st.flipDone=1;return announce(m)}
 announce(slot===0?`Yes: in the question, ${R.w} makes you think of ${R.cards[0]}.`:`Yes: in the answer, ${R.w} means ${R.cards[1]}.`)}
/* scene 3: sort jokes */
function sortTo(bin){const i=st.si,C=SORT[i];if(!C||st.sortDone)return;
 if(bin===C[1]){st.si++;if(st.si>=SORT.length)st.sortDone=1;return announce(['Yes: one word, two meanings: '+C[2]+'.','Yes: two words that sound the same: '+C[2]+'.','Yes: no word changes meaning. It is just silly.'][bin])}
 const m=C[1]===0?(bin===1?`‘${C[2]}’ is one word, spelt the same both times, with two meanings. That is not a sound-alike.`:`It has a trick: ‘${C[2]}’ means one thing in the question and another in the answer.`)
  :C[1]===1?(bin===0?`${C[2].replace(' and ',' and ')} are two different words that sound the same. That is a sound-alike trick.`:`There is a trick: say it aloud. ${C[2]} sound the same.`)
  :'No word changes meaning here. It is funny because it is silly, not because of a word trick.';announce(m,true)}
/* scene 4: build a riddle */
function pickAnswer(k){const R=BUILD[st.bi];if(!R||st.buildDone)return;const [t,tag]=R.opts[k];
 if(tag==='ok'){st.bi++;if(st.bi>=BUILD.length)st.buildDone=1;return announce(`Yes: ‘${R.q} ${t}.’ The answer switches ${R.w} to ${R.m}.`)}
 let m;if(tag==='same')m=`${t} has a ${R.w} in the same way the question means, so nothing switches. No switch, no riddle.`;
 else m=`${t} has no ${R.w} at all. The answer needs the other meaning of ${R.w}.`;announce(m,true)}
/* scene 5: explain the joke */
function explain(k){const R=WHY[st.wi];if(!R||st.whyDone)return;const [t,tag]=R.opts[k];
 if(tag==='ok'){st.wi++;if(st.wi>=WHY.length)st.whyDone=1;return announce(`Yes: ${t}. Naming the trick word and both meanings explains the joke.`)}
 let m;if(tag==='literal')m='That reads the joke as if it were true. The joke works because one word means two things.';
 else if(tag==='miss')m='That misses the trick. Which word in the answer could mean two things?';
 else m='There is a trick here: a room in a house, and the room at the end of mushroom.';announce(m,true)}
/* drawing */
function rr(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}
function word(t,x,y,px,cl,al,wt){const k=K();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=cl||pc('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=K();k.font=`700 ${px}${FACE}`;const o=[];t.split(' ').forEach(s=>{const n=o.length;if(n&&k.measureText(o[n-1]+' '+s).width<=w)o[n-1]+=' '+s;else o.push(s)});return o}
function head(t,won){const px=A.narrow?15:17,ls=lines(t,A.W-40,px),h=ls.length*(px+6)+14;rr({x:8,y:6,w:A.W-16,h},won?pc('goodbg'):pc('tile'),won?pc('good'):pc('edge'),won?3:1.5);
 ls.forEach((l,i)=>word(l,20,14+i*(px+6)+px/2,px,null,'left',800));let y=h+10;if(st.line&&!won){const m=lines(st.line,A.W-36,px-1).slice(0,3);m.forEach((l,i)=>word(l,18,y+i*(px+2)+px/2,px-1,st.wrong?pc('bad'):pc('good'),'left',700));y+=m.length*(px+2)+6}return y}
/* a box with wrapped text; returns its height */
function card(t,x,y,w,fill,line,cl,px,lw){const ls=lines(t,w-20,px),h=Math.max(48,ls.length*(px+6)+18);rr({x,y,w,h},fill,line,lw||2,12);ls.forEach((l,i)=>word(l,x+w/2,y+h/2+(i-(ls.length-1)/2)*(px+6),px,cl,'center',800));return h}
function bubble(label,t,y,fill,line,cl){word(label,16,y+10,14,cl,'left',800);return 22+card(t,8,y+20,A.W-16,fill,line,cl,A.narrow?16:18)}
function stack(list,y,cb,selKey){let yy=y;list.forEach((t,i)=>{if(t==null)return;const px=A.narrow?16:17,sel=st.sel===i&&selKey,dg=drag&&drag.i===i;const x=dg?drag.x-(A.W-16)/2:8,top=dg?drag.y-24:yy;
  const h=card(t,x,top,A.W-16,sel?pc('qbg'):pc('tile'),sel?pc('pick'):pc('edge'),null,px,sel?3:1.5);if(!dg)hot.push({x:8,y:yy,w:A.W-16,h,card:i,act:()=>cb(i)});yy+=h+8});return yy}
const PAINT={
 trick(y){const R=TRICK[Math.min(st.ti,TRICK.length-1)];word('Riddle '+Math.min(st.ti+1,3)+' of 3',A.W/2,y+8,14,pc('soft'),'center',800);
  const ws=R.q.split(' '),px=A.narrow?17:19,gap=8;let x=8,yy=y+26;const k=K();k.font=`800 ${px}${FACE}`;
  ws.forEach(w=>{const bw=Math.max(56,k.measureText(w).width+26);if(x+bw>A.W-8){x=8;yy+=58}const r={x,y:yy,w:bw,h:50};rr(r,pc('qbg'),pc('q'),2,12);word(w,x+bw/2,yy+25,px,pc('q'),'center',800);hot.push({...r,act:()=>tapWord(w)});x+=bw+gap});
  yy+=70;const h=bubble('Answer',R.a,yy,pc('abg'),pc('a'),pc('a'));if(st.trickDone){const T=TRICK[2];card(`${T.w}: ${T.m[0]} / ${T.m[1]}`,8,yy+h+16,A.W-16,pc('goodbg'),pc('good'),pc('good'),15)}},
 flip(y){const R=FLIP[Math.min(st.fi,FLIP.length-1)];let yy=y;yy+=bubble('Riddle',`${R.q} ${R.a}`,yy,pc('tile'),pc('edge'),null)+10;
  [['The question makes you think…','q','qbg'],['The answer means…','a','abg']].forEach(([lab,cl,bg],s)=>{const full=st.fill[s]&&!st.flipDone,t=full?R.cards[s]:st.flipDone?R.cards[s]:'drop a meaning here';
   word(lab,16,yy+10,14,pc(cl),'left',800);const h=card(t,8,yy+20,A.W-16,full||st.flipDone?pc(bg):pc('bg'),pc(cl),full||st.flipDone?pc(cl):pc('soft'),A.narrow?15:16,full?3:2);
   hot.push({x:8,y:yy+20,w:A.W-16,h,slot:s,act:()=>{if(st.sel!=null)putMeaning(st.sel,s)}});yy+=h+28});
  if(!st.flipDone)stack(R.cards.map((t,i)=>st.fill[i]?null:t),yy,i=>{st.sel=i;A.redraw()},1)},
 sort(y){const n=BINS.length,gap=6,w=(A.W-16-gap*(n-1))/n,by=A.H-110;BINS.forEach((b,i)=>{const r={x:8+i*(w+gap),y:by,w,h:100};rr(r,pc('bg'),pc(['q','a','aim'][i]),2.5,14);
   lines(b,w-12,15).forEach((l,j)=>word(l,r.x+w/2,by+40+j*20,15,pc(['q','a','aim'][i]),'center',800));hot.push({...r,slot:i,act:()=>{if(st.sel!=null)sortTo(i)}})});
  word(`Joke ${Math.min(st.si+1,SORT.length)} of ${SORT.length}`,A.W/2,y+8,14,pc('soft'),'center',800);
  if(!st.sortDone)stack([SORT[st.si][0]],y+24,()=>{st.sel=0;A.redraw()},1);else card('All six sorted.',8,y+24,A.W-16,pc('goodbg'),pc('good'),pc('good'),16)},
 build(y){const R=BUILD[Math.min(st.bi,BUILD.length-1)];let yy=y;word('Riddle '+Math.min(st.bi+1,3)+' of 3',A.W/2,yy+8,14,pc('soft'),'center',800);yy+=18;
  yy+=bubble('Question',R.q,yy,pc('qbg'),pc('q'),pc('q'))+12;word('Answer: which one makes it a riddle?',16,yy+10,14,pc('a'),'left',800);
  stack(R.opts.map(o=>o[0]),yy+24,i=>pickAnswer(i),0)},
 why(y){const R=WHY[Math.min(st.wi,WHY.length-1)];let yy=y;yy+=bubble('Joke',R.j,yy,pc('abg'),pc('a'),pc('a'))+12;word('Why is it funny?',16,yy+10,14,pc('ink'),'left',800);
  stack(R.opts.map(o=>o[0]),yy+24,i=>explain(i),0)}};
const DONE={trick:()=>!!st.trickDone,flip:()=>!!st.flipDone,sort:()=>!!st.sortDone,build:()=>!!st.buildDone,why:()=>!!st.whyDone};
function draw(){const s=SC[A.step];hot=[];K().fillStyle=pc('bg');K().fillRect(0,0,A.W,A.H);
 if(s==='chal'){const y=head('Challenge: find the trick, name the kind, build and explain',1);card('Riddle: one word, two meanings. The question sets up one meaning; the answer switches to the other.',8,y+10,A.W-16,pc('qbg'),pc('q'),pc('q'),A.narrow?15:17);return}
 const won=DONE[s]();PAINT[s](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: tap words and cards; drag a meaning or joke card onto a box */
function press(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;const s=SC[A.step];
 if(z.card!=null&&(s==='flip'||s==='sort')){drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};st.sel=z.card;A.redraw();return true}
 z.act();return false}
function slide(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function release(p){if(!drag)return;const d=drag;drag=null;const moved=Math.abs(d.x-d.x0)+Math.abs(d.y-d.y0)>12,pt=p&&p.x!=null?p:{x:d.x,y:d.y};
 const z=moved&&hot.find(q=>q.slot!=null&&within(pt,q));if(z){SC[A.step]==='flip'?putMeaning(d.i,z.slot):sortTo(z.slot)}else A.redraw()}
/* buttons that do everything the canvas does */
function pad(){if(!keys)return;keys.innerHTML='';const s=SC[A.step],b=(t,fn)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=fn};
 if(s==='trick'&&!st.trickDone)TRICK[st.ti].q.split(' ').forEach(w=>b(w.replace(/[?.]/g,''),()=>tapWord(w)));
 if(s==='flip'&&!st.flipDone)FLIP[st.fi].cards.forEach((t,i)=>{if(!st.fill[i]){b(`‘${t}’ → question`,()=>putMeaning(i,0));b(`‘${t}’ → answer`,()=>putMeaning(i,1))}});
 if(s==='sort'&&!st.sortDone)BINS.forEach((t,i)=>b(t,()=>sortTo(i)));
 if(s==='build'&&!st.buildDone)BUILD[st.bi].opts.forEach((o,i)=>b(o[0],()=>pickAnswer(i)));
 if(s==='why'&&!st.whyDone)WHY[st.wi].opts.forEach((o,i)=>b(o[0],()=>explain(i)))}
/* challenge */
function next(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=next;c.say(t)}
/* steps */
function wipe(){gen++;drag=null;for(const k in st)delete st[k];Object.assign(st,{ti:0,fi:0,fill:{},si:0,bi:0,wi:0,sel:null,line:null,wrong:false,test:()=>{}})}
function open(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SC[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pad();A.redraw()}
function auto(i,list,ms){STEPS[i].go();const g=gen;list.forEach((fn,n)=>setTimeout(()=>{if(g===gen)fn()},(n+1)*ms))}
const STEPS=[
{h:'Find the trick word',p:'A riddle has a trick word. It means one thing in the question and something new in the answer.',task:'Find the trick word in all three riddles',
 show:()=>auto(0,[()=>tapWord('clap?'),()=>tapWord('hands'),()=>tapWord('teeth'),()=>tapWord('eye')],650),go:()=>open(0)},
{h:'The switch',p:'The question makes you think of one meaning. The answer switches to the other one.',predict:{q:'‘Which bank has no money? A river bank.’ Does bank mean the same in the question and the answer?',opts:['Yes, the same','No, it switches'],ans:1},
 task:'Put both meanings in the right box for two riddles',show:()=>auto(1,[()=>putMeaning(1,0),()=>putMeaning(0,0),()=>putMeaning(1,1),()=>putMeaning(0,0),()=>putMeaning(1,1)],650),go:()=>open(1)},
{h:'What kind of trick?',p:'Some tricks use one word with two meanings. Some use two words that sound the same. Some jokes are just silly.',predict:{q:'‘Why do fish live in salt water? Pepper makes them sneeze.’ Does a word have two meanings?',opts:['Yes','No, it is just silly'],ans:1},
 task:'Sort all six jokes',show:()=>auto(2,[()=>sortTo(0),()=>sortTo(0),()=>sortTo(1),()=>sortTo(2),()=>sortTo(0),()=>sortTo(1),()=>sortTo(2)],550),go:()=>open(2)},
{h:'Make a riddle',p:'Ask about one meaning of a word. Answer with the other meaning. Check that the answer really switches.',predict:{q:'‘What has a bark but no bite?’ Which answer makes it a riddle?',opts:['A dog','A tree'],ans:1},
 task:'Finish all three riddles',show:()=>auto(3,[()=>pickAnswer(0),()=>pickAnswer(1),()=>pickAnswer(0),()=>pickAnswer(2)],650),go:()=>open(3)},
{h:'Explain the joke',p:'To explain a riddle, name the trick word and say both of its meanings.',task:'Explain both jokes',
 show:()=>auto(4,[()=>explain(1),()=>explain(0),()=>explain(1)],650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.35,draw:()=>draw(),onStep:Z=>{qbox.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Riddle lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:release});pad()}}).start()})})();
