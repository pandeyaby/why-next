/* Flagship - Red light, green light: stop when it says stop (Personal & Social, ages 3-4). Data: freeze_art.js. */
(()=>{const K=FREEZEKIT;
VIS.reg('flagfreeze',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const isGo=s=>s==='green'||s==='on';
const sigName=s=>s==='green'?'Green light: go!':s==='red'?'Red light: stop!':s==='on'?'Music playing: dance!':'Music stopped: freeze!';
/* ---------- step 0: meet the signals ---------- */
function meetTap(sig){if(A.step!==0)return;const M=K.MEET[st.m0];if(!M)return;
if(sig!==M.sig)return tell('Try the '+(M.sig==='green'?'green':'red')+' light now. Tap it.',true);
st.mSeen[sig]=(st.mSeen[sig]||0)+1;
if(sig==='green'){st.pos=Math.min(st.pos+1,4);return tell('Green means go! The figure moves.')}
st.frozen=true;return tell('Red means stop! The figure freezes and holds still, like a statue.')}
function meetNext(){if(A.step!==0)return;const M=K.MEET[st.m0];if(!M)return;
if((st.mSeen[M.sig]||0)<1)return tell('Tap the '+(M.sig==='green'?'green':'red')+' light first.',true);
st.m0++;st.mSeen={};st.frozen=false;const nx=K.MEET[st.m0];
tell(nx?'Now try the red light. Tap it.':'You tried both lights: green means go, red means stop.')}
/* ---------- steps 1-3: respond to each signal ---------- */
function play(key){return st[key]}
function seqOf(key){if(key==='g1')return K.GAME1;if(key==='mu')return K.MUSIC;return null}
function respond(key,act){const G=play(key);let sig,last;
if(key==='h2'){const R=K.HOLD[G.r];if(!R)return;sig=R.seq[G.i];}
else{const S=seqOf(key);if(G.i>=S.length)return;sig=S[G.i]}
const go=isGo(sig),want=go?'move':'freeze';
if(act!==want){
 if(go)return tell(sig==='on'?'The music is playing, so dance! Tap Dance.':'The light is green, so go! Tap Move.',true);
 return tell(sig==='off'?'The music stopped, so freeze! Hold still like a statue.':'The light is red, so stop! Freeze and hold still, even if you want to keep going.',true)}
if(go){st.pos=Math.min(st.pos+1,6);st.frozen=false}else st.frozen=true;
if(key==='h2'){const R=K.HOLD[G.r];G.i++;
 if(G.i>=R.seq.length){G.r++;G.i=0;const nx=K.HOLD[G.r];return tell((go?'Yes, green means go! ':'Yes, you held still on red! ')+(nx?'Next round.':'You held still every time!'))}
 const ns=R.seq[G.i];return tell((go?'Yes, green means go! ':'Yes, you held still! ')+'Now: '+sigName(ns))}
G.i++;const S=seqOf(key),ns=S[G.i];
tell((go?(sig==='on'?'Yes, the music plays, so you dance! ':'Yes, green means go! '):(sig==='off'?'Yes, the music stopped, so you froze! ':'Yes, red means stop, so you froze! '))+(ns?'Now: '+sigName(ns):'All done!'))}
/* ---------- step 4: listen, do not copy ---------- */
function copyPick(act){const R=K.COPY[st.c4];if(A.step!==4||!R)return;const go=R.sig==='green',want=go?'move':'freeze';
if(act!==want){if(R.pals===act)return tell('Your friends got it wrong that time. Look at the light, not your friends. The light is '+(go?'green: go!':'red: stop!'),true);
 return tell(go?'The light is green, so go! Tap Move.':'The light is red, so stop! Tap Freeze.',true)}
st.c4++;const nx=K.COPY[st.c4];
tell((go?'Yes! The light is green, so you move. ':'Yes! The light is red, so you freeze, even if your friends keep moving. ')+(nx?'Next one. Look at the light.':'You listened to the light every time!'))}
/* ---------- step 5: Ted ---------- */
function judgeTed(v){const T=K.TED[st.s5];if(A.step!==5||!T)return;
if(v===T.ok){st.s5++;return tell((T.ok?'Right! ':'Yes, Ted is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing helpers ---------- */
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?18:20),R=wrap(t,r.w-12,px);
R.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s===0)return st.m0>=K.MEET.length;if(s===1)return st.g1.i>=K.GAME1.length;
if(s===2)return st.h2.r>=K.HOLD.length;if(s===3)return st.mu.i>=K.MUSIC.length;if(s===4)return st.c4>=K.COPY.length;if(s===5)return st.s5>=K.TED.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?K.DONE[s]:null,t=s===6?'Challenge: stop when it says stop':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)wrap(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function progress(i,n,y0){txt((Math.min(i,n-1)+1)+' of '+n,A.W-14,A.H-12,{px:13,al:'right',col:tone('soft'),wt:700})}
/* traffic light: two lamps, red on top, green below; the lit one is bright and labelled */
function light(x,y,w,h,sig){const k=g();box({x,y,w,h},tone('post'),tone('ink'),2,12);const r=Math.min(w*.32,h*.2);
[['red',y+h*.28],['green',y+h*.72]].forEach(([col,cy])=>{k.beginPath();k.arc(x+w/2,cy,r,0,7);const on=sig==null||sig===col;k.save();if(!on)k.globalAlpha=.45;k.fillStyle=tone(col);k.fill();
k.strokeStyle=tone('ink');k.lineWidth=2;k.stroke();k.restore();
if(sig===col){k.beginPath();k.arc(x+w/2,cy,r*1.25,0,7);k.strokeStyle=tone('ink');k.lineWidth=3;k.stroke();k.beginPath();k.arc(x+w/2,cy,r*.42,0,7);k.fillStyle=tone('white');k.fill()}})}
/* music sign: a note when playing, a note with a bar across when stopped */
function musicSign(x,y,w,h,sig){const k=g();box({x,y,w,h},tone('card'),tone('line'),2,12);const cx=x+w/2,cy=y+h*.45,r=Math.min(w,h)*.16;
k.fillStyle=tone('ink');k.beginPath();k.ellipse(cx-r*.4,cy+r,r*.9,r*.65,0,0,7);k.fill();k.fillRect(cx+r*.35,cy-r*1.6,r*.35,r*2.6);
k.fillRect(cx+r*.35,cy-r*1.6,r*1.6,r*.5);
if(sig==='off'){k.strokeStyle=tone('warn');k.lineWidth=5;k.beginPath();k.moveTo(x+w*.2,y+h*.8);k.lineTo(x+w*.8,y+h*.15);k.stroke()}
txt(sig==='on'?'Music on':'Music off',cx,y+h*.86,{px:A.narrow?13:15,al:'center'})}
/* a simple figure: moving (arms out, legs apart) or frozen (arms up, still) */
function figure(x,y,s,frozen,col){const k=g();k.save();k.strokeStyle=tone('ink');k.lineWidth=2;k.fillStyle=tone(col||'me');
k.beginPath();k.arc(x,y-s*.75,s*.32,0,7);k.fill();k.stroke();
box({x:x-s*.26,y:y-s*.42,w:s*.52,h:s*.62},tone(col||'me'),tone('ink'),2,s*.12);
k.lineWidth=s*.13;k.strokeStyle=tone(col||'me');k.lineCap='round';k.beginPath();
if(frozen){k.moveTo(x-s*.2,y-s*.3);k.lineTo(x-s*.55,y-s*.85);k.moveTo(x+s*.2,y-s*.3);k.lineTo(x+s*.55,y-s*.85)}
else{k.moveTo(x-s*.2,y-s*.25);k.lineTo(x-s*.7,y-s*.05);k.moveTo(x+s*.2,y-s*.25);k.lineTo(x+s*.7,y-s*.45)}
k.stroke();k.beginPath();
if(frozen){k.moveTo(x-s*.12,y+s*.2);k.lineTo(x-s*.14,y+s*.62);k.moveTo(x+s*.12,y+s*.2);k.lineTo(x+s*.14,y+s*.62)}
else{k.moveTo(x-s*.12,y+s*.2);k.lineTo(x-s*.42,y+s*.6);k.moveTo(x+s*.12,y+s*.2);k.lineTo(x+s*.45,y+s*.55)}
k.stroke();k.restore();
if(frozen){k.save();k.strokeStyle=tone('iceEdge');k.lineWidth=2.5;k.setLineDash([5,4]);k.beginPath();k.arc(x,y-s*.1,s*1.05,0,7);k.stroke();k.restore()}}
/* floor strip with the figure on it */
function floor(y,h,pos,frozen,pals,x0){const x=x0==null?A.W*.05:x0,w=A.W*.95-x;box({x,y,w,h},tone('floor'),tone('floorEdge'),3,16);
const n=7,s=Math.min(h*.42,44),fx=x+s*1.1+(w-2.2*s)*(pos+.5)/n;figure(fx,y+h*.62,s,frozen,'me');
txt('you',fx,y+h*.9,{px:13,al:'center'});
if(pals){[[0.35,'pal'],[6.45,'pal']].forEach(([p,col],j)=>{const px2=x+s*1.1+(w-2.2*s)*(p+.5)/n;figure(px2,y+h*.5,s*.7,pals==='freeze',col);txt('friend',px2,y+h*.9,{px:12,al:'center'})});
 }
zones.push({k:'fig',x:fx-s*1.2,y,w:s*2.4,h})}
function twoButtons(y,h,a,b,ka,kb){const w=(A.W-40)/2;const ra={x:16,y,w,h},rb={x:24+w,y,w,h};btn(ra,a);btn(rb,b);zones.push({k:ka,...ra},{k:kb,...rb})}
/* ---------- scenes ---------- */
function scene0(y0){const M=K.MEET[st.m0];const lw=Math.min(70,A.W*.2),lh=Math.min(150,A.H*.34),lx=A.W*.1;
light(lx,y0+10,lw,lh,st.m0>=K.MEET.length?null:(st.m0===0?(st.mSeen.green?'green':null):(st.mSeen.red?'red':null)));
zones.push({k:'lamp',sig:'red',x:lx,y:y0+10,w:lw,h:lh/2},{k:'lamp',sig:'green',x:lx,y:y0+10+lh/2,w:lw,h:lh/2});
txt('tap a light',lx+lw/2,y0+lh+24,{px:14,al:'center',col:tone('soft')});
const fx0=A.W*.42,fw=A.W*.52;box({x:fx0,y:y0+10,w:fw,h:lh},tone('floor'),tone('floorEdge'),3,16);
figure(fx0+fw*(st.pos+.5)/5,y0+10+lh*.62,Math.min(lh*.45,42),st.frozen&&st.m0<K.MEET.length,'me');
if(!M){txt('Both lights tried!',A.W/2,y0+lh+50,{px:20,al:'center',col:tone('good')});return}
const by=y0+lh+40,bh=54,w=(A.W-40)/2;const a={x:16,y:by,w,h:bh},b={x:24+w,y:by,w,h:bh};
btn(a,'Green light');btn(b,'Red light');zones.push({k:'lamp',sig:'green',...a},{k:'lamp',sig:'red',...b});
const nx={x:A.W*.2,y:by+bh+10,w:A.W*.6,h:50};btn(nx,'Next',{fill:tone('card'),edge:tone('rim')});zones.push({k:'mnext',...nx})}
function playScene(key,y0){let sig,i,n,done,pals=null,labels;
if(key==='h2'){const G=st.h2,R=K.HOLD[G.r];done=!R;if(!done){sig=R.seq[G.i];i=G.r;n=K.HOLD.length}}
else{const S=seqOf(key),G=play(key);done=G.i>=S.length;i=G.i;n=S.length;if(!done)sig=S[G.i]}
if(done){txt('All done!',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(i,n,y0);const lw=Math.min(64,A.W*.18),lh=Math.min(130,A.H*.3);
const sw=key==='mu'?lw*1.35:lw;if(key==='mu')musicSign(A.W*.04,y0+30,sw,lh,sig);else light(A.W*.04,y0+30,sw,lh,sig);
txt(sigName(sig),A.W*.06+sw+(A.W*.89-sw)/2,y0+16,{px:A.narrow?15:18,al:'center'});
const fy=y0+30,fh=lh;floor(fy,fh,st.pos,st.frozen,null,A.W*.06+sw);
const by=fy+fh+12,bh=56;
const go=isGo(sig);
if(key==='mu')twoButtons(by,bh,'Dance','Freeze','move:'+key,'freeze:'+key);
else if(key==='h2')twoButtons(by,bh,'Move','Hold still','move:'+key,'freeze:'+key);
else twoButtons(by,bh,'Move','Freeze','move:'+key,'freeze:'+key);
if(st.drag&&st.drag.moved)figure(st.drag.x,st.drag.y,26,false,'me')}
function scene4(y0){const R=K.COPY[st.c4];if(!R){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.c4,K.COPY.length,y0);const lw=Math.min(64,A.W*.18),lh=Math.min(120,A.H*.28);light(A.W*.04,y0+34,lw,lh,R.sig);const cx4=A.W*.06+lw+(A.W*.89-lw)/2;
txt(sigName(R.sig),cx4,y0+12,{px:A.narrow?15:18,al:'center'});
const fy=y0+34,fh=lh;floor(fy,fh,3,false,R.pals,A.W*.06+lw);
twoButtons(fy+fh+12,56,'Move','Freeze','cmove','cfreeze')}
function scene5(y0){const T=K.TED[st.s5];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('ted');[[-.75,-.75],[.75,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.38,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(tx,ty+r*.3,r*.45,r*.32,0,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.12,r*.09,0,7);k.fill()});
k.beginPath();k.ellipse(tx,ty+r*.2,r*.12,r*.09,0,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s5,K.TED.length,y0);
['Ted is right','Ted is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'ted',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)playScene('g1',y);else if(s===2)playScene('h2',y);else if(s===3)playScene('mu',y);else if(s===4)scene4(y);else if(s===5)scene5(y);
else{light(A.W*.04,y+20,60,130,'red');floor(y+20,130,3,true,null,A.W*.06+60)}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>5)return false;const z=zones.slice().reverse().find(z=>inside(p,z));if(!z)return false;st.press=z;
if(z.k==='fig'&&(A.step===1||A.step===2||A.step===3))st.drag={x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d&&d.moved){const key=A.step===1?'g1':A.step===2?'h2':'mu';if(d.x>d.x0+12)return respond(key,'move');return A.redraw()}
if(pr&&inside(p,pr)){if(pr.k==='lamp'&&A.step===0)meetTap(pr.sig);if(pr.k==='mnext')meetNext();
if(pr.k&&pr.k.startsWith('move:'))respond(pr.k.slice(5),'move');if(pr.k&&pr.k.startsWith('freeze:'))respond(pr.k.slice(7),'freeze');
if(pr.k==='cmove')copyPick('move');if(pr.k==='cfreeze')copyPick('freeze');if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0&&K.MEET[st.m0]){add('Green light',()=>meetTap('green'));add('Red light',()=>meetTap('red'));add('Next',meetNext)}
if(s===1&&st.g1.i<K.GAME1.length){add('Move',()=>respond('g1','move'));add('Freeze',()=>respond('g1','freeze'))}
if(s===2&&st.h2.r<K.HOLD.length){add('Move',()=>respond('h2','move'));add('Hold still',()=>respond('h2','freeze'))}
if(s===3&&st.mu.i<K.MUSIC.length){add('Dance',()=>respond('mu','move'));add('Freeze',()=>respond('mu','freeze'))}
if(s===4&&K.COPY[st.c4]){add('Move',()=>copyPick('move'));add('Freeze',()=>copyPick('freeze'))}
if(s===5&&K.TED[st.s5]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Move on go. Freeze on stop.';
if(tag==='keep')m='When the signal says stop, freeze and hold still, even if you want to keep going. That is the part you practise.';
if(tag==='copy')m='Listen for the signal yourself. Your friends can get it wrong, so look at the light, not at them.';
if(tag==='early')m='Stay frozen until the signal says go. Then you can move again.';
if(tag==='swap')m='Green means go, so move. Red means stop, so freeze.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{m0:0,mSeen:{},pos:0,frozen:false,g1:{i:0},h2:{r:0,i:0},mu:{i:0},c4:0,s5:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0){plan.push(()=>meetTap('green'),meetNext,()=>meetTap('red'),meetNext)}
const runSeq=(key,S)=>S.forEach(s=>plan.push(()=>respond(key,isGo(s)?'move':'freeze')));
if(i===1)runSeq('g1',K.GAME1);if(i===3)runSeq('mu',K.MUSIC);
if(i===2)K.HOLD.forEach(R=>R.seq.forEach(s=>plan.push(()=>respond('h2',isGo(s)?'move':'freeze'))));
if(i===4)K.COPY.forEach(R=>plan.push(()=>copyPick(R.sig==='green'?'move':'freeze')));
if(i===5)K.TED.forEach(T=>plan.push(()=>judgeTed(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,110)};setTimeout(next,150)}
const STEPS=[
{h:'Meet the signals',p:'Green means go. Red means stop.',
predict:{q:'The light turns red. What does it say?',opts:['Go, keep moving','Stop, freeze'],ans:1},
task:'Try the green light and the red light',show:()=>demo(0),go:()=>begin(0)},
{h:'Red light, green light',p:'Move on green. Freeze on red.',
predict:{q:'The light is red. What do you do?',opts:['Keep moving','Freeze and hold still'],ans:1},
task:'Play 7 signals: move on green, freeze on red',show:()=>demo(1),go:()=>begin(1)},
{h:'Hold still like a statue',p:'On red, stay frozen until the light says go.',
predict:{q:'You froze on red. When can you move again?',opts:['When the light turns green','Straight away'],ans:0},
task:'Hold still through 3 rounds',show:()=>demo(2),go:()=>begin(2)},
{h:'Musical statues',p:'Dance while the music plays. Freeze when it stops.',task:'Play 6 turns of musical statues',show:()=>demo(3),go:()=>begin(3)},
{h:'Listen, do not copy',p:'Look at the light, not your friends.',task:'Choose for 5 signals while friends get some wrong',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Ted right?',p:'Ted the teddy says something about stop and go. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
