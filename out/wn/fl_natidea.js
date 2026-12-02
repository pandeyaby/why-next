/* Flagship – Ideas from nature: copying how plants and animals solve problems (Science, ages 6-7; NGSS 1-LS1-1).
   Five scenes and a challenge: zoom in on a burr and press it on fur, wool and glass (hooks need loops, so it is not
   glue); build a shoe strap from hook and loop strips; match five human problems to the plant or animal part that
   already solves them; pick the part to copy by its job, not its colour; row a toy boat with three paddles to test a
   webbed-foot copy. Not flagmimic (animals copying animals) or flagshapejob (sketching a shape for a job). Data: natidea_art.js. */
(()=>{const N=NIKIT,{SURF,STRIP,PAIRNOTE,NATURE,JOBS,COPY,OARS,ASKS,INTRO,ALT,DONE,INK,PALE,GOOD,WRONG,EDGE,SEL,FACE}=N;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the slip behind a wrong challenge answer */
function slipLine(tag){let m='Think about what job the part does.';
 if(tag==='glue')m='A burr is not sticky. Tiny hooks catch on loops, which is why it slides off smooth glass.';
 if(tag==='pair')m='Hooks need loops to catch. Two hook strips slip apart, and two loop strips just lie flat.';
 if(tag==='match')m='Pick the part that does the same job: a hard shell for bumps, webbed feet for water, thorns to keep animals out.';
 if(tag==='look')m='Copy the part that does the job, like its shape or hardness. Colour and looks do not do the job.';
 if(tag==='test')m='A copy might not work first time. Test it to find out, then make it better.';
 return m}
VIS.reg('flagnatidea',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,gen=0,drag=null,zones=[];const Z={};
const SCN=['burr','strap','match','part','row','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report an outcome: speech, canvas label, buttons, redraw, then test the step goal */
function note(msg,bad){Z.msg=msg;Z.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();Z.check()}
/* scene 1 */
function zoomIn(){if(Z.zoom)return note('You are already looking close up. See the hooks?',false);Z.zoom=true;A.sound.pop();note('Up close, the burr is covered in tiny hooks!',false)}
function pressOn(i){const s=SURF[i];if(Z.tried[i])return note(`You tried the ${s.name} already.`,false);Z.tried[i]=1;Z.last=i;s.loops?A.sound.pop():A.sound.miss();note(s.say,false)}
const burrDone=()=>Z.zoom&&SURF.every((_,i)=>Z.tried[i]);
/* scene 2 */
function flip(n){if(Z.held)return;Z.side[n]=Z.side[n]==='h'?'l':'h';Z.tested=null;A.sound.pop();note(`Strip ${n+1} now has ${STRIP[Z.side[n]]}.`,false)}
function pull(){const k=Z.side.slice().sort().join(''),key=k==='hl'?'hl':k;Z.tested=key;if(key==='hl'){Z.held=true;A.sound.pop();note(PAIRNOTE.hl,false)}else{Z.fails[key]=1;A.sound.miss();note(PAIRNOTE[key],true)}}
const strapDone=()=>Z.held&&Object.keys(Z.fails).length>0;
/* scene 3 */
function pickNature(key){const J=JOBS[Z.job];if(!J)return;
 if(key!==J.ans){Z.oops=key;A.sound.miss();return note(J.why[key]||'That part does a different job.',true)}
 Z.matched.push(key);Z.job++;Z.oops=null;A.sound.pop();note(`Yes: ${NATURE[key]}. ${Z.job<JOBS.length?'Next problem.':'All five matched!'}`,false)}
/* scene 4 */
function copyPart(o){const C=COPY[Z.cp];if(!C)return;
 if(o!==C.ok){Z.oops=o;A.sound.miss();return note(C.no[o],true)}
 Z.copied.push(C.opts[o]);Z.cp++;Z.oops=null;A.sound.pop();note(`Yes: copy ${C.opts[o]} to make ${C.make}.`,false)}
/* scene 5 */
function row(i){const O=OARS[i];Z.used[i]=1;Z.dist[i]=O.push*3;Z.last=i;A.sound.pop();
 const best=OARS.every((_,j)=>Z.used[j]);note(i===2?`One stroke with ${O.name} moved the boat ${O.push*3} steps. Wide and flat pushes lots of water.`:`One stroke with ${O.name} moved the boat ${O.push*3} step${O.push*3>1?'s':''}.${best?'':' Try another paddle.'}`,false)}
const rowDone=()=>OARS.every((_,j)=>Z.used[j]);
/* ---------- drawing ---------- */
function banner(t,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,rows=N.lines(g,t,A.W-40,`800 ${fs}${FACE}`),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');N.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?GOOD:EDGE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(Z.msg&&!won){const f=`700 ${fs-1}${FACE}`,r=N.lines(g,Z.msg,A.W-32,f).slice(0,3);g.font=f;g.fillStyle=Z.bad?(dk?'#fca5a5':WRONG):(dk?'#86efac':GOOD);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
function tile(r,state){const g=A.ctx,dk=A.col.dark;g.fillStyle={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',sel:dk?'#172554':'#dbeafe'}[state]||(dk?'#1e293b':'#ffffff');
 N.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:WRONG,good:GOOD,sel:SEL}[state]||EDGE;g.lineWidth=state?3:1.5;g.stroke()}
function say(t,x,y,w,size,weight,align){const g=A.ctx,fs=size||(A.narrow?15:17);g.font=`${weight||700} ${fs}${FACE}`;g.fillStyle=A.col.dark?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 const rows=N.lines(g,t,w-8,g.font).slice(0,3);rows.forEach((s,i)=>g.fillText(s,x,y+i*(fs+4)));return rows.length*(fs+4)}
const art=(k,x,y,s)=>N.draw(A.ctx,k,x,y,s,A.col.dark);
function cells(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
const SHOW={
 burr(y){const g=A.ctx,top=y+4,bh=A.narrow?170:Math.min(190,A.H-y-150),box={x:10,y:top,w:A.W-20,h:bh};tile(box,Z.zoom?'good':'');
  const half=box.w/2;art('burr',box.x+half/2,box.y+bh/2,Math.min(bh*.7,120));
  if(Z.zoom){const cx=box.x+half*1.5,cy=box.y+bh/2,r=Math.min(bh*.42,half*.4);g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=A.col.dark?'#0b1220':'#f0fdf4';g.fill();g.clip();
   for(let i=0;i<5;i++)N.hook(g,cx-r*.7+i*r*.35,cy-r*.15,r*.12,A.col.dark?'#bef264':'#3f6212');g.restore();g.strokeStyle=A.col.dark?PALE:INK;g.lineWidth=3;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();say('tiny hooks',cx,cy+r*.45,r*1.6,14,800)}
  else{const lr={x:box.x+half+10,y:box.y+10,w:half-20,h:bh-20};tile(lr,'sel');art('lens',lr.x+lr.w/2,lr.y+lr.h/2-10,Math.min(lr.h*.55,70));say('Look closely',lr.x+lr.w/2,lr.y+lr.h-30,lr.w,A.narrow?15:17,800);zones.push({...lr,tap:zoomIn})}
  const held=drag?{x:drag.x-30,y:drag.y-30,w:60,h:60}:null;
  cells(3,3,top+bh+12,A.H-12,A.narrow?190:170).forEach((r,i)=>{const t=Z.tried[i],S=SURF[i];tile(r,t?(S.loops?'good':'bad'):(held&&inside(drag,r)?'sel':''));art(S.k,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w*.6,r.h*.5));
   say(S.name,r.x+r.w/2,r.y+r.h-28,r.w,A.narrow?14:16,800);if(t&&S.loops)art('burr',r.x+r.w*.72,r.y+r.h*.3,Math.min(r.w,r.h)*.22);if(t&&!S.loops)art('burr',r.x+r.w*.8,r.y+r.h*.64,Math.min(r.w,r.h)*.16);zones.push({...r,slot:i,tap:()=>pressOn(i)})});
  if(held)art('burr',drag.x,drag.y,50);else zones.push({x:box.x,y:box.y,w:half,h:bh,lift:1})},
 strap(y){const g=A.ctx,top=y+4,h=A.H-top-12,shoe={x:10,y:top,w:A.W-20,h:h*.42};tile(shoe,Z.held?'good':Z.tested?'bad':'');art('shoe',shoe.x+shoe.w*.28,shoe.y+shoe.h/2,Math.min(shoe.h*.9,170));
  const sx=shoe.x+shoe.w*.55,sw=shoe.w*.4,gap=Z.held?2:Z.tested?22:10;[0,1].forEach(n=>{const r={x:sx,y:shoe.y+shoe.h/2-30+(n?gap/2+8:-gap/2-8)-(n?0:14),w:sw,h:28};const kind=Z.side[n];
   g.fillStyle=n?'#2563eb':'#ea580c';N.rr(g,r.x,r.y,r.w,r.h,8);g.fill();for(let i=0;i<7;i++){const xx=r.x+12+i*(r.w-24)/6;kind==='h'?N.hook(g,xx,n?r.y-8:r.y+r.h-4,6,'#ffffff'):N.loop(g,xx,n?r.y+2:r.y+r.h-2,6,'#ffffff')}});
  cells(3,3,shoe.y+shoe.h+10,A.H-12,A.narrow?110:120).forEach((r,i)=>{tile(r,i===2&&Z.held?'good':'');const lab=i<2?`Strip ${i+1}: ${STRIP[Z.side[i]]}`:'Pull to test';say(lab,r.x+r.w/2,r.y+12,r.w,A.narrow?15:18,800);
   if(i<2)say('tap to swap',r.x+r.w/2,r.y+r.h-26,r.w,13,600);zones.push({...r,tap:i<2?()=>flip(i):pull})})},
 match(y){const J=JOBS[Z.job],top=y+4;
  if(!J){cells(5,A.narrow?3:5,top,A.H-12,130).forEach((r,i)=>{tile(r,'good');art(JOBS[i].ans,r.x+r.w/2,r.y+r.h*.4,Math.min(r.w,r.h)*.5);say(NATURE[JOBS[i].ans],r.x+r.w/2,r.y+r.h-34,r.w,13,700)});return}
  const pr={x:10,y:top,w:A.W-20,h:A.narrow?120:110};tile(pr,'sel');art(J.pic,pr.x+56,pr.y+pr.h/2,Math.min(pr.h*.75,90));say(J.q,pr.x+110,pr.y+pr.h/2-22,pr.w-120,A.narrow?17:20,800,'left');
  say(`Problem ${Z.job+1} of ${JOBS.length}`,pr.x+pr.w-60,pr.y+8,110,12,600);
  cells(3,3,pr.y+pr.h+12,A.H-12,A.narrow?170:180).forEach((r,i)=>{const k=J.opts[i];tile(r,Z.oops===k?'bad':'');art(k,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w*.6,r.h*.5));say(NATURE[k],r.x+r.w/2,r.y+r.h-36,r.w,A.narrow?14:16,800);zones.push({...r,tap:()=>pickNature(k)})})},
 part(y){const C=COPY[Z.cp],top=y+4;
  if(!C){cells(3,3,top,A.H-12,150).forEach((r,i)=>{tile(r,'good');art(COPY[i].from,r.x+r.w/2,r.y+r.h*.38,Math.min(r.w,r.h)*.45);say(COPY[i].make,r.x+r.w/2,r.y+r.h-34,r.w,14,800)});return}
  const pr={x:10,y:top,w:A.W-20,h:A.narrow?110:120};tile(pr,'sel');art(C.from,pr.x+60,pr.y+pr.h/2,Math.min(pr.h*.8,96));say(`To make ${C.make} like a ${C.from}, copy...`,pr.x+120,pr.y+pr.h/2-22,pr.w-130,A.narrow?17:20,800,'left');
  cells(3,A.narrow?1:3,pr.y+pr.h+12,A.H-12,A.narrow?64:150).forEach((r,o)=>{tile(r,Z.oops===o?'bad':'');say(cap(C.opts[o]),r.x+r.w/2,r.y+r.h/2-11,r.w,A.narrow?17:19,800);zones.push({...r,tap:()=>copyPart(o)})})},
 row(y){const g=A.ctx,dk=A.col.dark,top=y+4,ph=A.narrow?(A.H-top)*.5:(A.H-top)*.55,pond={x:10,y:top,w:A.W-20,h:ph};g.fillStyle=dk?'#0c4a6e':'#bae6fd';N.rr(g,pond.x,pond.y,pond.w,pond.h,16);g.fill();
  const lane=pond.h/3;OARS.forEach((O,i)=>{const ly=pond.y+lane*i+lane/2+8,start=pond.x+40,end=pond.x+pond.w-40,step=(end-start)/12,bx=start+(Z.dist[i]||0)*step;
   g.strokeStyle=dk?'#7dd3fc':'#0369a1';g.setLineDash([4,6]);g.lineWidth=1.5;g.beginPath();g.moveTo(start,ly+lane*.32);g.lineTo(end,ly+lane*.32);g.stroke();g.setLineDash([]);
   g.fillStyle='#b45309';g.beginPath();g.moveTo(bx-22,ly-4);g.lineTo(bx+22,ly-4);g.lineTo(bx+14,ly+10);g.lineTo(bx-14,ly+10);g.closePath();g.fill();
   say(`${OARS[i].k==='webpaddle'?'webbed paddle':OARS[i].name.replace('a ','')}${Z.used[i]?': '+Z.dist[i]+' steps':''}`,pond.x+12,pond.y+lane*i+6,pond.w-24,13,800,'left')});
  cells(3,3,pond.y+pond.h+10,A.H-12,A.narrow?140:150).forEach((r,i)=>{const O=OARS[i];tile(r,Z.used[i]?(i===2?'good':'sel'):'');art(O.k,r.x+r.w/2,r.y+r.h*.38,Math.min(r.w*.55,r.h*.5));say(O.k==='webpaddle'?'webbed paddle':O.name.replace('a ',''),r.x+r.w/2,r.y+r.h-(O.k==='webpaddle'&&A.narrow?44:30),r.w,A.narrow?14:16,800);zones.push({...r,tap:()=>row(i)})})}};
const GOALS={burr:burrDone,strap:strapDone,match:()=>Z.job>=JOBS.length,part:()=>Z.cp>=COPY.length,row:rowDone};
const NEXT={burr:'Look closely, then press the burr on each thing.',strap:'Find a pair that holds. Try one that slips too.',match:'Which part of nature solves this problem?',part:'Which part does the job?',row:'Row with each paddle.'};
function paint(){const g=A.ctx,dk=A.col.dark,k=SCN[A.step];zones=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: copy nature',1),ks=['burr','shell','webfoot','thorn','ears','roots'];cells(6,A.narrow?2:6,y+8,A.H-12,A.narrow?150:130).forEach((r,i)=>{tile(r,'');art(ks[i],r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.5);say(ks[i]==='burr'?'burr':NATURE[ks[i]],r.x+r.w/2,r.y+r.h-28,r.w,A.narrow?14:13,700)});return}
 const ok=GOALS[k]();SHOW[k](banner(ok?DONE[A.step]:NEXT[k],ok));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r)&&(r.tap||r.lift));if(!z)return false;
 if(z.lift){drag={x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d0=drag;drag=null;A.redraw();if(Math.hypot(p.x-d0.sx,p.y-d0.sy)<=12)return;const s=zones.find(r=>r.slot!=null&&inside(p,r));if(s)pressOn(s.slot)}
/* ---------- buttons for every action ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const k=SCN[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='burr'){if(!Z.zoom)b('Look closely at the burr',zoomIn);SURF.forEach((S,i)=>{if(!Z.tried[i])b(`Press the burr on the ${S.name}`,()=>pressOn(i))})}
 if(k==='strap'){[0,1].forEach(n=>b(`Strip ${n+1}: swap to ${STRIP[Z.side[n]==='h'?'l':'h']}`,()=>flip(n)));b('Pull to test the strap',pull)}
 if(k==='match'&&JOBS[Z.job])JOBS[Z.job].opts.forEach(key=>b(`Use the ${NATURE[key]}`,()=>pickNature(key)));
 if(k==='part'&&COPY[Z.cp])COPY[Z.cp].opts.forEach((t,o)=>b(`Copy ${t}`,()=>copyPart(o)));
 if(k==='row')OARS.forEach((O,i)=>b(`Row with ${O.name}`,()=>row(i)))}
/* ---------- challenge ---------- */
function ask(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(round+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>answer(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const m=right?`Yes: ${a}.`:slipLine(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in Z)delete Z[k];Object.assign(Z,{zoom:false,tried:{},last:null,side:['h','h'],held:false,tested:null,fails:{},job:0,matched:[],cp:0,copied:[],used:{},dist:{},oops:null,msg:null,bad:false,check:()=>{}})}
function enter(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCN[i];
 Z.check=()=>{if(A.step===i&&!A.isDone&&GOALS[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Look closely',p:INTRO[0],predict:{q:'Why does a burr stick to a dog\u2019s fur?',opts:['It is sticky, like glue','It has tiny hooks'],ans:1},task:'Look closely, then press the burr on all three things',
 show:()=>demo(0,[zoomIn,()=>pressOn(0),()=>pressOn(1),()=>pressOn(2)],700),go:()=>enter(0)},
{h:'Hooks and loops',p:INTRO[1],predict:{q:'Two strips, both covered in hooks. Will they hold together?',opts:['Yes: more hooks hold better','No: hooks need loops to catch'],ans:1},task:'Make a strap that holds, and test one that slips',
 show:()=>demo(1,[pull,()=>flip(1),pull],800),go:()=>enter(1)},
{h:'Nature solved it first',p:INTRO[2],task:'Match all five problems',
 show:()=>demo(2,[()=>pickNature('webfoot'),()=>pickNature('shell'),()=>pickNature('webfoot'),()=>pickNature('thorn'),()=>pickNature('ears'),()=>pickNature('roots')],650),go:()=>enter(2)},
{h:'Copy the job',p:INTRO[3],predict:{q:'To make a helmet like a turtle, what must you copy?',opts:['Its green colour, so it looks like a turtle','Its hard, curved shell'],ans:1},task:'Pick the part to copy three times',
 show:()=>demo(3,[()=>copyPart(0),()=>copyPart(1),()=>copyPart(2),()=>copyPart(0)],700),go:()=>enter(3)},
{h:'Test the copy',p:INTRO[4],task:'Row the boat with all three paddles',show:()=>demo(4,[()=>row(0),()=>row(1),()=>row(2)],700),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>Z.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.5,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Nature lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
