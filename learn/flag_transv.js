/* Flagship – angles with parallel lines (Mathematics, Geometry, ages 12-14; NC England KS3 "alternate and
   corresponding angles"; AQA GCSE 8300 G3; CCSS 8.G.A.5; Euclid I.27-29). Scenes: drag a copy of the top crossing
   down the transversal until it lands on the bottom crossing (why corresponding angles are equal); tap the alternate
   partner of a highlighted angle and see the Z; drop the right size on the co-interior partner and see the C add to
   180°; name marked pairs, including one where the lines are not parallel; find x by picking a value with its reason.
   Every drag or tap has a button twin. Geometry, data and words in learn/transv_art.js. */
(()=>{const T=TRV;
VIS.reg('flagtransv',c=>{let A,ui,qbox,qi=-1,tick=0;
const st={};const mode=()=>['slide','alt','coint','name','solve','quiz'][A.step];
let ink,fz,txt,pill,geo,sector,wedge,frame,letters,pick,shape;
function lines(t){const g=A.ctx;g.font=`800 ${fz(14)}px system-ui,sans-serif`;let n=1,l='';for(const w of String(t).split(' ')){const s=l?l+' '+w:w;if(l&&g.measureText(s).width>A.W-44){n++;l=w}else l=s}return n}
function strip(t){const k=ink(),h=lines(t)*fz(14)*1.25+12,tone=st.tone;pill({x:8,y:6,w:A.W-16,h},tone==='ok'?(A.col.dark?'#14532d':'#dcfce7'):tone==='no'?(A.col.dark?'#7f1d1d':'#fee2e2'):k.card,tone==='ok'?k.ok:tone==='no'?k.no:k.rim,tone?2.5:1.2);
 txt(t,A.W/2,6+h/2,14,{w:800,max:A.W-44});return h+14}
const area=full=>{const y=st.top||60;return{x:8,y,w:A.W-16,h:full?A.H-y-(mode()==='slide'?30:10):Math.max(150,A.H-y-need())}};
const need=()=>{const m=mode();return(m==='coint'?68:m==='name'?2*72:A.narrow?4*60:2*72)+24};
const nm=a=>T.LET[a[0]][a[1]];
/* ---- 1: slide the crossing ---- */
function drawSlide(){const fin=st.fits>=T.SLIDE.length,th=T.SLIDE[Math.min(st.fits,1)];st.top=strip(fin?T.LEARNT[0]:st.say||T.START[0]);const G=geo(area(1),th);st.G=G;frame(G);
 const k=ink(),cols=[k.y,k.g,k.p,k.cp];[0,1,2,3].forEach(i=>wedge(G,1,i,A.col.dark?'rgba(148,163,184,.18)':'rgba(148,163,184,.22)'));
 const o={x:G.P.x+(G.Q.x-G.P.x)*st.s,y:G.P.y+(G.Q.y-G.P.y)*st.s},C={...G,O:[o,G.Q]};[0,1,2,3].forEach(i=>wedge(C,0,i,cols[i],`${T.size(0,th,i)}°`));
 if(st.s>=1)[0,1,2,3].forEach(i=>{const S=sector(G,1,i),m=T.at(G.Q,(S.e0+S.e1)/2,G.R*1.45);txt(`${T.LET[0][i]} = ${T.LET[1][i]}`,m.x,m.y,11,{w:800,c:k.ok})});
 const g=A.ctx;g.fillStyle=k.dot;g.beginPath();g.arc(o.x,o.y,A.narrow?13:11,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2.5;g.stroke();st.knob=o;
 txt(`Fits: ${st.fits} of ${T.SLIDE.length}`,A.W/2,A.H-14,12,{w:800,c:fin?k.ok:k.tx})}
function slideTo(s){if(st.fits>=T.SLIDE.length||st.lock)return;st.s=Math.max(0,Math.min(1,s));if(st.s>.93){st.s=1;landed()}A.redraw()}
function landed(){st.lock=true;st.fits++;A.sound.pop();const th=T.SLIDE[st.fits-1];
 tell(`It fits exactly: ${th}° on ${th}° and ${180-th}° on ${180-th}°. So a = e, b = f, c = g and d = h.`+(st.fits<T.SLIDE.length?' Now the transversal turns. Again.':''),'ok');
 if(st.fits<T.SLIDE.length){const e=tick;setTimeout(()=>{if(e!==tick)return;st.s=0;st.lock=false;st.say='';st.tone='';A.redraw();controls()},st.quick?200:1100)}}
/* ---- 2: alternate partner ---- */
function drawAlt(){const fin=st.n>=T.ALT.length,R=T.ALT[Math.min(st.n,T.ALT.length-1)];st.top=strip(fin?T.LEARNT[1]:st.say||`${T.START[1]} (${st.n+1} of 3)`);const G=geo(area(1),R.t);st.G=G;frame(G);const k=ink();
 wedge(G,R.ask[0],R.ask[1],k.y,`${nm(R.ask)} = ${sector(G,R.ask[0],R.ask[1]).size}°`);const skip=[R.ask];
 if(st.miss)wedge(G,st.miss[0],st.miss[1],k.r,nm(st.miss)),skip.push(st.miss);if(st.hit){wedge(G,st.hit[0],st.hit[1],k.g,`${nm(st.hit)} = ${sector(G,st.hit[0],st.hit[1]).size}°`);skip.push(st.hit);shape(G,R.ask,st.hit)}letters(G,skip)}
function altTap(a){if(st.n>=T.ALT.length||st.hit)return;const R=T.ALT[st.n],kd=T.kind(R.ask,a);if(kd==='same')return tell('That is the yellow angle itself. Find its alternate partner at the other crossing.');
 if(kd!=='alt'){st.miss=a;A.sound.miss();return tell(`${nm(a)} is ${kd==='vert'?'vertically opposite':kd==='adj'?'next to it on a straight line':kd==='corr'?'its corresponding angle (F)':kd==='coint'?'its co-interior angle (C)':'not paired with it'}. `+why('alt',kd),'no')}
 st.miss=null;st.hit=a;A.sound.pop();const v=sector(st.G,a[0],a[1]).size;tell(`${nm(R.ask)} and ${nm(a)} are alternate: a Z shape, both ${v}°.`,'ok');const e=tick;
 setTimeout(()=>{if(e!==tick)return;st.n++;if(st.n<T.ALT.length){st.hit=null;st.say='';st.tone=''}A.redraw();controls();st.test()},st.quick?200:1000)}
/* ---- 3: co-interior value ---- */
const coPartner=a=>a[0]===0?[1,a[1]===2?1:0]:[0,a[1]===1?2:3];
function coChips(){const R=T.CO[Math.min(st.n,T.CO.length-1)],G=geo(area(),R.t),v=sector(G,R.ask[0],R.ask[1]).size,list=[[180-v,''],[v,'cointeq'],[360-v,'full']],r=st.n%3;return list.slice(r).concat(list.slice(0,r))}
function chipRects(n){const y=st.G?st.G.r.y+st.G.r.h+8:A.H*.7,gap=8,w=(A.W-16-gap*(n-1))/n,h=Math.max(46,Math.min(60,A.H-y-30));return Array.from({length:n},(_,i)=>({x:8+i*(w+gap),y,w,h}))}
function drawCo(){const fin=st.n>=T.CO.length,R=T.CO[Math.min(st.n,T.CO.length-1)];st.top=strip(fin?T.LEARNT[2]:st.say||`${T.START[2]} (${st.n+1} of 3)`);const G=geo(area(),R.t);st.G=G;frame(G);const k=ink(),pa=coPartner(R.ask),v=sector(G,R.ask[0],R.ask[1]).size;
 wedge(G,R.ask[0],R.ask[1],k.y,`${nm(R.ask)} = ${v}°`);wedge(G,pa[0],pa[1],st.got?k.g:k.g,st.got?`${nm(pa)} = ${180-v}°`:`${nm(pa)} = ?`);if(st.got)shape(G,R.ask,pa);letters(G,[R.ask,pa]);
 if(fin||st.got)return;const ch=coChips();st.chips=chipRects(ch.length);ch.forEach(([val],i)=>{let r=st.chips[i];if(st.grip&&st.grip.i===i)r={...r,x:st.grip.x-r.w/2,y:st.grip.y-r.h/2};pill(r,st.bad===i?(A.col.dark?'#7f1d1d':'#fee2e2'):k.card,st.bad===i?k.no:k.rim,st.bad===i?3:1.5);txt(`${val}°`,r.x+r.w/2,r.y+r.h/2,16,{w:800})})}
function coPick(i){if(st.n>=T.CO.length||st.got)return;const R=T.CO[st.n],[val,s]=coChips()[i],v=sector(st.G,R.ask[0],R.ask[1]).size,pa=coPartner(R.ask);
 if(s){st.bad=i;A.sound.miss();return tell(`${val}°? `+slip(s),'no')}st.bad=-1;st.got=true;A.sound.pop();tell(`${nm(R.ask)} + ${nm(pa)} = ${v}° + ${val}° = 180°. Co-interior: a C shape.`,'ok');const e=tick;
 setTimeout(()=>{if(e!==tick)return;st.n++;if(st.n<T.CO.length){st.got=false;st.say='';st.tone=''}A.redraw();controls();st.test()},st.quick?200:1100)}
/* ---- 4: name the pair ---- */
function cardRects(n,tall){const y=st.G?st.G.r.y+st.G.r.h+8:A.H*.66,cols=A.narrow&&tall?1:2,gap=8,rows=Math.ceil(n/cols),w=(A.W-16-gap*(cols-1))/cols,h=Math.max(44,Math.min(64,(A.H-y-26)/rows-gap));
 return Array.from({length:n},(_,i)=>({x:8+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h}))}
function drawName(){const fin=st.n>=T.PAIRS.length,R=T.PAIRS[Math.min(st.n,T.PAIRS.length-1)];st.top=strip(fin?T.LEARNT[3]:st.say||`${T.START[3]} (${st.n+1} of 4)`);const G=geo(area(),R.t,R.tilt);st.G=G;frame(G);const k=ink();
 const [p1,p2]=R.pair;wedge(G,p1[0],p1[1],st.got?k.g:k.y,nm(p1));wedge(G,p2[0],p2[1],st.got?k.g:k.p,nm(p2));if(st.got&&!R.tilt)shape(G,p1,p2);letters(G,[p1,p2]);
 if(fin||st.got)return;st.cards=cardRects(T.NAMES.length,false);T.NAMES.forEach((x,i)=>{let r=st.cards[i];if(st.grip&&st.grip.i===i)r={...r,x:st.grip.x-r.w/2,y:st.grip.y-r.h/2};pill(r,st.bad===i?(A.col.dark?'#7f1d1d':'#fee2e2'):k.card,st.bad===i?k.no:k.rim,st.bad===i?3:1.5);txt(x.t,r.x+r.w/2,r.y+r.h/2,12,{w:800,max:r.w-12})})}
function namePick(i){if(st.n>=T.PAIRS.length||st.got)return;const R=T.PAIRS[st.n],id=T.NAMES[i].id;
 if(id!==R.ans){st.bad=i;A.sound.miss();return tell(why(id,R.ans),'no')}st.bad=-1;st.got=true;A.sound.pop();
 tell(R.ans==='none'?'Right: the lines are not parallel (no arrow marks), so these angles need not be equal.':`${nm(R.pair[0])} and ${nm(R.pair[1])}: ${T.NAMES[i].t}.`,'ok');const e=tick;
 setTimeout(()=>{if(e!==tick)return;st.n++;if(st.n<T.PAIRS.length){st.got=false;st.say='';st.tone=''}A.redraw();controls();st.test()},st.quick?200:1100)}
/* ---- 5: find x with a reason ---- */
function drawSolve(){const fin=st.n>=T.SOLVE.length,R=T.SOLVE[Math.min(st.n,T.SOLVE.length-1)];st.top=strip(fin?T.LEARNT[4]:st.say||`${T.START[4]} (${st.n+1} of 3)`);const G=geo(area(),R.t);st.G=G;frame(G);const k=ink(),gv=sector(G,R.given[0],R.given[1]).size;
 wedge(G,R.given[0],R.given[1],k.y,`${nm(R.given)} = ${gv}°`);wedge(G,R.x[0],R.x[1],k.g,st.got?`x = ${sector(G,R.x[0],R.x[1]).size}°`:'x');letters(G,[R.given,R.x]);
 if(fin||st.got)return;st.cards=cardRects(R.cards.length,true);R.cards.forEach(([t],i)=>{let r=st.cards[i];if(st.grip&&st.grip.i===i)r={...r,x:st.grip.x-r.w/2,y:st.grip.y-r.h/2};pill(r,st.bad===i?(A.col.dark?'#7f1d1d':'#fee2e2'):k.card,st.bad===i?k.no:k.rim,st.bad===i?3:1.5);txt(t,r.x+r.w/2,r.y+r.h/2,11,{w:800,max:r.w-12})})}
function solvePick(i){if(st.n>=T.SOLVE.length||st.got)return;const R=T.SOLVE[st.n],[t,s]=R.cards[i];if(s){st.bad=i;A.sound.miss();return tell(slip(s),'no')}
 st.bad=-1;st.got=true;A.sound.pop();tell(t+'.','ok');const e=tick;setTimeout(()=>{if(e!==tick)return;st.n++;if(st.n<T.SOLVE.length){st.got=false;st.say='';st.tone=''}A.redraw();controls();st.test()},st.quick?200:1100)}
/* ---- feedback words ---- */
function why(chosen,real){if(real==='none')return'Look for the arrow marks. These lines are not parallel, so no parallel-line rule applies.';
 if(chosen==='none')return'The arrow marks show the lines are parallel, so a rule does apply. Look at where the two angles sit.';
 if(chosen==='alt'||real==='alt')return slip(chosen==='coint'||real==='coint'?'zc':'zf');if(real==='coint'||chosen==='coint')return slip('cf');return slip('look')}
function slip(s){let m='Use a fact for parallel lines: corresponding and alternate angles are equal; co-interior angles add to 180°.';
 if(s==='corradd')m='Corresponding angles are equal, not a pair that adds to 180°. Slide one crossing onto the other: they match.';
 if(s==='altadd')m='Alternate angles (Z) are equal. It is co-interior angles (C) that add to 180°.';
 if(s==='cointeq')m='Co-interior angles (C) are only equal if both are 90°. They add to 180°.';
 if(s==='full')m='That used 360°. At parallel lines a pair of angles is either equal or adds to 180°.';
 if(s==='ninety')m='That took it away from 90°. No parallel-line fact uses 90°: the pair is equal or adds to 180°.';
 if(s==='look')m='Diagrams are not drawn to scale. Give an angle fact as the reason, not how it looks.';
 if(s==='notpar')m='The rules only hold when the lines are parallel. These lines are not, so the angles need not match.';
 if(s==='zshape'||s==='fshape')m='Z marks alternate angles and F marks corresponding angles. Co-interior angles sit inside a C (or U).';
 if(s==='notalt')m='These two angles are on the same side of the transversal, so they are not alternate. They are co-interior: they add to 180°.';
 if(s==='notco')m='a and x are not both inside the parallel lines, so they are not co-interior. Use corresponding, then vertically opposite.';
 if(s==='adjline')m='133° is the angle next to g on the straight line. g itself matches e, and e matches a.';
 if(s==='zc')m='Alternate angles make a Z and are on opposite sides of the transversal. Co-interior angles make a C, on the same side.';
 if(s==='zf')m='Alternate angles make a Z, inside the parallel lines. Corresponding angles make an F: the same position at each crossing.';
 if(s==='cf')m='Co-interior angles make a C, both inside the lines. Corresponding angles make an F: one inside, one outside, same position.';
 return m}
function tell(t,tone){st.say=t;st.tone=tone||'';c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();controls();st.test()}
/* ---- canvas, pointer, buttons ---- */
function draw(){const g=A.ctx,k=ink();g.fillStyle=k.bg;g.fillRect(0,0,A.W,A.H);const m=mode();
 if(m==='quiz'){st.top=10;const G=geo({x:8,y:10,w:A.W-16,h:A.H*.72},64);frame(G,false);wedge(G,0,2,k.y,'?');wedge(G,1,0,k.g,'?');txt('Challenge',A.W/2,A.H*.88,20,{w:800});return}
 ({slide:drawSlide,alt:drawAlt,coint:drawCo,name:drawName,solve:drawSolve})[m]();A.fx.draw(g)}
function down(p){const m=mode(),grab=i=>{st.grip={i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true};
 if(m==='slide'&&st.knob&&Math.hypot(p.x-st.knob.x,p.y-st.knob.y)<40)return grab(-1);
 if(m==='alt'&&st.G){const a=T.within(p,{x:0,y:0,w:A.W,h:st.G.r.y+st.G.r.h})&&pick(st.G,p);if(a){altTap(a);return false}}
 if(m==='coint'&&st.chips&&!st.got){const i=st.chips.findIndex(r=>T.within(p,r));if(i>=0)return grab(i)}
 if((m==='name'||m==='solve')&&st.cards&&!st.got){const i=st.cards.findIndex(r=>T.within(p,r));if(i>=0)return grab(i)}
 return false}
function move(p){const h=st.grip;if(!h)return;h.x=p.x;h.y=p.y;if(mode()==='slide'){const G=st.G,dx=G.Q.x-G.P.x,dy=G.Q.y-G.P.y;return slideTo(((p.x-G.P.x)*dx+(p.y-G.P.y)*dy)/(dx*dx+dy*dy))}A.redraw()}
function up(p){const h=st.grip;if(!h)return;st.grip=null;const m=mode(),tap=Math.hypot(p.x-h.x0,p.y-h.y0)<12,onDia=st.G&&p.y<st.G.r.y+st.G.r.h;
 if(m==='slide'){if(st.s<1)tell('Keep going: slide it all the way along the transversal to the bottom crossing.');return}
 if(tap||onDia){if(m==='coint')return coPick(h.i);if(m==='name')return namePick(h.i);if(m==='solve')return solvePick(h.i)}A.redraw()}
function controls(){if(!ui)return;ui.innerHTML='';const m=mode(),b=(t,f,l)=>{c.el('button',{type:'button',class:'lbtn','aria-label':l||t},ui,t).onclick=f};
 if(m==='slide'&&st.fits<T.SLIDE.length){b('Slide down ▼',()=>slideTo(st.s+.25),'Slide the copy of the top crossing down the transversal');b('Slide up ▲',()=>slideTo(st.s-.25),'Slide the copy back up the transversal')}
 if(m==='alt'&&st.n<T.ALT.length&&!st.hit){const R=T.ALT[st.n];[0,1].forEach(cr=>[0,1,2,3].forEach(k=>{if(cr===R.ask[0]&&k===R.ask[1])return;b(`Angle ${T.LET[cr][k]}`,()=>altTap([cr,k]),`Angle ${T.LET[cr][k]} is alternate to angle ${nm(R.ask)}`)}))}
 if(m==='coint'&&st.n<T.CO.length&&!st.got)coChips().forEach(([v],i)=>b(`${v}°`,()=>coPick(i),`The co-interior angle is ${v} degrees`));
 if(m==='name'&&st.n<T.PAIRS.length&&!st.got)T.NAMES.forEach((x,i)=>b(x.t,()=>namePick(i),`The marked pair is: ${x.t}`));
 if(m==='solve'&&st.n<T.SOLVE.length&&!st.got)T.SOLVE[st.n].cards.forEach(([t],i)=>b(t,()=>solvePick(i)))}
function reset(){tick++;for(const x in st)delete st[x];Object.assign(st,{s:0,fits:0,n:0,lock:false,hit:null,miss:null,got:false,bad:-1,grip:null,say:'',tone:'',test:()=>{}})}
const goals=[()=>st.fits>=T.SLIDE.length,()=>st.n>=T.ALT.length,()=>st.n>=T.CO.length,()=>st.n>=T.PAIRS.length,()=>st.n>=T.SOLVE.length];
function enter(i){reset();st.test=()=>{if(A.step===i&&goals[i]()&&(!steps[i].predict||A.pred[i]!=null)&&!A.isDone)A.done(T.LEARNT[i]+A.reveal(i))};c.say(T.START[i]);A.cv.setAttribute('aria-label',T.START[i]);controls();A.redraw()}
function play(i,fs,gap){steps[i].go();st.quick=true;const e=tick;fs.forEach((f,j)=>setTimeout(()=>{if(e===tick)f()},gap*(j+1)))}
const coRight=()=>coChips().findIndex(x=>!x[1]),altOf=a=>a[0]===0?[1,a[1]===2?0:1]:[0,a[1]===0?2:3];
const steps=[
{h:'Slide the crossing',p:'Two parallel lines (marked with arrows) are cut by a third line, the transversal. It makes two crossings, each with four angles.',
 predict:{q:'Slide the top crossing down the transversal onto the bottom one. Will its four angles fit exactly?',opts:['Yes, all four fit exactly','No, they will be a little different'],ans:0},task:'Make it fit for 2 transversals',
 show:()=>play(0,[()=>slideTo(.5),()=>slideTo(1),()=>slideTo(.5),()=>slideTo(1)],450),go:()=>enter(0)},
{h:'Alternate angles: Z',p:'Alternate angles are inside the parallel lines, on opposite sides of the transversal.',
 predict:{q:'Are alternate angles equal, or do they add to 180°?',opts:['They are equal','They add to 180°'],ans:0},task:'Find the alternate partner 3 times',
 show:()=>play(1,[0,1,2].map(n=>()=>altTap(altOf(T.ALT[n].ask))),450),go:()=>enter(1)},
{h:'Co-interior angles: C',p:'Co-interior angles are inside the parallel lines, on the same side of the transversal.',
 predict:{q:'Are co-interior angles equal?',opts:['Yes, they are equal','No, they add to 180°'],ans:1},task:'Give the green angle 3 times',
 show:()=>play(2,[0,1,2].map(()=>()=>coPick(coRight())),450),go:()=>enter(2)},
{h:'Name the pair',p:'F, Z or C? Check the arrow marks first: the rules only work for parallel lines.',task:'Name all 4 pairs',
 show:()=>play(3,T.PAIRS.map(R=>()=>namePick(T.NAMES.findIndex(x=>x.id===R.ans))),450),go:()=>enter(3)},
{h:'Find x with a reason',p:'In an exam, every angle needs a reason. Pick the value and the fact that proves it.',task:'Solve all 3',
 show:()=>play(4,T.SOLVE.map(R=>()=>solvePick(R.cards.findIndex(x=>!x[1]))),450),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
steps.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
function nextQ(){qi++;const X=T.QUIZ[qi%T.QUIZ.length],opts=[[X.a,''],...X.o],r=qi%opts.length,order=opts.slice(r).concat(opts.slice(0,r));
 qbox.innerHTML=`<p><b>${X.q}</b></p><div class="fl-pick" role="group" aria-label="Pick an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=qbox.querySelector('.fl-pick');order.forEach(([t,s])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(s,X)});c.say('Challenge: '+X.q);A.cv.setAttribute('aria-label','Challenge: '+X.q);A.redraw()}
function grade(s,X){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),m=s?slip(s):'';if(s)A.sound.miss();else A.win();
 fb.innerHTML=(s?'✗ '+m:'✓ '+X.a+'.')+' <button type="button" class="linkish">Next one →</button>';fb.querySelector('button').onclick=nextQ;c.say(s?m:'Correct. '+X.a)}
FK.shell(c,{steps,ratio:.78,tall:1.6,draw,onStep:X=>{qbox.hidden=X.step!==5;ui.hidden=X.step===5;controls()},
 init:X=>{A=X;({ink,fz,txt,pill,geo,sector,wedge,frame,letters,pick,shape}=T.pen(A));const w=c.el('div',{class:'fl-below'},A.below);ui=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Parallel lines lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);reset();A.gest({down,move,up});controls()}}).start()})})();
