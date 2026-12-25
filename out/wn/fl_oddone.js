/* Flagship - Which one does not belong? Find it and say why (Learning to Learn, ages 4-5). Data: oddone_art.js. */
(()=>{const K=ODDONEKIT;
VIS.reg('flagoddone',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const SETS=[K.FIND,K.WHY,K.DRAG,K.RULE,K.FIND];
const cur=()=>{const R=SETS[A.step];return R?R[st.r]:null};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function fresh(){st.sel=null;st.drag=null;st.picked=null;st.why=false;st.ask=0;st.boxed=false;st.seen={}}
function nextRound(msg){st.r++;fresh();const R=cur();tell(msg+(R?' Next one.':' All done!'))}
const oddOf=R=>A.step===3?R.asks[st.ask].odd:R.odd;
const shareOf=R=>A.step===3?R.asks[st.ask].share:R.share;
const lookOf=R=>A.step===3?R.asks[st.ask].look:R.look;
function whyText(R,odd,share){const o=R.items[odd==null?oddOf(R):odd];return cap(o.n)+' does not belong, because the others are all '+(share||shareOf(R))+'.'}
/* ---------- picking the odd one ---------- */
function see(i){st.seen[i]=true}
function pickOdd(i){const R=cur();if(!R||![0,2,3,4].includes(A.step))return;see(i);
if(A.step===2){st.sel=i;return tell(cap(R.items[i].n)+' picked. Now drag it into the box, or tap the box.')}
if(i!==oddOf(R)){const o=R.items[oddOf(R)];
 if(A.step===4&&i!==oddOf(R))return tell('Look at every one. '+cap(R.items[i].n)+' is '+shareOf(R)+', like most of the others. '+cap(o.n)+' is the one that does not belong.',true);
 return tell('Look again. '+cap(R.items[i].n)+' is '+shareOf(R)+', like most of the others. The odd one out is the '+o.n+'.',true)}
if(A.step===3){const a=R.asks[st.ask];
 if(st.ask===0){st.ask=1;st.sel=null;return tell('Yes! '+whyText(R,a.odd,a.share)+' Now look at '+R.asks[1].look+'.')}
 return nextRound('Yes! '+whyText(R,a.odd,a.share)+' A new way to look can change the odd one out.')}
nextRound('Yes! '+whyText(R))}
/* ---------- say why ---------- */
function pickWhyItem(i){const R=cur();if(!R||A.step!==1)return;see(i);
if(i!==R.odd)return tell('Look again. '+cap(R.items[i].n)+' is '+R.share+', like most of the others. Find the one that is not.',true);
st.picked=i;tell('Yes, the '+R.items[i].n+'. Now say why. Tap a reason.')}
function pickReason(j){const R=cur();if(!R||A.step!==1)return;
if(st.picked==null)return tell('Tap the odd one out first.',true);
if(j!==R.ok){const t=R.reasons[j];
 if(/first|last|second/.test(t))return tell('Where it sits does not tell you. Say what the others share: the others are all '+R.share+'.',true);
 return tell('That is true, but it is not why it does not belong. The others are all '+R.share+'.',true)}
nextRound('Yes! '+whyText(R))}
/* ---------- drag to the box ---------- */
function dropBox(i){const R=cur();if(!R||A.step!==2)return;
if(i!==R.odd){st.sel=null;return tell('That one belongs. '+cap(R.items[i].n)+' is '+R.share+', like most of the others. Drag the odd one out.',true)}
st.boxed=true;nextRound('Yes! '+whyText(R))}
/* ---------- Ted ---------- */
function judgeTed(v){const T=K.TED[st.s5];if(A.step!==5||!T)return;
if(v===T.ok){st.s5++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing ---------- */
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?16:18),L=wrap(t,r.w-12,px);
L.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(L.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function shape(it,x,y,s){const k=g(),r=it.size==='small'?s*.55:s;k.save();k.fillStyle=tone(it.col);k.strokeStyle=tone('outline');k.lineWidth=2;k.beginPath();
if(it.shape==='circle')k.arc(x,y,r,0,7);
else if(it.shape==='square')k.rect(x-r,y-r,2*r,2*r);
else if(it.shape==='triangle'){k.moveTo(x,y-r);k.lineTo(x+r,y+r*.8);k.lineTo(x-r,y+r*.8);k.closePath()}
else{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;k.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}k.closePath()}
k.fill();k.stroke();k.restore()}
function itemTile(it,r,o){o=o||{};box(r,tone('card'),o.sel?tone('pick'):tone('rim'),o.sel?4:2,12);
shape(it,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.26);
const px=A.narrow?12:14;wrap(it.n,r.w-6,px).slice(0,2).forEach((l,j)=>txt(l,r.x+r.w/2,r.y+r.h-24+j*(px+2),{px,al:'center'}))}
function progress(i,n){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
function solved(){const s=A.step;if(s<5)return st.r>=SETS[s].length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: which one does not belong?':bn||K.HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function row(R,y,h){const n=R.items.length,w=(A.W-24-(n-1)*8)/n;R.items.forEach((it,i)=>{if(A.step===2&&st.boxed)return;const r={x:12+i*(w+8),y,w,h};itemTile(it,r,{sel:st.sel===i||st.picked===i});zones.push({k:'item',i,...r})})}
function sceneFind(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,SETS[A.step].length);
const prompt=A.step===3?'Look at '+lookOf(R)+'. Which one does not belong?':A.step===4?'Look at every one. Which one does not belong?':'Which one does not belong?';
wrap(prompt,A.W-24,A.narrow?16:18).forEach((l,j)=>txt(l,A.W/2,y0+14+j*20,{px:A.narrow?16:18,al:'center'}));
const h=Math.min(150,A.H*.32);row(R,y0+40+20*(wrap(prompt,A.W-24,A.narrow?16:18).length-1),h)}
function sceneWhy(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.WHY.length);txt(st.picked==null?'Tap the odd one out.':'Now tap why it does not belong.',A.W/2,y0+14,{px:A.narrow?16:18,al:'center'});
const h=Math.min(120,A.H*.26);row(R,y0+30,h);
const by=y0+30+h+12,bh=54;R.reasons.forEach((t,j)=>{const r={x:12,y:by+j*(bh+8),w:A.W-24,h:bh};btn(r,t,{px:A.narrow?15:17});zones.push({k:'reason',j,...r})})}
function sceneDrag(y0){const R=cur();if(!R){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,K.DRAG.length);txt('Drag the odd one out into the box.',A.W/2,y0+14,{px:A.narrow?16:18,al:'center'});
const h=Math.min(130,A.H*.28);row(R,y0+30,h);
const bw=Math.min(260,A.W-48),br={x:(A.W-bw)/2,y:y0+30+h+16,w:bw,h:84};box(br,tone('box'),tone('pick'),3,14);
txt('does not belong',br.x+bw/2,br.y+42,{px:A.narrow?17:19,al:'center',col:tone('pick')});zones.push({k:'box',...br})}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
const L=wrap('"'+T.s+'"',A.W-48,A.narrow?16:18),bh=L.length*23+20;box({x:16,y:y0+22,w:A.W-32,h:bh},tone('card'),tone('line'),2,16);
L.forEach((l,q)=>txt(l,28,y0+22+20+q*23,{px:A.narrow?16:18}));txt('Ted says:',28,y0+8,{px:13,col:tone('soft')});progress(st.s5,K.TED.length);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0||s===3||s===4)sceneFind(y);else if(s===1)sceneWhy(y);else if(s===2)sceneDrag(y);else if(s===5)scene5(y);
else{txt('Which one does not belong?',A.W/2,y+30,{px:18,al:'center'})}
if(st.drag&&st.drag.moved){const R=cur();if(R)itemTile(R.items[st.drag.i],{x:st.drag.x-40,y:st.drag.y-40,w:80,h:80})}
A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='item'&&A.step===2)st.drag={i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='box'&&inside(p,z));if(z){dropBox(d.i);return}return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='item'){if(A.step===1)pickWhyItem(pr.i);else pickOdd(pr.i)}
 if(pr.k==='reason')pickReason(pr.j);if(pr.k==='box'&&st.sel!=null)dropBox(st.sel);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
const R=cur();
if((s===0||s===3||s===4)&&R)R.items.forEach((it,i)=>add('Pick the '+it.n+' ('+(i+1)+')',()=>pickOdd(i)));
if(s===1&&R){if(st.picked==null)R.items.forEach((it,i)=>add('Pick the '+it.n+' ('+(i+1)+')',()=>pickWhyItem(i)));else R.reasons.forEach((t,j)=>add(cap(t),()=>pickReason(j)))}
if(s===2&&R){R.items.forEach((it,i)=>add('Pick the '+it.n+' ('+(i+1)+')',()=>pickOdd(i)));if(st.sel!=null)add('Put it in the box',()=>dropBox(st.sel))}
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Look at what most of them share. The odd one out does not share it.';
if(tag==='first')m='Where it sits does not matter. Look at what most of them share.';
if(tag==='all')m='One of them does not share what the others share. That one is the odd one out.';
if(tag==='colour')m='Look at the shape here, not the colour. The others are all squares.';
if(tag==='look')m='Look at what the question says to look at. Shape and colour can give different answers.';
if(tag==='share')m='That one shares what most of them share, so it belongs.';
if(tag==='same')m='The same set can have a different odd one out when you look at something else.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{r:0,s5:0,msg:null,oops:false,sel:null,drag:null,press:null,picked:null,ask:0,boxed:false,seen:{},check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0||i===4)SETS[i].forEach(R=>plan.push(()=>pickOdd(R.odd)));
if(i===1)K.WHY.forEach(R=>{plan.push(()=>pickWhyItem(R.odd));plan.push(()=>pickReason(R.ok))});
if(i===2)K.DRAG.forEach(R=>plan.push(()=>dropBox(R.odd)));
if(i===3)K.RULE.forEach(R=>{plan.push(()=>pickOdd(R.asks[0].odd));plan.push(()=>pickOdd(R.asks[1].odd))});
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,120)};setTimeout(next,150)}
const STEPS=[
{h:'Find the odd one out',p:'Look at every thing. Tap the one that does not belong.',
predict:{q:'Three circles are red and one is blue. Which one does not belong?',opts:['The blue circle','The first red circle'],ans:0},
task:'Find the odd one out in 3 sets',show:()=>demo(0),go:()=>begin(0)},
{h:'Say why',p:'Pick the odd one out, then say why it does not belong.',
predict:{q:'Three blue squares and one blue circle. Why is the circle the odd one out?',opts:['Because it is blue','Because the others are all squares'],ans:1},
task:'Say why in 3 sets',show:()=>demo(1),go:()=>begin(1)},
{h:'Drag it to the box',p:'Drag the odd one out into the box that says does not belong.',task:'Drag the odd one out in 3 sets',show:()=>demo(2),go:()=>begin(2)},
{h:'A new way to look',p:'Look at colour, then at shape or size. The odd one out can change.',task:'Find the odd one out two ways in 3 sets',show:()=>demo(3),go:()=>begin(3)},
{h:'Look at every one',p:'Do not stop at the first two. Look at every thing.',task:'Find the odd one out in 3 sets',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted says something about the odd one out. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
