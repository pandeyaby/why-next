/* Flagship - driveways and car parks: a reversing car cannot see you (Personal & Social, Responsible Decision-Making,
   ages 6-7; Kidsafe QLD, Kidsafe SA and VIC Supervise-Separate-See, RoSPA 'Child on the Drive!'). Tap the cars that
   might move (white lights at the back, an engine sound, a driver inside); drag Mia to spots behind a reversing car and
   watch the driver's mirror to find 3 places the driver cannot see her; drag Mia to a safe place to wave goodbye while
   the car backs out; hold Mum's hand and pick the side path through a car park; sort play places from car places; then
   a challenge where every wrong answer gets its reason. Every canvas action has a button twin. Data: backup_art.js. */
(()=>{const K=BKKIT;
VIS.reg('flagbackup',c=>{let A,row,chal,qi=-1,ver=0,hold=null,zones=[],token=null;const W={};c.fig.classList.add('young');
const PH=['cars','blind','wave','walk','sort','chal'],ph=()=>PH[A.step],MOVERS=K.CARS.filter(v=>v.move).length;
const C=k=>K.COL[k][A.col.dark?1:0],G=()=>A.ctx,inR=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const sz=n=>A.narrow?n:Math.round(n*1.15),mid=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
const order=(good,bad,k)=>{const all=[[good,'ok'],...bad],s=k%all.length;return all.slice(s).concat(all.slice(0,s))};
/* ---- drawing helpers ---- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);G().fillStyle=fill;G().fill();if(line){G().strokeStyle=line;G().lineWidth=lw||2;G().stroke()}}
function lines(t,w,px,wt){const g=G(),out=[];g.font=`${wt||800} ${px}${K.FONT}`;t.split(' ').forEach(s=>{const L=out.length;if(L&&g.measureText(out[L-1]+' '+s).width<=w)out[L-1]+=' '+s;else out.push(s)});return out}
function txt(t,x,y,px,ink,al,wt){const g=G();g.font=`${wt||800} ${px}${K.FONT}`;g.fillStyle=ink||C('ink');g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function block(t,x,y,w,px,ink,max){const L=lines(t,w,px).slice(0,max||3);L.forEach((s,i)=>txt(s,x,y+(i-(L.length-1)/2)*px*1.2,px,ink))}
function pic(e,x,y,s){const g=G();g.save();g.font=`${Math.round(s)}px ${K.EMOJI}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=C('ink');g.fillText(e,x,y);g.restore()}
function head(t,won){const px=sz(16),L=lines(t,A.W-40,px),h=L.length*px*1.3+16;box({x:8,y:8,w:A.W-16,h},won?C('okbg'):C('card'),won?C('ok'):C('rim'),won?3:1.5,14);
 L.forEach((s,i)=>txt(s,20,16+px*.65+i*px*1.3,px,null,'left'));let y=h+14;
 if(W.msg){const q=sz(14),m=lines(W.msg,A.W-36,q,700).slice(0,3);m.forEach((s,i)=>txt(s,18,y+i*q*1.3+q*.6,q,W.bad?C('no'):C('ok'),'left',700));y+=m.length*q*1.3+4}return y+4}
/* a car from the side, facing left, so its back (and reversing lights) is on the right */
function carSide(x,y,w,o){const g=G(),h=w*.46,b=C('car');g.beginPath();g.moveTo(x+w*.18,y+h*.4);g.lineTo(x+w*.3,y+h*.06);g.lineTo(x+w*.72,y+h*.06);g.lineTo(x+w*.86,y+h*.4);g.closePath();g.fillStyle=b;g.fill();
 box({x,y:y+h*.36,w,h:h*.38},b,C('rim'),1.5,h*.12);box({x:x+w*.33,y:y+h*.12,w:w*.36,h:h*.22},C('glass'),null,0,4);if(o.driver)pic('\u{1F9D1}',x+w*.42,y+h*.22,h*.3);
 [.22,.78].forEach(f=>{g.beginPath();g.arc(x+w*f,y+h*.76,h*.15,0,7);g.fillStyle='#111827';g.fill();g.beginPath();g.arc(x+w*f,y+h*.76,h*.06,0,7);g.fillStyle='#d1d5db';g.fill()});
 const lx=x+w-3,ly=y+h*.48;g.beginPath();g.arc(lx,ly,h*.08,0,7);
 if(o.lights){g.save();g.shadowColor='#fffbe6';g.shadowBlur=18;g.fillStyle='#ffffff';g.fill();g.restore();g.lineWidth=2;g.strokeStyle='#0f172a';g.stroke();
  g.strokeStyle=A.col.dark?'#fde68a':'#b45309';[-.5,0,.5].forEach(a=>{g.beginPath();g.moveTo(lx+h*.12,ly+a*h*.2);g.lineTo(lx+h*.3,ly+a*h*.45);g.stroke()})}else{g.fillStyle='#991b1b';g.fill()}
 if(o.puff){g.fillStyle=A.col.dark?'#94a3b8':'#64748b';[0,1,2].forEach(i=>{g.beginPath();g.arc(x+w+6+i*9,y+h*.72-i*6,4+i*2,0,7);g.fill()});txt('brrm!',x+w*.86,y-4,sz(13),C('soft'))}}
/* a car from above, front at the top, back at the bottom */
function carTop(x,y,w,h,lights){const g=G();box({x,y,w,h},C('car'),C('rim'),1.5,w*.22);box({x:x+w*.14,y:y+h*.16,w:w*.72,h:h*.18},C('glass'),null,0,5);box({x:x+w*.16,y:y+h*.7,w:w*.68,h:h*.12},C('glass'),null,0,4);
 [[x+w*.16,y+h*.94],[x+w*.84,y+h*.94]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,Math.max(3,w*.09),0,7);if(lights){g.save();g.shadowColor='#fffbe6';g.shadowBlur=16;g.fillStyle='#ffffff';g.fill();g.restore();g.strokeStyle='#0f172a';g.lineWidth=1.5;g.stroke()}else{g.fillStyle='#991b1b';g.fill()}})}
function zoneLabel(r,t,mark){const col=mark==='ok'?C('ok'):mark==='no'?C('no'):C('soft');G().setLineDash(mark?[]:[6,5]);G().strokeStyle=col;G().lineWidth=mark?4:2;A.paint.rrect(r.x,r.y,r.w,r.h,10);G().stroke();G().setLineDash([]);
 const px=sz(13),L=lines(t,r.w-10,px);box({x:r.x+4,y:r.y+r.h-L.length*px*1.2-10,w:r.w-8,h:L.length*px*1.2+6},C('card'),null,0,6);L.forEach((s,i)=>txt(s,r.x+r.w/2,r.y+r.h-L.length*px*1.2-7+px*.62+i*px*1.2,px))}
function miaAt(r,label){const at=hold?{...r,x:hold.x-r.w/2,y:hold.y-r.h/2}:r;box(at,C('card'),C('ok'),3,14);pic('\u{1F467}',at.x+at.w/2,at.y+at.h*.4,Math.min(at.h*.52,at.w*.6));txt(label||'Mia',at.x+at.w/2,at.y+at.h*.84,sz(13))}
/* ---- 1: cars that might move ---- */
function tapCar(k){const S=W.cars;if(S.got.length>=MOVERS||S.got.includes(k))return;const v=K.CARS.find(q=>q.k===k);if(!v.move){S.miss=k;return note(slip('empty'),true)}
 S.got.push(k);S.miss=null;note(S.got.length>=MOVERS?'All 3 found. These cars may move: step away and stay with a grown-up.':`${v.t}: this car may move. ${S.got.length} of 3.`,false)}
function drawCars(){const S=W.cars,fin=S.got.length>=MOVERS,y0=head(fin?K.DONE[0]:`Tap the cars that might move: ${S.got.length} of 3.`,fin),cols=A.narrow?2:4,gap=10,cw=(A.W-16-gap*(cols-1))/cols,ch=Math.min(170,(A.H-y0-8-gap)/(4/cols)-gap);zones=[];
 K.CARS.forEach((v,i)=>{const r={x:8+(i%cols)*(cw+gap),y:y0+Math.floor(i/cols)*(ch+gap),w:cw,h:ch},got=S.got.includes(v.k),bad=S.miss===v.k;zones.push({...r,k:v.k});
  box(r,got?C('okbg'):bad?C('nobg'):C('card'),got?C('ok'):bad?C('no'):C('rim'),got||bad?4:1.5,14);txt(String(v.n),r.x+18,r.y+18,sz(16));
  const w=Math.min(r.w*.74,(r.h*.5)/.46);carSide(r.x+(r.w-w)/2-10,r.y+r.h*.2,w,v);if(got||bad)block(v.t,r.x+r.w/2,r.y+r.h*.82,r.w-14,sz(13),got?C('ok'):C('no'),2)})}
/* ---- 2: what the driver cannot see ---- */
function place(n){const S=W.blind;if(S.got.length>=K.NEED)return;S.at=n;if(!K.HIDE.includes(n)){S.seen.includes(n)||S.seen.push(n);return note(`Spot ${n}: the driver can see Mia in the mirror. Still, stay off the driveway.`,false)}
 S.got.includes(n)||S.got.push(n);note(S.got.length>=K.NEED?'3 hidden spots! The driver could not see Mia in any of them.':`Spot ${n}: the driver cannot see Mia here! ${S.got.length} of 3.`,false)}
function drawBlind(){const S=W.blind,fin=S.got.length>=K.NEED,y0=head(fin?K.DONE[1]:`Drag Mia behind the car. Find 3 spots the driver cannot see: ${S.got.length} of 3.`,fin),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8},g=G();
 box(r,C('tar'),null,0,14);const panel=Math.min(96,r.h*.2),cw=Math.min(r.w*.26,110),chh=Math.min(cw*1.5,r.h*.24),cx=r.x+r.w/2-cw/2;carTop(cx,r.y+8,cw,chh,true);
 txt('Driver',cx+cw+8,r.y+8+chh*.25,sz(13),C('ink'),'left');const gy=r.y+chh+16,gh=r.h-chh-panel-30,sw=Math.min((r.w-24)/3,gh/3*1.6),sh=gh/3,gx=r.x+r.w/2-sw*1.5;zones=[];

 K.SPOTS.forEach((n,i)=>{const q={x:gx+(i%3)*sw+3,y:gy+Math.floor(i/3)*sh+3,w:sw-6,h:sh-6},hid=S.got.includes(n),saw=S.seen.includes(n);zones.push({...q,n});
  box(q,hid?C('nobg'):saw?C('okbg'):C('card'),hid?C('no'):saw?C('ok'):C('rim'),hid||saw?3:1.5,10);txt(String(n),q.x+14,q.y+14,sz(15));
  if(hid)txt('hidden',q.x+q.w-6,q.y+14,sz(12),C('no'),'right');else if(saw)txt('seen',q.x+q.w-6,q.y+14,sz(12),C('ok'),'right')});
 if(fin){g.fillStyle=C('blind');g.beginPath();[[0,0],[3,0],[3,1],[2,1],[2,3],[1,3],[1,1],[0,1]].forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](gx+sw*u,gy+sh*v));g.closePath();g.fill();txt('Blind space \u2193',cx-8,r.y+8+chh*.7,sz(13),C('no'),'right')}
 const at=S.at?zones[S.at-1]:null,py=r.y+r.h-panel-4,tray={x:r.x+8,y:py,w:Math.min(84,panel*.95),h:panel};
 if(at&&!hold)pic('\u{1F467}',at.x+at.w/2,at.y+at.h*.6,Math.min(at.h*.5,36));token=at?{...at}:tray;if(!at||hold)miaAt(hold?{...tray}:tray);
 const mr={x:r.x+r.w-Math.min(220,r.w*.56)-8,y:py,w:Math.min(220,r.w*.56),h:panel};box(mr,C('card'),C('rim'),2,14);txt('Driver\u2019s mirror:',mr.x+mr.w/2,mr.y+16,sz(13),C('soft'));
 const vis=S.at&&!K.HIDE.includes(S.at);if(vis)pic('\u{1F467}',mr.x+mr.w/2,mr.y+mr.h*.6,mr.h*.42);else txt(S.at?'nobody!':'empty',mr.x+mr.w/2,mr.y+mr.h*.62,sz(16),S.at?C('no'):C('soft'))}
