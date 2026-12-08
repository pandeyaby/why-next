/* Flagship – Expanding double brackets (Maths, ages 13-14; NC KS3 algebra, GCSE A4, CCSS A-APR.A.1). Five scenes and a
   challenge: join every term of (x + 3) to every term of (x + 2) and watch four products appear; fill a multiplication
   grid for (x + 4)(x − 3), choosing each product with its sign, then collect; shake hands across (x + 5)(x + 5) to see
   why (x + 5)² is not x² + 25; fill the grid for (2x + 1)(x − 4); and drag x along a number line to catch two wrong
   expansions of (x + 3)(x − 1) that agree with the right one at x = 0. Not flagexp (one multiplier over one bracket),
   flagfact (tiles, factorising) or flagsqr (squares). Data and drawing: dblbr_art.js. */
(()=>{const D=XBKIT,{HS,GR,NC,QS,TXT,DESC,DONE,INK,CARD,YES,NO,RIM,PEN,AMB,PLUM,FN,ss,rbox,fold,bow}=D,M=Math;
/* name the slip behind each wrong challenge option */
function slip(tag){let m='Multiply every term in the first bracket by every term in the second, then collect like terms.';
 if(tag==='two')m='That keeps only first × first and last × last. There are four products: the two middle ones make the x term.';
 if(tag==='add')m='The number term is a product: 4 × 5 = 20, not 4 + 5. The x terms are added: 4x + 5x = 9x.';
 if(tag==='sign')m='Keep each sign with its number: −3 × 7 = −21 and −3x + 7x = +4x; −5 × −2 = +10.';
 if(tag==='sq')m='(x + 6)² is (x + 6)(x + 6), so it has two 6x terms: x² + 12x + 36, not x² + 36.';
 if(tag==='half')m='There are two middle products, 6x and 6x, so the x term is 12x.';
 if(tag==='coef')m='Keep the number in front: 2x × x = 2x², so the answer starts with 2x².';
 if(tag==='xx')m='x × x = x², the area of an x by x square. 2x would be x + x.';
 if(tag==='one')m='Two different expansions can agree at one value. Try x = 1: (1 + 1)(1 + 2) = 6, but 1² + 2 = 3, so she is wrong.';
 return m}
VIS.reg('flagdblbr',c=>{
let A,pad,chal,qi=-1,ver=0,hold=null;const S={};
const MODE=['shake','grid','shake','grid','check','quiz'],WHICH=[0,0,1,1,0,0];
const on=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function speak(t,bad){S.line=t;S.bad=!!bad;c.say(t);A.cv.setAttribute('aria-label',t);A.sound[bad?'miss':'pop']();keys();A.redraw();S.goal()}
/* ---- handshakes: term i of bracket A with term j of bracket B ---- */
function shake(i,j){const H=HS[WHICH[A.step]];const k=i*2+j;if(S.pairs.includes(k))return speak(`${H.P[k][0]} is done already. Find a pair you have not joined.`,true);
 S.pairs.push(k);const left=4-S.pairs.length;speak(`${H.P[k][0]} = ${H.P[k][1]}.${left?` ${left} more to go.`:` All four: ${H.sum} = ${H.end}. ${H.check}`}`,false)}
function sameSide(){speak('Join a term in the first bracket to a term in the second. Terms in the same bracket are added, not multiplied.',true)}
/* ---- grid: choose a box, then its product; then collect ---- */
function box(k){const G=GR[WHICH[A.step]];if(S.fill[k]!=null)return speak(`That box is done: ${G.cells[k].ask} = ${G.done[k]}.`,false);S.at=k;S.wrong=null;speak(`Box ${G.cells[k].ask}: choose its product.`,false)}
function choose(i){const G=GR[WHICH[A.step]];if(S.collected)return;
 if(S.at==null){const all=S.fill.every(v=>v!=null);if(!all)return speak('Tap an empty box first.',true);const [t,why]=G.collect[i];if(why){S.wrong=t;return speak(why,true)}S.collected=true;S.wrong=null;return speak(G.final,false)}
 const cell=G.cells[S.at],[t,why]=cell.o[i];if(why){S.wrong=t;return speak(why,true)}S.fill[S.at]=t;S.wrong=null;S.at=S.fill.findIndex(v=>v==null);if(S.at<0)S.at=null;
 speak(`${cell.ask} = ${t}.`+(S.at==null?' Now collect the like terms.':''),false)}
/* ---- number check ---- */
function setX(v){S.x=M.max(NC.lo,M.min(NC.hi,M.round(v)));A.sound.tick();const L=NC.f(S.x),bad=NC.c.filter(k=>!k.ok&&k.f(S.x)!==L);bad.forEach(k=>{S.caught[k.t]=1});
 const all=NC.c.every(k=>k.ok||S.caught[k.t]);
 speak(`x = ${ss(S.x)}: (x + 3)(x − 1) = ${ss(L)}. `+(bad.length?bad.map(k=>`${k.t} gives ${ss(k.f(S.x))}, so it is wrong`).join('; ')+'.':'All three give the same value here, so this x cannot tell them apart. Try another.')+(all?' Both wrong ones are caught.':''),false)}
/* ---- drawing ---- */
const dark=()=>A.col.dark,txt=()=>dark()?'#f1f5f9':INK,blu=()=>dark()?'#93c5fd':PEN,grn=()=>dark()?'#86efac':YES,rd=()=>dark()?'#fca5a5':NO;
function top(t,won){const g=A.ctx,s=A.narrow?15:17;g.font=`800 ${s}${FN}`;const r=fold(g,t,A.W-36),lh=s*1.3,h=r.length*lh+14;
 g.fillStyle=won?(dark()?'#14532d':'#dcfce7'):(dark()?'#1e293b':CARD);rbox(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=won?YES:RIM;g.lineWidth=won?2.5:1.2;g.stroke();
 g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';r.forEach((q,i)=>g.fillText(q,18,15+i*lh));let y=8+h+8;
 if(S.line){const f=s-2;g.font=`700 ${f}${FN}`;const rr=fold(g,S.line,A.W-28).slice(0,4);g.fillStyle=S.bad?rd():grn();rr.forEach((q,i)=>g.fillText(q,14,y+i*f*1.3));y+=rr.length*f*1.3+8}return y}
function say(t,x,y,size,col,align){const g=A.ctx;g.font=`800 ${size}${FN}`;g.fillStyle=col||txt();g.textAlign=align||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function drawShake(y){const g=A.ctx,H=HS[WHICH[A.step]],sz=A.narrow?24:30;g.font=`800 ${sz}${FN}`;const pad2=14,hgt=sz*1.7,par=g.measureText('(').width+4;
 const items=[['(',0],[H.A[0],'a0'],[H.A[1],'a1'],[')(',0],[H.B[0],'b0'],[H.B[1],'b1'],[')',0]];
 const widths=items.map(([t,k])=>k?g.measureText(t).width+pad2*2:g.measureText(t).width+6),tot=widths.reduce((s,w)=>s+w+6,0);let x=(A.W-tot)/2;const yy=y+72;
 S.terms=[];items.forEach(([t,k],n)=>{const w=widths[n];if(k){const R={k,x,y:yy,w,h:hgt},picked=S.pick===k;g.fillStyle=picked?(dark()?'#1e3a8a':'#dbeafe'):(dark()?'#1e293b':CARD);rbox(g,x,yy,w,hgt,12);g.fill();
  g.strokeStyle=picked?blu():RIM;g.lineWidth=picked?3:1.5;g.stroke();say(t,x+w/2,yy+hgt/2,sz,k[0]==='a'?(dark()?'#fcd34d':AMB):(dark()?'#c4b5fd':PLUM));S.terms.push(R)}else say(t,x+w/2,yy+hgt/2,sz);x+=w+6});
 const T=k=>S.terms.find(r=>r.k===k);S.pairs.forEach(p=>{const i=p>>1,j=p&1;bow(g,T('a'+i),T('b'+j),(i+j)%2===0,grn(),3)});
 if(hold&&hold.p&&hold.from){const a=T(hold.from);g.strokeStyle=blu();g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.moveTo(a.x+a.w/2,a.y+a.h/2);g.lineTo(hold.p.x,hold.p.y);g.stroke();g.setLineDash([])}
 let ly=yy+hgt+64;const fs=A.narrow?15:18;S.pairs.forEach((p,n)=>{say(`${H.P[p][0]} = ${H.P[p][1]}`,A.W/2,ly+n*(fs+10),fs)});ly+=4*(fs+10)+6;
 if(S.pairs.length===4)say(`${H.sum} = ${H.end}`,A.W/2,M.min(ly,A.H-20),A.narrow?16:20,grn())}
function drawGrid(y){const g=A.ctx,G=GR[WHICH[A.step]],tilesH=A.narrow?54:46,room=A.H-y-tilesH-30,cell=M.max(54,M.min((A.W-90)/2,(room-40)/2,150)),hw=M.min(60,cell*.6),gw=hw+cell*2,x0=(A.W-gw)/2,y0=y+6;
 const fs=A.narrow?18:22;say('×',x0+hw/2,y0+hw/2,fs,dark()?'#cbd5e1':'#475569');
 G.top.forEach((t,i)=>say(t,x0+hw+cell*i+cell/2,y0+hw/2,fs,dark()?'#fcd34d':AMB));G.side.forEach((t,i)=>say(t,x0+hw/2,y0+hw+cell*i+cell/2,fs,dark()?'#c4b5fd':PLUM));
 S.cells=[];for(let r=0;r<2;r++)for(let q=0;q<2;q++){const k=r*2+q,R={k,x:x0+hw+cell*q,y:y0+hw+cell*r,w:cell,h:cell},f=S.fill[k],here=S.at===k;
  g.fillStyle=f!=null?(dark()?'#14532d':'#dcfce7'):here?(dark()?'#1e3a8a':'#dbeafe'):(dark()?'#0f172a':CARD);g.fillRect(R.x,R.y,cell,cell);g.strokeStyle=here?blu():(dark()?'#475569':RIM);g.lineWidth=here?3:1.5;g.strokeRect(R.x,R.y,cell,cell);
  say(f!=null?f:here?'?':'',R.x+cell/2,R.y+cell/2,A.narrow?20:24,f!=null?txt():blu());S.cells.push(R)}
 const ty=A.H-tilesH-8;let opts=null;if(S.at!=null)opts=G.cells[S.at].o.map(o=>o[0]);else if(S.fill.every(v=>v!=null)&&!S.collected)opts=G.collect.map(o=>o[0]);
 if(S.collected)say(G.final,A.W/2,ty+tilesH/2,A.narrow?15:18,grn());
 S.tiles=opts?opts.map((t,i)=>{const n=opts.length,gap=8,w=(A.W-16-gap*(n-1))/n,R={i,x:8+i*(w+gap),y:ty,w,h:tilesH},bad=t===S.wrong;g.fillStyle=bad?(dark()?'#450a0a':'#fee2e2'):(dark()?'#1e293b':CARD);rbox(g,R.x,R.y,w,tilesH,10);g.fill();
  g.strokeStyle=bad?NO:RIM;g.lineWidth=bad?3:1.5;g.stroke();g.font=`800 ${A.narrow?15:17}${FN}`;const r=fold(g,t,w-10);g.fillStyle=txt();g.textAlign='center';g.textBaseline='middle';r.forEach((s,j)=>g.fillText(s,R.x+w/2,R.y+tilesH/2+(j-(r.length-1)/2)*18));return R}):[]}
function drawCheck(y){const g=A.ctx,L=NC.f(S.x),fs=A.narrow?16:19,row=fs+20;let yy=y+10;say(`x = ${ss(S.x)}`,A.W/2,yy,A.narrow?22:26,blu());yy+=row+4;
 say(`${NC.show} = ${ss(L)}`,A.W/2,yy,fs);yy+=row+6;
 NC.c.forEach(k=>{const v=k.f(S.x),same=v===L,R={x:16,y:yy-row/2+2,w:A.W-32,h:row-4};g.fillStyle=S.caught[k.t]?(dark()?'#450a0a':'#fee2e2'):(dark()?'#1e293b':CARD);rbox(g,R.x,R.y,R.w,R.h,10);g.fill();g.strokeStyle=same?RIM:NO;g.lineWidth=same?1.2:2.5;g.stroke();
  say(`${k.t} = ${ss(v)}`,R.x+12,yy,fs,txt(),'left');say(S.caught[k.t]?'\u2717 caught':same?'matches here':'differs',R.x+R.w-12,yy,A.narrow?13:15,S.caught[k.t]?rd():same?(dark()?'#cbd5e1':'#334155'):rd(),'right');yy+=row+4});
 const ly=M.min(A.H-44,yy+30),x0=30,x1=A.W-30,u=(x1-x0)/(NC.hi-NC.lo);S.line0={ly,x0,u};g.strokeStyle=dark()?'#94a3b8':'#475569';g.lineWidth=2;g.beginPath();g.moveTo(x0,ly);g.lineTo(x1,ly);g.stroke();
 for(let v=NC.lo;v<=NC.hi;v++){const px=x0+(v-NC.lo)*u;g.beginPath();g.moveTo(px,ly-7);g.lineTo(px,ly+7);g.stroke();say(ss(v),px,ly+20,A.narrow?12:14,dark()?'#cbd5e1':'#334155')}
 const px=x0+(S.x-NC.lo)*u;g.fillStyle=blu();g.beginPath();g.arc(px,ly,12,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();S.knob={x:px-22,y:ly-22,w:44,h:44}}
const GOAL={shake:()=>S.pairs.length===4,grid:()=>!!S.collected,check:()=>NC.c.every(k=>k.ok||S.caught[k.t])};
const ASK={shake:()=>`Join every term to every term (${S.pairs.length} of 4)`,grid:()=>S.fill.every(v=>v!=null)?'Collect the like terms':'Fill the four boxes of the grid',check:()=>'Find a value of x that catches both wrong expansions'};
function draw(){const g=A.ctx;g.fillStyle=dark()?'#0b1220':'#fcfcfd';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];S.terms=[];S.cells=[];S.tiles=[];S.knob=null;
 if(m==='quiz'){const y=top('Challenge: expanding double brackets',1);if(S.q)say(S.q,A.W/2,y+30,A.narrow?16:20);if(S.g)qgrid(y+(S.q?64:20));return}
 const won=GOAL[m]();const y=top(won?DONE[A.step]:ASK[m](),won);({shake:drawShake,grid:drawGrid,check:drawCheck})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='shake'){const t=S.terms.find(r=>on(p,r));if(!t)return false;if(S.pick&&S.pick!==t.k){finish(S.pick,t.k);return false}hold={from:t.k,p};S.pick=t.k;A.redraw();return true}
 if(m==='grid'){const cl=S.cells.find(r=>on(p,r));if(cl){box(cl.k);return false}const t=S.tiles.find(r=>on(p,r));if(t)choose(t.i);return false}
 if(m==='check'&&S.line0){hold={x:1};move(p);return true}return false}
function move(p){if(!hold)return;if(hold.x){const L=S.line0;S.x=M.max(NC.lo,M.min(NC.hi,M.round((p.x-L.x0)/L.u+NC.lo)));A.redraw();return}hold.p=p;A.redraw()}
function up(p){if(!hold)return;const H=hold;hold=null;if(H.x){setX(S.x);return}const t=S.terms.find(r=>on(p,r));if(t&&t.k!==H.from){finish(H.from,t.k)}else A.redraw()}
function finish(a,b){S.pick=null;if(a[0]===b[0])return sameSide();const i=+(a[0]==='a'?a:b)[1],j=+(a[0]==='b'?a:b)[1];shake(i,j)}
/* ---- buttons for every drag and tap ---- */
function keys(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='shake'){const H=HS[WHICH[A.step]];for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(!S.pairs.includes(i*2+j))b(`Join ${H.A[i]} and ${H.B[j]}`,()=>shake(i,j))}
 if(m==='grid'){const G=GR[WHICH[A.step]];G.cells.forEach((q,k)=>{if(S.fill[k]==null&&S.at!==k)b('Box '+q.ask,()=>box(k))});
  if(S.at!=null)G.cells[S.at].o.forEach((o,i)=>b(`${G.cells[S.at].ask} = ${o[0]}`,()=>choose(i)));else if(S.fill.every(v=>v!=null)&&!S.collected)G.collect.forEach((o,i)=>b('Answer: '+o[0],()=>choose(i)))}
 if(m==='check'){b('x \u2212 1',()=>setX(S.x-1));b('x + 1',()=>setX(S.x+1))}}
/* ---- challenge grid: the four boxes stay hidden until an answer is chosen ---- */
function qgrid(y){const g=A.ctx,t=S.g.split('|'),cw=M.min(130,(A.W-90)/2),ch=M.min(70,cw*.6),x0=(A.W-2*cw)/2+18,f=A.narrow?17:21;
 say('\u00d7',x0-30,y+16,f,blu());for(let i=0;i<2;i++){say(t[i],x0+cw*i+cw/2,y+16,f,blu());say(t[2+i],x0-30,y+36+ch*i+ch/2,f,blu())}
 for(let k=0;k<4;k++){const cx=x0+cw*(k%2),cy=y+36+ch*(k>>1);g.fillStyle=S.rev?(dark()?'#14532d':'#dcfce7'):(dark()?'#1e293b':CARD);g.fillRect(cx,cy,cw,ch);g.strokeStyle=RIM;g.lineWidth=1.2;g.strokeRect(cx,cy,cw,ch);
  say(S.rev?t[4+k]:'?',cx+cw/2,cy+ch/2,f,S.rev?txt():(dark()?'#94a3b8':'#475569'))}
 if(!S.rev)say('Choose an answer to open the boxes.',A.W/2,y+56+2*ch,A.narrow?13:15,txt())}
/* ---- challenge ---- */
function ask(){qi++;const Q=QS[qi%QS.length];S.q=Q.q.length<34?Q.q:null;S.g=Q.g||null;S.rev=false;S.line=null;const opts=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,ord=opts.slice(k).concat(opts.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 ord.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const m=ok?`Yes: ${a}.`:slip(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m);S.line=m;S.bad=!ok;S.rev=true;A.redraw()}
/* ---- steps ---- */
function clear(){ver++;hold=null;for(const k in S)delete S[k];Object.assign(S,{pairs:[],pick:null,fill:[null,null,null,null],at:0,wrong:null,collected:false,x:0,caught:{},terms:[],cells:[],tiles:[],line:null,bad:false,goal:()=>{}})}
function enter(i){clear();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);const k=MODE[i];S.goal=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};keys();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const v=ver;acts.forEach((f,j)=>setTimeout(()=>{if(v===ver)f()},(j+1)*gap))}
const STEPS=[
{h:'Every term with every term',p:TXT[0],predict:{q:'To expand (x + 3)(x + 2), how many multiplications do you need?',opts:['2: first with first, last with last','4: every term with every term'],ans:1},task:'Join all four pairs of terms',
 show:()=>play(0,[()=>shake(0,0),()=>shake(0,1),()=>shake(1,0),()=>shake(1,1)],650),go:()=>enter(0)},
{h:'The grid method',p:TXT[1],predict:{q:'In the grid for (x + 4)(x − 3), what goes in the 4-by-−3 box?',opts:['+12','\u221212'],ans:1},task:'Fill the grid, then collect like terms',
 show:()=>play(1,[()=>choose(1),()=>choose(0),()=>choose(0),()=>choose(1),()=>choose(0),()=>choose(0),()=>choose(1),()=>choose(0)],600),go:()=>enter(1)},
{h:'Squaring a bracket',p:TXT[2],predict:{q:'What is (x + 5)²?',opts:['x\u00b2 + 25','x\u00b2 + 10x + 25'],ans:1},task:'Join all four pairs for (x + 5)(x + 5)',
 show:()=>play(2,[()=>shake(0,0),()=>shake(0,1),()=>shake(1,0),()=>shake(1,1)],650),go:()=>enter(2)},
{h:'A number in front of x',p:TXT[3],task:'Fill the grid for (2x + 1)(x \u2212 4), then collect',show:()=>play(3,[()=>choose(2),()=>choose(0),()=>choose(0),()=>choose(0),()=>choose(0),()=>choose(1),()=>choose(0)],600),go:()=>enter(3)},
{h:'Check with a number',p:TXT[4],task:'Catch both wrong expansions',show:()=>play(4,[()=>setX(0),()=>setX(2)],900),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.3,draw,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Double brackets lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});keys()}}).start()})})();
