/* Flagship – Spelling -le, -el, -al and -il at the end of words (English, ages 7-8). Five scenes and a challenge: give
   table, camel, metal and pencil their endings; drop words into four ending jars to see -le is most common; choose -le or
   -el from the letter before the gap; proofread two sentences with -al and -il words; and run words through a three-
   question spelling checker. Not flagsyldiv (reading longer words in syllables) or flagfloss (ff, ll, ss, zz). Data: elend_art.js. */
(()=>{const E=ELKIT,{INK,PALE,OK,BAD,EDGE,SEL,FONT,ENDS,FOUR,JARWORDS,STEMS,FIX,FIXWHY,ASK5,RUNS,QUIZ,SLIP,INTRO,ALT,DONE,GOALS}=E;
function why(tag){let m=SLIP[tag]||'Say the word, look at the letter before the ending, and think which spelling fits.';
 if(tag==='same')m='Same sound, different spellings. Table ends -le, camel ends -el, metal ends -al and pencil ends -il.';
 if(tag==='elafter')m='After m, n, r, v or w, write -el. That is why we spell camel, tunnel and travel, not camle, tunnle or travle.';
 if(tag==='lecommon')m='Most words take -le, the most common spelling: table, bottle, middle.';
 return m}
VIS.reg('flagelend',c=>{
let A,row,qbox,turn=-1,era=0,hot=[];const S={};
const PARTS=['same','jars','before','fix','check','chal'],part=()=>PARTS[A.step];
const on=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const nite=()=>A.col.dark,fg=()=>nite()?PALE:INK,okc=()=>nite()?'#86efac':OK,noc=()=>nite()?'#fca5a5':BAD,endc=()=>nite()?'#93c5fd':SEL;
function note(msg,miss){S.msg=msg;S.miss=!!miss;miss?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.done()}
/* ---------- scene 1: one sound, four spellings ---------- */
function grabEnd(e){if(Object.values(S.gave).includes(e))return note(`-${ENDS[e]} is used already.`,true);S.end=e;note(`-${ENDS[e]}: which word does it finish?`)}
function giveEnd(w,e){if(e==null)return note('Pick an ending first, then a word.',true);S.end=null;if(S.gave[w]!=null)return note(`${FOUR[w][2]} has its ending already.`,true);
 const[stem,want,word]=FOUR[w];if(ENDS[e]!==want)return note(`${stem}${ENDS[e]} is not how we spell ${word}. It sounds the same, but ${word} ends -${want}.`,true);
 S.gave[w]=e;note(`Yes: ${word}.`+(Object.keys(S.gave).length<4?' Same end sound, a different spelling each time.':''))}
/* ---------- scene 2: jars ---------- */
function jar(e){if(S.k>=JARWORDS.length)return;const w=JARWORDS[S.k],want=w.slice(-2);
 if(ENDS[e]!==want)return note(`Look again at the last two letters of ${w}: ${want}.`,true);S.jar[e]++;S.k++;note(`${w}: -${want}.`+(S.k<JARWORDS.length?' Next word.':''))}
/* ---------- scene 3: the letter before ---------- */
function pick(e){if(S.s>=STEMS.length)return;const[stem,want]=STEMS[S.s],last=stem.slice(-1);
 if(e!==want)return note(e==='le'?`After ${last}, -le would look wrong: ${stem}le. After m, n, r, v and w, write -el: ${stem}el.`:`${last} is not m, n, r, v or w, so use -le, the most common spelling: ${stem}le.`,true);
 S.made.push(stem+want);S.s++;note(`Yes: ${stem}${want}. The letter before is ${last}.`+(S.s<STEMS.length?' Next word.':''))}
/* ---------- scene 4: proofread ---------- */
const slots=()=>FIX.flatMap((line,li)=>line.map((t,ti)=>[t,li,ti]).filter(([t])=>Array.isArray(t)));
function tapWrong(n){const[t]=slots()[n];if(S.fixed[n])return note(`${t[1]} is fixed already.`,true);S.pickW=n;note(`${t[0]}: which spelling is right?`)}
function choose(n,ch){if(n==null)return note('Tap a wrong word first.',true);const[t]=slots()[n],wd=t[2][ch];
 if(wd!==t[1])return note(`${wd} is not right either. ${FIXWHY[t[1]]}`,true);S.fixed[n]=1;S.pickW=null;note(`Yes: ${t[1]}. ${FIXWHY[t[1]]}`)}
/* ---------- scene 5: the checker ---------- */
function answer(yes){if(S.r>=RUNS.length)return;const R=RUNS[S.r],q=S.q,want=R.ans[q];
 if(yes!==want)return note(E.runWhy(R,q,!!want)+(want?' Answer Yes.':' Answer No.'),true);
 if(yes||q===2){S.out.push(R.stem+R.end);S.r++;S.q=0;return note(`So it ends -${R.end}: ${R.stem}${R.end}.`+(S.r<RUNS.length?' Next word.':''))}
 S.q++;note(`No. Next question.`)}
/* ---------- drawing ---------- */
function say(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function tile(z,mode){const g=A.ctx,N=nite();g.fillStyle={ok:N?'#14532d':'#dcfce7',sel:N?'#172554':'#dbeafe',no:N?'#450a0a':'#fee2e2'}[mode]||(N?'#1e293b':'#ffffff');
 E.rbox(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=mode?2.5:1.3;g.strokeStyle={ok:OK,sel:SEL,no:BAD}[mode]||EDGE;g.stroke()}
function top(t,won){const g=A.ctx,px=A.narrow?16:18,L=E.cut(g,t,A.W-40,`800 ${px}${FONT}`),h=L.length*px*1.3+14;tile({x:10,y:8,w:A.W-20,h},won?'ok':'');
 L.forEach((s,i)=>say(s,20,15+px*.6+i*px*1.3,px,fg(),'left',800));let y=h+12;
 if(S.msg&&!won){const M=E.cut(g,S.msg,A.W-32,`700 ${px-1}${FONT}`).slice(0,4);M.forEach((s,i)=>say(s,16,y+px*.5+i*(px+3),px-1,S.miss?noc():okc(),'left'));y+=M.length*(px+3)+6}
 return y}
/* a word with its ending shown in a different colour, or a gap */
function stemEnd(stem,end,x,y,px,gapW){const g=A.ctx;g.font=`800 ${px}${FONT}`;const sw=g.measureText(stem).width,ew=end?g.measureText(end).width:gapW,x0=x-(sw+ew)/2;
 say(stem,x0,y,px,fg(),'left',800);if(end)say(end,x0+sw,y,px,endc(),'left',800);else{g.strokeStyle=fg();g.setLineDash([5,4]);g.lineWidth=2;g.strokeRect(x0+sw+3,y-px*.6,gapW-6,px*1.2);g.setLineDash([])}
 return{x:x0+sw,y:y-px*.8,w:ew,h:px*1.6}}
const SHOW={
 same(y){const px=A.narrow?26:32,rh=Math.min(70,(A.H-y-80)/4);FOUR.forEach(([stem,want,word],w)=>{const z={x:10,y:y+w*(rh+6),w:A.W-20,h:rh},has=S.gave[w]!=null;tile(z,has?'ok':'');
   E.pic(A.ctx,word,z.x+34,z.y+rh/2,Math.min(56,rh-8),fg());stemEnd(stem,has?want:'',A.W/2+24,z.y+rh/2,px,px*1.6);hot.push({...z,word:w})});
  const ty=y+4*(rh+6)+8,tw=(A.W-50)/4;ENDS.forEach((e,i)=>{if(Object.values(S.gave).includes(i))return;const z0={x:10+i*(tw+10),y:ty,w:tw,h:54},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-tw/2,y:S.drag.y-27}:z0;
   tile(z,S.end===i?'sel':'');say('-'+e,z.x+tw/2,z.y+27,A.narrow?24:28,endc(),'center',800);hot.push({...z0,end:i})})},
 jars(y){const g=A.ctx,done=S.k>=JARWORDS.length,cz={x:A.W/2-110,y:y+6,w:220,h:62};
  if(!done){const z=S.drag?{...cz,x:S.drag.x-110,y:S.drag.y-31}:cz;tile(z,'sel');const w=JARWORDS[S.k];stemEnd(w.slice(0,-2),w.slice(-2),z.x+110,z.y+31,A.narrow?28:32);hot.push({...cz,grab:1})}
  else say('All 12 words sorted.',A.W/2,cz.y+31,20);
  const jy=cz.y+cz.h+22,jw=(A.W-50)/4,jh=A.H-jy-36,unit=Math.min(30,(jh-50)/6);ENDS.forEach((e,i)=>{const z={x:10+i*(jw+10),y:jy,w:jw,h:jh};tile(z,'');
   g.fillStyle=nite()?'#1d4ed8':'#bfdbfe';const fh=S.jar[i]*unit;E.rbox(g,z.x+8,z.y+jh-8-fh,jw-16,Math.max(fh,.1),6);if(fh)g.fill();
   say('-'+e,z.x+jw/2,z.y+20,A.narrow?20:24,endc(),'center',800);say(String(S.jar[i]),z.x+jw/2,z.y+jh-20,A.narrow?18:20,fg(),'center',800);hot.push({...z,jar:i})});
  say(`Word ${Math.min(S.k+1,12)} of 12`,14,A.H-14,A.narrow?12:14,fg(),'left')},
 before(y){const g=A.ctx,px=A.narrow?36:44,done=S.s>=STEMS.length;let yy=y+14;
  if(!done){const[stem]=STEMS[S.s],gap=stemEnd(stem,'',A.W/2,yy+px*.6,px,px*1.5);g.font=`800 ${px}${FONT}`;const lw=g.measureText(stem.slice(-1)).width;
   g.strokeStyle=nite()?'#fbbf24':'#b45309';g.lineWidth=3;g.beginPath();g.moveTo(gap.x-lw,yy+px*1.25);g.lineTo(gap.x,yy+px*1.25);g.stroke();say('letter before',gap.x-lw/2,yy+px*1.25+14,12,fg(),'center',700);hot.push({...gap,gapz:1})}
  yy+=px*1.25+40;const bw=(A.W-40)/2;['le','el'].forEach((e,i)=>{const z0={x:10+i*(bw+20),y:yy,w:bw,h:70},z=S.drag&&S.drag.e===e?{...z0,x:S.drag.x-bw/2,y:S.drag.y-35}:z0;tile(z,'');say('-'+e,z.x+bw/2,z.y+35,A.narrow?30:36,endc(),'center',800);hot.push({...z0,pickE:e})});
  yy+=86;say('After m, n, r, v, w: -el',A.W/2,yy,A.narrow?14:16,fg(),'center',700);yy+=26;
  const cw=(A.W-20)/2;S.made.forEach((w,i)=>say(w,10+(i%2)*cw+cw/2,yy+Math.floor(i/2)*26,A.narrow?16:18,okc(),'center',800))},
 fix(y){const g=A.ctx,px=A.narrow?20:24,gap=px*.35;let yy=y+10,n=0;
  FIX.forEach(line=>{let x=14;const toks=line.flatMap(t=>Array.isArray(t)?[t]:t.split(' '));
   toks.forEach(t=>{const wrongW=Array.isArray(t),id=wrongW?n++:-1,shown=wrongW?(S.fixed[id]?t[1]:t[0]):t;g.font=`700 ${px}${FONT}`;const w=g.measureText(shown).width;if(shown==='.')x-=gap+px*.2;
    if(x+w>A.W-14&&shown!=='.'){x=14;yy+=px*1.9}
    if(wrongW){const z={x:x-4,y:yy-px*.8,w:w+8,h:px*1.6};tile(z,S.fixed[id]?'ok':S.pickW===id?'sel':'no');hot.push({...z,slot:id})}
    say(shown,x,yy,px,wrongW&&!S.fixed[id]?noc():fg(),'left',700);x+=w+gap+(shown==='.'?0:px*.2)});yy+=px*2.6});
  if(S.pickW!=null){const[t]=slots()[S.pickW],cw=(A.W-40)/3;say(`Pick the right spelling of ${t[0]}:`,14,yy,A.narrow?14:16,fg(),'left');t[2].forEach((w,i)=>{const z={x:10+i*(cw+10),y:yy+18,w:cw,h:52};tile(z,'');say(w,z.x+cw/2,z.y+26,A.narrow?16:19,fg(),'center',800);hot.push({...z,choice:i})})}
  else say(`${Object.keys(S.fixed).length} of 6 fixed`,14,yy+10,A.narrow?14:16,fg(),'left')},
 check(y){const px=A.narrow?30:36,done=S.r>=RUNS.length,R=RUNS[Math.min(S.r,RUNS.length-1)];let yy=y+8;
  if(done){say('All 4 words checked:',A.W/2,yy+14,18);S.out.forEach((w,i)=>say(w,A.W/2,yy+48+i*34,26,okc(),'center',800));return}
  stemEnd(R.stem,'',A.W/2,yy+px*.6,px,px*1.5);yy+=px*1.3;yy+=8+E.cut(A.ctx,R.clue,A.W-40,`700 15${FONT}`).map((s,i)=>(say(s,A.W/2,yy+10+i*19,15,fg(),'center',600),19)).reduce((a,b)=>a+b,0);
  ASK5.forEach((q,i)=>{const L=E.cut(A.ctx,`${i+1}. ${q}`,A.W-44,`700 ${A.narrow?14:16}${FONT}`),h=L.length*(A.narrow?18:20)+14,z={x:10,y:yy,w:A.W-20,h};tile(z,i<S.q?'ok':i===S.q?'sel':'');
   L.forEach((s,j)=>say(s,22,z.y+16+j*(A.narrow?18:20),A.narrow?14:16,i>S.q?(nite()?'#94a3b8':'#475569'):fg(),'left',700));yy+=h+8});
  const bw=(A.W-30)/2;[[1,'Yes'],[0,'No']].forEach(([v,t],i)=>{const z={x:10+i*(bw+10),y:yy+4,w:bw,h:56};tile(z,'');say(t,z.x+bw/2,z.y+28,A.narrow?22:26,fg(),'center',800);hot.push({...z,yn:v})});
  say(`Word ${S.r+1} of 4`,14,A.H-14,A.narrow?12:14,fg(),'left')}};
const WON={same:()=>Object.keys(S.gave).length===4,jars:()=>S.k>=JARWORDS.length,before:()=>S.s>=STEMS.length,fix:()=>Object.keys(S.fixed).length===6,check:()=>S.r>=RUNS.length};
function draw(){const g=A.ctx,k=part();hot=[];g.fillStyle=nite()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='chal'){const y=top('Challenge: -le, -el, -al or -il?',1);ENDS.forEach((e,i)=>say('-'+e,A.W*(i+.5)/4,y+60,34,endc(),'center',800));return}
 const won=WON[k]();SHOW[k](top(won?DONE[A.step]:GOALS[k],won));A.fx.draw(g)}
/* ---------- pointer: drag endings and word cards, tap the rest ---------- */
const at=(p,key)=>[...hot].reverse().find(z=>z[key]!=null&&on(p,z));
function down(p){const k=part();
 if(k==='same'){const z=at(p,'end');if(z){S.drag={i:z.end,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const w=at(p,'word');if(w)giveEnd(w.word,S.end);return false}
 if(k==='jars'){if(at(p,'grab')){S.drag={x:p.x,y:p.y,x0:p.x,y0:p.y};return true}const j=at(p,'jar');if(j)jar(j.jar);return false}
 if(k==='before'){const z=at(p,'pickE');if(z){S.drag={e:z.pickE,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}return false}
 if(k==='fix'){const ch=at(p,'choice');if(ch){choose(S.pickW,ch.choice);return false}const z=at(p,'slot');if(z)tapWrong(z.slot);return false}
 if(k==='check'){const z=at(p,'yn');if(z)answer(z.yn);return false}return false}
function move(p){if(S.drag){S.drag.x=p.x;S.drag.y=p.y;A.redraw()}}
function up(p){const d=S.drag,k=part();if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12;
 if(k==='same'){const w=at(p,'word');if(far&&w)giveEnd(w.word,d.i);else if(!far)grabEnd(d.i);else A.redraw();return}
 if(k==='jars'){const j=at(p,'jar');if(far&&j)jar(j.jar);else if(far)note('Drop the word in a jar.',true);else A.redraw();return}
 if(k==='before'){if(!far||at(p,'gapz'))pick(d.e);else note('Drop the ending on the gap.',true)}}
/* ---------- buttons for every canvas action ---------- */
function controls(){if(!row)return;row.innerHTML='';const k=part(),add=(t,f,pressed)=>{const b=c.el('button',{type:'button',class:'lbtn','aria-pressed':pressed==null?null:String(!!pressed)},row,t);b.onclick=f};
 if(k==='same'&&!WON.same()){ENDS.forEach((e,i)=>{if(!Object.values(S.gave).includes(i))add(`Ending -${e}`,()=>grabEnd(i),S.end===i)});FOUR.forEach(([stem,,word],w)=>{if(S.gave[w]==null)add(`Finish: ${stem}__ (${word} picture)`,()=>giveEnd(w,S.end))})}
 if(k==='jars'&&!WON.jars())ENDS.forEach((e,i)=>add(`Jar -${e}`,()=>jar(i)));
 if(k==='before'&&!WON.before())['le','el'].forEach(e=>add(`-${e}`,()=>pick(e)));
 if(k==='fix'&&!WON.fix()){slots().forEach(([t],n)=>{if(!S.fixed[n])add(`Fix: ${t[0]}`,()=>tapWrong(n),S.pickW===n)});if(S.pickW!=null)slots()[S.pickW][0][2].forEach((w,i)=>add(`Spell it: ${w}`,()=>choose(S.pickW,i)))}
 if(k==='check'&&!WON.check()){add('Yes',()=>answer(1));add('No',()=>answer(0))}}
/* ---------- challenge ---------- */
function quiz(){turn++;const Q=QUIZ[turn%QUIZ.length],all=[[Q.a,'ok'],...Q.o],r=(turn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>score(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function score(t,a){qbox.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const msg=ok?`Yes: ${a}.`:why(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(msg)}
/* ---------- steps ---------- */
function clear(){era++;for(const x in S)delete S[x];Object.assign(S,{gave:{},end:null,drag:null,k:0,jar:[0,0,0,0],s:0,made:[],fixed:{},pickW:null,r:0,q:0,out:[],msg:null,miss:false,done:()=>{}})}
function enter(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PARTS[i];
 S.done=()=>{if(A.step===i&&!A.isDone&&WON[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e0=era;acts.forEach((f,j)=>setTimeout(()=>{if(e0===era)f()},(j+1)*ms))}
const STEPS=[
{h:'One sound, four spellings',p:INTRO[0],predict:{q:'Table and camel end with the same sound. Are they spelt the same at the end?',opts:['Yes: same sound, same spelling','No: same sound, different spellings'],ans:1},
 task:'Finish all 4 words',show:()=>demo(0,FOUR.flatMap(([,want],w)=>[()=>grabEnd(ENDS.indexOf(want)),()=>giveEnd(w,ENDS.indexOf(want))]),350),go:()=>enter(0)},
{h:'The most common ending',p:INTRO[1],predict:{q:'Which spelling of this end sound do you think is the most common?',opts:['-el','-le'],ans:1},
 task:'Sort all 12 words',show:()=>demo(1,JARWORDS.map(w=>()=>jar(ENDS.indexOf(w.slice(-2)))),250),go:()=>enter(1)},
{h:'Look at the letter before',p:INTRO[2],predict:{q:'Which ending fits after the n in tunn__?',opts:['-le: it is the most common','-el'],ans:1},
 task:'Spell all 8 words',show:()=>demo(2,STEMS.map(([,e])=>()=>pick(e)),350),go:()=>enter(2)},
{h:'-al and -il words',p:INTRO[3],task:'Fix all 6 words',show:()=>demo(3,slots().flatMap(([t],n)=>[()=>tapWrong(n),()=>choose(n,t[2].indexOf(t[1]))]),300),go:()=>enter(3)},
{h:'The spelling checker',p:INTRO[4],task:'Check all 4 words',show:()=>demo(4,RUNS.flatMap(R=>R.ans.map(v=>()=>answer(v))),300),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.done()});
FK.shell(c,{steps:STEPS,ratio:.9,tall:1.7,draw:()=>draw(),onStep:X=>{qbox.hidden=X.step!==5;row.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Spelling lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
