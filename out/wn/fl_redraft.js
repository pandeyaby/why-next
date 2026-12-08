/* Flagship – Planning, Revising and Editing Writing (English, ages 11-14). One letter to the head teacher asking for a
   school vegetable garden runs through five scenes and a challenge: plan (keep only ideas that serve the purpose and
   the reader), revise structure (put the main point first, cut the off-topic sentence, without cutting support),
   revise words and content (formal, precise words for the reader, not showy ones, and research evidence rather than
   a feeling), edit (proofread six lines: five real-word slips spell-check misses and one correct line to leave alone),
   and sort changes into revising or editing. Not flagwproc (naming the stages of writing, ages 5-7) or a homophone or apostrophe lab.
   Data: redraft_art.js. */
(()=>{const K=REDKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,TASK,IDEAS,DRAFT,SWAPS,EDITS,CHANGES,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer names the slip */
function coach(tag){let m=K.SLIP[tag]||'Ask what the reader needs: big changes to ideas and order first, accuracy last.';
 if(tag==='spellfirst')m='Spelling is the last job. First make sure the letter says what you want and gives reasons, or you may polish words you later cut.';
 if(tag==='fancy')m='A harder word is not a better word. Pick the clearest word that fits a formal reader.';
 if(tag==='keepall')m='A true idea can still be the wrong idea for this letter. Cut what does not help persuade the head.';
 return m}
VIS.reg('flagredraft',c=>{
let A,ctl,quiz,qn=-1,gen=0,hits=[];const S={};
const SC=['plan','order','swap','edit','sort','quiz'],TOP=DRAFT.findIndex(d=>d[1]==='top'),OFF=DRAFT.findIndex(d=>d[1]==='cut');
const within=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,good=()=>night()?'#86efac':OK,bad=()=>night()?'#fca5a5':BAD;
const q=t=>`\u2018${t}\u2019`,k=()=>SC[A.step];
function tell(msg,wrong){S.msg=msg;S.bad=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.test()}
/* ---------- scenes 1 and 5: sort cards into two boxes ---------- */
const deck=()=>k()==='plan'?IDEAS:CHANGES,bins=()=>k()==='plan'?['Use it','Cut it']:['Revise','Edit'];
function grab(i){if(S.bin[i]!=null)return tell(`${q(deck()[i][0])} is in a box already.`,true);S.pick=i;tell(`${q(deck()[i][0])}: which box?`)}
function drop(i,b){if(i==null)return tell('Tap a card first, then a box.',true);S.pick=null;const[t,want,why]=deck()[i];
 if(b!==want)return tell(`Not ${bins()[b]}. ${why}`,true);S.bin[i]=b;tell(`Yes: ${bins()[b]}. ${why}`)}
/* ---------- scene 2: reorder and cut ---------- */
function choose(i){if(S.cut.includes(i))return;S.sel=i;tell(`Picked: ${q(DRAFT[i][0])} Move it or cut it.`)}
function moveTo(i,pos){if(i==null)return tell('Pick a sentence first.',true);const o=S.ord.filter(x=>x!==i);pos=Math.max(0,Math.min(o.length,pos));o.splice(pos,0,i);S.ord=o;
 tell(S.ord[0]===TOP?(i===TOP?'Now the head learns what you want from the first line. The other sentences back it up.':'Moved. The main point still opens the paragraph.'):`Moved. Which sentence tells the head what you want? That one goes first.`)}
function step(d){const i=S.sel;if(i==null)return tell('Pick a sentence first.',true);moveTo(i,S.ord.indexOf(i)+d)}
function cut(i){if(i==null)i=S.sel;if(i==null)return tell('Pick a sentence first.',true);const[t,role]=DRAFT[i];
 if(role!=='cut')return tell(`Keep ${q(t)}: it ${role==='top'?'is your main point':'backs up your request'}. Revising cuts only what does not serve the purpose.`,true);
 S.ord=S.ord.filter(x=>x!==i);S.cut.push(i);S.sel=null;tell(`Cut: ${q(t)} It is true, but it does nothing for this letter.`)}
/* ---------- scenes 3 and 4: choose a better version for each line ---------- */
const lines=()=>k()==='swap'?SWAPS:EDITS,opts=r=>{const o=lines()[r].opts.map((x,j)=>[...x,j]),s=(r+(k()==='swap'?1:0))%3;return o.slice(s).concat(o.slice(0,s))};
function row(r){if(S.got[r]!=null)return tell('That line is done. Pick another.',true);S.row=r;tell(k()==='swap'?'Choose the version that suits a head teacher.':'Keep it, or choose the fix?')}
function pickOpt(r,j){if(r==null)return tell('Tap a line first.',true);const[t,right,why]=lines()[r].opts[j];if(!right)return tell(why,true);S.got[r]=j;S.row=null;
 const left=lines().filter((_,i)=>S.got[i]==null).length;tell(why+(left?` ${left} to go.`:''))}
function text(r){const L=lines()[r],g=S.got[r];if(k()==='edit')return g==null?L.t:(g===0?L.t:L.opts[g][0]);
 if(!L.w.startsWith('+'))return L.pre+(g==null?`[${L.w}]`:L.opts[g][0])+L.post;return g==null?L.w:L.opts[g][0]}
/* ---------- drawing ---------- */
function write(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function block(t,x,y,w,px,al,wt){const g=A.ctx,ls=K.rows(g,t,w,`${wt||700} ${px}${FONT}`),lh=px*1.25;ls.forEach((s,i)=>write(s,al==='left'?x:x+w/2,y+lh/2+i*lh,px,ink(),al||'center',wt||700));return ls.length*lh}
const tall=(t,w,px)=>K.rows(A.ctx,t,w,`700 ${px}${FONT}`).length*px*1.25;
function tile(z,mood){const g=A.ctx,D=night();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.rr(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=mood?2.5:1.4;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function top(t,won){const g=A.ctx,D=night(),px=A.narrow?14:16,f=`800 ${px}${FONT}`,ls=K.rows(g,t,A.W-40,f),h=ls.length*px*1.3+14;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 ls.forEach((s,i)=>write(s,20,15+px*.6+i*px*1.3,px,ink(),'left',800));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ms=K.rows(g,S.msg,A.W-32,nf).slice(0,4);ms.forEach((s,i)=>write(s,16,y+px*.5+i*(px+3),px-1,S.bad?bad():good(),'left',700));y+=ms.length*(px+3)+6}
 return y}
const DRAW={
 sort(y){const g=A.ctx,D=deck(),B=bins(),cols=A.narrow?2:3,gap=8,bh=Math.min(150,(A.H-y)*.36),w=(A.W-20-(cols-1)*gap)/cols,nr=Math.ceil(D.length/cols),h=Math.min(70,(A.H-y-bh-20-(nr-1)*gap)/nr),px=A.narrow?12:14;
  D.forEach(([t],i)=>{if(S.bin[i]!=null)return;const z0={x:10+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-w/2,y:S.drag.y-h/2}:z0;
   tile(z,S.pick===i?'on':'');const th=tall(t,z.w-12,px);block(t,z.x+6,z.y+(z.h-th)/2,z.w-12,px);hits.push({...z0,card:i})});
  const bw=(A.W-30)/2;B.forEach((t,b)=>{const z={x:10+b*(bw+10),y:A.H-bh-10,w:bw,h:bh};tile(z,'');write(t,z.x+z.w/2,z.y+15,A.narrow?14:16);let yy=z.y+30;
   D.forEach(([s],i)=>{if(S.bin[i]===b)yy+=block(s,z.x+6,yy,z.w-12,A.narrow?10:12,'center',600)+2});hits.push({...z,bin:b})})},
 order(y){const px=A.narrow?13:15,w=A.W-40,ch=Math.min(110,(A.H-y)*.24);S.slots=[];let yy=y;
  S.ord.forEach((i,n)=>{const h=tall(DRAFT[i][0],w-30,px)+14,z0={x:10,y:yy,w:A.W-20,h},z=S.drag&&S.drag.i===i?{...z0,y:S.drag.y-h/2}:z0;S.slots.push(yy+h/2);
   tile(z,S.sel===i?'on':(n===0&&i===TOP?'ok':''));write(String(n+1),z.x+14,z.y+z.h/2,px,ink());block(DRAFT[i][0],z.x+28,z.y+7,w-30,px,'left');hits.push({...z0,line:i});yy+=h+6});
  const z={x:10,y:A.H-ch-10,w:A.W-20,h:ch};tile(z,S.cut.length?'no':'');write('Cut pile: drag a sentence here',z.x+z.w/2,z.y+14,A.narrow?12:14);
  S.cut.forEach((i,n)=>{block(DRAFT[i][0],z.x+8,z.y+26+n*px*2.6,z.w-16,px-1,'center',600)});hits.push({...z,bin:'cut'})},
 pick(y){const L=lines(),px=A.narrow?13:15,w=A.W-40;let yy=y;
  L.forEach((_,r)=>{const t=text(r),h=tall(t,w,px)+12,z={x:10,y:yy,w:A.W-20,h};tile(z,S.got[r]!=null?'ok':S.row===r?'on':'');block(t,z.x+10,z.y+6,w,px,'left');hits.push({...z,row:r});yy+=h+5});
  if(S.row==null)return;yy+=6;write('Choose:',14,yy+8,A.narrow?13:15,ink(),'left');yy+=18;
  opts(S.row).forEach(([t,,,j])=>{const h=tall(t,w,px-1)+10,z={x:10,y:yy,w:A.W-20,h};tile(z,'');block(t,z.x+10,z.y+5,w,px-1,'left',600);hits.push({...z,opt:j});yy+=h+5})}};
const OVER={plan:()=>Object.keys(S.bin).length===IDEAS.length,order:()=>S.ord[0]===TOP&&S.cut.includes(OFF),swap:()=>SWAPS.every((_,r)=>S.got[r]!=null),edit:()=>EDITS.every((_,r)=>S.got[r]!=null),sort:()=>Object.keys(S.bin).length===CHANGES.length};
const AIM={plan:'Use it or cut it: does it help persuade the head?',order:'Revise the draft: main point first, cut what does not belong.',swap:'Revise for the reader: formal, precise words and real evidence.',edit:'Proofread: keep each line or fix it.',sort:'Is each change revising or editing?'};
function draw(){const g=A.ctx,s=k();hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=top('Challenge: plan, revise, then edit',1);['1  Plan: purpose and reader','2  Revise: ideas, order, words','3  Edit: spelling, punctuation, grammar'].forEach((t,i)=>{const z={x:20,y:y+10+i*64,w:A.W-40,h:54};tile(z,'');write(t,z.x+14,z.y+27,A.narrow?14:17,ink(),'left')});return}
 const won=OVER[s](),y0=top(won?DONE[A.step]:AIM[s],won),y=s==='plan'?y0+block(TASK,16,y0,A.W-32,A.narrow?12:13,'left',600)+8:y0;
 (s==='order'?DRAW.order:s==='swap'||s==='edit'?DRAW.pick:DRAW.sort)(y);A.fx.draw(g)}
/* ---------- pointer: drag cards and sentences, tap lines and choices ---------- */
const at=(p,key)=>[...hits].reverse().find(r=>r[key]!=null&&within(p,r));
function down(p){const s=k();
 if(s==='plan'||s==='sort'){const z=at(p,'card');if(z){S.drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=at(p,'bin');if(b)drop(S.pick,b.bin);return false}
 if(s==='order'){const z=at(p,'line');if(z){S.drag={i:z.line,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(at(p,'bin'))cut();return false}
 const o=at(p,'opt'),r=at(p,'row');if(o)pickOpt(S.row,o.opt);else if(r)row(r.row);return false}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12,s=k();
 if(s==='order'){if(!far)return choose(d.i);if(at(p,'bin'))return cut(d.i);return moveTo(d.i,S.slots.filter(m=>m<p.y).length-(S.slots[S.ord.indexOf(d.i)]<p.y?1:0))}
 const b=at(p,'bin');if(far&&b)drop(d.i,b.bin);else if(!far)grab(d.i);else A.redraw()}
/* ---------- buttons for everything on the canvas ---------- */
function controls(){if(!ctl)return;ctl.innerHTML='';const s=k(),b=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);e.onclick=f};
 if(s==='plan'||s==='sort'){deck().forEach(([t],i)=>{if(S.bin[i]==null)b(t,()=>grab(i),S.pick===i)});if(Object.keys(S.bin).length<deck().length)bins().forEach((t,j)=>b(`Put in: ${t}`,()=>drop(S.pick,j)))}
 if(s==='order'){S.ord.forEach(i=>b(DRAFT[i][0],()=>choose(i),S.sel===i));if(S.sel!=null){b('Move to the start',()=>moveTo(S.sel,0));b('Move up',()=>step(-1));b('Move down',()=>step(1));b('Cut it',()=>cut())}}
 if(s==='swap'||s==='edit'){lines().forEach((_,r)=>{if(S.got[r]==null)b(`Line ${r+1}: ${text(r)}`,()=>row(r),S.row===r)});if(S.row!=null)opts(S.row).forEach(([t,,,j])=>b(`Choose: ${t}`,()=>pickOpt(S.row,j)))}}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%3,o=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 o.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}`:coach(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(msg)}
/* ---------- steps ---------- */
function reset(){gen++;for(const x in S)delete S[x];Object.assign(S,{bin:{},pick:null,ord:DRAFT.map((_,i)=>i),cut:[],sel:null,slots:[],got:{},row:null,drag:null,msg:null,bad:false,test:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const s=SC[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const fixAll=L=>L.flatMap((x,r)=>[()=>row(r),()=>pickOpt(r,x.opts.findIndex(o=>o[1]))]);
const STEPS=[
{h:'Plan for your reader',p:INTRO[0],predict:{q:'Should every true idea about the garden go into the letter?',opts:['Yes: more ideas, more persuasive','No: only ideas that help persuade the head'],ans:1},
 task:'Sort all 7 ideas',show:()=>demo(0,IDEAS.flatMap(([,b],i)=>[()=>grab(i),()=>drop(i,b)]),200),go:()=>open(0)},
{h:'Revise: order and cut',p:INTRO[1],predict:{q:'Your draft hides its main point and has a spelling slip. Which do you fix first?',opts:['The spelling: it is quick','The main point: big changes first'],ans:1},
 task:'Put the main point first and cut the sentence that does not belong',show:()=>demo(1,[()=>choose(TOP),()=>moveTo(TOP,0),()=>choose(OFF),()=>cut()],600),go:()=>open(1)},
{h:'Revise: words and evidence',p:INTRO[2],predict:{q:'To sound right for a head teacher, which is better: \u2018many\u2019 or \u2018a plethora of\u2019?',opts:['A plethora of: it sounds clever','Many: clear and formal'],ans:1},
 task:'Fix all three words and add evidence',show:()=>demo(2,fixAll(SWAPS),300),go:()=>open(2)},
{h:'Edit: proofread',p:INTRO[3],predict:{q:'Spell-check is on. Will it catch every slip in these lines?',opts:['Yes: that is its job','No: some slips are real words'],ans:1},
 task:'Keep or fix all six lines',show:()=>demo(3,fixAll(EDITS),260),go:()=>open(3)},
{h:'Revise or edit?',p:INTRO[4],task:'Sort all 7 changes',show:()=>demo(4,CHANGES.flatMap(([,b],i)=>[()=>grab(i),()=>drop(i,b)]),200),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.7,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Revising and editing lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});controls()}}).start()})})();
