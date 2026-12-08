/* Flagship – Erosion and weathering (Science, ages 9-10; NGSS 4-ESS2-1, NC England Y3 Rocks). The learner drags a
   thermometer through freeze-thaw cycles until ice wedges a rock apart, drags a time marker to watch rain dissolve the
   letters on a limestone gravestone while a granite one stays sharp, shakes a jar of sharp rock bits and plots the mass
   lost each 100 shakes, tilts a sand tray and pours the same water at 3 slopes to measure the sand carried, and sorts
   events into weathering (breaks in place) and erosion (carried away). Not flagrockcyc (rock types loop), flagerode
   (fixes that slow erosion) or flagsoil (what soil is made of). Data and drawing helpers: rockwear_art.js. */
(()=>{const E=RWEAR;
/* challenge replies: each names the slip */
function slip(tag){let m='Weathering breaks rock where it is; erosion carries the broken bits away.';
 if(tag==='same')m='They are linked but not the same. Weathering breaks rock where it is. Erosion moves the bits somewhere else.';
 if(tag==='swap'||tag==='swapE')m='That is the wrong way round. Weathering breaks rock in place; erosion carries the pieces away, as a river carries pebbles.';
 if(tag==='cold')m='The rock does not shrink and snap. Water grows by about a tenth as it turns to ice, and that push wedges the crack wider.';
 if(tag==='heavy')m='Ice is lighter than water, which is why it floats. It splits rock because it takes up more space, not because of its weight.';
 if(tag==='granite')m='Granite is made of minerals that rain hardly dissolves. Limestone is calcite, which weak acid in rain slowly eats away.';
 if(tag==='samerain')m='Rain is a weak acid, and some rocks react with it far more than others. Limestone wears much faster than granite.';
 if(tag==='dep')m='Deposition is when the river drops the pebbles. Carrying them away is erosion.';
 if(tag==='late')m='Smooth, round bits have little left to knock off. The sharp corners break first, so the loss is fastest at the start.';
 if(tag==='never')m='Rock does wear away: the jar test shows it losing mass. Over thousands of years this turns sharp rocks into round pebbles.';
 if(tag==='slope')m='The slope is what we are testing, so it is the one thing we change. Keep the water and the sand the same.';
 if(tag==='fair')m='If you change everything at once, you cannot tell which change made the difference. Change only the slope.';
 if(tag==='onlywater')m='Rivers are one way. Wind blows sand, glaciers drag rocks and gravity pulls rocks down slopes too.';
 if(tag==='people')m='People can move soil, but nature erodes far more: water, wind, ice and gravity all carry rock and soil away.';return m}
VIS.reg('flagrockwear',c=>{
let A,pad,quiz,qi=-1,run=0,grab=null,G={};const S={};
const MODE=['frost','rain','shake','slope','sort','quiz'],MASS=[100,87,79,75,72,70],SAND={1:12,2:30,3:55,4:85},TMIN=-10,TMAX=15;
const inR=(p,r,m=0)=>!!r&&p.x>=r.x-m&&p.x<=r.x+r.w+m&&p.y>=r.y-m&&p.y<=r.y+r.h+m;
function say(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' '+scene());pads();A.redraw();S.check()}
function scene(){const m=MODE[A.step];if(m==='frost')return`${S.t} °C. The crack is ${S.frozen?'full of ice':'full of water'}. Freezes so far: ${S.fz}.`;
 if(m==='rain')return`${S.yrs} years of rain. Limestone letters ${S.yrs>=300?'worn away':S.yrs?'wearing':'sharp'}; granite letters sharp.`;
 if(m==='shake')return`${S.n} shakes. Mass ${MASS[Math.floor(S.n/100)]} grams.`;
 if(m==='slope')return`Slope ${S.sl} blocks. Tested: ${Object.keys(S.tests).map(k=>k+' blocks '+S.tests[k]+' g').join(', ')||'none'}.`;
 if(m==='sort')return`${S.place.filter(v=>v>=0).length} of 6 cards sorted.`;return''}
/* ---- step 1: freeze-thaw ---- */
function setT(v){if(S.won)return;v=Math.max(TMIN,Math.min(TMAX,Math.round(v)));if(v===S.t)return;S.t=v;
 if(v<0&&!S.frozen){S.frozen=1;S.fz++;A.sound.tick();A.tween(S,{cw:S.cw+1},400,'out');
  if(S.fz>=4){S.won=1;A.sound.pop();A.tween(S,{gap:1},700,'out');return say('Freeze 4: the ice pushes one last time and the rock splits apart.',false)}
  return say(`Freeze ${S.fz}: the water turns to ice and grows, so it pushes the crack wider.`,false)}
 if(v>0&&S.frozen){S.frozen=0;A.sound.tick();return say('Thaw: the ice melts. Water trickles deeper into the wider crack. Freeze it again.',false)}
 A.redraw()}
/* ---- step 2: years of rain ---- */
function setY(v){if(S.won)return;v=Math.max(0,Math.min(300,Math.round(v/50)*50));if(v===S.yrs)return;S.yrs=v;A.sound.tick();
 if(v>=300){S.won=1;A.sound.pop();return say('300 years: the limestone letters are almost gone. The granite still reads clearly.',false)}
 say(v?`${v} years: the limestone letters are getting soft at the edges. The granite looks the same.`:'0 years: both stones are new.',false)}
/* ---- step 3: shake test ---- */
function shake(k){if(S.won)return;const before=Math.floor(S.n/100);S.n=Math.min(500,S.n+k);const now=Math.floor(S.n/100);A.sound.tick();
 if(now>before){const lost=MASS[now-1]-MASS[now];if(now>=5){S.won=1;A.sound.pop();return say(`500 shakes: ${MASS[5]} g. The last 100 shakes took off only ${lost} g, and the first 100 took 13 g.`,false)}
  return say(`${now*100} shakes: ${MASS[now]} g. That 100 took off ${lost} g.`,false)}A.redraw()}
/* ---- step 4: slope tests ---- */
function setSl(v){if(S.won)return;v=Math.max(1,Math.min(4,v));if(v===S.sl)return;S.sl=v;S.pour=0;A.sound.tick();say(`Slope: ${v} block${v>1?'s':''}. Pour the water.`,false)}
function pour(){if(S.won)return;const g=SAND[S.sl];if(S.tests[S.sl]!=null)return say(`You tested ${S.sl} blocks already: ${g} g again. Change the slope to learn something new.`,true);
 S.tests[S.sl]=g;S.pour=1;A.sound.tick();const n=Object.keys(S.tests).length;
 if(n>=3){S.won=1;A.sound.pop();return say(`${S.sl} blocks: ${g} g of sand washed into the cup. Three slopes tested: steeper carried more.`,false)}
 say(`${S.sl} block${S.sl>1?'s':''}: ${g} g of sand washed into the cup. Test another slope.`,false)}
/* ---- step 5: sort ---- */
function drop(i,b){if(S.won||S.place[i]>=0)return;const[t,k]=E.CARDS[i];S.sel=-1;
 if(b!==k){A.sound.miss();return say(k===0?`"${t}": nothing is carried away; the rock breaks where it is. That is weathering.`:`"${t}": the bits are moved somewhere else. That is erosion.`,true)}
 S.place[i]=b;A.sound.tick();if(S.place.every(v=>v>=0)){S.won=1;A.sound.pop();return say('All 6 sorted correctly.',false)}
 say(`Yes: ${b?'erosion':'weathering'}. ${S.place.filter(v=>v<0).length} cards left.`,false)}
/* ---- drawing ---- */
function draw(){const g=A.ctx,dk=A.col.dark,W=A.W,H=A.H,ink=dk?E.PALE:E.INK,n=A.narrow,sub=dk?'#cbd5e1':'#475569';g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,W,H);G={};const m=MODE[A.step];
 if(m==='quiz'){const y=E.head(g,W,n,dk,'Challenge: weathering and erosion',1),Q=E.QS[Math.max(0,qi)%E.QS.length],f=`800 ${n?20:24}${E.F}`,L=E.words(g,Q.q,W-40,f);
  g.font=f;g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,W/2,(y+H)/2+(i-(L.length-1)/2)*30));return}
 const y0=E.head(g,W,n,dk,S.won?E.DONE[A.step]:E.TXT[A.step],S.won,S.msg,S.bad),room=H-y0-10;
 if(m==='frost'){const rw=Math.min(W*.55,300),rh=Math.min(room*.7,190),rx=W*.08,ry=y0+(room-rh)/2,cx=rx+rw/2,half=(4+S.cw*5)/2,sh=S.gap*28;
  [[-1,rx],[1,cx]].forEach(([s,x0])=>{g.save();g.translate(s*sh,s<0?sh*.3:0);g.fillStyle=dk?'#94a3b8':'#a8a29e';g.beginPath();if(s<0){g.moveTo(x0+20,ry);g.lineTo(cx-half,ry);g.lineTo(cx-2,ry+rh*.85);g.lineTo(cx-2,ry+rh);g.lineTo(x0,ry+rh);g.lineTo(x0,ry+30)}else{g.moveTo(cx+half,ry);g.lineTo(x0+rw/2-10,ry);g.lineTo(x0+rw/2,ry+40);g.lineTo(x0+rw/2,ry+rh);g.lineTo(cx+2,ry+rh);g.lineTo(cx+2,ry+rh*.85)}g.closePath();g.fill();g.strokeStyle='#44403c';g.lineWidth=2;g.stroke();g.restore()});
  if(!S.gap){g.fillStyle=S.frozen?'#e0f2fe':'#3b82f6';g.beginPath();g.moveTo(cx-half,ry);g.lineTo(cx+half,ry);g.lineTo(cx+1,ry+rh*.85);g.lineTo(cx-1,ry+rh*.85);g.closePath();g.fill();if(S.frozen){g.strokeStyle='#0284c7';g.lineWidth=1.5;g.stroke()}}
  E.text(g,S.gap?'Split!':S.frozen?'ice':'water',cx,ry-14,n?13:15,S.gap?(dk?'#fca5a5':E.NO):(dk?'#7dd3fc':'#0369a1'));
  const tx=W*.82,ty=y0+14,th=room-40,yv=v=>ty+th*(TMAX-v)/(TMAX-TMIN);G.th={x:tx-26,y:ty,w:52,h:th,yv};
  g.fillStyle=dk?'#1e293b':'#ffffff';E.rr(g,tx-9,ty,18,th,9);g.fill();g.strokeStyle=sub;g.lineWidth=1.5;g.stroke();
  g.fillStyle=S.t<0?'#0284c7':'#dc2626';g.fillRect(tx-5,yv(S.t),10,ty+th-yv(S.t));g.beginPath();g.arc(tx,ty+th+8,12,0,7);g.fill();
  [15,10,5,0,-5,-10].forEach(v=>{g.strokeStyle=sub;g.beginPath();g.moveTo(tx-14,yv(v));g.lineTo(tx-9,yv(v));g.stroke();E.text(g,v+'°',tx-18,yv(v),n?11:13,v===0?(dk?'#7dd3fc':'#0369a1'):sub,'right',v===0?800:600)});
  g.fillStyle='#f59e0b';g.beginPath();g.arc(tx+20,yv(S.t),11,0,7);g.fill();E.text(g,'↕',tx+20,yv(S.t),13,'#111827');
  E.text(g,`${S.t} °C`,tx,ty-2+th+32>H-4?H-8:ty+th+32,n?12:14,ink);E.text(g,`Freezes: ${S.fz} of 4`,rx+rw/2,Math.min(H-10,ry+rh+20),n?13:15,sub,0,700)}
 if(m==='rain'){const sw=Math.min(W*.26,150),sh=sw*1.35,gy=H-80-sh;const lk=1-S.yrs/300*.92,gk=1-S.yrs/3000;
  E.stone(g,W*.27-sw/2,gy,sw,sh,'#e7e5e4','#a8a29e','limestone',lk,dk);E.stone(g,W*.73-sw/2,gy,sw,sh,'#9ca3af','#4b5563','granite',gk,dk);
  if(S.yrs){g.strokeStyle=dk?'#7dd3fc':'#0284c7';g.lineWidth=1.5;for(let i=0;i<18;i++){const x=(i*53+S.yrs)%W,y=y0+((i*37+S.yrs*2)%Math.max(20,gy-y0));g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+9);g.stroke()}}
  const bx=30,bw=W-60,by=H-34;G.bar={x:bx,y:by-18,w:bw,h:36};g.fillStyle=dk?'#334155':'#e2e8f0';E.rr(g,bx,by-4,bw,8,4);g.fill();g.fillStyle='#0284c7';E.rr(g,bx,by-4,bw*S.yrs/300,8,4);g.fill();
  [0,100,200,300].forEach(v=>E.text(g,String(v),bx+bw*v/300,by+21,n?11:12,sub,0,700));const hx=bx+bw*S.yrs/300;g.fillStyle='#f59e0b';g.beginPath();g.arc(hx,by,12,0,7);g.fill();g.strokeStyle='#111827';g.lineWidth=1.5;g.stroke();
  E.text(g,`${S.yrs} years`,W/2,gy-14,n?14:17,ink)}
 if(m==='shake'){const jw=Math.min(W*.3,140),jh=jw*1.15,jx=(n?W*.25:W*.2)-jw/2+S.jx,jy=y0+(room-jh)/2;G.jar={x:jx,y:jy,w:jw,h:jh};const r=Math.floor(S.n/100),k=r/5;
  g.fillStyle=dk?'rgba(186,230,253,.15)':'rgba(186,230,253,.5)';E.rr(g,jx,jy,jw,jh,14);g.fill();g.strokeStyle=sub;g.lineWidth=2;g.stroke();g.fillStyle='#78716c';E.rr(g,jx+8,jy-12,jw-16,14,4);g.fill();
  for(let i=0;i<9;i++){const px=jx+18+(i%3)*(jw-36)/2,py=jy+jh-22-Math.floor(i/3)*24,s=13-k*4,ro=k*s*.9;g.fillStyle=['#a8a29e','#d6d3d1','#78716c'][i%3];E.rr(g,px-s,py-s*.8,2*s,1.6*s,ro);g.fill();g.strokeStyle='#44403c';g.lineWidth=1;g.stroke()}
  E.text(g,`${S.n} shakes`,jx+jw/2,jy+jh+18,n?13:15,ink);E.text(g,`${MASS[r]} g`,jx+jw/2,jy-26,n?15:18,dk?'#fdba74':'#9a3412');
  const gx=n?W*.5:W*.45,gw=W-gx-18,gy=y0+26,gh=room-66,X=v=>gx+gw*v/500,Y=v=>gy+gh*(100-v)/40;g.strokeStyle=sub;g.lineWidth=1.5;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx,gy+gh);g.lineTo(gx+gw,gy+gh);g.stroke();
  [100,80,60].forEach(v=>E.text(g,String(v),gx-4,Y(v),n?10:12,sub,'right',600));[0,250,500].forEach(v=>E.text(g,String(v),X(v),gy+gh+12,n?10:12,sub,0,600));
  E.text(g,'mass (g), model',gx+4,gy-6,n?10:12,sub,'left',700);E.text(g,'shakes',gx+gw/2,gy+gh+28,n?10:12,sub,0,700);
  g.strokeStyle='#ea580c';g.lineWidth=2.5;g.beginPath();for(let i=0;i<=r;i++){const x=X(i*100),y=Y(MASS[i]);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();for(let i=0;i<=r;i++){g.fillStyle='#ea580c';g.beginPath();g.arc(X(i*100),Y(MASS[i]),5,0,7);g.fill()}}
 if(m==='slope'){const tw=Math.min(W*.55,320),base=y0+room-30,lx=n?20:W*.1,blk=Math.min(28,room/7),hy=base-S.sl*blk;G.hd={x:lx-22,y:hy-22,w:44,h:44};
  for(let i=0;i<S.sl;i++){g.fillStyle='#92400e';g.fillRect(lx-16,base-(i+1)*blk,32,blk-3)}
  g.fillStyle='#d97706';g.beginPath();g.moveTo(lx,hy);g.lineTo(lx+tw,base);g.lineTo(lx+tw,base+8);g.lineTo(lx,hy+10);g.closePath();g.fill();g.strokeStyle='#78350f';g.lineWidth=2;g.stroke();
  if(S.pour){g.strokeStyle='#2563eb';g.lineWidth=4;g.beginPath();g.moveTo(lx+10,hy-4);g.lineTo(lx+tw-10,base-5);g.stroke()}
  g.fillStyle=dk?'#334155':'#e2e8f0';g.fillRect(lx+tw+4,base-22,30,30);g.strokeStyle=sub;g.strokeRect(lx+tw+4,base-22,30,30);E.text(g,'cup',lx+tw+19,base+20,n?11:12,sub);
  g.fillStyle='#2563eb';g.beginPath();g.arc(lx,hy,13,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();E.text(g,'↕',lx,hy,13,'#ffffff');
  const tbx=n?lx+tw*.35:lx+tw+60,tby=n?y0+8:y0+20;E.text(g,'Sand washed off (model)',tbx,tby,n?12:14,ink,'left');
  [1,2,3,4].forEach((s,i)=>{const v=S.tests[s];E.text(g,`${s} block${s>1?'s':''}: ${v==null?'–':v+' g'}`,tbx,tby+(i+1)*(n?17:22),n?12:14,s===S.sl?(dk?'#fdba74':'#9a3412'):sub,'left',v==null?600:800)})}
 if(m==='sort'){const cw=(W-36)/2,ch=n?46:50,top=y0+4;G.cards=[];E.CARDS.forEach(([t],i)=>{const r={x:12+(i%2)*(cw+12),y:top+Math.floor(i/2)*(ch+8),w:cw,h:ch};G.cards.push(r);if(S.place[i]>=0)return;
   const dr=grab&&grab.i===i?{x:grab.x-r.w/2,y:grab.y-r.h/2}:r;g.fillStyle=dk?'#1e293b':'#ffffff';E.rr(g,dr.x,dr.y,r.w,r.h,10);g.fill();g.strokeStyle=S.sel===i?'#f59e0b':sub;g.lineWidth=S.sel===i?3:1.2;g.stroke();
   const f=`700 ${n?12:14}${E.F}`,L=E.words(g,t,r.w-14,f);L.slice(0,2).forEach((s,k)=>E.text(g,s,dr.x+r.w/2,dr.y+r.h/2+(k-(Math.min(2,L.length)-1)/2)*(n?14:17),n?12:14,ink,0,700))});
  const bt=top+3*(ch+8)+8,bh=H-bt-10;G.bins=[0,1].map(b=>({x:12+b*(cw+12),y:bt,w:cw,h:bh}));
  G.bins.forEach((r,b)=>{g.fillStyle=b?(dk?'#1e3a8a':'#dbeafe'):(dk?'#3f3f46':'#f5f5f4');E.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=b?'#2563eb':'#78716c';g.lineWidth=2;g.stroke();
   E.text(g,b?'Erosion':'Weathering',r.x+r.w/2,r.y+15,n?13:15,ink);E.text(g,b?'carried away':'breaks in place',r.x+r.w/2,r.y+32,n?12:13,ink,0,600);E.text(g,`${S.place.filter(v=>v===b).length} cards`,r.x+r.w/2,r.y+50,n?12:13,dk?'#cbd5e1':'#475569',0,600)})}
 A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];if(m==='quiz'||S.won)return false;
 if(m==='frost'&&inR(p,G.th,16)){grab={t:'th'};move(p);return true}
 if(m==='rain'&&inR(p,G.bar,8)){grab={t:'yr'};move(p);return true}
 if(m==='shake'&&inR(p,G.jar,10)){grab={t:'jar',x0:p.x,dir:0,last:p.x};return true}
 if(m==='slope'&&inR(p,G.hd,10)){grab={t:'sl',y0:p.y,s0:S.sl};return true}
 if(m==='sort'){const i=G.cards.findIndex((r,k)=>S.place[k]<0&&inR(p,r));if(i>=0){grab={t:'card',i,x:p.x,y:p.y,x0:p.x,y0:p.y};S.sel=i;A.redraw();return true}
  const b=G.bins.findIndex(r=>inR(p,r));if(b>=0&&S.sel>=0)drop(S.sel,b);return false}
