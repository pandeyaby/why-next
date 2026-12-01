/* Flagship – Comparing lengths by measuring (Mathematics, ages 7-8; CCSS 2.MD.4, NC England Y2-Y3 measurement). The
   learner slides a crayon to 0 to read its length, drags a bracket over the part of a pencil that sticks out past the
   crayon, hops on a number line from 9 to 16 to see 16 − 9 = 7, drags a tape measure onto a desk and a shelf that cannot
   stand side by side and picks the difference, and stretches a snake to be 5 cm shorter than another. Not flagcmpm
   (> < = and ordering), flagmcalc (units and totals), flaglenht (non-standard units) or flagindir (comparing with
   string). Data and drawing helpers: longer_art.js. */
(()=>{const E=LNG;
/* challenge replies: each names the slip */
function slip(tag){let m='Find the difference: take the shorter length from the longer one.';
 if(tag==='add')m='Adding puts the two end to end. How much longer means the difference: take the shorter from the longer, or count on.';
 if(tag==='big')m='That is the length of the longer one. How much longer is only the part that sticks out past the shorter one.';
 if(tag==='end')m='The ribbon does not start at 0, so 10 is not its length. Take the start from the end: 10 − 2 = 8 cm.';
 if(tag==='marks')m='Count the spaces between the marks, not the marks. From 2 to 10 there are 8 one-centimetre spaces.';
 if(tag==='tens')m='Check the tens: 8 tens take away 6 tens is 2 tens, and the 5 ones stay. 85 − 60 = 25.';
 if(tag==='shortadd')m='Shorter means less. Take the 5 away: 14 − 5 = 9 cm.';
 if(tag==='diffonly')m='5 cm is how much shorter it is, not how long it is. 14 − 5 = 9 cm.';
 if(tag==='unit')m='A length needs its unit. Say 4 cm longer, not just 4, or nobody knows if it is 4 cm or 4 m.';
 if(tag==='short9')m='9 cm is how long the crayon is. How much shorter is the gap between them: 16 − 9 = 7 cm.';return m}
VIS.reg('flaglonger',c=>{
let A,pad,quiz,qi=-1,run=0,grab=null,G={};const S={};
const MODE=['slide','gap','hop','apart','snake','quiz'],DESK=60,SHELF=85,PEN=16,CRAY=9,RED=14,WANT=9;
const near=(p,r,m)=>!!r&&p.x>=r.x-m&&p.x<=r.x+r.w+m&&p.y>=r.y-m&&p.y<=r.y+r.h+m;
function say(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' '+scene());pads();A.redraw();S.check()}
function scene(){const m=MODE[A.step];if(m==='slide')return`The crayon starts at ${S.s} and ends at ${S.s+CRAY}.`;
 if(m==='gap')return`Pencil 0 to ${PEN}, crayon 0 to ${CRAY}. The bracket runs from ${CRAY} to ${S.g}: ${S.g-CRAY} cm.`;
 if(m==='hop')return`The frog is on ${S.cur}. Hops so far: ${S.hops.length?S.hops.map((h,i)=>'+'+(h-(i?S.hops[i-1]:CRAY))).join(', '):'none'}.`;
 if(m==='apart')return`Desk: ${S.rd.desk==null?'not measured':S.rd.desk+' cm'}. Shelf: ${S.rd.shelf==null?'not measured':S.rd.shelf+' cm'}.`;
 if(m==='snake')return`Red snake ${RED} cm, green snake ${S.n} cm.`;return''}
/* ---- step 1: slide the crayon to 0 ---- */
function setStart(s){if(S.won)return;s=Math.max(0,Math.min(20-CRAY,s));if(s===S.s)return;S.s=s;A.sound.tick();
 if(s===0){S.won=1;A.sound.pop();return say(`It starts at 0 and ends at ${CRAY}. The crayon is ${CRAY} cm long.`,false)}
 say(`It starts at ${s} and ends at ${s+CRAY}. The end mark is not its length while the start is not on 0.`,true)}
/* ---- step 2: bracket over the part that sticks out ---- */
function setGap(v){if(S.won)return;v=Math.max(CRAY,Math.min(20,v));if(v===S.g)return;S.g=v;A.sound.tick();const d=v-CRAY;
 if(v===PEN){S.won=1;A.sound.pop();return say(`The bracket covers just the part that sticks out: ${d} cm. The pencil is ${d} cm longer.`,false)}
 if(v>PEN)return say(`${d} cm goes past the end of the pencil. Bring it back to where the pencil ends.`,true);
 say(`${d} cm so far. Some of the pencil still sticks out past the bracket.`,!d?false:true)}
/* ---- step 3: hops on the number line ---- */
function hopTo(v){if(S.won)return;if(v<=S.cur||v>20)return say('Hop forwards, to a number bigger than where the frog is.',true);
 S.hops.push(v);S.cur=v;A.sound.tick();const sum=v-CRAY,parts=S.hops.map((h,i)=>h-(i?S.hops[i-1]:CRAY));
 if(v===PEN){S.won=1;A.sound.pop();return say(`${parts.join(' + ')} = ${sum}. From 9 to 16 is ${sum}, so 16 − 9 = ${sum}.`,false)}
 if(v>PEN)return say(`${v} is past 16. Tap Undo and hop to 16 exactly.`,true);
 say(`On ${v}. The hops so far make ${sum}. Keep going to 16.`,false)}
function undo(){if(S.won||!S.hops.length)return;S.hops.pop();S.cur=S.hops.length?S.hops[S.hops.length-1]:CRAY;A.sound.tick();say(`Back on ${S.cur}.`,false)}
/* ---- step 4: measure apart, then pick the difference ---- */
function measure(w){if(S.won||S.pick)return;S.rp=w;S.rd[w]=w==='desk'?DESK:SHELF;S.rx=S.ry=0;A.sound.tick();
 if(S.rd.desk!=null&&S.rd.shelf!=null)return say('Both measured. Now pick how much taller the shelf is, under the picture.',false);
 say(`The ${w} is ${S.rd[w]} cm tall. Now measure the ${w==='desk'?'shelf':'desk'}.`,false)}
function pick(v){if(S.won)return;if(v===SHELF-DESK){S.won=1;A.sound.pop();return say(`${SHELF} − ${DESK} = ${v}. The shelf is ${v} cm taller.`,false)}
 if(v===SHELF+DESK)return say(`${v} cm is the desk and shelf put on top of each other. Find the difference instead.`,true);
 say(`${v} cm is how tall the shelf is. How much taller is only the extra part above the desk height.`,true)}
/* ---- step 5: make the green snake 5 cm shorter ---- */
function setLen(n){if(S.won)return;n=Math.max(1,Math.min(20,n));if(n===S.n)return;S.n=n;A.sound.tick();const d=RED-n;
 if(n===WANT){S.won=1;A.sound.pop();return say(`Green is ${n} cm and red is ${RED} cm. Green is 5 cm shorter.`,false)}
 if(n===RED+5)return say(`Green is ${n} cm: that is 5 cm longer than red, not shorter. Shorter means less.`,true);
 if(d<0)return say(`Green is ${n} cm, longer than red. Make it shorter.`,true);
 say(d===0?`Green is ${RED} cm, the same as red.`:`Green is ${n} cm, so it is ${d} cm shorter. You need 5 cm shorter.`,true)}
/* ---- drawing ---- */
function draw(){const g=A.ctx,dk=A.col.dark,W=A.W,H=A.H,ink=dk?E.PALE:E.INK,n=A.narrow;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,W,H);G={};const m=MODE[A.step];
 if(m==='quiz'){const y=E.head(g,W,n,dk,'Challenge: how much longer?',1),Q=E.QS[Math.max(0,qi)%E.QS.length],f=`800 ${n?21:25}${E.F}`,L=E.words(g,Q.q,W-40,f);
  g.font=f;g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,W/2,(y+H)/2+(i-(L.length-1)/2)*30));return}
 const y0=E.head(g,W,n,dk,S.won?E.DONE[A.step]:E.TXT[A.step],S.won,S.msg,S.bad),room=H-y0-10,x0=24,u=(W-72)/20;G.x0=x0;G.u=u;
 const bh=Math.max(26,Math.min(38,room/6));
 if(m==='slide'){const ry=y0+room*.55;G.cr={x:x0+S.s*u,y:ry-bh-8,w:CRAY*u,h:bh};E.ruler(g,x0,ry,u,20,n);
  E.stick(g,G.cr.x,G.cr.y,G.cr.w,bh,'#1d4ed8','#ffffff','crayon',1);
  [[S.s,'start'],[S.s+CRAY,'end']].forEach(([v,t])=>{const x=x0+v*u;g.strokeStyle=dk?'#fbbf24':'#b45309';g.setLineDash([4,4]);g.lineWidth=2;g.beginPath();g.moveTo(x,G.cr.y-6);g.lineTo(x,ry);g.stroke();g.setLineDash([]);E.text(g,`${t} ${v}`,x,G.cr.y-16,n?12:14,ink)});
  E.text(g,'Drag the crayon',W/2,Math.min(H-12,ry+62),n?13:15,dk?'#cbd5e1':'#475569',0,700)}
 if(m==='gap'){const ry=y0+room*.72,py=ry-2*bh-22,cy=ry-bh-8;E.ruler(g,x0,ry,u,20,n);
  E.stick(g,x0,py,PEN*u,bh,'#facc15','#422006','pencil',1);E.stick(g,x0,cy,CRAY*u,bh,'#1d4ed8','#ffffff','crayon',1);
  const bx=x0+CRAY*u,bw=(S.g-CRAY)*u,by=py-24;G.br={x:bx+bw-16,y:by-14,w:32,h:2*bh+60};
  g.strokeStyle='#ea580c';g.lineWidth=4;g.beginPath();g.moveTo(bx,by+8);g.lineTo(bx,by);g.lineTo(bx+bw,by);g.lineTo(bx+bw,by+8);g.stroke();
  g.fillStyle='rgba(234,88,12,.16)';g.fillRect(bx,py,bw,ry-py);g.strokeStyle='#ea580c';g.setLineDash([5,4]);g.lineWidth=2;g.beginPath();g.moveTo(bx+bw,by);g.lineTo(bx+bw,ry);g.stroke();g.setLineDash([]);
  g.fillStyle='#ea580c';g.beginPath();g.arc(bx+bw,by,13,0,7);g.fill();E.text(g,'↔',bx+bw,by,14,'#ffffff');
  E.text(g,`${S.g-CRAY} cm`,bx+Math.max(bw/2,30),by-22,n?16:19,dk?'#fdba74':'#9a3412')}
 if(m==='hop'){const ly=y0+room*.62;G.line={x:x0-10,y:ly-40,w:20*u+20,h:80};g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.moveTo(x0-8,ly);g.lineTo(x0+20*u+8,ly);g.stroke();
  for(let i=0;i<=20;i++){const x=x0+i*u,key=i===CRAY||i===PEN;g.lineWidth=key?3:1.5;g.beginPath();g.moveTo(x,ly-(key?10:6));g.lineTo(x,ly+(key?10:6));g.stroke();if(key||(Math.abs(i-CRAY)>1&&Math.abs(i-PEN)>1&&(!n||i%5===0)))E.text(g,String(i),x,ly+24,n?12:14,key?(dk?'#fbbf24':'#b45309'):ink)}
  let from=CRAY;S.hops.forEach(h=>{const a=x0+from*u,b=x0+h*u,mid=(a+b)/2,r=(b-a)/2;g.strokeStyle=h>PEN?E.NO:'#16a34a';g.lineWidth=3;g.beginPath();g.ellipse(mid,ly,r,Math.min(60,22+r*.6),0,Math.PI,0);g.stroke();
   E.text(g,'+'+(h-from),mid,ly-Math.min(60,22+r*.6)-12,n?13:16,dk?'#86efac':'#166534');from=h});
  const fx=x0+S.cur*u;g.fillStyle='#16a34a';g.beginPath();g.arc(fx,ly-12,11,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(fx-4,ly-15,2.6,0,7);g.arc(fx+4,ly-15,2.6,0,7);g.fill();
  E.text(g,`Hops add up to ${S.cur-CRAY}`,W/2,Math.min(H-14,ly+52),n?14:17,ink)}
 if(m==='apart'){const fy=y0+room-26,top=y0+20,cmH=(fy-top)/100,dx=W*.3,sx=W*.72,dw=Math.min(120,W*.2),sw=Math.min(90,W*.15);G.cm=cmH;G.fy=fy;
  g.fillStyle=dk?'#334155':'#e7e5e4';g.fillRect(0,fy,W,H-fy);g.fillStyle=dk?'#475569':'#a8a29e';g.fillRect(W/2-3,top,6,fy-top);
  g.fillStyle='#92400e';g.fillRect(dx-dw/2,fy-DESK*cmH,dw,10);g.fillRect(dx-dw/2+6,fy-DESK*cmH,8,DESK*cmH);g.fillRect(dx+dw/2-14,fy-DESK*cmH,8,DESK*cmH);
  g.fillStyle='#7c2d12';g.fillRect(sx-sw/2,fy-SHELF*cmH,sw,SHELF*cmH);g.fillStyle='#fde68a';[.25,.5,.75].forEach(k=>g.fillRect(sx-sw/2+5,fy-SHELF*cmH*k,sw-10,5));
  E.text(g,'desk',dx,fy+14,n?13:15,ink);E.text(g,'shelf',sx,fy+14,n?13:15,ink);
  G.desk={x:dx-dw/2,y:fy-DESK*cmH,w:dw,h:DESK*cmH};G.shelf={x:sx-sw/2,y:fy-SHELF*cmH,w:sw,h:SHELF*cmH};
  const home=S.rp==='desk'?dx+dw/2+8:S.rp==='shelf'?sx+sw/2+8:W/2-34,tx=home+S.rx,tw=24,ty=fy-100*cmH+S.ry;G.tape={x:tx,y:ty,w:tw,h:100*cmH};
  g.fillStyle='#fde047';E.rr(g,tx,ty,tw,100*cmH,4);g.fill();g.strokeStyle='#713f12';g.lineWidth=1.5;g.stroke();
  for(let i=0;i<=100;i+=5){const yy=ty+100*cmH-i*cmH;g.beginPath();g.moveTo(tx,yy);g.lineTo(tx+(i%10?7:12),yy);g.stroke();if(i%20===0)E.text(g,String(i),tx+tw-6,yy,n?9:11,'#422006','right')}
  ['desk','shelf'].forEach(w=>{if(S.rd[w]==null)return;const r=G[w];E.text(g,`${S.rd[w]} cm`,r.x+r.w/2,r.y-14,n?15:18,dk?'#86efac':E.OK)})}
 if(m==='snake'){const ry=y0+room*.74,a=ry-2*bh-50,b=ry-bh-14;E.ruler(g,x0,ry,u,20,n);
  E.stick(g,x0,a,RED*u,bh,'#dc2626','#ffffff','red');E.stick(g,x0,b,S.n*u,bh,'#15803d','#ffffff','green');
  E.text(g,`Red: ${RED} cm`,x0,a-12,n?13:15,ink,'left');E.text(g,`Green: ${S.n} cm`,x0,b-12,n?13:15,ink,'left');
  const ex=x0+S.n*u;G.gr={x:ex-20,y:b-10,w:40,h:bh+20};g.fillStyle='#15803d';g.beginPath();g.arc(ex,b+bh/2,12,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();
  if(S.n<RED){g.fillStyle='rgba(220,38,38,.15)';g.fillRect(ex,b,(RED-S.n)*u,bh);E.text(g,`${RED-S.n} cm`,ex+(RED-S.n)*u/2,b+bh/2,n?12:14,dk?'#fca5a5':E.NO)}}
 A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];if(m==='quiz'||S.won)return false;
 if(m==='slide'&&near(p,G.cr,18)){grab={t:'cr',dx:p.x-G.cr.x};return true}
 if(m==='gap'&&(near(p,G.br,14)||Math.abs(p.x-(G.x0+S.g*G.u))<30)){grab={t:'gap'};move(p);return true}
 if(m==='hop'&&near(p,G.line,10)){hopTo(Math.round((p.x-G.x0)/G.u));return false}
 if(m==='apart'&&!S.pick&&near(p,G.tape,14)){grab={t:'tape',x0:p.x-S.rx,y0:p.y-S.ry};return true}
 if(m==='snake'&&(near(p,G.gr,10))){grab={t:'sn'};return true}
return false}
function move(p){if(!grab)return;const{x0,u}=G;if(grab.t==='cr')setStart(Math.round((p.x-grab.dx-x0)/u));else if(grab.t==='gap')setGap(Math.round((p.x-x0)/u));
 else if(grab.t==='sn')setLen(Math.round((p.x-x0)/u));else if(grab.t==='tape'){S.rx=p.x-grab.x0;S.ry=p.y-grab.y0;A.redraw()}}
function up(){if(!grab)return;const gb=grab;grab=null;if(gb.t!=='tape')return;const t=G.tape,cx=t.x+t.w/2,hit=['desk','shelf'].find(w=>{const r=G[w];return cx>r.x-40&&cx<r.x+r.w+60});
 if(hit)measure(hit);else{A.tween(S,{rx:0,ry:0},300,'out');say('Drop the tape measure right next to the desk or the shelf, standing on the floor.',true)}}
/* ---- buttons twin every canvas move ---- */
function pads(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step];if(m==='quiz'||S.won)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='slide'){b('Slide crayon left',()=>setStart(S.s-1));b('Slide crayon right',()=>setStart(S.s+1))}
 if(m==='gap'){b('Bracket shorter',()=>setGap(S.g-1));b('Bracket longer',()=>setGap(S.g+1))}
 if(m==='hop'){b('Hop 1',()=>hopTo(S.cur+1));b('Hop to the next ten',()=>hopTo(Math.floor(S.cur/10)*10+10));b('Hop 5',()=>hopTo(S.cur+5));b('Undo',undo)}
 if(m==='apart'){if(S.rd.desk==null)b('Measure the desk',()=>measure('desk'));if(S.rd.shelf==null)b('Measure the shelf',()=>measure('shelf'));
  if(S.rd.desk!=null&&S.rd.shelf!=null)[145,25,85].forEach(v=>b(`Shelf is ${v} cm taller`,()=>pick(v)))}
 if(m==='snake'){b('Green shorter',()=>setLen(S.n-1));b('Green longer',()=>setLen(S.n+1))}}
