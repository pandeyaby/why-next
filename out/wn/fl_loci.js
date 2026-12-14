/* Flagship – Loci (Maths, ages 14-16). A grid map in metres with a probe the learner drags (or moves with buttons).
   Wherever the probe meets the condition it leaves a green dot, so the locus is found point by point before it is
   drawn: a circle round a post, two lines and two semicircles round a fence (a rectangle corner is too far), the
   perpendicular bisector of two trees, the bisector of the angle between two walls, and a region for a phone mast
   (closer to A than B and within 3 m of C). Distances are read out live. Data and sources: loci_art.js. */
(()=>{const {SHADE,FONT,VIEW,SC,HEAD,SAY,DONE,QS,SLIP}=LOKIT;
VIS.reg('flagloci',c=>{let A,keys,quizBox,qk=-1,gen=0,held=false,map=null;const V={};
const col=k=>SHADE[k][A.col.dark?1:0],K=()=>A.ctx,f1=v=>(Math.round(v*10)/10).toFixed(1);
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
/* shortest distance from point p to the segment from a to b */
function segDist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return dist(p,[a[0]+t*dx,a[1]+t*dy])}
/* distances from p to the two walls (rays from o), and whether p is inside the angle */
function wallDist(p,W){const u=p[0]-W.o[0],v=p[1]-W.o[1],d=W.dir.map(([a,b])=>Math.abs(u*b-v*a)),inside=u*W.dir[0][1]-v*W.dir[0][0]<0&&u*W.dir[1][1]-v*W.dir[1][0]>0;return {d,inside,r:Math.hypot(u,v)}}
/* the live readout and the test for the current scene: {line, on, zone, why} */
function probe(p){const s=A.step,S=SC[s];
 if(s===0){const d=dist(p,S.post),a=Math.atan2(p[1],p[0])*180/Math.PI;return {line:`Distance to post: ${f1(d)} m`,on:Math.abs(d-S.r)<=VIEW.tol,zone:['right','up','left','down'][Math.floor(((a+405)%360)/90)],d}}
 if(s===1){const [a,b]=S.fence,d=segDist(p,a,b),zone=p[0]<a[0]?'endA':p[0]>b[0]?'endB':p[1]>0?'top':'bottom';
  const corner=(zone==='endA'||zone==='endB')&&Math.abs(Math.abs(p[1])-S.d)<.3&&Math.abs(Math.abs(p[0])-(b[0]+S.d))<.3;return {line:`Distance to fence: ${f1(d)} m`,on:Math.abs(d-S.d)<=VIEW.tol,zone,d,corner}}
 if(s===2){const [a,b]=S.trees,da=dist(p,a),db=dist(p,b),side=4*p[1]-2*p[0];return {line:`To A: ${f1(da)} m   To B: ${f1(db)} m`,on:Math.abs(da-db)<=VIEW.tol,zone:side>0?'L':side<0?'R':'mid',da,db}}
 if(s===3){const w=wallDist(p,S.walls);return {line:`To wall 1: ${f1(w.d[0])} m   To wall 2: ${f1(w.d[1])} m`,on:w.inside&&Math.abs(w.d[0]-w.d[1])<=VIEW.tol,zone:w.r<3?'near':'far',w}}
 const da=dist(p,S.A),db=dist(p,S.B),dc=dist(p,S.C);return {line:`To A ${f1(da)}   To B ${f1(db)}   To C ${f1(dc)} m`,da,db,dc}}
function complete(){const s=A.step,z=V.zones;if(s===0)return z.size>=4;if(s===1)return ['top','bottom','endA','endB'].every(k=>z.has(k));
 if(s===2)return V.hits.length>=4&&z.has('L')&&z.has('R');if(s===3)return V.hits.length>=4&&z.has('near')&&z.has('far');if(s===4)return V.masts.length>=SC[4].need;return false}
function say(t,bad,quiet){V.note=t;V.bad=!!bad;if(!quiet){(bad?A.sound.miss:A.sound.pop)();c.say(t)}A.cv.setAttribute('aria-label',`${SAY[Math.min(A.step,4)]} Probe at (${V.p[0]}, ${V.p[1]}). ${probe(V.p).line}. ${t}`);keys&&refresh();A.redraw();V.test()}
/* ---------- actions ---------- */
function moveTo(x,y,quiet){const s=A.step,sn=VIEW.snap;x=Math.max(VIEW.x0,Math.min(VIEW.x1,Math.round(x/sn)*sn));y=Math.max(VIEW.y0,Math.min(VIEW.y1,Math.round(y/sn)*sn));
 if(quiet&&V.p[0]===x&&V.p[1]===y)return;V.p=[x,y];const r=probe(V.p);if(s===4)return say(`${r.line}. Let go, or press Test this spot.`,false,true);
 if(r.on){const key=x+','+y;if(!V.hits.includes(key)){V.hits.push(key)}if(r.zone!=='mid')V.zones.add(r.zone);return say(`On the locus: ${r.line}. ${remain()}`,false,quiet)}
 let why=s===0?(r.d<3?'Too close: move away from the post.':'Too far: move towards the post.'):s===1?(r.corner?`This rectangle corner is ${f1(r.d)} m from the end of the fence, not 2 m. The locus rounds off here.`:r.d<2?'Too close to the fence.':'Too far from the fence.')
  :s===2?`Closer to ${r.da<r.db?'A':'B'} by ${f1(Math.abs(r.da-r.db))} m.`:!r.w.inside?'Stay between the two walls.':`Closer to wall ${r.w.d[0]<r.w.d[1]?1:2} by ${f1(Math.abs(r.w.d[0]-r.w.d[1]))} m.`;
 say(`${r.line}. ${why}`,true,quiet)}
function remain(){const s=A.step,z=V.zones;if(s===0){const m=['right','up','left','down'].filter(k=>!z.has(k));return m.length?`Still to find: ${m.join(', ')}.`:''}
 if(s===1){const m=[['top','above'],['bottom','below'],['endA','past the left end'],['endB','past the right end']].filter(([k])=>!z.has(k)).map(q=>q[1]);return m.length?`Still to find: ${m.join(', ')}.`:''}
 if(s===2)return z.has('L')&&z.has('R')?`${V.hits.length} found.`:'Now find one on the other side of the line from A to B.';return z.has('near')&&z.has('far')?`${V.hits.length} found.`:'Find one near the corner and one further out.'}
function testMast(){const S=SC[4],r=probe(V.p),key=V.p.join(',');
 if(r.da>=r.db)return say(r.da===r.db?`Exactly halfway between A and B (${f1(r.da)} m each): that is on the bisector, not closer to A.`:`Closer to B: ${f1(r.db)} m from B but ${f1(r.da)} m from A.`,true);
 if(r.dc>S.rc+1e-9)return say(`${f1(r.dc)} m from C: more than 3 m, so outside the circle.`,true);
 if(V.masts.includes(key))return say('There is a mast here already. Try another spot.',true);V.masts.push(key);
 say(`Good spot: closer to A (${f1(r.da)} m) than B (${f1(r.db)} m), and ${f1(r.dc)} m from C${Math.abs(r.dc-3)<1e-9?', on the circle, which counts as within':''}.`)}
/* ---------- drawing ---------- */
function W2C(x,y){return {x:map.ox+x*map.s,y:map.oy-y*map.s}}
function C2W(p){return [(p.x-map.ox)/map.s,(map.oy-p.y)/map.s]}
function tx(t,x,y,px,c2,al,wt){const k=K();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrapT(t,w,px){const k=K(),L=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=L.length;if(n&&k.measureText(L[n-1]+' '+s).width<=w)L[n-1]+=' '+s;else L.push(s)});return L}
function panel(x,y,w,h,fill,edge,lw){A.paint.rrect(x,y,w,h,10);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||1.5;K().stroke()}}
function top(){const px=A.narrow?14:16,s=Math.min(A.step,5),won=s<5&&complete(),t=s===5?'Challenge: loci and regions.':won?DONE[s]:HEAD[s],L=wrapT(t,A.W-34,px),h=L.length*(px+5)+12;
 panel(8,6,A.W-16,h,won?col('okbg'):col('card'),won?col('ok'):col('edge'),won?3:1.5);L.forEach((r,j)=>tx(r,17,12+j*(px+5)+px/2,px,null,'left'));let y=h+10;
 if(V.note&&!won&&s<5){wrapT(V.note,A.W-24,px-1).slice(0,3).forEach(r=>{tx(r,12,y+px/2,px-1,V.bad?col('no'):col('ok'),'left',700);y+=px+3});y+=2}return y}
function grid(b){const s=Math.min(b.w/(VIEW.x1-VIEW.x0),b.h/(VIEW.y1-VIEW.y0));map={s,ox:b.x+b.w/2,oy:b.y+b.h/2,b};const k=K();panel(b.x,b.y,b.w,b.h,col('card'),col('edge'),1.5);
 k.save();k.beginPath();k.rect(b.x,b.y,b.w,b.h);k.clip();k.strokeStyle=col('grid');k.lineWidth=1;
 for(let x=Math.ceil(VIEW.x0-2);x<=VIEW.x1+2;x++){const p=W2C(x,0);k.beginPath();k.moveTo(p.x,b.y);k.lineTo(p.x,b.y+b.h);k.stroke()}
 for(let y=Math.ceil(VIEW.y0-2);y<=VIEW.y1+2;y++){const p=W2C(0,y);k.beginPath();k.moveTo(b.x,p.y);k.lineTo(b.x+b.w,p.y);k.stroke()}k.restore();tx('1 square = 1 m',b.x+8,b.y+12,12,col('mute'),'left',700)}
function line(a,b,c2,w,dash){const k=K(),p=W2C(...a),q=W2C(...b);k.save();k.beginPath();k.rect(map.b.x,map.b.y,map.b.w,map.b.h);k.clip();k.setLineDash(dash||[]);k.strokeStyle=c2;k.lineWidth=w;k.beginPath();k.moveTo(p.x,p.y);k.lineTo(q.x,q.y);k.stroke();k.restore()}
function ring(cn,r,c2,w,dash){const k=K(),p=W2C(...cn);k.save();k.setLineDash(dash||[]);k.strokeStyle=c2;k.lineWidth=w;k.beginPath();k.arc(p.x,p.y,r*map.s,0,7);k.stroke();k.restore()}
function dot(pt,r,c2,label){const p=W2C(...pt),k=K();k.fillStyle=c2;k.beginPath();k.arc(p.x,p.y,r,0,7);k.fill();if(label)tx(label,p.x+r+9,p.y-r-5,A.narrow?14:16,c2)}
function features(s,done){const S=SC[s],F=col('feat'),L=col('locus');
 if(s===0){if(done)ring(S.post,S.r,L,3);dot(S.post,7,F,'post')}
 if(s===1){const [a,b]=S.fence;if(done){line([a[0],S.d],[b[0],S.d],L,3);line([a[0],-S.d],[b[0],-S.d],L,3);[[a,1],[b,0]].forEach(([e,left])=>{const p=W2C(...e),k=K();k.strokeStyle=L;k.lineWidth=3;k.beginPath();k.arc(p.x,p.y,S.d*map.s,left?Math.PI/2:-Math.PI/2,left?Math.PI*1.5:Math.PI/2);k.stroke()})}
  line(a,b,F,5);dot(a,5,F);dot(b,5,F,'fence')}
 if(s===2){const [a,b]=S.trees;line(a,b,col('edge'),1.5,[5,5]);if(done)line([-2.4,4.8],[2.4,-4.8],L,3);dot(a,8,F,'A');dot(b,8,F,'B')}
 if(s===3){const Wl=S.walls,o=Wl.o;Wl.dir.forEach(([x,y],j)=>{line(o,[o[0]+x*14,o[1]+y*14],F,5);const q=[o[0]+x*(j?5.4:8.6)-(j?1.5:0),o[1]+y*(j?5.4:8.6)+(j?0:.4)];dot(q,0,F,'wall '+(j+1))});if(done)line(o,[o[0]+2*6,o[1]+6],L,3)}
 if(s===4){const k=K(),C=W2C(...S.C);if(done){k.save();k.beginPath();k.arc(C.x,C.y,S.rc*map.s,0,7);k.clip();const a=W2C(-12,12),b=W2C(12,-12),c2=W2C(-12,-12);k.beginPath();k.moveTo(a.x,a.y);k.lineTo(b.x,b.y);k.lineTo(c2.x,c2.y);k.closePath();k.fillStyle=col('region');k.fill();k.restore()}
  line([-5,5],[5,-5],L,2,[7,6]);ring(S.C,S.rc,L,2,[7,6]);dot(S.A,7,F,'A');dot(S.B,7,F,'B');dot(S.C,7,F,'C');V.masts.forEach(m=>dot(m.split(',').map(Number),6,col('hit')))}}
function draw(){K().fillStyle=col('sky');K().fillRect(0,0,A.W,A.H);const y=top(),s=Math.min(A.step,5),b={x:8,y:y+2,w:A.W-16,h:A.H-y-(s<5?58:10)};grid(b);
 if(s===5){const Q=QS[qk%QS.length]||QS[0];features(Q.d,true);A.fx.draw(K());return}
 features(s,complete());V.hits.forEach(h=>dot(h.split(',').map(Number),4.5,col('hit')));
 const p=W2C(...V.p),k=K();k.strokeStyle=col('probe');k.lineWidth=3;k.beginPath();k.arc(p.x,p.y,11,0,7);k.stroke();k.beginPath();k.moveTo(p.x-17,p.y);k.lineTo(p.x+17,p.y);k.moveTo(p.x,p.y-17);k.lineTo(p.x,p.y+17);k.lineWidth=2;k.stroke();
 const r=probe(V.p),ry=A.H-50;panel(8,ry,A.W-16,44,col('card'),col('edge'));tx(r.line,18,ry+22,A.narrow?13:15,col('ink'),'left',800);
 tx(s===4?`Masts: ${V.masts.length} of ${SC[4].need}`:`Found: ${V.hits.length}`,A.W-18,ry+22,A.narrow?13:14,col('mute'),'right',700);A.fx.draw(K())}
/* ---------- pointer: press anywhere on the map to bring the probe there, then drag ---------- */
function inMap(p){return map&&p.x>=map.b.x&&p.x<=map.b.x+map.b.w&&p.y>=map.b.y&&p.y<=map.b.y+map.b.h}
function down(p){if(A.step>4||!inMap(p))return false;held=true;moveTo(...C2W(p),true);return true}
function move(p){if(held&&inMap(p))moveTo(...C2W(p),true)}
function up(){if(!held)return;held=false;if(A.step===4)return testMast();moveTo(V.p[0],V.p[1],false)}
/* ---------- buttons ---------- */
function refresh(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f},m=VIEW.snap;
 add('Up',()=>moveTo(V.p[0],V.p[1]+m));add('Down',()=>moveTo(V.p[0],V.p[1]-m));add('Left',()=>moveTo(V.p[0]-m,V.p[1]));add('Right',()=>moveTo(V.p[0]+m,V.p[1]));
 if(s===4)add('Test this spot',testMast);add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Read the condition again: exactly, within, or the same distance from two things.';
 if(tag==='rect')m='At the corners of a rectangle you are more than 2 cm from AB. Past A and B the locus curves round: semicircles.';
 if(tag==='lineonly')m='Within, or less than, means the whole region inside, not just the circle line.';
 if(tag==='onbis')m='On the bisector you are equally far from A and B, so not closer to A.';
 return SLIP[tag]||m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(i){gen++;held=false;for(const k in V)delete V[k];Object.assign(V,{p:(SC[i]||SC[0]).start.slice(),hits:[],zones:new Set(),masts:[],note:null,bad:false,test:()=>{}})}
function begin(i){wipe(i);c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]+' '+probe(V.p).line);
 V.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};refresh();A.redraw()}
