/* Flagship – Moved, not changed: still the same number (conservation) (Maths, ages 4-6).
   Scenes: spread out or push together a matched blue row; naughty teddy piles, stacks, rings or steals counters (tap
   to count only to check); pour juice into a tall glass, a wide bowl or two cups; roll, flatten or cut dough (teddy
   pinches some once); sort cards into Same number or Changed. Every canvas action has a button twin and every result
   is read out. Data and sources: conserve_art.js. */
(()=>{const {TONE,FONT,SPREAD,TEDDY,POUR,ROLL,SORT,HEAD,SAY,DONE,QS}=CNSKIT;
VIS.reg('flagconserve',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,hold=null,zones=[];const S={};
const tone=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const ROUNDS=[SPREAD,TEDDY,POUR,ROLL,SORT],round=()=>{const L=ROUNDS[A.step];return L&&L[S.i]};
const WORDS=[['Red has more','Same number','Blue has more'],['Left has more','Same amount','Right has more']];
const answerWords=()=>A.step<2?WORDS[0]:WORDS[1];
const rad=()=>Math.max(13,Math.min(22,A.W/24));
/* has every round of this scene been answered? */
function allAnswered(){return A.step<5&&S.i>=ROUNDS[A.step].length}
/* tell the learner: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,slip){S.note=t;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- the start of each round ---------- */
function setUp(){const r=round();S.ready=false;S.cr=[];S.cb=[];S.t=0;S.s=0;S.card=null;if(!r)return;
 if(A.step===0){S.blue=matched(r.n)}
 if(A.step===1||(A.step===3&&r.to==='pinch')){S.ready=true;if(A.step===3)S.s=1}}
/* u positions (fractions of the width) for a row of n matched to the red row */
function matched(n){return rowAt(n,3.2)}
/* u positions for n counters spaced k radii apart */
function rowAt(n,k){const g=k*rad()/A.W;return Array.from({length:n},(_,j)=>.5+(j-(n-1)/2)*g)}
const span=L=>Math.max(...L)-Math.min(...L);
/* scene 0: has the blue row been moved far enough to look different? */
function rowChanged(){const r=round(),red=span(matched(r.n)),b=span(S.blue);return r.act==='spread'?b>=red*1.35:b<=red*.7}
function moveRow(){const r=round();if(!r||A.step!==0)return;S.blue=rowAt(r.n,r.act==='spread'?Math.min(4.6,(A.W-50)/rad()/(r.n-1)):2.05);afterMove()}
function afterMove(){if(!S.ready&&rowChanged()){S.ready=true;tell(round().act==='spread'?'Now the blue row is longer. Who has more? Tap an answer.':'Now the blue row is shorter. Who has more? Tap an answer.')}else A.redraw()}
/* scene 1: count one counter (or all of them) to check */
function countOne(side,j){const L=side==='r'?S.cr:S.cb;if(L.includes(j))return;L.push(j);const r=round(),tot=side==='r'?r.n:blueCount(r);
 tell(`${side==='r'?'Red':'Blue'}: ${L.length}${L.length===tot?`. That is all ${tot}.`:''}`)}
function countAll(){const r=round();if(!r||A.step!==1)return;S.cr=[...Array(r.n).keys()];S.cb=[...Array(blueCount(r)).keys()];tell(`Red: ${r.n}. Blue: ${blueCount(r)}.`)}
const blueCount=r=>r.trick==='steal'?r.n-1:r.n;
/* scene 2: pour the right glass */
function pour(){if(A.step!==2||S.ready)return;S.ready=true;A.tween(S,{t:1},700,'io',()=>A.redraw());tell(`Poured into ${round().name}. Who has more juice? Tap an answer.`)}
/* scene 3: change the right ball of dough; a drag sets how far it has gone */
function shape(k){const r=round();if(A.step!==3||!r||r.to==='pinch'||S.ready)return;S.s=Math.min(1,Math.max(S.s,k));if(S.s>=1){S.ready=true;
 tell({snake:'Rolled into a long snake.',flat:'Squashed flat like a pancake.',bits:'Cut into bits.'}[r.to]+' Who has more dough? Tap an answer.')}else A.redraw()}
/* an answer: 0 left or red, 1 the same, 2 right or blue */
function answer(k){const r=round();if(!r||A.step>3)return;
 if(!S.ready)return tell(['First drag the blue counters to move them.','','First pour the juice: drag the right glass.','First drag across the right ball of dough.'][A.step],true);
 if(k===r.ans){S.i++;const msg=r.ans===1?(A.step<2?'Yes! Same number: nothing was added or taken away.':'Yes! Same amount: nothing was added or taken away.'):A.step===1?'Yes! Teddy took one away, so red has more.':'Yes! Teddy took some away, so the left ball has more.';setUp();return tell(msg)}
 tell(k===1?r.same:r.fb[k===0?0:1],true)}
/* scene 4: put the card in a box */
function sortCard(k){const r=round();if(!r||A.step!==4)return;if(k===r[1]){S.i++;setUp();return tell(k?`${r[0]}: changed. Adding or taking away changes how many.`:`${r[0]}: still the same. Nothing was added or taken away.`)}
 tell(k?`${r[0]} only moves things. Nothing is added or taken away, so it is the same.`:`${r[0]} changes how many: something is ${/Add/.test(r[0])?'added':'taken away'}.`,true)}
/* ---------- drawing ---------- */
function box(z,fill,edge,lw,rr){A.paint.rrect(z.x,z.y,z.w,z.h,rr||12);X().fillStyle=fill;X().fill();if(edge){X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}}
function text(t,x,y,px,cl,al,wt){const k=X();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=cl||tone('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function header(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=allAnswered(),t=A.step===5?'Challenge: is it still the same?':won?DONE[i]:HEAD[i],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?tone('goodbg'):tone('card'),won?tone('good'):tone('rim'),won?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.note&&!won&&A.step<5){lines(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,S.slip?tone('warn'):tone('good'),'left',700);y+=px+3});y+=2}return y}
function counter(x,y,r,side,num){A.paint.ball(x,y,r,tone(side==='r'?'red':'blue'));if(num){text(String(num),x,y+1,r*1.05,'#ffffff')}
 zones.push({kind:'ctr',side,x:x-r,y:y-r,w:2*r,h:2*r})}
function disc(x,y,r,num){const k=X();k.fillStyle=tone('blue');k.beginPath();k.ellipse(x,y,r,r*.45,0,0,7);k.fill();k.strokeStyle=tone('bg');k.lineWidth=2;k.stroke();if(num)text(String(num),x,y+1,r*.5,'#ffffff')}
/* blue counter places for a teddy trick, centred at (cx, cy) */
function layout(kind,n,cx,cy,r){const P=[];
 if(kind==='pile'){const per=Math.ceil(n/2);for(let j=0;j<n;j++){const row=j<per?0:1,m=row?n-per:per,q=row?j-per:j;P.push([cx+(q-(m-1)/2)*r*2.05,cy+(row?-r*1.7:r*.1)])}}
 else if(kind==='ring'){const R=r*2.5;for(let j=0;j<n;j++){const a=-Math.PI/2+j*2*Math.PI/n;P.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}}
 else if(kind==='push'){for(let j=0;j<n;j++)P.push([cx+(j-(n-1)/2)*r*2.05,cy])}
 else{const g=kind==='spread'?Math.min(r*3.8,(A.W-60)/Math.max(1,n-1)):r*2.9;for(let j=0;j<n;j++)P.push([cx+(j-(n-1)/2)*g,cy])}return P}
function teddy(x,y,s){const k=X();k.fillStyle=tone('bear');[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.32,y-s*.3,s*.16,0,7);k.fill()});k.beginPath();k.arc(x,y,s*.38,0,7);k.fill();
 k.fillStyle='#fde68a';k.beginPath();k.ellipse(x,y+s*.1,s*.17,s*.12,0,0,7);k.fill();k.fillStyle='#111827';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.14,y-s*.07,s*.04,0,7);k.fill()});
 k.beginPath();k.arc(x,y+s*.06,s*.05,0,7);k.fill();text('Teddy',x,y+s*.55,13,tone('soft'),'center',700)}
