/* Flagship - On the stairs: hold the rail, one step at a time (Personal & Social, ages 4-5). Data: handrail_art.js. */
(()=>{const K=RAILKIT;
VIS.reg('flaghandrail',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,spots=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const D=railDraw(g,tone,K);
const hit=(p,s)=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
/* ---------- step 0: put the hand on the rail, climb one step at a time, come back down ---------- */
function grabRail(){if(A.step!==0||st.held)return;st.held=true;st.selHand=false;tell('Good. Your hand is on the rail. Now tap One step up.')}
function climb(dir){if(A.step!==0||st.trip>=2)return;
if(!st.held)return tell('Hold the handrail first. Put your hand on the rail.',true);
if(dir>0&&st.pos>K.N)return tell('You are at the top. Now go down: tap One step down.',true);
if(dir<0&&st.trip===0)return tell('Go up first, one step at a time.',true);
if(dir<0&&st.pos<=0)return;
st.pos+=dir;
if(dir>0&&st.pos===K.N+1){st.trip=1;return tell('At the top! You held the rail, one step at a time. Now go down, one step at a time.')}
if(dir<0&&st.pos===0){st.trip=2;return tell('Back down safely. Hold the rail, one step at a time, going up and coming down.')}
tell((dir>0?'Up':'Down')+' one step. Step '+Math.max(0,Math.min(K.N,st.pos))+' of '+K.N+'. Keep holding the rail.')}
function risky(kind){if(A.step!==0)return;
if(kind==='run')return tell('Do not run on the stairs. You can trip and fall. Walk, one step at a time.',true);
if(kind==='jump')return tell('Do not jump down steps. You can fall. One step at a time.',true);
tell('Do not let go of the rail. Hold it all the way up and all the way down.',true)}
/* ---------- step 1: clear the steps ---------- */
function messNow(){return K.MESS[st.s1]}
function toBasket(i){const M=messNow();if(A.step!==1||!M)return;if(st.gone.includes(i))return;
st.gone.push(i);st.sel=null;const name={ball:'ball',bag:'bag',shoe:'shoe',toy:'toy block'}[M.items[i]];
if(st.gone.length===M.items.length){st.s1++;st.gone=[];const nx=messNow();
return tell('Yes! The '+name+' is in the basket. The steps are clear, so nobody trips.'+(nx?' Next stairs.':' All the stairs are clear!'))}
tell('The '+name+' is in the basket. '+(M.items.length-st.gone.length)+' more to clear.')}
function leaveIt(){if(A.step!==1||!messNow())return;tell('No. Things on the steps can trip someone. Put them in the basket.',true)}
/* ---------- step 2: safe or not ---------- */
function judgeWay(v){const W=K.WAYS[st.s2];if(A.step!==2||!W)return;
if(v===W.ok){st.s2++;return tell((W.ok?'Safe. ':'Right, not safe. ')+W.why+(K.WAYS[st.s2]?'':' You checked them all!'))}
tell('Look again. '+W.why,true)}
/* ---------- step 3: how to go down ---------- */
function pickDown(v){const W=K.DOWN[st.s3];if(A.step!==3||!W)return;
if(v===W.ans){st.s3++;const ok=W.ans===1?'Yes! Sit down and bump down on your bottom, one step at a time.':W.adult?'Yes! No rail? Hold a grown-up\'s hand and walk down.':'Yes! Hands free: walk down and hold the rail.';
return tell(ok+(K.DOWN[st.s3]?'':' All done!'))}
if(v===2)return tell('Do not jump down. You can fall. One step at a time.',true);
if(W.ans===1)return tell('Your hands cannot hold the rail now. Sit down and bump down on your bottom, one step at a time.',true);
tell('Your hands are free, so walk down and hold the rail, one step at a time.',true)}
/* ---------- step 4: claims ---------- */
function judgeClaim(v){const T=K.CLAIMS[st.s4];if(A.step!==4||!T)return;
if(v===T.ok){st.s4++;return tell((T.ok?'Right! ':'Yes, that is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing helpers ---------- */
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?17:19),R=wrap(t,r.w-12,px);
R.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),t=s===5?'Challenge: stairs':ok?K.DONE[s]:K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},ok?tone('goodbg'):tone('card'),ok?tone('good'):tone('line'),ok?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function solved(){const s=A.step;return s===0?st.trip>=2:s===1?st.s1>=K.MESS.length:s===2?st.s2>=K.WAYS.length:s===3?st.s3>=K.DOWN.length:s===4?st.s4>=K.CLAIMS.length:false}
function layout(y0,bottom){const n=K.N,sw=Math.min(58,(A.W-70)/n),sh=Math.min(34,sw*.62),top=sw*.9;
const base=Math.min(bottom,y0+(bottom-y0));return{x:(A.W-(n*sw+top))/2+sw*.5,base,sw,sh,top,rail:true}}
/* ---------- scenes ---------- */
function scene0(y0){const bh=56,rows=2,bottom=A.H-rows*(bh+8)-6;
const L=layout(y0,bottom-10);L.base=bottom-6;L.sh=Math.min(L.sh,(L.base-y0-70)/K.N);
D.stairs(L);const p=D.tread(L,st.pos);D.shoe(p.x,p.y-2,Math.min(46,L.sw*.95),0);
const rp=D.railPoint(L,Math.max(1,st.pos));
if(st.held)D.hand(rp.x,rp.y,40,true);else{const hx=st.drag&&st.drag.k==='hand'?st.drag.x:A.W-44,hy=st.drag&&st.drag.k==='hand'?st.drag.y:y0+34;D.hand(hx,hy,46,false);
spots.push({k:'hand',x:hx-28,y:hy-30,w:56,h:60});txt('Drag me to the rail',A.W-16,y0+70,{px:13,al:'right',col:tone('soft'),wt:700})}
spots.push({k:'rail',x:L.x-10,y:rp.y-26,w:L.sw*K.N+L.top,h:52});
const labels=[['One step up',()=>climb(1)],['One step down',()=>climb(-1)],['Run',()=>risky('run')],['Jump',()=>risky('jump')]];
labels.forEach(([t],j)=>{const col=j%2,row=Math.floor(j/2),w=(A.W-36)/2,r={x:12+col*(w+12),y:A.H-(rows-row)*(bh+8)+4,w,h:bh};btn(r,t,{fill:j>1?tone('slot'):tone('pickbg')});spots.push({k:'act',j,...r})})}
function scene1(y0){const M=messNow();if(!M){txt('All the steps are clear',A.W/2,y0+70,{px:22,al:'center',col:tone('good')});return}
txt((st.s1+1)+' of '+K.MESS.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const bk={x:A.W-118,y:A.H-120,w:104,h:70};const bottom=A.H-136;
const L=layout(y0,bottom);L.base=bottom;L.sh=Math.min(L.sh,(L.base-y0-60)/K.N);L.x=Math.max(L.sw*.6,(A.W-150-(K.N*L.sw+L.top))/2+L.sw*.4);
D.stairs(L);
M.items.forEach((kind,i)=>{if(st.gone.includes(i))return;const p=D.tread(L,1+i*2>K.N?K.N:1+i*2);
const dx=st.drag&&st.drag.k==='thing'&&st.drag.i===i,x=dx?st.drag.x:p.x,y=dx?st.drag.y:p.y-18;
D.thing(kind,x,y,40);spots.push({k:'thing',i,x:x-26,y:y-26,w:52,h:52});if(st.sel===i){g().strokeStyle=tone('pick');g().lineWidth=3;g().strokeRect(x-26,y-26,52,52)}});
D.basket(bk);txt('Basket',bk.x+bk.w/2,bk.y+bk.h+14,{px:14,al:'center',wt:700});spots.push({k:'basket',...bk});
const lr={x:14,y:A.H-70,w:A.W-150,h:52};btn(lr,'Leave them there?',{fill:tone('slot')});spots.push({k:'leave',...lr})}
function scene2(y0){const W=K.WAYS[st.s2];if(!W){txt('6 checked',A.W/2,y0+70,{px:22,al:'center',col:tone('good')});return}
txt((st.s2+1)+' of '+K.WAYS.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const L=layout(y0,y0+190);L.base=Math.min(y0+200,A.H-190);L.sh=Math.min(28,(L.base-y0-60)/K.N);D.stairs(L);
const mid=D.tread(L,3);D.shoe(mid.x,mid.y-2,42,W.pic==='slide'?-.5:W.pic==='jump'?-.25:0);
if(W.pic==='walk'){const rp=D.railPoint(L,3);D.hand(rp.x,rp.y,36,true)}
if(W.pic==='run'||W.pic==='jump'){const k=g();k.strokeStyle=tone('warn');k.lineWidth=3;for(let q=0;q<3;q++){k.beginPath();k.moveTo(mid.x-40-q*9,mid.y-10-q*8);k.lineTo(mid.x-26-q*9,mid.y-10-q*8);k.stroke()}}
if(W.pic==='push'){D.shoe(mid.x+L.sw,mid.y-L.sh-2,36,0);const k=g();k.strokeStyle=tone('warn');k.lineWidth=4;k.beginPath();k.moveTo(mid.x+L.sw-6,mid.y-L.sh-26);k.lineTo(mid.x+10,mid.y-20);k.stroke()}
const R=wrap(W.t,A.W-40,A.narrow?20:22);R.forEach((l,j)=>txt(l,A.W/2,L.base+30+j*26,{px:A.narrow?20:22,al:'center'}));
['Safe','Not safe'].forEach((t,j)=>{const w=(A.W-40)/2,r={x:14+j*(w+12),y:A.H-76,w,h:62};btn(r,t);spots.push({k:'way',v:j===0,...r})})}
function scene3(y0){const W=K.DOWN[st.s3];if(!W){txt('5 checked',A.W/2,y0+70,{px:22,al:'center',col:tone('good')});return}
txt((st.s3+1)+' of '+K.DOWN.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const L=layout(y0,y0+190);L.base=Math.min(y0+200,A.H-220);L.sh=Math.min(28,(L.base-y0-60)/K.N);L.rail=W.pic!=='norail';D.stairs(L);
const top=D.tread(L,K.N);D.shoe(top.x,top.y-2,42,0);
if(W.pic==='toys'){D.thing('toy',top.x-16,top.y-40,30);D.thing('ball',top.x+18,top.y-40,30)}
if(W.pic==='box')D.thing('box',top.x,top.y-44,44);
if(W.pic==='free'&&L.rail){const rp=D.railPoint(L,K.N);D.hand(rp.x,rp.y,34,true)}
if(W.pic==='wobbly'){const k=g();k.strokeStyle=tone('warn');k.lineWidth=3;k.beginPath();k.moveTo(top.x-30,top.y-46);k.quadraticCurveTo(top.x-15,top.y-56,top.x,top.y-46);k.quadraticCurveTo(top.x+15,top.y-36,top.x+30,top.y-46);k.stroke()}
if(W.pic==='norail')D.hand(top.x+34,top.y-40,34,true);
const R=wrap(W.t,A.W-40,A.narrow?18:20),top3=A.H-3*62-4;R.forEach((l,j)=>txt(l,A.W/2,Math.min(L.base+26,top3-14-(R.length-1)*23)+j*23,{px:A.narrow?18:20,al:'center'}));
const labs=['Walk and hold the rail','Sit and bump down','Jump down'];
labs.forEach((t,j)=>{const r={x:16,y:A.H-3*62+j*62-4,w:A.W-32,h:54};btn(r,t,{fill:j===2?tone('slot'):tone('pickbg')});spots.push({k:'down',v:j,...r})})}
function scene4(y0){const T=K.CLAIMS[st.s4];if(!T){txt('5 checked',A.W/2,y0+70,{px:22,al:'center',col:tone('good')});return}
txt((st.s4+1)+' of '+K.CLAIMS.length,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700});
const L=layout(y0,y0+170);L.base=y0+175;L.sh=Math.min(26,(L.base-y0-50)/K.N);D.stairs(L);const rp=D.railPoint(L,3);D.hand(rp.x,rp.y,34,true);const m=D.tread(L,3);D.shoe(m.x,m.y-2,40,0);
const R=wrap('"'+T.s+'"',A.W-56,A.narrow?18:20),bh=R.length*26+24,by=L.base+22;box({x:16,y:by,w:A.W-32,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,j)=>txt(l,A.W/2,by+24+j*26,{px:A.narrow?18:20,al:'center'}));
['It is right','It is not right'].forEach((t,j)=>{const w=(A.W-40)/2,r={x:14+j*(w+12),y:A.H-76,w,h:62};btn(r,t);spots.push({k:'claim',v:j===0,...r})})}
function draw(){spots=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)scene1(y);else if(s===2)scene2(y);else if(s===3)scene3(y);else if(s===4)scene4(y);
else{const L=layout(y,y+200);L.base=y+210;D.stairs(L);const rp=D.railPoint(L,3);D.hand(rp.x,rp.y,38,true);const m=D.tread(L,3);D.shoe(m.x,m.y-2,44,0);
txt('Hold the rail. One step at a time.',A.W/2,L.base+40,{px:A.narrow?18:20,al:'center'})}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(z=>hit(p,z));if(!z)return false;
if(z.k==='hand'&&!st.held){st.drag={k:'hand',x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
if(z.k==='thing'){st.drag={k:'thing',i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.k==='hand'){const z=spots.find(z=>z.k==='rail');if(z&&hit(p,z))return grabRail();if(!d.moved){st.selHand=true;return tell('Picked the hand. Now tap the handrail.')}return tell('Put the hand on the blue handrail.',true)}
if(d&&d.k==='thing'){const z=spots.find(z=>z.k==='basket');if(z&&hit(p,z))return toBasket(d.i);if(!d.moved||st.sel===d.i){st.sel=d.i;return tell('Picked it up. Now tap the basket.')}return A.redraw()}
const z=pr;if(!z)return A.redraw();
if(z.k==='rail'&&st.selHand)return grabRail();
if(z.k==='basket'){if(st.sel!=null)return toBasket(st.sel);return tell('Tap a thing on the steps first, then the basket.')}
if(z.k==='act')return [()=>climb(1),()=>climb(-1),()=>risky('run'),()=>risky('jump')][z.j]();
if(z.k==='leave')return leaveIt();
if(z.k==='way')return judgeWay(z.v);
if(z.k==='down')return pickDown(z.v);
if(z.k==='claim')return judgeClaim(z.v);
A.redraw()}
/* ---------- buttons under the canvas ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f;
if(s===0){if(!st.held)add('Put hand on the rail',grabRail);if(st.trip<2){add('One step up',()=>climb(1));add('One step down',()=>climb(-1));add('Run',()=>risky('run'));add('Jump',()=>risky('jump'))}}
if(s===1&&messNow()){const M=messNow();M.items.forEach((kind,i)=>{if(!st.gone.includes(i))add({ball:'Ball',bag:'Bag',shoe:'Shoe',toy:'Toy block'}[kind],()=>{st.sel=i;tell('Picked it up. Now tap the basket.')})});
add('Basket',()=>{if(st.sel!=null)toBasket(st.sel);else tell('Tap a thing on the steps first, then the basket.')});add('Leave them there?',leaveIt)}
if(s===2&&K.WAYS[st.s2]){add('Safe',()=>judgeWay(true));add('Not safe',()=>judgeWay(false))}
if(s===3&&K.DOWN[st.s3]){add('Walk and hold the rail',()=>pickDown(0));add('Sit and bump down',()=>pickDown(1));add('Jump down',()=>pickDown(2))}
if(s===4&&K.CLAIMS[st.s4]){add('It is right',()=>judgeClaim(true));add('It is not right',()=>judgeClaim(false))}}
/* ---------- challenge ---------- */
function slip(tag){let m='Hold the rail, one step at a time.';
if(tag==='toy'||tag==='norail')m='Hold the handrail, not a toy. The rail keeps you steady.';
if(tag==='jump')m='Do not jump or take two steps at once. One step at a time.';
if(tag==='run')m='Do not run on the stairs. You can trip and fall. Walk.';
if(tag==='mess')m='Things on the steps can trip someone. Put them in the basket.';
if(tag==='full')m='If your hands are full, you cannot hold the rail. Sit and bump down on your bottom.';
if(tag==='slide')m='Do not slide down the rail. You can slip off and fall. Walk and hold it.';
if(tag==='look')m='Going down, look at the steps so you see where your feet go.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{held:false,selHand:false,pos:0,trip:0,s1:0,gone:[],sel:null,s2:0,s3:0,s4:0,drag:null,press:null,msg:'',oops:false})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0){plan.push(grabRail);for(let q=0;q<6;q++)plan.push(()=>climb(1));for(let q=0;q<6;q++)plan.push(()=>climb(-1))}
if(i===1)K.MESS.forEach(M=>M.items.forEach((k,j)=>plan.push(()=>toBasket(j))));
if(i===2)K.WAYS.forEach(W=>plan.push(()=>judgeWay(W.ok)));
if(i===3)K.DOWN.forEach(W=>plan.push(()=>pickDown(W.ans)));
if(i===4)K.CLAIMS.forEach(T=>plan.push(()=>judgeClaim(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,300)};setTimeout(next,150)}
const STEPS=[
{h:'Hold the rail, one step at a time',p:'Put your hand on the rail. Go up and down one step at a time.',
predict:{q:'Going up the stairs, what do you hold?',opts:['A toy','The handrail'],ans:1},
task:'Climb up and back down',show:()=>demo(0),go:()=>begin(0)},
{h:'Clear the steps',p:'Put things that are on the steps into the basket.',
predict:{q:'A ball is on a step. Is that safe?',opts:['Yes, it can stay','No, someone can trip'],ans:1},
task:'Clear 3 staircases',show:()=>demo(1),go:()=>begin(1)},
{h:'Safe, or not safe?',p:'Walk and hold the rail. Do not run, jump, slide or push.',
predict:{q:'Is it safe to run down the stairs?',opts:['Yes','No'],ans:1},
task:'Check 6 ways to use the stairs',show:()=>demo(2),go:()=>begin(2)},
{h:'How do you go down?',p:'Hands free? Walk and hold the rail. Hands full or wobbly? Sit and bump down.',task:'Choose for 5 trips down',show:()=>demo(3),go:()=>begin(3)},
{h:'Is this right?',p:'Read what it says about the stairs. Is it right?',task:'Check 5 stair rules',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
