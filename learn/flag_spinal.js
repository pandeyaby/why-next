/* Flagship – The Nervous System (Science, The Human Body, ages 9-11; NGSS 4-LS1-2). Five hands-on body scenes:
   tap a body map to find the central nervous system (brain + spinal cord, not the backbone); send signals from a toe,
   a hand and an eye and watch which ones ride up the spinal cord; touch a hot pan with and without the reflex short cut
   and see the hand pull away before the pain is felt; sort reflexes from choices; and catch a falling ruler to measure
   your own reaction time (t = sqrt(2d/g)). Not flagnerve (The Brain Controls the Body: senses, brain, muscles in
   order, for ages 5-7). Data and drawing: spinal_art.js. */
(()=>{const K=SPKIT,{PARTS,SRC,CARDS,CARDWHY,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F}=K;
/* each wrong challenge option has a tag; this gives the reply for that slip */
function slipFor(tag){let m='Think about which route the signal takes, and whether anyone has to decide.';
 if(tag==='bone')m='The backbone is bone. It protects the spinal cord, which is the nerve part inside it.';
 if(tag==='feelfirst')m='The spinal cord sends the pull-away signal before the message reaches your brain, so you pull first and feel it a moment later.';
 if(tag==='bigger')m='The ruler keeps falling until you catch it. A bigger number means it fell for longer, so that person was slower.';
 return K.SLIP[tag]||m}
VIS.reg('flagspinal',c=>{
let A,pad,quiz,qn=-1,epoch=0,drag=null,hit={};const S={};
const MODE=['map','route','pan','sort','ruler','quiz'];
const isIn=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const near=(p,q,d)=>Math.hypot(p.x-q.x,p.y-q.y)<=d;
function report(text,bad){S.msg=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
/* ---- 1: find the central nervous system ---- */
function tapPart(k){const P=PARTS.find(x=>x.k===k);S.hl=k;S.seen[k]=1;if(P.cns)S.found[k]=1;A.sound[P.cns?'pop':'tick']();
 const n=Object.keys(S.found).length;report(P.say+(P.cns?` (${n} of 2 central parts found)`:''),!P.cns&&k!=='eye')}
/* ---- 2: send a signal to the brain ---- */
function routeOf(k,P){if(k==='foot')return[P.foot,P.knee,P.hip,P.cordBot,{x:P.cordTop.x,y:P.brain.y+P.u},P.brain];
 if(k==='hand')return[P.hand,P.elbow,P.shoulder,P.neck,{x:P.cordTop.x,y:P.brain.y+P.u},P.brain];return[P.eye,P.brain]}
function send(k){if(S.busy)return;const e=epoch;S.sig={k,f:0};S.busy=1;A.sound.whoosh();report('Signal on its way\u2026',false);
 A.tween(S.sig,{f:1},k==='eye'?550:1100,'io',()=>{if(e!==epoch)return;S.busy=0;S.sent[k]=1;A.sound.pop();report(SRC.find(s=>s.k===k).done,false);then()})}
/* Show me chains its actions: the next one starts when this one ends */
function then(){const f=S.after;S.after=null;if(f)setTimeout(f,250)}
/* ---- 3: hot pan, with and without the reflex short cut ---- */
function touch(){if(S.busy)return;const e=epoch,withReflex=S.reflex;S.busy=1;S.pull=0;S.inF=0;S.outF=0;S.upF=0;S.downF=0;S.ouch=0;S.onPan=0;S.panLive=1;A.sound.whoosh();
 report(withReflex?'Hand on the hot pan! Signal racing to the spinal cord\u2026':'Hand on the hot pan, and no short cut. The signal has to go all the way to the brain\u2026',false);
 const tick=()=>e===epoch;const T0=performance.now();S.t0=T0;
 const pullAway=()=>{if(!tick())return;S.panLive=0;S.onPan=(performance.now()-T0)/1000;A.sound.pop();A.tween(S,{pull:1},300,'out')};
 const finish=()=>{if(!tick())return;S.busy=0;S.ran[withReflex?'reflex':'brain']=1;S.times[withReflex?'reflex':'brain']=S.onPan;
  report(withReflex?'Pulled away first, then "Ouch!": the spinal cord moved your hand before your brain felt the pain.':'Much slower: the hand sat on the pan while the signal went up to the brain and back down.',!withReflex);then()};
 A.tween(S,{inF:1},420,'io',()=>{if(!tick())return;
  if(withReflex){A.tween(S,{outF:1},350,'io',pullAway);A.tween(S,{upF:1},850,'io',()=>{if(!tick())return;S.ouch=1;A.sound.miss();setTimeout(finish,200)})}
  else A.tween(S,{upF:1},850,'io',()=>{if(!tick())return;S.ouch=1;S.think=1;A.redraw();setTimeout(()=>{if(!tick())return;S.think=0;A.tween(S,{downF:1},950,'io',()=>{pullAway();setTimeout(finish,300)})},450)})})}
function setReflex(on){if(S.busy)return;S.reflex=on?1:0;S.pull=0;S.inF=S.outF=S.upF=S.downF=0;S.ouch=0;A.sound.tick();
 report(on?'Reflex short cut on. Touch the pan.':'Reflex short cut off: now the brain has to decide before the hand can move. Touch the pan.',false)}
/* ---- 4: reflex or choice ---- */
function drop(i,asReflex){if(S.bin[i]!=null)return;S.held=null;const C=CARDS[i];
 if(!!C.r!==asReflex){S.wrong=i;A.sound.miss();return report(`"${C.t}": ${CARDWHY[C.r]}`,true)}
 S.bin[i]=asReflex;S.wrong=-1;A.sound.pop();const left=CARDS.length-Object.keys(S.bin).length;report(`${C.t}: ${asReflex?'a reflex':'a choice'}.${left?` ${left} left.`:''}`,false)}
/* ---- 5: ruler drop reaction test ---- */
function ready(){if(S.armed||S.falling||S.catches.length>=6)return;const e=epoch;S.armed=1;S.d=0;S.caught=0;A.sound.tick();report('Get ready\u2026 watch the ruler. Tap Catch the moment it moves.',false);
 S.wait=setTimeout(()=>{if(e!==epoch)return;S.armed=0;S.falling=1;S.t0=performance.now();A.kick()},1100+Math.random()*1600)}
function grab(){if(S.armed){clearTimeout(S.wait);S.armed=0;A.sound.miss();return report('Too early! The ruler had not moved yet. Press Get ready and wait for it to fall.',true)}
 if(!S.falling)return;const t=(performance.now()-S.t0)/1000;land(t)}
function land(t){S.falling=0;const d=K.fallDist(t);if(d>30){S.d=30;A.sound.miss();return report('Missed: it fell past 30 cm, so you took longer than 0.25 s. Try again.',true)}
 S.d=d;S.caught=1;S.catches.push(d);A.sound.pop();report(`Caught at ${d.toFixed(1)} cm. That is a reaction time of ${t.toFixed(2)} s.${S.catches.length<3?' Go again.':''}`,false)}
function fakeCatch(t){if(S.falling||S.armed)return;const e=epoch;S.d=0;S.caught=0;S.falling=0;S.anim=1;
 A.tween(S,{d:K.fallDist(t)},260,'in',()=>{if(e!==epoch)return;S.anim=0;land(t)})}
/* ---- drawing ---- */
function header(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,lines=K.wrap(g,text,A.W-36,f),lh=s*1.3,h=lines.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');K.rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';lines.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!good){const f2=`700 ${s-2}${F}`,more=K.wrap(g,S.msg,A.W-28,f2).slice(0,4);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);more.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.28));y+=more.length*(s-2)*1.28+6}return y}
function tile(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):st==='sel'?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`800 ${A.narrow?12:14}${F}`,rows=K.wrap(g,t,r.w-10,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';rows.forEach((x,j)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(j-(rows.length-1)/2)*15))}
/* body fitted into the left part of the stage: its half-width is 0.23 of its height */
function bodyBox(y0,frac){const h=Math.min(A.H-y0-14,(A.W*frac*2-16)/.46),cx=Math.max(8+.23*h,A.W*frac);return K.geo(cx,y0+6,h)}
function drawMap(y0){const P=bodyBox(y0,.32);hit.P=P;K.body(A.ctx,P,S.hl,A.col.dark,S.found);
 const x=A.W*.58,w=A.W-x-10,gap=8,th=Math.min(48,(A.H-y0-14-gap*5)/6);hit.tiles=PARTS.map((p,i)=>({k:p.k,x,y:y0+6+i*(th+gap),w,h:th}));
 hit.tiles.forEach(r=>{const p=PARTS.find(q=>q.k===r.k);tile(r,(S.found[r.k]?'\u2713 ':'')+p.t,S.hl===r.k?(p.cns?'ok':'sel'):S.found[r.k]?'ok':'')});
 if(S.hl){const r=hit.tiles.find(q=>q.k===S.hl),pt={brain:P.brain,cord:{x:P.cordTop.x,y:(P.cordTop.y+P.cordBot.y)/2},bone:{x:P.cordTop.x+.7*P.u,y:P.cordTop.y+3*P.u},arm:P.elbow,leg:P.knee,eye:P.eye}[S.hl];
  const g=A.ctx;g.strokeStyle=A.col.dark?'#93c5fd':SEL;g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(r.x,r.y+r.h/2);g.lineTo(pt.x,pt.y);g.stroke();g.setLineDash([])}}
function drawRoute(y0){const P=bodyBox(y0,.32),g=A.ctx;hit.P=P;K.body(g,P,null,A.col.dark,{brain:1,cord:1});
 const x=A.W*.58,w=A.W-x-10,th=Math.min(56,(A.H-y0)/5);hit.src=SRC.map((s,i)=>({k:s.k,x,y:y0+10+i*(th+10),w,h:th}));
 hit.src.forEach(r=>tile(r,(S.sent[r.k]?'\u2713 ':'')+SRC.find(s=>s.k===r.k).t,S.sig&&S.sig.k===r.k?'sel':S.sent[r.k]?'ok':''));
 if(S.sig){const pts=routeOf(S.sig.k,P);g.strokeStyle='rgba(234,88,12,.85)';g.lineWidth=4;g.beginPath();g.moveTo(pts[0].x,pts[0].y);
  for(let f=0;f<=S.sig.f;f+=.02){const q=K.along(pts,f);g.lineTo(q.x,q.y)}g.stroke();K.spark(g,K.along(pts,S.sig.f),'#ea580c')}
 const sz=A.narrow?12:14;K.pill(g,'Spinal cord',P.cordTop.x-P.u*3.4,P.cordBot.y-P.u*1.2,'#0f172a','#fde68a',sz);K.pill(g,'Brain',P.brain.x-P.u*4,P.brain.y,'#0f172a','#fbcfe8',sz)}
function drawPan(y0){const g=A.ctx,dk=A.col.dark,room=A.H-y0-30-96,P0=K.geo(A.W*.36,y0+30,Math.min(room,A.W*.9)),u=P0.u,pull=S.pull||0;
 const P=Object.assign({},P0,{hand:{x:P0.hand.x-pull*1.2*u,y:P0.hand.y-pull*3*u},elbow:{x:P0.elbow.x+pull*.4*u,y:P0.elbow.y-pull*.8*u}});hit.P=P;
 /* the hot pan under the hand */
 const pw=Math.min(84,A.W*.2),ph=pw*.3,px=P0.hand.x+pw*.3,py=P0.hand.y+4;K.body(g,P,null,dk,{brain:1,cord:1});g.fillStyle=dk?'#64748b':'#334155';K.rr(g,px-pw/2,py,pw,ph,6);g.fill();
 g.fillStyle='#ef4444';g.fillRect(px-pw/2+4,py+ph-5,pw-8,3);g.fillStyle=dk?'#94a3b8':'#1e293b';K.rr(g,px+pw/2,py+ph*.3,pw*.55,ph*.3,3);g.fill();
 if(S.panLive||!pull){g.strokeStyle='rgba(239,68,68,.85)';g.lineWidth=2.5;[-.3,0,.3].forEach(o=>{const x=px+o*pw;g.beginPath();g.moveTo(x,py-4);g.quadraticCurveTo(x+8,py-14,x,py-24);g.stroke()})}
 K.pill(g,'HOT',px,py+ph+14,'#ffffff','#b91c1c',A.narrow?11:13);hit.pan={x:px-pw/2-10,y:py-30,w:pw+20,h:ph+40};
 const inR=[P0.hand,P0.elbow,P0.shoulder,P0.neck],outR=inR.slice().reverse().map(p=>({x:p.x+5,y:p.y+5})),upR=[P0.neck,{x:P0.cordTop.x,y:P0.brain.y+u},P0.brain];
 const dot=(pts,f,col)=>{if(f>0&&f<1)K.spark(g,K.along(pts,f),col)};dot(inR,S.inF,'#ea580c');dot(outR,S.outF,'#2563eb');dot(upR,S.upF,'#db2777');dot(upR.slice().reverse().concat(outR.slice(1)),S.downF,'#2563eb');
 const sz=A.narrow?12:14;
 K.pill(g,S.reflex?'Reflex short cut: ON':'Reflex short cut: OFF',A.W/2,y0+14,'#0f172a',S.reflex?'#bbf7d0':'#fecaca',sz);
 if(pull>.5)K.pill(g,'Pulled away!',P.hand.x,P.hand.y-2.4*u,'#0f172a','#bfdbfe',sz);
 if(S.ouch)K.pill(g,S.think?'Ouch! Brain decides\u2026':'Ouch! (felt now)',P0.brain.x+4*u,P0.brain.y,'#0f172a','#fbcfe8',sz);
 /* time-on-the-pan bars for each run */
 const bx=12,bw=A.W*.42,by=A.H-58;[['reflex','With reflex'],['brain','Waiting for brain']].forEach(([k,t],i)=>{const v=S.times[k];g.font=`700 ${sz}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='middle';
  g.fillText(t,bx,by+i*26);const x0=bx+(A.narrow?118:140),wmax=Math.max(40,A.W-x0-20);g.fillStyle=dk?'#334155':'#e2e8f0';K.rr(g,x0,by+i*26-7,wmax,14,7);g.fill();
  if(v){g.fillStyle=k==='reflex'?'#16a34a':'#dc2626';K.rr(g,x0,by+i*26-7,Math.max(8,wmax*Math.min(1,v/4)),14,7);g.fill()}});
 g.font=`600 ${A.narrow?11:13}${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.textAlign='left';g.fillText('Time on the hot pan (slowed down)',bx,by-22)}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,bh=Math.max(62,(A.H-y0)*.17),bw=(A.W-24)/2;hit.bins=[];
 [['Reflex',true],['Choice',false]].forEach(([t,r],i)=>{const b={r,x:8+i*(bw+8),y:y0+4,w:bw,h:bh},hover=drag&&drag.card!=null&&isIn(drag,b);hit.bins.push(b);
  g.fillStyle=hover?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');K.rr(g,b.x,b.y,b.w,b.h,12);g.fill();g.strokeStyle=hover?SEL:r?'#c2410c':EDGE;g.lineWidth=hover?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(r?'Reflex (automatic)':'Choice (you decide)',b.x+b.w/2,b.y+8);
  const n=Object.values(S.bin).filter(v=>v===r).length;if(n){g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;g.fillText(`\u2713 ${n}`,b.x+b.w/2,b.y+34)}});
 const cw=(A.W-24)/2,ch=Math.min(54,(A.H-y0-bh-24)/4-8);let n=0;hit.cards=[];
 CARDS.forEach((C,i)=>{if(S.bin[i]!=null)return;const r={i,x:8+(n%2)*(cw+8),y:y0+bh+14+Math.floor(n/2)*(ch+8),w:cw,h:ch};n++;hit.cards.push(r);if(drag&&drag.card===i)return;tile(r,C.t,S.wrong===i?'no':S.held===i?'sel':'')});
 if(drag&&drag.card!=null)tile({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},CARDS[drag.card].t,'sel')}
function drawRuler(y0){K.ruler(A.ctx,A,S,y0)}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];hit={};
 if(m==='quiz'){header('Challenge: brain, spinal cord and reflexes',1);return}
 const f=Object.keys(S.found).length,sn=Object.keys(S.sent).length,sorted=Object.keys(S.bin).length,ran=Object.keys(S.ran).length;
 const top={map:[f===2?DONE[0]:`Tap the parts. Find the central nervous system (${f} of 2).`,f===2],route:[sn===3?DONE[1]:`Send a signal from each place (${sn} of 3).`,sn===3],
  pan:[ran===2?DONE[2]:'Touch the pan with the reflex on, then with it off.',ran===2],sort:[sorted===8?DONE[3]:`Reflex or choice? (${sorted} of 8)`,sorted===8],
  ruler:[S.catches.length>=3?DONE[4]:`Catch the falling ruler (${S.catches.length} of 3).`,S.catches.length>=3]}[m];
 const y=header(top[0],top[1]);({map:drawMap,route:drawRoute,pan:drawPan,sort:drawSort,ruler:drawRuler})[m](y);A.fx.draw(g)}
/* ---- pointer: tap a body part or tile, send from the body, tap the pan, drag cards, tap to catch ---- */
function bodyPart(p,P){if(near(p,P.brain,P.u*1.6))return'brain';if(near(p,P.eye,P.u*.9))return'eye';
 if(Math.abs(p.x-P.cordTop.x)<=P.u*.9&&p.y>P.cordTop.y&&p.y<P.cordBot.y+P.u)return Math.abs(p.x-P.cordTop.x)<=P.u*.3?'cord':'bone';
 if(near(p,P.elbow,P.u*1.6)||near(p,P.hand,P.u*1.4))return'arm';if(near(p,P.knee,P.u*1.8)||near(p,P.foot,P.u*1.4))return'leg';return null}
function down(p){const m=MODE[A.step];
 if(m==='map'){const t=(hit.tiles||[]).find(r=>isIn(p,r));const k=t?t.k:hit.P&&bodyPart(p,hit.P);if(k)tapPart(k);return false}
 if(m==='route'){const t=(hit.src||[]).find(r=>isIn(p,r));if(t){send(t.k);return false}const P=hit.P;if(!P)return false;
  if(near(p,P.foot,P.u*2))send('foot');else if(near(p,P.hand,P.u*2))send('hand');else if(near(p,P.eye,P.u*1.4))send('eye');return false}
 if(m==='pan'){if(isIn(p,hit.pan)||near(p,hit.P.hand,hit.P.u*2))touch();return false}
 if(m==='sort'){const r=(hit.cards||[]).find(q=>isIn(p,q));if(r){drag={card:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
  const b=(hit.bins||[]).find(q=>isIn(p,q));if(b&&S.held!=null)drop(S.held,b.r);return false}
 if(m==='ruler'){if(S.falling||S.armed)grab();else ready();return false}
 return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const b=(hit.bins||[]).find(q=>isIn(p,q));if(b)return drop(d.card,b.r);
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<10){S.held=d.card;return report(`Picked "${CARDS[d.card].t}". Now tap Reflex or Choice.`,false)}A.redraw()}
/* ---- a button for every tap and drag ---- */
function buttons(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='map')PARTS.forEach(p=>add('Tap: '+p.t,()=>tapPart(p.k)));
 if(m==='route')SRC.forEach(s=>add(s.t,()=>send(s.k)));
 if(m==='pan'){add('Touch the hot pan',touch);add(S.reflex?'Turn the reflex short cut off':'Turn the reflex short cut on',()=>setReflex(!S.reflex))}
 if(m==='sort'){const i=CARDS.findIndex((_,j)=>S.bin[j]==null);if(i>=0){add(`${CARDS[i].t}: reflex`,()=>drop(i,true));add(`${CARDS[i].t}: choice`,()=>drop(i,false))}}
 if(m==='ruler'){add('Get ready',ready);add('Catch!',grab)}}
/* ---- challenge ---- */
function nextQ(){qn++;const Q=QS[qn%QS.length],opts=[[Q.a,'ok'],...Q.o],turn=(qn+2)%3,order=opts.slice(turn).concat(opts.slice(0,turn));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},row,v).onclick=()=>mark(t,Q.a)});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const say=right?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(say)}
/* ---- steps ---- */
function reset(){epoch++;drag=null;if(S.wait)clearTimeout(S.wait);for(const k in S)delete S[k];
 Object.assign(S,{hl:null,seen:{},found:{},sig:null,busy:0,sent:{},reflex:1,pull:0,inF:0,outF:0,upF:0,downF:0,ouch:0,think:0,panLive:0,after:null,onPan:0,ran:{},times:{},
  bin:{},held:null,wrong:-1,armed:0,falling:0,caught:0,d:0,catches:[],msg:null,bad:false,check:()=>{}})}
