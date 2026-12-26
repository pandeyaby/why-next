/* Flagship - See-through or not? Look through it (Science, ages 3-4). Data: seethru_art.js. */
(()=>{const K=SEETHRUKIT;
VIS.reg('flagseethru',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const ROUNDS=[K.LOOK,K.LOOK,K.SORT,K.FEEL,K.JOB];
const cur=()=>{const R=ROUNDS[A.step];return R?R[st.r]:null};
const M=id=>K.MAT[id];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function fresh(){st.held=null;st.seen=false;st.sel=null;st.drag=null;st.placed={};st.ans=null;st.looked={}}
function nextRound(msg){st.r++;fresh();const R=cur();tell(msg+(R?' Next one.':' All done!'))}
/* ---------- hold up and look ---------- */
function hold(id){const R=cur();if(!R||A.step>1)return;st.held=id;st.seen=true;st.looked[id]=true;
const m=M(id);tell(cap(m.n)+': '+K.SEES[m.kind]+' What is it? Tap a kind.')}
function kindWord(k){return K.KIND[k].toLowerCase()}
function answerKind(k){const R=cur();if(!R||A.step>1)return;
if(!st.held)return tell('Hold a material up first. Drag it in front of the teddy, or tap it.',true);
const m=M(st.held);
if(k!==m.kind){if(m.kind===1&&k===0)return tell('Look again. You can see the teddy, but it looks blurry, so '+m.n+' is a bit see-through.',true);
 if(m.kind===1&&k===2)return tell('Look again. The teddy is blurry, but you can still see it, so '+m.n+' is a bit see-through.',true);
 if(m.kind===2)return tell('Look again. '+cap(m.n)+' hides the teddy. You cannot see through it, so it is not see-through.',true);
 return tell('Look again. You can see the teddy clearly through '+m.n+', so it is see-through.',true)}
st.looked[st.held]=2;
const left=R.filter(id=>st.looked[id]!==2);
if(!left.length)return nextRound('Yes! '+cap(m.n)+' is '+kindWord(m.kind)+'.');
st.held=null;tell('Yes! '+cap(m.n)+' is '+kindWord(m.kind)+'. Now hold up the next one.')}
/* ---------- sorting ---------- */
function unsorted(R){return R.filter(id=>st.placed[id]==null)}
function putBin(id,k){const R=cur();if(!R||A.step!==2)return;const m=M(id);
if(k!==m.kind){st.sel=null;return tell('Look through '+m.n+'. '+K.SEES[m.kind]+' It goes in '+K.KIND[m.kind]+'.',true)}
st.placed[id]=k;st.sel=null;
if(!unsorted(R).length)return nextRound('Sorted! You looked through each one.');
tell(cap(m.n)+' is '+kindWord(k)+'. '+unsorted(R).length+' left to sort.')}
function tapSort(id){if(st.placed[id]!=null)return tell(cap(M(id).n)+' is already sorted.');st.sel=id;tell(cap(M(id).n)+' picked. Now tap the box it goes in, or drag it there.')}
/* ---------- look, do not feel ---------- */
function pickSee(id){const R=cur();if(!R||A.step!==3)return;const m=M(id),other=M(R.find(x=>x!==id));
st.looked[id]=true;
if(m.kind===0)return nextRound('Yes! You can see the teddy clearly through '+m.n+', so it is see-through.');
tell('Look through '+m.n+'. '+K.SEES[m.kind]+' It feels '+m.feel+', but feeling does not tell you. '+cap(other.n)+' is the see-through one.',true)}
/* ---------- jobs ---------- */
function pickJob(id){const R=cur();if(!R||A.step!==4)return;const m=M(id);
if(m.kind===R.ok)return nextRound(R.job==='window'?'Yes! '+cap(m.n)+' is see-through, so you can see out of the window.':'Yes! '+cap(m.n)+' is not see-through, so it hides the toy.');
if(R.job==='window')return tell(cap(m.n)+' is '+kindWord(m.kind)+'. You could not see out. Pick one you can see clearly through.',true);
tell(cap(m.n)+' is '+kindWord(m.kind)+'. You could still see the toy. Pick one you cannot see through.',true)}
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
function solved(){const s=A.step;if(s<5)return st.r>=ROUNDS[s].length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: see-through or not?':bn||K.HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function teddy(x,y,r,blur){const k=g();k.save();if(blur)k.filter='blur(5px)';
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(x+a*r,y+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(x,y,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(x,y+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(x+q*r,y-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(x,y+r*.2,r*.12,r*.09,0,0,7);k.fill();k.restore()}
/* a sheet of material drawn over the teddy: kind 0 clear tint, 1 frosted, 2 solid */
function sheet(id,r,small){const k=g(),m=M(id);k.save();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,8);k.clip();
if(m.kind===0){k.globalAlpha=.28;k.fillStyle=tone('glass');k.fillRect(r.x,r.y,r.w,r.h);k.globalAlpha=.8;k.strokeStyle=tone('white');k.lineWidth=3;k.beginPath();k.moveTo(r.x+r.w*.15,r.y+r.h*.8);k.lineTo(r.x+r.w*.45,r.y+r.h*.15);k.stroke()}
else if(m.kind===1){k.globalAlpha=.72;k.fillStyle=tone('frost');k.fillRect(r.x,r.y,r.w,r.h)}
else{k.fillStyle=tone(m.look);k.fillRect(r.x,r.y,r.w,r.h);
 if(m.look==='wood'){k.strokeStyle=tone('board');k.lineWidth=2;for(let i=1;i<4;i++){k.beginPath();k.moveTo(r.x,r.y+r.h*i/4);k.quadraticCurveTo(r.x+r.w/2,r.y+r.h*i/4+4,r.x+r.w,r.y+r.h*i/4);k.stroke()}}
 if(m.look==='foil'){k.strokeStyle=tone('white');k.lineWidth=2;k.beginPath();k.moveTo(r.x+r.w*.2,r.y+r.h*.85);k.lineTo(r.x+r.w*.6,r.y+r.h*.1);k.stroke()}}
k.restore();k.save();k.strokeStyle=tone('ink');k.lineWidth=2;k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,8);k.stroke();k.restore()}
function tile(id,r,o){o=o||{};box(r,tone('card'),o.sel?tone('pick'):tone('rim'),o.sel?4:2,12);
const sw={x:r.x+8,y:r.y+6,w:r.w-16,h:r.h-30};const k=g();k.save();k.beginPath();A.paint.rrect(sw.x,sw.y,sw.w,sw.h,6);k.clip();k.fillStyle=tone('sky');k.fillRect(sw.x,sw.y,sw.w,sw.h);
teddy(sw.x+sw.w/2,sw.y+sw.h/2+2,Math.min(sw.h*.32,16),M(id).kind===1);k.restore();sheet(id,sw);
const L=wrap(M(id).n,r.w-6,A.narrow?13:14);L.slice(0,1).forEach(l=>txt(l,r.x+r.w/2,r.y+r.h-12,{px:A.narrow?13:14,al:'center'}))}
function window_(x,y,w,h,held){const k=g();box({x,y,w,h},tone('sky'),tone('rim'),3,10);teddy(x+w/2,y+h/2+4,Math.min(h*.3,40),held&&M(held).kind===1);
if(held)sheet(held,{x:x+6,y:y+6,w:w-12,h:h-12})}
function progress(i,n){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
function tileRow(ids,y,h,skip){const n=ids.length,w=(A.W-24-(n-1)*8)/n;ids.forEach((id,i)=>{if(skip&&skip(id))return;const r={x:12+i*(w+8),y,w,h};tile(id,r,{sel:st.sel===id});zones.push({k:'mat',id,...r})})}
function sceneLook(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,ROUNDS[A.step].length);const wh=Math.min(150,A.H*.3),ww=Math.min(200,A.W*.55);window_((A.W-ww)/2,y0+4,ww,wh,st.held);
txt(st.held?'Looking through '+M(st.held).n:'The teddy is behind. Hold a material up.',A.W/2,y0+wh+18,{px:A.narrow?14:16,al:'center',col:tone('soft')});
const ty=y0+wh+32,th=Math.min(92,A.H*.2);tileRow(R,ty,th);
const by=ty+th+10,bw=(A.W-24-16)/3;K.KIND.forEach((t,k)=>{const r={x:12+k*(bw+8),y:by,w:bw,h:58};btn(r,t,{px:A.narrow?14:16});zones.push({k:'kind',v:k,...r})})}
function sceneSort(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.SORT.length);const left=unsorted(R),th=Math.min(88,A.H*.19);tileRow(R,y0+4,th,id=>st.placed[id]!=null);
if(!left.length)txt('Sorted!',A.W/2,y0+4+th/2,{px:20,al:'center',col:tone('good')});
const by=y0+th+16,bh=Math.min(150,A.H*.3),bw=(A.W-24-16)/3;
K.KIND.forEach((t,k)=>{const r={x:12+k*(bw+8),y:by,w:bw,h:bh};box(r,tone('tray'),tone('bin'+k),3,12);
wrap(t,bw-8,A.narrow?14:16).forEach((l,j)=>txt(l,r.x+bw/2,r.y+16+j*17,{px:A.narrow?14:16,al:'center',col:tone('bin'+k)}));
const ins=R.filter(id=>st.placed[id]===k);ins.forEach((id,j)=>txt(M(id).n,r.x+bw/2,r.y+58+j*20,{px:A.narrow?13:14,al:'center'}));
zones.push({k:'bin',v:k,...r})})}
function sceneFeel(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.FEEL.length);wrap('Which one is see-through? Hold each up and look.',A.W-24,A.narrow?15:17).forEach((l,j,L)=>txt(l,A.W/2,y0+12+(j-(L.length-1)/2)*18,{px:A.narrow?15:17,al:'center'}));
const w=(A.W-36)/2,h=Math.min(210,A.H*.42),y=y0+44;
R.forEach((id,i)=>{const r={x:12+i*(w+12),y,w,h};tile(id,r,{});
 txt('feels '+M(id).feel,r.x+w/2,y+h+16,{px:14,al:'center',col:tone('soft')});zones.push({k:'feel',id,...r})})}
function sceneJob(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.JOB.length);txt(R.ask,A.W/2,y0+12,{px:A.narrow?15:17,al:'center'});
const n=R.opts.length,w=(A.W-24-(n-1)*8)/n,h=Math.min(170,A.H*.36);tileRow(R.opts,y0+28,h);R.opts.forEach((id,i)=>zones.push({k:'job',id,x:12+i*(w+8),y:y0+28,w,h}))}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const tx=A.W*.13,ty=y0+80,r=Math.min(32,A.W*.08);
teddy(tx,ty,r,false);
const bx=tx+r+14,bw=A.W-bx-14,L=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=L.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
L.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s5,K.TED.length);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s<2)sceneLook(y);else if(s===2)sceneSort(y);else if(s===3)sceneFeel(y);else if(s===4)sceneJob(y);else if(s===5)scene5(y);
else{window_((A.W-200)/2,y+10,200,Math.min(150,A.H*.3),'trace')}
if(st.drag&&st.drag.moved)tile(st.drag.id,{x:st.drag.x-40,y:st.drag.y-40,w:80,h:80});
A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='mat')st.drag={id:z.id,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){if(A.step<2){hold(d.id);return}
 if(A.step===2){const z=zones.find(z=>z.k==='bin'&&inside(p,z));if(z){putBin(d.id,z.v);return}}
 return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='mat'&&A.step<2)hold(pr.id);if(pr.k==='mat'&&A.step===2)tapSort(pr.id);
 if(pr.k==='kind')answerKind(pr.v);if(pr.k==='bin'&&st.sel)putBin(st.sel,pr.v);
 if(pr.k==='feel')pickSee(pr.id);if(pr.k==='job')pickJob(pr.id);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
