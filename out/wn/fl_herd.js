/* Flagship – Animal Groups & Survival (Science, ages 8-9; NGSS 3-LS2-1). Five scenes and a challenge, each testing one
   reason some animals live in groups and then weighing it as evidence: safety in numbers (a shark takes one fish, so
   in a shoal of n your chance is 1 in n); many eyes (pigeons look up at random, so a flock spots a hawk sooner, as in
   Kenward's goshawk study); hunting together (a wolf pack and Yellowstone's elk and bison, where extra wolves stop
   helping and the meat is shared); costs as well as benefits; and building a claim-evidence-reasoning argument with
   opinions and off-topic facts left out. Data, pictures and evidence notes: herd_art.js. */
(()=>{const K=HERDKIT,{INK,PALE,OK,BAD,RULE,PICK,YOU,FONT,PREY,CARDS,ARGS,SLOT,ASKS,INTRO,ALT,DONE,SAFE}=K;
/* the coach line for a wrong challenge answer: names the slip, never a bare "try again" */
function coach(tag){let m=K.SLIP[tag]||'Ask what the evidence shows: who was seen, what was counted, and how that helps the animals survive.';
 if(tag==='alone')m='Only an animal on its own is the one every time. In a group, the hunter takes one, so your chance is 1 in the group size.';
 if(tag==='more')m='Not every extra wolf helps. Elk hunts worked more often up to about 4 wolves; after that, more wolves added little and shared the meat.';
 if(tag==='opinion')m='That is an opinion: nobody saw or measured it. Evidence is what was seen or measured, like the goshawk results.';
 return m}
VIS.reg('flagherd',c=>{
let A,ctl,quiz,qn=-1,gen=0,hits=[];const S={};
const SCENE=['dilute','eyes','hunt','cost','argue','quiz'];
const within=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,good=()=>night()?'#86efac':OK,bad=()=>night()?'#fca5a5':BAD,blue=()=>night()?'#93c5fd':PICK,me=()=>night()?'#fdba74':YOU;
const scatter=K.scatter;
function tell(msg,wrong){S.msg=msg;S.bad=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.test()}
/* ---------- scene 1: safety in numbers ---------- */
function shoal(v){S.n=Math.max(1,Math.min(20,v));tell(S.n===1?'Just you, alone in the sea.':`A shoal of ${S.n} fish, with you in it. If the shark takes one, your chance is 1 in ${S.n}.`)}
function attack(){const n=S.n,i=Math.floor(S.rs()*n),got=i===0;S.target=i;S.sw={t:0};A.tween(S.sw,{t:1},500,'io',()=>{S.sw=null;A.redraw()});
 if(n===1){S.alone++;S.aloneHit++}else if(n>=10){S.big++;if(got)S.bigHit++}else S.mid++;
 tell(`Attack with ${n} fish: the shark caught ${got?'you':'another fish'}. `+(n===1?'Alone, it is you every time.':`Your chance was 1 in ${n}.`)+(n<10&&n>1?' Try a shoal of 10 or more too.':''))}
/* ---------- scene 2: many eyes ---------- */
function flock(v){S.f=Math.max(1,Math.min(30,v));tell(S.f===1?'One pigeon, feeding alone.':`A flock of ${S.f} pigeons, heads down, feeding.`)}
function hawkGo(){const f=S.f,d=K.hawkRun(S.rh,f),late=d<SAFE;S.runs.push({f,d,late});if(f===1)S.e1++;else if(f>=10)S.e10++;
 S.hk={x:100};A.tween(S.hk,{x:Math.max(d,0)},600,'out',()=>{A.redraw()});S.spot=d;
 tell(d?`${f===1?'The pigeon':'One pigeon'} looked up and spotted the hawk ${d} m away. `+(late?'Too late: the hawk caught a pigeon.':'Plenty of time: '+(f===1?'it flew off.':'the whole flock flew off.')):`Nobody looked up in time. The hawk caught ${f===1?'the pigeon':'a pigeon'}.`)}
/* ---------- scene 3: hunting together ---------- */
function prey(p){S.prey=p;tell(`The pack is hunting ${PREY[p].word}. ${K.huntWords(p,S.pack)}`)}
function pack(v){S.pack=Math.max(1,Math.min(14,v));tell(`Pack of ${S.pack} wolf${S.pack>1?'ves':''}. Press Hunt to see how it goes.`)}
function hunt(){const p=S.prey,n=S.pack;if(p==='elk'&&n===1)S.h.e1=1;if(p==='elk'&&n>=4)S.h.e4=1;if(p==='bison'&&n>=9)S.h.b9=1;S.hunted=1;
 const need=[!S.h.e1&&'an elk with 1 wolf',!S.h.e4&&'an elk with 4 or more',!S.h.b9&&'a bison with 9 or more'].filter(Boolean);
 tell(`${K.huntWords(p,n)} Each wolf gets 1/${n} of the meat.`+(need.length?` Still to try: ${need.join(', ')}.`:''))}
/* ---------- scene 4: benefits and costs ---------- */
function sortCard(b){const C=CARDS[S.ci];if(!C)return;if(b!==C[1])return tell(`Not a ${b?'cost':'benefit'}. ${C[2]}`,true);S.bins[b].push(C[0]);S.ci++;
 tell(`Yes, a ${b?'cost':'benefit'}. ${C[2]}`)}
/* ---------- scene 5: claim, evidence, reasoning ---------- */
const ORDER=K.ORDER;
function pick(i){const X=ARGS[S.ai];if(!X||Object.values(S.slots).includes(i))return;S.sel=i;tell(`Picked: \u201c${X.cards[i].s}\u201d Now tap the box it belongs in.`)}
function put(slot,i){const X=ARGS[S.ai];if(!X)return;if(i==null)i=S.sel;if(i==null)return tell('Pick a card first, then a box.',true);const cd=X.cards[i];S.sel=null;
 if(cd.k==='x')return tell(cd.why+' Leave it out of the argument.',true);
 if(cd.k!==slot)return tell(cd.k==='c'?`That card is the idea being argued, so it is the Claim, not the ${SLOT[slot]}.`:cd.k==='e'?`That card says what was seen or measured, so it is the Evidence, not the ${SLOT[slot]}.`:`That card explains why the evidence supports the claim, so it is the Reasoning, not the ${SLOT[slot]}.`,true);
 S.slots[slot]=i;if(['c','e','r'].every(k=>S.slots[k]!=null)){S.built++;if(S.ai===0){S.ai=1;S.slots={c:null,e:null,r:null};return tell('Argument 1 is built, and the opinion and the off-topic fact stayed out. Now build one about wolves.')}
  S.ai=2;return tell('Both arguments are built: claim, evidence and reasoning.')}
 tell(`Yes: that is the ${SLOT[slot]}.`)}
/* ---------- drawing ---------- */
function write(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,x,y,w,px,col,wt){const g=A.ctx,rows=K.wrap(g,t,w,`${wt||700} ${px}${FONT}`);rows.forEach((r,i)=>write(r,x,y+i*px*1.25,px,col,'left',wt||700));return rows.length*px*1.25}
function box(z,mood){const g=A.ctx,D=night();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=mood?2.5:1.4;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function top(t,won){const g=A.ctx,D=night(),px=A.narrow?15:17,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 rows.forEach((s,i)=>write(s,20,16+px*.6+i*px*1.3,px,ink(),'left',800));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-32,nf).slice(0,3);ls.forEach((s,i)=>write(s,16,y+px*.5+i*(px+3),px-1,S.bad?bad():good(),'left',700));y+=ls.length*(px+3)+6}
 return y}
const DRAW={
 dilute(y){const g=A.ctx,D=night(),sea={x:10,y,w:A.W-20,h:A.H-y-(A.narrow?62:44)};g.fillStyle=D?'#0c4a6e':'#bae6fd';K.path(g,sea.x,sea.y,sea.w,sea.h,14);g.fill();hits.push({...sea,sea:1});
  const s=Math.max(16,Math.min(30,sea.w/16));S.fp.slice(0,S.n).forEach((p,i)=>{const x=sea.x+p.x*sea.w,y2=sea.y+p.y*sea.h,hit=S.sw&&S.target===i&&S.sw.t>.45;
   K.fish(g,x,y2,s,i===0?me():(D?'#7dd3fc':'#0369a1'),1);if(i===0){g.strokeStyle=me();g.lineWidth=2.5;g.beginPath();g.arc(x,y2,s*.7,0,7);g.stroke();write('you',x,y2-s*.95,A.narrow?12:13,ink())}
   if(hit){g.strokeStyle=D?'#fca5a5':BAD;g.lineWidth=3;g.beginPath();g.arc(x,y2,s*.8,0,7);g.stroke()}});
  let sx=sea.x+s*1.2,sy=sea.y+sea.h/2;if(S.sw&&S.fp[S.target]){const tx=sea.x+S.fp[S.target].x*sea.w,ty=sea.y+S.fp[S.target].y*sea.h,k=S.sw.t<.5?S.sw.t*2:2-S.sw.t*2;sx+=(tx-sx)*k;sy+=(ty-sy)*k}
  K.shark(g,sx,sy,s*2.2,D);const px=A.narrow?13:15,ty=A.H-(A.narrow?48:26);
  write(`Fish: ${S.n}   Your chance of being caught: 1 in ${S.n}`,A.W/2,ty,px,ink());
  const t1=`Alone: ${S.alone} attacks, caught you ${S.aloneHit}.`,t2=`Shoal of 10+: ${S.big} attacks, caught you ${S.bigHit}.`;
  if(A.narrow){write(t1,A.W/2,ty+18,12,ink(),'center',700);write(t2,A.W/2,ty+34,12,ink(),'center',700)}else write(t1+'   '+t2,A.W/2,ty+18,13,ink(),'center',700)},
 eyes(y){const g=A.ctx,D=night(),fy=y+30,fh=A.H-fy-(A.narrow?140:112),fd={x:A.W*.28,y:fy,w:A.W*.72-10,h:fh};g.fillStyle=D?'#14532d':'#dcfce7';K.path(g,fd.x,fd.y,fd.w,fd.h,12);g.fill();hits.push({...fd,field:1});
  const s=Math.max(14,Math.min(26,fd.w/12)),flown=S.spot>=SAFE&&!S.hk;S.pp.slice(0,S.f).forEach((p,i)=>{const x=fd.x+p.x*fd.w,yy=fd.y+p.y*fd.h-(flown?fd.h*.25*(1+i%3):0);K.pigeon(g,x,yy,s,i===0?!!S.spot:false,D)});
  const x0=14,x1=A.W-14,X=d=>x1-(d/100)*(x1-x0),hx=S.hk?S.hk.x:(S.spot!=null?Math.max(S.spot,0):100),tx=x0+s+(1-hx/100)*(fd.x+fd.w*.45-x0-s);K.hawk(g,tx,y+14,s*1.6,D);
  write(S.spot!=null&&!S.hk?(S.spot?`spotted at ${S.spot} m`:'never spotted'):'hawk',tx,y+30+s*.2,A.narrow?11:12,ink(),'center',700);
  const ry=fd.y+fd.h+20;g.strokeStyle=RULE;g.lineWidth=2;g.beginPath();g.moveTo(x0,ry);g.lineTo(x1,ry);g.stroke();[100,75,50,25].forEach(d=>write(d+' m',X(d),ry+12,A.narrow?11:12,ink(),'center',700));
  g.strokeStyle=bad();g.setLineDash([4,4]);g.beginPath();g.moveTo(X(SAFE),ry-8);g.lineTo(X(SAFE),ry+4);g.stroke();g.setLineDash([]);
  [['1 pigeon',r=>r.f===1],['10 or more pigeons',r=>r.f>=10]].forEach(([lab,f],k)=>{const yy=ry+42+k*30;write(lab,x0,yy-13,A.narrow?11:12,ink(),'left',800);
   S.runs.filter(f).forEach((r,j)=>{const x=r.d?X(r.d):x1-4;g.fillStyle=r.late?bad():good();g.beginPath();if(r.late){g.rect(x-5,yy-5-(j%2)*0,10,10)}else g.arc(x,yy,6,0,7);g.fill()})});
  if(A.narrow){write('Where the hawk was spotted.',A.W/2,ry+96,11,ink(),'center',700);write('Circle = in time, square = too late.',A.W/2,ry+111,11,ink(),'center',700)}else write('Where the hawk was spotted. Circle = in time, square = too late.',A.W/2,ry+98,12,ink(),'center',700)},
 hunt(y){const g=A.ctx,D=night(),s=Math.max(22,Math.min(38,A.W/12)),pz={x:10,y,w:A.W*.5-15,h:s*4.3};box(pz,'');hits.push({...pz,den:1});
  for(let i=0;i<S.pack;i++){const cols=A.narrow?3:4,cx=pz.x+12+(i%cols+.5)*((pz.w-24)/cols),cy=pz.y+s*.55+Math.floor(i/cols)*s*.75;K.wolf(g,cx,cy,s*.9,D)}
  write(`Pack: ${S.pack}`,pz.x+pz.w/2,pz.y+pz.h-12,A.narrow?13:15,ink());
  ['elk','bison'].forEach((p,k)=>{const z={x:A.W*.5+5+k*((A.W*.5-15)/2),y,w:(A.W*.5-15)/2-5,h:s*2.4};box(z,S.prey===p?'on':'');K.bigbeast(g,z.x+z.w/2,z.y+z.h*.42,s*1.2,p,D);write(p,z.x+z.w/2,z.y+z.h-11,A.narrow?13:15,ink());hits.push({...z,prey:p})});
  const by=y+s*2.4+16,bw=A.W*.5-15,bx=A.W*.5+5,lv=K.huntLevel(S.prey,S.pack);write('How often the hunt works',bx,by,A.narrow?11:13,ink(),'left',800);
  g.fillStyle=D?'#334155':'#e2e8f0';K.path(g,bx,by+10,bw,16,8);g.fill();g.fillStyle=blue();K.path(g,bx,by+10,Math.max(8,bw*lv),16,8);g.fill();
  write('pattern only, not exact',bx+bw,by+38,A.narrow?10:11,ink(),'right',600);
  const my=pz.y+pz.h+16,r=Math.min(46,(A.H-my-40)/2.4),cx=A.W/2,cy=my+r+18;write(`The meat, in ${S.pack} share${S.pack>1?'s':''}`,cx,my+4,A.narrow?12:14,ink());
  g.fillStyle=D?'#fca5a5':'#b91c1c';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle=D?'#0f172a':'#fff';g.lineWidth=2;for(let i=0;i<S.pack&&S.pack>1;i++){const a=i/S.pack*6.283-1.571;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));g.stroke()}
  write(`Each wolf: 1/${S.pack}`,cx,cy+r+14,A.narrow?12:14,ink())},
 cost(y){const g=A.ctx,C=CARDS[S.ci],px=A.narrow?14:16,ch=A.narrow?64:56,cz={x:20,y:y+4,w:A.W-40,h:ch};
  if(C){let z=cz;if(S.drag)z={...cz,x:S.drag.x-cz.w/2,y:S.drag.y-ch/2};box(z,'on');const rows=K.wrap(g,C[0],z.w-20,`800 ${px}${FONT}`);rows.forEach((r,i)=>write(r,z.x+z.w/2,z.y+z.h/2+(i-(rows.length-1)/2)*px*1.25,px,ink()));hits.push({...cz,card:1});
   write(`Card ${S.ci+1} of ${CARDS.length}`,A.W/2,cz.y+ch+14,A.narrow?12:13,ink(),'center',700)}
  const by=cz.y+ch+30,bh=A.H-by-10,bw=(A.W-30)/2;[['Benefit',0],['Cost',1]].forEach(([lab,b])=>{const z={x:10+b*(bw+10),y:by,w:bw,h:bh};box(z,'');write(lab,z.x+z.w/2,z.y+18,px+2,b?bad():good());hits.push({...z,bin:b});
   S.bins[b].forEach((t,i)=>{const rows=K.wrap(g,t,z.w-16,`700 ${A.narrow?11:13}${FONT}`).slice(0,2);rows.forEach((r,j)=>write(r,z.x+8,z.y+42+i*(A.narrow?34:30)+j*13,A.narrow?11:13,ink(),'left',700))})})},
 argue(y){const g=A.ctx,X=ARGS[Math.min(S.ai,1)],px=A.narrow?12:14,done=S.ai>1;let yy=y+4+para(done?`Both built. Argument 2: ${X.t}`:`Argument ${S.ai+1} of 2: ${X.t}`,16,y+6,A.W-32,px+1,ink(),800);
  ['c','e','r'].forEach(k=>{const i=S.slots[k],t=i!=null?X.cards[i].s:'',rows=t?K.wrap(g,t,A.W-130,`700 ${px}${FONT}`):[''],h=Math.max(34,rows.length*px*1.25+14),z={x:10,y:yy,w:A.W-20,h};
   box(z,i!=null?'ok':'');write(SLOT[k],18,yy+h/2,px,blue(),'left',800);rows.forEach((r,j)=>write(r,110,yy+h/2+(j-(rows.length-1)/2)*px*1.25,px,ink(),'left',700));hits.push({...z,slot:k});yy+=h+6});
  if(done)return;yy+=6;ORDER[S.ai].forEach(i=>{if(Object.values(S.slots).includes(i))return;const t=X.cards[i].s,rows=K.wrap(g,t,A.W-44,`700 ${px}${FONT}`),h=rows.length*px*1.25+12;let z={x:14,y:yy,w:A.W-28,h};
   const dz=S.drag&&S.drag.i===i?{...z,x:S.drag.x-z.w/2,y:S.drag.y-h/2}:z;box(dz,S.sel===i?'on':'');rows.forEach((r,j)=>write(r,dz.x+10,dz.y+6+px*.6+j*px*1.25,px,ink(),'left',700));hits.push({...z,ci:i});yy+=h+6})}};
const OVER={dilute:()=>S.alone>=3&&S.big>=5,eyes:()=>S.e1>=3&&S.e10>=3,hunt:()=>!!(S.h.e1&&S.h.e4&&S.h.b9),cost:()=>S.ci>=CARDS.length,argue:()=>S.built>=2};
const nudge=k=>K.nudge(k,S);
function draw(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: why live in a group?',1);const s=Math.min(60,A.W/8);K.fish(g,A.W*.2,y+50,s,me(),1);K.pigeon(g,A.W*.4,y+50,s*.8,true,night());K.wolf(g,A.W*.6,y+50,s,night());K.bigbeast(g,A.W*.8,y+50,s,'bison',night());return}
 const won=OVER[k]();DRAW[k](top(won?DONE[A.step]:nudge(k),won));A.fx.draw(g)}
/* ---------- pointer: tap the sea or field to add animals, tap prey, drag cards into boxes ---------- */
function down(p){const k=SCENE[A.step],z=[...hits].reverse().find(r=>within(p,r));if(!z)return false;
 if(k==='dilute'&&z.sea){shoal(S.n+1);return false}
 if(k==='eyes'&&z.field){flock(S.f+1);return false}
 if(k==='hunt'){if(z.prey)prey(z.prey);else if(z.den)pack(S.pack+1);return false}
 if(k==='cost'){if(z.card){S.drag={x:p.x,y:p.y};A.redraw();return true}if(z.bin!=null)sortCard(z.bin);return false}
 if(k==='argue'){if(z.ci!=null){S.sel=z.ci;S.drag={x:p.x,y:p.y,i:z.ci,moved:0};A.redraw();return true}if(z.slot)put(z.slot);return false}
 return false}
function move(p){if(S.drag){S.drag.moved=1;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const z=hits.find(r=>within(p,r)&&(r.bin!=null||r.slot));
 if(SCENE[A.step]==='cost'){if(z&&z.bin!=null)sortCard(z.bin);else A.redraw();return}
 if(z&&z.slot&&d.moved)put(z.slot,d.i);else pick(d.i)}
/* ---------- buttons that do everything the canvas does ---------- */
function controls(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='dilute'){b('Add a fish',()=>shoal(S.n+1));b('Take a fish away',()=>shoal(S.n-1));b('Just me (1 fish)',()=>shoal(1));b('Shoal of 12',()=>shoal(12));b('Shark attacks',attack)}
 if(k==='eyes'){b('Add a pigeon',()=>flock(S.f+1));b('Take a pigeon away',()=>flock(S.f-1));b('Just 1 pigeon',()=>flock(1));b('Flock of 15',()=>flock(15));b('Send the hawk',hawkGo)}
 if(k==='hunt'){b('Hunt elk',()=>prey('elk'));b('Hunt bison',()=>prey('bison'));b('Add a wolf',()=>pack(S.pack+1));b('Take a wolf away',()=>pack(S.pack-1));b('Hunt!',hunt)}
 if(k==='cost'&&S.ci<CARDS.length){b('Benefit',()=>sortCard(0));b('Cost',()=>sortCard(1))}
 if(k==='argue'&&S.ai<2){const X=ARGS[S.ai];ORDER[S.ai].forEach((i,n)=>{if(!Object.values(S.slots).includes(i))b(`Pick card: ${X.cards[i].s.split(' ').slice(0,4).join(' ')}\u2026`,()=>pick(i))});
  ['c','e','r'].forEach(s=>{if(S.slots[s]==null)b(`Put in ${SLOT[s]}`,()=>put(s))})}}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}.`:coach(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(msg)}
/* ---------- steps ---------- */
function reset(){gen++;for(const k in S)delete S[k];
 Object.assign(S,{n:1,fp:[{x:.6,y:.5}].concat(scatter(21,19,.32,.95,.12,.88)),rs:K.rng(3),sw:null,target:-1,alone:0,aloneHit:0,big:0,bigHit:0,mid:0,
  f:1,pp:[{x:.5,y:.6}].concat(scatter(33,29,.08,.92,.15,.9)),rh:K.rng(8),runs:[],e1:0,e10:0,hk:null,spot:null,
  prey:'elk',pack:1,h:{},hunted:0,ci:0,bins:[[],[]],ai:0,slots:{c:null,e:null,r:null},sel:null,built:0,drag:null,msg:null,bad:false,test:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const fill=(i,s)=>{const X=ARGS[i],at=k=>X.cards.findIndex(cd=>cd.k===k);return['c','e','r'].map(k=>()=>put(k,at(k)))};
const STEPS=[
{h:'Safety in numbers',p:INTRO[0],predict:{q:'A shark attacks. Are you safer alone or in a big shoal?',opts:['Alone: the shark will not notice one fish','In a big shoal'],ans:1},task:'Attack 3 times alone, then 5 times in a shoal of 10+',
 show:()=>demo(0,[()=>attack(),()=>attack(),()=>attack(),()=>shoal(12),()=>attack(),()=>attack(),()=>attack(),()=>attack(),()=>attack()],380),go:()=>open(0)},
{h:'Many eyes',p:INTRO[1],task:'Send the hawk 3 times at 1 pigeon and 3 times at a flock',show:()=>demo(1,[()=>hawkGo(),()=>hawkGo(),()=>hawkGo(),()=>flock(15),()=>hawkGo(),()=>hawkGo(),()=>hawkGo()],450),go:()=>open(1)},
{h:'Hunting together',p:INTRO[2],predict:{q:'Wolves hunt elk. Does every extra wolf make the hunt work more often?',opts:['Yes, always','No: after about 4, more add little'],ans:1},task:'Hunt an elk with 1 wolf and 4+, and a bison with 9+',
 show:()=>demo(2,[()=>hunt(),()=>pack(4),()=>hunt(),()=>prey('bison'),()=>pack(10),()=>hunt()],520),go:()=>open(2)},
{h:'Benefits and costs',p:INTRO[3],predict:{q:'Is living in a group good for an animal in every way?',opts:['Yes, in every way','No: it has costs too'],ans:1},task:'Sort all 8 cards',
 show:()=>demo(3,CARDS.map(C=>()=>sortCard(C[1])),400),go:()=>open(3)},
{h:'Build the argument',p:INTRO[4],task:'Build both arguments',show:()=>demo(4,[...fill(0),...fill(1)],480),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.45,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Animal groups lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});controls()}}).start()})})();
