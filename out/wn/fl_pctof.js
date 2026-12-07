/* Flagship – Calculating Percentages (Maths, ages 10-11). Five scenes and a challenge on a bar model where the whole bar
   is 100% of an amount: shade tenths to find 10%, 30% and 70%; pick the 5% and 1% blocks (half of 10%, and 10% ÷ 10);
   drag 10%, 5% and 1% blocks onto a bar up to a dashed target to build 15% of 360, 35% of 80 and 12% of 250; use 50% and
   25% blocks for 75% of 60 and 90% of 80; then compare 20% of 90 with 30% of 50, a sale with £15 off, and two test
   scores out of different totals. Not flagpctdec (fraction, decimal and per cent equivalents) or the percent-change
   visual (multipliers). Data and wording: pctof_art.js. */
(()=>{const K=POKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,TILE,fmt,SHADE,SPLIT,BUILD,MORE,PAIRS,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Find 10% first by dividing by 10. Then build the per cent you need from 10%, 5% and 1% blocks.';
 if(tag==='sub')m='You took 15 away from 200. 15% is 15 parts in every 100, a part of 200: 10% is 20 and 5% is 10, so 15% is 30.';
 if(tag==='div')m='Dividing by 15 finds one fifteenth, not 15 parts in every 100. Build it: 10% (20) + 5% (10) = 30.';
 if(tag==='raw')m='Jo got more marks, but out of a bigger total. Compare per cents: 45 out of 50 is 90%, and 85 out of 100 is 85%.';
 return m}
VIS.reg('flagpctof',c=>{
let A,ctl,quiz,qn=-1,gen=0,drag=null,zones=[];const S={};
const SCENE=['shade','split','build','more','compare','quiz'],SETS={build:BUILD,more:MORE},PAL={build:[10,5,1],more:[50,25,10,5,1]};
const hit=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,ink=()=>dk()?PALE:INK,good=()=>dk()?'#86efac':OK,warn=()=>dk()?'#fca5a5':BAD;
const sum=a=>a.reduce((s,x)=>s+x,0);
/* every action: speak it, describe the canvas, redraw, then test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: shade tenths ---------- */
function shadeTap(i){const Q=SHADE[S.qi];if(!Q)return;S.on[i]=!S.on[i];const k=S.on.filter(Boolean).length,pc=k*10;
 if(pc===Q.p){S.log.push(`${Q.p}% of ${Q.n}: ${k} part${k>1?'s':''} of ${fmt(Q.n/10)} = ${fmt(Q.n*pc/100)}`);S.qi++;S.on=[];
  return say(`Yes! ${k} part${k>1?'s':''} of 10 is ${pc}%. Each part is ${Q.n} \u00f7 10 = ${fmt(Q.n/10)}, so ${pc}% of ${Q.n} is ${fmt(Q.n*pc/100)}.`)}
 if(pc>Q.p)return say(`That is ${pc}%, too much. Each part is 10%, so ${Q.p}% is ${Q.p/10} part${Q.p>10?'s':''}. Tap a shaded part to clear it.`,true);
 say(`${pc}% shaded so far: ${fmt(Q.n*pc/100)}. You need ${Q.p}%.`)}
/* ---------- scene 2: the 5% and 1% blocks ---------- */
function pick(v){const Q=SPLIT[S.qi];if(!Q)return;const o=Q.opts.find(x=>x[0]===v);if(!o)return;
 if(o[1]!=='ok')return say(K.SPLITMSG[o[1]](Q),true);
 S.log.push(`${Q.p}% of ${Q.n} = ${fmt(v)} (${Q.p===5?'half of 10%':'10% \u00f7 10'})`);S.qi++;say(`Yes! ${Q.p}% of ${Q.n} is ${fmt(v)}: ${Q.p===5?'half of':'a tenth of'} ${fmt(Q.n/10)}.`)}
/* ---------- scenes 3-4: build a per cent from blocks ---------- */
function add(p){const Q=(SETS[SCENE[A.step]]||[])[S.qi];if(!Q)return;const now=sum(S.blocks)+p;
 if(now>Q.p)return say(`Adding ${p}% makes ${now}%, past the ${Q.p}% line. Try a smaller block, or press Clear.`,true);
 S.blocks.push(p);if(now<Q.p)return say(`${now}% so far, worth ${fmt(Q.n*now/100)}. You need ${Q.p}%.`);
 const parts=S.blocks.map(b=>fmt(Q.n*b/100)).join(' + ');S.log.push(`${Q.p}% of ${Q.n} = ${parts} = ${fmt(Q.n*Q.p/100)}`);S.qi++;S.blocks=[];
 say(`Yes! ${Q.p}% of ${Q.n} = ${parts} = ${fmt(Q.n*Q.p/100)}.`)}
function wipe(){if(!S.blocks.length)return;S.blocks=[];say('Cleared. Start with the biggest block that fits.')}
/* ---------- scene 5: which is more? ---------- */
function choose(side){const P=PAIRS[S.qi];if(!P)return;const big=P.av>P.bv?0:1,u=P.pc?'%':'',f=P.pre||'';
 if(side!==big)return say(P.slip,true);S.log.push(`${P.a} (${f}${fmt(P.av)}${u}) is more than ${P.b} (${f}${fmt(P.bv)}${u})`);S.qi++;say(P.yes)}
/* ---------- drawing ---------- */
function box(x,y,w,h,fill,line,lw){const g=A.ctx;A.paint.rrect(x,y,w,h,Math.min(12,h/3));if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw||1.5;g.stroke()}}
function write(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-44,f),h=rows.length*px*1.3+16;
 box(10,8,A.W-20,h,won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff'),won?OK:RULE,won?2.5:1.2);
 g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,22,16+i*px*1.3));let y=h+16;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-36,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?warn():good();ls.forEach((s,i)=>g.fillText(s,18,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
/* the whole amount as a bar; returns its rectangle */
function bar(y,n,tenths){const x=20,w=A.W-40,h=A.narrow?52:60,D=dk();box(x,y,w,h,D?'#0b1220':'#fff',ink(),2);
 if(tenths)for(let i=1;i<10;i++){const g=A.ctx,lx=x+w*i/10;g.strokeStyle=D?'#475569':'#94a3b8';g.lineWidth=1.5;g.beginPath();g.moveTo(lx,y+4);g.lineTo(lx,y+h-4);g.stroke()}
 write(`100% = ${n}`,x+w,y-14,A.narrow?14:16,ink(),'right',800);write('0%',x,y-14,A.narrow?14:16,ink(),'left',800);return{x,y,w,h}}
function block(b,from,p,n){const x=b.x+b.w*from/100,w=b.w*p/100,px=A.narrow?13:15;box(x+1,b.y+3,w-2,b.h-6,TILE[p]||TILE[10]);
 if(w>34){write(`${p}%`,x+w/2,b.y+b.h*.34,px,'#fff','center',800);write(fmt(n*p/100),x+w/2,b.y+b.h*.7,px,'#fff','center',700)}}
function done(y){const px=A.narrow?15:17;S.log.forEach((t,i)=>K.wrap(A.ctx,'\u2713 '+t,A.W-40,`700 ${px}${FONT}`).forEach((r,j)=>write(r,22,y+i*(px*2.6)+j*(px+3),px,good(),'left',700)))}
function tiles(list,label){const th=Math.min(70,A.H*.13),ty=A.H-th-12,tw=Math.min(130,(A.W-20-(list.length-1)*8)/list.length),x0=(A.W-list.length*tw-(list.length-1)*8)/2;
 list.forEach((v,i)=>{const z={x:x0+i*(tw+8),y:ty,w:tw,h:th};if(drag&&drag.p===v)return;label(z,v);zones.push(z)});return ty}
const DRAW={
 shade(y,won){if(won)return done(y+10);const Q=SHADE[S.qi],b=bar(y+26,Q.n,1);
  for(let i=0;i<10;i++){const z={x:b.x+b.w*i/10,y:b.y,w:b.w/10,h:b.h,part:i};if(S.on[i])block(b,i*10,10,Q.n);zones.push(z)}
  write(`Each part is 10% of ${Q.n}`,A.W/2,b.y+b.h+26,A.narrow?15:17,ink());done(b.y+b.h+60)},
 split(y,won){if(won)return done(y+10);const Q=SPLIT[S.qi],b=bar(y+26,Q.n,1);block(b,0,10,Q.n);
  write(`Which block is ${Q.p}% of ${Q.n}?`,A.W/2,b.y+b.h+26,A.narrow?16:18,ink(),'center',800);done(b.y+b.h+58);
  tiles(Q.opts.map(o=>o[0]),(z,v)=>{box(z.x,z.y,z.w,z.h,dk()?'#1e293b':'#fff',PICK,2);write(fmt(v),z.x+z.w/2,z.y+z.h/2,A.narrow?22:26,ink(),'center',800);z.opt=v})},
 build(y,won){const k=SCENE[A.step],Q=SETS[k][S.qi];if(won||!Q)return done(y+10);const b=bar(y+26,Q.n,0),g=A.ctx;let at=0;
  S.blocks.forEach(p=>{block(b,at,p,Q.n);at+=p});const tx=b.x+b.w*Q.p/100;g.save();g.setLineDash([7,5]);g.strokeStyle=dk()?'#fbbf24':'#b45309';g.lineWidth=3;
  g.beginPath();g.moveTo(tx,b.y-6);g.lineTo(tx,b.y+b.h+8);g.stroke();g.restore();write(`${Q.p}%`,tx,b.y+b.h+22,A.narrow?15:17,dk()?'#fbbf24':'#b45309','center',800);
  zones.push({x:b.x,y:b.y-30,w:b.w,h:b.h+60,bar:1});write(`So far: ${sum(S.blocks)}% = ${fmt(Q.n*sum(S.blocks)/100)}`,A.W/2,b.y+b.h+50,A.narrow?15:17,ink());
  done(b.y+b.h+80);tiles(PAL[k],(z,v)=>{box(z.x,z.y,z.w,z.h,TILE[v]);write(`${v}%`,z.x+z.w/2,z.y+z.h*.36,A.narrow?18:21,'#fff','center',800);write(fmt(Q.n*v/100),z.x+z.w/2,z.y+z.h*.72,A.narrow?14:16,'#fff');z.tile=v});
  if(drag){const w=Math.min(130,A.W/4),h=56;box(drag.x-w/2,drag.y-h/2,w,h,TILE[drag.p],PICK,3);write(`${drag.p}%`,drag.x,drag.y,20,'#fff','center',800)}},
 compare(y,won){if(won)return done(y+10);const P=PAIRS[S.qi],cw=(A.W-84)/2,ch=Math.min(150,A.H*.32),cy=y+20;
  [P.a,P.b].forEach((t,i)=>{const z={x:20+i*(cw+44),y:cy,w:cw,h:ch,side:i};box(z.x,z.y,z.w,z.h,dk()?'#1e293b':'#fff',PICK,2.5);
   const px=A.narrow?17:21,rs=K.wrap(A.ctx,t,cw-20,`800 ${px}${FONT}`);rs.forEach((r,j)=>write(r,z.x+cw/2,z.y+ch/2+(j-(rs.length-1)/2)*(px+6),px,ink(),'center',800));zones.push(z)});
  write('or',A.W/2,cy+ch/2,16,ink());done(cy+ch+30)}};
DRAW.more=DRAW.build;
const OVER={shade:()=>S.qi>=SHADE.length,split:()=>S.qi>=SPLIT.length,build:()=>S.qi>=BUILD.length,more:()=>S.qi>=MORE.length,compare:()=>S.qi>=PAIRS.length};
function ask(k){const Q=k==='shade'?SHADE[S.qi]:k==='split'?SPLIT[S.qi]:k==='compare'?null:SETS[k][S.qi];
 if(k==='shade')return`Shade ${Q.p}% of ${Q.n}.`;if(k==='split')return`Find ${Q.p}% of ${Q.n}.`;if(k==='compare')return'Which is more? Tap it.';return`Build ${Q.p}% of ${Q.n}.`}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: percentages of amounts',1),b=bar(y+30,200,1);let at=0;[10,5].forEach(p=>{block(b,at,p,200);at+=p});
  write('15% of 200 = 20 + 10 = 30',A.W/2,b.y+b.h+30,A.narrow?16:18,ink(),'center',800);return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won),won);A.fx.draw(g)}
