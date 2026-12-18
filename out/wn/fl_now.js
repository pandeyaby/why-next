/* Flagship – What is happening now? is jumping, are sleeping (English, Speaking & Listening, ages 3-4).
   Scenes: tap pictures to see and read what is happening now (is for one, are for more than one); build sentences by
   putting the helper word and the -ing word into gaps; choose is or are for one or more than one, and am for I; pick the
   sentence for now or for what already happened; judge Ted the teddy. Drag or tap on the canvas; every action has a
   button twin and every result is read out. Data: now_art.js. */
(()=>{const {TONE,FONT,NOW,say,BUILD,HELP,WHEN,TED,HEAD,DONE,SAY,QS}=NOWKIT;
VIS.reg('flaghappnow',c=>{c.fig.classList.add('young');
let A,btns,chal,qk=-1,spots=[];const st={};
const ink=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx;
const over=(p,s)=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
const helper=W=>W.n>1?'are':'is';
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);btns&&controls();A.redraw();st.check()}
/* scene 0: look at a picture */
function seeNow(i){if(A.step!==0)return;st.seen[i]=true;st.cur=i;const W=NOW[i];tell(say(W,helper(W))+(W.n>1?` More than one, so we say are.`:` One, so we say is.`))}
/* scene 1: build a sentence: first the helper gap, then the -ing gap */
function putWord(w){const B=BUILD[st.bi];if(A.step!==1||!B)return;
 if(st.built.length===0){if(w!==helper(B))return tell(w==='am'?'am goes with I. Look: one '+B.who+'.':`${B.n>1?'More than one '+B.who+', so say are.':'One '+B.who+', so say is.'}`,true);
  st.built.push(w);return tell(`Yes, ${w}. Now put in the -ing word.`)}
 if(w!==B.ing)return tell(`Look at the picture. The ${B.who} is not ${w}. Find the -ing word that matches.`.replace('is not','is not'),true);
 st.built.push(w);const t='Yes! '+say(B,helper(B));st.bi++;st.built=[];tell(t+(st.bi<BUILD.length?' Next picture.':''))}
/* scene 2: choose is, are or am */
function chooseHelper(w){const W=NOW[st.ci];if(A.step!==2)return;
 if(st.ci>=NOW.length&&!st.iam)return;
 if(st.iam){if(st.iamDone)return;if(w!=='am')return tell('I goes with am: I am jumping.',true);st.iamDone=true;return tell('Yes! I am jumping.')}
 const want=st.ci===NOW.length-1&&st.iam?'am':helper(W);
 if(st.iam){if(w!=='am')return tell('I goes with am: I am jumping.',true);st.iamDone=true;return tell('Yes! I am jumping.')}
 if(w!==want)return tell(w==='am'?'am goes with I only.':want==='are'?`More than one ${W.who}, so say are.`:`One ${W.who}, so say is.`,true);
 st.ci++;if(st.ci===NOW.length){st.iam=true;return tell(`Yes! ${say(W,want)} Now try I.`)}
 tell(`Yes! ${say(W,want)}`)}
/* scene 3: now or already happened */
function pickWhen(k){const W=WHEN[st.wi];if(A.step!==3||!W)return;if(k===W.ask){st.wi++;return tell(`Yes! ${k==='now'?W.now+' It is happening now.':W.past+' It already happened.'}`)}
 tell(W.ask==='now'?`Look: it is happening now, so say "${W.now}"`:`Look: it is finished, so say "${W.past}"`,true)}
function judgeTed(v){const T=TED[st.ti];if(A.step!==4||!T)return;if(v===T.a){st.ti++;return tell((T.a?'Right! ':'Yes, Ted is not right. ')+tedWhy(T))}
 tell('Look again. '+tedWhy(T),true)}
function tedWhy(T){if(T.tag==='ok')return `Ted said "${T.s}" That is right.`;
 if(T.tag==='helper')return `The helper word is missing. Say "${T.fix}"`;
 if(T.tag==='many')return `More than one, so say are: "${T.fix}"`;return `One, so say is: "${T.fix}"`}
/* ---------- pictures ---------- */
function plate(r,o){A.paint.rrect(r.x,r.y,r.w,r.h,o.rad||12);X().fillStyle=o.fill;X().fill();if(o.edge){X().strokeStyle=o.edge;X().lineWidth=o.lw||2;X().stroke()}}
function write(t,x,y,o){o=o||{};X().font=`${o.wt||800} ${o.px||16}${FONT}`;X().fillStyle=o.col||ink('ink');X().textAlign=o.al||'left';X().textBaseline='middle';X().fillText(t,x,y)}
function fold(t,w,px){X().font=`800 ${px}${FONT}`;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&X().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
/* one animal or child, drawn simply; act: jump, fly, sleep, swim, run, eat; done = finished (for past) */
function creature(kind,act,x,y,s,done){const k=X(),col=ink(kind.replace(/s$/,''));
 const lift=act==='jump'&&!done?-s*.35:0;y+=lift;
 if(kind==='bird'||kind==='birds'){k.fillStyle=col;k.beginPath();k.ellipse(x,y,s*.55,s*.35,0,0,7);k.fill();k.beginPath();k.moveTo(x-s*.1,y);k.lineTo(x-s*.5,y-s*(done?.1:.7));k.lineTo(x+s*.15,y-s*.1);k.fill();
  k.beginPath();k.arc(x+s*.5,y-s*.15,s*.22,0,7);k.fill();k.fillStyle=col;k.beginPath();k.moveTo(x-s*.5,y);k.lineTo(x-s*.95,y-s*.3);k.lineTo(x-s*.85,y+s*.12);k.fill();k.fillStyle=ink('ink');k.beginPath();k.arc(x+s*.52,y-s*.2,s*.05,0,7);k.fill();k.fillStyle='#f59e0b';k.beginPath();k.moveTo(x+s*.68,y-s*.15);k.lineTo(x+s*.9,y-s*.08);k.lineTo(x+s*.68,y);k.fill();return}
 if(kind==='duck'||kind==='ducks'){k.fillStyle=col;k.beginPath();k.ellipse(x,y,s*.6,s*.35,0,0,7);k.fill();k.beginPath();k.arc(x+s*.45,y-s*.35,s*.25,0,7);k.fill();k.fillStyle=ink('ink');k.beginPath();k.arc(x+s*.48,y-s*.4,s*.05,0,7);k.fill();k.strokeStyle=ink('ink');k.lineWidth=Math.max(1.5,s*.05);k.beginPath();k.ellipse(x,y,s*.6,s*.35,0,0,7);k.stroke();k.beginPath();k.arc(x+s*.45,y-s*.35,s*.25,0,7);k.stroke();k.fillStyle='#f97316';k.fillRect(x+s*.65,y-s*.38,s*.25,s*.1);return}
 if(kind==='boy'||kind==='girl'){k.fillStyle=ink('skin');k.beginPath();k.arc(x,y-s*.6,s*.3,0,7);k.fill();k.fillStyle=col;A.paint.rrect(x-s*.3,y-s*.3,s*.6,s*.6,s*.12);k.fill();
  k.strokeStyle=col;k.lineWidth=s*.14;k.beginPath();k.moveTo(x-s*.12,y+s*.3);k.lineTo(x-s*.3,y+s*.8);k.moveTo(x+s*.12,y+s*.3);k.lineTo(x+(done?.3:act==='run'?.45:act==='jump'?.42:.25)*s,y+(act==='jump'&&!done?.62:.8)*s);k.stroke();
  if(act==='run'&&!done){k.strokeStyle=ink('soft');k.lineWidth=2;[-.35,.05].forEach(q=>{k.beginPath();k.moveTo(x-s*.75,y+s*q);k.lineTo(x-s*1.25,y+s*q);k.stroke()})}
  if(act==='eat'&&!done){k.fillStyle='#ef4444';k.beginPath();k.arc(x+s*.45,y-s*.05,s*.16,0,7);k.fill()}
  if(act==='eat'&&done){k.fillStyle=ink('soft');k.beginPath();k.ellipse(x+s*.45,y+s*.78,s*.14,s*.06,0,0,7);k.fill()}return}
 /* dog or cat */
 if(act==='sleep'&&done){k.fillStyle=col;k.beginPath();k.ellipse(x,y+s*.25,s*.42,s*.55,0,0,7);k.fill();k.beginPath();k.arc(x,y-s*.45,s*.34,0,7);k.fill();
  k.beginPath();k.moveTo(x-s*.3,y-s*.6);k.lineTo(x-s*.32,y-s*1.0);k.lineTo(x-s*.05,y-s*.72);k.moveTo(x+s*.3,y-s*.6);k.lineTo(x+s*.32,y-s*1.0);k.lineTo(x+s*.05,y-s*.72);k.fill();
  k.fillStyle=ink('ink');[-.13,.13].forEach(q=>{k.beginPath();k.arc(x+s*q,y-s*.48,s*.05,0,7);k.fill()});
  k.strokeStyle=col;k.lineWidth=s*.1;k.beginPath();k.moveTo(x-s*.35,y+s*.6);k.quadraticCurveTo(x-s*.9,y+s*.7,x-s*.75,y+s*.1);k.stroke();return}
 k.fillStyle=col;if(act==='sleep'&&!done){k.beginPath();k.ellipse(x,y+s*.25,s*.8,s*.35,0,0,7);k.fill();k.beginPath();k.arc(x+s*.6,y+s*.15,s*.28,0,7);k.fill();
  k.strokeStyle=ink('ink');k.lineWidth=2;k.beginPath();k.moveTo(x+s*.52,y+s*.15);k.lineTo(x+s*.66,y+s*.15);k.stroke();write('z z',x+s*.8,y-s*.35,{px:Math.max(12,s*.4),col:ink('soft')});return}
 k.beginPath();k.ellipse(x,y,s*.65,s*.35,act==='jump'&&!done?-.3:0,0,7);k.fill();k.beginPath();k.arc(x+s*.6,y-s*.3,s*.28,0,7);k.fill();
 k.beginPath();if(kind==='cat'){k.moveTo(x+s*.4,y-s*.45);k.lineTo(x+s*.45,y-s*.8);k.lineTo(x+s*.62,y-s*.52)}else{k.moveTo(x+s*.45,y-s*.5);k.lineTo(x+s*.35,y-s*.15);k.lineTo(x+s*.62,y-s*.3)}k.fill();
 k.strokeStyle=col;k.lineWidth=s*.12;const legs=act==='jump'&&!done?[[-.4,.2,-.7,.35],[.4,.2,.75,.3]]:act==='run'&&!done?[[-.4,.3,-.75,.7],[.4,.3,.7,.55]]:[[-.4,.3,-.45,.75],[.4,.3,.45,.75]];
 legs.forEach(([a,b,cc,d])=>{k.beginPath();k.moveTo(x+a*s,y+b*s);k.lineTo(x+cc*s,y+d*s);k.stroke()});
 k.beginPath();k.moveTo(x-s*.6,y-s*.05);k.quadraticCurveTo(x-s*1.0,y-s*.4,x-s*.85,y-s*.6);k.stroke();
 /* eye and nose so the dog or cat reads as an animal */
 k.fillStyle=ink('ink');k.beginPath();k.arc(x+s*.62,y-s*.36,s*.06,0,7);k.fill();k.beginPath();k.arc(x+s*.86,y-s*.28,s*.06,0,7);k.fill()}
function scene(r,W,done){plate(r,{fill:ink('sky'),edge:ink('rim'),lw:1.5,rad:14});X().fillStyle=ink('grass');X().fillRect(r.x+2,r.y+r.h*.72,r.w-4,r.h*.28-2);
 const n=W.n||1,s=Math.min(r.h*.36,r.w/(n+1.2));for(let i=0;i<n;i++)creature(W.who,W.pic,r.x+r.w*(i+1)/(n+1),r.y+r.h*.5+(i%2)*s*.25,s,done)}
/* ---------- state ---------- */
function solved(){const s=A.step;if(s===0)return st.seen.every(Boolean);if(s===1)return st.bi>=BUILD.length;if(s===2)return st.iamDone;if(s===3)return st.wi>=WHEN.length;if(s===4)return st.ti>=TED.length;return false}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?DONE[s]:(s===1||s===2||s===4)&&st.msg?st.msg:null,t=s===5?'Challenge: what is happening now?':bn||HEAD[s],R=fold(t,A.W-36,px),h=R.length*(px+6)+12;
 plate({x:8,y:6,w:A.W-16,h},{fill:bn?ink('goodbg'):ink('card'),edge:bn?(st.oops&&!ok?ink('warn'):ink('good')):ink('rim'),lw:bn?3:1.5});R.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
 if(st.msg&&!bn&&s<5)fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,{px:px-2,col:st.oops?ink('warn'):ink('good'),wt:700});y+=px+3});return y+2}