return false}
function move(p){if(!grab)return;const t=grab.t;if(t==='th')setT(TMIN+(TMAX-TMIN)*(1-(p.y-G.th.y)/G.th.h));else if(t==='yr')setY(300*(p.x-G.bar.x)/G.bar.w);
 else if(t==='jar'){const d=p.x-grab.last;if(Math.abs(d)>6){const dir=Math.sign(d);if(grab.dir&&dir!==grab.dir)shake(20);grab.dir=dir;grab.last=p.x}S.jx=Math.max(-30,Math.min(30,p.x-grab.x0));A.redraw()}
 else if(t==='sl')setSl(grab.s0+Math.round((grab.y0-p.y)/Math.max(18,G.hd.h*.6)));else if(t==='card'){grab.x=p.x;grab.y=p.y;A.redraw()}}
function up(p){if(!grab)return;const gb=grab;grab=null;if(gb.t==='jar'){A.tween(S,{jx:0},250,'out');return}
 if(gb.t==='card'){const b=G.bins.findIndex(r=>inR({x:gb.x,y:gb.y},r));if(b>=0)drop(gb.i,b);else{if(Math.hypot(gb.x-gb.x0,gb.y-gb.y0)>12)say('Drop the card inside one of the two boxes, or tap a box.',false);A.redraw()}}}