function begin(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,gap){STEPS[i].go();const e=epoch;acts.forEach((f,j)=>setTimeout(()=>{if(e===epoch)f()},(j+1)*gap))}
const STEPS=[
{h:'The control centre',p:TXT[0],predict:{q:'Your spinal cord is\u2026',opts:['The bones of your back','A thick bundle of nerves inside your backbone'],ans:1},task:'Find both parts of the central nervous system',show:()=>demo(0,[()=>tapPart('bone'),()=>tapPart('brain'),()=>tapPart('cord')],900),go:()=>begin(0,()=>S.found.brain&&S.found.cord)},
{h:'The main road to the brain',p:TXT[1],predict:{q:'How does a message from your big toe reach your brain?',opts:['It travels in your blood','Along nerves, then up the spinal cord'],ans:1},task:'Send a signal from the toe, the hand and the eye',show:()=>demo(1,[()=>{S.after=()=>{S.after=()=>send('eye');send('hand')};send('foot')}],200),go:()=>begin(1,()=>Object.keys(S.sent).length===3)},
{h:'Ouch, a hot pan!',p:TXT[2],predict:{q:'You touch a hot pan. What happens first?',opts:['You feel the pain, then pull away','You pull away, then feel the pain'],ans:1},task:'Touch the pan with the reflex on and with it off',show:()=>demo(2,[()=>{S.after=()=>{setReflex(false);touch()};touch()}],200),go:()=>begin(2,()=>S.ran.reflex&&S.ran.brain)},
{h:'Reflex or choice?',p:TXT[3],task:'Sort all 8 cards',show:()=>demo(3,CARDS.map((C,i)=>()=>drop(i,!!C.r)),420),go:()=>begin(3,()=>Object.keys(S.bin).length===8)},
{h:'Catch the ruler',p:TXT[4],predict:{q:'Sam catches the ruler at 25 cm. Ali catches it at 12 cm. Who reacted faster?',opts:['Sam: 25 is the bigger number','Ali: the ruler fell less far'],ans:1},task:'Catch the ruler 3 times',show:()=>demo(4,[()=>fakeCatch(.21),()=>fakeCatch(.19),()=>fakeCatch(.23)],700),go:()=>begin(4,()=>S.catches.length>=3)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.32,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Nervous system lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.every(()=>{if(!S.falling)return false;const t=(performance.now()-S.t0)/1000;S.d=K.fallDist(t);if(S.d>30)land(t);return true});A.gest({down,move,up});buttons()}}).start()})})();
