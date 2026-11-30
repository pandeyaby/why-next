/* Flagship – Helping safely in the kitchen (Personal & Social, Responsible Decision-Making, ages 6-7; PSHE Association
   KS1 Keeping safe, DfE 2019 Health Education). Five hands-on scenes: tap the things that could burn (including a cup of
   tea with no steam), turn a pan handle in so a little brother cannot knock it, carry scissors closed and points down and
   pass them handles first, stay back from broken glass and fetch a grown-up, and sort kid jobs from grown-up jobs.
   Not flagsafe (general safety rules), flagwarm (hot and cold) or flagfire (getting out). Data: kitchen_art.js. */
(()=>{const {ITEMS,CARRY,GLASS,JOBS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,HOT,F,rr,wrap,icon}=DKIT;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m='Kid jobs are cold, blunt and safe. Hot and sharp jobs are for a grown-up.';
 if(tag==='oven')m='The oven and its trays are very hot. That is a grown-up job. You could wash the fruit.';
 if(tag==='knife')m='A sharp knife can cut you. A kid job is spreading with a blunt knife.';
 if(tag==='handle')m='A handle over the edge can be knocked, and hot food spills. Turn it in, away from the edge.';
 if(tag==='open')m='Open scissors with the points up can poke someone if you trip. Close them, points down.';
 if(tag==='run')m='Walk with scissors. If you run and trip, the points can hurt you.';
 if(tag==='points')m='Points first could poke your friend. Turn them so the handles go first.';
 if(tag==='throw')m='Never throw scissors. Walk over and pass them handles first.';
 if(tag==='pick')m='Broken glass is sharp and cuts fingers. Stay back and tell a grown-up.';
 if(tag==='hide')m='Hidden glass can still cut someone later. Stay back and tell a grown-up straight away.';
 if(tag==='steam')m='No steam does not mean cool. A hot drink can still burn for a long time.';
 if(tag==='quick')m='Being quick does not stop a burn. Leave hot drinks for a grown-up to pass you.';return m}
VIS.reg('flagkitchen',c=>{c.fig.classList.add('young');
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['hot','pan','scissors','glass','jobs','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---- hot things ---- */
function tapItem(i){const I=ITEMS[i];if(S.found[I.k])return;A.sound[I.hot?'pop':'miss']();
 if(!I.hot){S.wrongT=I.k;return reply('Not hot. '+I.why,true)}S.found[I.k]=1;S.wrongT=null;const n=Object.keys(S.found).length;reply('Hot! '+I.why+(n<4?` ${4-n} more to find.`:''),false)}
/* ---- pan handle ---- */
const tip=()=>({x:G.px+Math.cos(S.ang)*G.hl,y:G.py+Math.sin(S.ang)*G.hl});
const handleOut=()=>{const t=tip();return t.y>G.edge-4||t.x<6||t.x>A.W-6};
function turn(a){if(S.busy||S.ok)return;S.ang=a;A.sound.tick();reply(handleOut()?'The handle still sticks out over the edge.':'The handle points in, over the counter.',handleOut())}
function walkPast(){if(S.busy||S.ok)return;S.busy=1;S.kx=0;S.bump=0;const e=epoch,out=handleOut(),stop=out?Math.max(.05,Math.min(.95,(tip().x-30)/(A.W-60))):1;A.sound.whoosh();
 A.tween(S,{kx:stop},900,'io',()=>{if(e!==epoch)return;S.busy=0;if(out){S.bump=1;A.sound.miss();S.kx=0;return reply('Bump! He knocked the handle. Hot food could tip onto him. Turn the handle in.',true)}S.ok=1;A.sound.pop();reply(DONE[1],false)})}
/* ---- scissors ---- */
function carry(k){if(S.busy||S.carried)return;const C=CARRY.find(x=>x.k===k);S.grip=k;S.busy=1;S.walk=0;const e=epoch;A.sound.whoosh();
 A.tween(S,{walk:C.ok?1:.35},800,'io',()=>{if(e!==epoch)return;S.busy=0;if(!C.ok){S.trip=1;A.sound.miss();S.walk=0;return reply('Careful! '+C.why,true)}S.trip=0;S.carried=1;A.sound.pop();reply(C.why+' Now pass them to your friend.',false)})}
function flip(){if(S.busy||!S.carried||S.passed)return;S.flip=!S.flip;A.sound.tick();reply(S.flip?'The handles point to your friend now.':'The points face your friend.',false)}
function pass(){if(S.busy||S.passed)return;if(!S.carried)return reply('Carry the scissors to your friend first.',true);
 if(!S.flip){A.sound.miss();return reply('Points first could poke your friend. Turn them round first.',true)}S.passed=1;A.sound.pop();reply(DONE[2],false)}
/* ---- broken glass ---- */
function choose(k){if(S.busy||S.ok)return;const C=GLASS.find(x=>x.k===k);S.pick=k;
 if(!C.ok){A.sound.miss();return reply('Stop! '+C.why,true)}S.busy=1;S.ax=0;const e=epoch;A.sound.pop();
 A.tween(S,{ax:1},900,'io',()=>{if(e!==epoch)return;S.busy=0;S.ok=1;S.swept=1;reply(DONE[3]+' '+C.why,false)})}
/* ---- sort jobs ---- */
function place(ji,kid){const o=S.o;if(o.at[ji]!=null)return;o.pick=null;const J=JOBS[ji];
 if(!!J.kid!==kid){o.bad=ji;A.sound.miss();return reply(J.kid?`That one is safe for you: "${J.t}" is a kid job.`:`Not a kid job. ${J.why} Ask a grown-up.`,true)}
 o.at[ji]=kid;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(`${J.t}: ${kid?'kid job':'grown-up job'}.${n<8?` ${8-n} to go.`:''}`,false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function tile(r,label,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='hot'?(dk?'#431407':'#ffedd5'):st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();
 g.strokeStyle=st==='hot'?HOT:st==='no'?NO:st==='ok'?OK:EDGE;g.lineWidth=st?3:1.5;g.stroke();const f=`800 ${A.narrow?13:15}${F}`,L=wrap(g,label,r.w-10,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';L.forEach((t,k)=>g.fillText(t,r.x+r.w/2,r.y+r.h-6-(L.length-k)*16))}
function person(x,y,u,col,dk){const g=A.ctx;g.fillStyle=col;rr(g,x-u*.45,y,u*.9,u*1.3,u*.35);g.fill();g.fillStyle='#f3d2b3';g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;g.beginPath();g.arc(x,y-u*.45,u*.45,0,7);g.fill();g.stroke();
 g.fillStyle=INK;[-.16,.16].forEach(k=>{g.beginPath();g.arc(x+k*u,y-u*.5,u*.06,0,7);g.fill()})}
function scissors(x,y,s,ang,open){const g=A.ctx,dk=A.col.dark;g.save();g.translate(x,y);g.rotate(ang);const sp=open?.32:.06;
 g.fillStyle=dk?'#cbd5e1':'#64748b';[-1,1].forEach(k=>{g.save();g.rotate(k*sp);g.beginPath();g.moveTo(0,-s*.06);g.lineTo(s*.62,0);g.lineTo(0,s*.06);g.closePath();g.fill();g.restore()});
 g.strokeStyle='#dc2626';g.lineWidth=4;[-1,1].forEach(k=>{g.beginPath();g.ellipse(-s*.24,k*s*.13,s*.16,s*.1,0,0,7);g.stroke()});g.restore()}
function drawHot(y0){const g=A.ctx,dk=A.col.dark,cols=A.narrow?2:3,rows=6/cols,tw=(A.W-16-(cols-1)*8)/cols,th=Math.min(130,(A.H-y0-12-(rows-1)*8)/rows);G.items=[];
 ITEMS.forEach((I,i)=>{const r={i,x:8+(i%cols)*(tw+8),y:y0+4+Math.floor(i/cols)*(th+8),w:tw,h:th};G.items.push(r);const st=S.found[I.k]?'hot':S.wrongT===I.k?'no':'';tile(r,I.t,st);
  icon(g,I.k,r.x+r.w/2,r.y+(r.h-34)/2+4,Math.min(r.h-40,r.w*.5,70),dk);if(S.found[I.k]){g.font=`900 15${F}`;g.fillStyle=dk?'#fdba74':HOT;g.textAlign='right';g.textBaseline='top';g.fillText('HOT',r.x+r.w-8,r.y+6)}})}
function drawPan(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,u=Math.min(36,(bot-y0)*.1),edge=bot-u*2.2;G.edge=edge;
 g.fillStyle=dk?'#292524':'#e7e5e4';g.fillRect(8,y0+4,A.W-16,edge-y0-4);g.strokeStyle=dk?'#a8a29e':'#57534e';g.lineWidth=4;g.beginPath();g.moveTo(8,edge);g.lineTo(A.W-8,edge);g.stroke();
 g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';g.fillText('Counter, seen from above',14,y0+10);
 const hw=Math.min(A.W*.62,300),hh=Math.min(edge-y0-18,hw*.8),hx=(A.W-hw)/2,hy=edge-hh-6,R=Math.min(hw,hh)*.17;g.fillStyle=dk?'#0f172a':'#1f2937';rr(g,hx,hy,hw,hh,10);g.fill();
 const rings=[[.27,.3],[.73,.3],[.27,.72],[.73,.72]].map(([a,b])=>[hx+a*hw,hy+b*hh]);rings.forEach(([x,y],i)=>{g.strokeStyle=i===2?'#f97316':'#64748b';g.lineWidth=3;g.beginPath();g.arc(x,y,R,0,7);g.stroke()});
 G.px=rings[2][0];G.py=rings[2][1];G.hl=Math.max(R*2.3,edge-G.py+12);const t=drag&&drag.pan?drag:tip();
 g.strokeStyle=handleOut()?'#dc2626':(dk?'#e2e8f0':'#334155');g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(G.px,G.py);g.lineTo(t.x,t.y);g.stroke();
 g.fillStyle=dk?'#94a3b8':'#64748b';g.beginPath();g.arc(G.px,G.py,R*1.05,0,7);g.fill();g.fillStyle='#b45309';g.beginPath();g.arc(G.px,G.py,R*.8,0,7);g.fill();G.tip={x:t.x-26,y:t.y-26,w:52,h:52};
 const kx=30+S.kx*(A.W-60);person(kx,edge+u*.9,u,'#2563eb',dk);g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#93c5fd':SEL;g.textAlign='center';g.textBaseline='bottom';g.fillText('Brother',kx,edge+u*.3-u*.5);
 if(S.bump){g.font=`900 ${u}${F}`;g.fillStyle=dk?'#fca5a5':NO;g.fillText('!',kx+u,edge+u*.4)}}
function drawSc(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,th=Math.min(80,(bot-y0)*.24),gy=bot-th-14,u=Math.min(40,(gy-y0)*.18),fx=A.W-50,mx=50+S.walk*(fx-120);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(14,gy);g.lineTo(A.W-14,gy);g.stroke();const py=gy-u*1.3;
 person(fx,py,u,'#7c3aed',dk);person(mx,py,u,'#2563eb',dk);g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText('Friend',fx,gy+4);g.fillText('You',mx,gy+4);
 const C=CARRY.find(x=>x.k===S.grip),open=!S.carried&&C&&!C.ok,sx=S.carried?mx+u*1.6:mx+u*.7,sy=py+u*.5;let ang=S.carried?(S.flip?Math.PI:0):(S.grip==='up'?-Math.PI/2:Math.PI/2);
 if(drag&&drag.sc){scissors(drag.x,drag.y,u*1.6,ang,false)}else scissors(sx,sy,u*1.6,ang,open);G.sc={x:sx-u*1.2,y:sy-u*1.2,w:u*2.4,h:u*2.4};G.friend={x:fx-u*1.2,y:py-u*1.5,w:u*2.4,h:u*3};
 if(S.trip){g.font=`900 ${u}${F}`;g.fillStyle=dk?'#fca5a5':NO;g.textAlign='center';g.textBaseline='bottom';g.fillText('!',mx+u,py-u*.6)}
 if(S.passed){g.font=`900 ${u*.8}${F}`;g.fillStyle=dk?'#86efac':OK;g.textBaseline='bottom';g.fillText('\u2713',fx,py-u*1)}
 G.tiles=[];if(!S.carried){const tw=(A.W-16-16)/3;CARRY.forEach((K,i)=>{const r={k:K.k,x:8+i*(tw+8),y:bot-th,w:tw,h:th};G.tiles.push(r);tile(r,K.t,S.grip===K.k&&S.trip?'no':'');
  scissors(r.x+r.w/2,r.y+th*.32,Math.min(28,th*.4),K.k==='up'?-Math.PI/2:K.k==='down'?Math.PI/2:0,K.k!=='down')})}}
function drawGlass(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,th=Math.min(80,(bot-y0)*.24),gy=bot-th-14,u=Math.min(40,(gy-y0)*.18),py=gy-u*1.3,ax=A.W-50-S.ax*(A.W*.28);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(14,gy);g.lineTo(A.W-14,gy);g.stroke();
 const yx=S.pick==='look'?A.W*.3:50;person(yx,py,u,'#2563eb',dk);person(ax,py,u*1.15,'#0f766e',dk);g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText('You',yx,gy+4);g.fillText('Grown-up',ax,gy+4);
 if(!S.swept){g.fillStyle=dk?'#bae6fd':'#0369a1';[[-.9,0],[-.4,-.3],[.1,.1],[.5,-.2],[.9,.05],[-.1,-.45]].forEach(([dx,dy],i)=>{const x=A.W*.5+dx*u*1.4,y=gy-8+dy*u*.6;g.beginPath();g.moveTo(x,y-7);g.lineTo(x+6+i%2*4,y+3);g.lineTo(x-5,y+4);g.closePath();g.fill()})}
 if(S.ax>0){g.strokeStyle=dk?'#fde68a':'#92400e';g.lineWidth=4;g.beginPath();g.moveTo(ax-u*.6,py+u*.6);g.lineTo(ax-u*1.4,gy-4);g.stroke()}
 G.tiles=[];if(!S.ok){const tw=(A.W-16-16)/3;GLASS.forEach((K,i)=>{const r={k:K.k,x:8+i*(tw+8),y:bot-th,w:tw,h:th};G.tiles.push(r);tile(r,K.t,S.pick===K.k?'no':'')})}}
function drawJobs(y0){const g=A.ctx,dk=A.col.dark,o=S.o,bh=Math.max(70,(A.H-y0)*.2),bw=(A.W-24)/2;G.bins=[];
 [['Kid job',true],['Grown-up job',false]].forEach(([t,kid],i)=>{const r={kid,x:8+i*(bw+8),y:y0+4,w:bw,h:bh};G.bins.push(r);const over=drag&&drag.ji!=null&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:kid?OK:HOT;g.lineWidth=over?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+r.w/2,r.y+8);
  const n=Object.keys(o.at).filter(j=>o.at[j]===kid).length;g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;if(n)g.fillText(`\u2713 ${n} sorted`,r.x+r.w/2,r.y+34)});
 const cw=(A.W-16-8)/2,ch=Math.min(54,(A.H-y0-bh-24)/4-8);let j=0;G.cards=[];
 JOBS.forEach((J,i)=>{if(o.at[i]!=null)return;const r={ji:i,x:8+(j%2)*(cw+8),y:y0+bh+14+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.cards.push(r);if(drag&&drag.ji===i)return;card(r,J.t,o.bad===i?'no':o.pick===i?'sel':'')});
 if(drag&&drag.ji!=null)card({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},JOBS[drag.ji].t,'sel')}
function card(r,t,st){const g=A.ctx;g.fillStyle=st==='no'?'#fee2e2':'#ffffff';rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`800 ${A.narrow?13:15}${F}`,L=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';L.forEach((x,k)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*16))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: safe in the kitchen?',1);return}
 const n=Object.keys(S.found).length,s=Object.keys(S.o.at).length,head={hot:[n===4?DONE[0]:`Tap the things that could burn (${n} of 4).`,n===4],pan:[S.ok?DONE[1]:'Turn the handle in, then let your brother walk past.',S.ok],
  scissors:[S.passed?DONE[2]:S.carried?'Turn the scissors, then pass them.':'How will you carry the scissors?',S.passed],glass:[S.ok?DONE[3]:'What do you do first?',S.ok],jobs:[s===8?DONE[4]:`Sort the jobs (${s} of 8).`,s===8]}[m];
 const y=banner(head[0],head[1]);({hot:drawHot,pan:drawPan,scissors:drawSc,glass:drawGlass,jobs:drawJobs})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='hot'){const t=(G.items||[]).find(q=>inside(p,q));if(t)tapItem(t.i);return false}
 if(m==='pan'){if(!S.ok&&!S.busy&&inside(p,G.tip)){drag={pan:1,x:p.x,y:p.y};return true}return false}
 if(m==='scissors'){const t=(G.tiles||[]).find(q=>inside(p,q));if(t){carry(t.k);return false}if(S.carried&&!S.passed&&inside(p,G.sc)){drag={sc:1,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}return false}
 if(m==='glass'){const t=(G.tiles||[]).find(q=>inside(p,q));if(t)choose(t.k);return false}
 if(m==='jobs'){const w=(G.cards||[]).find(q=>inside(p,q));if(w){drag={ji:w.ji,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>inside(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.kid)}return false}
function move(p){if(!drag)return;if(drag.pan){const a=Math.atan2(p.y-G.py,p.x-G.px);S.ang=a;const t=tip();drag.x=t.x;drag.y=t.y}else{drag.x=p.x;drag.y=p.y}A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.pan)return turn(S.ang);
 if(d.sc){if(inside(p,G.friend))return pass();if(Math.hypot(p.x-d.x0,p.y-d.y0)<10)return flip();return A.redraw()}
 const bn=G.bins.find(q=>inside(p,q));if(bn)return place(d.ji,bn.kid);if(Math.hypot(p.x-d.x0,p.y-d.y0)<10){S.o.pick=d.ji;return reply(`Picked "${JOBS[d.ji].t}". Now tap a box.`,false)}A.redraw()}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='hot'){const left=ITEMS.map((I,i)=>i).filter(i=>!S.found[ITEMS[i].k]);left.forEach(i=>b(`${ITEMS[i].t}: could burn`,()=>tapItem(i)))}
 if(m==='pan'&&!S.ok){b('Turn the handle in',()=>turn(Math.PI));b('Point it over the edge',()=>turn(Math.PI/2));b('Let your brother walk past',walkPast)}
 if(m==='scissors'){if(!S.carried)CARRY.forEach(K=>b(`Carry them: ${K.t.toLowerCase()}`,()=>carry(K.k)));else if(!S.passed){b('Turn the scissors round',flip);b('Pass them to your friend',pass)}}
 if(m==='glass'&&!S.ok)GLASS.forEach(K=>b(K.t,()=>choose(K.k)));
 if(m==='jobs'&&S.o){const ji=JOBS.findIndex((_,i)=>S.o.at[i]==null);if(ji>=0){b(`${JOBS[ji].t}: kid job`,()=>place(ji,true));b(`${JOBS[ji].t}: grown-up job`,()=>place(ji,false))}}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>judge(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function judge(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=slipOf(tag);fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+m)+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':m)}
/* ---- steps ---- */
function wipe(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{found:{},wrongT:null,ang:Math.PI/2,kx:0,bump:0,grip:null,walk:0,trip:0,carried:0,flip:false,passed:0,pick:null,ax:0,swept:0,ok:false,busy:0,o:{at:{},pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){wipe();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,gap){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=gap;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Hot or not?',p:TXT[0],predict:{q:'This tea was made a while ago. There is no steam. Can it still burn you?',opts:['No, no steam means cool','Yes, it can still be very hot'],ans:1},task:'Find all 4 hot things',show:()=>auto(0,[0,1,2,3].map(i=>()=>tapItem(i)),700),go:()=>enter(0,()=>Object.keys(S.found).length===4)},
{h:'Pan handles',p:TXT[1],predict:{q:'Which way should a pan handle point?',opts:['Out over the edge, easy to grab','In, away from the edge'],ans:1},task:'Make the pan safe, then let him walk past',show:()=>auto(1,[walkPast,()=>turn(Math.PI),walkPast],1200),go:()=>enter(1,()=>S.ok)},
{h:'Scissors',p:TXT[2],predict:{q:'How do you pass scissors to a friend?',opts:['Points first','Handles first'],ans:1},task:'Carry the scissors and pass them safely',show:()=>auto(2,[()=>carry('down'),flip,pass],1100),go:()=>enter(2,()=>S.passed)},
{h:'Broken glass',p:TXT[3],predict:{q:'A glass breaks on the floor. What do you do first?',opts:['Pick up the pieces fast','Stay back and tell a grown-up','Sweep it with your hand'],ans:1},task:'Pick what to do',show:()=>auto(3,[()=>choose('pick'),()=>choose('tell')],1000),go:()=>enter(3,()=>S.ok)},
{h:'Kid job or grown-up job?',p:TXT[4],task:'Sort all 8 jobs',show:()=>auto(4,JOBS.map((J,i)=>()=>place(i,!!J.kid)),550),go:()=>enter(4,()=>Object.keys(S.o.at).length===8)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Kitchen lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});controls()}}).start()})})();