/* a sentence strip: The <who> [gap helper] [gap -ing]. filled words shown in colour */
function strip(y,who,h,ing,gaps){const px=A.narrow?17:20,parts=[[who[0]==='|'?who.slice(1)+' ':who[0]==='T'?who+' ':'The '+who+' ',null],['helper',h],[' ',null],['ing',ing],['.',null]],ws=[];let total=0;
 X().font=`800 ${px}${FONT}`;parts.forEach(([t,v])=>{const gap=t==='helper'||t==='ing',txt=gap?(v||'?'):t,w=gap?Math.max(X().measureText(txt).width+22,52):X().measureText(txt).width;ws.push({gap,txt,w,kind:t,filled:!!v});total+=w});
 let x=(A.W-total)/2;ws.forEach(o=>{if(o.gap){const r={x,y:y,w:o.w,h:40};plate(r,{fill:o.filled?(o.kind==='helper'?ink('goodbg'):ink('slot')):ink('card'),edge:o.kind==='helper'?ink('helper'):ink('ing'),lw:2.5,rad:10});
   write(o.txt,x+o.w/2,y+20,{px,al:'center',col:o.filled?ink('ink'):ink('soft')});if(gaps)spots.push({k:'gap',g:o.kind,...r})}
  else write(o.txt,x,y+20,{px});x+=o.w});return y+48}
