/* Flagship - Say the sounds: split a word into its sounds (English Phonics, ages 3-4). Data: oralseg_art.js. */
(()=>{const K=ORALSEGKIT;
VIS.reg('flagoralseg',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const ROUNDS=[K.PULL,K.COUNT,K.DIG,K.ORDER,K.PULL];
const cur=()=>{const R=ROUNDS[A.step];return R?R.flat()[st.r]:null};
const W=id=>K.W[id];
const say=id=>W(id).s.join('-');
const isPlace=()=>A.step===0||A.step===3||A.step===4;
const isTap=()=>A.step===1||A.step===2;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function fresh(){const id=cur();st.drag=null;st.press=null;st.taps=0;st.filled=[];st.used=[];
 if(id&&isPlace()){const s=W(id).s;let t=shuffle(s.map((x,i)=>i));if(t.every((v,i)=>v===i)&&s.length>1)t=t.reverse();st.tiles=t;st.filled=s.map(()=>null)}}
function nextRound(msg){st.r++;fresh();tell(msg+(cur()?' Next word.':' All done!'))}
/* ---------- place sounds in order ---------- */
function place(tileIdx,slot){const id=cur();if(!id||!isPlace())return;const s=W(id).s;
if(st.used.includes(tileIdx))return;
const want=st.filled.findIndex(v=>v==null);if(want<0)return;
if(slot!=null&&slot!==want)return tell('Fill the boxes from the left, the start of the word.',true);
const snd=s[tileIdx];
if(snd!==s[want]){const back=tileIdx<want;return tell(back?'That sound comes earlier in '+W(id).w+'. The next sound is /'+s[want]+'/.':'Not yet. Say '+W(id).w+' slowly. The next sound is /'+s[want]+'/.',true)}
st.filled[want]=tileIdx;st.used.push(tileIdx);
if(st.filled.every(v=>v!=null))return nextRound('Yes! '+W(id).w+' is '+say(id)+'. '+s.length+' sounds, in order.');
tell('/'+snd+'/. Next sound?')}
function placeNext(){const id=cur();if(!id||!isPlace())return;const s=W(id).s,want=st.filled.findIndex(v=>v==null);if(want<0)return;
const tile=st.tiles.find(i=>!st.used.includes(i)&&s[i]===s[want]);if(tile!=null)place(tile,want)}
/* ---------- tap once for each sound ---------- */
function tapWord(){const id=cur();if(!id||!isTap())return;const n=W(id).s.length;
if(st.taps>=n+1)return tell('That is more taps than sounds. Tap Start again, or tap how many sounds.',true);
st.taps++;tell('Tap! '+st.taps+(st.taps===1?' tap':' taps')+'. Tap once more for each sound, then tap how many.')}
function pickCount(n){const id=cur();if(!id||!isTap())return;const w=W(id),k=w.s.length;
if(!st.taps)return tell('Tap the picture once for each sound first.',true);
if(n===k){if(st.taps!==k)return tell('You tapped '+st.taps+' times, but '+w.w+' is '+say(id)+': '+k+' sounds. Tap Start again and tap once for each sound.',true);
 return nextRound('Yes! '+w.w+' is '+say(id)+': '+k+' sounds.')}
if(n===w.letters&&w.letters!==k)return tell('That counts the letters. '+w.s.find(x=>x.length>1)+' is two letters but one sound, so '+w.w+' is '+say(id)+': '+k+' sounds.',true);
if(n===1)return tell('That counts the whole word as one. Pull it apart: '+say(id)+' is '+k+' sounds.',true);
if(st.taps!==k)return tell('You tapped '+st.taps+'. Count your taps, one for each sound: '+say(id)+'.',true);
tell('Count again: '+say(id)+' is '+k+' sounds.',true)}
function resetTaps(){st.taps=0;tell('Taps cleared. Tap once for each sound.')}
/* ---------- Ted ---------- */
function judgeTed(v){const T=K.TED[st.s5];if(A.step!==5||!T)return;
if(v===T.ok){st.s5++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Listen again. '+T.why,true)}
/* ---------- drawing ---------- */
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?18:20),L=wrap(t,r.w-12,px);
L.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(L.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s<5)return st.r>=ROUNDS[s].flat().length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: split the word':bn||K.HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function picture(kind,x,y,r){const k=g();k.save();k.lineWidth=2;k.strokeStyle=tone('ink');
const fill=col=>{k.fillStyle=tone(col);k.fill();k.stroke()};
if(kind==='sun'){k.fillStyle=tone('sun');k.beginPath();k.arc(x,y,r*.7,0,7);fill('sun');k.strokeStyle=tone('sun');k.lineWidth=3;for(let i=0;i<8;i++){const a=i*Math.PI/4;k.beginPath();k.moveTo(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82);k.lineTo(x+Math.cos(a)*r*1.05,y+Math.sin(a)*r*1.05);k.stroke()}}
else if(kind==='ship'){k.fillStyle=tone('ship');k.beginPath();k.moveTo(x-r,y+r*.2);k.lineTo(x+r,y+r*.2);k.lineTo(x+r*.6,y+r*.8);k.lineTo(x-r*.6,y+r*.8);k.closePath();fill('ship');
 k.fillStyle=tone('card');k.beginPath();k.moveTo(x,y-r);k.lineTo(x+r*.7,y+r*.1);k.lineTo(x,y+r*.1);k.closePath();fill('card')}
else if(kind==='fish'){k.beginPath();k.ellipse(x-r*.1,y,r*.75,r*.45,0,0,7);fill('fish');k.beginPath();k.moveTo(x+r*.55,y);k.lineTo(x+r,y-r*.4);k.lineTo(x+r,y+r*.4);k.closePath();fill('fish')}
else if(kind==='duck'){k.beginPath();k.ellipse(x,y+r*.2,r*.8,r*.5,0,0,7);fill('duck');k.beginPath();k.arc(x+r*.45,y-r*.35,r*.35,0,7);fill('duck');k.fillStyle=tone('dot');k.beginPath();k.moveTo(x+r*.75,y-r*.35);k.lineTo(x+r*1.05,y-r*.25);k.lineTo(x+r*.75,y-r*.15);k.closePath();k.fill()}
else{const col=kind==='dog'?'dog':kind==='pig'?'fish':'cat';k.beginPath();k.arc(x,y,r*.75,0,7);fill(col);
 if(kind==='cat'){k.beginPath();k.moveTo(x-r*.6,y-r*.4);k.lineTo(x-r*.75,y-r*1.05);k.lineTo(x-r*.15,y-r*.65);k.closePath();fill(col);k.beginPath();k.moveTo(x+r*.6,y-r*.4);k.lineTo(x+r*.75,y-r*1.05);k.lineTo(x+r*.15,y-r*.65);k.closePath();fill(col)}
 else{k.beginPath();k.ellipse(x-r*.7,y-r*.1,r*.22,r*.45,0,0,7);fill(col);k.beginPath();k.ellipse(x+r*.7,y-r*.1,r*.22,r*.45,0,0,7);fill(col)}
 k.fillStyle=tone('ink');[-.28,.28].forEach(q=>{k.beginPath();k.arc(x+q*r,y-r*.1,r*.07,0,7);k.fill()});
 k.fillStyle=tone('tedin');k.beginPath();k.ellipse(x,y+r*.25,r*.3,r*.2,0,0,7);k.fill()}
k.restore()}
function progress(i,n){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
function wordHead(id,y0){const r=Math.min(40,A.W*.11);picture(W(id).pic,A.W/2,y0+r+6,r);txt(W(id).w,A.W/2,y0+2*r+22,{px:A.narrow?24:28,al:'center'});return y0+2*r+42}
function scenePlace(y0){const id=cur();if(!id){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,ROUNDS[A.step].flat().length);const y=wordHead(id,y0),s=W(id).s,n=s.length,sw=Math.min(76,(A.W-40)/n-10),sh=62;
const x0=A.W/2-(n*sw+(n-1)*10)/2;
s.forEach((_,j)=>{const r={x:x0+j*(sw+10),y,w:sw,h:sh};box(r,tone('slot'),tone('rim'),2,10);
 if(st.filled[j]!=null)txt(s[st.filled[j]],r.x+sw/2,r.y+sh/2,{px:26});zones.push({k:'slot',v:j,...r})});
const ty=y+sh+22;st.tiles.forEach((ti,j)=>{if(st.used.includes(ti))return;const r={x:x0+j*(sw+10),y:ty,w:sw,h:sh};box(r,tone('tile'),tone('pick'),2.5,10);
 txt(s[ti],r.x+sw/2,r.y+sh/2,{px:26});zones.push({k:'tile',v:ti,...r})});
if(st.drag&&st.drag.moved){box({x:st.drag.x-sw/2,y:st.drag.y-sh/2,w:sw,h:sh},tone('tile'),tone('pick'),3,10);txt(s[st.drag.v],st.drag.x,st.drag.y,{px:26,al:'center'})}}
function sceneTap(y0){const id=cur();if(!id){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.r,ROUNDS[A.step].flat().length);const y=wordHead(id,y0);
const pr={x:A.W*.15,y:y0+4,w:A.W*.7,h:y-y0-6};zones.push({k:'word',...pr});
const dy=y+14;for(let i=0;i<Math.max(st.taps,0);i++){g().beginPath();g().arc(A.W/2-(Math.max(st.taps,1)-1)*14+i*28,dy,9,0,7);g().fillStyle=tone('dot');g().fill()}
txt(st.taps?st.taps+(st.taps===1?' tap':' taps'):'Tap the picture once for each sound',A.W/2,dy+26,{px:A.narrow?15:17,al:'center',col:tone('soft')});
const by=dy+44,n=5,w=(A.W-24-(n-1)*8)/n;for(let i=0;i<n;i++){const r={x:12+i*(w+8),y:by,w,h:56};btn(r,String(i+1));zones.push({k:'num',v:i+1,...r})}}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+80,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
const bx=tx+r+14,bw=A.W-bx-14,L=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=L.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
L.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s5,K.TED.length);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(isPlace()&&s<5)scenePlace(y);else if(isTap())sceneTap(y);else if(s===5)scene5(y);else{picture('ship',A.W/2,y+70,44);txt('ship',A.W/2,y+140,{px:28,al:'center'});txt('sh - i - p',A.W/2,y+180,{px:24,al:'center',col:tone('pick')})}
A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='tile')st.drag={v:z.v,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const z=zones.find(z=>z.k==='slot'&&inside(p,z));if(z){place(d.v,z.v);return}return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='tile')place(pr.v,null);if(pr.k==='word')tapWord();if(pr.k==='num')pickCount(pr.v);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
const id=cur();
if(id&&isPlace()&&s<5){const w=W(id);st.tiles.forEach(ti=>{if(!st.used.includes(ti))add('Sound '+w.s[ti],()=>place(ti,null))})}
if(id&&isTap()){add('Tap once for a sound',tapWord);add('Clear taps',resetTaps);for(let i=1;i<=5;i++)add(String(i)+' sounds',()=>pickCount(i))}
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Say the word slowly and pull it apart into its sounds.';
if(tag==='order')m='Say the sounds in order, from the start of the word to the end.';
if(tag==='letters')m='Count sounds, not letters. Two letters like sh, ch or ck make one sound.';
if(tag==='whole')m='The whole word is made of sounds. Pull it apart and count each sound.';
if(tag==='extra')m='Do not add a sound. Say only the sounds you hear, in order.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{r:0,s5:0,msg:null,oops:false,taps:0,filled:[],used:[],tiles:[],drag:null,press:null,check:()=>{}})}
function begin(i){clear();fresh();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0||i===3||i===4)ROUNDS[i].flat().forEach(()=>{plan.push(placeNext,placeNext,placeNext)});
if(i===1||i===2)ROUNDS[i].flat().forEach(id=>{const k=W(id).s.length;for(let j=0;j<k;j++)plan.push(tapWord);plan.push(()=>pickCount(k))});
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,140)};setTimeout(next,150)}
const STEPS=[
{h:'Pull the word apart',p:'Say the word slowly. Put its sounds in the boxes, in order.',
predict:{q:'Pull cat apart. What are its sounds?',opts:['c-a-t','t-a-c'],ans:0},
task:'Split 2 sets of words into their sounds',show:()=>demo(0),go:()=>begin(0)},
{h:'Tap once for each sound',p:'Tap the picture once for each sound. Then say how many.',
predict:{q:'How many sounds are in sun?',opts:['1, the whole word','3'],ans:1},
task:'Count the sounds in 2 sets of words',show:()=>demo(1),go:()=>begin(1)},
{h:'Two letters, one sound',p:'sh, ch and ck are two letters but one sound.',
predict:{q:'Ship has 4 letters. How many sounds?',opts:['4','3'],ans:1},
task:'Count the sounds in 2 sets of words with sh, ch or ck',show:()=>demo(2),go:()=>begin(2)},
{h:'Sounds in order',p:'Start at the beginning of the word and go to the end.',task:'Put the sounds of 2 sets of words in order',show:()=>demo(3),go:()=>begin(3)},
{h:'Say them yourself',p:'Split each word into its sounds, in order.',task:'Split 2 sets of words by yourself',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted says something about sounds. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
