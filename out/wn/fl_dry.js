/* Flagship – Wet things dry: where does the water go? (Science, Matter & Materials, ages 3-4). Scenes: hang wet socks in
   the sun, the shade and a bag; spread a towel and turn on a fan; an open and a covered dish over three days; a cold lid
   over warm water; sort fast and slow drying. Every canvas action has a button twin and is read out. Data: dry_art.js. */
(()=>{const {TONE,FONT,PLACES,PAIRS,DISH,LID,SORT,HEAD,SAY,DONE,WAITSAY,QS,WHY,SORTED,ART}=DRYKIT;
VIS.reg('flagdry',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,grab=null,zones=[];const S={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,inside=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const big=t=>t[0].toUpperCase()+t.slice(1),round=()=>PAIRS[S.i];
/* has the child finished this scene? */
function complete(){const s=A.step;if(s===1)return S.i>=PAIRS.length;if(s===4)return S.i>=SORT.length;return s<4&&!!S.ok}
/* is the set-up done, so waiting can start? */
function ready(){const s=A.step;if(s===0)return S.hung.every(Boolean);if(s===1)return !!S.act;return !!S.lid}
/* speak: canvas note, live region, canvas label, new buttons, then check the task */
function say(t,slip){S.note=t;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad&&buttons();A.redraw();S.check()}
/* the wet things in scenes 0 and 1: name, kind, how wet, how fast it dries */
function things(){if(A.step===0)return PLACES.map((p,j)=>({name:'the sock '+p.name,kind:'sock',place:p.k,wet:S.wet[j],rate:p.rate,on:S.hung[j]}));
 const r=round();if(!r)return[];return[{name:'the '+(S.act?r.a:r.b),kind:S.act?r.ka:r.kb,wet:S.wet[0],rate:S.act?r.ra:r.rb,on:true,fan:S.act&&r.ka==='paint'},
  {name:'the '+r.b,kind:r.kb,wet:S.wet[1],rate:r.rb,on:true}]}
function hang(j){if(A.step!==0||S.hung[j])return;S.hung[j]=true;const left=S.hung.filter(v=>!v).length;
 say(left?`A wet sock hangs ${PLACES[j].name}. ${left} more to go.`:'All three socks are out. Now wait: tap the clock.')}
function change(){const r=round();if(A.step!==1||!r||S.act)return;S.act=true;say(r.did)}
function cover(){if((A.step!==2&&A.step!==3)||S.lid)return;S.lid=true;say(A.step===2?'The lid is on one dish. The other dish is open. Now wait a day.':'The cold lid is over the warm water. Now wait.')}
/* one tick of time: an hour, a day or a minute */
function wait(){const s=A.step;if(s>3||complete())return;if(!ready())return say(s===0?WAITSAY.first0:s===1?round().first:s===2?WAITSAY.first2:WAITSAY.first3,true);
 if(S.ask)return say(s<2?WAITSAY.askfirst:WAITSAY.askpick,true);S.t++;
 if(s===3){S.drops=Math.min(1,S.drops+.5);if(S.drops>=1){S.ask=true;return say(WAITSAY.lidend)}return say(WAITSAY.lidwait)}
 if(s===2){S.marks.push(S.wet[0]);S.wet[0]=Math.max(.1,S.wet[0]-.3);if(S.t>=3){S.ask=true;return say(WAITSAY.dayend)}return say(WAITSAY.day(S.t))}
 const L=things();L.forEach((x,j)=>{if(x.on)S.wet[j]=Math.max(0,+(S.wet[j]-x.rate).toFixed(2))});const d=S.wet.findIndex(v=>v<=0);
 if(d>=0){S.ask=true;S.fast=d;return say(`${big(L[d].name)} is dry! Which one dried first? Tap it.`)}say(WAITSAY.hour(S.t))}
/* scenes 0 and 1: tap the one that dried first */
function pickDry(j){const s=A.step;if(s>1)return;if(!S.ask)return say(ready()?'Wait first: tap the clock and watch the drops.':(s===0?WAITSAY.first0:round().first),true);
 if(j===S.fast){if(s===0){S.ok=true;return say('Yes! The sock in the sun dried first. The sock in the bag is still soaking wet.')}
  const r=round();S.i++;fresh();return say(`Yes! The ${r.a} dried first.`+(S.i<PAIRS.length?' Here is a new race.':''))}
 say(s===0?PLACES[j].slip:round().slip,true)}
/* scenes 2 and 3: pick an answer */
function choose(k){const s=A.step,L=s===2?DISH:LID;if(s<2||s>3)return;if(!S.ask)return say(ready()?'Wait first: tap the clock.':(s===2?WAITSAY.first2:WAITSAY.first3),true);
 const tag=L[k][1];if(tag==='ok'){S.ok=true;return say(s===2?'Yes! The water went into the air, in bits too small to see.':'Yes! Water from the warm bowl went into the air, then made drops on the cold lid.')}
 say(explain(tag),true)}
function sortCard(k){const r=SORT[S.i];if(A.step!==4||!r)return;
 if(k===r[1]){S.i++;return say(k?`${r[0]}: dries slowly.`:`${r[0]}: dries fast.`)}
 say(k?`${r[0]}: sun, wind or spreading out make it dry fast.`:`${r[0]}: no sun or wind can get to it, so it dries slowly or stays wet.`,true)}
/* drawing */
function box(z,fill,edge,lw,rr){A.paint.rrect(z.x,z.y,z.w,z.h,rr||12);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function text(t,x,y,px,cl,al,wt){const k=K();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=cl||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=K(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function header(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=complete(),t=A.step===5?'Challenge: how do wet things dry?':won?DONE[i]:HEAD[i],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?col('goodbg'):col('card'),won?col('good'):col('rim'),won?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.note&&!won&&A.step<5){lines(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,S.slip?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
const word=w=>w<=0?'Dry ✓':w<.45?'Damp':w<.8?'Wet':'Soaking wet';
const drops=(x,y,w,s)=>ART.drops(K(),col,x,y,w,s),cloth=(kd,x,y,s,w)=>ART.cloth(K(),col,A.mix,kd,x,y,s,w),sunAt=(x,y,r)=>ART.sun(K(),col,x,y,r);
/* a panel for one wet thing; place: sun, shade, bag or none */
function panel(z,x){const k=K(),s=Math.min(A.step===1?34:26,z.w*.17),cx=z.x+z.w/2,place=x.place||'none';box(z,place==='sun'?col('sky'):place==='shade'?col('shade'):col('card'),col('rim'),1.5);
 if(place==='sun')sunAt(z.x+z.w-20,z.y+20,9);if(place==='shade'){k.fillStyle=col('leaf');k.beginPath();k.ellipse(cx,z.y+8,z.w*.5,20,0,0,Math.PI);k.fill()}
 const ly=z.y+Math.max(40,z.h*.26);if(x.kind!=='heap'&&x.kind!=='paint'){k.strokeStyle=col('line');k.lineWidth=3;k.beginPath();k.moveTo(z.x+8,ly);k.lineTo(z.x+z.w-8,ly);k.stroke()}
 if(x.fan){k.strokeStyle=col('line');k.lineWidth=2;for(let i=0;i<3;i++){const yy=z.y+z.h*.35+i*14;k.beginPath();k.moveTo(z.x+8,yy);k.quadraticCurveTo(z.x+24,yy-6,z.x+40,yy);k.stroke()}}
 let bottom=z.y+z.h*.5;if(x.on){const y0=x.kind==='heap'?z.y+z.h-s*3.6:ly+s*.95;bottom=cloth(x.kind,cx,y0,s,x.wet);
  if(place==='bag'){box({x:cx-s*1.2,y:ly-4,w:s*2.4,h:s*2.3},col('bag'),col('ink'),1.5,10);text('Bag',cx,ly+s*1.1,13,col('card'),'center',800)}
  drops(cx,bottom+12,x.wet,s*.8)}
 text(big(x.place?PLACES.find(p=>p.k===x.place).name:x.name.replace(/^the /,'')),cx,z.y+z.h-28,A.narrow?12:14,col('soft'),'center',700);
 if(x.on)text(word(x.wet),cx,z.y+z.h-11,A.narrow?13:15,x.wet<=0?col('good'):col('ink'),'center',800)}
/* the clock bar at the bottom: tap to wait */
function clock(lbl){const h=A.narrow?52:56,z={x:12,y:A.H-h-10,w:A.W-24,h};const on=ready()&&!S.ask;box(z,on?col('pickbg'):col('card'),on?col('pick'):col('rim'),on?3:1.5,14);
 text('🕒 '+lbl,A.W/2,z.y+h/2,A.narrow?17:19,col('ink'));zones.push({kind:'wait',...z});return z.y}
function choices(L){const gap=8,h=A.narrow?58:60,w=(A.W-24-gap*2)/3,y=A.H-h-10;L.forEach(([t],j)=>{const z={x:12+j*(w+gap),y,w,h};box(z,col('pickbg'),col('pick'),2.5);
 const R=lines(t,w-10,A.narrow?14:16);R.forEach((s,q)=>text(s,z.x+w/2,y+h/2+(q-(R.length-1)/2)*18,A.narrow?14:16,col('ink')));zones.push({kind:'ans',k:j,...z})});return y}
function socks(y,yb){const L=things(),n=3-S.hung.filter(Boolean).length,bw=Math.min(200,A.W*.5),bz={x:(A.W-bw)/2,y,w:bw,h:54};
 box(bz,col('card'),col('wood'),2.5,14);text(n?`Basket: ${n} wet sock${n>1?'s':''}`:'Basket: empty',bz.x+bw/2,y+16,13,col('soft'),'center',700);
 for(let i=0;i<n;i++)cloth('sock',bz.x+bw/2+(i-(n-1)/2)*30,y+36,12,1);if(n)zones.push({kind:'basket',...bz});
 const gap=8,w=(A.W-24-gap*2)/3,top=y+64,h=yb-top-8;L.forEach((x,j)=>{const z={x:12+j*(w+gap),y:top,w,h};panel(z,x);zones.push({kind:'place',k:j,...z})})}
function race(y,yb){const L=things(),gap=12,w=(A.W-24-gap)/2,h=yb-y-10;L.forEach((x,j)=>{const z={x:12+j*(w+gap),y,w,h};panel(z,x);zones.push({kind:'thing',k:j,...z})});
 const r=round();if(r&&r.ka==='paint'&&!S.act){const fx=12+20,fy=y+h*.3;K().fillStyle=col('line');K().beginPath();K().arc(fx,fy,14,0,7);K().fill();text('Fan',fx,fy+26,12,col('soft'),'center',700);zones.push({kind:'fan',x:fx-24,y:fy-24,w:48,h:60})}}
function dish(z,level,covered,marks){const k=K(),dw=z.w*.7,dh=Math.min(z.h*.55,150),dx=z.x+(z.w-dw)/2,dy=z.y+z.h-dh-34;box(z,col('sky'),col('rim'),1.5);
 k.fillStyle=col('water');k.fillRect(dx+3,dy+dh*(1-level),dw-6,dh*level-3);k.strokeStyle=col('glass');k.lineWidth=3;k.beginPath();k.moveTo(dx,dy);k.lineTo(dx,dy+dh);k.lineTo(dx+dw,dy+dh);k.lineTo(dx+dw,dy);k.stroke();
 (marks||[]).forEach(m=>{k.strokeStyle=col('warm');k.lineWidth=2;k.beginPath();k.moveTo(dx-8,dy+dh*(1-m));k.lineTo(dx+6,dy+dh*(1-m));k.stroke()});
 if(covered)box({x:dx-8,y:dy-12,w:dw+16,h:10},col('lid'),col('ink'),1.5,4);text(covered?'Lid on':'Open',z.x+z.w/2,z.y+z.h-14,A.narrow?14:15,col('ink'),'center',800);return{x:dx,y:dy,w:dw,h:dh}}
function dishes(y,yb){const gap=12,w=(A.W-24-gap)/2,h=yb-y-10;sunAt(28,y+14,9);[0,1].forEach(j=>{const z={x:12+j*(w+gap),y:y+30,w,h:h-30};dish(z,j?1:S.wet[0],j===1&&S.lid,j?[]:S.marks);zones.push({kind:'dish',...z})});
 if(!S.lid){const lz={x:A.W/2-40,y:y,w:80,h:24};box(lz,col('lid'),col('ink'),1.5,6);text('Lid',A.W/2,y+12,13,col('card'));zones.push({kind:'lid',...lz})}}
function bowl(y,yb){const k=K(),cx=A.W/2,bw=Math.min(240,A.W*.6),by=yb-100,lidY=S.lid?by-62:y+34,lx=S.lid?cx-bw/2-10:A.W-bw*.6-18;
 k.fillStyle=col('water');k.beginPath();k.moveTo(cx-bw/2,by);k.quadraticCurveTo(cx,by+120,cx+bw/2,by);k.closePath();k.fill();k.strokeStyle=col('glass');k.lineWidth=3;k.stroke();
 text('Warm water',cx,by+80,A.narrow?14:15,col('ink'),'center',800);k.strokeStyle=col('warm');k.lineWidth=2;[-.25,0,.25].forEach(d=>{k.beginPath();k.moveTo(cx+d*bw,by-6);k.quadraticCurveTo(cx+d*bw+6,by-14,cx+d*bw,by-22);k.stroke()});
 const lw=S.lid?bw+20:bw*.6;box({x:lx,y:lidY,w:lw,h:14},col('lid'),col('ink'),1.5,5);text(S.lid?'Cold lid':'Cold lid: drag it',lx+lw/2,lidY-10,13,col('soft'),'center',700);
 if(S.lid&&S.drops>0){const n=Math.round(S.drops*9);for(let i=0;i<n;i++){const dx=lx+14+(i+.5)*(lw-28)/9;k.fillStyle=col('drop');k.beginPath();k.arc(dx,lidY+20,3+S.drops*2,0,7);k.fill()}}
 if(!S.lid)zones.push({kind:'lid',x:lx-8,y:lidY-24,w:lw+16,h:50});zones.push({kind:'bowl',x:cx-bw/2,y:by-40,w:bw,h:110})}
function doneList(y,L){const px=A.narrow?15:17;text('All done ✓',A.W/2,y+18,19,col('good'));L.flatMap(t=>lines(t,A.W-28,px)).forEach((t,j)=>text(t,A.W/2,y+52+j*(px+10),px))}
function sortScene(y){if(S.i>=SORT.length)return doneList(y,SORTED);
 const r=SORT[S.i],bw=(A.W-36)/2,bh=A.narrow?84:92,by=A.H-bh-12;[['Dries fast',0],['Dries slowly',1]].forEach(([t,k],j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:bh};box(z,col('card'),col('pick'),3);text(t,z.x+bw/2,by+bh/2,A.narrow?17:19,col('ink'));zones.push({kind:'bin',k,...z})});
 const cw=Math.min(300,A.W-60),ch=78,at=grab&&grab.x!=null&&grab.z.kind==='card'?{x:grab.x-cw/2,y:grab.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...at,w:cw,h:ch};box(z,col('goodbg'),col('rim'),2.5);
 lines(r[0],cw-20,A.narrow?16:18).forEach((s,q,L)=>text(s,z.x+cw/2,z.y+ch/2+(q-(L.length-1)/2)*22,A.narrow?16:18));zones.push({kind:'card',...z});text(`${S.i+1} of ${SORT.length}`,A.W-12,y+6,14,col('soft'),'right',700)}
function scene(y){const s=A.step;if(complete())return doneList(y,DONE[s].split('. ').map(t=>t.replace(/\.?$/,'.')));if(s===4)return sortScene(y);
 const yb=S.ask&&s>=2?choices(s===2?DISH:LID):clock(s===2?'Wait a day':s===3?'Wait a minute':'Wait an hour');
 if(s===0)return socks(y,yb);if(s===1){text(`${S.i+1} of ${PAIRS.length}`,A.W-12,y+6,14,col('soft'),'right',700);return race(y+12,yb)}if(s===2)return dishes(y,yb);bowl(y,yb)}
function quizPic(y){const Q=QS[qi%QS.length]||QS[0],p=Q.pic,h=A.H-y-16,w=Math.min(A.W*.6,260),z={x:(A.W-w)/2,y:y+4,w,h};
 if(p==='sun'){const hw=(A.W-36)/2;return['sun','shade'].forEach((q,j)=>panel({x:12+j*(hw+12),y:z.y,w:hw,h:z.h},{place:q,kind:'sock',wet:1,on:true,name:'sock'}))}if(p==='bag')return panel(z,{place:p,kind:'sock',wet:1,on:true,name:'sock'});if(p==='heap')return panel(z,{kind:'heap',wet:1,on:true,name:'a wet towel'});
 if(p==='wind')return panel(z,{place:'sun',kind:'towel',wet:.6,on:true,fan:true,name:'washing'});if(p==='paint')return panel(z,{place:'sun',kind:'paint',wet:.7,on:true,name:'painting'});
 if(p==='dish')return dish(z,.8,false,[]);if(p==='puddle'){box(z,col('sky'),col('rim'),1.5);sunAt(z.x+z.w-22,z.y+22,10);K().fillStyle=col('water');K().beginPath();K().ellipse(z.x+z.w/2,z.y+z.h*.7,z.w*.36,z.h*.1,0,0,7);K().fill();return text('Puddle',z.x+z.w/2,z.y+z.h-14,15,col('ink'))}
 const was={lid:S.lid,drops:S.drops};S.lid=true;S.drops=1;bowl(y,A.H-10);S.lid=was.lid;S.drops=was.drops}
function draw(){zones=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=header();A.step===5?quizPic(y):scene(y);A.fx.draw(K())}
/* pointer: tap or drag on the canvas */
function down(p){if(A.step>4||complete())return false;const z=zones.slice().reverse().find(q=>inside(p,q));if(!z)return false;grab={z,x0:p.x,y0:p.y,x:null,y:null};return true}
function move(p){if(!grab)return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function dropAt(g,kind){return zones.find(q=>q.kind===kind&&inside({x:g.x,y:g.y},q))}
function up(){const g=grab;grab=null;if(!g)return;const z=g.z,tap=g.x==null,s=A.step;
 if(z.kind==='wait')return tap&&wait();if(z.kind==='ans')return tap&&choose(z.k);
 if(z.kind==='basket'){if(tap)return say('Drag a sock to a place, or tap a place.',true);const pl=dropAt(g,'place');if(pl)return S.hung[pl.k]?say('A sock is there already. Pick another place.',true):hang(pl.k);return A.redraw()}
 if(z.kind==='place')return S.hung[z.k]?pickDry(z.k):hang(z.k);
 if(z.kind==='fan')return change();
 if(z.kind==='thing'){if(!S.act&&z.k===0&&(tap||g.y<g.y0-20))return change();if(!S.act)return say(round().first,true);return tap?pickDry(z.k):A.redraw()}
 if(z.kind==='lid'){if(tap)return cover();return dropAt(g,s===2?'dish':'bowl')?cover():say('Drop the lid on top.',true)}
 if(z.kind==='dish'||z.kind==='bowl')return S.lid?(tap&&wait()):cover();
 if(z.kind==='bin')return tap&&sortCard(z.k);
 if(z.kind==='card'){if(tap)return A.redraw();const bin=dropAt(g,'bin');if(bin)return sortCard(bin.k);A.redraw();return say('Drop the card in a box.',true)}A.redraw()}
/* buttons for everything the canvas does */
function buttons(){pad.innerHTML='';const s=A.step,add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};if(s>4)return;
 if(!complete()){
  if(s===0&&!ready())PLACES.forEach((p,j)=>{if(!S.hung[j])add(p.btn,()=>hang(j))});
  if(s===1&&!S.act)add(round().act,change);
  if((s===2||s===3)&&!S.lid)add(s===2?'Put the lid on one dish':'Hold the cold lid over the bowl',cover);
  if(s<4&&ready()&&!S.ask)add(s===2?'Wait a day':s===3?'Wait a minute':'Wait an hour',wait);
  if(s<2&&S.ask)things().forEach((x,j)=>add(big(x.name),()=>pickDry(j)));
  if(s>=2&&s<4&&S.ask)(s===2?DISH:LID).forEach(([t],k)=>add(t,()=>choose(k)));
  if(s===4){add('Dries fast',()=>sortCard(0));add('Dries slowly',()=>sortCard(1))}}
 add('Start again',()=>STEPS[s].go(A))}
/* challenge */
function explain(tag){let m=WHY[tag]||'Wet things dry when the water goes into the air.';
 if(tag==='gone')m='The water does not just vanish. It goes into the air, in bits too small to see.';
 if(tag==='shade')m='The shade is cool. The warm sun dries the sock faster.';
 if(tag==='heap')m='A heap stays wet inside. Spread out, all of the towel meets the air.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label','Challenge picture. '+Q.q);A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:explain(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* steps */
function fresh(){S.wet=[1,1,1];S.t=0;S.ask=false;S.act=false;S.fast=-1}
function reset(){gen++;grab=null;for(const k in S)delete S[k];Object.assign(S,{i:0,note:null,slip:false,hung:[false,false,false],lid:false,drops:0,marks:[],ok:false,check:()=>{}});fresh()}
function open(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: each move in turn */
function demo(i){STEPS[i].go();const g=gen,moves=[];
 if(i===0)moves.push(()=>hang(0),()=>hang(1),()=>hang(2),wait,wait,()=>pickDry(0));
 if(i===1)PAIRS.forEach(()=>moves.push(change,wait,wait,()=>pickDry(0)));
 if(i===2)moves.push(cover,wait,wait,wait,()=>choose(0));
 if(i===3)moves.push(cover,wait,wait,()=>choose(0));
 if(i===4)SORT.forEach(r=>moves.push(()=>sortCard(r[1])));
 moves.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*420))}
const STEPS=[
{h:'Sun or shade?',p:'Three wet socks. Hang one in the sun, one in the shade, and put one in a bag. Then wait.',
 predict:{q:'One wet sock is in the sun, one is in the shade. Which one dries first?',opts:['The one in the shade','The one in the sun'],ans:1},
 task:'Hang 3 socks and find the first dry one',show:()=>demo(0),go:()=>open(0)},
{h:'Spread it out, let it blow',p:'Change one thing to help it dry. Then wait and see.',
 predict:{q:'One wet towel is spread out on the line. One is in a heap. Which dries first?',opts:['The towel in a heap','The spread-out towel'],ans:1},
 task:'Finish both races',show:()=>demo(1),go:()=>open(1)},
{h:'Where did the water go?',p:'Two dishes of water on a sunny window. One has a lid. Wait three days.',
 predict:{q:'After three days, what will the open dish be like?',opts:['Still full, like the other one','Less water in it'],ans:1},
 task:'Wait 3 days and say where the water went',show:()=>demo(2),go:()=>open(2)},
{h:'Catch the water',p:'The water went into the air. Can we get it back?',
 predict:{q:'We hold a cold lid over warm water. What will we see under the lid?',opts:['Nothing at all','Little drops of water'],ans:1},
 task:'Put the lid on and find the drops',show:()=>demo(3),go:()=>open(3)},
{h:'Dries fast or slowly?',p:'Sun, wind and spreading out help. A heap, a bag or a dark cupboard do not.',
 task:'Sort all 8 cards',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
