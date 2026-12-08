/* Flagship – Being seen near roads: bright by day, reflective at night (Personal & Social, Responsible Decision-Making,
   ages 6-7; UK Highway Code Rules 3 and 5). Five hands-on night-and-day road scenes: dress a child and drive a car at
   them to see when the driver spots each coat; shine headlights on dark cloth, white cloth and a reflective strip and
   watch where the light goes; swap between your view and the driver's view; pick what to wear on a sunny day, a dull
   day and a dark night; and sort things that help at night. Not flaghelmet, flagroad (Green Cross Code) or
   flagreflect (the law of reflection). Data and drawing: beseen_art.js. */
(()=>{const K=BSKIT,{WEAR,SAY,RAYS,TIMES,PICKS,WHY,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap}=K;
/* every wrong challenge option carries a tag; the reply names that slip */
function slipFor(tag){let m='Think about where the car\u2019s light goes, and whether there is sunlight.';
 if(tag==='fluor')m='Bright yellow glows in sunlight, not at night. In the dark, reflective strips shine back in the headlights.';
 if(tag==='dark')m='Dark colours blend into the dark. A driver sees them very late.';
 if(tag==='iseeyou')m='Headlights are bright, so you see them easily. You are not lit up, so the driver may not see you.';
 if(tag==='scatter')m='White cloth sends light all over, so only a little gets back. A reflector sends it straight back to the driver.';
 if(tag==='soak')m='Dark cloth soaks light up. A reflective strip does the opposite: it sends the light back.';
 if(tag==='day')m='Dull days are hard to see in too. Wear something bright, like a yellow vest.';
 return m}
VIS.reg('flagbeseen',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,run=0,grab=null,Z={};const S={};
const MODE=['drive','rays','views','times','sort','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const wearOf=k=>WEAR.find(w=>w.k===k)||WEAR[0];
function tell(text,bad){S.msg=text;S.bad=!!bad;c.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();S.check()}
/* ---- 1: drive at the child ---- */
function dress(k){if(S.moving)return;S.wear=k;S.front=S.start;S.spotted=0;A.sound.tick();tell(`The child has a ${wearOf(k).t.toLowerCase()}. Press Drive.`,false)}
function drive(){if(S.moving)return;const w=wearOf(S.wear),e=run,R=S.kidX-S.start;S.front=S.start;S.spotted=0;S.moving=1;A.sound.whoosh();
 A.tween(S,{front:S.kidX-w.see*R},800,'out',()=>{if(e!==run)return;S.moving=0;S.spotted=1;S.tried[w.k]=1;A.sound.pop();tell(SAY[w.k],w.k!=='refl')})}
/* ---- 2: where the light goes ---- */
function shine(k){if(S.moving)return;const e=run;S.lit=k;S.ray=0;S.moving=1;A.sound.whoosh();
 A.tween(S,{ray:1},700,'io',()=>{if(e!==run)return;S.moving=0;S.shone[k]=1;tell(RAYS[k],k!=='refl')})}
/* ---- 3: your view and the driver's view ---- */
function look(v){S.view=v;S.looked[v]=1;A.sound.tick();
 tell(v==='you'?'From the pavement, the headlights are big and bright. Easy to see!':S.strips?'Driver\u2019s view: the strips shine back. The driver can see you!':'Driver\u2019s view: the road is dark. Can you find the child in the dark coat? It is very hard.',v==='driver'&&!S.strips)}
function strips(on){S.strips=on?1:0;A.sound.pop();if(S.view!=='driver')S.looked.you=1;look('driver')}
/* ---- 4: what to wear for each time of day ---- */
function wear(k){if(S.moving||S.ti>2)return;const T=TIMES[S.ti];S.pick=k;if(k!==T.best){A.sound.miss();return tell(WHY[T.k][k],true)}
 S.right[T.k]=1;A.sound.pop();const e=run,last=S.ti===2;tell(`${T.t}: ${PICKS.find(x=>x.k===k).t.toLowerCase()}. ${last?'All three done!':'Next time of day\u2026'}`,false);
 if(!last){S.moving=1;setTimeout(()=>{if(e!==run)return;S.moving=0;S.ti++;S.pick=null;tell(`Now it is a ${TIMES[S.ti].t.toLowerCase()}. What do you wear?`,false)},700)}}
/* ---- 5: helps at night or not ---- */
function put(i,h){const o=S.bin;if(o[i]!=null)return;S.held=null;const C=CARDS[i];
 if(!!C.h!==h){S.miss=i;A.sound.miss();return tell(C.h?`"${C.t}" does help: it shines or shows a light, so the driver sees you.`:`"${C.t}" is dark, so it blends into the night.`,true)}
 o[i]=h;S.miss=-1;A.sound.pop();const n=Object.keys(o).length;tell(`${C.t}: ${h?'helps':'no help'} at night.${n<8?` ${8-n} to go.`:''}`,false)}
/* ---- drawing ---- */
function banner(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!good){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function stage(y0,k){const g=A.ctx,gy=y0+(A.H-y0)*.72;K.sky(g,A.W,y0,gy,k);K.road(g,A.W,gy,A.H,k);return gy}
function drawDrive(y0){const g=A.ctx,gy=stage(y0,'night'),cl=Math.min(150,A.W*.24),kh=Math.min(110,(gy-y0)*.6);S.kidX=A.W-Math.max(34,A.W*.07);S.start=cl+12;if(S.front==null)S.front=S.start;
 const R=S.kidX-S.start,d=S.kidX-S.front,inBeam=d<=R*.95?1:0,vis=lim(1-d/R,0,1);K.beam(g,S.front,gy-cl*.18,R*.95,1);K.car(g,S.front,gy+6,cl,1);K.kid(g,S.kidX,gy,kh,wearOf(S.wear),vis*.9,1,inBeam);
 Z.kid={x:S.kidX-kh*.35,y:gy-kh,w:kh*.7,h:kh};
 if(S.spotted){g.strokeStyle='#fde68a';g.lineWidth=3;g.setLineDash([7,5]);g.beginPath();g.moveTo(S.front+4,gy-kh*1.08);g.lineTo(S.kidX,gy-kh*1.08);g.stroke();g.setLineDash([]);
  K.pill(g,'Driver: I see you!',S.front+cl*.1,gy-kh*1.08-26,'#0f172a','#fde68a',A.narrow?13:15);K.pill(g,S.wear==='refl'?'Seen from far away':'Seen late',(S.front+S.kidX)/2,gy-kh*1.08+20,'#f8fafc','#334155',A.narrow?12:14)}
 const tw=(A.W-16-8*3)/4,th=Math.min(52,(A.H-gy)*.42);Z.tiles=WEAR.map((w,i)=>({k:w.k,x:8+i*(tw+8),y:A.H-th-8,w:tw,h:th}));Z.tiles.forEach(r=>tile(r,wearOf(r.k).t,S.wear===r.k?'sel':''))}
function drawRays(y0){const g=A.ctx,gy=stage(y0,'night'),cl=Math.min(140,A.W*.24),hx=cl+14,hy=gy-cl*.18;K.car(g,hx,gy+6,cl,1);
 const kinds=['dark','white','refl'],sw=Math.min(90,A.W*.16),sh=Math.min(54,(gy-y0-30)/3.4),sx=A.W-sw-14;Z.cloth=[];
 kinds.forEach((k,i)=>{const r={k,x:sx,y:y0+14+i*(sh+12),w:sw,h:sh};Z.cloth.push(r);g.fillStyle=k==='dark'?'#1f2937':k==='white'?'#e2e8f0':'#334155';rr(g,r.x,r.y,r.w,r.h,8);g.fill();
  if(k==='refl'){g.fillStyle=S.lit==='refl'&&S.ray>.5?'#fffbeb':'#94a3b8';g.fillRect(r.x+6,r.y+r.h*.38,r.w-12,r.h*.24)}g.strokeStyle=S.shone[k]?'#86efac':'#64748b';g.lineWidth=S.shone[k]?3:1.5;rr(g,r.x,r.y,r.w,r.h,8);g.stroke();
  {const lb=k==='dark'?'Dark':k==='white'?'White':'Reflective',fs=A.narrow?12:14;g.font=`800 ${fs}${F}`;K.pill(g,lb,r.x-g.measureText(lb).width/2-16,r.y+r.h/2,'#f8fafc','#1e293b',fs)}});
 if(S.lit){const r=Z.cloth.find(q=>q.k===S.lit),tx=r.x,ty=r.y+r.h/2,u=lim(S.ray*2,0,1),v=lim(S.ray*2-1,0,1);g.lineWidth=3;g.strokeStyle='rgba(253,224,71,.95)';
  [-6,0,6].forEach(o=>{g.beginPath();g.moveTo(hx,hy+o);g.lineTo(hx+(tx-hx)*u,hy+o+(ty-hy)*u);g.stroke()});
  if(v>0){const out=S.lit==='refl'?[-8,-3,3,8].map(o=>[hx-tx,hy-ty+o*6,1]):S.lit==='white'?[-2.6,-2.1,-1.5,-.9,1.6,2.2,2.8].map(a=>[Math.cos(a)*90,Math.sin(a)*90,.35]):[[-40,10,.15]];
   out.forEach(([dx,dy,al])=>{g.strokeStyle=`rgba(253,224,71,${al})`;g.lineWidth=S.lit==='refl'?3.5:2;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+dx*v,ty+dy*v);g.stroke()})}}}
function drawViews(y0){const g=A.ctx,gy0=y0+(A.H-y0)*.08,bw=(A.W-24)/2;Z.views=[];
 [['you','Your view'],['driver','Driver\u2019s view']].forEach(([v,t],i)=>{const r={v,x:8+i*(bw+8),y:gy0,w:bw,h:A.H-gy0-10};Z.views.push(r);g.save();rr(g,r.x,r.y,r.w,r.h,12);g.clip();
  g.fillStyle='#020617';g.fillRect(r.x,r.y,r.w,r.h);g.fillStyle='#1f2937';g.beginPath();g.moveTo(r.x+r.w*.42,r.y+r.h*.45);g.lineTo(r.x+r.w*.58,r.y+r.h*.45);g.lineTo(r.x+r.w,r.y+r.h);g.lineTo(r.x,r.y+r.h);g.closePath();g.fill();
  if(v==='you'){const cx=r.x+r.w/2,cy=r.y+r.h*.5;g.save();g.shadowColor='#fef9c3';g.shadowBlur=26;g.fillStyle='#fefce8';[-1,1].forEach(s=>{g.beginPath();g.arc(cx+s*r.w*.07,cy,r.w*.045,0,7);g.fill()});g.restore()}
  else{const gr=g.createLinearGradient(0,r.y+r.h,0,r.y+r.h*.45);gr.addColorStop(0,'rgba(254,249,195,.35)');gr.addColorStop(1,'rgba(254,249,195,0)');g.fillStyle=gr;g.beginPath();g.moveTo(r.x+r.w*.15,r.y+r.h);g.lineTo(r.x+r.w*.47,r.y+r.h*.5);g.lineTo(r.x+r.w*.6,r.y+r.h*.5);g.lineTo(r.x+r.w*.95,r.y+r.h);g.closePath();g.fill();
   const kh=r.h*.22;K.kid(g,r.x+r.w*.78,r.y+r.h*.62,kh,wearOf(S.strips?'refl':'dark'),.06,1,S.strips?1:0);Z.kidv={x:r.x+r.w*.6,y:r.y+r.h*.3,w:r.w*.38,h:r.h*.4};
   g.fillStyle='#334155';g.fillRect(r.x,r.y+r.h*.86,r.w,r.h*.14)}
  g.restore();g.strokeStyle=S.view===v?SEL:EDGE;g.lineWidth=S.view===v?4:1.5;rr(g,r.x,r.y,r.w,r.h,12);g.stroke();
  K.pill(g,(S.looked[v]?'\u2713 ':'')+t,r.x+r.w/2,r.y+20,'#0f172a',S.view===v?'#bfdbfe':'#e2e8f0',A.narrow?13:15)});
}
function drawTimes(y0){const g=A.ctx,T=TIMES[Math.min(S.ti,2)],gy=stage(y0,T.k),kh=Math.min(110,(gy-y0)*.62),kx=A.W*.5,night=T.k==='night',pk=S.pick;
 const w=pk==='fluor'?{coat:'#d4f000',strip:0}:pk==='refl'?{coat:'#64748b',strip:1}:{coat:'#1f2937',strip:0};if(night){K.beam(g,0,gy-kh*.4,kx+kh,.9)}
 K.kid(g,kx,gy,kh,w,night?.25:1,night,night?1:0);Z.kidt={x:kx-kh*.5,y:gy-kh,w:kh,h:kh};K.pill(g,T.t,A.W*.2,y0+22,'#0f172a','#f8fafc',A.narrow?13:15);
 TIMES.forEach((x,i)=>K.pill(g,(S.right[x.k]?'\u2713 ':'')+(i+1),A.W-30-(2-i)*44,y0+22,'#0f172a',S.right[x.k]?'#bbf7d0':'#e2e8f0',13));
 const tw=(A.W-16-16)/3,th=Math.min(52,(A.H-gy)*.42);Z.picks=PICKS.map((p,i)=>({k:p.k,x:8+i*(tw+8),y:A.H-th-8,w:tw,h:th}));
 Z.picks.forEach(r=>{if(grab&&grab.pick===r.k)return;tile(r,PICKS.find(p=>p.k===r.k).t,S.pick===r.k?(r.k===T.best?'ok':'no'):'')});
 if(grab&&grab.pick)tile({x:grab.x-tw/2,y:grab.y-th/2,w:tw,h:th},PICKS.find(p=>p.k===grab.pick).t,'sel')}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,bh=Math.max(64,(A.H-y0)*.18),bw=(A.W-24)/2,o=S.bin;Z.bins=[];
 [['Helps at night',true],['No help at night',false]].forEach(([t,h],i)=>{const r={hh:h,x:8+i*(bw+8),y:y0+4,w:bw,h:bh},over=grab&&grab.card!=null&&inside(grab,r);Z.bins.push(r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:h?OK:EDGE;g.lineWidth=over?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+r.w/2,r.y+8);
  const n=Object.keys(o).filter(j=>o[j]===h).length;if(n){g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;g.fillText(`\u2713 ${n}`,r.x+r.w/2,r.y+34)}});
 const cw=(A.W-24)/2,ch=Math.min(52,(A.H-y0-bh-24)/4-8);let k=0;Z.cards=[];
 CARDS.forEach((C,i)=>{if(o[i]!=null)return;const r={i,x:8+(k%2)*(cw+8),y:y0+bh+14+Math.floor(k/2)*(ch+8),w:cw,h:ch};k++;Z.cards.push(r);if(grab&&grab.card===i)return;tile(r,C.t,S.miss===i?'no':S.held===i?'sel':'')});
 if(grab&&grab.card!=null)tile({x:grab.x-cw/2,y:grab.y-ch/2,w:cw,h:ch},CARDS[grab.card].t,'sel')}
function tile(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();const f=`800 ${A.narrow?12:15}${F}`,rows=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';
 rows.forEach((x,j)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(j-(rows.length-1)/2)*15))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: can the driver see you?',1);return}const n=Object.keys(S.bin).length,tr=Object.keys(S.tried).length,sh=Object.keys(S.shone).length,rt=Object.keys(S.right).length;
 const head={drive:[S.tried.refl&&tr>1?DONE[0]:'Pick a coat, then press Drive. Try more than one.',S.tried.refl&&tr>1],rays:[sh===3?DONE[1]:`Shine the lights on each cloth (${sh} of 3).`,sh===3],
  views:[S.looked.you&&S.looked.driver&&S.strips?DONE[2]:'Look from both sides. Then help the driver see the child.',S.looked.you&&S.looked.driver&&S.strips],
  times:[rt===3?DONE[3]:`What to wear? (${rt} of 3 times of day)`,rt===3],sort:[n===8?DONE[4]:`Helps at night or not? (${n} of 8)`,n===8]}[m];
 const y=banner(head[0],head[1]);({drive:drawDrive,rays:drawRays,views:drawViews,times:drawTimes,sort:drawSort})[m](y);A.fx.draw(g)}
/* ---- pointer: tap a coat, a cloth, a view or the child; drag a card or a thing to wear ---- */
function down(p){const m=MODE[A.step];
 if(m==='drive'){const t=(Z.tiles||[]).find(r=>inside(p,r));if(t){dress(t.k);return false}if(inside(p,Z.kid)||p.y<A.H*.75)drive();return false}
 if(m==='rays'){const r=(Z.cloth||[]).find(q=>inside(p,q));if(r)shine(r.k);return false}
 if(m==='views'){if(S.view==='driver'&&inside(p,Z.kidv)){strips(!S.strips);return false}const r=(Z.views||[]).find(q=>inside(p,q));if(r)look(r.v);return false}
 if(m==='times'){const r=(Z.picks||[]).find(q=>inside(p,q));if(r){grab={pick:r.k,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}return false}
 if(m==='sort'){const r=(Z.cards||[]).find(q=>inside(p,q));if(r){grab={card:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=(Z.bins||[]).find(q=>inside(p,q));if(b&&S.held!=null)put(S.held,b.hh)}
 return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const h=grab;grab=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<10;
 if(h.pick){if(tap||inside(p,Z.kidt))return wear(h.pick);return A.redraw()}
 const b=Z.bins.find(q=>inside(p,q));if(b)return put(h.card,b.hh);if(tap){S.held=h.card;return tell(`Picked "${CARDS[h.card].t}". Now tap a box.`,false)}A.redraw()}
/* ---- a button for every tap and drag ---- */
function controls(){if(!ctl)return;ctl.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(m==='drive'){WEAR.forEach(w=>b(w.t,()=>dress(w.k)));b('Drive \u25B6',drive)}
 if(m==='rays')[['dark','Shine on dark cloth'],['white','Shine on white cloth'],['refl','Shine on the reflective strip']].forEach(([k,t])=>b(t,()=>shine(k)));
 if(m==='views'){b('Your view',()=>look('you'));b('Driver\u2019s view',()=>look('driver'));b(S.strips?'Take the strips off':'Add reflective strips',()=>strips(!S.strips))}
 if(m==='times'&&S.ti<=2)PICKS.forEach(x=>b('Wear: '+x.t,()=>wear(x.k)));
 if(m==='sort'){const i=CARDS.findIndex((_,j)=>S.bin[j]==null);if(i>=0){b(`${CARDS[i].t}: helps`,()=>put(i,true));b(`${CARDS[i].t}: no help`,()=>put(i,false))}}}
/* ---- challenge ---- */
function nextQ(){qn++;const Q=QS[qn%QS.length],all=[[Q.a,'ok'],...Q.o],s=(qn+1)%3,order=all.slice(s).concat(all.slice(0,s));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(m)}
/* ---- steps ---- */
function clear(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{wear:'dark',front:null,spotted:0,moving:0,tried:{},lit:null,ray:0,shone:{},view:null,looked:{},strips:0,ti:0,pick:null,right:{},bin:{},held:null,miss:-1,msg:null,bad:false,check:()=>{}})}
function open(i,goal){clear();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,gap){STEPS[i].go();const e=run;acts.forEach((f,j)=>setTimeout(()=>{if(e===run)f()},(j+1)*gap))}
const STEPS=[
{h:'Can the driver see you?',p:TXT[0],predict:{q:'At night, which coat does a driver see from furthest away?',opts:['A bright yellow coat','A dark coat with reflective strips'],ans:1},task:'Drive at the child in two different coats',show:()=>auto(0,[()=>dress('dark'),drive,()=>dress('refl'),drive],1000),go:()=>open(0,()=>S.tried.refl&&Object.keys(S.tried).length>1)},
{h:'Where does the light go?',p:TXT[1],predict:{q:'Where does a reflective strip send the car\u2019s light?',opts:['Out in all directions','Straight back to the car'],ans:1},task:'Shine the lights on all three cloths',show:()=>auto(1,[()=>shine('dark'),()=>shine('white'),()=>shine('refl')],900),go:()=>open(1,()=>Object.keys(S.shone).length===3)},
{h:'I can see you\u2026',p:TXT[2],predict:{q:'You can see the car\u2019s bright lights. Can the driver see you in a dark coat?',opts:['Yes: if I see them, they see me','Not always: I may be hard to see'],ans:1},task:'Look from both sides, then add strips',show:()=>auto(2,[()=>look('you'),()=>look('driver'),()=>strips(true)],900),go:()=>open(2,()=>S.looked.you&&S.looked.driver&&S.strips)},
{h:'Day or night?',p:TXT[3],task:'Pick what to wear for all 3 times of day',show:()=>auto(3,[()=>wear('fluor'),()=>wear('fluor'),()=>wear('refl')],1000),go:()=>open(3,()=>Object.keys(S.right).length===3)},
{h:'Helps at night?',p:TXT[4],task:'Sort all 8 cards',show:()=>auto(4,CARDS.map((C,i)=>()=>put(i,!!C.h)),450),go:()=>open(4,()=>Object.keys(S.bin).length===8)},
{h:'Challenge',p:'',go:()=>{clear();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Being seen lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
