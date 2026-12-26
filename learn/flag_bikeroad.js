/* Flagship – Riding a bike on the road: look behind, ride out from the edge, signal and turn (Personal & Social,
   Responsible Decision-Making, ages 8-10). Scenes: pick the lane that goes the same way as the cars, on roads that drive
   on the left and on the right; drag the bike to the right spot in the lane for a quiet road, a junction, a narrow
   road and parked cars; tap the six steps of a left turn in order; signal with the right arm; sort safe and risky
   riding. Every canvas action has a button twin and is read out. Data and sources: bikeroad_art.js. */
(()=>{const {TONE,FONT,ROADS,ZONES,SITS,ORDER,SHUFFLE,TURNS,CARDS,HEAD,DONE,SAY,QS}=BIKEKIT;
VIS.reg('flagbikeroad',c=>{c.fig.classList.add('young');
let A,keys,chal,qi=-1,run=0,drag=null,areas=[];const st={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,inBox=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const ZX=[.08,.32,.52],COUNT=[ROADS.length,SITS.length,ORDER.length,TURNS.length,CARDS.length];
/* every result: note on the canvas, live region, canvas label, fresh buttons, task check */
function note(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);keys&&pad();A.redraw();st.check()}
const left=n=>n?` ${n} more.`:'';
/* scene 0: the lane that goes the same way as you */
function pickLane(side){const R=ROADS[st.i];if(A.step!==0||!R)return;const want=R.left?0:1;
 if(side!==want)return note('Those cars come towards you. Never ride facing the traffic. Ride the same way as the cars.',true);
 st.i++;note(`Yes! ${R.where}: cars drive on the ${R.left?'left':'right'}, so you ride on the ${R.left?'left':'right'} too.`+left(ROADS.length-st.i))}
/* scene 1: where in the lane */
function place(z){const S=SITS[st.i];if(A.step!==1||!S)return;st.bx=z;
 if(z===S.a){st.i++;st.bx=null;return note('Yes! '+S.why+left(SITS.length-st.i))}
 if(z===0)return note('The gutter has drains and broken glass, and drivers squeeze past you there. Move out.',true);
 if(z===1)return note(S.ico==='parked'?'A car door could open right in front of you. Move out a door\'s width.':'Here a driver might squeeze past you where there is no room. Take the middle of the lane.',true);
 note('On a quiet, straight road, about 1 m out lets cars pass you safely. Move back in a bit.',true)}
/* scene 2: the steps of a left turn */
function tapStep(k){if(A.step!==2||st.i>=ORDER.length)return;if(k<st.i)return note(`"${ORDER[k].t}" is done already. What comes next?`,true);
 if(k!==st.i)return note(ORDER[k].why,true);st.i++;note(`${st.i}. ${ORDER[k].t}.`+(st.i<ORDER.length?'':' You turned safely!'))}
/* scene 3: arm signals */
function signal(side){const want=TURNS[st.i];if(A.step!==3||!want)return;
 if(side!==want)return note(`That arm says you are turning ${side}. Point with the arm on the side you are turning to: ${want}.`,true);
 st.arm=side;st.i++;const tk=run;setTimeout(()=>{if(tk===run&&st.arm===side){st.arm=null;A.redraw()}},1100);note(`Yes! ${side==='left'?'Left':'Right'} arm out for a ${side} turn, then both hands back on the bars.`+left(TURNS.length-st.i))}
/* scene 4: safe or not */
function sortTo(v){const it=CARDS[st.i];if(A.step!==4||!it)return;if(v===it[1]){st.i++;return note(`${v?'Safe':'Not safe'}. ${it[2]}`)}
 note(`Think again. ${it[2]} So: ${it[1]?'safe':'not safe'}.`,true)}
/* ---------- drawing ---------- */
function box(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function text(t,x,y,px,cl,al,wt){K().font=`${wt||800} ${px}${FONT}`;K().fillStyle=cl||col('ink');K().textAlign=al||'left';K().textBaseline='middle';K().fillText(t,x,y)}
function lines(t,w,px){const k=K(),rows=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function block(t,x,y,w,px,cl){const L=lines(t,w,px);L.forEach((l,j)=>text(l,x,y+(j-(L.length-1)/2)*(px+5),px,cl||col('ink'),'center'))}
function complete(){return A.step<5&&st.i>=COUNT[A.step]}
function banner(){const px=A.narrow?17:19,s=A.step,ok=complete(),t=s===5?'Challenge: ride it safely':ok?DONE[s]:HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},ok?col('goodbg'):col('card'),ok?col('good'):col('rim'),ok?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(st.msg&&!ok&&s<5){lines(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,st.oops?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
/* a car seen from above; up = driving up the screen */
function car(x,y,w,up,fill){const h=w*1.8,k=K();box({x:x-w/2,y:y-h/2,w,h},fill,null,0,w*.25);k.fillStyle=col('glass');const gy=up?y-h/2+h*.16:y+h/2-h*.36;k.fillRect(x-w*.36,gy,w*.72,h*.2);
 k.strokeStyle=col('line');k.lineWidth=3;const t=up?-1:1,ay=y+t*(h/2+16);k.beginPath();k.moveTo(x,y+t*(h/2+4));k.lineTo(x,ay);k.moveTo(x-7,ay-t*7);k.lineTo(x,ay);k.lineTo(x+7,ay-t*7);k.stroke()}
/* a bike and rider seen from above */
function bike(x,y,s){const k=K();k.strokeStyle=col('bike');k.lineWidth=5;k.beginPath();k.moveTo(x,y-s);k.lineTo(x,y+s);k.stroke();k.lineWidth=4;k.beginPath();k.moveTo(x-s*.5,y-s*.55);k.lineTo(x+s*.5,y-s*.55);k.stroke();
 k.fillStyle=col('rider');k.beginPath();k.ellipse(x,y-s*.1,s*.38,s*.3,0,0,7);k.fill();k.fillStyle=col('skin');k.beginPath();k.arc(x,y-s*.2,s*.2,0,7);k.fill()}
function lanes(y0){const R=ROADS[st.i]||ROADS[ROADS.length-1],y1=A.H-12,rw=Math.min(A.W*.7,320),x0=(A.W-rw)/2,k=K();
 k.fillStyle=col('verge');k.fillRect(8,y0+30,A.W-16,y1-y0-30);k.fillStyle=col('road');k.fillRect(x0,y0+30,rw,y1-y0-30);
 k.strokeStyle=col('line');k.lineWidth=3;k.setLineDash([16,12]);k.beginPath();k.moveTo(A.W/2,y0+30);k.lineTo(A.W/2,y1);k.stroke();k.setLineDash([]);
 text(st.i<ROADS.length?R.where:'4 roads done ✓',A.W/2,y0+14,18,col('ink'),'center',900);if(st.i>=ROADS.length)return;
 const cw=Math.min(44,rw*.18),my=(y0+30+y1)/2;car(x0+rw*.25,my-40,cw,R.left,col('car'));car(x0+rw*.75,my-40,cw,!R.left,col('car2'));
 text('You ↑',A.W/2,y1-26,16,col('line'),'center',900);
 [0,1].forEach(v=>areas.push({k:'lane',v,x:v?A.W/2:x0,y:y0+30,w:rw/2,h:y1-y0-30}))}
function lane(y0){const S=SITS[st.i],k=K(),x0=24,lw=A.W-48,top=y0+(S?60:10),bot=A.H-104;
 if(!S){text('4 roads done ✓',A.W/2,(y0+A.H)/2,22,col('good'),'center');return}
 box({x:12,y:y0,w:A.W-24,h:52},col('card'),col('rim'),1.5,12);block(S.t,A.W/2,y0+26,A.W-44,A.narrow?15:17);
 k.fillStyle=col('road');k.fillRect(x0,top,lw,bot-top);k.fillStyle=col('kerb');k.fillRect(x0-8,top,8,bot-top);
 k.strokeStyle=col('line');k.lineWidth=3;k.setLineDash([16,12]);k.beginPath();k.moveTo(x0+lw-2,top);k.lineTo(x0+lw-2,bot);k.stroke();k.setLineDash([]);
 k.strokeStyle=col('kerb');k.lineWidth=2;for(let y=top+30;y<bot-20;y+=90){k.strokeRect(x0+3,y,lw*.09,22);for(let j=1;j<4;j++){k.beginPath();k.moveTo(x0+3+j*lw*.0225,y);k.lineTo(x0+3+j*lw*.0225,y+22);k.stroke()}}
 if(S.ico==='parked')car(x0+lw*.14,top+48,Math.min(44,lw*.17),true,col('car2'));
 if(S.ico==='junction'){k.fillStyle=col('road');k.fillRect(8,top+6,x0,60);text('side road',x0+lw*.2,top+20,14,col('line'),'left',800)}
 if(S.ico==='narrow'){k.fillStyle=col('kerb');k.fillRect(x0+lw*.62,top+8,lw*.38,46);text('road narrows',x0+lw*.6,top+70,14,col('line'),'left',800)}
 const bx=drag&&drag.x!=null?drag.x:x0+lw*(st.bx==null?ZX[1]:ZX[st.bx]),by=bot-50;bike(bx,by,26);areas.push({k:'bike',x:bx-30,y:by-34,w:60,h:68});
 const n=ZONES.length,gp=8,zw=(A.W-24-gp*(n-1))/n;ZONES.forEach((t,z)=>{const r={x:12+z*(zw+gp),y:A.H-94,w:zw,h:84};box(r,st.bx===z?col('pickbg'):col('zone'),col('pick'),st.bx===z?3:1.5,12);
  block(t,r.x+zw/2,r.y+42,zw-10,A.narrow?15:17);areas.push({k:'zone',v:z,...r})})}
function steps(y0){const n=ORDER.length,cols=A.narrow?2:3,gp=10,cw=(A.W-24-gp*(cols-1))/cols,ch=A.narrow?74:70,k=K();
 for(let j=0;j<n;j++){const x=24+j*((A.W-48)/(n-1)),on=j<st.i;k.fillStyle=on?col('good'):col('card');k.strokeStyle=col('rim');k.lineWidth=1.5;k.beginPath();k.arc(x,y0+18,15,0,7);k.fill();k.stroke();text(String(j+1),x,y0+19,15,on?col('bg'):col('ink'),'center',900)}
 if(st.i)block(`${st.i}. ${ORDER[st.i-1].t}`,A.W/2,y0+56,A.W-40,16,col('good'));
 SHUFFLE.forEach((o,j)=>{const r={x:12+(j%cols)*(cw+gp),y:y0+86+(j/cols|0)*(ch+gp),w:cw,h:ch},done=o<st.i;box(r,done?col('goodbg'):col('pickbg'),done?col('good'):col('pick'),done?1.5:2.5,12);
  block((done?`✓ ${o+1}. `:'')+ORDER[o].t,r.x+cw/2,r.y+ch/2,cw-14,A.narrow?15:17,done?col('soft'):col('ink'));if(!done)areas.push({k:'step',v:o,...r})})}
function rider(y0){const want=TURNS[st.i],cx=A.W/2,k=K(),gy=A.H-110,s=Math.max(.6,Math.min(1.2,(gy-y0-62)/196));
 if(!want){text('4 signals done ✓',cx,(y0+A.H)/2,22,col('good'),'center');return}
 text(`You will turn ${want} ${want==='left'?'←':'→'}`,cx,y0+18,22,col('ink'),'center',900);text('(rider seen from behind)',cx,y0+44,14,col('soft'),'center',700);
 k.strokeStyle=col('ink');k.lineWidth=7;k.beginPath();k.moveTo(cx,gy);k.lineTo(cx,gy-60*s);k.stroke();k.lineWidth=5;k.beginPath();k.moveTo(cx-40*s,gy-70*s);k.lineTo(cx+40*s,gy-70*s);k.stroke();
 k.fillStyle=col('rider');box({x:cx-26*s,y:gy-150*s,w:52*s,h:84*s},col('rider'),null,0,14*s);k.fillStyle=col('skin');k.beginPath();k.arc(cx,gy-172*s,20*s,0,7);k.fill();
 const sh=gy-138*s;k.strokeStyle=col('rider');k.lineWidth=11*s;k.lineCap='round';[['left',-1],['right',1]].forEach(([n,d])=>{k.beginPath();k.moveTo(cx+d*24*s,sh);
  if(st.arm===n){k.lineTo(cx+d*120*s,sh);k.stroke();text('✓',cx+d*132*s,sh-22,22,col('good'),'center',900);k.beginPath()}else k.lineTo(cx+d*40*s,gy-72*s);k.stroke()});k.lineCap='butt';
 const bw=(A.W-36)/2;[['left',0],['right',1]].forEach(([n,v])=>{const r={x:12+v*(bw+12),y:A.H-96,w:bw,h:86};box(r,col('pickbg'),col('pick'),2.5,14);block(`${v?'Right':'Left'} arm out`,r.x+bw/2,r.y+43,bw-12,A.narrow?18:20);areas.push({k:'arm',v:n,...r})})}
function sorter(y0){const it=CARDS[st.i];if(!it){text('All sorted ✓',A.W/2,y0+40,22,col('good'),'center');return}
 const bh=A.narrow?84:92,by=A.H-bh-10,bw=(A.W-36)/2;[['Safe',1],['Not safe',0]].forEach(([t,v],j)=>{const r={x:12+j*(bw+12),y:by,w:bw,h:bh};box(r,col('card'),v?col('yes'):col('no'),3,14);
  text(t,r.x+bw/2,r.y+bh/2,A.narrow?22:24,v?col('yes'):col('no'),'center',900);areas.push({k:'bin',v,...r})});
 const cw=Math.min(A.W-40,420),chh=Math.min(150,by-y0-30);let cx=(A.W-cw)/2,cy=y0+12;if(drag&&drag.x!=null){cx=drag.x-cw/2;cy=drag.y-chh/2}
 const r={x:cx,y:cy,w:cw,h:chh};box(r,col('pickbg'),col('pick'),3,16);block(it[0],cx+cw/2,cy+chh/2,cw-28,A.narrow?20:23);
 text(`${st.i+1} of ${CARDS.length}`,A.W/2,y0+chh+24,14,col('soft'),'center',700);if(!drag||drag.x==null)areas.push({k:'card',...r})}
function draw(){areas=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
 if(s===0)lanes(y);else if(s===1)lane(y);else if(s===2)steps(y);else if(s===3)rider(y);else if(s===4)sorter(y);else{bike(A.W/2,(y+A.H)/2,44)}A.fx.draw(K())}
/* ---------- pointer: drag the bike or a card; tap a lane, zone, step, arm or box ---------- */
function down(p){if(A.step>4)return false;const z=areas.slice().reverse().find(r=>inBox(p,r));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag)return;const k=drag.z.k;if(k!=='bike'&&k!=='card')return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;
 drag.x=k==='bike'?Math.max(24,Math.min(A.W-24,p.x)):p.x;drag.y=p.y;A.redraw()}
/* nearest lane spot to where the bike was let go */
function nearestZone(x){const f=(x-24)/(A.W-48);let b=0;ZX.forEach((v,j)=>{if(Math.abs(v-f)<Math.abs(ZX[b]-f))b=j});return b}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z;
 if(d.x!=null&&z.k==='bike'){A.redraw();return place(nearestZone(p.x))}
 if(d.x!=null&&z.k==='card'){const bin=areas.find(r=>r.k==='bin'&&inBox(p,r));A.redraw();return bin?sortTo(bin.v):note('Drop the card on Safe or Not safe.',true)}
 if(z.k==='lane')return pickLane(z.v);if(z.k==='zone')return place(z.v);if(z.k==='bike')return note('Drag the bike left or right, or tap a box.');
 if(z.k==='step')return tapStep(z.v);if(z.k==='arm')return signal(z.v);if(z.k==='bin')return sortTo(z.v);if(z.k==='card')return note('Drag the card to a box, or tap a box.')}
/* ---------- buttons for everything the canvas does ---------- */
function pad(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s===0&&st.i<ROADS.length){add('Ride in the left lane',()=>pickLane(0));add('Ride in the right lane',()=>pickLane(1))}
 if(s===1&&st.i<SITS.length)ZONES.forEach((t,z)=>add(t,()=>place(z)));if(s===2&&st.i<ORDER.length)SHUFFLE.filter(o=>o>=st.i).forEach(o=>add(ORDER[o].t,()=>tapStep(o)));
 if(s===3&&st.i<TURNS.length){add('Left arm out',()=>signal('left'));add('Right arm out',()=>signal('right'))}
 if(s===4&&st.i<CARDS.length){add('Safe',()=>sortTo(1));add('Not safe',()=>sortTo(0))}add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Ride with the traffic, about a metre out, and look behind before you move.';
 if(tag==='facing')m='Never ride facing the cars. They come at you fast and do not expect you. Ride the same way as the traffic.';
 if(tag==='either')m='It is not either side. Ride on the same side as the cars and go the same way as them.';
 if(tag==='gutter')m='The gutter has drains and glass, and drivers squeeze past. Ride about a metre out.';
 if(tag==='centre')m='The white line is where cars pass each other. On a quiet road, ride about a metre out from the kerb.';
 if(tag==='late')m='Look behind as soon as you see the junction, so you have time to move out safely.';
 if(tag==='nolook')m='You always need to know who is behind you before you move out or turn.';
 if(tag==='arm')m='Point with the arm on the side you are turning to. A right turn needs the right arm.';
 if(tag==='both')m='One arm points the way you will turn. The other hand stays on the bars.';
 if(tag==='lorry')m='The lorry driver may not see you, and a turning lorry can crush you. Wait behind it.';
 if(tag==='hands')m='Signals help others know where you are going. Then both hands go back on the bars to steer and brake.';return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){run++;drag=null;for(const k in st)delete st[k];Object.assign(st,{i:0,bx:null,arm:null,msg:null,oops:false,check:()=>{}})}
function open(i){wipe();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pad();A.redraw()}
/* Show me: the safe choice each time */
function demo(i){STEPS[i].go();const tk=run,plan=[];let k=0;
 if(i===0)ROADS.forEach(R=>plan.push(()=>pickLane(R.left?0:1)));if(i===1)SITS.forEach(S=>plan.push(()=>place(S.a)));
 if(i===2)ORDER.forEach((_,j)=>plan.push(()=>tapStep(j)));if(i===3)TURNS.forEach(t=>plan.push(()=>signal(t)));if(i===4)CARDS.forEach(it=>plan.push(()=>sortTo(it[1])));
 const next=()=>{if(tk!==run||k>=plan.length)return;plan[k++]();setTimeout(next,260)};setTimeout(next,200)}
const STEPS=[
{h:'Which side of the road?',p:'Your bike goes up the road. Some countries drive on the left, some on the right.',
 predict:{q:'Is it safer to ride facing the cars, so you can see them coming?',opts:['Yes, face the cars','No, go the same way as the cars'],ans:1},
 task:'Pick the lane on 4 roads',show:()=>demo(0),go:()=>open(0)},
{h:'Where in the lane?',p:'The kerb is on the left. Drag the bike, or tap a box.',
 predict:{q:'Where is safest on a quiet, straight road?',opts:['Right by the kerb, in the gutter','About a metre out from the kerb'],ans:1},
 task:'Place the bike on 4 roads',show:()=>demo(1),go:()=>open(1)},
{h:'Turning left',p:'You see a side road ahead on the left. What do you do, and when?',
 predict:{q:'When do you first look behind?',opts:['Just as I turn','As soon as I see the junction ahead'],ans:1},
 task:'Put the 6 steps in order',show:()=>demo(2),go:()=>open(2)},
{h:'Arm signals',p:'A signal tells drivers where you will go. Then both hands go back on the bars.',task:'Give 4 signals',show:()=>demo(3),go:()=>open(3)},
{h:'Safe or not safe?',p:'Some of these keep you safe. Some put you in danger.',task:'Sort all 8 cards',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pad()}}).start()})})();
