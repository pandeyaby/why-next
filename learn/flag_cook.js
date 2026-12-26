/* Flagship – Cooking changes food: some changes go back, some stay (Science, Matter & Materials, ages 3-4).
   Scenes: heat chocolate, butter, an egg and bread in a grown-up's warm pan and watch each change; cool them in the
   fridge (chocolate and butter go hard again, the egg and the toast stay changed); sort changes into goes back and
   stays changed; pick what heat makes from kernels, cake mix, ice and bread; judge Ted the teddy. Drag or tap on the
   canvas; every action has a button twin and every result is read out. Data: cook_art.js. */
(()=>{const {TONE,FONT,FOOD,HEATED,SORT,BINS,MATCH,TED,HEAD,DONE,SAY,QS}=COOKKIT;
VIS.reg('flagcook',c=>{c.fig.classList.add('young');
let A,btns,chal,qk=-1,gen=0,spots=[];const st={};
const ink=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx;
const LOOKWORD={bar:'hard',block:'hard',melt:'melted',set:'hard again',raw:'runny',cooked:'firm',bread:'soft',toast:'toast'};
const over=(p,s)=>s.r?Math.hypot(p.x-s.x,p.y-s.y)<=s.r:p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
/* tell the child what happened: banner line, live region, canvas label, fresh buttons, task check */
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);btns&&controls();A.redraw();st.check()}
/* heat (scene 0) or cool (scene 1) one food; the look changes over 600 ms */
function change(key){const s=A.step,f=FOOD[key];if(s>1||st.busy||st.done[key])return;const tk=gen;st.busy=true;st.cur=key;st.t=0;A.sound.tick();
 A.tween(st,{t:1},600,'io',()=>{if(tk!==gen)return;st.busy=false;st.done[key]=true;tell(s===0?f.heat:f.cool,false)})}
function sortCard(i,bin){if(A.step!==2||st.bin[i]!=null)return;const S=SORT[i];st.sel=null;
 if(bin!==S[3])return tell(S[3]===1?`${S[2]} cannot go back. Cooling or waiting will not undo it.`:`${S[2]} can go back. Cool it and it is hard again.`,true);
 st.bin[i]=bin;tell(`Yes! ${S[2]}: ${BINS[bin].toLowerCase()}.`)}
function pickAfter(j){const M=MATCH[st.mi];if(A.step!==3||!M)return;const tag=M.o[j][3];
 if(tag==='ok'){st.mi++;return tell(`Yes! Heat turns ${M.name} into ${M.o[j][2].toLowerCase()}.`+(st.mi<MATCH.length?` ${MATCH.length-st.mi} more.`:''))}
 tell(tag==='same'?'Heat changes it. It does not stay the same.':tag==='melt'?`Not a runny puddle. Heat does not melt ${M.name}.`:'That is a different food. Heat changes the food you started with.',true)}
function judgeTed(yes){const T=TED[st.ti];if(A.step!==4||!T)return;if(yes===T.a){st.ti++;return tell((T.a?'Right! ':'Yes, Ted is not right. ')+T.why)}
 tell(T.a?'Ted is right this time. '+T.why:'Think again. '+T.why,true)}
/* ---------- pictures of food ---------- */
function blob(x,y,w,h,fill,wob){const k=X();k.fillStyle=fill;k.beginPath();for(let i=0;i<=16;i++){const a=i/16*Math.PI*2,q=1+(wob||0)*Math.sin(a*5);k.lineTo(x+Math.cos(a)*w*q,y+Math.sin(a)*h*q)}k.fill()}
function food(kind,look,x,y,s){const k=X();
 if(look==='bar'||look==='block'){const w=s*1.6,h=look==='bar'?s*.9:s*.8;A.paint.rrect(x-w/2,y-h/2,w,h,4);k.fillStyle=ink(kind);k.fill();k.strokeStyle='rgba(255,255,255,.35)';k.lineWidth=1.5;
  if(look==='bar'){for(let i=1;i<4;i++){k.beginPath();k.moveTo(x-w/2+i*w/4,y-h/2);k.lineTo(x-w/2+i*w/4,y+h/2);k.stroke()}k.beginPath();k.moveTo(x-w/2,y);k.lineTo(x+w/2,y);k.stroke()}return}
 if(look==='melt'){blob(x,y+s*.25,s*.95,s*.38,ink(kind),.12);k.fillStyle='rgba(255,255,255,.45)';k.beginPath();k.ellipse(x-s*.3,y+s*.15,s*.22,s*.07,0,0,7);k.fill();return}
 if(look==='set'){blob(x,y+s*.2,s*.85,s*.34,ink(kind),.06);k.strokeStyle=ink('ink');k.lineWidth=2;k.stroke();return}
 if(look==='raw'||look==='cooked'){if(look==='raw'){k.globalAlpha=.75;blob(x,y,s*.95,s*.62,ink('raw'),.1);k.globalAlpha=1;k.setLineDash([4,4]);k.strokeStyle=ink('soft');k.lineWidth=1.5;k.stroke();k.setLineDash([])}
  else{blob(x,y,s*.95,s*.62,ink('white'),.1);k.strokeStyle=ink('rim');k.lineWidth=1.5;k.stroke()}k.fillStyle=ink('yolk');k.beginPath();k.arc(x+s*.1,y-s*.05,s*.3,0,7);k.fill();return}
 if(look==='bread'||look==='toast'){const w=s*1.3;k.fillStyle=ink(look==='toast'?'toast':'bread');k.strokeStyle=ink(look==='toast'?'ink':'crust');k.lineWidth=3;k.beginPath();
  k.moveTo(x-w/2,y+s*.7);k.lineTo(x-w/2,y-s*.2);k.arc(x-w/4,y-s*.25,w/4,Math.PI,0);k.arc(x+w/4,y-s*.25,w/4,Math.PI,0);k.lineTo(x+w/2,y+s*.7);k.closePath();k.fill();k.stroke();
  if(look==='toast'){k.strokeStyle='rgba(0,0,0,.35)';k.lineWidth=2;[-.2,.2].forEach(d=>{k.beginPath();k.moveTo(x-w*.35,y+d*s);k.lineTo(x+w*.35,y+d*s);k.stroke()})}return}
 if(look==='cube'){A.paint.rrect(x-s*.6,y-s*.6,s*1.2,s*1.2,8);k.fillStyle=ink('ice');k.fill();k.fillStyle='rgba(255,255,255,.6)';k.fillRect(x-s*.4,y-s*.4,s*.25,s*.5);return}
 if(look==='water'){blob(x,y+s*.25,s*.95,s*.35,ink('water'),.1);return}
 if(look==='mix'){k.fillStyle=ink('mix');k.beginPath();k.ellipse(x,y-s*.05,s*.9,s*.25,0,0,7);k.fill();k.fillStyle=ink('bowl');k.beginPath();k.arc(x,y-s*.05,s*.95,0,Math.PI);k.fill();return}
 if(look==='cake'){A.paint.rrect(x-s*.9,y-s*.45,s*1.8,s*.95,s*.3);k.fillStyle=ink('cake');k.fill();k.fillStyle='rgba(255,255,255,.35)';k.fillRect(x-s*.8,y-s*.35,s*1.6,s*.15);return}
 if(look==='kernel'){[[-.5,-.1],[0,-.25],[.5,-.05],[-.25,.25],[.3,.3]].forEach(([a,b])=>{k.fillStyle=ink('corn');k.beginPath();k.ellipse(x+a*s,y+b*s,s*.16,s*.22,a,0,7);k.fill()});return}
 if(look==='pop'){[[-.45,0],[0,-.3],[.45,.05],[0,.3]].forEach(([a,b])=>{[[0,0],[.18,-.1],[-.15,.12]].forEach(([u,v])=>{k.fillStyle=ink('white');k.beginPath();k.arc(x+(a+u)*s,y+(b+v)*s,s*.2,0,7);k.fill()});
  k.strokeStyle=ink('corn');k.lineWidth=1.5;k.beginPath();k.arc(x+a*s,y+b*s,s*.24,0,7);k.stroke()})}}
/* ---------- canvas helpers ---------- */
function plate(r,o){A.paint.rrect(r.x,r.y,r.w,r.h,o.rad||12);X().fillStyle=o.fill;X().fill();if(o.edge){X().strokeStyle=o.edge;X().lineWidth=o.lw||2;X().stroke()}}
function write(t,x,y,o){o=o||{};X().font=`${o.wt||800} ${o.px||16}${FONT}`;X().fillStyle=o.col||ink('ink');X().textAlign=o.al||'left';X().textBaseline='middle';X().fillText(t,x,y)}
function fold(t,w,px){X().font=`800 ${px}${FONT}`;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&X().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function solved(){const s=A.step;if(s<2)return HEATED.every(k=>st.done[k]);if(s===2)return st.bin.every(b=>b!=null);if(s===3)return st.mi>=MATCH.length;if(s===4)return st.ti>=TED.length;return false}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),t=s===5?'Challenge: what does heat do?':ok?DONE[s]:HEAD[s],R=fold(t,A.W-36,px),h=R.length*(px+6)+12;
 plate({x:8,y:6,w:A.W-16,h},{fill:ok?ink('goodbg'):ink('card'),edge:ok?ink('good'):ink('rim'),lw:ok?3:1.5});R.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
 if(st.msg&&!ok&&s<5)fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,{px:px-2,col:st.oops?ink('warn'):ink('good'),wt:700});y+=px+3});return y+2}