/* ---- 3: a safe place to wave goodbye ---- */
function wave(k){const S=W.wave;if(S.done)return;const pl=K.PLACES.find(q=>q.k===k);S.at=k;if(!pl.ok){S.miss=k;return note(slip(k==='path'?'path':'wave'),true)}
 S.done=true;S.miss=null;S.back=0;A.tween(S,{back:1},A.reduced()?10:1200,'io');note('Mia waves bye-bye from a safe place. Mum backs out slowly.',false)}
function drawWave(){const S=W.wave,y0=head(S.done?K.DONE[2]:'Drag Mia to a safe place to wave bye-bye.',S.done),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8},g=G(),f=(a,b,c2,d)=>({x:r.x+r.w*a,y:r.y+r.h*b,w:r.w*c2,h:r.h*d});
 box(r,C('grass'),null,0,14);const hs=f(.02,.02,.44,.28);box(hs,C('card'),C('rim'),2,10);pic('\u{1F3E0}',hs.x+hs.w*.3,hs.y+hs.h*.5,Math.min(hs.h*.6,56));
 const drive=f(.52,.02,.46,.82);box(drive,C('tar'),null,0,8);box(f(.02,.85,.96,.13),C('path'),null,0,8);
 const cw=drive.w*.5,ch=Math.min(drive.h*.42,cw*1.7);carTop(drive.x+drive.w/2-cw/2,drive.y+8+(S.back||0)*drive.h*.5,cw,ch,S.done||S.miss==='behind');zones=[];
 K.PLACES.forEach(p=>{const q=f(p.x,p.y,p.w,p.h);zones.push({...q,k:p.k});zoneLabel(q,p.t,S.at===p.k?(p.ok?'ok':'no'):'')});
 pic('\u{1F475}',r.x+r.w*.38,r.y+r.h*.37,Math.min(r.h*.07,30));pic('\u{1F333}',r.x+r.w*.12,r.y+r.h*.63,Math.min(r.h*.08,32));
 G().fillStyle=C('soft');for(let k=0;k<7;k++)G().fillRect(r.x+r.w*.47,r.y+r.h*(.55+k*.04),4,r.h*.03);const home=f(.26,.04,.18,.24);
 if(S.at&&!hold){const z=zones.find(q=>q.k===S.at);pic(S.done?'\u{1F467}\u{1F44B}':'\u{1F467}',z.x+z.w*.3,z.y+z.h*.3,Math.min(z.h*.34,30));token=null;if(!S.done)token={...z}}else{miaAt(home);token=home}}
