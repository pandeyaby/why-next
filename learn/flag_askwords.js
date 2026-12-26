/* Flagship - Ask with words: say what you want (Personal & Social, ages 3-4). Data: askwords_art.js. */
(()=>{const K=ASKWORDSKIT;
VIS.reg('flagaskwords',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const SETS=[K.SAY,K.PLEASE,K.HELP,K.WAYS,K.NOTNOW];
const cur=()=>{const R=SETS[A.step];return R?R[st.r]:null};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function fresh(){st.sel=null;st.drag=null;st.word=null;st.please=false}
function nextRound(msg){st.r++;fresh();const R=cur();tell(msg+(R?' Next one.':' All done!'))}
/* ---------- say the word ---------- */
function sayWord(w){const R=cur();if(!R||A.step!==0)return;
if(w!==R.ok)return tell('That word is \''+w+'\'. You want '+R.want+'. Say \''+R.want+'\'.',true);
nextRound('Yes! You looked at the grown-up and said \''+R.want+'\'. Now they know what you want.')}
/* ---------- add please ---------- */
function pickWord(w){const R=cur();if(!R||A.step!==1)return;
if(w!==R.word)return;st.word=w;tell('You said \''+w+'\'. Now add please. Drag please next to the word, or tap please.')}
function addPlease(){const R=cur();if(!R||A.step!==1)return;
if(!st.word)return tell('Say the word first. Tap \''+R.word+'\'.',true);
st.please=true;nextRound('Yes! \''+R.word+', please.\' That is how you ask.')}
/* ---------- help ---------- */
function pickHelp(w){const R=cur();if(!R||A.step!==2)return;
if(w!==R.ok)return tell('\''+cap(w)+'\' does not ask for help. Say \'help, please\'.',true);
nextRound('Yes! \'Help, please\' asks for help with words.')}
/* ---------- ways ---------- */
function pickWay(i){const R=cur();if(!R||A.step!==3)return;
if(i===R.ok)return nextRound('Yes! Saying \''+R.want+', please\' tells the grown-up which thing you want.');
const w=R.ways[i];
if(/Cry/.test(w))return tell('Crying does not say which thing you want. Say \''+R.want+', please\'.',true);
if(/Point/.test(w))return tell('Pointing can help, but the word says which thing you want. Say \''+R.want+', please\'.',true);
return tell('Grabbing does not ask. Say \''+R.want+', please\'.',true)}
/* ---------- not now ---------- */
function pickNow(i){const R=cur();if(!R||A.step!==4)return;
if(i===R.ok)return nextRound(R.why);
return tell('That does not help. If the answer is not now, you can wait or ask again later.',true)}
/* ---------- Ted ---------- */
function judgeTed(v){const T=K.TED[st.s5];if(A.step!==5||!T)return;
if(v===T.ok){st.s5++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing ---------- */
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?17:19),L=wrap(t,r.w-12,px);
L.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(L.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function thing(kind,x,y,s){const k=g();k.save();k.strokeStyle=tone('outline');k.lineWidth=2;k.fillStyle=tone(kind)||tone('cup');
k.beginPath();
if(kind==='milk'){k.moveTo(x-s*.45,y-s*.7);k.lineTo(x+s*.45,y-s*.7);k.lineTo(x+s*.35,y+s*.7);k.lineTo(x-s*.35,y+s*.7);k.closePath()}
else if(kind==='ball')k.arc(x,y,s*.7,0,7);
else if(kind==='book')k.rect(x-s*.55,y-s*.7,s*1.1,s*1.4);
else if(kind==='hat'){k.arc(x,y,s*.55,Math.PI,0);k.rect(x-s*.85,y,s*1.7,s*.22)}
else if(kind==='apple')k.arc(x,y,s*.65,0,7);
else if(kind==='cup'){k.moveTo(x-s*.4,y-s*.55);k.lineTo(x+s*.4,y-s*.55);k.lineTo(x+s*.3,y+s*.6);k.lineTo(x-s*.3,y+s*.6);k.closePath()}
else k.rect(x-s*.5,y-s*.6,s,s*1.2);
k.fill();k.stroke();k.restore()}
function person(x,y,s){box({x:x-s*.95,y:y-s*.7,w:s*1.9,h:s*1.5},tone('tray'),tone('person'),2.5,12);txt('grown-up',x,y,{px:15,al:'center',col:tone('ink')})}
function progress(i,n){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
function solved(){const s=A.step;if(s<5)return st.r>=SETS[s].length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: ask with words':bn||K.HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function wantScene(y0,R,line){person(A.W*.22,y0+58,52);thing(R.pic,A.W*.72,y0+62,40);

wrap(line,A.W-24,A.narrow?16:18).forEach((l,j)=>txt(l,A.W/2,y0+146+j*20,{px:A.narrow?16:18,al:'center'}))}
function cardRow(cards,y,h,kind){const n=cards.length,w=(A.W-24-(n-1)*8)/n;cards.forEach((t,i)=>{const r={x:12+i*(w+8),y,w,h};btn(r,t,{px:A.narrow?16:18});zones.push({k:kind,i,w:t,...r})})}
function sceneSay(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.SAY.length);wantScene(y0,R,'You want '+R.want+'. Say the word.');
cardRow(R.cards,y0+180,64,'word')}
function scenePlease(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.PLEASE.length);wantScene(y0,R,st.word?'Now add please.':'Say the word for '+R.want+'.');
const y=y0+180,slot={x:16,y,w:A.W*.46-8,h:64},pl={x:A.W*.54,y,w:A.W*.46-16,h:64};
box(slot,tone('card'),st.word?tone('pick'):tone('rim'),2.5,14);
txt(st.word||R.word,slot.x+slot.w/2,slot.y+32,{px:18,al:'center',col:st.word?tone('ink'):tone('soft')});
zones.push({k:'slot',...slot});
btn(pl,'please');zones.push({k:'please',...pl});
if(!st.word){const wr={x:16,y:y+76,w:A.W-32,h:56};btn(wr,'Say \''+R.word+'\'');zones.push({k:'sayword',w:R.word,...wr})}}
function sceneHelp(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.HELP.length);wrap(R.job,A.W-24,A.narrow?17:19).forEach((l,j)=>txt(l,A.W/2,y0+24+j*22,{px:A.narrow?17:19,al:'center'}));
txt('How do you ask for help?',A.W/2,y0+78,{px:A.narrow?16:18,al:'center',col:tone('soft')});
cardRow(R.cards,y0+104,64,'help')}
function sceneWays(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.WAYS.length);wantScene(y0,R,'You want '+R.want+'. Which way tells them?');
R.ways.forEach((t,i)=>{const r={x:16,y:y0+180+i*62,w:A.W-32,h:54};btn(r,t,{px:A.narrow?16:18});zones.push({k:'way',i,...r})})}
function sceneNow(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.NOTNOW.length);const L=wrap(R.s,A.W-40,A.narrow?16:18);L.forEach((l,j)=>txt(l,A.W/2,y0+20+j*22,{px:A.narrow?16:18,al:'center'}));
const top=y0+20+L.length*22+12;R.opts.forEach((t,i)=>{const r={x:16,y:top+i*62,w:A.W-32,h:54};btn(r,t,{px:A.narrow?16:18});zones.push({k:'now',i,...r})})}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
txt('Ted says:',28,y0+8,{px:13,col:tone('soft')});
const L=wrap('"'+T.s+'"',A.W-48,A.narrow?16:18),bh=L.length*23+20;box({x:16,y:y0+22,w:A.W-32,h:bh},tone('card'),tone('line'),2,16);
L.forEach((l,q)=>txt(l,28,y0+22+20+q*23,{px:A.narrow?16:18}));progress(st.s5,K.TED.length);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)sceneSay(y);else if(s===1)scenePlease(y);else if(s===2)sceneHelp(y);else if(s===3)sceneWays(y);else if(s===4)sceneNow(y);else if(s===5)scene5(y);
else txt('Ask with words',A.W/2,y+30,{px:18,al:'center'});
if(st.drag&&st.drag.moved){const r={x:st.drag.x-50,y:st.drag.y-26,w:100,h:52};btn(r,'please')}
A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='please'&&A.step===1)st.drag={x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='slot'&&inside(p,z));if(z){addPlease();return}return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='word')sayWord(pr.w);if(pr.k==='sayword')pickWord(pr.w);
 if(pr.k==='please')addPlease();if(pr.k==='help')pickHelp(pr.w);if(pr.k==='way')pickWay(pr.i);if(pr.k==='now')pickNow(pr.i);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
