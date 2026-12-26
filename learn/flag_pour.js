/* Flagship – Which holds more? Pouring to compare (Maths, Measurement, ages 3-4).
   Scenes: look at a tall thin cup and a short wide bowl and guess; pour the full tall cup into the bowl (not full: the
   cup holds less); pour the full bowl into the tall cup (fills it, some left over: the bowl holds more); pour the full
   mug into the beaker (just to the top: the same); Bo the bear guesses by height, then the pour shows the answer.
   Drag on the canvas or use the buttons; every result is read out and drawn in the live description. Data: pour_art.js. */
(()=>{const {TONE,FONT,CUP,POURS,RESWORD,BO,HEAD,DONE,SAY,QS}=POURKIT;
VIS.reg('flagpour',c=>{c.fig.classList.add('young');
let A,btns,chal,qk=-1,gen=0,spots=[];const st={};
const ink=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx;
const over=(p,s)=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
/* tell the child what happened: banner line, live region, canvas label, fresh buttons, task check */
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);btns&&controls();A.redraw();st.check()}
const cups=n=>n===1?'1 small cup':n+' small cups';
/* what a finished pour shows about the source */
function resultText(P){const s=CUP[P.src],d=CUP[P.dst];
 if(P.res==='less')return `The ${s.name} is empty and the ${d.name} is not full. So the ${s.name} holds less than the ${d.name}.`;
 if(P.res==='more')return `The ${d.name} is full and ${cups(s.cap-d.cap)} of water are left in the ${s.name}. So the ${s.name} holds more than the ${d.name}.`;
 return `The ${d.name} is full, just to the top, and nothing is left. So the ${s.name} and the ${d.name} hold the same.`}
/* pour the full source into the empty target; water moves over 900 ms */
function pour(){const s=A.step;if(s<1||s>3||st.poured||st.busy)return;const P=POURS[s-1],tk=gen;st.busy=true;st.t=0;A.sound.whoosh();
 A.tween(st,{t:1},900,'io',()=>{if(tk!==gen)return;st.busy=false;st.poured=true;tell(resultText(P),false)})}
function guess(k){if(A.step!==0||st.guess)return;st.guess=k;tell(k==='bowl'?'You picked the short wide bowl. Now press Pour to check.':'You picked the tall thin cup. Now press Pour to check.',false)}
function lookPour(){if(A.step!==0||!st.guess||st.poured||st.busy)return;const tk=gen;st.busy=true;st.t=0;A.sound.whoosh();
 A.tween(st,{t:1},900,'io',()=>{if(tk!==gen)return;st.busy=false;st.poured=true;tell((st.guess==='bowl'?'Yes! ':'Look! ')+resultText(POURS[0]),false)})}
/* Bo says the one it picked holds more; that is right only if the pour shows it */
function boRight(B){return B.guess===B.src?B.res==='more':B.res==='less'}
function judgeBo(v){const B=BO[st.bi];if(A.step!==4||!B||st.phase!==2)return;
 const ok=boRight(B);
 if(v===ok){st.bi++;st.phase=0;return tell((ok?'Right! ':'Yes, Bo is not right. ')+boWhy(B))}
 tell('Look at the pour again. '+boWhy(B),true)}
function boWhy(B){const g=CUP[B.guess],o=CUP[B.guess===B.src?B.dst:B.src];
 if(B.res==='more')return `The pour filled the ${o.name} and left some over, so the ${g.name} does hold more.`;
 if(B.res==='less')return `The pour did not fill the ${o.name}, so the ${g.name} holds less, even though it is taller.`;
 return `The pour filled the ${o.name} just to the top, so they hold the same, even though the ${g.name} is taller.`}
function boNext(){if(A.step!==4||st.phase!==0)return;st.phase=1;st.t=0;const tk=gen;A.sound.whoosh();
 A.tween(st,{t:1},900,'io',()=>{if(tk!==gen)return;st.phase=2;const B=BO[st.bi];tell('Poured! '+resultText({src:B.src,dst:B.dst,res:B.res})+' Is Bo right?',false)})}
/* Bo scenes reuse POURS results: find res for each Bo pair */
BO.forEach(B=>{const P=POURS.find(p=>p.src===B.src&&p.dst===B.dst);B.res=P?P.res:'less'});
/* ---------- drawing ---------- */
function plate(r,o){A.paint.rrect(r.x,r.y,r.w,r.h,o.rad||12);X().fillStyle=o.fill;X().fill();if(o.edge){X().strokeStyle=o.edge;X().lineWidth=o.lw||2;X().stroke()}}
function write(t,x,y,o){o=o||{};X().font=`${o.wt||800} ${o.px||16}${FONT}`;X().fillStyle=o.col||ink('ink');X().textAlign=o.al||'left';X().textBaseline='middle';X().fillText(t,x,y)}
function fold(t,w,px){X().font=`800 ${px}${FONT}`;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&X().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function solved(){const s=A.step;if(s===0)return !!st.guess&&st.poured;if(s>=1&&s<=3)return st.poured;if(s===4)return st.bi>=BO.length;return false}
/* the banner shows the result once a step is solved, or while Bo's guesses are being checked (Bo's words sit under it) */
function banner(){const s=A.step,ok=s<5&&solved();return ok?DONE[s]:s===4&&st.msg?st.msg:null}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=banner(),t=s===5?'Challenge: which holds more?':bn||HEAD[s],R=fold(t,A.W-36,px),h=R.length*(px+6)+12;
 plate({x:8,y:6,w:A.W-16,h},{fill:bn?ink('goodbg'):ink('card'),edge:bn?(st.oops&&!ok?ink('warn'):ink('good')):ink('rim'),lw:bn?3:1.5});R.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
 if(st.msg&&!bn&&s<5)fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,{px:px-2,col:st.oops?ink('warn'):ink('good'),wt:700});y+=px+3});return y+2}