/* ---- 4: walking in a car park ---- */
function grab(){const S=W.walk;if(S.hand||S.done)return;S.hand=true;note('Mia holds Mum\u2019s hand. Now pick the way to the shop.',false)}
function route(k){const S=W.walk;if(S.done)return;if(!S.hand){S.miss=k;return note(slip('hand'),true)}if(k!=='side'){S.miss=k;return note(slip(k),true)}
 S.done=true;S.miss=null;S.go=0;A.tween(S,{go:1},A.reduced()?10:1200,'io');note('Hand in hand, along the side path. Away from cars backing out.',false)}
function drawWalk(){const S=W.walk,y0=head(S.done?K.DONE[3]:S.hand?'Tap the safe way to the shop.':'Drag Mia to Mum to hold hands.',S.done),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8},f=(a,b,c2,d)=>({x:r.x+r.w*a,y:r.y+r.h*b,w:r.w*c2,h:r.h*d});
 box(r,C('tar'),null,0,14);const bays=f(.02,.03,.76,.34),lane=f(.02,.4,.76,.22),side=f(.02,.65,.76,.18),shop=f(.8,.4,.18,.58);zones=[{...bays,k:'between'},{...lane,k:'run'},{...side,k:'side'}];
 const bw=bays.w/4;for(let i=0;i<4;i++){const w=bw*.6,h=Math.min(bays.h*.7,w*1.7);carTop(bays.x+i*bw+(bw-w)/2,bays.y+6,w,h,i===1)}
 box(side,C('walk'),null,0,8);box(shop,C('card'),C('rim'),2,10);pic('\u{1F3EA}',shop.x+shop.w/2,shop.y+shop.h*.4,Math.min(shop.w*.7,48));txt('Shop',shop.x+shop.w/2,shop.y+shop.h*.75,sz(13));
 [['between','Between the parked cars',bays],['run','Run across the car park',lane],['side','Side path, holding hands',side]].forEach(([k,t,q])=>zoneLabel(q,t,S.miss===k?'no':S.done&&k==='side'?'ok':''));
 const sx=side.x+side.w*.12+(S.go||0)*(side.w*.76),sy=side.y+side.h*.32;pic(S.hand?'\u{1F469}\u{1F467}':'\u{1F469}',sx,sy,Math.min(side.h*.42,32));
 const mum={x:sx-30,y:sy-30,w:60,h:60};W.walk.mum=mum;if(S.hand){token=null;return}const tray={x:r.x+r.w*.02,y:r.y+r.h*.86-6,w:Math.min(74,r.w*.2),h:r.h*.14+4};miaAt({...tray,y:Math.min(tray.y,A.H-tray.h-10)});token=tray}
