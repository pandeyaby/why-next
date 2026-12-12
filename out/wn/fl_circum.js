/* Flagship – Circles: circumference and area (Mathematics, Geometry, ages 12-14).
   Five scenes: roll wheels 2, 3 and 4 cm across one full turn and see the rim unroll to just over 3 diameters
   (C ÷ d ≈ 3.14 every time); drag a radius to hit two target circumferences (a radius-for-diameter slip is named);
   cut a circle into 4 to 32 slices laid top to tail and pick the base of the near-rectangle (πr, height r, so πr²);
   drag the radius from 1 to 6 and watch C double while A grows 4 times; tap the outside edges of a rectangle with a
   semicircle end for its perimeter, then pick its area. Every drag or tap has a button twin. Data: circum_art.js. */
(()=>{const {PAL,FACE,PI,r1,r2,WHEELS,TARGETS,SLICES,RADII,SHAPE,BASES,HEAD,TELL,WON,QS,slipFor}=CIRCKIT;
VIS.reg('flagcircum',c=>{
let A,keys,qbox,qi=-1,gen=0,drag=null,hot=[],geo={};const st={};
const SC=['roll','radius','slice','scale','shape','chal'];
const pc=k=>PAL[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* say a line on the banner, in the live region and on the canvas label, then test the task */
function announce(t,wrong){st.line=t;st.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad();A.redraw();st.test()}
/* scene 1: roll a wheel one full turn */
function pickWheel(d){st.d=d;st.t=0;announce(`Wheel ${d} cm across. Roll it one full turn.`)}
function rolled(){const d=st.d;if(st.rolled[d])return;st.rolled[d]=1;const C=PI*d;
 announce(`One turn of the ${d} cm wheel: ${r2(C)} cm. That is ${r2(C/d)} diameters. C ÷ d ≈ 3.14 again.`)}
function rollTurn(ms){if(!st.d)return announce('Pick a wheel first.',true);st.t=0;A.tween(st,{t:1},ms||900,'io',rolled)}
/* scene 2: set the radius to hit a target circumference */
function checkR(r){const T=TARGETS[st.ti];if(!T)return;st.r=r;const C=PI*2*r;let m;
 if(r===T.r){st.ti++;return announce(`Yes: r = ${r} cm, so d = ${2*r} cm and C = π × ${2*r} ≈ ${r1(C)} cm.`+(st.ti<TARGETS.length?' Now the next target.':''))}
 if(Math.abs(PI*r-T.c)<0.2)m=`You used C = π × r. The formula needs the diameter: r = ${r} makes d = ${2*r}, so C ≈ ${r1(C)} cm. Halve your radius.`;
 else if(C<T.c)m=`Too small: r = ${r} makes d = ${2*r}, and C = π × ${2*r} ≈ ${r1(C)} cm. Make the radius bigger.`;
 else m=`Too big: r = ${r} makes d = ${2*r}, and C = π × ${2*r} ≈ ${r1(C)} cm. Make the radius smaller.`;
 announce(m,true)}
function nudge(k){st.r=clamp(st.r+k,1,10);st.line=`r = ${st.r} cm, d = ${2*st.r} cm. Let go or press Check.`;st.wrong=false;c.say(st.line);pad();A.redraw()}
/* scene 3: slices laid top to tail */
function setN(n){st.n=n;st.seenN[n]=1;announce(n<16?`${n} slices: the row is bumpy, but it is already close to a shape you know.`:`${n} slices: the row is close to a rectangle. Its height is one radius.`)}
function pickBase(tag){let m;if(st.base)return;
 if(!st.n||st.n<16)return announce('Cut at least 16 slices first, so the row is close to a rectangle.',true);
 if(tag==='ok'){st.base=1;return announce('Yes: half the crust runs along the bottom, so the base is half of 2πr, which is πr. Height r. Area = πr × r = πr².')}
 if(tag==='full')m='Only half the crust is along the bottom. The other half is along the top. So the base is half of 2πr: πr.';
 else m='r is the height, from the tip of a slice to its crust. The base is made of crust: half the circumference, πr.';
 announce(m,true)}
/* scene 4: change the radius and compare C and A */
function setR(r){st.sr=r;st.seenR[r]=1;announce(`r = ${r} cm: C = 2π × ${r} ≈ ${r1(2*PI*r)} cm, A = π × ${r}² ≈ ${r1(PI*r*r)} cm².`)}
/* scene 5: the outside edges, then the area */
function tapEdge(k){if(st.perim)return;let m;
 if(k==='join'){m='The dashed line is inside the shape, where the semicircle meets the rectangle. It is not on the outside, so it is not in the perimeter.';return announce(m,true)}
 st.on[k]=!st.on[k];const n=['top','bottom','left','arc'].filter(e=>st.on[e]).length;
 if(n===4){st.perim=1;return announce('Yes: 10 + 10 + 6 + ½ × π × 6 ≈ 35.4 cm. Now pick the area.')}
 announce(k==='arc'?`Curved edge: half of π × 6 ≈ 9.4 cm. ${4-n} more to find.`:`${n} of 4 outside edges found.`)}
function pickArea(tag){if(!st.perim)return announce('Find the perimeter first: tap the outside edges.',true);if(st.area)return;let m;
 if(tag==='ok'){st.area=1;return announce('Yes: rectangle 10 × 6 = 60, half circle ½ × π × 3² ≈ 14.1, total 74.1 cm².')}
 if(tag==='whole')m='That adds a whole circle (28.3). The end is a semicircle: ½ × π × 3² ≈ 14.1 cm².';
 else m='That squared the diameter, 6. The radius is 3: ½ × π × 3² ≈ 14.1, so 60 + 14.1 = 74.1 cm².';
 announce(m,true)}
/* drawing */
function rr(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}
function word(t,x,y,px,cl,al,wt){const k=K();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=cl||pc('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=K();k.font=`700 ${px}${FACE}`;const o=[];t.split(' ').forEach(s=>{const n=o.length;if(n&&k.measureText(o[n-1]+' '+s).width<=w)o[n-1]+=' '+s;else o.push(s)});return o}
function head(t,won){const px=A.narrow?15:17,ls=lines(t,A.W-40,px),h=ls.length*(px+6)+14;rr({x:8,y:6,w:A.W-16,h},won?pc('goodbg'):pc('tile'),won?pc('good'):pc('edge'),won?3:1.5);
 ls.forEach((l,i)=>word(l,20,14+i*(px+6)+px/2,px,null,'left',800));let y=h+10;if(st.line&&!won){const m=lines(st.line,A.W-36,px-1).slice(0,3);m.forEach((l,i)=>word(l,18,y+i*(px+2)+px/2,px-1,st.wrong?pc('bad'):pc('good'),'left',700));y+=m.length*(px+2)+6}return y}
function chips(vals,label,on,top,key){const n=vals.length,gap=6,w=(A.W-16-gap*(n-1))/n;vals.forEach((v,i)=>{const r={x:8+i*(w+gap),y:top,w,h:44},sel=on===v;
 rr(r,sel?pc('aim'):pc('tile'),sel?pc('aim'):pc('edge'),sel?3:1.5,10);word(label(v),r.x+w/2,r.y+22,A.narrow?14:16,sel?pc('bg'):null,'center',800);hot.push({...r,[key]:v})})}
function circ(x,y,R,stroke,w,fill){const k=K();k.beginPath();k.arc(x,y,R,0,2*PI);if(fill){k.fillStyle=fill;k.fill()}k.strokeStyle=stroke;k.lineWidth=w||2;k.stroke()}
function seg(x0,y0,x1,y1,cl,w,dash){const k=K();k.save();k.setLineDash(dash||[]);k.strokeStyle=cl;k.lineWidth=w||2;k.beginPath();k.moveTo(x0,y0);k.lineTo(x1,y1);k.stroke();k.restore()}
/* a filled sector with its tip at (x,y), pointing along angle a, opening angle w */
function sector(x,y,R,a,w,cl){const k=K();k.beginPath();k.moveTo(x,y);k.arc(x,y,R,a-w/2,a+w/2);k.closePath();k.fillStyle=cl;k.fill();k.strokeStyle=pc('bg');k.lineWidth=1;k.stroke()}
const PAINT={
 roll(y){chips(WHEELS,v=>`d = ${v} cm`+(st.rolled[v]?' ✓':''),st.d,y,'wheel');const ty=A.H-50,s=(A.W-30)/14.8,x0=20;geo={s,x0,ty};
  seg(x0,ty,A.W-12,ty,pc('ink'),2);for(let u=0;u<=13;u++){seg(x0+u*s,ty,x0+u*s,ty+6,pc('soft'),1.5);if(u%2===0)word(String(u),x0+u*s,ty+38,12,pc('soft'),'center',600)}
  let ly=y+60;WHEELS.filter(d=>st.rolled[d]).forEach(d=>{word(`d = ${d}: C ≈ ${r2(PI*d)} cm, C ÷ d ≈ 3.14`,14,ly,A.narrow?13:15,pc('good'),'left',700);ly+=20});
  if(!st.d)return;const d=st.d,R=d/2*s,cx=x0+st.t*PI*d*s,cy=ty-R,th=st.t*2*PI;
  seg(x0,ty,cx,ty,pc('rim'),5);circ(cx,cy,R,pc('ghost'),3);const k=K();k.beginPath();k.arc(cx,cy,R,PI/2+th,PI/2+2*PI);k.strokeStyle=pc('rim');k.lineWidth=5;k.stroke();
  seg(cx-R*Math.cos(th),cy-R*Math.sin(th),cx+R*Math.cos(th),cy+R*Math.sin(th),pc('slice'),2.5);
  if(st.rolled[d]&&st.t>=1){for(let i=0;i<4;i++){const a=x0+i*d*s,b=Math.min(x0+(i+1)*d*s,x0+PI*d*s);seg(a,ty+12,b-2,ty+12,i<3?pc('slice'):pc('aim'),6);if(i<3)word('d',(a+b)/2,ty+21,11,pc('slice'),'center',800)}}
  hot.push({x:cx-R-10,y:cy-R-10,w:2*R+20,h:2*R+20,grab:1})},
 radius(y){const T=TARGETS[Math.min(st.ti,TARGETS.length-1)],done=st.ti>=TARGETS.length;word(done?'Both targets hit.':`Target ${st.ti+1} of 2: C = ${T.c} cm (π ≈ 3.14)`,A.W/2,y+12,A.narrow?15:17,pc('aim'),'center',800);
  const top=y+30,h=A.H-12-top,s=Math.min((A.W-24)/21,h/21),cx=A.W/2,cy=top+h/2,R=st.r*s;geo={s,cx,cy};
  circ(cx,cy,R,pc('rim'),4);seg(cx-R,cy,cx,cy,pc('soft'),2,[6,5]);seg(cx,cy,cx+R,cy,pc('slice'),3.5);circ(cx+R,cy,11,pc('slice'),3,pc('tile'));
  word(`r = ${st.r}`,cx+R/2,cy-14,14,pc('slice'),'center',800);word(`d = ${2*st.r}`,cx-R/2,cy+16,14,pc('soft'),'center',800);hot.push({x:0,y:top,w:A.W,h,grab:1})},
 slice(y){chips(SLICES,v=>`${v} slices`,st.n,y,'n');const top=y+54,bot=A.H-64,n=st.n||4,wA=2*PI/n,narrow=A.narrow;
  const R=narrow?Math.min((A.W-50)/3.6,(bot-top-20)/3.5):Math.min((A.W-60)/5.8,(bot-top-10)/2.2);
  const cx=narrow?A.W/2:20+R,cy=top+R+4;for(let i=0;i<n;i++)sector(cx,cy,R,i*wA,wA,i%2?pc('slice2'):pc('slice'));
  const ch=2*R*Math.sin(wA/2),bx=narrow?Math.max(34,(A.W-(n/2+.5)*ch)/2+10):cx+R+30,by=narrow?cy+R+20:cy-R/2;
  for(let i=0;i<n;i++){const up=i%2===0,x=bx+ch/2+i*ch/2;up?sector(x,by,R,PI/2,wA,i%4?pc('slice2'):pc('slice')):sector(x,by+R*Math.cos(wA/2),R,-PI/2,wA,i%4===1?pc('slice'):pc('slice2'))}
  const ex=bx+(n/2+.5)*ch;seg(bx,by+R+8,ex,by+R+8,pc('ink'),2);word(st.base?'πr (half of 2πr)':'base = ?',(bx+ex)/2,by+R+20,13,st.base?pc('good'):pc('ink'),'center',800);
  seg(bx-8,by,bx-8,by+R,pc('ink'),2);word('r',bx-18,by+R/2,14,pc('ink'),'center',800);
  if(st.n>=16)chips(BASES.map(b=>b[1]),t=>'Base = '+BASES.find(b=>b[1]===t)[0],st.base?'ok':null,A.H-56,'base')},
 scale(y){const top=y+6,h=A.H-12-top,narrow=A.narrow,cw=narrow?A.W:A.W*.5,ch=narrow?h*.55:h,s=Math.min((cw-30)/13,(ch-10)/13),cx=cw/2,cy=top+ch/2,r=st.sr||1;geo={s,cx,cy};
  circ(cx,cy,r*s,pc('rim'),4,A.col.dark?'rgba(147,197,253,.18)':'rgba(29,78,216,.12)');seg(cx,cy,cx+r*s,cy,pc('slice'),3.5);circ(cx+r*s,cy,10,pc('slice'),3,pc('tile'));word(`r = ${r}`,cx+r*s/2,cy-14,14,pc('slice'),'center',800);
  const bx=narrow?16:A.W*.5+10,bw=(narrow?A.W:A.W*.5)-40,by=narrow?top+ch+10:top+30,C=2*PI*r,Ar=PI*r*r;
  [['C',C,2*PI*6,'cm'],['A',Ar,PI*36,'cm²']].forEach(([n,v,mx,u],i)=>{const yy=by+i*52;rr({x:bx,y:yy+12,w:bw,h:18},pc('tile'),pc('edge'),1,6);rr({x:bx,y:yy+12,w:Math.max(8,bw*v/mx),h:18},n==='C'?pc('rim'):pc('slice'),n==='C'?pc('rim'):pc('slice'),1,6);word(`${n} ≈ ${r1(v)} ${u}`,bx,yy+2,14,null,'left',800)});
  const seen=RADII.filter(v=>st.seenR[v]).map(v=>`r ${v}: C ${r1(2*PI*v)}, A ${r1(PI*v*v)}`);seen.slice(narrow?-2:-3).forEach((t,i)=>word(t,bx,by+106+i*18,12,pc('soft'),'left',700));hot.push({x:0,y:top,w:cw,h:ch,grab:1})},
 shape(y){const top=y+6,bot=st.perim?A.H-64:A.H-16,s=Math.min((A.W-50)/13.4,(bot-top-30)/6.6),x0=20,y0=top+14,L=SHAPE.L*s,H=SHAPE.H*s,R=H/2,jx=x0+L,cy=y0+R;geo={s,x0,y0,L,H,R,jx,cy};
  const k=K();k.beginPath();k.moveTo(x0,y0);k.lineTo(jx,y0);k.arc(jx,cy,R,-PI/2,PI/2);k.lineTo(x0,y0+H);k.closePath();k.fillStyle=A.col.dark?'rgba(253,186,116,.12)':'rgba(194,65,12,.08)';k.fill();
  const on=e=>st.on[e]?pc('good'):pc('ink'),wd=e=>st.on[e]?6:3;seg(x0,y0,jx,y0,on('top'),wd('top'));seg(x0,y0+H,jx,y0+H,on('bottom'),wd('bottom'));seg(x0,y0,x0,y0+H,on('left'),wd('left'));
  k.beginPath();k.arc(jx,cy,R,-PI/2,PI/2);k.strokeStyle=on('arc');k.lineWidth=wd('arc');k.stroke();seg(jx,y0,jx,y0+H,pc('soft'),2,[7,6]);
  word('10 cm',x0+L/2,y0-10,13,null,'center',800);word('6 cm',x0+14,cy,13,null,'left',800);word('6 cm',jx-8,cy,13,pc('soft'),'right',800);
  if(st.perim)chips(SHAPE.areas.map(a=>a[1]),t=>SHAPE.areas.find(a=>a[1]===t)[0],st.area?'ok':null,A.H-56,'area');hot.push({x:0,y:top,w:A.W,h:bot-top,edge:1})}};
const DONE={roll:()=>WHEELS.every(d=>st.rolled[d]),radius:()=>st.ti>=TARGETS.length,slice:()=>!!st.base,scale:()=>!!(st.seenR[2]&&st.seenR[4]),shape:()=>!!st.area};
function draw(){const s=SC[A.step];hot=[];K().fillStyle=pc('bg');K().fillRect(0,0,A.W,A.H);
 if(s==='chal'){const y=head('Challenge: C = πd = 2πr, A = πr²',1),R=Math.min(A.W/4,(A.H-y)/2-14),cx=A.W/2,cy=y+(A.H-y)/2;circ(cx,cy,R,pc('rim'),4);seg(cx,cy,cx+R,cy,pc('slice'),3);seg(cx-R,cy+0,cx,cy,pc('soft'),2,[6,5]);word('r',cx+R/2,cy-12,14,pc('slice'));return}
 const won=DONE[s]();PAINT[s](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: chips are taps; wheels, radius handles and edges are dragged or tapped */
function edgeAt(p){const g=geo,d=(x0,y0,x1,y1)=>{const t=clamp(((p.x-x0)*(x1-x0)+(p.y-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2||1),0,1);return Math.hypot(p.x-x0-t*(x1-x0),p.y-y0-t*(y1-y0))};
 const c0=[['join',p.x<g.jx+6?d(g.jx,g.y0+8,g.jx,g.y0+g.H-8):99],['top',d(g.x0,g.y0,g.jx,g.y0)],['bottom',d(g.x0,g.y0+g.H,g.jx,g.y0+g.H)],['left',d(g.x0,g.y0,g.x0,g.y0+g.H)],['arc',p.x>g.jx+4?Math.abs(Math.hypot(p.x-g.jx,p.y-g.cy)-g.R):99]];
 c0.sort((a,b)=>a[1]-b[1]);return c0[0][1]<18?c0[0][0]:null}
function press(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;const s=SC[A.step];
 if(z.wheel!=null){pickWheel(z.wheel);return false}if(z.n!=null){setN(z.n);return false}if(z.base!=null){pickBase(z.base);return false}if(z.area!=null){pickArea(z.area);return false}
 if(s==='roll'&&z.grab&&!st.rolled[st.d]){drag={x:p.x,t:st.t};return true}
 if(s==='radius'&&st.ti<TARGETS.length){drag={r:1};slide(p);return true}
 if(s==='scale'){drag={s:1};slide(p);return true}
 if(s==='shape'&&z.edge){const e=edgeAt(p);if(e)tapEdge(e);return false}return false}
function slide(p){if(!drag)return;const s=SC[A.step],g=geo;
 if(drag.t!=null){st.t=clamp(drag.t+(p.x-drag.x)/(PI*st.d*g.s),0,1);A.redraw();if(st.t>=1){drag=null;rolled()}return}
 if(drag.r){const r=clamp(Math.round(Math.hypot(p.x-g.cx,p.y-g.cy)/g.s),1,10);if(r!==st.r){st.r=r;A.redraw()}return}
 if(drag.s){const r=clamp(Math.round(Math.hypot(p.x-g.cx,p.y-g.cy)/g.s),1,6);if(r!==st.sr)setR(r)}}
function release(){if(!drag)return;const d=drag;drag=null;if(d.r)checkR(st.r);else A.redraw()}
/* buttons that do everything the canvas does */
function pad(){if(!keys)return;keys.innerHTML='';const s=SC[A.step],b=(t,fn)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=fn};
 if(s==='roll'){WHEELS.forEach(d=>b(`Wheel d = ${d} cm`,()=>pickWheel(d)));if(st.d&&!st.rolled[st.d])b('Roll one full turn',()=>rollTurn())}
 if(s==='radius'&&st.ti<TARGETS.length){b('Radius − 1',()=>nudge(-1));b('Radius + 1',()=>nudge(1));b(`Check r = ${st.r} cm`,()=>checkR(st.r))}
 if(s==='slice'){SLICES.forEach(n=>b(`${n} slices`,()=>setN(n)));if(st.n>=16&&!st.base)BASES.forEach(([t,tag])=>b(`Base = ${t}`,()=>pickBase(tag)))}
 if(s==='scale')RADII.forEach(r=>b(`r = ${r} cm`,()=>setR(r)));
 if(s==='shape'){if(!st.perim)SHAPE.edges.forEach(([k,t])=>b(`${st.on[k]?'Untick':'Tick'}: ${t}`,()=>tapEdge(k)));else if(!st.area)SHAPE.areas.forEach(([t,tag])=>b(`Area ${t}`,()=>pickArea(tag)))}}
/* challenge */
function next(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=next;c.say(t)}
/* steps */
function wipe(){gen++;drag=null;for(const k in st)delete st[k];Object.assign(st,{d:null,t:0,rolled:{},ti:0,r:2,n:null,seenN:{},base:0,sr:1,seenR:{},on:{},perim:0,area:0,line:null,wrong:false,test:()=>{}})}
function open(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SC[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pad();A.redraw()}
function auto(i,list,ms){STEPS[i].go();const g=gen;list.forEach((fn,n)=>setTimeout(()=>{if(g===gen)fn()},(n+1)*ms))}
const STEPS=[
{h:'Roll a wheel',p:'The circumference is the distance all the way round a circle. Roll a wheel one full turn and the track shows it. Compare it with the diameter, the distance across.',
 predict:{q:'A wheel is 10 cm across. How far does it roll in one full turn?',opts:['20 cm: twice across','A bit more than 30 cm'],ans:1},
 task:'Roll all three wheels one full turn',show:()=>auto(0,[()=>pickWheel(2),()=>rollTurn(250),()=>pickWheel(3),()=>rollTurn(250),()=>pickWheel(4),()=>rollTurn(250)],330),go:()=>open(0)},
{h:'Radius or diameter?',p:'C = π × d. The radius r is half the diameter, so d = 2r and C = 2πr too. Use π ≈ 3.14.',
 predict:{q:'A circle has radius 5 cm. Which gives its circumference?',opts:['π × 5','π × 10'],ans:1},
 task:'Hit both target circumferences',show:()=>auto(1,[()=>{st.r=10;checkR(10)},()=>{st.r=5;checkR(5)},()=>{st.r=3;checkR(3)}],600),go:()=>open(1)},
{h:'Slices make a rectangle',p:'Cut a circle into equal slices like a pizza and lay them top to tail. The more slices, the closer the row is to a rectangle.',
 predict:{q:'With many thin slices laid top to tail, the shape is close to a…',opts:['Triangle','Rectangle'],ans:1},
 task:'Cut 32 slices, then choose the length of the base',show:()=>auto(2,[()=>setN(8),()=>setN(32),()=>pickBase('full'),()=>pickBase('ok')],550),go:()=>open(2)},
{h:'Double the radius',p:'Circumference is a length. Area is the space inside, in square units. They grow in different ways.',
 predict:{q:'You double the radius. What happens to the area?',opts:['It doubles','It is 4 times as big'],ans:1},
 task:'Set r = 2 cm, then r = 4 cm',show:()=>auto(3,[()=>setR(2),()=>setR(4)],600),go:()=>open(3)},
{h:'A shape with a round end',p:'The perimeter is the distance round the outside. The semicircle adds half of π × d, and the line where the parts join is inside, so it does not count.',
 task:'Find the perimeter, then pick the area',show:()=>auto(4,[()=>tapEdge('join'),()=>tapEdge('top'),()=>tapEdge('bottom'),()=>tapEdge('left'),()=>tapEdge('arc'),()=>pickArea('whole'),()=>pickArea('ok')],420),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.45,draw:()=>draw(),onStep:Z=>{qbox.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Circle lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:release});pad()}}).start()})})();
