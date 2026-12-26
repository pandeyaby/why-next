/* Flagship – Reaction profiles and activation energy (Science, ages 15-17).
   On a true energy scale (0-300 kJ/mol): drag the products line and the peak to build an exothermic profile to a
   given Ea and ΔH; tap the levels each arrow starts and ends on; build an endothermic profile, where the peak cannot
   sink below the products; lower a catalysed hump while reactants, products and ΔH stay locked; compare three
   profiles for type, activation energy and rate. Data and sources: rxprof_art.js. */
(()=>{const {INK,FONT,TOPE,SNAP,BUILD,ARROWS,LEVELS,CAT,TRIO,READQ,AIMS,ALT,DONE,QS,slip}=RPKIT;
VIS.reg('flagrxprof',c=>{
let A,dock,quiz,qn=-1,ticket=0,hold=null,hot=[];const V={};
const MODE=['build','arrows','build','cat','read','quiz'];
const hue=k=>INK[k][A.col.dark?1:0],within=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const sgn=v=>(v>0?'+':v<0?'\u2212':'')+Math.abs(v),snap=v=>Math.round(v/SNAP)*SNAP;
/* report an outcome: slip=true marks a named mistake; then redraw, rebuild the buttons and test for completion */
function report(t,slipped){V.say=t;V.bad=!!slipped;slipped?A.sound.miss():A.sound.tick();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();V.test()}
/* energy along the reaction: flat reactants, a cosine climb to the peak, a cosine fall to the products, flat products */
function energy(f,R,P,Q){const up=x=>(1-Math.cos(Math.PI*x))/2;if(f<.22)return R;if(f<.5)return R+(P-R)*up((f-.22)/.28);if(f<.78)return P+(Q-P)*up((f-.5)/.28);return Q}
/* ---------- build scenes (0 exothermic, 2 endothermic) ---------- */
const goal=()=>BUILD[A.step===2?1:0];
function setLevel(which,v){const T=goal(),R=T.R;v=Math.max(0,Math.min(TOPE-SNAP,snap(v)));
 if(which==='Q'){V.Q=v;if(V.P<Math.max(R,V.Q)+SNAP)V.P=Math.max(R,V.Q)+SNAP;return judge()}
 const low=Math.max(R,V.Q)+SNAP;if(v<low){V.P=low;let m='The peak cannot sink below the reactants: the reaction always has to climb over a hump.';
  if(v>=R+SNAP)m='The peak has to stay above the products as well: the curve climbs over the hump before it reaches them. So for an endothermic reaction Ea is always bigger than ΔH.';return report(m,true)}
 V.P=v;judge()}
function judge(){const T=goal(),R=T.R,dH=V.Q-R,Ea=V.P-R,wantH=T.Q-R,wantE=T.P-R;let m;
 if(T.exo&&V.Q>R)return report('Products above the reactants means energy is taken in: that is endothermic. Move the products below the reactants.',true);
 if(!T.exo&&V.Q<R)return report('Products below the reactants means energy is given out: that is exothermic. Move the products above the reactants.',true);
 if(dH!==wantH)m=`ΔH is now ${sgn(dH)} kJ/mol. You need ${sgn(wantH)}, so the products go at ${T.Q}.`;
 else if(V.P===V.Q+wantE)return report(`That peak is ${wantE} above the products. Ea is measured from the reactants: ${R} + ${wantE} = ${T.P}.`,true);
 else if(Ea!==wantE)m=`ΔH is right. Ea is now ${Ea} kJ/mol; you need ${wantE}, so the peak goes at ${T.P}.`;
 else m=`Ea = ${T.P} − ${R} = ${wantE} kJ/mol and ΔH = ${T.Q} − ${R} = ${sgn(wantH)} kJ/mol.`;report(m)}
/* ---------- arrows scene: tap a start level, then an end level ---------- */
function level(name){if(V.drawn.length>=2)return;const k=V.drawn.length?'dH':'Ea';
 if(V.from==null){V.from=name;return report(`${k==='Ea'?'Ea':'ΔH'} arrow starts at the ${name} level. Now tap where it ends.`)}
 const pair=V.from+'>'+name;V.from=null;let m;
 if(k==='Ea'){if(pair==='reactants>peak'){V.drawn.push('Ea');return report(`Ea = ${ARROWS.P} − ${ARROWS.R} = ${ARROWS.P-ARROWS.R} kJ/mol. Now the ΔH arrow.`)}
  m='Ea is the climb from the reactants to the top of the hump.';
  if(pair==='zero>peak')m='That arrow is the peak\'s energy above zero. Activation energy is the climb from the reactants to the peak.';
  if(pair==='products>peak')m='That is the climb from the products: the activation energy of the reverse reaction. Start at the reactants.';
  if(pair==='peak>reactants')m='Right levels, wrong way. Activation energy is put in to climb from the reactants up to the peak.';
  return report(m,true)}
 if(pair==='reactants>products'){V.drawn.push('dH');return report(`ΔH = ${ARROWS.Q} − ${ARROWS.R} = ${sgn(ARROWS.Q-ARROWS.R)} kJ/mol: the products are higher, so energy is taken in.`)}
 m='ΔH is the change from the reactants to the products.';
 if(pair==='peak>products')m='ΔH compares the products with the reactants. The hump does not change it.';
 if(pair==='products>reactants')m='Wrong way round. ΔH goes from the reactants to the products, so here the arrow points up: +60.';
 if(pair==='zero>products')m='That is the products\' energy above zero. ΔH is the change from the reactants.';
 report(m,true)}
/* ---------- catalyst scene ---------- */
function setCat(v){v=snap(v);if(v>CAT.P){V.C=CAT.P;return report('A catalyst gives a route with a lower activation energy, so the hump goes down, not up.',true)}
 if(v<CAT.R+SNAP){V.C=CAT.R+SNAP;return report('Even with a catalyst, some activation energy is needed: the hump never disappears.',true)}
 V.C=v;report(`Catalysed Ea = ${V.C} − ${CAT.R} = ${V.C-CAT.R} kJ/mol. ΔH is still ${sgn(CAT.Q-CAT.R)} kJ/mol.`)}
function nudgeEnds(){report(`A catalyst does not change the energy of the reactants or the products, so ΔH stays at ${sgn(CAT.Q-CAT.R)} kJ/mol.`,true)}
/* ---------- read scene ---------- */
function choose(i){if(V.qi>=READQ.length)return;const Q=READQ[V.qi];if(i!==Q[1]){V.miss=i;return report(Q[2][i],true)}
 V.miss=null;V.qi++;report(V.qi<READQ.length?`Yes, ${TRIO[i].n}. Next: ${READQ[V.qi][0]}`:`Yes, ${TRIO[i].n}: the smallest hump, so the most collisions have enough energy.`)}
/* ---------- drawing ---------- */
const ctx=()=>A.ctx;
function rr(x,y,w,h,r,fill,edge,lw){const k=ctx();k.beginPath();k.roundRect?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);if(fill){k.fillStyle=fill;k.fill()}if(edge){k.strokeStyle=edge;k.lineWidth=lw||1.5;k.stroke()}}
function txt(t,x,y,px,fill,al,wt){const k=ctx();k.font=`${wt||600} ${px}${FONT}`;k.fillStyle=fill||hue('fg');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px,wt){const k=ctx();k.font=`${wt||600} ${px}${FONT}`;const out=[];let cur='';t.split(' ').forEach(word=>{const nx=cur?cur+' '+word:word;if(cur&&k.measureText(nx).width>w){out.push(cur);cur=word}else cur=nx});if(cur)out.push(cur);return out}
function header(t,won){const px=A.narrow?15:17,rows=lines(t,A.W-40,px,700),h=rows.length*(px+6)+14;rr(10,8,A.W-20,h,12,won?hue('yesbg'):hue('panel'),won?hue('yes'):hue('grid'),won?2.5:1.5);
 rows.forEach((s,i)=>txt(s,22,15+i*(px+6)+px/2,px,null,'left',700));let y=h+14;
 if(V.say&&!won){const fr=lines(V.say,A.W-34,px-1,600).slice(0,3);fr.forEach((s,i)=>txt(s,16,y+i*(px+3)+px/2,px-1,V.bad?hue('no'):hue('yes'),'left',600));y+=fr.length*(px+3)+8}return y}
/* axes and a profile inside box B; returns the energy-to-pixel map */
function frame(B,ticks){const k=ctx(),ey=E=>B.y+B.h*(1-E/TOPE),ex=f=>B.x+f*B.w;k.strokeStyle=hue('grid');k.lineWidth=1;
 if(ticks)[0,100,200,300].forEach(E=>{k.beginPath();k.moveTo(B.x,ey(E));k.lineTo(B.x+B.w,ey(E));k.stroke();txt(String(E),B.x-6,ey(E),11,hue('dim'),'right',600)});
 k.strokeStyle=hue('fg');k.lineWidth=2;k.beginPath();k.moveTo(B.x,B.y);k.lineTo(B.x,B.y+B.h);k.lineTo(B.x+B.w,B.y+B.h);k.stroke();return{ey,ex}}
function curve(M,R,P,Q,colour,dash,lw){const k=ctx();k.setLineDash(dash||[]);k.strokeStyle=colour;k.lineWidth=lw||3.5;k.beginPath();for(let f=0;f<=1.0001;f+=.01){const x=M.ex(f),y=M.ey(energy(f,R,P,Q));f?k.lineTo(x,y):k.moveTo(x,y)}k.stroke();k.setLineDash([])}
function arrow(x,y1,y2,colour,label,left){const k=ctx(),d=y2>y1?1:-1;k.strokeStyle=colour;k.fillStyle=colour;k.lineWidth=3;k.beginPath();k.moveTo(x,y1);k.lineTo(x,y2-d*8);k.stroke();
 k.beginPath();k.moveTo(x,y2);k.lineTo(x-7,y2-d*12);k.lineTo(x+7,y2-d*12);k.closePath();k.fill();if(label)txt(label,x+(left?-10:10),(y1+y2)/2,13,colour,left?'right':'left',800)}
function knob(x,y,colour,name){const k=ctx(),r=A.narrow?15:13;k.beginPath();k.arc(x,y,r,0,7);k.fillStyle=hue('page');k.fill();k.strokeStyle=colour;k.lineWidth=3.5;k.stroke();txt('\u2195',x,y+1,14,colour,'center',800);hot.push({x:x-r-10,y:y-r-10,w:2*r+20,h:2*r+20,drag:name})}
function plotBox(y){const left=A.narrow?42:56;return{x:left,y:y+16,w:A.W-left-18,h:Math.max(150,A.H-y-74)}}
function readout(B,ea,dh){const y=B.y+B.h+36;txt(`Ea = ${ea} kJ/mol`,B.x,y,A.narrow?14:16,hue('ea'),'left',800);txt(`ΔH = ${sgn(dh)} kJ/mol`,B.x+B.w,y,A.narrow?14:16,hue('dh'),'right',800)}
function names(M,R,Q,lo){txt('reactants',M.ex(.02),M.ey(R)-13,12,hue('dim'),'left',700);txt('products',M.ex(.98),M.ey(Q)+(lo?26:-13),12,hue('dim'),'right',700);
 txt('progress of reaction \u2192',M.ex(1),M.ey(0)+16,11,hue('dim'),'right',600);txt('energy',M.ex(0)+6,M.ey(TOPE)+2,11,hue('dim'),'left',700)}
const PAINT={
 build(y){const T=goal(),B=plotBox(y),M=frame(B,1);curve(M,T.R,V.P,V.Q,hue('curve'));names(M,T.R,V.Q,1);
  arrow(M.ex(.3),M.ey(T.R),M.ey(V.P),hue('ea'),'Ea');const dx=M.ex(.86);ctx().setLineDash([4,4]);ctx().strokeStyle=hue('dim');ctx().lineWidth=1.5;ctx().beginPath();ctx().moveTo(M.ex(.2),M.ey(T.R));ctx().lineTo(dx+10,M.ey(T.R));ctx().stroke();ctx().setLineDash([]);
  if(V.Q!==T.R)arrow(dx-24,M.ey(T.R),M.ey(V.Q),hue('dh'),'ΔH',1);knob(M.ex(.5),M.ey(V.P),hue('ea'),'P');knob(M.ex(.93),M.ey(V.Q),hue('dh'),'Q');readout(B,V.P-T.R,V.Q-T.R)},
 arrows(y){const {R,P,Q}=ARROWS,B=plotBox(y),M=frame(B,0),at={zero:0,reactants:R,products:Q,peak:P};curve(M,R,P,Q,hue('curve'));names(M,R,Q);
  LEVELS.forEach(n=>{const yy=M.ey(at[n]),on=V.from===n;ctx().setLineDash(on?[]:[5,5]);ctx().strokeStyle=on?hue('sel'):hue('dim');ctx().lineWidth=on?3:1.2;ctx().beginPath();ctx().moveTo(B.x,yy);ctx().lineTo(B.x+B.w,yy);ctx().stroke();ctx().setLineDash([]);
   txt(`${n} ${at[n]}`,B.x+B.w/2,yy+(n==='zero'?-12:12),12,on?hue('sel'):hue('dim'),'center',700);hot.push({x:B.x,y:yy-17,w:B.w,h:34,tap:()=>level(n)})});
  if(V.drawn.includes('Ea'))arrow(M.ex(.3),M.ey(R),M.ey(P),hue('ea'),`Ea ${P-R}`);if(V.drawn.includes('dH'))arrow(M.ex(.86),M.ey(R),M.ey(Q),hue('dh'),`ΔH ${sgn(Q-R)}`)},
 cat(y){const {R,P,Q}=CAT,B=plotBox(y),M=frame(B,1);curve(M,R,P,Q,hue('curve'));curve(M,R,V.C,Q,hue('cat'),[9,6],3);names(M,R,Q);
  arrow(M.ex(.3),M.ey(R),M.ey(P),hue('ea'),`Ea ${P-R}`);if(V.C<P)arrow(M.ex(.42),M.ey(R),M.ey(V.C),hue('cat'),`${V.C-R}`);arrow(M.ex(.86),M.ey(R),M.ey(Q),hue('dh'),`ΔH ${sgn(Q-R)}`);
  txt('with catalyst',M.ex(.5)+22,M.ey(V.C)+1,12,hue('cat'),'left',800);knob(M.ex(.5),M.ey(V.C),hue('cat'),'C');
  [[.1,R],[.9,Q]].forEach(([f,E])=>hot.push({x:M.ex(f)-40,y:M.ey(E)-16,w:80,h:32,tap:nudgeEnds}));readout(B,V.C-R,Q-R)},
 read(y){const n=TRIO.length,gap=10,stack=A.narrow,bw=stack?A.W-24:(A.W-24-gap*(n-1))/n,bh=stack?(A.H-y-24-gap*(n-1))/n:A.H-y-24;
  TRIO.forEach((p,i)=>{const bx=12+(stack?0:i*(bw+gap)),by=y+4+(stack?i*(bh+gap):0),miss=V.miss===i,solved=V.qi>=READQ.length&&i===0;
   rr(bx,by,bw,bh,12,miss?hue('nobg'):solved?hue('yesbg'):hue('panel'),miss?hue('no'):solved?hue('yes'):hue('grid'),miss||solved?3:1.5);txt(p.n,bx+12,by+16,16,null,'left',800);
   const B={x:bx+34,y:by+14,w:bw-46,h:bh-30},M=frame(B,0);curve(M,p.R,p.P,p.Q,hue('curve'),null,3);
   [[.05,p.R],[.5,p.P],[.95,p.Q]].forEach(([f,E],j)=>txt(String(E),M.ex(f),M.ey(E)+(j===1?-10:-9),11,hue('dim'),j?j===2?'right':'center':'left',700));hot.push({x:bx,y:by,w:bw,h:bh,tap:()=>choose(i)})})}};
const COMPLETE={build:()=>{const T=goal();return V.Q===T.Q&&V.P===T.P},arrows:()=>V.drawn.length>=2,cat:()=>V.C===CAT.goal,read:()=>V.qi>=READQ.length};
function render(){const k=ctx(),s=MODE[A.step];hot=[];k.fillStyle=hue('page');k.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=header('Challenge: read the reaction profile',1);const B={x:60,y:y+20,w:A.W-90,h:A.H-y-60},M=frame(B,0);curve(M,120,200,40,hue('curve'));names(M,120,40);return}
 const won=COMPLETE[s](),aim=s==='read'&&!won?READQ[V.qi][0]:AIMS[A.step];V.top=header(won?DONE[A.step]:aim,won);PAINT[s](V.top);A.fx.draw(k)}
/* ---------- pointer: drag a knob, or tap a level, a plateau or a profile ---------- */
function grab(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;if(z.drag){hold={k:z.drag,y0:p.y};return true}z.tap();return false}
function slide(p){if(!hold)return;const s=MODE[A.step],B=plotBox(V.top||0),E=TOPE*(1-(p.y-B.y)/B.h);hold.E=E;
 if(s==='cat')V.C=Math.max(CAT.R+SNAP,Math.min(CAT.P,snap(E)));else if(hold.k==='Q')V.Q=Math.max(0,Math.min(TOPE-SNAP,snap(E)));else V.P=Math.max(0,Math.min(TOPE-SNAP,snap(E)));A.redraw()}
function drop(){if(!hold)return;const h=hold;hold=null;if(h.E==null)return A.redraw();const s=MODE[A.step];if(s==='cat')return setCat(h.E);setLevel(h.k,h.E)}
/* ---------- buttons for every canvas action ---------- */
function controls(){if(!dock)return;dock.innerHTML='';const s=MODE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},dock,t).onclick=f};
 if(s==='build'&&!COMPLETE.build()){add('Products down 10',()=>setLevel('Q',V.Q-SNAP));add('Products up 10',()=>setLevel('Q',V.Q+SNAP));add('Peak down 10',()=>setLevel('P',V.P-SNAP));add('Peak up 10',()=>setLevel('P',V.P+SNAP))}
 if(s==='arrows'&&V.drawn.length<2)LEVELS.forEach(n=>add(`${V.from==null?'Start':'End'} at ${n}`,()=>level(n)));
 if(s==='cat'&&!COMPLETE.cat()){add('Catalysed peak down 10',()=>setCat(V.C-SNAP));add('Catalysed peak up 10',()=>setCat(V.C+SNAP));add('Move the products down',nudgeEnds)}
 if(s==='read'&&V.qi<READQ.length)TRIO.forEach((p,i)=>add('Profile '+p.n,()=>choose(i)))}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=QS[qn%QS.length],opts=[[Q.a,'ok'],...Q.o],r=qn%3,list=opts.slice(r).concat(opts.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:slip(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function clear(){ticket++;hold=null;for(const k in V)delete V[k];Object.assign(V,{Q:0,P:0,from:null,drawn:[],C:CAT.P,qi:0,miss:null,say:null,bad:false,test:()=>{}})}
function enter(i){clear();const s=MODE[i];if(s==='build'){const T=BUILD[i===2?1:0];V.Q=T.q0;V.P=T.p0}c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);
 V.test=()=>{if(A.step===i&&!A.isDone&&COMPLETE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function run(i,acts,ms){STEPS[i].go();const t0=ticket;acts.forEach((f,n)=>setTimeout(()=>{if(t0===ticket)f()},(n+1)*ms))}
const STEPS=[
{h:'Build an exothermic profile',p:'A reaction profile plots energy against the progress of the reaction. The reactants are fixed at 150 kJ/mol.',predict:{q:'In an exothermic reaction, where are the products compared with the reactants?',opts:['Higher','Lower'],ans:1},
 task:'Make Ea = 60 and ΔH = −90 kJ/mol',show:()=>run(0,[()=>setLevel('P',100),()=>setLevel('Q',60),()=>setLevel('P',210)],750),go:()=>enter(0)},
{h:'Where the arrows go',p:'Two arrows label every profile: the activation energy, Ea, and the overall energy change, ΔH.',predict:{q:'Activation energy is measured from…',opts:['the bottom of the graph (zero energy)','the energy of the reactants'],ans:1},
 task:'Draw the Ea arrow, then the ΔH arrow',show:()=>run(1,['zero','peak','reactants','peak','reactants','products'].map(n=>()=>level(n)),550),go:()=>enter(1)},
{h:'Build an endothermic profile',p:'Reactants are at 100 kJ/mol. This time the products end up higher.',predict:{q:'Could an endothermic reaction have an activation energy smaller than its ΔH?',opts:['Yes','No: the peak must be above the products'],ans:1},
 task:'Make ΔH = +50 and Ea = 120 kJ/mol',show:()=>run(2,[()=>setLevel('Q',150),()=>setLevel('P',270),()=>setLevel('P',220)],750),go:()=>enter(2)},
{h:'Add a catalyst',p:'A catalyst speeds up a reaction without being used up. See what it changes on the profile.',predict:{q:'What does a catalyst change on the profile?',opts:['Both Ea and ΔH get smaller','Only Ea: the hump is lower'],ans:1},
 task:'Lower the catalysed Ea to 40 kJ/mol',show:()=>run(3,[nudgeEnds,()=>setCat(220),()=>setCat(190)],750),go:()=>enter(3)},
{h:'Read and compare profiles',p:'Use the numbers on each profile. Measure from each reaction\'s own reactants.',
 task:'Answer all three questions',show:()=>run(4,[()=>choose(0),()=>choose(1),()=>choose(2),()=>choose(1),()=>choose(0)],650),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.45,draw:()=>render(),onStep:X=>{quiz.hidden=X.step!==5;dock.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);dock=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Reaction profile lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:grab,move:slide,up:drop});controls()}}).start()})})();
