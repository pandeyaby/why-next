/* Flagship – The chain rule (Mathematics, Calculus, ages 17-18). Five scenes: drag x along linked number lines
   (u = 3x, y = 4u) and see the rates multiply; tap the inner function in five composites; build three derivatives
   from outer-derivative and inner-derivative cards; combine an outer f(u) and inner g(x), drag a point along y =
   f(g(x)) and see that only f′(g(x))·g′(x) gives the tangent and the measured slope; and run the rule backwards
   from a derivative to its function. Every drag or tap has a button twin and every result is read out. Data and
   sources: chainr_art.js. */
(()=>{const {HUE,FONT,RATES,SPOT,OUTNAME,BUILD,OUTS,INS,BACK,HEAD,TELL,WON,QS,slipFor}=CRKIT;
VIS.reg('flagchainr',c=>{
let A,ctl,ch,qk=-1,ep=0,drag=null,zones=[],plot=null;const W={};
const ORDER=['rates','spot','build','check','back','chal'];
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,hit=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,now=()=>ORDER[A.step];
const f2=v=>Math.abs(v)<5e-3?'0':(Math.round(v*100)/100).toString();
/* say it, show it, label the canvas, refresh buttons, then see if the task is complete */
function say(t,bad){W.msg=t;W.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pads();A.redraw();W.check()}
/* card slips: one message per documented mistake */
function slipCard(tag){let m='Not this one. Outer derivative with the inside kept, times the inner derivative.';
 if(tag==='keep')m='That is the inner function itself. Multiply by its derivative, not by the inside.';
 if(tag==='const')m='The derivative of 3x + 2 is 3: the constant 2 differentiates to 0, the 3x to 3.';
 if(tag==='half')m='The derivative of x\u00B2 is 2x, not 2: the power comes down and the power drops by 1.';
 if(tag==='integ')m='Raising the power and dividing is integrating. Differentiating brings the 5 down and lowers the power to 4.';
 if(tag==='swap'||tag==='epow'||tag==='inside'||tag==='sign'||tag==='forgot')m=slipFor(tag);
 if(tag==='power')m='Check the power: differentiating lowers it by 1, so the function had a power one higher than the derivative.';
 if(tag==='factor')m='Differentiate it and compare: that candidate gives an extra factor, so it is not the original.';
 if(tag==='same')m='Differentiating e^(3x) brings out a 3, so 3e^(3x) itself would give 9e^(3x).';
 if(tag==='divide')m='Dividing by 3 would cancel the 3 that the chain rule brings out, leaving e^(3x), not 3e^(3x).';
 return m}
/* ---- scene actions ---- */
function setX(v){const [a,b]=RATES[W.pair];const x=Math.max(0,Math.min(3,Math.round(v*4)/4)),dx=x-W.x0;W.x=x;if(dx){W.moved[W.pair]=1;W.x0=x}
 say(`x = ${x}, u = ${a}x = ${f2(a*x)}, y = ${b}u = ${f2(a*b*x)}.${dx?` x moved ${f2(dx)}, u moved ${f2(a*dx)}, y moved ${f2(a*b*dx)}: ${b} \u00D7 ${a} = ${a*b} times as much.`:''}`)}
function swapPair(){W.pair=1-W.pair;W.x=W.x0=0;const [a,b]=RATES[W.pair];say(`New links: u = ${a}x and y = ${b}u. Move x again.`)}
function spot(r,k){const [t,inner]=SPOT[r][k];if(inner){W.found[r]=1;return say(`\u2713 ${t} is the inner function; the outer is ${OUTNAME[r]}. ${Object.keys(W.found).length} of ${SPOT.length}.`)}
 say(`${t.trim()} belongs to the outer function, ${OUTNAME[r]}. The inner function is what it is applied to.`,true)}
function card(side,k){const B=BUILD[W.bi];if(!B)return;const [t,tag]=B[side][k];
 if(tag)return say(`${t}: ${slipCard(tag)}`,true);W.pick[side]=t;
 if(W.pick.o&&W.pick.i){W.built[W.bi]=1;const m=`\u2713 d/dx ${B.f} = ${W.pick.o} \u00D7 ${W.pick.i} = ${B.ans}.`;W.bi++;W.pick={};return say(m)}
 say(`\u2713 ${side==='o'?'dy/du':'du/dx'} = ${t}. Now the ${side==='o'?'inner':'outer'} derivative.`)}
function choose(kind,k){W[kind]=k;W.pairs[W.out+'/'+W.inn]=1;report()}
function report(){const F=OUTS[W.out],G=INS[W.inn],x=W.px,u=G[1](x),fo=F[2](u),gi=G[2](x),h=5e-4,num=(F[1](G[1](x+h))-F[1](G[1](x-h)))/(2*h);
 say(`y = ${F[0].replace('u','('+G[0]+')')} at x = ${f2(x)}: f\u2032(g(x)) \u00D7 g\u2032(x) = ${f2(fo)} \u00D7 ${f2(gi)} = ${f2(fo*gi)}; measured slope ${f2(num)}; without \u00D7 g\u2032(x): ${f2(fo)}. ${Object.keys(W.pairs).length} of 3 pairs tried.`)}
function back(k){const B=BACK[W.ri];if(!B)return;const [t,tag]=B.c[k];if(tag)return say(`${t}: ${slipCard(tag)}`,true);W.solved[W.ri]=1;W.ri++;say(`\u2713 d/dx ${t} = ${B.d}. ${W.ri} of ${BACK.length}.`)}
/* ---- drawing ---- */
function panel(r,fill,line,lw){A.paint.rrect(r.x,r.y,r.w,r.h,Math.min(10,r.w/2,r.h/2));X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||2;X().stroke()}}
function put(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=X(),r=[];k.font=`700 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=r.length;if(n&&k.measureText(r[n-1]+' '+s).width<=w)r[n-1]+=' '+s;else r.push(s)});return r}
function header(t,won){const px=A.narrow?15:17,r=lines(t,A.W-40,px),h=r.length*(px+6)+14;panel({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);
 r.forEach((s,i)=>put(s,20,13+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(W.msg&&!won){lines(W.msg,A.W-28,px-2).slice(0,4).forEach(s=>{put(s,14,y+px/2,px-2,W.bad?hue('bad'):hue('ok'),'left',700);y+=px+2});y+=4}return y}
function cardRow(y,items,state,tagkey,lbl){const n=items.length,g=8,w=(A.W-28-g*(n-1))/n,h=50;if(lbl)put(lbl,14,y-12,14,hue('dim'),'left',800);
 items.forEach((it,k)=>{const r={x:14+k*(w+g),y,w,h},on=state===it[0];panel(r,on?hue('okbg'):hue('card'),on?hue('ok'):hue('edge'),on?3:2);
  const px=lines(it[0],w-10,17).length>1?14:17;put(it[0],r.x+w/2,r.y+h/2,px,null,'center',800);zones.push({...r,[tagkey]:k})});return y+h}
const PAINT={
 rates(y){const [a,b]=RATES[W.pair],L=[['x',3,hue('xx'),W.x],['u',3*a,hue('uu'),a*W.x],['y',3*a*b,hue('yy'),a*b*W.x]],x0=44,x1=A.W-24,gap=A.narrow?96:84;
  L.forEach(([n,max,col,v],j)=>{const ly=y+30+j*gap,k=X(),px=t=>x0+t/max*(x1-x0);k.strokeStyle=hue('edge');k.lineWidth=2;k.beginPath();k.moveTo(x0,ly);k.lineTo(x1,ly);k.stroke();
   const step=max/6;for(let t=0;t<=max+1e-9;t+=step){k.beginPath();k.moveTo(px(t),ly-6);k.lineTo(px(t),ly+6);k.stroke();put(f2(t),px(t),ly+18,12,hue('dim'),'center',600)}
   put(n,14,ly,22,col,'left',800);A.paint.ball(px(v),ly,j?9:13,col);put(f2(v),px(v),ly-22,15,col,'center',800);if(!j)zones.push({x:x0-14,y:ly-26,w:x1-x0+28,h:52,line:1,px0:x0,px1:x1})});
  const fy=y+30+3*gap-10;put(`u = ${a}x, so du/dx = ${a}.  y = ${b}u, so dy/du = ${b}.`,14,fy,A.narrow?14:16,hue('ink'),'left',700);
  put(`dy/dx = ${b} \u00D7 ${a} = ${a*b}`,14,fy+26,A.narrow?20:24,hue('yy'),'left',800);put(`Links tried: ${RATES.map((_,i)=>W.moved[i]?'\u2713':'\u25CB').join(' ')}`,14,fy+54,14,hue('dim'),'left',800)},
 spot(y){const px=A.narrow?22:26,rh=A.narrow?58:54;SPOT.forEach((row,r)=>{const k=X(),ry=y+6+r*rh;k.font=`800 ${px}${FONT}`;let tot=row.reduce((s,[t])=>s+k.measureText(t).width+18,0),x=(A.W-tot)/2;
  row.forEach(([t,inner],j)=>{const w=k.measureText(t).width+14,rr={x,y:ry,w,h:rh-10},f=W.found[r]&&inner;panel(rr,f?hue('inbg'):hue('card'),f?hue('uu'):hue('edge'),f?3:1);
   put(t,x+7,ry+(rh-10)/2,px,f?hue('uu'):hue('ink'),'left',800);zones.push({...rr,sr:r,sk:j});x+=w+4});if(W.found[r])put('\u2713',A.W-24,ry+(rh-10)/2,20,hue('ok'),'center',800)})},
 build(y){const B=BUILD[W.bi];if(!B){put('All three built:',14,y+14,16,hue('ink'),'left',800);BUILD.forEach((b,i)=>put(`d/dx ${b.f} = ${b.ans}`,14,y+44+i*30,A.narrow?16:19,hue('ok'),'left',800));return}
  put(`y = ${B.f}`,A.W/2,y+16,A.narrow?24:28,null,'center',800);put(`inner u = ${B.u}`,A.W/2,y+46,15,hue('uu'),'center',800);
  let yy=cardRow(y+92,B.o,W.pick.o,'co','dy/du (outer derivative, inside kept):');yy=cardRow(yy+40,B.i,W.pick.i,'ci','du/dx (inner derivative):');
  put(`dy/dx = ${W.pick.o||'?'} \u00D7 ${W.pick.i||'?'}`,14,yy+30,A.narrow?16:19,hue('yy'),'left',800);put(`Built: ${BUILD.map((_,i)=>W.built[i]?'\u2713':'\u25CB').join(' ')}`,14,yy+58,14,hue('dim'),'left',800)},
 check(y){const tw=(A.W-28-16)/3;[['out',OUTS,'f(u)'],['inn',INS,'g(x)']].forEach(([kind,L,lab],row)=>{put(lab,14,y+8+row*56,13,hue('dim'),'left',800);
   L.forEach((it,k)=>{const r={x:14+k*(tw+8),y:y+16+row*56,w:tw,h:36},on=W[kind]===k;panel(r,on?hue('inbg'):hue('card'),on?hue('uu'):hue('edge'),on?3:1.5);put(it[0],r.x+tw/2,r.y+18,16,null,'center',800);zones.push({...r,kind,k})})});
  const F=OUTS[W.out],G=INS[W.inn],g={x:40,y:y+124,w:A.W-56,h:A.H-y-124-60},fx=x=>F[1](G[1](x)),xs=[];for(let i=0;i<=120;i++)xs.push(-1.5+3*i/120);
  const ys=xs.map(fx);let lo=Math.min(...ys),hi=Math.max(...ys);if(hi-lo<1){lo-=.5;hi+=.5}const pad=(hi-lo)*.12;lo-=pad;hi+=pad;
  const sx=x=>g.x+(x+1.5)/3*g.w,sy=v=>g.y+g.h-(v-lo)/(hi-lo)*g.h,k=X();panel(g,hue('card'),hue('edge'),1);k.save();k.beginPath();k.rect(g.x,g.y,g.w,g.h);k.clip();
  k.strokeStyle=hue('grid');k.lineWidth=1;[-1,0,1].forEach(t=>{k.beginPath();k.moveTo(sx(t),g.y);k.lineTo(sx(t),g.y+g.h);k.stroke()});
  k.strokeStyle=hue('xx');k.lineWidth=3;k.beginPath();xs.forEach((x,i)=>i?k.lineTo(sx(x),sy(ys[i])):k.moveTo(sx(x),sy(ys[i])));k.stroke();
  const x=W.px,y0=fx(x),u=G[1](x),mr=F[2](u)*G[2](x),mw=F[2](u),seg=(m,col,dash)=>{k.strokeStyle=col;k.lineWidth=3;k.setLineDash(dash);k.beginPath();k.moveTo(sx(x-.6),sy(y0-.6*m));k.lineTo(sx(x+.6),sy(y0+.6*m));k.stroke();k.setLineDash([])};
  seg(mw,hue('bad'),[8,6]);seg(mr,hue('ok'),[]);k.restore();A.paint.ball(sx(x),sy(y0),9,hue('yy'));
  [-1,0,1].forEach(t=>put(String(t),sx(t),g.y+g.h+12,12,hue('dim'),'center',600));
  put(`y = ${F[0].replace('u','('+G[0]+')')}`,g.x+8,g.y+14,15,hue('ink'),'left',800);
  put('solid: f\u2032(g(x))\u00B7g\u2032(x)',14,g.y+g.h+32,13,hue('ok'),'left',800);put('dashed: f\u2032(g(x)) only',A.W-14,g.y+g.h+32,13,hue('bad'),'right',800);
  plot={g,sx,inv:p=>(p.x-g.x)/g.w*3-1.5};zones.push({...g,plot:1})},
 back(y){const B=BACK[W.ri];if(!B){put('All four traced back.',14,y+14,16,hue('ok'),'left',800);BACK.forEach((b,i)=>put(`${b.c.find(q=>!q[1])[0]}  \u2192  ${b.d}`,14,y+44+i*30,A.narrow?16:19,hue('ink'),'left',800));return}
  put('Derivative:',A.W/2,y+14,14,hue('dim'),'center',800);put(B.d,A.W/2,y+46,A.narrow?26:30,hue('yy'),'center',800);put('It came from:',A.W/2,y+86,14,hue('dim'),'center',800);
  B.c.forEach((it,k)=>{const r={x:30,y:y+102+k*62,w:A.W-60,h:52};panel(r,hue('card'),hue('edge'),2);put(it[0],A.W/2,r.y+26,A.narrow?20:22,null,'center',800);zones.push({...r,bk:k})});
  put(`Traced: ${BACK.map((_,i)=>W.solved[i]?'\u2713':'\u25CB').join(' ')}`,14,y+102+3*62+18,14,hue('dim'),'left',800)}};
const DONE={rates:()=>RATES.every((_,i)=>W.moved[i]),spot:()=>SPOT.every((_,r)=>W.found[r]),build:()=>BUILD.every((_,i)=>W.built[i]),check:()=>Object.keys(W.pairs).length>=3,back:()=>BACK.every((_,i)=>W.solved[i])};
function render(){zones=[];plot=null;X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const s=now();
 if(s==='chal'){const y=header('Challenge: outer derivative with the inside kept, times the inner derivative.',1);put('dy/dx = dy/du \u00D7 du/dx',A.W/2,y+(A.H-y)/2,A.narrow?22:32,hue('uu'),'center',800);return}
 const won=DONE[s]();PAINT[s](header(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(X())}
/* pointer: drag x on its line or the point on the graph; tap pieces, cards and choices */
function down(p){const z=[...zones].reverse().find(q=>hit(p,q));if(!z)return false;
 if(z.sr!=null){spot(z.sr,z.sk);return false}if(z.co!=null){card('o',z.co);return false}if(z.ci!=null){card('i',z.ci);return false}
 if(z.kind){choose(z.kind,z.k);return false}if(z.bk!=null){back(z.bk);return false}
 if(z.line){drag={line:z};move(p);return true}if(z.plot){drag={plot:1};move(p);return true}return false}
function move(p){if(!drag)return;if(drag.line){const L=drag.line;W.x=Math.max(0,Math.min(3,Math.round((p.x-L.px0)/(L.px1-L.px0)*3*4)/4))}
 else if(plot)W.px=Math.max(-1.4,Math.min(1.4,Math.round(plot.inv(p)*20)/20));A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;d.line?setX(W.x):report()}
/* buttons for everything the canvas does */
function pads(){if(!ctl)return;ctl.innerHTML='';const s=now(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s==='rates'){b('x \u2212 1',()=>setX(W.x-1));b('x + 1',()=>setX(W.x+1));b('Switch links',swapPair)}
 if(s==='spot'){const r=SPOT.findIndex((_,j)=>!W.found[j]);if(r>=0)SPOT[r].forEach(([t],k)=>b(`Row ${r+1}: ${t.trim()}`,()=>spot(r,k)))}
 if(s==='build'&&BUILD[W.bi]){const B=BUILD[W.bi];if(!W.pick.o)B.o.forEach(([t],k)=>b(`dy/du = ${t}`,()=>card('o',k)));else B.i.forEach(([t],k)=>b(`du/dx = ${t}`,()=>card('i',k)))}
 if(s==='check'){OUTS.forEach(([t],k)=>b(`f(u) = ${t}`,()=>choose('out',k)));INS.forEach(([t],k)=>b(`g(x) = ${t}`,()=>choose('inn',k)));b('Point left',()=>{W.px=Math.max(-1.4,W.px-.25);report()});b('Point right',()=>{W.px=Math.min(1.4,W.px+.25);report()})}
 if(s==='back'&&BACK[W.ri])BACK[W.ri].c.forEach(([t],k)=>b(`From ${t}`,()=>back(k)))}
/* challenge */
function quiz(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 ch.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=ch.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,a){ch.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=ch.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(t)}
/* steps */
function wipe(){ep++;drag=null;for(const k in W)delete W[k];Object.assign(W,{pair:0,x:0,x0:0,moved:{},found:{},bi:0,pick:{},built:{},out:0,inn:0,px:1,pairs:{},ri:0,solved:{},msg:null,bad:false,check:()=>{}})}
function enter(i){wipe();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=ORDER[i];if(s==='check')W.pairs['0/0']=1;
 W.check=()=>{if(A.step===i&&!A.isDone&&DONE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};pads();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=ep;acts.forEach((f,n)=>setTimeout(()=>{if(e===ep)f()},(n+1)*ms))}
const right=L=>L.findIndex(([,t])=>!t);
const STEPS=[
{h:'Rates in a chain multiply',p:'u depends on x, and y depends on u. If u changes 3 times as fast as x, and y 4 times as fast as u, how fast does y change with x?',
 predict:{q:'du/dx = 3 and dy/du = 4. What is dy/dx?',opts:['3 + 4 = 7','3 \u00D7 4 = 12'],ans:1},
 task:'Move x with both sets of links',show:()=>demo(0,[()=>setX(1),()=>setX(2),swapPair,()=>setX(1)],550),go:()=>enter(0)},
{h:'Inner and outer',p:'A composite function applies an outer function to an inner one: in (3x + 2)\u2075 the outer is a fifth power and the inner is 3x + 2.',
 task:'Find all five inner functions',show:()=>demo(1,SPOT.map((row,r)=>()=>spot(r,row.findIndex(([,inn])=>inn))),400),go:()=>enter(1)},
{h:'Build the derivative',p:'Let u be the inner function. Differentiate the outer as if u were the variable, keep the inside, then multiply by du/dx.',
 predict:{q:'d/dx (3x + 2)\u2075 = ?',opts:['5(3x + 2)\u2074','15(3x + 2)\u2074'],ans:1},
 task:'Build all three derivatives',show:()=>demo(2,BUILD.flatMap(B=>[()=>card('o',right(B.o)),()=>card('i',right(B.i))]),450),go:()=>enter(2)},
{h:'Check it on the graph',p:'A derivative is a gradient. The tangent from the chain rule should touch the curve and match a measured slope.',
 predict:{q:'For y = (x\u00B2)\u00B3 at x = 1, which slope is right?',opts:['3, the outer derivative 3u\u00B2 alone','6, the outer derivative times 2x'],ans:1},
 task:'Try three outer and inner pairs',show:()=>demo(3,[()=>choose('out',1),()=>choose('inn',1),()=>{W.px=-.5;choose('out',2)}],550),go:()=>enter(3)},
{h:'Run it backwards',p:'Every chain rule answer carries the inner derivative as a factor. Spotting it tells you which function was differentiated.',
 predict:{q:'Which function has derivative 3e^(3x)?',opts:['3e^(3x)','e^(3x)'],ans:1},
 task:'Trace all four derivatives back',show:()=>demo(4,BACK.map(B=>()=>back(right(B.c))),450),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>W.check()});
FK.shell(c,{steps:STEPS,ratio:.82,tall:1.7,draw:()=>render(),onStep:Z=>{ch.hidden=Z.step!==5;ctl.hidden=Z.step===5;pads()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Chain rule lab buttons'},w);ch=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pads()}}).start()})})();