/* container shapes: returns box {x,y,w,h} of the inside; water level is a fraction of capacity */
const SHAPE={tall:{w:.62,h:1.55},bowl:{w:1.7,h:.85},mug:{w:1.0,h:1.05},beaker:{w:.8,h:1.35}};
function vessel(key,cx,base,u,level,tilt){const C=CUP[key],S=SHAPE[C.shape],w=S.w*u,h=S.h*u,k=X(),x=cx-w/2,y=base-h;
 k.save();if(tilt){k.translate(cx,base-h/2);k.rotate(tilt);k.translate(-cx,-(base-h/2))}
 k.fillStyle=ink('glass');k.fillRect(x,y,w,h);
 if(level>0){const lh=(h-6)*Math.min(1,level);k.fillStyle=ink('water');k.fillRect(x+3,base-3-lh,w-6,lh);k.fillStyle=ink('deep');k.fillRect(x+3,base-3-lh,w-6,3)}
 k.strokeStyle=ink('edge');k.lineWidth=3;k.beginPath();k.moveTo(x,y);k.lineTo(x,base);k.lineTo(x+w,base);k.lineTo(x+w,y);k.stroke();
 if(C.shape==='mug'){k.beginPath();k.arc(x+w+u*.12,y+h*.5,u*.22,-1.4,1.4);k.stroke();k.strokeStyle=ink('stripe');k.lineWidth=4;[.3,.55,.8].forEach(f=>{k.beginPath();k.moveTo(x+4,y+h*f);k.lineTo(x+w-4,y+h*f);k.stroke()})}
 if(C.shape==='beaker'){k.fillStyle=ink('spot');[[.3,.35],[.65,.55],[.35,.78]].forEach(([a,b])=>{k.beginPath();k.arc(x+w*a,y+h*b,u*.06,0,7);k.fill()})}
 k.restore();return{x:x-10,y:y-10,w:w+20,h:h+20}}
/* levels for a pour at progress t: source loses what the target can take */
function levels(P,t,poured){const s=CUP[P.src],d=CUP[P.dst],p=poured?1:t,moved=Math.min(s.cap,d.cap)*p;
 return{src:(s.cap-moved)/s.cap,dst:moved/d.cap}}