/* the look a food has now in scene 0 or 1 */
const lookOf=(key,s)=>{const f=FOOD[key];if(s===0)return st.done[key]?f.hot:f.raw;return st.done[key]?f.cold:f.hot};
function cards(y,keys,label,badge){const n=keys.length,gp=8,bw=(A.W-24-gp*(n-1))/n,bh=104,px=A.narrow?13:15;
 keys.forEach((key,j)=>{const r={x:12+j*(bw+gp),y,w:bw,h:bh},lift=st.drag&&st.drag.key===key;plate(r,{fill:lift?ink('pickbg'):ink('card'),edge:st.done[key]?ink('good'):ink('rim'),lw:st.done[key]?3:1.5,rad:14});
  food(key,lookOf(key,A.step),r.x+bw/2,r.y+34,Math.min(22,bw/3.4));label(key).forEach((l,q)=>write(l,r.x+bw/2,r.y+68+q*(px+4),{px:q?px-1:px,al:'center',wt:q?700:800,col:q?ink('soft'):ink('ink')}));
  if(badge&&st.done[key])write(FOOD[key].back?'went back':'stayed',r.x+bw/2,r.y+10,{px:12,al:'center',col:FOOD[key].back?ink('back'):ink('stay'),wt:900});spots.push({k:'card',key,...r})})}
