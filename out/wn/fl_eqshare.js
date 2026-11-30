/* Flagship – Splitting shapes into equal parts (Mathematics, ages 7-8; CCSS 2.G.3, NC England Y1-2 fractions). The
   learner drags a cut along a 12-square bar until the two pieces are halves, turns two cuts round a 12-slice pizza until
   the three parts are thirds, paints a 4 by 4 grid into quarters two different ways, moves the small piece of a triangle
   half into the gap to see it fill the rectangle half (equal shares need not have the same shape), and cuts two equal
   bars into thirds and quarters to see that more parts means smaller parts. Not flagfrac (equivalent fractions on
   bars) or flagfcmp (comparing written fractions). Data and drawing helpers: eqshare_art.js. */
(()=>{const E=EQS;
/* challenge replies: each names the slip */
function slip(tag){let m='Equal shares must be the same size. Count the squares or slices in each part.';
 if(tag==='count'||tag==='count3')m='Counting pieces is not enough. Halves and thirds must be equal parts, the same size.';
 if(tag==='small'||tag==='small3')m='A half or a third is one of the equal parts. If the parts are not the same size, none of them is a half or a third.';
 if(tag==='four')m='4 is more than 2, but 4 parts are smaller parts. A whole cut into 4 has smaller pieces than one cut into 2.';
 if(tag==='same')m='Cut the same pizza into 2 and into 4: each quarter is half of a half, so it is smaller.';
 if(tag==='cuts')m='Count the pieces, not the cuts. Two straight cuts across a bar already make 3 pieces.';
 if(tag==='one')m='One cut across a bar makes 2 pieces, not 3. Thirds need 3 equal pieces.';
 if(tag==='look'||tag==='look2')m='They look different, but each is half of the same square. Move the small piece of the triangle and it fills the rectangle exactly.';
 if(tag==='name')m='A third is one of 3 equal parts. One of 4 equal parts is a quarter.';
 if(tag==='word')m='We say a quarter (or a fourth), not a four. It is one of 4 equal parts.';
 if(tag==='two')m='2 thirds leave one third still missing. 3 thirds make the whole.';
 if(tag==='four3')m='There are only 3 equal parts in thirds, so 3 thirds make one whole.';return m}
VIS.reg('flageqshare',c=>{
let A,pad,quiz,qi=-1,run=0,grab=null,G={};const S={};
const MODE=['bar','pizza','grid','move','bars','quiz'];
const inR=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function say(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' '+scene());pads();A.redraw();S.check()}
function scene(){const m=MODE[A.step];if(m==='bar')return`The cut is after column ${S.k}: ${2*S.k} squares and ${12-2*S.k} squares.`;
 if(m==='pizza')return`The parts have ${S.a}, ${S.b-S.a} and ${12-S.b} slices.`;
 if(m==='grid'){const n=[0,1,2,3].map(k=>S.cells.filter(v=>v===k).length);return`Red ${n[0]}, blue ${n[1]}, green ${n[2]}, yellow ${n[3]} squares; ${S.cells.filter(v=>v<0).length} empty.`}
 if(m==='move')return S.moved?'The small piece now fills the gap: the left half is a rectangle of 8 squares.':'The left half is a triangle of 8 squares; the right half is a rectangle of 8 squares.';
 if(m==='bars')return`Top bar: ${S.n} equal parts. Bottom bar: ${S.m} equal parts.`;return''}
/* ---- step 1: bar cut ---- */
function setCut(k){if(S.won)return;k=Math.max(1,Math.min(5,k));if(k===S.k)return;S.k=k;A.sound.tick();
 const L=2*k,R=12-L;if(L===R){S.won=1;A.sound.pop();return say('6 squares and 6 squares. The two pieces are equal, so each is a half.',false)}
 say(`${L} squares and ${R} squares: not equal, so these pieces are not halves.`,true)}
/* ---- step 2: pizza cuts (positions 0-11 round the edge; 0 is fixed at the top) ---- */
function setSpoke(w,v){if(S.won)return;const lo=w==='a'?1:S.a+1,hi=w==='a'?S.b-1:11;v=Math.max(lo,Math.min(hi,v));if(v===S[w])return;S[w]=v;A.sound.tick();
 const p=[S.a,S.b-S.a,12-S.b];if(p.every(x=>x===4)){S.won=1;A.sound.pop();return say('4, 4 and 4 slices. Three equal parts: each one is a third.',false)}
 say(`${p.join(', ')} slices: not the same size, so not thirds yet.`,true)}
/* ---- step 3: paint quarters ---- */
const key=cells=>{const g=[[],[],[],[]];cells.forEach((v,i)=>g[v].push(i));return g.map(x=>x.join('.')).sort().join('|')};
function joined(cells,col){const own=cells.map((v,i)=>v===col?i:-1).filter(i=>i>=0);if(!own.length)return false;const seen=new Set([own[0]]),st=[own[0]];
 while(st.length){const i=st.pop(),r=i>>2,q=i&3;[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].forEach(([y,x])=>{const j=y*4+x;if(y>=0&&y<4&&x>=0&&x<4&&cells[j]===col&&!seen.has(j)){seen.add(j);st.push(j)}})}return seen.size===own.length}
function judge(){if(S.cells.some(v=>v<0))return say(`${S.cells.filter(v=>v<0).length} squares still empty. Paint them all.`,false);
 const n=[0,1,2,3].map(k=>S.cells.filter(v=>v===k).length),bad=n.findIndex(x=>x!==4);
 if(bad>=0){const big=n.indexOf(Math.max(...n)),sm=n.indexOf(Math.min(...n));return say(`${E.PAINT[big][0]} has ${n[big]} squares and ${E.PAINT[sm][0]} has ${n[sm]}: the shares are not equal.`,true)}
 const split=[0,1,2,3].find(k=>!joined(S.cells,k));if(split!=null)return say(`The ${E.PAINT[split][0]} share is in two bits. Make each share one piece.`,true);
 const k=key(S.cells);if(S.ways.includes(k))return say('Those are quarters, but the same way as before. Clear and try other shapes.',true);
 S.ways.push(k);A.sound.pop();if(S.ways.length>=2){S.won=1;return say('Quarters again, a new way! 4 equal shares of 4 squares each.',false)}
 say('Quarters! Each colour has 4 of the 16 squares. Now tap Clear and make quarters a different way.',false)}
function paint(i){if(S.won||i<0||S.cells[i]===S.pen)return;S.cells[i]=S.pen;A.sound.tick();judge()}
function preset(n){if(S.won)return;S.cells=E.PRESET[n].slice();judge()}
function clear(){if(S.won)return;S.cells=Array(16).fill(-1);say('Cleared. Pick a colour and paint again.',false)}
/* ---- step 4: move the small piece ---- */
function moveIn(){if(S.won||S.moved)return;S.moved=1;S.dx=S.dy=0;const e=run;A.tween(S,{th:Math.PI},900,'io',()=>{if(e!==run)return;S.won=1;A.sound.pop();say('It fits! The triangle half is now the same rectangle as the other half: 8 squares each.',false)});A.redraw()}
/* ---- step 5: bars in more or fewer parts ---- */
function setBar(w,d){if(S.won)return;const v=Math.max(2,Math.min(6,S[w]+d));if(v===S[w])return;S[w]=v;A.sound.tick();
 if(S.n===3&&S.m===4){S.won=1;A.sound.pop();return say('One third (top) is longer than one quarter (bottom).',false)}
 say(`Top: ${E.fname(S.n)}. Bottom: ${E.fname(S.m)}. ${S.n===S.m?'Same parts, same size.':(S.n<S.m?'The top part is bigger: fewer parts.':'The bottom part is bigger: fewer parts.')}`,false)}
/* ---- drawing ---- */
function grid(g,x,y,cols,rows,u,line){g.strokeStyle=line;g.lineWidth=1;for(let i=0;i<=cols;i++){g.beginPath();g.moveTo(x+i*u,y);g.lineTo(x+i*u,y+rows*u);g.stroke()}for(let j=0;j<=rows;j++){g.beginPath();g.moveTo(x,y+j*u);g.lineTo(x+cols*u,y+j*u);g.stroke()}}
function text(g,t,x,y,size,col,al){g.font=`800 ${size}${E.F}`;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function draw(){const g=A.ctx,dk=A.col.dark,W=A.W,H=A.H,ink=dk?E.PALE:E.INK,line=dk?'#475569':'#94a3b8';g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,W,H);G={};const m=MODE[A.step];
 if(m==='quiz'){const y=E.head(g,W,A.narrow,dk,'Challenge: equal parts',1),Q=E.QS[Math.max(0,qi)%E.QS.length],f=`800 ${A.narrow?21:25}${E.F}`,L=E.words(g,Q.q,W-40,f);
  g.font=f;g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,W/2,(y+H)/2+(i-(L.length-1)/2)*30));return}
 const y0=E.head(g,W,A.narrow,dk,S.won?E.DONE[A.step]:E.TXT[A.step],S.won,S.msg,S.bad),room=H-y0-12;
 if(m==='bar'){const u=Math.min((W-40)/6,(room-50)/2),x=(W-6*u)/2,y=y0+8;G.bar={x,y,w:6*u,h:2*u,u};
  g.fillStyle='#a16207';E.rr(g,x,y,S.k*u,2*u,8);g.fill();g.fillStyle='#78350f';E.rr(g,x+S.k*u,y,(6-S.k)*u,2*u,8);g.fill();grid(g,x,y,6,2,u,'#fde68a');
  const cx=x+S.k*u;g.strokeStyle=E.CUT;g.lineWidth=6;g.beginPath();g.moveTo(cx,y-8);g.lineTo(cx,y+2*u+8);g.stroke();g.fillStyle=E.CUT;g.beginPath();g.arc(cx,y+u,14,0,7);g.fill();
  text(g,`${2*S.k} squares`,x+S.k*u/2,y+2*u+24,A.narrow?14:17,ink);text(g,`${12-2*S.k} squares`,cx+(6-S.k)*u/2,y+2*u+24,A.narrow?14:17,ink)}
 if(m==='pizza'){const r=Math.min(W*.3,room/2-14),cx=W/2,cy=y0+room/2;G.piz={cx,cy,r};const ang=i=>-Math.PI/2+i*Math.PI/6,parts=[[0,S.a],[S.a,S.b],[S.b,12]],ok=parts.every(([s,e])=>e-s===4);
  parts.forEach(([s,e],k)=>{g.fillStyle=['#fbbf24','#fb923c','#facc15'][k];g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,ang(s),ang(e));g.closePath();g.fill()});
  g.strokeStyle='#92400e';g.lineWidth=5;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
  for(let i=0;i<12;i++){g.strokeStyle='#78350f';g.lineWidth=2;g.beginPath();g.moveTo(cx+Math.cos(ang(i))*r*.9,cy+Math.sin(ang(i))*r*.9);g.lineTo(cx+Math.cos(ang(i))*r,cy+Math.sin(ang(i))*r);g.stroke()}
  [0,S.a,S.b].forEach((v,k)=>{g.strokeStyle=k?E.CUT:'#1e293b';g.lineWidth=5;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(ang(v))*r,cy+Math.sin(ang(v))*r);g.stroke();
   if(k){g.fillStyle=E.CUT;g.beginPath();g.arc(cx+Math.cos(ang(v))*r,cy+Math.sin(ang(v))*r,13,0,7);g.fill();text(g,k===1?'A':'B',cx+Math.cos(ang(v))*r,cy+Math.sin(ang(v))*r,13,'#ffffff')}});
  parts.forEach(([s,e])=>{const a=ang((s+e)/2);text(g,String(e-s),cx+Math.cos(a)*r*.55,cy+Math.sin(a)*r*.55,A.narrow?20:24,ok?E.OK:E.INK)})}
 if(m==='grid'){const u=Math.min((W-40)/4,(room-58)/4),x=(W-4*u)/2,y=y0+56;G.grid={x,y,u};G.pens=[];
  E.PAINT.forEach(([n,col],k)=>{const sw={x:W/2-2*58+k*58+4,y:y0+2,w:50,h:46};G.pens.push(sw);g.fillStyle=col;E.rr(g,sw.x,sw.y,sw.w,sw.h,10);g.fill();if(S.pen===k){g.strokeStyle=ink;g.lineWidth=4;E.rr(g,sw.x-3,sw.y-3,sw.w+6,sw.h+6,12);g.stroke()}});
  S.cells.forEach((v,i)=>{g.fillStyle=v<0?(dk?'#1e293b':'#ffffff'):E.PAINT[v][1];g.fillRect(x+(i&3)*u,y+(i>>2)*u,u,u)});grid(g,x,y,4,4,u,dk?'#94a3b8':'#475569');
  text(g,`Ways found: ${S.ways.length} of 2`,W/2,Math.min(H-12,y+4*u+16),A.narrow?13:15,ink)}
 if(m==='move'){const s=Math.min((W-60)/2,room-40),u=s/4,lx=W/2-s-15,rx=W/2+15,y=y0+6;G.sq={lx,y,u};
  [[lx,'Cut corner to corner'],[rx,'Cut down the middle']].forEach(([x,t])=>{g.fillStyle=dk?'#1e293b':'#ffffff';g.fillRect(x,y,s,s)});
  const P=(x,px,py)=>[x+px*u,y+py*u];g.fillStyle=E.SHADE;
  const tri=[[0,4],[4,4],[4,0]].map(([a,b])=>P(lx,a,b));if(S.th>0||S.moved||S.dx||S.dy){g.beginPath();[[2,4],[4,4],[4,0],[2,2]].map(([a,b])=>P(lx,a,b)).forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()}else{g.beginPath();tri.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()}
  /* the small piece: triangle (0,4),(2,4),(2,2), turned by th about (2,2), plus any drag offset */
  const cs=Math.cos(S.th),sn=Math.sin(S.th),pc=[[0,4],[2,4],[2,2]].map(([a,b])=>{const X=a-2,Y=b-2;return[lx+(2+X*cs-Y*sn)*u+S.dx,y+(2+X*sn+Y*cs)*u+S.dy]});
  g.fillStyle='#d97706';g.beginPath();pc.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=2.5;g.stroke();G.piece=pc;
  if(!S.moved){g.setLineDash([6,5]);g.strokeStyle=E.CUT;g.fillStyle='rgba(220,38,38,.18)';g.lineWidth=2.5;g.beginPath();[[2,0],[4,0],[2,2]].map(([a,b])=>P(lx,a,b)).forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill();g.stroke();g.setLineDash([]);text(g,'gap',lx+3*u,y+.55*u,A.narrow?12:15,dk?'#fca5a5':E.CUT)}
  g.fillStyle=E.SHADE;g.fillRect(rx+2*u,y,2*u,s);grid(g,lx,y,4,4,u,line);grid(g,rx,y,4,4,u,line);
  g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(lx,y,s,s);g.strokeRect(rx,y,s,s);g.beginPath();g.moveTo(lx,y+s);g.lineTo(lx+s,y);g.moveTo(rx+2*u,y);g.lineTo(rx+2*u,y+s);g.stroke();
  text(g,'Half: triangle',lx+s/2,y+s+18,A.narrow?13:16,ink);text(g,'Half: rectangle',rx+s/2,y+s+18,A.narrow?13:16,ink)}
 if(m==='bars'){const bw=W-150,bh=Math.min(60,room/4),x=24,ys=[y0+20,y0+40+bh+30];G.knobs=[];
  [['n',ys[0]],['m',ys[1]]].forEach(([w,y])=>{const n=S[w],pw=bw/n;g.fillStyle=dk?'#1e293b':'#ffffff';g.fillRect(x,y,bw,bh);g.fillStyle=E.SHADE;g.fillRect(x,y,pw,bh);
   g.strokeStyle=ink;g.lineWidth=2.5;g.strokeRect(x,y,bw,bh);for(let i=1;i<n;i++){g.beginPath();g.moveTo(x+i*pw,y);g.lineTo(x+i*pw,y+bh);g.stroke()}
   text(g,E.one(n),x+pw/2,y+bh+16,A.narrow?13:16,ink);const kx=x+bw+30,ky=y+bh/2;E.knob(g,kx,ky,22,'−',dk,n<=2);E.knob(g,kx+54,ky,22,'+',dk,n>=6);G.knobs.push({w,d:-1,x:kx-24,y:ky-24,w2:48},{w,d:1,x:kx+30,y:ky-24,w2:48})})}
 A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];if(m==='quiz'||S.won)return false;
 if(m==='bar'&&inR(p,{x:G.bar.x-20,y:G.bar.y-20,w:G.bar.w+40,h:G.bar.h+40})){grab={t:'bar'};move(p);return true}
 if(m==='pizza'){const{cx,cy,r}=G.piz;if(Math.hypot(p.x-cx,p.y-cy)>r+30)return false;const pos=posAt(p),da=Math.abs(pos-S.a),db=Math.abs(pos-S.b);grab={t:'piz',w:da<=db?'a':'b'};move(p);return true}
 if(m==='grid'){const k=G.pens.findIndex(r=>inR(p,r));if(k>=0){S.pen=k;A.sound.tick();say(`Painting ${E.PAINT[k][0]}.`,false);return false}const i=cellAt(p);if(i>=0){grab={t:'paint'};paint(i);return true}return false}
 if(m==='move'&&!S.moved){const[a,b,cc]=G.piece,cx=(a[0]+b[0]+cc[0])/3,cy=(a[1]+b[1]+cc[1])/3;if(Math.hypot(p.x-cx,p.y-cy)<G.sq.u*1.6){grab={t:'piece',x0:p.x,y0:p.y};return true}return false}
 if(m==='bars'){const k=G.knobs.find(r=>p.x>=r.x&&p.x<=r.x+r.w2&&p.y>=r.y&&p.y<=r.y+48);if(k)setBar(k.w,k.d);return false}return false}
