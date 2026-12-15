/* Flagship – Moments: the turning effect of a force (Science, ages 12-14).
   Five scenes on one canvas: undo a tight bolt with a spanner by choosing a force and where to push (moment = F × d);
   swing the push round and watch the blue perpendicular distance shrink to zero when you pull along the spanner;
   call three see-saws (left down, balanced, right down) before they tip; drag a weight onto a peg to balance 400 N
   at 1.5 m in different ways; and balance two people with one adjustable weight by adding the moments. Every action
   has a button twin and every result is read out with its working. Data and sources: moment_art.js. */
(()=>{const {TONE,FONT,NEED,FORCES,SPOTS,ANG_F,ANG_D,ANGLES,CALL,FIXED,TRAY,PEGS,TWO,HEAD,SAY,DONE,QS}=TQKIT;
VIS.reg('flagmoment',c=>{
let A,pad,chal,qi=-1,gen=0,grab=null,spots=[];const G={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,hit=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const fmt=x=>String(Math.round(x*100)/100),rad=a=>a*Math.PI/180,sum=L=>L.reduce((s,[f,d])=>s+f*d,0),same=(a,b)=>Math.abs(a-b)<1e-6;
const work=L=>L.map(([f,d])=>`${f} × ${fmt(d)}`).join(' + ');
/* is the scene finished? */
function finished(){const s=A.step;if(s===0)return G.made.length>=3;if(s===1)return ANGLES.every(a=>G.tried.includes(a));if(s===2)return G.i>=CALL.length;if(s===3)return G.made.length>=3;if(s===4)return G.i>=TWO.length;return false}
/* report: note on the canvas, live region, canvas label, fresh buttons, then test the task */
function report(t,bad){G.msg=t;G.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);fillPad();A.redraw();G.check()}
/* ---------- scene 0: undo the bolt ---------- */
function push(){const F=G.f,d=G.d,m=F*d;
 if(m+1e-9<NEED)return report(F===100&&d===.5?`100 N × 0.5 m = 50 N m, even at the very end. You would need a longer spanner: 0.6 m.`:`${F} N × ${fmt(d)} m = ${fmt(m)} N m. Not enough: push further from the bolt, or harder.`,true);
 A.tween(G,{rot:G.rot-1},600,'out');const again=G.made.includes(F);if(!again)G.made.push(F);
 report(`${F} N × ${fmt(d)} m = ${fmt(m)} N m. The bolt turns!${again?` You used ${F} N already: try another force.`:G.made.length<3?' Now try a different force.':''}`)}
/* ---------- scene 1: the angle of the push ---------- */
function perp(a){return ANG_D*Math.sin(rad(a))}
function angle(a){G.ang=a;if(!G.tried.includes(a))G.tried.push(a);const p=perp(a),m=ANG_F*p;
 report(`At ${a}°: perpendicular distance = 0.4 × sin ${a}° = ${fmt(p)} m. Moment = 200 × ${fmt(p)} = ${fmt(m)} N m.${a===0?' The push goes straight through the bolt.':m>=NEED?' The bolt turns.':' Not enough to turn the bolt.'}`)}
/* ---------- scenes 2-4: see-saws ---------- */
function tiltTo(L,R){const d=sum(R)-sum(L);A.tween(G,{tilt:same(d,0)?0:d>0?.16:-.16},700,'out')}
function call(k){const S=CALL[G.i];if(!S)return;const l=sum(S[0]),r=sum(S[1]),side=same(l,r)?'B':l>r?'L':'R';G.shown=true;tiltTo(S[0],S[1]);
 const sums=`Left (anticlockwise): ${work(S[0])} = ${fmt(l)} N m. Right (clockwise): ${work(S[1])} = ${fmt(r)} N m.`;
 if(k!==side)return report(`${sums} ${side==='B'?'They are equal, so it balances.':`The ${side==='L'?'left':'right'} side goes down.`}${k==='B'?'':' The heavier side does not always win.'} Call it again.`,true);
 G.last=S;G.i++;report(`Yes! ${sums}${G.i<CALL.length?' Tap Next see-saw.':''}`)}
function nextSaw(){G.last=null;G.shown=false;G.tilt=0;report('A new see-saw. Work out each side first.')}
function place(F,d){G.placed=[F,d];const r=F*d,l=FIXED[0]*FIXED[1];tiltTo([FIXED],[[F,d]]);
 if(!same(r,l))return report(`Right: ${F} × ${fmt(d)} = ${fmt(r)} N m. Left: 400 × 1.5 = 600 N m. ${r>l?'Too much: move it in, or use less weight.':'Not enough: move it out, or use more weight.'}`,true);
 const again=G.made.includes(F);if(!again)G.made.push(F);report(`Balanced: ${F} × ${fmt(d)} = 600 N m = 400 × 1.5.${again?' Try a different weight.':G.made.length<3?' Now find another way.':''}`)}
function setF(f){const P=TWO[G.i];if(!P)return;G.f=Math.max(50,Math.min(1000,f));const l=sum(P[0]),r=G.f*P[1];tiltTo(P[0],[[G.f,P[1]]]);
 if(!same(l,r))return report(`Left: ${work(P[0])} = ${fmt(l)} N m. Right: ${G.f} × ${fmt(P[1])} = ${fmt(r)} N m. ${r<l?'Add weight.':'Take some off.'}`,true);
 G.i++;G.f=100;report(`Balanced: ${work(P[0])} = ${fmt(l)} N m = ${fmt(r)} N m on the right.${G.i<TWO.length?' Here is the next one.':''}`)}
/* ---------- drawing ---------- */
function panel(r,fill,edge,lw,rr){A.paint.rrect(r.x,r.y,r.w,r.h,rr||12);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function write(t,x,y,px,c2,al,wt){const k=K();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=K(),out=[];k.font=`700 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function top(){const px=A.narrow?15:17,s=Math.min(A.step,4),won=A.step<5&&finished(),t=A.step===5?'Challenge: moments, balance and perpendicular distance.':won?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 panel({x:8,y:6,w:A.W-16,h},won?col('goodbg'):col('card'),won?col('good'):col('rim'),won?3:1.5);L.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+8;
 if(G.msg&&!won&&A.step<5){wrap(G.msg,A.W-24,px-2).slice(0,4).forEach(r=>{write(r,12,y+px/2,px-2,G.bad?col('warn'):col('good'),'left',600);y+=px+2});y+=2}return y}
function arrow(x,y,dx,dy,c2,w){const k=K(),L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;k.strokeStyle=c2;k.fillStyle=c2;k.lineWidth=w||5;k.beginPath();k.moveTo(x,y);k.lineTo(x+dx-ux*12,y+dy-uy*12);k.stroke();
 k.beginPath();k.moveTo(x+dx,y+dy);k.lineTo(x+dx-ux*16-uy*9,y+dy-uy*16+ux*9);k.lineTo(x+dx-ux*16+uy*9,y+dy-uy*16-ux*9);k.closePath();k.fill()}
/* the spanner scenes share one layout */
function spanner(y){const k=K(),bx=A.narrow?48:70,by=y+(A.H-y)*.5,L=A.W-bx-34,s=L/.5,a=A.step===1?G.ang:90,d=A.step===1?ANG_D:G.d,F=A.step===1?ANG_F:G.f;
 k.save();k.translate(bx,by);k.rotate(G.rot*.5);k.fillStyle=col('steel');k.beginPath();for(let j=0;j<6;j++){const t=j*Math.PI/3;k.lineTo(Math.cos(t)*26,Math.sin(t)*26)}k.closePath();k.fill();k.restore();
 panel({x:bx,y:by-11,w:L+12,h:22},col('steel'),null,0,10);write('bolt',bx,by-40,13,col('soft'));
 SPOTS.forEach(v=>{const x=bx+v*s;k.fillStyle=col('soft');k.fillRect(x-1,by+12,2,9);write(`${fmt(v)} m`,x,by+30,A.narrow?12:13,col('soft'))});spots.push({kind:'bar',x:bx+10,y:by-40,w:L+20,h:80,bx,s});
 const hx=bx+d*s,u=[-Math.cos(rad(a)),-Math.sin(rad(a))],len=48+F/300*60;k.fillStyle=col('push');k.beginPath();k.arc(hx,by,9,0,7);k.fill();
 arrow(hx,by,u[0]*len,u[1]*len,col('push'),6);write(`${F} N`,hx+u[0]*len+(u[0]<-.5?-6:22),by+u[1]*len-12,14,col('push'),u[0]<-.5?'right':'left');spots.push({kind:'hand',x:hx-60,y:by-len-60,w:120,h:len+90,hx,hy:by});
 const t=(bx-hx)*u[0]+(by-by)*u[1],fx=hx+u[0]*t,fy=by+u[1]*t,pd=d*Math.sin(rad(a));
 if(pd>.005){k.setLineDash([7,6]);k.strokeStyle=col('perp');k.lineWidth=3;k.beginPath();k.moveTo(hx-u[0]*30,by-u[1]*30);k.lineTo(fx+u[0]*15,fy+u[1]*15);k.stroke();k.setLineDash([]);
  k.lineWidth=4;k.beginPath();k.moveTo(bx,by);k.lineTo(fx,fy);k.stroke()}
 write(`Blue line: perpendicular distance = ${fmt(pd)} m`,A.W/2,by+56,A.narrow?13:14,col('perp'))
 const m=F*pd,ok=m+1e-9>=NEED;write(`Moment = ${F} N × ${fmt(pd)} m = ${fmt(m)} N m`,A.W/2,A.H-44,A.narrow?16:18,ok?col('good'):col('ink'));write(`The bolt needs ${NEED} N m`,A.W/2,A.H-18,14,col('soft'))}
function seesaw(y,L,R,o){o=o||{};const k=K(),cx=A.W/2,by=y+(A.H-y)*(o.low||.5),s=(A.W/2-30)/2.6,t=G.tilt||0,pt=d=>({x:cx+d*s*Math.cos(t),y:by+d*s*Math.sin(t)});
 k.fillStyle=col('pivot');k.beginPath();k.moveTo(cx,by+4);k.lineTo(cx-18,by+40);k.lineTo(cx+18,by+40);k.closePath();k.fill();
 k.save();k.translate(cx,by);k.rotate(t);panel({x:-2.6*s,y:-6,w:5.2*s,h:12},col('beam'),null,0,5);
 [-2.5,-2,-1.5,-1,-.5,.5,1,1.5,2,2.5].forEach(v=>{k.fillStyle=col('card');k.fillRect(v*s-1.5,-5,3,10)});k.restore();
 PEGS.forEach(v=>{const p=pt(v),q=pt(-v);write(fmt(v),p.x,p.y+22,12,col('soft'));write(fmt(v),q.x,q.y+22,12,col('soft'))});write('m from pivot',cx,by+54,12,col('soft'));
 const block=(f,d,side,tag)=>{const p=pt(side*d),h=22+f/600*26,w=A.narrow?40:50;const r={x:p.x-w/2,y:p.y-6-h,w,h};panel(r,col('card'),side<0?col('acw'):col('cw'),3,8);write(`${f}`,p.x,r.y+h/2-6,A.narrow?13:15);write('N',p.x,r.y+h/2+9,11,col('soft'));if(tag)spots.push({kind:tag,...r});return r};
 L.forEach(([f,d])=>block(f,d,-1));R.forEach(([f,d])=>block(f,d,1,o.tag));
 if(!o.hideSums){const l=sum(L),r=sum(R),py=by+72,px=A.narrow?14:15,bal=R.length&&same(l,r);write(`Anticlockwise (left): ${fmt(l)} N m`,cx,py,px,col('acw'));write(`Clockwise (right): ${R.length?fmt(r):0} N m${bal&&o.compact?'  ✓ balanced':''}`,cx,py+20,px,col('cw'));
  if(bal&&!o.compact)write('Balanced ✓',cx,py+42,15,col('good'))}
 if(o.pegs)PEGS.forEach(v=>{const p=pt(v);spots.push({kind:'peg',d:v,x:p.x-22,y:p.y-70,w:44,h:100})})}
function allDone(y,lines){write('All done ✓',A.W/2,y+20,18,col('good'));lines.flatMap(t=>wrap(t,A.W-28,15)).forEach((t,j)=>write(t,A.W/2,y+52+j*24,15))}
function callScene(y){const S=G.last||CALL[G.i];if(!S)return allDone(y,CALL.map(S=>`${fmt(sum(S[0]))} N m left, ${fmt(sum(S[1]))} N m right`));seesaw(y,S[0],S[1],{hideSums:!(G.last||G.shown)});
 write(`See-saw ${Math.min(G.i+(G.last?0:1),CALL.length)} of ${CALL.length}`,A.W-12,y+8,13,col('soft'),'right')}
function balScene(y){const P=G.placed?[G.placed]:[];seesaw(y,[FIXED],grab&&grab.x!=null?[]:P,{pegs:1,low:.36,compact:1});const ty=A.H-52,w=Math.min(76,(A.W-40)/4);
 TRAY.forEach((f,j)=>{const held=grab&&grab.f===f&&grab.x!=null,r={x:held?grab.x-w/2:20+j*((A.W-40-w)/3),y:held?grab.y-22:ty,w,h:44};panel(r,G.sel===f?col('goodbg'):col('card'),held||G.sel===f?col('cw'):col('rim'),3,10);write(`${f} N`,r.x+w/2,r.y+22,A.narrow?14:16);spots.push({kind:'tray',f,...r})});
 write(`Ways found: ${G.made.length} of 3`,A.W-12,y+8,13,col('soft'),'right')}
function twoScene(y){const P=TWO[G.i];if(!P)return allDone(y,TWO.map(P=>`${work(P[0])} = ${fmt(sum(P[0]))} N m = ${P[2]} × ${fmt(P[1])}`));seesaw(y,P[0],[[G.f,P[1]]],{tag:'mass',low:.45,compact:1});
 write(A.narrow?'Drag right weight: up = more':'Drag the right weight up for more, down for less',A.W/2,A.H-16,13,col('soft'));write(`See-saw ${G.i+1} of ${TWO.length}`,A.W-12,y+8,13,col('soft'),'right')}
function chalScene(y){const Q=QS[qi%QS.length]||QS[0];wrap(Q.q,A.W-40,A.narrow?17:19).forEach((r,j)=>write(r,A.W/2,y+30+j*28,A.narrow?17:19))}
function draw(){spots=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=top();[spanner,spanner,callScene,balScene,twoScene,chalScene][Math.min(A.step,5)](y);A.fx.draw(K())}
/* ---------- pointer: tap or drag along the spanner, swing the push, drag a weight to a peg, drag a weight up or down ---------- */
function down(p){const want=['bar','hand',null,'tray','mass'][A.step];if(!want)return false;const z=spots.slice().reverse().find(q=>q.kind===want&&hit(p,q));if(!z)return false;
 grab={z,f:z.f,x:null,y:null,x0:p.x,y0:p.y,f0:G.f};return true}
function move(p){if(!grab)return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<8)return;grab.x=p.x;grab.y=p.y;const z=grab.z;
 if(A.step===0){const v=(p.x-z.bx)/z.s;G.d=SPOTS.reduce((b,x)=>Math.abs(x-v)<Math.abs(b-v)?x:b,SPOTS[0])}
 if(A.step===1){const a=Math.atan2(-(p.y-z.hy),-(p.x-z.hx))*180/Math.PI;G.ang=ANGLES.reduce((b,x)=>Math.abs(x-a)<Math.abs(b-a)?x:b,90)}
 if(A.step===4)G.f=Math.max(50,Math.min(1000,grab.f0+Math.round((grab.y0-p.y)/20)*50));A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;const s=A.step;
 if(s===0){if(g.x==null){const v=(p.x-g.z.bx)/g.z.s;G.d=SPOTS.reduce((b,x)=>Math.abs(x-v)<Math.abs(b-v)?x:b,SPOTS[0])}return report(`You will push ${fmt(G.d)} m from the bolt with ${G.f} N. Tap Push.`)}
 if(s===1)return angle(g.x==null?ANGLES[(ANGLES.indexOf(G.ang)+1)%4]:G.ang);
 if(s===3){if(g.x==null){G.sel=g.f;return report(`${g.f} N picked. Tap a peg on the right, or drag it there.`)}const pg=spots.find(q=>q.kind==='peg'&&hit(p,q));G.sel=g.f;if(!pg){A.redraw();return report('Drop the weight on a peg on the right of the pivot.',true)}return place(g.f,pg.d)}
 if(s===4)return setF(G.f)}
function tapPeg(p){if(A.step!==3)return;const pg=spots.find(q=>q.kind==='peg'&&hit(p,q));if(pg)place(G.sel,pg.d)}
/* ---------- buttons for everything the canvas does ---------- */
function fillPad(){if(!pad)return;pad.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f,on)=>{const b=c.el('button',{type:'button',class:'lbtn'},pad,t);if(on!=null)b.setAttribute('aria-pressed',String(!!on));b.onclick=f};
 if(s===0){FORCES.forEach(f=>add(`Force ${f} N`,()=>{G.f=f;report(`${f} N at ${fmt(G.d)} m. Tap Push.`)},G.f===f));SPOTS.forEach(d=>add(`Push at ${fmt(d)} m`,()=>{G.d=d;report(`You will push ${fmt(d)} m from the bolt with ${G.f} N. Tap Push.`)},G.d===d));add('Push',push)}
 if(s===1)ANGLES.forEach(a=>add(`Angle ${a}°`,()=>angle(a),G.ang===a));
 if(s===2&&!finished()){if(G.last)add('Next see-saw',nextSaw);else[['L','Left side goes down'],['B','It balances'],['R','Right side goes down']].forEach(([k,t])=>add(t,()=>call(k)))}
 if(s===3){TRAY.forEach(f=>add(`Weight ${f} N`,()=>{G.sel=f;report(`${f} N picked. Now choose a peg.`)},G.sel===f));PEGS.forEach(d=>add(`Peg ${fmt(d)} m`,()=>place(G.sel,d)))}
 if(s===4&&!finished()){add('Weight −50 N',()=>setF(G.f-50));add('Weight +50 N',()=>setF(G.f+50))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Moment = force × perpendicular distance from the pivot. Compare the totals on each side.';
 if(tag==='add')m='You added the force and the distance. A moment is force × distance: 20 × 0.3 = 6 N m.';
 if(tag==='divide')m='You divided. A moment is force × distance, not force ÷ distance.';
 if(tag==='near')m='Near the bolt the distance is small, so you need a bigger force for the same moment.';
 if(tag==='along')m='A pull along the spanner passes through the bolt: perpendicular distance 0, so moment 0.';
 if(tag==='heavier')m='The heavier side does not always win: 400 × 1.5 = 600 and 300 × 2 = 600, so it balances.';
 if(tag==='farther')m='Distance alone does not decide it either: 300 × 2 = 600 N m equals 400 × 1.5 = 600 N m.';
 if(tag==='same')m='Same distance only works for the same weight. 200 × 1 = 200, not 600 N m.';
 if(tag==='inverse')m='A lighter weight must sit further out, not nearer: 600 ÷ 200 = 3 m.';
 if(tag==='units')m='A moment is a force times a distance, so its unit is newton metres, N m.';
 if(tag==='perp')m='0.4 m is along the spanner, not perpendicular to the pull. The perpendicular distance is 0.';
 if(tag==='forceonly')m='The force alone is not the moment. Multiply by the perpendicular distance, which is 0 here.';
 if(tag==='sum')m='Add both left moments: 300 × 2 + 200 × 1 = 800 N m. Then 800 ÷ 2 = 400 N.';
 if(tag==='avg')m='Do not average the weights. Add the moments: 600 + 200 = 800 N m, so 800 ÷ 2 = 400 N.';
 if(tag==='lighter')m='The door weighs the same. The handle is far out so your push has a bigger moment.';
 if(tag==='forcebig')m='Your push is the same force. The bigger distance makes the moment bigger.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in G)delete G[k];Object.assign(G,{i:0,f:150,d:.2,ang:90,rot:0,tilt:0,made:[],tried:[],sel:300,placed:null,last:null,msg:null,bad:false,check:()=>{}})}
function open(i){clear();if(i===4)G.f=100;c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 G.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillPad();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const g=gen,q=[];
 if(i===0)[[150,.4],[200,.3],[300,.2]].forEach(([f,d])=>q.push(()=>{G.f=f;G.d=d;push()}));
 if(i===1)ANGLES.forEach(a=>q.push(()=>angle(a)));
 if(i===2)CALL.forEach((S,k)=>{if(k)q.push(nextSaw);const l=sum(S[0]),r=sum(S[1]);q.push(()=>call(same(l,r)?'B':l>r?'L':'R'))});
 if(i===3)[[240,2.5],[300,2],[600,1]].forEach(([f,d])=>q.push(()=>{G.sel=f;place(f,d)}));
 if(i===4)TWO.forEach(P=>q.push(()=>setF(P[2])));
 q.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*400))}
const STEPS=[
{h:'Turning a bolt',p:'A moment is the turning effect of a force: force × distance from the pivot, in newton metres (N m).',
 predict:{q:'You push with the same force, but nearer the bolt. The turning effect is…',opts:['The same: only the force counts','Smaller: the distance counts too'],ans:1},
 task:'Undo the bolt with 3 different forces',show:()=>demo(0),go:()=>open(0)},
{h:'Perpendicular distance',p:'Use the distance at right angles from the pivot to the line of the force.',
 predict:{q:'You pull with 200 N straight along the spanner, towards the bolt. The moment is…',opts:['80 N m: 200 N at 0.4 m','0 N m: the pull goes through the bolt'],ans:1},
 task:'Try all 4 angles',show:()=>demo(1),go:()=>open(1)},
{h:'Which way will it tip?',p:'Left-side moments turn the see-saw anticlockwise; right-side moments turn it clockwise.',
 predict:{q:'A 600 N adult sits 1 m from the pivot. A 300 N child sits 2 m out on the other side. What happens?',opts:['The adult goes down: heavier wins','It balances: 600 N m each way'],ans:1},
 task:'Call all 3 see-saws right',show:()=>demo(2),go:()=>open(2)},
{h:'Principle of moments',p:'Balanced means total clockwise moment = total anticlockwise moment.',
 predict:{q:'A 300 N child balances it 2 m out. A 600 N adult takes their place. To balance, the adult sits…',opts:['4 m out: twice as far','1 m out: half as far'],ans:1},
 task:'Balance it 3 different ways',show:()=>demo(3),go:()=>open(3)},
{h:'More than one force',p:'With two people on one side, add their moments, not their weights.',
 predict:{q:'Left: 300 N at 2 m and 200 N at 0.5 m. What must the right side match?',opts:['500 N: add the weights','700 N m: add the moments'],ans:1},
 task:'Balance both see-saws',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>G.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.25,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;fillPad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Moment lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:p=>{if(A.step===3&&!spots.some(q=>q.kind==='tray'&&hit(p,q))){tapPeg(p);return false}return down(p)},move,up});fillPad()}}).start()})})();