function rows(y0,y1,red,blueN,kind,uList){const r=rad(),yr=y0+(y1-y0)*.25,yb=y0+(y1-y0)*.68;text('Red',8,yr-r-8,13,tone('soft'),'left',700);text('Blue',8,yb-r-10,13,tone('soft'),'left',700);
 matched(red).forEach((u,j)=>counter(u*A.W,yr,r,'r',S.cr&&A.step===1?(S.cr.indexOf(j)+1||0):0));
 if(uList)uList.forEach((u,j)=>counter(u*A.W,yb,r,'b',0));
 else if(kind==='tower'){const d=r*.9;for(let j=0;j<blueN;j++){const y=yb+r*1.6-j*d;disc(A.W/2,y,r*1.5,A.step===1?(S.cb.indexOf(j)+1||0):0);zones.push({kind:'ctr',side:'b',j,x:A.W/2-r*1.5,y:y-d/2,w:r*3,h:d})}}
 else layout(kind,blueN,A.W/2,yb,r).forEach(([x,y],j)=>{counter(x,y,r,'b',A.step===1&&S.cb?(S.cb.indexOf(j)+1||0):0);zones[zones.length-1].j=j});
 zones.filter(z=>z.side==='r').forEach((z,j)=>{if(z.j==null)z.j=j})}