/* ---------- pointer: tap parts, cards and answers; drag blocks onto the bar ---------- */
function down(p){const z=[...zones].reverse().find(r=>hit(p,r)&&!r.bar);if(!z)return false;
 if(z.tile!=null){drag={p:z.tile,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.part!=null)shadeTap(z.part);else if(z.opt!=null)pick(z.opt);else if(z.side!=null)choose(z.side);return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;A.redraw();const b=zones.find(r=>r.bar);
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12||hit(p,b))add(d.p);else say('Drop the block on the bar.',true)}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='shade'&&SHADE[S.qi]){const free=[...Array(10).keys()].find(i=>!S.on[i]);if(free!=null)b('Shade a part',()=>shadeTap(free));const last=[...Array(10).keys()].reverse().find(i=>S.on[i]);if(last!=null)b('Clear a part',()=>shadeTap(last))}
 if(k==='split'&&SPLIT[S.qi])SPLIT[S.qi].opts.forEach(([v])=>b(`It is ${fmt(v)}`,()=>pick(v)));
 const Q=(SETS[k]||[])[S.qi];if(Q){PAL[k].forEach(p=>b(`Add ${p}% (${fmt(Q.n*p/100)})`,()=>add(p)));if(S.blocks.length)b('Clear',wipe)}
 if(k==='compare'&&PAIRS[S.qi]){const P=PAIRS[S.qi];b(P.a,()=>choose(0));b(P.b,()=>choose(1))}}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%all.length,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,Q){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const msg=ok?`Yes: ${Q.a}. ${Q.w}.`:coach(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function reset(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{qi:0,on:[],blocks:[],log:[],msg:null,bad:false,test:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'10% is one part in ten',p:INTRO[0],predict:{q:'What is 10% of 360?',opts:['10, because it says 10%','36, because 360 \u00f7 10 = 36'],ans:1},task:'Shade 10%, 30% and 70%',
 show:()=>demo(0,[0,0,1,2,0,1,2,3,4,5,6].map(i=>()=>shadeTap(i)),380),go:()=>open(0)},
{h:'Half of 10%, a tenth of 10%',p:INTRO[1],predict:{q:'How do you find 5% of 360?',opts:['360 \u00f7 5 = 72','Half of 10%: 36 \u00f7 2 = 18'],ans:1},task:'Find all three blocks',
 show:()=>demo(1,[()=>pick(72),()=>pick(18),()=>pick(3.6),()=>pick(4)],700),go:()=>open(1)},
{h:'Build it from blocks',p:INTRO[2],predict:{q:'Is 15% of 360 the same as 360 \u2212 15?',opts:['Yes: 345','No: 10% + 5% = 36 + 18 = 54'],ans:1},task:'Build all three per cents',
 show:()=>demo(2,[10,5,10,10,10,5,10,1,1].map(p=>()=>add(p)),450),go:()=>open(2)},
{h:'Halves and quarters',p:INTRO[3],task:'Build 75% of 60 and 90% of 80',show:()=>demo(3,[50,25,50,25,10,5].map(p=>()=>add(p)),600),go:()=>open(3)},
{h:'Which is more?',p:INTRO[4],predict:{q:'Which is more: 20% of 90 or 30% of 50?',opts:['30% of 50: it is the bigger per cent','20% of 90'],ans:1},task:'Pick the bigger one each time',
 show:()=>demo(4,[()=>choose(1),()=>choose(0),()=>choose(0),()=>choose(0)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.4,draw,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Percentages lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