function tiles(y,words,kind){const n=words.length,gp=8,bw=Math.min(110,(A.W-24-gp*(n-1))/n),x0=(A.W-(bw*n+gp*(n-1)))/2;
 words.forEach((w,j)=>{const r={x:x0+j*(bw+gp),y,w:bw,h:54},lift=st.drag&&st.drag.w===w;plate(r,{fill:lift?ink('pickbg'):ink('card'),edge:kind==='helper'?ink('helper'):ink('pick'),lw:2.5,rad:12});
  write(w,r.x+bw/2,r.y+27,{px:A.narrow?17:19,al:'center'});spots.push({k:'tile',w,...r})});
 if(st.drag&&st.drag.moved)write(st.drag.w,st.drag.x,st.drag.y,{px:20,al:'center',col:ink('pick')})}
function lookScene(y0){const cols=2,gp=10,cw=(A.W-24-gp)/2,ch=Math.min(150,(A.H-y0-20-gp)/2);
 NOW.forEach((W,i)=>{const r={x:12+(i%cols)*(cw+gp),y:y0+Math.floor(i/cols)*(ch+gp),w:cw,h:ch};scene(r,W,false);
  plate({x:r.x+6,y:r.y+r.h-32,w:r.w-12,h:26},{fill:st.seen[i]?ink('goodbg'):ink('card'),rad:8});write(st.seen[i]?say(W,helper(W)):'?',r.x+r.w/2,r.y+r.h-19,{px:A.narrow?13:15,al:'center'});spots.push({k:'pic',i,...r})})}