function kitchen(y0){const s=A.step,y1=A.H-122,cy=(y0+y1)/2,R=Math.min(A.W*.26,(y1-y0)*.36),k=X();k.fillStyle=ink('tile');k.fillRect(8,y0,A.W-16,y1-y0);
 const morph=(key,a,b)=>{const sz=R*.7;if(st.cur===key&&st.busy){k.globalAlpha=1-st.t;food(key,a,A.W/2,cy,sz);k.globalAlpha=st.t;food(key,b,A.W/2,cy,sz);k.globalAlpha=1}else food(key,st.done[key]?b:a,A.W/2,cy,sz)};
 if(s===0){k.fillStyle=ink('hob');k.fillRect(A.W/2-R-16,cy+R*.55,2*R+32,14);k.fillStyle=ink('glow');k.globalAlpha=.55;k.beginPath();k.ellipse(A.W/2,cy+R*.5,R*.9,R*.18,0,0,7);k.fill();k.globalAlpha=1;
  k.fillStyle=ink('pan');k.beginPath();k.ellipse(A.W/2,cy,R,R*.55,0,0,7);k.fill();k.fillRect(A.W/2+R-4,cy-6,R*.6,12);write('Warm pan: a grown-up cooks',A.W/2,y0+12,{px:14,al:'center',col:ink('soft'),wt:700});
  spots.push({k:'pan',x:A.W/2,y:cy,r:R+24})}
 else{const w=Math.min(A.W*.5,R*2.4),h=y1-y0-38;plate({x:A.W/2-w/2,y:y0+28,w,h},{fill:ink('fridge'),edge:ink('frim'),lw:4,rad:14});k.strokeStyle=ink('frim');k.lineWidth=2;
  [.33,.66].forEach(f=>{k.beginPath();k.moveTo(A.W/2-w/2+8,y0+28+h*f);k.lineTo(A.W/2+w/2-8,y0+28+h*f);k.stroke()});write('Fridge: cold',A.W/2,y0+10,{px:14,al:'center',col:ink('soft'),wt:700});
  spots.push({k:'fridge',x:A.W/2-w/2,y:y0+28,w,h})}
 const key=st.cur;if(key){const f=FOOD[key];s===0?morph(key,f.raw,f.hot):morph(key,f.hot,f.cold)}
 cards(A.H-112,HEATED,key=>[FOOD[key].name,LOOKWORD[lookOf(key,s)]],s===1);if(st.drag&&st.drag.moved)food(st.drag.key,lookOf(st.drag.key,s),st.drag.x,st.drag.y,22)}
