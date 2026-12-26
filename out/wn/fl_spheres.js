/* Flagship – Earth's four spheres (Science, ages 10-11, NGSS 5-ESS2-1).
   Five scenes: sort things into the geosphere, hydrosphere, atmosphere and biosphere; pick the two spheres that meet
   in an event; drag a mountain taller and watch wet sea air drop its rain on the sea side and leave a rain shadow; tap
   the ripple of a cleared hill in order (trees, soil, river, fish); and follow one water drop through all four
   spheres. Every canvas action also has a button. Data and sources: spheres_art.js. */
(()=>{const {PAL,FACE,SPH,THINGS,EVENTS,HILLS,CHAIN,TRIP,HEAD,TELL,WON,QS,slipFor}=ESKIT;
VIS.reg('flagspheres',c=>{
let A,pad,quizBox,qn=-1,run=0,held=null,spots=[];const S={};
const SCENE=['sort','pair','hill','chain','trip','chal'];
const col=k=>PAL[k][A.col.dark?1:0],g=()=>A.ctx,inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const CHAIN_SHOWN=[2,0,3,1];
/* one sentence goes to the banner, the live region and the canvas label, then the step task is re-checked */
function tell(text,slip){S.msg=text;S.slip=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.check()}
const sph=i=>SPH[i][0];
/* scene 1: sort a thing into its sphere */
function sortThing(b){if(S.si>=THINGS.length)return;const t=THINGS[S.si];let m;
 if(b===t[2]){S.si++;S.bad=null;return tell(`Yes! ${t[0]}: ${sph(b).toLowerCase()}, ${SPH[b][1]}.`)}
 S.bad=b;m=t[3]||`${t[0]} is ${SPH[t[2]][1]}, so it belongs in the ${sph(t[2]).toLowerCase()}, not the ${sph(b).toLowerCase()}.`;tell(m,true)}
/* scene 2: pick the two spheres that meet */
function pickPair(b){if(S.ei>=EVENTS.length)return;const e=EVENTS[S.ei];
 if(S.pick.includes(b)){S.pick=S.pick.filter(x=>x!==b);return tell(`${sph(b)} taken off. Pick two spheres.`)}
 S.pick.push(b);if(S.pick.length<2)return tell(`${sph(b)} picked. Pick one more sphere.`);
 const ok=S.pick.every(x=>e[1].includes(x));let m;
 if(ok){S.ei++;S.pick=[];S.bad=null;return tell(`Yes! ${e[2]}`)}
 const wrong=S.pick.find(x=>!e[1].includes(x));S.bad=wrong;S.pick=[];
 m=`"${e[0]}": the ${sph(wrong).toLowerCase()} (${SPH[wrong][1]}) is not one of the two. Look for what each thing is made of.`;tell(m,true)}
/* scene 3: the mountain and the rain shadow */
function setHill(h){h=Math.max(0,Math.min(HILLS.length-1,h));if(h===S.h)return;S.h=h;S.dry=false;S.bad=null;const H=HILLS[h];
 tell(`${H[0]}: rain on the sea side ${H[2]} of 5, on the far side ${H[3]} of 5.`)}
function tapSide(far){let m;const H=HILLS[S.h];
 if(S.h<HILLS.length-1){S.bad=far?1:0;m='Make the mountain very tall first, then find the dry side.';return tell(m,true)}
 if(!far){S.bad=0;m='The sea side is the wet side: the air rises, cools and drops its rain there.';return tell(m,true)}
 S.dry=true;S.bad=null;tell(`Yes! The far side gets ${H[3]} of 5: a rain shadow. The air lost its water on the way up.`)}
/* scene 4: the ripple of a cleared hill */
function tapChain(k){if(S.ci>=CHAIN.length||S.done4[k])return;let m;
 if(k===S.ci){S.done4[k]=1;S.ci++;S.bad=null;const s=CHAIN[k];
  return tell(`${S.ci}. ${s[0]}.`+(s[1]!==s[2]?` ${sph(s[1])} changes the ${sph(s[2]).toLowerCase()}.`:' The biosphere changes first.'))}
 S.bad=k;m=k>S.ci?`Not yet. Before "${CHAIN[k][0].toLowerCase()}", something else has to happen.`:'That one is done already.';tell(m,true)}
/* scene 5: the water drop's trip */
function moveDrop(b){if(S.ti>=TRIP.length-1)return;const nx=TRIP[S.ti+1];let m;
 if(b===nx[1]){S.ti++;S.bad=null;return tell(`${nx[0]}. ${nx[2]}`)}
 S.bad=b;m=b===TRIP[S.ti][1]?`The drop is in the ${sph(b).toLowerCase()} now. Where does it go next?`:`Next: ${nx[0].toLowerCase()}. Which sphere is that?`;tell(m,true)}
/* drawing helpers */
function box(r,fill,line,w,rad){const k=g();A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=w||2;k.stroke()}
function txt(t,x,y,px,colr,al,wt){const k=g();k.font=`${wt||700} ${px}${FACE}`;k.fillStyle=colr||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,width,px){const k=g();k.font=`700 ${px}${FACE}`;const out=[];for(const w of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+w).width<=width)out[n-1]+=' '+w;else out.push(w)}return out}
function banner(head,won){const px=A.narrow?16:18,lines=wrap(head,A.W-44,px),h=lines.length*(px+7)+16;
 box({x:10,y:8,w:A.W-20,h},won?col('goodbg'):col('tile'),won?col('good'):col('edge'),won?3:1.5,12);lines.forEach((l,i)=>txt(l,22,17+i*(px+7)+px/2,px,null,'left',800));
 let y=h+12;if(S.msg&&!won){const ls=wrap(S.msg,A.W-40,px-2).slice(0,3);ls.forEach((l,i)=>txt(l,20,y+i*(px+3)+px/2,px-2,S.slip?col('bad'):col('good'),'left',700));y+=ls.length*(px+3)+8}return y}
function cells(n,top,bottom,cols,maxH){const gap=10,rows=Math.ceil(n/cols),w=(A.W-24-gap*(cols-1))/cols,h=Math.min(maxH||150,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:12+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
/* four sphere tiles; on() says which are lit, tag names the spot key */
function sphereTiles(top,bottom,on,tag,note){const list=cells(4,top,bottom,2,A.narrow?96:104);list.forEach((r,b)=>{const lit=on(b),bad=S.bad===b,k=SPH[b][3];
 box(r,bad?col('badbg'):lit?col('goodbg'):col('tile'),bad?col('bad'):col(k),lit||bad?4:2.5);
 const cx=r.x+r.w/2,fs=A.narrow?16:18;txt(SPH[b][2],cx,r.y+r.h*(note?.25:.32),22);txt(sph(b),cx,r.y+r.h*(note?.55:.68),fs,bad?col('bad'):col(k),'center',800);
 if(note)txt(note(b),cx,r.y+r.h*.8,A.narrow?12:14,col('soft'),'center',600);spots.push({...r,[tag]:b})})}
function card(y,h,emoji,words){const w=Math.min(380,A.W*.86),r={x:A.W/2-w/2,y,w,h};if(held){r.x=held.x-w/2;r.y=held.y-h/2}
 box(r,col('tile'),col('aim'),3.5,16);txt(emoji,r.x+30,r.y+h/2,28);wrap(words,w-74,17).slice(0,2).forEach((l,i,a)=>txt(l,r.x+w/2+22,r.y+h/2+(i-(a.length-1)/2)*21,17));return r}
function hillScene(y){const k=g(),top=y+4,base=A.H-96,W=A.W,H=HILLS[S.h],seaW=W*.26,mx=W*.56,mw=W*.42,peak=base-(base-top-40)*H[1];
 k.fillStyle=col('air');k.fillRect(10,top,W-20,base-top);k.fillStyle=col('sea');k.fillRect(10,base-26,seaW,26);
 k.fillStyle=col('land');k.beginPath();k.moveTo(10+seaW,base);k.lineTo(mx-mw/2,base);k.lineTo(mx,peak);k.lineTo(mx+mw/2,base);k.lineTo(W-10,base);k.lineTo(W-10,base+4);k.lineTo(10+seaW,base+4);k.fill();
 k.strokeStyle=col('geo');k.lineWidth=2.5;k.beginPath();k.moveTo(mx-mw/2,base);k.lineTo(mx,peak);k.lineTo(mx+mw/2,base);k.stroke();
 txt('\u{1F4A8} wet sea air \u2192',14,top+16,A.narrow?13:15,col('atmo'),'left',800);txt('Sea',10+seaW/2,base-13,14,col('ink'));
 const slopeY=x=>Math.min(base,peak+(base-peak)*Math.abs(x-mx)/(mw/2)),cy=Math.max(top+40,Math.min(top+(base-top)*.4,(peak+base)/2-40));
 /* rain falls from a cloud only where the ground is well below it: the sea-side cloud sits in front of the slope */
 const rainAt=(x0,x1,n,far)=>{let a0=x0,a1=x1;while(a1-a0>40&&slopeY(far?a0:a1)<cy+40)far?a0+=4:a1-=4;const sx=(a0+a1)/2;
  if(!n)return txt('dry',sx,slopeY(sx)-22,15,col('soft'));k.fillStyle=col('cloud');for(let x=a0+8;x<=a1-8;x+=20){k.beginPath();k.arc(x,cy+((x/20|0)%2)*4,15,0,7);k.fill()}
  k.strokeStyle=col('rain');k.lineWidth=2;k.setLineDash([7,7]);for(let i=0;i<n*2;i++){const x=a0+(a1-a0)*((i+.5)/(n*2));k.beginPath();k.moveTo(x,cy+16);k.lineTo(x-3,slopeY(x)-3);k.stroke()}k.setLineDash([])};
 rainAt(10+seaW*.4,mx-12,H[2],0);rainAt(mx+12,W-20,H[3],1);
 const hd={x:mx-22,y:peak-22,w:44,h:44};k.fillStyle=col('aim');k.beginPath();k.arc(mx,peak,11,0,7);k.fill();spots.push({...hd,grab:1});
 txt(H[0],Math.min(mx+18,A.W-150),Math.max(top+14,peak-20),A.narrow?13:15,col('ink'),'left',800);
 const gauges=cells(2,base+10,A.H-10,2,80);[['Sea side',H[2],0],['Far side',H[3],1]].forEach(([n,v,far],i)=>{const r=gauges[i],bad=S.bad===far,dry=S.dry&&far;
  box(r,bad?col('badbg'):dry?col('goodbg'):col('tile'),bad?col('bad'):dry?col('good'):col('edge'),bad||dry?3.5:2);txt(`${n}: rain ${v} of 5`,r.x+r.w/2,r.y+20,A.narrow?14:16,bad?col('bad'):null);
  for(let j=0;j<5;j++){const bw=(r.w-40)/5;box({x:r.x+20+j*bw+2,y:r.y+r.h-30,w:bw-4,h:16},j<v?col('rain'):col('tile'),col('edge'),1,4)}spots.push({...r,side:far})})}
function chainScene(y){const list=cells(4,y+4,A.H-12,A.narrow?1:2,A.narrow?66:90);CHAIN_SHOWN.forEach((k,i)=>{const r=list[i],on=S.done4[k],bad=S.bad===k,s=CHAIN[k];
 box(r,bad?col('badbg'):on?col('goodbg'):col('tile'),bad?col('bad'):on?col('good'):col(SPH[s[2]][3]),on||bad?3.5:2.5);
 txt(on?String(k+1):SPH[s[2]][2],r.x+24,r.y+r.h/2,on?22:22,on?col('good'):null,'center',800);
 wrap(s[0],r.w-60,A.narrow?14:16).slice(0,3).forEach((l,j,a)=>txt(l,r.x+48,r.y+r.h/2+(j-(a.length-1)/2)*19,A.narrow?14:16,bad?col('bad'):null,'left',700));spots.push({...r,link:k})})}
function tripScene(y){const k=g(),top=y+4,h=A.narrow?110:130,W=A.W,places=[[W*.16,top+h*.78],[W*.5,top+h*.18],[W*.62,top+h*.8],[W*.86,top+h*.62]],cur=TRIP[S.ti][1];
 box({x:10,y:top,w:W-20,h},col('air'),col('edge'),1.5,12);k.fillStyle=col('sea');k.fillRect(12,top+h*.66,W*.3,h*.34-2);
 k.fillStyle=col('land');k.beginPath();k.moveTo(W*.34,top+h-2);k.lineTo(W*.6,top+h*.5);k.lineTo(W*.9,top+h-2);k.fill();txt('\u{1F333}',W*.86,top+h*.56,30);txt('\u2601\uFE0F',W*.5,top+h*.2,28);
 const [dx,dy]=cur===3?places[3]:cur===0?places[2]:cur===2?(S.ti===1?places[1]:[W*.78,top+h*.3]):places[0];k.fillStyle=col('rain');k.beginPath();k.arc(dx,dy-6,10,0,7);k.fill();
 txt(`Now: ${TRIP[S.ti][0].toLowerCase()}`,W/2,top+h+16,A.narrow?14:16,col('ink'));
 sphereTiles(top+h+32,A.H-10,b=>b===cur,'drop')}
const DRAW={
 sort(y){const left=S.si<THINGS.length;if(left){const t=THINGS[S.si],r=card(y+2,70,t[1],t[0]);if(!held)spots.push({...r,grab:1})}
  const done=b=>THINGS.slice(0,S.si).filter(t=>t[2]===b).length;sphereTiles(y+(left?84:4),A.H-10,b=>false,'bin',b=>`${SPH[b][1]}${done(b)?` \u2713${done(b)}`:''}`)},
 pair(y){if(S.ei<EVENTS.length){const e=EVENTS[S.ei];box({x:12,y:y+2,w:A.W-24,h:58},col('tile'),col('aim'),3,14);
  wrap(`${S.ei+1} of ${EVENTS.length}: ${e[0]}`,A.W-48,17).slice(0,2).forEach((l,i,a)=>txt(l,A.W/2,y+31+(i-(a.length-1)/2)*21,17))}
  sphereTiles(y+70,A.H-10,b=>S.pick.includes(b),'pair')},
 hill:hillScene,chain:chainScene,trip:tripScene};
const OVER={sort:()=>S.si>=THINGS.length,pair:()=>S.ei>=EVENTS.length,hill:()=>S.dry,chain:()=>S.ci>=CHAIN.length,trip:()=>S.ti>=TRIP.length-1};
function draw(){const sc=SCENE[A.step];spots=[];g().fillStyle=col('sky');g().fillRect(0,0,A.W,A.H);
 if(sc==='chal'){const y=banner('Challenge: which spheres, and how do they change each other?',1);sphereTiles(y+10,A.H-10,()=>true,'none');return}
 const won=OVER[sc]();DRAW[sc](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(g())}
/* pointer: tap a target, lift the card, or drag the mountain top */
function down(p){const r=[...spots].reverse().find(q=>inside(p,q));if(!r)return false;if(r.grab){held={x:p.x,y:p.y,hill:SCENE[A.step]==='hill'};return true}hit(r);return false}
function hit(r){if(r.bin!=null)sortThing(r.bin);else if(r.pair!=null)pickPair(r.pair);else if(r.side!=null)tapSide(r.side);else if(r.link!=null)tapChain(r.link);else if(r.drop!=null)moveDrop(r.drop)}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;if(held.hill){const top=60,base=A.H-96,share=(base-p.y)/(base-top);let best=0;HILLS.forEach((h,i)=>{if(Math.abs(h[1]-share)<Math.abs(HILLS[best][1]-share))best=i});setHill(best)}else A.redraw()}
function up(){if(!held)return;const at=held;held=null;if(at.hill)return A.redraw();const r=spots.find(q=>q.bin!=null&&inside(at,q));if(r)hit(r);else A.redraw()}
/* buttons for everything the canvas does */
function buttons(){if(!pad)return;pad.innerHTML='';const sc=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(sc==='sort'&&!OVER.sort())SPH.forEach((s,i)=>b(`Put it in ${s[0]}`,()=>sortThing(i)));
 if(sc==='pair'&&!OVER.pair())SPH.forEach((s,i)=>b(`${S.pick.includes(i)?'Unpick':'Pick'} ${s[0]}`,()=>pickPair(i)));
 if(sc==='hill'&&!OVER.hill()){b('Lower the mountain',()=>setHill(S.h-1));b('Raise the mountain',()=>setHill(S.h+1));b('The sea side is dry',()=>tapSide(0));b('The far side is dry',()=>tapSide(1))}
 if(sc==='chain'&&!OVER.chain())CHAIN_SHOWN.forEach(k=>{if(!S.done4[k])b(CHAIN[k][0],()=>tapChain(k))});
 if(sc==='trip'&&!OVER.trip())SPH.forEach((s,i)=>b(`Into the ${s[0].toLowerCase()}`,()=>moveDrop(i)))}
/* challenge */
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,opts=[[Q.a,'ok'],...Q.o],shown=[...opts.slice(r),...opts.slice(0,r)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>reply(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* steps */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{si:0,ei:0,pick:[],h:0,dry:false,ci:0,done4:{},ti:0,bad:null,msg:null,slip:false,check:()=>{}})}
function enter(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const sc=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&OVER[sc]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r=run;acts.forEach((f,n)=>setTimeout(()=>{if(r===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Four spheres',p:'Earth has four big systems, called spheres. Geosphere: rock, soil and land. Hydrosphere: water and ice. Atmosphere: air. Biosphere: every living thing.',task:'Sort all eight cards',
 show:()=>play(0,[()=>sortThing(0),()=>sortThing(1),()=>sortThing(2),()=>sortThing(3),()=>sortThing(0),()=>sortThing(1),()=>sortThing(3),()=>sortThing(1),()=>sortThing(0)],420),go:()=>enter(0)},
{h:'Two spheres meet',p:'Spheres change each other all the time. In each event, find the two spheres that meet.',predict:{q:'Rain wears away a rocky hill. How many spheres are in that?',opts:['One: the geosphere','Two: atmosphere and geosphere'],ans:1},
 task:'Find the pair for all five events',show:()=>play(1,[()=>pickPair(2),()=>pickPair(0),()=>pickPair(3),()=>pickPair(0),()=>pickPair(1),()=>pickPair(2),()=>pickPair(1),()=>pickPair(0),()=>pickPair(3),()=>pickPair(2)],380),go:()=>enter(1)},
{h:'Mountains make weather',p:'Wind blows wet air off the sea. When it meets a mountain, it is pushed up, cools, and the water vapour turns to cloud and rain.',predict:{q:'Wet sea air blows into a very tall mountain. Where does more rain fall?',opts:['On the far side','On the sea side'],ans:1},
 task:'Make the mountain very tall, then find the dry side',show:()=>play(2,[()=>setHill(1),()=>setHill(2),()=>setHill(3),()=>tapSide(0),()=>tapSide(1)],650),go:()=>enter(2)},
{h:'A ripple of changes',p:'A change in one sphere can set off changes in the others, one after another. Tap the cards in the order they happen.',predict:{q:'Trees on a hill are cut down. What else can change?',opts:['Only the trees','The soil, the river and the fish too'],ans:1},
 task:'Put all four in order',show:()=>play(3,[()=>tapChain(0),()=>tapChain(2),()=>tapChain(1),()=>tapChain(2),()=>tapChain(3)],600),go:()=>enter(3)},
{h:'One drop, four spheres',p:'Water does not stay in one sphere. Follow one drop from the ocean.',task:'Follow the drop for four moves',
 show:()=>play(4,[()=>moveDrop(2),()=>moveDrop(1),()=>moveDrop(0),()=>moveDrop(3),()=>moveDrop(2)],600),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.55,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Spheres lab buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
