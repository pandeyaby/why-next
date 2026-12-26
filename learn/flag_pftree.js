/* Flagship – Prime factors: factor trees, HCF and LCM (Maths, ages 11-12). Scenes: factor trees for 60 and 84; three
   first splits of 72 give the same primes; index form; HCF and LCM from a Venn diagram; HCF or LCM stories. Every canvas
   action has a button twin and every result is read out. Data, maths and sources: pftree_art.js. */
(()=>{const K=PFKIT,{HUE,FONT,primes,pairs,indexForm,isPrime,TREE,SAME,FIRSTS,INDEX,PAIRS,STORY,HEAD,SAY,DONE,QS}=K;
VIS.reg('flagpftree',c=>{
let A,ctl,quiz,qn=-1,ticket=0,drag=null,hot=[];const R={};
const hue=k=>HUE[k][A.col.dark?1:0],G=()=>A.ctx,hit=(p,b)=>p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const {gcd,count,leaves,depth,full}=K;
const H=()=>Object.fromEntries(Object.keys(HUE).map(k=>[k,hue(k)]));
const firstOpen=()=>leaves(R.tree).find(n=>!isPrime(n.v));
function done(){const s=A.step;if(s===0)return R.round>=TREE.length;if(s===1)return R.firsts.size>=3;if(s===2)return R.round>=INDEX.length;
 if(s===3)return R.round>=PAIRS.length;if(s===4)return R.round>=STORY.length;return false}
/* every result: note, live region, canvas label, fresh buttons, task check */
function say(t,miss){R.msg=t;R.miss=!!miss;(miss?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);twins();A.redraw();R.check()}
/* ---------- scene 0: build a factor tree ---------- */
function newTree(){const v=TREE[R.round];R.tree=v?{v}:null;R.sel=R.tree}
function pickNode(n){if(isPrime(n.v))return say(`${n.v} is prime: its only factors are 1 and ${n.v}. That branch is finished.`);
 if(n.kids)return say(`${n.v} is already split into ${n.kids[0].v} × ${n.kids[1].v}.`);R.sel=n;say(`Split ${n.v}: pick a factor pair.`)}
function split(k){const n=R.sel;if(!n)return;const [a,b]=pairs(n.v)[k];
 if(a===1)return say(`1 × ${n.v} does not help: 1 is not prime, and ${n.v} is left to split. Pick a pair without 1.`,true);
 n.kids=[{v:a},{v:b}];R.sel=firstOpen();if(R.sel)return say(`${n.v} = ${a} × ${b}. ${[a,b].filter(isPrime).map(x=>x+' is prime').join(', ')||'Neither is prime yet'}. Next, split ${R.sel.v}.`);
 const ps=primes(R.tree.v),root=R.tree.v;R.round++;newTree();say(`Every branch ends in a prime: ${root} = ${ps.join(' × ')}.${R.tree?' Now build a tree for '+R.tree.v+'.':''}`)}
/* ---------- scene 1: same primes, whatever the first split ---------- */
function tryFirst(i){const [a,b]=FIRSTS[i];if(R.firsts.has(i))return say(`You tried ${a} × ${b}. Pick a different first split.`,true);
 R.firsts.add(i);R.tree={v:SAME,kids:[full(a),full(b)]};const ps=leaves(R.tree).map(n=>n.v).sort((x,y)=>x-y);R.log.push(`${a} × ${b} → ${ps.join(' × ')}`);
 say(`Starting with ${a} × ${b}, the primes are ${ps.join(' × ')}.${R.firsts.size>1?' The same as before!':''}`)}
/* ---------- scene 2: index form ---------- */
function newIndex(){const v=INDEX[R.round];R.ps=v?primes(v):[];R.exp=Object.fromEntries([...new Set(R.ps)].map(p=>[p,1]))}
const formOf=()=>Object.entries(R.exp).map(([p,e])=>e>1?p+K.SUP[e]:p).join(' × '),valueOf=()=>Object.entries(R.exp).reduce((t,[p,e])=>t*Math.pow(+p,e),1);
function bump(p,d){R.exp[p]=Math.max(1,Math.min(5,R.exp[p]+d));say(`${formOf()} makes ${valueOf()}.`)}
function checkIndex(){const v=INDEX[R.round];if(!v)return;const bad=Object.keys(R.exp).find(p=>R.exp[p]!==count(R.ps,+p));
 if(!bad){R.round++;newIndex();return say(`Yes: ${v} = ${indexForm(primes(v))}.${INDEX[R.round]?' Next: '+INDEX[R.round]+'.':''}`)}
 const k=count(R.ps,+bad);say(`There ${k===1?'is one '+bad:'are '+k+' '+bad+'s'} in the list, so the power of ${bad} is ${k}. ${formOf()} makes ${valueOf()}, not ${v}.`,true)}
/* ---------- scene 3: HCF and LCM in a Venn diagram ---------- */
function newPair(){const pr=PAIRS[R.round];Object.assign(R,{k:0,left:[],mid:[],right:[],phase:'place',la:pr?primes(pr[0]):[],lb:pr?primes(pr[1]):[]})}
function placeChip(region){const pr=PAIRS[R.round];if(!pr||R.phase!=='place')return;const [x,y]=pr,p=R.la[R.k],share=Math.min(count(R.la,p),count(R.lb,p)),used=count(R.mid,p),rest=count(R.la.slice(R.k),p);
 if(region===2)return say(`The right side is for primes only in ${y}. Place the primes of ${x} first.`,true);
 if(region===1&&used>=share)return say(`${y} has ${count(R.lb,p)?'only '+count(R.lb,p):'no'} ${p}${count(R.lb,p)===1?'':'s'} to share, so this ${p} goes only in ${x}.`,true);
 if(region===0&&rest-1<share-used)return say(`${y} has a ${p} too, so this ${p} is shared: put it in the middle.`,true);
 (region?R.mid:R.left).push(p);R.k++;if(R.k<R.la.length)return say(`${p} goes ${region?'in both':'only in '+x}.`);
 const r=R.lb.slice();R.mid.forEach(q=>r.splice(r.indexOf(q),1));R.right=r;R.phase='hcf';say(`The rest of ${y}'s primes (${r.join(', ')||'none'}) go only in ${y}. Now pick the HCF.`)}
function options(){const [x,y]=PAIRS[R.round]||[1,1],h=gcd(x,y),l=x*y/h;return R.phase==='hcf'?[[h,'ok'],[Math.min(...R.mid),'smallest'],[l,'swap']]:[[l,'ok'],[x*y,'times'],[h,'swap']]}
function pickOpt(j){const o=options()[j];if(!o)return;const [x,y]=PAIRS[R.round];
 if(o[1]!=='ok')return say(slip(o[1]),true);
 if(R.phase==='hcf'){R.phase='lcm';return say(`HCF = ${R.mid.join(' × ')} = ${o[0]}: the primes both numbers share. Now pick the LCM.`)}
 const all=[...R.left,...R.mid,...R.right];R.round++;newPair();say(`LCM = ${all.join(' × ')} = ${o[0]}: every prime in the diagram, the shared ones once.${PAIRS[R.round]?' Next pair: '+PAIRS[R.round].join(' and ')+'.':''}`)}
/* ---------- scene 4: HCF or LCM story ---------- */
function sortStory(b){const it=STORY[R.round];if(!it)return;if(b===it[1]){R.round++;return say(it[4])}
 say(K.WRONG[b],true)}
/* the message for each kind of slip, used by the Venn scene and the challenge */
function slip(tag){let m='Check which you need: the biggest number that divides both (HCF), or the smallest number both divide into (LCM).';
 if(tag==='one')m='1 is not a prime number, so it is never in a prime factorisation: 12 = 2 × 2 × 3.';
 if(tag==='index')m='2³ means 2 × 2 × 2 = 8. The small 3 counts how many 2s are multiplied.';
 if(tag==='smallest')m='That prime divides both, but it is not the highest common factor. Multiply all the primes in the middle.';
 if(tag==='times')m='Multiplying the two numbers gives a common multiple, but not the lowest: the shared primes get counted twice.';
 if(K.SLIP[tag])m=K.SLIP[tag];return m}
/* ---------- drawing ---------- */
function box(b,fill,edge,w,r){if(!(b.w>0&&b.h>0))return;A.paint.rrect(b.x,b.y,b.w,b.h,Math.min(r||12,b.w/2,b.h/2));G().fillStyle=fill;G().fill();if(edge){G().strokeStyle=edge;G().lineWidth=w||2;G().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=G();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px,wt){const k=G(),out=[''];k.font=`${wt||800} ${px}${FONT}`;t.split(' ').forEach(word=>{const l=out[out.length-1],t2=l?l+' '+word:word;if(l&&k.measureText(t2).width>w)out.push(word);else out[out.length-1]=t2});return out}
function header(){const px=A.narrow?15:17,s=A.step,ok=s<5&&done(),t=s===5?'Challenge: prime factors, HCF and LCM.':ok?DONE[s]:HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},ok?hue('yesbg'):hue('card'),ok?hue('yes'):hue('line'),ok?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(R.msg&&!ok&&s<5){lines(R.msg,A.W-24,px-1,700).slice(0,4).forEach(r=>{txt(r,12,y+px/2,px-1,R.miss?hue('oops'):hue('yes'),'left',700);y+=px+3});y+=4}return y}
/* a row of tappable chips across the canvas */
function chips(list,y,h,kind,on){const gp=8,w=Math.min(130,(A.W-24-gp*(list.length-1))/list.length),x0=(A.W-(list.length*w+(list.length-1)*gp))/2;
 list.forEach((t,j)=>{const b={x:x0+j*(w+gp),y,w,h};box(b,on&&on(j)?hue('pickbg'):hue('card'),on&&on(j)?hue('pick'):hue('line'),2.5);txt(t,b.x+w/2,y+h/2,A.narrow?15:17);hot.push({kind,j,...b})})}
/* lay a tree out in a band and draw it; composite leaves are tappable */
function drawTree(root,top,bot,tap){const rows=Math.max(3,depth(root)+1),rh=Math.min(78,(bot-top)/rows),r=Math.min(22,rh*.36),n0=leaves(root).length;let li=0;
 const lay=(n,d)=>{if(n.kids){n.kids.forEach(k=>lay(k,d+1));n.x=(n.kids[0].x+n.kids[1].x)/2}else{n.x=12+(A.W-24)*(li+.5)/n0;li++}n.y=top+r+d*rh};lay(root,0);
 const k=G();k.strokeStyle=hue('line');k.lineWidth=2.5;const edges=n=>{if(n.kids)n.kids.forEach(c2=>{k.beginPath();k.moveTo(n.x,n.y+r*.8);k.lineTo(c2.x,c2.y-r*.8);k.stroke();edges(c2)})};edges(root);
 const each=n=>{K.node(k,n.x,n.y,r,n.v,isPrime(n.v),tap&&n===R.sel&&!isPrime(n.v),H(),n.v>99?(A.narrow?14:16):(A.narrow?16:18));if(tap&&!n.kids)hot.push({kind:'node',n,x:n.x-r*1.3,y:n.y-r,w:r*2.6,h:r*2});if(n.kids)n.kids.forEach(each)};each(root)}
function finishList(y,list){txt('All done ✓',A.W/2,y+18,19,hue('yes'));list.flatMap(t=>lines(t,A.W-28,A.narrow?15:17,700)).forEach((t,j)=>txt(t,A.W/2,y+50+j*26,A.narrow?15:17,null,'center',700))}
function treeScene(y){if(!R.tree)return finishList(y,TREE.map(v=>`${v} = ${primes(v).join(' × ')} = ${indexForm(primes(v))}`));const ch=A.narrow?50:52,cy=A.H-ch-12;
 drawTree(R.tree,y+6,cy-30,true);if(R.sel){txt(`Split ${R.sel.v} as:`,12,cy-14,14,hue('mute'),'left',700);chips(pairs(R.sel.v).map(([a,b])=>`${a} × ${b}`),cy,ch,'pair')}
 txt(`${R.round+1} of ${TREE.length}`,A.W-12,cy-14,13,hue('mute'),'right',700)}
function sameScene(y){chips(FIRSTS.map(([a,b])=>`${a}×${b}`),y+4,A.narrow?46:50,'first',j=>R.firsts.has(j));const ly=A.H-14-R.log.length*24;
 if(R.tree)drawTree(R.tree,y+66,ly-8,false);else txt('Pick a first split above.',A.W/2,y+(A.H-y)/2,17,hue('mute'));
 R.log.forEach((t,j)=>txt(t,A.W/2,ly+j*24+10,A.narrow?14:16,hue('prime'),'center',700))}
function indexScene(y){if(R.round>=INDEX.length)return finishList(y,INDEX.map(v=>`${v} = ${indexForm(primes(v))}`));const v=INDEX[R.round],px=A.narrow?18:22;
 lines(`${v} = ${R.ps.join(' × ')}`,A.W-24,px).forEach((t,j)=>txt(t,A.W/2,y+20+j*(px+8),px));const ps=Object.keys(R.exp),cw=Math.min(120,(A.W-24)/ps.length),x0=(A.W-cw*ps.length)/2,by=y+90;
 ps.forEach((p,j)=>{const cx=x0+cw*(j+.5);txt(p,cx-10,by+70,A.narrow?40:48);txt(String(R.exp[p]),cx+22,by+40,A.narrow?22:26,hue('pick'));
  [['▲',1,by-18],['▼',-1,by+100]].forEach(([g,d,yy])=>{const b={x:cx+2,y:yy,w:44,h:40};box(b,hue('card'),hue('line'),2);txt(g,b.x+22,yy+20,18);hot.push({kind:'pow',p,d,...b})});
  if(j<ps.length-1)txt('×',x0+cw*(j+1),by+70,26,hue('mute'))});
 txt(`= ${valueOf()}`,A.W/2,by+164,A.narrow?20:24,valueOf()===v?hue('yes'):hue('mute'));const b={x:A.W/2-70,y:Math.min(A.H-64,by+188),w:140,h:52};box(b,hue('pickbg'),hue('pick'),3);txt('Check',A.W/2,b.y+26,20);hot.push({kind:'check',...b})}
function vennGeo(top,bot){const r=Math.min((A.W-24)*.3,(bot-top)*.44),cy=top+(bot-top)/2,d=r*.6;return{r,cy,a:A.W/2-d,b:A.W/2+d}}
function drawVenn(V,x,y2,L,M,Rt){const k=G();[[V.a,'a',x],[V.b,'b',y2]].forEach(([cx,key,n],j)=>{k.globalAlpha=.6;k.fillStyle=hue(key+'bg');k.beginPath();k.arc(cx,V.cy,V.r,0,7);k.fill();k.globalAlpha=1;k.strokeStyle=hue(key);k.lineWidth=3;k.stroke();txt(String(n),cx+(j?.45:-.45)*V.r,V.cy-V.r-12,18,hue(key))});
 const put=(list,cx)=>list.forEach((p,i)=>txt(String(p),cx,V.cy+(i-(list.length-1)/2)*26,A.narrow?20:22));put(L,V.a-V.r*.5);put(M,A.W/2);put(Rt,V.b+V.r*.5)}
function vennScene(y){if(R.round>=PAIRS.length)return finishList(y,PAIRS.map(([x,y2])=>`${x} and ${y2}: HCF ${gcd(x,y2)}, LCM ${x*y2/gcd(x,y2)}`));const [x,y2]=PAIRS[R.round],ch=A.narrow?46:50;
 txt(`Primes of ${x}:`,12,y+12,14,hue('mute'),'left',700);chips(R.la.map(String),y+24,ch,'chip',j=>j===R.k&&R.phase==='place');const top=y+ch+44,bot=A.H-(R.phase==='place'?16:ch+40),V=vennGeo(top,bot);
 drawVenn(V,x,y2,R.left,R.mid,R.right);[[V.a-V.r*1.05,V.cy-V.r,V.r*.8,2*V.r,0],[A.W/2-V.r*.35,V.cy-V.r*.8,V.r*.7,1.6*V.r,1],[V.b+V.r*.25,V.cy-V.r,V.r*.8,2*V.r,2]].forEach(([bx,by,bw,bh,j])=>hot.push({kind:'region',j,x:bx,y:by,w:bw,h:bh}));
 if(R.phase!=='place'){txt(R.phase==='hcf'?'Pick the HCF:':'Pick the LCM:',12,A.H-ch-24,14,hue('mute'),'left',700);chips(options().map(o=>String(o[0])),A.H-ch-12,ch,'opt')}}
function storyScene(y){if(R.round>=STORY.length)return finishList(y,STORY.map(s=>`${s[1]?'LCM':'HCF'} of ${s[2].join(' and ')} = ${s[3]}`));const it=STORY[R.round],bh=A.narrow?70:80,bw=(A.W-34)/2,by=A.H-bh-12;
 ['HCF','LCM'].forEach((n,j)=>{const b={x:12+j*(bw+10),y:by,w:bw,h:bh},key=j?'b':'a';box(b,hue(key+'bg'),hue(key),3);txt(n,b.x+bw/2,by+bh/2,24,hue(key));hot.push({kind:'bin',j,...b})});
 const px=A.narrow?16:18,cw=Math.min(A.W-30,460),L=lines(it[0],cw-28,px,700),ch=L.length*(px+8)+28,held=drag&&drag.x!=null,cb={x:held?drag.x-cw/2:(A.W-cw)/2,y:held?drag.y-ch/2:y+(by-y-ch)/2,w:cw,h:ch};
 box(cb,hue('card'),held?hue('pick'):hue('line'),held?3.5:2.5,16);L.forEach((r,j)=>txt(r,cb.x+cw/2,cb.y+18+j*(px+8)+px/2-2,px,null,'center',700));hot.push({kind:'card',...cb});txt(`${R.round+1} of ${STORY.length}`,A.W-12,y+6,13,hue('mute'),'right',700)}
function quizScene(y){const Q=QS[qn%QS.length]||QS[0];if(Q.n)drawTree(full(Q.n),y+10,A.H-20,false);else{const [x,y2]=Q.pair,la=primes(x),lb=primes(y2),m=[];la.forEach(p=>{const i=lb.indexOf(p);if(i>=0){m.push(p);lb.splice(i,1)}});
 const l=la.slice();m.forEach(p=>l.splice(l.indexOf(p),1));drawVenn(vennGeo(y+40,A.H-20),x,y2,l,m,lb)}}
function paint(){hot=[];G().fillStyle=hue('bg');G().fillRect(0,0,A.W,A.H);const y=header();[treeScene,sameScene,indexScene,vennScene,storyScene,quizScene][A.step](y);A.fx.draw(G())}
/* ---------- pointer: drag the story card; tap nodes, chips, arrows, regions and boxes ---------- */
function down(p){if(A.step>4)return false;const z=hot.slice().reverse().find(q=>hit(p,q));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag||drag.z.kind!=='card')return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z;A.redraw();
 if(z.kind==='card'){if(d.x==null)return say('Drag the story to a box, or tap a box.',true);const t=hot.find(q=>q.kind==='bin'&&hit(p,q));return t?sortStory(t.j):say('Drop the story on HCF or LCM.',true)}
 if(z.kind==='node')return pickNode(z.n);if(z.kind==='pair')return split(z.j);if(z.kind==='first')return tryFirst(z.j);if(z.kind==='pow')return bump(z.p,z.d);if(z.kind==='check')return checkIndex();
 if(z.kind==='region')return R.phase==='place'?placeChip(z.j):say(`Now pick the ${R.phase.toUpperCase()} from the numbers below.`,true);if(z.kind==='chip')return say('Tap a place in the diagram for the highlighted prime.',true);
 if(z.kind==='opt')return pickOpt(z.j);if(z.kind==='bin')return sortStory(z.j)}
/* ---------- buttons for everything the canvas does ---------- */
function twins(){if(!ctl)return;ctl.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s===0&&R.sel)pairs(R.sel.v).forEach(([a,b],k)=>add(`Split ${R.sel.v} as ${a} × ${b}`,()=>split(k)));
 if(s===1)FIRSTS.forEach(([a,b],i)=>{if(!R.firsts.has(i))add(`Start with ${a} × ${b}`,()=>tryFirst(i))});
 if(s===2&&R.round<INDEX.length){Object.keys(R.exp).forEach(p=>{add(`Power of ${p} up`,()=>bump(p,1));add(`Power of ${p} down`,()=>bump(p,-1))});add('Check',checkIndex)}
 if(s===3&&R.round<PAIRS.length){const [x]=PAIRS[R.round];if(R.phase==='place'){add(`${R.la[R.k]}: only in ${x}`,()=>placeChip(0));add(`${R.la[R.k]}: in both`,()=>placeChip(1))}else options().forEach((o,j)=>add(`${R.phase.toUpperCase()} is ${o[0]}`,()=>pickOpt(j)))}
 if(s===4&&R.round<STORY.length){add('HCF',()=>sortStory(0));add('LCM',()=>sortStory(1))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function clear(){ticket++;drag=null;for(const k in R)delete R[k];Object.assign(R,{round:0,msg:null,miss:false,firsts:new Set(),log:[],tree:null,sel:null,check:()=>{}})}
function begin(i){clear();if(i===0)newTree();if(i===2)newIndex();if(i===3)newPair();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 R.check=()=>{if(A.step===i&&!A.isDone&&done()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};twins();A.redraw()}
/* Show me: the right moves, one after another */
function showMe(i){STEPS[i].go();const t=ticket,moves=[];
 if(i===0)for(let r=0;r<TREE.length;r++)for(let s=0;s<6;s++)moves.push(()=>{if(R.sel)split(1)});
 if(i===1)moves.push(()=>tryFirst(4),()=>tryFirst(0),()=>tryFirst(3));
 if(i===2)INDEX.forEach(v=>moves.push(()=>{Object.keys(R.exp).forEach(p=>{R.exp[p]=count(R.ps,+p)});A.redraw()},()=>checkIndex()));
 if(i===3)PAIRS.forEach(([x,y])=>{primes(x).forEach(()=>moves.push(()=>{const p=R.la[R.k],sh=Math.min(count(R.la,p),count(R.lb,p));placeChip(count(R.mid,p)<sh?1:0)}));moves.push(()=>pickOpt(0),()=>pickOpt(0))});
 if(i===4)STORY.forEach(it=>moves.push(()=>sortStory(it[1])));
 moves.forEach((f,k)=>setTimeout(()=>{if(t===ticket)f()},(k+1)*240))}
const STEPS=[
{h:'Build a factor tree',p:'Split a number into a factor pair, then split again, until every branch ends in a prime number.',
 predict:{q:'Can you split 60 as 1 × 60 in a factor tree?',opts:['Yes, 1 and 60 are factors','No: 1 is not prime, so 60 never gets split'],ans:1},
 task:'Finish the trees for 60 and 84',show:()=>showMe(0),go:()=>begin(0)},
{h:'Any tree, same primes',p:'Every whole number above 1 has just one set of prime factors, whichever way you split it.',
 predict:{q:'Start 72 as 8 × 9 or as 2 × 36. Will the primes at the bottom be the same?',opts:['No, different splits give different primes','Yes, always the same primes'],ans:1},
 task:'Try 3 different first splits',show:()=>showMe(1),go:()=>begin(1)},
{h:'Index form',p:'Write repeated primes as powers: 2 × 2 × 2 × 3 × 3 = 2³ × 3².',
 predict:{q:'Is 2³ the same as 2 × 3?',opts:['Yes, both make 6','No: 2³ = 2 × 2 × 2 = 8'],ans:1},
 task:'Write 3 numbers in index form',show:()=>showMe(2),go:()=>begin(2)},
{h:'HCF and LCM',p:'Shared primes go in the middle. Multiply the middle for the HCF, and everything for the LCM.',
 predict:{q:'To find the HCF of 12 and 18, which primes do you multiply?',opts:['All the primes in both lists','Only the primes they share'],ans:1},
 task:'Find the HCF and LCM of 2 pairs',show:()=>showMe(3),go:()=>begin(3)},
{h:'HCF or LCM?',p:'Biggest equal pieces or groups: HCF. Together again, or the smallest number in both: LCM.',
 predict:{q:'Buses leave every 12 and 18 minutes. Do they next leave together after 12 × 18 = 216 minutes?',opts:['Yes','No: sooner, at the LCM'],ans:1},
 task:'Sort all 6 stories',show:()=>showMe(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.6,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;twins()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Prime factor buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});twins()}}).start()})})();
