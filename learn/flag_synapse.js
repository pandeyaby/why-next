/* Flagship – Your brain changes when you practise (neuroplasticity) (Learning to Learn, ages 8-9).
   Two drawn brain cells joined by a link. Five scenes: practise 7 × 8 = 56 by sending a signal from one cell to the
   other and watch the link thicken; drag a week marker and watch an unused link fade, then review it; try three study
   plans and compare what is remembered 5 minutes and 1 week later (Roediger & Karpicke 2006); sort brain myths from
   facts into two boxes; and pick the three things that help Maya after a 4 out of 10 spelling test. Every drag has a
   button twin and every result is read out. Data and sources: synapse_art.js. */
(()=>{const {HUE,FONT,MAXS,FLOOR,WEEKS,FEEL,PLANS,MYTHS,NEXT,HEAD,TELL,WON,QS}=NPKIT;
VIS.reg('flagsynapse',c=>{
let A,pad,qbox,qi=-1,gen=0,grab=null,hit=[];const st={};
const col=n=>HUE[n][A.col.dark?1:0],g=()=>A.ctx,within=(p,b)=>!!p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* ---------- small drawing kit ---------- */
function panel(b,fill,stroke,w,r){A.paint.rrect(b.x,b.y,b.w,b.h,r||10);g().fillStyle=fill;g().fill();if(stroke){g().strokeStyle=stroke;g().lineWidth=w||1.5;g().stroke()}}
function write(s,x,y,size,ink,align,weight){const k=g();k.font=`${weight||700} ${size}${FONT}`;k.fillStyle=ink||col('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(s,x,y)}
function wrap(s,width,size){const k=g(),L=[];k.font=`800 ${size}${FONT}`;s.split(' ').forEach(w=>{const n=L.length;if(n&&k.measureText(L[n-1]+' '+w).width<=width)L[n-1]+=' '+w;else L.push(w)});return L}
function seg(x0,y0,x1,y1,w,ink,dash){const k=g();k.setLineDash(dash||[]);k.strokeStyle=ink;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(x0,y0);k.lineTo(x1,y1);k.stroke();k.setLineDash([])}
function disc(x,y,r,ink){g().fillStyle=ink;g().beginPath();g().arc(x,y,r,0,7);g().fill()}
/* a brain cell: body, branches and a label */
function cell(x,y,r,label,lit){for(let j=0;j<6;j++){const a=j*1.05+.4;seg(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7,3,col('cellln'))}
 disc(x,y,r+3,lit?col('spark'):col('cellln'));disc(x,y,r,col('cell'));write(label,x,y,A.narrow?16:18,'#ffffff','center',800);return {x:x-r*1.6,y:y-r*1.6,w:r*3.2,h:r*3.2}}
/* the link between two cells, thicker when stronger */
function link(a,b,s){if(s<=0)return seg(a.x,a.y,b.x,b.y,2,col('edge'),[5,6]);seg(a.x,a.y,b.x,b.y,1.5+s*2.4,col('link'))}
function blob(y0,y1){const k=g(),cx=A.W/2,cy=(y0+y1)/2,rx=A.W*.44,ry=(y1-y0)*.46;k.fillStyle=col('brain');k.strokeStyle=col('brainln');k.lineWidth=2.5;
 k.beginPath();k.ellipse(cx,cy,rx,ry,0,0,7);k.fill();k.stroke();seg(cx,cy-ry,cx,cy-ry*.55,2.5,col('brainln'));return {cx,cy,rx,ry}}
function title(){const size=A.narrow?16:18,i=Math.min(A.step,4),fin=A.step<5&&finished(),s=A.step===5?'Challenge: how your brain learns.':fin?WON[i]:HEAD[i],L=wrap(s,A.W-36,size),h=L.length*(size+6)+12;
 panel({x:8,y:6,w:A.W-16,h},fin?col('okbg'):col('card'),fin?col('ok'):col('edge'),fin?3:1.5);L.forEach((r,j)=>write(r,18,12+j*(size+6)+size/2,size,null,'left',800));let y=h+10;
 if(st.msg&&!fin&&A.step<5){wrap(st.msg,A.W-24,size-2).slice(0,3).forEach(r=>{write(r,12,y+size/2,size-2,st.err?col('bad'):col('ok'),'left',700);y+=size+3});y+=2}return y}
/* ---------- scene state and actions ---------- */
function finished(){const i=A.step;return i===0?st.reps>=MAXS:i===1?st.faded&&st.back:i===2?st.tried.length>=PLANS.length:i===3?st.k>=MYTHS.length:i===4?st.got.length>=3:false}
function say(s,err){st.msg=s;st.err=!!err;(err?A.sound.miss:A.sound.pop)();c.say(s);A.cv.setAttribute('aria-label',s);controls();A.redraw();st.check()}
function practise(){if(st.reps>=MAXS)return say('The link is as strong as it gets for now. Keep using it!');st.reps++;st.str=st.reps;say(`Practice ${st.reps} of ${MAXS}. ${FEEL[st.reps-1]}`)}
function toWeek(w){w=Math.max(st.week,Math.min(WEEKS,Math.round(w)));if(w===st.week)return;while(st.week<w){st.week++;st.str=Math.max(FLOOR,st.str-.5);st.hist.push([st.week,st.str])}
 if(st.week>=6)st.faded=true;say(`Week ${st.week} with no practice. Link strength ${st.str} of ${MAXS}.`+(st.str<=FLOOR?' Faded, but not gone.':''))}
function review(){if(!st.faded)return say('Reviewing early keeps it strong! For this test, let 6 weeks pass first.',true);if(st.back)return say('Already reviewed. The link is strong again.');
 st.str=MAXS-.5;st.back=true;st.hist.push([st.week,st.str]);say('One review and the link is strong again. Learning it back is quicker than the first time.')}
function tryPlan(j){const P=PLANS[+j];st.plan=+j;if(!st.tried.includes(+j))st.tried.push(+j);const left=PLANS.length-st.tried.length;
 say(`${P[0]}: ${P[2]}% remembered after 5 minutes, ${P[3]}% a week later.`+(left?` ${left} more to try.`:''))}
function sortCard(fact){const R=MYTHS[st.k];if(!R)return;if(fact!==!!R[1])return say((R[1]?'Not a myth. ':'Not a fact. ')+R[2],true);st.k++;st.done.push(R);say('✓ '+R[2])}
function pick(j){const C=NEXT[+j];if(!C[1]){st.oops=+j;return say(C[2],true)}st.oops=null;if(!st.got.includes(+j))st.got.push(+j);const left=3-st.got.length;say(C[2]+(left?` ${left} more to find.`:''))}
function fire(key){const i=A.step;if(i===0)practise();else if(i===1)key==='rev'?review():toWeek(st.week+1);else if(i===2)tryPlan(key);else if(i===3)sortCard(key==='fact');else if(i===4)pick(key)}
/* ---------- scenes ---------- */
function practiseScene(y){const h=A.H-y,B=blob(y+6,y+h*.62),a={x:A.W*.24,y:B.cy},b={x:A.W*.76,y:B.cy},r=A.narrow?26:30;link(a,b,st.str);
 if(grab&&grab.x!=null)seg(a.x,a.y,grab.x,grab.y,4,col('spark'),[4,5]);hit.push({kind:'from',...cell(a.x,a.y,r,'7 × 8',grab)},{kind:'to',...cell(b.x,b.y,r,'56',0)});
 const by=y+h*.7,bw=(A.W-40)/MAXS;write('Link strength',14,by-12,A.narrow?13:14,col('dim'),'left',800);
 for(let j=0;j<MAXS;j++)panel({x:20+j*bw,y:by,w:bw-6,h:22},j<st.str?col('link'):col('card'),col('edge'),1.5,5);
 wrap(st.reps?FEEL[st.reps-1]:'Not practised yet: a thin, weak link.',A.W-30,A.narrow?15:16).slice(0,2).forEach((s,j)=>write(s,A.W/2,by+44+j*22,A.narrow?15:16,col('ink'),'center',800))}
function fadeScene(y){const gx=40,gw=A.W-60,gy=y+20,gh=(A.H-y)*.5,px=w=>gx+w/WEEKS*gw,py=s=>gy+gh-s/MAXS*gh,k=g();
 seg(gx,gy+gh,gx+gw,gy+gh,2,col('edge'));seg(gx,gy,gx,gy+gh,2,col('edge'));write('strength',gx-4,gy-10,12,col('dim'),'left',800);
 seg(gx,py(FLOOR),gx+gw,py(FLOOR),1.5,col('edge'),[3,5]);k.strokeStyle=col('link');k.lineWidth=4;k.beginPath();st.hist.forEach(([w,s],j)=>j?k.lineTo(px(w),py(s)):k.moveTo(px(w),py(s)));k.stroke();
 st.hist.forEach(([w,s])=>disc(px(w),py(s),4,col('link')));if(st.back)write('review!',px(st.week),py(st.str)-14,13,col('ok'),'center',800);
 const ty=gy+gh+40;panel({x:gx,y:ty-5,w:gw,h:10},col('card'),col('edge'),1.5,5);for(let w=0;w<=WEEKS;w+=2)write(String(w),px(w),ty+20,12,col('dim'),'center',700);
 write('weeks with no practice',A.W/2,ty+40,13,col('dim'),'center',800);const mx=px(st.week);disc(mx,ty,15,col('sel'));write(String(st.week),mx,ty,13,'#ffffff','center',800);
 hit.push({kind:'track',x:gx-10,y:ty-26,w:gw+20,h:52});const a={x:A.W*.3,y:ty+80},b={x:A.W*.7,y:ty+80};if(ty+110<A.H){link(a,b,st.str);cell(a.x,a.y,16,'',0);cell(b.x,b.y,16,'',0)}}
function planScene(y){const cw=(A.W-28)/PLANS.length,ch=A.narrow?66:58,cy=A.H-ch-8;
 PLANS.forEach(([name,code],j)=>{const on=grab&&grab.key===String(j)&&grab.x!=null,b={x:on?grab.x-cw/2:10+j*(cw+4),y:on?grab.y-ch/2:cy,w:cw-4,h:ch},seen=st.tried.includes(j);
  panel(b,seen?col('okbg'):col('card'),on?col('sel'):seen?col('ok'):col('edge'),on?3.5:2.5,12);wrap(name,cw-14,A.narrow?13:14).slice(0,3).forEach((s,i,L)=>write(s,b.x+b.w/2,b.y+b.h/2+(i-(L.length-1)/2)*17,A.narrow?13:14,col('ink'),'center',800));
  hit.push({kind:'card',key:String(j),...b})});
 const top=y+8,bot=cy-34,gh=bot-top-20,gw=(A.W-50)/PLANS.length;hit.push({kind:'drop',x:0,y:top,w:A.W,h:bot-top});
 seg(30,bot,A.W-12,bot,2,col('edge'));[['5 min later',col('spark')],['1 week later',col('link')]].forEach(([s,ink],j)=>{panel({x:30+j*(A.W/2-10),y:top,w:14,h:14},ink,null,0,3);write(s,50+j*(A.W/2-10),top+7,12,col('dim'),'left',800)});
 PLANS.forEach((P,j)=>{const x=36+j*gw;write(['4 reads','3 reads, 1 test','1 read, 3 tests'][j],x+gw*.4,bot+14,12,col('dim'),'center',800);
  if(!st.tried.includes(j))return write('?',x+gw*.4,bot-22,20,col('dim'),'center',800);[P[2],P[3]].forEach((v,i)=>{const h=v/100*(gh-10),bx=x+i*gw*.4;
   panel({x:bx,y:bot-h,w:gw*.36,h},i?col('link'):col('spark'),st.plan===j?col('sel'):null,3,3);write(v+'%',bx+gw*.18,bot-h-9,12,col('ink'),'center',800)})})}
function mythScene(y){if(st.k>=MYTHS.length){write('All sorted ✓',A.W/2,y+30,18,col('ok'),'center',800);['Facts: brains change, taxi drivers, sleep','Myths: 10%, too old, born bad at maths'].forEach((s,j)=>write(s,A.W/2,y+64+j*26,A.narrow?14:16,col('ink'),'center',800));return}
 const bh=A.narrow?96:90,bw=(A.W-30)/2,by=A.H-bh-8;[['Myth',0],['Fact',1]].forEach(([n,f],j)=>{const b={x:10+j*(bw+10),y:by,w:bw,h:bh};panel(b,f?col('okbg'):col('badbg'),f?col('ok'):col('bad'),2.5,14);
  write(n,b.x+bw/2,b.y+24,20,col('ink'),'center',800);write(`${st.done.filter(r=>!!r[1]===!!f).length} here`,b.x+bw/2,b.y+56,14,col('dim'),'center',700);hit.push({kind:'bin',key:f?'fact':'myth',...b})});
 const R=MYTHS[st.k],L=wrap(R[0],A.W-80,A.narrow?16:18),ch=L.length*24+26,on=grab&&grab.x!=null,b={x:on?grab.x-(A.W-60)/2:30,y:on?grab.y-ch/2:y+Math.max(10,(by-y-ch)/2),w:A.W-60,h:ch};
 panel(b,col('card'),on?col('sel'):col('edge'),on?3.5:2.5,12);L.forEach((s,j)=>write(s,b.x+b.w/2,b.y+25+j*24,A.narrow?16:18,col('ink'),'center',800));write(`Card ${st.k+1} of ${MYTHS.length}`,A.W-14,b.y-10,12,col('dim'),'right',700);hit.push({kind:'card',key:'cur',...b})}
function mayaScene(y){const cols=A.narrow?2:3,n=Math.ceil(NEXT.length/cols),ch=A.narrow?54:56,cw=(A.W-20-8*(cols-1))/cols,top=A.H-8-n*(ch+8);
 NEXT.forEach(([s],j)=>{const on=grab&&grab.key===String(j)&&grab.x!=null,ok=st.got.includes(j),b={x:on?grab.x-cw/2:10+(j%cols)*(cw+8),y:on?grab.y-ch/2:top+Math.floor(j/cols)*(ch+8),w:cw,h:ch};
  panel(b,ok?col('okbg'):st.oops===j?col('badbg'):col('card'),on?col('sel'):ok?col('ok'):col('edge'),on?3.5:2.5,12);
  wrap((ok?'✓ ':'')+s,cw-12,A.narrow?13:14).slice(0,3).forEach((t,i,L)=>write(t,b.x+cw/2,b.y+ch/2+(i-(L.length-1)/2)*16,A.narrow?13:14,col('ink'),'center',800));hit.push({kind:'card',key:String(j),...b})});
 const pw=Math.min(170,A.W*.42),ph=top-y-20,pp={x:14,y:y+6,w:pw,h:ph};panel(pp,col('card'),col('edge'),2,8);write('Spelling test',pp.x+pw/2,pp.y+16,14,col('ink'),'center',800);
 const rh=Math.min(18,(ph-60)/10);for(let j=0;j<10;j++){const ry=pp.y+34+j*rh;seg(pp.x+12,ry+rh/2,pp.x+pw-40,ry+rh/2,1.5,col('edge'));write(j<4?'✓':'✗',pp.x+pw-22,ry+rh/2,14,j<4?col('ok'):col('bad'),'center',800)}
 write('4 / 10',pp.x+pw/2,pp.y+ph-14,18,col('bad'),'center',800);const nx=pw+28,nw=A.W-nx-12;write('Not yet!',nx+nw/2,y+24,22,col('link'),'center',800);
 write(`Maya's plan: ${st.got.length} of 3`,nx+nw/2,y+52,13,col('dim'),'center',800);st.got.forEach((j,i)=>wrap('✓ '+NEXT[j][0],nw,13).slice(0,2).forEach((t,r)=>write(t,nx,y+78+i*40+r*16,13,col('ok'),'left',800)));
 hit.push({kind:'drop',x:0,y,w:A.W,h:top-y})}
function quizScene(y){const B=blob(y+10,A.H-14),a={x:B.cx-B.rx*.5,y:B.cy},b={x:B.cx+B.rx*.5,y:B.cy},Q=QS[qi%QS.length]||QS[0];
 if(Q.show==='link'){link(a,b,MAXS);cell(a.x,a.y,22,'',1);cell(b.x,b.y,22,'',0)}if(Q.show==='fade'){link(a,b,FLOOR);cell(a.x,a.y,22,'',0);cell(b.x,b.y,22,'',0)}
 if(Q.show==='plan')PLANS.forEach((P,j)=>{const h=P[3]*(B.ry/60),x=B.cx-60+j*44;panel({x,y:B.cy+B.ry*.6-h,w:30,h},col('link'),null,0,3)});
 if(Q.show==='brain')for(let j=0;j<7;j++)disc(B.cx+Math.cos(j*.9)*B.rx*.55,B.cy+Math.sin(j*.9)*B.ry*.5,7,col('spark'))}
function draw(){hit=[];g().fillStyle=col('back');g().fillRect(0,0,A.W,A.H);const y=title(),i=Math.min(A.step,5);
 [practiseScene,fadeScene,planScene,mythScene,mayaScene,quizScene][i](y);A.fx.draw(g())}
/* ---------- pointer: drag a signal, slide the week marker, or drag a card ---------- */
function down(p){if(A.step>4)return false;const z=hit.slice().reverse().find(q=>within(p,q)&&q.kind!=='drop'&&q.kind!=='bin');if(!z)return false;
 if(A.step===1){if(z.kind==='track'){grab={track:1};move(p);return true}return false}
 if(A.step===0){grab={key:z.kind,x0:p.x,y0:p.y,x:null,y:null};return true}if(z.kind!=='card'||finished())return false;grab={key:z.key,x0:p.x,y0:p.y,x:null,y:null};return true}
function move(p){if(!grab)return;if(grab.track){const T=hit.find(q=>q.kind==='track');if(T)toWeek((p.x-T.x-10)/(T.w-20)*WEEKS);return}
 if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){const h=grab;grab=null;if(!h||h.track)return;if(A.step===0){A.redraw();if(h.x==null||hit.some(q=>q.kind==='to'&&within(p,q)))return practise();return say('Drag the signal all the way to the 56 cell, or tap Practise.',true)}
 if(h.x==null){if(A.step===3)return say('Drag the card into a box, or tap Myth or Fact below.');return fire(h.key)}if(A.step===3){const bin=hit.find(q=>q.kind==='bin'&&within(p,q));if(bin)return fire(bin.key);return say('Drop the card in the Myth box or the Fact box.',true)}
 if(hit.some(q=>q.kind==='drop'&&within(p,q)))return fire(h.key);say('Drop the card higher up, or just tap it.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){if(!pad)return;pad.innerHTML='';if(A.step>4)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};const i=A.step;
 if(!finished()){if(i===0)b('Practise 7 × 8 = 56',()=>fire());if(i===1){b('+1 week',()=>fire('wk'));b('Review',()=>fire('rev'))}if(i===2)PLANS.forEach((P,j)=>b(P[0],()=>fire(String(j))));
  if(i===3){b('Myth',()=>fire('myth'));b('Fact',()=>fire('fact'))}if(i===4)NEXT.forEach((C,j)=>b(C[0],()=>fire(String(j))))}b('Start again',()=>STEPS[i].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Practice makes links stronger, unused ones fade, testing yourself beats rereading, and brains change at every age.';
 if(tag==='fixed'||tag==='useup')m='Practice changes the brain: the links you use get stronger. You do not use up brain cells by learning.';
 if(tag==='stays'||tag==='gone')m='Unused links fade, but they rarely vanish. A review brings them back faster than learning them the first time.';
 if(tag==='reread'||tag==='once')m='Rereading feels easy, but a week later people who tested themselves remembered more: 61% against 40%.';
 if(tag==='ten'||tag==='sleep')m='The 10% idea is a myth. Brain scans show every part of the brain is used, awake or asleep.';
 if(tag==='stop'||tag==='clever')m='Brains change at every age. Adults of 60 who learned to juggle showed brain changes too.';
 if(tag==='bad'||tag==='easy')m='Not yet is not never. Practise the ones you got wrong, by testing yourself.';
 if(tag==='cram'||tag==='feel')m='Short practice spread over several days lasts longer than one big go.';
 if(tag==='born'||tag==='food')m='The memory area grew with years of practice finding routes, not from birth or food.';return m}
function nextQ(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function fresh(i){gen++;grab=null;for(const k in st)delete st[k];Object.assign(st,{reps:0,str:i===1?MAXS:0,week:0,hist:[[0,MAXS]],faded:false,back:false,tried:[],plan:null,k:0,done:[],got:[],oops:null,msg:null,err:false,check:()=>{}})}
function open(i){fresh(i);c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 st.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const r=gen,seq=[];
 if(i===0)for(let j=0;j<MAXS;j++)seq.push(practise);
 if(i===1){for(let w=1;w<=8;w++)seq.push(()=>toWeek(w));seq.push(review)}
 if(i===2)PLANS.forEach((P,j)=>seq.push(()=>tryPlan(j)));
 if(i===3)MYTHS.forEach(R=>seq.push(()=>sortCard(!!R[1])));
 if(i===4)NEXT.forEach((C,j)=>{if(C[1])seq.push(()=>pick(j))});
 seq.forEach((f,k)=>setTimeout(()=>{if(r===gen)f()},(k+1)*360))}
const STEPS=[
{h:'Practice changes your brain',p:'Your brain is made of billions of cells called neurons, joined by links.',
 predict:{q:'You practise 7 × 8 = 56 every day. Does your brain change?',opts:['No, only the answer gets quicker','Yes, the link you use gets stronger'],ans:1},
 task:'Practise 6 times',show:()=>demo(0),go:()=>open(0)},
{h:'Use it or lose it',p:'What happens to a strong link if you stop using it?',
 predict:{q:'You stop practising for 8 weeks. What happens to the link?',opts:['It stays just as strong','It fades, but a review brings it back'],ans:1},
 task:'Let 6 weeks pass, then review',show:()=>demo(1),go:()=>open(1)},
{h:'Test yourself, don\'t just reread',p:'Students learned a page of facts in 4 sessions, then were tested later.',
 predict:{q:'Which plan helps people remember most a week later?',opts:['Read it 4 times','Read once, test 3 times'],ans:1},
 task:'Try all 3 plans',show:()=>demo(2),go:()=>open(2)},
{h:'Myth or fact?',p:'Scientists have tested these ideas with brain scans.',
 task:'Sort all 6 cards',show:()=>demo(3),go:()=>open(3)},
{h:'Not yet',p:'A low score tells you what to practise next. It is not the end.',
 predict:{q:'Maya got 4 of 10 spellings. What helps her most?',opts:['Telling herself she is bad at spelling','Testing herself on the words she got wrong'],ans:1},
 task:'Pick the 3 things that help',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{fresh(5);nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.45,draw:()=>draw(),onStep:Z=>{qbox.hidden=Z.step!==5;pad.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Brain practice buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);fresh(0);
  A.gest({down,move,up});controls()}}).start()})})();