/* ---- buttons twin every canvas move ---- */
function pads(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step];if(m==='quiz'||S.won)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='frost'){b('Freeze to −5 °C',()=>setT(-5));b('Thaw to 8 °C',()=>setT(8))}
 if(m==='rain'){b('Add 50 years',()=>setY(S.yrs+50));b('Back 50 years',()=>setY(S.yrs-50))}
 if(m==='shake')b('Shake 100 times',()=>shake(100));
 if(m==='slope'){b('Steeper',()=>setSl(S.sl+1));b('Less steep',()=>setSl(S.sl-1));b('Pour the water',pour)}
 if(m==='sort'){const i=S.place.findIndex(v=>v<0);if(i>=0){c.el('p',{class:'fl-note'},pad,`Card: ${E.CARDS[i][0]}`);b('Put in Weathering',()=>drop(i,0));b('Put in Erosion',()=>drop(i,1))}}}
/* ---- challenge ---- */
function next(){qi++;const Q=E.QS[qi%E.QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+1)%3,opts=all.slice(k).concat(all.slice(0,k));
 quiz.innerHTML='';c.el('p',{},quiz,'').innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},quiz),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz,'');
 opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a}.`:'\u2717 '+slip(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=next;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function wipe(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{t:8,frozen:0,fz:0,cw:0,gap:0,yrs:0,n:0,jx:0,sl:1,tests:{},pour:0,place:Array(6).fill(-1),sel:-1,won:0,msg:null,bad:false,check:()=>{}})}
function begin(i){wipe();c.say(E.DESC[i]);A.cv.setAttribute('aria-label',E.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&S.won&&(!STEPS[i].predict||A.pred[i]!=null))A.done(E.DONE[i]+A.reveal(i))};pads();A.redraw()}
function act(i,list){STEPS[i].go();const e=run;list.forEach((f,k)=>setTimeout(()=>{if(e===run)f()},350+k*380))}
const FT=[()=>setT(-5),()=>setT(8)],SORT=E.CARDS.map(([,k],i)=>()=>drop(i,k));
const STEPS=[
{h:'Ice in a crack',p:E.TXT[0],predict:{q:'Water in a rock crack freezes into ice. What happens to the space it takes up?',opts:['It shrinks: ice is packed tighter','It grows by about a tenth','It stays the same'],ans:1},task:'Freeze and thaw until the rock splits',show:()=>act(0,[...FT,...FT,...FT,FT[0]]),go:()=>begin(0)},
{h:'Rain that dissolves',p:E.TXT[1],predict:{q:'Rain falls on a limestone and a granite gravestone for 300 years. Which loses its letters first?',opts:['Granite','Limestone','Both the same: rain is just water'],ans:1},task:'Add 300 years of rain',show:()=>act(1,[100,200,300].map(v=>()=>setY(v))),go:()=>begin(1)},
{h:'Measure the wear',p:E.TXT[2],predict:{q:'Sharp rock bits are shaken in a jar 500 times. When do they lose mass fastest?',opts:['At the start, while the corners are sharp','At the end, once they are smooth','At the same rate all the time'],ans:0},task:'Shake 500 times and watch the graph',show:()=>act(2,[1,2,3,4,5].map(()=>()=>shake(100))),go:()=>begin(2)},
{h:'Water carries it away',p:E.TXT[3],predict:{q:'The same water runs down a steeper sand slope. What happens to the sand it carries?',opts:['More: faster water carries more','Less: the water runs off too fast','The same: it is the same water'],ans:0},task:'Pour at 3 different slopes',show:()=>act(3,[pour,()=>setSl(2),pour,()=>setSl(4),pour]),go:()=>begin(3)},
{h:'Weathering or erosion?',p:E.TXT[4],task:'Sort all 6 cards',show:()=>act(4,SORT),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.25,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;pads()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pads()}}).start()})})();