/* a glass, bowl or cup: w wide and h tall, standing on the line y, filled to `fill` (area) */
function vessel(x,y,w,h,fill,id){const k=X(),lvl=Math.min(h-3,fill/w);k.fillStyle=tone('juice');k.fillRect(x-w/2+2,y-lvl,w-4,lvl);
 k.strokeStyle=tone('glass');k.lineWidth=3;k.beginPath();k.moveTo(x-w/2,y-h);k.lineTo(x-w/2,y);k.lineTo(x+w/2,y);k.lineTo(x+w/2,y-h);k.stroke();if(id)zones.push({kind:id,x:x-w/2-8,y:y-h-8,w:w+16,h:h+16})}
function juice(y0,y1,to,t,dragAt){const base=y1-26,gw=Math.min(90,A.W*.17),gh=(y1-y0)*.55,V=gw*gh*.45,tl=to==='tall',bw=to==='bowl';
 vessel(A.W*.2,base,gw,gh,V);text('Left',A.W*.2,base+14,13,tone('soft'),'center',700);
 const bx=dragAt?dragAt.x:A.W*.5,by=dragAt?dragAt.y+gh/2:base;if(t<1)vessel(bx,by,gw,gh,V*(1-t),'glass');
 if(tl)vessel(A.W*.8,base,gw*.5,gh*1.05,V*t,'target');else if(bw)vessel(A.W*.79,base,gw*2.1,gh*.42,V*t,'target');
 else{vessel(A.W*.71,base,gw*.78,gh*.5,V*t/2,'target');vessel(A.W*.89,base,gw*.78,gh*.5,V*t/2,'target')}
 text(t>=1?'Right':'Pour here',A.W*.8,base+14,13,tone('soft'),'center',700)}
function dough(y0,y1,to,s){const k=X(),R=Math.min(46,A.W*.11,(y1-y0)*.22),cy=y1-R-30,lx=A.W*.28,rx=A.W*.7,blob=(x,y,a,b)=>{k.fillStyle=tone('dough');k.beginPath();k.ellipse(x,y,a,b,0,0,7);k.fill();k.strokeStyle=tone('ink');k.lineWidth=2;k.stroke()};
 [lx,rx].forEach(x=>{k.fillStyle=tone('line');k.fillRect(x-R*1.5,cy+R+8,R*3,5)});text('Left',lx,cy+R+26,13,tone('soft'),'center',700);text('Right',rx,cy+R+26,13,tone('soft'),'center',700);
 blob(lx,cy,R,R);const big=Math.min(3,(A.W*.27)/R);
 if(to==='snake'){const f=1+(big-1)*s,w=R*2*f,h=R*2/f;k.fillStyle=tone('dough');A.paint.rrect(rx-w/2,cy+R-h,w,h,h/2);k.fill();k.strokeStyle=tone('ink');k.lineWidth=2;k.stroke()}
 else if(to==='flat'){const f=1+.9*s,a=R*f,b=R/f;blob(rx,cy+R-b,a,b);k.strokeStyle=tone('ink');k.beginPath();k.ellipse(rx,cy+R-b*1.25,a*.8,b*.45,0,0,7);k.stroke()}
 else if(to==='bits'){const n=1+Math.round(s*4);if(n===1)blob(rx,cy,R,R);else{const q=R/Math.sqrt(n);for(let j=0;j<n;j++)blob(rx+(j-(n-1)/2)*q*2.4,cy+R-q,q,q)}}
 else{blob(rx,cy+R*.15,R*.85,R*.85);teddy(A.W*.88,y0+40,46);blob(A.W*.88-36,y0+52,R*.3,R*.3)}
 zones.push({kind:'dough',x:rx-R*1.6,y:cy-R*1.6,w:R*3.2,h:R*3.2})}
function answerButtons(){const ws=answerWords(),n=3,gap=8,h=A.narrow?58:60,w=(A.W-24-gap*2)/n,y=A.H-h-10;ws.forEach((t,j)=>{const z={x:12+j*(w+gap),y,w,h};box(z,tone('pickbg'),tone('pick'),2.5);
 const L=lines(t,w-10,A.narrow?14:16);L.forEach((s,q)=>text(s,z.x+w/2,y+h/2+(q-(L.length-1)/2)*18,A.narrow?14:16,tone('ink')));zones.push({kind:'ans',k:j,...z})});return y}
