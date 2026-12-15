/* Flagship – Rounding to one decimal place (Mathematics, Fractions & decimals, ages 9-10). Scenes: put a two-place
   decimal on a line between two tenths and pick the nearer; move a cut line through place value columns so the next
   digit decides; round a 9 up and carry; round to the nearest whole number without rounding twice; sort lengths into
   4.6, 4.7 and 4.8 m. Every canvas action has a button twin and is read out. Data and sources: tenthrnd_art.js. */
(()=>{const {TONE,FONT,NEAR,CUTS,NINES,WHOLE,SORT,HEAD,SAY,DONE,QS,WHY}=RDPKIT;
VIS.reg('flagtenthrnd',c=>{
let A,pad,chal,qi=-1,gen=0,drag=null,zones=[];const S={};
const tone=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx,on=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const SETS=[NEAR,CUTS,NINES,WHOLE,SORT],cur=()=>SETS[A.step]&&SETS[A.step][S.i];
/* numbers are whole hundredths: 347 is 3.47 */
const f2=v=>`${Math.floor(v/100)}.${String(v%100).padStart(2,'0')}`,f1=t=>`${Math.floor(t/10)}.${t%10}`;
const to1=v=>Math.floor(v/10)+(v%10>=5?1:0),to0=v=>Math.floor(v/100)+(v%100>=50?1:0);
const val=r=>Array.isArray(r)?r[0]:r;
function complete(){return A.step<5&&S.i>=SETS[A.step].length}
/* report: canvas note, live region, canvas label, new buttons, then check the task */
function note(t,slip){S.msg=t;S.bad=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---- scenes 0 and 3: the marker on a line ---- */
const unit=()=>A.step===3?100:10;
function place(){const v=val(cur());if(!cur()||S.ready)return;S.u=v;S.ready=true;note(`The marker is on ${f2(v)}. Which ${A.step===3?'whole number':'tenth'} is it nearer to?`)}
function settle(){const v=val(cur());if(!cur()||S.ready)return;if(Math.abs(S.u-v)<=(A.step===3?4:0))return place();A.redraw()}
function pickEnd(k){const v=cur();if((A.step!==0&&A.step!==3)||v==null)return;if(!S.ready)return note(`First drag the marker to ${f2(v)}, or tap Put the marker on ${f2(v)}.`,true);
 const u=unit(),lo=Math.floor(v/u)*u,d=v-lo,up=d>=u/2,ans=up?1:0,end=x=>u===10?f1(x/10):String(x/100);
 const res=u===10?f1(to1(v)):String(to0(v));
 if(k===ans){S.i++;fresh();return note(`Yes! ${f2(v)} rounds to ${res}.`)}
 if(u===100&&!up)return note(`${f2(v)} is less than ${f2(lo+50)}, so it is nearer ${end(lo)}. Rounding to ${f1(to1(v))} first and then to ${end(lo+u)} is rounding twice.`,true);
 if(u===100)return note(`${f2(v)} is past halfway (${f2(lo+50)}), so it rounds up to ${end(lo+u)}.`,true);
 if(d===5)return note(`${f2(v)} is exactly halfway. The rule: halfway rounds up, to ${end(lo+u)}.`,true);
 note(up?`${f2(v)} is ${d} hundredths past ${end(lo)} but only ${10-d} from ${end(lo+u)}. Dropping the ${d} is not rounding.`:`${f2(v)} is only ${d} hundredths past ${end(lo)}, so round down to ${end(lo)}.`,true)}
/* ---- scene 1: the cut and the decider digit ---- */
function setCut(k){if(A.step!==1)return;S.cut=k;note(k===2?'The cut is after the hundredths: nothing to round yet.':`The cut is after the ${k?'tenths':'ones'}. The decider is the ${k?'hundredths':'tenths'} digit.`)}
function act(up){const r=cur();if(A.step!==1||!r)return;const [v,p]=r;
 if(S.cut!==p)return note(p?'To round to one decimal place, put the cut after the tenths: keep one digit after the point.':'To round to the nearest whole number, put the cut after the ones: keep no digits after the point.',true);
 const d=p?v%10:Math.floor(v/10)%10,res=p?f1(to1(v)):String(to0(v)),chop=p?f1(Math.floor(v/10)):String(Math.floor(v/100));
 if(up===(d>=5)){S.i++;S.cut=2;return note(`Yes! The decider is ${d}, so ${up?'round up':'keep'}: ${f2(v)} rounds to ${res}.`)}
 note(up?`The decider is ${d}. 0 to 4 means keep: ${f2(v)} rounds down to ${res}.`:`The decider is ${d}. 5 to 9 means round up: ${res}, not ${chop}.`,true)}
/* ---- scene 2: round a 9 up and carry ---- */
function bump(){if(A.step!==2||!cur()||S.up)return;S.up=true;S.glow=1;A.tween(S,{glow:0},1200,'out');note('Round up: 9 tenths and 1 more make 10 tenths, which is 1 whole. Carry it. Now pick how to write the answer.')}
const ways=v=>{const w=[f1(to1(v)),`${Math.floor(v/100)}.10`,String(to1(v)/10)],r=S.i%3;return[...w.slice(r),...w.slice(0,r)]};
function write9(k){const v=cur();if(A.step!==2||v==null)return;if(!S.up)return note('First round up: tap Round up, or drag the +1 onto the tenths.',true);
 const pick=ways(v)[k],ok=f1(to1(v));if(pick===ok){S.i++;fresh();return note(`Yes! ${f2(v)} rounds to ${ok}.`)}
 note(/\.10$/.test(pick)?`A place holds only 0 to 9. Ten tenths make one whole, so carry 1 into the ones: ${ok}.`:`${pick} is the right size, but to one decimal place write ${ok}: the 0 shows the tenths place.`,true)}
/* ---- scene 4: sort lengths ---- */
function bin(b){const v=cur();if(A.step!==4||v==null)return;const ok=to1(v)-46,h=v%10;
 if(b===ok){S.i++;return note(`${f2(v)} m rounds to ${f1(to1(v))} m.`)}
 note(h===5&&b<ok?`${f2(v)} is exactly halfway. Halfway rounds up, to ${f1(to1(v))} m.`:b<ok?`Chopping is not rounding: ${f2(v)} has ${h} hundredths, so round up to ${f1(to1(v))} m.`:`${f2(v)} has only ${h} hundredths: round down to ${f1(to1(v))} m.`,true)}
/* ---- drawing ---- */
function card(z,fill,edge,lw,rr){A.paint.rrect(z.x,z.y,z.w,z.h,rr||10);X().fillStyle=fill;X().fill();if(edge){X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}}
function txt(t,x,y,px,cl,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=cl||tone('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function split(t,w,px){const k=X(),L=[];k.font=`700 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=L.length;if(n&&k.measureText(L[n-1]+' '+s).width<=w)L[n-1]+=' '+s;else L.push(s)});return L}
function head(){const px=A.narrow?15:17,i=Math.min(A.step,4),won=complete(),t=A.step===5?'Challenge: round it':won?DONE[i]:HEAD[i],L=split(t,A.W-36,px),h=L.length*(px+6)+12;
 card({x:8,y:6,w:A.W-16,h},won?tone('goodbg'):tone('card'),won?tone('good'):tone('rim'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.msg&&!won&&A.step<5){split(S.msg,A.W-24,px-1).slice(0,4).forEach(r=>{txt(r,12,y+px/2,px-1,S.bad?tone('warn'):tone('good'),'left',600);y+=px+3});y+=2}return y}
/* the line scene: v in hundredths, one unit (10 or 100 hundredths) from lo to lo + u */
function lineScene(y,y1,v,u,quiet){const lo=Math.floor(v/u)*u,x0=46,x1=A.W-46,ly=y+(y1-y)*.45,X0=h=>x0+(h-lo)/u*(x1-x0),k=X(),lab=h=>u===10?f1(h/10):String(h/100);
 k.strokeStyle=tone('line');k.lineWidth=3;k.beginPath();k.moveTo(x0,ly);k.lineTo(x1,ly);k.stroke();
 for(let j=0;j<=10;j++){const h=lo+j*u/10,x=X0(h),mid=j===5;k.strokeStyle=mid?tone('half'):tone('line');k.lineWidth=mid?3:2;k.beginPath();k.moveTo(x,ly-(mid?22:12));k.lineTo(x,ly+(mid?22:12));k.stroke()}
 txt(`halfway ${f2(lo+u/2)}`,X0(lo+u/2),ly+38,13,tone('half'));
 [lo,lo+u].forEach((h,j)=>{const z={x:X0(h)-38,y:ly-92,w:76,h:46};card(z,tone('pickbg'),tone('pick'),2.5);txt(lab(h),X0(h),z.y+23,20,tone('ink'),'center',800);zones.push({kind:'end',k:j,...z})});
 if(quiet)return txt(`Where is ${f2(v)}?`,A.W/2,y1-10,16,tone('soft'));const bx=X0(Math.max(lo,Math.min(lo+u,S.u)));A.paint.ball(bx,ly,13,tone('bead'));txt(f2(S.u),bx,ly-28,15,tone('bead'),'center',800);
 zones.push({kind:'bead',x:bx-26,y:ly-26,w:52,h:52,lo,u,x0,x1});txt(`Find ${f2(v)}`,A.W/2,y1-10,16,tone('soft'))}
/* place value columns for v; cut = digits kept after the point (2, 1 or 0) */
function columns(v,y,cut,show,dropH){const D=String(Math.floor(v/100)).split('').concat(['.'],f2(v).slice(-2).split('')),names=D.map((d,j)=>d==='.'?'':j===D.length-1?'hundredths':j===D.length-2?'tenths':j===D.length-4?'ones':'tens');
 const cw=Math.min(66,(A.W-40)/(D.length+.4)),pw=cw*.4,tot=cw*(D.length-1)+pw;let x=(A.W-tot)/2;const gaps=[];
 D.forEach((d,j)=>{const w=d==='.'?pw:cw,dec=cut<2&&j===D.length-2+cut,z={x:x+3,y,w:w-6,h:cw*1.15};
  if(d==='.')txt('.',x+w/2,y+cw*.75,cw*.8,tone('ink'),'center',800);else{card(z,dec?tone('decbg'):tone('card'),dec?tone('dec'):tone('rim'),dec?3.5:1.5);
   txt(dropH&&j===D.length-1?'':d,x+w/2,y+cw*.6,cw*.62,dec?tone('dec'):tone('ink'),'center',800);txt(names[j],x+w/2,y+cw*1.15+12,11,tone('soft'))}
  x+=w;if(j>=D.length-4&&d!=='.')gaps.push(x)});
 if(show){const gx=gaps[gaps.length-1-(2-cut)],k=X();k.fillStyle=tone('cut');k.fillRect(gx-3,y-16,6,cw*1.15+30);A.paint.ball(gx,y-18,11,tone('cut'));
  txt('cut',gx,y-38,13,tone('cut'),'center',800);zones.push({kind:'cut',x:gx-26,y:y-40,w:52,h:cw*1.15+70,gaps})}
 return{y:y+cw*1.15+26,cw}}
function chips(ws,kind){const gap=8,n=ws.length,h=A.narrow?54:58,w=(A.W-24-gap*(n-1))/n,y=A.H-h-10;ws.forEach((t,j)=>{const z={x:12+j*(w+gap),y,w,h};card(z,tone('pickbg'),tone('pick'),2.5);
 txt(t,z.x+w/2,y+h/2,A.narrow?16:18,tone('ink'),'center',800);zones.push({kind,k:j,...z})});return y}
function sortScene(y){const by=A.H-92;[460,470,480].forEach((b,j)=>{const w=(A.W-40)/3,z={x:12+j*(w+8),y:by,w,h:80};card(z,tone('card'),tone('pick'),3);txt(`${f1(b/10)} m`,z.x+w/2,by+40,A.narrow?18:20,tone('ink'),'center',800);zones.push({kind:'bin',k:j,...z})});
 const v=cur(),cw=Math.min(220,A.W-80),ch=70,at=drag&&drag.x!=null?{x:drag.x-cw/2,y:drag.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...at,w:cw,h:ch};
 card(z,tone('goodbg'),tone('rim'),2.5);txt(`${f2(v)} m`,z.x+cw/2,z.y+ch/2,24,tone('ink'),'center',800);zones.push({kind:'card',...z})}
function scene(y){const s=A.step,r=cur();if(complete()){txt('All done ✓',A.W/2,y+20,19,tone('good'),'center',800);return split(DONE[s],A.W-30,16).forEach((t,j)=>txt(t,A.W/2,y+54+j*24,16))}
 txt(`${S.i+1} of ${SETS[s].length}`,A.W-12,y+6,13,tone('soft'),'right');
 if(s===0||s===3)return lineScene(y+14,A.H-10,r,unit());if(s===4)return sortScene(y+10);
 if(s===1){const yb=chips(['Keep','Round up'],'act');txt(`Round ${f2(r[0])} to ${r[1]?'one decimal place':'the nearest whole number'}`,A.W/2,y+22,A.narrow?16:18,tone('ink'),'center',800);
  const m=columns(r[0],y+86,S.cut,true);txt('Drag the cut',A.W/2,Math.min(m.y+8,yb-14),13,tone('soft'));return}
 const yb=S.up?chips(ways(r),'way'):A.H-10;txt(`Round ${f2(r)} to one decimal place`,A.W/2,y+22,A.narrow?16:18,tone('ink'),'center',800);
 const m=columns(S.up?to1(r)*10:r,y+70,S.up?2:1,false,S.up);
 if(!S.up){const z={x:A.W/2-44,y:Math.min(m.y+10,yb-70),w:88,h:56};card(z,tone('decbg'),tone('dec'),3);txt('+1',z.x+44,z.y+28,24,tone('dec'),'center',800);zones.push({kind:'plus',...z})}
 else{txt(`carry 1: ${f2(r)} → ${f1(to1(r))}`,A.W/2,m.y+8,16,tone('good'),'center',800);if(S.glow>0){X().globalAlpha=S.glow;card({x:20,y:y+60,w:A.W-40,h:m.y-y-60},'rgba(0,0,0,0)',tone('dec'),4);X().globalAlpha=1}}}
function quiz(y){const Q=QS[qi%QS.length]||QS[0],m=columns(Q.n,y+40,2,false);lineScene(m.y,A.H-10,Q.n,10,true)}
function draw(){zones=[];X().fillStyle=tone('bg');X().fillRect(0,0,A.W,A.H);const y=head();A.step===5?quiz(y):scene(y);A.fx.draw(X())}
/* ---- pointer ---- */
function down(p){if(A.step>4||complete())return false;const z=zones.slice().reverse().find(q=>on(p,q));if(!z)return false;drag={z,x0:p.x,y0:p.y,x:null,y:null};return true}
function move(p){if(!drag)return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<8)return;drag.x=p.x;drag.y=p.y;const z=drag.z;
 if(z.kind==='bead'&&!S.ready)S.u=Math.round(z.lo+Math.max(0,Math.min(1,(p.x-z.x0)/(z.x1-z.x0)))*z.u);
 if(z.kind==='cut'){let b=0;z.gaps.forEach((g,j)=>{if(Math.abs(g-p.x)<Math.abs(z.gaps[b]-p.x))b=j});S.cutAt=b}A.redraw()}
function up(){const g=drag;drag=null;if(!g)return;const z=g.z,tap=g.x==null;
 if(z.kind==='bead')return tap?A.redraw():settle();if(z.kind==='end')return tap&&pickEnd(z.k);
 if(z.kind==='cut'){if(tap||S.cutAt==null)return A.redraw();const n=z.gaps.length,k=2-(n-1-S.cutAt);S.cutAt=null;return setCut(Math.max(0,k))}
 if(z.kind==='act')return tap&&act(z.k===1);if(z.kind==='plus')return bump();if(z.kind==='way')return tap&&write9(z.k);if(z.kind==='bin')return tap&&bin(z.k);
 if(z.kind==='card'){if(tap)return A.redraw();const b=zones.find(q=>q.kind==='bin'&&on({x:g.x,y:g.y},q));if(b)return bin(b.k);A.redraw();return note('Drop the card in a box.',true)}A.redraw()}
/* ---- buttons for everything the canvas does ---- */
function buttons(){if(!pad)return;pad.innerHTML='';const s=A.step,r=cur();if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(r!=null&&(s===0||s===3)){if(!S.ready)add(`Put the marker on ${f2(r)}`,place);const u=unit(),lo=Math.floor(r/u)*u;[lo,lo+u].forEach((h,k)=>add(u===10?f1(h/10):String(h/100),()=>pickEnd(k)))}
 if(r&&s===1){add('Cut after the tenths',()=>setCut(1));add('Cut after the ones',()=>setCut(0));add('Keep',()=>act(false));add('Round up',()=>act(true))}
 if(r!=null&&s===2){if(!S.up)add('Round up',bump);else ways(r).forEach((t,k)=>add(`Write ${t}`,()=>write9(k)))}
 if(r!=null&&s===4)[460,470,480].forEach((b,k)=>add(`${f1(b/10)} m`,()=>bin(k)));add('Start again',()=>STEPS[s].go(A))}
/* ---- challenge ---- */
function why(tag){let m=WHY[tag]||'Find the digit just after the place you round to: 0 to 4 keep, 5 to 9 round up.';
 if(tag==='chop')m='Chopping off a digit is not rounding. The digit after the cut is 5 or more, so round up.';
 if(tag==='twice')m='Round the original number once. 2.45 has 4 tenths, so it is nearer 2. Going 2.45 → 2.5 → 3 is rounding twice.';
 if(tag==='ten')m='A place can only hold 0 to 9. Ten tenths make one whole, so carry 1 and write a 0 in the tenths.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label',`Challenge: the number ${f2(Q.n)} in place value columns. ${Q.q}`);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---- steps ---- */
function fresh(){const r=cur();S.ready=false;S.up=false;S.glow=0;S.u=r==null?0:Math.floor(val(r)/unit())*unit()}
function reset(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{i:0,msg:null,bad:false,cut:2,cutAt:null,test:()=>{}})}
function open(i){reset();fresh();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: each move in turn */
function demo(i){STEPS[i].go();const g=gen,moves=[];
 if(i===0||i===3)SETS[i].forEach(v=>{const u=i?100:10;moves.push(place,()=>pickEnd(v%u>=u/2?1:0))});
 if(i===1)CUTS.forEach(([v,p])=>moves.push(()=>setCut(p),()=>act((p?v%10:Math.floor(v/10)%10)>=5)));
 if(i===2)NINES.forEach(v=>moves.push(bump,()=>write9(ways(v).indexOf(f1(to1(v))))));
 if(i===4)SORT.forEach(v=>moves.push(()=>bin(to1(v)-46)));
 moves.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*300))}
const STEPS=[
{h:'Nearer which tenth?',p:'3.47 sits between 3.4 and 3.5. Put it on the line and look.',
 predict:{q:'Round 3.47 to one decimal place. Is it 3.4 or 3.5?',opts:['3.4: just drop the 7','3.5: 3.47 is nearer 3.5'],ans:1},
 task:'Round all 3',show:()=>demo(0),go:()=>open(0)},
{h:'The decider digit',p:'Cut after the place you round to. The next digit decides.',
 predict:{q:'Round 3.47 to the nearest whole number. Which digit decides?',opts:['The 7 hundredths','The 4 tenths'],ans:1},
 task:'Round all 4',show:()=>demo(1),go:()=>open(1)},
{h:'Rounding a 9 up',p:'What happens when the tenths digit is 9 and you round up?',
 predict:{q:'Round 12.95 to one decimal place.',opts:['12.10','13.0'],ans:1},
 task:'Round all 3',show:()=>demo(2),go:()=>open(2)},
{h:'Never round twice',p:'To the nearest whole number, round the number you were given, once.',
 predict:{q:'Round 2.48 to the nearest whole number.',opts:['3: 2.48 rounds to 2.5, then to 3','2: 2.48 is less than 2.5'],ans:1},
 task:'Round all 3',show:()=>demo(3),go:()=>open(3)},
{h:'Round real lengths',p:'Round each length to one decimal place.',
 task:'Sort all 8 lengths',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.4,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