function buildScene(y0){const B=BUILD[st.bi];if(!B){write('3 sentences built ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
 const ph=Math.min(170,A.H-y0-190);scene({x:A.W*.2,y:y0,w:A.W*.6,h:ph},B,false);write(`${st.bi+1} of ${BUILD.length}`,A.W-16,y0+14,{px:13,al:'right',col:ink('soft'),wt:700});
 strip(y0+ph+10,B.who,st.built[0],st.built[1],true);
 const need=st.built.length===0;tiles(A.H-64,need?HELP:[B.ing,'sleeping','flying','jumping'].filter((w,i,a)=>a.indexOf(w)===i).slice(0,3),need?'helper':'ing')}
function helperScene(y0){if(st.iamDone){write('All done ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
 const W=st.iam?{who:'boy',n:1,pic:'jump'}:NOW[st.ci],ph=Math.min(170,A.H-y0-190);scene({x:A.W*.2,y:y0,w:A.W*.6,h:ph},W,false);
 write(st.iam?'5 of 5':`${st.ci+1} of 5`,A.W-16,y0+14,{px:13,al:'right',col:ink('soft'),wt:700});
 strip(y0+ph+10,st.iam?'|I':'The '+W.who,null,st.iam?'jumping':W.ing,true);if(st.iam){/* I replaces The boy */}
 tiles(A.H-64,HELP,'helper')}
function whenScene(y0){const W=WHEN[st.wi];if(!W){write('4 picked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
 const ph=Math.min(190,A.H-y0-170);scene({x:A.W*.18,y:y0,w:A.W*.64,h:ph},W,W.show==='done');write(`${st.wi+1} of ${WHEN.length}`,A.W-16,y0+14,{px:13,al:'right',col:ink('soft'),wt:700});
 write(W.ask==='now'?'Which says what is happening now?':'Which says what already happened?',A.W/2,y0+ph+18,{px:A.narrow?15:17,al:'center'});
 [['now',W.now],['past',W.past]].forEach(([k,t],j)=>{const r={x:16,y:y0+ph+36+j*58,w:A.W-32,h:50};plate(r,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:12});write(t,r.x+r.w/2,r.y+25,{px:A.narrow?17:19,al:'center'});spots.push({k:'when',v:k,...r})})}
function tedScene(y0){const T=TED[st.ti];if(!T){write('5 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}const k=X(),tx=A.W*.12,ty=y0+60,r=Math.min(30,A.W*.075);
 k.fillStyle=ink('ted');[[-.7,-.75],[.7,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.35,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();
 const bx=tx+r+14,bw=A.W-bx-14,R=fold('"'+T.s+'"',bw-20,A.narrow?17:19),bh=R.length*24+20;plate({x:bx,y:ty-bh/2,w:bw,h:bh},{fill:ink('card'),edge:ink('rim'),lw:2,rad:16});
 R.forEach((l,q)=>write(l,bx+10,ty-bh/2+20+q*24,{px:A.narrow?17:19}));write(`${st.ti+1} of ${TED.length}`,A.W-16,y0+12,{px:13,al:'right',col:ink('soft'),wt:700});
 ['Right','Not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-110,w,h:64};plate(rr,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});write(t,rr.x+w/2,rr.y+32,{px:20,al:'center'});spots.push({k:'ted',v:j===0,...rr})})}
function draw(){spots=[];X().fillStyle=ink('bg');X().fillRect(0,0,A.W,A.H);const y=top(),s=A.step;
 if(s===0)lookScene(y);else if(s===1)buildScene(y);else if(s===2)helperScene(y);else if(s===3)whenScene(y);else if(s===4)tedScene(y);
 else scene({x:A.W*.25,y:y+10,w:A.W*.5,h:Math.max(80,A.H-y-20)},NOW[0],false);A.fx.draw(X())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(z=>over(p,z));if(!z)return false;
 if(z.k==='tile'||z.k==='pic')st.drag={...z,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
 if(d&&d.k==='pic')return seeNow(d.i);
 if(d&&d.k==='tile'){if(d.moved&&!spots.some(z=>z.k==='gap'&&over(p,z))&&!spots.some(z=>z.k==='tile'&&over(p,z)))return A.redraw();return useWord(d.w)}
 if(pr&&over(p,pr)){if(pr.k==='when')pickWhen(pr.v);if(pr.k==='ted')judgeTed(pr.v);if(pr.k==='gap'&&st.sel)useWord(st.sel)}}
function useWord(w){if(A.step===1)putWord(w);else if(A.step===2)chooseHelper(w)}
/* ---------- buttons ---------- */
function controls(){btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(s===0)NOW.forEach((W,i)=>{if(!st.seen[i])add('Look at the '+W.who,()=>seeNow(i))});
 if(s===1&&BUILD[st.bi]){const B=BUILD[st.bi];(st.built.length===0?HELP:[B.ing,'sleeping','flying','jumping'].filter((w,i,a)=>a.indexOf(w)===i).slice(0,3)).forEach(w=>add(w,()=>putWord(w)))}
 if(s===2&&!st.iamDone)HELP.forEach(w=>add(w,()=>chooseHelper(w)));
 if(s===3&&WHEN[st.wi]){add(WHEN[st.wi].now,()=>pickWhen('now'));add(WHEN[st.wi].past,()=>pickWhen('past'))}
 if(s===4&&TED[st.ti]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Say what is happening now with a helper word and an -ing word.';
 if(tag==='helper')m='Keep the helper word in. Say "The dog is jumping", not "Dog jumping".';
 if(tag==='past')m='"jumped" tells what already happened. For now, say "is jumping".';
 if(tag==='now')m='"is jumping" tells what is happening now. For what already happened, say "jumped".';
 if(tag==='many')m='More than one, so use are: "The birds are flying".';
 if(tag==='one')m='One, so use is: "The cat is sleeping".';
 if(tag==='am')m='I goes with am: "I am running".';
 if(tag==='iam')m='I goes with am: "I am running". is goes with he, she or it, and are with you, we and they.';return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen0();Object.assign(st,{seen:NOW.map(()=>false),cur:null,bi:0,built:[],ci:0,iam:false,iamDone:false,wi:0,ti:0,drag:null,press:null,sel:null,msg:null,oops:false,check:()=>{}})}
function gen0(){for(const k in st)delete st[k]}
function begin(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];if(i===0)NOW.forEach((W,j)=>plan.push(()=>seeNow(j)));
 if(i===1)BUILD.forEach(B=>plan.push(()=>putWord(helper(B)),()=>putWord(B.ing)));
 if(i===2){NOW.forEach(W=>plan.push(()=>chooseHelper(helper(W))));plan.push(()=>chooseHelper('am'))}
 if(i===3)WHEN.forEach(W=>plan.push(()=>pickWhen(W.ask)));if(i===4)TED.forEach(T=>plan.push(()=>judgeTed(T.a)));
 let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,350)};setTimeout(next,200)}
const STEPS=[
{h:'What is happening now?',p:'Tap each picture to see what is happening now.',
 predict:{q:'Three birds are in the sky. What do we say?',opts:['The birds is flying.','The birds are flying.'],ans:1},
 task:'Look at all 4 pictures',show:()=>demo(0),go:()=>begin(0)},
{h:'Build the sentence',p:'Put the helper word in first, then the -ing word.',
 predict:{q:'Which helper word fits: The dog ___ jumping?',opts:['are','is'],ans:1},
 task:'Build 3 sentences',show:()=>demo(1),go:()=>begin(1)},
{h:'is or are?',p:'One: is. More than one: are. I: am.',
 predict:{q:'Two ducks are in the pond. Which word: The ducks ___ swimming?',opts:['is','are'],ans:1},
 task:'Fill 5 gaps',show:()=>demo(2),go:()=>begin(2)},
{h:'Now or before?',p:'is jumping means now. jumped means it already happened.',task:'Pick 4 sentences',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy says a sentence. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
