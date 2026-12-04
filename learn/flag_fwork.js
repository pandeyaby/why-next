/* Flagship – Fireworks and sparklers: stand back and stay safe (Personal & Social, ages 6-7; RoSPA Firework Code and
   sparkler advice, fire and rescue service guidance, NHS burns first aid). Five scenes and a challenge: drag three
   children behind the rope while a grown-up lights a firework; sort grown-up jobs from my jobs; choose what to do
   when a firework does not go off, when one is found on the grass and when the dog is scared; hold a sparkler safely by
   putting on gloves, dragging the arm out straight and putting the second sparkler down; and drag used sparklers into
   the bucket of water, not the grass, a pocket or the bin. Not flagfire (house fire) or flagkitchen. Data: fwork_art.js. */
(()=>{const F=FWKIT,{KIDS,ZONES,JOBS,BINS,DUDS,SPOTS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,SKY,FONT}=F;
/* one reply for each kind of wrong challenge answer */
function coach(tag){let m='Think about what keeps everyone safe from the heat and the bangs.';
 if(tag==='child')m='Only grown-ups light, set up and clear up fireworks. Children watch.';
 if(tag==='close')m='Stand behind the rope, far back. Fireworks can shoot sparks and bits a long way.';
 if(tag==='dud')m='Never go back to a firework that has been lit. It can still go bang. Stay back and tell a grown-up.';
 if(tag==='under5')m='Sparklers are never for children under five. They are too hot for little hands.';
 if(tag==='hold')m='Wear gloves, hold one sparkler at a time with your arm out straight, and keep it away from faces.';
 if(tag==='cool')m='A sparkler stays very hot after the sparks stop. Put it in a bucket of water, hot end down.';
 if(tag==='burn')m='Put a burn under cool running water and tell a grown-up straight away. Never put butter on it.';
 return m}
VIS.reg('flagfwork',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,epoch=0,grab=null,zones=[];const V={};
const ORDER=['stand','jobs','dud','hold','cool','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report a move: speak it, describe the canvas, repaint, then test the goal */
function report(msg,oops){V.msg=msg;V.oops=!!oops;oops?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);pads();A.redraw();V.test()}
/* scene 1: child i stands in zone z */
function standAt(i,z){if(i==null||i<0||V.spot[i]===2)return;const n=KIDS[i][0];
 if(z!==2){V.wrong=i;return report(z===0?`${n} is far too close. Only the grown-up goes near the firework, and then steps back.`:`In front of the rope is still too close. Sparks can fly. Take ${n} behind the rope.`,true)}
 V.spot[i]=2;V.pick=null;V.wrong=null;report(`${n} is behind the rope, far back. Safe.`,false)}
const waiting=()=>KIDS.findIndex((_,i)=>V.spot[i]!==2);
/* scene 2: job card j goes in box b */
function sortJob(j,b){if(j==null||j<0||V.box[j]!=null)return;const [t,mine]=JOBS[j];
 if(b!==mine){V.wrong=j;return report(mine?`"${t}" is a job you can do to stay safe.`:`"${t}" is only for a grown-up. Children never touch fireworks.`,true)}
 V.box[j]=b;V.pick=null;V.wrong=null;report(`${t}: ${BINS[b].toLowerCase()}.`,false)}
const unsorted=()=>JOBS.findIndex((_,j)=>V.box[j]==null);
/* scene 3: answer problem V.d with option k */
function decide(k){const D=DUDS[V.d];if(!D)return;
 if(k!==D.ok){V.wrong=k;return report(D.pic==='dog'?'Bangs hurt a dog\'s ears and scare it. Keep pets indoors, with a grown-up.':`"${D.opts[k]}" is not safe. A firework can still go bang, even later. Leave it and tell a grown-up.`,true)}
 V.wrong=null;V.d++;report(`Yes: ${D.opts[k].toLowerCase()}.`,false)}
/* scene 4: the sparkler rules; act is 'gloves', 'one', 'wave', or an arm stretch between 0 and 1 */
function sparkle(act,arm){if(act==='wave'){V.wrong='ben';return report('Never wave a sparkler near anyone. Ben could get burnt. Keep it pointing away.',true)}
 V.wrong=null;if(act==='gloves'&&!V.gloves){V.gloves=true;return report('Gloves on. They keep sparks off your hand.',false)}
 if(act==='one'&&V.lit>1){V.lit=1;return report('One sparkler at a time. The other one waits in the tin.',false)}
 if(act==='arm'){const was=V.arm>=.9;V.arm=Math.max(0,Math.min(1,arm));if(V.arm>=.9){V.arm=1;if(!was)return report('Arm out straight: the sparkler is at arm\'s length, away from your face.',false)}A.redraw();V.test()}}
const holdOk=()=>V.gloves&&V.lit===1&&V.arm>=.9;
/* scene 5: put the used sparkler in place s */
function stash(s){if(V.dry>=3)return;const [place,key]=SPOTS[s];
 if(key!=='bucket'){V.wrong=s;return report(key==='grass'?'On the grass someone could step on it with bare feet. It is still very hot.':key==='pocket'?'Never put it in a pocket. It is hot enough to burn through your clothes.':'Not in the bin yet. It can still start a fire. Cool it in water first.',true)}
 V.dry++;V.wrong=null;report(`In ${place}, hot end down. ${V.dry} of 3 done.`,false)}
/* ---------- drawing ---------- */
const dark=()=>A.col.dark;
function card(r,st){const g=A.ctx,D=dark();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[st]||(D?'#1e293b':'#ffffff');F.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[st]||RULE;g.lineWidth=st?3:1.4;g.stroke()}
function say(t,x,y,w,px,col){const g=A.ctx,f=`800 ${px}${FONT}`,rows=F.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=col||(dark()?PALE:INK);g.textAlign='center';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,x,y+i*(px+4)));return rows.length*(px+4)}
function banner(t,won){const g=A.ctx,D=dark(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=F.lines(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');F.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+16;
 if(V.msg&&!won){const f2=`700 ${px-1}${FONT}`,r=F.lines(g,V.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=V.oops?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=r.length*(px+3)+6}return y}
/* night sky behind the outdoor scenes, so the sparks show */
function night(r){const g=A.ctx;g.fillStyle=SKY;F.rr(g,r.x,r.y,r.w,r.h,12);g.fill();F.burst(g,r.x+r.w*.78,r.y+r.h*.18,Math.min(30,r.w*.08),'#f472b6');F.burst(g,r.x+r.w*.6,r.y+r.h*.1,Math.min(22,r.w*.06),'#38bdf8')}
const ROOM={
 stand(y){const g=A.ctx,box={x:10,y,w:A.W-20,h:A.H-y-10},floor=box.y+box.h-(A.narrow?62:36),u=A.narrow?box.w/40:Math.min(box.w/60,box.h/30),rx=box.x+box.w*.5;night(box);
  g.fillStyle='#166534';g.fillRect(box.x,floor,box.w,box.y+box.h-floor);F.cone(A.ctx,box.x+box.w*.08,floor,u*1.4,'lit');F.kid(g,box.x+box.w*.22,floor,u*12,'#7c3aed',{arm:0,hair:'#a8a29e'});F.rope(g,rx,floor-u*5,floor,u*1.2);
  const zw=[[box.x,box.x+box.w*.33],[box.x+box.w*.33,rx],[rx,box.x+box.w]];
  zw.forEach(([a,b],z)=>{const r={x:a,y:floor-u*14,w:b-a,h:box.y+box.h-floor+u*14};if(grab&&hit(grab,r)){g.strokeStyle=z===2?'#86efac':'#fca5a5';g.lineWidth=3;F.rr(g,r.x+3,r.y,r.w-6,r.h-2,10);g.stroke()}
   say(ZONES[z],(a+b)/2,floor+5,b-a+4,A.narrow?11:13,'#ffffff');zones.push({...r,zone:z,tap:()=>standAt(V.pick!=null?V.pick:waiting(),z)})});
  let safe=0;KIDS.forEach(([n,col],i)=>{let x,yy,s=u*9;if(V.spot[i]===2){const x0=rx+u*7.5,gapx=(box.x+box.w-x0)/3;x=x0+gapx*(safe+.5);yy=floor;s=u*(A.narrow?7.5:9);safe++}else{x=box.x+box.w*(.52+i*.17);yy=box.y+box.h*.5}
   if(grab&&grab.i===i){x=grab.x;yy=grab.y+s*.5}F.kid(g,x,yy,s,col,{arm:0});say(n,x,yy-s-14,60,12,'#ffffff');
   if(V.wrong===i){g.strokeStyle=BAD;g.lineWidth=3;g.beginPath();g.arc(x,yy-s/2,s*.62,0,7);g.stroke()}else if(V.pick===i){g.strokeStyle='#93c5fd';g.lineWidth=3;g.beginPath();g.arc(x,yy-s/2,s*.62,0,7);g.stroke()}
   if(V.spot[i]!==2&&!grab)zones.push({x:x-s*.4,y:yy-s,w:s*.8,h:s,kid:i})})},
 jobs(y){const bh=Math.min(92,(A.H-y)*.22),gap=10,cw=(A.W-20-gap*2)/3,ch=Math.min(110,(A.H-y-bh-40)/2);
  BINS.forEach((t,b)=>{const r={x:10+b*((A.W-30)/2+10),y:A.H-bh-10,w:(A.W-30)/2,h:bh},n=JOBS.filter((_,j)=>V.box[j]===b).length;card(r,grab&&hit(grab,r)?'sel':'');
   say(n?`${t} (${n})`:t,r.x+r.w/2,r.y+8,r.w,A.narrow?14:16);F.kid(A.ctx,r.x+r.w/2,r.y+bh-6,Math.min(bh*.55,60),b?'#2563eb':'#7c3aed',{hair:b?'#422006':'#a8a29e'});zones.push({...r,bin:b,tap:()=>sortJob(V.pick!=null?V.pick:unsorted(),b)})});
  JOBS.forEach(([t],j)=>{if(V.box[j]!=null)return;const home={x:10+(j%3)*(cw+gap),y:y+6+Math.floor(j/3)*(ch+gap),w:cw,h:ch};let r=home;if(grab&&grab.i===j)r={...home,x:grab.x-cw/2,y:grab.y-ch/2};
   card(r,V.wrong===j?'bad':V.pick===j?'sel':'');say(t,r.x+r.w/2,r.y+r.h/2-(A.narrow?20:12),r.w,A.narrow?13:15);if(!grab)zones.push({...home,job:j})})},
 dud(y){const D=DUDS[V.d]||DUDS[DUDS.length-1],g=A.ctx,ph=Math.min(150,(A.H-y)*.34),box={x:10,y:y+4,w:A.W-20,h:ph};night(box);F.pic(g,D.pic,box.x+box.w/2,box.y+ph*.5,ph*.7);
  const th=say(D.say,A.W/2,box.y+ph+8,A.W-30,A.narrow?15:17),top=box.y+ph+14+th,oh=Math.min(70,(A.H-top-10)/3-8);
  D.opts.forEach((o,k)=>{const r={x:10,y:top+k*(oh+8),w:A.W-20,h:oh};card(r,V.d>=DUDS.length&&k===D.ok?'good':V.wrong===k?'bad':'');say(o,r.x+r.w/2,r.y+oh/2-10,r.w,A.narrow?15:17);zones.push({...r,tap:()=>decide(k)})})},
 hold(y){const g=A.ctx,box={x:10,y:y+2,w:A.W-20,h:A.H-y-12},floor=box.y+box.h-16,s=Math.min(box.h*.5,box.w*.4,220),cx=box.x+box.w*.47;night(box);
  g.fillStyle='#166534';g.fillRect(box.x,floor,box.w,box.y+box.h-floor);const me=F.kid(g,cx,floor,s,'#db2777',{arm:V.arm,gloves:V.gloves,lit:V.lit,hair:'#7c2d12'});V.hand=me.hand;
  const bx=box.x+box.w*.12;F.kid(g,bx,floor,s*.8,'#2563eb',{arm:0});say('Ben',bx,floor-s*.9,60,12,'#ffffff');if(V.wrong==='ben'){g.strokeStyle=BAD;g.lineWidth=3;g.beginPath();g.arc(bx,floor-s*.4,s*.32,0,7);g.stroke()}
  zones.push({x:bx-s*.25,y:floor-s*.8,w:s*.5,h:s*.8,tap:()=>sparkle('wave')});
  if(!V.gloves){const r={x:box.x+box.w*.62,y:floor-44,w:64,h:40};card(r,'');g.fillStyle='#16a34a';[0,1].forEach(k=>{F.rr(g,r.x+8+k*26,r.y+8,20,24,6);g.fill()});say('Gloves',r.x+r.w/2,r.y-18,80,12,'#ffffff');zones.push({...r,tap:()=>sparkle('gloves')})}
  if(V.lit>1){const r={x:me.hand.x+s*.05,y:me.hand.y-s*.34,w:s*.22,h:s*.3};zones.push({...r,tap:()=>sparkle('one')});say('Tap to put one down',r.x+r.w/2,me.hand.y-s*.7,120,12,'#fde047')}
  zones.push({x:me.hand.x-26,y:me.hand.y-26,w:52,h:52,hand:true});
  const list=[['Gloves on',V.gloves],['Arm out straight',V.arm>=.9],['One at a time',V.lit===1]],lw=Math.min(190,box.w*.46),lx=box.x+box.w-lw-8;
  list.forEach(([t,ok],i)=>{const r={x:lx,y:box.y+8+i*34,w:lw,h:28};card(r,ok?'good':'');say((ok?'\u2713 ':'\u25cb ')+t,r.x+r.w/2,r.y+6,r.w,A.narrow?12:14)})},
 cool(y){const g=A.ctx,u=Math.min(A.W/60,(A.H-y)/40),barW=A.W-40;
  const lab=(t,yy)=>{g.font=`800 13${FONT}`;g.fillStyle=dark()?PALE:INK;g.textAlign='left';g.textBaseline='top';g.fillText(t,20,yy)};lab('Boiling water',y+2);g.fillStyle='#38bdf8';g.fillRect(20,y+20,barW*.05,12);lab('A sparkler: about 20 times hotter',y+38);g.fillStyle='#f97316';g.fillRect(20,y+56,barW,12);
  const top=y+80,area=A.H-top-10,sw=(A.W-20-30)/4,sh=Math.min(110,area*.38),sy=A.H-sh-10;
  SPOTS.forEach(([t,key],s)=>{const r={x:10+s*(sw+10),y:sy,w:sw,h:sh};card(r,grab&&hit(grab,r)?'sel':V.wrong===s?'bad':'');F.pic(g,key,r.x+r.w/2,r.y+sh*.42,Math.min(sw,sh)*.62);
   if(key==='bucket')for(let k=0;k<V.dry;k++)F.pic(g,'used',r.x+r.w*(.3+k*.2),r.y+sh*.2,sh*.32,true);say(t,r.x+r.w/2,r.y+sh-30,r.w,A.narrow?11:13);zones.push({...r,spot:s,tap:()=>stash(s)})});
  if(V.dry<3){const hx=grab?grab.x:A.W/2,hy=grab?grab.y:top+(sy-top)/2;F.pic(g,'used',hx,hy,Math.min(120,(sy-top)*.8));if(!grab)zones.push({x:hx-30,y:hy-40,w:60,h:80,stick:true});say(`Used sparkler ${V.dry+1} of 3: still hot!`,A.W/2,top,A.W-20,13,BAD)}}};
const GOAL={stand:()=>waiting()<0,jobs:()=>unsorted()<0,dud:()=>V.d>=DUDS.length,hold:holdOk,cool:()=>V.dry>=3};
const ASK={stand:()=>'Where should the children watch from?',jobs:()=>'Whose job is it?',dud:()=>'What is the safe thing to do?',hold:()=>'Hold the sparkler the safe way.',cool:()=>'Where does the used sparkler go?'};
function draw(){const g=A.ctx,k=ORDER[A.step];zones=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: fireworks and sparklers',1),box={x:10,y,w:A.W-20,h:A.H-y-10},floor=box.y+box.h-20;night(box);g.fillStyle='#166534';g.fillRect(box.x,floor,box.w,20);
  F.rope(g,box.x+box.w*.4,floor-36,floor,8);F.kid(g,box.x+box.w*.45,floor,Math.min(140,box.h*.5,box.w*.4),'#db2777',{arm:1,gloves:true,lit:1});return}
 const won=GOAL[k]();ROOM[k](banner(won?DONE[A.step]:ASK[k](),won));A.fx.draw(g)}
/* ---------- pointer ---------- */
function press(p){const z=[...zones].reverse().find(r=>hit(p,r));if(!z)return false;
 if(z.kid!=null||z.job!=null||z.stick||z.hand){grab={i:z.kid!=null?z.kid:z.job,stick:z.stick,hand:z.hand,x:p.x,y:p.y,x0:p.x,y0:p.y,arm0:V.arm};A.redraw();return true}z.tap&&z.tap();return false}
function slide(p){if(!grab)return;grab.x=p.x;grab.y=p.y;if(grab.hand)sparkle('arm',grab.arm0+(p.x-grab.x0)/(A.W*.18));else A.redraw()}
function release(p){if(!grab)return;const G=grab;grab=null;const tap=Math.hypot(p.x-G.x0,p.y-G.y0)<=12,k=ORDER[A.step];
 if(G.hand){if(tap)report('Drag your hand out to the side until your arm is straight.',false);else A.redraw();return}
 if(G.stick){const z=zones.find(r=>r.spot!=null&&hit(p,r));if(z)stash(z.spot);else A.redraw();return}
 if(tap){V.pick=G.i;return report(k==='stand'?`${KIDS[G.i][0]}: now tap where to stand.`:`"${JOBS[G.i][0]}": now tap a box.`,false)}
 const z=zones.find(r=>(k==='stand'?r.zone!=null:r.bin!=null)&&hit(p,r));if(!z)return A.redraw();k==='stand'?standAt(G.i,z.zone):sortJob(G.i,z.bin)}
/* ---------- buttons for every move ---------- */
function pads(){if(!ctl)return;ctl.innerHTML='';const k=ORDER[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='stand'){const i=V.pick!=null?V.pick:waiting();if(i>=0)ZONES.forEach((z,n)=>btn(`${KIDS[i][0]}: ${z.toLowerCase()}`,()=>standAt(i,n)))}
 if(k==='jobs'){const j=V.pick!=null?V.pick:unsorted();if(j>=0)BINS.forEach((b,n)=>btn(`"${JOBS[j][0]}": ${b.toLowerCase()}`,()=>sortJob(j,n)))}
 if(k==='dud'&&DUDS[V.d])DUDS[V.d].opts.forEach((o,n)=>btn(o,()=>decide(n)));
 if(k==='hold'&&!holdOk()){if(!V.gloves)btn('Put on the gloves',()=>sparkle('gloves'));if(V.arm<.9)btn('Stretch my arm out straight',()=>sparkle('arm',1));if(V.lit>1)btn('Put one sparkler down',()=>sparkle('one'));btn('Wave it at Ben',()=>sparkle('wave'))}
 if(k==='cool'&&V.dry<3)SPOTS.forEach(([t],s)=>btn(`Put it in ${t}`,()=>stash(s)))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],rot=(qn+1)%3,opts=all.slice(rot).concat(all.slice(0,rot));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),yes=t==='ok';yes?A.win():A.sound.miss();
 const line=yes?`Yes: ${a}.`:coach(t);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(line)}
/* ---------- steps ---------- */
function fresh(){epoch++;grab=null;for(const k in V)delete V[k];Object.assign(V,{spot:{},box:{},pick:null,d:0,gloves:false,arm:.15,lit:2,dry:0,wrong:null,msg:null,oops:false,test:()=>{}})}
function begin(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=ORDER[i];
 V.test=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function demo(i,moves,ms){STEPS[i].go();const e0=epoch;moves.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Stand back',p:INTRO[0],predict:{q:'Where is the best place to watch fireworks?',opts:['Close up, to see better','Behind the rope, far back'],ans:1},task:'Get all three children behind the rope',
 show:()=>demo(0,[()=>standAt(0,0),()=>standAt(0,2),()=>standAt(1,1),()=>standAt(1,2),()=>standAt(2,2)],550),go:()=>begin(0)},
{h:'Whose job?',p:INTRO[1],task:'Sort all six jobs',
 show:()=>demo(1,[()=>sortJob(0,1),()=>sortJob(0,0),()=>sortJob(1,1),()=>sortJob(2,0),()=>sortJob(3,1),()=>sortJob(4,0),()=>sortJob(5,1)],450),go:()=>begin(1)},
{h:'It did not go off',p:INTRO[2],predict:{q:'A lit firework did not go off. Is it safe to go and look?',opts:['Yes, it is finished','No, it can still go bang'],ans:1},task:'Choose the safe thing three times',
 show:()=>demo(2,[()=>decide(0),()=>decide(2),()=>decide(1),()=>decide(0)],650),go:()=>begin(2)},
{h:'Hold a sparkler',p:INTRO[3],predict:{q:'Can a 3-year-old hold a sparkler?',opts:['Yes, with a grown-up','No, not under five'],ans:1},task:'Follow all three sparkler rules',
 show:()=>demo(3,[()=>sparkle('wave'),()=>sparkle('gloves'),()=>sparkle('arm',.5),()=>sparkle('arm',1),()=>sparkle('one')],600),go:()=>begin(3)},
{h:'Still hot',p:INTRO[4],predict:{q:'The sparks have stopped. Is the sparkler cool now?',opts:['Yes, it is cool','No, it is still very hot'],ans:1},task:'Put all three used sparklers somewhere safe',
 show:()=>demo(4,[()=>stash(1),()=>stash(0),()=>stash(0),()=>stash(0)],600),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.6,draw,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Fireworks lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down:press,move:slide,up:release});pads()}}).start()})})();
