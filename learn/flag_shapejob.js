/* Flagship – Modelling with sketches (Science, engineering design, ages 5-8; NGSS K-2-ETS1-2). Three small design
   problems show that the shape of an object is what lets it do its job: a pointed, sloping roof sheds rain while a flat
   roof or a dip holds it; round wheels roll while big square or triangle wheels lift and drop the cart at every corner;
   a cup with sides and no holes carries water while a flat card or a big sieve loses it. Then the learner labels a cup
   sketch with how each part helps, and picks the sketch that explains a design over a pretty one. Not flagdesign
   (comparing two tested designs), flagsketch (drawing to think) or flagfloat (floating and sinking). Art: shapejob_art.js. */
(()=>{const K=SHJ;
const PART={side:'sides',base:'bottom',handle:'handle'};
/* challenge replies: one per slip, in shapejob_art.js */
function why(tag){let m='Think about the job, then the shape that does it.';
 if(tag==='big')m='Bigger does not fix the wrong shape. Square corners still bump, and a big leaky cup still leaks.';
 if(tag==='colour')m='Colour does not change how a thing works. Change the shape, or fix the part that fails.';
 if(tag==='flat')m='Rain sits on a flat roof and can drip in. A roof that slopes lets it run off.';
 if(tag==='dip')m='A dip catches the rain in a pool. A roof needs to slope down, away from the middle.';
 if(tag==='holes')m='Water runs out of the holes in a sieve. Pick a shape with no holes.';
 if(tag==='noside')m='A flat plate has no sides, so the water runs off the edge.';
 if(tag==='pretty')m='Colours look nice, but they do not show how it works. Labels do.';
 if(tag==='decor')m='A sun in the corner is decoration. A design sketch shows the parts and what they do.';
 if(tag==='look')m='The sides have a job: they keep you on the slide. Shape is about the job, not looks.';
 if(tag==='fast')m='Sides do not make you faster. They stop you sliding off the edge.';return m}
VIS.reg('flagshapejob',c=>{c.fig.classList.add('young');
let A,ctl,qbox,qi=-1,epoch=0,hold=null,G={};const S={};
const MODES=['roof','wheels','scoop','sketch','pick','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const mode=()=>MODES[A.step];
function tell(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* ---- roof ---- */
const ROOFSAY={flat:[K.SAY.roofflat,1],point:[K.SAY.roofpoint,0],dip:[K.SAY.roofdip,1]};
function putRoof(k){if(S.busy)return;S.roof=k;S.rain=0;S.busy=1;const e=epoch;A.sound.pop();
 A.tween(S,{rain:1},700,'io',()=>{if(e!==epoch)return;S.busy=0;S.tried[k]=1;const [m,b]=ROOFSAY[k],left=3-Object.keys(S.tried).length;if(b)A.sound.miss();tell(m+(left?` ${left} more to try.`:''),b)})}
/* ---- wheels ---- */
const FAR={round:1,sq:.22,tri:.1};
function setWheel(k){if(S.busy)return;S.wh=k;S.p=0;A.sound.tick();tell(`${K.WHEELS.find(w=>w.k===k).t} are on. Now push the cart.`,false)}
function push(){if(S.busy)return;if(!S.wh)return tell('Put some wheels on the cart first.',true);if(S.p>0)S.p=0;S.busy=1;const e=epoch,k=S.wh;A.sound.whoosh();
 A.tween(S,{p:FAR[k]},900,'out',()=>{if(e!==epoch)return;S.busy=0;
  if(k==='round'){S.ok=1;return tell(K.SAY.round,false)}A.sound.miss();
  tell(k==='sq'?K.SAY.sq:K.SAY.tri,true)})}
/* ---- scoop ---- */
const level=()=>S.tool==='cup'?(S.wet?0:1):S.tool==='sieve'?Math.max(0,1-S.tx*1.7):0;
function pickTool(k){if(S.busy)return;S.tool=k;S.tx=0;A.sound.pop();
 if(k==='card')return tell(K.SAY.card,true);
 tell(`The ${k==='cup'?'cup':'big sieve'} is full. Now carry it to the plant.`,false)}
function carry(){if(S.busy||!S.tool||S.tool==='card'||S.wet)return;S.busy=1;const e=epoch;A.tween(S,{tx:1},1000,'io',()=>{if(e!==epoch)return;S.busy=0;pour()})}
function pour(){if(S.tool==='cup'){S.wet=1;S.ok=1;A.sound.pop();return tell(K.SAY.cup,false)}
 A.sound.miss();tell(S.tool==='sieve'?K.SAY.sieve:K.SAY.nothing,true)}
/* ---- sketch labels ---- */
function label(ti,part){if(S.at[ti])return;S.sel=null;const T=K.TAGS[ti];
 if(T.k!==part){A.sound.miss();return tell(`That label is about the ${PART[T.k]}, not the ${PART[part]}. Find the ${PART[T.k]}.`,true)}
 S.at[ti]=part;A.sound.pop();const n=Object.keys(S.at).length;tell(n<3?`Yes: "${T.t}". ${3-n} to go.`:'All three parts are labelled.',false)}
/* ---- pick a sketch ---- */
function choose(k){S.choice=k;if(k==='label'){S.ok=1;A.sound.pop();return tell(K.SAY.label,false)}A.sound.miss();
 tell(k==='pretty'?K.SAY.pretty:K.SAY.flatpic,true)}
/* ---- drawing ---- */
const banner=(text,win)=>K.banner(A.ctx,A.W,A.narrow,A.col.dark,text,win,S.msg,S.bad);
function cardRow(list,icon){const g=A.ctx,dk=A.col.dark,ch=A.narrow?70:78,y=A.H-ch-8,w=(A.W-16-2*8)/3;G.cards=[];
 list.forEach((it,i)=>{if(it.hide)return;const r={i,x:8+i*(w+8),y,w,h:ch};G.cards.push(r);if(hold&&hold.card===i)return;tile(r,it,icon,it.on)});
 if(hold&&hold.card!=null){const it=list[hold.card];tile({x:hold.x-w/2,y:hold.y-ch/2,w,h:ch},it,icon,1)}return y-14}
function tile(r,it,icon,on){const g=A.ctx;g.fillStyle='#ffffff';K.box(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle=on?K.PICK:K.RIM;g.lineWidth=on?3.5:1.6;g.stroke();
 const top=icon?r.h*.42:0;if(icon)icon(r.x+r.w/2,r.y+r.h*.3,Math.min(r.w*.34,22),it);
 const f=`800 ${A.narrow?12:14}${K.F}`,L=K.lines(g,it.t,r.w-12,f).slice(0,3);g.font=f;g.fillStyle=K.INK;g.textAlign='center';g.textBaseline='middle';
 const mid=r.y+top+(r.h-top)/2;L.forEach((t,k)=>g.fillText(t,r.x+r.w/2,mid+(k-(L.length-1)/2)*15))}
function drawRoof(){const g=A.ctx,dk=A.col.dark,n=Object.keys(S.tried).length,y0=banner(n===3?K.DONE[0]:'Keep the rain out of the house.',n===3);
 const gy=cardRow(K.ROOFS.map(R=>({...R,on:S.roof===R.k})),(x,y,s,R)=>{g.fillStyle='#b45309';K.roofPath(g,R.k,x-s,x+s,y+s*.55);g.fill()});
 const hw=Math.min(A.W*.4,220),hh=Math.min((gy-y0)*.32,110),x0=A.W/2-hw/2,x1=x0+hw,top=gy-hh,cy=y0+24;K.clouds(g,A.W,dk,cy);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(12,gy);g.lineTo(A.W-12,gy);g.stroke();
 g.fillStyle='#fef3c7';g.fillRect(x0,top,hw,hh);g.strokeStyle=K.INK;g.lineWidth=2.5;g.strokeRect(x0,top,hw,hh);g.fillStyle='#92400e';g.fillRect(A.W/2-hw*.12,gy-hh*.55,hw*.24,hh*.55);
 G.house={x:x0-14,y:top-hw*.55,w:hw+28,h:hh+hw*.55};const done=S.roof&&S.rain>=1&&!S.busy;
 if(!S.roof){g.setLineDash([6,5]);g.strokeStyle=dk?K.PALE:K.INK;g.lineWidth=2;K.roofPath(g,'point',x0,x1,top);g.stroke();g.setLineDash([]);
  g.font=`800 ${A.narrow?13:15}${K.F}`;g.fillStyle=dk?K.PALE:K.INK;g.textAlign='center';g.textBaseline='bottom';g.fillText('Drop a roof here',A.W/2,top-8)}
 else{g.fillStyle='#b45309';K.roofPath(g,S.roof,x0,x1,top);g.fill();g.strokeStyle=K.INK;g.lineWidth=2.5;g.stroke()}
 if(S.roof){const surf=x=>{const m=A.W/2,w=hw;if(S.roof==='point')return top-w*.5+Math.abs(x-m)/(w/2+10)*w*.5;if(S.roof==='dip')return top-w*.3+(w*.3-6)*(1-Math.abs(x-m)/(w/2+10));return top-12};
  g.strokeStyle=K.WET;g.lineWidth=3;g.lineCap='round';for(let i=0;i<9;i++){const x=x0-6+i*(hw+12)/8,yb=surf(x),ya=cy+14,yy=ya+(yb-ya)*Math.min(1,S.rain);g.beginPath();g.moveTo(x,yy-14);g.lineTo(x,yy-2);g.stroke()}
  if(done){g.fillStyle=K.WET;
   if(S.roof==='point'){g.lineWidth=4;[[x0-10,1],[x1+10,-1]].forEach(([ex,d])=>{g.beginPath();g.moveTo(A.W/2-d*8,top-hw*.5+10);g.lineTo(ex,top);g.lineTo(ex,gy-2);g.stroke();g.beginPath();g.ellipse(ex-d*10,gy-2,18,4,0,0,7);g.fill()})}
   else{g.beginPath();if(S.roof==='flat')g.rect(x0-10,top-18,hw+20,6);else{g.moveTo(x0+hw*.12,top-hw*.2);g.lineTo(A.W/2,top-6);g.lineTo(x1-hw*.12,top-hw*.2);g.closePath()}g.fill();
    for(let i=0;i<3;i++){g.beginPath();g.ellipse(x0+hw*(.22+i*.28),top+12+i*9,3,6,0,0,7);g.fill()}}
   const ok=S.roof==='point';g.font=`800 ${A.narrow?13:15}${K.F}`;g.fillStyle=ok?K.OK:K.NO;g.textAlign='center';g.textBaseline='top';g.fillText(ok?'\u2713 Dry inside':'\u2717 Wet inside',A.W/2,top+hh*.12)}}}
function drawWheels(){const g=A.ctx,dk=A.col.dark,y0=banner(S.ok?K.DONE[1]:'Make the cart roll to the flag.',S.ok);
 const gy=cardRow(K.WHEELS.map(W=>({...W,on:S.wh===W.k})),(x,y,s,W)=>K.wheel(g,W.k,x,y,s*.8*W.s,0,W.c,false));
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(12,gy);g.lineTo(A.W-12,gy);g.stroke();
 const fx=A.W-30;g.strokeStyle=dk?K.PALE:K.INK;g.lineWidth=3;g.beginPath();g.moveTo(fx,gy);g.lineTo(fx,gy-70);g.stroke();g.fillStyle='#dc2626';g.beginPath();g.moveTo(fx,gy-70);g.lineTo(fx-28,gy-60);g.lineTo(fx,gy-50);g.fill();
 const bw=Math.min(110,A.W*.28),bh=32,sx=20+bw/2,ex=fx-14-bw/2,cx=sx+(ex-sx)*(S.p||0),W=K.WHEELS.find(w=>w.k===S.wh),r=Math.min(20,A.W*.05)*(W?W.s:1);
 let a=0,h=r;if(W){const d=(cx-sx);if(W.k==='round')a=d/r;else{const n=W.k==='sq'?4:3,st=2*Math.PI/n;a=d*st/(2*r*Math.sin(Math.PI/n));h=r*Math.cos((a%st)-st/2)}}
 const ay=gy-h,by=ay-bh*.35-bh;g.fillStyle='#2563eb';K.box(g,cx-bw/2,by,bw,bh,8);g.fill();g.strokeStyle=K.INK;g.lineWidth=2.5;g.stroke();
 g.font=`800 ${A.narrow?13:15}${K.F}`;g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.fillText(W?'Push me \u2192':'No wheels',cx,by+bh/2);
 G.cart={x:cx-bw/2-10,y:by-10,w:bw+20,h:gy-by+12};
 if(W)[-1,1].forEach(s=>K.wheel(g,W.k,cx+s*bw*.3,ay,r,a,W.c,dk));else{g.strokeStyle=dk?K.PALE:K.INK;g.setLineDash([5,4]);[-1,1].forEach(s=>{g.beginPath();g.arc(cx+s*bw*.3,gy-18,16,0,7);g.stroke()});g.setLineDash([])}}
function drawScoop(){const g=A.ctx,dk=A.col.dark,y0=banner(S.ok?K.DONE[2]:'Get water from the tap to the plant.',S.ok);
 const gy=cardRow(K.TOOLS.map(T=>({...T,on:S.tool===T.k})),(x,y,s,T)=>K.carrier(g,T.k,x,y+s*.6,s*1.5,T.k==='card'?0:.6,false));
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(12,gy);g.lineTo(A.W-12,gy);g.stroke();
 const tapX=58,tapY=y0+16,px=A.W-54,w=Math.min(80,A.W*.21);g.fillStyle='#64748b';g.fillRect(8,tapY,tapX-8,14);g.fillRect(tapX-12,tapY,14,28);g.fillStyle='#dc2626';g.fillRect(tapX-24,tapY-10,28,8);
 K.plant(g,px,gy,Math.min(58,A.W*.15),S.wet);G.plant={x:px-60,y:gy-120,w:110,h:124};
 if(!S.tool){g.font=`800 ${A.narrow?13:15}${K.F}`;g.fillStyle=dk?K.PALE:K.INK;g.textAlign='left';g.textBaseline='top';g.fillText('Pick something to carry water',16,tapY+44);return}
 const t=hold&&hold.tool?hold.t:S.tx,x=tapX+(px-70-tapX)*t,y=gy-8-Math.sin(Math.PI*t)*34;
 if(t===0&&level()>0&&!S.wet){g.strokeStyle=K.WET;g.lineWidth=4;g.beginPath();g.moveTo(tapX-5,tapY+28);g.lineTo(tapX-5,y-w*.6);g.stroke()}
 if(S.tool==='sieve'&&t>0){g.fillStyle=K.WET;for(let i=0;i<10;i++){const q=t*i/9;g.beginPath();g.ellipse(tapX+(px-70-tapX)*q,gy-3,5,2.5,0,0,7);g.fill()}if(level()>0)for(let i=0;i<3;i++){g.beginPath();g.arc(x-w/3+i*w/3,y+8+((t*400+i*7)%14),3,0,7);g.fill()}}
 if(S.tool==='card'){g.fillStyle=K.WET;g.beginPath();g.ellipse(tapX-5,gy-3,22,4,0,0,7);g.fill()}
 K.carrier(g,S.tool,x,y,w,hold&&hold.tool&&S.tool==='sieve'?Math.max(0,1-t*1.7):level(),dk);G.tool={x:x-w/2-10,y:y-w,w:w+20,h:w+12}}
function drawSketch(){const g=A.ctx,dk=A.col.dark,n=Object.keys(S.at).length,y0=banner(n===3?K.DONE[3]:'Label the sketch: how does each part help?',n===3);
 const gy=cardRow(K.TAGS.map((T,i)=>({...T,hide:!!S.at[i],on:S.sel===i})),null);
 g.fillStyle='#fffdf5';K.box(g,8,y0,A.W-16,gy-y0+4,12);g.fill();g.strokeStyle=K.RIM;g.lineWidth=1.2;g.stroke();
 const cw=Math.min(104,A.W*.25),ch=cw*1.05,cx=A.W/2,base=y0+(gy-y0)*.6+ch*.35;g.strokeStyle=K.INK;g.lineWidth=3;
 g.beginPath();g.moveTo(cx-cw/2,base-ch);g.lineTo(cx-cw/2+6,base);g.lineTo(cx+cw/2-6,base);g.lineTo(cx+cw/2,base-ch);g.stroke();g.beginPath();g.arc(cx-cw/2-4,base-ch*.55,ch*.24,Math.PI/2,Math.PI*1.5);g.stroke();
 g.fillStyle='rgba(3,105,161,.35)';g.fillRect(cx-cw/2+5,base-ch*.8,cw-10,ch*.8-3);
 G.spots={side:{x:cx+cw/2,y:base-ch*.55},base:{x:cx,y:base},handle:{x:cx-cw/2-4-ch*.24,y:base-ch*.55}};
 const f=`800 ${A.narrow?12:14}${K.F}`,room=A.W/2-cw/2-ch*.24-26;
 Object.entries(G.spots).forEach(([k,p])=>{const ti=K.TAGS.findIndex(T=>T.k===k),on=!!S.at[ti];
  if(!on){g.setLineDash([5,4]);g.strokeStyle=K.PICK;g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,20,0,7);g.stroke();g.setLineDash([]);g.font=`900 18${K.F}`;g.fillStyle=K.PICK;g.textAlign='center';g.textBaseline='middle';g.fillText('?',p.x,p.y);return}
  g.fillStyle=K.OK;g.beginPath();g.arc(p.x,p.y,6,0,7);g.fill();const L=K.lines(g,K.TAGS[ti].t,k==='base'?A.W-40:room,f);g.font=f;g.fillStyle=K.INK;g.textBaseline='top';g.strokeStyle=K.OK;g.lineWidth=2;
  if(k==='base'){g.textAlign='center';L.forEach((t,j)=>g.fillText(t,cx,p.y+10+j*15))}
  else{const right=k==='side',tx=right?p.x+18:p.x-18;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(tx,p.y);g.stroke();g.textAlign=right?'left':'right';L.forEach((t,j)=>g.fillText(t,tx+(right?4:-4),p.y-L.length*7.5+j*15))}})}
function drawPick(){const g=A.ctx,y0=banner(S.ok?K.DONE[4]:'Which sketch shows how the house stays dry?',S.ok),w=(A.W-16-16)/3,h=A.H-y0-10;G.pics=[];
 K.PICS.forEach((P,i)=>{const r={k:P.k,x:8+i*(w+8),y:y0,w,h};G.pics.push(r);const on=S.choice===P.k;g.fillStyle='#fffdf5';K.box(g,r.x,r.y,w,h,12);g.fill();
  g.strokeStyle=on?(P.k==='label'?K.OK:K.NO):K.RIM;g.lineWidth=on?4:1.4;g.stroke();K.mini(g,P.k,r,A.narrow);
  const f=`800 ${A.narrow?12:14}${K.F}`,L=K.lines(g,P.t,w-10,f);g.font=f;g.fillStyle=K.INK;g.textAlign='center';g.textBaseline='bottom';L.forEach((t,j)=>g.fillText(t,r.x+w/2,r.y+h-8-(L.length-1-j)*15))})}
function draw(){const g=A.ctx;g.fillStyle=A.col.dark?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=mode();G={};
 if(m==='quiz'){const y=banner('Challenge: shape for the job',1),Q=K.QS[Math.max(0,qi)%K.QS.length],f=`800 ${A.narrow?20:24}${K.F}`,L=K.lines(g,Q.q,A.W-48,f);g.font=f;g.fillStyle=A.col.dark?K.PALE:K.INK;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,A.W/2,(y+A.H)/2+(i-(L.length-1)/2)*(A.narrow?26:30)));return}
 ({roof:drawRoof,wheels:drawWheels,scoop:drawScoop,sketch:drawSketch,pick:drawPick})[m]();A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=mode();if(m==='quiz')return false;
 const cd=(G.cards||[]).find(r=>hit(p,r));if(cd){hold={card:cd.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(m==='wheels'&&hit(p,G.cart)){hold={cart:1,x0:p.x};return true}
 if(m==='scoop'&&hit(p,G.tool)&&S.tool&&S.tool!=='card'&&!S.wet&&!S.busy){hold={tool:1,t:S.tx};return true}
 if(m==='sketch'&&S.sel!=null){const k=spotAt(p);if(k)label(S.sel,k);return false}
 if(m==='pick'){const r=(G.pics||[]).find(q=>hit(p,q));if(r)choose(r.k)}return false}
function spotAt(p){for(const [k,q] of Object.entries(G.spots||{}))if(Math.hypot(p.x-q.x,p.y-q.y)<38)return k;return null}
function move(p){if(!hold)return;if(hold.card!=null){hold.x=p.x;hold.y=p.y}
 if(hold.tool){const tapX=58,px=A.W-54;hold.t=Math.max(0,Math.min(1,(p.x-tapX)/(px-70-tapX)))}A.redraw()}
function up(p){if(!hold)return;const h=hold,m=mode();hold=null;
 if(h.cart){if(p.x-h.x0>12||Math.abs(p.x-h.x0)<6)push();else A.redraw();return}
 if(h.tool){S.tx=h.t;if(S.tool==='sieve'&&h.t>0)S.tx=Math.max(S.tx,.6);if(hit(p,G.plant)||h.t>.9){S.tx=1;pour()}else A.redraw();return}
 const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<10,i=h.card;
 if(m==='sketch'){const k=spotAt(p);if(k&&!tap)return label(i,k);S.sel=i;return tell(`Picked "${K.TAGS[i].t}". Now tap the part it is about.`,false)}
 if(m==='roof'){if(tap||hit(p,G.house))return putRoof(K.ROOFS[i].k)}
 if(m==='wheels'){if(tap||hit(p,G.cart))return setWheel(K.WHEELS[i].k)}
 if(m==='scoop')return pickTool(K.TOOLS[i].k);A.redraw()}
/* ---- buttons ---- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const m=mode(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(m==='roof')K.ROOFS.forEach(R=>b(`Try the ${R.t.toLowerCase()}`,()=>putRoof(R.k)));
 if(m==='wheels'&&!S.ok){K.WHEELS.forEach(W=>b(`Put on ${W.t.toLowerCase()}`,()=>setWheel(W.k)));b('Push the cart',push)}
 if(m==='scoop'&&!S.ok){K.TOOLS.forEach(T=>b(`Use the ${T.t.toLowerCase()}`,()=>pickTool(T.k)));if(S.tool&&S.tool!=='card')b('Carry it to the plant',carry)}
 if(m==='sketch'){const ti=S.sel!=null?S.sel:K.TAGS.findIndex((_,i)=>!S.at[i]);if(ti>=0)Object.keys(PART).forEach(k=>b(`"${K.TAGS[ti].t}" goes on the ${PART[k]}`,()=>label(ti,k)))}
 if(m==='pick'&&!S.ok)K.PICS.forEach(P=>b(`Pick the ${P.t.toLowerCase()}`,()=>choose(P.k)))}
/* ---- challenge ---- */
function ask(){qi++;const Q=K.QS[qi%K.QS.length],opts=[[Q.a,'ok'],...Q.o],rot=(qi+1)%3,list=opts.slice(rot).concat(opts.slice(0,rot));
 qbox.innerHTML='';c.el('p',{},qbox,'').innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},qbox),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},qbox,'');
 list.forEach(([txt,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,txt).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a.toLowerCase()}.`:'\u2717 '+why(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=ask;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function reset(){epoch++;hold=null;for(const k in S)delete S[k];Object.assign(S,{tried:{},rain:0,p:0,tx:0,at:{},sel:null,msg:null,bad:false,busy:0,ok:0,check:()=>{}})}
function enter(i,goal){reset();c.say(K.DESC[i]);A.cv.setAttribute('aria-label',K.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,plan){STEPS[i].go();const e=epoch;plan.forEach(([ms,f])=>setTimeout(()=>{if(e===epoch)f()},ms))}
const STEPS=[
{h:'Keep the rain out',p:K.TXT[0],predict:{q:'Which roof keeps the house dry?',opts:['A flat roof','A pointed roof','A roof with a dip'],ans:1},task:'Try all 3 roofs',
 show:()=>demo(0,[[200,()=>putRoof('flat')],[1100,()=>putRoof('dip')],[2000,()=>putRoof('point')]]),go:()=>enter(0,()=>Object.keys(S.tried).length===3)},
{h:'Wheels that roll',p:K.TXT[1],predict:{q:'The square wheels are the biggest. Will they roll best?',opts:['Yes, bigger is better','No, round wheels roll best'],ans:1},task:'Get the cart to the flag',
 show:()=>demo(1,[[200,()=>setWheel('sq')],[700,push],[1900,()=>setWheel('round')],[2400,push]]),go:()=>enter(1,()=>S.ok)},
{h:'Carry the water',p:K.TXT[2],predict:{q:'The sieve is the biggest. Will it carry the most water?',opts:['Yes, it holds the most','No, the water runs out of the holes'],ans:1},task:'Give the plant a drink',
 show:()=>demo(2,[[200,()=>pickTool('sieve')],[600,carry],[2000,()=>pickTool('cup')],[2400,carry]]),go:()=>enter(2,()=>S.ok)},
{h:'Label your sketch',p:K.TXT[3],task:'Put all 3 labels on the cup',show:()=>demo(3,K.TAGS.map((T,i)=>[300+i*600,()=>label(i,T.k)])),go:()=>enter(3,()=>Object.keys(S.at).length===3)},
{h:'A sketch that helps',p:K.TXT[4],task:'Pick the sketch that shows how',show:()=>demo(4,[[200,()=>choose('pretty')],[1000,()=>choose('label')]]),go:()=>enter(4,()=>S.ok)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{qbox.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Shape lab buttons'},c.el('div',{class:'fl-below'},A.below));qbox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
