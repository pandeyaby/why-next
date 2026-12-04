/* Flagship – The equation of a circle (Maths, ages 15-17; CCSS HSG-GPE.A.1, GCSE A16, A level E). Hands-on on one grid:
   drag a point round a circle and watch Pythagoras give (x − a)² + (y − b)² = r²; move and resize a circle to match an
   equation (signs flip, r is the square root); build an equation from a drawn circle; complete the square on
   x² + y² + 6x − 4y − 3 = 0 with an area picture; and test points inside, on and outside. Not flagunit (trig on the unit
   circle), flagcircp (parts of a circle) or flagpolxy. Data, text and drawing: circleq_art.js. */
(()=>{const K=CQKIT,{sg,br,eqn,PY,RD,WR,CTS,ZN,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,px}=K,M=Math;
/* each wrong challenge option is tagged with its slip */
function slipOf(tag){let m='Write (x − a)² + (y − b)² = r² and check each part against it.';
 if(tag==='sign')m='The signs flip: (x − 5) is zero when x = 5, so the centre is at x = +5. A centre at x = −1 gives (x + 1).';
 if(tag==='rsq')m='The right-hand side is r², not r. Take the square root for the radius: √49 = 7. Square the radius to write the equation.';
 if(tag==='half')m='Halve the coefficient of x: x² − 8x needs (x − 4)², not (x − 8)². Then take away 4² = 16.';
 if(tag==='forget')m='(x − 4)² is x² − 8x + 16, so it has an extra 16. Take that number away again, and move every number to the right side.';
 if(tag==='test')m='Substitute: 4² + 5² = 16 + 25 = 41, and 41 > 36, so the point is outside. Compare with r² = 36, not each coordinate with r.';
 if(tag==='add')m='Distance is not across + up. Use Pythagoras: √(6² + 8²) = √100 = 10.';
 if(tag==='root')m='100 is r². The radius is its square root, √100 = 10.';
 if(tag==='neg')m='Completing the square gives (x + 1)² + y² = 1 − 5 = −4. A sum of squares is never negative, so no point fits: it is not a circle.';
 return m}
VIS.reg('flagcircleq',c=>{
let A,pad,quiz,qi=-1,gen=0,drag=null,G=null;const S={};
const MODE=['pyth','read','write','cts','zone','quiz'],N=7;
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const cl=(v,a,b)=>M.max(a,M.min(b,v));
function say(text,bad){S.say=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);pads();A.redraw();S.goal()}
/* ---- 1: a point and its distance from (1, 0) ---- */
function setP(x,y){S.x=cl(M.round(x),-N+1,N-1);S.y=cl(M.round(y),-N+1,N-1);A.sound.tick();const dx=S.x-PY.a,dy=S.y-PY.b,d2=dx*dx+dy*dy,k=S.x+','+S.y;
 const sum=`(${sg(S.x)} \u2212 1)\u00b2 + ${S.y<0?'('+sg(S.y)+')':S.y}\u00b2 = ${dx*dx} + ${dy*dy} = ${d2}`;
 if(d2===25){const fresh=!S.found[k];S.found[k]=1;A.sound.pop();return say(`${sum}. On the circle${fresh?'':' (found already)'}: distance \u221a25 = 5.`,false)}
 if(M.abs(dx)+M.abs(dy)===5)return say(`${sum}, not 25. Across + up is 5, but the distance is \u221a${d2}, not 5: use Pythagoras, not adding.`,true);
 say(`${sum}, not 25: ${d2<25?'inside':'outside'} the circle.`,d2!==25)}
/* ---- 2: move and resize the circle to (x − 3)² + (y + 1)² = 16 ---- */
function setC(a,b,r){S.a=cl(M.round(a),-4,4);S.b=cl(M.round(b),-4,4);S.r=cl(M.round(r),1,6);A.sound.tick();const at=S.a===RD.a&&S.b===RD.b,rok=S.r===RD.r;
 if(at&&rok){S.matched=1;return say(`Centre (3, \u22121), radius 4: ${eqn(3,-1,16)}. It matches.`,false)}
 if(S.a===-RD.a&&S.b===-RD.b)return say(`Centre (\u22123, 1) gives ${eqn(-3,1,S.r*S.r)}. The signs flip: (x \u2212 3) is zero at x = 3.`,true);
 if(at)return say(`Centre right. Radius ${S.r} gives r\u00b2 = ${S.r*S.r}, but the equation says r\u00b2 = 16, so r = \u221a16 = 4.`,true);
 say(`This circle is ${eqn(S.a,S.b,S.r*S.r)}. Match ${eqn(3,-1,16)}.`,false)}
/* ---- 3: build the equation of the drawn circle ---- */
function pickW(t){const Q=WR.slots[S.slot];if(!Q)return;if(t!==Q[1]){A.sound.miss();S.wrongT=t;
  return say(Q[3]==='rsq'?'The right side is r\u00b2. The radius is 3, so it is 3\u00b2 = 9.':Q[0]==='x part'?'The centre is at x = \u22122, and x \u2212 (\u22122) = x + 2.':'The centre is at y = 3, so the bracket is (y \u2212 3): it is zero when y = 3.',true)}
 S.got.push(t);S.slot++;S.wrongT=null;A.sound.pop();say(S.slot<3?`${Q[0]}: ${t}. Next, the ${WR.slots[S.slot][0]}.`:`(x + 2)\u00b2 + (y \u2212 3)\u00b2 = 9.`,false)}
/* ---- 4: complete the square ---- */
function pickC(i){const T=CTS.stages[S.st];if(!T)return;const [v,tag]=T.t[i];if(tag!=='ok'){A.sound.miss();S.wrongT=v;
  return say(tag==='half'?'Halve the coefficient: half of '+(S.st?'\u22124 is \u22122, so (y \u2212 2)\u00b2':'6 is 3, so (x + 3)\u00b2')+'.':tag==='forget'?(S.st<2?`${v} multiplies out to one extra ${S.st?'4':'9'}. Take it away again.`:'3 is only the number that was there. Move \u22129, \u22124 and \u22123 to the right: 9 + 4 + 3 = 16.'):'Moving a number across the = changes its sign: \u22129 \u2212 4 \u2212 3 on the left is +16 on the right.',true)}
 S.st++;S.wrongT=null;A.sound.pop();say(CTS.lines[S.st-1],false)}
/* ---- 5: inside, on or outside ---- */
function setQ(x,y){S.qx=cl(M.round(x),-N+1,N-1);S.qy=cl(M.round(y),-N+1,N-1);A.sound.tick();const v=(S.qx-ZN.a)**2+(S.qy-ZN.b)**2,z=v<ZN.r2?'in':v===ZN.r2?'on':'out';S.zone[z]=1;
 say(`(${sg(S.qx)} + 1)\u00b2 + (${sg(S.qy)} \u2212 1)\u00b2 = ${v}. ${v} ${v<13?'<':v===13?'=':'>'} 13, so ${z==='in'?'inside':z==='on'?'on the circle':'outside'}.`,false)}
/* ---- drawing ---- */
function banner(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:17,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.say&&!good){const f2=`700 ${s-2}${F}`,r2=wrap(g,S.say,A.W-28,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.3));y+=r2.length*(s-2)*1.3+6}return y}
function layout(y0,room){const size=M.max(120,M.min(A.W-24,A.H-y0-room-8));G={cx:A.W/2,cy:y0+size/2+2,u:size/(2*N)};K.grid(A.ctx,G,N,A.col.dark)}
const pen=()=>A.col.dark?'#93c5fd':SEL,good=()=>A.col.dark?'#86efac':OK;
function tile(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,10);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:EDGE;g.lineWidth=st?3:1.5;g.stroke();const f=`800 ${A.narrow?13:16}${F}`,rows=wrap(g,t,r.w-10,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';
 rows.forEach((s,i)=>g.fillText(s,r.x+r.w/2,r.y+r.h/2+(i-(rows.length-1)/2)*17))}
function row(list,state){const n=list.length,gap=8,w=(A.W-16-gap*(n-1))/n,h=A.narrow?52:46,y=A.H-h-8;S.tiles=list.map((t,i)=>({t,i,x:8+i*(w+gap),y,w,h}));S.tiles.forEach(T=>tile(T,T.t,state(T)))}
function line(t,y,col,size){const g=A.ctx;g.font=`800 ${size||(A.narrow?14:17)}${F}`;g.fillStyle=col||(A.col.dark?LIGHT:INK);g.textAlign='center';g.textBaseline='top';wrap(g,t,A.W-24,g.font).forEach((s,i)=>g.fillText(s,A.W/2,y+i*20))}
function drawPyth(y0){const g=A.ctx,dk=A.col.dark;layout(y0,6);K.ring(g,G,PY.a,PY.b,PY.r,dk?'#64748b':'#94a3b8',1,2);
 Object.keys(S.found).forEach(k=>{const [x,y]=k.split(',').map(Number);K.dot(g,px(G,x,y),good(),7)});K.legs(g,G,PY.a,PY.b,S.x,S.y,dk);const c=px(G,PY.a,PY.b);K.dot(g,c,dk?LIGHT:INK,5);
 const p=px(G,S.x,S.y);K.dot(g,p,pen());S.hand=p;const dx=S.x-PY.a,dy=S.y-PY.b;
 if(dx)K.tag(g,`x \u2212 1 = ${sg(dx)}`,(c.x+p.x)/2,c.y+(dy>=0?16:-16),'#ffffff','#b45309',12);if(dy)K.tag(g,`y = ${sg(dy)}`,p.x+(dx>=0?36:-36),(c.y+p.y)/2,'#ffffff','#0e7490',12);
 K.tag(g,`(${sg(S.x)}, ${sg(S.y)})`,p.x,p.y+(dy>=0?-22:22),dk?'#0f172a':'#ffffff',pen(),12)}
function drawRead(y0){const g=A.ctx,dk=A.col.dark;layout(y0,6);const c=px(G,S.a,S.b);K.ring(g,G,S.a,S.b,S.r,S.matched?good():pen(),0,3);K.dot(g,c,pen(),8);S.hand=c;
 K.tag(g,`centre (${sg(S.a)}, ${sg(S.b)}), r = ${S.r}`,c.x,c.y-22,dk?'#0f172a':'#ffffff',pen(),12)}
function drawWrite(y0){const g=A.ctx,dk=A.col.dark;const part=i=>S.got[i]||'?',txt=`${part(0)} + ${part(1)} = ${part(2)}`;line(txt,y0,S.slot>=3?good():null,A.narrow?16:19);
 layout(y0+28,(A.narrow?52:46)+14);K.ring(g,G,WR.a,WR.b,WR.r,dk?'#fbbf24':'#b45309',0,3);const c=px(G,WR.a,WR.b);K.dot(g,c,dk?LIGHT:INK,5);
 const e=px(G,WR.a+WR.r,WR.b);g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;g.beginPath();g.moveTo(c.x,c.y);g.lineTo(e.x,e.y);g.stroke();K.tag(g,'(\u22122, 3)',c.x,c.y-18,dk?'#0f172a':'#ffffff',dk?LIGHT:INK,12);K.tag(g,'r = 3',(c.x+e.x)/2,c.y+16,'#ffffff','#b45309',12);
 const Q=WR.slots[S.slot];if(Q)row([Q[1],Q[2]].sort(),T=>T.t===S.wrongT?'no':'');else S.tiles=null}
function drawCts(y0){const g=A.ctx,dk=A.col.dark;line(CTS.start,y0);let y=y0+24;for(let i=0;i<S.st;i++){line(CTS.lines[i],y,good(),A.narrow?13:15);y+=A.narrow?38:22}
 const T=CTS.stages[S.st],room=(A.narrow?52:46)+14;
 if(!T){layout(y+4,6);K.ring(g,G,CTS.a,CTS.b,CTS.r,good(),0,3);K.dot(g,px(G,CTS.a,CTS.b),dk?LIGHT:INK,6);S.tiles=null;return}
 line(T.q,y+6,pen(),A.narrow?14:16);y+=A.narrow?52:34;const s=M.min(A.H-y-room-24,A.W*.6,260);
 if(S.st===0&&s>60)K.area(g,A.W/2-s/2+10,y+16,s,dk);else if(s>40){const a=S.st===1?['\u22124','half','\u22122','square','4']:['\u22129','\u22124','\u22123','to the right','+16'];
  a.forEach((t,i)=>K.tag(g,t,A.W/2+(i-2)*M.min(78,(A.W-40)/5),y+s/2,i%2&&S.st===1?(dk?LIGHT:INK):'#ffffff',i%2&&S.st===1?(dk?'#1e293b':'#e2e8f0'):'#7c3aed',13))}
 row(T.t.map(t=>t[0]),R=>R.t===S.wrongT?'no':'')}
function drawZone(y0){const g=A.ctx,dk=A.col.dark;layout(y0,6);const c=px(G,ZN.a,ZN.b);g.fillStyle=dk?'rgba(34,197,94,.14)':'rgba(34,197,94,.12)';g.beginPath();g.arc(c.x,c.y,M.sqrt(ZN.r2)*G.u,0,7);g.fill();
 K.ring(g,G,ZN.a,ZN.b,M.sqrt(ZN.r2),good(),0,3);K.dot(g,c,dk?LIGHT:INK,5);
 ['in','on','out'].forEach((z,i)=>K.tag(g,(S.zone[z]?'\u2713 ':'')+{in:'inside',on:'on',out:'outside'}[z],G.cx-(N-1.2)*G.u,y0+14+i*26,'#0f172a',S.zone[z]?'#bbf7d0':'#e2e8f0',12));
 const p=px(G,S.qx,S.qy);K.dot(g,p,pen());S.hand=p;K.tag(g,`(${sg(S.qx)}, ${sg(S.qy)})`,p.x,p.y-22,dk?'#0f172a':'#ffffff',pen(),12)}
const GOAL={pyth:()=>Object.keys(S.found).length>=4,read:()=>!!S.matched,write:()=>S.slot>=3,cts:()=>S.st>=3,zone:()=>!!(S.zone.in&&S.zone.on&&S.zone.out)};
const ASK={pyth:()=>`Find 4 whole-number points on the circle (${Object.keys(S.found).length} of 4)`,read:()=>`Make this circle: ${eqn(3,-1,16)}`,write:()=>'Build the equation of the orange circle',cts:()=>'Complete the square to find the centre and radius',zone:()=>'Put the point inside, on and outside the circle'};
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#0b1220':'#fcfcfd';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];S.tiles=null;S.hand=null;
 if(m==='quiz'){banner('Challenge: circles and their equations',1);return}const won=GOAL[m]();const y=banner(won?DONE[A.step]:ASK[m](),won);
 ({pyth:drawPyth,read:drawRead,write:drawWrite,cts:drawCts,zone:drawZone})[m](y);A.fx.draw(g)}
