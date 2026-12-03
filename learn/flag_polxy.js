/* Flagship – Converting points between polar and Cartesian coordinates (Maths, ages 16-18). Hands-on on one Cartesian
   grid: drag a polar point and read x = r cos θ, y = r sin θ off a live right-angled triangle; drag to (x, y) and choose
   r = √(x² + y²); turn the calculator's tan⁻¹(y/x) ray onto the point by adding or taking away π; fix four points, one per
   quadrant, into −π < θ ≤ π; then free play. Not flagpolar (plotting and renaming polar points) or the complex-argument
   labs. Data, exact values and drawing: polxy_art.js. */
(()=>{const X=PXKIT,{th,surd,trig,root,ROUND,FIXT,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap}=X,M=Math,P=M.PI;
/* each wrong challenge option is tagged with its slip */
function slipOf(tag){let m='Draw the point first, then check the signs of x and y against your answer.';
 if(tag==='sign')m='Check the quadrant: in the second quadrant cos θ is negative, so x is negative while y stays positive.';
 if(tag==='swap')m='x goes with cos and y goes with sin: x = r cos θ, y = r sin θ. You swapped them.';
 if(tag==='add')m='r is the hypotenuse, not x + y: r = √(x² + y²), so for (−3, 4) r = √(9 + 16) = 5.';
 if(tag==='calc')m='tan⁻¹ only returns angles between −π/2 and π/2. When x < 0, add or take away π to land in the right quadrant.';
 if(tag==='range')m='4π/3 is the right direction but outside −π < θ ≤ π. Take away 2π: 4π/3 − 2π = −2π/3.';
 if(tag==='negr')m='With r ≥ 0, (0, −3) is 3 units straight down, so θ = −π/2. A negative r is not used in the principal form.';
 if(tag==='axis')m='θ = 0 points along the positive x-axis. Straight down is θ = −π/2.';
 if(tag==='half')m='cos(π/6) = √3/2 and sin(π/6) = 1/2, so the halves stay: x = 3√3/2, y = 3/2.';
 return m}
VIS.reg('flagpolxy',c=>{
let A,pad,quiz,qi=-1,gen=0,drag=null,G=null;const S={};
const MODE=['toxy','r','trap','round','free','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const cl=(v,a,b)=>M.max(a,M.min(b,v));
function say(text,bad){S.say=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);pads();A.redraw();S.goal()}
/* ---- 1: polar to Cartesian (r whole 1-5, θ in steps of π/6 = 2 units of π/12) ---- */
function setPolar(r,k){S.r=cl(M.round(r),1,5);S.k=((M.round(k/2)*2+11)%24+24)%24-11;A.sound.tick();const x=trig(S.r,S.k,0),y=trig(S.r,S.k,1),hitT=S.r===4&&S.k===8;
 if(hitT)S.placed=1;say(`(${S.r}, ${th(S.k)}) is (${x}, ${y}): x = ${S.r} cos(${th(S.k)}), y = ${S.r} sin(${th(S.k)}).${hitT?' That is the target.':''}`,false)}
/* ---- 2: Cartesian to r ---- */
function setXY(x,y){S.x=cl(M.round(x),-4,4);S.y=cl(M.round(y),-4,4);A.sound.tick();S.rpick=null;const n=S.x*S.x+S.y*S.y;
 say(n?`(${fmt(S.x)}, ${fmt(S.y)}): r = √(${S.x*S.x} + ${S.y*S.y}) = ${root(n)}.`:'That is the origin: r = 0 and θ can be anything.',false)}
function pickR(v){if(!(S.x===-2&&S.y===2))return say('First drag the point to (−2, 2).',true);S.rpick=v;
 if(v==='4'){A.sound.miss();return say('4 is |x| + |y|. r is the straight line from the origin: √(4 + 4) = √8 = 2√2.',true)}
 if(v==='0'){A.sound.miss();return say('0 is x + y. Squares are never negative: r = √((−2)² + 2²) = 2√2.',true)}S.rok=1;A.sound.pop();say('Yes: r = √8 = 2√2 ≈ 2.83.',false)}
/* ---- 3: turn the calculator ray onto (−2, 2) ---- */
function turn(d){if(S.busy)return;const e=gen;S.busy=1;const to=S.ang+d*P;A.sound.whoosh();A.tween(S,{ang:to},500,'io',()=>{if(e!==gen)return;S.busy=0;S.turns+=d;A.sound.tick();
 const k=M.round(S.ang/P*12),good=k===9;if(good)S.fixed=1;say(good?'θ = −π/4 + π = 3π/4: the ray now goes through the point.':k===-15?'−5π/4 points the right way, but is outside −π < θ ≤ π. Go the other way.':`θ = ${th(k)} points the wrong way.`,!good)})}
/* ---- 4: one point per quadrant ---- */
function fix(f){const R=ROUND[S.i];if(!R||S.busy)return;if(f!==R.fix){A.sound.miss();
  return say(f==='keep'?`x < 0 here, so ${th(R.calc)} points into the opposite quadrant.`:R.fix==='keep'?`x > 0, so ${th(R.calc)} is already in the right quadrant. Keep it.`:f==='add'?`${th(R.calc)} + π = ${th(R.calc+12)} is outside −π < θ ≤ π. Take away π instead.`:`${th(R.calc)} − π = ${th(R.calc-12)} is outside −π < θ ≤ π. Add π instead.`,true)}
 S.ok[S.i]=1;A.sound.pop();const e=gen,last=S.i===3;say(`${R.lab}: θ = ${th(R.k)}. ${R.fix==='keep'?'x > 0, so no fix.':'x < 0, so fixed by \u00b1π.'}`,false);
 if(!last){S.busy=1;setTimeout(()=>{if(e!==gen)return;S.busy=0;S.i++;say(`Next: ${ROUND[S.i].lab}. The calculator gives ${th(ROUND[S.i].calc)}.`,false)},650)}}
/* ---- 5: free ---- */
function quad(x,y){return x>0&&y>0?1:x<0&&y>0?2:x<0&&y<0?3:x>0&&y<0?4:0}
function setFree(x,y){S.x=cl(M.round(x),-4,4);S.y=cl(M.round(y),-4,4);A.sound.tick();const q=quad(S.x,S.y);if(q)S.seen[q]=1;
 if(!S.x&&!S.y)return say('The origin: r = 0.',false);const t=M.atan2(S.y,S.x);
 if(!S.x)return say(`On the y-axis x = 0, so y/x is undefined: θ = ${S.y>0?'π/2':'−π/2'} by eye.`,false);const c0=M.atan(S.y/S.x);
 say(`(${fmt(S.x)}, ${fmt(S.y)}): r = ${root(S.x*S.x+S.y*S.y)}, tan⁻¹(y/x) = ${dec(c0)}, θ = ${dec(t)}${S.x<0?(S.y>=0?' (added π)':' (took away π)'):' (no fix)'}.`,false)}
const fmt=v=>String(v).replace('-','\u2212'),dec=v=>(M.abs(v)<.005?'0':(v<0?'\u2212':'')+M.abs(v).toFixed(2));
/* ---- drawing ---- */
function banner(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:18,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.say&&!good){const f2=`700 ${s-2}${F}`,r2=wrap(g,S.say,A.W-28,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.3));y+=r2.length*(s-2)*1.3+6}return y}
function layout(y0,room){const n=5,size=M.min(A.W-24,A.H-y0-room-10);G={cx:A.W/2,cy:y0+size/2+4,u:size/(2*n)};return n}
function drawToxy(y0){const g=A.ctx,dk=A.col.dark,n=layout(y0,8);X.grid(g,G,n,dk);const a=S.k*P/12,x=S.r*M.cos(a),y=S.r*M.sin(a);
 const T=X.px(G,4*M.cos(8*P/12),4*M.sin(8*P/12));g.strokeStyle=dk?'#c4b5fd':'#7c3aed';g.lineWidth=2.5;g.setLineDash([4,4]);g.beginPath();g.arc(T.x,T.y,14,0,7);g.stroke();g.setLineDash([]);
 if(!S.placed)X.tag(g,'target (4, 2\u03c0/3)',T.x,T.y-26,dk?'#0f172a':'#ffffff',dk?'#c4b5fd':'#6d28d9',12);
 X.tri(g,G,x,y,dk);X.arc(g,G,a,G.u*.8,dk?'#f472b6':'#be185d');const p=X.px(G,x,y);X.dot(g,p,SEL);S.hand=p;
 X.tag(g,`x = ${trig(S.r,S.k,0)}`,X.px(G,x/2,0).x,G.cy+(y>=0?18:-18),'#ffffff','#b45309',13);X.tag(g,`y = ${trig(S.r,S.k,1)}`,p.x+(x>=0?44:-44),X.px(G,x,y/2).y,'#ffffff','#0e7490',13);
 X.tag(g,`(${S.r}, ${th(S.k)})`,p.x,p.y+(y>=0?-24:24),dk?'#0f172a':'#ffffff',dk?'#93c5fd':SEL,13)}
function drawR(y0,free){const g=A.ctx,dk=A.col.dark,n=layout(y0,free?8:62);X.grid(g,G,n,dk);const p=X.px(G,S.x,S.y);
 if(free&&(S.x||S.y)){const t=M.atan2(S.y,S.x);if(S.x)X.ray(g,G,M.atan(S.y/S.x),n,dk?'#fca5a5':NO,1);X.ray(g,G,t,n*.95,dk?'#86efac':OK,0);X.arc(g,G,t,G.u*.7,dk?'#86efac':OK);
  [1,2,3,4].forEach(q=>X.tag(g,(S.seen[q]?'\u2713 ':'')+'Q'+q,q===1||q===4?A.W-34:34,q<3?G.cy-n*G.u+14:G.cy+n*G.u-14,'#0f172a',S.seen[q]?'#bbf7d0':'#e2e8f0',12))}
 else if(S.x||S.y)X.tri(g,G,S.x,S.y,dk);
 if(!free){const T=X.px(G,-2,2);g.strokeStyle=dk?'#c4b5fd':'#7c3aed';g.lineWidth=2.5;g.setLineDash([4,4]);g.beginPath();g.arc(T.x,T.y,14,0,7);g.stroke();g.setLineDash([]);
  const bw=(A.W-32)/3,bh=46,by=A.H-bh-8;S.tiles=['2\u221a2','4','0'].map((v,i)=>({v,x:8+i*(bw+8),y:by,w:bw,h:bh}));S.tiles.forEach(t=>box(t,'r = '+t.v,S.rpick===t.v?(S.rok?'ok':'no'):''))}
 X.dot(g,p,SEL);S.hand=p;X.tag(g,`(${fmt(S.x)}, ${fmt(S.y)})`,p.x,p.y+(S.y>=0?-24:24),dk?'#0f172a':'#ffffff',dk?'#93c5fd':SEL,13)}
function drawTrap(y0){const g=A.ctx,dk=A.col.dark,n=layout(y0,8);X.grid(g,G,n,dk);const p=X.px(G,-2,2);X.tri(g,G,-2,2,dk);
 X.ray(g,G,S.ang,n,S.fixed?(dk?'#86efac':OK):(dk?'#fca5a5':NO),!S.fixed);X.arc(g,G,S.ang,G.u*.8,dk?'#f472b6':'#be185d');X.dot(g,p,SEL);
 const k=M.round(S.ang/P*12),e=X.px(G,M.cos(S.ang)*n*.92,M.sin(S.ang)*n*.92);S.rayEnd=e;X.tag(g,`\u03b8 = ${th(k)}`,e.x,e.y+(M.sin(S.ang)>0?14:-14),'#ffffff',S.fixed?OK:'#9f1239',13);
 X.tag(g,'(\u22122, 2)',p.x,p.y-24,dk?'#0f172a':'#ffffff',dk?'#93c5fd':SEL,13)}
function drawRound(y0){const g=A.ctx,dk=A.col.dark,n=layout(y0,8);X.grid(g,G,n,dk);const R=ROUND[M.min(S.i,3)],p=X.px(G,R.x,R.y),ok=S.ok[S.i];
 X.ray(g,G,R.calc*P/12+(S.spin||0),n,dk?'#fca5a5':NO,1);if(ok){X.ray(g,G,R.k*P/12,n*.95,dk?'#86efac':OK,0);X.arc(g,G,R.k*P/12,G.u*.7,dk?'#86efac':OK)}X.dot(g,p,SEL);
 X.tag(g,R.lab,p.x,p.y+(R.y>0?-24:24),dk?'#0f172a':'#ffffff',dk?'#93c5fd':SEL,13);const e=X.px(G,M.cos(R.calc*P/12)*n*.95,M.sin(R.calc*P/12)*n*.95);X.tag(g,'tan\u207b\u00b9: '+th(R.calc),e.x,e.y,'#ffffff','#9f1239',12);
 ROUND.forEach((Q,j)=>X.tag(g,(S.ok[j]?'\u2713 ':'')+(j+1),A.W-26-(3-j)*40,y0+14,'#0f172a',S.ok[j]?'#bbf7d0':'#e2e8f0',12));
 S.zones=[{f:'add',x:G.cx-n*G.u,y:G.cy-n*G.u,w:n*G.u,h:2*n*G.u},{f:'keep',x:G.cx,y:G.cy-n*G.u,w:n*G.u,h:2*n*G.u}]}
function box(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,10);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:EDGE;g.lineWidth=st?3:1.5;g.stroke();g.font=`800 ${A.narrow?14:16}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';g.fillText(t,r.x+r.w/2,r.y+r.h/2)}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#0b1220':'#fcfcfd';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: convert both ways',1);return}const nq=Object.keys(S.seen).length,nr=Object.keys(S.ok).length;
 const top={toxy:[S.placed?DONE[0]:'Drag the point to the polar point (4, 2\u03c0/3).',S.placed],r:[S.rok?DONE[1]:'Drag the point to (\u22122, 2), then choose r.',S.rok],trap:[S.fixed?DONE[2]:'Turn the dashed ray onto the point (\u22122, 2).',S.fixed],
  round:[nr===4?DONE[3]:`Fix the calculator angle (${nr} of 4)`,nr===4],free:[nq===4?DONE[4]:`Drag the point into all four quadrants (${nq} of 4)`,nq===4]}[m];
 const y=banner(top[0],top[1]);({toxy:drawToxy,r:y=>drawR(y,0),trap:drawTrap,round:drawRound,free:y=>drawR(y,1)})[m](y);A.fx.draw(g)}
/* ---- pointer: drag the point; drag the ray round; tap a tile ---- */
function toU(p){return{x:(p.x-G.cx)/G.u,y:(G.cy-p.y)/G.u}}
function down(p){const m=MODE[A.step];if(!G)return false;
 if(m==='r'){const t=(S.tiles||[]).find(q=>hit(p,q));if(t){pickR(t.v);return false}}
 if((m==='toxy'||m==='r'||m==='free')&&S.hand&&M.hypot(p.x-S.hand.x,p.y-S.hand.y)<40){drag={pt:1};return true}
 if(m==='toxy'||m==='r'||m==='free'){drag={pt:1};move(p);return true}
 if(m==='trap'&&!S.fixed){drag={ray:1,a0:M.atan2(G.cy-p.y,p.x-G.cx),s0:S.ang};return true}
 if(m==='round'&&!S.busy){const u=toU(p),R=ROUND[S.i];if(!R||S.ok[S.i])return false;if(M.hypot(u.x-R.x,u.y-R.y)<.7){fix('keep');return false}
  drag={spin:1,a0:M.atan2(G.cy-p.y,p.x-G.cx)};S.spin=0;return true}
 return false}
function move(p){if(!drag)return;const m=MODE[A.step],u=toU(p);
 if(drag.pt){if(m==='toxy'){const r=M.hypot(u.x,u.y),k=M.atan2(u.y,u.x)/P*12;if(r>.4){S.r=cl(M.round(r),1,5);S.k=((M.round(k/2)*2+11)%24+24)%24-11}}else{S.x=cl(M.round(u.x),-4,4);S.y=cl(M.round(u.y),-4,4)}A.redraw();return}
 if(drag.ray||drag.spin){const a=M.atan2(G.cy-p.y,p.x-G.cx);let d=a-drag.a0;while(d>P)d-=2*P;while(d<-P)d+=2*P;if(drag.ray)S.ang=drag.s0+d;else S.spin=d;A.redraw()}}
function up(){if(!drag)return;const d=drag,m=MODE[A.step];drag=null;
 if(d.pt){if(m==='toxy')return setPolar(S.r,S.k);if(m==='r')return setXY(S.x,S.y);return setFree(S.x,S.y)}
 if(d.spin){const s=S.spin;S.spin=0;if(M.abs(s)>P*.6)return fix(s>0?'add':'sub');A.redraw();return say('Drag the dashed ray half a turn: anticlockwise adds π, clockwise takes away π. Tap the point to keep it.',false)}
 if(d.ray){const turns=M.round((S.ang-d.s0)/P);S.ang=d.s0;if(turns)turn(cl(turns,-1,1));else{A.redraw();say('Turn the ray half a turn (π) one way or the other.',false)}}}
/* ---- buttons for every drag and tap ---- */
function pads(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='toxy'){b('r \u2212 1',()=>setPolar(S.r-1,S.k));b('r + 1',()=>setPolar(S.r+1,S.k));b('\u03b8 \u2212 \u03c0/6',()=>setPolar(S.r,S.k-2));b('\u03b8 + \u03c0/6',()=>setPolar(S.r,S.k+2))}
 if(m==='r'||m==='free'){const s=m==='r'?setXY:setFree;b('x \u2212 1',()=>s(S.x-1,S.y));b('x + 1',()=>s(S.x+1,S.y));b('y \u2212 1',()=>s(S.x,S.y-1));b('y + 1',()=>s(S.x,S.y+1));
  if(m==='r')['2\u221a2','4','0'].forEach(v=>b('r = '+v,()=>pickR(v)))}
 if(m==='trap'&&!S.fixed){b('Add \u03c0',()=>turn(1));b('Take away \u03c0',()=>turn(-1))}
 if(m==='round'&&S.i<=3&&!S.ok[S.i])['keep','add','sub'].forEach(f=>b(FIXT[f],()=>fix(f)))}
/* ---- challenge ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,order=opts.slice(k).concat(opts.slice(0,k));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Yes: ${a}.`:slipOf(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---- steps ---- */
function reset(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{r:3,k:2,placed:0,x:3,y:1,rpick:null,rok:0,ang:-P/4,turns:0,fixed:0,busy:0,i:0,ok:{},seen:{},hand:null,tiles:null,say:null,bad:false,goal:()=>{}})}
function begin(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.goal=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const STEPS=[
{h:'Polar to Cartesian',p:TXT[0],predict:{q:'(4, 2\u03c0/3) is in the second quadrant. What is the sign of x = 4 cos(2\u03c0/3)?',opts:['Positive','Negative'],ans:1},task:'Drag the point to (4, 2\u03c0/3)',show:()=>play(0,[()=>setPolar(4,2),()=>setPolar(4,6),()=>setPolar(4,8)],700),go:()=>begin(0,()=>S.placed)},
{h:'Cartesian to r',p:TXT[1],predict:{q:'What is r for the point (\u22122, 2)?',opts:['4','2\u221a2'],ans:1},task:'Drag to (\u22122, 2), then choose r',show:()=>play(1,[()=>setXY(0,2),()=>setXY(-2,2),()=>pickR('2\u221a2')],700),go:()=>begin(1,()=>S.rok)},
{h:'The tan\u207b\u00b9 trap',p:TXT[2],predict:{q:'For (\u22122, 2) a calculator gives tan\u207b\u00b9(2/\u22122) = \u2212\u03c0/4. Is \u03b8 = \u2212\u03c0/4?',opts:['Yes: the calculator is right','No: it points the wrong way'],ans:1},task:'Turn the ray onto the point',show:()=>play(2,[()=>turn(1)],700),go:()=>begin(2,()=>S.fixed)},
{h:'One in each quadrant',p:TXT[3],task:'Fix all four angles',show:()=>play(3,ROUND.map(R=>()=>fix(R.fix)),900),go:()=>begin(3,()=>Object.keys(S.ok).length===4)},
{h:'Free play',p:TXT[4],task:'Visit all four quadrants',show:()=>play(4,[()=>setFree(2,3),()=>setFree(-3,1),()=>setFree(-2,-2),()=>setFree(3,-1)],600),go:()=>begin(4,()=>Object.keys(S.seen).length===4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.78,tall:1.45,draw,onStep:Y=>{quiz.hidden=Y.step!==5;pad.hidden=Y.step===5;pads()},
 init:Y=>{A=Y;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Polar and Cartesian lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});pads()}}).start()})})();
