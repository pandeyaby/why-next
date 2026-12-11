/* Flagship – Quadratic functions and parabolas (Mathematics, Algebra, ages 14-16).
   Five graph scenes: work out y = x² − 2x − 3 from a table and tap each point onto the grid; change a in y = ax² + 1 to
   see direction and width; drag a dashed line to the axis of symmetry of y = x² − 6x + 5 (a wrong line shows the mirror
   image missing the curve) and tap the vertex; tap the y-intercept and roots of y = x² + 2x − 8; drag c in
   y = x² − 2x + c to get 2, 1 and 0 roots. Every tap or drag has a button twin. Data and sources: parab_art.js. */
(()=>{const {PAL,FACE,PLOT,SHAPE,AXIS,CROSS,COUNT,fmt,eq,HEAD,TELL,WON,QS,slipFor}=PBKIT;
VIS.reg('flagparab',c=>{
let A,keys,qbox,qi=-1,gen=0,drag=null,hot=[],R=null,V=null;const st={};
const SC=['plot','shape','axis','cross','count','chal'];
const pc=k=>PAL[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const f=(abc,x)=>abc[0]*x*x+abc[1]*x+abc[2];
const sx=x=>R.x+(x-V[0])/(V[1]-V[0])*R.w,sy=y=>R.y+R.h-(y-V[2])/(V[3]-V[2])*R.h,wx=px=>V[0]+(px-R.x)/R.w*(V[1]-V[0]),wy=py=>V[2]+(R.y+R.h-py)/R.h*(V[3]-V[2]);
const pt=(x,y)=>`(${fmt(x)}, ${fmt(y)})`;
/* say a line on the banner, in the live region and on the canvas label, then test the task */
function announce(t,wrong){st.line=t;st.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad();A.redraw();st.test()}
/* scene 1: plot from a table */
function plotAt(x,y){if(!PLOT.xs.includes(x))return announce(`The table runs from x = −2 to 4. Pick one of those x values.`,true);
 const want=f(PLOT.abc,x);let m;if(y===want){st.done[x]=1;return announce(`Yes: x = ${fmt(x)} gives y = ${fmt(want)}, so plot ${pt(x,want)}.`)}
 if(x<0&&y===-x*x-2*x-3)m=`Square first: (${fmt(x)})² = ${x*x}, not ${fmt(-x*x)}. Then y = ${x*x} + ${-2*x} − 3 = ${fmt(want)}.`;
 else if(y===x*x+2*x-3)m=`Watch the sign of −2x: at x = ${fmt(x)}, −2x = ${fmt(-2*x)}. So y = ${x*x} ${-2*x<0?'−':'+'} ${Math.abs(2*x)} − 3 = ${fmt(want)}.`;
 else m=`At x = ${fmt(x)}: x² = ${x*x}, −2x = ${fmt(-2*x)}, then − 3, so y = ${fmt(want)}, not ${fmt(y)}.`;
 announce(m,true)}
/* scene 2: the value of a */
function setA(a){st.a=a;st.tried[a]=1;announce(`a = ${fmt(a)}: opens ${a>0?'up (∪), vertex (0, 1) is a minimum':'down (∩), vertex (0, 1) is a maximum'}; ${Math.abs(a)>1?'narrower':Math.abs(a)<1?'wider':'the same width as'} ${Math.abs(a)===1?'y = x² + 1':'than y = x² + 1'}.`)}
/* scene 3: axis of symmetry, then the vertex */
function axisAt(x){if(st.axisOk)return;st.line3=x;let m;if(x===3){st.axisOk=1;return announce('Yes: x = 3. The mirror image lands on the curve. Now tap the vertex on that line.')}
 if(x===6)m='x = 6 is −b. The axis is x = −b ÷ 2a = 6 ÷ 2 = 3: halve it. The orange mirror image misses the curve.';
 else if(x===-3)m='Keep the sign: −b = −(−6) = +6, so x = +6 ÷ 2 = 3, not −3.';
 else if(x===1||x===5)m=`x = ${x} is a root. The axis is halfway between the roots 1 and 5.`;
 else m=`At x = ${fmt(x)} the orange mirror image does not land on the curve. Try halfway between the roots.`;
 announce(m,true)}
function vertexAt(x,y){if(!st.axisOk)return announce('Find the axis of symmetry first: the vertex sits on it.',true);if(st.vtx)return;let m;
 if(x===3&&y===-4){st.vtx=1;return announce('Yes: put x = 3 in: 9 − 18 + 5 = −4. The vertex (3, −4) is the minimum.')}
 if(x===3&&y===4)m='Check the sign: 3² − 6 × 3 + 5 = 9 − 18 + 5 = −4, so the vertex is below the axis.';
 else if(x!==3)m='The vertex is on the axis of symmetry, x = 3. Put x = 3 into the equation.';
 else m=`At x = 3, y = 9 − 18 + 5 = −4, not ${fmt(y)}.`;
 announce(m,true)}
/* scene 4: intercepts */
function crossAt(x,y){const key=pt(x,y);let m;
 if(x===0&&y===-8){st.hit.c=1;return announce('Yes: at x = 0, y = c = −8. The y-intercept is (0, −8).')}
 if(y===0&&(x===-4||x===2)){st.hit[x]=1;return announce(`Yes: x = ${fmt(x)} is a root. ${x===-4?'x + 4 = 0':'x − 2 = 0'}, and the curve crosses the x-axis there.`)}
 if(y===0&&(x===4||x===-2))m='Set each bracket of (x + 4)(x − 2) to 0: the roots are −4 and 2. The sign flips.';
 else if(y===0&&x===-8)m='−8 is c, where the curve meets the y-axis (x = 0), not the x-axis.';
 else m=`${key} is not on the curve: at x = ${fmt(x)}, y = ${fmt(f(CROSS.abc,x))}.`;
 announce(m,true)}
/* scene 5: the value of c */
function setC(v){st.c=v;const d=4-4*v,n=d>0?2:d===0?1:0;st.seen[n]=1;
 announce(`c = ${fmt(v)}: vertex (1, ${fmt(v-1)}). ${n===2?'Below the x-axis, so 2 roots.':n===1?'It touches the x-axis: 1 root, x = 1.':'Above the x-axis, so no real roots.'}`)}
/* drawing */
function rr(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}
function word(t,x,y,px,cl,al,wt){const k=K();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=cl||pc('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=K();k.font=`700 ${px}${FACE}`;const o=[];t.split(' ').forEach(s=>{const n=o.length;if(n&&k.measureText(o[n-1]+' '+s).width<=w)o[n-1]+=' '+s;else o.push(s)});return o}
function head(t,won){const px=A.narrow?15:17,ls=lines(t,A.W-40,px),h=ls.length*(px+6)+14;rr({x:8,y:6,w:A.W-16,h},won?pc('goodbg'):pc('tile'),won?pc('good'):pc('edge'),won?3:1.5);
 ls.forEach((l,i)=>word(l,20,14+i*(px+6)+px/2,px,null,'left',800));let y=h+10;if(st.line&&!won){const m=lines(st.line,A.W-36,px-1).slice(0,3);m.forEach((l,i)=>word(l,18,y+i*(px+2)+px/2,px-1,st.wrong?pc('bad'):pc('good'),'left',700));y+=m.length*(px+2)+6}return y}
function frame(win,top,bottom){V=win;const w=A.W-40,h=bottom-top;R={x:30,y:top,w,h};const k=K();rr({x:R.x-4,y:R.y-4,w:R.w+8,h:R.h+8},pc('tile'),pc('edge'),1.5,8);
 const big=V[3]-V[2]>12?2:1;k.lineWidth=1;k.strokeStyle=pc('grid');for(let x=Math.ceil(V[0]);x<=V[1];x++){k.beginPath();k.moveTo(sx(x),R.y);k.lineTo(sx(x),R.y+R.h);k.stroke()}
 for(let y=Math.ceil(V[2]);y<=V[3];y+=1){if(y%big)continue;k.beginPath();k.moveTo(R.x,sy(y));k.lineTo(R.x+R.w,sy(y));k.stroke()}
 k.strokeStyle=pc('axis');k.lineWidth=2;k.beginPath();k.moveTo(R.x,sy(0));k.lineTo(R.x+R.w,sy(0));k.moveTo(sx(0),R.y);k.lineTo(sx(0),R.y+R.h);k.stroke();
 for(let x=Math.ceil(V[0])+1;x<V[1];x++)if(x)word(fmt(x),sx(x),sy(0)+11,12,pc('soft'),'center',600);
 for(let y=Math.ceil(V[2])+big;y<V[3];y+=big)if(y)word(fmt(y),sx(0)-5,sy(y),12,pc('soft'),'right',600)}
function trace(g,cl,w,dash){const k=K();k.save();k.beginPath();k.rect(R.x,R.y,R.w,R.h);k.clip();k.beginPath();k.strokeStyle=cl;k.lineWidth=w||3;k.setLineDash(dash||[]);
 for(let i=0;i<=160;i++){const x=V[0]+(V[1]-V[0])*i/160,X=sx(x),Y=sy(g(x));i?k.lineTo(X,Y):k.moveTo(X,Y)}k.stroke();k.restore()}
/* a label on a solid pill so it stays readable over the grid and the curve */
function tag(t,x,y,cl,al){const k=K();k.font=`800 14${FACE}`;const w=k.measureText(t).width+12,bx=al==='left'?x:x-w;rr({x:bx,y:y-12,w,h:24},pc('tile'),pc('edge'),1,8);word(t,bx+6,y,14,cl,'left',800)}
function dot(x,y,cl,r){const k=K();k.beginPath();k.arc(sx(x),sy(y),r||6,0,7);k.fillStyle=cl;k.fill();k.strokeStyle=pc('tile');k.lineWidth=2;k.stroke()}
function chips(vals,label,on,top){const n=vals.length,gap=6,w=(A.W-16-gap*(n-1))/n;vals.forEach((v,i)=>{const r={x:8+i*(w+gap),y:top,w,h:44},sel=on===v;
 rr(r,sel?pc('aim'):pc('tile'),sel?pc('aim'):pc('edge'),sel?3:1.5,10);word(label(v),r.x+w/2,r.y+22,A.narrow?14:16,sel?pc('bg'):null,'center',800);hot.push({...r,chip:v})})}
const PAINT={
 plot(y){const xs=PLOT.xs,n=xs.length,cw=(A.W-16)/(n+1);[['x',null],['y',1]].forEach(([lab,row],j)=>{const ty=y+j*26;word(lab,8+cw/2,ty+12,15,null,'center',800);
  xs.forEach((x,i)=>word(row?(st.done[x]?fmt(f(PLOT.abc,x)):'?'):fmt(x),8+cw*(i+1.5),ty+12,15,row&&st.done[x]?pc('good'):row?pc('soft'):null,'center',800))});
  frame(PLOT.win,y+60,A.H-12);const all=xs.every(x=>st.done[x]);if(all)trace(x=>f(PLOT.abc,x),pc('curve'),3);xs.forEach(x=>{if(st.done[x])dot(x,f(PLOT.abc,x),pc('good'))});hot.push({...R,grid:1})},
 shape(y){chips(SHAPE.as,v=>(A.narrow?'':'a = ')+fmt(v),st.a,y);frame(SHAPE.win,y+56,A.H-12);trace(x=>x*x+1,pc('ghost'),2,[6,5]);if(st.a!=null){trace(x=>st.a*x*x+1,pc('curve'),3.5);dot(0,1,pc('good'))}
  tag(st.a!=null?eq(st.a,0,1):'Pick a',R.x+R.w-6,R.y+16,pc('curve'))},
 axis(y){frame(AXIS.win,y,A.H-12);const g=x=>f(AXIS.abc,x);trace(g,pc('curve'),3.5);tag(eq(...AXIS.abc),R.x+R.w-6,R.y+16,pc('curve'));
  const L=drag?drag.x:st.line3;if(L!=null){if(!st.axisOk)trace(x=>g(2*L-x),pc('mirror'),2.5,[7,5]);const k=K();k.save();k.setLineDash([8,6]);k.strokeStyle=st.axisOk?pc('good'):pc('aim');k.lineWidth=3;
   k.beginPath();k.moveTo(sx(L),R.y);k.lineTo(sx(L),R.y+R.h);k.stroke();k.restore();word('x = '+fmt(L),sx(L)+6,R.y+R.h-12,14,st.axisOk?pc('good'):pc('aim'),'left',800)}
  else word('drag me',sx(-0.5),R.y+R.h-12,13,pc('soft'),'center',700);[1,5].forEach(x=>dot(x,0,pc('soft'),5));if(st.vtx)dot(3,-4,pc('good'),7);hot.push({...R,grid:1})},
 cross(y){frame(CROSS.win,y,A.H-12);trace(x=>f(CROSS.abc,x),pc('curve'),3.5);tag(eq(...CROSS.abc),R.x+R.w-6,R.y+16,pc('curve'));
  if(st.hit.c)dot(0,-8,pc('good'),7);[-4,2].forEach(x=>{if(st.hit[x])dot(x,0,pc('good'),7)});hot.push({...R,grid:1})},
 count(y){chips(COUNT.cs,v=>fmt(v),st.c,y);frame(COUNT.win,y+56,A.H-12);if(st.c!=null){trace(x=>x*x-2*x+st.c,pc('curve'),3.5);dot(1,st.c-1,pc('aim'),6);
  const d=4-4*st.c;if(d>=0){const r=Math.sqrt(d)/2;[1-r,1+r].forEach(x=>dot(x,0,pc('good'),6))}tag(eq(1,-2,st.c),R.x+R.w-6,R.y+16,pc('curve'))}
  [0,1,2].forEach((n,i)=>tag(`${n} root${n===1?'':'s'}${st.seen[n]?' ✓':''}`,R.x+6,R.y+R.h-16-i*28,st.seen[n]?pc('good'):pc('soft'),'left'));hot.push({...R,grid:1})}};
const DONE={plot:()=>PLOT.xs.every(x=>st.done[x]),shape:()=>st.tried[-1]||st.tried[-2]||st.tried[-0.5]?!!(st.tried[2]&&st.tried[0.5]):false,axis:()=>!!st.vtx,cross:()=>!!(st.hit.c&&st.hit[-4]&&st.hit[2]),count:()=>!!(st.seen[0]&&st.seen[1]&&st.seen[2])};
function draw(){const s=SC[A.step];hot=[];K().fillStyle=pc('bg');K().fillRect(0,0,A.W,A.H);
 if(s==='chal'){const y=head('Challenge: read a quadratic from its equation',1);frame([-3,3,-4,5],y+8,A.H-12);trace(x=>-x*x+4,pc('curve'),3.5);trace(x=>x*x-3,pc('ghost'),2.5,[6,5]);return}
 const won=DONE[s]();PAINT[s](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: taps snap to whole numbers; the axis line and c can be dragged */
function snap(p){return[Math.round(wx(p.x)),Math.round(wy(p.y))]}
function press(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;const s=SC[A.step];
 if(z.chip!=null){(s==='shape'?setA:setC)(z.chip);return false}
 if(s==='axis'&&!st.axisOk){drag={x:Math.round(wx(p.x))};A.redraw();return true}
 if(s==='count'){drag={c:1};slide(p);return true}
 const [x,y]=snap(p);if(s==='plot')plotAt(x,y);else if(s==='axis')vertexAt(x,y);else if(s==='cross')crossAt(x,y);return false}
function slide(p){if(!drag||!R)return;if(drag.c){const v=Math.max(-3,Math.min(3,Math.round(wy(p.y)+1)));if(v!==st.c)setC(v);return}drag.x=Math.max(-1,Math.min(7,Math.round(wx(p.x))));A.redraw()}
function release(){if(!drag)return;const d=drag;drag=null;if(d.c==null)axisAt(d.x);else A.redraw()}
/* buttons that do everything the canvas does */
function pad(){if(!keys)return;keys.innerHTML='';const s=SC[A.step],b=(t,fn)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=fn};
 if(s==='plot'&&!DONE.plot()){const x=PLOT.xs.find(v=>!st.done[v]),y=f(PLOT.abc,x);[y,x<0?-x*x-2*x-3:x*x+2*x-3,y+2].filter((v,i,a)=>a.indexOf(v)===i).sort((p,q)=>p-q).forEach(v=>b(`Plot ${pt(x,v)}`,()=>plotAt(x,v)))}
 if(s==='shape')SHAPE.as.forEach(a=>b(`a = ${fmt(a)}`,()=>setA(a)));
 if(s==='axis'&&!st.axisOk)[-3,1,3,6].forEach(x=>b(`Axis at x = ${fmt(x)}`,()=>axisAt(x)));
 if(s==='axis'&&st.axisOk&&!st.vtx)[[3,4],[3,-4]].forEach(([x,y])=>b(`Vertex ${pt(x,y)}`,()=>vertexAt(x,y)));
 if(s==='cross'&&!DONE.cross())[[0,-8],[-8,0],[-4,0],[4,0],[2,0]].forEach(([x,y])=>b(`Mark ${pt(x,y)}`,()=>crossAt(x,y)));
 if(s==='count')COUNT.cs.forEach(v=>b(`c = ${fmt(v)}`,()=>setC(v)))}
/* challenge */
function next(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 qbox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=next;c.say(t)}
/* steps */
function wipe(){gen++;drag=null;for(const k in st)delete st[k];Object.assign(st,{done:{},a:null,tried:{},line3:null,axisOk:0,vtx:0,hit:{},c:null,seen:{},line:null,wrong:false,test:()=>{}})}
function open(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SC[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pad();A.redraw()}
function auto(i,list,ms){STEPS[i].go();const g=gen;list.forEach((fn,n)=>setTimeout(()=>{if(g===gen)fn()},(n+1)*ms))}
const STEPS=[
{h:'Plot from a table',p:'For y = x² − 2x − 3, work out y for each x in the table, then tap the point. Square before you do anything else.',task:'Plot all seven points',
 show:()=>auto(0,[()=>plotAt(-2,-3),...PLOT.xs.map(x=>()=>plotAt(x,f(PLOT.abc,x)))],380),go:()=>open(0)},
{h:'What a does',p:'In y = ax² + bx + c, the number a sets which way the curve opens and how wide it is.',predict:{q:'Which way does y = −x² + 4 open?',opts:['Up, like ∪','Down, like ∩'],ans:1},
 task:'Try a negative a, then a = 2 and a = 0.5',show:()=>auto(1,[()=>setA(-1),()=>setA(2),()=>setA(0.5)],600),go:()=>open(1)},
{h:'Axis and vertex',p:'A parabola is symmetric. Its axis of symmetry is the line x = −b ÷ 2a, and the vertex sits on that line.',predict:{q:'y = x² − 6x + 5 has roots 1 and 5. Where is the axis?',opts:['x = 6','x = 3'],ans:1},
 task:'Place the axis of symmetry, then tap the vertex',show:()=>auto(2,[()=>axisAt(6),()=>axisAt(3),()=>vertexAt(3,4),()=>vertexAt(3,-4)],650),go:()=>open(2)},
{h:'Where it crosses',p:'The curve meets the y-axis at x = 0, where y = c. It meets the x-axis at the roots, where y = 0.',task:'Mark the y-intercept and both roots',
 show:()=>auto(3,[()=>crossAt(0,-8),()=>crossAt(4,0),()=>crossAt(-4,0),()=>crossAt(2,0)],600),go:()=>open(3)},
{h:'How many roots?',p:'Changing c slides the curve up or down. Watch how many times it meets the x-axis.',task:'Find a c with 2 roots, 1 root and no roots',show:()=>auto(4,[()=>setC(-2),()=>setC(1),()=>setC(3)],600),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.78,tall:1.45,draw:()=>draw(),onStep:Z=>{qbox.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Parabola lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:slide,up:release});pad()}}).start()})})();
