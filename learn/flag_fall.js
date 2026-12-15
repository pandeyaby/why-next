/* Flagship – Let go and it falls down (Science, Forces & Motion, ages 3-4). Scenes: take away what holds a thing up;
   find the ball at the end of a bendy tube; let go of a big and a small thing; floaty things; sort falls or held up.
   Every canvas action has a button twin and is read out. Data and sources: fall_art.js. */
(()=>{const {TONE,FONT,HOLD,TUBES,CUPS,PAIRS,FLOATY,SORT,HEAD,SAY,DONE,QS,WHY,SORTED,TUBESAY,COAT}=FALLKIT;
VIS.reg('flagfall',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,grab=null,zones=[];const S={};
const tone=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx,hit=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const LISTS=[HOLD,TUBES,PAIRS,FLOATY,SORT],now=()=>LISTS[A.step]&&LISTS[A.step][S.i];
const cap=t=>t[0].toUpperCase()+t.slice(1);
/* is every part of this scene finished? */
function finished(){if(A.step===0)return S.gone.every(Boolean);return A.step<5&&S.i>=LISTS[A.step].length}
/* say it: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,slip){S.note=t;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* scene 0: take the support away */
function remove(j){if(A.step!==0||S.gone[j])return;S.gone[j]=true;S.v[j]=0;tell(HOLD[j].said)}
function poke(j){if(A.step!==0||S.gone[j])return;tell(HOLD[j].tap,true)}
/* scene 1: the tube */
function guess(k){const r=now();if(A.step!==1||!r||S.ball)return;
 if(k!==r.end){S.glow=true;return tell(`Not the ${CUPS[k]} cup. `+(k===r.top&&r.top!==r.end?TUBESAY.below:TUBESAY.other),true)}
 const g=gen;S.ball={t:0};S.glow=false;tell(`Yes! The tube ends at the ${CUPS[k]} cup. Watch the ball.`);
 A.tween(S.ball,{t:1},850,'io',()=>{if(g!==gen)return;S.i++;S.ball=null;S.landed=k;tell(S.i<TUBES.length?TUBESAY.next:TUBESAY.last)})}
/* scenes 2 and 3: let go of two things */
function letGo(){if((A.step!==2&&A.step!==3)||!now()||S.drop)return;const r=now();
 if(A.step===3&&r.scrunch&&!S.scr)return tell('First scrunch the flat paper on the right into a ball. Tap it.',true);
 S.drop=true;S.t=0;tell(A.step===2?`Let go! Watch the ${r.a} and the ${r.b}. Which one lands first?`:`Let go! Watch them fall. Which one lands first?`)}
function scrunch(){const r=now();if(A.step!==3||!r||!r.scrunch||S.scr)return;S.scr=true;tell('Scrunched into a ball. It is the same paper. Now let go of both.')}
function answer(k){const r=now();if((A.step!==2&&A.step!==3)||!r)return;
 if(!S.drop)return tell(TUBESAY.first,true);
 const ans=A.step===2?1:r.fast;
 if(k===ans){S.i++;setUp();return tell(A.step===2?`Yes! The ${r.a} and the ${r.b} landed together. Heavy things do not fall faster.`:`Yes! The ${ans===0?r.a:r.b} landed first. The ${ans===0?r.b:r.a} floated down slowly.`)}
 if(A.step===2)return tell(k===0?`Look again: the ${r.a} and the ${r.b} hit the ground together. Heavy things do not fall faster.`:`Look again: they landed together. Small, light things do not fall faster.`,true);
 const slow=r.fast===0?r.b:r.a,fast=r.fast===0?r.a:r.b;
 tell(k===1?`Not together this time! The ${slow} floats down slowly, because the air pushes on it.`:`The ${slow} was slow: the air pushes on it as it falls. The ${fast} drops fast.`,true)}
/* scene 4: sort the card */
function sortCard(k){const r=now();if(A.step!==4||!r)return;
 if(k===r[1]){S.i++;return tell(k?`${r[0]}: held up. Take it away and it falls.`:`${r[0]}: falls down. Nothing is holding it up.`)}
 tell(k?`${r[0]}: nothing is holding it up, so it falls down.`:`${r[0]}: something holds it up, so it does not fall.`,true)}
/* drawing helpers */
function rbox(z,fill,edge,lw,rr){A.paint.rrect(z.x,z.y,z.w,z.h,rr||12);X().fillStyle=fill;X().fill();if(edge){X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}}
function write(t,x,y,px,cl,al,wt){const k=X();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=cl||tone('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function top(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=finished(),t=A.step===5?'Challenge: down, held up or floating?':won?DONE[i]:HEAD[i],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 rbox({x:8,y:6,w:A.W-16,h},won?tone('goodbg'):tone('card'),won?tone('good'):tone('rim'),won?3:1.5);L.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.note&&!won&&A.step<5){wrap(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,px-2,S.slip?tone('warn'):tone('good'),'left',700);y+=px+3});y+=2}return y}
function ground(x,y,w){X().fillStyle=tone('grass');X().fillRect(x,y,w,6);X().fillStyle=tone('ground');X().fillRect(x,y+6,w,5)}
/* one thing to drop, centred at (x, y), size s */
function thing(kind,x,y,s,col,flat){const k=X();
 if(kind==='ball'){A.paint.ball(x,y,s,tone(col||'red'));return}
 if(kind==='box'){A.paint.rrect(x-s,y-s,2*s,2*s,4);k.fillStyle=tone(col||'red');k.fill();k.strokeStyle=tone('ink');k.lineWidth=1.5;k.stroke();return}
 if(kind==='apple'){A.paint.ball(x,y,s,tone('red'));k.strokeStyle=tone('wood');k.lineWidth=3;k.beginPath();k.moveTo(x,y-s);k.lineTo(x+2,y-s-7);k.stroke();k.fillStyle=tone('green');k.beginPath();k.ellipse(x+7,y-s-5,6,3,.4,0,7);k.fill();return}
 if(kind==='sheet'&&!flat){A.paint.ball(x,y,s*.55,tone('paper'));k.strokeStyle=tone('rim');k.lineWidth=1.5;k.beginPath();k.arc(x,y,s*.55,0,7);k.moveTo(x-s*.3,y-s*.1);k.lineTo(x+s*.2,y+s*.2);k.stroke();return}
 if(kind==='sheet'){k.fillStyle=tone('paper');k.beginPath();k.moveTo(x-s*1.4,y+5);k.lineTo(x-s,y-5);k.lineTo(x+s*1.4,y-5);k.lineTo(x+s,y+5);k.closePath();k.fill();k.strokeStyle=tone('rim');k.lineWidth=1.5;k.stroke();return}
 if(kind==='feather'){k.strokeStyle=tone('soft');k.lineWidth=2;k.beginPath();k.moveTo(x-s*1.2,y+s*.3);k.lineTo(x+s*1.2,y-s*.3);k.stroke();k.fillStyle=tone('pick');k.beginPath();k.ellipse(x,y,s*1.1,s*.38,-.25,0,7);k.fill();return}
 if(kind==='car'){k.fillStyle=tone('blue');A.paint.rrect(x-s,y-s*.5,2*s,s*.8,5);k.fill();k.fillStyle=tone('ink');[-.55,.55].forEach(d=>{k.beginPath();k.arc(x+d*s,y+s*.35,s*.28,0,7);k.fill()});return}
 if(kind==='cup'){k.fillStyle=tone('blue');k.beginPath();k.moveTo(x-s*.8,y-s);k.lineTo(x+s*.8,y-s);k.lineTo(x+s*.6,y+s);k.lineTo(x-s*.6,y+s);k.closePath();k.fill();return}
 if(kind==='coat'){k.fillStyle=tone('red');k.beginPath();for(let i=0;i<COAT.length;i+=2)k.lineTo(x+COAT[i]*s,y+COAT[i+1]*s);k.closePath();k.fill();k.strokeStyle=tone('ink');k.lineWidth=1.5;k.stroke()}}
/* one holder panel for scene 0 (and the challenge): f = how far the thing has fallen, 0 to 1 */
function panel(j,z,f,gone){const h=HOLD[j],k=X(),gy=z.y+z.h-24,s=Math.min(18,z.w*.11),cx=z.x+z.w/2;rbox(z,tone('card'),tone('rim'),1.5);
 write(cap(h.thing),z.x+10,z.y+14,14,tone('soft'),'left',700);ground(z.x+4,gy,z.w-8);let y0=z.y+z.h*.45;
 if(h.k==='table'){y0=gy-z.h*.3-s;if(!gone){k.fillStyle=tone('wood');k.fillRect(cx-z.w*.3,gy-z.h*.3,z.w*.6,8);k.fillRect(cx-z.w*.26,gy-z.h*.3,7,z.h*.3);k.fillRect(cx+z.w*.26-7,gy-z.h*.3,7,z.h*.3)}}
 if(h.k==='hook'){y0=z.y+44+s;k.fillStyle=tone('wood');k.fillRect(z.x+10,z.y+28,z.w-20,6);if(!gone){k.strokeStyle=tone('metal');k.lineWidth=4;k.beginPath();k.moveTo(cx,z.y+34);k.lineTo(cx,z.y+44);k.arc(cx+5,z.y+44,5,Math.PI,0,true);k.stroke()}}
 if(h.k==='hand'){y0=z.y+50+s;k.fillStyle=tone('skin');A.paint.rrect(cx-22,z.y+26,44,22,8);k.fill();k.strokeStyle=tone('wood');k.lineWidth=1.5;k.stroke();
  if(!gone)[-14,-5,4,13].forEach(d=>{k.fillStyle=tone('skin');k.fillRect(cx+d-3,z.y+46,7,12)})}
 if(h.k==='string'){y0=z.y+z.h*.48;k.strokeStyle=tone('wood');k.lineWidth=7;k.beginPath();k.moveTo(z.x+8,z.y+30);k.lineTo(z.x+z.w-8,z.y+26);k.stroke();k.strokeStyle=tone('soft');k.lineWidth=2;k.beginPath();k.moveTo(cx,z.y+28);k.lineTo(cx,gone?z.y+36:y0-s);k.stroke()}
 thing(h.thing,cx,y0+(gy-s-y0)*f,s,null);return{cx,y0,s}}
function hold4(y){const gap=12,w=(A.W-24-gap)/2,h=(A.H-y-14-gap)/2;HOLD.forEach((_,j)=>{const z={x:12+(j%2)*(w+gap),y:y+Math.floor(j/2)*(h+gap),w,h};const at=panel(j,z,S.f[j],S.gone[j]);
 zones.push({kind:'panel',j,...z});zones.push({kind:'thing',j,x:at.cx-at.s*1.6,y:at.y0+(z.y+z.h-24-at.y0)*S.f[j]-at.s*1.6,w:at.s*3.2,h:at.s*3.2})})}
/* the tube from the top hole to its cup; returns the points */
function tubePath(r,y0,y1){const X0=k=>A.W*[.2,.5,.8][k],P=[[X0(r.top),y0]];r.bend.forEach(([u,v])=>P.push([A.W*u,y0+(y1-y0)*v]));P.push([X0(r.end),y1]);return P}
function along(P,t){const L=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);tot+=d}let at=t*tot;
 for(let i=1;i<P.length;i++){if(at<=L[i-1]){const u=at/L[i-1];return[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]}at-=L[i-1]}return P[P.length-1]}
function tubeScene(y,r,ballT,quiz){const k=X(),cupY=A.H-70,P=tubePath(r,y+30,cupY-6);
 k.lineCap='round';k.lineJoin='round';if(S.glow&&!quiz){k.strokeStyle=tone('glow');k.lineWidth=34;k.beginPath();P.forEach(([a,b],i)=>i?k.lineTo(a,b):k.moveTo(a,b));k.stroke()}
 k.strokeStyle=tone('tube');k.lineWidth=24;k.beginPath();P.forEach(([a,b],i)=>i?k.lineTo(a,b):k.moveTo(a,b));k.stroke();
 k.strokeStyle=tone('card');k.lineWidth=12;k.stroke();k.lineCap='butt';
 write('In',P[0][0],y+12,14,tone('soft'),'center',700);
 CUPS.forEach((n,j)=>{const x=A.W*[.2,.5,.8][j],z={x:x-40,y:cupY,w:80,h:56};rbox(z,tone('pickbg'),tone('pick'),2.5,10);write(cap(n),x,cupY+40,14,tone('ink'),'center',700);if(!quiz)zones.push({kind:'cup',k:j,x:z.x-6,y:z.y-14,w:z.w+12,h:z.h+24})});
 const rb=Math.max(10,Math.min(14,A.W/40));if(ballT!=null){const [bx,by]=along(P,ballT);A.paint.ball(bx,by,rb,tone('red'))}
 if(S.landed!=null&&!quiz&&S.ball==null&&A.step===1){A.paint.ball(A.W*[.2,.5,.8][S.landed],cupY+18,rb,tone('red'))}}
/* two things held up by a hand, falling: fa and fb are how far each has fallen (0 to 1) */
function pairScene(y,y1,r,fa,fb,sway,flatA,flatB){const gy=y1-34,hy=y+20+(1-S.h)*(y1-y)*.32,k=X(),s=Math.min(28,A.W*.07),xs=[A.W*.3,A.W*.7];
 ground(8,gy,A.W-16);k.fillStyle=tone('skin');A.paint.rrect(xs[0]-30,hy-14,xs[1]-xs[0]+60,20,9);k.fill();k.strokeStyle=tone('wood');k.lineWidth=1.5;k.stroke();
 write('Hand',xs[0]-34,hy-4,13,tone('soft'),'right',700);zones.push({kind:'hand',x:xs[0]-40,y:hy-30,w:xs[1]-xs[0]+80,h:52});
 [[r.ka,r.ra||.6,r.ca,fa,flatA,r.a],[r.kb,r.rb||.6,r.cb,fb,flatB,r.b]].forEach(([kind,size,col,f,flat,name],j)=>{const sz=s*size,y0=hy+14+sz,yg=gy-(kind==='sheet'&&flat?4:sz),x=xs[j]+(j===0?sway[0]:sway[1])*(1-f);
  thing(kind,x,y0+(yg-y0)*f,sz,col,flat);write(cap(name),xs[j],gy+22,13,tone('soft'),'center',700);if(j===1&&kind==='sheet')zones.push({kind:'sheet',x:xs[1]-50,y:y0-30,w:100,h:60})})}
function answerRow(ws){const gap=8,h=A.narrow?58:60,w=(A.W-24-gap*2)/3,y=A.H-h-10;ws.forEach((t,j)=>{const z={x:12+j*(w+gap),y,w,h};rbox(z,tone('pickbg'),tone('pick'),2.5);
 const L=wrap(t,w-10,A.narrow?14:16);L.forEach((s,q)=>write(s,z.x+w/2,y+h/2+(q-(L.length-1)/2)*18,A.narrow?14:16,tone('ink')));zones.push({kind:'ans',k:j,...z})});return y}
const words=r=>[`${cap(r.a)} first`,'Together',`${cap(r.b)} first`];
/* fall amounts for scenes 2 and 3 from the time since letting go */
function falls(r){const t=S.t||0,fast=Math.min(1,1.7*t*t),slow=Math.min(1,t*.4),sw=Math.sin(t*6)*A.W*.05;if(A.step===2)return[fast,fast,[0,0]];
 const floatA=r.ka==='sheet'||r.ka==='feather',floatB=(r.kb==='sheet'&&!S.scr)||r.kb==='feather';return[floatA?slow:fast,floatB?slow:fast,[floatA?sw:0,floatB?sw:0]]}
function doneList(y,L){const px=A.narrow?15:17;write('All done ✓',A.W/2,y+18,19,tone('good'));L.flatMap(t=>wrap(t,A.W-28,px)).forEach((t,j)=>write(t,A.W/2,y+52+j*(px+10),px))}
function sortScene(y){if(S.i>=SORT.length)return doneList(y,SORTED);
 const r=SORT[S.i],bw=(A.W-36)/2,bh=A.narrow?84:92,by=A.H-bh-12;[['Falls down',0],['Held up',1]].forEach(([t,k],j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:bh};rbox(z,tone('card'),tone('pick'),3);write(t,z.x+bw/2,by+bh/2,A.narrow?17:19,tone('ink'));zones.push({kind:'bin',k,...z})});
 const cw=Math.min(300,A.W-60),ch=74,at=grab&&grab.x!=null?{x:grab.x-cw/2,y:grab.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...at,w:cw,h:ch};rbox(z,tone('goodbg'),tone('rim'),2.5);
 wrap(r[0],cw-20,A.narrow?17:19).forEach((s,q,L)=>write(s,z.x+cw/2,z.y+ch/2+(q-(L.length-1)/2)*23,A.narrow?17:19));zones.push({kind:'card',...z});write(`${S.i+1} of ${SORT.length}`,A.W-12,y+6,14,tone('soft'),'right',700)}
function scene(y){const s=A.step,r=now();if(finished())return doneList(y,DONE[s].split('. ').map(t=>t.replace(/\.?$/,'.')));
 if(s===0)return hold4(y);if(s===4)return sortScene(y);if(s===1){write(`${S.i+1} of ${TUBES.length}`,A.W-12,y+6,14,tone('soft'),'right',700);return tubeScene(y+8,r,S.ball?S.ball.t:0)}
 const yb=answerRow(words(r))-8;write(`${S.i+1} of ${LISTS[s].length}`,A.W-12,y+6,14,tone('soft'),'right',700);const [fa,fb,sw]=falls(r);
 pairScene(y+10,yb,r,fa,fb,sw,true,!(s===3&&S.scr))}
function quizPic(y){const Q=QS[qi%QS.length]||QS[0],p=Q.pic,z={x:A.W*.2,y:y+4,w:A.W*.6,h:A.H-y-16},was=S.h;S.h=1;
 if(p==='hand')panel(2,z,0,false);if(p==='hook')panel(1,z,0,false);if(p==='table')panel(0,z,0,false);
 if(p==='tube')tubeScene(y+4,TUBES[1],0,true);
 if(p==='pair')pairScene(y+4,A.H-10,PAIRS[0],0,0,[0,0],true,true);if(p==='feather')pairScene(y+4,A.H-10,FLOATY[1],0,0,[0,0],true,true);
 if(p==='sheet'){ground(8,A.H-24,A.W-16);thing('sheet',A.W/2,y+(A.H-y)*.35,30,null,true)}
 if(p==='slide'){const k=X(),gy=A.H-24;ground(8,gy,A.W-16);k.strokeStyle=tone('metal');k.lineWidth=6;k.beginPath();k.moveTo(A.W*.3,gy);k.lineTo(A.W*.3,y+40);k.lineTo(A.W*.75,gy);k.stroke();thing('ball',A.W*.3,y+26,13,'blue')}S.h=was}
function draw(){zones=[];X().fillStyle=tone('bg');X().fillRect(0,0,A.W,A.H);const y=top();A.step===5?quizPic(y):scene(y);A.fx.draw(X())}
/* pointer */
function down(p){if(A.step>4||finished())return false;const z=zones.slice().reverse().find(q=>hit(p,q));if(!z)return false;grab={z,x0:p.x,y0:p.y,x:null,y:null,h0:S.h};return true}
function move(p){if(!grab)return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;
 if(grab.z.kind==='hand'&&!S.drop)S.h=Math.max(0,Math.min(1,grab.h0+(grab.y0-p.y)/((A.H)*.3)));A.redraw()}
function up(){const g=grab;grab=null;if(!g)return;const z=g.z,tap=g.x==null;
 if(z.kind==='thing')return tap?poke(z.j):remove(z.j);if(z.kind==='panel')return remove(z.j);
 if(z.kind==='cup')return tap&&guess(z.k);if(z.kind==='ans')return tap&&answer(z.k);
 if(z.kind==='hand')return letGo();if(z.kind==='sheet')return scrunch();if(z.kind==='bin')return tap&&sortCard(z.k);
 if(z.kind==='card'){if(tap)return A.redraw();const bin=zones.find(q=>q.kind==='bin'&&hit({x:g.x,y:g.y},q));if(bin)return sortCard(bin.k);A.redraw();return tell('Drop the card in a box.',true)}A.redraw()}
/* buttons for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const s=A.step,r=now();if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(s===0)HOLD.forEach((h,j)=>{if(!S.gone[j])add(h.btn,()=>remove(j))});
 if(r&&s===1)CUPS.forEach((n,k)=>add(`The ${n} cup`,()=>guess(k)));
 if(r&&s===3&&r.scrunch&&!S.scr)add('Scrunch the paper',scrunch);
 if(r&&(s===2||s===3)){add('Let go',letGo);words(r).forEach((t,k)=>add(t,()=>answer(k)))}
 if(r&&s===4){add('Falls down',()=>sortCard(0));add('Held up',()=>sortCard(1))}
 add('Start again',()=>STEPS[s].go(A))}
/* challenge */
function why(tag){let m=WHY[tag]||'Things fall down when you let go, unless something holds them up.';
 if(tag==='below')m='The ball falls down, but the tube carries it. It comes out at the end of the tube.';
 if(tag==='heavy')m='Heavy things do not fall faster. Let go together and they land together.';
 if(tag==='feather')m='The feather floats down slowly, because the air pushes on it. The ball drops fast.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label','Challenge picture. '+Q.q);A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* steps */
function setUp(){S.drop=false;S.t=0;S.scr=false;S.h=.5;S.glow=false}
function reset(){gen++;grab=null;for(const k in S)delete S[k];Object.assign(S,{i:0,note:null,slip:false,gone:[false,false,false,false],f:[0,0,0,0],v:[0,0,0,0],ball:null,landed:null,test:()=>{}});setUp()}
function open(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: do each move in turn */
function demo(i){STEPS[i].go();const g=gen,moves=[];let gap=330;
 if(i===0)HOLD.forEach((_,j)=>moves.push(()=>remove(j)));
 if(i===1){gap=1100;TUBES.forEach(r=>moves.push(()=>guess(r.end)))}
 if(i===2)PAIRS.forEach(()=>moves.push(letGo,()=>answer(1)));
 if(i===3)FLOATY.forEach(r=>{if(r.scrunch)moves.push(scrunch);moves.push(letGo,()=>answer(r.fast))});
 if(i===4)SORT.forEach(r=>moves.push(()=>sortCard(r[1])));
 moves.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*gap))}
const STEPS=[
{h:'Let go!',p:'Each thing is held up by something. Take that away and watch.',
 predict:{q:'The cup is on the table. We take the table away. What will the cup do?',opts:['Stay up in the air','Fall down'],ans:1},
 task:'Make all 4 things fall',show:()=>demo(0),go:()=>open(0)},
{h:'Down the tube',p:'A ball goes in at the top of a tube. Where does it come out?',
 predict:{q:'The tube bends. Where will the ball come out?',opts:['Straight under where it went in','At the end of the tube'],ans:1},
 task:'Find the ball 3 times',show:()=>demo(1),go:()=>open(1)},
{h:'Big and small',p:'Let go of two things at the same time. Watch the ground.',
 predict:{q:'A big heavy ball and a small light ball are let go together. Which lands first?',opts:['The big heavy ball','They land together'],ans:1},
 task:'Try all 3 pairs',show:()=>demo(2),go:()=>open(2)},
{h:'Floaty things',p:'Some things float down slowly. Which ones?',
 predict:{q:'Flat paper, and the same paper scrunched into a ball. Which lands first?',opts:['They land together','The paper ball'],ans:1},
 task:'Try all 3',show:()=>demo(3),go:()=>open(3)},
{h:'Falls or held up?',p:'Things fall down unless something holds them up.',
 task:'Sort all 8 cards',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.every(dt=>{if(!S.f)return false;let more=false;const snap=A.reduced();
   if(A.step===0)S.gone.forEach((g,j)=>{if(g&&S.f[j]<1){S.v[j]+=dt*3.4;S.f[j]=snap?1:Math.min(1,S.f[j]+S.v[j]*dt);more=more||S.f[j]<1}});
   if((A.step===2||A.step===3)&&S.drop&&S.t<3){S.t=snap?3:S.t+dt;more=S.t<3}return more});
  A.gest({down,move,up});buttons()}}).start()})})();