function sorting(y0){const gp=10,bw=(A.W-24-gp)/2,bh=Math.max(110,A.H-y0-196),cols=4,cw=(A.W-24-8*(cols-1))/cols;
 BINS.forEach((t,b)=>{const r={x:12+b*(bw+gp),y:y0,w:bw,h:bh};plate(r,{fill:ink('card'),edge:b?ink('stay'):ink('back'),lw:3,rad:14});
  fold(t,bw-12,15).forEach((l,q)=>write(l,r.x+bw/2,r.y+14+q*18,{px:15,al:'center',col:b?ink('stay'):ink('back'),wt:900}));
  SORT.forEach((S,i)=>{if(st.bin[i]!==b)return;const n=SORT.slice(0,i).filter((_,z)=>st.bin[z]===b).length;food(S[0],S[1],r.x+26+(n%3)*(bw-20)/3,r.y+58+Math.floor(n/3)*40,14)});spots.push({k:'bin',b,...r})});
 SORT.forEach((S,i)=>{if(st.bin[i]!=null)return;const r={x:12+(i%cols)*(cw+8),y:A.H-172+Math.floor(i/cols)*86,w:cw,h:80},on=st.sel===i;
  plate(r,{fill:on?ink('pickbg'):ink('card'),edge:on?ink('pick'):ink('rim'),lw:on?3:1.5,rad:12});food(S[0],S[1],r.x+cw/2,r.y+26,Math.min(18,cw/4));
  fold(S[2],cw-8,13).slice(0,2).forEach((l,q)=>write(l,r.x+cw/2,r.y+54+q*15,{px:13,al:'center'}));spots.push({k:'scard',i,...r})});
 if(st.drag&&st.drag.moved){const S=SORT[st.drag.i];food(S[0],S[1],st.drag.x,st.drag.y,20)}}