function finishedList(y,L){const px=A.narrow?15:17;text('All done ✓',A.W/2,y+18,19,tone('good'));L.flatMap(t=>lines(t,A.W-28,px)).forEach((t,j)=>text(t,A.W/2,y+52+j*(px+10),px))}
function sortScene(y){if(S.i>=SORT.length)return finishedList(y,['Same: spread, pile, push together, pour, roll.','Changed: add one, eat one, give one away.']);const r=SORT[S.i],bw=(A.W-36)/2,bh=A.narrow?84:92,by=A.H-bh-12;
 [['Same number',0],['Changed',1]].forEach(([t,k],j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:bh};box(z,tone('card'),tone('pick'),3);text(t,z.x+bw/2,by+bh/2,A.narrow?17:19,tone('ink'));zones.push({kind:'bin',k,...z})});
 const cw=Math.min(300,A.W-60),ch=74,at=hold&&hold.x!=null?{x:hold.x-cw/2,y:hold.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...at,w:cw,h:ch};box(z,tone('goodbg'),tone('rim'),2.5);
 lines(r[0],cw-20,A.narrow?18:20).forEach((s,q,L)=>text(s,z.x+cw/2,z.y+ch/2+(q-(L.length-1)/2)*24,A.narrow?18:20));zones.push({kind:'card',...z});text(`${S.i+1} of ${SORT.length}`,A.W-12,y+6,14,tone('soft'),'right',700)}
function scene(y){const s=A.step,r=round();if(allAnswered())return finishedList(y,DONE[s].split('. ').map(t=>t.replace(/\.?$/,'.')));if(s===4)return sortScene(y);const yb=answerButtons()-8;
 text(`${S.i+1} of ${ROUNDS[s].length}`,A.W-12,y+6,14,tone('soft'),'right',700);
 if(s===0)rows(y,yb,r.n,r.n,null,S.blue);
 if(s===1){rows(y,yb,r.n,blueCount(r),r.trick==='steal'?'spread':r.trick);teddy(A.W-34,y+44,44);if(r.trick==='steal'){A.paint.ball(A.W-34,y+84,rad()*.8,tone('blue'))}}
 if(s===2)juice(y+10,yb,r.to,S.t,hold&&hold.kind==='glass'&&hold.x!=null?hold:null);
 if(s===3)dough(y,yb,r.to,S.s)}
function quizPic(y){const Q=QS[qi%QS.length]||QS[0],P=Q.pic,y1=A.H-14;if(P.k==='rows'){const was=S.cr;S.cr=null;rows(y,y1,P.r,P.b,P.lay);S.cr=was}if(P.k==='glass')juice(y,y1,P.to,1);if(P.k==='dough')dough(y,y1,P.to,1)}
function draw(){zones=[];X().fillStyle=tone('bg');X().fillRect(0,0,A.W,A.H);const y=header();A.step===5?quizPic(y):scene(y);A.fx.draw(X())}
/* ---------- pointer: drag counters, glass, dough or card; tap answers ---------- */
function down(p){if(A.step>4||allAnswered())return false;const z=zones.slice().reverse().find(q=>inside(p,q));if(!z)return false;
 if(A.step===0&&z.kind==='ctr'&&z.side==='b'){const r=rad();let best=-1,d=1e9;S.blue.forEach((u,j)=>{const e=Math.abs(u*A.W-p.x);if(e<d){d=e;best=j}});if(d>r*1.6)return false;hold={kind:'ctr',j:best,x0:p.x,y0:p.y,x:null};return true}
 hold={kind:z.kind,z,x0:p.x,y0:p.y,x:null,y:null,s0:S.s};return true}
