/* Flagship - How many more? Count the ones left over (Mathematics, ages 4-5). Data: manymore_art.js. */
(()=>{const K=MANYMOREKIT;
VIS.reg('flagmanymore',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const ROUNDS=[K.MATCH,K.COUNT,K.ONLY,K.SAME,K.ZERO];
const cur=()=>{const R=ROUNDS[A.step];return R?R[st.r]:null};
const big=R=>R.a>=R.b?'t':'b',small=R=>R.a>=R.b?'b':'t';
const cnt=(R,row)=>row==='t'?R.a:R.b,diff=R=>Math.abs(R.a-R.b),pairs=R=>Math.min(R.a,R.b);
const name=row=>row==='t'?K.TOP:K.BOT,one=row=>row==='t'?'circle':'square';
const plural=(n,row)=>n+' '+one(row)+(n===1?'':'s');
function matched(){const R=cur();return !!R&&st.pairs.length>=pairs(R)}
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function nextRound(msg){st.r++;st.pairs=[];st.sel=null;st.drag=null;st.added=0;st.ans=null;const R=cur();
tell(msg+(R?' Next one.':' All done!'))}
function matchedMsg(R){const d=diff(R);if(!d)return 'Every one has a partner. Nothing is left over.';
return plural(d,big(R))+' left over, with no partner.'}
/* ---------- matching ---------- */
function pair(ti,bi){const R=cur();if(!R||st.ans!=null)return;
if(st.pairs.some(p=>p[0]===ti))return tell('That circle already has a square. Pick a circle with no partner.',true);
if(st.pairs.some(p=>p[1]===bi))return tell('That square is already in a pair. Pick a square with no partner.',true);
st.pairs.push([ti,bi]);st.sel=null;
if(matched()){if(A.step===0)return tell('All matched! '+matchedMsg(R));if(A.step===3)return tell('All matched! Look at the '+name(big(R))+' left over. Now make them the same.');return tell('All matched! Count the '+name(big(R))+' left over, with no partner. How many more? Tap the number.')}
tell('A pair! '+st.pairs.length+' of '+pairs(R)+' pairs made.')}
function matchNext(){const R=cur();if(!R)return;const ti=[...Array(R.a).keys()].find(i=>!st.pairs.some(p=>p[0]===i)),bi=[...Array(R.b).keys()].find(i=>!st.pairs.some(p=>p[1]===i));
if(ti==null||bi==null)return tell('Every pair is made. '+matchedMsg(R));pair(ti,bi)}
function tapItem(row,i){const R=cur();if(!R||matched())return tell(matchedMsg(R));
const inPair=st.pairs.some(p=>row==='t'?p[0]===i:p[1]===i);if(inPair)return tell('That one is already in a pair.',true);
if(!st.sel){st.sel={row,i};return tell('Now tap a '+one(row==='t'?'b':'t')+' to pair it with.')}
if(st.sel.row===row){st.sel={row,i};return tell('Pick one from the other row to make a pair.')}
if(row==='t')pair(i,st.sel.i);else pair(st.sel.i,i)}
function nextMatch(){if(A.step!==0)return;const R=cur();if(!matched())return tell('Match them first. Make every pair you can.',true);nextRound('Matched!')}
/* ---------- number answers ---------- */
function pickNum(n){const R=cur();if(!R||A.step===0||A.step===3||A.step===5)return;
if(!matched())return tell('Match the groups one to one first, so you can see the ones left over.',true);
const d=diff(R),bn=cnt(R,big(R));
if(n===d){st.ans=n;if(!d)return nextRound('Yes! Nothing is left over, so the groups are the same: 0 more.');
 return nextRound('Yes! '+plural(d,big(R))+' left over, so there '+(d===1?'is 1 more ':'are '+d+' more ')+name(big(R))+'.')}
if(n===bn)return tell('That counts all '+plural(bn,big(R))+'. Count only the ones left over, with no partner: '+d+'.',true);
if(n===cnt(R,small(R)))return tell('That counts the smaller group. Count the ones left over, with no partner: '+d+'.',true);
if(!d)return tell('Look again. Every one has a partner, so nothing is left over: 0 more.',true);
tell('Count the ones left over, one by one. There '+(d===1?'is 1.':'are '+d+'.'),true)}
/* ---------- make them the same ---------- */
function need(R){return diff(R)}
function addOne(){const R=cur();if(!R||A.step!==3)return;
if(!matched())return tell('Match the groups one to one first, so you can see how many are left over.',true);
if(!diff(R))return tell('Nothing is left over. The groups are already the same.',false);
if(st.added>=need(R))return tell('The groups are the same now. Tap Done.',false);
st.added++;const same=st.added===need(R);
tell(same?'Both groups now have '+R.a+'. They are the same! Tap Done.':'Added one. '+st.added+' of '+need(R)+' added.')}
function doneSame(){const R=cur();if(!R||A.step!==3)return;
if(!matched())return tell('Match the groups one to one first.',true);
if(st.added<need(R))return tell(diff(R)?'Not the same yet. Add one for each '+one(big(R))+' left over: '+need(R)+' to add.':'Nothing is left over.',true);
nextRound(diff(R)?'Yes! You added '+need(R)+', one for each left over, so both groups are the same.':'Yes! Nothing was left over, so the groups were already the same.')}
/* ---------- Ted ---------- */
function judgeTed(v){const T=K.TED[st.s5];if(A.step!==5||!T)return;
if(v===T.ok){st.s5++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing ---------- */
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?18:20),L=wrap(t,r.w-12,px);
L.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(L.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s<5)return st.r>=ROUNDS[s].length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: how many more?':bn||K.HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function shape(row,x,y,s,o){o=o||{};const k=g();k.save();k.fillStyle=tone(row==='t'?'top':'bot');k.strokeStyle=tone('ink');k.lineWidth=2;
k.beginPath();if(row==='t')k.arc(x,y,s*.46,0,7);else k.rect(x-s*.42,y-s*.42,s*.84,s*.84);k.fill();k.stroke();
if(o.left){k.setLineDash([5,4]);k.strokeStyle=tone('left');k.lineWidth=3.5;k.beginPath();k.arc(x,y,s*.66,0,7);k.stroke()}
if(o.sel){k.strokeStyle=tone('pick');k.lineWidth=4;k.beginPath();k.arc(x,y,s*.7,0,7);k.stroke()}
k.restore()}
/* lay out both rows; returns positions */
function layout(R,y0,h){const n=Math.max(R.a,R.b,1),s=Math.min(54,(A.W-28)/n*.92,h*.36),gap=(A.W-24)/Math.max(n,5);
const topY=y0+h*.24,botY=y0+h*.74,x0=A.W/2-gap*(n-1)/2,xs=cnt=>{const sp=(R.spread&&cnt===R.b&&cnt>1)?Math.min(gap*1.5,(A.W-20-s*.6-x0)/(cnt-1)):gap;return [...Array(cnt).keys()].map(i=>x0+i*sp)};
return{s,topY,botY,tx:xs(R.a),bx:xs(R.b)}}
function rows(R,y0,h,opts){opts=opts||{};const L=layout(R,y0,h),k=g(),done=matched()||A.step===6;
box({x:8,y:y0,w:A.W-16,h},tone('tray'),tone('rim'),1.5,14);
txt(cnt(R,'t')+' '+K.TOP,16,y0+14,{px:13,col:tone('soft')});txt(cnt(R,'b')+' '+K.BOT,16,y0+h-12,{px:13,col:tone('soft')});
k.save();k.strokeStyle=tone('pair');k.lineWidth=3;st.pairs.forEach(([ti,bi])=>{k.beginPath();k.moveTo(L.tx[ti],L.topY+L.s*.5);k.lineTo(L.bx[bi],L.botY-L.s*.5);k.stroke()});k.restore();
const showLeft=done&&(A.step!==3||st.added<diff(R));
L.tx.forEach((x,i)=>{const paired=st.pairs.some(p=>p[0]===i);shape('t',x,L.topY,L.s,{left:showLeft&&!paired&&big(R)==='t',sel:st.sel&&st.sel.row==='t'&&st.sel.i===i});
 zones.push({k:'item',row:'t',i,x:x-L.s*.6,y:L.topY-L.s*.6,w:L.s*1.2,h:L.s*1.2})});
L.bx.forEach((x,i)=>{const paired=st.pairs.some(p=>p[1]===i);shape('b',x,L.botY,L.s,{left:showLeft&&!paired&&big(R)==='b',sel:st.sel&&st.sel.row==='b'&&st.sel.i===i});
 zones.push({k:'item',row:'b',i,x:x-L.s*.6,y:L.botY-L.s*.6,w:L.s*1.2,h:L.s*1.2})});
if(A.step===3&&st.added){const sm=small(R),bg=big(R),arr=sm==='t'?L.tx:L.bx,y=sm==='t'?L.topY:L.botY,barr=bg==='t'?L.tx:L.bx;
 for(let j=0;j<st.added;j++){const x=barr[arr.length+j];shape(sm,x,y,L.s,{});}}
if(done&&diff(R)&&A.step===0)txt(plural(diff(R),big(R))+' left over',A.W-16,y0+h-12,{px:13,al:'right',col:tone('left')});
if(st.drag&&st.drag.moved)shape(st.drag.row,st.drag.x,st.drag.y,L.s,{});
return L}
function numRow(y,h){const n=8,w=(A.W-24-7*6)/n;for(let i=0;i<n;i++){const r={x:12+i*(w+6),y,w,h};btn(r,String(i),{px:A.narrow?20:22});zones.push({k:'num',v:i,...r})}}
function progress(i,n){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
function scene(y0){const R=cur(),s=A.step;if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,ROUNDS[s].length);const rh=Math.min(230,A.H*.46);rows(R,y0+4,rh);
const by=y0+rh+14;
if(s===0){const w=(A.W-40)/2,a={x:16,y:by,w,h:56},b={x:24+w,y:by,w,h:56};btn(a,'Match a pair');btn(b,'Next',{fill:tone('card'),edge:tone('rim')});zones.push({k:'mpair',...a},{k:'mnext',...b});return}
if(s===3){const w=(A.W-40)/2,a={x:16,y:by,w,h:56},b={x:24+w,y:by,w,h:56};
 if(!matched()){const m={x:A.W*.2,y:by,w:A.W*.6,h:56};btn(m,'Match a pair');zones.push({k:'mpair',...m});return}
 btn(a,'Add one');btn(b,'Done',{fill:tone('card'),edge:tone('rim')});zones.push({k:'add',...a},{k:'sdone',...b});
 const tray={x:A.W*.3,y:by+66,w:A.W*.4,h:50};return}
txt(matched()?'How many more '+name(big(R))+'?':'Match them first',A.W/2,by+8,{px:A.narrow?16:18,al:'center'});
numRow(by+24,54)}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+80,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,L=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=L.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
L.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s5,K.TED.length);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s<5)scene(y);else if(s===5)scene5(y);else{const R={a:5,b:3};st.pairs=[[0,0],[1,1],[2,2]];rows(R,y+10,Math.min(230,A.H*.5));st.pairs=[]}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='item'&&A.step<5&&!matched())st.drag={row:z.row,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};
if(z.k==='add'&&A.step===3)st.drag={spare:true,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};
return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved&&!d.spare){const z=zones.slice().reverse().find(z=>z.k==='item'&&z.row!==d.row&&inside(p,z));
 if(z){if(d.row==='t')pair(d.i,z.i);else pair(z.i,d.i);return}return A.redraw()}
