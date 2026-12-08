/* Flagship – Writing an argument with a clear thesis (English, ages 14-16). Five scenes and a challenge on the one
   sentence that controls an essay: sort sentences into fact, announcement, too vague or arguable thesis; build a
   Macbeth thesis from a concession, a position and reasons, rejecting circular, off-point and self-about options;
   sort topic sentences that advance the thesis from ones that only retell the plot; match each point to the
   quotation that proves it (right speaker, right moment); and choose the conclusion that answers "so what?" instead
   of copying the thesis or adding a new claim. Sentences, quotations and replies: thesis_art.js. */
(()=>{const T=THESKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,SORTS,ROUNDS,ASKS,INTRO,ALT,DONE,NUDGE,THESIS}=T;
/* reply to a wrong challenge answer, naming the slip */
function coach(tag){let m=T.SLIP[tag]||'A thesis is a position someone could dispute, and every later sentence should help prove it.';
 if(tag==='fact')m='Nobody disputes a publication date, so there is nothing to prove. A thesis is a position someone could argue against.';
 if(tag==='restate')m='A copy of the thesis tells the reader nothing new. A conclusion answers "so what?": why the argument matters.';
 if(tag==='plot')m='That sentence retells an event. A topic sentence makes a point that proves part of the thesis.';
 return m}
VIS.reg('flagthesis',c=>{
let A,bar,chal,qi=-1,epoch=0,spots=[];const st={};
const KIND=['sort','rounds','sort','rounds','rounds','quiz'],KEY=['arg','build','topic','quote','end','quiz'];
const hit=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dark=()=>A.col.dark,fg=()=>dark()?PALE:INK,yes=()=>dark()?'#86efac':OK,no=()=>dark()?'#fca5a5':BAD,acc=()=>dark()?'#93c5fd':PICK;
function note(msg,wrong){st.msg=msg;st.bad=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);keys();A.redraw();st.test()}
/* ---------- sorting scenes (1 and 3) ---------- */
function file(b){const D=SORTS[KEY[A.step]],cd=D&&D.cards[st.i];if(!cd)return;if(b!==cd[1])return note(`Not \u201c${D.bins[b]}\u201d. ${cd[2]}`,true);
 st.got[b].push(cd[0]);st.i++;note(`Yes: ${D.bins[b]}. ${cd[2]}`)}
/* ---------- choosing scenes (2, 4 and 5) ---------- */
function choose(j){const R=ROUNDS[KEY[A.step]],r=R&&R[st.r];if(!r)return;const o=r.opts[j];if(!o)return;if(!o.ok)return note(o.why,true);
 st.made.push(o.s);st.r++;note(`Yes. ${o.why}`+(KEY[A.step]==='build'&&st.r===3?' Your thesis is built.':''))}
/* ---------- drawing ---------- */
function say(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function block(t,x,y,w,px,col,wt,mid){const g=A.ctx,rows=T.wrap(g,t,w,`${wt||700} ${px}${FONT}`),lh=px*1.28;rows.forEach((r,i)=>say(r,mid?x+w/2:x,y+lh/2+i*lh,px,col,mid?'center':'left',wt||700));return rows.length*lh}
function tile(z,tone){const g=A.ctx,D=dark();g.fillStyle=tone==='ok'?(D?'#14532d':'#dcfce7'):tone==='on'?(D?'#172554':'#dbeafe'):tone==='gold'?(D?'#422006':'#fef9c3'):(D?'#1e293b':'#fff');
 T.path(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=tone?2.4:1.3;g.strokeStyle=tone==='ok'?OK:tone==='on'?PICK:tone==='gold'?'#a16207':RULE;g.stroke()}
function banner(t,won){const g=A.ctx,D=dark(),px=A.narrow?15:17,rows=T.wrap(g,t,A.W-40,`800 ${px}${FONT}`),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');T.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 rows.forEach((s,i)=>say(s,20,16+px*.6+i*px*1.3,px,fg(),'left',800));let y=h+12;
 if(st.msg&&!won){const f=`700 ${px-1}${FONT}`,ls=T.wrap(g,st.msg,A.W-32,f).slice(0,3);ls.forEach((s,i)=>say(s,16,y+px*.5+i*(px+3),px-1,st.bad?no():yes(),'left',700));y+=ls.length*(px+3)+6}
 return y}
function sortScene(y){const D=SORTS[KEY[A.step]],cd=D.cards[st.i],px=A.narrow?13:15;
 if(KEY[A.step]==='topic'){y+=4+block('Thesis: '+THESIS,16,y,A.W-32,px,acc(),800)}
 const ch=A.narrow?66:56,cz={x:16,y:y+4,w:A.W-32,h:ch};
 if(cd){const z=st.drag?{...cz,x:st.drag.x-cz.w/2,y:st.drag.y-ch/2}:cz;tile(z,'gold');const rows=T.wrap(A.ctx,cd[0],z.w-20,`800 ${px}${FONT}`);
  rows.forEach((r,i)=>say(r,z.x+z.w/2,z.y+z.h/2+(i-(rows.length-1)/2)*px*1.25,px,fg(),'center',800));spots.push({...cz,card:1});
  say(`Sentence ${st.i+1} of ${D.cards.length}`,A.W/2,cz.y+ch+13,A.narrow?11:13,fg(),'center',700)}
 const n=D.bins.length,cols=n>2?2:2,rowsN=Math.ceil(n/cols),gy=cz.y+ch+28,gh=(A.H-gy-8)/rowsN,bw=(A.W-30)/cols;
 D.bins.forEach((lab,b)=>{const z={x:10+(b%cols)*(bw+10),y:gy+Math.floor(b/cols)*gh,w:bw,h:gh-8};tile(z,'');say(lab,z.x+z.w/2,z.y+15,A.narrow?12:15,acc(),'center',800);spots.push({...z,bin:b});
  let yy=z.y+30;st.got[b].slice(-3).forEach(t=>{if(yy>z.y+z.h-14)return;const rows=T.wrap(A.ctx,t,z.w-14,`600 ${A.narrow?10:12}${FONT}`).slice(0,n>2?2:4);rows.forEach(r=>{say(r,z.x+7,yy,A.narrow?10:12,fg(),'left',600);yy+=A.narrow?12:14});yy+=4})})}
function roundScene(y){const key=KEY[A.step],R=ROUNDS[key],r=R[st.r],px=A.narrow?13:15;
 if(r){const lab=key==='build'?`Part ${st.r+1} of 3: ${r.label}`:key==='quote'?`${r.label} ${st.r+1} of 3`:`Essay ${st.r+1} of 2`;
  const th=T.wrap(A.ctx,r.q,A.W-52,`800 ${px}${FONT}`).length*px*1.28+34,tz={x:12,y,w:A.W-24,h:th};tile(tz,'on');say(lab,24,y+13,A.narrow?11:13,acc(),'left',800);block(r.q,24,y+24,A.W-52,px,fg(),800);spots.push({...tz,target:1});
  let yy=y+th+10;r.opts.forEach((o,j)=>{const rows=T.wrap(A.ctx,o.s,A.W-56,`700 ${px}${FONT}`),h=rows.length*px*1.28+14,z={x:20,y:yy,w:A.W-40,h};
   const dz=st.drag&&st.drag.j===j?{...z,x:st.drag.x-z.w/2,y:st.drag.y-h/2}:z;tile(dz,'gold');block(o.s,dz.x+12,dz.y+7,A.W-56,px,fg(),700);spots.push({...z,opt:j});yy+=h+8});
  y=yy+4}
 if(!st.made.length)return;const g=A.ctx,top=Math.min(y,A.H-40);
 if(key==='build'){const bh=T.wrap(g,st.made.join(' '),A.W-52,`700 ${px}${FONT}`).length*px*1.28+40,z={x:12,y:top,w:A.W-24,h:Math.min(bh,A.H-top-8)};tile(z,st.r>=3?'ok':'');say(st.r>=3?'Your thesis':'Your thesis so far',24,top+14,A.narrow?12:14,yes(),'left',800);block(st.made.join(' '),24,top+26,A.W-52,px,fg(),700);return}
 let yy=top;st.made.forEach((s,i)=>{if(yy>A.H-24)return;const head=key==='quote'?ROUNDS.quote[i].q:'Conclusion '+(i+1);yy+=block('\u2713 '+head,16,yy,A.W-32,A.narrow?11:13,yes(),800);yy+=block(s,28,yy,A.W-44,A.narrow?11:13,fg(),600)+6})}
const OVER={sort:()=>st.i>=SORTS[KEY[A.step]].cards.length,rounds:()=>st.r>=ROUNDS[KEY[A.step]].length};
function draw(){const g=A.ctx,k=KIND[A.step];spots=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: thesis, topic sentences, proof, "so what?"',1);['Claim someone could dispute','Point in every paragraph','Proof that fits','So what?'].forEach((t,i)=>{const z={x:20,y:y+12+i*52,w:A.W-40,h:42};tile(z,i%2?'gold':'on');say(t,A.W/2,z.y+21,A.narrow?14:16,fg(),'center',800)});return}
 const won=OVER[k]();const y=banner(won?DONE[A.step]:NUDGE[A.step],won);k==='sort'?sortScene(y):roundScene(y);A.fx.draw(g)}
/* ---------- pointer: drag the card or an option, or tap a box or an option ---------- */
function down(p){const k=KIND[A.step],z=[...spots].reverse().find(s=>hit(p,s));if(!z)return false;
 if(k==='sort'){if(z.card){st.drag={x:p.x,y:p.y};A.redraw();return true}if(z.bin!=null)file(z.bin);return false}
 if(k==='rounds'&&z.opt!=null){st.drag={x:p.x,y:p.y,j:z.opt,moved:0};A.redraw();return true}
 return false}
function move(p){if(st.drag){st.drag.x=p.x;st.drag.y=p.y;st.drag.moved=1;A.redraw()}}
function up(p){const d=st.drag;if(!d)return;st.drag=null;
 if(KIND[A.step]==='sort'){const z=spots.find(s=>s.bin!=null&&hit(p,s));z?file(z.bin):A.redraw();return}
 const t=spots.find(s=>s.target&&hit(p,s));if(!d.moved||t)choose(d.j);else A.redraw()}
/* ---------- buttons twin every canvas action ---------- */
function keys(){if(!bar)return;bar.innerHTML='';const k=KIND[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(k==='sort'){const D=SORTS[KEY[A.step]];if(st.i<D.cards.length)D.bins.forEach((lab,i)=>b(lab,()=>file(i)))}
 if(k==='rounds'){const r=ROUNDS[KEY[A.step]][st.r];if(r)r.opts.forEach((o,j)=>b(`Choose: ${o.s.replace(/[\u201c\u201d]/g,'').split(' ').slice(0,5).join(' ')}\u2026`,()=>choose(j)))}}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=ASKS[qi%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qi+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const msg=ok?`Yes: ${a}.`:coach(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(msg)}
/* ---------- steps ---------- */
function wipe(){epoch++;for(const k in st)delete st[k];Object.assign(st,{i:0,got:[[],[],[],[]],r:0,made:[],drag:null,msg:null,bad:false,test:()=>{}})}
function open(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};keys();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e===epoch)f()},(n+1)*ms))}
const sorts=key=>SORTS[key].cards.map(cd=>()=>file(cd[1])),picks=key=>ROUNDS[key].map(r=>()=>choose(r.opts.findIndex(o=>o.ok)));
const STEPS=[
{h:'Is it a thesis?',p:INTRO[0],predict:{q:'"Macbeth is a play about ambition." Is this a strong thesis?',opts:['Yes: it is true and about the text','No: nobody would disagree with it'],ans:1},task:'Sort all 8 sentences',show:()=>play(0,sorts('arg'),330),go:()=>open(0)},
{h:'Build a thesis',p:INTRO[1],task:'Build the thesis',show:()=>play(1,picks('build'),550),go:()=>open(1)},
{h:'Topic sentences',p:INTRO[2],predict:{q:'A paragraph that retells Act 1 accurately helps prove the thesis.',opts:['Yes: accurate detail is evidence','No: it needs a point linked to the thesis'],ans:1},task:'Sort all 6 topic sentences',show:()=>play(2,sorts('topic'),380),go:()=>open(2)},
{h:'Proof that fits',p:INTRO[3],task:'Match all 3 quotations',show:()=>play(3,picks('quote'),550),go:()=>open(3)},
{h:'So what?',p:INTRO[4],predict:{q:'A good conclusion should\u2026',opts:['repeat the thesis so the marker remembers it','say why the argument matters'],ans:1},task:'Pick both conclusions',show:()=>play(4,picks('end'),600),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.5,draw:()=>draw(),onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Thesis lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});keys()}}).start()})})();
