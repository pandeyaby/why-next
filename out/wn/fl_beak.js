/* Flagship – Bird beaks: the shape fits the food (Science, ages 5-6).
   Five scenes with big tap targets: tap four birds to see what each beak does; a beak buffet where the child picks a
   beak and tries it on seeds, nectar, meat and pond water, with a reason for every miss; drag birds onto the food
   their beak fits; guess what three new birds eat from their beaks alone; and build a beak (short or long, thick or
   thin, straight or hooked) for a seed, a flower and meat. Every canvas action also has a button.
   Data, beak drawing and sources: beak_art.js. */
(()=>{const K=BEAKKIT;
VIS.reg('flagbeak',c=>{c.fig.classList.add('young');
let A,ctl,chal,qi=-1,gen=0,drag=null,hits=[];const S={};
const TAG={cone:'Short + thick',sip:'Long + thin',hook:'Hooked',bill:'Wide + flat'},PLAN=['look','buffet','match','mystery','build','chal'],TRY=['cone','sip','hook','bill'],FOOD4=['seed','nectar','meat','pond'];
const C=k=>K.PAL[k][A.col.dark?1:0],k2=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* report one result: banner, live region and canvas label all say the same words */
function report(text,miss){S.note=text;S.miss=!!miss;miss?A.sound.miss():A.sound.pop();c.say(text);A.cv.setAttribute('aria-label',text);pads();A.redraw();S.after()}
/* scene 1: look at four birds */
function lookAt(i){S.looked[i]=1;S.pick=i;const b=K.BIRDS[i];report(`${b[0]}: a ${K.SHAPES[b[1]][0]}. It ${b[2]}.`)}
/* scene 2: the beak buffet */
function chooseBeak(t){S.beak=t;S.note=null;report(`You picked the ${K.SHAPES[t][0]}. Now tap a food to try it.`)}
function tryFood(f){let m;if(!S.beak){m='Pick a beak first, then tap a food.';return report(m,true)}
 const ok=K.FITS[S.beak]===f;if(ok)S.fed[f]=S.beak;report(K.WHY[S.beak][f],!ok)}
/* scene 3: drag a bird to its food */
function dropOn(f){if(S.mi>=K.BIRDS.length)return;const b=K.BIRDS[S.mi];let m;
 if(K.FITS[b[1]]===f){S.mi++;S.wrong=null;return report(`Yes! The ${b[0].toLowerCase()}'s ${K.SHAPES[b[1]][0]} ${b[2]}.`)}
 S.wrong=f;m=`Not ${K.FOODS[f][0]}. Look: the ${b[0].toLowerCase()} has a ${K.SHAPES[b[1]][0]}, ${K.SHAPES[b[1]][1]}.`;report(m,true)}
/* scene 4: what does the new bird eat? */
function guess(f){if(S.yi>=K.MYSTERY.length)return;const b=K.MYSTERY[S.yi],right=K.FITS[b[1]];let m;
 if(f===right){S.yi++;S.wrong=null;return report(`Yes! A ${K.SHAPES[b[1]][0]} is for ${K.FOODS[f][0]}.`)}
 S.wrong=f;m=`A ${K.SHAPES[b[1]][0]} is ${K.SHAPES[b[1]][1]}. That is not a good fit for ${K.FOODS[f][0]}. Look again.`;report(m,true)}
/* scene 5: build a beak, then try it on the target food */
function setPart(p,v){S.parts[p]=v;S.note=null;pads();A.redraw()}
const FIX={seed:['Make it short. A long beak bends.','Make it thick. A thin beak is too weak to crack.','Make it straight. A hook is for tearing.'],
 nectar:['Make it long, to reach deep in the flower.','Make it thin, to fit inside the flower.','Make it straight. A hook gets in the way.'],
 meat:['Make it short and strong, to pull.','Make it thick. A thin beak is too weak to tear.','Give it a hook. The hook tears the meat.']};
function tryBuild(){if(S.bi>=K.BUILD.length)return;const [f,need]=K.BUILD[S.bi],off=need.findIndex((v,j)=>S.parts[j]!==v);
 if(off<0){S.bi++;return report(`It works on ${K.FOODS[f][0]}!`+(S.bi<K.BUILD.length?` Next: build a beak for ${K.FOODS[K.BUILD[S.bi][0]][0]}.`:''))}
 report(FIX[f][off],true)}
/* drawing */
function rect(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||16);k2().fillStyle=fill;k2().fill();k2().strokeStyle=line;k2().lineWidth=w||2;k2().stroke()}
function word(t,x,y,px,colr,align,weight){const k=k2();k.font=`${weight||700} ${px}${K.FACE}`;k.fillStyle=colr||C('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=k2();k.font=`700 ${px}${K.FACE}`;const rows=[];t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function banner(t,won){const px=A.narrow?18:20,rows=wrap(t,A.W-44,px),h=rows.length*(px+8)+16;
 rect({x:10,y:8,w:A.W-20,h},won?C('goodbg'):C('tile'),won?C('good'):C('edge'),won?3:1.5,14);rows.forEach((l,i)=>word(l,24,17+i*(px+8)+px/2,px,null,'left',800));
 let y=h+12;if(S.note&&!won){const m=wrap(S.note,A.W-40,px-2).slice(0,3);m.forEach((l,i)=>word(l,20,y+i*(px+4)+px/2,px-2,S.miss?C('bad'):C('good'),'left',700));y+=m.length*(px+4)+8}return y}
function grid(n,top,bottom,cols,cap){const gap=10,rows=Math.ceil(n/cols),w=(A.W-24-gap*(cols-1))/cols,h=Math.min(cap||170,(bottom-top-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:12+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function bird(r,shape,name,ring,fill){rect(r,fill||C('tile'),ring||C('edge'),ring?4:2);const rad=Math.min(r.h*.27,r.w*.88/3.96),g=K.GEOM[shape],span=rad*(1.86+g[0]),px=Math.min(A.narrow?15:17,r.w/6.4);
 K.head(k2(),r.x+r.w/2-span/2+rad,r.y+r.h*.4,rad,g,C);if(name)wrap(name,r.w-12,px).slice(0,2).forEach((l,i,a)=>word(l,r.x+r.w/2,r.y+r.h*.8+(i-(a.length-1)/2)*(px+3),px))}
function food(r,f,state){const bad=state==='bad',ok=state==='ok';rect(r,bad?C('badbg'):ok?C('goodbg'):C('tile'),bad?C('bad'):ok?C('good'):C('aim'),bad||ok?4:2.5);
 word(K.FOODS[f][1],r.x+r.w/2,r.y+r.h*.34,Math.min(36,r.h*.34));wrap(K.FOODS[f][0],r.w-12,A.narrow?14:16).slice(0,3).forEach((l,i,a)=>word(l,r.x+r.w/2,r.y+r.h*.72+(i-(a.length-1)/2)*18,A.narrow?14:16,bad?C('bad'):null))}
const PAINT={
 look(y){grid(4,y+4,A.H-12,2,200).forEach((r,i)=>{const b=K.BIRDS[i];bird(r,b[1],b[0],S.pick===i?C('aim'):S.looked[i]?C('good'):null,S.looked[i]?C('goodbg'):null);hits.push({...r,look:i})})},
 buffet(y){const row=grid(4,y+2,y+(A.narrow?92:112),4,A.narrow?90:110);row.forEach((r,i)=>{const t=TRY[i];bird(r,t,null,S.beak===t?C('aim'):null,S.beak===t?C('aimbg'):null);
   word(TAG[t],r.x+r.w/2,r.y+r.h-12,Math.min(14,r.w/7.2),null,'center',800);hits.push({...r,beak:t})});
  const top=y+(A.narrow?104:124);grid(4,top,A.H-12,2,170).forEach((r,i)=>{const f=FOOD4[i];food(r,f,S.fed[f]?'ok':null);if(S.fed[f])word('\u2713 '+TAG[S.fed[f]],r.x+r.w/2,r.y+16,A.narrow?12:14,C('good'),'center',800);hits.push({...r,food:f})})},
 match(y){const left=S.mi<K.BIRDS.length;let top=y+4;if(left){const w=Math.min(300,A.W*.7),h=A.narrow?110:120,r={x:A.W/2-w/2,y:top,w,h};if(drag){r.x=drag.x-w/2;r.y=drag.y-h/2}
   const b=K.BIRDS[S.mi];bird(r,b[1],b[0],C('aim'));if(!drag)hits.push({...r,grab:1});top+=h+12}
  grid(4,top,A.H-12,2,140).forEach((r,i)=>{const f=FOOD4[i],done=K.BIRDS.slice(0,S.mi).some(b=>K.FITS[b[1]]===f);food(r,f,S.wrong===f?'bad':done?'ok':null);hits.push({...r,bin:f})})},
 mystery(y){if(S.yi>=K.MYSTERY.length){grid(3,y+4,A.H-12,3,170).forEach((r,i)=>{const b=K.MYSTERY[i];bird(r,b[1],b[0],C('good'),C('goodbg'))});return}
  const b=K.MYSTERY[S.yi],big={x:12,y:y+4,w:A.W-24,h:A.narrow?150:170};bird(big,b[1],`${b[0]}: ${K.SHAPES[b[1]][1]}`);
  grid(3,big.y+big.h+12,A.H-12,3,150).forEach((r,i)=>{const f=b[2][(i+S.yi)%3];food(r,f,S.wrong===f?'bad':null);hits.push({...r,guess:f})})},
 build(y){const done=S.bi>=K.BUILD.length,f=done?null:K.BUILD[S.bi][0],pv={x:12,y:y+4,w:A.W-24,h:A.narrow?130:150};
  rect(pv,C('tile'),C('edge'),2);const rad=pv.h*.26,g=K.partsGeom(S.parts);K.head(k2(),pv.x+pv.w*.32,pv.y+pv.h*.45,rad,g,C);
  word(done?'\u2713 All three foods':'For: '+K.FOODS[f][0],pv.x+pv.w/2,pv.y+pv.h-16,A.narrow?15:17,done?C('good'):null,'center',800);if(!done)word(K.FOODS[f][1],pv.x+pv.w-40,pv.y+pv.h*.4,40);
  let top=pv.y+pv.h+10;const rowH=A.narrow?54:58;K.PARTS.forEach((p,j)=>{grid(2,top,top+rowH,2,rowH).forEach((r,v)=>{const on=S.parts[j]===v;rect(r,on?C('aimbg'):C('tile'),on?C('aim'):C('edge'),on?4:2);
   word(p[1][v],r.x+r.w/2,r.y+r.h/2,A.narrow?16:18,on?C('aim'):null,'center',800);hits.push({...r,part:j,val:v})});top+=rowH+8});
  if(!done){const r={x:12,y:top,w:A.W-24,h:Math.min(64,A.H-12-top)};rect(r,C('goodbg'),C('good'),3);word('Try it!',r.x+r.w/2,r.y+r.h/2,20,C('good'),'center',800);hits.push({...r,go:1})}}};
const FINISHED={look:()=>K.BIRDS.every((_,i)=>S.looked[i]),buffet:()=>FOOD4.every(f=>S.fed[f]),match:()=>S.mi>=K.BIRDS.length,mystery:()=>S.yi>=K.MYSTERY.length,build:()=>S.bi>=K.BUILD.length};
function draw(){const sc=PLAN[A.step];hits=[];k2().fillStyle=C('sky');k2().fillRect(0,0,A.W,A.H);
 if(sc==='chal'){const y=banner('Challenge: look at the beak, then say the food.',1);K.head(k2(),A.W/2-50,y+(A.H-y)/2,48,K.GEOM.cone,C);return}
 const won=FINISHED[sc]();PAINT[sc](banner(won?K.WON[A.step]:K.HEAD[A.step],won));A.fx.draw(k2())}
/* pointer: tap a tile, or pick up the bird card and drop it on a food */
function onDown(p){const r=[...hits].reverse().find(q=>within(p,q));if(!r)return false;if(r.grab){drag={x:p.x,y:p.y};return true}act(r);return false}
function act(r){if(r.look!=null)lookAt(r.look);else if(r.beak)chooseBeak(r.beak);else if(r.food)tryFood(r.food);else if(r.bin)dropOn(r.bin);else if(r.guess)guess(r.guess);else if(r.part!=null)setPart(r.part,r.val);else if(r.go)tryBuild()}
function onMove(p){if(drag){drag.x=p.x;drag.y=p.y;A.redraw()}}
function onUp(){if(!drag)return;const at=drag;drag=null;const r=hits.find(q=>q.bin&&within(at,q));if(r)act(r);else A.redraw()}
/* the same actions as buttons */
function pads(){if(!ctl)return;ctl.innerHTML='';const sc=PLAN[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(sc==='look')K.BIRDS.forEach((b,i)=>add(`Look at the ${b[0].toLowerCase()}`,()=>lookAt(i)));
 if(sc==='buffet'){TRY.forEach(t=>add(`Pick the ${K.SHAPES[t][0]}`,()=>chooseBeak(t)));FOOD4.forEach(f=>add(`Try ${K.FOODS[f][0]}`,()=>tryFood(f)))}
 if(sc==='match'&&!FINISHED.match())FOOD4.forEach(f=>add(`Put it on ${K.FOODS[f][0]}`,()=>dropOn(f)));
 if(sc==='mystery'&&!FINISHED.mystery()){const b=K.MYSTERY[S.yi];[0,1,2].forEach(i=>{const f=b[2][(i+S.yi)%3];add(`It eats ${K.FOODS[f][0]}`,()=>guess(f))})}
 if(sc==='build'&&!FINISHED.build()){K.PARTS.forEach((p,j)=>p[1].forEach((n,v)=>add(`${p[0]}: ${n}`,()=>setPart(j,v))));add('Try it!',tryBuild)}}
/* challenge: rotating questions, each wrong answer names its slip */
function nextQ(){qi++;const Q=K.QS[qi%K.QS.length],turn=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(turn),...all.slice(0,turn)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',say=ok?`Yes: ${a}.`:K.slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(say)}
/* steps */
function fresh(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{looked:{},pick:null,beak:null,fed:{},mi:0,yi:0,bi:0,parts:[1,1,1],wrong:null,note:null,miss:false,after:()=>{}})}
function begin(i){fresh();c.say(K.TELL[i]);A.cv.setAttribute('aria-label',K.TELL[i]);const sc=PLAN[i];
 S.after=()=>{if(A.step===i&&!A.isDone&&FINISHED[sc]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(K.WON[i]+A.reveal(i))};pads();A.redraw()}
function demo(i,list,ms){STEPS[i].go();const g=gen;list.forEach((f,n)=>setTimeout(()=>{if(g===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Look at the beaks',p:'Birds eat with their beaks. Every beak has a shape. Tap each bird to see what its beak does.',task:'Tap all four birds',show:()=>demo(0,[0,1,2,3].map(i=>()=>lookAt(i)),550),go:()=>begin(0)},
{h:'Beak buffet',p:'Pick a beak. Then try it on each food. Which beak works for which food?',predict:{q:'Can one beak eat every food well?',opts:['Yes, a big strong beak can','No, each beak fits its own food'],ans:1},
 task:'Find a beak that works for every food',show:()=>demo(1,[()=>chooseBeak('sip'),()=>tryFood('seed'),...TRY.flatMap((t,i)=>[()=>chooseBeak(t),()=>tryFood(FOOD4[i])])],450),go:()=>begin(1)},
{h:'Which food?',p:'Drag each bird to the food its beak fits, or tap a food box.',task:'Feed all four birds',show:()=>demo(2,[()=>dropOn('meat'),()=>dropOn('seed'),()=>dropOn('nectar'),()=>dropOn('meat'),()=>dropOn('pond')],600),go:()=>begin(2)},
{h:'New birds',p:'You have not met these birds. Look at the beak. It tells you the food.',predict:{q:'A heron stands in a river. It has a long, sharp beak like a dagger. What does it eat?',opts:['Seeds','Fish'],ans:1},
 task:'Find the food for all three birds',show:()=>demo(3,[()=>guess('seed'),()=>guess('bug'),()=>guess('fish'),()=>guess('worm')],650),go:()=>begin(3)},
{h:'Build a beak',p:'Change the beak. Make it short or long, thick or thin, straight or hooked. Then try it.',predict:{q:'To crack a hard seed, what beak is best?',opts:['Long and thin','Short and thick'],ans:1},
 task:'Build a beak for all three foods',show:()=>demo(4,[()=>setPart(0,0),()=>setPart(1,0),()=>setPart(2,0),tryBuild,()=>setPart(0,1),()=>setPart(1,1),tryBuild,()=>setPart(0,0),()=>setPart(1,0),()=>setPart(2,1),tryBuild],380),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.after()});
FK.shell(c,{steps:STEPS,ratio:.75,tall:1.55,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;ctl.hidden=Z.step===5;pads()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Bird beak lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down:onDown,move:onMove,up:onUp});pads()}}).start()})})();