if(d&&d.moved&&d.spare){return addOne()}
if(pr&&inside(p,pr)){if(pr.k==='item')tapItem(pr.row,pr.i);if(pr.k==='mpair')matchNext();if(pr.k==='mnext')nextMatch();
 if(pr.k==='num')pickNum(pr.v);if(pr.k==='add')addOne();if(pr.k==='sdone')doneSame();if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
const R=cur();
if(s<5&&R){if(!matched())add('Match a pair',matchNext);
 if(s===0)add('Next',nextMatch);
 if(s===3&&matched()){add('Add one',addOne);add('Done',doneSame)}
 if((s===1||s===2||s===4)&&matched())for(let i=0;i<8;i++)add(String(i),()=>pickNum(i))}
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Match one to one, then count the ones left over.';
if(tag==='whole')m='Count only the ones left over, with no partner, not the whole bigger group.';
if(tag==='small')m='The smaller group tells you how many pairs there are. Count the ones left over to find how many more.';
if(tag==='misc')m='Match one to one. The ones left over show how many more; nothing left over means 0 more.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{r:0,pairs:[],sel:null,drag:null,press:null,added:0,ans:null,s5:0,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function autoMatch(){const R=cur(),plan=[];if(!R)return plan;for(let j=pairs(R)-st.pairs.length;j>0;j--)plan.push(matchNext);return plan}
function demo(i){STEPS[i].go();const plan=[];
(i===5?[]:ROUNDS[i]).forEach(R=>{plan.push(...Array(pairs(R)).fill(matchNext));
 if(i===0)plan.push(nextMatch);
 else if(i===3){for(let j=0;j<diff(R);j++)plan.push(addOne);plan.push(doneSame)}
 else plan.push(()=>pickNum(diff(R)))});
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));

