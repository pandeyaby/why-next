/* Flagship – The Reactivity Series (Science, Matter & Materials, ages 12-14). Five scenes and a challenge: drop
   magnesium, zinc, iron and copper into dilute acid and rank them by the bubbles; build the ladder from K to Au using
   water and acid evidence (aluminium's oxide skin hides its place); judge four displacement tests (iron and zinc in
   copper sulfate, copper in iron sulfate and in silver nitrate) and watch colours change; sort a gold nugget and four
   oxides into found as the metal, heat with carbon or electrolysis; and order gold, copper, iron and aluminium by when
   people could first extract them. Not flagredox (electron transfer and half-equations, 15-16), flagmetnon or
   reactlab. Data and drawing: rxseries_art.js. */
(()=>{const R=RSERKIT,{SERIES,NAME,ACID,ACID_ORDER,LADDER,PLACE,SWAP,BINS,ORES,PAST,PAST_ORDER,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=R;
/* why a challenge pick is wrong */
function why(tag){let m=R.SLIP[tag]||'Find both metals on the ladder: the higher one is the more reactive.';
 if(tag==='below')m='Copper is below iron, so it cannot push iron out of iron sulfate. Nothing happens.';
 if(tag==='abovec')m='Iron sits below carbon on the ladder, which is exactly why carbon can take its oxygen.';
 if(tag==='alu')m='Aluminium is high on the ladder, just below magnesium. Its oxide skin only makes it look unreactive.';
 return m}
VIS.reg('flagrxser',c=>{
let A,bar,chq,qi=-1,run=0,grab=null,spots=[];const S={},cap=s=>s[0].toUpperCase()+s.slice(1);
const SCENE=['acid','ladder','swap','ores','past','quiz'];
const hit=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,good=()=>night()?'#86efac':OK,warn=()=>night()?'#fca5a5':BAD;
function note(msg,slip){S.msg=msg;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);pads();A.redraw();S.fin()}
/* ---------- scene 1: metals in acid ---------- */
const BEST=['Mg','Zn','Fe','Cu'];
function dunk(m){if(S.tube.includes(m))return;const i=S.tube.indexOf(null);S.tube[i]=m;note(`${cap(NAME[m])} ${ACID[m].see}.`+(S.tube.includes(null)?'':' Now tap the tubes from most bubbles to fewest.'))}
function rank(m){if(S.tube.includes(null))return note('Put all four metals into the acid first.',true);if(S.rank.includes(m))return;const want=BEST[S.rank.length];
 if(m!==want)return note(`Look again: ${NAME[m]} gives fewer bubbles than ${NAME[want]}. Pick the tube with the most bubbles of those left.`,true);
 S.rank.push(m);note(S.rank.length===4?'Copper last: no bubbles at all. Copper does not react with dilute acid.':`${cap(NAME[m])} is number ${S.rank.length}.`)}
/* ---------- scene 2: the ladder ---------- */
function rung(m,i){if(!m||S.on[m])return;const at=SERIES.indexOf(m);S.pick=null;
 if(i!==at){if(S.on[SERIES[i]])return note(`That rung already holds ${NAME[SERIES[i]]}. Try another one.`,true);
  return note(`${cap(NAME[m])} goes ${i>at?'higher':'lower'} than that. Clue: ${LADDER[m].clue.toLowerCase()}.`,true)}
 S.on[m]=true;note(LADDER[m].why)}
/* ---------- scene 3: displacement ---------- */
function judge(yes){const T=SWAP[S.si];if(!T)return;const up=SERIES.indexOf(T.m)<SERIES.indexOf(T.ion);
 if(yes!==T.yes)return note(up?`${cap(NAME[T.m])} is above ${NAME[T.ion]} on the ladder, so it can push ${NAME[T.ion]} out. Try again.`:`${cap(NAME[T.m])} is below ${NAME[T.ion]} on the ladder, so it cannot push ${NAME[T.ion]} out. Try again.`,true);
 S.res.push(T);S.si++;S.mix={t:0};A.tween(S.mix,{t:1},900,'io');
 note(T.yes?`It reacts: ${T.eq}. The ${NAME[T.ion]} coats the strip.`:`No change: ${NAME[T.m]} is below ${NAME[T.ion]}, so ${NAME[T.ion]} stays in solution.`)}
/* ---------- scene 4: getting the metal ---------- */
function sortOre(k,b){const O=ORES.find(o=>o.k===k);if(!O||S.bin[k]!=null)return;S.pick=null;
 if(b!==O.bin){if(O.bin===0)return note('Gold is so unreactive it is found as the metal itself, not as an oxide.',true);
  if(b===0)return note(`${O.t} is a compound: the ${NAME[k]} is joined to oxygen and has to be extracted.`,true);
  return note(O.bin===2?'Aluminium is above carbon on the ladder, so carbon cannot take its oxygen. It needs electrolysis.':`${cap(NAME[k])} is below carbon, so heating with carbon works, and it costs far less than electrolysis.`,true)}
 S.bin[k]=b;note(b===0?'Gold: found as the metal.':b===1?`${O.t} + carbon \u2192 ${NAME[k]} + carbon dioxide.`:'Aluminium oxide is split by electrolysis, using lots of electricity.')}
/* ---------- scene 5: history ---------- */
function era(m){if(S.era.includes(m))return;const want=PAST[S.era.length];
 if(m!==want.m)return note(`${cap(NAME[m])} is more reactive than ${NAME[want.m]}, so it was harder to get out of rock and came later.`,true);
 S.era.push(m);note(`${cap(NAME[m])}: ${want.when.toLowerCase()}.`)}
/* ---------- drawing ---------- */
function box(b,tone,rad){const g=A.ctx,D=night(),fill={ok:D?'#14532d':'#dcfce7',no:D?'#450a0a':'#fee2e2',on:D?'#172554':'#dbeafe'}[tone]||(D?'#1e293b':'#fff');
 g.fillStyle=fill;R.path(g,b.x,b.y,b.w,b.h,rad||10);g.fill();g.lineWidth=tone?2.5:1.3;g.strokeStyle={ok:OK,no:BAD,on:PICK}[tone]||RULE;g.stroke()}
function put(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function lines(t,x,y,w,px,col,wt){const f=`${wt||600} ${px}${FONT}`,rows=R.wrap(A.ctx,t,w,f);rows.forEach((r,i)=>put(r,x,y+i*px*1.2,px,col,'left',wt||600));return rows.length*px*1.2}
function title(t,won){const g=A.ctx,D=night(),px=A.narrow?15:17,f=`700 ${px}${FONT}`,rows=R.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+14;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');R.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 rows.forEach((s,i)=>put(s,20,15+i*px*1.3+px*.6,px,ink(),'left'));let y=h+12;
 if(S.msg&&!won)y+=lines(S.msg,16,y+8,A.W-32,px-1,S.slip?warn():good(),700)+6;return y+4}
/* the series as a strip across the canvas, with carbon between aluminium and zinc; lit = symbols to highlight */
function strip(y,lit){const n=SERIES.length,w=(A.W-20)/(n+1),h=34;SERIES.forEach((m,i)=>{const x=10+(i>4?i+1:i)*w,b={x:x+1,y,w:w-2,h};box(b,lit.includes(m)?'on':'',6);put(m,x+w/2,y+h/2,A.narrow?13:15,ink(),'center',800)});
 const cx=10+5*w;put('C',cx+w/2,y+h/2,A.narrow?13:15,night()?'#fde68a':'#92400e','center',800);put('\u2190 more reactive',10,y+h+11,12,ink(),'left',600);put('carbon',cx+w/2,y+h+11,12,ink(),'center',600);return y+h+22}
const PAINT={
 acid(y){const g=A.ctx,n=4,tw=Math.min(70,(A.W-20)/n-18),th=Math.min(200,(A.H-y)*.42),gap=(A.W-20)/n;S.box=[];
  for(let i=0;i<n;i++){const x=10+gap*i+(gap-tw)/2,m=S.tube[i],liq=R.vessel(g,x,y+4,tw,th,'#bae6fd',night());S.box[i]=liq;
   if(m){R.chunk(g,m,x+tw*.25,y+th-22,tw*.5,14);put(NAME[m],x+tw/2,y+th+18,A.narrow?12:14);const r=S.rank.indexOf(m);if(r>=0)put('#'+(r+1),x+tw/2,y+th+36,A.narrow?15:17,good(),'center',800)}
   spots.push({x:x-8,y:y,w:tw+16,h:th+40,tube:i})}
  g.fillStyle=night()?'#e2e8f0':'#0369a1';for(const b of S.bub){g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}
  const ty=y+th+56,left=ACID_ORDER.filter(m=>!S.tube.includes(m)),pw=Math.min(120,(A.W-50)/2),ph=Math.min(64,(A.H-ty-20)/2);
  left.forEach((m,i)=>{if(grab&&grab.m===m)return;const b={x:A.W/2+(i%2?8:-8-pw),y:ty+Math.floor(i/2)*(ph+8),w:pw,h:ph};box(b,'');R.chunk(g,m,b.x+10,b.y+ph/2-7,26,14);put(NAME[m],b.x+44,b.y+ph/2,A.narrow?14:16,ink(),'left');spots.push({...b,metal:m})});
  if(grab){R.chunk(g,grab.m,grab.x-20,grab.y-8,40,16)}},
 ladder(y){const g=A.ctx,lw=A.W*.4,rh=Math.min(44,(A.H-y-14)/10),x=10;
  SERIES.forEach((m,i)=>{const b={x,y:y+i*rh,w:lw,h:rh-4},on=S.on[m];box(b,on?'ok':grab&&hit(grab,b)?'on':'',8);
   put(on?`${m}  ${NAME[m]}`:`${i+1}  ?`,b.x+10,b.y+b.h/2,A.narrow?13:15,on?ink():(night()?'#cbd5e1':'#475569'),'left',on?800:600);spots.push({...b,rung:i})});
  const cx=x+lw+12,cw=A.W-cx-10,left=PLACE.filter(m=>!S.on[m]),ch=Math.min(70,(A.H-y-14)/6);
  left.forEach((m,i)=>{if(grab&&grab.m===m)return;const b={x:cx,y:y+i*ch,w:cw,h:ch-6};box(b,S.pick===m?'on':'');put(m,b.x+8,b.y+14,A.narrow?14:16,ink(),'left',800);
   lines(LADDER[m].clue,b.x+8,b.y+30,cw-14,A.narrow?12:13,ink(),500);spots.push({...b,card:m})});
  if(grab){const b={x:grab.x-cw/2,y:grab.y-ch/2,w:cw,h:ch-6};box(b,'on');put(grab.m+'  '+NAME[grab.m],grab.x,grab.y,14,ink(),'center',800)}},
 swap(y){const g=A.ctx,T=SWAP[S.si],last=S.res[S.res.length-1];y=strip(y,T?[T.m,T.ion]:[]);
  const n=S.res.length,sw=Math.min(64,(A.W-20)/4-10);S.res.forEach((t,i)=>{const t1=i===n-1&&S.mix?S.mix.t:1,x=10+i*(sw+10);const col=t.yes?A.mix(t.from,t.to,t1):t.from;
   R.vessel(g,x,y,sw,70,col,night());R.chunk(g,t.m,x+sw*.35,y+18,sw*.3,46,t.yes&&t1>.5?t.coat:null);put(`${t.m} in ${t.ion}`,x+sw/2,y+82,11,ink(),'center',700)});
  y+=n?96:4;if(!T)return;
  const bh=Math.min(170,(A.H-y)*.5),bw=Math.min(170,A.W*.5),bx=(A.W-bw)/2;R.vessel(g,bx,y,bw,bh,T.from,night());R.chunk(g,T.m,bx+bw*.4,y-10,bw*.2,bh*.8);
  put(`${NAME[T.m]} strip in ${T.sol}`,A.W/2,y+bh+16,A.narrow?14:16,ink(),'center',700);
  const by=y+bh+34,ww=Math.min(150,(A.W-40)/2),hh=Math.min(64,A.H-by-10);[['Reacts',true],['No change',false]].forEach(([t,v],i)=>{const b={x:A.W/2+(i?8:-8-ww),y:by,w:ww,h:hh};box(b,'');put(t,b.x+ww/2,b.y+hh/2,A.narrow?16:18,ink(),'center',800);spots.push({...b,yes:v})})},
 ores(y){const g=A.ctx;y=strip(y,['Al','Zn']);const cw=(A.W-30)/2,chh=Math.min(56,(A.H-y)*.12);
  ORES.forEach((O,i)=>{if(S.bin[O.k]!=null||(grab&&grab.m===O.k))return;const b={x:10+(i%2)*(cw+10),y:y+Math.floor(i/2)*(chh+8),w:cw,h:chh};box(b,S.pick===O.k?'on':'');R.chunk(g,O.k,b.x+10,b.y+chh/2-7,22,14);put(O.t,b.x+40,b.y+chh/2,A.narrow?13:15,ink(),'left',700);spots.push({...b,ore:O.k})});
  const top=y+3*(chh+8)+8,bh=A.H-top-10,bw=(A.W-40)/3;BINS.forEach((t,j)=>{const b={x:10+j*(bw+10),y:top,w:bw,h:bh};box(b,grab&&hit(grab,b)?'on':'');lines(t,b.x+8,b.y+16,bw-14,A.narrow?12:14,ink(),800);
   ORES.filter(O=>S.bin[O.k]===j).forEach((O,k)=>put(O.t,b.x+bw/2,b.y+62+k*22,A.narrow?11:13,good(),'center',700));spots.push({...b,bin:j})});
  if(grab){const O=ORES.find(o=>o.k===grab.m),b={x:grab.x-cw/2,y:grab.y-chh/2,w:cw,h:chh};box(b,'on');put(O.t,grab.x,grab.y,14,ink(),'center',700)}},
 past(y){const sh=Math.min(70,(A.H-y-110)/4);PAST.forEach((P,i)=>{const b={x:30,y:y+i*sh,w:A.W-40,h:sh-8},got=S.era[i];box(b,got?'ok':'');
   const g=A.ctx;g.fillStyle=night()?'#93c5fd':PICK;g.fillRect(14,b.y+b.h/2-2,14,4);
   if(got){put(cap(NAME[got]),b.x+10,b.y+16,A.narrow?15:17,ink(),'left',800);lines(P.when,b.x+10,b.y+34,b.w-20,A.narrow?11:13,ink(),500)}else put(i?'Next \u2193':'Easiest first',b.x+10,b.y+b.h/2,A.narrow?13:15,night()?'#cbd5e1':'#475569','left',600)});
  const ty=y+4*sh+6,pw=(A.W-50)/4,ph=Math.min(60,A.H-ty-10);PAST_ORDER.forEach((m,i)=>{if(S.era.includes(m))return;const b={x:10+i*(pw+10),y:ty,w:pw,h:ph};box(b,'');put(NAME[m],b.x+pw/2,b.y+ph/2,A.narrow?12:15,ink(),'center',800);spots.push({...b,era:m})})}};
const OVER={acid:()=>S.rank.length===4,ladder:()=>PLACE.every(m=>S.on[m]),swap:()=>S.si>=SWAP.length,ores:()=>ORES.every(O=>S.bin[O.k]!=null),past:()=>S.era.length===PAST.length};
function ask(k){if(k==='acid')return S.tube.includes(null)?'Drop each metal into a tube of acid.':'Tap the tubes from most bubbles to fewest.';
 if(k==='ladder')return'Put each card on its rung. Most reactive at the top.';if(k==='swap')return'Will the strip push the other metal out of the solution?';
 if(k==='ores')return'How do we get each metal?';return'Which metal could people get out of rock first?'}
function paint(){const g=A.ctx,k=SCENE[A.step];spots=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=title('Challenge: the reactivity series',1);strip(y+10,['K','Au']);return}
 const won=OVER[k]();PAINT[k](title(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* bubbles rise from metals in acid */
function fizz(dt){if(SCENE[A.step]!=='acid'||!S.box)return false;S.bub=S.bub.filter(b=>(b.y-=60*dt)>b.top);
 S.tube.forEach((m,i)=>{const L=S.box[i];if(!m||!L||!ACID[m].rate)return;S.acc[i]=(S.acc[i]||0)+ACID[m].rate*dt;while(S.acc[i]>=1){S.acc[i]--;S.bub.push({x:L.x+L.w*(.3+Math.random()*.4),y:L.y+L.h-18,r:1.5+Math.random()*2.5,top:L.y})}});
 return !A.reduced()&&S.tube.some(m=>m&&ACID[m].rate)}
/* ---------- pointer ---------- */
function down(p){const z=[...spots].reverse().find(b=>hit(p,b));if(!z)return false;
 if(z.metal||z.card||z.ore){grab={m:z.metal||z.card||z.ore,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.tube!=null&&S.tube[z.tube])rank(S.tube[z.tube]);else if(z.rung!=null&&S.pick)rung(S.pick,z.rung);else if(z.yes!=null)judge(z.yes);
 else if(z.bin!=null&&S.pick)sortOre(S.pick,z.bin);else if(z.era)era(z.era);return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const G=grab,k=SCENE[A.step];grab=null;const tap=Math.hypot(p.x-G.x0,p.y-G.y0)<=12,z=spots.find(b=>hit(p,b)&&(b.tube!=null||b.rung!=null||b.bin!=null));
 if(k==='acid'){if(tap||z)dunk(G.m);else A.redraw();return}
 if(tap){S.pick=G.m;return note(`${cap(NAME[G.m])} picked. Now tap where it goes.`)}
 if(z&&k==='ladder')rung(G.m,z.rung);else if(z&&k==='ores')sortOre(G.m,z.bin);else A.redraw()}
/* ---------- buttons for every canvas action ---------- */
function pads(){if(!bar)return;bar.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn sm'},bar,t).onclick=f};
 if(k==='acid'){ACID_ORDER.forEach(m=>{if(!S.tube.includes(m))b(`Drop ${NAME[m]} in acid`,()=>dunk(m))});if(!S.tube.includes(null))BEST.forEach(m=>{if(!S.rank.includes(m))b(`Next most bubbles: ${NAME[m]}`,()=>rank(m))})}
 if(k==='ladder'){const m=PLACE.find(x=>!S.on[x]);if(m)SERIES.forEach((x,i)=>{if(!S.on[x])b(`${cap(NAME[m])} on rung ${i+1}`,()=>rung(m,i))})}
 if(k==='swap'&&SWAP[S.si]){b('Reacts',()=>judge(true));b('No change',()=>judge(false))}
 if(k==='ores'){const O=ORES.find(o=>S.bin[o.k]==null);if(O)BINS.forEach((t,j)=>b(`${O.t}: ${t.toLowerCase()}`,()=>sortOre(O.k,j)))}
 if(k==='past')PAST_ORDER.forEach(m=>{if(!S.era.includes(m))b(`Next: ${NAME[m]}`,()=>era(m))})}
/* ---------- challenge ---------- */
function quiz(){qi++;const Q=ASKS[qi%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=qi%3,opts=all.slice(r).concat(all.slice(0,r));
 chq.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chq.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chq.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chq.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Right: ${a}.`:why(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(msg)}
/* ---------- steps ---------- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{tube:[null,null,null,null],rank:[],bub:[],acc:[],box:null,on:{Mg:true,Zn:true,Fe:true,Cu:true},pick:null,si:0,res:[],mix:null,bin:{},era:[],msg:null,slip:false,fin:()=>{}})}
function enter(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.fin=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Metals in acid',p:INTRO[0],predict:{q:'Copper goes into dilute hydrochloric acid. What will you see?',opts:['It fizzes, like the other metals','Nothing happens'],ans:1},task:'Test all four metals, then rank them',
 show:()=>auto(0,[()=>dunk('Zn'),()=>dunk('Cu'),()=>dunk('Mg'),()=>dunk('Fe'),()=>rank('Zn'),()=>rank('Mg'),()=>rank('Zn'),()=>rank('Fe'),()=>rank('Cu')],520),go:()=>enter(0)},
{h:'Build the ladder',p:INTRO[1],predict:{q:'Aluminium pans do not fizz with vinegar. Where does aluminium go on the ladder?',opts:['Near the bottom, by copper','Just below magnesium, above zinc'],ans:1},task:'Put all six cards on the ladder',
 show:()=>auto(1,[()=>rung('Au',0),()=>rung('K',0),()=>rung('Na',1),()=>rung('Ca',2),()=>rung('Al',4),()=>rung('Ag',8),()=>rung('Au',9)],640),go:()=>enter(1)},
{h:'Displacement',p:INTRO[2],predict:{q:'Copper wire goes into colourless silver nitrate solution. What happens?',opts:['Nothing: copper is unreactive','Silver crystals grow and the solution turns blue'],ans:1},task:'Judge all four tests',
 show:()=>auto(2,[()=>judge(false),()=>judge(true),()=>judge(false),()=>judge(true),()=>judge(true)],700),go:()=>enter(2)},
{h:'Carbon or electricity?',p:INTRO[3],predict:{q:'Can heating with carbon get aluminium out of aluminium oxide?',opts:['Yes: carbon works for any metal oxide','No: aluminium is above carbon'],ans:1},task:'Sort all five cards',
 show:()=>auto(3,[()=>sortOre('Al',1),()=>sortOre('Au',0),()=>sortOre('Cu',1),()=>sortOre('Al',2),()=>sortOre('Fe',1),()=>sortOre('Zn',1)],640),go:()=>enter(3)},
{h:'Metals in history',p:INTRO[4],task:'Put the four metals in order',show:()=>auto(4,[()=>era('Al'),()=>era('Au'),()=>era('Cu'),()=>era('Fe'),()=>era('Al')],700),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.fin()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.6,draw:paint,onStep:X=>{chq.hidden=X.step!==5;bar.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Reactivity series lab buttons'},w);chq=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.every(fizz);A.gest({down,move,up});pads()}}).start()})})();
