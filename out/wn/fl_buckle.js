/* Flagship – buckling up in the car (Personal & Social, Responsible Decision-Making, ages 3-4; GOV.UK child car seat
   law, The Highway Code rules 100, 102 and 239, RoSPA child car seats, NHTSA). Drag the child into the car seat in the
   back (the front seat, a grown-up's lap and the driver's seat are refused with the reason); pull a child in a puffy
   coat forward and watch the squashed coat leave a gap under the strap, then take the coat off, test again and put
   the coat on top; drag both strap ends into the buckle until they click; tap the twisted strap, the strap off the
   shoulder and the open buckle to tell the grown-up; stay buckled through a dropped teddy, a red light and a loose
   strap; and drag the child out on the pavement side, not the road side. Data and drawings: buckle_art.js. */
(()=>{const B=BK;
VIS.reg('flagbuckle',c=>{let A,ctl,quiz,qn=-1,gen=0,drag=null;const Z={};c.fig.classList.add('young');
const STAGES=['seat','coat','click','check','ride','out','quiz'],stage=()=>STAGES[A.step];
const dk=()=>A.col.dark,txt=()=>dk()?'#f8fafc':B.INK,fz=n=>Math.round(A.narrow?n:n*1.12);
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const turn=(good,bad,k)=>{const all=[[good,'ok'],...bad],n=(k+2)%all.length;return all.slice(n).concat(all.slice(0,n))};
let ZONES=[],KID=null,PADS=[];
/* the banner at the top says the job, or the reply to the last move */
function banner(t,mood){const g=A.ctx;g.font=`800 ${fz(16)}${B.FONT}`;const rows=B.wrap(g,t,A.W-36),lh=fz(16)*1.28;let h=rows.length*lh+16;
 const bg=mood==='ok'?(dk()?'#14532d':'#dcfce7'):mood==='no'?(dk()?'#7f1d1d':'#fee2e2'):(dk()?'#1e293b':'#ffffff');g.fillStyle=bg;B.rr(g,8,8,A.W-16,h,14);g.fill();
 g.strokeStyle=mood==='ok'?B.OK:mood==='no'?B.NO:B.RIM;g.lineWidth=mood?2.5:1.2;g.stroke();g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((r,i)=>g.fillText(r,18,16+i*lh));
 let y=h+14;if(Z.msg){g.font=`700 ${fz(14)}${B.FONT}`;g.fillStyle=Z.bad?(dk()?'#fca5a5':B.NO):(dk()?'#86efac':B.OK);B.wrap(g,Z.msg,A.W-36).slice(0,A.narrow?3:2).forEach((r,i)=>g.fillText(r,18,y+i*fz(14)*1.3));y+=(A.narrow?3:2)*fz(14)*1.3}return y+4}
function card(r,label,e,mark){const g=A.ctx;g.fillStyle=mark==='no'?'#fee2e2':mark==='ok'?'#dcfce7':'#ffffff';B.rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle=mark==='no'?B.NO:mark==='ok'?B.OK:B.RIM;g.lineWidth=mark?4:2;g.stroke();
 if(e)B.emo(g,e,r.x+r.w/2,r.y+r.h*.34,Math.min(r.w,r.h)*.34);let n=fz(15),rows;do{g.font=`800 ${n}${B.FONT}`;rows=B.wrap(g,label,r.w-14);n--}while(rows.length*n*1.25>(e?r.h*.44:r.h-10)&&n>10);
 g.fillStyle=B.INK;g.textAlign='center';g.textBaseline='middle';const cy=e?r.y+r.h*.75:r.y+r.h/2;rows.forEach((s,i)=>g.fillText(s,r.x+r.w/2,cy+(i-(rows.length-1)/2)*n*1.25))}
function grid(n,top,cols){const gap=10,w=(A.W-16-gap*(cols-1))/cols,rows=Math.ceil(n/cols),h=Math.max(52,Math.min(90,(A.H-top-10)/rows-gap));return Array.from({length:n},(_,i)=>({i,x:8+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
/* ---- 1: where do you sit? ---- */
function sit(k){const S=Z.seat;if(S.done)return;if(k!=='ok'){S.miss=k;A.sound.miss();return say(slip(k),true)}S.done=true;S.miss=null;A.sound.pop();say('Click! In your car seat, in the back.',false)}
function drawSeat(){const S=Z.seat,g=A.ctx,y0=banner(S.done?B.DONE[0]:'Drag the child to the safe place to sit.',S.done?'ok':Z.bad?'no':''),side=A.H-y0-10,cw=Math.min(A.W*.62,side*.72),car={x:8,y:y0,w:cw,h:side};
 B.carTop(g,car,dk());ZONES=B.SEATS.map(s=>({k:s.k,x:car.x+car.w*s.x,y:car.y+car.h*s.y,w:car.w*s.w,h:car.h*s.h}));
 ZONES.forEach((z,i)=>{const s=B.SEATS[i];B.seatBox(g,z,s.k==='ok'?'#fde68a':S.miss===s.k?'#fecaca':'#cbd5e1',dk());if(s.e)B.emo(g,s.e,z.x+z.w/2,z.y+z.h*.42,z.h*.42);
  g.font=`800 ${fz(12)}${B.FONT}`;g.fillStyle=B.INK;g.textAlign='center';g.textBaseline='bottom';B.wrap(g,s.t,z.w-6).forEach((r,j,a)=>g.fillText(r,z.x+z.w/2,z.y+z.h-4-(a.length-1-j)*fz(12)*1.15))});
 const tray={x:car.x+car.w+12,y:y0+side*.3,w:A.W-car.w-28,h:Math.min(side*.4,A.W-car.w-28)};KID=S.done?null:tray;
 if(S.done){const z=ZONES[0];B.emo(g,'\u{1F9D2}',z.x+z.w/2,z.y+z.h*.42,z.h*.5)}else{const at=drag&&drag.kid?{...tray,x:drag.x-tray.w/2,y:drag.y-tray.h/2}:tray;card(at,'Me','\u{1F9D2}','')}}
/* ---- 2: the coat test ---- */
function pull(){const C=Z.coat;C.pulls++;if(C.coat){C.squash=1;C.sawGap=true;A.sound.miss();say('The puffy coat squashed flat. Look at the red gap: the strap is loose now.',true)}else{C.noGap=true;A.sound.pop();say('No gap. The straps hold you snug.',false)}}
function coatOff(){const C=Z.coat;if(!C.coat)return;if(!C.sawGap)return say('First pull the child forward to test the straps with the coat on.',false);C.coat=false;C.squash=0;A.sound.tick();say('Coat off. The grown-up pulls the straps snug again. Now test again.',false)}
function coatTop(){const C=Z.coat;if(C.coat)return say(slip('coat'),true);if(!C.noGap)return say('Test the straps first: pull the child forward.',false);C.top=true;A.sound.pop();say('Coat on top, backwards, like a blanket. Warm and safe!',false)}
function drawCoat(){const C=Z.coat,g=A.ctx,fin=C.top,y0=banner(fin?B.DONE[1]:C.coat?'Pull the child forward to test the straps.':C.noGap?'Now put the coat on top.':'Coat off. Pull the child forward again.',fin?'ok':Z.bad?'no':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 g.fillStyle=dk()?'#1e293b':'#e0f2fe';B.rr(g,r.x,r.y,r.w,r.h,14);g.fill();const s=Math.min(r.h*.86,r.w*.9),x=r.x+r.w*.5,base=r.y+r.h*.94;
 const gap=B.sideSeat(g,x,base,s,{coat:C.coat,squash:C.squash,push:C.push,snug:C.coat?s/10*1.4:0},dk());
 if(C.top){g.fillStyle='rgba(249,115,22,.9)';B.rr(g,x-s*.27,base-s*.7,s*.32,s*.46,s*.06);g.fill();g.font=`800 ${fz(14)}${B.FONT}`;g.fillStyle=txt();g.textAlign='left';g.textBaseline='middle';g.fillText('coat on top',x+s*.08,base-s*.5)}
 if(gap>.25){g.font=`800 ${fz(15)}${B.FONT}`;g.fillStyle=dk()?'#fca5a5':B.NO;g.textAlign='left';g.textBaseline='middle';g.fillText('gap!',x+s*.18,base-s*.5)}
 KID={x:x-s*.3,y:base-s*.95,w:s*.5,h:s*.9}}
/* ---- 3: click the buckle ---- */
function clip(side){const K=Z.clk;if(K[side])return;K[side]=true;A.sound.pop();say(K.a&&K.b?'Click, click! Both straps are in.':'Click! One more.',false)}
function drawClick(){const K=Z.clk,g=A.ctx,fin=K.a&&K.b,y0=banner(fin?B.DONE[2]:'Drag each strap end into the red buckle.',fin?'ok':Z.bad?'no':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 g.fillStyle=dk()?'#1e293b':'#e0f2fe';B.rr(g,r.x,r.y,r.w,r.h,14);g.fill();const s=Math.min(r.h*.96,r.w*.8),box={x:r.x+(r.w-s)/2,y:r.y+Math.max(r.h*.02,(r.h-s)/2),w:s,h:s};
 const o={a:K.a,b:K.b};if(drag&&drag.side)o[drag.side==='a'?'la':'ra']=[drag.x,drag.y];const P=B.frontSeat(g,box,o,dk());PADS=[];
 if(!K.a)PADS.push({i:'a',x:P.L[0]-28,y:P.L[1]-28,w:56,h:56});if(!K.b)PADS.push({i:'b',x:P.R[0]-28,y:P.R[1]-28,w:56,h:56});KID={...P.bk,x:P.bk.x-20,y:P.bk.y-20,w:P.bk.w+40,h:P.bk.h+40};
 PADS.forEach(q=>{g.strokeStyle=dk()?'#fde047':'#b45309';g.lineWidth=2.5;g.setLineDash([5,4]);g.beginPath();g.arc(q.x+28,q.y+28,24,0,7);g.stroke();g.setLineDash([])})}
/* ---- 4: spot what is wrong ---- */
function spot(k){const H=Z.chk;if(H.got.includes(k))return;H.got.push(k);A.sound.pop();const f=B.FAULTS.find(x=>x.k===k);say(H.got.length>=3?'You told the grown-up all 3. Fixed!':`${f.t}: you told the grown-up. ${H.got.length} of 3.`,false)}
function drawCheck(){const H=Z.chk,g=A.ctx,fin=H.got.length>=3,y0=banner(fin?B.DONE[3]:`Tap 3 things that are wrong: ${H.got.length} of 3.`,fin?'ok':Z.bad?'no':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 g.fillStyle=dk()?'#1e293b':'#e0f2fe';B.rr(g,r.x,r.y,r.w,r.h,14);g.fill();const s=Math.min(r.h*.96,r.w*.8),box={x:r.x+(r.w-s)/2,y:r.y+Math.max(r.h*.02,(r.h-s)/2),w:s,h:s};
 B.frontSeat(g,box,{a:true,b:H.got.includes('click'),twist:!H.got.includes('twist'),shoulder:!H.got.includes('shoulder'),ra:[box.x+box.w*.72,box.y+box.h*.86]},dk());
 PADS=B.FAULTS.map(f=>({i:f.k,x:box.x+box.w*f.x-30,y:box.y+box.h*f.y-30,w:60,h:60})).concat(B.FINE.map(f=>({i:'fine',x:box.x+box.w*f.x-30,y:box.y+box.h*f.y-26,w:60,h:52})));
 H.got.forEach(k=>{const q=PADS.find(p=>p.i===k);g.strokeStyle=B.OK;g.lineWidth=4;g.beginPath();g.arc(q.x+30,q.y+30,26,0,7);g.stroke()})}
/* ---- 5: on the drive ---- */
function choose(j){const R=Z.ride;if(R.k>=3||R.busy)return;const E=B.RIDE[R.k],[,tag]=turn(E.ok,E.o,R.k)[j];if(tag!=='ok'){R.miss=j;A.sound.miss();return say(slip(tag),true)}
 R.miss=-1;R.busy=true;A.sound.pop();say('Yes: '+E.ok,false);const g0=gen;setTimeout(()=>{if(g0!==gen)return;R.busy=false;R.k++;say(R.k>=3?'Home safe, still buckled.':'On we go...',false)},700)}
function drawRide(){const R=Z.ride,g=A.ctx,fin=R.k>=3,E=B.RIDE[Math.min(R.k,2)],y0=banner(fin?B.DONE[4]:`${E.cue} (${R.k+1} of 3)`,fin?'ok':Z.bad?'no':''),sc={x:8,y:y0,w:A.W-16,h:(A.H-y0)*.4};
 g.fillStyle=dk()?'#334155':'#cbd5e1';B.rr(g,sc.x,sc.y,sc.w,sc.h,14);g.fill();g.fillStyle=dk()?'#f8fafc':'#ffffff';for(let k=0;k<6;k++)g.fillRect(sc.x+sc.w*(k/6)+10,sc.y+sc.h*.8,sc.w/14,5);
 B.emo(g,'\u{1F697}',sc.x+sc.w*.32,sc.y+sc.h*.5,sc.h*.62);B.emo(g,fin?'\u{1F3E0}':E.e,sc.x+sc.w*.72,sc.y+sc.h*.45,sc.h*.5);
 if(fin){PADS=[];return}const opts=turn(E.ok,E.o,R.k);PADS=grid(3,sc.y+sc.h+10,A.narrow?1:3);PADS.forEach((b,i)=>card(b,opts[i][0],null,R.miss===i?'no':''))}
/* ---- 6: getting out ---- */
function hop(side){const O=Z.out;if(O.done)return;if(side!=='pave'){O.miss=true;A.sound.miss();return say(slip('road'),true)}O.done=true;O.miss=false;A.sound.pop();say('Out on the pavement, holding your grown-up\u2019s hand.',false)}
function drawOut(){const O=Z.out,g=A.ctx,y0=banner(O.done?B.DONE[5]:'Drag the child out on the safe side.',O.done?'ok':Z.bad?'no':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 const pw=r.w*.28;g.fillStyle=dk()?'#64748b':'#d6d3d1';B.rr(g,r.x,r.y,pw,r.h,12);g.fill();g.fillStyle=dk()?'#1f2937':'#475569';g.fillRect(r.x+pw,r.y,r.w-pw,r.h);
 g.fillStyle='#facc15';for(let k=0;k<5;k++)g.fillRect(r.x+pw+(r.w-pw)*.72,r.y+k*r.h/5+8,6,r.h/10);B.emo(g,'\u{1F699}',r.x+pw+(r.w-pw)*.86,r.y+r.h*.3,Math.min(r.h*.2,60));
 g.font=`800 ${fz(14)}${B.FONT}`;g.textAlign='center';g.textBaseline='top';g.fillStyle=B.INK;g.fillText('Pavement',r.x+pw/2,r.y+8);g.fillStyle='#f8fafc';g.fillText('Road',r.x+pw+(r.w-pw)*.86,r.y+r.h*.55);
 const car={x:r.x+pw+6,y:r.y+r.h*.08,w:(r.w-pw)*.5,h:r.h*.84};B.carTop(g,car,dk());B.emo(g,'\u{1F9D1}',r.x+pw/2,r.y+r.h*.55,Math.min(pw*.6,r.h*.22));
 ZONES=[{k:'pave',x:r.x,y:r.y+r.h*.2,w:pw+car.w*.14,h:r.h*.7},{k:'road',x:car.x+car.w*.9,y:r.y+r.h*.2,w:r.w-pw-car.w*.9,h:r.h*.7}];
 const home={x:car.x+car.w*.12,y:car.y+car.h*.52,w:car.w*.44,h:Math.min(car.h*.3,car.w*.5)};if(O.done){B.emo(g,'\u{1F9D2}',r.x+pw*.5,r.y+r.h*.8,Math.min(pw*.5,r.h*.16));KID=null;return}
 const at=drag&&drag.kid?{...home,x:drag.x-home.w/2,y:drag.y-home.h/2}:home;card(at,'Me','\u{1F9D2}',O.miss?'no':'');KID=home}
/* ---- wiring ---- */
const DRAW={seat:drawSeat,coat:drawCoat,click:drawClick,check:drawCheck,ride:drawRide,out:drawOut};
function draw(){const g=A.ctx;g.fillStyle=dk()?'#0f172a':'#f0f9ff';g.fillRect(0,0,A.W,A.H);if(stage()==='quiz'){const y0=banner('Challenge: safe in the car','ok');B.frontSeat(g,{x:A.W/2-(A.H-y0)*.45,y:y0,w:(A.H-y0)*.9,h:(A.H-y0)*.9},{a:1,b:1},dk());return}DRAW[stage()]();A.fx.draw(g)}
function down(p){const m=stage();
 if(m==='seat'||m==='out'){if(KID&&hit(p,KID)){drag={kid:1,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(m==='seat'){const z=ZONES.find(q=>hit(p,q));if(z)sit(z.k)}return false}
 if(m==='coat'){if(hit(p,KID)){drag={pull:1,x0:p.x};return true}return false}
 if(m==='click'){const q=PADS.find(q=>hit(p,q));if(q){drag={side:q.i,x:p.x,y:p.y};A.redraw();return true}return false}
 if(m==='check'){const q=PADS.find(q=>hit(p,q)&&!Z.chk.got.includes(q.i));if(q){if(q.i==='fine'){A.sound.miss();say('That part looks fine. Look at the straps and the buckle.',true)}else spot(q.i)}return false}
 if(m==='ride'){const q=PADS.find(q=>hit(p,q));if(q)choose(q.i)}return false}
function move(p){if(!drag)return;if(drag.pull){const C=Z.coat,u=Math.min(A.H,A.W)/12;C.push=Math.max(0,Math.min(p.x-drag.x0,C.coat?u*1.1:u*.12));if(C.coat&&C.push>u*.3)C.squash=Math.min(1,C.push/(u*1.1));A.redraw();return}drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const m=stage();
 if(d.pull){Z.coat.push=0;if(p.x-d.x0>8||Z.coat.squash>0)pull();else A.redraw();return}
 if(d.side){if(hit(p,KID))clip(d.side);else{A.sound.miss();say('Push the strap end right into the red buckle until it clicks.',false)}return}
 if(m==='seat'){const z=ZONES.find(q=>hit(p,q));if(z)sit(z.k);else A.redraw();return}
 if(m==='out'){const z=ZONES.find(q=>hit(p,q));if(z)hop(z.k);else A.redraw()}}
function reset(){gen++;drag=null;for(const k in Z)delete Z[k];Object.assign(Z,{seat:{done:false,miss:null},coat:{coat:true,squash:0,push:0,pulls:0,sawGap:false,noGap:false,top:false},clk:{a:false,b:false},chk:{got:[]},ride:{k:0,miss:-1,busy:false},out:{done:false,miss:false},msg:null,bad:false,check:()=>{}})}
function say(t,bad){Z.msg=t;Z.bad=!!bad;c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();pads();Z.check()}
function begin(i,met){reset();c.say(B.DESC[i]);A.cv.setAttribute('aria-label',B.DESC[i]);Z.check=()=>{if(A.step===i&&met()&&(!steps[i].predict||A.pred[i]!=null)&&!A.isDone)A.done(B.DONE[i]+A.reveal(i))};pads();A.redraw()}
function auto(i,acts,ms){steps[i].go();const g0=gen;acts.reduce((t,f)=>{t+=ms;setTimeout(()=>{if(g0===gen)f()},t);return t},0)}
function pads(){if(!ctl)return;ctl.innerHTML='';const m=stage(),b=(t,f,l)=>{c.el('button',{type:'button',class:'lbtn','aria-label':l||t},ctl,t).onclick=f};
 if(m==='seat'&&!Z.seat.done)B.SEATS.forEach(s=>b(s.t,()=>sit(s.k),'Put the child in: '+s.t));
 if(m==='coat'){b('Pull test',pull,'Pull the child forward to test the straps');b('Take the coat off',coatOff);b('Put the coat on top',coatTop,'Put the coat on top, backwards')}
 if(m==='click'){if(!Z.clk.a)b('Click left strap',()=>clip('a'));if(!Z.clk.b)b('Click right strap',()=>clip('b'))}
 if(m==='check'&&Z.chk.got.length<3){B.FAULTS.forEach(f=>{if(!Z.chk.got.includes(f.k))b(f.t,()=>spot(f.k),'Tell the grown-up: '+f.t)});b('All fine',()=>{A.sound.miss();say(slip('loose'),true)},'Everything looks fine')}
 if(m==='ride'&&Z.ride.k<3){const E=B.RIDE[Z.ride.k];turn(E.ok,E.o,Z.ride.k).forEach(([t],j)=>b(t,()=>choose(j)))}
 if(m==='out'&&!Z.out.done){b('Out on the pavement side',()=>hop('pave'));b('Out on the road side',()=>hop('road'))}}
const steps=[
{h:'My car seat',p:B.TXT[0],predict:{q:'It is a short trip to the shop. Do you need your car seat?',opts:['No, it is only short','Yes, every trip'],ans:1},task:'Drag the child to the safe place',
 show:()=>auto(0,[()=>sit('ok')],700),go:()=>begin(0,()=>Z.seat.done)},
{h:'Coat off',p:B.TXT[1],predict:{q:'Is a big puffy coat OK under the straps?',opts:['Yes, it keeps me warm','No, it squashes and leaves a gap'],ans:1},task:'Test with the coat, take it off, test again, then put it on top',
 show:()=>auto(1,[pull,coatOff,pull,coatTop],800),go:()=>begin(1,()=>Z.coat.top)},
{h:'Click',p:B.TXT[2],task:'Drag both strap ends into the buckle',show:()=>auto(2,[()=>clip('a'),()=>clip('b')],700),go:()=>begin(2,()=>Z.clk.a&&Z.clk.b)},
{h:'Check',p:B.TXT[3],task:'Find 3 things to tell the grown-up',show:()=>auto(3,B.FAULTS.map(f=>()=>spot(f.k)),600),go:()=>begin(3,()=>Z.chk.got.length>=3)},
{h:'Stay buckled',p:B.TXT[4],predict:{q:'The car stops at a red light. Can you undo your buckle?',opts:['Yes, the car stopped','No, wait until we park'],ans:1},task:'Choose what to do 3 times',
 show:()=>auto(4,B.RIDE.map((E,k)=>()=>choose(turn(E.ok,E.o,k).findIndex(x=>x[1]==='ok'))),950),go:()=>begin(4,()=>Z.ride.k>=3)},
{h:'Getting out',p:B.TXT[5],task:'Drag the child out on the safe side',show:()=>auto(5,[()=>hop('pave')],700),go:()=>begin(5,()=>Z.out.done)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
steps.forEach(s=>{if(s.task)s.onPredict=()=>Z.check()});
/* every wrong answer gets the reason */
function slip(tag){let m='Car seat in the back, coat off, click, stay buckled, out on the pavement side.';
 if(tag==='short')m='Every trip, even a short one. Crashes can happen on short trips too.';
 if(tag==='lap')m="A lap is not safe. In a crash, a grown-up's arms cannot hold you. Use your own car seat.";
 if(tag==='front')m='Children ride in the back, in their own car seat.';
 if(tag==='drive')m='The driver needs room to drive. You ride in the back, in your car seat.';
 if(tag==='coat')m='A puffy coat squashes and leaves the straps loose. Coat off, straps on, coat on top.';
 if(tag==='loose')m='Look again: straps must be flat, not twisted, on your shoulders and clicked. Tell your grown-up.';
 if(tag==='redlight')m='A red light is a short stop. Stay buckled until the car is parked and a grown-up says.';
 if(tag==='reach')m='Stay in your straps while the car moves. Your grown-up helps when the car is parked.';
 if(tag==='quiet')m='Tell your grown-up straight away, so they can stop safely and fix it.';
 if(tag==='road')m='Cars go past on the road side. Get out on the pavement side, with your grown-up.';
 return m}
function ask(){qn++;const Q=B.QS[qn%B.QS.length],opts=turn(Q.a,Q.o,qn);
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},row,v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 fb.innerHTML=(ok?`\u2713 Yes: ${a}`:'\u2717 '+slip(t))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(ok?'Yes.':slip(t))}
FK.shell(c,{steps,ratio:.66,tall:1.4,draw,onStep:X=>{quiz.hidden=X.step!==6;ctl.hidden=X.step===6;pads()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Car seat lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();A.gest({down,move,up});pads()}}).start()})})();
