/* Flagship - How many words? One clap for each word (English, ages 3-4). Data: clapwords_art.js. */
(()=>{const K=CLAPKIT;
VIS.reg('flagclapwords',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const {clapMark,picture}=clapDraw(g,tone,K);
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const words=W=>W.join(' ');
/* ---------- step 0: tap each word in order ---------- */
function clapNext(i){const S=K.SAYS0[st.s0];if(A.step!==0||!S)return;
if(i<st.c0)return tell('"'+S.w[i]+'" already got its clap. Tap the next word.',true);
if(i>st.c0)return tell('Start at the left. The next word is "'+S.w[st.c0]+'". Words go in order, from left to right.',true);
st.c0++;const w=S.w[i];
if(st.c0===S.w.length){st.s0++;st.c0=0;const nx=K.SAYS0[st.s0];
return tell('Clap! '+S.w.length+' claps for '+S.w.length+' words: '+words(S.w)+'.'+(nx?' Next: '+words(nx.w)+'.':' You clapped every sentence!'))}
tell('Clap! "'+w+'" is word '+st.c0+'. Next word: "'+S.w[st.c0]+'".')}
/* ---------- step 1: each word gets its own clap box ---------- */
function putBox(card,box){const S=K.SAYS1[st.s1];if(A.step!==1||!S)return;
if(st.box[box]!=null)return tell('That box already has "'+S.w[st.box[box]]+'". Pick an empty box.',true);
if(box!==card){const a=S.w[card],b=S.w[box];return tell('"'+a+'" is word '+(card+1)+'. Box '+(box+1)+' is for "'+b+'". Put each word in its own box, in order.',true)}
st.box[box]=card;st.sel=null;const left=S.w.length-st.box.filter(v=>v!=null).length;
if(left===0){st.s1++;const nx=K.SAYS1[st.s1];st.box=nx?nx.w.map(()=>null):[];
return tell('Yes! '+S.w.length+' words, '+S.w.length+' boxes, '+S.w.length+' claps: '+words(S.w)+'.'+(nx?' Next: '+words(nx.w)+'.':' Every word got its own clap!'))}
tell('"'+S.w[card]+'" gets box '+(box+1)+'. '+left+' word'+(left>1?'s':'')+' left.')}
function skipLittle(){const S=K.SAYS1[st.s1];if(!S)return;const rest=S.w.filter((w,i)=>st.box[i]==null);
const little=rest.filter(w=>K.SMALL.includes(w.toLowerCase()));
if(!little.length)return tell('No little words are left. Every word left gets a box.');
tell('"'+little[0]+'" is a little word, but it is still a word. It gets a clap too.',true)}
/* ---------- step 2: one word or more ---------- */
function judgeOne(n){const O=K.ONE[st.s2];if(A.step!==2||!O)return;
if(n===O.n){st.s2++;const nx=K.ONE[st.s2];return tell('Yes! "'+O.w+'" is '+(O.n===1?'one word: one clap.':'more than one word: '+O.n+' words, '+O.n+' claps.')+(nx?'':' All done!'))}
if(O.n===1)return tell('Listen to the beats: '+beat(O)+'. Those are beats inside one word. "'+O.w+'" is one word, so it gets one clap.',true);
tell('"'+O.w+'" is '+O.n+' words: '+O.w.split(' ').join(' / ')+'. Clap once for each word.',true)}
function beat(O){const b={butterfly:'but-ter-fly',elephant:'el-e-phant',banana:'ba-na-na'};return b[O.w]||O.w}
/* ---------- step 3: how many words ---------- */
function countPick(n){const C=K.COUNT[st.s3];if(A.step!==3||!C)return;const want=C.w.length,txt=words(C.w);
if(n===want){st.s3++;const nx=K.COUNT[st.s3];return tell('Yes! '+txt.split(' ').join(' / ')+': '+want+' word'+(want>1?'s':'')+', '+want+' clap'+(want>1?'s':'')+'.'+(nx?'':' You counted them all!'))}
const beats=C.w.reduce((s,w)=>s+syl(w),0),little=C.w.filter(w=>K.SMALL.includes(w.toLowerCase())).length;
if(n===beats&&beats!==want)return tell('That counts beats. '+C.w.filter(w=>syl(w)>1).map(w=>w.toLowerCase()+' is '+beat({w:w.toLowerCase()})).join(', ')+'. Count words, not beats: '+txt.split(' ').join(' / ')+' is '+want+'.',true);
if(n<want&&little)return tell('Did you miss a little word? Little words like a, the, is, and and my count too. '+txt.split(' ').join(' / ')+' is '+want+' words.',true);
tell(n<want?'Count again, slowly: '+txt.split(' ').join(' / ')+'. That is '+want+'.':'That is too many. Clap once for each word: '+txt.split(' ').join(' / ')+' is '+want+'.',true)}
function syl(w){w=w.toLowerCase();return {butterfly:3,elephant:3,banana:3}[w]||1}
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
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?K.DONE[s]:null,t=s===5?'Challenge: how many words?':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function solved(){const s=A.step;if(s===0)return st.s0>=K.SAYS0.length;if(s===1)return st.s1>=K.SAYS1.length;if(s===2)return st.s2>=K.ONE.length;if(s===3)return st.s3>=K.COUNT.length;if(s===4)return st.s4>=K.TED.length;return false}
/* ---------- scenes ---------- */
function scene0(y0){const S=K.SAYS0[st.s0];if(!S){txt('3 sentences clapped',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
txt((st.s0+1)+' of '+K.SAYS0.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const ph=Math.min(110,A.H*.2);picture(S.pic,A.W/2,y0+ph/2+6,ph*1.1);
const n=S.w.length,gp=8,cw=Math.min(120,(A.W-24-gp*(n-1))/n),ch=Math.max(64,Math.min(84,(A.H-y0-ph-150))),cy=y0+ph+22,x0=(A.W-(cw*n+gp*(n-1)))/2;
S.w.forEach((w,i)=>{const r={x:x0+i*(cw+gp),y:cy,w:cw,h:ch},done=i<st.c0;box(r,done?tone('goodbg'):tone('card'),done?tone('good'):i===st.c0?tone('pick'):tone('rim'),i===st.c0&&!done?3.5:2,14);
txt(w,r.x+cw/2,r.y+ch*.36,{px:A.narrow?19:22,al:'center'});clapMark(r.x+cw/2,r.y+ch*.74,ch*.42,done);zones.push({k:'w0',i,...r})});
txt('Claps: '+st.c0,A.W/2,cy+ch+24,{px:A.narrow?17:19,al:'center',col:tone('soft')})}
function scene1(y0){const S=K.SAYS1[st.s1];if(!S){txt('Every word got a clap',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
txt((st.s1+1)+' of '+K.SAYS1.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const ph=Math.min(80,A.H*.15);picture(S.pic,A.W*.14,y0+ph/2+8,ph*1.1);
wrap('"'+words(S.w)+'"',A.W*.66,A.narrow?18:21).forEach((l,i)=>txt(l,A.W*.27,y0+26+i*24,{px:A.narrow?18:21}));
const n=S.w.length,gp=6,bw=(A.W-24-gp*(n-1))/n,bh=Math.max(58,Math.min(76,bw*1.1)),by=y0+ph+26;
for(let j=0;j<n;j++){const r={x:12+j*(bw+gp),y:by,w:bw,h:bh},v=st.box[j];box(r,v!=null?tone('goodbg'):tone('slot'),v!=null?tone('good'):tone('rim'),2,10);
txt(String(j+1),r.x+bw/2,r.y+12,{px:12,al:'center',col:tone('soft'),wt:700});if(v!=null)txt(S.w[v],r.x+bw/2,r.y+bh*.6,{px:Math.min(A.narrow?15:17,bw*.34),al:'center'});zones.push({k:'box',j,...r})}
const rest=S.w.map((w,i)=>i).filter(i=>!st.box.includes(i)),cols=Math.min(3,rest.length),cwd=(A.W-24-gp*(cols-1))/Math.max(1,cols),chh=54,top=by+bh+14;
rest.forEach((i,q)=>{const r={x:12+(q%cols)*(cwd+gp),y:top+Math.floor(q/cols)*(chh+gp),w:cwd,h:chh};box(r,st.sel===i?tone('pickbg'):tone('card'),tone('pick'),st.sel===i?3.5:2.5,12);
txt(S.w[i],r.x+cwd/2,r.y+chh/2,{px:A.narrow?17:19,al:'center'});zones.push({k:'card',i,...r})});
const rows=Math.ceil(rest.length/Math.max(1,cols)),ly=top+rows*(chh+gp)+4,lr={x:A.W*.12,y:ly,w:A.W*.76,h:48};
if(ly+48<A.H-4){btn(lr,'Skip the little words?',{fill:tone('card'),edge:tone('rim'),px:A.narrow?15:17});zones.push({k:'skip',...lr})}
if(st.drag&&st.drag.moved)txt(S.w[st.drag.i],st.drag.x,st.drag.y-22,{px:20,al:'center',col:tone('pick')})}
function scene2(y0){const O=K.ONE[st.s2];if(!O){txt('6 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
txt((st.s2+1)+' of '+K.ONE.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const ph=Math.min(120,(A.H-y0)*.3);picture(O.pic,A.W/2,y0+ph/2+10,ph*1.2);
txt(O.w,A.W/2,y0+ph+34,{px:A.narrow?24:28,al:'center'});
const labs=['One word','Two words','Three words'],bh=52,by=y0+ph+58;
labs.forEach((t,i)=>{const r={x:A.W*.1,y:by+i*(bh+8),w:A.W*.8,h:bh};btn(r,t,{px:19});zones.push({k:'one',n:i+1,...r})})}
function scene3(y0){const C=K.COUNT[st.s3];if(!C){txt('5 counted',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
txt((st.s3+1)+' of '+K.COUNT.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const ph=Math.min(100,(A.H-y0)*.22);picture(C.pic,A.W/2,y0+ph/2+8,ph*1.15);
const n=C.w.length,gp=6,cw=Math.min(110,(A.W-24-gp*(n-1))/n),x0=(A.W-(cw*n+gp*(n-1)))/2,wy=y0+ph+18,wh=50;
C.w.forEach((w,i)=>{const r={x:x0+i*(cw+gp),y:wy,w:cw,h:wh};box(r,tone('card'),tone('line'),2,10);txt(w,r.x+cw/2,r.y+wh/2,{px:Math.min(A.narrow?17:19,cw*.3),al:'center'})});
txt('How many words? Tap the number.',A.W/2,wy+wh+22,{px:A.narrow?16:18,al:'center',col:tone('soft')});
const nw=6,bw=(A.W-24-gp*(nw-1))/nw,by=wy+wh+40,bh=Math.max(54,Math.min(66,A.H-by-10));
for(let j=1;j<=nw;j++){const r={x:12+(j-1)*(bw+gp),y:by,w:bw,h:bh};btn(r,String(j),{px:22});zones.push({k:'num',n:j,...r})}}
function scene4(y0){const T=K.TED[st.s4];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));txt((st.s4+1)+' of '+K.TED.length,A.W-16,y0+10,{px:13,al:'right',col:tone('soft'),wt:700});
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)scene1(y);else if(s===2)scene2(y);else if(s===3)scene3(y);else if(s===4)scene4(y);
else{const C=K.COUNT[1],n=C.w.length,gp=8,cw=Math.min(120,(A.W-24-gp*(n-1))/n),x0=(A.W-(cw*n+gp*(n-1)))/2;picture('butterfly',A.W/2,y+56,100);
C.w.forEach((w,i)=>{const r={x:x0+i*(cw+gp),y:y+120,w:cw,h:76};box(r,tone('card'),tone('pick'),2.5,12);txt(w,r.x+cw/2,r.y+28,{px:A.narrow?18:21,al:'center'});clapMark(r.x+cw/2,r.y+56,26,true)})}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;
if(z.k==='card')st.drag={...z,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d){const z=zones.find(z=>z.k==='box'&&inside(p,z));if(z&&(d.moved||st.sel===d.i))return putBox(d.i,z.j);if(d.moved)return A.redraw();
if(st.sel===d.i){st.sel=null;return tell('Pick a word card.')}st.sel=d.i;return tell('Picked "'+K.SAYS1[st.s1].w[d.i]+'". Now tap its clap box.')}
if(pr&&inside(p,pr)){if(pr.k==='w0')clapNext(pr.i);
if(pr.k==='box'){if(st.sel!=null)putBox(st.sel,pr.j);else tell('Tap a word card first, then tap a box.')}
if(pr.k==='skip')skipLittle();if(pr.k==='one')judgeOne(pr.n);if(pr.k==='num')countPick(pr.n);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0&&K.SAYS0[st.s0])K.SAYS0[st.s0].w.forEach((w,i)=>add('Word '+(i+1)+': '+w,()=>clapNext(i)));
if(s===1&&K.SAYS1[st.s1]){const S=K.SAYS1[st.s1];S.w.forEach((w,i)=>{if(!st.box.includes(i))add(w,()=>{st.sel=i;tell('Picked "'+w+'". Now tap its clap box.')})});
S.w.forEach((w,j)=>{if(st.box[j]==null)add('Box '+(j+1),()=>{if(st.sel==null)return tell('Tap a word card first, then tap a box.');putBox(st.sel,j)})});add('Skip the little words?',skipLittle)}
if(s===2&&K.ONE[st.s2])['One word','Two words','Three words'].forEach((t,i)=>add(t,()=>judgeOne(i+1)));
if(s===3&&K.COUNT[st.s3])for(let j=1;j<=6;j++)add(String(j)+' word'+(j>1?'s':''),()=>countPick(j));
if(s===4&&K.TED[st.s4]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Clap once for each word.';
if(tag==='skip')m='Count every word, from the first to the last. The / dog / runs is 3 words, not 2.';
if(tag==='beats')m='Beats are not words. But-ter-fly has three beats, but butterfly is one word: one clap.';
if(tag==='little')m='Little words like a, the and is are words too. They get a clap.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{s0:0,c0:0,s1:0,box:K.SAYS1[0].w.map(()=>null),sel:null,s2:0,s3:0,s4:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)K.SAYS0.forEach(S=>S.w.forEach((w,j)=>plan.push(()=>clapNext(j))));
if(i===1)K.SAYS1.forEach(S=>S.w.forEach((w,j)=>plan.push(()=>putBox(j,j))));
if(i===2)K.ONE.forEach(O=>plan.push(()=>judgeOne(O.n)));
if(i===3)K.COUNT.forEach(C=>plan.push(()=>countPick(C.w.length)));
if(i===4)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,300)};setTimeout(next,150)}
const STEPS=[
{h:'Clap each word',p:'Say the sentence slowly. Clap once for each word.',
predict:{q:'"The dog runs." How many claps?',opts:['2 claps','3 claps'],ans:1},
task:'Clap 3 sentences',show:()=>demo(0),go:()=>begin(0)},
{h:'Give every word a clap',p:'Put each word in its own clap box. Little words count too.',
predict:{q:'"A cat is on the mat." Does "a" get a clap?',opts:['No, it is too little','Yes, it is a word'],ans:1},
task:'Fill the clap boxes for 3 sentences',show:()=>demo(1),go:()=>begin(1)},
{h:'One word, or more?',p:'A long word can still be one word.',
predict:{q:'"Butterfly." One clap, or three?',opts:['Three claps','One clap'],ans:1},
task:'Check 6 words and phrases',show:()=>demo(2),go:()=>begin(2)},
{h:'How many words?',p:'Say it slowly. Clap once for each word.',task:'Count the words in 5 sentences',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy says something about words. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
