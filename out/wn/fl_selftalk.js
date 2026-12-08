/* Flagship – Talking myself through it (self-talk) (Learning to Learn, ages 4-6). Five scenes and a challenge: help Pip
   make a sandwich by choosing what he says to himself at each step; sort helpful self-talk from talk that does not say
   what to do; watch Pip on an easy job and a tricky one and find where he talks most; choose a voice for the library
   (a whisper or an inside voice works too); and talk Pip through washing his hands in order. Not flagsayaloud (saying
   words aloud to remember them), flagtwostep (following someone else's steps) or flagroutine. Data: selftalk_art.js. */
(()=>{const K=STKIT,{SANDWICH,SORTS,WHY,JOBS,VOICES,TOWER,WASH,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* the reason a challenge answer is wrong */
function because(tag){let m='Helpful self-talk says the next step or a check.';
 if(tag==='hurry')m='"Hurry!" does not say what to do next. Saying the step, like "Next, the butter", does.';
 if(tag==='off')m='Words that are not about the job do not help you remember the next step.';
 if(tag==='cant')m='"I can\u2019t" does not tell you what to do. Try "Slow down. Look at the picture."';
 if(tag==='easy')m='On an easy job there is not much to say. People talk to themselves most when a job is a bit tricky.';
 if(tag==='silly')m='Talking to yourself is a thinking tool. Children and grown-ups both do it, often in their heads.';
 if(tag==='loud')m='A whisper or an inside voice works just as well, and it keeps the room quiet for others.';
 if(tag==='order')m='Say the steps in order: wet, soap, rub, rinse, dry. Rubbing comes after the soap.';
 return m}
VIS.reg('flagselftalk',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,ticket=0,carry=null,taps=[];const P={};
const PART=['make','sort','jobs','voice','wash','quiz'],ORDERED=[2,4,0,3,1],LEAD=['First','Next','Next','Then','Last'];
const hit=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
/* show the outcome of an action in the live region and on the canvas, then check the step goal */
function note(msg,bad){P.line=msg;P.oops=!!bad;A.sound[bad?'miss':'pop']();c.say(msg);A.cv.setAttribute('aria-label',msg);fillButtons();A.redraw();P.test()}
/* scene 1: Pip says option j to himself */
function choose(j){const st=SANDWICH[P.mi];if(!st)return;const [words,tag]=st.say[j];
 if(tag!=='ok'){P.wrongBubble=j;return note(WHY[tag],true)}
 P.wrongBubble=null;P.mi++;note(`"${words}" Pip knows what to do next.`,false)}
/* scene 2: put the current words in box b (0 helps, 1 does not) */
function file(b){const it=SORTS[P.si];if(!it)return;if(b!==it[1]){P.badBox=b;return note(`"${it[0]}" ${it[1]===0?WHY.help:WHY.not}`,true)}
 P.badBox=null;P.filed.push(it);P.si++;P.held=false;note(`"${it[0]}" ${b===0?WHY.help:WHY.not}`,false)}
/* scene 3: watch a job, then choose where Pip talked most */
function watch(i){P.seen[i]=true;P.showing=i;const J=JOBS[i];note(`${J.name}: Pip said ${J.lines.length} thing${J.lines.length>1?'s':''} to himself.`,false)}
function most(i){if(!P.seen[0]||!P.seen[1])return note('Watch both jobs first.',true);
 if(i!==1){P.wrongJob=i;return note('On the easy job Pip said only one thing. Count again: the tricky pattern had four.',true)}
 P.wrongJob=null;P.most=true;note('Yes: the tricky job. When a job is a bit tricky, saying the steps helps most.',false)}
function tapJob(i){if(P.seen[0]&&P.seen[1])most(i);else watch(i)}
/* scene 4: choose a voice, then build */
function voice(k){P.vi=k;P.built=false;note(`Voice: ${VOICES[k].name}.`,false)}
function build(){const v=VOICES[P.vi];if(!v.ok)return note('Shh! A loud voice stops other people thinking. Try a whisper or your inside voice.',true);
 P.built=true;note(v.k==='whisper'?'Pip whispers each step and builds the tower. Nobody is disturbed.':'Pip says each step in his head. The tower is built, and the library is quiet.',false)}
/* scene 5: Pip says step i next */
function wash(i){if(P.wi>=WASH.length)return;if(P.said.includes(i))return;
 if(i!==P.wi){P.badCard=i;return note(`Not yet. "${WASH[i]}" comes later. ${P.wi?`What comes after "${WASH[P.wi-1]}"?`:'What do you do first?'}`,true)}
 P.badCard=null;P.said.push(i);P.wi++;note(`${LEAD[i]}: "${WASH[i]}"`,false)}
/* ---------- drawing ---------- */
const dim=()=>A.col.dark,ink=()=>dim()?PALE:INK;
function tile(z,how){const g=A.ctx,d=dim();g.fillStyle={bad:d?'#450a0a':'#fee2e2',good:d?'#14532d':'#dcfce7',sel:d?'#172554':'#dbeafe'}[how]||(d?'#1e293b':'#ffffff');
 K.path(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=how?3:1.5;g.strokeStyle={bad:BAD,good:OK,sel:PICK}[how]||RULE;g.stroke()}
function words(t,x,y,w,px,al){const g=A.ctx,f=`700 ${px}${FONT}`,rows=K.wrap(g,t,w,f);g.font=f;g.fillStyle=ink();g.textAlign=al||'center';g.textBaseline='middle';
 rows.forEach((s,i)=>g.fillText(s,x,y+(i-(rows.length-1)/2)*px*1.25));return rows.length}
function head(t,won){const g=A.ctx,d=dim(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 tile({x:10,y:8,w:A.W-20,h},won?'good':'');g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(P.line&&!won){const f2=`700 ${px-1}${FONT}`,lr=K.wrap(g,P.line,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=P.oops?(d?'#fca5a5':BAD):(d?'#86efac':OK);lr.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=lr.length*(px+3)+6}
 return y}
const bubbleFill=()=>dim()?'#1e293b':'#ffffff';
const DRAWS={
 make(y){const g=A.ctx,r=Math.min(A.W*.08,(A.H-y)*.08),px=A.narrow?15:17,by=A.H-r*3.4,st=SANDWICH[P.mi];
  K.pip(g,A.W*.2,by,r,P.wrongBubble!=null?'o':'');K.sandwich(g,A.W*.66,A.H-24,Math.min(A.W*.42,190),P.mi);
  if(!st)return;const bw=A.W-40,bh=Math.min(px*3.8,(by-y-r*2-30)/3-12);
  st.say.forEach(([t],j)=>{const z={x:20,y:y+4+j*(bh+12),w:bw,h:bh};K.bubble(g,z,null,0,'say',P.wrongBubble===j?(dim()?'#450a0a':'#fee2e2'):bubbleFill(),P.wrongBubble===j?BAD:PICK);words(t,z.x+z.w/2,z.y+z.h/2,z.w-20,px+1);taps.push({...z,talk:j})})},
 sort(y){const g=A.ctx,bh=Math.min((A.H-y)*.4,190),by=A.H-bh-8,cw=(A.W-30)/2,px=A.narrow?15:17;
  ['Helps me','Does not help'].forEach((t,b)=>{const z={x:10+b*(cw+10),y:by,w:cw,h:bh};tile(z,P.badBox===b?'bad':carry&&hit(carry,z)?'sel':'');words(t,z.x+z.w/2,z.y+px+4,z.w-12,px+1);
   const mine=P.filed.filter(it=>it[1]===b);g.fillStyle=b?BAD:OK;mine.forEach((it,n)=>{g.beginPath();g.arc(z.x+20+n*26,z.y+bh-22,9,0,7);g.fill()});taps.push({...z,box:b})});
  const it=SORTS[P.si];if(!it)return;const w=Math.min(A.W-60,320),h=Math.min(px*4,by-y-20),z={x:A.W/2-w/2,y:y+(by-y-h)/2-8,w,h};let q=z;if(carry)q={...z,x:carry.x-w/2,y:carry.y-h/2};
  K.bubble(g,q,q.x+30,q.y+q.h+14,'say',P.held?(dim()?'#172554':'#dbeafe'):bubbleFill(),PICK);words(`"${it[0]}"`,q.x+q.w/2,q.y+q.h/2,q.w-20,px+1);if(!carry)taps.push({...z,card:1})},
 jobs(y){const g=A.ctx,cw=(A.W-30)/2,px=A.narrow?14:16,ch=A.H-y-12;
  JOBS.forEach((J,i)=>{const z={x:10+i*(cw+10),y:y+2,w:cw,h:ch},r=Math.min(cw*.16,26);tile(z,P.wrongJob===i?'bad':P.most&&i===1?'good':P.showing===i?'sel':'');
   const nr=words(J.name,z.x+z.w/2,z.y+px*1.6,z.w-14,px+1),py=z.y+px*(3.4+1.3*(nr-1))+r;K.pip(g,z.x+z.w*.3,py,r,i?'o':'');
   if(i===0)K.blocks(g,z.x+z.w*.7,py+r*2,r*1.4,['#e2e8f0'],2);else{const s=Math.min(r*.9,(z.w*.36)/5);TOWER.concat(['#2563eb','#dc2626']).forEach((col,n)=>{g.fillStyle=col;K.path(g,z.x+z.w*.56+n*s,py-r*.5,s*.9,s*.9,3);g.fill()})}
   if(P.seen[i]){J.lines.forEach((t,n)=>{const bz={x:z.x+8,y:py+r*2.8+n*(px*2.4+8),w:z.w-16,h:px*2.4};K.bubble(g,bz,null,0,'say',bubbleFill(),RULE);words(t,bz.x+bz.w/2,bz.y+bz.h/2,bz.w-12,px)});
    words(`${J.lines.length} said`,z.x+z.w/2,z.y+z.h-px,z.w-12,px+2)}
   taps.push({...z,job:i})})},
 voice(y){const g=A.ctx,px=A.narrow?15:17,ty=y+px*1.2,x0=50,x1=A.W-50,r=Math.min(A.W*.07,26),floor=A.H-px*5;
  g.strokeStyle=RULE;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(x0,ty);g.lineTo(x1,ty);g.stroke();g.lineCap='butt';
  VOICES.forEach((v,k)=>{const x=x0+(x1-x0)*k/2;g.fillStyle=k===P.vi?PICK:RULE;g.beginPath();g.arc(x,ty,k===P.vi?14:9,0,7);g.fill();words(v.name,x,ty+px*1.6,(x1-x0)/2.4,px);taps.push({x:x-40,y:ty-22,w:80,h:px*2.6+22,dial:k})});
  taps.push({x:x0-20,y:ty-22,w:x1-x0+40,h:44,track:[x0,x1]});
  const sz={x:A.W-Math.min(170,A.W*.42)-14,y:ty+px*3.4,w:Math.min(170,A.W*.42),h:px*2.4};tile(sz,'');words('Library: quiet, please',sz.x+sz.w/2,sz.y+sz.h/2,sz.w-10,px-1);
  K.pip(g,A.W*.22,floor-r*2.2,r,P.oops?'o':'');const n=P.built?3:0;K.blocks(g,A.W*.52,floor,r*1.3,TOWER,n);
  if(P.built){const v=VOICES[P.vi],bz={x:20,y:sz.y+sz.h+14,w:A.W*.56,h:px*3.2};K.bubble(g,bz,A.W*.22,floor-r*3.4,v.k==='inside'?'think':'whisper',bubbleFill(),RULE);words('Red, then blue, then yellow on top.',bz.x+bz.w/2,bz.y+bz.h/2,bz.w-14,px)}
  const bz={x:A.W/2-70,y:A.H-px*3.4,w:140,h:px*2.8};tile(bz,'sel');words('Build',bz.x+70,bz.y+bz.h/2,120,px+1);taps.push({...bz,build:1})},
 wash(y){const g=A.ctx,px=A.narrow?14:16,r=Math.min(A.W*.07,24),sy=y+r+6;K.pip(g,30+r,sy+r,r,'');
  const bz={x:40+r*2.4,y:y+4,w:A.W-60-r*2.4,h:px*3.4},next=WASH[P.wi];K.bubble(g,bz,30+r*2,sy+r*.6,'say',carry&&hit(carry,bz)?(dim()?'#172554':'#dbeafe'):bubbleFill(),PICK);
  words(next?`${LEAD[P.wi]}: ...?`:'All done!',bz.x+bz.w/2,bz.y+bz.h/2,bz.w-16,px+2);taps.push({...bz,mouth:1});
  const ly=Math.max(bz.y+bz.h+16,sy+r*4.6);P.said.forEach((i,n)=>words(`${LEAD[i]}: ${WASH[i]}`,24,ly+n*px*1.5,A.W-40,px,'left'));
  const cy0=ly+WASH.length*px*1.5+8,cols=A.narrow?2:3,cw=(A.W-20-10*(cols-1))/cols,chh=Math.min(px*3.4,(A.H-cy0-10)/Math.ceil(5/cols)-10);
  ORDERED.forEach((i,n)=>{if(P.said.includes(i))return;const z={x:10+(n%cols)*(cw+10),y:cy0+Math.floor(n/cols)*(chh+10),w:cw,h:chh};let q=z;if(carry&&carry.step===i)q={...z,x:carry.x-cw/2,y:carry.y-chh/2};
   tile(q,P.badCard===i?'bad':'');words(WASH[i],q.x+q.w/2,q.y+q.h/2,q.w-14,px);if(!carry)taps.push({...z,step:i})})}};
const MET={make:()=>P.mi>=SANDWICH.length,sort:()=>P.si>=SORTS.length,jobs:()=>!!P.most,voice:()=>!!P.built,wash:()=>P.wi>=WASH.length};
function cue(k){if(k==='make')return'What should Pip say to himself now?';if(k==='sort')return'Does it help? Helps me, or Does not help?';
 if(k==='jobs')return P.seen[0]&&P.seen[1]?'Tap the job where Pip talked to himself most.':'Tap each job to watch Pip.';if(k==='voice')return'Choose a voice for the library, then tap Build.';return'What does Pip say to himself next?'}
function render(){const g=A.ctx,k=PART[A.step];taps=[];g.fillStyle=dim()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: talking yourself through it',1),r=Math.min(A.W*.1,(A.H-y)*.14);K.pip(g,A.W*.3,y+(A.H-y)*.55,r,'');K.bubble(g,{x:A.W*.42,y:y+(A.H-y)*.18,w:A.W*.5,h:r*2.2},A.W*.36,y+(A.H-y)*.5,'think',bubbleFill(),RULE);words('First... next... check!',A.W*.67,y+(A.H-y)*.18+r*1.1,A.W*.46,A.narrow?15:17);return}
 const won=MET[k]();DRAWS[k](head(won?DONE[A.step]:cue(k),won));A.fx.draw(g)}
/* ---------- pointer: tap, or drag the words and the step cards ---------- */
function onDown(p){const z=[...taps].reverse().find(t=>hit(p,t));if(!z)return false;
 if(z.card||z.step!=null||z.track){carry={card:z.card,step:z.step,track:z.track,x:p.x,y:p.y,sx:p.x,sy:p.y};if(z.track)dialTo(p);A.redraw();return true}
 if(z.talk!=null)choose(z.talk);else if(z.box!=null)file(z.box);else if(z.job!=null)tapJob(z.job);else if(z.dial!=null)voice(z.dial);else if(z.build)build();
 return false}
function dialTo(p){const [x0,x1]=carry.track,k=Math.round(Math.max(0,Math.min(2,2*(p.x-x0)/(x1-x0))));if(k!==P.vi){P.vi=k;P.built=false;A.redraw()}}
function onMove(p){if(!carry)return;carry.x=p.x;carry.y=p.y;if(carry.track)dialTo(p);A.redraw()}
function onUp(p){if(!carry)return;const d=carry;carry=null;const far=Math.hypot(p.x-d.sx,p.y-d.sy)>12;
 if(d.track)return voice(P.vi);
 if(d.card){if(!far){P.held=!P.held;return note('Now tap a box: Helps me, or Does not help.',false)}const z=taps.find(t=>t.box!=null&&hit(p,t));if(z)file(z.box);else A.redraw();return}
 if(d.step!=null){const z=taps.find(t=>t.mouth&&hit(p,t));if(!far||z)wash(d.step);else A.redraw()}}
/* ---------- the same actions as buttons ---------- */
function fillButtons(){if(!ctl)return;ctl.innerHTML='';const k=PART[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='make'&&SANDWICH[P.mi])SANDWICH[P.mi].say.forEach(([t],j)=>add(`Say: ${t}`,()=>choose(j)));
 if(k==='sort'&&SORTS[P.si]){add('Helps me',()=>file(0));add('Does not help',()=>file(1))}
 if(k==='jobs'&&!P.most)JOBS.forEach((J,i)=>add(P.seen[0]&&P.seen[1]?`Most talk: ${J.name}`:`Watch: ${J.name}`,()=>tapJob(i)));
 if(k==='voice'){VOICES.forEach((v,i)=>add(`Voice: ${v.name}`,()=>voice(i)));add('Build the tower',build)}
 if(k==='wash'&&P.wi<WASH.length)ORDERED.forEach(i=>{if(!P.said.includes(i))add(WASH[i],()=>wash(i))})}
/* ---------- challenge ---------- */
function pose(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const said=good?`Yes: ${a}`:because(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+said+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(said)}
/* ---------- steps ---------- */
function fresh(){ticket++;carry=null;for(const k in P)delete P[k];Object.assign(P,{mi:0,wrongBubble:null,si:0,filed:[],badBox:null,held:false,seen:[false,false],showing:null,wrongJob:null,most:false,vi:0,built:false,wi:0,said:[],badCard:null,line:null,oops:false,test:()=>{}})}
function begin(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 P.test=()=>{if(A.step===i&&!A.isDone&&MET[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillButtons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const t0=ticket;acts.forEach((f,n)=>setTimeout(()=>{if(t0===ticket)f()},(n+1)*ms))}
const STEPS=[
{h:'Talk it through',p:INTRO[0],predict:{q:'Pip is making a sandwich. Which words will help him most?',opts:['"Hurry, hurry!"','"Next, spread the butter."'],ans:1},task:'Help Pip make the sandwich by choosing his words',
 show:()=>demo(0,[()=>choose(1),()=>choose(0),()=>choose(1),()=>choose(2),()=>choose(0)],750),go:()=>begin(0)},
{h:'Helps or not?',p:INTRO[1],task:'Put all six in the right box',show:()=>demo(1,SORTS.map(it=>()=>file(it[1])),650),go:()=>begin(1)},
{h:'Easy or tricky?',p:INTRO[2],predict:{q:'When does Pip talk to himself the most?',opts:['When a job is very easy','When a job is a bit tricky'],ans:1},task:'Watch both jobs, then tap where Pip talked most',
 show:()=>demo(2,[()=>watch(0),()=>watch(1),()=>most(0),()=>most(1)],900),go:()=>begin(2)},
{h:'A quiet voice',p:INTRO[3],predict:{q:'In the library Pip whispers his steps instead of saying them loudly. Does it still help?',opts:['No: it only works if it is loud','Yes: a whisper works too'],ans:1},task:'Build the tower without disturbing the library',
 show:()=>demo(3,[build,()=>voice(1),build],1000),go:()=>begin(3)},
{h:'Step by step',p:INTRO[4],task:'Talk Pip through washing his hands, in order',show:()=>demo(4,[()=>wash(1),()=>wash(0),()=>wash(1),()=>wash(2),()=>wash(3),()=>wash(4)],700),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>P.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:render,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;fillButtons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Self-talk lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down:onDown,move:onMove,up:onUp});fillButtons()}}).start()})})();
