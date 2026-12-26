/* Flagship – Function machines: one step and two steps, forwards and backwards (Maths, Algebra, ages 9-11).
   Scenes: feed numbers into a x3 machine; run 4 through x2 then +1, swap the steps and run it again; work backwards
   from an output by dropping inverse tiles into the undo slots, last step first, then check forwards; probe a secret
   machine and test rule cards against every pair; build two different machines that both turn 3 into 11.
   Data and sources: fnmach_art.js (DfE 2013 Year 6 algebra; White Rose Maths Year 6 function machines). */
(()=>{const {PAL,FACE,name,run,inv,ONE,ORDER,BACK,BACKTILES,HIDDEN,PROBE,RULES,BUILD,HEAD,TELL,WON,QS,slipFor}=FMKIT;
VIS.reg('flagfnmach',c=>{c.fig.classList.add('young');
let A,ctl,chal,qi=-1,gen=0,hold=null,zones=[];const M={};
const PARTS=['meet','order','back','rule','build','quiz'];
const tint=k=>PAL[k][A.col.dark?1:0],hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const through=(steps,v)=>steps.reduce((x,o)=>run(o,x),v),chain=(steps,v)=>steps.reduce((a,o)=>a.concat(run(o,a[a.length-1])),[v]);
/* report the result (good news or the named slip), describe the canvas, refresh buttons, then test the task */
function tell(t,slip){M.msg=t;M.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);pads();A.redraw();M.check()}
/* ---------- scene 1: one step ---------- */
function feed(v){M.last=[v,run(ONE.op,v)];M.fed[v]=1;tell(`${v} goes in, ${name(ONE.op)} is done: ${v} \u00D7 ${ONE.op[1]} = ${M.last[1]}. Output ${M.last[1]}.`)}
/* ---------- scene 2: order matters ---------- */
function runOrder(){const st=M.swapped?[ORDER.steps[1],ORDER.steps[0]]:ORDER.steps,vals=chain(st,ORDER.input);M.trail=vals;M.ran[M.swapped?1:0]=vals[2];
 let m=`4 ${name(st[0])} = ${vals[1]}, then ${vals[1]} ${name(st[1])} = ${vals[2]}. Output ${vals[2]}.`;
 if(M.ran[0]!=null&&M.ran[1]!=null)m+=` Same steps, swapped: ${M.ran[0]} and ${M.ran[1]}. The order changed the output.`;else m+=M.swapped?' Now swap back and compare.':' Now swap the two steps and run 4 again.';tell(m)}
function swap(){M.swapped=!M.swapped;M.trail=null;tell(M.swapped?'Swapped: now +1 comes first, then \u00D72. Run 4 again.':'Back to \u00D72 first, then +1.')}
/* ---------- scene 3: work backwards ---------- */
function undoTile(t,slot){const R=BACK[M.round];if(!R)return;if(slot==null)slot=M.slots.findIndex(s=>s==null);if(slot<0||M.slots[slot]!=null)return;
 const want=inv(R.steps[R.steps.length-1-slot]),tile=BACKTILES[t];
 if(tile[0]===want[0]&&tile[1]===want[1]){M.slots[slot]=t;M.bad=null;
  if(M.slots.every(s=>s!=null)){const back=R.steps.slice().reverse().map(inv),vals=chain(back,R.out),fw=chain(R.steps,vals[2]);M.trail=vals;
   const m=`Back: ${R.out} ${name(back[0])} = ${vals[1]}, then ${vals[1]} ${name(back[1])} = ${vals[2]}. Check forwards: ${vals[2]} ${name(R.steps[0])} = ${fw[1]}, ${fw[1]} ${name(R.steps[1])} = ${fw[2]}. \u2713`;
   M.solved++;return tell(m)}return tell(`Yes: ${name(tile)} undoes ${name(R.steps[R.steps.length-1-slot])}. Now the next slot.`)}
 M.bad=t;const last=R.steps[R.steps.length-1-slot];let m=`${name(tile)} does not undo ${name(last)}.`;
 if(tile[0]===last[0]&&tile[1]===last[1])m=`${name(tile)} does ${name(last)} again. To undo it, use the inverse, ${name(inv(last))}.`;
 const undoes=R.steps.find(o=>{const u=inv(o);return u[0]===tile[0]&&u[1]===tile[1]});
 if(undoes&&undoes!==last)m=slot===0?`${name(tile)} undoes ${name(undoes)}, but that step happened first. Undo the last step first: ${name(last)}.`:`${name(tile)} undoes ${name(undoes)}, and that is already undone. Now undo ${name(last)}.`;
 tell(m,true)}
function nextRound(){if(M.round<BACK.length-1&&M.slots.every(s=>s!=null)){M.round++;M.slots=[null,null];M.trail=null;M.bad=null;tell('A new machine. Undo the last step first.')}}
/* ---------- scene 4: find the rule ---------- */
function probe(v){if(M.seen.some(p=>p[0]===v))return;M.seen.push([v,through(HIDDEN,v)]);M.tried={};tell(`${v} goes in and ${through(HIDDEN,v)} comes out.`)}
function testRule(i){const R=RULES[i];if(!M.seen.length)return tell('Test an input first, so you have a pair to check.',true);
 const miss=M.seen.find(p=>through(R.steps,p[0])!==p[1]);M.tried[i]=miss?'no':'fits';
 if(miss)return tell(`${R.t} fails: it turns ${miss[0]} into ${through(R.steps,miss[0])}, not ${miss[1]}.`,true);
 if(!R.ok||M.seen.length<3){const m=`${R.t} fits ${M.seen.length===1?'that pair':'these pairs'} so far. Other rules might too. Test more inputs before you trust it.`;return tell(m,true)}
 M.found=1;tell(`${R.t} fits all ${M.seen.length} pairs. Every other card fails at least one.`)}
/* ---------- scene 5: build two machines ---------- */
function useTile(t){if(M.made.length>=2)return;const k=M.build.findIndex(s=>s==null);if(k<0)return;M.build[k]=t;
 if(k===0)return tell(`First step: ${name(BUILD.tiles[t])}. Now pick the second step.`);
 const st=M.build.map(j=>BUILD.tiles[j]),vals=chain(st,BUILD.input),key=st.map(name).join(' ');
 if(vals[2]===BUILD.target){if(M.made.includes(key)){M.build=[null,null];return tell(`You already found ${key}. Find a different machine.`,true)}M.made.push(key);M.build=[null,null];
  return tell(`3 ${name(st[0])} = ${vals[1]}, ${vals[1]} ${name(st[1])} = 11. \u2713 `+(M.made.length<2?'Now find a different machine.':'Two different rules, one pair.'))}
 let m=`3 ${name(st[0])} = ${vals[1]}, ${vals[1]} ${name(st[1])} = ${vals[2]}, not 11.`;const sw=chain([st[1],st[0]],BUILD.input);
 if(sw[2]===BUILD.target)m+=' Swap the order and it works.';else m+=' Try another pair of steps.';M.build=[null,null];tell(m,true)}
/* ---------- drawing ---------- */
function shape(x,y,w,h,r,fill,line,lw){const k=A.ctx;k.beginPath();k.roundRect?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);if(fill){k.fillStyle=fill;k.fill()}if(line){k.strokeStyle=line;k.lineWidth=lw||2;k.stroke()}}
function word(t,x,y,px,col,al,wt){const k=A.ctx;k.font=`${wt||600} ${px}${FACE}`;k.fillStyle=col||tint('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function fold(t,w,px,wt){const k=A.ctx;k.font=`${wt||600} ${px}${FACE}`;const out=[];let line='';for(const s of t.split(' ')){const nx=line?line+' '+s:s;if(line&&k.measureText(nx).width>w){out.push(line);line=s}else line=nx}if(line)out.push(line);return out}
function top(t,won){const px=A.narrow?16:18,rows=fold(t,A.W-40,px,700),h=rows.length*(px+7)+16;shape(10,8,A.W-20,h,14,won?tint('goodbg'):tint('card'),won?tint('good'):tint('line'),won?3:1.5);
 rows.forEach((s,i)=>word(s,22,16+i*(px+7)+px/2,px,null,'left',700));let y=h+14;
 if(M.msg&&!won){fold(M.msg,A.W-36,px-1).slice(0,4).forEach((s,i,a)=>{word(s,18,y+i*(px+4)+px/2,px-1,M.slip?tint('bad'):tint('good'),'left',600);if(i===a.length-1)y+=a.length*(px+4)+8})}return y}
function ball(x,y,v,col,lncol,r){const k=A.ctx;k.beginPath();k.arc(x,y,r||24,0,7);k.fillStyle=col||tint('ball');k.fill();k.strokeStyle=lncol||tint('ballln');k.lineWidth=3;k.stroke();word(String(v),x,y,(r||24)*.8,tint('ink'),'center',800)}
function arrow(x,y0,y1){const k=A.ctx;k.strokeStyle=tint('soft');k.lineWidth=3;k.beginPath();k.moveTo(x,y0);k.lineTo(x,y1-6);k.stroke();k.beginPath();k.moveTo(x-7,y1-10);k.lineTo(x,y1);k.lineTo(x+7,y1-10);k.stroke()}
/* a vertical machine: input circle, step boxes, output circle; labels per step; returns positions */
function machine(y,labels,inV,outV,opts={}){const cx=opts.x||A.W/2,bw=opts.w||Math.min(170,A.W*.46),bh=48,gap=22,pos={steps:[]};let yy=y+26;
 pos.inp={x:cx-30,y:yy-26,w:60,h:52};if(inV!=null)ball(cx,yy,inV);else{A.ctx.setLineDash([6,5]);ball(cx,yy,'?',tint('card'),opts.hot?tint('aim'):tint('soft'));A.ctx.setLineDash([])}word(opts.inLabel||'input',cx+40,yy,13,tint('soft'),'left',700);
 yy+=26;shape(cx-bw/2-10,yy+gap/2-4,bw+20,labels.length*(bh+gap)-gap/2+8,18,tint('body'),tint('bodyln'),2.5);
 labels.forEach((l,i)=>{const by=yy+gap/2+4+i*(bh+gap),b={x:cx-bw/2,y:by,w:bw,h:bh};arrow(cx,by-gap+4,by);shape(b.x,b.y,b.w,b.h,12,l.fill||tint('card'),l.line||tint('bodyln'),l.lw||2);word(l.t,cx,by+bh/2,l.px||22,l.col||tint('ink'),'center',800);pos.steps.push(b)});
 yy+=labels.length*(bh+gap)+gap/2;arrow(cx,yy-gap/2,yy+10);const oy=yy+36;pos.out={x:cx-30,y:oy-26,w:60,h:52};
 if(outV!=null)ball(cx,oy,outV,tint('out'),tint('outln'));else{A.ctx.setLineDash([6,5]);ball(cx,oy,'?',tint('card'),tint('soft'));A.ctx.setLineDash([])}word(opts.outLabel||'output',cx+40,oy,13,tint('soft'),'left',700);pos.bottom=oy+30;return pos}
/* a row of tappable chips at the bottom; returns their boxes */
function chips(list,y,w,h,look){const per=Math.max(1,Math.floor((A.W-16)/(w+10))),rows=Math.ceil(list.length/per),out=[];
 list.forEach((t,i)=>{const r=Math.floor(i/per),n=Math.min(per,list.length-r*per),x0=(A.W-(n*w+(n-1)*10))/2,b={x:x0+(i-r*per)*(w+10),y:y+r*(h+10),w,h,i},s=look(i);
  if(s.hide)return;shape(b.x,b.y,b.w,b.h,14,s.fill||tint('card'),s.line||tint('line'),s.lw||2);word(t,b.x+w/2,b.y+h/2,s.px||20,s.col||tint('ink'),'center',800);out.push(b)});return{out,h:rows*(h+10)}}
const DRAW={
 meet(y){const P=machine(y,[{t:name(ONE.op)}],M.last?M.last[0]:null,M.last?M.last[1]:null,{hot:1});M.drop=P.inp;
  const ty=Math.min(A.H-66,P.bottom+16),C=chips(ONE.ins.map(String),ty,64,52,i=>(hold&&hold.i===i)?{hide:1}:M.fed[ONE.ins[i]]?{line:tint('good'),lw:3}:{});
  C.out.forEach(b=>zones.push({...b,grab:'num',tap:()=>feed(ONE.ins[b.i])}));if(hold)ball(hold.x,hold.y,ONE.ins[hold.i])},
 order(y){const st=M.swapped?[ORDER.steps[1],ORDER.steps[0]]:ORDER.steps,t=M.trail;
  const P=machine(y,st.map((o,i)=>({t:name(o)+(t?`   \u2192 ${t[i+1]}`:''),px:20})),hold?null:ORDER.input,t?t[2]:null,{hot:1});M.drop=P.inp;if(!hold&&!t)zones.push({...P.inp,grab:'num',i:0,tap:runOrder});
  if(hold)ball(hold.x,hold.y,ORDER.input);const bw=200,bx={x:A.W/2-bw/2,y:Math.min(A.H-60,P.bottom+34),w:bw,h:50};shape(bx.x,bx.y,bw,50,16,tint('card'),tint('aim'),3);word('\u21C5 Swap the steps',A.W/2,bx.y+25,17,tint('aim'),'center',800);zones.push({...bx,tap:swap});
  const r0=M.ran[0],r1=M.ran[1];if(r0!=null||r1!=null)word(`\u00D72 then +1: ${r0==null?'?':r0}     +1 then \u00D72: ${r1==null?'?':r1}`,A.W/2,bx.y-16,14,tint('soft'),'center',700)},
 back(y){const R=BACK[Math.min(M.round,BACK.length-1)],done=M.slots.every(s=>s!=null),t=M.trail;
  word(`Forwards: ?  ${R.steps.map(name).join('  then  ')}  \u2192  ${R.out}`,A.W/2,y+8,A.narrow?15:17,tint('ink'),'center',700);
  const P=machine(y+20,M.slots.map((s,i)=>s==null?{t:`undo step ${R.steps.length-i}`,px:15,col:tint('soft'),line:hold&&hold.kind==='tile'?tint('aim'):tint('line')}:{t:name(BACKTILES[s])+(t?`   \u2192 ${t[i+1]}`:''),px:20,fill:tint('goodbg'),line:tint('good')}),R.out,done&&t?t[2]:null,{inLabel:'output',outLabel:'input'});M.slotBox=P.steps;
  P.steps.forEach((b,i)=>{if(M.slots[i]==null)zones.push({...b,tap:()=>{if(M.pick!=null)undoTile(M.pick,i)}})});
  if(done&&M.round<BACK.length-1){const bx={x:A.W/2-110,y:Math.min(A.H-60,P.bottom+12),w:220,h:50};shape(bx.x,bx.y,bx.w,50,16,tint('card'),tint('good'),3);word('Next machine \u2192',A.W/2,bx.y+25,17,tint('good'),'center',800);zones.push({...bx,tap:nextRound});return}
  if(done)return;const C=chips(BACKTILES.map(name),Math.min(A.H-124,P.bottom+12),62,50,i=>hold&&hold.i===i?{hide:1}:M.bad===i?{fill:tint('badbg'),line:tint('bad'),lw:3}:M.pick===i?{line:tint('aim'),lw:4}:{});
  C.out.forEach(b=>zones.push({...b,grab:'tile',tap:()=>undoTile(b.i)}));if(hold){shape(hold.x-31,hold.y-25,62,50,14,tint('card'),tint('aim'),4);word(name(BACKTILES[hold.i]),hold.x,hold.y,20)}},
 rule(y){const P=machine(y,[{t:'secret rule',px:18,col:tint('bodyln')}],M.seen.length?M.seen[M.seen.length-1][0]:null,M.seen.length?M.seen[M.seen.length-1][1]:null,{x:A.W*.3,w:Math.min(140,A.W*.4)});
  const tx=A.W*.6;word('in \u2192 out',tx+40,y+14,14,tint('soft'),'center',700);M.seen.forEach((p,i)=>word(`${p[0]} \u2192 ${p[1]}`,tx+40,y+40+i*26,18,tint('ink'),'center',700));
  const ins=chips(PROBE.map(String),P.bottom+6,52,48,i=>M.seen.some(p=>p[0]===PROBE[i])?{line:tint('good'),lw:3,col:tint('soft')}:{});ins.out.forEach(b=>zones.push({...b,tap:()=>probe(PROBE[b.i])}));
  const cw=Math.min(190,(A.W-34)/2),C=chips(RULES.map(r=>r.t),Math.min(A.H-124,P.bottom+ins.h+12),cw,52,i=>M.tried[i]==='no'?{fill:tint('badbg'),line:tint('bad'),lw:3,px:17}:M.found&&RULES[i].ok?{fill:tint('goodbg'),line:tint('good'),lw:4,px:17}:{px:17});
  C.out.forEach(b=>zones.push({...b,tap:()=>testRule(b.i)}))},
 build(y){const st=M.build.map(j=>j==null?null:BUILD.tiles[j]),vals=st.every(Boolean)?chain(st,BUILD.input):null;
  const P=machine(y,st.map((o,i)=>o?{t:name(o),px:22,fill:tint('goodbg'),line:tint('good')}:{t:`step ${i+1}`,px:15,col:tint('soft')}),BUILD.input,vals?vals[2]:null,{outLabel:'want 11'});
  word(`found: ${M.made.length ? M.made.join(',  ') : 'none yet'}`,A.W/2,P.bottom+6,14,tint('soft'),'center',700);
  if(M.made.length>=2)return;const C=chips(BUILD.tiles.map(name),Math.min(A.H-124,P.bottom+20),62,50,i=>M.build.includes(i)?{line:tint('aim'),lw:4}:{});C.out.forEach(b=>zones.push({...b,tap:()=>useTile(b.i)}))}};
const OK={meet:()=>true,order:()=>M.ran[0]!=null&&M.ran[1]!=null,back:()=>M.solved>=BACK.length,rule:()=>!!M.found,build:()=>M.made.length>=2};
function render(){const k=A.ctx,s=PARTS[A.step];zones=[];k.fillStyle=tint('sky');k.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=top('Challenge: function machines',1);word('in \u2192 \u00D72 \u2192 +1 \u2192 out',A.W/2,(y+A.H)/2,A.narrow?24:30,tint('bodyln'),'center',800);return}
 const won=s!=='meet'&&OK[s]();DRAW[s](top(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(k)}
/* ---------- pointer: drag a number into the machine, a tile into a slot, or tap ---------- */
function press(p){const z=[...zones].reverse().find(q=>hit(p,q));if(!z)return false;if(z.grab){hold={kind:z.grab,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y,tap:z.tap};A.redraw();return true}z.tap();return false}
function slide(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function lift(){if(!hold)return;const h=hold,s=PARTS[A.step];hold=null;const still=Math.hypot(h.x-h.x0,h.y-h.y0)<8;
 if(still){if(s==='back'){M.pick=h.i;pads()}if(h.tap&&s!=='back')h.tap();return A.redraw()}
 const into=b=>b&&hit(h,{x:b.x-20,y:b.y-20,w:b.w+40,h:b.h+40});
 if((s==='meet'||s==='order')&&into(M.drop))return h.tap();
 if(s==='back'){const i=(M.slotBox||[]).findIndex(b=>hit(h,b));if(i>=0)return undoTile(h.i,i)}A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function pads(){if(!ctl)return;ctl.innerHTML='';const s=PARTS[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s==='meet')ONE.ins.forEach(v=>add(`Put ${v} in`,()=>feed(v)));
 if(s==='order'){add(`Run 4 through ${(M.swapped?[ORDER.steps[1],ORDER.steps[0]]:ORDER.steps).map(name).join(' then ')}`,runOrder);add('Swap the steps',swap)}
 if(s==='back'&&M.round<BACK.length){if(M.slots.every(x=>x!=null)){if(M.round<BACK.length-1)add('Next machine',nextRound)}else BACKTILES.forEach((t,i)=>add(`Undo with ${name(t)}`,()=>undoTile(i)))}
 if(s==='rule'){PROBE.forEach(v=>{if(!M.seen.some(p=>p[0]===v))add(`Put ${v} in`,()=>probe(v))});RULES.forEach((r,i)=>add(`Test rule ${r.t}`,()=>testRule(i)))}
 if(s==='build'&&M.made.length<2)BUILD.tiles.forEach((t,i)=>add(`Step: ${name(t)}`,()=>useTile(i)))}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=QS[qi%QS.length],all=[[Q.a,'ok'],...Q.o],sh=qi%3,list=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function wipe(){gen++;hold=null;for(const k in M)delete M[k];Object.assign(M,{last:null,fed:{},swapped:false,trail:null,ran:[null,null],round:0,slots:[null,null],bad:null,pick:null,solved:0,seen:[],tried:{},found:0,build:[null,null],made:[],msg:null,slip:false,check:()=>{}})}
function open(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=PARTS[i];
 M.check=()=>{if(A.step===i&&!A.isDone&&OK[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pads();A.redraw()}
function demo(i,moves,ms){STEPS[i].go();const g0=gen;moves.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Meet a function machine',p:'A function machine does the same thing to every number you put in. The number you put in is the input. What comes out is the output.',go:()=>open(0)},
{h:'Two steps, in order',p:'This machine has two steps. It always does the top step first. What happens if you swap them?',predict:{q:'4 goes into \u00D72 then +1. Swap the steps to +1 then \u00D72. What happens to the output?',opts:['It stays the same: same steps','It changes'],ans:1},
 task:'Run 4 through the machine, swap the steps, and run 4 again',show:()=>demo(1,[runOrder,swap,runOrder],900),go:()=>open(1)},
{h:'Working backwards',p:'You know the output but not the input. Send the output back up through the machine, undoing each step with its inverse.',predict:{q:'Output 15 came from \u00D72 then +1. Which step do you undo first?',opts:['\u00D72, because it came first','+1, because it came last'],ans:1},
 task:'Find the input for both machines',show:()=>demo(2,[()=>undoTile(1),()=>undoTile(0),()=>undoTile(1),nextRound,()=>undoTile(7),()=>undoTile(5),()=>undoTile(4)],620),go:()=>open(2)},
{h:'Find the secret rule',p:'Put numbers in and write down what comes out. A rule has to fit every pair, not just one.',predict:{q:'2 goes in and 5 comes out. Is the rule +3?',opts:['Yes: 2 + 3 = 5','Not sure: other rules give 5 too'],ans:1},
 task:'Find the rule that fits every pair',show:()=>demo(3,[()=>probe(2),()=>testRule(0),()=>probe(1),()=>probe(3),()=>testRule(2),()=>testRule(1)],720),go:()=>open(3)},
{h:'Build your own machine',p:'Make a two-step machine that turns 3 into 11. There is more than one way.',
 task:'Build two different machines that turn 3 into 11',show:()=>demo(4,[()=>useTile(4),()=>useTile(1),()=>useTile(1),()=>useTile(4),()=>useTile(0),()=>useTile(5)],620),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>M.check()});
FK.shell(c,{steps:STEPS,ratio:.78,tall:1.6,draw:()=>render(),onStep:X=>{chal.hidden=X.step!==5;ctl.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Function machine buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:lift});pads()}}).start()})})();
