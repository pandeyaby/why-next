/* Flagship – Echoes: sound bouncing back (Science, Waves, Light & Sound, ages 5-7). Scenes: clap at a cliff and watch
   the sound go out and come back; drag the wall close, further and far (no separate echo, short wait, long wait);
   change what the wall is made of (hard bounces, soft soaks up); sort places into echo or no echo; help a bat find a
   moth by its echo. The sound is slowed down so it can be seen. Every canvas action has a button twin and is read
   out. Data and sources: echo_art.js. */
(()=>{const {TONE,FONT,SPOTS,WALLS,PLACES,MOTHS,HEAD,DONE,SAY,QS}=ECHOKIT;
VIS.reg('flagecho',c=>{c.fig.classList.add('young');
let A,keys,chal,qi=-1,run=0,drag=null,areas=[];const st={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* every result: note on the canvas, live region, canvas label, fresh buttons, task check */
function note(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);keys&&pad();A.redraw();st.check()}
const spot=()=>SPOTS[st.spot],wall=()=>WALLS[st.mat];
/* the travelling sound: t runs 0 to 1 on the way out and 1 to 2 on the way back (a soft wall stops it at 1) */
function send(ms,back,end){const token=run;st.wave={t:0,ms,back,end:()=>{if(token!==run)return;st.wave=null;end()}};A.kick();A.redraw()}
/* scene 0 and 1: clap */
function clap(){if(A.step>1||st.wave)return;if(A.step===0)return void(note('CLAP! The sound goes out towards the cliff ...'),send(1000,true,()=>{st.heard++;note(st.heard<3?`... and back: clap! That is the echo, your own clap coming back. ${3-st.heard} more.`:'... and back again: clap! Your clap bounced off the cliff every time.')}));
 const s=spot();note('CLAP!');send(s.ms,true,()=>{st.tried.add(s.k);const left=SPOTS.filter(x=>!st.tried.has(x.k)).length;note(s.said+(left?` Move the wall and clap again (${left} more).`:''))})}
function moveWall(j){if(A.step!==1||st.wave||j===st.spot)return;st.spot=j;note(`The wall is now ${SPOTS[j].m} metres away. Clap and listen.`)}
/* scene 2: put up a wall, then the child claps */
function putUp(j){if(A.step!==2||st.wave)return;st.mat=j;const w=WALLS[j];note(`${w.btn}. CLAP!`);
 send(700,w.hard,()=>{st.tried.add(w.k);const left=WALLS.length-st.tried.size;note(w.said+(left?` ${left} more to test.`:''))})}
/* scene 3: sort a place */
function sortTo(box){const it=PLACES[st.i];if(A.step!==3||!it)return;
 if(box===it[1]){st.i++;return note(`${it[0]}: ${box?'echo':'no echo'}. ${it[2]}`)}
 note(`Not quite. ${it[2]} So: ${it[1]?'echo':'no echo'}.`,true)}
/* scene 4: the bat */
function squeak(){if(A.step!==4||st.wave||st.i>=MOTHS.length)return;st.back=false;note('Squeak! The sound goes out both ways ...');
 send(620,true,()=>{st.back=true;note('... and an echo comes back from one side. Which side?')})}
function guess(side){if(A.step!==4||st.i>=MOTHS.length||st.wave)return;if(!st.back)return note('Squeak first, then listen for the echo.',true);
 if(side!==MOTHS[st.i])return note(`The echo came from the ${MOTHS[st.i]?'right':'left'}, not the ${side?'right':'left'}. The moth is where the sound bounced back.`,true);
 st.i++;st.back=false;note(st.i<MOTHS.length?`Yes! The bat catches the moth. ${MOTHS.length-st.i} more.`:'Yes! Three moths found in the dark, by echo.')}
/* ---------- drawing ---------- */
function box(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function text(t,x,y,px,cl,al,wt){K().font=`${wt||800} ${px}${FONT}`;K().fillStyle=cl||col('ink');K().textAlign=al||'left';K().textBaseline='middle';K().fillText(t,x,y)}
function fold(t,w,px){const k=K(),rows=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function complete(){const s=A.step;if(s===0)return st.heard>=3;if(s===1)return st.tried.size>=SPOTS.length;if(s===2)return st.tried.size>=WALLS.length;if(s===3)return st.i>=PLACES.length;if(s===4)return st.i>=MOTHS.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&complete(),t=s===5?'Challenge: echo or no echo?':ok?DONE[s]:HEAD[s],L=fold(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},ok?col('goodbg'):col('card'),ok?col('good'):col('rim'),ok?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(st.msg&&!ok&&s<5){fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,st.oops?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
function kid(x,gy){const k=K();k.fillStyle=col('shirt');A.paint.rrect(x-11,gy-46,22,30,7);k.fill();k.fillStyle=col('soft');k.fillRect(x-9,gy-17,7,17);k.fillRect(x+2,gy-17,7,17);
 k.fillStyle=col('skin');k.beginPath();k.arc(x,gy-58,11,0,7);k.fill();k.strokeStyle=col('ink');k.lineWidth=1.5;k.stroke()}
/* the wall the sound bounces off: material decides the look */
function barrier(x,top,gy,mat){const k=K(),w=30;
 if(mat==='curtain'){k.fillStyle=col('curtain');for(let i=0;i<4;i++){k.beginPath();k.ellipse(x-w/2+4+i*7.5,(top+gy)/2,5,(gy-top)/2,0,0,7);k.fill()}return}
 if(mat==='snow'){k.fillStyle=col('snow');k.beginPath();k.moveTo(x-w,gy);k.quadraticCurveTo(x-w*.6,top,x,top+10);k.quadraticCurveTo(x+w*.7,top,x+w,gy);k.closePath();k.fill();k.strokeStyle=col('rim');k.lineWidth=2;k.stroke();return}
 if(mat==='glass'){k.fillStyle=A.col.dark?'rgba(103,232,249,.35)':'rgba(14,116,144,.25)';k.fillRect(x-w/2,top,w,gy-top);k.strokeStyle=col('glass');k.lineWidth=3;k.strokeRect(x-w/2,top,w,gy-top);return}
 k.fillStyle=col(mat==='brick'?'brick':'stone');k.fillRect(x-w/2,top,w,gy-top);k.strokeStyle=col('bg');k.lineWidth=1.5;
 for(let y=top+12,r=0;y<gy;y+=12,r++){k.beginPath();k.moveTo(x-w/2,y);k.lineTo(x+w/2,y);k.stroke();const o=r%2?w/4:-w/4;k.beginPath();k.moveTo(x+o,y-12);k.lineTo(x+o,y);k.stroke()}}
/* sound arcs: out from (x0,y) towards x1, then back from x1 */
function arcs(x0,x1,y,t,back,dir){const k=K(),d=Math.abs(x1-x0),out=t<=1,r=out?d*t:d*(t-1),cx=out?x0:x1,face=(out?dir:-dir)>0?0:Math.PI;if(!out&&!back)return;
 k.lineWidth=4;k.strokeStyle=out?col('ring'):col('back');for(let i=0;i<3;i++){const rr=r-i*12;if(rr<6)continue;k.globalAlpha=out?1:Math.max(.35,1-(t-1)*.5);k.beginPath();k.arc(cx,y,rr,face-.45,face+.45);k.stroke()}k.globalAlpha=1}
function bubble(t,x,y,px,cl){K().font=`900 ${px}${FONT}`;const w=K().measureText(t).width+16;box({x:x-w/2,y:y-px,w,h:px*2},col('card'),cl,2.5,px);text(t,x,y,px,cl,'center',900)}
function field(y0){const gy=A.H-30,cx=40,k=K(),s=A.step,j=s===1?st.spot:s===0?2:2,wx=drag&&drag.x!=null?drag.x:A.W*SPOTS[j].x-(s===0?A.W*.06:0),top=Math.max(y0+(s===2?96:24),gy-200);
 k.fillStyle=col('sky');k.fillRect(0,y0,A.W,gy-y0);k.fillStyle=col('grass');k.fillRect(0,gy,A.W,6);k.fillStyle=col('ground');k.fillRect(0,gy+6,A.W,A.H-gy-6);
 kid(cx,gy);const mat=s===2?(st.mat==null?null:wall().k):'stone';if(mat)barrier(wx,top,gy,mat);else text('Pick a wall',wx,gy-60,15,col('soft'),'center',700);
 if(s===1){text(`${drag&&drag.x!=null?'…':SPOTS[st.spot].m+' m'}`,(cx+wx)/2,gy-12,16,col('ink'),'center');areas.push({k:'wall',x:wx-34,y:top,w:68,h:gy-top})}
 const w=st.wave,soft=s===2&&st.mat!=null&&!wall().hard;if(w){arcs(cx+14,wx-16,gy-56,w.t,w.back,1);if(w.t<.5)bubble('CLAP!',cx+30,gy-96,16,col('ring'));if(soft&&w.t>=.9)text('soaked up',wx,top-14,15,col('warn'),'center')}
 else if(st.last==='echo')bubble('clap!',cx+26,gy-96,13,col('back'));
 areas.push({k:'kid',x:0,y:gy-80,w:cx+30,h:80});
 if(s===2){const n=WALLS.length,cols=A.narrow?2:4,gp=10,tw=(A.W-24-gp*(cols-1))/cols,th=38;WALLS.forEach((m,i)=>{const r={x:12+(i%cols)*(tw+gp),y:y0+(i/cols|0)*(th+gp),w:tw,h:th},on=st.mat===i,done=st.tried.has(m.k);
  box(r,on?col('pickbg'):col('card'),on?col('pick'):done?col('good'):col('rim'),on||done?3:1.5,10);text((done?(m.hard?'✓ ':'✗ '):'')+m.name,r.x+r.w/2,r.y+th/2,A.narrow?14:16,col('ink'),'center',800);areas.push({k:'mat',i,...r})})}}
function places(y0){const it=PLACES[st.i];if(!it){text('All sorted ✓',A.W/2,y0+40,22,col('good'),'center');return}
 const bh=A.narrow?84:92,by=A.H-bh-10,bw=(A.W-36)/2;[['Echo',1],['No echo',0]].forEach(([t,v],j)=>{const r={x:12+j*(bw+12),y:by,w:bw,h:bh};box(r,col('card'),v?col('back'):col('ring'),3,14);
  text(t,r.x+bw/2,r.y+bh/2,A.narrow?22:24,v?col('back'):col('ring'),'center',900);areas.push({k:'bin',v,...r})});
 const cw=Math.min(A.W-40,420),chh=Math.min(150,by-y0-30),px=A.narrow?21:24,L=fold(it[0],cw-24,px);let cx=(A.W-cw)/2,cy=y0+12;if(drag&&drag.x!=null){cx=drag.x-cw/2;cy=drag.y-chh/2}
 const r={x:cx,y:cy,w:cw,h:chh};box(r,col('pickbg'),col('pick'),3,16);L.forEach((l,j)=>text(l,cx+cw/2,cy+chh/2+(j-(L.length-1)/2)*(px+6),px,col('ink'),'center'));
 text(`${st.i+1} of ${PLACES.length}`,A.W/2,y0+chh+24,14,col('soft'),'center',700);if(!drag||drag.x==null)areas.push({k:'card',...r})}
function mothAt(side){return side?A.W*.8:A.W*.2}
function moth(x,y){const k=K();k.fillStyle='#fde68a';[-1,1].forEach(d=>{k.beginPath();k.ellipse(x+d*7,y,9,5,d*.4,0,7);k.fill()});k.fillStyle='#78350f';k.beginPath();k.ellipse(x,y,2.5,8,0,0,7);k.fill()}
function night(y0){const k=K(),bx=A.W/2,byy=y0+48,my=A.H-120;box({x:6,y:y0,w:A.W-12,h:A.H-y0-6},col('night'),null,0,14);
 if(st.i>=MOTHS.length){text('3 moths found ✓',bx,(y0+A.H)/2,22,'#86efac','center');return}
 k.fillStyle='#cbd5e1';k.beginPath();k.moveTo(bx-46,byy-8);k.quadraticCurveTo(bx-24,byy-26,bx-8,byy-4);k.lineTo(bx,byy-14);k.lineTo(bx+8,byy-4);k.quadraticCurveTo(bx+24,byy-26,bx+46,byy-8);k.quadraticCurveTo(bx+20,byy+4,bx,byy+12);k.quadraticCurveTo(bx-20,byy+4,bx-46,byy-8);k.fill();
 areas.push({k:'bat',x:bx-50,y:byy-30,w:100,h:48});const side=MOTHS[st.i],mx=mothAt(side);if(st.back||(st.wave&&st.wave.t>1.6))moth(mx,my);
 const w=st.wave;if(w){const d=Math.hypot(mx-bx,my-byy),t=w.t,a=Math.atan2(my-byy,mx-bx);k.lineWidth=3;
  if(t<=1){k.strokeStyle='#c4b5fd';[a,Math.PI-a].forEach(q=>{for(let i=0;i<3;i++){const rr=d*t-i*14;if(rr>6){k.beginPath();k.arc(bx,byy,rr,q-.45,q+.45);k.stroke()}}})}
  else{k.strokeStyle='#fdba74';const b=Math.atan2(byy-my,bx-mx);for(let i=0;i<3;i++){const q=d*(t-1)-i*14;if(q>6){k.beginPath();k.arc(mx,my,q,b-.45,b+.45);k.stroke()}}}}
 if(st.back&&!w)text(side?'echo from here →':'← echo from here',side?A.W-24:24,my+34,16,'#fdba74',side?'right':'left',800);
 const by=A.H-84;[['left',0],['right',1]].forEach(([n,v])=>{const r={x:v?A.W/2+8:14,y:by,w:A.W/2-22,h:60};box(r,'rgba(255,255,255,.06)','#94a3b8',1.5,12);text(`Moth on the ${n}?`,r.x+r.w/2,r.y+r.h/2,A.narrow?15:17,'#e2e8f0','center',800);areas.push({k:'side',v,...r})});
 text(`${st.i+1} of ${MOTHS.length}`,A.W-16,y0+16,14,'#cbd5e1','right',700)}
function draw(){areas=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=banner();if(A.step<3)field(y);else if(A.step===3)places(y);else if(A.step===4)night(y);else field(y);A.fx.draw(K())}
/* ---------- pointer: drag the wall or a card; tap anything ---------- */
function down(p){if(A.step>4)return false;const z=areas.slice().reverse().find(r=>inside(p,r));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag)return;const k=drag.z.k;if(k!=='wall'&&k!=='card')return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;
 drag.x=k==='wall'?Math.max(A.W*.25,Math.min(A.W-24,p.x)):p.x;drag.y=p.y;A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z;
 if(d.x!=null&&z.k==='wall'){let b=0;SPOTS.forEach((s,j)=>{if(Math.abs(A.W*s.x-p.x)<Math.abs(A.W*SPOTS[b].x-p.x))b=j});if(b===st.spot)return note('The wall stayed put. Drag it further.');return moveWall(b)}
 if(d.x!=null&&z.k==='card'){const bin=areas.find(r=>r.k==='bin'&&inside(p,r));A.redraw();return bin?sortTo(bin.v):note('Drop the card on Echo or No echo.',true)}
 if(z.k==='kid')return clap();if(z.k==='wall')return note('Drag the wall left or right, then clap.');if(z.k==='mat')return putUp(z.i);if(z.k==='bin')return sortTo(z.v);if(z.k==='card')return note('Drag the card to a box, or tap a box.');
 if(z.k==='bat')return squeak();if(z.k==='side')return guess(z.v)}
/* ---------- buttons for everything the canvas does ---------- */
function pad(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s===0)add('👏 Clap',clap);if(s===1){SPOTS.forEach((x,j)=>add(x.btn,()=>moveWall(j)));add('👏 Clap',clap)}
 if(s===2)WALLS.forEach((w,j)=>add(w.btn,()=>putUp(j)));if(s===3&&st.i<PLACES.length){add('Echo',()=>sortTo(1));add('No echo',()=>sortTo(0))}
 if(s===4&&st.i<MOTHS.length){add('Squeak',squeak);add('Moth on the left',()=>guess(0));add('Moth on the right',()=>guess(1))}add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='An echo is your own sound bouncing back off something big and hard.';
 if(tag==='copy')m='Nobody is copying you. It is your own sound coming back after it bounced.';
 if(tag==='louder')m='The wall does not make a new sound. The echo is your sound coming back, and it is quieter, not louder.';
 if(tag==='soft')m='Soft things like cushions soak sound up, so they give no echo.';
 if(tag==='open')m='With nothing big and hard nearby, the sound has nothing to bounce off.';
 if(tag==='near')m='A close wall sends the sound back so fast that it mixes into your clap. A far wall means a longer wait.';
 if(tag==='same')m='Sound takes time to travel. The further it goes to the wall and back, the longer you wait.';
 if(tag==='cold')m='Sound travels in cold air too. The snow is soft, so it soaks the sound up.';
 if(tag==='eyes')m='It is too dark to see a small moth. The bat squeaks and listens for the echo.';return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){run++;drag=null;for(const k in st)delete st[k];Object.assign(st,{i:0,msg:null,oops:false,heard:0,spot:0,mat:null,tried:new Set(),wave:null,back:false,last:null,check:()=>{}})}
function open(i){wipe();if(i===1)st.spot=1;c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pad();A.redraw()}
/* Show me: the right moves, each one after the sound from the last has finished */
function demo(i){STEPS[i].go();const tk=run,plan=[];let k=0;
 if(i===0)plan.push(clap,clap,clap);
 if(i===1)[0,2,1].forEach(j=>plan.push(()=>moveWall(j),clap));
 if(i===2)WALLS.forEach((_,j)=>plan.push(()=>putUp(j)));
 if(i===3)PLACES.forEach(it=>plan.push(()=>sortTo(it[1])));
 if(i===4)MOTHS.forEach(s=>plan.push(squeak,()=>guess(s)));
 const next=()=>{if(tk!==run||k>=plan.length)return;if(st.wave)return void setTimeout(next,60);plan[k++]();setTimeout(next,i===3?160:220)};setTimeout(next,200)}
const STEPS=[
{h:'Clap at a cliff',p:'Sound goes out from your hands. Watch where it goes.',
 predict:{q:'You clap near a big cliff. Then you hear another clap. Who made it?',opts:['Someone hiding is copying me','My own clap came back'],ans:1},
 task:'Clap 3 times',show:()=>demo(0),go:()=>open(0)},
{h:'Near or far?',p:'Drag the wall, or use the buttons. Clap each time.',
 predict:{q:'The wall moves far away. What happens to the echo?',opts:['It comes back sooner','I wait longer for it'],ans:1},
 task:'Clap with the wall close, further and far',show:()=>demo(1),go:()=>open(1)},
{h:'Hard or soft?',p:'Pick what the wall is made of. The child claps.',
 predict:{q:'Thick soft curtains hang in front of you. You clap. Will you hear an echo?',opts:['Yes, a big echo','No, the curtains soak it up'],ans:1},
 task:'Test all 4 walls',show:()=>demo(2),go:()=>open(2)},
{h:'Echo or no echo?',p:'Echoes need something big and hard for the sound to bounce off.',task:'Sort all 8 places',show:()=>demo(3),go:()=>open(3)},
{h:'Bats use echoes',p:'A bat squeaks in the dark and listens. The echo shows where the moth is.',task:'Find 3 moths',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();st.last='echo';ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.every(dt=>{const w=st.wave;if(!w)return false;const lim=w.back?2:1;w.t=A.reduced()?lim:Math.min(lim,w.t+dt*1000/w.ms*lim);if(w.t>=lim){if(A.step<3)st.last=w.back?'echo':null;w.end();return false}return true});
  A.gest({down,move,up});pad()}}).start()})})();
