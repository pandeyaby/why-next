/* Flagship - Soaks up or keeps out? Absorbent and waterproof materials (Science, ages 4-6). Data: soakdry_art.js. */
(()=>{const K=SOAKKIT;
VIS.reg('flagsoakdry',c=>{c.fig.classList.add('young');
let A,btns,chal,qn=-1,zones=[];const st={};
const tone=k=>K.TONE[k][A.col.dark?1:0],g=()=>A.ctx;const {swatch,drop,dropper}=soakDraw(g,tone,K);
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
const M=id=>K.MAT[id];
const low=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* what the water does */
function resultText(id){const m=M(id);return m.a?'The '+low(m.name)+' soaked the water up and went wet. It is absorbent.':'The water sits on top in drops. The '+low(m.name)+' keeps water out. It is waterproof.'}
/* ---------- step 0 ---------- */
function dropWater0(){const id=K.TEST0[st.s0];if(A.step!==0||!id||st.wet0)return;st.wet0=true;
tell(resultText(id)+' Tap Next material.')}
function nextMat0(){if(A.step!==0)return;if(!st.wet0)return tell('Drop water on it first. Then look at what the water does.',true);
st.s0++;st.wet0=false;const id=K.TEST0[st.s0];tell(id?'Next: the '+low(M(id).name)+'. Drop water on it.':'You tested them all!')}
/* ---------- step 1 ---------- */
function sortPut(binAbs){const id=st.card;if(A.step!==1||!id)return;const m=M(id);
if(m.a===binAbs){st.bins[binAbs?0:1].push(id);st.left1=st.left1.filter(x=>x!==id);st.card=st.left1[0]||null;
return tell('Yes! '+resultText(id).replace(/^The /,'The ')+(st.left1.length?' Next material.':' All sorted!'))}
if(m.a)return tell('Look again. The '+low(m.name)+' soaked the water up, so it goes in Soaks up.',true);
tell('Look again. The water sits on the '+low(m.name)+' in drops, so it goes in Keeps out.',true)}
function pickCard(id){if(A.step!==1)return;st.card=id;tell('The '+low(M(id).name)+'. Now tap Soaks up or Keeps out.')}
/* ---------- step 2 ---------- */
function guessFeel(yes){const id=K.FEEL2[st.s2];if(A.step!==2||!id||st.wet2)return;st.guess2=yes;st.wet2=true;const m=M(id);
const right=yes===m.a;
tell((right?'Good guess. ':'Not this time. ')+'The '+low(m.name)+' is '+m.feel+'. '+resultText(id)+' Being '+m.feel+' did not tell.')}
/* ---------- step 3 ---------- */
function pickJob(id){const J=K.JOBS[st.s3];if(A.step!==3||!J)return;const m=M(id);
if(m.a===J.want){st.s3++;const nx=K.JOBS[st.s3];return tell('Yes! '+J.why+(nx?'':' You picked for each job!'))}
tell('Look again. '+J.why,true)}
/* ---------- step 4 ---------- */
function judgeMia(v){const T=K.MIA[st.s4];if(A.step!==4||!T)return;
if(v===T.ok){st.s4++;return tell((T.ok?'Right! ':'Yes, Mia is not right. ')+T.why)}
tell('Look again. '+T.why,true)}
/* ---------- drawing helpers ---------- */
function box(r,fill,edge,lw,rad){const k=g();k.beginPath();A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);k.fillStyle=fill;k.fill();if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,o){o=o||{};const k=g();k.font=(o.wt||800)+' '+(o.px||16)+K.FONT;k.fillStyle=o.col||tone('ink');k.textAlign=o.al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){g().font='800 '+px+K.FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&g().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function btn(r,t,o){o=o||{};box(r,o.fill||tone('pickbg'),o.edge||tone('pick'),2.5,14);const px=o.px||(A.narrow?17:19),R=wrap(t,r.w-12,px);
R.forEach((l,i)=>txt(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function solved(){const s=A.step;if(s===0)return st.s0>=K.TEST0.length;if(s===1)return st.left1.length===0;if(s===2)return st.s2>=K.FEEL2.length;if(s===3)return st.s3>=K.JOBS.length;if(s===4)return st.s4>=K.MIA.length;return false}
function banner(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?K.DONE[s]:null,t=s===5?'Challenge: soaks up or keeps out?':bn||K.HEAD[s],R=wrap(t,A.W-36,px),h=R.length*(px+6)+12;
box({x:8,y:6,w:A.W-16,h},bn?tone('goodbg'):tone('card'),bn?tone('good'):tone('line'),bn?3:1.5,12);R.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)wrap(st.msg,A.W-24,px-2).slice(0,4).forEach(r=>{txt(r,12,y+px/2,{px:px-2,col:st.oops?tone('warn'):tone('good'),wt:700});y+=px+3});return y+2}
function progress(i,n,y0){txt((Math.min(i,n-1)+1)+' of '+n,A.W-16,y0-8,{px:13,al:'right',col:tone('soft'),wt:700})}
/* water on a material: soaked = darker patch; kept out = drops sitting on top */
function waterOn(id,x,y,w,h){const m=M(id);
if(m.a){const k=g();k.save();k.globalAlpha=.55;k.fillStyle=tone('water');k.beginPath();k.ellipse(x,y,w*.28,h*.26,0,0,7);k.fill();k.restore()}
else{drop(x-w*.22,y-h*.62,7);drop(x+w*.05,y-h*.7,9);drop(x+w*.26,y-h*.58,6)}}
function label(id,x,y){txt(M(id).name,x,y,{px:A.narrow?17:19,al:'center'})}
/* ---------- scenes ---------- */
function scene0(y0){const id=K.TEST0[st.s0];if(!id){txt('4 materials tested',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s0,K.TEST0.length,y0);
const dx=A.W/2,dy=y0+44;dropper(st.drag&&st.drag.moved?st.drag.x:dx,st.drag&&st.drag.moved?st.drag.y:dy,1);zones.push({k:'dropper',x:dx-30,y:dy-44,w:60,h:80});
const mw=Math.min(190,A.W*.52),mh=mw*.62,my=dy+mw*.62+30;swatch(id,A.W/2,my,mw,mh,st.wet0&&M(id).a);
if(st.wet0)waterOn(id,A.W/2,my,mw,mh);
zones.push({k:'mat0',x:A.W/2-mw/2,y:my-mh/2-16,w:mw,h:mh+16});
label(id,A.W/2,my+mh/2+20);
const bh=52,by=Math.min(A.H-bh-6,my+mh/2+36),bw=A.W*.42;
if(!st.wet0){const r={x:A.W*.29,y:by,w:A.W*.42,h:bh};btn(r,'Drop water');zones.push({k:'water0',...r})}
else{const r={x:A.W*.29,y:by,w:A.W*.42,h:bh};btn(r,'Next material');zones.push({k:'next0',...r})}}
function scene1(y0){if(!st.left1.length){txt('6 sorted',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(K.SORT1.length-st.left1.length,K.SORT1.length,y0);
const id=st.card||st.left1[0],cw=Math.min(120,A.W*.32),ch=cw*.7,cy=y0+22+ch/2;
swatch(id,A.W/2,cy,cw,ch,false);zones.push({k:'card',id,x:A.W/2-cw/2,y:cy-ch/2,w:cw,h:ch});
label(id,A.W/2,cy+ch/2+18);
const gap=10,bw=(A.W-3*gap)/2,bh=Math.min(120,Math.max(80,A.H-(cy+ch/2+40)-10)),by=cy+ch/2+36;
[['Soaks up',true,0],['Keeps out',false,1]].forEach(([t,v,j])=>{const r={x:gap+j*(bw+gap),y:by,w:bw,h:bh};
box(r,tone('bin'),st.hot===j?tone('pick'):tone('rim'),st.hot===j?4:2,14);txt(t,r.x+bw/2,r.y+18,{px:A.narrow?16:18,al:'center'});
const list=st.bins[j];list.forEach((m,q)=>txt(M(m).short,r.x+bw/2,r.y+42+q*20,{px:A.narrow?13:14,al:'center',col:tone('soft'),wt:700}));
zones.push({k:'bin',v,j,...r})});
if(st.drag&&st.drag.moved)swatch(id,st.drag.x,st.drag.y,cw*.8,ch*.8,false)}
function scene2(y0){const id=K.FEEL2[st.s2];if(!id){txt('4 tested',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s2,K.FEEL2.length,y0);const m=M(id);
txt('This one is '+m.feel+'.',A.W/2,y0+16,{px:A.narrow?17:19,al:'center'});
const mw=Math.min(170,A.W*.46),mh=mw*.66,my=y0+36+mh/2;swatch(id,A.W/2,my,mw,mh,st.wet2&&m.a);
if(st.wet2)waterOn(id,A.W/2,my,mw,mh);
label(id,A.W/2,my+mh/2+18);
const bh=52,by=Math.min(A.H-bh-6,my+mh/2+64);
if(!st.wet2){txt('Will it soak up water?',A.W/2,by-14,{px:A.narrow?16:18,al:'center'});
const w=(A.W-40)/2;[['Yes, it soaks up',true],['No, it keeps out',false]].forEach(([t,v],j)=>{const r={x:16+j*(w+8),y:by,w,h:bh};btn(r,t,{px:A.narrow?15:17});zones.push({k:'feel',v,...r})})}
else{const r={x:A.W*.29,y:by,w:A.W*.42,h:bh};btn(r,'Next material');zones.push({k:'next2',...r})}}
function scene3(y0){const J=K.JOBS[st.s3];if(!J){txt('4 jobs done',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}
progress(st.s3,K.JOBS.length,y0);const px=A.narrow?17:19,R=wrap(J.job,A.W-36,px);R.forEach((l,i)=>txt(l,A.W/2,y0+18+i*(px+4),{px,al:'center'}));
const top=y0+18+R.length*(px+4)+16,w=(A.W-40)/2,h=Math.min(150,Math.max(100,A.H-top-40));
J.opts.forEach((id,j)=>{const r={x:16+j*(w+8),y:top,w,h};box(r,tone('card'),tone('pick'),2.5,14);
swatch(id,r.x+w/2,r.y+h*.4,w*.62,h*.42,false);txt(M(id).short,r.x+w/2,r.y+h-20,{px:A.narrow?15:17,al:'center'});zones.push({k:'job',id,...r})})}
function scene4(y0){const T=K.MIA[st.s4];if(!T){txt('5 checked',A.W/2,y0+60,{px:22,al:'center',col:tone('good')});return}const k=g(),tx=A.W*.13,ty=y0+70,r=Math.min(32,A.W*.08);
k.fillStyle=tone('soft');[[-.8,-.7],[.8,-.7]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.55,0,7);k.fill()});
k.fillStyle=tone('cloth');k.beginPath();k.arc(tx,ty,r,0,7);k.fill();k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(tx+q*r,ty-r*.1,r*.09,0,7);k.fill()});
k.beginPath();k.arc(tx,ty+r*.3,r*.1,0,7);k.fill();
const bx=tx+r+14,bw=A.W-bx-14,R=wrap('"'+T.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;box({x:bx,y:ty-bh/2,w:bw,h:bh},tone('card'),tone('line'),2,16);
R.forEach((l,q)=>txt(l,bx+10,ty-bh/2+20+q*23,{px:A.narrow?16:18}));progress(st.s4,K.MIA.length,y0);
['Mia is right','Mia is not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-96,w,h:64};btn(rr,t,{px:A.narrow?17:19});zones.push({k:'mia',v:j===0,...rr})})}
function draw(){zones=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
if(s===0)scene0(y);else if(s===1)scene1(y);else if(s===2)scene2(y);else if(s===3)scene3(y);else if(s===4)scene4(y);
else{const mw=Math.min(150,A.W*.36);swatch('towel',A.W*.27,y+90,mw,mw*.62,true);waterOn('towel',A.W*.27,y+90,mw,mw*.62);swatch('plastic',A.W*.73,y+90,mw,mw*.62,false);waterOn('plastic',A.W*.73,y+90,mw,mw*.62);
txt('Soaks up',A.W*.27,y+90+mw*.31+22,{px:17,al:'center'});txt('Keeps out',A.W*.73,y+90+mw*.31+22,{px:17,al:'center'})}A.fx.draw(g())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(z=>inside(p,z));
if(A.step===0&&K.TEST0[st.s0]&&!st.wet0){st.drag={x:p.x,y:p.y,moved:false}}
if(A.step===1&&z&&z.k==='card'){st.drag={x:p.x,y:p.y,moved:false};st.card=z.id}
if(!z)return !!st.drag;st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-(d.x0??d.x),p.y-(d.y0??d.y))>10)d.moved=true;
if(d.x0==null){d.x0=d.x;d.y0=d.y}
if(A.step===1){const b=zones.find(z=>z.k==='bin'&&inside(p,z));st.hot=b?b.j:null}A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;st.hot=null;if(!p)return A.redraw();
if(d&&d.moved){if(A.step===0){const z=zones.find(z=>z.k==='mat0'&&inside(p,z));if(z)return dropWater0();return A.redraw()}
if(A.step===1){const z=zones.find(z=>z.k==='bin'&&inside(p,z));if(z)return sortPut(z.v);return A.redraw()}}
if(pr&&inside(p,pr)){if(pr.k==='water0'||pr.k==='dropper')dropWater0();if(pr.k==='next0')nextMat0();
if(pr.k==='mat0'&&!st.wet0)tell('Drag the dropper onto the material, or tap Drop water.');
if(pr.k==='bin')sortPut(pr.v);if(pr.k==='feel')guessFeel(pr.v);
if(pr.k==='next2'){st.s2++;st.wet2=false;const id=K.FEEL2[st.s2];tell(id?'Next: the '+low(M(id).name)+'. It is '+M(id).feel+'.':'All tested!')}
if(pr.k==='job')pickJob(pr.id);if(pr.k==='mia')judgeMia(pr.v)}}
/* ---------- buttons ---------- */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0&&K.TEST0[st.s0]){if(!st.wet0)add('Drop water',dropWater0);else add('Next material',nextMat0)}
if(s===1&&st.left1.length){add('Soaks up',()=>sortPut(true));add('Keeps out',()=>sortPut(false))}
if(s===2&&K.FEEL2[st.s2]){if(!st.wet2){add('Yes, it soaks up',()=>guessFeel(true));add('No, it keeps out',()=>guessFeel(false))}else add('Next material',()=>{st.s2++;st.wet2=false;const id=K.FEEL2[st.s2];tell(id?'Next: the '+low(M(id).name)+'. It is '+M(id).feel+'.':'All tested!')})}
if(s===3&&K.JOBS[st.s3])K.JOBS[st.s3].opts.forEach(id=>add(M(id).short,()=>pickJob(id)));
if(s===4&&K.MIA[st.s4]){add('Mia is right',()=>judgeMia(true));add('Mia is not right',()=>judgeMia(false))}
add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='An absorbent material soaks water up. A waterproof material keeps water out.';
if(tag==='keeps')m='A paper towel soaks water up. It is absorbent, so it does not keep water out.';
if(tag==='gone')m='The water does not disappear. It goes into the paper towel, and the paper towel goes wet.';
if(tag==='absorb')m='The drops sit on top, so the water did not go in. The plastic bag is waterproof.';
if(tag==='water')m='The water went into the sponge, so the sponge is absorbent, not waterproof.';
if(tag==='soft')m='Soft does not tell. A soft plastic bag keeps water out, and a soft teddy soaks water up.';
if(tag==='hard')m='Hard does not tell. A hard cracker soaks water up, and a hard rubber boot keeps water out.';
if(tag==='softonly')m='Soft does not tell. Some hard things, like a cracker, soak water up too.';
if(tag==='jobwet')m='To wipe up a spill, pick something absorbent, like a paper towel. Plastic and rubber keep water out.';
if(tag==='jobdry')m='To keep dry, pick something waterproof, like a waxed coat. Cloth and sponge soak water up.';
return m}
function ask(){qn++;const Q=K.QS[qn%K.QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{s0:0,wet0:false,left1:[...K.SORT1],card:K.SORT1[0],bins:[[],[]],hot:null,s2:0,wet2:false,guess2:null,s3:0,s4:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(K.SAY[i]);A.cv.setAttribute('aria-label',K.SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)K.TEST0.forEach(()=>{plan.push(dropWater0);plan.push(nextMat0)});
if(i===1)K.SORT1.forEach(id=>{plan.push(()=>{st.card=id});plan.push(()=>sortPut(M(id).a))});
if(i===2)K.FEEL2.forEach(id=>{plan.push(()=>guessFeel(M(id).a));plan.push(()=>{st.s2++;st.wet2=false;tell(st.s2>=K.FEEL2.length?'All tested!':'Next material.')})});
if(i===3)K.JOBS.forEach(J=>{plan.push(()=>pickJob(J.opts.find(id=>M(id).a===J.want)))});
if(i===4)K.MIA.forEach(T=>plan.push(()=>judgeMia(T.ok)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,110)};setTimeout(next,150)}
const STEPS=[
{h:'Drop water on it',p:'Drop a little water on each material. Does it soak in, or sit on top?',
predict:{q:'Water on a paper towel. What happens?',opts:['It sits on top in drops','It soaks in'],ans:1},
task:'Test 4 materials',show:()=>demo(0),go:()=>begin(0)},
{h:'Sort the materials',p:'Soaks up means absorbent. Keeps out means waterproof.',
predict:{q:'Where does a rubber boot go?',opts:['Soaks up','Keeps out'],ans:1},
task:'Sort 6 materials',show:()=>demo(1),go:()=>begin(1)},
{h:'Does hard or soft tell?',p:'Guess first. Then drop water and see.',
predict:{q:'A teddy is soft. Does soft mean it soaks up water?',opts:['Yes, soft things always soak','No, soft does not tell'],ans:1},
task:'Test 4 hard and soft materials',show:()=>demo(2),go:()=>begin(2)},
{h:'Pick for the job',p:'Absorbent to dry or wipe. Waterproof to keep things dry.',task:'Pick for 4 jobs',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Mia right?',p:'Mia the mouse says something about materials. Is Mia right?',task:'Check 5 things Mia says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
