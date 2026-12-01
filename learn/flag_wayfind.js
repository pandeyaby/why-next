/* Flagship – Finding the way: landmarks on a route (Mathematics, Geometry, ages 4-5; Development Matters 2021,
   'Describe a familiar route'). Six scenes: walk Pip along a road on a map from above and see the landmarks pass;
   tap them in order; tap them in the opposite order for the way home (routes are often not reversed exactly:
   Cornell, Heth and Rowat 1992); sort things that stay put from things that move; choose the way at two turns by
   the landmark noticed there (Cornell, Heth and Broda 1989); and find balls behind, in front of and next to things.
   Not flagabove (views from above), flagturn (quarter turns) or flaglooksay (where a hidden thing is). Data and
   pictures: wayfind_art.js. */
(()=>{const W=WFKIT,{ROAD,MARKS,THINGS,FORKS,BALLS,ASKS,QS,STORY,SEE,WIN,DARKTX,PALE,GOOD,BAD,LINE,PICK,FONT,rr,lines,dot,art}=W;
/* the reply for a wrong challenge answer names the slip it shows */
function hintFor(kind){let m='Think about the landmarks and the order you passed them.';
 if(kind==='same')m='The way home passes the same landmarks back to front. The last one you passed is the first one you see.';
 if(kind==='moves')m='Pick something that stays in the same place. Cats, cars and puddles can be gone next time.';
 if(kind==='turn')m='At a turn, look for the landmark you noticed there. It shows which way to go.';
 if(kind==='word')m='Behind means at the back, a bit hidden. In front of means at the front, where you see it all.';
 return m}
VIS.reg('flagwayfind',c=>{c.fig.classList.add('young');
let A,row,quiz,qn=-1,epoch=0,carry=null,zones=[];const V={};
const PHASE=['walk','order','home','sort','fork','ball','quiz'];
const within=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
/* speak a result: live text, canvas label, buttons and the step goal all follow it */
function tell(text,oops){V.note=text;V.oops=!!oops;c.say(text);A.cv.setAttribute('aria-label',text);fillRow();A.redraw();V.goal()}
/* ---- road maths: lengths in map fractions ---- */
const legs=ROAD.slice(1).map((p,i)=>Math.hypot(p[0]-ROAD[i][0],p[1]-ROAD[i][1])),total=legs.reduce((a,b)=>a+b,0);
function along(t){let d=Math.max(0,Math.min(1,t))*total;for(let i=0;i<legs.length;i++){if(d<=legs[i]||i===legs.length-1){const u=Math.min(1,d/legs[i]),a=ROAD[i],b=ROAD[i+1];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}d-=legs[i]}}
function nearestT(fx,fy){let best=0,bd=9,run0=0;legs.forEach((L,i)=>{const a=ROAD[i],b=ROAD[i+1];for(let s=0;s<=20;s++){const u=s/20,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,d=Math.hypot(x-fx,y-fy);if(d<bd){bd=d;best=(run0+L*u)/total}}run0+=L});return{t:best,d:bd}}
/* ---- 1: walk ---- */
function walkTo(t){if(V.far>=1)return;const before=MARKS.filter(M=>M.at<=V.far).length;V.t=t;V.far=Math.max(V.far,t);const now=MARKS.filter(M=>M.at<=V.far);
 if(V.far>=.98){V.far=1;V.t=1;A.sound.pop();return tell('The park! Pip passed four landmarks on the way.',false)}
 if(now.length>before){A.sound.tick();const M=now[now.length-1];tell(`Pip passes the ${M.t.toLowerCase()}.${M.turn?' Pip turns here.':''}`,false)}else A.redraw()}
function stepOn(){const nxt=MARKS.find(M=>M.at>V.far+.001);walkTo(nxt?nxt.at+.01:1)}
/* ---- 2 and 3: tap landmarks in order (seq = the order wanted) ---- */
function tapMark(i,seq,list){if(list.includes(i))return;const want=seq[list.length];
 if(i!==want){V.miss=i;A.sound.miss();const back=seq[0]===3;
  return tell(back&&i===0?'The red door was first on the way to the park. Going home, it comes last.':back?`Not yet. Going home, start at the park end. What does Pip pass first?`:`Pip passed the ${MARKS[i].t.toLowerCase()} later. What came before it?`,true)}
 list.push(i);V.miss=null;A.sound.pop();tell(`${list.length}. ${MARKS[i].t}.${list.length<4?'':' All four in order!'}`,false)}
const GO=[0,1,2,3],BACK=[3,2,1,0];
/* ---- 4: sort things that stay from things that move ---- */
function sortThing(i,bin){if(V.sorted[i]!=null)return;const T=THINGS[i];V.held=null;
 if((bin==='stay')!==!!T.stay){V.miss=i;A.sound.miss();return tell(T.stay?`A ${T.t.toLowerCase()} stays in the same place, so it is a good landmark.`:T.why,true)}
 V.sorted[i]=bin;V.miss=null;A.sound.pop();tell(T.stay?`Yes: the ${T.t.toLowerCase()} stays put.`:`Yes: ${T.why}`,false)}
/* ---- 5: choose a way at two turns ---- */
function chooseWay(side){if(V.fork>=FORKS.length)return;const F=FORKS[V.fork],name=k=>({tree:'big tree',bin:'bin',lamp:'lamp post',bench:'bench'})[k];
 if(side!==F.go){V.miss=side;A.sound.miss();return tell(`That way starts at the ${name(F[side])}. Pip did not turn at the ${name(F[side])}. Look for the landmark Pip saw at this turn.`,true)}
 V.fork++;V.miss=null;A.sound.pop();tell(V.fork<FORKS.length?`Yes: Pip turns at the ${name(F[side])}. On to the next turn.`:'Yes: Pip turns at the bench, and there is the park!',false)}
/* ---- 6: find the ball from the words ---- */
function pickBall(b){if(V.ask>=ASKS.length)return;const want=ASKS[V.ask],B=BALLS[b],nm={tree:'big tree',postbox:'postbox',bench:'bench'};
 if(b!==want.want){V.miss=b;A.sound.miss();return tell(`That ball is ${B.how} the ${nm[B.near]}. ${want.q}`,true)}
 V.ask++;V.miss=null;A.sound.pop();tell(`Yes: ${B.how} the ${nm[B.near]}.${V.ask<ASKS.length?' '+ASKS[V.ask].q:''}`,false)}
/* ---- drawing ---- */
function head(text,ok){const g=A.ctx,dk=A.col.dark,px=A.narrow?16:18,font=`800 ${px}${FONT}`,ls=lines(g,text,A.W-40,font),step=px*1.3,h=ls.length*step+16;
 g.fillStyle=ok?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=ok?GOOD:LINE;g.lineWidth=ok?2.5:1.2;g.stroke();
 g.fillStyle=dk?PALE:DARKTX;g.textAlign='left';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,20,16+i*step));let y=8+h+8;
 if(V.note&&!ok){const f2=`700 ${px-1}${FONT}`,l2=lines(g,V.note,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=V.oops?(dk?'#fca5a5':BAD):(dk?'#86efac':GOOD);l2.forEach((s,i)=>g.fillText(s,15,y+i*(px+3)));y+=l2.length*(px+3)+6}
 return y}
function tile(z,look){const g=A.ctx,dk=A.col.dark;g.fillStyle=look==='no'?(dk?'#450a0a':'#fee2e2'):look==='yes'?(dk?'#14532d':'#dcfce7'):look==='sel'?(dk?'#172554':'#dbeafe'):(dk?'#1e293b':'#f8fafc');
 rr(g,z.x,z.y,z.w,z.h,14);g.fill();g.strokeStyle=look==='no'?BAD:look==='yes'?GOOD:look==='sel'?PICK:LINE;g.lineWidth=look?3:1.5;g.stroke()}
function words(t,x,y,w,px,heavy){const g=A.ctx;g.font=`${heavy?800:700} ${px}${FONT}`;g.fillStyle=A.col.dark?PALE:DARKTX;g.textAlign='center';g.textBaseline='top';lines(g,t,w-8,g.font).slice(0,2).forEach((s,i)=>g.fillText(s,x,y+i*(px+3)))}
function grid(n,cols,top,bottom,most){const r=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(most,(bottom-top-gap*(r-1))/r);return[...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
let MAP=null;const toPx=(fx,fy)=>[MAP.x+fx*MAP.w,MAP.y+fy*MAP.h];
function drawMap(top){const g=A.ctx,dk=A.col.dark;MAP={x:12,y:top+4,w:A.W-24,h:A.H-top-14};g.fillStyle=dk?'#14532d':'#dcfce7';rr(g,MAP.x,MAP.y,MAP.w,MAP.h,14);g.fill();
 const s=Math.min(MAP.w,MAP.h);g.strokeStyle=dk?'#64748b':'#cbd5e1';g.lineWidth=s*.08;g.lineCap='round';g.lineJoin='round';g.beginPath();ROAD.forEach((p,i)=>{const[x,y]=toPx(p[0],p[1]);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();
 g.strokeStyle=dk?'#fde047':'#a16207';g.lineWidth=s*.016;g.setLineDash([s*.03,s*.03]);g.beginPath();for(let k=0;k<=60;k++){const[fx,fy]=along(Math.min(V.far,k/60)),[x,y]=toPx(fx,fy);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.setLineDash([]);
 const[hx,hy]=toPx(ROAD[0][0],ROAD[0][1]),[px,py]=toPx(ROAD[3][0],ROAD[3][1]);art(g,'home',hx+s*.12,hy-s*.02,s*.14,dk);art(g,'park',px-s*.1,py+s*.01,s*.16,dk);
 MARKS.forEach(M=>{const[fx,fy]=along(M.at),[x,y]=toPx(fx+M.dx,fy+M.dy),seen=M.at<=V.far;if(seen){g.fillStyle=dk?'#166534':'#bbf7d0';g.beginPath();g.arc(x,y,s*.085,0,7);g.fill()}art(g,M.k,x,y,s*.13,dk);
  g.font=`700 ${A.narrow?12:14}${FONT}`;const tw=g.measureText(M.t).width+10;g.fillStyle=dk?'#0f172a':'#ffffff';rr(g,x-tw/2,y+s*.07,tw,A.narrow?17:19,8);g.fill();g.fillStyle=dk?PALE:DARKTX;g.textAlign='center';g.textBaseline='top';g.fillText(M.t,x,y+s*.07+2)});
 const[fx,fy]=along(V.t),[x,y]=toPx(fx,fy);g.fillStyle=dk?'#0f172a':'#ffffff';g.beginPath();g.arc(x,y,s*.06,0,7);g.fill();g.strokeStyle=PICK;g.lineWidth=3;g.stroke();art(g,'pip',x,y+s*.005,s*.09,dk);
 zones.push({x:x-30,y:y-30,w:60,h:60,grab:1})}
function drawCards(top,seq,list){const zs=grid(4,A.narrow?2:4,top+4,A.H-12,180),show=[2,0,3,1];
 zs.forEach((z,k)=>{const i=show[k],n=list.indexOf(i);tile(z,n>=0?'yes':V.miss===i?'no':'');art(A.ctx,MARKS[i].k,z.x+z.w/2,z.y+z.h*.42,Math.min(z.w,z.h)*.5,A.col.dark);words(MARKS[i].t,z.x+z.w/2,z.y+z.h*.76,z.w,A.narrow?14:16,1);
  if(n>=0){const g=A.ctx;g.fillStyle=GOOD;g.beginPath();g.arc(z.x+22,z.y+22,15,0,7);g.fill();g.fillStyle='#ffffff';g.font=`800 16${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n+1),z.x+22,z.y+23)}
  zones.push({...z,tap:()=>tapMark(i,seq,list)})})}
function drawSort(top){const mid=top+(A.H-top)*.5,bins=grid(2,2,mid+8,A.H-12,200),left=THINGS.map((_,i)=>i).filter(i=>V.sorted[i]==null),zs=grid(Math.max(left.length,1),3,top+4,mid-4,140);
 [['stay','Stays put'],['move','Can move']].forEach(([b,t],k)=>{const z=bins[k];tile(z,carry&&within(carry,z)?'sel':'');words(t,z.x+z.w/2,z.y+8,z.w,A.narrow?15:17,1);
  THINGS.forEach((T,i)=>{if(V.sorted[i]!==b)return;const n=THINGS.filter((_,j)=>j<i&&V.sorted[j]===b).length;art(A.ctx,T.k,z.x+z.w*(.2+.3*(n%3)),z.y+z.h*.62,Math.min(z.w*.26,z.h*.4),A.col.dark)});
  zones.push({...z,bin:b,tap:()=>V.held!=null&&sortThing(V.held,b)})});
 left.forEach((i,k)=>{const z=zs[k];if(carry&&carry.i===i)return;tile(z,V.miss===i?'no':V.held===i?'sel':'');art(A.ctx,THINGS[i].k,z.x+z.w/2,z.y+z.h*.4,Math.min(z.w,z.h)*.5,A.col.dark);words(THINGS[i].t,z.x+z.w/2,z.y+z.h*.74,z.w,A.narrow?12:14);zones.push({...z,thing:i})});
 if(carry){const z={x:carry.x-50,y:carry.y-50,w:100,h:100};tile(z,'sel');art(A.ctx,THINGS[carry.i].k,carry.x,carry.y-8,60,A.col.dark)}}
function drawFork(top){const g=A.ctx,dk=A.col.dark,F=FORKS[Math.min(V.fork,FORKS.length-1)],cx=A.W/2,jy=top+(A.H-top)*.45,s=Math.min(A.W,A.H-top);
 g.strokeStyle=dk?'#64748b':'#cbd5e1';g.lineWidth=s*.12;g.lineCap='round';g.beginPath();g.moveTo(cx,A.H-14);g.lineTo(cx,jy);g.moveTo(14+s*.06,jy);g.lineTo(A.W-14-s*.06,jy);g.stroke();
 const sides=[['left',A.W*.2],['right',A.W*.8]];sides.forEach(([side,x])=>{const z={x:side==='left'?10:A.W/2+8,y:top+4,w:A.W/2-18,h:jy-top+s*.08};
  tile(z,V.miss===side?'no':'');art(g,F[side],x,jy-s*.22,s*.22,dk);words(side==='left'?'This way':'That way',x,jy+s*.08,z.w,A.narrow?13:15,1);zones.push({...z,tap:()=>chooseWay(side)})});
 if(V.fork>=FORKS.length)art(g,'park',cx,top+s*.14,s*.22,dk);art(g,'pip',cx,A.H-14-s*.18,s*.16,dk);
 words(`Turn ${Math.min(V.fork+1,2)} of 2`,cx,A.H-14-s*.05,140,13)}
function drawBall(top){const g=A.ctx,dk=A.col.dark,gy=A.H-30,s=Math.min(A.W*.5,(A.H-top)*.8);g.fillStyle=dk?'#14532d':'#bbf7d0';g.fillRect(10,gy,A.W-20,20);
 const spot={tree:A.W*.22,postbox:A.W*.5,bench:A.W*.74},R=Math.max(20,s*.11),pos=b=>{const B=BALLS[b],x=spot[B.near];return B.how==='behind'?[x+s*.09,gy-R-s*.03]:B.how==='in front of'?[x-s*.02,gy-R*.6]:B.near==='tree'?[x-s*.3,gy-R]:[x+s*.34,gy-R]};
 const ballAt=b=>{const[x,y]=pos(b),got=ASKS.slice(0,V.ask).some(k=>k.want===b);if(got){g.fillStyle=dk?'#166534':'#bbf7d0';g.beginPath();g.arc(x,y,R*1.45,0,7);g.fill()}if(V.miss===b){g.strokeStyle=BAD;g.lineWidth=3;g.beginPath();g.arc(x,y,R*1.4,0,7);g.stroke()}art(g,'ball',x,y,R*2,dk);zones.push({x:x-Math.max(R*1.3,24),y:y-Math.max(R*1.3,24),w:Math.max(R*2.6,48),h:Math.max(R*2.6,48),tap:()=>pickBall(b)})};
 ballAt(0);art(g,'tree',spot.tree,gy-s*.42,s*.9,dk);art(g,'postbox',spot.postbox,gy-s*.34,s*.75,dk);art(g,'bench',spot.bench,gy-s*.26,s*.6,dk);[1,2,3].forEach(ballAt)}
function draw(){const g=A.ctx,dk=A.col.dark,ph=PHASE[A.step];zones=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(ph==='quiz'){const y=head('Challenge: find the way',1);grid(4,4,y+8,A.H-12,140).forEach((z,i)=>{tile(z,'');art(g,['door','tree','postbox','bench'][i],z.x+z.w/2,z.y+z.h/2,Math.min(z.w,z.h)*.6,dk)});return}
 const ok={walk:V.far>=1,order:V.go.length>=4,home:V.back.length>=4,sort:Object.keys(V.sorted).length>=THINGS.length,fork:V.fork>=FORKS.length,ball:V.ask>=ASKS.length}[ph];
 const ask={walk:'Walk Pip to the park.',order:'Tap the landmarks in the order Pip passed them.',home:'Now the way home. Tap them in order.',sort:'Stays put, or can move?',fork:'Pip turned at the big tree, then at the bench. Which way?',ball:ASKS[Math.min(V.ask,2)].q}[ph];
 const y=head(ok?WIN[PHASE.indexOf(ph)]:ask,ok);({walk:drawMap,order:t=>drawCards(t,GO,V.go),home:t=>drawCards(t,BACK,V.back),sort:drawSort,fork:drawFork,ball:drawBall})[ph](y);A.fx.draw(g)}
/* ---- pointer: drag Pip along the road or a thing into a box; tap the rest ---- */
function press(p){const z=[...zones].reverse().find(q=>within(p,q));if(!z)return false;const ph=PHASE[A.step];
 if(ph==='walk'&&z.grab){carry={pip:1,x:p.x,y:p.y};return true}
 if(ph==='sort'&&z.thing!=null){carry={i:z.thing,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.tap)z.tap();return false}
function slide(p){if(!carry)return;carry.x=p.x;carry.y=p.y;if(carry.pip&&MAP){const r=nearestT((p.x-MAP.x)/MAP.w,(p.y-MAP.y)/MAP.h);if(r.d<.2&&r.t<=V.far+.12)walkTo(r.t)}else A.redraw()}
function release(p){if(!carry)return;const h=carry;carry=null;if(h.pip)return A.redraw();
 const bin=zones.find(z=>z.bin&&within(p,z));if(bin)return sortThing(h.i,bin.bin);
 if(Math.hypot(p.x-h.x0,p.y-h.y0)<12){V.held=h.i;return tell(`You picked the ${THINGS[h.i].t.toLowerCase()}. Now tap a box.`,false)}A.redraw()}
/* ---- buttons for every drag and tap ---- */
function fillRow(){if(!row)return;row.innerHTML='';const ph=PHASE[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(ph==='walk'&&V.far<1)btn('Walk to the next landmark',stepOn);
 if(ph==='order'&&V.go.length<4)[2,0,3,1].forEach(i=>btn(MARKS[i].t,()=>tapMark(i,GO,V.go)));
 if(ph==='home'&&V.back.length<4)[2,0,3,1].forEach(i=>btn(MARKS[i].t,()=>tapMark(i,BACK,V.back)));
 if(ph==='sort'){const i=THINGS.findIndex((_,j)=>V.sorted[j]==null);if(i>=0){btn(`${THINGS[i].t}: stays put`,()=>sortThing(i,'stay'));btn(`${THINGS[i].t}: can move`,()=>sortThing(i,'move'))}}
 if(ph==='fork'&&V.fork<FORKS.length){const F=FORKS[V.fork];btn(`Go the way with the ${F.left==='tree'?'big tree':F.left==='lamp'?'lamp post':F.left}`,()=>chooseWay('left'));btn(`Go the way with the ${F.right}`,()=>chooseWay('right'))}
 if(ph==='ball'&&V.ask<ASKS.length)['Ball behind the big tree','Ball in front of the postbox','Ball next to the bench','Ball next to the big tree'].forEach((t,b)=>btn(t,()=>pickBall(b)))}
/* ---- challenge: wrong options carry the slip they show ---- */
function poseQ(){qn++;const Q=QS[qn%QS.length],opts=[[Q.a,'ok'],...Q.o],sh=(qn+2)%3,list=opts.slice(sh).concat(opts.slice(0,sh));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,k])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>grade(k,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(k,a){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),yes=k==='ok';if(yes)A.win();else A.sound.miss();
 const m=yes?`Yes: ${a}.`:hintFor(k);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=poseQ;c.say(m)}
/* ---- steps ---- */
function wipe(){epoch++;carry=null;for(const k in V)delete V[k];Object.assign(V,{t:0,far:0,go:[],back:[],sorted:{},held:null,fork:0,ask:0,miss:null,note:null,oops:false,goal:()=>{}})}
function enterStep(i,met){wipe();c.say(SEE[i]);A.cv.setAttribute('aria-label',SEE[i]);V.goal=()=>{if(A.step===i&&!A.isDone&&met()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WIN[i]+A.reveal(i))};fillRow();A.redraw()}
function auto(i,moves,ms){STEPS[i].go();const e=epoch;moves.forEach((f,j)=>setTimeout(()=>{if(e===epoch)f()},(j+1)*ms))}
const STEPS=[
{h:'Walk the way',p:STORY[0],task:'Walk Pip all the way to the park',show:()=>auto(0,[stepOn,stepOn,stepOn,stepOn,stepOn],700),go:()=>enterStep(0,()=>V.far>=1)},
{h:'In order',p:STORY[1],task:'Tap the 4 landmarks in order',show:()=>auto(1,[()=>tapMark(2,GO,V.go),()=>tapMark(0,GO,V.go),()=>tapMark(1,GO,V.go),()=>tapMark(2,GO,V.go),()=>tapMark(3,GO,V.go)],700),go:()=>enterStep(1,()=>V.go.length>=4)},
{h:'The way home',p:STORY[2],predict:{q:'Pip walks home the same way. Which landmark will Pip see first?',opts:['The red door, like before','The bench, the last one Pip passed'],ans:1},task:'Tap the landmarks in order for the way home',show:()=>auto(2,[()=>tapMark(0,BACK,V.back),()=>tapMark(3,BACK,V.back),()=>tapMark(2,BACK,V.back),()=>tapMark(1,BACK,V.back),()=>tapMark(0,BACK,V.back)],700),go:()=>enterStep(2,()=>V.back.length>=4)},
{h:'Landmarks that stay',p:STORY[3],predict:{q:'A cat sits on a wall on the way. Is the cat a good landmark?',opts:['Yes: it is easy to see','No: it can walk away'],ans:1},task:'Sort all 6 things',show:()=>auto(3,[()=>sortThing(1,'stay'),()=>sortThing(0,'stay'),()=>sortThing(1,'move'),()=>sortThing(2,'stay'),()=>sortThing(3,'move'),()=>sortThing(4,'stay'),()=>sortThing(5,'move')],600),go:()=>enterStep(3,()=>Object.keys(V.sorted).length>=THINGS.length)},
{h:'Landmarks at the turns',p:STORY[4],predict:{q:'Which landmark helps you most to find the way?',opts:['One on a long straight bit','One at a turn, where you choose'],ans:1},task:'Choose the right way at both turns',show:()=>auto(4,[()=>chooseWay('right'),()=>chooseWay('left'),()=>chooseWay('right')],800),go:()=>enterStep(4,()=>V.fork>=FORKS.length)},
{h:'Behind, in front, next to',p:STORY[5],task:'Find the 3 balls',show:()=>auto(5,[()=>pickBall(3),()=>pickBall(0),()=>pickBall(1),()=>pickBall(2)],700),go:()=>enterStep(5,()=>V.ask>=ASKS.length)},
{h:'Challenge',p:'',go:()=>{wipe();poseQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.goal()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.3,draw,onStep:X=>{quiz.hidden=X.step!==6;row.hidden=X.step===6;fillRow()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Route lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:release});fillRow()}}).start()})})();