const posAt=p=>{const{cx,cy}=G.piz;let a=Math.atan2(p.y-cy,p.x-cx)+Math.PI/2;if(a<0)a+=2*Math.PI;return Math.round(a/(Math.PI/6))%12};
const cellAt=p=>{const{x,y,u}=G.grid,q=Math.floor((p.x-x)/u),r=Math.floor((p.y-y)/u);return q>=0&&q<4&&r>=0&&r<4?r*4+q:-1};
function move(p){if(!grab)return;if(grab.t==='bar')setCut(Math.round((p.x-G.bar.x)/G.bar.u));else if(grab.t==='piz')setSpoke(grab.w,posAt(p));else if(grab.t==='paint')paint(cellAt(p));
 else if(grab.t==='piece'){S.dx=p.x-grab.x0;S.dy=p.y-grab.y0;A.redraw()}}
function up(){if(!grab)return;const g=grab;grab=null;if(g.t!=='piece')return;const{lx,y,u}=G.sq,tx=lx+(8/3)*u,ty=y+(2/3)*u,[a,b,cc]=G.piece,cx=(a[0]+b[0]+cc[0])/3,cy=(a[1]+b[1]+cc[1])/3;
 if(Math.hypot(cx-tx,cy-ty)<u*1.4){A.tween(S,{dx:0,dy:0},300,'out');moveIn()}else{A.tween(S,{dx:0,dy:0},300,'out');say('Drop the small piece into the dashed gap at the top right of the same square.',true)}}