/* ---- challenge ---- */
function next(){qi++;const Q=E.QS[qi%E.QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,opts=all.slice(k).concat(all.slice(0,k));
 quiz.innerHTML='';c.el('p',{},quiz,'').innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},quiz),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz,'');
 opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a}.`:'\u2717 '+slip(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=next;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{s:3,g:CRAY,cur:CRAY,hops:[],rd:{desk:null,shelf:null},rp:null,rx:0,ry:0,pick:0,n:12,won:0,msg:null,bad:false,check:()=>{}})}
function begin(i){wipe();c.say(E.DESC[i]);A.cv.setAttribute('aria-label',E.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&S.won&&(!STEPS[i].predict||A.pred[i]!=null))A.done(E.DONE[i]+A.reveal(i))};pads();A.redraw()}
function act(i,list){STEPS[i].go();const e=run;list.forEach((f,k)=>setTimeout(()=>{if(e===run)f()},350+k*450))}
const STEPS=[
{h:'Start at 0',p:E.TXT[0],predict:{q:'The crayon starts at 3 and ends at 12 on the ruler. How long is it?',opts:['12 cm','10 cm','9 cm'],ans:2},task:'Drag the crayon so it starts at 0',show:()=>act(0,[()=>setStart(2),()=>setStart(1),()=>setStart(0)]),go:()=>begin(0)},
{h:'The part that sticks out',p:E.TXT[1],predict:{q:'The pencil is 16 cm and the crayon is 9 cm. How much longer is the pencil?',opts:['25 cm','7 cm','16 cm'],ans:1},task:'Drag the bracket over the part that sticks out',show:()=>act(1,[()=>setGap(12),()=>setGap(PEN)]),go:()=>begin(1)},
{h:'Count on to find the gap',p:E.TXT[2],task:'Hop from 9 to 16 and add the hops',show:()=>act(2,[()=>hopTo(10),()=>hopTo(PEN)]),go:()=>begin(2)},
{h:'Measure things apart',p:E.TXT[3],predict:{q:'The desk and the shelf are in different rooms. Can you find how much taller the shelf is?',opts:['No: they must stand side by side','Yes: measure both, then find the difference','Only by guessing'],ans:1},task:'Measure both, then pick how much taller',show:()=>act(3,[()=>measure('desk'),()=>measure('shelf'),()=>pick(25)]),go:()=>begin(3)},
{h:'How much shorter?',p:E.TXT[4],predict:{q:'The red snake is 14 cm. The green snake is 5 cm shorter. How long is the green snake?',opts:['19 cm','9 cm','5 cm'],ans:1},task:'Make the green snake 5 cm shorter than red',show:()=>act(4,[()=>setLen(11),()=>setLen(10),()=>setLen(WANT)]),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.6,tall:1.1,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;pads()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pads()}}).start()})})();