function matching(y0){const M=MATCH[st.mi];if(!M){write('4 foods matched ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
 const y1=A.H-130,cy=(y0+y1)/2,s=Math.min(36,(y1-y0)/3);plate({x:12,y:y0,w:A.W-24,h:y1-y0},{fill:ink('tile'),rad:14});food(M.food,M.look,A.W*.3,cy,s);
 write('heat →',A.W*.62,cy,{px:20,al:'center',col:ink('warn'),wt:900});write('?',A.W*.84,cy,{px:40,al:'center',wt:900});write(`${st.mi+1} of ${MATCH.length}`,A.W-20,y0+14,{px:14,al:'right',col:ink('soft'),wt:700});
 const n=M.o.length,bw=(A.W-24-16)/n;M.o.forEach((o,j)=>{const r={x:12+j*(bw+8),y:A.H-120,w:bw,h:112};plate(r,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});food(o[0],o[1],r.x+bw/2,r.y+36,Math.min(24,bw/3.6));
  fold(o[2],bw-10,A.narrow?13:15).slice(0,2).forEach((l,q)=>write(l,r.x+bw/2,r.y+78+q*16,{px:A.narrow?13:15,al:'center'}));spots.push({k:'opt',j,...r})})}
function tedScene(y0){const T=TED[st.ti];if(!T){write('5 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}const k=X(),y1=A.H-104,tx=A.W*.15,ty=(y0+y1)/2+20,r=Math.min(34,A.W*.08);
 k.fillStyle=ink('ted');[[-.7,-.75],[.7,-.75]].forEach(([a,b])=>{k.beginPath();k.arc(tx+a*r,ty+b*r,r*.35,0,7);k.fill()});k.beginPath();k.arc(tx,ty,r,0,7);k.fill();k.fillStyle='#111827';
 [-.35,.35].forEach(a=>{k.beginPath();k.arc(tx+a*r,ty-r*.15,3,0,7);k.fill()});const bx=tx+r+14,bw=A.W-bx-14,R=fold(T.s,bw-20,A.narrow?16:18),bh=R.length*24+20;
 plate({x:bx,y:ty-bh/2,w:bw,h:bh},{fill:ink('card'),edge:ink('rim'),lw:2,rad:16});R.forEach((l,q)=>write(l,bx+10,ty-bh/2+20+q*24,{px:A.narrow?16:18}));
 write(`${st.ti+1} of ${TED.length}`,A.W-20,y0+12,{px:14,al:'right',col:ink('soft'),wt:700});
 ['Right','Not right'].forEach((t,j)=>{const w=(A.W-32)/2,rr={x:12+j*(w+8),y:A.H-96,w,h:84};plate(rr,{fill:ink('pickbg'),edge:ink('pick'),lw:2.5,rad:14});write(t,rr.x+w/2,rr.y+42,{px:22,al:'center'});spots.push({k:'ted',v:j===0,...rr})})}
function draw(){spots=[];X().fillStyle=ink('bg');X().fillRect(0,0,A.W,A.H);const y=top(),s=A.step;if(s<2)kitchen(y);else if(s===2)sorting(y);else if(s===3)matching(y);else if(s===4)tedScene(y);
 else{food('egg','cooked',A.W*.35,(y+A.H)/2,40);food('choc','set',A.W*.68,(y+A.H)/2,40)}A.fx.draw(X())}
/* ---------- pointer ---------- */
function down(p){if(A.step>4||st.busy)return false;const z=spots.slice().reverse().find(z=>z.k!=='pan'&&z.k!=='fridge'&&z.k!=='bin'&&over(p,z))||spots.find(z=>z.k==='bin'&&over(p,z));if(!z)return false;
 if(z.k==='card'&&!st.done[z.key])st.drag={key:z.key,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else if(z.k==='scard')st.drag={i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
 if(d&&d.key){const tgt=spots.find(z=>(z.k==='pan'||z.k==='fridge')&&over(p,z));if(!d.moved||tgt)return change(d.key);return A.redraw()}
 if(d&&d.i!=null){if(!d.moved){st.sel=d.i;return tell(`${SORT[d.i][2]}: now tap a box.`)}const b=spots.find(z=>z.k==='bin'&&over(p,z));return b?sortCard(d.i,b.b):A.redraw()}
 if(pr&&over(p,pr)){if(pr.k==='bin'&&st.sel!=null)sortCard(st.sel,pr.b);if(pr.k==='opt')pickAfter(pr.j);if(pr.k==='ted')judgeTed(pr.v)}}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(s<2)HEATED.filter(k=>!st.done[k]).forEach(k=>add(`${s?'Cool':'Heat'} the ${FOOD[k].name}`,()=>change(k)));
 if(s===2){const i=st.bin.findIndex(b=>b==null);if(i>=0)BINS.forEach((t,b)=>add(`${SORT[i][2]}: ${t.toLowerCase()}`,()=>sortCard(i,b)))}
 if(s===3&&MATCH[st.mi])MATCH[st.mi].o.forEach((o,j)=>add(o[2],()=>pickAfter(j)));if(s===4&&TED[st.ti]){add('Ted is right',()=>judgeTed(true));add('Ted is not right',()=>judgeTed(false))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Heat changes food. Some changes go back when it cools, and some stay.';
 if(tag==='same')m='Heat changes it. A runny egg goes white and firm.';
 if(tag==='fridge')m='The fridge only makes it cold. Cooked food does not turn back into raw food.';
 if(tag==='melt')m='Toast does not melt. It stays brown and crunchy.';
 if(tag==='stuck')m='Melted chocolate goes hard again when it cools. That change goes back.';
 if(tag==='other')m='Heat changes a food, but it does not turn it into a different food.';
 if(tag==='pick')m='Toast and popcorn stay changed. Melted butter goes hard again, so that one goes back.';
 if(tag==='wait')m='Waiting does not undo baking. The cake stays a cake.';
 if(tag==='touch')m='Pans and ovens are hot and can burn. A grown-up does the cooking.';return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;for(const k in st)delete st[k];Object.assign(st,{done:{},cur:null,t:0,busy:false,bin:SORT.map(()=>null),sel:null,mi:0,ti:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
/* Show me: do each move a careful child would, one after another */
function demo(i){STEPS[i].go();const tk=gen,plan=[];if(i<2)HEATED.forEach(k=>plan.push(()=>change(k)));if(i===2)SORT.forEach((S,j)=>plan.push(()=>sortCard(j,S[3])));
 if(i===3)MATCH.forEach(M=>plan.push(()=>pickAfter(M.o.findIndex(o=>o[3]==='ok'))));if(i===4)TED.forEach(T=>plan.push(()=>judgeTed(T.a)));
 let n=0;const gap=i<2?750:260,next=()=>{if(tk!==gen||n>=plan.length)return;plan[n++]();setTimeout(next,gap)};setTimeout(next,200)}
const STEPS=[
{h:'Heat it up',p:'A grown-up has a warm pan. Put each food in and watch it change.',
 predict:{q:'A runny egg goes in the warm pan. What happens?',opts:['It stays runny','It goes white and firm'],ans:1},
 task:'Heat all 4 foods',show:()=>demo(0),go:()=>begin(0)},
{h:'Cool it down',p:'Now put each hot food in the fridge. Does it go back?',
 predict:{q:'The toast goes in the fridge. What comes out?',opts:['Bread again','Cold toast'],ans:1},
 task:'Cool all 4 foods',show:()=>demo(1),go:()=>begin(1)},
{h:'Goes back or stays?',p:'Some changes go back when the food cools. Some stay.',
 predict:{q:'Will melted butter go hard again in the fridge?',opts:['No, it stays runny','Yes, it goes hard again'],ans:1},
 task:'Sort all 7 cards',show:()=>demo(2),go:()=>begin(2)},
{h:'What does heat make?',p:'Look at the food. Pick what you get after heating.',task:'Match 4 foods',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Ted right?',p:'Ted the teddy talks about cooking. Is Ted right?',task:'Check 5 things Ted says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
