/* Flagship – Blowing bubbles (Science, Matter & Materials, ages 3-4; Development Matters 2021). Plain water versus soapy
   water, circle/square/star wands that all give round bubbles, gentle versus hard blowing, catching with a dry or wet
   hand, and fixing three friends' bubbles. Not flagbubble (personal space) or flagair. Data: soapbub_art.js. */
(()=>{const {WANDS,blob,FRIENDS,FIXES,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap}=DBUB;
/* challenge replies: each names the slip behind the wrong answer */
function slipFor(tag){let m='Think about what a bubble needs: soapy water, a gentle blow, and nothing dry to touch it.';
 if(tag==='water')m='Plain water cannot hold a bubble. Its skin breaks at once. Soap makes it stretchy.';
 if(tag==='drywand')m='A dry wand has no skin of soapy water on it, so there is nothing to blow into a bubble.';
 if(tag==='shape')m='The wand shape does not stay. A bubble always pulls itself round, like a ball.';
 if(tag==='hard')m='A hard puff breaks the soapy skin or makes lots of tiny bubbles. Blow gently and slowly.';
 if(tag==='noblow')m='No blow means no air goes in. A bubble needs a gentle, slow blow.';
 if(tag==='dry')m='Something dry breaks the soapy skin, so the bubble pops. Wet your hand with bubble mix first.';
 if(tag==='fullwater')m='The water is only a thin skin on the outside. The inside is air from your blow.';
 if(tag==='nothing')m='It looks empty, but it is full of air. When it pops, the air goes out.';return m}
VIS.reg('flagsoapbub',c=>{c.fig.classList.add('young');
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['soap','wand','blow','catch','fix','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const near=(p,b)=>!!b&&Math.hypot(p.x-b.x,p.y-b.y)<=b.r+14;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
function splash(x,y,n){A.fx.add(n,i=>({x,y,vx:Math.cos(i*2.4)*160,vy:Math.sin(i*2.4)*160-60,g:420,life:.6,r:3,col:i%2?'#0ea5e9':'#a855f7'}))}
/* ---- step 1: water or soapy water ---- */
function dip(k){if(S.busy)return;S.dip=k;S.t=0;S.bub=null;A.sound.tick();reply(k==='soap'?'The wand has a skin of soapy water. Now blow.':'The wand is wet with plain water. Now blow.',false)}
function blow(){if(S.busy)return;const m=MODE[A.step];
 if(m==='soap'){if(!S.dip)return reply('Dip the wand in a pot first.',true);const k=S.dip,e=epoch;S.busy=1;S.t=0;
  if(k==='water'){S.film=1;A.tween(S,{film:0},500,'out',()=>{if(e!==epoch)return;S.busy=0;S.tried.water=1;S.dip=null;A.sound.miss();splash(G.wx,G.wy,8);reply('The water skin broke at once. No bubble. Plain water is not stretchy enough.',true)});return}
  S.bub={shape:'circle',R:G.R};A.sound.whoosh();A.tween(S,{t:1},800,'out',()=>{if(e!==epoch)return;S.busy=0;S.tried.soap=1;S.dip=null;A.sound.pop();
   reply(S.tried.water?DONE[0]:'A bubble! Soap makes the water stretchy, so it can hold air inside. Now try the plain water.',false)});return}
 if(m==='blow')return puff();}
/* ---- step 2: wand shapes ---- */
function wand(k){if(S.busy)return;S.shape=k;S.t=0;S.busy=1;const e=epoch;S.bub={shape:k,R:G.R};A.sound.whoosh();
 A.tween(S,{t:1},800,'out',()=>{if(e!==epoch)return;S.busy=0;if(!S.made.includes(k))S.made.push(k);A.sound.pop();const n=S.made.length,W=WANDS.find(w=>w.k===k);
  reply(`${W.t}, round bubble!${k==='circle'?'':' The skin pulls itself into a ball.'}${n<3?` ${3-n} more to try.`:''}`,false)})}
/* ---- step 3: how hard to blow ---- */
function setHard(v){if(S.busy)return;S.b=Math.max(0,Math.min(1,v));S.bub=null;S.tiny=null;S.t=0;A.redraw()}
const strength=()=>S.b<.34?'gentle':S.b<.67?'medium':'hard';
function puff(){if(S.busy)return;const s=strength(),e=epoch;S.busy=1;S.t=0;S.tiny=null;A.sound.whoosh();
 if(s==='hard'){S.bub=null;S.tiny=[0,1,2,3,4,5].map(i=>({dx:(i%3-1)*.9+(i>2?.4:0),dy:-(i>2?1.3:.6),r:.16+.05*(i%2)}));
  A.tween(S,{t:1},700,'out',()=>{if(e!==epoch)return;S.busy=0;S.triedHard=1;A.sound.miss();splash(G.wx,G.wy,10);reply('Too hard! The skin broke into lots of tiny bubbles. Slide to gentle and try again.',true)});return}
 S.bub={shape:'circle',R:G.R*(s==='gentle'?1.7:1.05)};A.tween(S,{t:1},900,'out',()=>{if(e!==epoch)return;S.busy=0;A.sound.pop();
  if(s==='gentle'){S.ok=1;return reply(DONE[2]+' A slow blow lets the skin stretch.',false)}reply('A middle-sized bubble. Blow even more gently for a big one.',false)})}
/* ---- step 4: catch ---- */
function wet(v){if(S.busy||S.ok)return;S.wet=v;A.sound.tick();reply(v?'Your hand is wet with bubble mix now.':'Your hand is dry again.',false)}
function touch(){if(S.busy||S.ok)return;S.hx=G.bx;S.hy=G.by+G.br*.9;
 if(!S.wet){S.popped=1;A.sound.miss();splash(G.bx,G.by,12);const e=epoch;S.busy=1;setTimeout(()=>{if(e!==epoch)return;S.busy=0;S.popped=0;S.hx=null;A.redraw()},700);
  return reply('Pop! A dry hand breaks the soapy skin. Wet your hand in the bubble mix.',true)}
 S.ok=1;A.sound.pop();reply(DONE[3]+' Soapy skin joins soapy skin, so it does not break.',false)}
/* ---- step 5: fix it ---- */
function fix(fi,k){const o=S.o;if(o.at[fi])return;o.pick=null;const P=FRIENDS[fi];
 if(P.fix!==k){o.bad=fi;A.sound.miss();const X=FIXES.find(x=>x.k===k);return reply(`${X.t} will not help ${P.n}. ${P.has}`,true)}
 o.at[fi]=1;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(`${P.n} made a bubble!${n<3?` ${3-n} to go.`:''}`,false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function bubble(x,y,R,shape,k){const g=A.ctx,dk=A.col.dark;blob(g,x,y,R,shape,k);g.fillStyle=dk?'rgba(125,211,252,.18)':'rgba(186,230,253,.45)';g.fill();
 g.lineWidth=3;g.strokeStyle='#0284c7';g.stroke();g.lineWidth=2;g.strokeStyle='rgba(192,38,211,.6)';blob(g,x,y,R-3,shape,k);g.stroke();
 g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.beginPath();g.arc(x-R*.3,y-R*.3,R*.32,Math.PI*1.05,Math.PI*1.45);g.stroke()}
function wandAt(x,y,R,shape,film){const g=A.ctx,dk=A.col.dark;g.strokeStyle=dk?'#c4b5fd':'#6d28d9';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(x,y+R);g.lineTo(x,y+R*2.6);g.stroke();
 blob(g,x,y,R,shape,0);if(film){g.fillStyle=film==='soap'?'rgba(14,165,233,.3)':'rgba(148,163,184,.35)';g.fill()}g.lineWidth=6;g.stroke();G.wand={x:x-R-10,y:y-R-10,w:2*R+20,h:R*3.6+20}}
function pot(r,label,soapy){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#1e293b':'#ffffff';rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle=soapy?'#0284c7':EDGE;g.lineWidth=2.5;g.stroke();
 g.fillStyle=soapy?'rgba(14,165,233,.35)':'rgba(148,163,184,.35)';rr(g,r.x+8,r.y+r.h*.45,r.w-16,r.h*.45,10);g.fill();
 if(soapy){g.strokeStyle='#0284c7';g.lineWidth=2;[.25,.45,.65].forEach((u,i)=>{g.beginPath();g.arc(r.x+r.w*u,r.y+r.h*.42,6+i%2*3,0,7);g.stroke()})}
 g.font=`800 ${A.narrow?14:16}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(label,r.x+r.w/2,r.y+8)}
function stage(y0){const top=y0+4,bot=A.H-10,ph=Math.min(86,(bot-top)*.27),R=Math.max(18,Math.min(38,(bot-top)*.1));
 G.R=R;G.wx=A.W*.5;G.wy=top+(bot-top-ph)*.5;return{top,bot,ph,R}}
function drawSoap(){const y0=banner(S.tried.soap&&S.tried.water?DONE[0]:'Dip the wand in a pot, then blow.',S.tried.soap&&S.tried.water),L=stage(y0),pw=Math.min(170,(A.W-48)/2);
 G.pots=[{k:'water',x:16,y:L.bot-L.ph,w:pw,h:L.ph},{k:'soap',x:A.W-16-pw,y:L.bot-L.ph,w:pw,h:L.ph}];pot(G.pots[0],'Water',false);pot(G.pots[1],'Soapy water',true);
 const film=S.dip?(S.dip==='water'&&S.busy?(S.film>.05?'water':null):S.dip):null;wandAt(G.wx,G.wy,L.R,'circle',film);
 if(S.bub&&S.t>0)bubble(G.wx+S.t*A.W*.28,G.wy-S.t*(G.wy-L.top-L.R-6),L.R*(.7+.3*S.t),'circle',1)}
function drawWand(){const y0=banner(S.made.length===3?DONE[1]:`Tap a wand to blow (${S.made.length} of 3).`,S.made.length===3),L=stage(y0),tw=(A.W-16-2*8)/3;G.tiles=[];
 WANDS.forEach((W,i)=>{const r={k:W.k,x:8+i*(tw+8),y:L.bot-L.ph,w:tw,h:L.ph};G.tiles.push(r);const on=S.shape===W.k,g=A.ctx,dk=A.col.dark;g.fillStyle=on?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle=on?SEL:EDGE;g.lineWidth=on?3:1.5;g.stroke();
  const s=Math.min(16,r.h*.2);blob(g,r.x+r.w/2,r.y+r.h*.34,s,W.k,0);g.strokeStyle=dk?'#c4b5fd':'#6d28d9';g.lineWidth=3;g.stroke();
  g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';wrap(g,W.t,r.w-8,g.font).forEach((t,k)=>g.fillText(t,r.x+r.w/2,r.y+r.h*.58+k*15));
  if(S.made.includes(W.k)){g.fillStyle=dk?'#86efac':OK;g.font=`900 16${F}`;g.fillText('\u2713',r.x+r.w-14,r.y+6)}});
 const sh=S.shape||'circle';wandAt(G.wx,G.wy,L.R,sh,'soap');if(S.bub&&S.t>0){const k=Math.min(1,S.t*1.6);bubble(G.wx+S.t*A.W*.26,G.wy-S.t*(G.wy-L.top-L.R-6),L.R,sh,k)}}
function drawBlow(){const g=A.ctx,dk=A.col.dark,y0=banner(S.ok?DONE[2]:'Slide to choose how hard, then tap the wand to blow.',S.ok),L=stage(y0),ty=L.bot-L.ph*.45,tx0=34,tx1=A.W-34;
 G.track={x:tx0-20,y:ty-26,w:tx1-tx0+40,h:52,x0:tx0,x1:tx1};g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(tx0,ty);g.lineTo(tx1,ty);g.stroke();
 const hx=tx0+S.b*(tx1-tx0),s=strength();g.fillStyle=s==='hard'?NO:s==='gentle'?OK:'#b45309';g.beginPath();g.arc(hx,ty,18,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=3;g.stroke();
 g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textBaseline='top';g.textAlign='left';g.fillText('Gentle',tx0-10,ty+22);g.textAlign='right';g.fillText('Hard',tx1+10,ty+22);
 g.textAlign='center';g.fillText(s==='gentle'?'Gentle, slow blow':s==='hard'?'Hard, fast puff':'Medium blow',A.W/2,ty-L.ph*.5);
 wandAt(G.wx,G.wy,L.R,'circle',S.tiny&&S.t>.2?null:'soap');
 if(S.bub&&S.t>0){const R=S.bub.R*(.4+.6*S.t);bubble(G.wx+S.t*A.W*.2,G.wy-S.t*Math.max(0,G.wy-L.top-R-6),R,'circle',1)}
 if(S.tiny&&S.t>0)S.tiny.forEach(q=>bubble(G.wx+q.dx*L.R*2*S.t,G.wy+q.dy*L.R*1.4*S.t,L.R*q.r*2,'circle',1))}
function hand(x,y,u,wetHand){const g=A.ctx,dk=A.col.dark;g.fillStyle='#f3d2b3';g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;rr(g,x-u*.55,y-u*.2,u*1.1,u*.9,u*.35);g.fill();g.stroke();
 [-.38,-.13,.12,.37].forEach((k,i)=>{rr(g,x+k*u-u*.1,y-u*(.75+(i===1||i===2?.12:0)),u*.2,u*.7,u*.1);g.fill();g.stroke()});
 if(wetHand){g.fillStyle='rgba(14,165,233,.45)';rr(g,x-u*.5,y-u*.15,u*1,u*.25,u*.12);g.fill();g.fillStyle='#0284c7';[[-.3,.05],[.2,.12],[.42,-.1]].forEach(d=>{g.beginPath();g.arc(x+d[0]*u,y+d[1]*u+u*.3,u*.06,0,7);g.fill()})}
 g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(wetHand?'Wet hand':'Dry hand',x,y+u*.8)}
function drawCatch(){const y0=banner(S.ok?DONE[3]:'Catch the bubble on your hand.',S.ok),L=stage(y0),u=Math.min(70,(L.bot-L.top)*.22),pw=Math.min(150,A.W*.34);
 G.bx=A.W*.5;G.br=L.R*1.3;G.by=L.top+G.br+16;G.pot={x:A.W-16-pw,y:L.bot-L.ph,w:pw,h:L.ph};pot(G.pot,'Bubble mix',true);
 const hx=drag?drag.x:(S.hx!=null?S.hx:A.W*.24),hy=drag?drag.y:(S.hy!=null?S.hy:L.bot-u*.9);G.hand={x:hx-u*.6,y:hy-u*.9,w:u*1.2,h:u*1.8};
 if(!S.popped)bubble(G.bx,S.ok?hy-u*.75-G.br*.85:G.by,G.br,'circle',1);hand(hx,hy,u,S.wet)}
function drawFix(){const g=A.ctx,dk=A.col.dark,o=S.o,n=Object.keys(o.at).length,y0=banner(n===3?DONE[4]:`Drag a fix to each friend (${n} of 3).`,n===3);
 const ch=52,left=FIXES.filter(X=>!Object.keys(o.at).some(fi=>FRIENDS[fi].fix===X.k)),rows=A.narrow?left.length:Math.min(1,left.length),cardsH=left.length?(A.narrow?rows*(ch+8):ch+8):0,avail=A.H-y0-cardsH-12;
 G.panels=[];G.cards=[];const cols=A.narrow?1:3,pw=(A.W-16-(cols-1)*8)/cols,phh=A.narrow?(avail-16)/3:avail-8;
 FRIENDS.forEach((P,i)=>{const r={fi:i,x:8+(i%cols)*(pw+8),y:y0+4+(A.narrow?i*(phh+8):0),w:pw,h:phh};G.panels.push(r);const done=o.at[i],over=drag&&drag.k&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):done?(dk?'#14532d':'#dcfce7'):o.bad===i?(dk?'#450a0a':'#fee2e2'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:done?OK:EDGE;g.lineWidth=over||done?3:1.5;g.stroke();
  const f=`800 ${A.narrow?14:15}${F}`,txt=done?`${P.n}: a bubble!`:P.has,tw=A.narrow?r.w-r.h-12:r.w-16,L=wrap(g,txt,tw,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';
  const tx=A.narrow?r.x+r.h:r.x+8;L.forEach((t,k)=>g.fillText(t,tx,r.y+8+k*18));const bx=A.narrow?r.x+r.h/2:r.x+r.w/2,by=A.narrow?r.y+r.h/2:r.y+r.h-Math.min(r.h*.3,40),R=Math.min(r.h*.3,28);
  if(done)bubble(bx,by,R,'circle',1);else{g.strokeStyle=dk?'#fca5a5':NO;g.lineWidth=3;for(let k=0;k<6;k++){const a=k*Math.PI/3;g.beginPath();g.moveTo(bx+Math.cos(a)*R*.35,by+Math.sin(a)*R*.35);g.lineTo(bx+Math.cos(a)*R*.8,by+Math.sin(a)*R*.8);g.stroke()}}});
 const cw=A.narrow?A.W-16:(A.W-16-16)/3;let cy=A.H-cardsH-4;left.forEach((X,j)=>{const r={k:X.k,x:A.narrow?8:8+j*(cw+8),y:A.narrow?cy+j*(ch+8):cy,w:cw,h:ch};G.cards.push(r);if(drag&&drag.k===X.k)return;card(r,X.t,o.pick===X.k)});
 if(drag&&drag.k)card({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},FIXES.find(X=>X.k===drag.k).t,true)}
function card(r,t,sel){const g=A.ctx;g.fillStyle='#ffffff';rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=sel?SEL:'#0284c7';g.lineWidth=sel?3:2;g.stroke();
 const f=`800 ${A.narrow?14:15}${F}`,L=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';L.forEach((x,k)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*17))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#f8fafc';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: what does a bubble need?',1);return}
 ({soap:drawSoap,wand:drawWand,blow:drawBlow,catch:drawCatch,fix:drawFix})[m]();A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='soap'){const pt=(G.pots||[]).find(q=>inside(p,q));if(pt)dip(pt.k);else if(inside(p,G.wand))blow();return false}
 if(m==='wand'){const t=(G.tiles||[]).find(q=>inside(p,q));if(t)wand(t.k);else if(inside(p,G.wand))wand(S.shape||'circle');return false}
 if(m==='blow'){if(inside(p,G.track)){drag={slide:1};setHard((p.x-G.track.x0)/(G.track.x1-G.track.x0));return true}if(inside(p,G.wand))puff();return false}
 if(m==='catch'){if(inside(p,G.pot)){wet(true);return false}if(!S.ok&&inside(p,G.hand)){drag={x:p.x,y:p.y};return true}if(near(p,{x:G.bx,y:G.by,r:G.br}))touch();return false}
 if(m==='fix'){const cd=(G.cards||[]).find(q=>inside(p,q));if(cd){drag={k:cd.k,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const pn=(G.panels||[]).find(q=>inside(p,q));if(pn&&S.o.pick)fix(pn.fi,S.o.pick)}return false}
function move(p){if(!drag)return;if(drag.slide)return setHard((p.x-G.track.x0)/(G.track.x1-G.track.x0));drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.slide){reply(strength()==='gentle'?'Gentle and slow. Now blow.':strength()==='hard'?'Hard and fast. Now blow.':'Medium. Now blow.',false);return}
 if(MODE[A.step]==='catch'){if(near(p,{x:G.bx,y:G.by,r:G.br}))return touch();A.redraw();return}
 const pn=G.panels.find(q=>inside(p,q));if(pn)return fix(pn.fi,d.k);if(Math.hypot(p.x-d.x0,p.y-d.y0)<10){S.o.pick=d.k;return reply(`Picked "${FIXES.find(X=>X.k===d.k).t}". Now tap a friend.`,false)}A.redraw()}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='soap'){b('Dip in water',()=>dip('water'));b('Dip in soapy water',()=>dip('soap'));b('Blow',blow)}
 if(m==='wand')WANDS.forEach(W=>b(`Blow through the ${W.t.toLowerCase()}`,()=>wand(W.k)));
 if(m==='blow'&&!S.ok){b('Gentle blow',()=>{setHard(.1);puff()});b('Medium blow',()=>{setHard(.5);puff()});b('Hard puff',()=>{setHard(.9);puff()})}
 if(m==='catch'&&!S.ok){b(S.wet?'Dry my hand':'Wet my hand in bubble mix',()=>wet(!S.wet));b('Touch the bubble',touch)}
 if(m==='fix'&&S.o){const fi=FRIENDS.findIndex((_,i)=>!S.o.at[i]);if(fi>=0)FIXES.forEach(X=>b(`${FRIENDS[fi].n}: ${X.t.toLowerCase()}`,()=>fix(fi,X.k)))}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+2)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>mark(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function mark(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=slipFor(tag);fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+m)+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':m)}
/* ---- steps ---- */
function reset(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{dip:null,t:0,film:0,bub:null,tiny:null,tried:{},made:[],shape:null,b:.5,wet:false,hx:null,hy:null,popped:0,ok:false,busy:0,o:{at:{},pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,gap){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=gap||1000;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Water or soapy water?',p:TXT[0],predict:{q:'Can plain water make a bubble?',opts:['Yes, water is enough','No, it needs soap'],ans:1},task:'Blow with each pot',show:()=>auto(0,[()=>dip('water'),blow,()=>dip('soap'),blow],900),go:()=>enter(0,()=>S.tried.water&&S.tried.soap)},
{h:'Wand shapes',p:TXT[1],predict:{q:'You blow through a square wand. What shape is the bubble?',opts:['Square','Round','Star'],ans:1},task:'Blow through all 3 wands',show:()=>auto(1,WANDS.map(W=>()=>wand(W.k)),1100),go:()=>enter(1,()=>S.made.length===3)},
{h:'Gentle or hard?',p:TXT[2],predict:{q:'You want a big bubble. How should you blow?',opts:['Hard and fast','Gentle and slow'],ans:1},task:'Blow a big bubble',show:()=>auto(2,[()=>{setHard(.9);puff()},()=>{setHard(.1);puff()}],1100),go:()=>enter(2,()=>S.ok)},
{h:'Catch a bubble',p:TXT[3],predict:{q:'You touch a bubble with a dry finger. What happens?',opts:['It pops','It sits on your finger'],ans:0},task:'Catch the bubble on your hand',show:()=>auto(3,[touch,()=>wet(true),touch],1000),go:()=>enter(3,()=>S.ok)},
{h:'Fix it',p:TXT[4],task:'Help all 3 friends',show:()=>auto(4,FRIENDS.map((P,i)=>()=>fix(i,P.fix)),900),go:()=>enter(4,()=>Object.keys(S.o.at).length===3)},
{h:'Challenge',p:'',go:()=>{reset();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Bubble lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});controls()}}).start()})})();