function move(p){if(!hold)return;if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<10)return;hold.x=p.x;hold.y=p.y;
 if(hold.kind==='ctr'){S.blue[hold.j]=Math.max(.05,Math.min(.95,p.x/A.W));return afterMove()}
 if(hold.kind==='dough'){const r=round(),R=Math.min(46,A.W*.11);if(r.to==='snake')shape(hold.s0+Math.abs(p.x-hold.x0)/(A.W*.22));else if(r.to==='flat')shape(hold.s0+Math.max(0,p.y-hold.y0)/(R*1.4))}
 A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;const z=h.z,tap=h.x==null;
 if(h.kind==='ans')return tap&&answer(z.k);
 if(h.kind==='ctr'&&A.step===1)return tap&&countOne(z.side,z.j);
 if(h.kind==='ctr')return A.redraw();
 if(h.kind==='glass'){if(tap||p.x>A.W*.62)return pour();A.redraw();return tell('Drop the glass over the empty one on the right.',true)}
 if(h.kind==='dough'){if(tap&&round().to==='bits')return shape(S.s+.34);if(tap&&!S.ready)return tell(round().to==='snake'?'Drag left or right across the dough to roll it.':'Drag down on the dough to squash it.',true);return A.redraw()}
 if(h.kind==='bin')return tap&&sortCard(z.k);
 if(h.kind==='card'){if(tap)return A.redraw();const bin=zones.find(q=>q.kind==='bin'&&inside(p,q));if(bin)return sortCard(bin.k);A.redraw();return tell('Drop the card in a box.',true)}
 A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const s=A.step,r=round();if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(r&&s===0)add(r.act==='spread'?'Spread the blue row out':'Push the blue row together',moveRow);
 if(r&&s===1)add('Count both groups',countAll);
 if(r&&s===2)add(`Pour into ${r.name}`,pour);
 if(r&&s===3&&r.to!=='pinch')add({snake:'Roll it into a snake',flat:'Squash it flat',bits:'Cut it into bits'}[r.to],()=>shape(1));
 if(r&&s<4)answerWords().forEach((t,k)=>add(t,()=>answer(k)));
 if(r&&s===4){add('Same number',()=>sortCard(0));add('Changed',()=>sortCard(1))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Ask: was anything added or taken away? If not, it is the same.';
 if(tag==='long')m='Longer does not mean more. The counters only moved, so the number is the same.';
 if(tag==='dense')m='Close together does not mean more or fewer. Nothing was added or taken away.';
 if(tag==='tall')m='The juice is higher because the glass is thin. Nothing was added: same amount.';
 if(tag==='wide')m='Wider does not mean more. It is the same, just a different shape.';
 if(tag==='pieces')m='More pieces is not more. Put them back together: it is the same amount.';
 if(tag==='small')m='Small pieces are still all of it. Nothing was taken away.';
 if(tag==='recount')m='No need to count again. Moving things does not change how many: nothing was added or taken away.';
 if(tag==='changed')m='One was added. Adding changes the number, so blue has more now.';
 if(tag==='short')m='Red still has 5. Blue had 5 and got one more: 6.';
 if(tag==='long2')m='The snake is longer, but it is the same dough. Roll it back into a ball and see.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label','Challenge picture. '+Q.q);A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{i:0,note:null,slip:false,cr:[],cb:[],t:0,s:0,blue:[],test:()=>{}})}
function open(i){reset();setUp();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&allAnswered()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: do each move, then give the right answer */
function demo(i){STEPS[i].go();const g=gen,L=ROUNDS[i],moves=[];
 L.forEach(r=>{if(i===0)moves.push(moveRow);if(i===1)moves.push(countAll);if(i===2)moves.push(pour);if(i===3&&r.to!=='pinch')moves.push(()=>shape(1));moves.push(i===4?()=>sortCard(r[1]):()=>answer(r.ans))});
 moves.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*330))}
const STEPS=[
{h:'Spread out, pushed together',p:'Two rows with the same number. Move the blue counters and look again.',
 predict:{q:'Red has 5 and blue has 5. If we spread the blue row out, who has more?',opts:['Blue: its row is longer','The same'],ans:1},
 task:'Answer both rows',show:()=>demo(0),go:()=>open(0)},
{h:'Naughty teddy',p:'Teddy moves the blue counters. Did teddy add any, or take any away?',
 predict:{q:'Teddy piles up 5 blue counters. Do you need to count them again?',opts:['Yes: a pile might change it','No: nothing was added or taken away'],ans:1},
 task:'Answer all 4',show:()=>demo(1),go:()=>open(1)},
{h:'Pour the juice',p:'The same rule works for juice. Pour it and look at the two.',
 predict:{q:'We pour one glass into a tall thin glass. Which has more juice?',opts:['The tall glass: the juice is higher','The same'],ans:1},
 task:'Answer all 3',show:()=>demo(2),go:()=>open(2)},
{h:'Roll the dough',p:'Two balls of dough, the same size. Change one and look again.',
 predict:{q:'We roll one ball into a long snake. Which has more dough?',opts:['The snake: it is longer','The same'],ans:1},
 task:'Answer all 4',show:()=>demo(3),go:()=>open(3)},
{h:'Same or changed?',p:'Moving keeps the number the same. What changes it?',
 task:'Sort all 8 cards',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