/* ---- 5: play place or not ---- */
function bin(b){const S=W.sort,k=K.CARDS[S.i];if(!k)return;if(b!==k[1]){S.miss=b;return note(`Not that box. ${k[2]}`,true)}S.i++;S.miss=null;note(`Yes: ${K.BINS[b]}. ${k[2]}`,false)}
function drawSort(){const S=W.sort,fin=S.i>=K.CARDS.length,y0=head(fin?K.DONE[4]:`Where does this card go? ${S.i+1} of ${K.CARDS.length}.`,fin),k=K.CARDS[S.i],cw=Math.min(420,A.W*.9),ch=sz(78);
 const bt=y0+ch+24,bh=Math.max(90,A.H-bt-10),bw=(A.W-26)/2;zones=K.BINS.map((t,b)=>({x:8+b*(bw+10),y:bt,w:bw,h:bh,b}));
 zones.forEach(z=>{box(z,S.miss===z.b?C('nobg'):C('card'),S.miss===z.b?C('no'):C('rim'),S.miss===z.b?4:2,16);pic(z.b?'\u{1F697}':'\u{1F3E1}',z.x+z.w/2,z.y+z.h*.38,Math.min(z.h*.32,54));block(K.BINS[z.b],z.x+z.w/2,z.y+z.h*.78,z.w-16,sz(16))});
 if(!k){token=null;return}const home={x:A.W/2-cw/2,y:y0+6,w:cw,h:ch},at=hold?{...home,x:hold.x-cw/2,y:hold.y-ch/2}:home;box(at,C('card'),C('car'),3,14);block(k[0],at.x+at.w/2,at.y+at.h/2,cw-24,sz(17));token=home}
