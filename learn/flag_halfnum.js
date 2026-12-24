/* Flagship - Half of a number: two equal groups (Maths, ages 4-6). Data: halfnum_art.js. */
(()=>{const K=HALFKIT;
VIS.reg('flaghalfnum',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const {plate,fruit}=halfDraw(g,tone,K);
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
/* shared: put one thing on the plate with fewer (or the left one if equal) */
function dealOne(P){const i=P[0]<=P[1]?0:1;P[i]++;return i}
function dealUneven(P){const i=P[0]>=P[1]?0:1;P[i]++;return i}
/* ---------- step 0 ---------- */
function shareNext(){const S=K.SHARE0[st.s0];if(A.step!==0||!S)return;const P=st.p0,done=P[0]+P[1];if(done>=S.n)return;
const i=dealOne(P);afterShare(S,i)}
function dropOn(i){const S=K.SHARE0[st.s0];if(A.step!==0||!S)return;const P=st.p0;if(P[0]+P[1]>=S.n)return;
const want=P[0]<=P[1]?0:1;if(i!==want&&P[i]>P[1-i])return tell('That plate already has more. Put the next one on the other plate, so the plates stay equal.',true);
P[i]++;afterShare(S,i)}
function afterShare(S,i){const P=st.p0,done=P[0]+P[1],left=S.n-done;
if(!left){st.s0++;st.p0=[0,0];const nx=K.SHARE0[st.s0];
return tell('Yes! '+S.n+' shared one at a time: '+P[0]+' on each plate. Half of '+S.n+' is '+P[0]+'.'+(nx?' Next: share '+nx.n+'.':' You shared them all!'))}
tell('One for the '+(i?'right':'left')+' plate. Now '+P[0]+' and '+P[1]+'. '+plural(left,'grape')+' left.')}
function pileAll(){const S=K.SHARE0[st.s0];if(A.step!==0||!S)return;
tell('If all '+S.n+' go on one plate, the groups are not equal. Half means two equal groups. Share one at a time.',true)}
/* ---------- step 1 ---------- */
function pickHalf(n){const H=K.HALF1[st.s1];if(A.step!==1||!H)return;const want=H.n/2;
if(n===want){st.s1++;const nx=K.HALF1[st.s1];return tell('Yes! '+H.n+' shared into two equal groups gives '+want+' on each plate. Half of '+H.n+' is '+want+'.'+(nx?'':' All done!'))}
if(n===H.n-2)return tell('Half is not take away 2. Half means two equal groups. '+H.n+' shared into two equal groups gives '+want+' and '+want+'.',true);
if(n===2)return tell('2 is the number of plates. Count how many are on one plate: '+want+'.',true);
if(n===H.n)return tell(H.n+' is the whole. Half is what one of the two equal plates gets: '+want+'.',true);
tell('Count one plate: it has '+want+'. So half of '+H.n+' is '+want+'.',true)}
/* ---------- step 2 ---------- */
function shareOdd(){const O=K.ODDS[st.s2];if(A.step!==2||!O)return;const P=st.p2;if(P[0]+P[1]+st.over2>=O.n)return;
const done=P[0]+P[1];if(done>=O.n-1&&O.n%2===1){st.over2=1;return tell('One is left over. '+O.n+' gives '+P[0]+' and '+P[1]+', and 1 left over.')}
dealOne(P);const left=O.n-P[0]-P[1];tell('One at a time: '+P[0]+' and '+P[1]+'. '+plural(left,'grape')+' left.')}
function judgeOdd(same){const O=K.ODDS[st.s2];if(A.step!==2||!O)return;const P=st.p2;
if(P[0]+P[1]+st.over2<O.n)return tell('Share them all first. Tap Share one until none are left.',true);
const even=O.n%2===0;
if(same===even){st.s2++;st.p2=[0,0];st.over2=0;const nx=K.ODDS[st.s2];
return tell((even?'Yes! '+O.n+' gives '+O.n/2+' and '+O.n/2+'. '+O.n+' is even, so half of '+O.n+' is '+O.n/2+'.':'Yes! '+O.n+' gives '+(O.n-1)/2+' and '+(O.n-1)/2+', and 1 left over. '+O.n+' is odd.')+(nx?'':' All checked!'))}
if(even)return tell('Look again: '+O.n+' gives '+O.n/2+' on each plate, none left over. '+O.n+' is even.',true);
tell('Look again: one grape is left over, so the plates are not equal. '+O.n+' is odd.',true)}
/* ---------- step 3 ---------- */
function pickDouble(n){const D=K.DOUBLES[st.s3];if(A.step!==3||!D)return;const big=D.k*2;
if(n===D.k){st.s3++;const nx=K.DOUBLES[st.s3];return tell('Yes! Double '+D.k+' is '+big+', so half of '+big+' is '+D.k+'. And '+D.k+' and '+D.k+' make '+big+' again.'+(nx?'':' All done!'))}
if(n===big)return tell(big+' is the double, the whole. Half is one of its two equal parts: '+D.k+'.',true);
if(n===big-2)return tell('Half is not take away 2. Double '+D.k+' is '+big+', so half of '+big+' is '+D.k+'.',true);
tell('Double '+D.k+' is '+D.k+' + '+D.k+' = '+big+'. So half of '+big+' is '+D.k+'.',true)}
/* ---------- step 4 ---------- */
function judgeTed(v){const T=K.TED[st.s4];if(A.step!==4||!T)return;
if(v===T.ok){st.s4++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing helpers ---------- */
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?17:19),R=wrap(t,r.w-12,px);
R.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s===0)return st.s0>=K.SHARE0.length;if(s===1)return st.s1>=K.HALF1.length;if(s===2)return st.s2>=K.ODDS.length;if(s===3)return st.s3>=K.DOUBLES.length;if(s===4)return st.s4>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?K.DONE[s]:null,t=s===5?'Challenge: what is half?':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
/* draw two plates with fruit on them; returns plate hit zones */
function twoPlates(y,P,kind,over,label){const pw=A.W*.42,ph=Math.max(70,Math.min(110,pw*.5)),cx=[A.W*.26,A.W*.74],out=[];
[0,1].forEach(i=>{plate(cx[i],y+ph/2,pw,ph,null,P[i]);
const n=P[i],cols=Math.min(3,Math.max(1,n)),r=Math.min(13,pw/(cols*2.6));
for(let j=0;j<n;j++){const col=j%cols,row=Math.floor(j/cols),rows=Math.ceil(n/cols);fruit(kind,cx[i]+(col-(Math.min(cols,n)-1)/2)*r*2.5,y+ph/2+(row-(rows-1)/2)*r*2.3,r)}
txt(String(P[i]),cx[i],y+ph+16,{px:A.narrow?18:20,al:'center'});out.push({k:'plate',i,x:cx[i]-pw/2,y:y,w:pw,h:ph})});
if(over){fruit(kind,A.W/2,y+ph+44,12);txt('1 left over',A.W/2,y+ph+68,{px:15,al:'center',col:tone('warn')})}
if(label)txt(label,A.W/2,y-6,{px:A.narrow?15:17,al:'center',col:tone('soft')});
return out}
function pile(n,kind,y,done){const left=n-done,r=12,cols=Math.max(1,Math.min(left,8)),x0=A.W/2-(cols-1)*r*2.4/1;
for(let j=0;j<left;j++)fruit(kind,A.W/2+(j%cols-(cols-1)/2)*r*2.4,y+Math.floor(j/cols)*r*2.4,r);
txt(left?left+' to share':'All shared',A.W/2,y+Math.ceil(left/cols)*r*2.4+8,{px:15,al:'center',col:tone('soft')})}
function progress(i,n,y0){txt((i+1)+' of '+n,A.W-16,y0+8,{px:13,al:'right',col:tone('soft'),wt:700})}
/* ---------- scenes ---------- */
function scene0(y0){const S=K.SHARE0[st.s0];if(!S){txt('3 sets shared equally',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s0,K.SHARE0.length,y0);pile(S.n,S.kind,y0+26,st.p0[0]+st.p0[1]);
const py=y0+26+Math.ceil(S.n/8)*29+34;zones.push(...twoPlates(py,st.p0,S.kind,0).map(z=>({...z,k:'plate0'})));
const bw=A.W*.42,bh=52,by=Math.min(A.H-bh-6,py+Math.max(70,Math.min(110,A.W*.42*.5))+34);
const a={x:A.W*.05,y:by,w:bw,h:bh},b={x:A.W*.53,y:by,w:bw,h:bh};btn(a,'Share one');btn(b,'All on one plate?',{fill:tone('card'),edge:tone('rim'),px:A.narrow?15:17});
zones.push({k:'share0',...a},{k:'pile0',...b});
if(st.drag&&st.drag.moved)fruit(S.kind,st.drag.x,st.drag.y,14)}
function scene1(y0){const H=K.HALF1[st.s1];if(!H){txt('4 halves found',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s1,K.HALF1.length,y0);txt(H.n+' shared into two equal groups',A.W/2,y0+16,{px:A.narrow?16:18,al:'center'});
const h=H.n/2,py=y0+30;twoPlates(py,[h,h],H.kind,0);
const qy=py+Math.max(70,Math.min(110,A.W*.42*.5))+36;txt('How many is half of '+H.n+'?',A.W/2,qy,{px:A.narrow?17:19,al:'center'});
const opts=[...new Set([h,H.n-2,2,H.n])].sort((a,b)=>a-b),gp=8,bw=(A.W-24-gp*(opts.length-1))/opts.length,by=qy+16,bh=Math.max(52,Math.min(64,A.H-by-8));
opts.forEach((n,j)=>{const r={x:12+j*(bw+gp),y:by,w:bw,h:bh};btn(r,String(n),{px:22});zones.push({k:'half',n,...r})})}
function scene2(y0){const O=K.ODDS[st.s2];if(!O){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s2,K.ODDS.length,y0);const done=st.p2[0]+st.p2[1]+st.over2;pile(O.n,O.kind,y0+22,done);
const py=y0+22+Math.ceil(O.n/8)*29+30;twoPlates(py,st.p2,O.kind,st.over2);
const by=Math.min(A.H-56,py+Math.max(70,Math.min(110,A.W*.42*.5))+ (st.over2?78:34)),bh=50;
if(done<O.n){const r={x:A.W*.2,y:by,w:A.W*.6,h:bh};btn(r,'Share one');zones.push({k:'share2',...r})}
else{const w=(A.W-40)/2;[['Two equal groups',true],['One left over',false]].forEach(([t,v],j)=>{const r={x:16+j*(w+8),y:by,w,h:bh};btn(r,t,{px:A.narrow?16:18});zones.push({k:'odd',v,...r})})}}
function scene3(y0){const D=K.DOUBLES[st.s3];if(!D){txt('4 halves from doubles',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s3,K.DOUBLES.length,y0);const big=D.k*2;
const r={x:A.W*.1,y:y0+14,w:A.W*.8,h:64};box(r,tone('card'),tone('line'),2,14);
txt('Double '+D.k+' = '+D.k+' + '+D.k+' = '+big,A.W/2,r.y+32,{px:A.narrow?20:24,al:'center'});
twoPlates(r.y+92,[D.k,D.k],'grape',0);
const qy=r.y+92+Math.max(70,Math.min(110,A.W*.42*.5))+36;txt('So what is half of '+big+'?',A.W/2,qy,{px:A.narrow?17:19,al:'center'});
const opts=[...new Set([D.k,big,big-2,2])].sort((a,b)=>a-b),gp=8,bw=(A.W-24-gp*(opts.length-1))/opts.length,by=qy+16,bh=Math.max(52,Math.min(64,A.H-by-8));
opts.forEach((n,j)=>{const rr={x:12+j*(bw+gp),y:by,w:bw,h:bh};btn(rr,String(n),{px:22});zones.push({k:'dbl',n,...rr})})}
function scene4(y0){const T=K.TED[st.s4];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s4,K.TED.length,y0);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)scene1(y);else if(s===2)scene2(y);else if(s===3)scene3(y);else if(s===4)scene4(y);
else{txt('Half of 8: two equal groups',A.W/2,y+20,{px:A.narrow?17:19,al:'center'});twoPlates(y+40,[4,4],'berry',0)}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));
if(A.step===0&&!z&&K.SHARE0[st.s0]){st.drag={x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
if(!z)return false;st.press=z;if(A.step===0&&z.k!=='plate0'){st.drag={x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false}}return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='plate0'&&inside(p,z));if(z)return dropOn(z.i);return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='share0')shareNext();if(pr.k==='pile0')pileAll();if(pr.k==='half')pickHalf(pr.n);
if(pr.k==='share2')shareOdd();if(pr.k==='odd')judgeOdd(pr.v);if(pr.k==='dbl')pickDouble(pr.n);if(pr.k==='ted')judgeTed(pr.v);
if(pr.k==='plate0')tell('Drag a grape from the pile onto a plate, or tap Share one.')}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0&&K.SHARE0[st.s0]){add('Share one',shareNext);add('Left plate',()=>dropOn(0));add('Right plate',()=>dropOn(1));add('All on one plate?',pileAll)}
if(s===1&&K.HALF1[st.s1]){const H=K.HALF1[st.s1];[...new Set([H.n/2,H.n-2,2,H.n])].sort((a,b)=>a-b).forEach(n=>add(String(n),()=>pickHalf(n)))}
if(s===2&&K.ODDS[st.s2]){const O=K.ODDS[st.s2];if(st.p2[0]+st.p2[1]+st.over2<O.n)add('Share one',shareOdd);else{add('Two equal groups',()=>judgeOdd(true));add('One left over',()=>judgeOdd(false))}}
if(s===3&&K.DOUBLES[st.s3]){const D=K.DOUBLES[st.s3],big=D.k*2;[...new Set([D.k,big,big-2,2])].sort((a,b)=>a-b).forEach(n=>add(String(n),()=>pickDouble(n)))}
if(s===4&&K.TED[st.s4]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Half means two equal groups.';
if(tag==='take2')m='Half is not take away 2. Half means two equal groups: half of 6 is 3, because 3 and 3 make 6.';
if(tag==='plates')m='2 is the number of groups. Half is how many are in each group.';
if(tag==='uneven')m='3 and 4 are not equal. Two halves must be the same, and 7 leaves one over.';
if(tag==='double')m='7 and 7 would be double 7. Shared between two, 7 gives 3 and 3 with 1 left over.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{s0:0,p0:[0,0],s1:0,s2:0,p2:[0,0],over2:0,s3:0,s4:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)K.SHARE0.forEach(S=>{for(let j=0;j<S.n;j++)plan.push(shareNext)});
if(i===1)K.HALF1.forEach(H=>plan.push(()=>pickHalf(H.n/2)));
if(i===2)K.ODDS.forEach(O=>{for(let j=0;j<O.n;j++)plan.push(shareOdd);plan.push(()=>judgeOdd(O.n%2===0))});
if(i===3)K.DOUBLES.forEach(D=>plan.push(()=>pickDouble(D.k)));
if(i===4)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,110)};setTimeout(next,150)}
const STEPS=[
{h:'Share one at a time',p:'One for this plate, one for that plate. Then both plates have the same.',
predict:{q:'6 grapes shared one at a time onto 2 plates. Same on each?',opts:['No, one plate gets more','Yes, 3 on each'],ans:1},
task:'Share 3 sets of grapes',show:()=>demo(0),go:()=>begin(0)},
{h:'How many is half?',p:'Half is how many are on one of the two equal plates.',
predict:{q:'Half of 10 is...',opts:['8, ten take away 2','5, because 5 and 5 make 10'],ans:1},
task:'Find 4 halves',show:()=>demo(1),go:()=>begin(1)},
{h:'Even or odd?',p:'Even numbers split into two equal groups. Odd numbers leave one over.',
predict:{q:'Can 7 grapes go into two equal groups?',opts:['Yes','No, one is left over'],ans:1},
task:'Check 5 numbers',show:()=>demo(2),go:()=>begin(2)},
{h:'Use a double',p:'Half of a double is the number you doubled.',task:'Find 4 halves from doubles',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy says something about halves. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