function pairScene(y0,P,opt){const y1=A.H-(opt.choices?150:118),top0=y0+(opt.bo||0),base=y1-48,u=Math.min(A.W*.2,(base-top0-44)/1.6),L=levels(P,st.t,opt.poured);
 plate({x:8,y:y0,w:A.W-16,h:y1-y0},{fill:ink('tray'),rad:14});
 const lx=A.W*.27,rx=A.W*.73,tilt=st.busy?-0.5*Math.sin(Math.PI*Math.min(1,st.t*1.2)):0;
 const a=vessel(P.src,lx-(st.busy?u*.25:0),base-(st.busy?u*.9*Math.sin(Math.PI*Math.min(1,st.t*1.2)):0),u,L.src,tilt),b=vessel(P.dst,rx,base,u,L.dst,0);
 if(st.busy&&st.t>.1&&st.t<.95){X().strokeStyle=ink('water');X().lineWidth=6;X().beginPath();X().moveTo(lx+u*.3,base-u*1.9);X().quadraticCurveTo((lx+rx)/2,base-u*2.1,rx,base-u*.9);X().stroke()}
 const px=A.narrow?14:16,half=A.W/2-14;
 [[P.src,lx,opt.poured||st.busy?'':'(full)'],[P.dst,rx,opt.poured||st.busy?'':'(empty)']].forEach(([key,x,tag])=>{write(CUP[key].name,x,base+16,{px,al:'center'});if(tag)write(tag,x,base+16+px+3,{px:px-1,al:'center',col:ink('soft'),wt:700});void half})
 if(st.drag&&st.drag.moved)vessel(P.src,st.drag.x,st.drag.y+u*.6,u*.8,L.src,0);
 spots.push({k:'src',...a});spots.push({k:'dst',...b});
 if(opt.poured){const s=CUP[P.src];write(P.res==='more'?cups(s.cap-CUP[P.dst].cap)+' left':P.res==='less'?'not full':'full, just to the top',rx,y0+16,{px:15,al:'center',col:ink(P.res==='less'?'less':'more'),wt:900});
  write(RESWORD[P.res]==='holds the same'?'same':CUP[P.src].short+' '+RESWORD[P.res],lx,y0+16,{px:15,al:'center',col:ink('ink'),wt:900})}
 return y1}
function lookScene(y0){const y1=pairScene(y0,POURS[0],{poured:st.poured,choices:true});
 if(st.poured)return;const w=(A.W-32)/2;[['tall','The tall thin cup'],['bowl','The short wide bowl']].forEach(([k,t],j)=>{const r={x:12+j*(w+8),y:A.H-140,w,h:64},on=st.guess===k;
  plate(r,{fill:on?ink('pickbg'):ink('card'),edge:on?ink('pick'):ink('rim'),lw:on?3:1.5,rad:14});const G=fold(t,w-12,A.narrow?15:17);G.forEach((l,q)=>write(l,r.x+w/2,r.y+32+(q-(G.length-1)/2)*19,{px:A.narrow?15:17,al:'center'}));spots.push({k:'guess',v:k,...r})});
 if(st.guess){const r={x:A.W*.3,y:A.H-68,w:A.W*.4,h:58};plate(r,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});write('Pour to check',r.x+r.w/2,r.y+29,{px:18,al:'center'});spots.push({k:'lookpour',...r})}}
