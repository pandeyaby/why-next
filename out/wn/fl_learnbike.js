(()=>{const {TONE,FONT,PLACES,MOVES,PLAN,LOOKS,STEERS,ORDER,BO,HEAD,DONE,SAY,QS}=RIDEKIT;
VIS.reg('flaglearnbike',c=>{c.fig.classList.add('young');
let A,btns,chal,qk=-1,spots=[];const st={};
const ink=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx;
const hit=(p,s)=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
function wearHelmet(){if(A.step!==0||st.helmet)return;st.helmet=true;tell('Helmet on! It sits low and level, and the strap is done up.'+(st.place?'':' Now pick a safe place to learn.'))}
function pickPlace(k){if(A.step!==0)return;const P=PLACES.find(p=>p.k===k);st.place=k;st.placeOk=P.ok;
if(!P.ok)return tell(P.why,true);tell(P.why+(st.helmet?'':' Now put the helmet on.'))}
function move(k){if(A.step!==1||st.mi>=PLAN.length)return;const want=PLAN[st.mi];
if(k==='pedal')return tell('No pedals yet. First learn to balance: push with your feet, then glide.',true);
if(k!==want)return tell(want==='push'?'Push with your feet first, to get the bike moving.':'Now lift both feet up and glide. Gliding is how you learn to balance.',true);
st.mi++;st.pos=Math.min(1,st.mi/PLAN.length);st.feet=k==='glide'?'up':'down';
const t=k==='push'?'Push! The bike rolls forward.':'Glide! Both feet are up and the bike stays up. You are balancing!';
tell(st.mi>=PLAN.length?'Push, push, glide, glide. You can balance with both feet up!':t)}
function pickLook(k){if(A.step!==2)return;const L=LOOKS.find(l=>l.k===k);st.look=k;
if(!L.ok)return tell('Looking down at the front wheel makes you wobble. Look ahead, where you are going.',true);
tell('Yes, look ahead. Now pick how to steer.')}
function pickSteer(k){if(A.step!==2)return;if(st.look!=='ahead')return tell('First pick where to look.',true);const S=STEERS.find(s=>s.k===k);st.steer=k;
if(k==='big')return tell('A big turn tips the bike over. Turn the handlebars just a little.',true);
if(k==='none')return tell('Holding stiff lets the bike lean over. A small turn brings it back up.',true);
st.steerOk=true;tell('Yes! Look ahead and turn a little to stay up.')}
function moveCard(i,d){const j=i+d;if(A.step!==3||st.orderOk||j<0||j>=st.order.length)return;const o=st.order;[o[i],o[j]]=[o[j],o[i]];
tell('Moved "'+ORDER.find(q=>q.k===o[j]).t+'" '+(d<0?'up':'down')+'.')}
function checkOrder(){if(A.step!==3||st.orderOk)return;const want=ORDER.map(o=>o.k),o=st.order;
if(o.every((k,i)=>k===want[i])){st.orderOk=true;return tell('Yes! Sit, push, glide, then put the pedals on and pedal.')}
const pi=o.indexOf('pedal'),gi=o.indexOf('glide');
if(pi<gi||pi<o.indexOf('push'))return tell('The pedals come last. Learn to balance first: push, then glide with both feet up.',true);
if(o.indexOf('push')>gi)return tell('Push with your feet before you glide. The push gets the bike moving.',true);
if(o[0]!=='sit')return tell('Start by sitting on the saddle with both feet flat on the ground.',true);
tell('Not yet. Think: what must happen before the bike can glide?',true)}
function squeeze(){if(A.step!==4||st.stopped)return;st.stopped=true;tell('Stopped! The brake slows the bike and stops it before the cone.')}
function judgeBo(v){const B=BO[st.bi];if(A.step!==5||!B)return;if(v===B.a){st.bi++;return tell((B.a?'Right! ':'Yes, Bo is not right. ')+B.why)}
tell('Look again. '+B.why,true)}
function plate(r,o){A.paint.rrect(r.x,r.y,r.w,r.h,o.rad||12);X().fillStyle=o.fill;X().fill();if(o.edge){X().strokeStyle=o.edge;X().lineWidth=o.lw||2;X().stroke()}}
function write(t,x,y,o){o=o||{};X().font=(o.wt||800)+' '+(o.px||16)+FONT;X().fillStyle=o.col||ink('ink');X().textAlign=o.al||'left';X().textBaseline='middle';X().fillText(t,x,y)}
function fold(t,w,px){X().font='800 '+px+FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&X().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function button(r,t,o){o=o||{};plate(r,{fill:o.fill||ink('pickbg'),edge:o.edge||ink('pick'),lw:2.5,rad:12});
const px=o.px||(A.narrow?16:18),R=fold(t,r.w-12,px);R.forEach((l,i)=>write(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function bike(x,gy,s,o){const k=X();o=o||{};const wr=s*.3,wy=gy-wr,bx=x-s*.55,fx=x+s*.55;
[bx,fx].forEach(wx=>{k.strokeStyle=ink('wheel');k.lineWidth=Math.max(3,s*.07);k.beginPath();k.arc(wx,wy,wr,0,7);k.stroke();
});
const sd=[x-s*.22,gy-s*.8],hb=[x+s*.36,gy-s*1.0],bb=[x-s*.02,gy-s*.32],stem=[hb[0]-s*.06,hb[1]+s*.14];
k.strokeStyle=ink('frame');k.lineWidth=Math.max(3,s*.065);k.lineJoin='round';k.lineCap='round';
k.beginPath();k.moveTo(bx,wy);k.lineTo(sd[0],sd[1]+s*.04);k.lineTo(bb[0],bb[1]);k.closePath();k.stroke();
k.beginPath();k.moveTo(bb[0],bb[1]);k.lineTo(stem[0],stem[1]);k.lineTo(fx,wy);k.moveTo(sd[0],sd[1]+s*.04);k.lineTo(stem[0],stem[1]);k.stroke();
k.beginPath();k.moveTo(stem[0],stem[1]);k.lineTo(hb[0],hb[1]);k.moveTo(hb[0]-s*.1,hb[1]+s*.02);k.lineTo(hb[0]+s*.08,hb[1]);k.stroke();
k.fillStyle=ink('ink');A.paint.rrect(sd[0]-s*.15,sd[1]-s*.04,s*.3,s*.07,s*.03);k.fill();
if(o.pedals){k.strokeStyle=ink('ink');k.lineWidth=2.5;k.beginPath();k.arc(bb[0],bb[1],s*.06,0,7);k.stroke();k.beginPath();k.moveTo(bb[0]+s*.02,bb[1]-s*.17);k.lineTo(bb[0]-s*.02,bb[1]+s*.17);k.stroke();
k.lineWidth=3;k.beginPath();k.moveTo(bb[0]-s*.06,bb[1]-s*.17);k.lineTo(bb[0]+s*.1,bb[1]-s*.17);k.moveTo(bb[0]-s*.1,bb[1]+s*.17);k.lineTo(bb[0]+s*.06,bb[1]+s*.17);k.stroke()}
if(o.brake){k.strokeStyle=ink('warn');k.lineWidth=3;k.beginPath();k.moveTo(hb[0]+s*.05,hb[1]+s*.02);k.lineTo(hb[0]+s*.12,hb[1]+s*.12);k.stroke()}
const lean=o.wobble?.25:0,hip=[sd[0],sd[1]-s*.08],sh=[sd[0]+s*.2+lean*s,sd[1]-s*.5],hd=[sh[0]+s*.06,sh[1]-s*.2];
k.strokeStyle=ink('skin');k.lineWidth=s*.075;k.lineCap='round';k.beginPath();
if(o.feet==='up'){k.moveTo(hip[0],hip[1]);k.lineTo(hip[0]+s*.26,hip[1]+s*.1);k.lineTo(hip[0]+s*.34,hip[1]+s*.24);k.moveTo(hip[0],hip[1]);k.lineTo(hip[0]-s*.2,hip[1]+s*.14);k.lineTo(hip[0]-s*.3,hip[1]+s*.26)}
else if(o.pedals){k.moveTo(hip[0],hip[1]);k.lineTo(bb[0]+s*.16,bb[1]-s*.02);k.lineTo(bb[0]+s*.02,bb[1]-s*.17);k.moveTo(hip[0],hip[1]);k.lineTo(bb[0]-s*.14,bb[1]+s*.06);k.lineTo(bb[0]-s*.02,bb[1]+s*.17)}
else{k.moveTo(hip[0],hip[1]);k.lineTo(hip[0]+s*.1,hip[1]+s*.4);k.lineTo(hip[0]+s*.14,gy-s*.02);k.moveTo(hip[0],hip[1]);k.lineTo(hip[0]-s*.06,hip[1]+s*.42);k.lineTo(hip[0]-s*.1,gy-s*.02)}
k.stroke();
k.strokeStyle=ink('shirt');k.lineWidth=s*.17;k.beginPath();k.moveTo(hip[0],hip[1]);k.lineTo(sh[0],sh[1]);k.stroke();
k.lineWidth=s*.07;k.beginPath();k.moveTo(sh[0],sh[1]+s*.04);k.lineTo(hb[0]-s*.04,hb[1]+s*.02);k.stroke();
k.fillStyle=ink('skin');k.beginPath();k.arc(hd[0],hd[1],s*.18,0,7);k.fill();
k.fillStyle=ink('ink');k.beginPath();k.arc(hd[0]+s*.1,hd[1]+(o.look==='down'?s*.07:-s*.01),s*.028,0,7);k.fill();
if(o.helmet){k.fillStyle=ink('helmet');k.beginPath();k.arc(hd[0],hd[1]-s*.03,s*.22,Math.PI,0);k.fill();k.fillRect(hd[0]-s*.26,hd[1]-s*.05,s*.52,s*.05);
k.strokeStyle=ink('helmet');k.lineWidth=2;k.beginPath();k.moveTo(hd[0]-s*.12,hd[1]);k.lineTo(hd[0]-s*.04,hd[1]+s*.16);k.stroke()}
else{k.fillStyle=ink('trunk');k.beginPath();k.arc(hd[0]-s*.02,hd[1]-s*.04,s*.18,Math.PI*1.0,Math.PI*1.95);k.fill()}}
function helmetPic(x,y,s){const k=X();k.fillStyle=ink('helmet');k.beginPath();k.arc(x,y,s,Math.PI,0);k.fill();k.fillRect(x-s*1.15,y-s*.08,s*2.3,s*.16);
k.strokeStyle=ink('helmet');k.lineWidth=2.5;k.beginPath();k.moveTo(x-s*.5,y+s*.08);k.lineTo(x-s*.1,y+s*.8);k.lineTo(x+s*.4,y+s*.08);k.stroke()}
function ground(y0,kind){const gy=A.H-14;X().fillStyle=ink(kind==='road'||kind==='carpark'?'road':'grass');X().fillRect(0,y0,A.W,gy-y0+14);
if(kind==='park'){X().fillStyle=ink('path');X().fillRect(0,gy-26,A.W,26)}return gy}
function cone(x,gy,s){const k=X();k.fillStyle=ink('cone');k.beginPath();k.moveTo(x,gy-s);k.lineTo(x-s*.45,gy);k.lineTo(x+s*.45,gy);k.fill();k.fillStyle=ink('line');k.fillRect(x-s*.22,gy-s*.55,s*.44,s*.12)}
function solved(){const s=A.step;if(s===0)return st.helmet&&st.placeOk;if(s===1)return st.mi>=PLAN.length;if(s===2)return st.steerOk;
if(s===3)return st.orderOk;if(s===4)return st.stopped;if(s===5)return st.bi>=BO.length;return false}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<6&&solved(),bn=ok?DONE[s]:null,t=s===6?'Challenge: learning to ride':bn||HEAD[s],R=fold(t,A.W-36,px),h=R.length*(px+6)+12;
plate({x:8,y:6,w:A.W-16,h},{fill:bn?ink('goodbg'):ink('card'),edge:bn?ink('good'):ink('rim'),lw:bn?3:1.5});R.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<6)fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,{px:px-2,col:st.oops?ink('warn'):ink('good'),wt:700});y+=px+3});return y+2}
function readyScene(y0){const gy=ground(y0,'park'),bs=Math.min(120,A.W*.32);bike(A.W*.3,gy-100,bs,{helmet:st.helmet,feet:'down'});
const hr={x:A.W*.62,y:y0+16,w:A.W*.32,h:Math.max(80,gy-y0-120)};plate(hr,{fill:st.helmet?ink('goodbg'):ink('card'),edge:st.helmet?ink('good'):ink('helmet'),lw:2.5,rad:14});
if(st.drag&&st.drag.k==='helmet')helmetPic(st.drag.x,st.drag.y,26);else helmetPic(hr.x+hr.w/2,hr.y+hr.h*.42,Math.min(28,hr.w*.25));
write(st.helmet?'On! ✓':'Helmet',hr.x+hr.w/2,hr.y+hr.h-16,{px:15,al:'center'});spots.push({k:'helmet',...hr});st.rider={x:0,y:y0,w:A.W*.55,h:gy-y0};
const n=3,gp=8,bw=(A.W-24-gp*(n-1))/n,by=gy-92;PLACES.forEach((P,i)=>{const r={x:12+i*(bw+gp),y:by,w:bw,h:74};const chosen=st.place===P.k;
button(r,P.t,{fill:chosen?(P.ok?ink('goodbg'):ink('card')):ink('pickbg'),edge:chosen?(P.ok?ink('good'):ink('warn')):ink('pick')});spots.push({k:'place',v:P.k,...r})})}
function glideScene(y0){const gy=ground(y0,'park'),bs=Math.min(110,A.W*.3),x0=A.W*.3,x1=A.W*.74;cone(A.W-26,gy-26,30);
const x=x0+(x1-x0)*st.pos;bike(x,gy-90,bs,{helmet:true,feet:st.feet,pedals:false});
for(let i=0;i<PLAN.length;i++){const cx=A.W/2+(i-1.5)*34;plate({x:cx-14,y:y0+4,w:28,h:24},{fill:i<st.mi?ink('goodbg'):ink('card'),edge:ink('rim'),lw:1.5,rad:6});write(i<st.mi?'✓':String(i+1),cx,y0+16,{px:14,al:'center'})}
const n=3,gp=8,bw=(A.W-24-gp*(n-1))/n;MOVES.forEach((M,i)=>{const r={x:12+i*(bw+gp),y:gy-84,w:bw,h:66};button(r,M.t);spots.push({k:'move',v:M.k,...r})})}
function lookScene(y0){const gy=ground(y0,'park'),bs=Math.min(120,A.W*.32);bike(A.W*.5,gy-90,bs,{helmet:true,feet:'up',look:st.look==='down'?'down':null,wobble:st.look==='down'});
const w=(A.W-36)/2;LOOKS.forEach((L,i)=>{const r={x:12+i*(w+12),y:y0+6,w,h:52};button(r,L.t,{edge:st.look===L.k?(L.ok?ink('good'):ink('warn')):ink('pick')});spots.push({k:'look',v:L.k,...r})});
const n=3,gp=8,bw=(A.W-24-gp*(n-1))/n;STEERS.forEach((S,i)=>{const r={x:12+i*(bw+gp),y:gy-84,w:bw,h:66};button(r,S.t,{edge:st.steer===S.k?(S.ok?ink('good'):ink('warn')):ink('pick')});spots.push({k:'steer',v:S.k,...r})})}
function orderScene(y0){const ch=Math.min(62,(A.H-y0-80)/4),gp=8;st.rows=[];
st.order.forEach((k,i)=>{const O=ORDER.find(o=>o.k===k),r={x:46,y:y0+i*(ch+gp),w:A.W-58,h:ch};const lift=st.drag&&st.drag.k==='card'&&st.drag.i===i;
plate({x:8,y:r.y,w:32,h:ch},{fill:ink('card'),edge:ink('rim'),lw:1.5,rad:8});write(String(i+1),24,r.y+ch/2,{px:17,al:'center',col:ink('soft')});
plate(r,{fill:st.orderOk?ink('goodbg'):lift?ink('pickbg'):ink('card'),edge:st.orderOk?ink('good'):ink('pick'),lw:2.5,rad:12});
write(O.t,r.x+14,r.y+ch/2,{px:A.narrow?16:18});write('≡',r.x+r.w-18,r.y+ch/2,{px:20,al:'center',col:ink('soft')});spots.push({k:'card',i,...r});st.rows.push(r)});
const y=y0+4*(ch+gp)+4;if(!st.orderOk){const r={x:A.W*.25,y,w:A.W*.5,h:48};button(r,'Check the order',{fill:ink('goodbg'),edge:ink('good')});spots.push({k:'check',...r})}}
function brakeScene(y0){const gy=ground(y0,'park'),bs=Math.min(110,A.W*.3);cone(A.W*.84,gy-26,36);
const x=st.stopped?A.W*.84-bs*.95:A.W*.3;bike(x,gy-90,bs,{helmet:true,pedals:true,brake:true});
const lr={x:A.W*.08,y:y0+8,w:A.W*.36,h:58};plate(lr,{fill:st.stopped?ink('goodbg'):ink('card'),edge:ink('warn'),lw:2.5,rad:12});
write(st.stopped?'Brake on ✓':'Brake lever',lr.x+lr.w/2,lr.y+29,{px:16,al:'center'});spots.push({k:'lever',...lr});
if(!st.stopped){const r={x:A.W*.25,y:gy-80,w:A.W*.5,h:50};button(r,'Squeeze the brake');spots.push({k:'squeeze',...r})}}
function boScene(y0){const B=BO[st.bi];if(!B){write('5 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}const k=X(),px=A.W*.12,py=y0+64,r=Math.min(30,A.W*.075);
k.fillStyle=ink('shirt');k.beginPath();k.arc(px,py+r*1.3,r*.9,Math.PI,0);k.fill();k.fillStyle=ink('skin');k.beginPath();k.arc(px,py,r,0,7);k.fill();
k.fillStyle=ink('ink');[-.35,.35].forEach(q=>{k.beginPath();k.arc(px+q*r,py-r*.1,r*.09,0,7);k.fill()});k.strokeStyle=ink('warn');k.lineWidth=2;k.beginPath();k.arc(px,py+r*.2,r*.4,.2,Math.PI-.2);k.stroke();
const bx=px+r+14,bw=A.W-bx-14,R=fold('"'+B.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;plate({x:bx,y:py-bh/2,w:bw,h:bh},{fill:ink('card'),edge:ink('rim'),lw:2,rad:16});
R.forEach((l,q)=>write(l,bx+10,py-bh/2+20+q*23,{px:A.narrow?16:18}));write((st.bi+1)+' of '+BO.length,A.W-16,y0+12,{px:13,al:'right',col:ink('soft'),wt:700});
['Right','Not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-104,w,h:62};button(rr,t,{px:20});spots.push({k:'bo',v:j===0,...rr})})}
function draw(){spots=[];X().fillStyle=ink('bg');X().fillRect(0,0,A.W,A.H);const y=top(),s=A.step;
if(s===0)readyScene(y);else if(s===1)glideScene(y);else if(s===2)lookScene(y);else if(s===3)orderScene(y);else if(s===4)brakeScene(y);else if(s===5)boScene(y);
else{const gy=ground(y,'park');bike(A.W*.5,gy-26,Math.min(130,A.W*.34),{helmet:true,feet:'up'})}A.fx.draw(X())}
function down(p){if(A.step>5)return false;const z=spots.slice().reverse().find(z=>hit(p,z));if(!z)return false;
if((z.k==='helmet'&&!st.helmet)||z.k==='card'||z.k==='lever'||(z.k==='move'&&A.step===1))st.drag={...z,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move_(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d){if(d.k==='helmet'){if(!d.moved||hit(p,st.rider))return wearHelmet();return A.redraw()}
if(d.k==='move'){if(d.moved&&p.x<d.x0+25)return A.redraw();return move(d.v)}
if(d.k==='lever'){if(d.moved&&Math.hypot(p.x-d.x0,p.y-d.y0)<25)return A.redraw();return squeeze()}
if(d.k==='card'){if(!d.moved)return A.redraw();const j=st.rows.findIndex(r=>p.y>=r.y-4&&p.y<=r.y+r.h+4);if(j>=0&&j!==d.i){const o=st.order,v=o.splice(d.i,1)[0];o.splice(j,0,v);tell('Moved a step.')}return A.redraw()}}
if(pr&&hit(p,pr)){if(pr.k==='place')pickPlace(pr.v);if(pr.k==='look')pickLook(pr.v);if(pr.k==='steer')pickSteer(pr.v);if(pr.k==='check')checkOrder();
if(pr.k==='squeeze')squeeze();if(pr.k==='bo')judgeBo(pr.v)}}
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0){if(!st.helmet)add('Put the helmet on',wearHelmet);PLACES.forEach(P=>add(P.t,()=>pickPlace(P.k)))}
if(s===1&&st.mi<PLAN.length)MOVES.forEach(M=>add(M.t,()=>move(M.k)));
if(s===2&&!st.steerOk){LOOKS.forEach(L=>add(L.t,()=>pickLook(L.k)));STEERS.forEach(S=>add(S.t,()=>pickSteer(S.k)))}
if(s===3&&!st.orderOk){st.order.forEach((k,i)=>{const t=ORDER.find(o=>o.k===k).t;if(i>0)add('Move up: '+t,()=>moveCard(i,-1))});add('Check the order',checkOrder)}
if(s===4&&!st.stopped)add('Squeeze the brake',squeeze);
if(s===5&&BO[st.bi]){add('Bo is right',()=>judgeBo(true));add('Bo is not right',()=>judgeBo(false))}
add('Start again',()=>STEPS[s].go(A))}
function slip(tag){const M={pedals:'Balance comes first. Push and glide with no pedals, then add the pedals.',down:'Look ahead, not down at the wheel or your feet.',
place:'Cars drive on roads and move in car parks. Learn in the park, away from cars, with a grown-up.',road:'Learn to ride away from roads. Riding on the road comes later, when you can ride well.',
helmet:'Keep the helmet on for every ride.',brake:'Use the brake to stop. Dragging your feet while moving can make you fall.',steer:'Turn the handlebars just a little to stay up. A big turn tips you over, and holding stiff lets you lean over.'};
let m='Balance first: push, glide, then pedal.';if(tag==='down')m='Look ahead, where you are going.';else if(tag==='place')m='Learn in the park, away from cars.';else if(M[tag])m=M[tag];return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{helmet:false,place:null,placeOk:false,mi:0,pos:0,feet:'down',look:null,steer:null,steerOk:false,
order:['pedal','glide','sit','push'],orderOk:false,stopped:false,bi:0,drag:null,press:null,msg:null,oops:false,check:()=>{}})}
function begin(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)plan.push(wearHelmet,()=>pickPlace('park'));
if(i===1)PLAN.forEach(k=>plan.push(()=>move(k)));
if(i===2)plan.push(()=>pickLook('ahead'),()=>pickSteer('small'));
if(i===3)plan.push(()=>{st.order=ORDER.map(o=>o.k);checkOrder()});
if(i===4)plan.push(squeeze);
if(i===5)BO.forEach(B=>plan.push(()=>judgeBo(B.a)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,450)};setTimeout(next,200)}
const STEPS=[
{h:'Get ready: helmet on, safe place',p:'Put the helmet on. Then pick a safe place to learn.',
predict:{q:'Where is a safe place to learn to ride?',opts:['In the car park','In the park'],ans:1},
task:'Helmet on and a safe place picked',show:()=>demo(0),go:()=>begin(0)},
{h:'Push, then glide',p:'Push with your feet. Then lift both feet and glide.',
predict:{q:'How do you learn to balance first?',opts:['Pedal as fast as you can','Push, then glide with both feet up'],ans:1},
task:'Push, push, glide, glide',show:()=>demo(1),go:()=>begin(1)},
{h:'Look ahead and steer a little',p:'Pick where to look. Then pick how to steer.',
predict:{q:'Where should you look while you ride?',opts:['Down at the front wheel','Ahead, where you are going'],ans:1},
task:'Look ahead and steer a little',show:()=>demo(2),go:()=>begin(2)},
{h:'Balance first, then pedals',p:'Put the four steps in order. Then check.',task:'Put 4 steps in order',show:()=>demo(3),go:()=>begin(3)},
{h:'Stop with the brake',p:'Stop before the cone.',task:'Stop before the cone',show:()=>demo(4),go:()=>begin(4)},
{h:'Is Bo right?',p:'Bo the puppet says something. Is Bo right?',task:'Check 5 things Bo says',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==6;btns.hidden=Z.step===6;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move:move_,up});controls()}}).start()})})();
