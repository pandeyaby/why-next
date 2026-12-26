/* Flagship – Catching your mind wandering while you read (Learning to Learn, ages 9-10). Scenes: catch two thoughts
   while reading line by line (reading on greys the line); drag a bookmark to the restart line; place paragraph checks
   and test them; sort what makes the mind wander more or less; order the catch-it routine. Data: zone_art.js. */
(()=>{const {HUE,FONT,PASSAGE,THOUGHTS,PAGES,ASTRAY,PARAS,TESTS,WHEN,BINS,STEPCARD,ROUTE,JUNK,AIM,DESCRIBE,GOT,QS,whyWrong}=ZNKIT;
VIS.reg('flagzoneout',c=>{
let A,tray,quiz,turn=-1,run=0,grab=null,spots=[];const R={};
const SCENE=['eyes','restart','checks','when','routine','quiz'];
const ink=k=>HUE[k][A.col.dark?1:0],hit=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* tell the learner what happened, refresh the canvas and the buttons, then test whether the scene is finished */
function tell(t,slip){R.say=t;R.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);pad();A.redraw();R.finish()}
/* ---------- scene 0: read line by line ---------- */
const away=()=>R.lost!=null;
function nextLine(){if(R.line>=PASSAGE.length)return;const t=THOUGHTS[R.line];
 if(t&&!R.caught[R.line]&&R.lost==null)R.lost=R.line;
 if(away()){R.grey.push(R.line);R.line++;return tell(`Your eyes moved on, but your mind was on "${THOUGHTS[R.lost]}" Line ${R.line} did not go in. Catch the thought.`,true)}
 R.line++;tell(R.line>=PASSAGE.length?'You reached the end, and every line went in.':`Line ${R.line} went in.`+(THOUGHTS[R.line]?' A thought is coming.':''))}
function catchIt(){if(R.line>=PASSAGE.length)return;const t=THOUGHTS[R.line];
 if(!away()&&!(t&&!R.caught[R.line]))return tell('No thought has pulled you away yet. Keep reading.',true);
 const from=away()?R.lost:R.line;R.caught[from]=1;R.lost=null;const back=R.grey.length?R.grey[0]:R.line;R.grey=[];R.line=back;
 tell(`Caught it! Back to line ${back+1}, the first line that did not go in.`)}
/* ---------- scene 1: choose the restart line ---------- */
function restart(l){const P=PAGES[R.page];if(!P)return;const [,a,b,at]=P;
 if(l===a){R.page++;R.mark=null;return tell(`Yes, line ${a+1}: the first line that went past while you were away.`)}
 R.mark=l;let m=`Line ${l+1} went in fine. Start at line ${a+1}, the first line you cannot remember.`;
 if(l>=at)m=`Reading on from line ${l+1} skips lines ${a+1} to ${b+1}, which never went in.`;else if(l>a&&l<=b)m=`Not far enough back: line ${a+1} went past too.`;else if(l===0)m=`Back to the top wastes time: lines 1 to ${a} went in fine.`;
 tell(m,true)}
/* ---------- scene 2: checks after paragraphs ---------- */
function flip(g){if(R.passed||g>=PARAS.length-1)return;R.flag[g]=!R.flag[g];R.result=null;tell(R.flag[g]?`Check added after paragraph ${g+1}.`:`Check removed after paragraph ${g+1}.`)}
/* each reading wanders in one paragraph; the first check at or after it catches it */
function caughtAt(w){for(let g=w;g<PARAS.length-1;g++)if(R.flag[g])return g;return PARAS.length-1}
function testChecks(){if(R.passed)return;R.result=TESTS.map(w=>caughtAt(w)-w+1);const worst=Math.max(...R.result),wi=R.result.indexOf(worst);
 if(worst>1)return tell(`In reading ${wi+1} the mind wandered in paragraph ${TESTS[wi]+1}, but the next check was after paragraph ${caughtAt(TESTS[wi])+1}. You reread ${worst} paragraphs.`,true);
 R.passed=1;tell('Every wander was caught at the next check. You never reread more than one paragraph.')}
/* ---------- scene 3: more or less wandering ---------- */
function chooseCard(i){if(R.put[i]!=null)return;R.sel=i;R.say=null;c.say(`Picked: ${WHEN[i][0]}. Now choose a box.`);pad();A.redraw()}
function drop(b){const i=R.sel;if(i==null||R.put[i]!=null)return tell('Pick a card first.',true);const w=WHEN[i];
 if(b!==w[1]){R.wrongBin=b;return tell(w[2],true)}R.put[i]=b;R.sel=null;R.wrongBin=null;R.sel=WHEN.findIndex((_,j)=>R.put[j]==null);if(R.sel<0)R.sel=null;tell(`Yes. ${w[2]}`)}
/* ---------- scene 4: the routine ---------- */
function slot(k){if(R.seq.length>=ROUTE.length||R.seq.includes(k))return;
 if(k===JUNK){R.bad=k;return tell('That is the trap. The page you skipped never went in, so it will not make sense later. Go back instead.',true)}
 if(k!==ROUTE[R.seq.length]){R.bad=k;const want=['First you have to notice it.','Next, stop reading for a moment.','Now go back to the first line you cannot remember.','Last, read on and check again.'][R.seq.length];return tell('Not yet. '+want,true)}
 R.bad=null;R.seq.push(k);tell(`Step ${R.seq.length}: ${STEPCARD[k]}.`)}
/* ---------- drawing ---------- */
function panel(x,y,w,h,r,f,s,lw){const g=A.ctx;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}}
function fit(t,w,px,wt){const g=A.ctx;g.font=`${wt||500} ${px}${FONT}`;const rows=[];let row='';for(const word of t.split(' ')){const tr=row?row+' '+word:word;if(row&&g.measureText(tr).width>w){rows.push(row);row=word}else row=tr}if(row)rows.push(row);return rows}
function put(t,x,y,px,colour,al,wt){const g=A.ctx;g.font=`${wt||500} ${px}${FONT}`;g.fillStyle=colour||ink('text');g.textAlign=al||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function top(t,won){const px=A.narrow?15:17,rows=fit(t,A.W-44,px,700),h=rows.length*(px+6)+14;panel(10,8,A.W-20,h,12,won?ink('rightbg'):ink('paper'),won?ink('right'):ink('rule'),won?2.5:1.2);
 rows.forEach((s,i)=>put(s,22,15+i*(px+6)+px/2,px,null,'left',700));let y=h+14;
 if(R.say&&!won){const fr=fit(R.say,A.W-32,px-1,600);fr.slice(0,3).forEach((s,i)=>put(s,16,y+i*(px+3)+px/2,px-1,R.slip?ink('oops'):ink('right'),'left',600));y+=Math.min(3,fr.length)*(px+3)+8}return y}
/* a page of lines; style(i) gives each line its look; returns the line boxes */
function page(lines,y,h,style,keep){const n=lines.length,lh=h/n,x=12,w=A.W-24,px=A.narrow?15:18,out=[];panel(x,y,w,h,10,ink('paper'),ink('rule'),1);
 lines.forEach((t,i)=>{const b={x,y:y+i*lh,w,h:lh},s=style(i);out.push(b);if(s.fill)panel(b.x+3,b.y+2,b.w-6,b.h-4,8,s.fill,s.edge,s.edge?2:0);
  A.ctx.font=`${s.wt||500} ${px}${FONT}`;const room=w-34-(keep||8),tw=A.ctx.measureText(t).width,size=tw>room?Math.max(12,Math.floor(px*room/tw)):px;
  put(String(i+1),x+16,b.y+lh/2,13,ink('faint'),'center',700);put(t,x+34,b.y+lh/2,size,s.col||ink('text'),'left',s.wt||500)});return out}
function cloud(t,x,y){const px=A.narrow?14:16,g=A.ctx;g.font=`700 ${px}${FONT}`;const w=Math.min(A.W-40,g.measureText(t).width+34),h=px+26,bx=Math.min(A.W-w-12,Math.max(12,x-w/2));
 panel(bx,y,w,h,h/2,ink('cloud'),ink('cloudln'),2.5);[[bx+20,y+h+8,6],[bx+10,y+h+18,4]].forEach(([cx,cy,r])=>{g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=ink('cloud');g.fill();g.strokeStyle=ink('cloudln');g.lineWidth=2;g.stroke()});
 put(t,bx+w/2,y+h/2,px,ink('text'),'center',700);return {x:bx,y,w,h:h+20}}
const DRAW={
 eyes(y){const n=PASSAGE.length,pageY=y+58,h=Math.min(320,A.H-pageY-64);
  const boxes=page(PASSAGE,pageY,h,i=>R.grey.includes(i)?{fill:ink('bg'),col:ink('faint')}:i===R.line?{fill:ink('eyebg'),edge:ink('eye'),wt:700}:i<R.line?{col:ink('text')}:{col:ink('faint')},30);
  if(R.line<n){const b=boxes[R.line];put('\u{1F441}',b.x+b.w-22,b.y+b.h/2,18,ink('eye'),'center');}
  const t=away()?THOUGHTS[R.lost]:(THOUGHTS[R.line]&&!R.caught[R.line]?THOUGHTS[R.line]:null);
  if(t){const z=cloud(t,A.W*.62,y+4);spots.push({...z,tap:catchIt})}
  const nb={x:A.W/2-90,y:pageY+h+8,w:180,h:48};if(R.line<n){panel(nb.x,nb.y,nb.w,nb.h,14,ink('paper'),ink('eye'),2);put('Next line \u2193',A.W/2,nb.y+24,17,ink('eye'),'center',700);spots.push({...nb,tap:nextLine})}},
 restart(y){const P=PAGES[R.page];if(!P)return;const [lines,a,b,at]=P,h=Math.min(320,A.H-y-34),gx=58;
  const note=fit(`Lines ${a+1} to ${b+1}: your mind was away, ${ASTRAY[R.page%ASTRAY.length].toLowerCase()}.`,A.W-28,13,700);note.forEach((t,i)=>put(t,14,y+9+i*17,13,ink('cloudln'),'left',700));
  const boxes=page(lines,y+8+note.length*17,h-note.length*17+14,i=>i>=a&&i<=b?{fill:ink('bg'),col:ink('faint')}:i===at?{fill:ink('eyebg'),edge:ink('eye'),wt:700}:R.mark===i?{fill:ink('oopsbg'),edge:ink('oops')}:{});R.rows=boxes;
    boxes.forEach((bx,i)=>spots.push({...bx,tap:()=>restart(i)}));
  const by=grab?grab.y:boxes[at].y+boxes[at].h/2;const g=A.ctx;g.beginPath();g.moveTo(1,by-18);g.lineTo(19,by-18);g.lineTo(19,by+18);g.lineTo(10,by+10);g.lineTo(1,by+18);g.closePath();g.fillStyle=ink('mark');g.fill();
  spots.push({x:0,y:by-26,w:gx-10,h:52,drag:true})},
 checks(y){const n=PARAS.length,gapH=A.narrow?44:40,ph=Math.min(A.narrow?60:54,(A.H-y-70-gapH*n)/n),x=12,w=A.W-24;let yy=y+4;R.gaps=[];
  PARAS.forEach((t,i)=>{const hitW=R.result&&TESTS.some((wv,k)=>wv===i&&R.result[k]>1);panel(x,yy,w,ph,10,ink('paper'),ink('rule'),1);put(`${i+1}. ${t}`,x+14,yy+18,A.narrow?15:17,ink('text'),'left',700);
   const lineW=w-28;if(ph>=46)for(let r=0;r<2;r++){A.ctx.fillStyle=ink('rule');A.ctx.fillRect(x+14,yy+34+r*9,lineW*(r?.6:.9),4)}if(hitW)put('wandered here',x+w-12,yy+18,13,ink('oops'),'right',700);
   yy+=ph;const gb={x,y:yy+3,w,h:gapH-6},fixed=i===n-1,on=fixed||R.flag[i];R.gaps.push(gb);
   panel(gb.x+10,gb.y,gb.w-20,gb.h,gb.h/2,on?ink('rightbg'):ink('bg'),on?ink('right'):ink('rule'),on?2.5:1.5);
   put(on?(fixed?'\u2714 check: end of page':`\u2714 check after paragraph ${i+1}`):`+ add a check after paragraph ${i+1}`,A.W/2,gb.y+gb.h/2,A.narrow?13:15,on?ink('right'):ink('faint'),'center',700);
   if(!fixed)spots.push({...gb,tap:()=>flip(i)});yy+=gapH});
  const tb={x:A.W/2-110,y:yy+4,w:220,h:50};panel(tb.x,tb.y,tb.w,tb.h,14,ink('paper'),ink('eye'),2);put(R.result?`Reread: ${R.result.join(', ')} paragraphs`:'Test on 3 readings',A.W/2,tb.y+25,15,ink('eye'),'center',700);if(!R.passed)spots.push({...tb,tap:testChecks})},
 when(y){const cols=A.narrow?2:3,gap=8,cw=(A.W-24-gap*(cols-1))/cols,binH=A.narrow?90:84,binY=A.H-binH-8,rowsN=Math.ceil(WHEN.length/cols),ch=Math.min(74,(binY-y-14-gap*(rowsN-1))/rowsN),px=A.narrow?14:15;
  WHEN.forEach((w,i)=>{const r=Math.floor(i/cols),cl=i%cols,b={x:12+cl*(cw+gap),y:y+4+r*(ch+gap),w:cw,h:ch},done=R.put[i]!=null,pick=R.sel===i;
   if(grab&&grab.i===i)return;panel(b.x,b.y,b.w,b.h,12,done?ink('rightbg'):ink('paper'),pick?ink('mark'):done?ink('right'):ink('rule'),pick?3.5:1.5);
   const rows=fit(w[0],b.w-16,px,600);rows.slice(0,3).forEach((s,j)=>put(s,b.x+b.w/2,b.y+b.h/2+(j-(Math.min(3,rows.length)-1)/2)*(px+3),px,done?ink('right'):null,'center',600));
   if(!done)spots.push({...b,drag:true,i,tap:()=>chooseCard(i)})});
  R.binBoxes=BINS.map((name,k)=>{const bw=(A.W-24-gap)/2,b={x:12+k*(bw+gap),y:binY,w:bw,h:binH},over=grab&&hit(grab,b);
   panel(b.x,b.y,b.w,b.h,14,R.wrongBin===k?ink('oopsbg'):ink('bg'),over?ink('mark'):R.wrongBin===k?ink('oops'):ink('rule'),over||R.wrongBin===k?3:2);
   put(name,b.x+b.w/2,b.y+26,A.narrow?15:17,null,'center',700);put(`${R.put.filter(v=>v===k).length} cards`,b.x+b.w/2,b.y+b.h-20,13,ink('faint'),'center');spots.push({...b,tap:()=>drop(k)});return b});
  if(grab){const w=WHEN[grab.i];panel(grab.x-cw/2,grab.y-ch/2,cw,ch,12,ink('paper'),ink('mark'),3.5);fit(w[0],cw-16,px,600).slice(0,3).forEach((s,j,a)=>put(s,grab.x,grab.y+(j-(a.length-1)/2)*(px+3),px,null,'center',600))}},
 routine(y){const g=6,cols=A.narrow?2:1,cw=(A.W-24-g*(cols-1))/cols,cardH=A.narrow?60:46,px=A.narrow?13:15;
  const free=STEPCARD.map((_,k)=>k).filter(k=>!R.seq.includes(k)),rows=Math.ceil(STEPCARD.length/cols),cy0=A.H-rows*(cardH+g)-4;
  const sh=Math.max(36,Math.min(48,(cy0-y-12-g*(ROUTE.length-1))/ROUTE.length));let yy=y+2;R.slots=[];
  for(let s=0;s<ROUTE.length;s++){const b={x:12,y:yy,w:A.W-24,h:sh},k=R.seq[s],next=s===R.seq.length;R.slots.push(b);
   panel(b.x,b.y,b.w,b.h,12,k!=null?ink('rightbg'):ink('bg'),k!=null?ink('right'):next&&grab?ink('mark'):ink('rule'),k!=null||next?2.5:1.2);
   put(String(s+1),b.x+18,b.y+sh/2,17,k!=null?ink('right'):ink('faint'),'center',800);
   if(k!=null)fit(STEPCARD[k],b.w-50,px,600).slice(0,2).forEach((t,j,a)=>put(t,b.x+38,b.y+sh/2+(j-(a.length-1)/2)*(px+2),px,ink('right'),'left',600));yy+=sh+g}
  free.forEach((k,j)=>{const b={x:12+(j%cols)*(cw+g),y:cy0+Math.floor(j/cols)*(cardH+g),w:cw,h:cardH};if(grab&&grab.k===k)return;const bad=R.bad===k;
   panel(b.x,b.y,b.w,b.h,12,bad?ink('oopsbg'):ink('paper'),bad?ink('oops'):ink('eye'),bad?3:2);
   fit(STEPCARD[k],b.w-16,px,600).slice(0,3).forEach((t,i,a)=>put(t,b.x+b.w/2,b.y+cardH/2+(i-(a.length-1)/2)*(px+2),px,bad?ink('oops'):null,'center',600));
   spots.push({...b,drag:true,k,tap:()=>slot(k)})});
  if(grab){panel(grab.x-cw/2,grab.y-cardH/2,cw,cardH,12,ink('paper'),ink('mark'),3);fit(STEPCARD[grab.k],cw-16,px,600).slice(0,3).forEach((t,i,a)=>put(t,grab.x,grab.y+(i-(a.length-1)/2)*(px+2),px,null,'center',600))}}};
const OVER={eyes:()=>R.line>=PASSAGE.length,restart:()=>R.page>=PAGES.length,checks:()=>!!R.passed,when:()=>R.put.every(v=>v!=null),routine:()=>R.seq.length>=ROUTE.length};
function paint(){const g=A.ctx,s=SCENE[A.step];spots=[];g.fillStyle=ink('bg');g.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=top('Challenge: catch your mind wandering',1);put('\u{1F441}  \u2192  \u2601  \u2192  \u21BA',A.W/2,(y+A.H)/2,34,ink('eye'),'center');return}
 const won=OVER[s]();DRAW[s](top(won?GOT[A.step]:AIM[A.step],won));A.fx.draw(g)}
/* ---------- pointer: drag the bookmark or a card, or tap ---------- */
function down(p){const z=[...spots].reverse().find(q=>hit(p,q));if(!z)return false;if(z.drag){grab={i:z.i,k:z.k,x:p.x,y:p.y,x0:p.x,y0:p.y,tap:z.tap};return true}z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(){if(!grab)return;const d=grab;grab=null;const s=SCENE[A.step],still=Math.hypot(d.x-d.x0,d.y-d.y0)<8;
 if(still){if(d.tap)d.tap();return A.redraw()}
 if(s==='restart'){const l=(R.rows||[]).findIndex(b=>d.y>=b.y&&d.y<b.y+b.h);return l>=0?restart(l):A.redraw()}
 if(s==='when'){const b=(R.binBoxes||[]).findIndex(r=>hit(d,r));if(b>=0){R.sel=d.i;return drop(b)}return A.redraw()}
 if(s==='routine'){const want=R.slots&&R.slots[R.seq.length];if(want&&d.y<want.y+want.h+30)return slot(d.k);return A.redraw()}A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function pad(){if(!tray)return;tray.innerHTML='';const s=SCENE[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},tray,t).onclick=f};
 if(s==='eyes'&&R.line<PASSAGE.length){btn('Next line',nextLine);btn('Caught it! My mind wandered',catchIt)}
 if(s==='restart'&&PAGES[R.page])PAGES[R.page][0].forEach((_,i)=>btn(`Start at line ${i+1}`,()=>restart(i)));
 if(s==='checks'&&!R.passed){PARAS.slice(0,-1).forEach((_,i)=>btn(R.flag[i]?`Remove check after paragraph ${i+1}`:`Add check after paragraph ${i+1}`,()=>flip(i)));btn('Test on 3 readings',testChecks)}
 if(s==='when'){WHEN.forEach((w,i)=>{if(R.put[i]==null)btn((R.sel===i?'\u2713 ':'')+w[0],()=>chooseCard(i))});if(WHEN.some((_,i)=>R.put[i]==null))BINS.forEach((b,k)=>btn('Put in: '+b,()=>drop(k)))}
 if(s==='routine'&&R.seq.length<ROUTE.length)STEPCARD.forEach((t,k)=>{if(!R.seq.includes(k))btn(t,()=>slot(k))})}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=QS[turn%QS.length],all=[[Q.a,'ok'],...Q.o],sh=turn%3,list=all.slice(sh).concat(all.slice(0,sh));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>score(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function score(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:whyWrong(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function wipe(){run++;grab=null;for(const k in R)delete R[k];Object.assign(R,{line:0,lost:null,grey:[],caught:{},page:0,mark:null,flag:[],result:null,passed:0,put:WHEN.map(()=>null),sel:0,wrongBin:null,seq:[],bad:null,say:null,slip:false,finish:()=>{}})}
function begin(i){wipe();c.say(DESCRIBE[i]);A.cv.setAttribute('aria-label',DESCRIBE[i]);const s=SCENE[i];
 R.finish=()=>{if(A.step===i&&!A.isDone&&OVER[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(GOT[i]+A.reveal(i))};pad();A.redraw()}
function play(i,moves,ms){STEPS[i].go();const r0=run;moves.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Eyes on, mind away',p:'Read the octopus page one line at a time. Two thoughts will try to pull your mind away.',predict:{q:'When your mind wanders while you read, what do your eyes do?',opts:['They stop on the page','They keep moving along the lines'],ans:1},
 task:'Read to the end and catch both thoughts',show:()=>play(0,[nextLine,nextLine,nextLine,catchIt,nextLine,nextLine,catchIt,nextLine,nextLine],440),go:()=>begin(0)},
{h:'Go back to the right line',p:'You caught your mind wandering. The grey lines went past while you were away. Where do you start again?',predict:{q:'You catch your mind wandering. Where do you start reading again?',opts:['Carry on from where my eyes are','Go back to the first line I cannot remember'],ans:1},
 task:'Restart three pages',show:()=>play(1,[()=>restart(4),()=>restart(2),()=>restart(1),()=>restart(3)],650),go:()=>begin(1)},
{h:'Check after each paragraph',p:'You cannot tell when your mind will wander. Put checks on the page, then test them on three readings.',predict:{q:'Where should you stop and check yourself?',opts:['Only at the end of the page','After every paragraph'],ans:1},
 task:'Pass the test on all three readings',show:()=>play(2,[testChecks,()=>flip(0),()=>flip(1),()=>flip(2),testChecks],700),go:()=>begin(2)},
{h:'More or less wandering?',p:'Some things make the mind wander more, and some make it wander less. Sort the six cards.',predict:{q:'Does a very hard text make your mind wander less, because you have to concentrate?',opts:['Yes, it wanders less','No, it wanders more'],ans:1},
 task:'Sort all six cards',show:()=>play(3,[()=>drop(1),()=>drop(0),()=>drop(1),()=>drop(0),()=>drop(1),()=>drop(0),()=>drop(0)],500),go:()=>begin(3)},
{h:'The catch-it routine',p:'Put the four steps in order for when you catch your mind wandering. Leave out the trap.',task:'Fill all four slots',
 show:()=>play(4,[()=>slot(2),()=>slot(1),()=>slot(4),()=>slot(0),()=>slot(3)],650),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.finish()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.8,draw:()=>paint(),onStep:X=>{quiz.hidden=X.step!==5;tray.hidden=X.step===5;pad()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);tray=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Mind wandering lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pad()}}).start()})})();