/* Show me: walk the probe to points on the locus (after one tempting wrong spot) */
const PATH=[[[3,0],[0,3],[-3,0],[0,-3]],[[-4,2],[0,2],[0,-2],[-4,0],[4,0]],[[-1,-.5],[-1,2],[-.5,1],[1,-2],[.5,-1]],[[-1,-2],[-2,-2],[0,-1],[2,0],[4,1]],[[0,1],[0,-1],[-1,-1],[2,-3]]];
function demo(i){STEPS[i].go();const g=gen;PATH[i].forEach((pt,k)=>setTimeout(()=>{if(g!==gen)return;moveTo(pt[0],pt[1]);if(i===4)testMast()},(k+1)*420))}
const STEPS=[
{h:'Exactly 3 m from a post',p:'A locus is the set of all points that follow a rule. Here the rule is: exactly 3 m from the post.',
 predict:{q:'All the points exactly 3 m from the post make which shape?',opts:['A square round the post','A circle with the post at its centre'],ans:1},
 task:'Find the locus on all four sides',show:()=>demo(0),go:()=>begin(0)},
{h:'2 m from a fence',p:'Distance to a fence means the shortest distance to any part of it, including its end posts.',
 predict:{q:'What shape is the locus 2 m from a straight fence?',opts:['A rectangle round the fence','Two straight lines joined by semicircles'],ans:1},
 task:'Find points on both sides and past both ends',show:()=>demo(1),go:()=>begin(1)},
{h:'Halfway between two trees',p:'Now the rule is: the same distance from tree A as from tree B.',
 predict:{q:'Points the same distance from A and B lie on\u2026',opts:['The line through A and B','The line through the midpoint, at right angles to AB'],ans:1},
 task:'Find 4 points, on both sides of AB',show:()=>demo(2),go:()=>begin(2)},
{h:'Between two walls',p:'Distance to a wall is measured at right angles to it. The rule: the same distance from both walls.',
 predict:{q:'Points the same distance from two walls that meet lie on\u2026',opts:['A line parallel to one wall','The line that cuts the angle in half'],ans:1},
 task:'Find 4 points, near and far',show:()=>demo(3),go:()=>begin(3)},
{h:'Where can the mast go?',p:'Real problems join rules. Each rule gives a locus or a region; the answer is where they all hold.',
 predict:{q:'"Within 3 m of C" means\u2026',opts:['Only points exactly 3 m from C','Points on or inside the circle of radius 3 m'],ans:1},
 task:'Place 3 masts that follow both rules',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe(0);ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.25,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==5;keys.hidden=Z.step===5;refresh()},
 init:Z=>{A=Z;keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Move the probe'},c.el('div',{class:'fl-below'},A.below));quizBox=c.el('div',{class:'fl-chal'},A.below);wipe(0);
  A.gest({down,move,up});refresh()}}).start()})})();
