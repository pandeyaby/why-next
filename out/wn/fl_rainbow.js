/* Flagship – Rainbows: the sun behind you, the rain in front (Science, Waves, Light & Sound, ages 4-6).
   Five scenes with big tap targets: switch the sun and the rain on and off and find that a rainbow needs both at
   once; drag the sun in front of Mia and behind her (her shadow points at the rainbow); pick morning, summer midday
   or late afternoon and watch a high sun push the bow below the ground; build the bow from red at the top to violet
   at the bottom; and walk Mia past three trees while the rainbow stays just as far away. Every drag or tap has a
   button twin and every result is read out. Data and sources: rainbow_art.js. */
(()=>{const {HUE,FONT,BANDS,WEATHER,TIMES,HEAD,TELL,WON,QS}=RBKIT;
VIS.reg('flagrainbow',c=>{c.fig.classList.add('young');
let A,ctl,chal,qi=-1,gen=0,drag=null,zones=[];const S={};
const PLAN=['weather','where','time','order','chase','chal'];
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,now=()=>PLAN[A.step];
const bandFill=i=>BANDS[i][A.col.dark?2:1];
/* name the slip for each wrong challenge answer */
function slip(tag){let m='A rainbow needs sunshine and drops of water at the same time, with the sun behind you.';
 if(tag==='rainonly')m='Rain alone is not enough. The light comes from the sun, so it must shine on the drops.';
 if(tag==='sunonly')m='Sun alone is not enough. The light needs drops of water to shine through.';
 if(tag==='night')m='At night there is no sunlight, so there is no light to make the colours.';
 if(tag==='front')m='If you look at the sun you cannot see the rainbow. Turn round: the sun goes behind you, the rain in front.';
 if(tag==='overhead')m='When the sun is high above you, the rainbow sinks below the ground. A low sun behind you works.';
 if(tag==='violet')m='Violet is on the inside, at the bottom. Red is always on the outside, at the top.';
 if(tag==='middle')m='Green is in the middle. Red is always on the outside, at the top.';
 if(tag==='midday')m='A high summer sun pushes the rainbow down below the ground. Look in the morning or late afternoon.';
 if(tag==='reach')m='A rainbow is light, not a thing. It moves when you move, so nobody can reach its end.';
 if(tag==='still')m='The rainbow does not stay still. It moves with you, so it is always just as far away.';
 if(tag==='order')m='The order never changes: red, then orange, then yellow, green, blue, indigo and violet.';
 return m}
/* say a result: banner note, live region, canvas label and buttons all update, then the task is tested */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();S.test()}
/* ---------- scene actions ---------- */
function setWeather(sun,rain){S.sun=sun;S.rain=rain;const w=WEATHER.find(r=>r[1]===sun&&r[2]===rain);
 if(!w)return tell('No sun and no rain. Just a grey sky.',true);S.seen[w[0]]=1;tell(w[3],w[0]!=='both')}
function putSun(where){S.spot=where;S.tried[where]=1;
 if(where==='front')tell('The sun is in front of Mia, by the rain. The sun is in her eyes and she sees no rainbow.',true);
 else tell('The sun is behind Mia and the rain is in front. Her shadow points at a rainbow!')}
function setTime(i){const [k,label,deg]=TIMES[i];S.time=i;S.tried[k]=1;
 if(deg>=42)tell(`${label}: the sun is high. The rainbow sinks below the ground, so Mia sees none.`,true);
 else tell(`${label}: the sun is low behind Mia, so a big rainbow stands up in front of her.`)}
function placeBand(i){if(S.filled.includes(i))return;const next=S.filled.length,want=BANDS[next][0];
 if(i===next){S.filled.push(i);return tell(`\u2713 ${want}. ${next+1} of 7 stripes.${next===6?' The rainbow is finished!':''}`)}
 tell(next===0?`Not ${BANDS[i][0]} yet. Red is always at the top, on the outside.`:`Not ${BANDS[i][0]} yet. After ${BANDS[next-1][0]} comes ${want}.`,true)}
function walk(){if(S.walks>=3)return;S.walks++;const n=S.walks;A.tween(S,{off:n*0.24},A.reduced()?0:600,'io');
 tell(`Mia walked past tree ${n}. The rainbow moved with her: it is just as far away.${n===3?' She can never reach its end.':''}`)}
/* ---------- drawing ---------- */
function rr(r,fill,line,lw){A.paint.rrect(r.x,r.y,r.w,r.h,12);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||2;X().stroke()}}
function word(t,x,y,px,colr,align,weight){const k=X();k.font=`${weight||700} ${px}${FONT}`;k.fillStyle=colr||hue('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=X(),rows=[''];k.font=`700 ${px}${FONT}`;for(const s of t.split(' ')){const last=rows.length-1,tryIt=rows[last]?rows[last]+' '+s:s;if(rows[last]&&k.measureText(tryIt).width>w)rows.push(s);else rows[last]=tryIt}return rows}
function banner(){const px=A.narrow?16:18,won=now()!=='chal'&&DONE[now()](),t=now()==='chal'?'Challenge: sun behind you, rain in front, red at the top.':won?WON[A.step]:HEAD[A.step];let y=8;const rows=lines(t,A.W-40,px),h=rows.length*(px+6)+12;
 rr({x:8,y,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);rows.forEach((r,i)=>word(r,20,y+8+i*(px+6)+px/2,px,hue('ink'),'left',800));y+=h+6;
 if(S.note&&!won){lines(S.note,A.W-28,px-2).slice(0,3).forEach(r=>{word(r,14,y+px/2,px-2,S.bad?hue('bad'):hue('ok'),'left',700);y+=px+3});y+=2}return y}
function land(top,gy){X().fillStyle=hue('sky');X().fillRect(0,top,A.W,gy-top);X().fillStyle=hue('ground');X().fillRect(0,gy,A.W,A.H-gy);X().strokeStyle=hue('line');X().lineWidth=3;X().beginPath();X().moveTo(0,gy);X().lineTo(A.W,gy);X().stroke()}
function sun(x,y,r,on){const k=X();if(!on){k.setLineDash([6,5]);k.strokeStyle=hue('edge');k.lineWidth=2;k.beginPath();k.arc(x,y,r,0,7);k.stroke();k.setLineDash([]);word('sun off',x,y,12,hue('dim'));return}
 k.strokeStyle=hue('sunrim');k.lineWidth=3;for(let a=0;a<8;a++){const t=a*Math.PI/4;k.beginPath();k.moveTo(x+Math.cos(t)*(r+5),y+Math.sin(t)*(r+5));k.lineTo(x+Math.cos(t)*(r+14),y+Math.sin(t)*(r+14));k.stroke()}
 k.fillStyle=hue('sun');k.beginPath();k.arc(x,y,r,0,7);k.fill();k.stroke()}
function cloud(x,y,w,raining,gy){const k=X(),r=w/4;k.fillStyle=raining?hue('cloud'):hue('card');k.strokeStyle=hue('edge');k.lineWidth=2;
 [[-1.2,.25,1],[0,-.2,1.3],[1.2,.25,1]].forEach(([dx,dy,s])=>{k.beginPath();k.arc(x+dx*r,y+dy*r,r*s,0,7);k.fill();k.stroke()});
 if(raining){k.strokeStyle=hue('rain');k.lineWidth=2.5;for(let i=0;i<7;i++){const rx=x-w*.4+i*w*.13;for(let yy=y+r*1.4;yy<gy-6;yy+=26){k.beginPath();k.moveTo(rx,yy);k.lineTo(rx-4,yy+12);k.stroke()}}}
 else word('no rain',x,y+r*1.6,12,hue('dim'))}
function mia(x,gy,shadowDir){const k=X();if(shadowDir){k.fillStyle=A.col.dark?'rgba(0,0,0,.55)':'rgba(15,23,42,.28)';k.beginPath();k.ellipse(x+shadowDir*34,gy+6,34,6,0,0,7);k.fill()}
 k.fillStyle=hue('coat');k.beginPath();k.moveTo(x-14,gy-4);k.lineTo(x+14,gy-4);k.lineTo(x+7,gy-40);k.lineTo(x-7,gy-40);k.closePath();k.fill();
 k.fillStyle=hue('skin');k.beginPath();k.arc(x,gy-50,11,0,7);k.fill();k.fillStyle=hue('ink');k.beginPath();k.arc(x+5,gy-52,2,0,7);k.fill();
 word('Mia',x,gy+20,13,hue('ink'),'center',800)}
/* the bow: seven bands, red outside, clipped so the part below the ground never shows */
function bow(cx,cy,R,top,gy,count){const k=X(),w=Math.max(6,R*.075);k.save();k.beginPath();k.rect(0,top,A.W,gy-top);k.clip();
 for(let i=0;i<count;i++){k.strokeStyle=bandFill(S.order?S.filled[i]:i);k.lineWidth=w+.5;k.beginPath();k.arc(cx,cy,R-i*w-w/2,Math.PI,2*Math.PI);k.stroke()}k.restore()}
const DRAW={
 weather(top){const gy=A.H-60;land(top,gy);const s={x:A.W*.18,y:top+52,r:28},cl={x:A.W*.72,y:top+56,w:Math.min(170,A.W*.36)};
  if(S.sun&&S.rain)bow(A.W*.7,gy+20,Math.min(A.W*.28,gy-top-40),top,gy,7);sun(s.x,s.y,s.r,S.sun);cloud(cl.x,cl.y,cl.w,S.rain,gy);mia(A.W*.42,gy,S.sun?1:0);
  zones.push({x:s.x-50,y:s.y-50,w:100,h:100,k:'sun'},{x:cl.x-cl.w/2-10,y:cl.y-cl.w/3,w:cl.w+20,h:cl.w*.75,k:'cloud'});
  const got=WEATHER.map(r=>(S.seen[r[0]]?'\u2713 ':'\u25CB ')+r[0]).join('   ');word(got.replace('both','sun + rain'),A.W/2,gy+34,A.narrow?14:16,hue('ink'),'center',800)},
 where(top){const gy=A.H-60,mx=A.W*.42;land(top,gy);const spots={back:{x:A.W*.12,y:gy-74},front:{x:A.W*.84,y:gy-74}},cl={x:A.W*.66,y:top+60,w:Math.min(150,A.W*.3)};
  if(S.spot==='back'&&!drag)bow(A.W*.68,gy+20,Math.min(A.W*.24,gy-top-60),top,gy,7);
  Object.entries(spots).forEach(([key,p])=>{const k=X();k.setLineDash([5,5]);k.strokeStyle=hue('mark');k.lineWidth=2;k.beginPath();k.arc(p.x,p.y,34,0,7);k.stroke();k.setLineDash([]);
   word(key==='back'?(S.tried.back?'\u2713 behind':'behind'):(S.tried.front?'\u2713 in front':'in front'),p.x,p.y+46,13,hue('mark'),'center',800);zones.push({x:p.x-44,y:p.y-44,w:88,h:88,k:'spot',key})});
  cloud(cl.x,cl.y,cl.w,1,gy);const sp=drag&&drag.k==='sun'&&drag.x!=null?drag:spots[S.spot];sun(sp.x,sp.y,24,1);zones.push({x:sp.x-40,y:sp.y-40,w:80,h:80,k:'sun'});
  mia(mx,gy,S.spot==='back'&&!drag?1:-1);word('looks \u2192',mx+14,gy-78,13,hue('ink'),'left',800)},
 time(top){const cardH=A.narrow?64:56,gy=A.H-cardH-46,mx=A.W*.34;land(top,gy);const deg=S.time==null?20:TIMES[S.time][2],rad=deg*Math.PI/180,L=Math.min(mx-30,gy-top-30);
  const k42=Math.min(A.W*.5,gy-top-20)/42;if(S.time!=null)bow(A.W*.74,gy+deg*k42,42*k42,top,gy,7);
  sun(mx-Math.cos(rad)*L*.85,gy-Math.sin(rad)*L,22,1);cloud(A.W*.78,top+48,Math.min(140,A.W*.3),1,gy);mia(mx,gy,1);
  if(S.time!=null&&deg>=42)word('rainbow hidden below the ground',A.W*.74,gy+12,12,hue('ink'),'center',800);
  const cw=(A.W-40)/3;TIMES.forEach(([key,label],i)=>{const r={x:14+i*(cw+6),y:A.H-cardH-8,w:cw,h:cardH},on=S.time===i;rr(r,on?hue('okbg'):hue('card'),on?hue('ok'):hue('edge'),on?3:2);
   const rows=lines((S.tried[key]?'\u2713 ':'')+label,cw-12,A.narrow?14:15);rows.forEach((t,j)=>word(t,r.x+cw/2,r.y+cardH/2+(j-(rows.length-1)/2)*18,A.narrow?14:15,hue('ink'),'center',800));zones.push({...r,k:'time',i})})},
 order(top){const per=A.W>=640?7:A.W>=440?4:3,cw=(A.W-28-(per-1)*8)/per,ch=56,rowsN=Math.ceil(7/per),gy=A.H-rowsN*(ch+8)-24;land(top,gy);
  const cx=A.W/2,R=Math.min(A.W*.42,gy-top-14),w=Math.max(6,R*.075),k=X();k.save();k.setLineDash([4,4]);k.strokeStyle=hue('edge');k.lineWidth=1.5;
  for(let i=0;i<=7;i++){k.beginPath();k.arc(cx,gy,R-i*w,Math.PI,2*Math.PI);k.stroke()}k.restore();S.order=1;bow(cx,gy,R,top,gy,S.filled.length);S.order=0;
  zones.push({x:cx-R,y:gy-R,w:2*R,h:R,k:'bow'});
  BANDS.forEach(([name],i)=>{const r={x:14+(i%per)*(cw+8),y:gy+16+Math.floor(i/per)*(ch+8),w:cw,h:ch},used=S.filled.includes(i);
   if(drag&&drag.k==='chip'&&drag.i===i&&drag.x!=null)return;rr(r,used?hue('okbg'):hue('card'),used?hue('ok'):hue('edge'),2);
   const kk=X();kk.fillStyle=bandFill(i);kk.beginPath();kk.arc(r.x+15,r.y+ch/2,8,0,7);kk.fill();word((used?'\u2713 ':'')+name,r.x+26+(cw-28)/2,r.y+ch/2,A.narrow?14:15,hue('ink'),'center',800);
   if(!used)zones.push({...r,k:'chip',i})});
  if(drag&&drag.k==='chip'&&drag.x!=null){const r={x:drag.x-46,y:drag.y-26,w:92,h:52};rr(r,hue('card'),hue('mark'),3);const kk=X();kk.fillStyle=bandFill(drag.i);kk.beginPath();kk.arc(r.x+16,r.y+26,10,0,7);kk.fill();word(BANDS[drag.i][0],r.x+56,r.y+26,15,hue('ink'),'center',800)}},
 chase(top){const gy=A.H-70,mx=A.W*.3;land(top,gy);bow(A.W*.8,gy+10,Math.min(A.W*.22,gy-top-40),top,gy,7);
  [.5,.7,.9].forEach((t,i)=>{const x=(t-S.off)*A.W;if(x<24)return;const k=X();k.fillStyle=hue('line');k.fillRect(x-4,gy-34,8,34);k.beginPath();k.arc(x,gy-46,20,0,7);k.fill();word(`tree ${i+1}`,x,gy-76,12,hue('ink'),'center',800)});
  mia(mx,gy,0);zones.push({x:mx-40,y:gy-80,w:80,h:110,k:'mia'});
  const k=X(),y=gy+38,x1=mx+20,x2=A.W*.8-Math.min(A.W*.22,gy-top-40);k.strokeStyle=hue('mark');k.lineWidth=2.5;k.beginPath();k.moveTo(x1,y);k.lineTo(x2,y);k.stroke();
  [[x1,1],[x2,-1]].forEach(([x,d])=>{k.beginPath();k.moveTo(x,y);k.lineTo(x+d*9,y-6);k.lineTo(x+d*9,y+6);k.closePath();k.fillStyle=hue('mark');k.fill()});
  word(`gap to the rainbow: the same (${S.walks} of 3 walks)`,(x1+x2)/2,y+16,A.narrow?12:14,hue('mark'),'center',800)}};
const DONE={weather:()=>WEATHER.every(r=>S.seen[r[0]]),where:()=>S.tried.front&&S.tried.back,time:()=>TIMES.every(r=>S.tried[r[0]]),order:()=>S.filled.length===7,chase:()=>S.walks>=3};
function paint(){zones=[];X().fillStyle=hue('card');X().fillRect(0,0,A.W,A.H);
 if(now()==='chal'){const y=banner();const gy=A.H-40;land(y,gy);S.order=0;bow(A.W/2,gy,Math.min(A.W*.4,gy-y-10),y,gy,7);return}
 DRAW[now()](banner());A.fx.draw(X())}
/* ---------- pointer: drag the sun, a colour card or Mia; or tap the sun, the cloud, a spot, a time or a card ---------- */
function down(p){const z=[...zones].reverse().find(q=>inside(p,q));if(!z)return false;const s=now();
 if(s==='weather'){z.k==='sun'?setWeather(S.sun?0:1,S.rain):z.k==='cloud'&&setWeather(S.sun,S.rain?0:1);return false}
 if(s==='where'){if(z.k==='spot'){putSun(z.key);return false}if(z.k==='sun'){drag={k:'sun',x:null,y:null};return true}return false}
 if(s==='time'){if(z.k==='time')setTime(z.i);return false}
 if(s==='order'){if(z.k==='chip'){drag={k:'chip',i:z.i,x:null,y:null,moved:false};return true}return false}
 if(s==='chase'&&z.k==='mia'){drag={k:'mia',x0:p.x,moved:false};return true}return false}
function move(p){if(!drag)return;drag.moved=true;if(drag.k!=='mia'){drag.x=p.x;drag.y=p.y}A.redraw()}
function up(p){const d=drag;drag=null;if(!d){A.redraw();return}
 if(d.k==='sun'){if(p&&d.x!=null)putSun(p.x<A.W*.42?'back':'front');else A.redraw();return}
 if(d.k==='chip'){const b=zones.find(q=>q.k==='bow');if(!d.moved||(p&&b&&inside(p,b)))placeBand(d.i);else{S.note='Drop the card on the rainbow, or tap it.';S.bad=false;c.say(S.note);A.redraw()}return}
 if(d.k==='mia'){if(!d.moved||(p&&p.x-d.x0>20))walk();else A.redraw()}}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){if(!ctl)return;ctl.innerHTML='';const s=now(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s==='weather'){b(S.sun?'Sun off':'Sun on',()=>setWeather(S.sun?0:1,S.rain));b(S.rain?'Rain off':'Rain on',()=>setWeather(S.sun,S.rain?0:1))}
 if(s==='where'){b('Sun in front of Mia',()=>putSun('front'));b('Sun behind Mia',()=>putSun('back'))}
 if(s==='time')TIMES.forEach(([,label],i)=>b(label,()=>setTime(i)));
 if(s==='order')BANDS.forEach(([name],i)=>{if(!S.filled.includes(i))b(`Put ${name}`,()=>placeBand(i))});
 if(s==='chase'&&S.walks<3)b('Walk Mia',walk)}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function fresh(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{sun:0,rain:0,seen:{},tried:{},spot:'front',time:null,filled:[],order:0,walks:0,off:0,note:null,bad:false,test:()=>{}})}
function open(i){fresh();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=PLAN[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const g=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Sun and rain',p:'A rainbow is made of light. Try the sun on its own, the rain on its own, then both together.',
 predict:{q:'It is raining, but there is no sun. Will you see a rainbow?',opts:['Yes: rain makes rainbows','No: it needs the sun too'],ans:1},
 task:'Try sun only, rain only, then sun and rain',show:()=>play(0,[()=>setWeather(1,0),()=>setWeather(0,1),()=>setWeather(1,1)],700),go:()=>open(0)},
{h:'Where is the sun?',p:'Mia is looking at the rain. Where must the sun be for her to see a rainbow?',
 predict:{q:'Should Mia look towards the sun to find a rainbow?',opts:['Yes: look at the sun','No: the sun must be behind her'],ans:1},
 task:'Put the sun in front of Mia, then behind her',show:()=>play(1,[()=>putSun('front'),()=>putSun('back')],800),go:()=>open(1)},
{h:'Low sun, high sun',p:'The sun is behind Mia. It is low in the morning and late afternoon, and high in the middle of a summer day.',
 predict:{q:'When will Mia see the biggest rainbow?',opts:['Summer midday, when the sun is highest','Morning or late afternoon, when the sun is low'],ans:1},
 task:'Try all three times of day',show:()=>play(2,TIMES.map((_,i)=>()=>setTime(i)),800),go:()=>open(2)},
{h:'Colours in order',p:'Sunlight looks white, but it is made of many colours. Each drop of rain spreads them out, always in the same order.',
 predict:{q:'Which colour goes at the top of a rainbow?',opts:['Violet (purple)','Red'],ans:1},
 task:'Build all seven stripes',show:()=>play(3,BANDS.map((_,i)=>()=>placeBand(i)),380),go:()=>open(3)},
{h:'Chase the rainbow',p:'A rainbow looks like a bridge you could walk to. Walk Mia towards it and watch the gap.',
 predict:{q:'If Mia walks to the rainbow, can she reach its end?',opts:['Yes, if she walks far enough','No: it moves when she moves'],ans:1},
 task:'Walk Mia three times',show:()=>play(4,[walk,walk,walk],750),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.7,draw:()=>paint(),onStep:Z=>{chal.hidden=Z.step!==5;ctl.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Rainbow lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
