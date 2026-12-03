/* Flagship – Speaking Formally and Giving Presentations (English, Speaking & Listening, ages 11-14; KS3 Spoken English).
   Five hands-on script scenes for one school-council talk: tap and fix non-Standard forms; sort lines into Standard
   formal, Standard informal and non-Standard (Standard is not the same as formal); drag signposts into a talk outline;
   cut the sentences that wander off the point to fit a word budget; and mark pauses where an idea ends. Not
   flagreg (formal and informal words), flagstdv (Standard English verbs) or flagdeck (multimedia presentations). Data and drawing: formtalk_art.js. */
(()=>{const K=FTKIT,{SCRIPT,BOXES,LINES,BOXWHY,OUTLINE,SIGNS,DRAFT,BUDGET,PAUSE,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F}=K;
/* every wrong challenge option has a tag; the reply names the slip */
function slipFor(tag){let m='Think about grammar, the listener and where each idea ends.';
 if(tag==='accent')m='Accent is how words sound. Standard English is about grammar and words, so any accent can speak it.';
 if(tag==='chatty')m='Look again. The grammar is Standard, so it is Standard English; the words are chatty, so it is informal.';
 if(tag==='mid')m='A pause in the middle of a phrase splits the idea in half. Pause where an idea ends.';
 return K.SLIP[tag]||m}
VIS.reg('flagformtalk',c=>{
let A,bar,chal,qi=-1,gen=0,hold=null,zones={};const S={};
const MODE=['fix','grid','signs','trim','pause','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function note(text,bad){S.msg=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);paintButtons();A.redraw();S.check()}
/* ---- 1: fix non-Standard forms ---- */
function fix(k){const it=SCRIPT.find(x=>typeof x!=='string'&&x.k===k);if(S.fixed[k])return;
 if(it.ok){S.slip=k;A.sound.miss();return note(`"${it.t}" is already Standard English. Leave it.`,true)}
 S.fixed[k]=1;S.slip=null;A.sound.pop();const n=Object.keys(S.fixed).length;note(`${it.why} ${n<4?`${4-n} more to find.`:''}`,false)}
/* ---- 2: Standard formal, Standard informal or non-Standard ---- */
function file(i,b){if(S.box[i])return;S.pick=null;const L=LINES[i];
 if(L.b!==b){S.bad2=i;A.sound.miss();return note(`"${L.t}" ${BOXWHY[L.b]}`,true)}
 S.box[i]=b;S.bad2=-1;A.sound.pop();const left=LINES.length-Object.keys(S.box).length;note(`${BOXWHY[b]}${left?` ${left} left.`:''}`,false)}
/* ---- 3: signposts into the outline ---- */
function place(si,gk){const Sg=SIGNS[si];S.chosen=null;if(S.gap[gk]!=null)return;
 if(Sg.g!==gk){S.wrongSign=si;A.sound.miss();const part=OUTLINE.find(o=>o.k===gk).lab;return note(Sg.why||`"${Sg.t}" does not fit the ${part.toLowerCase()}. Which signpost tells the listener this part is starting?`,true)}
 S.gap[gk]=si;S.wrongSign=-1;A.sound.pop();const n=Object.keys(S.gap).length;note(`${OUTLINE.find(o=>o.k===gk).lab}: "${Sg.t}"${n<4?` (${n} of 4)`:''}`,false)}
/* ---- 4: cut what wanders off the point ---- */
const words=t=>t.split(' ').length;
const kept=()=>DRAFT.reduce((n,d,i)=>n+(S.cut[i]?0:words(d.t)),0);
function cut(i){const D=DRAFT[i];if(S.cut[i])return;
 if(!D.off){S.keepHit=i;A.sound.miss();return note(`Keep "${D.t}" It is part of your point.`,true)}
 S.cut[i]=1;S.keepHit=-1;A.sound.pop();const w=kept();note(`Cut. ${w} words now${w<=BUDGET?': inside your 40-word slot.':`, still over ${BUDGET}.`}`,false)}
/* ---- 5: mark pauses ---- */
const endsIdea=i=>/[.,]$/.test(PAUSE[i]);
function mark(i){if(S.paused[i]||i>=PAUSE.length-1)return;
 if(!endsIdea(i)){S.badGap=i;A.sound.miss();return note(`A pause between "${PAUSE[i]}" and "${PAUSE[i+1]}" splits a phrase in half. Pause where an idea ends.`,true)}
 S.paused[i]=1;S.badGap=-1;A.sound.pop();const n=Object.keys(S.paused).length;note(`Pause after "${PAUSE[i]}": the listener gets a moment to take that in.${n<2?' One more.':''}`,false)}
/* ---- drawing ---- */
function drawFix(y0){const g=A.ctx,dk=A.col.dark,pad=14,f=`600 ${A.narrow?16:19}${F}`,lh=A.narrow?40:46;
 g.fillStyle=dk?'#1e293b':'#fffbeb';K.rr(g,8,y0+4,A.W-16,A.H-y0-12,12);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.2;g.stroke();
 const items=[];SCRIPT.forEach(s=>{if(typeof s==='string')s.trim().split(' ').forEach(w=>items.push(w));else items.push({k:s.k,t:S.fixed[s.k]?s.fix:s.t,pad:12})});
 const laid=K.flow(g,items,8+pad,y0+16,A.W-16-2*pad,f,lh);zones.chunks=[];
 laid.forEach(b=>{const it=b.it;if(typeof it==='string'){g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='middle';g.fillText(it,b.x,b.y+lh/2);return}
  const r={k:it.k,x:b.x-2,y:b.y+5,w:b.w+4,h:lh-10};zones.chunks.push(r);const st=S.fixed[it.k]?'ok':S.slip===it.k?'no':'';
  g.fillStyle=st==='ok'?(dk?'#14532d':'#dcfce7'):st==='no'?(dk?'#450a0a':'#fee2e2'):(dk?'#1e3a8a':'#dbeafe');K.rr(g,r.x,r.y,r.w,r.h,8);g.fill();
  g.strokeStyle=st==='ok'?OK:st==='no'?NO:SEL;g.lineWidth=2;g.setLineDash(st?[]:[4,3]);g.stroke();g.setLineDash([]);
  g.font=`800 ${A.narrow?16:19}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';g.fillText(it.t,r.x+r.w/2,r.y+r.h/2)})}
function drawGrid(y0){const g=A.ctx,dk=A.col.dark,bw=(A.W-32)/3,bh=Math.max(70,(A.H-y0)*.2);zones.boxes=[];
 BOXES.forEach((B,i)=>{const r={k:B.k,x:8+i*(bw+8),y:y0+4,w:bw,h:bh},hot=hold&&hold.line!=null&&within(hold,r);zones.boxes.push(r);
  g.fillStyle=hot?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=hot?SEL:B.k==='ns'?'#c2410c':EDGE;g.lineWidth=hot?3:2.2;g.stroke();
  const rows=K.wrap(g,B.t,r.w-10,`800 ${A.narrow?13:16}${F}`);g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';rows.forEach((t,j)=>g.fillText(t,r.x+r.w/2,r.y+8+j*18));
  const n=Object.values(S.box).filter(v=>v===B.k).length;if(n){g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;g.fillText(`\u2713 ${n}`,r.x+r.w/2,r.y+r.h-22)}});
 const cw=A.W-16,ch=Math.min(48,(A.H-y0-bh-24)/6-6);let n=0;zones.lines=[];
 LINES.forEach((L,i)=>{if(S.box[i])return;const r={i,x:8,y:y0+bh+14+n*(ch+6),w:cw,h:ch};n++;zones.lines.push(r);if(hold&&hold.line===i)return;K.chip(g,A,r,L.t,S.bad2===i?'no':S.pick===i?'sel':'')});
 if(hold&&hold.line!=null)K.chip(g,A,{x:hold.x-cw/2,y:hold.y-ch/2,w:cw,h:ch},LINES[hold.line].t,'sel')}
function drawSigns(y0){const g=A.ctx,dk=A.col.dark,f=`600 ${A.narrow?13:15}${F}`,rowH=A.narrow?60:60;zones.gaps=[];
 OUTLINE.forEach((O,i)=>{const y=y0+6+i*(rowH+6);g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#93c5fd':SEL;g.textAlign='left';g.textBaseline='top';g.fillText(O.lab,12,y);
  const si=S.gap[O.k],label=si!=null?SIGNS[si].t:'drop a signpost here',gw=A.W-24,r={k:O.k,x:12,y:y+18,w:gw,h:26},hot=hold&&hold.sign!=null&&within(hold,r);zones.gaps.push(r);
  g.fillStyle=si!=null?(dk?'#14532d':'#dcfce7'):hot?(dk?'#1e3a8a':'#dbeafe'):(dk?'#0f172a':'#f1f5f9');K.rr(g,r.x,r.y,r.w,r.h,7);g.fill();g.strokeStyle=si!=null?OK:hot?SEL:EDGE;g.setLineDash(si!=null?[]:[5,4]);g.lineWidth=1.6;g.stroke();g.setLineDash([]);
  g.font=si!=null?`800 ${A.narrow?12:14}${F}`:`italic 600 ${A.narrow?12:13}${F}`;g.fillStyle=dk?LIGHT:(si!=null?INK:'#475569');g.textBaseline='middle';g.fillText(label,r.x+8,r.y+13);
  g.font=f;g.fillStyle=dk?'#cbd5e1':'#334155';g.textBaseline='top';K.wrap(g,'\u2026 '+O.rest,A.W-24,f).slice(0,1).forEach(t=>g.fillText(t,12,y+48))});
 const left=SIGNS.length-Object.keys(S.gap).length,top=y0+6+4*(rowH+6)+4,cw=(A.W-24)/2,ch=Math.min(52,(A.H-top-10)/Math.max(1,Math.ceil(left/2))-6);let n=0;zones.signs=[];
 SIGNS.forEach((Sg,i)=>{if(Object.values(S.gap).includes(i))return;const r={i,x:8+(n%2)*(cw+8),y:top+Math.floor(n/2)*(ch+6),w:cw,h:ch};n++;zones.signs.push(r);if(hold&&hold.sign===i)return;K.chip(g,A,r,Sg.t,S.wrongSign===i?'no':S.chosen===i?'sel':'')});
 if(hold&&hold.sign!=null)K.chip(g,A,{x:hold.x-cw/2,y:hold.y-ch/2,w:cw,h:ch},SIGNS[hold.sign].t,'sel')}
function drawTrim(y0){const g=A.ctx,dk=A.col.dark,w=kept(),full=DRAFT.reduce((n,d)=>n+words(d.t),0),bx=12,bw=A.W-24;
 g.fillStyle=dk?'#334155':'#e2e8f0';K.rr(g,bx,y0+6,bw,16,8);g.fill();g.fillStyle=w<=BUDGET?'#16a34a':'#dc2626';K.rr(g,bx,y0+6,Math.max(10,bw*w/full),16,8);g.fill();
 const lx=bx+bw*BUDGET/full;g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;g.beginPath();g.moveTo(lx,y0+2);g.lineTo(lx,y0+26);g.stroke();
 g.font=`700 ${A.narrow?12:14}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';g.fillText(`${w} words (slot: ${BUDGET})`,bx,y0+28);
 const top=y0+50,ch=Math.min(46,(A.H-top-8)/DRAFT.length-5);zones.sents=[];
 DRAFT.forEach((D,i)=>{const r={i,x:8,y:top+i*(ch+5),w:A.W-16,h:ch};zones.sents.push(r);if(S.cut[i]){g.fillStyle=dk?'#1f2937':'#f1f5f9';K.rr(g,r.x,r.y,r.w,r.h,10);g.fill();
  g.font=`600 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#94a3b8':'#475569';g.textAlign='center';g.textBaseline='middle';g.fillText('\u2702 cut',r.x+r.w/2,r.y+r.h/2);return}
  K.chip(g,A,r,D.t,S.keepHit===i?'no':'')})}
function drawPause(y0){const g=A.ctx,dk=A.col.dark,f=`700 ${A.narrow?15:21}${F}`,lh=A.narrow?42:56;
 g.fillStyle=dk?'#1e293b':'#ffffff';K.rr(g,8,y0+4,A.W-16,A.H-y0-12,12);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.2;g.stroke();
 const laid=K.flow(g,PAUSE.map(t=>({t,pad:14})),22,y0+16,A.W-44,f,lh);zones.slots=[];
 laid.forEach((b,i)=>{g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='middle';g.fillText(b.it.t,b.x,b.y+lh/2);if(i===laid.length-1)return;
  g.font=f;const sp=g.measureText(' ').width,sx=b.x+b.w-7+sp/2,r={i,x:sx-(12+sp)/2,y:b.y+6,w:12+sp,h:lh-12};zones.slots.push(r);
  if(S.paused[i]){g.strokeStyle=OK;g.lineWidth=3.5;[-3,3].forEach(o=>{g.beginPath();g.moveTo(sx+o,r.y+4);g.lineTo(sx+o,r.y+r.h-4);g.stroke()})}
  else{g.fillStyle=S.badGap===i?NO:(dk?'#475569':'#cbd5e1');g.beginPath();g.arc(sx,b.y+lh-8,3,0,7);g.fill()}
  if(S.cur===i){g.strokeStyle=dk?'#93c5fd':SEL;g.lineWidth=2;K.rr(g,r.x,r.y,r.w,r.h,6);g.stroke()}});
 g.font=`600 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.textAlign='left';g.textBaseline='bottom';g.fillText('|| = pause',20,A.H-16)}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];zones={};
 if(m==='quiz'){K.header(g,A,S,'Challenge: speaking formally',1);return}
 const nf=Object.keys(S.fixed).length,nb=Object.keys(S.box).length,ng=Object.keys(S.gap).length,nc=Object.keys(S.cut).length,np=Object.keys(S.paused).length;
 const top={fix:[nf===4?DONE[0]:`Fix the non-Standard forms (${nf} of 4).`,nf===4],grid:[nb===6?DONE[1]:`Sort the lines (${nb} of 6).`,nb===6],signs:[ng===4?DONE[2]:`Signpost the talk (${ng} of 4 gaps).`,ng===4],
  trim:[nc===3?DONE[3]:`Cut what wanders off the point (${nc} of 3).`,nc===3],pause:[np===2?DONE[4]:`Mark 2 pauses where an idea ends (${np} of 2).`,np===2]}[m];
 const y=K.header(g,A,S,top[0],top[1]);({fix:drawFix,grid:drawGrid,signs:drawSigns,trim:drawTrim,pause:drawPause})[m](y);A.fx.draw(g)}
/* ---- pointer: tap phrases, sentences and gaps; drag lines and signposts ---- */
function down(p){const m=MODE[A.step],hit=list=>(zones[list]||[]).find(r=>within(p,r));
 if(m==='fix'){const r=hit('chunks');if(r)fix(r.k);return false}
 if(m==='trim'){const r=hit('sents');if(r)cut(r.i);return false}
 if(m==='pause'){const r=hit('slots');if(r){S.cur=r.i;mark(r.i)}return false}
 if(m==='grid'){const r=hit('lines');if(r){hold={line:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=hit('boxes');if(b&&S.pick!=null)file(S.pick,b.k);return false}
 if(m==='signs'){const r=hit('signs');if(r){hold={sign:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const gp=hit('gaps');if(gp&&S.chosen!=null)place(S.chosen,gp.k);return false}
 return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<10;
 if(h.line!=null){const b=(zones.boxes||[]).find(r=>within(p,r));if(b)return file(h.line,b.k);if(tap){S.pick=h.line;return note(`Picked "${LINES[h.line].t}" Now tap a box.`,false)}return A.redraw()}
 const gp=(zones.gaps||[]).find(r=>within(p,r));if(gp)return place(h.sign,gp.k);if(tap){S.chosen=h.sign;return note(`Picked "${SIGNS[h.sign].t}" Now tap a gap.`,false)}A.redraw()}
/* ---- buttons for every action ---- */
function paintButtons(){if(!bar)return;bar.innerHTML='';const m=MODE[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='fix')SCRIPT.filter(s=>typeof s!=='string'&&!S.fixed[s.k]).forEach(s=>btn(`Fix "${s.t}"`,()=>fix(s.k)));
 if(m==='grid'){const i=LINES.findIndex((_,j)=>!S.box[j]);if(i>=0)BOXES.forEach(B=>btn(`"${LINES[i].t}": ${B.t}`,()=>file(i,B.k)))}
 if(m==='signs'){const o=OUTLINE.find(O=>S.gap[O.k]==null);if(o)SIGNS.forEach((Sg,i)=>{if(!Object.values(S.gap).includes(i))btn(`${o.lab}: "${Sg.t}"`,()=>place(i,o.k))})}
 if(m==='trim')DRAFT.forEach((D,i)=>{if(!S.cut[i])btn(`Cut: ${D.t}`,()=>cut(i))});
 if(m==='pause'){const n=PAUSE.length-1;btn('\u25C0 Gap',()=>{S.cur=(S.cur+n-1)%n;note(`Gap after "${PAUSE[S.cur]}"`,false)});btn('Gap \u25B6',()=>{S.cur=(S.cur+1)%n;note(`Gap after "${PAUSE[S.cur]}"`,false)});btn(`Pause after "${PAUSE[S.cur]}"`,()=>mark(S.cur))}}
/* ---- challenge ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],s=(qi+1)%3,order=opts.slice(s).concat(opts.slice(0,s));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},row,v).onclick=()=>verdict(t,Q.a)});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function verdict(t,a){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),yes=t==='ok';if(yes)A.win();else A.sound.miss();
 const say=yes?`Yes: ${a}`:slipFor(t);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(say)}
/* ---- steps ---- */
function wipe(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{fixed:{},slip:null,box:{},pick:null,bad2:-1,gap:{},chosen:null,wrongSign:-1,cut:{},keepHit:-1,paused:{},badGap:-1,cur:0,msg:null,bad:false,check:()=>{}})}
function enter(i,goal){wipe();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};paintButtons();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const STEPS=[
{h:'Standard English, any accent',p:TXT[0],predict:{q:'Can you speak Standard English with a strong regional accent?',opts:['No: you need a "posh" accent','Yes: it is grammar and words, not accent'],ans:1},task:'Fix the 4 non-Standard forms',show:()=>play(0,[0,1,2,4].map(k=>()=>fix(k)),700),go:()=>enter(0,()=>Object.keys(S.fixed).length===4)},
{h:'Standard is not the same as formal',p:TXT[1],predict:{q:'"Honestly, it was a total disaster." Is that Standard English?',opts:['No: it is too chatty to be Standard','Yes: Standard English, just informal'],ans:1},task:'Sort all 6 lines',show:()=>play(1,LINES.map((L,i)=>()=>file(i,L.b)),500),go:()=>enter(1,()=>Object.keys(S.box).length===6)},
{h:'Signposts for listeners',p:TXT[2],predict:{q:'Who needs more signposts: a reader or a listener?',opts:['A reader: writing is harder to follow','A listener: they cannot go back and re-read'],ans:1},task:'Put a signpost in all 4 gaps',show:()=>play(2,OUTLINE.map(O=>()=>place(SIGNS.findIndex(x=>x.g===O.k),O.k)),700),go:()=>enter(2,()=>Object.keys(S.gap).length===4)},
{h:'Keep to the point',p:TXT[3],task:'Cut the 3 sentences that wander off the point',show:()=>play(3,DRAFT.map((D,i)=>D.off?()=>cut(i):null).filter(Boolean),700),go:()=>enter(3,()=>Object.keys(S.cut).length===3)},
{h:'Pause where an idea ends',p:TXT[4],task:'Mark 2 pauses',show:()=>play(4,[()=>mark(PAUSE.findIndex(w=>/\.$/.test(w))),()=>mark(PAUSE.findIndex((w,i)=>i>9&&/\.$/.test(w)))],800),go:()=>enter(4,()=>Object.keys(S.paused).length===2)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.38,draw,onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;paintButtons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Formal talk lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});paintButtons()}}).start()})})();
