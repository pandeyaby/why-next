/* Flagship - What is missing? Look, say, then remember (Learning to Learn, ages 3-4). Data: missing_art.js. */
(()=>{const K=MISSKIT;
VIS.reg('flagmissing',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const {thing}=missDraw(g,tone,K);
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const names=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
/* ---------- step 0: look and say ---------- */
function lookTap(n){const L=K.LOOK[st.l0];if(A.step!==0||!L)return;
if(st.seen0.includes(n))return tell('You already looked at the '+n+'. Look at the others.');
st.seen0.push(n);const left=L.filter(x=>!st.seen0.includes(x));
if(left.length)return tell(n.charAt(0).toUpperCase()+n.slice(1)+'! '+left.length+' more to look at.');
tell('You looked at each one: '+names(L)+'. Now tap Next tray.')}
function lookNext(){const L=K.LOOK[st.l0];if(A.step!==0||!L)return;
if(st.seen0.length<L.length)return tell('Look at each thing first. Tap every thing on the tray and say its name.',true);
st.l0++;st.seen0=[];const nx=K.LOOK[st.l0];tell(nx?'Next tray: look at each thing and say its name.':'You looked and said them all!')}
function quickPeek(){if(A.step!==0)return;tell('A quick peek is easy to forget. Look at each thing and say its name.',true)}
/* ---------- tray game shared by steps 1 and 3 ---------- */
function game(key){return st[key]}
function gLook(key,list){const G=game(key),R=list[G.i];if(!R||G.phase!=='look')return;tell('Look at each thing: '+names(R.items)+'. Say each name. Then tap Cover.')}
function gCover(key,list){const G=game(key),R=list[G.i];if(!R||G.phase!=='look')return;G.phase='covered';
tell('The tray is covered. One thing is taken away. Tap Uncover.')}
function gUncover(key,list){const G=game(key),R=list[G.i];if(!R||G.phase!=='covered')return;G.phase='guess';
tell('Look! One thing is gone. Which one is missing? Tap it, or drag it onto the gap.')}
function gPick(key,list,n){const G=game(key),R=list[G.i];if(!R)return;
if(G.phase!=='guess')return tell(G.phase==='look'?'Cover the tray first. Then one thing goes away.':'Uncover the tray first.',true);
if(n===R.miss){G.i++;G.phase='look';const nx=list[G.i];
return tell('Yes! The '+R.miss+' was there before, and now it is gone. The '+R.miss+' is missing.'+(nx?' Next tray.':''))}
if(R.items.includes(n))return tell('The '+n+' is still on the tray, so it is not missing. Look for the one that is gone.',true);
tell('The '+n+' was not on this tray. The missing one was there before and is gone now.',true)}
/* ---------- step 2: check ---------- */
function checkPick(n){const R=K.CHECK[st.s2];if(A.step!==2||!R)return;
if(n===R.miss){st.s2++;const nx=K.CHECK[st.s2];return tell('Yes! The '+R.miss+' was there before and is gone now. You checked.'+(nx?'':''))}
if(R.items.includes(n))return tell('The '+n+' is still there. The missing one was there before, but it is gone now.',true);
tell('The '+n+' was not on the tray before. Think: what was there before?',true)}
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
function solved(){const s=A.step;if(s===0)return st.l0>=K.LOOK.length;if(s===1)return st.g1.i>=K.MISS1.length;if(s===2)return st.s2>=K.CHECK.length;
if(s===3)return st.g3.i>=K.MISS3.length;if(s===4)return st.s4>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?K.DONE[s]:null,t=s===5?'Challenge: what is missing?':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function progress(i,n,y0){txt((Math.min(i,n-1)+1)+' of '+n,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700})}
/* tray with things; missing item shown as a dashed gap when gone. returns hit zones for things */
function tray(items,y,h,gone,seen,tapKey){const k=g(),x=A.W*.06,w=A.W*.88;box({x,y,w,h},tone('tray'),tone('trayEdge'),3,18);
const n=items.length,cw=w/n,r=Math.min(cw*.32,h*.28,30),out=[];
items.forEach((nm,j)=>{const cx=x+cw*j+cw/2,cy=y+h*.45;
if(nm===gone){k.save();k.setLineDash([7,6]);k.strokeStyle=tone('ink');k.lineWidth=2.5;k.beginPath();k.arc(cx,cy,r*1.05,0,7);k.stroke();k.restore();
txt('?',cx,cy,{px:Math.round(r*1.1),al:'center',col:tone('soft')});out.push({k:'gap',x:cx-cw/2,y,w:cw,h});}
else{thing(nm,cx,cy,r);if(tapKey)out.push({k:tapKey,n:nm,x:cx-cw/2,y,w:cw,h})}
txt(nm===gone?'gone':nm,cx,y+h*.84,{px:A.narrow?14:16,al:'center',col:nm===gone?tone('warn'):tone('ink')});
if(seen&&seen.includes(nm))txt('\u2713',cx+r*.9,cy-r*.9,{px:18,al:'center',col:tone('good')})});
return out}
function cloth(y,h){const x=A.W*.06,w=A.W*.88;box({x,y,w,h},tone('cloth'),tone('clothEdge'),3,18);txt('Covered!',A.W/2,y+h/2,{px:A.narrow?22:26,al:'center',col:tone('white')})}
/* choice cards under the tray */
function choices(list,y,h,key){const n=list.length,gp=8,bw=(A.W-16-gp*(n-1))/n;
list.forEach((nm,j)=>{const r={x:8+j*(bw+gp),y,w:bw,h};box(r,tone('card'),tone('pick'),2.5,14);thing(nm,r.x+bw/2,y+h*.42,Math.min(bw*.26,h*.3,26));
txt(nm,r.x+bw/2,y+h*.82,{px:A.narrow?14:16,al:'center'});zones.push({k:key,n:nm,...r})})}
function choiceList(R){const all=Object.keys(K.TH),extra=all.find(n=>!R.items.includes(n));return [...R.items,extra]}
/* ---------- scenes ---------- */
function scene0(y0){const L=K.LOOK[st.l0];if(!L){txt('You looked and said them all!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.l0,K.LOOK.length,y0);const h=Math.min(170,A.H*.36);zones.push(...tray(L,y0+18,h,null,st.seen0,'look'));
const by=y0+18+h+14,bh=52,w=(A.W-40)/2;const a={x:16,y:by,w,h:bh},b={x:24+w,y:by,w,h:bh};
btn(a,'Next tray');btn(b,'Quick peek?',{fill:tone('card'),edge:tone('rim'),px:A.narrow?15:17});zones.push({k:'next0',...a},{k:'peek0',...b})}
function gameScene(key,list,y0){const G=game(key),R=list[G.i];if(!R){txt('All found!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(G.i,list.length,y0);const h=Math.min(160,A.H*.32),ty=y0+18;
if(G.phase==='covered')cloth(ty,h);else tray(R.items,ty,h,G.phase==='guess'?R.miss:null,null,null);
if(G.phase==='guess'){const z=zones;/* gap zone */const n=R.items.length,cw=A.W*.88/n,j=R.items.indexOf(R.miss);z.push({k:'gap',x:A.W*.06+cw*j,y:ty,w:cw,h})}
const by=ty+h+12,bh=50;
if(G.phase!=='guess'){const r={x:A.W*.2,y:by,w:A.W*.6,h:bh};btn(r,G.phase==='look'?'Cover':'Uncover');zones.push({k:G.phase==='look'?'cover':'uncover',key,...r})}
else{const ch=Math.max(70,Math.min(100,A.H-by-6));choices(choiceList(R),by,ch,'pick:'+key)}
if(st.drag&&st.drag.moved)thing(st.drag.n,st.drag.x,st.drag.y,22)}
function scene2(y0){const R=K.CHECK[st.s2];if(!R){txt('4 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s2,K.CHECK.length,y0);const h=Math.min(150,A.H*.3),ty=y0+18;tray(R.items,ty,h,R.miss,null,null);
const qy=ty+h+18;txt('Which one was there before?',A.W/2,qy,{px:A.narrow?16:18,al:'center'});
const by=qy+12,ch=Math.max(70,Math.min(100,A.H-by-6));choices(choiceList(R),by,ch,'check')}
function scene4(y0){const T=K.TED[st.s4];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s4,K.TED.length,y0);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)gameScene('g1',K.MISS1,y);else if(s===2)scene2(y);else if(s===3)gameScene('g3',K.MISS3,y);else if(s===4)scene4(y);
else{const R=K.MISS1[0];tray(R.items,y+30,Math.min(160,A.H*.34),R.miss,null,null)}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k&&z.k.startsWith('pick:')){st.drag={n:z.n,key:z.k.slice(5),x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false}}return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='gap'&&inside(p,z));const list=d.key==='g1'?K.MISS1:K.MISS3;
if(z){const R=list[game(d.key).i];if(d.n===R.miss)return gPick(d.key,list,d.n);return tell('That is not the missing one. The gap is where the missing thing was.',true)}
return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='look')lookTap(pr.n);if(pr.k==='next0')lookNext();if(pr.k==='peek0')quickPeek();
if(pr.k==='cover')gCover(pr.key,pr.key==='g1'?K.MISS1:K.MISS3);if(pr.k==='uncover')gUncover(pr.key,pr.key==='g1'?K.MISS1:K.MISS3);
if(pr.k&&pr.k.startsWith('pick:')){const key=pr.k.slice(5);gPick(key,key==='g1'?K.MISS1:K.MISS3,pr.n)}
if(pr.k==='check')checkPick(pr.n);if(pr.k==='ted')judgeTed(pr.v);if(pr.k==='gap')tell('Drag the missing thing from the cards below onto the gap, or just tap it.')}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0&&K.LOOK[st.l0]){K.LOOK[st.l0].forEach(n=>add('Look: '+n,()=>lookTap(n)));add('Next tray',lookNext);add('Quick peek?',quickPeek)}
if(s===1||s===3){const key=s===1?'g1':'g3',list=s===1?K.MISS1:K.MISS3,G=game(key),R=list[G.i];
if(R){if(G.phase==='look')add('Cover',()=>gCover(key,list));else if(G.phase==='covered')add('Uncover',()=>gUncover(key,list));
else choiceList(R).forEach(n=>add('Missing: '+n,()=>gPick(key,list,n)))}}
if(s===2&&K.CHECK[st.s2])choiceList(K.CHECK[st.s2]).forEach(n=>add(n,()=>checkPick(n)));
if(s===4&&K.TED[st.s4]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Look, say, then remember what is missing.';
if(tag==='still')m='A thing that is still on the tray is not missing. The missing one was there before and is gone now.';
if(tag==='peek')m='A quick peek is easy to forget. Look at each thing and say its name.';
if(tag==='guess')m='Guessing does not use what you saw. Remember what was there before, then check what is there now.';
if(tag==='fewer')m='More things are harder to hold in your head. Five things are harder to remember than three.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{l0:0,seen0:[],g1:{i:0,phase:'look'},s2:0,g3:{i:0,phase:'look'},s4:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)K.LOOK.forEach(L=>{L.forEach(n=>plan.push(()=>lookTap(n)));plan.push(lookNext)});
const play=(key,list)=>list.forEach(R=>{plan.push(()=>gCover(key,list));plan.push(()=>gUncover(key,list));plan.push(()=>gPick(key,list,R.miss))});
if(i===1)play('g1',K.MISS1);if(i===3)play('g3',K.MISS3);
if(i===2)K.CHECK.forEach(R=>plan.push(()=>checkPick(R.miss)));
if(i===4)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,110)};setTimeout(next,150)}
const STEPS=[
{h:'Look and say',p:'Look at each thing on the tray. Say its name.',
predict:{q:'What helps you remember the tray?',opts:['A quick peek','Look at each thing and say its name'],ans:1},
task:'Look at 2 trays and say the names',show:()=>demo(0),go:()=>begin(0)},
{h:'What is missing?',p:'Cover the tray. One thing goes away. Find the missing one.',
predict:{q:'The tray had a ball, a cup and a duck. Now it has a ball and a duck. What is missing?',opts:['The ball','The cup'],ans:1},
task:'Find 3 missing things',show:()=>demo(1),go:()=>begin(1)},
{h:'Check what is still there',p:'Look at what is there now. Think: what was there before?',task:'Check 4 trays',show:()=>demo(2),go:()=>begin(2)},
{h:'More things to remember',p:'Five things are harder to remember than three. Look at each one.',
predict:{q:'Which tray is harder to remember?',opts:['A tray with 3 things','A tray with 5 things'],ans:1},
task:'Find 2 missing things on big trays',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy says something about the tray game. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
