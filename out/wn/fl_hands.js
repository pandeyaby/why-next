/* Flagship – Use your hands to think: gesture as you explain (Learning to Learn, ages 9-10). Five scenes and a challenge:
   drag a V-hand under the two numbers that make the blank in a + b + c = __ + c and point at the blank; run a model of
   the hands-still versus hands-free memory study for 1-word and 3-word lists; match gestures to what they show; pick words
   that say what the hands showed; and trace the key parts of two worked examples with a finger. Not flagtloud (thinking
   aloud), flagworked (studying worked examples) or lesson 06's balance visual (what = means). Data and hand drawings: hands_art.js. */
(()=>{const H=HANDKIT,{INK,PALE,YES,NO,RIM,FOCUS,TYPE,SUMS,KEPT,WORDS,MOVES,SAYS,MATCH,WORKED,ASKS,INTRO,ALT,DONE}=H;
function hint(tag){let m=H.SLIP[tag]||'Point at the parts that matter, then say what your hands showed.';
 if(tag==='addall')m='Adding all the numbers is the usual slip. The blank and the + c together must match the left side, so the blank is just the first two.';
 if(tag==='still')m='Keeping hands still made remembering harder in the study, not easier.';
 if(tag==='air')m='On the page beat above the page in the tracing study. Touch the parts as you follow them.';
 return m}
VIS.reg('flaghands',c=>{
let A,bar,chal,n=-1,tick=0,spots=[];const S={};
const SCENE=['vgroup','memory','showme','sayit','trace','chal'],now=()=>SCENE[A.step];
const hit=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,yes=()=>night()?'#86efac':YES,no=()=>night()?'#fca5a5':NO,skin=()=>night()?'#fcd9b6':'#f5c69a';
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);btns();A.redraw();S.test()}
/* ---------- scene 1: V-hand grouping ---------- */
const sum=()=>SUMS[Math.min(S.k,SUMS.length-1)];
function vAt(pair){if(S.k>=SUMS.length)return;S.v=pair;const[a,b,c3]=sum();say(pair===0?`V under ${a} and ${b}. Now point at the blank.`:`V under ${b} and ${c3}. Now point at the blank.`)}
function point(){if(S.k>=SUMS.length)return;const[a,b,c3]=sum();if(S.v==null)return say('Put the V-hand under two numbers first.',true);
 if(S.v===1){S.v=null;return say(`${b} + ${c3} = ${b+c3}, and ${b+c3} + ${c3} = ${b+2*c3}, but the left side is ${a+b+c3}. Group the two numbers that are not on the other side.`,true)}
 S.k++;S.v=null;say(`Yes: ${a} + ${b} = ${a+b}. ${a} + ${b} + ${c3} = ${a+b+c3} and ${a+b} + ${c3} = ${a+b+c3}. Both sides match.`+(S.k<SUMS.length?' Next sum.':''))}
/* ---------- scene 2: memory model ---------- */
function setLen(l){S.len=l;say(`List length: ${l} word${l>1?'s':''}.`)}
function setFree(f){S.free=f;say(f?'Hands free: the child can gesture while explaining.':'Hands still: the child keeps their hands flat on the table.')}
function runIt(){const kept=KEPT[S.len][S.free?1:0];S.log[`${S.len}${S.free?'f':'s'}`]=kept;S.last={len:S.len,free:S.free,kept};
 const all=Object.keys(S.log).length;say(`${S.len}-word list, hands ${S.free?'free':'still'}: ${kept} of ${S.len} remembered.`+(all<4?` ${4-all} more to try.`:''))}
/* ---------- scene 3: match gestures to sentences ---------- */
function takeMove(i){if(S.got[i]!=null)return say(`${MOVES[i][0]} is matched already.`,true);S.hold=i;say(`${MOVES[i][0]}: which sentence does it fit?`)}
function onSentence(j,i){if(i==null)return say('Pick a gesture first, then a sentence.',true);S.hold=null;const[s,want]=SAYS[j];
 if(want!==i)return say(`${MOVES[i][0]} shows ${MOVES[i][1]}. Does ${s} need that?`,true);S.got[i]=j;say(`Yes: ${MOVES[i][0].toLowerCase()} shows ${MOVES[i][1]}.`)}
/* ---------- scene 4: words that match the hands ---------- */
function words(j){const M=MATCH[S.m];if(!M)return;const[,ok,why]=M.opts[j];if(!ok)return say(why,true);S.m++;say(why+(S.m<MATCH.length?' Next pair of hands.':''))}
/* ---------- scene 5: trace highlighted parts in order ---------- */
const parts=()=>WORKED[Math.min(S.w,WORKED.length-1)].rows.map((r,i)=>[...r,i]).filter(r=>r[1]);
function traceTo(i){if(S.w>=WORKED.length)return;const P=parts(),want=P[S.t];if(!want)return;
 if(i!==want[2])return say(`Follow the example in order. Next is ${want[0]}.`,true);S.t++;
 if(S.t<P.length)return say(`Traced: ${want[0]}.`);const W=WORKED[S.w];S.w++;S.t=0;say(`Traced it all. ${W.rule}`+(S.w<WORKED.length?' Now the next example.':''))}
/* ---------- drawing ---------- */
function word(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${TYPE}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,x,y,w,px,al,wt){const L=H.split(A.ctx,t,w,`${wt||700} ${px}${TYPE}`),lh=px*1.25;L.forEach((s,i)=>word(s,al==='left'?x:x+w/2,y+lh/2+i*lh,px,ink(),al||'center',wt||700));return L.length*lh}
const tall=(t,w,px)=>H.split(A.ctx,t,w,`700 ${px}${TYPE}`).length*px*1.25;
function pane(z,st){const g=A.ctx,N=night();g.fillStyle={good:N?'#14532d':'#dcfce7',bad:N?'#450a0a':'#fee2e2',pick:N?'#172554':'#dbeafe'}[st]||(N?'#1e293b':'#fff');
 H.rr(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=st?2.6:1.4;g.strokeStyle={good:YES,bad:NO,pick:FOCUS}[st]||RIM;g.stroke()}
function head(t,won){const g=A.ctx,px=A.narrow?15:17,L=H.split(g,t,A.W-40,`800 ${px}${TYPE}`),h=L.length*px*1.3+14;pane({x:10,y:8,w:A.W-20,h},won?'good':'');
 L.forEach((s,i)=>word(s,20,15+px*.6+i*px*1.3,px,ink(),'left'));let y=h+12;
 if(S.msg&&!won){const ms=H.split(g,S.msg,A.W-32,`700 ${px-1}${TYPE}`).slice(0,4);ms.forEach((s,i)=>word(s,16,y+px*.5+i*(px+3),px-1,S.bad?no():yes(),'left',700));y+=ms.length*(px+3)+6}
 return y}
const ART={
 vgroup(y){const[a,b,c3]=sum(),g=A.ctx,toks=[a,'+',b,'+',c3,'=','__','+',c3],tw=Math.min(54,(A.W-30)/toks.length),x0=(A.W-tw*toks.length)/2,ty=y+40,px=A.narrow?24:30;
  toks.forEach((t,i)=>{const x=x0+i*tw+tw/2,num=typeof t==='number',blank=t==='__';if(num||blank)pane({x:x-tw*.45,y:ty-26,w:tw*.9,h:52},blank&&S.k<SUMS.length?'pick':'');
   word(blank?(S.k>=SUMS.length?String(a+b):'?'):String(t),x,ty,px)});
  const zy=ty+40,cx=i=>x0+i*tw+tw/2,zh=58;[[0,2],[2,4]].forEach(([i,j],pair)=>{const z={x:cx(i)-tw*.48,y:zy+pair*(zh+8),w:cx(j)-cx(i)+tw*.96,h:zh},on=S.v===pair&&!S.dragV;pane(z,on?'pick':'');
   if(on)H.vhand(g,z.x+z.w/2,z.y+zh*.62,30,skin());else word(`${toks[i]} and ${toks[j]}`,z.x+z.w/2,z.y+zh/2,A.narrow?13:15,ink(),'center',700);spots.push({...z,pair})});
  const by=zy+2*(zh+8)+16,home={x:A.W*.27,y:by+50};if(S.v==null||S.dragV){const p=S.dragV||home;H.vhand(g,p.x,p.y,46,skin());spots.push({x:home.x-50,y:home.y-50,w:100,h:100,grab:1});word('Drag me',home.x,home.y+48,A.narrow?12:14,ink(),'center',700)}
  const fz={x:A.W*.55,y:by,w:A.W*.4,h:100};pane(fz,'');H.finger(g,fz.x+fz.w/2,fz.y+38,38,skin());word('Point at the blank',fz.x+fz.w/2,fz.y+fz.h-14,A.narrow?12:14);spots.push({...fz,point:1});
  word(`Sum ${Math.min(S.k+1,3)} of 3`,14,A.H-16,A.narrow?13:15,ink(),'left')},
 memory(y){const g=A.ctx,px=A.narrow?13:15,cw=(A.W-30)/2;let yy=y;
  [[1,'1 word'],[3,'3 words']].forEach(([l,t],i)=>{const z={x:10+i*(cw+10),y:yy,w:cw,h:40};pane(z,S.len===l?'pick':'');word(t,z.x+cw/2,z.y+20,px);spots.push({...z,len:l})});yy+=48;
  [[0,'Hands still'],[1,'Hands free']].forEach(([f,t],i)=>{const z={x:10+i*(cw+10),y:yy,w:cw,h:40};pane(z,S.free===f?'pick':'');word(t,z.x+cw/2,z.y+20,px);spots.push({...z,free:f})});yy+=48;
  const rz={x:A.W/2-70,y:yy,w:140,h:40};pane(rz,'good');word('Run it',rz.x+70,rz.y+20,px);spots.push({...rz,run:1});yy+=54;
  const L=S.last,fx=A.W/2,fy=yy+50;g.fillStyle=skin();g.beginPath();g.arc(fx,fy-22,16,0,7);g.fill();g.fillStyle=night()?'#60a5fa':'#2563eb';H.rr(g,fx-18,fy-4,36,46,8);g.fill();
  g.strokeStyle=skin();g.lineWidth=7;g.lineCap='round';g.beginPath();if(L&&L.free){g.moveTo(fx-16,fy+6);g.lineTo(fx-40,fy-20);g.moveTo(fx+16,fy+6);g.lineTo(fx+42,fy-10)}else{g.moveTo(fx-16,fy+6);g.lineTo(fx-22,fy+40);g.moveTo(fx+16,fy+6);g.lineTo(fx+22,fy+40)}g.stroke();
  if(L){word(`Kept: ${WORDS.slice(0,L.len).map((w,i)=>i<L.kept?w:'___').join('  ')}`,fx,fy+62,px)}
  yy=fy+86;const rows=[['','still','free'],['1 word',S.log['1s'],S.log['1f']],['3 words',S.log['3s'],S.log['3f']]],tw=(A.W-20)/3;
  rows.forEach((r,ri)=>r.forEach((v,ci)=>{const z={x:10+ci*tw,y:yy+ri*30,w:tw-4,h:26};if(ri&&ci)pane(z,v==null?'':'good');word(v==null?'\u2013':ri&&ci?`${v} of ${ri===1?1:3}`:String(v),z.x+z.w/2,z.y+13,px-1)}))},
 showme(y){const px=A.narrow?13:15,lw=A.W*.44,rx=A.W*.48,ch=Math.min(92,(A.H-y-30)/4);let ly=y,ry=y;
  MOVES.forEach(([t,,ico],i)=>{if(S.got[i]!=null)return;const z0={x:10,y:ly,w:lw,h:ch},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-lw/2,y:S.drag.y-ch/2}:z0;pane(z,S.hold===i?'pick':'');
   H.glyph(A.ctx,ico,z.x+lw/2,z.y+ch*.32,Math.min(ch*.5,56),ink(),skin());para(t,z.x+5,z.y+ch*.6,lw-10,px-1);spots.push({...z0,move:i});ly+=ch+8});
  SAYS.forEach(([s],j)=>{const k=Object.keys(S.got).find(i=>S.got[i]===j),w=A.W-rx-10,z={x:rx,y:ry,w,h:ch};pane(z,k!=null?'good':'');const th=tall(s,w-12,px);
   para(s,z.x+6,z.y+(k!=null?6:(ch-th)/2),w-12,px,'left');if(k!=null)H.glyph(A.ctx,MOVES[k][2],z.x+w-26,z.y+ch-22,34,ink(),skin());spots.push({...z,sent:j});ry+=ch+8})},
 sayit(y){const M=MATCH[Math.min(S.m,MATCH.length-1)],px=A.narrow?13:15,g=A.ctx;let yy=y;const hz={x:10,y:yy,w:A.W-20,h:Math.max(64,tall(M.hands,A.W-110,px)+20)};pane(hz,'');
  H.glyph(g,M.ico,40,hz.y+hz.h/2,44,ink(),skin());para(`Hands: ${M.hands}`,70,hz.y+10,A.W-110,px,'left');yy+=hz.h+10;
  const said=S.m>=MATCH.length?M.opts.find(o=>o[1])[0]:M.said,bh=tall(`Words: ${said}`,A.W-80,px)+16;g.fillStyle=night()?'#334155':'#e2e8f0';H.rr(g,30,yy,A.W-60,bh,14);g.fill();para(`Words: ${said}`,40,yy+8,A.W-80,px,'left');yy+=bh+14;
  if(S.m>=MATCH.length)return para('All three fixed: the words now say what the hands showed.',14,yy,A.W-28,px,'left',800);
  word('Better words:',14,yy+8,px,ink(),'left');yy+=22;M.opts.forEach(([t],j)=>{const h=tall(t,A.W-50,px)+14,z={x:14,y:yy,w:A.W-28,h};pane(z,'');para(t,24,yy+7,A.W-48,px,'left');spots.push({...z,opt:j});yy+=h+8})},
 trace(y){const W=WORKED[Math.min(S.w,WORKED.length-1)],px=A.narrow?20:26,g=A.ctx,P=parts();let yy=y+6;
  if(S.w>=WORKED.length)return para('Both examples traced. Multiply or divide before you add or subtract.',14,yy,A.W-28,px-6,'left',800);
  W.rows.forEach(([t,hl],i)=>{const k=P.findIndex(r=>r[2]===i),done=hl&&k<S.t,next=hl&&k===S.t,w=Math.min(A.W-40,t.length*px*.62+40),z={x:(A.W-w)/2,y:yy,w,h:px*1.9};
   if(hl){pane(z,done?'good':next?'pick':'');word(String(k+1),z.x-14,z.y+z.h/2,A.narrow?12:14)}word(t,A.W/2,z.y+z.h/2,px);if(hl)spots.push({...z,part:i});yy+=z.h+12});
  if(S.trail.length>1){g.strokeStyle=FOCUS;g.lineWidth=5;g.lineCap='round';g.globalAlpha=.6;g.beginPath();S.trail.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.globalAlpha=1}
  word(`Example ${S.w+1} of 2: ${W.rule}`,14,A.H-18,A.narrow?13:15,ink(),'left')}};
const DONE_IF={vgroup:()=>S.k>=SUMS.length,memory:()=>Object.keys(S.log).length===4,showme:()=>Object.keys(S.got).length===MOVES.length,sayit:()=>S.m>=MATCH.length,trace:()=>S.w>=WORKED.length};
function aim(k){return{vgroup:'Group with a V, then point at the blank.',memory:'Run all four: 1 or 3 words, hands still or free.',showme:'Match each gesture to the sentence it fits.',sayit:`Hands ${Math.min(S.m+1,3)} of 3: which words match the hands?`,trace:'Trace the highlighted parts in order: 1, 2, 3.'}[k]}
function draw(){const g=A.ctx,k=now();spots=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='chal'){const y=head('Challenge: think with your hands',1);H.vhand(g,A.W*.3,y+90,60,skin());H.finger(g,A.W*.7,y+90,54,skin());return}
 const won=DONE_IF[k]();ART[k](head(won?DONE[A.step]:aim(k),won));A.fx.draw(g)}
/* ---------- pointer: drag the V-hand, gesture cards and a tracing finger; tap the rest ---------- */
const at=(p,key)=>[...spots].reverse().find(z=>z[key]!=null&&hit(p,z));
function down(p){const k=now();
 if(k==='vgroup'){if(at(p,'grab')){S.dragV={x:p.x,y:p.y};return true}const z=at(p,'pair');if(z){vAt(z.pair);return false}if(at(p,'point'))point();return false}
 if(k==='memory'){const z=[...spots].reverse().find(r=>hit(p,r));if(!z)return false;if(z.len)setLen(z.len);else if(z.free!=null)setFree(z.free);else if(z.run)runIt();return false}
 if(k==='showme'){const z=at(p,'move');if(z){S.drag={i:z.move,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const s=at(p,'sent');if(s)onSentence(s.sent,S.hold);return false}
 if(k==='sayit'){const z=at(p,'opt');if(z)words(z.opt);return false}
 if(k==='trace'){S.trail=[p];const z=at(p,'part');if(z)traceTo(z.part);return true}return false}
function move(p){const k=now();if(k==='vgroup'&&S.dragV){S.dragV={x:p.x,y:p.y};return A.redraw()}
 if(k==='trace'){S.trail.push(p);const P=parts(),want=P[S.t],z=at(p,'part');if(z&&want&&z.part===want[2])traceTo(z.part);else A.redraw();return}
 if(S.drag){S.drag.x=p.x;S.drag.y=p.y;A.redraw()}}
function up(p){const k=now();if(k==='vgroup'&&S.dragV){S.dragV=null;const z=at(p,'pair');if(z)vAt(z.pair);else say('Drop the V-hand under two numbers.',true);return}
 if(k==='trace'){S.trail=[];return A.redraw()}
 const d=S.drag;if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12,s=at(p,'sent');if(far&&s)onSentence(s.sent,d.i);else if(!far)takeMove(d.i);else A.redraw()}
/* ---------- buttons for everything on the canvas ---------- */
function btns(){if(!bar)return;bar.innerHTML='';const k=now(),add=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},bar,t);e.onclick=f};
 if(k==='vgroup'&&S.k<SUMS.length){const[a,b,c3]=sum();add(`V under ${a} and ${b}`,()=>vAt(0),S.v===0);add(`V under ${b} and ${c3}`,()=>vAt(1),S.v===1);add('Point at the blank',point)}
 if(k==='memory'){add('1 word',()=>setLen(1),S.len===1);add('3 words',()=>setLen(3),S.len===3);add('Hands still',()=>setFree(0),S.free===0);add('Hands free',()=>setFree(1),S.free===1);add('Run it',runIt)}
 if(k==='showme'){MOVES.forEach(([t],i)=>{if(S.got[i]==null)add(t,()=>takeMove(i),S.hold===i)});if(Object.keys(S.got).length<MOVES.length)SAYS.forEach(([s],j)=>add(`Put on: ${s}`,()=>onSentence(j,S.hold)))}
 if(k==='sayit'&&S.m<MATCH.length)MATCH[S.m].opts.forEach(([t],j)=>add(t,()=>words(j)));
 if(k==='trace'&&S.w<WORKED.length)parts().forEach(([t,,i],m)=>add(`Trace part ${m+1}: ${t}`,()=>traceTo(i)))}
