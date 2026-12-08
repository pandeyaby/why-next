/* Flagship – Sulfur dioxide, nitrogen oxides and particulates from fuels (Science, ages 14-16; AQA GCSE Chemistry
   4.9.3.1-4.9.3.2, US EPA acid rain, EU Fuel Quality Directive). Five scenes and a challenge: sort exhaust products by
   where their atoms came from (fuel C and H, a sulfur impurity, or N2 and O2 from the air); drag a flame temperature
   slider and watch a log-scale rate bar for thermal NO climb; burn 1000 kg of coal, old diesel or ultra-low-sulfur
   diesel and see the SO2 mass come out at twice the sulfur mass, then remove the sulfur; drag a rain cloud over clean
   air, a coal power station and diesel trucks to read rain pH, eat away a limestone statue and dim the sun; and match
   each problem to its fix. Not flagburn (complete and incomplete combustion) or flagacid. Data: fuelpol_art.js. */
(()=>{const F=FPKIT,{GASES,SOURCES,TMIN,TMAX,rateTicks,PLACES,FUELS,AIRS,JOBS,FIXES,ASKS,INTRO,ALT,DONE,INK,CHALK,YES,NO,LINE,BLUE,FACE}=F;
/* feedback that names each slip */
function why(tag){let m='Follow the atoms: every atom in the exhaust came from the fuel or from the air.';
 if(tag==='fuelC')m='That one is made only of carbon, hydrogen and oxygen: its C or H came from the fuel itself.';
 if(tag==='hydro')m='A hydrocarbon has only C and H. Sulfur dioxide comes from sulfur impurities in the fuel.';
 if(tag==='fuelN')m='Petrol and diesel contain almost no nitrogen. NOₓ forms when N₂ and O₂ from the air react in the hot engine.';
 if(tag==='linear')m='Nitrogen oxide formation does not rise steadily: it climbs steeply with temperature, so hot engines and furnaces make most of it.';
 if(tag==='mass')m='Each sulfur atom (32) gains two oxygen atoms (2 × 16 = 32), so the SO₂ has twice the mass of the sulfur.';
 if(tag==='neutral')m='Even clean rain is not pH 7: dissolved CO₂ makes it about pH 5.6.';
 if(tag==='co2acid')m='CO₂ only makes rain slightly acidic (about pH 5.6). Acid rain, about pH 4.2–4.4, comes from SO₂ and nitrogen oxides.';
 if(tag==='ozone')m='The ozone hole is caused by CFCs, not by fuel pollutants. Particulates cause global dimming and lung damage.';
 if(tag==='warming')m='Particulates block and reflect sunlight (global dimming) and harm lungs; acid rain comes from SO₂ and NOₓ.';
 if(tag==='cat')m='A catalytic converter turns NO into N₂ and CO into CO₂; it is fitted to petrol car exhausts.';
 if(tag==='catco2')m='A catalytic converter makes CO₂ from CO and unburnt fuel; it does not remove CO₂.';
 if(tag==='scrub')m='At a power station, SO₂ is scrubbed out of the waste gas with limestone (calcium carbonate).';
 if(tag==='desulf')m='Refineries remove sulfur from road fuels before they are sold, so burning them makes little SO₂.';
 if(tag==='dpf')m='A diesel particulate filter traps soot in the exhaust.';
 return m}
VIS.reg('flagfuelpol',c=>{
let A,bar,quiz,qk=-1,run=0,drag=null,spots=[];const S={};
const MODE=['trace','heat','sulfur','rain','fix','quiz'];
const night=()=>A.col.dark,within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report an action: speak it, label the canvas, refresh the buttons and the picture, then test the goal */
function report(msg,slip){S.msg=msg;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.test()}
/* scenes 1 and 5: card i into box b */
const DECK=()=>A.step===0?GASES:JOBS,BOX=()=>A.step===0?SOURCES:FIXES,nextCard=()=>DECK().findIndex((_,i)=>S.put[i]==null);
function place(i,b){if(i==null||i<0||S.put[i]!=null)return;const [t,want,tag]=DECK()[i];S.sel=null;
 if(b!==want){S.bad=i;return report(`${t}: ${why(tag)}`,true)}S.put[i]=b;S.bad=null;report(`${t}: ${BOX()[b]}.`,false)}
/* scene 2: set the flame temperature */
function heat(T){T=Math.max(TMIN,Math.min(TMAX,Math.round(T/50)*50));S.T=T;if(T<=1100)S.lo=1;if(T>=2000)S.hi=1;
 const n=Math.round(rateTicks(T)-rateTicks(1000));report(`${T} °C: NO forms ${n>0?'about 10^'+n+' times faster':n<0?'more slowly':'at the same rate'} than at 1000 °C.`,false)}
/* scene 3: burn 1000 kg of fuel f, or strip its sulfur */
function burn(f){S.fuel=f;S.strip=0;if(f===0)S.coal=1;const s=FUELS[f][1]*10;report(`1000 kg of ${FUELS[f][0].toLowerCase()}: ${kg(s)} of sulfur makes ${kg(2*s)} of SO₂.`,false)}
function strip(){if(S.fuel==null)return report('Burn a fuel first, then remove its sulfur.',true);S.strip=1;S.clean=1;
 report(S.fuel===0?'A power station scrubs SO₂ out of the waste gas with limestone: about 90% is removed, so 40 kg becomes about 4 kg.':'The refinery takes the sulfur out of the diesel first, down to 10 ppm: only 20 g of SO₂ per 1000 kg.',false)}
const so2Out=()=>{const s=FUELS[S.fuel][1]*10;return !S.strip?2*s:S.fuel===0?2*s*.1:.02};
const kg=v=>v>=1?`${+v.toFixed(1)} kg`:`${Math.round(v*1000)} g`;
/* scene 4: the cloud is over place k */
function rainOn(k){S.over=k;S.seen[k]=1;const a=AIRS[k];S.cx=(k+.5)/3;
 report(`${a.n}: rain pH ${a.ph}.${a.acid?' Acid rain: the limestone fizzes away and the lake turns acidic.':a.soot?' Soot blocks sunlight (global dimming) and gets into lungs.':' Slightly acidic, from dissolved CO₂: normal rain.'}`,false)}
/* ---------- drawing ---------- */
function tile(r,how){const g=A.ctx,N=night();g.fillStyle={bad:N?'#450a0a':'#fee2e2',ok:N?'#14532d':'#dcfce7',sel:N?'#172554':'#dbeafe'}[how]||(N?'#1e293b':'#ffffff');
 F.rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle={bad:NO,ok:YES,sel:BLUE}[how]||LINE;g.lineWidth=how?3:1.4;g.stroke()}
function say(t,r,px,col,max){const g=A.ctx,f=`700 ${px}${FACE}`,ls=F.wrap(g,t,r.w-10,f).slice(0,max||3);g.font=f;g.fillStyle=col||(night()?CHALK:INK);g.textAlign='center';g.textBaseline='top';
 const y0=r.y+(r.h-ls.length*(px+3))/2+1;ls.forEach((s,k)=>g.fillText(s,r.x+r.w/2,y0+k*(px+3)))}
function header(t,won){const g=A.ctx,N=night(),fs=A.narrow?16:19,f=`800 ${fs}${FACE}`,ls=F.wrap(g,t,A.W-36,f),h=ls.length*fs*1.3+14;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');F.rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?CHALK:INK;g.textAlign='left';g.textBaseline='top';ls.forEach((s,k)=>g.fillText(s,18,15+k*fs*1.3));let y=h+12;
 if(S.msg&&!won){const f2=`600 ${fs-2}${FACE}`,m=F.wrap(g,S.msg,A.W-28,f2).slice(0,3);g.font=f2;g.fillStyle=S.slip?(N?'#fca5a5':NO):(N?'#86efac':YES);m.forEach((s,k)=>g.fillText(s,14,y+k*(fs+1)));y+=m.length*(fs+1)+6}
 return y}
/* row of chips; returns the rects */
function chips(labels,y,h,act,on){const n=labels.length,gap=6,w=(A.W-16-gap*(n-1))/n;return labels.map((t,j)=>{const r={x:8+j*(w+gap),y,w,h};tile(r,on===j?'sel':'');say(t,r,A.narrow?12:15,night()?'#93c5fd':BLUE,3);spots.push({...r,tap:()=>act(j)});return r})}
function sortView(y){const g=A.ctx,D=DECK(),B=BOX(),bh=A.narrow?92:86,bt=A.H-bh-6,n=B.length,bw=(A.W-16-6*(n-1))/n;
 B.forEach((lab,b)=>{const r={x:8+b*(bw+6),y:bt,w:bw,h:bh};tile(r,drag&&drag.kind==='card'&&within(drag,r)?'sel':'');say(lab,{...r,h:44},A.narrow?12:15,null,3);
  D.forEach(([t],i)=>{if(S.put[i]!==b)return;const k=D.filter((_,j)=>S.put[j]===b&&j<i).length;if(A.step===0)say(t,{x:r.x,y:r.y+40+k*15,w:r.w,h:15},A.narrow?11:13,night()?'#86efac':YES,1);else F.blob(g,r.x+16+k*20,r.y+bh-16,7,YES)});spots.push({...r,bin:b,tap:()=>place(S.sel!=null?S.sel:nextCard(),b)})});
 const cols=A.narrow?2:3,gap=8,cw=(A.W-16-gap*(cols-1))/cols,rows=Math.ceil(D.length/cols),ch=Math.min(A.step===0?58:70,(bt-y-12)/rows-gap);
 D.forEach(([t],i)=>{if(S.put[i]!=null)return;const home={x:8+(i%cols)*(cw+gap),y:y+Math.floor(i/cols)*(ch+gap),w:cw,h:ch},r=drag&&drag.i===i?{...home,x:drag.x-cw/2,y:drag.y-ch/2}:home;
  tile(r,S.bad===i?'bad':S.sel===i?'sel':'');say(t,r,A.step===0?(A.narrow?18:20):(A.narrow?13:15),null,3);if(!drag)spots.push({...home,kind:'card',i})})}
function heatView(y){const g=A.ctx,N=night(),ch=A.narrow?50:40,cr=chips(PLACES.map(([n,t])=>`${n} ~${t} °C`),A.H-ch-6,ch,j=>heat(PLACES[j][1]),PLACES.findIndex(p=>p[1]===S.T));
 const sy=cr[0].y-34,x0=30,x1=A.W-30,u=(S.T-TMIN)/(TMAX-TMIN),kx=x0+(x1-x0)*u;F.stroke(g,LINE,6,[[x0,sy],[x1,sy]]);F.stroke(g,'#ef4444',6,[[x0,sy],[kx,sy]]);
 F.blob(g,kx,sy,13,N?'#f1f5f9':'#ffffff');g.strokeStyle='#ef4444';g.lineWidth=3;g.beginPath();g.arc(kx,sy,13,0,7);g.stroke();S.knob={x:kx-22,y:sy-22,w:44,h:44};
 say(`${S.T} °C`,{x:kx-40,y:sy-40,w:80,h:20},A.narrow?14:16);const top=y,fh=Math.min(sy-60-top,A.W*.3);F.flame(g,A.W*.2,sy-56,fh,u);
 const bx=A.W*.38,bw=A.W*.56,by=top+52,bh=26,t=rateTicks(S.T);say('How fast NO forms (each mark = 10 times faster)',{x:bx,y:by-46,w:bw,h:40},A.narrow?12:14,null,2);
 g.fillStyle=N?'#334155':'#e2e8f0';F.rr(g,bx,by,bw,bh,6);g.fill();g.fillStyle='#ef4444';F.rr(g,bx,by,Math.max(4,bw*t/10),bh,6);g.fill();
 for(let k=1;k<10;k++)F.stroke(g,N?'#94a3b8':'#475569',1.5,[[bx+bw*k/10,by],[bx+bw*k/10,by+bh]]);
 say('N₂ + O₂ → 2NO',{x:bx,y:by+bh+6,w:bw,h:22},A.narrow?14:17);say(S.T>=2000?'Engine and furnace heat: lots of NO':S.T<=1100?'Cool flame: very little NO':'Climbing steeply',{x:bx,y:by+bh+30,w:bw,h:22},A.narrow?13:15,S.T>=2000?(N?'#fca5a5':NO):null)}
function sulfurView(y){const g=A.ctx,N=night(),ch=A.narrow?50:44,cr=chips(FUELS.map(([n,p])=>`${n} (${p}% S)`),y,ch,burn,S.fuel),y2=cr[0].y+ch+10;
 const fr={x:8,y:A.H-56,w:A.W-16,h:50};tile(fr,S.strip?'ok':'');say(S.fuel===0?'Remove the sulfur (scrub the waste gas)':'Remove the sulfur',fr,A.narrow?15:17,night()?'#93c5fd':BLUE);spots.push({...fr,tap:strip});
 if(S.fuel==null){say('Tap a fuel to burn 1000 kg of it.',{x:8,y:y2+20,w:A.W-16,h:30},A.narrow?15:17);return}
 const s=S.strip&&S.fuel?.01:FUELS[S.fuel][1]*10,top=y2+30,bot=fr.y-40,hh=bot-top,max=40,colw=Math.min(90,A.W*.2);
 [[`Sulfur in fuel: ${kg(s)}`,s,'#ca8a04'],[`SO₂ out: ${kg(so2Out())}`,so2Out(),'#7c3aed']].forEach(([lab,v,col],k)=>{const x=A.W*(k?.62:.22)-colw/2,h=Math.max(2,hh*Math.min(1,v/max));g.fillStyle=col;F.rr(g,x,bot-h,colw,h,6);g.fill();say(lab,{x:x-30,y:bot+4,w:colw+60,h:22},A.narrow?14:16)});
 say('S + O₂ → SO₂   (32 g → 64 g)',{x:8,y:top-28,w:A.W-16,h:22},A.narrow?14:17)}
function rainView(y){const g=A.ctx,N=night(),a=AIRS[S.over==null?0:S.over],gy=A.H-30,pw=A.W/3,s=Math.min(pw*.4,(gy-y)*.22);
 g.fillStyle=N?'#1e3a5f':'#e0f2fe';g.fillRect(0,y,A.W,gy-y);g.fillStyle=N?'#14532d':'#bbf7d0';g.fillRect(0,gy,A.W,A.H-gy);
 F.sun(g,A.W-30,y+30,14,S.over===2?1:0);[0,1,2].forEach(k=>{const x=pw*(k+.5);if(k===1)F.stack(g,x,gy,s*1.6,'#57534e');if(k===2)F.truck(g,x+s*.4,gy,s*.9,'#1c1917');if(k===0){F.cloud(g,x,gy-s*.6,s*.5,N?'#cbd5e1':'#ffffff');}
  say(AIRS[k].n,{x:pw*k+2,y:gy+2,w:pw-4,h:28},A.narrow?10:12,null,2);spots.push({x:pw*k,y:gy-s*2,w:pw,h:s*2+28,tap:()=>rainOn(k)})});
 const cx=(drag&&drag.kind==='cloud'?drag.x/A.W:S.cx)*A.W,cy=y+s*.9;F.cloud(g,cx,cy,s*.9,N?'#64748b':'#94a3b8');S.cloudR={x:cx-s,y:cy-s*.6,w:s*2,h:s*1.2};
 if(S.over!=null&&!drag){g.strokeStyle=a.acid?'#a855f7':'#3b82f6';g.lineWidth=2;for(let k=0;k<7;k++){const rx=cx-s*.6+k*s*.2;F.stroke(g,g.strokeStyle,2,[[rx,cy+s*.5],[rx-4,cy+s*.9]])}}
 const mx=A.W*.1,my=cy+s*2.6;g.fillStyle=N?'#475569':'#a8a29e';g.fillRect(mx-s*.5,my,s,s*.25);F.statue(g,mx,my,s*.7,S.over===1?.8:0,N);say('Limestone',{x:mx-s,y:my+s*.28,w:s*2,h:16},A.narrow?11:13);say(`Rain pH ${S.over==null?'?':a.ph}`,{x:A.W*.3,y:cy+s*1.2,w:A.W*.4,h:24},A.narrow?16:19,S.over===1?(N?'#d8b4fe':'#7e22ce'):null);
 if(S.over===1||S.over===2)say('Breathing problems',{x:A.W*.55,y:cy+s*1.9,w:A.W*.42,h:22},A.narrow?13:15,N?'#fca5a5':NO)}
const GOAL={trace:()=>A.step===0&&nextCard()<0,heat:()=>!!(S.lo&&S.hi),sulfur:()=>!!(S.coal&&S.clean),rain:()=>S.seen.every(Boolean),fix:()=>A.step===4&&nextCard()<0};
const ASK={trace:()=>'Where did the atoms come from?',heat:()=>'How does temperature change NO formation?',sulfur:()=>'How much SO₂ does the sulfur make?',rain:()=>'What does each kind of pollution do?',fix:()=>'Which fix for which problem?'};
function paint(){const g=A.ctx,m=MODE[A.step];spots=[];g.fillStyle=night()?'#0f172a':'#f8fafc';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=header('Challenge: pollutants from fuels',1);F.stack(g,A.W*.3,A.H-10,Math.min(A.H-y-30,A.W*.4),'#57534e');F.cloud(g,A.W*.7,y+50,40,'#a855f7');return}
 const won=GOAL[m](),y=header(won?DONE[A.step]:ASK[m](),won);({trace:sortView,fix:sortView,heat:heatView,sulfur:sulfurView,rain:rainView})[m](y);A.fx.draw(g)}
/* ---------- pointer: drag cards, the slider knob or the cloud; tap chips and boxes ---------- */
function down(p){if(MODE[A.step]==='heat'&&within(p,S.knob)){drag={kind:'knob',x:p.x,y:p.y};return true}
 if(MODE[A.step]==='rain'&&within(p,S.cloudR)){drag={kind:'cloud',x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
 const z=[...spots].reverse().find(r=>within(p,r));if(!z)return false;if(z.kind){drag={kind:z.kind,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;if(drag.kind==='knob'){const T=TMIN+(TMAX-TMIN)*(p.x-30)/(A.W-60);S.T=Math.max(TMIN,Math.min(TMAX,Math.round(T/50)*50))}A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.kind==='knob')return heat(S.T);
 if(d.kind==='cloud')return rainOn(Math.max(0,Math.min(2,Math.floor(p.x/(A.W/3)))));
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12){S.sel=d.i;return report(`${DECK()[d.i][0]}: now tap a box.`,false)}const z=spots.find(r=>r.bin!=null&&within(p,r));if(z)place(d.i,z.bin);else A.redraw()}
/* ---------- buttons that do everything the canvas does ---------- */
function controls(){if(!bar)return;bar.innerHTML='';const m=MODE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='trace'||m==='fix'){const i=S.sel!=null?S.sel:nextCard();if(i>=0)BOX().forEach((b,n)=>add(`${DECK()[i][0]} → ${b}`,()=>place(i,n)))}
 if(m==='heat'){add('Cooler (−200 °C)',()=>heat(S.T-200));add('Hotter (+200 °C)',()=>heat(S.T+200));PLACES.forEach(([n,t])=>add(`${n} (${t} °C)`,()=>heat(t)))}
 if(m==='sulfur'){FUELS.forEach(([n],f)=>add(`Burn 1000 kg of ${n.toLowerCase()}`,()=>burn(f)));add('Remove the sulfur',strip)}
 if(m==='rain')AIRS.forEach((a,k)=>add(`Rain cloud over: ${a.n}`,()=>rainOn(k)))}
/* ---------- challenge ---------- */
function pose(){qk++;const Q=ASKS[qk%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qk+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>check(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function check(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Right: ${a}.`:why(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=pose;c.say(line)}
/* ---------- steps ---------- */
function wipe(){run++;drag=null;for(const k in S)delete S[k];Object.assign(S,{put:{},sel:null,bad:null,T:1000,lo:0,hi:0,fuel:null,strip:0,coal:0,clean:0,over:null,seen:[0,0,0],cx:.5,msg:null,slip:false,test:()=>{}})}
function enter(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const m=MODE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&GOAL[m]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Follow the atoms',p:INTRO[0],predict:{q:'Petrol is a hydrocarbon with almost no nitrogen in it. Where does the N in NO come from?',opts:['Nitrogen impurities in the petrol','Nitrogen in the air'],ans:1},task:'Put all six products in a box',
 show:()=>demo(0,[()=>place(3,0),()=>place(0,0),()=>place(1,0),()=>place(2,1),()=>place(3,2),()=>place(4,2),()=>place(5,0)],400),go:()=>enter(0)},
{h:'Turn up the heat',p:INTRO[1],predict:{q:'The flame goes from 1000 °C to 2000 °C. What happens to how fast NO forms?',opts:['It about doubles','It rises hundreds of thousands of times','No change: the fuel has no nitrogen'],ans:1},task:'Try a cool flame and an engine-hot one',
 show:()=>demo(1,[()=>heat(1000),()=>heat(1500),()=>heat(2200)],600),go:()=>enter(1)},
{h:'Sulfur in, SO₂ out',p:INTRO[2],predict:{q:'1000 kg of coal with 2% sulfur (20 kg) is burned. What mass of SO₂ forms?',opts:['20 kg, the same as the sulfur','40 kg, the oxygen adds mass','10 kg'],ans:1},task:'Burn the coal, then remove its sulfur',
 show:()=>demo(2,[()=>burn(0),()=>strip()],800),go:()=>enter(2)},
{h:'What the rain brings',p:INTRO[3],predict:{q:'Rain falls through clean air that has only its normal CO₂. What is its pH?',opts:['7, pure water','About 5.6, slightly acidic','About 4, acid rain'],ans:1},task:'Send the cloud over all three places',
 show:()=>demo(3,[()=>rainOn(0),()=>rainOn(1),()=>rainOn(2)],700),go:()=>enter(3)},
{h:'Fix each one',p:INTRO[4],task:'Match all five problems to a fix',
 show:()=>demo(4,[()=>place(0,1),()=>place(0,0),()=>place(1,0),()=>place(2,1),()=>place(3,1),()=>place(4,2)],450),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{wipe();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.45,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;bar.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Pollutant lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();A.gest({down,move,up});controls()}}).start()})})();