/* ---- buttons twin every canvas move ---- */
function pads(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step];if(m==='quiz'||S.won)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='bar'){b('Move cut left',()=>setCut(S.k-1));b('Move cut right',()=>setCut(S.k+1))}
 if(m==='pizza'){b('Cut A back',()=>setSpoke('a',S.a-1));b('Cut A on',()=>setSpoke('a',S.a+1));b('Cut B back',()=>setSpoke('b',S.b-1));b('Cut B on',()=>setSpoke('b',S.b+1))}
 if(m==='grid'){b('Fill as strips',()=>preset('strips'));b('Fill as squares',()=>preset('squares'));b('Fill as L shapes',()=>preset('ells'));b('Clear',clear)}
 if(m==='move')b('Move the small piece into the gap',moveIn);
 if(m==='bars'){b('Top: more parts',()=>setBar('n',1));b('Top: fewer parts',()=>setBar('n',-1));b('Bottom: more parts',()=>setBar('m',1));b('Bottom: fewer parts',()=>setBar('m',-1))}}
/* ---- challenge ---- */
function next(){qi++;const Q=E.QS[qi%E.QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,opts=all.slice(k).concat(all.slice(0,k));
 quiz.innerHTML='';c.el('p',{},quiz,'').innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},quiz),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz,'');
 opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a}.`:'\u2717 '+slip(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=next;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{k:2,a:3,b:6,cells:Array(16).fill(-1),pen:0,ways:[],th:0,dx:0,dy:0,moved:0,n:2,m:2,won:0,msg:null,bad:false,check:()=>{}})}
function begin(i){wipe();c.say(E.DESC[i]);A.cv.setAttribute('aria-label',E.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&S.won&&(!STEPS[i].predict||A.pred[i]!=null))A.done(E.DONE[i]+A.reveal(i))};pads();A.redraw()}
function act(i,list){STEPS[i].go();const e=run;list.forEach((f,k)=>setTimeout(()=>{if(e===run)f()},350+k*450))}
const STEPS=[
{h:'Halves are equal',p:E.TXT[0],predict:{q:'Mia cuts a bar into a big piece and a small piece. Is the small piece a half?',opts:['Yes: it is 1 of 2 pieces','No: halves must be the same size','Only the big piece is a half'],ans:1},task:'Drag the cut to make two halves',show:()=>act(0,[()=>setCut(3)]),go:()=>begin(0)},
{h:'Thirds of a pizza',p:E.TXT[1],predict:{q:'How many cuts, from the middle to the edge, make 3 equal parts of a round pizza?',opts:['2 cuts','3 cuts','4 cuts'],ans:1},task:'Turn cuts A and B to make thirds',show:()=>act(1,[()=>setSpoke('b',8),()=>setSpoke('a',4)]),go:()=>begin(1)},
{h:'Quarters, two ways',p:E.TXT[2],task:'Paint quarters two different ways',show:()=>act(2,[()=>preset('strips'),()=>clear(),()=>preset('squares')]),go:()=>begin(2)},
{h:'Same size, new shape',p:E.TXT[3],predict:{q:'Which half of the square is bigger?',opts:['The triangle half','The rectangle half','They are the same size'],ans:2},task:'Drag the small piece into the gap',show:()=>act(3,[moveIn]),go:()=>begin(3)},
{h:'More parts, smaller parts',p:E.TXT[4],predict:{q:'Which is bigger: one third or one quarter of the same bar?',opts:['One quarter, because 4 is more','One third','They are the same'],ans:1},task:'Cut the top bar into thirds and the bottom into quarters',show:()=>act(4,[()=>setBar('n',1),()=>setBar('m',1),()=>setBar('m',1)]),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.15,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;pads()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pads()}}).start()})})();