/* ---------- challenge ---------- */
function quiz(){n++;const Q=ASKS[n%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(n+2)%3,o=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 o.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const msg=ok?`Yes: ${a}`:hint(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(msg)}
/* ---------- steps ---------- */
function wipe(){tick++;for(const x in S)delete S[x];Object.assign(S,{k:0,v:null,dragV:null,len:3,free:0,log:{},last:null,got:{},hold:null,drag:null,m:0,w:0,t:0,trail:[],msg:null,bad:false,test:()=>{}})}
function scene(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&DONE_IF[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};btns();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e=tick;acts.forEach((f,j)=>setTimeout(()=>{if(e===tick)f()},(j+1)*ms))}
const STEPS=[
{h:'Group with a V',p:INTRO[0],predict:{q:'6 + 3 + 4 = __ + 4. What goes in the blank?',opts:['13: add up all the numbers','9: the same as 6 + 3'],ans:1},
 task:'Solve all 3 sums with the V-hand',show:()=>auto(0,SUMS.flatMap(()=>[()=>vAt(0),()=>point()]),500),go:()=>scene(0)},
{h:'Hands still or hands free?',p:INTRO[1],predict:{q:'Explaining a sum while holding words in mind: which helps you remember more?',opts:['Keeping your hands still','Letting your hands move'],ans:1},
 task:'Run all four',show:()=>auto(1,[[1,0],[1,1],[3,0],[3,1]].flatMap(([l,f])=>[()=>{S.len=l;S.free=f},()=>runIt()]),300),go:()=>scene(1)},
{h:'Hands show what words miss',p:INTRO[2],task:'Match all 4 gestures',show:()=>auto(2,MOVES.flatMap((_,i)=>[()=>takeMove(i),()=>onSentence(SAYS.findIndex(s=>s[1]===i),i)]),300),go:()=>scene(2)},
{h:'Say what your hands show',p:INTRO[3],task:'Fix all 3 explanations',show:()=>auto(3,MATCH.map(M=>()=>words(M.opts.findIndex(o=>o[1]))),900),go:()=>scene(3)},
{h:'Trace it with a finger',p:INTRO[4],predict:{q:'Which helps more with harder new problems later?',opts:['Reading the example with hands in your lap','Tracing its key parts with a finger, on the page'],ans:1},
 task:'Trace both worked examples',show:()=>auto(4,WORKED.flatMap(W=>W.rows.map((r,i)=>[r,i]).filter(([r])=>r[1]).map(([,i])=>()=>traceTo(i))),450),go:()=>scene(4)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.78,tall:1.6,draw:()=>draw(),onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;btns()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Hands lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});btns()}}).start()})})();