/* ---- wiring ---- */
const DRAW={cars:drawCars,blind:drawBlind,wave:drawWave,walk:drawWalk,sort:drawSort};
function draw(){const g=G();g.fillStyle=C('sky');g.fillRect(0,0,A.W,A.H);if(ph()==='chal'){const y0=head('Challenge: cars go backwards too',true),w=Math.min(A.W*.6,(A.H-y0)*1.2);carSide(A.W/2-w/2,y0+(A.H-y0)*.25,w,{lights:1,puff:1});return}DRAW[ph()]();A.fx.draw(g)}
function down(p){const m=ph();if(token&&(m==='blind'||m==='wave'||m==='walk'||m==='sort')&&inR(p,token)){hold={x:p.x,y:p.y};A.redraw();return true}
 const z=zones.find(q=>inR(p,q));if(!z)return false;if(m==='cars')tapCar(z.k);else if(m==='blind')place(z.n);else if(m==='wave')wave(z.k);else if(m==='walk')route(z.k);else if(m==='sort')bin(z.b);return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){if(!hold)return;hold=null;const m=ph(),z=zones.find(q=>inR(p,q));
 if(m==='walk'&&inR(p,W.walk.mum))return grab();if(!z){A.sound.miss();return note('Let go of it on a place.',false)}
 if(m==='blind')place(z.n);else if(m==='wave')wave(z.k);else if(m==='walk')route(z.k);else if(m==='sort')bin(z.b)}
function reset(){ver++;hold=null;for(const k in W)delete W[k];Object.assign(W,{cars:{got:[],miss:null},blind:{got:[],seen:[],at:0},wave:{at:null,done:false,miss:null,back:0},walk:{hand:false,done:false,miss:null,go:0,mum:null},sort:{i:0,miss:null},msg:null,bad:false,check:()=>{}})}
function note(t,bad){W.msg=t;W.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();pads();W.check()}
function begin(i,met){reset();c.say(K.DESC[i]);A.cv.setAttribute('aria-label',K.DESC[i]);W.check=()=>{if(A.step===i&&met()&&(!steps[i].predict||A.pred[i]!=null)&&!A.isDone)A.done(K.DONE[i]+A.reveal(i))};pads();A.redraw()}
function auto(i,acts,ms){steps[i].go();const v=ver;acts.reduce((t,fn)=>{t+=ms;setTimeout(()=>{if(v===ver)fn()},t);return t},0)}
function pads(){if(!row)return;row.innerHTML='';const m=ph(),b=(t,fn,l)=>{c.el('button',{type:'button',class:'lbtn','aria-label':l||t},row,t).onclick=fn};
 if(m==='cars'&&W.cars.got.length<MOVERS)K.CARS.forEach(v=>{if(!W.cars.got.includes(v.k))b('Car '+v.n,()=>tapCar(v.k),`Car ${v.n} might move`)});
 if(m==='blind'&&W.blind.got.length<K.NEED)K.SPOTS.forEach(n=>b(String(n),()=>place(n),`Put Mia on spot ${n}`));
 if(m==='wave'&&!W.wave.done)K.PLACES.forEach(p=>b(p.t,()=>wave(p.k),'Mia waves from: '+p.t));
 if(m==='walk'&&!W.walk.done){if(!W.walk.hand)b('Hold Mum\u2019s hand',grab);K.ROUTES.forEach(q=>b(q.t,()=>route(q.k)))}
 if(m==='sort'&&W.sort.i<K.CARDS.length)K.BINS.forEach((t,j)=>b(t,()=>bin(j),'Put the card in: '+t))}
