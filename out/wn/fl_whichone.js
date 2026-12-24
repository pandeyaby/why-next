/* Flagship - Which ball? Size and colour words that say which one (English, ages 3-4). Data: whichone_art.js. */
(()=>{const K=WHICHKIT;
VIS.reg('flagwhichone',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const {obj}=whichDraw(g,tone,K);
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const phrase=a=>'the '+[a[0],a[1],a[2]].filter(Boolean).join(' ');
const match=(o,a)=>(!a[0]||o[1]===a[0])&&(!a[1]||o[2]===a[1])&&o[0]===a[2];
const label=o=>[o[1],o[2],o[0]].filter(Boolean).join(' ');
const posName=(n,j)=>n<=2?['Left','Right'][j]:['Top left','Top right','Bottom left','Bottom right'][j];
/* ---------- pick tasks: steps 0, 1, 2 ---------- */
function pickList(s){return s===0?K.SIZE:s===1?K.COLOUR:K.TWO}
function pickIdx(s){return s===0?st.s0:s===1?st.s1:st.s2}
function bump(s){if(s===0)st.s0++;else if(s===1)st.s1++;else st.s2++}
function choose(s,j){const L=pickList(s),R=L[pickIdx(s)];if(A.step!==s||!R)return;const o=R.objs[j],a=R.ask;
if(match(o,a)){bump(s);const nx=L[pickIdx(s)];
return tell('Yes! '+phrase(a).charAt(0).toUpperCase()+phrase(a).slice(1)+'. You found it.'+(a[0]&&a[1]?' It is '+a[0]+' and it is '+a[1]+'.':'')+(nx?' Next one.':' All done!'))}
if(a[0]&&a[1]){if(o[1]===a[0])return tell('That one is '+o[1]+', but it is '+o[2]+', not '+a[1]+'. Listen for both words: '+a[0]+' and '+a[1]+'.',true);
if(o[2]===a[1])return tell('That one is '+o[2]+', but it is '+o[1]+', not '+a[0]+'. Listen for both words: '+a[0]+' and '+a[1]+'.',true);
return tell('That one is '+label(o)+'. Look for the one that is '+a[0]+' and '+a[1]+'.',true)}
if(a[0])return tell('That one is '+o[1]+', not '+a[0]+'. The size word '+a[0]+' tells which one.',true);
tell('That one is '+o[2]+', not '+a[1]+'. The colour word '+a[1]+' tells which one.',true)}
/* ---------- step 3: build ---------- */
function buildTap(w){const B=K.BUILD[st.s3];if(A.step!==3||!B)return;const want=B.order[st.built.length];
if(st.built.includes(w))return;
if(w===want){st.built.push(w);if(st.built.length===B.order.length){st.s3++;const nx=K.BUILD[st.s3],done='the '+B.order.join(' ');st.built=[];
return tell('Yes! '+done.charAt(0).toUpperCase()+done.slice(1)+'. The describing words go before the thing.'+(nx?' Next one.':' All built!'))}
return tell(w.charAt(0).toUpperCase()+w.slice(1)+'... Good. Next word?')}
if(w===B.order[2]&&st.built.length<2)return tell('Not yet. The describing words go first, then the thing. Start with '+want+'.',true);
tell('Next comes '+want+'. Say it: the '+B.order.join(' ')+'.',true)}
function buildClear(){if(A.step!==3)return;st.built=[];tell('Start again: describing words first, then the thing.')}
/* ---------- step 4: Ted ---------- */
function judgeTed(v){const T=K.TED[st.s4];if(A.step!==4||!T)return;
if(v===T.ok){st.s4++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing helpers ---------- */
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?17:19),R=wrap(t,r.w-12,px);
R.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s===0)return st.s0>=K.SIZE.length;if(s===1)return st.s1>=K.COLOUR.length;if(s===2)return st.s2>=K.TWO.length;
if(s===3)return st.s3>=K.BUILD.length;if(s===4)return st.s4>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?K.DONE[s]:null,t=s===5?'Challenge: which one?':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function progress(i,n,y0){txt((Math.min(i,n-1)+1)+' of '+n,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700})}
function askCard(a,y){const t='Give me '+phrase(a)+'.',px=A.narrow?20:24;const r={x:A.W*.08,y,w:A.W*.84,h:50};box(r,tone('card'),tone('pick'),2.5,14);
txt(t,A.W/2,y+25,{px,al:'center'});return y+50}
/* objects on a mat; 2 in a row or 4 in a 2x2 grid */
function mat(objs,y,s){const n=objs.length,cols=n<=2?n:2,rows=Math.ceil(n/cols),cw=(A.W*.9)/cols,ch=Math.min(cw*.8,A.narrow?110:130),x0=A.W*.05,h=rows*ch+12;
box({x:x0,y,w:A.W*.9,h},tone('mat'),tone('rim'),2,16);
objs.forEach((o,j)=>{const cx=x0+cw*(j%cols)+cw/2,cy=y+6+ch*Math.floor(j/cols),r=Math.min(cw*.3,ch*.36,40);
obj(o,cx,cy+ch*.5-r*.2,r);
zones.push({k:'obj',s,j,x:x0+cw*(j%cols)+3,y:cy+2,w:cw-6,h:ch-4})});
return y+h}
/* ---------- scenes ---------- */
function scenePick(s,y0){const L=pickList(s),R=L[pickIdx(s)];if(!R){txt('All found!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(pickIdx(s),L.length,y0);let y=askCard(R.ask,y0+18)+14;y=mat(R.objs,y,s);
if(s===2){const bh=50,by=Math.min(A.H-bh-6,y+12),r={x:A.W*.2,y:by,w:A.W*.6,h:bh};box(r,tone('slot'),tone('rim'),2.5,14);
txt('Basket: drop it here',A.W/2,by+bh/2,{px:A.narrow?16:18,al:'center',col:tone('soft')});zones.push({k:'basket',...r})}
if(st.drag&&st.drag.moved)obj(pickList(s)[pickIdx(s)].objs[st.drag.j],st.drag.x,st.drag.y+20,26)}
function scene3(y0){const B=K.BUILD[st.s3];if(!B){txt('All built!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s3,K.BUILD.length,y0);const o=[B.order[2]==='ball'?'ball':B.order[2],B.order[0],B.order[1]];
obj([B.order[2],B.order[0],B.order[1]],A.W/2,y0+30,34);
const sy=y0+118,n=3,gp=8,bw=(A.W-24-gp*2)/3,bh=52;
txt('the',A.W*.05,sy-14,{px:16,col:tone('soft')});
for(let j=0;j<n;j++){const r={x:12+j*(bw+gp),y:sy,w:bw,h:bh};box(r,st.built[j]?tone('goodbg'):tone('slot'),st.built[j]?tone('good'):tone('rim'),2.5,12);
if(st.built[j])txt(st.built[j],r.x+bw/2,sy+bh/2,{px:A.narrow?17:19,al:'center'})}
const ty=sy+bh+26;txt('Tap the words in order',A.W/2,ty-10,{px:A.narrow?15:17,al:'center',col:tone('soft')});
const tiles=[B.words[2],B.words[1],B.words[0]];
tiles.forEach((w,j)=>{const r={x:12+j*(bw+gp),y:ty+4,w:bw,h:58};const used=st.built.includes(w);btn(r,w,{fill:used?tone('mat'):tone('pickbg'),edge:used?tone('rim'):tone('pick'),px:A.narrow?17:19});
if(!used)zones.push({k:'word',w,...r})});
const cr={x:A.W*.3,y:ty+74,w:A.W*.4,h:46};btn(cr,'Clear',{fill:tone('card'),edge:tone('rim')});zones.push({k:'clear',...cr})}
function scene4(y0){const T=K.TED[st.s4];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s4,K.TED.length,y0);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s<=2)scenePick(s,y);else if(s===3)scene3(y);else if(s===4)scene4(y);
else{const R=K.TWO[0];askCard(R.ask,y+20);mat(R.objs,y+84,5)}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='obj'&&z.s===2)st.drag={j:z.j,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='basket'&&inside(p,z));if(z)return choose(2,d.j);return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='obj')choose(pr.s,pr.j);if(pr.k==='word')buildTap(pr.w);if(pr.k==='clear')buildClear();if(pr.k==='ted')judgeTed(pr.v);
if(pr.k==='basket')tell('Drag the thing that matches both words into the basket, or just tap it.')}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s<=2){const R=pickList(s)[pickIdx(s)];if(R)R.objs.forEach((o,j)=>add(posName(R.objs.length,j)+' '+o[0],()=>choose(s,j)))}
if(s===3&&K.BUILD[st.s3]){K.BUILD[st.s3].words.forEach(w=>{if(!st.built.includes(w))add(w,()=>buildTap(w))});add('Clear',buildClear)}
if(s===4&&K.TED[st.s4]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Describing words say which one.';
if(tag==='other')m='Look at the describing word. It tells which one: big or small, red or blue.';
if(tag==='both')m='The words pick one thing, not both. Use the describing word to choose.';
if(tag==='one')m='One word is not enough when two things share it. Listen for both words: the size and the colour.';
if(tag==='order')m='The describing words go before the thing: the big red ball.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{s0:0,s1:0,s2:0,s3:0,built:[],s4:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i<=2)pickList(i).forEach(R=>{const j=R.objs.findIndex(o=>match(o,R.ask));plan.push(()=>choose(i,j))});
if(i===3)K.BUILD.forEach(B=>B.order.forEach(w=>plan.push(()=>buildTap(w))));
if(i===4)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,110)};setTimeout(next,150)}
const STEPS=[
{h:'Big or small?',p:'A size word tells which one.',
predict:{q:'A big red ball and a small red ball. Which is the big ball?',opts:['The small red ball','The big red ball'],ans:1},
task:'Find 3 things by size',show:()=>demo(0),go:()=>begin(0)},
{h:'Which colour?',p:'A colour word tells which one.',task:'Find 3 things by colour',show:()=>demo(1),go:()=>begin(1)},
{h:'Two words: size and colour',p:'Listen for both words. Two words pick exactly one.',
predict:{q:'Two balls are big: one red, one blue. Which words pick only the red one?',opts:['The big ball','The big red ball'],ans:1},
task:'Find 3 things by size and colour',show:()=>demo(2),go:()=>begin(2)},
{h:'Put the words in order',p:'Describing words go before the thing: the big red ball.',
predict:{q:'Which is the right way to say it?',opts:['Ball big red','The big red ball'],ans:1},
task:'Build 3 phrases',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy says something about describing words. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
