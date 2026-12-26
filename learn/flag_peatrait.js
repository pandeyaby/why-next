/* Flagship – Traits: inherited and environmental (Science, ages 8-9; NGSS 3-LS3-2). Five scenes and a challenge:
   grow seeds from one packet of tall peas in a watered plot and a dry plot (same parents, different environment);
   grow tall and dwarf peas side by side with the same care (different parents, same environment, as in Mendel's
   peas); plant the seeds of the stunted dry plant with water to see the dry spell is not passed on; feed two grey
   flamingo chicks different food (pink comes from pigment in the food); and sort traits into inherited, environment
   or both. Not flagplantneed or flagsprout (what a plant needs): here the comparison separates parents from care.
   Pictures and data: peatrait_art.js. */
(()=>{const K=PTRKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,SEED,COND,CM,BEDS,FOOD,CARDS,BINS,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer names the slip */
function coach(tag){let m=K.SLIP[tag]||'Compare two living things: what was the same, and what was different?';
 if(tag==='passon')m='Changes from a life are not passed on. The seeds carry what their parents inherited, so they grow tall when watered.';
 if(tag==='parents')m='The parents were the same here, so parents cannot explain the difference. Look at what was different: water or food.';
 if(tag==='care')m='The care was the same, so care cannot explain it. The parents were different: that part is inherited.';
 return m}
VIS.reg('flagpeatrait',c=>{
let A,ctl,quiz,qn=-1,gen=0,hits=[];const S={};
const SC=['env','gene','pass','bird','sort','quiz'];
const within=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,good=()=>night()?'#86efac':OK,bad=()=>night()?'#fca5a5':BAD,blue=()=>night()?'#93c5fd':PICK;
const bed=()=>BEDS[Math.min(A.step,2)],cm=P=>P.seed?CM[P.seed][P.c]:0,low=t=>t[0].toLowerCase()+t.slice(1);
function tell(msg,wrong){S.msg=msg;S.bad=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.test()}
/* ---------- scenes 1-3: the garden ---------- */
function pack(k){S.sel=k;tell(`${SEED[k].name} picked. Now tap a plot to plant them.`)}
function plant(i,k){if(k==null)k=S.sel;if(k==null)return tell('Pick a seed packet first, then a plot.',true);const P=S.plots[i];
 Object.assign(P,{seed:k,t:0,grown:false});tell(`${SEED[k].name} planted in plot ${i+1}: ${low(COND[P.c])}.`+(S.plots.every(q=>q.seed)?' Now press Grow.':''))}
function grow(){if(!S.plots.every(P=>P.seed))return tell('Plant seeds in both plots first, so you can compare them.',true);
 S.plots.forEach(P=>{P.t=0;P.grown=true});S.gw={t:0};A.tween(S.gw,{t:1},700,'out',()=>A.redraw());
 const [a,b]=S.plots,h=`Plot 1: about ${cm(a)} cm. Plot 2: about ${cm(b)} cm. `,k=SC[A.step];
 if(k==='env')return tell(h+'Same seeds, so the same parents. Only the water was different, so the water made the difference.');
 if(k==='gene'){if(a.seed===b.seed)return tell(h+'Same seeds and same care, so they grew the same. Plant dwarf seeds in one plot to compare the parents.');
  return tell(h+'Same water and sun. Only the parents were different, so tall or dwarf came from the parents.')}
 const wet=S.plots.find(P=>P.c==='wet');tell(h+(wet.seed?'In the watered plot the seeds of the short plant grew tall. Being short from the dry spell was not passed on.':'Plant the seeds in the watered plot too.'))}
/* ---------- scene 4: flamingo food ---------- */
function bowlPick(f){S.food=f;tell(`${FOOD[f].name} picked (${FOOD[f].note}). Now tap a chick to feed it.`)}
function feed(i,f){if(f==null)f=S.food;if(f==null)return tell('Pick a bowl of food first, then a chick.',true);Object.assign(S.ch[i],{food:f,t:0});
 tell(`Chick ${i+1} eats ${low(FOOD[f].name)}.`+(S.ch.every(x=>x.food)?' Now press Grow up.':''))}
function growUp(){if(!S.ch.every(x=>x.food))return tell('Feed both chicks first.',true);S.ch.forEach(x=>x.t=1);S.grownUp=1;
 if(S.ch[0].food===S.ch[1].food)return tell(`Both chicks ate ${low(FOOD[S.ch[0].food].name)}, so they look the same. Give each chick a different food to test it.`);
 tell('Both chicks had pink parents. The one fed shrimp and algae turned pink. The one fed plain grain stayed pale. The pink came from the food.')}
/* ---------- scene 5: sort the traits ---------- */
function grab(i){if(S.bin[i]!=null)return tell(`\u2018${CARDS[i][0]}\u2019 is in a box already.`,true);S.pick=i;tell(`\u2018${CARDS[i][0]}\u2019: which box?`)}
function drop(i,b){if(i==null)return tell('Tap a card first, then a box.',true);S.pick=null;const[t,want,why]=CARDS[i];
 if(b!==want)return tell(`Not ${BINS[b]}. ${why}`,true);S.bin[i]=b;tell(`Yes: ${low(t)} goes in ${BINS[b]}. ${why}`)}
/* ---------- drawing ---------- */
function write(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function wrapTxt(t,x,y,w,px,col){const g=A.ctx,ls=K.rows(g,t,w,`700 ${px}${FONT}`);ls.forEach((r,i)=>write(r,x,y+(i-(ls.length-1)/2)*px*1.2,px,col,'center',700))}
function tile(z,mood){const g=A.ctx,D=night();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.rr(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=mood?2.5:1.4;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function top(t,won){const g=A.ctx,D=night(),px=A.narrow?15:17,f=`800 ${px}${FONT}`,ls=K.rows(g,t,A.W-40,f),h=ls.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 ls.forEach((s,i)=>write(s,20,16+px*.6+i*px*1.3,px,ink(),'left',800));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ms=K.rows(g,S.msg,A.W-32,nf).slice(0,4);ms.forEach((s,i)=>write(s,16,y+px*.5+i*(px+3),px-1,S.bad?bad():good(),'left',700));y+=ms.length*(px+3)+6}
 return y}
/* left-aligned text shrunk until it fits width aw */
function fit(t,x,y,px,aw,wt){const g=A.ctx;g.font=`${wt} ${px}${FONT}`;while(px>10&&g.measureText(t).width>aw){px--;g.font=`${wt} ${px}${FONT}`}write(t,x,y,px,ink(),'left',wt)}
/* a row of things to pick (packets or bowls) */
function bench(y,keys,sel,art,name,note){const n=keys.length,w=Math.min(190,(A.W-20-(n-1)*10)/n),h=A.narrow?58:62,x0=(A.W-n*w-(n-1)*10)/2;
 keys.forEach((k,i)=>{const z={x:x0+i*(w+10),y,w,h},d=S.drag&&S.drag.k===k?{...z,x:S.drag.x-w/2,y:S.drag.y-h/2}:z;tile(d,sel===k?'on':'');art(d,k);
  const aw=d.w-h*.75-6;fit(name(k),d.x+h*.75,d.y+h*.34,A.narrow?13:15,aw,800);fit(note(k),d.x+h*.75,d.y+h*.7,A.narrow?12:13,aw,600);hits.push({...z,take:k})});return y+h+10}
const DRAW={
 garden(y){const g=A.ctx,D=night(),B=bed();y=bench(y,B.packs,S.sel,(z,k)=>K.packet(g,z.x+8,z.y+8,z.h*.55,z.h-16,k,D),k=>SEED[k].name,k=>SEED[k].from);
  const soil=30,lab=A.narrow?40:24,base=A.H-lab-soil-6,span=base-y-24,px=span/200,L=44;
  [0,50,100,150,200].forEach(v=>{const yy=base-v*px;write(String(v),L-8,yy,11,ink(),'right',700);g.strokeStyle=RULE;g.lineWidth=1;g.beginPath();g.moveTo(L-4,yy);g.lineTo(L+2,yy);g.stroke()});write('cm',L-8,y+6,11,ink(),'right',700);
  const pw=(A.W-L-20-10)/2;S.plots.forEach((P,i)=>{const x=L+8+i*(pw+10),z={x,y,w:pw,h:base+soil-y};if(S.drag||S.sel)tile(z,'on');K.plot(g,x,base,pw,soil,P.c,D);
   if(P.seed){K.pea(g,x+pw/2,base,cm(P)*px,P.c==='dry',P.grown?P.t:0.08,Math.min(18,pw*.12),D);if(P.grown&&P.t>.95)write(`about ${cm(P)} cm`,x+pw/2,Math.max(y+10,base-cm(P)*px-22),A.narrow?13:15,ink())}
   wrapTxt(`Plot ${i+1}: ${COND[P.c]}`+(P.seed?` \u2022 ${SEED[P.seed].name}`:''),x+pw/2,base+soil+lab/2+2,pw-6,A.narrow?12:13,ink());hits.push({...z,plot:i})})},
 bird(y){const g=A.ctx,D=night();y=bench(y,['shrimp','plain'],S.food,(z,k)=>K.bowl(g,z.x+z.h*.38,z.y+z.h*.55,z.h*.6,k,D),k=>FOOD[k].name,k=>FOOD[k].note);
  const w=(A.W-30)/2,h=A.H-y-10;S.ch.forEach((x0,i)=>{const z={x:10+i*(w+10),y,w,h},s=Math.min(w*.55,h*.5);tile(z,S.drag||S.food?'on':'');
   const grown=S.grownUp&&x0.food,col=!grown?'#9ca3af':x0.food==='shrimp'?'#f472b6':'#f1f5f9';K.bird(g,z.x+z.w/2,z.y+z.h*.45,grown?s:s*.6,col,grown);
   write(`Chick ${i+1}`,z.x+z.w/2,z.y+16,A.narrow?14:16,ink());wrapTxt(x0.food?`Eats: ${low(FOOD[x0.food].name)}`:'Not fed yet',z.x+z.w/2,z.y+z.h-20,z.w-12,A.narrow?12:14,ink());hits.push({...z,chick:i})})},
 sort(y){const g=A.ctx,cols=A.narrow?2:3,bh=Math.min(130,(A.H-y)*.34),gap=8,area=A.H-y-bh-20,nr=Math.ceil(CARDS.length/cols),w=(A.W-20-(cols-1)*gap)/cols,h=Math.min(64,(area-(nr-1)*gap)/nr);
  CARDS.forEach(([t],i)=>{if(S.bin[i]!=null)return;const z0={x:10+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-w/2,y:S.drag.y-h/2}:z0;
   tile(z,S.pick===i?'on':'');wrapTxt(t,z.x+z.w/2,z.y+z.h/2,z.w-12,A.narrow?14:16);hits.push({...z0,card:i})});
  const bw=(A.W-20-2*gap)/3;BINS.forEach((t,b)=>{const z={x:10+b*(bw+gap),y:A.H-bh-10,w:bw,h:bh};tile(z,'');write(t,z.x+z.w/2,z.y+16,A.narrow?13:15);
   let yy=z.y+36;const px=A.narrow?11:13;CARDS.forEach(([s],i)=>{if(S.bin[i]===b){const ls=K.rows(g,s,z.w-10,`600 ${px}${FONT}`);ls.forEach((r,j)=>write(r,z.x+z.w/2,yy+j*(px+2),px,ink(),'center',600));yy+=ls.length*(px+2)+3}});hits.push({...z,bin:b})})}};
const OVER={env:()=>S.plots.every(P=>P.seed==='tall'&&P.grown),gene:()=>S.plots.every(P=>P.grown)&&S.plots[0].seed!==S.plots[1].seed&&S.plots.every(P=>P.seed!=='saved'),
 pass:()=>S.plots.some(P=>P.c==='wet'&&P.seed==='saved'&&P.grown),bird:()=>!!S.grownUp&&S.ch.every(x=>x.food)&&S.ch[0].food!==S.ch[1].food,sort:()=>Object.keys(S.bin).length===CARDS.length};
function aim(k){if(k==='env')return'Same seeds, watered or dry: do they grow the same?';if(k==='gene')return'Same care, tall or dwarf seeds: do they grow the same?';
 if(k==='pass')return'Seeds of the short dry plant, now watered: tall or short?';if(k==='bird')return'Grey chicks, different food: what colour will they grow?';return'Inherited, environment or both?'}
function draw(){const g=A.ctx,k=SC[A.step];hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=top('Challenge: parents, environment or both?',1),s=Math.min(A.W*.3,(A.H-y)*.3);K.pea(g,A.W*.28,A.H-20,(A.H-y)*.75,false,1,16,night());K.bird(g,A.W*.64,y+(A.H-y)*.45,s,'#f472b6',1);return}
 const won=OVER[k](),y=top(won?DONE[A.step]:aim(k),won);(k==='bird'?DRAW.bird:k==='sort'?DRAW.sort:DRAW.garden)(y);A.fx.draw(g)}
/* ---------- pointer: drag a packet, bowl or card; or tap it and then a place ---------- */
const at=(p,key)=>[...hits].reverse().find(r=>r[key]!=null&&within(p,r));
function down(p){const k=SC[A.step];
 if(k==='sort'){const z=at(p,'card');if(z){S.drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=at(p,'bin');if(b)drop(S.pick,b.bin);return false}
 const t=at(p,'take');if(t){S.drag={k:t.take,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 const pl=at(p,'plot'),ck=at(p,'chick');if(pl)plant(pl.plot);else if(ck)feed(ck.chick);return false}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12;
 if(d.i!=null){const b=at(p,'bin');if(far&&b)drop(d.i,b.bin);else if(!far)grab(d.i);else A.redraw();return}
 const pl=at(p,'plot'),ck=at(p,'chick');if(!far)return SC[A.step]==='bird'?bowlPick(d.k):pack(d.k);
 if(pl)plant(pl.plot,d.k);else if(ck)feed(ck.chick,d.k);else A.redraw()}
/* ---------- buttons for everything on the canvas ---------- */
function controls(){if(!ctl)return;ctl.innerHTML='';const k=SC[A.step],b=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);e.onclick=f};
 if(['env','gene','pass'].includes(k)){bed().packs.forEach(x=>b(`Pick: ${SEED[x].name}`,()=>pack(x),S.sel===x));S.plots.forEach((P,i)=>b(`Plant in plot ${i+1} (${low(COND[P.c])})`,()=>plant(i)));b('Grow for 10 weeks',grow)}
 if(k==='bird'){Object.keys(FOOD).forEach(f=>b(`Pick: ${FOOD[f].name}`,()=>bowlPick(f),S.food===f));[0,1].forEach(i=>b(`Feed chick ${i+1}`,()=>feed(i)));b('Grow up',growUp)}
 if(k==='sort'){CARDS.forEach(([t],i)=>{if(S.bin[i]==null)b(t,()=>grab(i),S.pick===i)});if(Object.keys(S.bin).length<CARDS.length)BINS.forEach((t,j)=>b(`Put in: ${t}`,()=>drop(S.pick,j)))}}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}.`:coach(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(msg)}
/* ---------- steps ---------- */
function reset(i){gen++;for(const k in S)delete S[k];const B=BEDS[Math.min(i||0,2)];
 Object.assign(S,{plots:B.plots.map(c2=>({c:c2,seed:null,t:0,grown:false})),sel:null,gw:null,ch:[{food:null,t:0},{food:null,t:0}],food:null,grownUp:0,bin:{},pick:null,drag:null,msg:null,bad:false,test:()=>{}})}
function open(i){reset(i);c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SC[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Same seeds, different care',p:INTRO[0],predict:{q:'Same packet of seeds. One plot is watered, one is dry. Will the plants grow the same height?',opts:['Yes: same parents, same height','No: the dry one will be shorter'],ans:1},
 task:'Plant tall pea seeds in both plots, then grow them',show:()=>demo(0,[()=>pack('tall'),()=>plant(0),()=>plant(1),()=>grow()],450),go:()=>open(0)},
{h:'Same care, different parents',p:INTRO[1],predict:{q:'Both plots are watered. Will dwarf peas grow as tall as tall peas?',opts:['Yes: same care, same height','No: they take after their parents'],ans:1},
 task:'Grow tall peas and dwarf peas side by side',show:()=>demo(1,[()=>plant(0,'tall'),()=>plant(1,'dwarf'),()=>grow()],500),go:()=>open(1)},
{h:'Is it passed on?',p:INTRO[2],predict:{q:'The dry plant was short. Its seeds are watered every day. How tall will they grow?',opts:['Short, like the dry plant','Tall, like their tall parents'],ans:1},
 task:'Plant the dry plant\u2019s seeds in both plots, then grow them',show:()=>demo(2,[()=>pack('saved'),()=>plant(0),()=>plant(1),()=>grow()],450),go:()=>open(2)},
{h:'Food and feathers',p:INTRO[3],predict:{q:'A grey chick with pink parents eats only plain grain. When it grows up, will it be pink?',opts:['Yes: its parents are pink','No: its food has no pink pigment'],ans:1},
 task:'Feed the chicks different food and let them grow up',show:()=>demo(3,[()=>feed(0,'shrimp'),()=>feed(1,'plain'),()=>growUp()],550),go:()=>open(3)},
{h:'Inherited, environment or both?',p:INTRO[4],task:'Sort all 7 cards',show:()=>demo(4,CARDS.flatMap(([,b],i)=>[()=>grab(i),()=>drop(i,b)]),200),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset(0);nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.5,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Traits lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset(0);
  A.every(()=>{if(!S.gw)return false;S.plots.forEach(P=>{if(P.grown)P.t=S.gw.t});return S.gw.t<1});A.gest({down,move,up});controls()}}).start()})})();