/* ---- pointer: drag the point or the centre; tap a tile ---- */
const toU=p=>({x:(p.x-G.cx)/G.u,y:(G.cy-p.y)/G.u});
function down(p){const m=MODE[A.step];const t=(S.tiles||[]).find(q=>hit(p,q));
 if(t){if(m==='write')pickW(t.t);if(m==='cts')pickC(t.i);return false}
 if(!G||!(m==='pyth'||m==='read'||m==='zone'))return false;drag={m};move(p);return true}
function move(p){if(!drag||!G)return;const u=toU(p);if(drag.m==='pyth'){S.x=cl(M.round(u.x),-N+1,N-1);S.y=cl(M.round(u.y),-N+1,N-1)}
 if(drag.m==='read'){S.a=cl(M.round(u.x),-4,4);S.b=cl(M.round(u.y),-4,4)}if(drag.m==='zone'){S.qx=cl(M.round(u.x),-N+1,N-1);S.qy=cl(M.round(u.y),-N+1,N-1)}A.redraw()}
function up(){if(!drag)return;const m=drag.m;drag=null;if(m==='pyth')setP(S.x,S.y);if(m==='read')setC(S.a,S.b,S.r);if(m==='zone')setQ(S.qx,S.qy)}
/* ---- a button for every drag and tap ---- */
function pads(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='pyth'){b('x \u2212 1',()=>setP(S.x-1,S.y));b('x + 1',()=>setP(S.x+1,S.y));b('y \u2212 1',()=>setP(S.x,S.y-1));b('y + 1',()=>setP(S.x,S.y+1))}
 if(m==='read'){b('Centre left',()=>setC(S.a-1,S.b,S.r));b('Centre right',()=>setC(S.a+1,S.b,S.r));b('Centre down',()=>setC(S.a,S.b-1,S.r));b('Centre up',()=>setC(S.a,S.b+1,S.r));b('Radius \u2212 1',()=>setC(S.a,S.b,S.r-1));b('Radius + 1',()=>setC(S.a,S.b,S.r+1))}
 if(m==='write'){const Q=WR.slots[S.slot];if(Q)[Q[1],Q[2]].sort().forEach(t=>b(`${Q[0]}: ${t}`,()=>pickW(t)))}
 if(m==='cts'){const T=CTS.stages[S.st];if(T)T.t.forEach(([v],i)=>b(v,()=>pickC(i)))}
 if(m==='zone'){b('x \u2212 1',()=>setQ(S.qx-1,S.qy));b('x + 1',()=>setQ(S.qx+1,S.qy));b('y \u2212 1',()=>setQ(S.qx,S.qy-1));b('y + 1',()=>setQ(S.qx,S.qy+1))}}
