/* Flagship – Uses and dangers of static electricity (Science, ages 14-16): refuel with and without an earthing cable,
   earth three domes, spray paint a car, run a smoke precipitator, copy a T on a photocopier drum, then a challenge.
   Not flagstatic, flagrubq or flagefield. Data and pictures: statuse_art.js. */
(()=>{const K=SUKIT,{SPHERES,FLOWS,SPRAY,SMOKE,PAGE,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,LINE,SEL,FONT}=K;
/* the reason a challenge answer is wrong, one per misconception */
function fix(tag){let m=K.FIX[tag]||'Only electrons move, and earthing gives them a path so charge cannot build up.';
 if(tag==='protons')m='Protons are fixed in the nuclei and never move. A positive object is short of electrons, so electrons flow up from the earth to it.';
 if(tag==='same')m='Like charges repel. Negative plates would push negative particles away, so the smoke would go straight out of the chimney.';
 if(tag==='light')m='Light makes the drum conduct, so the charge leaks away where light from the white paper lands. Toner sticks only where charge is left: the dark parts.';
 return m}
VIS.reg('flagstatuse',c=>{
let A,bar,chal,turn=-1,epoch=0,drag=null,spots=[];const S={};
const PART=['fuel','earth','spray','smoke','copy','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report: speak, label the canvas, redraw and test the goal */
function report(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.goal()}
/* ---------- scene 1: refuelling ---------- */
function attach(on){if(S.earthed===on)return;S.earthed=on;S.charge=on?0:S.charge;report(on?'Earthing cable clipped on. Electrons now have a conducting path to the ground.':'Earthing cable taken off. Charge can build up again.',false)}
function pump(){if(S.fuel>=100)return report('The tank is full.',false);S.fuel+=10;
 if(S.earthed){S.flow=epoch;return report(`Fuel ${S.fuel}%. Electrons flowed down the cable as fast as they built up, so the voltage stayed near zero.`,false)}
 S.charge++;if(S.charge>=5){S.sparks++;S.fuel=0;S.charge=0;S.zap=true;return report('Spark! The voltage got high enough for charge to jump the gap at the nozzle, right where the fuel vapour is. Refuelling stopped. Try again, earthed this time.',true)}
 S.zap=false;report(`Fuel ${S.fuel}%. Charge is building up on the aircraft: the voltage is rising.`,S.charge>=3)}
/* ---------- scene 2: earthing ---------- */
function flow(k){const D=SPHERES[S.di];if(!D)return;
 if(k!==D.ans){S.wrongPick=k;const why=D.q>0&&k!==1?(k===0?'Electrons flowing away would make it even more positive. ':'')+fix('protons'):D.q<0?'A negative dome has extra electrons. They are pushed down the wire to earth.':'A neutral dome has no excess charge, so there is nothing to flow.';return report(why,true)}
 S.done.push(S.di);S.di++;S.wrongPick=null;report(D.q<0?`${D.name}: its extra electrons flowed down to earth and it is now neutral.`:D.q>0?`${D.name}: electrons flowed up from earth and cancelled the positive charge.`:`${D.name}: it was neutral, so nothing flowed.`,false)}
/* ---------- scene 3: spray painting ---------- */
function setQ(on){S.qOn=on;report(on?'The paint droplets now all get the same charge as they leave the gun.':'The paint droplets leave the gun uncharged.',false)}
function setE(on){S.carE=on;if(on)S.carQ=0;report(on?'The car is connected to earth.':'The car stands on insulating rubber, not earthed.',false)}
function spray(){let kind='plain';if(S.qOn&&S.carE)kind='good';else if(S.qOn){kind=S.carQ<2?'charging':'repelled';S.carQ++}
 const [f,t,b,miss]=SPRAY[kind];S.cover=[Math.min(100,S.cover[0]+f),Math.min(100,S.cover[1]+t),Math.min(100,S.cover[2]+b)];S.miss=miss;S.puff={kind,t:0};A.kick();
 const msg=K.SPRAYMSG[kind];
 report(`${msg} Paint missed: ${miss}%.`,kind!=='good')}
/* ---------- scene 4: smoke precipitator ---------- */
function setW(on){S.wires=on;S.ran=false;report(on?'Charging wires on: they give passing particles a negative charge.':'Charging wires off.',false)}
function setP(sign){S.plates=sign;S.ran=false;report(`Collecting plates set ${sign>0?'positive':'negative'}.`,false)}
function runSmoke(){S.ran=true;const kind=!S.wires?'off':S.plates>0?'good':'same';S.removed=SMOKE[kind];S.dust=kind==='good';
 report({good:`${S.removed}% of the smoke removed: the negative particles were pulled onto the positive plates.`,same:`Only ${SMOKE.same}% removed. ${fix('same')}`,off:`Only ${SMOKE.off}% removed: uncharged particles are hardly pulled towards the plates.`}[kind],kind!=='good')}
function rap(){if(!S.dust)return report('There is no dust on the plates yet. Clean the smoke first.',true);S.rapped=true;report('The plates were knocked, and the dust fell into the hopper to be taken away.',false)}
/* ---------- scene 5: photocopier drum ---------- */
function cell(i){if(S.copied)return;S.keep[i]=!S.keep[i];S.wrongCells=[];report(`Square ${Math.floor(i/5)+1}, ${i%5+1}: ${S.keep[i]?'keeps its charge':'loses its charge'}.`,false)}
function copy(){const bad=PAGE.map((d,i)=>!!d!==!!S.keep[i]?i:-1).filter(i=>i>=0);S.wrongCells=bad;
 if(bad.length){const i=bad[0];return report(PAGE[i]?`Square ${Math.floor(i/5)+1}, ${i%5+1} is under the dark T, so little light reaches it and it keeps its charge. ${bad.length} square${bad.length>1?'s are':' is'} wrong.`:`Light from the white paper hits square ${Math.floor(i/5)+1}, ${i%5+1}, so the charge leaks away there. ${bad.length} square${bad.length>1?'s are':' is'} wrong.`,true)}
 S.copied=true;report('Toner stuck to the charged squares only, and was pressed and heated onto the paper: a copy of the T.',false)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark;
function box(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',on:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle={bad:BAD,good:OK,on:SEL}[state]||LINE;g.lineWidth=state?2.6:1.2;g.stroke()}
function say(t,x,y,w,size,o){o=o||{};const g=A.ctx,f=`${o.b||700} ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,o.n||3),lh=size+4;g.font=f;g.fillStyle=o.c||(dk()?PALE:INK);g.textAlign=o.a||'center';g.textBaseline='top';
 const y0=o.m?y-rows.length*lh/2:y;rows.forEach((s,i)=>g.fillText(s,x,y0+i*lh));return rows.length*lh}
function head(t,won){const g=A.ctx,D=dk(),fs=A.narrow?15:17,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*(fs+5)+14;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,10);g.fill();g.strokeStyle=won?OK:LINE;g.lineWidth=won?2.4:1.2;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,15+i*(fs+5)));let y=h+12;
 if(S.msg&&!won)y+=say(S.msg,14,y,A.W-20,fs-2,{a:'left',n:4,c:S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK)})+4;return y}
function chip(r,label,state,tap){box(r,state);say(label,r.x+r.w/2,r.y+r.h/2,r.w,A.narrow?13:14,{m:1,b:800});spots.push({...r,tap})}
function row(n,y,h){const gap=8,w=(A.W-20-gap*(n-1))/n;return Array.from({length:n},(_,i)=>({x:10+i*(w+gap),y,w,h}))}
const PAINT={
 fuel(y){const g=A.ctx,D=dk(),N=A.narrow,ch=46,chips=row(2,A.H-ch-8,ch),mt=y+6,s=N?A.W*.28:Math.min(A.W*.25,(A.H-ch-40-y)*.42),gnd=Math.min(A.H-ch-62,mt+90+s*2),tx=12,ww=A.W*(N?.5:.44),wx=A.W-ww-10,wh=Math.max(44,s*.8),wy=gnd-1.4*wh;
  g.strokeStyle=D?'#475569':'#94a3b8';g.lineWidth=2;g.beginPath();g.moveTo(0,gnd);g.lineTo(A.W,gnd);g.stroke();
  /* voltage meter across the top */
  const mx=86,mw=A.W-mx-16,lv=Math.min(1,S.charge/5);say('Voltage',12,mt+4,80,13,{a:'left',b:800});box({x:mx,y:mt,w:mw,h:24},'');g.fillStyle=S.charge>=3?BAD:OK;g.fillRect(mx+3,mt+3,(mw-6)*lv,18);
  g.strokeStyle=BAD;g.lineWidth=2;g.setLineDash([4,3]);g.beginPath();g.moveTo(mx+mw-3,mt-4);g.lineTo(mx+mw-3,mt+28);g.stroke();g.setLineDash([]);say('spark',mx+mw-4,mt+28,60,11,{a:'right',b:800,c:D?'#fca5a5':BAD});
  K.truck(g,tx,gnd,s,D);K.wing(g,wx,wy,ww,wh,D);K.signs(g,wx+ww*.18,wy-wh*.32,ww*.66,wh*.42,S.charge*3,-1,D);
  const nz={x:wx+ww*.1,y:wy+wh*.12};g.strokeStyle=D?'#fbbf24':'#92400e';g.lineWidth=4;g.beginPath();g.moveTo(tx+s*1.25,gnd-s*.45);g.quadraticCurveTo(wx-s*.4,gnd-s*.2,nz.x,nz.y);g.stroke();
  if(S.zap)K.spark(g,nz.x,nz.y,nz.x+22,nz.y-30,D);
  const stake={x:tx+s*.95,y:gnd},hook={x:tx+s*.62,y:gnd-s*.3};g.fillStyle=D?'#a3a3a3':'#525252';g.fillRect(stake.x-3,stake.y-4,6,14);say('Earth',stake.x,stake.y+12,60,12,{b:800});
  const end=drag?drag:S.earthed?stake:{x:hook.x-14,y:hook.y+20};g.strokeStyle=D?'#4ade80':'#15803d';g.lineWidth=3;g.beginPath();g.moveTo(hook.x,hook.y);g.lineTo(end.x,end.y);g.stroke();
  g.fillStyle=D?'#4ade80':'#15803d';g.beginPath();g.arc(end.x,end.y,10,0,7);g.fill();spots.push({x:end.x-22,y:end.y-22,w:44,h:44,grab:'clamp'});S.stakeZone={x:stake.x-32,y:stake.y-36,w:64,h:60};
  if(!S.earthed&&!drag)say('Drag the green clip to Earth, or use the button',12,gnd+30,A.W-24,12,{a:'left',b:800});
  if(S.earthed&&S.flow!=null)for(let i=0;i<3;i++){const t=(i+.5)/3;say('e\u207b',hook.x+(stake.x-hook.x)*t+10,hook.y+(stake.y-hook.y)*t-10,24,12,{b:900,c:D?'#93c5fd':'#1d4ed8'})}
  say(`Tank: ${S.fuel}%`,wx+ww*.55,wy+wh*.5,130,14,{b:800});
  chip(chips[0],'Pump 10% of the fuel','',pump);chip(chips[1],S.earthed?'Unclip the earthing cable':'Clip the cable to earth',S.earthed?'on':'',()=>attach(!S.earthed))},
 earth(y){const g=A.ctx,D=dk(),gnd=A.H-118,cs=row(3,y+6,0);
  SPHERES.forEach((d,i)=>{const cx=cs[i].x+cs[i].w/2,r=Math.min(cs[i].w*.4,(gnd-y)*.22),cy=y+18+r,dn=S.done.includes(i),cur=i===S.di;
   g.fillStyle=D?'#64748b':'#cbd5e1';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.lineWidth=cur?3:1.5;g.strokeStyle=cur?SEL:LINE;g.stroke();g.fillStyle=D?'#a16207':'#d6a77a';g.fillRect(cx-4,cy+r,8,gnd-cy-r-30);
   if(!dn)K.signs(g,cx-r*.6,cy-r*.5,r*1.2,r,d.q?6:0,d.q,D);else say('neutral',cx,cy-8,r*2,13,{b:800});
   g.strokeStyle=dn||cur?(D?'#4ade80':'#15803d'):LINE;g.lineWidth=2;g.beginPath();g.moveTo(cx+r*.7,cy+r*.7);g.lineTo(cx+r*.9,gnd);g.stroke();g.fillStyle=D?'#a3a3a3':'#525252';g.fillRect(cx+r*.9-3,gnd-2,6,12);
   if(dn&&d.q){const up=d.q>0;say(up?'\u2191 e\u207b':'\u2193 e\u207b',cx+r*.9+16,cy+r+10,50,14,{b:900,a:'left',c:D?'#93c5fd':'#1d4ed8'})}
   say(d.name,cx,gnd+12,cs[i].w,13,{b:800})});
  const D2=SPHERES[S.di];if(D2)row(3,A.H-74,62).forEach((r,k)=>chip(r,FLOWS[k],S.wrongPick===k?'bad':'',()=>flow(k)))},
 spray(y){const g=A.ctx,D=dk(),ch=44,chips=row(3,A.H-ch-8,ch),bars=A.H-ch-54,cw=A.narrow?A.W*.6:Math.min(A.W*.46,(bars-y)*1.5),chh=cw*.55,cx=A.W-cw-16,cy=y+(bars-y-chh)*.45;
  K.car(g,cx,cy,cw,chh,D,S.cover);g.fillStyle=D?'#cbd5e1':'#334155';K.rr(g,12,cy+chh*.4,44,16,4);g.fill();g.fillRect(28,cy+chh*.4+14,10,22);
  if(S.carE){g.strokeStyle=D?'#4ade80':'#15803d';g.lineWidth=2;g.beginPath();g.moveTo(cx+cw*.5,cy+chh);g.lineTo(cx+cw*.5,bars-8);g.stroke();say('Earth',cx+cw*.5-6,bars-24,70,12,{b:800,a:'right'})}
  if(S.carQ>0&&S.qOn&&!S.carE)K.signs(g,cx+cw*.3,cy+chh*.45,cw*.4,chh*.3,Math.min(8,S.carQ*3),1,D);
  if(S.puff)K.drops(g,S.puff,cx,cy,cw,chh,A.W,D);
  ['Front','Top','Back'].forEach((nm,i)=>{const bx=10+i*(A.W-20)/3,bw=(A.W-20)/3-10;box({x:bx,y:bars,w:bw,h:14},'');g.fillStyle=S.cover[i]>=90?OK:(D?'#f87171':'#dc2626');g.fillRect(bx+2,bars+2,(bw-4)*S.cover[i]/100,10);say(`${nm} ${S.cover[i]}%`,bx+bw/2,bars+18,bw+10,12,{b:800})});
  chip(chips[0],S.qOn?'Droplets: charged':'Droplets: uncharged',S.qOn?'on':'',()=>setQ(!S.qOn));chip(chips[1],S.carE?'Car: earthed':'Car: not earthed',S.carE?'on':'',()=>setE(!S.carE));chip(chips[2],'Spray',S.qOn&&S.carE?'good':'',spray)},
 smoke(y){const g=A.ctx,D=dk(),ch=42,chips=row(2,A.H-ch*2-14,ch).concat(row(2,A.H-ch-8,ch)),top=y+4,bot=A.H-ch*2-56,w=Math.min(A.W*.5,220),x=(A.W-w)/2;
  K.chimney(g,x,top,w,bot,S,D);
  say(S.plates>0?'+':'\u2212',x-12,top+(bot-top)/2-10,20,18,{b:900});say(S.plates>0?'+':'\u2212',x+w+12,top+(bot-top)/2-10,20,18,{b:900});
  const hop={x:x+w*.2,y:bot,w:w*.6,h:22};box(hop,S.rapped?'good':'');say(S.rapped?'Dust collected':'Hopper',hop.x+hop.w/2,hop.y+4,hop.w+40,12,{b:800});
  if(S.dust&&!S.rapped){g.fillStyle=D?'#a8a29e':'#57534e';g.fillRect(x+10,top+20,4,bot-top-40);g.fillRect(x+w-14,top+20,4,bot-top-40)}
  say(S.ran?`Smoke removed: ${S.removed}%`:'Smoke removed: not run yet',A.W/2,bot+26,A.W,13,{b:800});
  chip(chips[0],S.wires?'Wires: charged \u2212':'Wires: off',S.wires?'on':'',()=>setW(!S.wires));chip(chips[1],S.plates>0?'Plates: +':'Plates: \u2212','on',()=>setP(-S.plates));
  chip(chips[2],'Run the chimney','',runSmoke);chip(chips[3],'Rap the plates',S.rapped?'good':'',rap)},
 copy(y){const g=A.ctx,D=dk(),N=A.narrow,ch=44,btn={x:10,y:A.H-ch-8,w:A.W-20,h:ch},avail=A.H-ch-24-y,thumb=N?Math.min(90,avail*.22):Math.min(150,A.W*.25),
   gs=N?Math.min(A.W-20,avail-thumb-30):Math.min(avail-10,A.W-thumb-50),gx=N?(A.W-gs)/2:A.W-gs-14,gy=N?y+thumb+26:y+4,cs=gs/5,tx=N?(A.W-thumb)/2:14,ty=y+4;
  g.fillStyle='#ffffff';K.rr(g,tx,ty,thumb,thumb,8);g.fill();g.strokeStyle=LINE;g.lineWidth=1.2;g.stroke();PAGE.forEach((d,i)=>{if(d){g.fillStyle=INK;g.fillRect(tx+4+(i%5)*(thumb-8)/5,ty+4+Math.floor(i/5)*(thumb-8)/5,(thumb-8)/5,(thumb-8)/5)}});
  say('Original page',tx+thumb/2,ty+thumb+4,thumb+60,12,{b:800});
  for(let i=0;i<25;i++){const r={x:gx+(i%5)*cs+2,y:gy+Math.floor(i/5)*cs+2,w:cs-4,h:cs-4},wrong=S.wrongCells.includes(i);
   if(S.copied){g.fillStyle='#ffffff';g.fillRect(r.x-2,r.y-2,r.w+4,r.h+4)}else box(r,wrong?'bad':S.keep[i]?'on':'');if(S.copied&&PAGE[i]){g.fillStyle='#111827';g.fillRect(r.x-2,r.y-2,r.w+4,r.h+4)}
   else if(S.keep[i])say('+',r.x+r.w/2,r.y+r.h/2,r.w,Math.min(24,cs*.45),{m:1,b:900,c:D?'#fca5a5':BAD});spots.push({...r,tap:()=>cell(i)})}
  if(!N)say('Drum: tap the squares that keep their charge',gx+gs/2,gy+gs+4,gs,12,{b:800});
  chip(btn,'Shine the light and add toner',S.copied?'good':'',copy)}};
const GOAL={fuel:()=>S.fuel>=100,earth:()=>S.di>=SPHERES.length,spray:()=>S.cover.every(v=>v>=90),smoke:()=>S.ran&&S.removed>=95&&S.rapped,copy:()=>S.copied};
const ASK={fuel:'Fill the tank to 100% without a spark.',earth:'Which way do the electrons flow?',spray:'Get at least 90% paint on the front, the top and the back.',smoke:'Clean the smoke, then rap the plates.',copy:'Which drum squares keep their charge?'};
function draw(){const g=A.ctx,k=PART[A.step];spots=[];g.fillStyle=dk()?'#0f172a':'#f8fafc';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: earthing, sparks and the uses of static',1);K.car(g,A.W*.3,y+20,A.W*.4,Math.min(A.W*.22,A.H-y-40),dk(),[100,100,100]);return}
 const won=GOAL[k]();PAINT[k](head(won?DONE[A.step]:ASK[k],won));A.fx.draw(g)}
/* ---------- pointer: drag the earthing clamp, or tap ---------- */
function down(p){const z=[...spots].reverse().find(r=>within(p,r));if(!z)return false;if(z.grab){drag={x:p.x,y:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!drag)return;drag={x:p.x,y:p.y};A.redraw()}
function up(p){if(!drag)return;drag=null;if(within(p,S.stakeZone))attach(true);else if(S.earthed)attach(false);else A.redraw()}
/* ---------- a button for every canvas action ---------- */
function controls(){if(!bar)return;bar.innerHTML='';const k=PART[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(k==='fuel'){btn('Pump 10% of the fuel',pump);btn(S.earthed?'Unclip the earthing cable':'Clip the earthing cable to earth',()=>attach(!S.earthed))}
 if(k==='earth'&&SPHERES[S.di])FLOWS.forEach((f,j)=>btn(`${SPHERES[S.di].name}: ${f.toLowerCase()}`,()=>flow(j)));
 if(k==='spray'){btn(S.qOn?'Switch droplet charge off':'Charge the droplets',()=>setQ(!S.qOn));btn(S.carE?'Disconnect the car from earth':'Earth the car',()=>setE(!S.carE));btn('Spray',spray)}
 if(k==='smoke'){btn(S.wires?'Switch the wires off':'Charge the wires',()=>setW(!S.wires));btn(S.plates>0?'Make the plates negative':'Make the plates positive',()=>setP(-S.plates));btn('Run the chimney',runSmoke);btn('Rap the plates',rap)}
 if(k==='copy'&&!S.copied){PAGE.forEach((_,i)=>btn(`Square ${Math.floor(i/5)+1}, ${i%5+1}: ${S.keep[i]?'charged':'not charged'}`,()=>cell(i)));btn('Shine the light and add toner',copy)}}
/* ---------- challenge ---------- */
function next(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],s=(turn*2+1)%3,opts=all.slice(s).concat(all.slice(0,s));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:fix(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(line)}
/* ---------- steps ---------- */
function wipe(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{fuel:0,charge:0,earthed:false,sparks:0,zap:false,flow:null,di:0,done:[],wrongPick:null,qOn:false,carE:false,carQ:0,cover:[0,0,0],miss:0,puff:null,
 wires:false,plates:-1,ran:false,removed:0,dust:false,rapped:false,keep:{},wrongCells:[],copied:false,msg:null,bad:false,stakeZone:null,goal:()=>{}})}
function enter(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 S.goal=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const T=[0,1,2,7,12,17,22];
const STEPS=[
{h:'Refuelling',p:INTRO[0],predict:{q:'Fuel rubs along the hose as it flows into the aircraft. With nothing connecting the aircraft to the ground, what happens to its charge?',opts:['It stays at zero','It builds up until a spark can jump'],ans:1},task:'Fill the tank to 100% without a spark',
 show:()=>auto(0,[()=>pump(),()=>attach(true),...Array(10).fill(()=>pump())],330),go:()=>enter(0)},
{h:'Which way do electrons go?',p:INTRO[1],predict:{q:'A positively charged metal dome is connected to earth. What moves along the wire?',opts:['Positive charges flow down to earth','Electrons flow up from earth'],ans:1},task:'Earth all three domes',
 show:()=>auto(1,[()=>flow(0),()=>flow(0),()=>flow(1),()=>flow(2)],650),go:()=>enter(1)},
{h:'Spray painting',p:INTRO[2],predict:{q:'All the paint droplets get the same charge. What does that do to the spray?',opts:['The droplets clump into big blobs','The droplets push apart into a fine, even mist'],ans:1},task:'Coat the front, top and back to at least 90%',
 show:()=>auto(2,[()=>spray(),()=>setQ(true),()=>setE(true),()=>spray(),()=>spray(),()=>spray()],650),go:()=>enter(2)},
{h:'Smoke precipitator',p:INTRO[3],task:'Remove the smoke and collect the dust',
 show:()=>auto(3,[()=>setW(true),()=>runSmoke(),()=>setP(1),()=>runSmoke(),()=>rap()],700),go:()=>enter(3)},
{h:'Photocopier drum',p:INTRO[4],task:'Make a copy of the T',
 show:()=>auto(4,[...T.map(i=>()=>cell(i)),()=>copy(),()=>cell(3),()=>cell(4),()=>copy()],380),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.6,draw,onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Static electricity lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.every(dt=>{if(!S.puff)return false;S.puff.t+=dt;if(S.puff.t>1.2){S.puff=null;A.redraw();return false}return true});A.gest({down,move,up});controls()}}).start()})})();
