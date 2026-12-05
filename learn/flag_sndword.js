/* Flagship – Sound words: buzz, splash and pop (English, ages 4-5; onomatopoeia). Five scenes and a challenge: put each
   sound word on the thing that makes it; sort naming words (duck, drum, snake) from the sound words that go with them
   (quack, boom, hiss); pick a big word for a loud sound and a small word for a quiet one; tap children from four
   countries to see four words for one dog's bark, then say which is right; and put a sound word in each part of a
   walk story to read aloud. Not flagears (telling real sounds apart), flagvoxsnd (voice sounds), flagsongrhyme or
   flagallit (sounds inside words). Pictures: sndword_art.js. */
(()=>{const W=SWKIT,{PAIRS,KINDS,KBINS,SIZES,WORLD,WOPTS,WALK,ASKS,INTRO,ALT,DONE,INK,CHALK,YES,NO,LINE,BLUE,FACE}=W;
/* one reply for each kind of slip */
function hint(tag){let m='A sound word sounds like the thing that makes the sound.';
 if(tag==='name')m='That word is the name of a thing. A sound word copies the sound, like buzz or splash.';
 if(tag==='match')m='That is the sound of something else. Say the word out loud: does it sound like this thing?';
 if(tag==='size')m='A big, loud sound needs a big, loud word. A small, quiet sound needs a small word.';
 if(tag==='lang')m='People in other places copy the same sound with their own words. They are all right.';
 if(tag==='dogs')m='Dogs bark the same way everywhere. Only the word people use to copy the bark is different.';
 return m}
VIS.reg('flagsndword',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,epoch=0,grab=null,spots=[];const S={};
const PART=['match','kind','size','world','walk','quiz'];
const night=()=>A.col.dark,within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function speak(msg,bad){S.line=msg;S.oops=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);pads();A.redraw();S.check()}
/* ---------- matching scenes (match, walk): word chip w onto picture t ---------- */
const SET=()=>A.step===0?PAIRS:WALK,ORDER=()=>A.step===0?[1,3,0,2]:[2,0,3,1];
const chip=i=>SET()[i][1],freeChip=()=>ORDER().find(i=>!S.got[i]);
function drop(w,t){const L=SET();if(w==null||S.got[w]||t==null)return;if(S.got[t]){S.sel=null;return speak(`The ${L[t][0].toLowerCase()} already has its word.`,true)}
 if(w!==t){S.bad=t;S.sel=null;return speak(A.step===0?`${chip(w)} is the sound a ${L[w][0]} makes, not a ${L[t][0]}.`:`${chip(w)} is the sound of ${L[w][0].toLowerCase()}. ${L[t][0]} goes ${chip(t)}.`,true)}
 S.got[w]=1;S.bad=null;S.sel=null;speak(A.step===0?`A ${L[w][0]} goes ${chip(w)}!`:`${L[w][0]}: ${chip(w)}, ${chip(w)}!`,false)}
/* ---------- naming word or sound word ---------- */
const nextCard=()=>KINDS.findIndex((_,i)=>S.bin[i]==null);
function sort(i,b){if(i==null||i<0||S.bin[i]!=null)return;const [w,kind,mate]=KINDS[i];
 if(b!==kind){S.bad=i;S.sel=null;return speak(kind?`${w} is not a thing you can point to. It copies the sound a ${mate} makes.`:`${w} is the name of a thing. The sound it makes is ${mate}.`,true)}
 S.bin[i]=b;S.bad=null;S.sel=null;speak(kind?`${w} copies a sound.`:`${w} names a thing.`,false)}
/* ---------- big sound, big word ---------- */
function pick(loud){const z=SIZES[S.k];if(!z)return;const [,label,big,lw,qw]=z;
 if(!!loud!==!!big){S.bad=loud?'loud':'quiet';return speak(big?`${label}: that is a loud sound. ${qw} is too small. ${hint('size')}`:`${label}: that is a quiet sound. ${lw} is too big. ${hint('size')}`,true)}
 S.bad=null;S.k++;speak(`${label}: ${big?lw:qw}!`,false)}
/* ---------- one bark, four words ---------- */
function hear(i){const p=WORLD[i];if(!p)return;S.heard[i]=1;S.bad=null;speak(`In ${p[0]}, people say a dog goes ${p[1]}.`,false)}
function judge(j){if(Object.keys(S.heard).length<4)return speak('Tap all four children first.',true);const [t,tag]=WOPTS[j];
 if(tag!=='ok'){S.bad=j;return speak(hint(tag),true)}S.right=1;S.bad=null;speak('Yes! Each word copies the same bark.',false)}
/* ---------- drawing ---------- */
function tile(r,mode){const g=A.ctx,N=night();g.fillStyle={bad:N?'#450a0a':'#fee2e2',good:N?'#14532d':'#dcfce7',sel:N?'#172554':'#dbeafe'}[mode]||(N?'#1e293b':'#ffffff');
 W.rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={bad:NO,good:YES,sel:BLUE}[mode]||LINE;g.lineWidth=mode?3.5:1.5;g.stroke()}
function say(t,x,y,w,size,col,weight){const g=A.ctx,f=`${weight||800} ${size}${FACE}`,rows=W.split(g,t,w-10,f).slice(0,3);g.font=f;g.fillStyle=col||(night()?CHALK:INK);g.textAlign='center';g.textBaseline='top';
 rows.forEach((s,k)=>g.fillText(s,x,y+k*(size+4)));return rows.length*(size+4)}
function mid(t,r,size,col){const g=A.ctx,n=W.split(g,t,r.w-10,`800 ${size}${FACE}`).slice(0,3).length;say(t,r.x+r.w/2,r.y+(r.h-n*(size+4))/2+2,r.w,size,col)}
function top(t,won){const g=A.ctx,N=night(),fs=A.narrow?17:20,f=`800 ${fs}${FACE}`,rows=W.split(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');W.rr(g,10,8,A.W-20,h,14);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?CHALK:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((s,k)=>g.fillText(s,20,16+k*fs*1.3));let y=h+14;
 if(S.line&&!won){const f2=`700 ${fs-2}${FACE}`,r2=W.split(g,S.line,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.oops?(N?'#fca5a5':NO):(N?'#86efac':YES);r2.forEach((s,k)=>g.fillText(s,16,y+k*(fs+2)));y+=r2.length*(fs+2)+6}
 return y}
function matcher(y){const g=A.ctx,N=night(),L=SET(),O=ORDER(),gap=10,cols=A.narrow?2:4,rows=4/cols,chipH=A.narrow?64:62,chipRows=A.narrow?2:1,base=A.H-chipRows*(chipH+gap)-4;
 const tw=(A.W-20-gap*(cols-1))/cols,th=Math.min((base-y-14)/rows-gap,A.narrow?190:200);
 L.forEach((it,t)=>{const r={x:10+(t%cols)*(tw+gap),y:y+4+Math.floor(t/cols)*(th+gap),w:tw,h:th};tile(r,S.got[t]?'good':S.bad===t?'bad':grab&&within(grab,r)?'sel':'');
  const room=r.h-(A.narrow?70:68),ps=Math.min(r.w*.6,room);W.pic(g,r.x+r.w/2,r.y+6+room/2,ps,it[2],N);say(A.step===0?`a ${it[0]}`:it[0],r.x+r.w/2,r.y+r.h-(A.narrow?62:60),r.w,A.narrow?15:16,null,700);
  say(S.got[t]?it[1]:'?',r.x+r.w/2,r.y+r.h-(A.narrow?38:36),r.w,A.narrow?22:24,S.got[t]?(N?'#86efac':YES):LINE);spots.push({...r,spot:t})});
 const cw=(A.W-20-gap*(4/chipRows-1))/(4/chipRows);O.forEach((w,n)=>{if(S.got[w])return;const home={x:10+(n%(4/chipRows))*(cw+gap),y:base+Math.floor(n/(4/chipRows))*(chipH+gap),w:cw,h:chipH};let r=home;
  if(grab&&grab.w===w)r={...home,x:grab.x-cw/2,y:grab.y-chipH/2};tile(r,S.sel===w?'sel':'');mid(chip(w),r,A.narrow?22:24,N?'#93c5fd':BLUE);if(!grab)spots.push({...home,chip:w})})}
function sorter(y){const g=A.ctx,gap=10,bh=A.narrow?110:96,top2=A.H-bh-6,bw=(A.W-30)/2;
 KBINS.forEach((label,b)=>{const r={x:10+b*(bw+10),y:top2,w:bw,h:bh};tile(r,grab&&within(grab,r)?'sel':'');say(label,r.x+r.w/2,r.y+10,r.w,A.narrow?16:18);
  const got=KINDS.filter((_,i)=>S.bin[i]===b).map(k=>k[0]).join(', ');if(got)say(got,r.x+r.w/2,r.y+44,r.w,A.narrow?17:18,night()?'#86efac':YES);spots.push({...r,bin:b,tap:()=>sort(S.sel!=null?S.sel:nextCard(),b)})});
 const cw=(A.W-20-gap*2)/3,ch=Math.min(A.narrow?130:110,(top2-y-20)/2-gap);KINDS.forEach(([w],i)=>{if(S.bin[i]!=null)return;const home={x:10+(i%3)*(cw+gap),y:y+4+Math.floor(i/3)*(ch+gap),w:cw,h:ch};let r=home;
  if(grab&&grab.c===i)r={...home,x:grab.x-cw/2,y:grab.y-ch/2};tile(r,S.bad===i?'bad':S.sel===i?'sel':'');mid(w,r,A.narrow?24:26);if(!grab)spots.push({...home,card:i})})}
function sizer(y){const g=A.ctx,N=night(),z=SIZES[Math.min(S.k,SIZES.length-1)],end=S.k>=SIZES.length,optH=A.narrow?120:100,base=A.H-optH-8;
 const ps=Math.min(base-y-60,A.W*.5,220);W.pic(g,A.W/2,y+10+ps/2,ps,z[0],N);say(end?'All four done':z[1],A.W/2,y+ps+18,A.W-30,A.narrow?18:20);
 SIZES.forEach((_,j)=>{g.fillStyle=j<S.k?YES:(N?'#334155':'#cbd5e1');g.beginPath();g.arc(24+j*24,y+12,8,0,7);g.fill()});if(end)return;
 const bw=(A.W-30)/2,flip=S.k%2===1;[[1,z[3]],[0,z[4]]].forEach(([loud,w],n)=>{const col=flip?1-n:n,r={x:10+col*(bw+10),y:base,w:bw,h:optH};tile(r,S.bad===(loud?'loud':'quiet')?'bad':'');
  mid(w,r,loud?(A.narrow?40:46):(A.narrow?16:18),N?'#93c5fd':BLUE);spots.push({...r,tap:()=>pick(loud)})})}
function globe(y){const g=A.ctx,N=night(),heard=Object.keys(S.heard).length,ask=heard===4&&!S.right,optH=ask?(A.narrow?3*58:3*48):0,gap=8;
 const ds=Math.min(A.W*.3,110);W.dog(g,A.W/2-ds*.1,y+ds*.62,ds,N);g.strokeStyle=LINE;g.lineWidth=2.5;[0,1,2].forEach(n=>{g.beginPath();g.arc(A.W/2+ds*.42,y+ds*.24,10+n*8,-.7,.7);g.stroke()});
 const cols=A.narrow?2:4,kw=(A.W-20-gap*(cols-1))/cols,area=A.H-optH-(y+ds*.7)-10,kh=Math.min(area/(4/cols)-gap,190);
 WORLD.forEach(([place,word,shirt],i)=>{const r={x:10+(i%cols)*(kw+gap),y:y+ds*.7+Math.floor(i/cols)*(kh+gap),w:kw,h:kh};tile(r,S.heard[i]?'good':'');const ks=Math.min(kh*.62,kw*.8);
  W.kid(g,r.x+r.w*.32,r.y+kh-28,ks,shirt);say(place,r.x+r.w/2,r.y+kh-26,r.w,A.narrow?15:16,null,700);
  const bx=r.x+r.w*.56,bw=r.w*.42,by=r.y+10,bh=Math.min(54,kh*.34);g.fillStyle=N?'#0f172a':'#ffffff';g.strokeStyle=N?CHALK:INK;g.lineWidth=2;W.rr(g,bx,by,bw,bh,12);g.fill();g.stroke();
  g.beginPath();g.moveTo(bx+10,by+bh);g.lineTo(bx-4,by+bh+12);g.lineTo(bx+22,by+bh);g.fill();
  mid(S.heard[i]?word:'?',{x:bx,y:by,w:bw,h:bh},A.narrow?16:18,S.heard[i]?(N?'#86efac':YES):LINE);spots.push({...r,tap:()=>hear(i)})});
 if(ask)WOPTS.forEach(([t],j)=>{const r={x:10,y:A.H-optH+j*(optH/3),w:A.W-20,h:optH/3-8};tile(r,S.bad===j?'bad':'');mid(t,r,A.narrow?15:17);spots.push({...r,tap:()=>judge(j)})})}
const GOAL={match:()=>A.step===0&&Object.keys(S.got).length===4,kind:()=>nextCard()<0,size:()=>S.k>=SIZES.length,world:()=>!!S.right,walk:()=>A.step===4&&Object.keys(S.got).length===4};
const ASK={match:()=>'Which thing makes this sound?',kind:()=>'Does it name a thing, or copy a sound?',size:()=>`Loud or quiet? (${Math.min(S.k+1,4)} of 4)`,
 world:()=>Object.keys(S.heard).length<4?`Tap each child (${Object.keys(S.heard).length} of 4)`:'Which word is right?',walk:()=>'Which sound goes with each part of the walk?'};
function paint(){const g=A.ctx,k=PART[A.step];spots=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: sound words',1),s=Math.min((A.H-y)*.5,A.W*.28,150);W.pic(g,A.W*.25,y+(A.H-y)/2,s,'bee',night());W.pic(g,A.W*.5,y+(A.H-y)/2,s,'balloon',night());W.pic(g,A.W*.75,y+(A.H-y)/2,s,'clock',night());return}
 const won=GOAL[k](),y=top(won?DONE[A.step]:ASK[k](),won);if(k==='match'||k==='walk')matcher(y);if(k==='kind')sorter(y);if(k==='size')sizer(y);if(k==='world')globe(y);A.fx.draw(g)}
/* ---------- pointer: drag a word to a picture or a box; tap anything ---------- */
function down(p){const z=[...spots].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.chip!=null||z.card!=null){grab={w:z.chip,c:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.spot!=null){if(S.sel!=null)drop(S.sel,z.spot);else speak('Tap a word first, then the picture it goes with.',false);return false}if(z.tap)z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const h=grab;grab=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<=12;
 if(h.w!=null){if(tap){S.sel=h.w;return speak(`${chip(h.w)}: now tap the thing that makes it.`,false)}const z=spots.find(r=>r.spot!=null&&within(p,r));if(z)drop(h.w,z.spot);else A.redraw();return}
 if(tap){S.sel=h.c;return speak(`${KINDS[h.c][0]}: now tap a box.`,false)}const z=spots.find(r=>r.bin!=null&&within(p,r));if(z)sort(h.c,z.bin);else A.redraw()}
/* ---------- a button for every action ---------- */
function pads(){if(!ctl)return;ctl.innerHTML='';const k=PART[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='match'||k==='walk'){const w=S.sel!=null?S.sel:freeChip();if(w!=null)SET().forEach((it,t)=>{if(!S.got[t])add(`${chip(w)} \u2192 ${it[0]}`,()=>drop(w,t))})}
 if(k==='kind'){const i=S.sel!=null?S.sel:nextCard();if(i>=0)KBINS.forEach((b,n)=>add(`${KINDS[i][0]}: ${b.toLowerCase()}`,()=>sort(i,n)))}
 if(k==='size'&&SIZES[S.k]){add(SIZES[S.k][3],()=>pick(1));add(SIZES[S.k][4],()=>pick(0))}
 if(k==='world'){WORLD.forEach((p,i)=>add(`Child from ${p[0]}`,()=>hear(i)));if(Object.keys(S.heard).length===4&&!S.right)WOPTS.forEach(([t],j)=>add(t,()=>judge(j)))}}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>score(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function score(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Yes: ${a}!`:hint(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function clear(){epoch++;grab=null;for(const k in S)delete S[k];Object.assign(S,{got:{},sel:null,bad:null,bin:{},k:0,heard:{},right:0,line:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Words that copy sounds',p:INTRO[0],predict:{q:'Which word sounds like a bee?',opts:['bee','buzz'],ans:1},task:'Give each thing its sound word',
 show:()=>play(0,[()=>drop(1,0),()=>drop(0,0),()=>drop(1,1),()=>drop(2,2),()=>drop(3,3)],600),go:()=>begin(0)},
{h:'Name or sound?',p:INTRO[1],task:'Sort all six words',
 show:()=>play(1,[()=>sort(1,0),()=>sort(0,0),()=>sort(1,1),()=>sort(2,0),()=>sort(3,1),()=>sort(4,0),()=>sort(5,1)],450),go:()=>begin(1)},
{h:'Big sound, big word',p:INTRO[2],predict:{q:'A big wave hits the rocks. Which word fits?',opts:['drip','SPLASH'],ans:1},task:'Pick a word for all four',
 show:()=>play(2,[()=>pick(0),()=>pick(1),()=>pick(0),()=>pick(1),()=>pick(0)],600),go:()=>begin(2)},
{h:'One bark, four words',p:INTRO[3],predict:{q:'Do dogs in Spain bark in a different way?',opts:['Yes, they say guau','No, only the word is different'],ans:1},task:'Tap all four children, then answer',
 show:()=>play(3,[()=>hear(0),()=>hear(1),()=>hear(2),()=>hear(3),()=>judge(1),()=>judge(0)],550),go:()=>begin(3)},
{h:'A sound walk',p:INTRO[4],task:'Put a sound word in each part',
 show:()=>play(4,[()=>drop(2,1),()=>drop(0,0),()=>drop(1,1),()=>drop(2,2),()=>drop(3,3)],600),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Sound words lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});pads()}}).start()})})();