let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,120)};setTimeout(next,150)}
const STEPS=[
{h:'Match them one to one',p:'One circle with one square. The ones left over show how many more.',
predict:{q:'5 circles and 3 squares. After matching, how many circles are left over?',opts:['5','2'],ans:1},
task:'Match 3 pairs of groups one to one',show:()=>demo(0),go:()=>begin(0)},
{h:'Count the ones left over',p:'How many more? Count the ones with no partner.',
predict:{q:'5 circles and 2 squares. How many more circles?',opts:['5','3'],ans:1},
task:'Find how many more in 3 pairs of groups',show:()=>demo(1),go:()=>begin(1)},
{h:'Count only the leftovers',p:'Do not count the whole bigger group.',
predict:{q:'6 circles and 2 squares. Ted counts all 6 circles. Is that how many more?',opts:['Yes, 6 more','No, count only the leftovers'],ans:1},
task:'Count only the leftovers in 3 pairs of groups',show:()=>demo(2),go:()=>begin(2)},
{h:'Make them the same',p:'Add one to the smaller group for each one left over.',task:'Make 3 pairs of groups the same',show:()=>demo(3),go:()=>begin(3)},
{h:'Nothing left over?',p:'If every one has a partner, the groups are the same: 0 more.',task:'Say how many more for 3 pairs of groups',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted says something about how many more. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