const steps=[
{h:'Cars go backwards too',p:K.TXT[0],predict:{q:'A car has white lights on at the back. What does it mean?',opts:['It is going to sleep','It may go backwards'],ans:1},task:'Tap the 3 cars that might move',
 show:()=>auto(0,['driver','lights','engine'].map(k=>()=>tapCar(k)),650),go:()=>begin(0,()=>W.cars.got.length>=MOVERS)},
{h:'The driver cannot see you',p:K.TXT[1],predict:{q:'Mia can see the car. Can the driver see Mia?',opts:['Yes: if I can see it, it can see me','Not always: Mia is small and behind the car'],ans:1},
 task:'Find 3 spots the driver cannot see',show:()=>auto(1,[2,5,8].map(n=>()=>place(n)),650),go:()=>begin(1,()=>W.blind.got.length>=K.NEED)},
{h:'Wave from a safe place',p:K.TXT[2],task:'Drag Mia to a safe place to wave bye-bye',show:()=>auto(2,[()=>wave('door')],700),go:()=>begin(2,()=>W.wave.done)},
{h:'Car park walk',p:K.TXT[3],task:'Hold hands, then pick the safe way to the shop',show:()=>auto(3,[grab,()=>route('side')],700),go:()=>begin(3,()=>W.walk.done)},
{h:'Play place or not?',p:K.TXT[4],task:'Sort all six cards',show:()=>auto(4,K.CARDS.map(k=>()=>bin(k[1])),420),go:()=>begin(4,()=>W.sort.i>=K.CARDS.length)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
steps.forEach(s=>{if(s.task)s.onPredict=()=>W.check()});
/* every wrong answer gets the reason */
function slip(tag){let m='Look and listen. Stay away from cars that might move, and hold a grown-up\u2019s hand.';
 if(tag==='empty')m='No lights, no engine, nobody inside: this one is parked. But stay away from all cars on a driveway.';
 if(tag==='lights')m='White lights at the back mean the car may go backwards. Step away and stay with a grown-up.';
 if(tag==='see')m='A driver cannot see a small child behind a car. If you can see the car, the driver still may not see you.';
 if(tag==='camera')m='Even with a camera, a driver may not see you in time. Stay away from cars that might move.';
 if(tag==='wave')m='Wave bye-bye from a safe place, like the doorstep with a grown-up. Never behind the car or on the driveway.';
 if(tag==='path')m='The car backs out across the footpath. Wave from the doorstep or the garden instead.';
 if(tag==='ball')m='Leave it! Never go under or behind a car. Ask a grown-up to get it.';
 if(tag==='play')m='Driveways and car parks are for cars, not for play. Play in the garden or the park.';
 if(tag==='run'||tag==='hand')m='Stay with your grown-up. Hold hands in a car park, all the way to the shop.';
 if(tag==='between')m='Cars back out of spaces. Walk along the side path, holding hands, not between the cars.';
 return m}
function ask(){qi++;const Q=K.QS[qi%K.QS.length],opts=order(Q.a,Q.o,qi);
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const pick=chal.querySelector('.fl-pick');opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},pick,v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 fb.innerHTML=(ok?`\u2713 Yes: ${a}`:'\u2717 '+slip(t))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(ok?'Yes.':slip(t))}
FK.shell(c,{steps,ratio:.7,tall:1.5,draw,onStep:X=>{chal.hidden=X.step!==5;row.hidden=X.step===5;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Driveway lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();A.gest({down,move,up});pads()}}).start()})})();
