/* Flagship – Capture-recapture estimates (Maths, ages 14-16). Five scenes and a challenge: cast a net on a lake of
   fish, tag the 30 caught, release them and let them mix; take a second catch of 40 and count the tagged fish; drag
   the lake size until its tagged share matches the net's (R/C = M/N, so N = M x C / R) and then count every fish;
   run repeat surveys with a small and a big net and see the estimates scatter; and judge whether broken assumptions
   (no mixing, lost tags, net-shy or net-happy fish) make the estimate too big or too small. Not a generic sampling or
   proportion lab. Fish, lake and data: caprec_art.js. */
(()=>{const K=CAPRKIT,{INK,PALE,OK,BAD,RULE,PICK,TAG,FONT,N,M,C,R,NET,BREAK,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Use R/C = M/N: the tagged share of the catch matches the tagged share of the lake.';
 if(tag==='add')m='Adding the catches counts fish you handled, some twice. The population comes from the fraction: N = M \u00d7 C \u00f7 R.';
 if(tag==='invert')m='That fraction is upside down. Few tags in a big catch means many fish: N = M \u00d7 C \u00f7 R.';
 if(tag==='zero')m='R = 0 means you cannot divide. The lake is not empty: the second sample was too small to catch a tag.';
 return m}
VIS.reg('flagcaprec',c=>{
let A,ctl,quiz,qn=-1,gen=0,zones=[];const S={};
const SCENE=['mark','recap','scale','repeat','break','quiz'],SH=R/C;
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txt=()=>dk()?PALE:INK,yes=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,acc=()=>dk()?'#93c5fd':PICK,tagc=()=>dk()?'#fdba74':'#c2410c';
const est=(m,c,r)=>r?Math.round(m*c/r):null;
/* fish positions inside a unit circle, seeded */
function spots(seed,n){const rand=K.rng(seed),out=[];while(out.length<n){const x=rand()*2-1,y=rand()*2-1;if(x*x+y*y<.86)out.push({x,y})}return out}
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: mark and release ---------- */
function cast(u){if(S.phase!=='lake')return say(S.phase==='caught'?'You have 30 fish in the net. Tag them next.':'The first catch is done.',true);u=u||{x:0,y:0};
 const d=S.pos.map((p,i)=>[(p.x-u.x)**2+(p.y-u.y)**2,i]).sort((a,b)=>a[0]-b[0]).slice(0,M).map(a=>a[1]);S.caught=d;S.net=u;S.phase='caught';
 say('You caught 30 fish. Tag every one so you can spot it later.')}
function tag(){if(S.phase==='lake')return say('Cast the net first: tap the lake.',true);if(S.phase!=='caught')return say('These fish already have tags.',true);
 S.caught.forEach(i=>S.tag[i]=true);S.phase='tagged';say('30 fish tagged. Now let them go.')}
function release(){if(S.phase==='lake'||S.phase==='caught')return say(S.phase==='lake'?'Cast the net first.':'Tag them first, or you will not know them again.',true);if(S.phase!=='tagged')return say('They are back in the lake.',true);
 S.phase='released';say('Released. The tagged fish are still bunched together where you let them go.')}
function wait(){if(S.phase!=='released')return say(S.phase==='mixed'?'They have mixed already.':'Catch, tag and release first.',true);
 const to=spots(99,N);S.from=S.pos.map(p=>({...p}));S.to=to;S.mix={t:0};S.phase='mixed';A.tween(S.mix,{t:1},900,'io',()=>{S.pos=to;S.mix=null;A.redraw()});
 say('A few days later the 30 tagged fish have spread all through the lake.')}
/* ---------- scene 2: the second catch ---------- */
function count(i){if(!NET[i])return say(`Fish ${i+1} has no tag. Count only the tagged ones.`,true);if(S.cnt[i])return say(`You counted fish ${i+1} already.`,true);
 S.cnt[i]=true;const r=Object.keys(S.cnt).length;say(r<R?`${r} tagged so far.`:`R = ${R}: ${R} of the ${C} fish in the net are tagged. That is 1 in ${C/R}.`)}
const nextTag=()=>{const i=NET.findIndex((t,j)=>t&&!S.cnt[j]);if(i>=0)count(i)};
/* ---------- scene 3: make the shares match ---------- */
function setN(v){S.n=Math.max(40,Math.min(400,Math.round(v/10)*10));S.checked=false;const sh=M/S.n;
 say(`Lake: ${M} tagged out of ${S.n} is ${sh.toFixed(2)}. Net: ${R} out of ${C} is ${SH.toFixed(2)}.`+(Math.abs(sh-SH)<1e-9?' They match!':sh>SH?' The lake share is too big, so the lake needs more fish.':' The lake share is too small, so the lake needs fewer fish.'))}
function countAll(){if(M/S.n!==SH)return say(`Not yet: with ${S.n} fish the lake share is ${(M/S.n).toFixed(2)}, not ${SH.toFixed(2)}. Match the shares first.`,true);
 S.checked=true;say(`N = ${M} \u00d7 ${C} \u00f7 ${R} = ${S.n}. Counting every fish gives ${N}. The estimate is right this time.`)}
/* ---------- scene 4: survey again ---------- */
function survey(big){const k=big?80:20,r=K.sample(big?S.rb:S.rs,N,M,k),e=est(M,k,r);(big?S.big:S.small).push(e);
 say(r?`${big?'Big':'Small'} net: ${r} of ${k} tagged, so N \u2248 ${M} \u00d7 ${k} \u00f7 ${r} = ${e}.`:`Small net: no tagged fish in ${k}, so there is no estimate. R = 0 means the sample was too small.`)}
/* ---------- scene 5: broken assumptions ---------- */
function judge(d){const B=BREAK[S.ci];if(!B)return;if(d!==B.dir)return say((d==='big'?'Not too big. ':'Not too small. ')+B.why,true);
 S.ok[S.ci]=true;S.ci++;say(`Yes: too ${B.dir}. ${B.why} Here N \u2248 ${est(M,C,B.r)}, but the lake holds ${N}.`)}
/* ---------- drawing ---------- */
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function card(z,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?15:17,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.bad?no():yes();ls.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
function btn(z,t,mood,key){card(z,mood);text(t,z.x+z.w/2,z.y+z.h/2,A.narrow?14:16);zones.push({...z,...key})}
const DRAW={
 mark(y){const g=A.ctx,bh=Math.min(50,(A.H-y)*.13),ly=y,lh=A.H-y-bh-20,L={x:14,y:ly,w:A.W-28,h:lh};K.lake(g,L.x,L.y,L.w,L.h,dk());S.L=L;zones.push({...L,lake:1});
  const at=(p,i)=>{let q=p;if(S.mix&&S.from)q={x:S.from[i].x+(S.to[i].x-S.from[i].x)*S.mix.t,y:S.from[i].y+(S.to[i].y-S.from[i].y)*S.mix.t};return{x:L.x+L.w/2+q.x*L.w*.46,y:L.y+L.h/2+q.y*L.h*.44}};
  const s=Math.max(10,Math.min(18,L.w/34));S.pos.forEach((p,i)=>{const q=at(p,i);K.fish(g,q.x,q.y,s,!!S.tag[i],i%2?1:-1,dk())});
  if(S.net&&(S.phase==='caught'||S.phase==='tagged')){const q0={x:L.x+L.w/2+S.net.x*L.w*.46,y:L.y+L.h/2+S.net.y*L.h*.44};g.strokeStyle=dk()?'#fde68a':'#78350f';g.lineWidth=3;g.setLineDash([5,4]);g.beginPath();g.arc(q0.x,q0.y,Math.min(L.w,L.h)*.2,0,7);g.stroke();g.setLineDash([])}
  if(S.drag){g.strokeStyle=acc();g.lineWidth=3;g.beginPath();g.arc(S.drag.x,S.drag.y,Math.min(L.w,L.h)*.2,0,7);g.stroke()}
  const n=S.pos.filter((_,i)=>S.tag[i]).length;text(`Tagged: ${n}`,L.x+L.w/2,L.y+L.h-14,A.narrow?14:16,txt());
  const steps=[['Cast net','cast'],['Tag 30','tag'],['Release','rel'],['Wait','wait']],w=(A.W-20-18)/4;steps.forEach(([t,k],i)=>{const done=['lake','caught','tagged','released','mixed'].indexOf(S.phase)>i;btn({x:10+i*(w+6),y:A.H-bh-8,w,h:bh},t,done?'ok':'',{act:k})})},
 recap(y){const g=A.ctx,cols=A.narrow?5:8,rows=C/cols,gw=A.W-20,gh=A.H-y-(A.narrow?70:52),cw=gw/cols,ch=Math.min(gh/rows,cw*.9),s=Math.min(cw,ch)*.62;
  for(let i=0;i<C;i++){const z={x:10+(i%cols)*cw+2,y:y+Math.floor(i/cols)*ch+2,w:cw-4,h:ch-4};card(z,S.cnt[i]?'ok':'');K.fish(g,z.x+z.w/2,z.y+z.h*.58,s,NET[i],1,dk());zones.push({...z,fish:i})}
  const r=Object.keys(S.cnt).length,yy=y+rows*ch+20;if(A.narrow){text(`Tagged in the net: R = ${r}`,A.W/2,yy,15,tagc(),'center',800);text(`Caught: C = ${C}     Tagged in the lake: M = ${M}`,A.W/2,yy+22,13,txt(),'center',700)}else text(`Tagged in the net: R = ${r}     Caught: C = ${C}     Tagged in the lake: M = ${M}`,A.W/2,yy+8,16,txt(),'center',800)},
 scale(y){const g=A.ctx,bw=A.W-40,bh=Math.min(36,(A.H-y)*.09),sh=M/S.n,px=A.narrow?14:16;
  const bar=(yy,lab,f,cnt)=>{text(lab,20,yy-12,px,txt(),'left',800);g.fillStyle=dk()?'#334155':'#e2e8f0';K.path(g,20,yy,bw,bh,8);g.fill();g.fillStyle=TAG;K.path(g,20,yy,Math.max(6,bw*Math.min(1,f)),bh,8);g.fill();text(cnt,20+bw-8,yy+bh/2,px,txt(),'right',800)};
  bar(y+24,`Net: ${R} tagged of C = ${C}`,SH,`${SH.toFixed(2)}`);bar(y+24+bh+40,`Lake: ${M} tagged of N = ${S.n}`,sh,`${sh.toFixed(2)}`);
  const ty=y+24+2*bh+90,x0=30,x1=A.W-30,X=v=>x0+(v-40)/(360)*(x1-x0);g.strokeStyle=RULE;g.lineWidth=4;g.beginPath();g.moveTo(x0,ty);g.lineTo(x1,ty);g.stroke();
  [40,100,200,300,400].forEach(v=>{text(String(v),X(v),ty+22,A.narrow?12:13,txt(),'center',700)});
  const hx=X(S.n);g.fillStyle=acc();g.beginPath();g.arc(hx,ty,16,0,7);g.fill();text(`N = ${S.n}`,hx,ty-30,px+2,txt());zones.push({x:x0-20,y:ty-30,w:x1-x0+40,h:60,track:1});
  const fy=ty+52;text(`${R} \u00f7 ${C} = ${M} \u00f7 N   so   N = ${M} \u00d7 ${C} \u00f7 ${R}`,A.W/2,fy,A.narrow?14:17,acc());
  if(S.checked)text(`Counted: ${N} fish`,A.W/2,fy+30,A.narrow?16:19,yes());
  S.X=X;S.x0=x0;S.x1=x1},
 repeat(y){const g=A.ctx,x0=30,x1=A.W-30,X=v=>x0+Math.min(600,v)/600*(x1-x0),rows=[['Small net (20)',S.small],['Big net (80)',S.big]],rh=Math.min(90,(A.H-y-70)/2);
  rows.forEach(([lab,list],k)=>{const yy=y+20+k*rh;text(lab,x0,yy,A.narrow?14:16,txt(),'left',800);g.strokeStyle=RULE;g.lineWidth=2;g.beginPath();g.moveTo(x0,yy+rh*.55);g.lineTo(x1,yy+rh*.55);g.stroke();
   const seen={};list.forEach(e=>{if(e==null)return;const bx=Math.round(X(e)/8);seen[bx]=(seen[bx]||0)+1;g.fillStyle=k?(dk()?'#86efac':OK):TAG;g.beginPath();g.arc(X(e),yy+rh*.55-(seen[bx]-1)*12,6,0,7);g.fill();if(e>600)text('\u2192',x1+10,yy+rh*.55,14,txt())});
   const ok=list.filter(e=>e!=null);if(ok.length)text(`${list.length} surveys: ${Math.min(...ok)} to ${Math.max(...ok)}`,x1,yy,A.narrow?12:14,txt(),'right',700)});
  const by=y+20+2*rh;[0,150,300,450,600].forEach(v=>text(String(v),X(v),by+8,A.narrow?12:13,txt(),'center',700));
  g.strokeStyle=acc();g.lineWidth=2;g.setLineDash([6,4]);g.beginPath();g.moveTo(X(150),y+10);g.lineTo(X(150),by-6);g.stroke();g.setLineDash([]);text('true 150',X(150),by+28,A.narrow?12:14,acc());
  const w=(A.W-30)/2;btn({x:10,y:A.H-52,w,h:44},'Small net survey','',{sv:0});btn({x:20+w,y:A.H-52,w,h:44},'Big net survey','',{sv:1})},
 break(y){const g=A.ctx,B=BREAK[S.ci],px=A.narrow?14:16;
  if(!B){let yy=y+12;BREAK.forEach(b=>{K.wrap(g,b.k,A.W-40,`700 ${px-1}${FONT}`).forEach(r=>{text(r,20,yy,px-1,txt(),'left',700);yy+=px+3});text(`R = ${b.r} of 40, too ${b.dir}: N \u2248 ${est(M,C,b.r)}`,A.W-20,yy+2,px,b.dir==='big'?tagc():acc(),'right',800);yy+=px+20});return}
  const cz={x:10,y,w:A.W-20,h:Math.min(70,(A.H-y)*.2)};card(cz,'on');K.wrap(g,`Problem ${S.ci+1} of 4: ${B.k}`,cz.w-20,`800 ${px}${FONT}`).forEach((r,i)=>text(r,cz.x+12,cz.y+20+i*(px+4),px,txt(),'left',800));
  const cols=10,gy=cz.y+cz.h+12,cw=(A.W-20)/cols,s=Math.min(cw*.7,22);for(let i=0;i<C;i++)K.fish(g,10+(i%cols)*cw+cw/2,gy+Math.floor(i/cols)*s*1.3+s/2,s,S.ok[S.ci]?i<B.r:false,1,dk());
  text('Second catch of 40: how will R change?',A.W/2,gy+4*s*1.3+16,px,txt(),'center',700);
  const w=(A.W-30)/2,bh=Math.min(56,(A.H-y)*.14);btn({x:10,y:A.H-bh-8,w,h:bh},'Too big','',{dir:'big'});btn({x:20+w,y:A.H-bh-8,w,h:bh},'Too small','',{dir:'small'})}};
const OVER={mark:()=>S.phase==='mixed',recap:()=>Object.keys(S.cnt).length>=R,scale:()=>!!S.checked,repeat:()=>S.small.length>=5&&S.big.length>=5,break:()=>S.ci>=BREAK.length};
function ask(k){if(k==='mark')return S.phase==='lake'?'Tap the lake to cast the net.':S.phase==='caught'?'Tag the 30 fish.':S.phase==='tagged'?'Release them.':'Wait for them to mix.';
 if(k==='recap')return'Tap every tagged fish in the second catch.';if(k==='scale')return'Drag N until the lake\u2019s tagged share matches the net\u2019s.';if(k==='repeat')return'Run at least 5 surveys with each net.';return'Will the estimate be too big or too small?'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: capture-recapture',1);text('N = M \u00d7 C \u00f7 R',A.W/2,y+40,A.narrow?24:30,acc());[0,1,2,3,4].forEach(i=>K.fish(g,A.W*(.2+i*.15),y+100,30,i%2===0,1,dk()));return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: tap or drag the net onto the lake, tap fish, drag the N slider ---------- */
const toU=p=>{const L=S.L;return{x:(p.x-L.x-L.w/2)/(L.w*.46),y:(p.y-L.y-L.h/2)/(L.h*.44)}};
function down(p){const k=SCENE[A.step];
 if(k==='scale'){const z=zones.find(r=>r.track&&inside(p,r));if(z){S.slide=true;setN(40+(p.x-S.x0)/(S.x1-S.x0)*360);return true}return false}
 const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.act){({cast:()=>cast({x:0,y:0}),tag,rel:release,wait})[z.act]();return false}
 if(z.lake){if(S.phase==='lake'){S.drag={x:p.x,y:p.y};A.redraw();return true}return say(S.phase==='caught'?'Tag the fish in the net next.':'Use the buttons under the lake for the next stage.',S.phase!=='mixed')}
 if(z.fish!=null)count(z.fish);else if(z.sv!=null)survey(!!z.sv);else if(z.dir)judge(z.dir);return false}
function move(p){if(S.slide){const v=Math.max(40,Math.min(400,Math.round((40+(p.x-S.x0)/(S.x1-S.x0)*360)/10)*10));if(v!==S.n){S.n=v;S.checked=false;A.cv.setAttribute('aria-label',`N = ${v}`);A.redraw()}return}if(S.drag){S.drag={x:p.x,y:p.y};A.redraw()}}
function up(p){if(S.slide){S.slide=false;setN(S.n);return}if(S.drag){S.drag=null;const u=toU(p);cast({x:Math.max(-.6,Math.min(.6,u.x)),y:Math.max(-.6,Math.min(.6,u.y))})}}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='mark'){b('Cast the net',()=>cast({x:0,y:0}));b('Tag the 30 fish',tag);b('Release them',release);b('Wait a few days',wait)}
 if(k==='recap'&&Object.keys(S.cnt).length<R)b('Count the next tagged fish',nextTag);
 if(k==='scale'){b('N \u2212 50',()=>setN(S.n-50));b('N \u2212 10',()=>setN(S.n-10));b('N + 10',()=>setN(S.n+10));b('N + 50',()=>setN(S.n+50));b('Count every fish',countAll)}
 if(k==='repeat'){b('Small net survey (20 fish)',()=>survey(false));b('Big net survey (80 fish)',()=>survey(true))}
 if(k==='break'&&S.ci<BREAK.length){b('Too big',()=>judge('big'));b('Too small',()=>judge('small'))}}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;for(const k in S)delete S[k];
 Object.assign(S,{pos:spots(5,N),tag:{},caught:[],net:null,phase:'lake',mix:null,drag:null,cnt:{},n:60,checked:false,slide:false,small:[],big:[],rs:K.rng(7),rb:K.rng(11),ci:0,ok:{},msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Mark and release',p:INTRO[0],task:'Catch, tag, release and mix',show:()=>demo(0,[()=>cast({x:.2,y:-.1}),()=>tag(),()=>release(),()=>wait()],800),go:()=>open(0)},
{h:'The second catch',p:INTRO[1],predict:{q:'30 fish are tagged. Later 40 are caught and 8 have tags. About how many fish are in the lake?',opts:['About 70','About 150'],ans:1},task:'Count the tagged fish',
 show:()=>demo(1,[...Array(R)].map(()=>()=>nextTag()),480),go:()=>open(1)},
{h:'Match the shares',p:INTRO[2],task:'Find N, then count every fish',show:()=>demo(2,[()=>setN(100),()=>setN(200),()=>setN(150),()=>countAll()],700),go:()=>open(2)},
{h:'Run it again',p:INTRO[3],predict:{q:'Which net gives estimates closer together?',opts:['The small net: fewer fish to count','The big net'],ans:1},task:'Run 5 surveys with each net',
 show:()=>demo(3,[0,1,0,1,0,1,0,1,0,1].map(b=>()=>survey(!!b)),420),go:()=>open(3)},
{h:'When it goes wrong',p:INTRO[4],predict:{q:'Some tags fall off before the second catch. The estimate will be\u2026',opts:['too small','too big'],ans:1},task:'Judge all four problems',
 show:()=>demo(4,BREAK.map(B=>()=>judge(B.dir)),900),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Capture-recapture lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