function boScene(y0){const B=BO[st.bi];if(!B){write('3 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
 const P={src:B.src,dst:B.dst,res:B.res},poured=st.phase===2,k=X();
 const y1=pairScene(y0,P,{poured,choices:true,bo:A.narrow?40:36});
 if(!poured&&st.phase===0){/* both shown as they are before pouring: source full, target empty */}
 const tx=A.W*.1,ty=y0+22,r=Math.min(18,A.W*.045);k.fillStyle=ink('bo');[[-.7,-.75],[.7,-.75]].forEach(([p,q])=>{k.beginPath();k.arc(tx+p*r,ty+q*r,r*.35,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
 fold('Bo: '+B.say,A.W-tx-r-64,A.narrow?14:16).forEach((l,q)=>write(l,tx+r+8,ty-6+q*17,{px:A.narrow?14:16,col:ink('ink')}));write(`${st.bi+1} of ${BO.length}`,A.W-18,y1-12,{px:13,al:'right',col:ink('soft'),wt:700});
 if(st.phase===0){const rr={x:A.W*.3,y:A.H-140,w:A.W*.4,h:60};plate(rr,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});write('Pour to check',rr.x+rr.w/2,rr.y+30,{px:18,al:'center'});spots.push({k:'bonext',...rr})}
 if(poured){const w=(A.W-32)/2;['Bo is right','Bo is not right'].forEach((t,j)=>{const rr={x:12+j*(w+8),y:A.H-140,w,h:64};plate(rr,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});write(t,rr.x+w/2,rr.y+32,{px:19,al:'center'});spots.push({k:'bo',v:j===0,...rr})})}}
function draw(){spots=[];X().fillStyle=ink('bg');X().fillRect(0,0,A.W,A.H);const y=top(),s=A.step;
 if(s===0)lookScene(y);else if(s>=1&&s<=3)pairScene(y,POURS[s-1],{poured:st.poured});else if(s===4)boScene(y);
 else{vessel('bowl',A.W*.35,(y+A.H)/2+50,Math.min(60,A.W*.14),1,0);vessel('tall',A.W*.68,(y+A.H)/2+50,Math.min(60,A.W*.14),.5,0)}A.fx.draw(X())}
/* ---------- pointer ---------- */
function down(p){const s=A.step;if(s>4||st.busy)return false;const z=spots.slice().reverse().find(z=>over(p,z)&&z.k!=='dst');if(!z)return false;
 if(z.k==='src'&&s>=1&&s<=3&&!st.poured)st.drag={x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
 if(d){const tgt=spots.find(z=>z.k==='dst'&&over(p,z));if(!d.moved||tgt)return pour();return A.redraw()}
 if(pr&&over(p,pr)){if(pr.k==='src')return pour();if(pr.k==='guess')guess(pr.v);if(pr.k==='lookpour')lookPour();if(pr.k==='bonext')boNext();if(pr.k==='bo')judgeBo(pr.v)}}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(s===0){if(!st.guess){add('I think the tall thin cup holds more',()=>guess('tall'));add('I think the short wide bowl holds more',()=>guess('bowl'))}else if(!st.poured)add('Pour to check',lookPour)}
 if(s>=1&&s<=3&&!st.poured)add(`Pour the ${CUP[POURS[s-1].src].name} into the ${CUP[POURS[s-1].dst].name}`,pour);
 if(s===4&&BO[st.bi]){if(st.phase===0)add('Pour to check Bo',boNext);if(st.phase===2){add('Bo is right',()=>judgeBo(true));add('Bo is not right',()=>judgeBo(false))}}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Pour one into the other to find out which holds more.';
 if(tag==='tall')m='The taller one does not always hold more. A tall thin cup can hold less than a short wide bowl. Pour to check.';
 if(tag==='same')m='Look at the pour: if some water is left over, the first holds more; if the other is not full, it holds less.';
 if(tag==='left')m='Nothing was left over and it was full just to the top, so they hold the same.';
 if(tag==='wide')m='The wider one often holds more, but not always. Pouring is the fair way to find out.';
 if(tag==='heavy')m='How heavy an empty cup is does not tell you how much it holds. Pour one into the other.';return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;for(const k in st)delete st[k];Object.assign(st,{guess:null,poured:false,busy:false,t:0,bi:0,phase:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
/* Show me: do each move a careful child would, one after another */
function demo(i){STEPS[i].go();const tk=gen,plan=[];if(i===0)plan.push(()=>guess('bowl'),()=>lookPour());if(i>=1&&i<=3)plan.push(pour);
 if(i===4)BO.forEach(B=>plan.push(()=>boNext(),()=>judgeBo(boRight(B))));
 let n=0;const next=()=>{if(tk!==gen||n>=plan.length)return;plan[n++]();setTimeout(next,1100)};setTimeout(next,200)}
const STEPS=[
{h:'Look first',p:'Here is a tall thin cup and a short wide bowl. Which do you think holds more?',
 predict:{q:'Which do you think holds more water?',opts:['The tall thin cup','The short wide bowl'],ans:1},
 task:'Guess, then pour to check',show:()=>demo(0),go:()=>begin(0)},
{h:'Pour the tall cup',p:'The tall thin cup is full. Pour it all into the empty bowl.',
 predict:{q:'Will the tall cup fill the bowl?',opts:['Yes, it will fill it','No, the bowl will not be full'],ans:1},
 task:'Pour the tall cup into the bowl',show:()=>demo(1),go:()=>begin(1)},
{h:'Pour the bowl',p:'Now the short wide bowl is full. Pour it all into the empty tall cup.',
 predict:{q:'Will all the water from the bowl fit in the tall cup?',opts:['Yes, all of it','No, some will be left over'],ans:1},
 task:'Pour the bowl into the tall cup',show:()=>demo(2),go:()=>begin(2)},
{h:'Just the same?',p:'The stripy mug is full. Pour it all into the empty spotty beaker.',task:'Pour the mug into the beaker',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Bo right?',p:'Bo the bear picks the taller one. Pour to check.',task:'Check 3 of Bo\'s guesses',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
