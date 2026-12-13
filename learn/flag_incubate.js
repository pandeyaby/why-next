/* Flagship – Stuck? Take a break, then come back (incubation) (Learning to Learn, ages 9-10).
   A plan, a thought bubble and real word puzzles. Five scenes: drag a Break block onto a study plan and find that it
   only helps after a real try; drag three kinds of break into the Break box and watch how much the stuck idea fades;
   drag the moon through the night and see the sleep study's result (13 of 22 against 5 of 22); come back to three
   compound-word puzzles where the stuck idea half fits, and test each tile on all three words; and sort five break
   stories into incubation or dodging. Every drag or tap has a button twin and every result is read out.
   Data and sources: incubate_art.js. */
(()=>{const {HUE,FONT,SLOTS,BREAKS,PUZZLES,REAL,CARDS,BINS,HEAD,TELL,WON,QS}=INCKIT;
VIS.reg('flagincubate',c=>{
let A,ctl,quiz,qn=-1,run=0,hold=null,zones=[];const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* has the learner finished this scene? */
function complete(){const i=A.step;
 if(i===0)return S.slot==='stuck';if(i===1)return BREAKS.every(b=>S.tried.includes(b[0]));if(i===2)return S.night>=1;
 if(i===3)return S.pz>=PUZZLES.length;if(i===4)return S.card>=CARDS.length;return false}
/* report a result everywhere a learner might look, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- scene actions ---------- */
function putBreak(k){const s=SLOTS.find(x=>x[0]===k);S.slot=k;S.stuck=s[3]?.25:1;tell(s[2],!s[3])}
function tryBreak(k){const b=BREAKS.find(x=>x[0]===k);if(!S.tried.includes(k))S.tried.push(k);S.kind=k;S.stuck=1;A.tween(S,{stuck:b[2]},900,'out');
 const left=BREAKS.length-S.tried.length;tell(b[3]+(left?` Try ${left===1?'the last one':'another'} to compare.`:''),k!=='easy')}
function sleepTo(v){S.night=Math.max(S.night,Math.min(1,v));if(S.night>=1&&!S.woke){S.woke=true;return tell('Morning! After a night\'s sleep, 13 of the 22 people who had practised found the shortcut. Of those who stayed awake, only 5 of 22 did.')}A.redraw()}
function testTile(w){const P=PUZZLES[S.pz];if(!P)return;const made=P.words.map(x=>x+w),fit=made.filter(x=>REAL.includes(x));S.tested[w]=made;
 if(w===P.answer){S.pz++;S.tested={};return tell(`${made.join(', ')}: ${w} fits all 3!${S.pz<PUZZLES.length?' Next puzzle.':''}`)}
 const tip=w===P.stuck?' That was the stuck idea: it fits some words but not all, which is why it kept popping back.':'';
 tell(fit.length?`${w} fits ${fit.length} of 3 (${fit.join(', ')}), but not ${P.words.filter(x=>!REAL.includes(x+w)).map(x=>x+w).join(' or ')}.${tip} Try another.`:`${w} fits none of the 3 words. Try another.`,true)}
function sortCard(b){const C=CARDS[S.card];if(!C)return;
 if(b===C[1]){S.card++;S.sorted[b]++;return tell(`${BINS[b]}. ${C[2]}`)}
 tell(b===0?`Not an incubation break. ${C[2]}`:`Not dodging. ${C[2]}`,true)}
/* ---------- drawing ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||10);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px,wt){const k=X(),rows=[];k.font=`${wt||700} ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function para(t,x,y,w,px,col,wt,al){const L=wrap(t,w,px,wt);L.forEach((r,j)=>txt(r,al==='center'?x+w/2:x,y+j*(px+5)+px/2,px,col,al||'left',wt));return L.length*(px+5)}
function banner(){const px=A.narrow?15:17,i=Math.min(A.step,4),won=A.step<5&&complete(),t=A.step===5?'Challenge: try first, take an easy break, then come back.':won?WON[i]:HEAD[i],L=wrap(t,A.W-36,px,800),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+12;
 if(S.note&&!won&&A.step<5){wrap(S.note,A.W-24,px-2).slice(0,5).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'));y+=px+3});y+=2}return y}
/* the thought bubble: its size shows how strongly the stuck idea keeps coming back */
function bubble(cx,cy,R,word,size){const k=X(),r=Math.max(18,R*size);if(size<.98){k.save();k.setLineDash([6,5]);k.strokeStyle=hue('dim');k.lineWidth=1.5;k.beginPath();k.arc(cx,cy,R,0,7);k.stroke();k.restore()}
 k.fillStyle=hue('stuck');k.strokeStyle=hue('stuckline');k.lineWidth=2.5;k.beginPath();k.arc(cx,cy,r,0,7);k.fill();k.stroke();[[.9,.75,.16],[1.15,1.05,.09]].forEach(([dx,dy,s])=>{k.beginPath();k.arc(cx-R*dx*.8,cy+R*dy*.8,Math.max(4,R*s),0,7);k.fill();k.stroke()});
 txt('stuck idea',cx,cy-Math.max(R,r)-10,12,hue('dim'),'center',800);txt(`“${word}”`,cx,cy,Math.max(12,Math.min(Math.round(r*.5),26)),hue('ink'),'center',800)}
function chip(r,label,col,on){box(r,hue('card'),on?hue('cur'):col,on?3.5:2.5,12);const L=wrap(label,r.w-14,A.narrow?13:14,800);L.forEach((s,j)=>txt(s,r.x+r.w/2,r.y+r.h/2+(j-(L.length-1)/2)*17,A.narrow?13:14,hue('ink'),'center',800))}
function planScene(y){const W=A.W-20,top=y+4,bar=46,gap=8;txt('Plan for a hard puzzle',10,top+10,14,hue('dim'),'left',800);
 const plan=S.slot==='start'?[['Break',hue('rest'),10],['Try',hue('work'),30]]:S.slot==='early'?[['Try',hue('work'),1],['Break',hue('rest'),10],['Try again',hue('work'),29]]:S.slot==='stuck'?[['Try 20 min',hue('work'),20],['Break',hue('rest'),10],['Back',hue('back2'),10]]:[['Try the puzzle',hue('work'),40]];
 let x=10;plan.forEach(([t,col,m])=>{const w=W*m/40;box({x,y:top+22,w:Math.max(w-2,4),h:bar},col,null,0,8);if(w>44)txt(t,x+w/2,top+22+bar/2,A.narrow?12:14,hue('onwork'),'center',800);x+=w});
 const sy=top+22+bar+14,sw=(W-gap*2)/3,sh=60;txt('Where could the break go?',10,sy+8,14,hue('dim'),'left',800);
 SLOTS.forEach(([k,label],j)=>{const r={x:10+j*(sw+gap),y:sy+20,w:sw,h:sh},lit=hold&&hold.over===k;box(r,S.slot===k?(k==='stuck'?hue('okbg'):hue('card')):hue('card'),lit||S.pick?hue('cur'):S.slot===k?(k==='stuck'?hue('ok'):hue('bad')):hue('edge'),lit||S.slot===k?3:1.5,10);
  const L=wrap(label,sw-10,12,700);L.forEach((s,i)=>txt(s,r.x+sw/2,r.y+sh/2+(i-(L.length-1)/2)*15,12,hue('ink'),'center',700));zones.push({kind:'slot',key:k,...r})});
 const by=sy+20+sh+16,chipR={x:hold&&hold.x!=null?hold.x-55:10,y:hold&&hold.x!=null?hold.y-22:by,w:110,h:44};chip(chipR,'Break 10 min',hue('rest'),S.pick||!!hold);zones.push({kind:'chip',...chipR});
 const room=A.H-by-56;if(room>60)bubble(A.W*.68,by+12+Math.min(room,140)/2,Math.min(56,room*.35),'light',S.slot?S.stuck:1)}
function kindScene(y){const R=Math.min(72,(A.H-y)*.17),cy=y+R+22;bubble(A.W*.5,cy,R,'light',S.stuck);
 const sy=cy+R+30,slot={x:A.W*.2,y:sy,w:A.W*.6,h:54},lit=hold&&hold.over==='slot';box(slot,hue('card'),lit||S.pick?hue('cur'):hue('rest'),lit?3.5:2,12);
 txt(S.kind?`Break: ${BREAKS.find(b=>b[0]===S.kind)[1]}`:'Break box: drop a card here',slot.x+slot.w/2,slot.y+slot.h/2,A.narrow?13:15,hue('ink'),'center',800);zones.push({kind:'slot',key:'slot',...slot});
 const cy2=sy+76,gap=8,cw=(A.W-20-gap*2)/3,ch=Math.max(58,Math.min(76,A.H-cy2-14));
 BREAKS.forEach(([k,label],j)=>{const held=hold&&hold.key===k&&hold.x!=null,r={x:held?hold.x-cw/2:10+j*(cw+gap),y:held?hold.y-ch/2:cy2,w:cw,h:ch};chip(r,(S.tried.includes(k)?'✓ ':'')+label,S.tried.includes(k)?hue('ok'):hue('edge'),S.pick===k||held);zones.push({kind:'chip',key:k,...r})})}
function nightScene(y){const k=X(),sky={x:10,y,w:A.W-20,h:Math.min(170,(A.H-y)*.42)};box(sky,S.night>=1?hue('dawn'):hue('sky'),hue('edge'),1.5,14);
 if(S.night<1)for(let n=0;n<18;n++){k.fillStyle=hue('star');k.beginPath();k.arc(sky.x+12+((n*53)%97)/97*(sky.w-24),sky.y+10+((n*31)%41)/41*(sky.h*.5),1.8,0,7);k.fill()}
 const t=S.night,mx=sky.x+30+t*(sky.w-60),my=sky.y+sky.h*.78-Math.sin(t*Math.PI)*sky.h*.5;k.fillStyle=hue('moon');k.beginPath();k.arc(mx,my,20,0,7);k.fill();k.strokeStyle=hue('stuckline');k.lineWidth=2;k.stroke();
 txt(S.night>=1?'Morning':'Night',sky.x+12,sky.y+16,13,S.night>=1?hue('ink'):'#f8fafc','left',800);zones.push({kind:'moon',x:mx-30,y:my-30,w:60,h:60});
 const gy=sky.y+sky.h+16;if(!S.woke){para('Everyone practised the number puzzle first. Then half slept for 8 hours and half stayed awake. Drag the moon to find out.',14,gy,A.W-28,14,hue('dim'),700);return}
 [['Slept',13,hue('rest')],['Stayed awake',5,hue('work')]].forEach(([label,n,col],j)=>{const ry=gy+j*((A.H-gy)/2.3),cell=Math.min(14,(A.W-40)/22);
  txt(`${label}: ${n} of 22 found the shortcut`,14,ry+8,14,hue('ink'),'left',800);for(let p=0;p<22;p++){k.beginPath();k.arc(20+p*cell+cell/2,ry+30,cell*.38,0,7);if(p<n){k.fillStyle=col;k.fill()}else{k.strokeStyle=hue('edge');k.lineWidth=1.5;k.stroke()}}});
 para('Sleep did not help people who had not practised first.',14,A.H-30,A.W-28,13,hue('dim'),700)}
function puzzleScene(y){const P=PUZZLES[Math.min(S.pz,PUZZLES.length-1)],done=S.pz>=PUZZLES.length;txt(`Puzzle ${Math.min(S.pz+1,3)} of 3`,12,y+10,14,hue('dim'),'left',800);
 const wy=y+26,gap=8,ww=(A.W-20-gap*2)/3;P.words.forEach((w,j)=>{const r={x:10+j*(ww+gap),y:wy,w:ww,h:46};box(r,hue('card'),hue('edge'),1.5,10);txt(`${w} ___`,r.x+ww/2,r.y+23,A.narrow?15:17,hue('ink'),'center',800)});
 const ty=wy+64,tw=(A.W-20-gap*2)/3,th=52;P.tiles.forEach((w,j)=>{const r={x:10+j*(tw+gap),y:ty,w:tw,h:th},seen=S.tested[w];box(r,hue('card'),seen?hue('bad'):hue('work'),2.5,12);txt(w,r.x+tw/2,r.y+th/2,A.narrow?16:18,hue('ink'),'center',800);if(!done)zones.push({kind:'tile',key:w,...r})});
 let ly=ty+th+22;if(done){PUZZLES.forEach(Q=>{txt(`✓ ${Q.words.map(w=>w+Q.answer).join(', ')}`,12,ly,A.narrow?13:15,hue('ink'),'left',700);ly+=24});txt('All 3 solved ✓',A.W/2,ly+14,17,hue('ok'),'center',800);
  para(`The stuck ideas (${PUZZLES.map(Q=>Q.stuck).join(', ')}) each fitted only some of the words.`,14,ly+40,A.W-28,13,hue('dim'),700);return}
 Object.entries(S.tested).forEach(([w,made])=>{txt(made.map(m=>(REAL.includes(m)?'✓ ':'✗ ')+m).join('  '),12,ly,A.narrow?13:14,hue('ink'),'left',700);ly+=22});
 const R=Math.min(48,(A.H-ly)*.22);if(R>24)bubble(A.W/2,Math.max(ly,ty+th+22+44)+R+20,R,P.stuck,1)}
function cardScene(y){const C=CARDS[Math.min(S.card,CARDS.length-1)],done=S.card>=CARDS.length,bh=70,by=A.H-bh-10,gap=10,bw=(A.W-20-gap)/2;
 if(!done){const held=hold&&hold.x!=null,w=Math.min(A.W-40,420),h=Math.min(by-y-20,130),r={x:held?hold.x-w/2:(A.W-w)/2,y:held?hold.y-h/2:y+8,w,h};box(r,hue('card'),S.pick||held?hue('cur'):hue('edge'),S.pick||held?3:1.5,14);
  txt(`Card ${S.card+1} of ${CARDS.length}`,r.x+12,r.y+14,12,hue('dim'),'left',700);para(`“${C[0]}”`,r.x+12,r.y+28,r.w-24,A.narrow?14:16,hue('ink'),700);zones.push({kind:'chip',key:'card',...r})}
 else{txt('All 5 sorted ✓',A.W/2,y+14,17,hue('ok'),'center',800);let cy=y+38;CARDS.forEach(([t,b])=>{const h=para(`${b?'✗ Dodging':'✓ Incubation'}: ${t}`,14,cy,A.W-28,A.narrow?12:13,hue(b?'dim':'ink'),700);cy+=h+8})}
 BINS.forEach((label,b)=>{const r={x:10+b*(bw+gap),y:by,w:bw,h:bh},lit=hold&&hold.over===b;box(r,hue('card'),lit||S.pick?hue('cur'):b?hue('bad'):hue('ok'),lit?3.5:2,12);
  txt(label,r.x+bw/2,r.y+bh/2-9,A.narrow?14:16,hue('ink'),'center',800);txt(`${S.sorted[b]} card${S.sorted[b]===1?'':'s'}`,r.x+bw/2,r.y+bh/2+13,12,hue('dim'),'center',700);zones.push({kind:'slot',key:b,...r})})}
function draw(){zones=[];X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner();
 if(A.step===5){bubble(A.W/2,y+(A.H-y)/2,Math.min(80,(A.H-y)*.3),'?',.9);return}
 [planScene,kindScene,nightScene,puzzleScene,cardScene][A.step](y);A.fx.draw(X())}
/* ---------- pointer: drag blocks, cards and the moon; tap tiles and boxes ---------- */
function drop(key){const it=hold?hold.key:S.pick;S.pick=null;
 if(A.step===0)return putBreak(key);if(A.step===1)return tryBreak(it);if(A.step===4)return sortCard(key)}
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>inside(p,q));if(!z)return false;
 if(z.kind==='tile'){testTile(z.key);return false}
 if(z.kind==='moon'){hold={key:'moon',x:null};return true}
 if(z.kind==='chip'){hold={key:z.key||'break',x:null,y:null,over:null,x0:p.x,y0:p.y};return true}
 if(z.kind==='slot'){if(S.pick)drop(z.key);else tell(A.step===1?'First tap a break card, then the Break box.':'First tap the card or block, then tap where it goes.',true);return false}return false}
function move(p){if(!hold)return;if(hold.key==='moon'){sleepTo((p.x-30)/(A.W-80));return}
 if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<8)return;hold.x=p.x;hold.y=p.y;const z=zones.find(q=>q.kind==='slot'&&inside(p,q));hold.over=z?z.key:null;A.redraw()}
function up(p){const h=hold;if(!h){return}if(h.key==='moon'){hold=null;if(S.night<1)tell('Keep going: drag the moon all the way to the right for morning.',true);return}
 const z=h.x!=null&&zones.find(q=>q.kind==='slot'&&inside(p,q));if(z){drop(z.key);hold=null;return}hold=null;
 if(h.x==null){S.pick=h.key;return tell(A.step===4?'Card picked. Now tap a box.':A.step===1?`${BREAKS.find(b=>b[0]===h.key)[1]} picked. Now tap the Break box.`:'Break picked. Now tap where it goes.')}
 tell('Drop it on one of the boxes.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(A.step===0)SLOTS.forEach(([k,label])=>add(`Break: ${label.toLowerCase()}`,()=>putBreak(k)));
 if(A.step===1)BREAKS.forEach(([k,label])=>add(`Try: ${label.toLowerCase()}`,()=>tryBreak(k)));
 if(A.step===2&&S.night<1)add('Sleep through the night',()=>{A.tween(S,{night:1},A.reduced()?0:900,'io',()=>sleepTo(1))});
 if(A.step===3&&S.pz<PUZZLES.length)PUZZLES[S.pz].tiles.forEach(w=>add(`Test “${w}”`,()=>testTile(w)));
 if(A.step===4&&S.card<CARDS.length)BINS.forEach((label,b)=>add(`Card ${S.card+1}: ${label.toLowerCase()}`,()=>sortCard(b)));
 add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Try first, take an easy break, and come back at a set time.';
 if(tag==='early')m='Before you start there is nothing for the break to work on. Try properly first, then take the break.';
 if(tag==='quick')m='One quick look is not a real try. Breaks help most after you have tried and got stuck.';
 if(tag==='hard')m='Another hard task keeps your mind busy, so the stuck idea hangs on. An easy break helps more.';
 if(tag==='still')m='Sitting still helps a little, but an easy task like a walk helped more in the studies.';
 if(tag==='off')m='Your brain does not switch off in a break. The wrong idea fades, so a better one can come.';
 if(tag==='forget')m='You do not forget the problem: you wrote down where you were stuck. Only the wrong idea fades.';
 if(tag==='awake')m='Those who stayed awake did worst: only 5 of 22. Sleep after practice helped most: 13 of 22.';
 if(tag==='nopractice')m='Sleep did not help people who had not practised first. You need a real try before you sleep on it.';
 if(tag==='forgetit')m='A break you never come back from is just stopping. Note where you are stuck and set a time to return.';
 if(tag==='halffit')m='The answer must fit all three. "man" fits two, so it is a wrong idea that half fits, the stickiest kind.';
 if(tag==='noanswer')m='There is an answer: ball (snowball, football, basketball). "man" only half fits, so it got in the way.';
 if(tag==='anybreak')m='A break only helps after a real try, and only if you come back. That was dodging.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{slot:null,stuck:1,tried:[],kind:null,night:0,woke:false,pz:0,tested:{},card:0,sorted:[0,0],pick:null,note:null,bad:false,test:()=>{}})}
function begin(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: the right moves, one at a time */
function auto(i){STEPS[i].go();const r=run,acts=[];
 if(i===0)acts.push(()=>putBreak('early'),()=>putBreak('stuck'));
 if(i===1)BREAKS.forEach(([k])=>acts.push(()=>tryBreak(k)));
 if(i===2)acts.push(()=>A.tween(S,{night:1},A.reduced()?0:700,'io',()=>sleepTo(1)));
 if(i===3)PUZZLES.forEach(P=>acts.push(()=>testTile(P.stuck),()=>testTile(P.answer)));
 if(i===4)CARDS.forEach(C=>acts.push(()=>sortCard(C[1])));
 acts.forEach((f,k)=>setTimeout(()=>{if(r===run)f()},(k+1)*420))}
const STEPS=[
{h:'Try first',p:'You are stuck on a hard puzzle. A break can help, but where in the plan should it go?',
 predict:{q:'When does a break help most?',opts:['Straight away, before you start','After you have really tried and got stuck'],ans:1},
 task:'Put the break where it helps',show:()=>auto(0),go:()=>begin(0)},
{h:'Pick an easy break',p:'You tried the puzzle star, sword, gold. The wrong idea "light" keeps popping back. Being stuck on one idea is called fixation.',
 predict:{q:'Which break makes the stuck idea fade most?',opts:['Another hard puzzle, to keep your brain busy','An easy walk'],ans:1},
 task:'Try all three breaks',show:()=>auto(1),go:()=>begin(1)},
{h:'Sleep on it',p:'In a real study, people practised a number puzzle with a hidden shortcut. Then they slept, or stayed awake, for 8 hours.',
 predict:{q:'After sleeping, did more people find the hidden shortcut?',opts:['No, you forget things overnight','Yes, more than twice as many'],ans:1},
 task:'Drag the moon across the night sky',show:()=>auto(2),go:()=>begin(2)},
{h:'Come back and check',p:'Back from the break. Which one word goes after all three words? Test each idea on all three, not just one.',
 task:'Solve all 3 puzzles',show:()=>auto(3),go:()=>begin(3)},
{h:'Break or dodge?',p:'A real incubation break has a real try before it and a return after it.',
 task:'Sort all 5 cards',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.5,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Break planner buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