const R=cur();
if(s<2&&R){R.forEach(id=>{if(st.looked[id]!==2)add('Hold up '+M(id).n,()=>hold(id))});if(st.held)K.KIND.forEach((t,k)=>add(t,()=>answerKind(k)))}
if(s===2&&R){unsorted(R).forEach(id=>add('Pick '+M(id).n,()=>tapSort(id)));if(st.sel)K.KIND.forEach((t,k)=>add('Put in '+t,()=>putBin(st.sel,k)))}
if(s===3&&R)R.forEach(id=>add('Look through '+M(id).n+' and pick it',()=>pickSee(id)));
if(s===4&&R)R.opts.forEach(id=>add('Pick '+M(id).n,()=>pickJob(id)));
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Hold it up and look through it.';
if(tag==='hide')m='If it hides the teddy, it is not see-through. If you see the teddy clearly, it is see-through.';
if(tag==='blur')m='If the teddy looks blurry, it is a bit see-through, not clear and not hidden.';
if(tag==='clear')m='If you see the teddy clearly, it is see-through.';
if(tag==='feel')m='How it feels does not tell you. Hold it up and look through it.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{r:0,s5:0,msg:null,oops:false,held:null,seen:false,sel:null,drag:null,press:null,placed:{},looked:{},check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i<2)ROUNDS[i].forEach(R=>R.forEach(id=>{plan.push(()=>hold(id));plan.push(()=>answerKind(M(id).kind))}));
if(i===2)K.SORT.forEach(R=>R.forEach(id=>plan.push(()=>putBin(id,M(id).kind))));
if(i===3)K.FEEL.forEach(R=>plan.push(()=>pickSee(R.find(id=>M(id).kind===0))));
if(i===4)K.JOB.forEach(R=>plan.push(()=>pickJob(R.opts.find(id=>M(id).kind===R.ok))));
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,120)};setTimeout(next,150)}
const STEPS=[
{h:'Look through it',p:'Hold a material up in front of the teddy and look.',
predict:{q:'You hold clear glass up in front of the teddy. What will you see?',opts:['The teddy, clearly','No teddy at all'],ans:0},
task:'Look through 3 sets of materials and say what you see',show:()=>demo(0),go:()=>begin(0)},
{h:'Three kinds',p:'See-through, a bit see-through (blurry), or not see-through.',
predict:{q:'Through tracing paper the teddy looks blurry. Is tracing paper see-through?',opts:['Yes, fully see-through','No, a bit see-through'],ans:1},
task:'Name the kind for 3 sets of materials',show:()=>demo(1),go:()=>begin(1)},
{h:'Sort them by looking',p:'Drag each material into see-through, a bit see-through or not see-through.',task:'Sort 3 sets of materials',show:()=>demo(2),go:()=>begin(2)},
{h:'Look, do not feel',p:'Hard or soft does not tell you. Look through it.',
predict:{q:'Clear plastic is bendy and a curtain is soft. Which is see-through?',opts:['The soft curtain','The bendy clear plastic'],ans:1},
task:'Find the see-through one in 3 pairs',show:()=>demo(3),go:()=>begin(3)},
{h:'Pick one for the job',p:'See-through to see out. Not see-through to hide.',task:'Pick the right material for 3 jobs',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted says something about see-through. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
