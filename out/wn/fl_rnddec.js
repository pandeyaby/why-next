/* Flagship – Rounding decimals to the nearest whole number (Mathematics, Fractions & decimals, ages 8-9).
   Five scenes and a challenge on a number line zoomed in to the ten tenths between two whole numbers:
   place a one-place decimal by dragging a bead to its tenth; tap the whole number it is nearer to while the hops show
   the distance each way (6.8 is 2 tenths from 7 but 8 tenths from 6, so chopping off the .8 is wrong); meet exactly
   halfway (6.5 rounds up by convention, 6.4 down); cross a ten (9.6 rounds to 10, not 9.10) and fall to zero (0.4 rounds
   to 0); then drop real measures onto the whole number they round to. Sources: DfE National Curriculum 2013, Year 4
   Fractions (including decimals); CCSS 5.NBT.A.4. */
(()=>{const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',GOLD='#b45309',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* a decimal is kept as whole w and tenths t, so 6.8 is {w:6,t:8}; nothing is ever stored as a float */
const D=(w,t)=>({w,t}),say=d=>d.t?`${d.w}.${d.t}`:`${d.w}.0`,rounded=d=>d.w+(d.t>=5?1:0);
const PLACE=[D(3,4),D(6,8),D(12,5)];
const NEAR=[D(6,8),D(2,3),D(4,9),D(8,2)];
const HALF=[D(6,5),D(3,4),D(3,5),D(7,6)];
const EDGE=[D(9,6),D(0,4),D(19,5),D(5,0)];
/* scene 5: [label, value, unit] dropped onto whole numbers 0..5 */
const MEAS=[['2.7 kg',D(2,7)],['1.2 m',D(1,2)],['4.5 litres',D(4,5)],['0.3 km',D(0,3)],['3.9 cm',D(3,9)]];
const INTRO=['Each small step on this line is one tenth. Drag the bead to the number, or use the buttons.',
 'Which whole number is the bead nearer to? Count the tenth hops each way, then tap that whole number.',
 'Halfway is 5 tenths from both ends. Round these, and watch what happens at exactly 5 tenths.',
 'Some numbers round up past 9 to a new ten, and some round down to zero. Round these four.',
 'Real measures get rounded too. Drag each card to the whole number it rounds to.'];
const ALT=['A number line from one whole number to the next, split into ten tenths, with a bead you can move.',
 'A number line with a bead on it and hop arrows counting tenths to the whole number on each side.',
 'A number line with a bead at or near the halfway mark between two whole numbers.',
 'A number line with a bead near a whole number that ends in 9, or near zero.',
 'Measurement cards above a number line from 0 to 5, with a drop space at each whole number.'];
const DONE=['All three placed. A one-place decimal sits on a tenth between two wholes.',
 'Rounded by distance, not by chopping off the decimal.',
 'Exactly halfway rounds up. 4 tenths or fewer rounds down.',
 'Rounding can cross a ten (9.6 to 10) or land on zero (0.4 to 0).',
 'Every measure rounded to the nearest whole unit.'];
const ASKS=[{q:'Round 7.8 to the nearest whole number.',a:'8',o:[['7','chop'],['7.8','same'],['7.5','same']]},
 {q:'Round 4.5 to the nearest whole number.',a:'5',o:[['4','halfdown'],['4 or 5, you cannot tell','cannot'],['45','digits']]},
 {q:'Round 9.7 to the nearest whole number.',a:'10',o:[['9.10','nine10'],['9','chop'],['1','digits']]},
 {q:'Round 0.3 to the nearest whole number.',a:'0',o:[['1','upzero'],['3','digits'],['0.3','same']]},
 {q:'A pencil is 12.4 cm. To the nearest whole cm it is…',a:'12 cm',o:[['13 cm','upalways'],['12.4 cm','same'],['124 cm','digits']]}];
/* the reply to a wrong challenge answer, naming the slip */
function slip(tag){let m='Find the two wholes it sits between, then pick the nearer one.';
 if(tag==='chop')m='That chops off the tenths. 8 tenths is past halfway, so it is nearer the next whole number.';
 if(tag==='halfdown')m='Exactly 5 tenths is halfway, and the rule is to round up.';
 if(tag==='nine10')m='After 9 comes 10, not 9.10. 9.7 is 3 tenths from 10.';
 if(tag==='upzero')m='0.3 is only 3 tenths from 0, so it rounds down to 0. Zero is a whole number.';
 if(tag==='upalways')m='Rounding does not always go up. 4 tenths is under halfway, so round down.';
 if(tag==='same')m='Rounding to a whole number means the answer has no tenths left.';
 if(tag==='digits')m='Keep the value: the whole part stays in the ones place. Look at the number line.';
 if(tag==='cannot')m='There is a rule for exactly halfway: round up. So 4.5 rounds to 5.';
 return m}
VIS.reg('flagrnddec',c=>{
let A,pad,chal,cq=-1,run=0,drag=null,zones=[];const st={};
const KIND=['place','near','half','edge','measure','quiz'],LIST={near:NEAR,half:HALF,edge:EDGE};
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,fg=()=>night()?PALE:INK,yes=()=>night()?'#86efac':OK,no=()=>night()?'#fca5a5':BAD,pick=()=>night()?'#93c5fd':PICK,gold=()=>night()?'#fcd34d':GOLD;
function report(text,slipped){st.note=text;st.slipped=!!slipped;slipped?A.sound.miss():A.sound.pop();c.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();st.check()}
/* scene 0: the bead sits on tenth st.bead (0..10); placing checks it against the target */
function nudge(k){if(st.p>=PLACE.length)return;st.bead=Math.max(0,Math.min(10,st.bead+k));st.bad=null;const T=PLACE[st.p];
 const txt=`Bead at ${st.bead===10?T.w+1:T.w+'.'+st.bead}.`;c.say(txt);A.cv.setAttribute('aria-label',txt);controls();A.redraw()}
function place(){const T=PLACE[st.p];if(!T)return;if(st.bead!==T.t){st.bad=1;const at=st.bead===10?String(T.w+1):`${T.w}.${st.bead}`;
  return report(`That is ${at}. ${say(T)} is ${T.t} tenth${T.t===1?'':'s'} past ${T.w}, so count ${T.t} small steps from ${T.w}.`,true)}
 st.p++;st.bead=5;st.bad=null;report(`Yes, ${say(T)} is ${T.t} tenths past ${T.w}.`+(st.p<PLACE.length?' Next number.':''))}
/* scenes 1-3: tap the whole number (side 0 = below, 1 = above) the bead is nearer to */
function choose(side){const k=KIND[A.step],L=LIST[k],d=L&&L[st.i];if(!d)return;const want=d.t>=5?1:0,got=side?d.w+1:d.w;
 if(d.t===0&&side===0){st.i++;st.bad=null;return report(`Yes. ${say(d)} has no tenths, so it is already ${d.w}.`+(st.i<L.length?' Next one.':''))}
 if(side!==want){st.bad=side;st.peek=1;let m;
  if(d.t===5)m=`${say(d)} is exactly halfway, 5 tenths each way. The rule is to round up, to ${d.w+1}.`;
  else if(d.t===0)m=`${say(d)} has no tenths. It is the whole number ${d.w}.`;
  else if(want)m=`Chopping off the .${d.t} gives ${d.w}, but ${say(d)} is only ${10-d.t} tenths from ${d.w+1} and ${d.t} from ${d.w}.`;
  else m=`${say(d)} is ${d.t} tenths from ${d.w} but ${10-d.t} from ${d.w+1}. It is nearer ${d.w}, so round down.`;
  return report(m,true)}
 st.i++;st.bad=null;report(`Yes: ${say(d)} rounds to ${got}.`+(st.i<L.length?' Next one.':''))}
/* scene 4: drop measure card i on whole number n */
function drop(i,n){if(i==null||i<0||st.meas[i]!=null)return;st.pick=null;const [lab,d]=MEAS[i],r=rounded(d);
 if(n!==r){st.bad=i;return report(n===d.w&&d.t>=5?`${lab}: ${d.t} tenths is halfway or more, so it rounds up to ${r}.`:n===d.w+1?`${lab}: ${d.t} tenths is less than halfway, so it rounds down to ${r}.`:`${lab} sits between ${d.w} and ${d.w+1}. Pick one of those.`,true)}
 st.meas[i]=n;st.bad=null;report(`Yes: ${lab} is about ${r} ${lab.split(' ')[1]}.`)}
const firstOpen=()=>MEAS.findIndex((_,i)=>st.meas[i]==null);
/* ---------- drawing ---------- */
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,t,w,f){g.font=f;const out=[];let line='';for(const word of t.split(' ')){const s=line?line+' '+word:word;if(g.measureText(s).width>w&&line){out.push(line);line=word}else line=s}if(line)out.push(line);return out}
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function box(z,tone){const g=A.ctx,N=night();g.fillStyle=tone==='ok'?(N?'#14532d':'#dcfce7'):tone==='no'?(N?'#450a0a':'#fee2e2'):tone==='on'?(N?'#172554':'#dbeafe'):(N?'#1e293b':'#fff');
 rr(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=tone?3:1.5;g.strokeStyle=tone==='ok'?OK:tone==='no'?BAD:tone==='on'?PICK:RULE;g.stroke()}
function header(t,won){const g=A.ctx,N=night(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,ls=wrap(g,t,A.W-40,f),h=ls.length*px*1.3+16;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#fff');rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=fg();g.textAlign='left';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(st.note&&!won){const nf=`700 ${px-1}${FONT}`,ns=wrap(g,st.note,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=st.slipped?no():yes();ns.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ns.length*(px+3)+6}
 return y}
/* the zoomed line from w to w+1: x of tenth k */
const lx=k=>36+(A.W-72)*k/10;
function tenthsLine(w,y,showLabels){const g=A.ctx;g.strokeStyle=fg();g.lineWidth=3;g.beginPath();g.moveTo(lx(0),y);g.lineTo(lx(10),y);g.stroke();
 for(let k=0;k<=10;k++){const big=k===0||k===10,mid=k===5;g.lineWidth=big?3:mid?2.5:1.5;g.strokeStyle=big?fg():mid?gold():RULE;g.beginPath();g.moveTo(lx(k),y-(big?18:mid?14:9));g.lineTo(lx(k),y+(big?18:mid?14:9));g.stroke();
  if(showLabels&&!big)text(`${w}.${k}`,lx(k),y+30,A.narrow?(w>9?10:11):14,fg(),'center',600)}
 text(String(w),lx(0),y+(showLabels?58:36),A.narrow?24:30);text(String(w+1),lx(10),y+(showLabels?58:36),A.narrow?24:30)}
function bead(k,y,col){const g=A.ctx;g.beginPath();g.arc(lx(k),y,A.narrow?13:15,0,7);g.fillStyle=col;g.fill();g.lineWidth=3;g.strokeStyle=night()?'#0f172a':'#fff';g.stroke()}
function hops(d,y){const g=A.ctx;if(!d.t)return;[[0,d.t,d.t],[d.t,10,10-d.t]].forEach(([a,b,n],s)=>{const near=(s===0&&d.t<5)||(s===1&&d.t>=5);g.strokeStyle=near?yes():no();g.lineWidth=2.5;
  for(let k=a;k<b;k++){g.beginPath();g.moveTo(lx(k)+3,y-16);g.quadraticCurveTo((lx(k)+lx(k+1))/2,y-42,lx(k+1)-3,y-16);g.stroke()}
  text(`${n} tenth${n===1?'':'s'}`,(lx(a)+lx(b))/2,y-56,A.narrow?13:15,near?yes():no(),'center',800)})}
const PAINT={
 place(y){const T=PLACE[st.p];if(!T){text('All placed!',A.W/2,y+60,A.narrow?22:26,yes());return}const ly=y+Math.max(70,(A.H-y)*.42);
  text(`Put ${say(T)} on the line`,A.W/2,y+24,A.narrow?20:24,pick());tenthsLine(T.w,ly,true);
  const k=drag&&drag.bead!=null?drag.bead:st.bead;bead(k,ly,st.bad?no():pick());zones.push({x:lx(0)-20,y:ly-40,w:lx(10)-lx(0)+40,h:80,line:1})},
 near(y){choicePaint(y)},half(y){choicePaint(y)},edge(y){choicePaint(y)},
 measure(y){const g=A.ctx,cols=A.narrow?3:5,gap=8,cw=(A.W-20-gap*(cols-1))/cols,ch=A.narrow?44:52,ly=A.H-70;
  MEAS.forEach(([lab,d],i)=>{if(st.meas[i]!=null)return;const cx=10+(i%cols)*(cw+gap),cy=y+4+Math.floor(i/cols)*(ch+gap);let z={x:cx,y:cy,w:cw,h:ch};
   if(drag&&drag.card===i)z={...z,x:drag.x-cw/2,y:drag.y-ch/2};box(z,st.bad===i?'no':st.pick===i?'on':'');text(lab,z.x+z.w/2,z.y+z.h/2,A.narrow?15:17);if(!drag)zones.push({x:cx,y:cy,w:cw,h:ch,card:i})});
  const x0=30,x1=A.W-30,X=n=>x0+(x1-x0)*n/5;g.strokeStyle=fg();g.lineWidth=3;g.beginPath();g.moveTo(x0,ly);g.lineTo(x1,ly);g.stroke();
  for(let n=0;n<=5;n++){g.lineWidth=3;g.beginPath();g.moveTo(X(n),ly-12);g.lineTo(X(n),ly+12);g.stroke();text(String(n),X(n),ly+30,A.narrow?20:24);
   const on=MEAS.map((m,i)=>i).filter(i=>st.meas[i]===n);on.forEach((i,j)=>text(MEAS[i][0],X(n),ly-26-j*20,A.narrow?12:14,yes(),'center',800));
   const zw=Math.min(56,(x1-x0)/5-4);zones.push({x:X(n)-zw/2,y:ly-60,w:zw,h:110,spot:n})}}};
function choicePaint(y){const k=KIND[A.step],L=LIST[k],d=L[st.i];if(!d){text('All rounded!',A.W/2,y+60,A.narrow?22:26,yes());return}
 const ly=y+Math.max(110,(A.H-y)*.5);text(`Round ${say(d)}`,A.W/2,y+22,A.narrow?20:24,pick());tenthsLine(d.w,ly,false);
 if(st.peek||k!=='near'||st.i>0)hops(d,ly);bead(d.t,ly,gold());
 const bw=A.narrow?64:84,bh=A.narrow?56:64;[0,1].forEach(s=>{const x=s?lx(10)-bw/2:lx(0)-bw/2,z={x:Math.max(6,Math.min(A.W-bw-6,x)),y:ly+52,w:bw,h:bh};
  box(z,st.bad===s?'no':'');text(String(d.w+s),z.x+bw/2,z.y+bh/2,A.narrow?22:26);zones.push({...z,act:()=>choose(s)})})}
const FINISHED={place:()=>st.p>=PLACE.length,near:()=>st.i>=NEAR.length,half:()=>st.i>=HALF.length,edge:()=>st.i>=EDGE.length,measure:()=>MEAS.every((_,i)=>st.meas[i]!=null)};
function prompt(k){if(k==='place')return`Number ${Math.min(st.p+1,PLACE.length)} of ${PLACE.length}: where does it go?`;if(k==='measure')return'Drop each measure on the whole number it rounds to.';
 const L=LIST[k];return`${Math.min(st.i+1,L.length)} of ${L.length}: tap the whole number it rounds to.`}
function paint(){const g=A.ctx,k=KIND[A.step];zones=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: round to the nearest whole number',1);tenthsLine(7,y+(A.H-y)*.45,true);return}
 const won=FINISHED[k]();PAINT[k](header(won?DONE[A.step]:prompt(k),won));A.fx.draw(g)}
/* ---------- pointer: drag the bead or a card; tap a whole number ---------- */
const tenthAt=x=>Math.max(0,Math.min(10,Math.round((x-lx(0))/(lx(10)-lx(0))*10)));
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.line){drag={bead:tenthAt(p.x)};st.bead=drag.bead;A.redraw();return true}
 if(z.card!=null){drag={card:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
 if(z.spot!=null){drop(st.pick!=null?st.pick:firstOpen(),z.spot);return false}
 if(z.act)z.act();return false}
function move(p){if(!drag)return;if(drag.bead!=null){drag.bead=st.bead=tenthAt(p.x)}else{drag.x=p.x;drag.y=p.y}A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;if(d.bead!=null)return place();
 if(Math.hypot(d.x-d.x0,d.y-d.y0)<8){st.pick=d.card;st.bad=null;A.redraw();return}
 const z=zones.find(r=>inside(d,r)&&r.spot!=null);if(!z)return A.redraw();drop(d.card,z.spot)}
/* ---------- buttons that do everything the canvas does ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=KIND[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='place'&&st.p<PLACE.length){btn('◀ One tenth left',()=>nudge(-1));btn('One tenth right ▶',()=>nudge(1));btn('Put it here',place)}
 const L=LIST[k],d=L&&L[st.i];if(d){btn(`Round to ${d.w}`,()=>choose(0));btn(`Round to ${d.w+1}`,()=>choose(1));if(k==='near'&&!st.peek&&st.i===0)btn('Show the hops',()=>{st.peek=1;A.redraw();controls()})}
 if(k==='measure'){const i=firstOpen();if(i>=0){const dd=MEAS[i][1];[dd.w,dd.w+1].forEach(n=>btn(`${MEAS[i][0]}: about ${n}`,()=>drop(i,n)))}}}
/* ---------- challenge ---------- */
function ask(){cq++;const Q=ASKS[cq%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(cq+1)%4,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const m=right?`Yes: ${a}.`:slip(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function fresh(){run++;drag=null;for(const k in st)delete st[k];Object.assign(st,{p:0,bead:5,i:0,meas:{},pick:null,bad:null,peek:0,note:null,slipped:false,check:()=>{}})}
function enter(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 st.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Tenths between two wholes',p:INTRO[0],task:'Place all three numbers',show:()=>auto(0,[()=>nudge(-1),()=>place(),()=>nudge(3),()=>place(),()=>place()],420),go:()=>enter(0)},
{h:'Nearer which whole?',p:INTRO[1],predict:{q:'To round 6.8, can you just drop the .8 and write 6?',opts:['Yes, drop the decimal','No, 6.8 is nearer 7'],ans:1},task:'Round all four numbers',
 show:()=>auto(1,[()=>choose(0),()=>choose(1),()=>choose(0),()=>choose(1),()=>choose(0)],560),go:()=>enter(1)},
{h:'Exactly halfway',p:INTRO[2],predict:{q:'6.5 is exactly halfway between 6 and 7. What does it round to?',opts:['6','7','You cannot round it'],ans:1},task:'Round all four numbers',
 show:()=>auto(2,[()=>choose(0),()=>choose(1),()=>choose(0),()=>choose(1),()=>choose(1)],560),go:()=>enter(2)},
{h:'Past 9, and down to 0',p:INTRO[3],task:'Round all four numbers',show:()=>auto(3,[()=>choose(1),()=>choose(0),()=>choose(1),()=>choose(0)],600),go:()=>enter(3)},
{h:'Round real measures',p:INTRO[4],task:'Drop all five cards',show:()=>auto(4,[()=>drop(0,2),()=>drop(0,3),()=>drop(1,1),()=>drop(2,5),()=>drop(3,0),()=>drop(4,4)],520),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.15,draw:X=>{paint()},onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Rounding lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
