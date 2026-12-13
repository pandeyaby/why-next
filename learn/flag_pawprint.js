/* Flagship – Whose footprints? Toes, claws, webs and hooves (Science, Organisms & Life Processes, ages 4-6).
   Prints are pressed into a patch of mud. Five scenes with big tap targets: tap each toe to count it on a person's,
   a cat's and a bird's print; sort big and small paw prints into dog or cat by the claw marks, not the size; match
   webbed, thin-toed, hoof and hopping prints to a duck, a bird, a deer and a rabbit; read two trails to say which way
   each animal went; and play pond detective, choosing which of six animals left the prints. Every tap and drag has a
   button twin, and every result is read out. Data and sources: pawprint_art.js. */
(()=>{const {HUE,FONT,FEET,PARTS,SCENES,HEAD,TELL,WON,QS}=PAWKIT;
VIS.reg('flagpawprint',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,run=0,grab=null,spots=[];const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inBox=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const scene=()=>SCENES[Math.min(A.step,4)],nm=k=>FEET[k].name;
/* how many toes each counting print has, read from the shapes so drawing and counting always agree */
const toeList=k=>PARTS[k].toes?PARTS[k].toes.map(t=>({x:t[0],y:t[1],r:Math.max(t[2],t[3])})):PARTS[k].tips.map(t=>({x:t[0],y:t[1],r:.12}));
/* is this scene finished? */
function finished(){const i=A.step;
 if(i===0)return S.counted.every((row,j)=>row.length===toeList(scene().prints[j]).length);
 if(i===1||i===2)return S.placed.every(b=>b!=null);
 if(i===3)return S.trail>=scene().trails.length;
 if(i===4)return scene().came.every(k=>S.found.includes(k));return false}
/* say what happened: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- scene actions ---------- */
function countToe(j,t){const key=scene().prints[j],row=S.counted[j],all=toeList(key).length;
 if(row.includes(t))return tell(`You counted that toe already. Print ${j+1} has ${row.length} so far.`,true);
 row.push(t);if(row.length<all)return tell(`Toe ${row.length}.`);
 tell(`Print ${j+1}: ${FEET[key].count}`)}
function nextToe(){const j=S.counted.findIndex((row,i)=>row.length<toeList(scene().prints[i]).length);if(j<0)return;
 const row=S.counted[j],t=toeList(scene().prints[j]).findIndex((_,i)=>!row.includes(i));countToe(j,t)}
/* put print i in bin b: the print stays put and the slip is named if the bin is wrong */
function place(i,b){const [key]=scene().prints[i],bin=scene().bins[b];S.pick=null;
 if(S.placed[i]!=null)return tell(`Print ${i+1} is with the ${nm(scene().bins[S.placed[i]])} already.`,true);
 if(key===bin){S.placed[i]=b;return tell(rightPlace(key,i))}
 tell(wrongPlace(key,bin),true)}
function rightPlace(key,i){const big=scene().prints[i][1]>1;
 if(A.step===1&&key==='dog')return `Claw marks! A dog made print ${i+1}, ${big?'a big dog':'even though it is small'}.`;
 if(A.step===1)return `No claw marks: a cat made print ${i+1}, ${big?'even though it is big':'a small cat'}. Cats pull their claws in when they walk.`;
 if(key==='duck')return 'Skin between the toes: webbed feet. A duck pushes the water with them when it swims.';
 if(key==='bird')return '3 thin toes in front and 1 behind: a bird, like a pigeon or a blackbird.';
 if(key==='deer')return 'Two long pointed marks: a deer. Deer walk on two hard toes called hooves.';
 return 'Two long back feet and two small front feet in a group: a rabbit hopped here.'}
function wrongPlace(key,bin){
 if(A.step===1&&key==='cat')return 'Look again: no claw marks in front of the toes. A dog leaves claw marks, so this is a cat print, even if it is big.';
 if(A.step===1)return 'See the little marks in front of the toes? Those are claw marks. Cats pull their claws in, so a dog made this print, even if it is small.';
 return `Not the ${nm(bin)}. A ${nm(bin)} leaves ${FEET[bin].clue}. Look at this print again.`}
function pickPrint(i){if(S.placed[i]!=null)return tell(`Print ${i+1} is sorted already.`,true);S.pick=i;
 tell(`Print ${i+1} picked. Now tap who made it.`)}
/* scene 3: which way did the trail go? */
function way(dir){const tr=scene().trails[S.trail];if(!tr)return;const [key,go,what]=tr,side=go>0?'right':'left';
 if(dir===go){S.trail++;return tell(`Yes! The ${what} point to the ${side}, so the ${nm(key)} went ${side}.${S.trail<scene().trails.length?' Here is another trail.':''}`)}
 tell(`Not that way. An animal walks the way its ${key==='deer'?'hooves':'toes'} point, not its heels. Look at the ${what}: which way do they point?`,true)}
/* scene 4: who came to the pond? */
function choose(k){if(S.found.includes(k))return tell(`You found the ${nm(k)} already.`,true);
 if(scene().came.includes(k)){S.found.push(k);const left=scene().came.length-S.found.length;
  return tell(`Yes, a ${nm(k)} came: ${FEET[k].clue}.${left?` ${left} more to find.`:''}`)}
 S.wrong=k;tell(FEET[k].not,true)}
/* ---------- drawing ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function rows(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function banner(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=A.step<5&&finished(),t=A.step===5?'Challenge: count the toes, look for claws, webs and hooves.':won?WON[i]:HEAD[i],L=rows(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+12;
 if(S.note&&!won&&A.step<5){rows(S.note,A.W-24,px-2).slice(0,4).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'),'left',700);y+=px+3});y+=2}return y}
function mud(r){box(r,hue('mud'),hue('edge'),1.5,16);const k=X();k.fillStyle=hue('speck');for(let n=0;n<40;n++){const a=(n*97)%101/101,b=(n*61)%89/89;k.beginPath();k.arc(r.x+8+a*(r.w-16),r.y+8+b*(r.h-16),2+(n%3),0,7);k.fill()}}
function oval(e){const k=X();k.beginPath();k.ellipse(e[0],e[1],e[2],e[3],e[4]||0,0,7);k.fill()}
/* one print at (x, y), s pixels from centre to toe tip, turned by ang (0 = toes up); lit = toes already counted */
function print(key,x,y,s,ang,lit){const k=X(),P=PARTS[key];k.save();k.translate(x,y);k.rotate(ang||0);k.scale(s,s);k.fillStyle=hue('dent');k.strokeStyle=hue('dent');k.lineCap='round';
 (P.pads||[]).forEach(oval);(P.toes||[]).forEach(oval);
 if(P.claws)P.toes.forEach(t=>{const dx=t[0],dy=t[1]-.42,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,a=t[3]+.06;k.lineWidth=.07;k.beginPath();k.moveTo(t[0]+ux*a,t[1]+uy*a);k.lineTo(t[0]+ux*(a+.17),t[1]+uy*(a+.17));k.stroke()});
 if(P.web){const [hx,hy]=P.hub,T=P.tips;k.fillStyle=hue('web');k.beginPath();k.moveTo(hx,hy);k.lineTo(T[0][0],T[0][1]);k.quadraticCurveTo(-.3,-.3,T[1][0],T[1][1]);k.quadraticCurveTo(.3,-.3,T[2][0],T[2][1]);k.closePath();k.fill()}
 if(P.tips){k.lineWidth=.12;P.tips.forEach(t=>{k.beginPath();k.moveTo(P.hub[0],P.hub[1]);k.lineTo(t[0],t[1]);k.stroke()})}
 if(P.slots)[1,-1].forEach(f=>{k.beginPath();k.moveTo(-.1*f,-.82);k.quadraticCurveTo(-.01*f,-.1,-.05*f,.56);k.quadraticCurveTo(-.22*f,.78,-.42*f,.5);k.quadraticCurveTo(-.47*f,-.1,-.1*f,-.82);k.fill()});
 k.restore();
 /* counted toes get a numbered disc, drawn in screen pixels so the number stays sharp (counting prints are never turned) */
 if(lit)lit.forEach((t,n)=>{const q=toeList(key)[t],px=x+q.x*s,py=y+q.y*s,rad=Math.max(10,q.r*s);k.fillStyle=hue('hit');k.beginPath();k.arc(px,py,rad,0,7);k.fill();txt(String(n+1),px,py+1,Math.round(rad*1.1),hue('onhit'),'center',800)})}
function card(r,key,state){const ok=state==='ok',bad=state==='bad',on=state==='on';box(r,ok?hue('okbg'):hue('card'),ok?hue('ok'):bad?hue('bad'):on?hue('pick'):hue('edge'),ok||bad||on?3:1.5,14);
 const px=Math.min(30,r.h*.42);txt(FEET[key].icon,r.x+r.w/2,r.y+r.h*.38,px,null,'center',400);txt(ok?`✓ ${nm(key)}`:nm(key),r.x+r.w/2,r.y+r.h*.78,A.narrow?14:15,ok?hue('ok'):hue('ink'),'center',800)}
/* on a phone the three prints go two on top and one below, so toes are big enough to tap one at a time */
function countScene(y){const {prints}=scene(),r={x:10,y,w:A.W-20,h:A.H-y-10};mud(r);const two=A.narrow,w=two?r.w/2:r.w/3,rh=two?r.h/2:r.h,s=Math.min(w*.46,rh*.32);
 prints.forEach((key,j)=>{const row=two&&j>1?1:0,cx=two?(j>1?r.x+r.w/2:r.x+w*(j+.5)):r.x+w*(j+.5),top=r.y+row*rh,cy=top+rh*.5;print(key,cx,cy,s,0,S.counted[j]);const n=S.counted[j].length,all=toeList(key).length;
  txt(`Print ${j+1}`,cx,top+16,A.narrow?14:15,hue('ink'),'center',800);txt(n===all?`${all} toes ✓`:`${n} counted`,cx,top+rh-16,A.narrow?14:15,n===all?hue('ok'):hue('dim'),'center',800);
  toeList(key).forEach((q,t)=>spots.push({kind:'toe',j,t,x:cx+q.x*s,y:cy+q.y*s,r:Math.max(24,q.r*s)}))})}
function sortScene(y){const {prints,bins}=scene(),binH=Math.max(78,Math.min(104,(A.H-y)*.3)),mh=A.H-y-binH-22,r={x:10,y,w:A.W-20,h:mh};mud(r);
 /* four prints sit in a 2 x 2 grid on a phone so each one is big enough to see and grab */
 const left=prints.map((p,i)=>i).filter(i=>S.placed[i]==null),cols=A.narrow&&prints.length>3?2:prints.length,nrow=Math.ceil(prints.length/cols),cell=r.w/cols,ch=mh/nrow,s0=Math.min(cell*.3,ch*.3);
 prints.forEach(([key,size],i)=>{if(S.placed[i]!=null)return;const held=grab&&grab.i===i&&grab.moved,gx=r.x+cell*(i%cols),gy=r.y+ch*Math.floor(i/cols),cx=held?grab.x:gx+cell/2,cy=held?grab.y:gy+ch*.56,s=s0*size;
  if(S.pick===i||held){X().strokeStyle=hue('pick');X().lineWidth=3;X().beginPath();X().arc(cx,cy,s*1.15,0,7);X().stroke()}
  print(key,cx,cy,s,0);txt(`Print ${i+1}`,gx+cell/2,gy+15,A.narrow?13:14,hue('ink'),'center',800);spots.push({kind:'print',i,x:gx,y:gy,w:cell,h:ch})});
 if(!left.length)txt('All sorted ✓',r.x+r.w/2,r.y+mh/2,18,hue('ok'),'center',800);
 const gap=8,bw=(A.W-20-gap*(bins.length-1))/bins.length,by=y+mh+12;
 bins.forEach((key,b)=>{const R={x:10+b*(bw+gap),y:by,w:bw,h:binH},hov=grab&&grab.over===b,inn=prints.map((p,i)=>i).filter(i=>S.placed[i]===b);
  card(R,key,hov||S.pick!=null?'on':inn.length&&A.step===2?'ok':'');if(A.step===1)inn.forEach((i,n)=>print(prints[i][0],R.x+18+n*24,R.y+R.h*.4,11*prints[i][1],0));spots.push({kind:'bin',b,...R})})}
function trailScene(y){const r={x:10,y,w:A.W-20,h:A.H-y-10};mud(r);const tr=scene().trails[Math.min(S.trail,scene().trails.length-1)],[key,go]=tr,n=5,s=Math.min(r.w/(n*2.4),r.h*.16),aw=Math.min(150,r.w*.4),ah=Math.max(56,r.h*.18);
 for(let j=0;j<n;j++){const cx=r.x+r.w*(.16+.68*j/(n-1)),cy=r.y+r.h*.42+(j%2?s*.9:-s*.9);print(key,cx,cy,s,go*Math.PI/2)}
 txt(`Trail ${Math.min(S.trail+1,2)} of 2: a ${nm(key)}`,r.x+r.w/2,r.y+18,A.narrow?14:15,hue('ink'),'center',800);
 [[-1,'⬅ This way'],[1,'This way ➡']].forEach(([d,label])=>{const R={x:d<0?r.x+10:r.x+r.w-10-aw,y:r.y+r.h-ah-10,w:aw,h:ah};box(R,hue('card'),hue('hit'),2.5,14);txt(label,R.x+R.w/2,R.y+R.h/2,A.narrow?16:18,hue('ink'),'center',800);spots.push({kind:'way',d,...R})})}
function whoScene(y){const sc=scene(),cols=3,gap=8,ch=Math.max(74,Math.min(96,(A.H-y)*.2)),gh=ch*2+gap,mh=A.H-y-gh-20,r={x:10,y,w:A.W-20,h:mh};mud(r);const s=Math.min(r.w*.09,mh*.16);
 sc.prints.forEach(([key,fx,fy,ang])=>print(key,r.x+r.w*fx,r.y+mh*fy,s,ang));const cw=(A.W-20-gap*(cols-1))/cols,top=y+mh+10;
 sc.cards.forEach((key,i)=>{const R={x:10+(i%cols)*(cw+gap),y:top+Math.floor(i/cols)*(ch+gap),w:cw,h:ch};card(R,key,S.found.includes(key)?'ok':S.wrong===key?'bad':'');spots.push({kind:'card',key,...R})})}
function chalScene(y){const Q=QS[((qn%QS.length)+QS.length)%QS.length],r={x:10,y,w:A.W-20,h:A.H-y-10};mud(r);print(Q.show,r.x+r.w/2,r.y+r.h/2,Math.min(r.w*.22,r.h*.36),0)}
function draw(){spots=[];X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner();
 [countScene,sortScene,sortScene,trailScene,whoScene,chalScene][A.step](y);A.fx.draw(X())}
/* ---------- pointer: tap toes, cards and arrows; drag prints into a box ---------- */
/* the nearest toe wins, so close toes on a person's print can each be tapped */
function nearestToe(p){let best=null,bd=1e9;spots.forEach(q=>{if(q.kind!=='toe')return;const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<=q.r&&d<bd){bd=d;best=q}});return best}
function down(p){if(A.step>4)return false;const z=nearestToe(p)||spots.slice().reverse().find(q=>q.kind!=='toe'&&inBox(p,q));if(!z)return false;
 if(z.kind==='toe'){countToe(z.j,z.t);return false}
 if(z.kind==='print'){grab={i:z.i,x:p.x,y:p.y,moved:false,over:null,x0:p.x,y0:p.y};return true}
 if(z.kind==='bin'){if(S.pick!=null)place(S.pick,z.b);else tell('First tap a print, then tap who made it.',true);return false}
 if(z.kind==='way'){way(z.d);return false}
 if(z.kind==='card'){choose(z.key);return false}return false}
function move(p){if(!grab)return;if(Math.hypot(p.x-grab.x0,p.y-grab.y0)>8)grab.moved=true;grab.x=p.x;grab.y=p.y;const z=spots.find(q=>q.kind==='bin'&&inBox(p,q));grab.over=z?z.b:null;A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;if(!g.moved)return pickPrint(g.i);const z=p&&spots.find(q=>q.kind==='bin'&&inBox(p,q));
 if(z)return place(g.i,z.b);tell('Drop the print on the animal that made it.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(A.step===0){const j=S.counted.findIndex((row,i)=>row.length<toeList(scene().prints[i]).length);if(j>=0)add(`Count a toe on print ${j+1}`,nextToe)}
 if(A.step===1||A.step===2){const i=S.pick!=null?S.pick:S.placed.findIndex(b=>b==null);if(i>=0)scene().bins.forEach((key,b)=>add(`Print ${i+1}: the ${nm(key)}`,()=>place(i,b)))}
 if(A.step===3&&S.trail<scene().trails.length){add('It went left',()=>way(-1));add('It went right',()=>way(1))}
 if(A.step===4)scene().cards.filter(k=>!S.found.includes(k)).forEach(k=>add(`A ${nm(k)} came`,()=>choose(k)));
 add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Count the toes, look for claw marks, and look for webs and hooves.';
 if(tag==='catclaw')m='Cats pull their claws in when they walk, so a cat print has no claw marks. Claw marks mean a dog.';
 if(tag==='toes5')m='A person leaves 5 toes and no claws. This print has 4 toes with claw marks: a dog.';
 if(tag==='dogclaw')m='A dog print shows claw marks in front of its 4 toes. No claw marks means a cat.';
 if(tag==='duckweb')m='A duck print has thin toes joined by skin. Round toes with a pad and no claws: a cat.';
 if(tag==='pigeon')m='A pigeon has thin toes with no skin between them. Skin between the toes means webbed feet: a duck.';
 if(tag==='deerslot')m='A deer leaves 2 long pointed marks. 3 toes joined by skin: a duck.';
 if(tag==='rabbit')m='A rabbit leaves long and short prints in a group. 2 long pointed marks side by side are a deer\'s hooves.';
 if(tag==='birdtoe')m='A bird leaves thin lines for toes. 2 long pointed marks are hooves: a deer.';
 if(tag==='heels')m='Animals walk forwards, the way their toes point. The toes point to the gate, so it went to the gate.';
 if(tag==='cannot')m='You can tell. The toes point the way the animal was going.';
 if(tag==='noclaws')m='Cats do have sharp claws. They pull them in when they walk, so they leave no marks.';
 if(tag==='mud')m='Dog claw marks show up in the same mud. Cats pull their claws in when they walk.';
 if(tag==='dig')m='Long strong claws dig. Skin between the toes pushes the water: webbed feet are for swimming.';
 if(tag==='climb')m='Webbed feet push the water when a duck swims. They are not for climbing.';
 if(tag==='kind')m='Same shape means the same kind of animal. A bigger print usually means a bigger animal.';
 if(tag==='run')m='Size tells you how big the animal is. Running shows in the gaps between prints, not the size.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});
 const say='Challenge: '+Q.q+' The canvas shows a '+nm(Q.show)+' print.';c.say(say);A.cv.setAttribute('aria-label',say);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(i){run++;grab=null;for(const k in S)delete S[k];const sc=SCENES[Math.min(i,4)];
 Object.assign(S,{counted:(sc.prints||[]).map(()=>[]),placed:(sc.prints||[]).map(()=>null),pick:null,trail:0,found:[],wrong:null,note:null,bad:false,test:()=>{}})}
function begin(i){reset(i);c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: play the right moves one by one */
function auto(i){STEPS[i].go();const r=run,sc=SCENES[i],acts=[];
 if(i===0)sc.prints.forEach(k=>toeList(k).forEach(()=>acts.push(nextToe)));
 if(i===1||i===2)sc.prints.forEach(([k],j)=>acts.push(()=>place(j,sc.bins.indexOf(k))));
 if(i===3)sc.trails.forEach(([,go])=>acts.push(()=>way(go)));
 if(i===4)sc.came.forEach(k=>acts.push(()=>choose(k)));
 acts.forEach((f,k)=>setTimeout(()=>{if(r===run)f()},(k+1)*320))}
const STEPS=[
{h:'Count the toes',p:'Animals leave footprints in mud, sand and snow. A footprint is called a print. First, count the toes.',
 predict:{q:'How many toes will a cat print show?',opts:['5, like my hand','4'],ans:1},
 task:'Count the toes on all 3 prints',show:()=>auto(0),go:()=>begin(0)},
{h:'Claws or no claws?',p:'Dog prints and cat prints both have 4 toes. So how can you tell them apart?',
 predict:{q:'Dogs and cats both have sharp claws. Whose print shows claw marks?',opts:['Both','Only the dog'],ans:1},
 task:'Put all 4 prints with the dog or the cat',show:()=>auto(1),go:()=>begin(1)},
{h:'Webs, hooves and hops',p:'Some feet have a special shape. The shape of the print tells you who made it.',
 predict:{q:'Which print did the duck make?',opts:['Thin toes, like a pigeon','Toes joined by skin'],ans:1},
 task:'Match all 4 prints to the animals',show:()=>auto(2),go:()=>begin(2)},
{h:'Which way did it go?',p:'A line of prints is called a trail. It shows which way an animal went.',
 predict:{q:'How can you tell which way an animal went?',opts:['The heels point the way','The toes point the way'],ans:1},
 task:'Find the way for both trails',show:()=>auto(3),go:()=>begin(3)},
{h:'Pond detective',p:'In the morning there are prints in the mud by the pond. Nobody saw the animals. Read the prints!',
 task:'Find all 3 animals that came',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset(5);ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.4,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Footprint buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset(0);
  A.gest({down,move,up});buttons()}}).start()})})();
