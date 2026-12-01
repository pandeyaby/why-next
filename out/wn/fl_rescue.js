/* Flagship – Protecting endangered animals (Science, Animals of the World, ages 9-11). Five hands-on scenes, each a
   real rescue: drag along the timeline as 27 California condors bred in zoos become 566, release zoo-bred condors with
   lead or lead-free bullets and watch 5 years (breeding fails while the threat stays), post rangers so no mountain
   gorilla group is left to the snares, put a wildlife bridge where forest meets the road (Banff), and sort choices that
   help or harm wildlife (trade bans). Not flagenvimp (habitat loss and pollution) or flagocean (marine reserves and
   fishing). Data and drawing: rescue_art.js. */
(()=>{const {CONDOR,condorAt,SURVIVE,RELEASE,YEARS,GROUPS,POSTS,REACH,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,condor,gorilla,snare,ranger,tree,bear}=RSKIT;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m='Look at what caused the drop, then at the tool that fixes it.';
 if(tag==='itself')m='Not by itself: none were left in the wild. Zoo herds were bred, then released into protected land in Oman in 1982.';
 if(tag==='oneway')m='One step on its own is rarely enough. Help the species and protect its home, and fix what caused the drop.';
 if(tag==='few')m='Very small numbers can recover. Condors went from 27 in 1987 to 566 in 2024 with captive breeding.';
 if(tag==='myth')m='That is not how it works. Look at the cause: poachers, lead, roads or lost habitat.';
 if(tag==='sign')m='Animals cannot read signs. Bridges or tunnels, with fences that guide animals to them, let them cross safely.';
 if(tag==='trade')m='Buying things made from wild animals pays the people who take them. Leave wild things in the wild.';
 return m}
VIS.reg('flagrescue',c=>{
let A,bar,chal,qi=-1,gen=0,hold=null,L={};const S={};
const SCENE=['breed','release','rangers','bridge','sort','quiz'],Y0=1987,Y1=2024;
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* speak a reply: status line, canvas label, buttons and goal check all follow it */
function answer(text,wrong){S.say=text;S.wrong=!!wrong;c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.goal()}
/* ---- 1: the condor timeline ---- */
function setYear(y){S.year=clamp(Math.round(y),Y0,Y1);A.sound.tick();const n=condorAt(S.year);
 answer(S.year===Y0?'1987: 27 condors, all in zoos.':S.year===Y1?`${Y1}: ${n} condors, and 369 of them fly wild.`:`${S.year}: about ${n} condors.`,false)}
/* ---- 2: release 10 condors, lead or lead-free ---- */
function setLead(free){if(S.busy)return;S.free=!!free;S.year2=0;S.alive=RELEASE;A.sound.tick();answer(free?'Hunters nearby now use lead-free bullets.':'Hunters nearby use lead bullets. Condors eat leftover meat from hunts.',false)}
function release(){if(S.busy)return;S.busy=1;S.alive=RELEASE;S.year2=0;const e=gen,s=S.free?SURVIVE.free:SURVIVE.lead;A.sound.whoosh();
 const yr=()=>{if(e!==gen)return;S.year2++;S.alive=Math.round(RELEASE*Math.pow(s,S.year2));A.sound.tick();A.redraw();
  if(S.year2<YEARS)return setTimeout(yr,A.reduced()?0:380);S.busy=0;S.tries++;
  if(!S.free)return answer(`After 5 years only ${S.alive} of 10 are alive. Lead from bullets in leftover meat poisoned the rest.`,true);
  S.saved=1;answer(`After 5 years ${S.alive} of 10 are alive. With no lead, most released condors survive.`,false)};setTimeout(yr,A.reduced()?0:380)}
/* ---- 3: rangers (pos in map fractions, or null while waiting) ---- */
const guarded=G=>S.rangers.some(r=>r&&Math.hypot(r.x-G[0],r.y-G[1])<=REACH);
function putRanger(i,x,y){const near=POSTS.find(P=>Math.hypot(P.x-x,P.y-y)<.1);S.rangers[i]=near?{x:near.x,y:near.y}:{x:clamp(x,.05,.95),y:clamp(y,.05,.95)};A.sound.pop();
 const n=GROUPS.filter(guarded).length;if(n===GROUPS.length)return answer('Every gorilla group has a ranger close by, so the snares get found and removed.',false);
 const wasted=S.rangers[i]&&!GROUPS.some(G=>Math.hypot(S.rangers[i].x-G[0],S.rangers[i].y-G[1])<=REACH);
 answer(wasted?'No gorillas near this ranger. Move them closer to a group.':`${n} of ${GROUPS.length} groups guarded. Snares still wait near the others.`,wasted)}
/* ---- 4: the wildlife bridge (y as a fraction of the map; forest on both sides above 0.6) ---- */
function putBridge(y,onRoad){if(S.crossed)return;if(!onRoad){A.sound.miss();return answer('The bridge has to go across the road.',true)}
 S.bridge=clamp(y,.08,.92);if(S.bridge>.6){A.sound.miss();return answer('Out by the houses and fields, bears will not use it. Put it where forest meets the road on both sides.',true)}
 S.crossed=1;A.sound.pop();S.bx=0;A.tween(S,{bx:1},A.reduced()?0:1400,'io',()=>answer('A bear walks over the bridge. Fences along the road guide animals to it.',false))}
/* ---- 5: helps or harms ---- */
function drop(i,ok){const o=S.sorted;if(o[i]!=null)return;S.held=null;const K=CARDS[i];
 if(!!K.ok!==ok){S.miss=i;A.sound.miss();return answer(K.ok?`"${K.t}" helps wildlife.`:`"${K.t}" harms wildlife. ${K.why}`,true)}
 o[i]=ok;S.miss=-1;A.sound.pop();const n=Object.keys(o).length;answer(`${K.t}: ${ok?'helps':'harms'}.${n<8?` ${8-n} left.`:''}`,false)}
/* ---- drawing ---- */
function header(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:18,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.say&&!good){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.say,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.wrong?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function txt(t,x,y,col,size,al){const g=A.ctx;g.font=`700 ${size||(A.narrow?13:15)}${F}`;g.fillStyle=col||(A.col.dark?LIGHT:INK);g.textAlign=al||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function drawBreed(y0){const g=A.ctx,dk=A.col.dark,ink=dk?LIGHT:INK,x0=44,x1=A.W-18,top=y0+18,bot=A.H-46,X=y=>x0+(y-Y0)/(Y1-Y0)*(x1-x0),Yv=n=>bot-n/600*(bot-top),yr=hold&&hold.year!=null?hold.year:S.year;
 L.chart={x:x0-10,y:top,w:x1-x0+20,h:A.H-top};g.strokeStyle=dk?'#475569':'#cbd5e1';g.lineWidth=1;[0,200,400,600].forEach(n=>{g.beginPath();g.moveTo(x0,Yv(n));g.lineTo(x1,Yv(n));g.stroke();txt(String(n),x0-6,Yv(n),dk?'#cbd5e1':'#475569',12,'right')});
 g.strokeStyle=dk?'#4ade80':OK;g.lineWidth=4;g.beginPath();for(let y=Y0;y<=yr;y++){const p=[X(y),Yv(condorAt(y))];y===Y0?g.moveTo(...p):g.lineTo(...p)}g.stroke();
 CONDOR.forEach(([y,n])=>{if(y<=yr){g.fillStyle=dk?'#4ade80':OK;g.beginPath();g.arc(X(y),Yv(n),5,0,7);g.fill()}});
 g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.moveTo(x0,bot);g.lineTo(x1,bot);g.stroke();[Y0,2000,Y1].forEach(y=>txt(String(y),X(y),bot+14,ink,12,'center'));
 const mx=X(yr),n=condorAt(Math.round(yr));g.fillStyle=SEL;g.beginPath();g.arc(mx,bot,13,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();
 condor(g,clamp(mx,40,A.W-40),Yv(n)-26,22,dk);txt(`${Math.round(yr)}: ${n} condors`,clamp(mx,90,A.W-90),Math.max(top+8,Yv(n)-56),ink,A.narrow?14:16,'center')}
function drawRelease(y0){const g=A.ctx,dk=A.col.dark,ink=dk?LIGHT:INK,sw={x:12,y:y0+4,w:A.W-24,h:50};L.sw=sw;
 g.fillStyle=dk?'#1e293b':'#f8fafc';rr(g,sw.x,sw.y,sw.w,sw.h,12);g.fill();g.strokeStyle=S.free?OK:NO;g.lineWidth=2.5;g.stroke();
 txt('Hunters\u2019 bullets:',sw.x+12,sw.y+sw.h/2,ink);const kx=sw.x+sw.w-120,on=S.free;g.fillStyle=on?OK:NO;rr(g,kx,sw.y+10,108,30,15);g.fill();txt(on?'LEAD-FREE':'LEAD',kx+54,sw.y+25,'#ffffff',13,'center');
 const bt={x:12,y:sw.y+sw.h+10,w:A.W-24,h:46};L.go=bt;g.fillStyle=S.busy?(dk?'#334155':'#94a3b8'):SEL;rr(g,bt.x,bt.y,bt.w,bt.h,12);g.fill();txt(S.busy?'Watching\u2026':'Release 10 condors',A.W/2,bt.y+bt.h/2,'#ffffff',16,'center');
 const top=bt.y+bt.h+16,cols=5,cw=(A.W-24)/cols,rh=Math.min(70,(A.H-top-40)/2);for(let i=0;i<RELEASE;i++){const cx=12+cw*(i%cols)+cw/2,cy=top+rh*(Math.floor(i/cols)+.5);condor(g,cx,cy,Math.min(cw*.38,30),dk,S.year2>0&&i>=S.alive)}
 txt(S.year2?`Year ${S.year2} of ${YEARS}: ${S.alive} of 10 alive`:'Not released yet',A.W/2,Math.min(A.H-16,top+rh*2+18),ink,A.narrow?14:16,'center')}
function mapBox(y0){return{x:10,y:y0+4,w:A.W-20,h:A.H-y0-14}}
function drawRangers(y0){const g=A.ctx,dk=A.col.dark,M=mapBox(y0),tray=Math.min(70,M.h*.2),m={x:M.x,y:M.y,w:M.w,h:M.h-tray},P=(fx,fy)=>({x:m.x+fx*m.w,y:m.y+fy*m.h}),s=Math.min(m.w,m.h);L.map=m;
 g.fillStyle=dk?'#14532d':'#bbf7d0';rr(g,m.x,m.y,m.w,m.h,14);g.fill();g.fillStyle=dk?'#166534':'#86efac';[[.3,.25,.22],[.7,.3,.2],[.5,.75,.2]].forEach(([a,b,r])=>{const p=P(a,b);g.beginPath();g.arc(p.x,p.y,r*s,0,7);g.fill()});
 S.rangers.forEach(r=>{if(!r)return;const p=P(r.x,r.y);g.fillStyle='rgba(29,78,216,.16)';g.beginPath();g.ellipse(p.x,p.y,REACH*m.w,REACH*m.h,0,0,7);g.fill()});
 GROUPS.forEach(G=>{const p=P(G[0],G[1]),ok=guarded(G);gorilla(g,p.x,p.y,s*.07,dk);if(!ok)snare(g,p.x+s*.08,p.y+s*.04,s*.07,dk?'#fca5a5':NO);else{g.strokeStyle=dk?'#4ade80':OK;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,s*.075,0,7);g.stroke()}});
 POSTS.forEach(Q=>{const p=P(Q.x,Q.y);g.strokeStyle=dk?'#e2e8f0':'#334155';g.setLineDash([4,4]);g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,16,0,7);g.stroke();g.setLineDash([])});
 L.tokens=[];S.rangers.forEach((r,i)=>{let p;if(hold&&hold.rg===i)p={x:hold.x,y:hold.y};else if(r)p=P(r.x,r.y);else p={x:M.x+M.w*(.2+.3*i),y:M.y+M.h-tray/2};L.tokens.push({i,x:p.x-24,y:p.y-24,w:48,h:48});ranger(g,p.x,p.y,40,dk,!!r)})}
function drawBridge(y0){const g=A.ctx,dk=A.col.dark,M=mapBox(y0),tray=Math.min(66,M.h*.18),m={x:M.x,y:M.y,w:M.w,h:M.h-tray},rx0=m.x+m.w*.42,rx1=m.x+m.w*.58,fy=m.y+m.h*.6;L.map=m;L.road={x:rx0,y:m.y,w:rx1-rx0,h:m.h};
 g.fillStyle=dk?'#14532d':'#dcfce7';rr(g,m.x,m.y,m.w,m.h,14);g.fill();g.fillStyle=dk?'#3f3f46':'#e7e5e4';g.fillRect(m.x,fy,m.w,m.h-(fy-m.y));
 const ts=Math.min(26,m.w*.06);for(let r=0;r<3;r++)for(let k=0;k<4;k++){tree(g,m.x+m.w*(.05+k*.095),m.y+m.h*(.18+r*.18),ts,dk);tree(g,m.x+m.w*(.63+k*.095),m.y+m.h*(.18+r*.18),ts,dk)}
 for(let k=0;k<3;k++)[m.x+m.w*(.08+k*.11),m.x+m.w*(.66+k*.11)].forEach(hx=>{g.fillStyle=dk?'#94a3b8':'#a8a29e';g.fillRect(hx,fy+m.h*.14,m.w*.07,m.h*.12);g.beginPath();g.moveTo(hx-3,fy+m.h*.14);g.lineTo(hx+m.w*.035,fy+m.h*.06);g.lineTo(hx+m.w*.07+3,fy+m.h*.14);g.fill()});
 g.fillStyle='#475569';g.fillRect(rx0,m.y,rx1-rx0,m.h);g.strokeStyle='#fde047';g.setLineDash([10,10]);g.lineWidth=3;g.beginPath();g.moveTo((rx0+rx1)/2,m.y);g.lineTo((rx0+rx1)/2,m.y+m.h);g.stroke();g.setLineDash([]);
 txt('Forest',m.x+8,m.y+14,dk?LIGHT:INK,13);txt('Houses and fields',m.x+8,fy+12,dk?LIGHT:INK,13);
 const bw=(rx1-rx0)+m.w*.12,bh=30;let b=null;if(hold&&hold.br)b={x:hold.x-bw/2,y:hold.y-bh/2};else if(S.bridge!=null)b={x:rx0-m.w*.06,y:m.y+S.bridge*m.h-bh/2};else b={x:A.W/2-bw/2,y:M.y+M.h-tray/2-bh/2};
 L.br={x:b.x,y:b.y,w:bw,h:bh};g.fillStyle=dk?'#22c55e':'#16a34a';rr(g,b.x,b.y,bw,bh,8);g.fill();g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2;g.stroke();txt('Bridge',b.x+bw/2,b.y+bh/2,'#ffffff',13,'center');
 const by=S.crossed?m.y+S.bridge*m.h-14:m.y+m.h*.45;bear(g,S.crossed?m.x+m.w*(.3+.42*S.bx):m.x+m.w*.3,by,Math.min(40,m.w*.09),dk);if(!S.crossed||S.bx<1)bear(g,m.x+m.w*.82,m.y+m.h*.3,Math.min(40,m.w*.09),dk)}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,bh=Math.max(60,(A.H-y0)*.16),bw=(A.W-24)/2,o=S.sorted;L.bins=[];
 [['Helps wildlife',true],['Harms wildlife',false]].forEach(([t,ok],i)=>{const r={ok,x:8+i*(bw+8),y:y0+4,w:bw,h:bh},over=hold&&hold.card!=null&&hit(hold,r);L.bins.push(r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:ok?OK:NO;g.lineWidth=over?3:2.5;g.stroke();
  txt(t,r.x+r.w/2,r.y+20,dk?LIGHT:INK,A.narrow?15:17,'center');const n=Object.keys(o).filter(j=>o[j]===ok).length;if(n)txt(`\u2713 ${n}`,r.x+r.w/2,r.y+44,dk?'#86efac':OK,14,'center')});
 const cw=(A.W-24)/2,ch=Math.min(60,(A.H-y0-bh-24)/4-8);let k=0;L.cards=[];
 CARDS.forEach((K,i)=>{if(o[i]!=null)return;const r={i,x:8+(k%2)*(cw+8),y:y0+bh+14+Math.floor(k/2)*(ch+8),w:cw,h:ch};k++;L.cards.push(r);if(hold&&hold.card===i)return;box(r,K.t,S.miss===i?'no':S.held===i?'sel':'')});
 if(hold&&hold.card!=null)box({x:hold.x-cw/2,y:hold.y-ch/2,w:cw,h:ch},CARDS[hold.card].t,'sel')}
function box(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`700 ${A.narrow?12:14}${F}`,rows=wrap(g,t,r.w-12,f).slice(0,3);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';rows.forEach((x,j)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(j-(rows.length-1)/2)*15))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=SCENE[A.step];
 if(m==='quiz'){const y=header('Challenge: which tool saves them?',1);const z=Math.min(120,A.W*.22),q=y+(A.H-y)*.5;condor(g,A.W*.2,q-z*.6,z*.8,dk);gorilla(g,A.W*.5,q,z*.8,dk);bear(g,A.W*.8,q,z*.6,dk);return}
 const n=Object.keys(S.sorted).length,ng=GROUPS.filter(guarded).length,top={breed:[S.year===Y1?DONE[0]:'Drag the marker from 1987 to 2024.',S.year===Y1],
  release:[S.saved?DONE[1]:'Make the released condors survive 5 years.',!!S.saved],rangers:[ng===GROUPS.length?DONE[2]:`Guard every gorilla group. (${ng} of ${GROUPS.length})`,ng===GROUPS.length],
  bridge:[S.crossed&&S.bx>=1?DONE[3]:'Put the bridge where it helps the bears.',!!(S.crossed&&S.bx>=1)],sort:[n===8?DONE[4]:`Helps or harms? (${n} of 8)`,n===8]}[m];
 const y=header(top[0],top[1]);({breed:drawBreed,release:drawRelease,rangers:drawRangers,bridge:drawBridge,sort:drawSort})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=SCENE[A.step];
 if(m==='breed'&&hit(p,L.chart)){hold={year:S.year};move(p);return true}
 if(m==='release'){if(hit(p,L.sw))setLead(!S.free);else if(hit(p,L.go))release();return false}
 if(m==='rangers'){const t=(L.tokens||[]).find(r=>hit(p,r));if(t){hold={rg:t.i,x:p.x,y:p.y};A.redraw();return true}return false}
 if(m==='bridge'&&!S.crossed&&hit(p,L.br)){hold={br:1,x:p.x,y:p.y};A.redraw();return true}
 if(m==='sort'){const r=(L.cards||[]).find(q=>hit(p,q));if(r){hold={card:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=(L.bins||[]).find(q=>hit(p,q));if(b&&S.held!=null)drop(S.held,b.ok)}
 return false}
function move(p){if(!hold)return;if(hold.year!=null){const x0=44,x1=A.W-18;hold.year=clamp(Y0+(p.x-x0)/(x1-x0)*(Y1-Y0),Y0,Y1)}else{hold.x=p.x;hold.y=p.y}A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;const m=L.map;if(h.year!=null)return setYear(h.year);
 if(h.rg!=null){if(hit(p,m))return putRanger(h.rg,(p.x-m.x)/m.w,(p.y-m.y)/m.h);return A.redraw()}
 if(h.br){if(hit(p,m))return putBridge((p.y-m.y)/m.h,p.x>=L.road.x-12&&p.x<=L.road.x+L.road.w+12);return A.redraw()}
 const b=L.bins.find(q=>hit(p,q));if(b)return drop(h.card,b.ok);if(Math.hypot(p.x-h.x0,p.y-h.y0)<10){S.held=h.card;return answer(`Picked "${CARDS[h.card].t}". Now tap a box.`,false)}A.redraw()}
/* ---- buttons for every drag and tap ---- */
function buttons(){if(!bar)return;bar.innerHTML='';const m=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='breed'){b('5 years earlier',()=>setYear(S.year-5));b('5 years later',()=>setYear(S.year+5))}
 if(m==='release'&&!S.busy){b(S.free?'Switch to lead bullets':'Switch to lead-free bullets',()=>setLead(!S.free));b('Release 10 condors',release)}
 if(m==='rangers'){const i=S.rangers.findIndex(r=>!r);const k=i>=0?i:S.rangers.length-1;POSTS.forEach(P=>b(`Ranger ${k+1} to the ${P.t}`,()=>putRanger(k,P.x,P.y)))}
 if(m==='bridge'&&!S.crossed){b('Bridge in the forest',()=>putBridge(.3,true));b('Bridge by the houses',()=>putBridge(.8,true))}
 if(m==='sort'){const i=CARDS.findIndex((_,j)=>S.sorted[j]==null);if(i>=0){b(`${CARDS[i].t}: helps`,()=>drop(i,true));b(`${CARDS[i].t}: harms`,()=>drop(i,false))}}}
/* ---- challenge: every wrong option is tagged with the slip it shows ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,order=opts.slice(k).concat(opts.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Yes: ${a}.`:slipOf(t);
 fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---- steps ---- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{year:Y0,free:false,alive:RELEASE,year2:0,busy:0,saved:0,tries:0,rangers:[null,null,null],bridge:null,crossed:0,bx:0,sorted:{},held:null,miss:-1,say:null,wrong:false,goal:()=>{}})}
function begin(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.goal=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const STEPS=[
{h:'Too few to save?',p:TXT[0],predict:{q:'In 1987 only 27 California condors were left. Could they still be saved?',opts:['No, 27 is too few','Yes, if they breed safely'],ans:1},task:'Drag the marker to 2024',show:()=>play(0,[()=>setYear(1999),()=>setYear(2016),()=>setYear(2024)],700),go:()=>begin(0,()=>S.year===Y1)},
{h:'Fix the threat too',p:TXT[1],predict:{q:'Zoos bred many condors. If they are released and nothing else changes, will most survive?',opts:['Yes, more birds means more condors','No, not while lead still poisons them'],ans:1},task:'Make the released condors survive',show:()=>play(1,[()=>setLead(true),release],700),go:()=>begin(1,()=>!!S.saved)},
{h:'Guard against poachers',p:TXT[2],task:'Guard all 5 gorilla groups',show:()=>play(2,POSTS.map((P,i)=>()=>putRanger(i,P.x,P.y)),700),go:()=>begin(2,()=>GROUPS.every(guarded))},
{h:'Join the forests',p:TXT[3],predict:{q:'A road cuts a forest in two. The bears on each side never cross, so cars never hit them. Is that good for the bears?',opts:['Yes, they are safe','No, small cut-off groups run short of food and mates'],ans:1},task:'Put the bridge where it helps',show:()=>play(3,[()=>putBridge(.8,true),()=>putBridge(.3,true)],1000),go:()=>begin(3,()=>!!(S.crossed&&S.bx>=1))},
{h:'Helps or harms?',p:TXT[4],task:'Sort all 8 cards',show:()=>play(4,CARDS.map((K,i)=>()=>drop(i,!!K.ok)),450),go:()=>begin(4,()=>Object.keys(S.sorted).length===8)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Rescue lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