const R=cur();
if(s===0&&R)R.cards.forEach(w=>add('Say '+w,()=>sayWord(w)));
if(s===1&&R){if(!st.word)add('Say '+R.word,()=>pickWord(R.word));else add('Add please',()=>addPlease())}
if(s===2&&R)R.cards.forEach(w=>add(cap(w),()=>pickHelp(w)));
if(s===3&&R)R.ways.forEach((w,i)=>add(w,()=>pickWay(i)));
if(s===4&&R)R.opts.forEach((w,i)=>add(w,()=>pickNow(i)));
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Ask with words: say the word for the thing you want, and add please.';
if(tag==='cry')m='Crying does not say which thing you want. Say the word, and add please.';
if(tag==='point')m='Pointing can help, but the word says which thing you want.';
if(tag==='grab')m='Grabbing does not ask. Say the word, and add please.';
if(tag==='look')m='Look at the person before you ask, so they know you are talking to them.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{r:0,s5:0,msg:null,oops:false,sel:null,drag:null,press:null,word:null,please:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAYS[i]);A.cv.setAttribute('aria-label',K.SAYS[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)K.SAY.forEach(R=>plan.push(()=>sayWord(R.ok)));
if(i===1)K.PLEASE.forEach(R=>{plan.push(()=>pickWord(R.word));plan.push(()=>addPlease())});
if(i===2)K.HELP.forEach(R=>plan.push(()=>pickHelp(R.ok)));
if(i===3)K.WAYS.forEach(R=>plan.push(()=>pickWay(R.ok)));
if(i===4)K.NOTNOW.forEach(R=>plan.push(()=>pickNow(R.ok)));
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,120)};setTimeout(next,150)}
const STEPS=[
{h:'Say the word',p:'Look at the grown-up and say the word for the thing you want.',
predict:{q:'You want milk. What tells the grown-up?',opts:['Saying \'milk\'','Crying'],ans:0},
task:'Say the word for 3 things you want',show:()=>demo(0),go:()=>begin(0)},
{h:'Add please',p:'Say the word, then add please.',
predict:{q:'You want the ball. Which words ask for it?',opts:['Ball, please','Ball!'],ans:0},
task:'Add please to 3 words',show:()=>demo(1),go:()=>begin(1)},
{h:'Help, please',p:'When something is hard, ask for help with words.',task:'Ask for help 3 times',show:()=>demo(2),go:()=>begin(2)},
{h:'Words, not crying',p:'Crying, pointing or grabbing does not say which thing you want.',
predict:{q:'Does crying tell the grown-up which thing you want?',opts:['Yes, crying tells them','No, a word tells them'],ans:1},
task:'Pick the way that tells them, 3 times',show:()=>demo(3),go:()=>begin(3)},
{h:'Not now',p:'If the answer is not now, wait or ask again later.',task:'Choose what to do 3 times',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted says something about asking with words. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