/* ---- challenge ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,order=opts.slice(k).concat(opts.slice(0,k));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipOf(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---- steps ---- */
function reset(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{x:3,y:2,found:{},a:0,b:0,r:2,matched:0,slot:0,got:[],st:0,wrongT:null,qx:-4,qy:-4,zone:{},tiles:null,hand:null,say:null,bad:false,goal:()=>{}})}
function begin(i){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);const k=MODE[i];S.goal=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pads();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const STEPS=[
{h:'Pythagoras makes the circle',p:TXT[0],predict:{q:'A point is 3 across and 4 up from the centre. How far is it from the centre?',opts:['7','5'],ans:1},task:'Find 4 whole-number points on the circle',
 show:()=>play(0,[()=>setP(4,4),()=>setP(6,0),()=>setP(1,5),()=>setP(-2,-4)],600),go:()=>begin(0)},
{h:'Read the centre and radius',p:TXT[1],predict:{q:'Where is the centre of (x \u2212 3)\u00b2 + (y + 1)\u00b2 = 16?',opts:['(\u22123, 1)','(3, \u22121)'],ans:1},task:'Move and resize the circle to match',
 show:()=>play(1,[()=>setC(-3,1,2),()=>setC(3,-1,2),()=>setC(3,-1,3),()=>setC(3,-1,4)],600),go:()=>begin(1)},
{h:'Write the equation',p:TXT[2],task:'Build the equation of the drawn circle',show:()=>play(2,[()=>pickW('(x \u2212 2)\u00b2'),()=>pickW('(x + 2)\u00b2'),()=>pickW('(y \u2212 3)\u00b2'),()=>pickW('9')],650),go:()=>begin(2)},
{h:'Complete the square',p:TXT[3],predict:{q:'x\u00b2 + 6x is written using (x + 3)\u00b2. What else must you do?',opts:['Nothing: they are equal','Take away 9'],ans:1},task:'Find the centre and radius',
 show:()=>play(3,[()=>pickC(2),()=>pickC(0),()=>pickC(0),()=>pickC(0)],700),go:()=>begin(3)},
{h:'Inside, on or outside?',p:TXT[4],task:'Put the point inside, on and outside',show:()=>play(4,[()=>setQ(0,1),()=>setQ(2,3),()=>setQ(4,4)],650),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.8,tall:1.36,draw,onStep:Y=>{quiz.hidden=Y.step!==5;pad.hidden=Y.step===5;pads()},
 init:Y=>{A=Y;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Circle equation lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});pads()}}).start()})})();
