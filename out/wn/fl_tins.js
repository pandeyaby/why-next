/* Flagship – Making marks to show how many (Maths, ages 3-4). Five scenes and a challenge: tap each duck to make one
   mark for it; sort notes that do or do not show 3 cakes (lines, dots and ticks all work, a scribble or one big picture
   does not); play Hughes's tins game (mark each lid, the tins are closed and mixed, then the marks find the tin with 3);
   touch and count Sam's park marks to read them back; and fix Ben's notes by matching each thing to a mark.
   Not flagfing (fingers), flagcount (counting objects) or a tally-chart lab. Pictures and data: tins_art.js. */
(()=>{const K=TINSKIT,{INK,PALE,GOOD,WRONG,EDGE,SEL,FONT,NOTES,TINS,MIX,PARK,FIX,ASKS,INTRO,ALT,DONE}=K;
/* reply for a wrong challenge pick, naming the slip */
function reply(tag){let m=K.SLIP[tag]||'Make one mark for each thing, then touch and count the marks to read them.';
 if(tag==='one')m='One picture for all of them does not say how many. Make one mark for each thing.';
 if(tag==='scrib')m='A scribble has no marks you can count, so it cannot say how many.';
 if(tag==='twice')m='Two marks for one thing makes too many. One mark for each thing, no more.';
 return m}
VIS.reg('flagtins',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qi=-1,run=0,hot=[];const S={};
const SCN=['ducks','notes','tins','park','fix','quiz'],POND=[[.2,.62],[.42,.48],[.62,.66],[.8,.5]];
const BOX=['Shows 3 cakes','Does not show 3'];
const night=()=>A.col.dark,ink=()=>night()?PALE:INK,ok=()=>night()?'#86efac':GOOD,bad=()=>night()?'#fca5a5':WRONG,pen=()=>night()?'#e2e8f0':'#1e293b';
const within=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h,plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
/* every action: tell the child, describe the canvas, redraw, test the task */
function tell(msg,slip){S.msg=msg;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---------- scene 1: one mark for each duck ---------- */
function duck(i){if(S.duck[i])return tell(`You made a mark for duck ${i+1} already. One mark for each duck.`,true);
 S.duck[i]=1;const n=Object.keys(S.duck).length;tell(n<4?`Mark ${n} for duck ${i+1}. Tap a duck with no mark.`:'4 ducks and 4 marks. Every duck has its mark.')}
/* ---------- scene 2: which notes show 3 cakes? ---------- */
function choose(i){if(S.put[i]!=null)return tell(`The note with ${NOTES[i].t} is in a box already.`,true);S.sel=i;tell(`The note with ${NOTES[i].t}: which box?`)}
function file(i,b){if(i==null)return tell('Tap a note first, then a box.',true);S.sel=null;const N=NOTES[i],want=N.ok?0:1;
 if(b!==want){if(N.ok)return tell(`${N.t} do show 3: one ${N.k==='dot'?'dot':N.k==='tick'?'tick':'line'} for each cake. Any mark works.`,true);
  return tell(N.why==='more'?'4 lines is one too many for 3 cakes. Count the marks.':N.why==='one'?'One big cake is one picture, not a mark for each cake.':'A scribble has no marks to count, so it does not show 3.',true)}
 S.put[i]=b;tell(b?`Yes: ${N.t} does not show 3.`:`Yes: ${N.t}, one for each cake.`)}
/* ---------- scene 3: the tins game ---------- */
function lid(i){if(S.stage!=='mark')return tell('The tins are closed now. Find the tin with 3 bricks.',true);
 if(S.lid[i]>=5)return tell('That lid is full. Tap Clear to start that lid again.',true);S.lid[i]++;tell(`${TINS[i].c} lid: ${plural(S.lid[i],'mark')}.`)}
function wipe(i){if(S.stage!=='mark')return;S.lid[i]=0;tell(`The ${TINS[i].c} lid is clear.`)}
function shut(){if(S.stage!=='mark')return;const off=TINS.findIndex((T,i)=>S.lid[i]!==T.n);
 if(off>=0){const T=TINS[off];return tell(`The ${T.c} tin has ${plural(T.n,'brick')}, but its lid has ${plural(S.lid[off],'mark')}. One mark for each brick.`,true)}
 S.stage='shut';tell('The tins are closed and mixed up, and they all look the same. Which tin has 3 bricks?')}
function peek(pos){if(S.stage==='mark')return tell('Mark every lid first, then close the tins.',true);if(S.stage==='found')return;const i=MIX[pos],T=TINS[i];
 if(T.n!==3)return tell(`This lid has ${plural(S.lid[i],'mark')}, so there ${T.n===1?'is 1 brick':'are '+T.n+' bricks'} inside. Look for the lid with 3 marks.`,true);
 S.stage='found';S.open=pos;tell('Yes! 3 marks on the lid, 3 bricks inside. The marks remembered for you.')}
/* ---------- scene 4: read Sam's marks back ---------- */
function touch(j){const P=PARK[S.at];if(!P)return;if(S.seen.includes(j))return tell('You counted that mark already. Touch each mark once.',true);S.seen.push(j);tell(`${S.seen.length}`)}
function say(v){const P=PARK[S.at];if(!P)return;
 if(v!==P.n)return tell(v>P.n?`That is more than the marks. Touch each mark once and count again.`:`Some marks were missed. Touch each mark once and count again.`,true);
 S.got[S.at]=v;S.at++;S.seen=[];tell(`Yes: ${plural(v,P.k)}.`+(S.at<PARK.length?' Now count the dog marks.':' You read both notes.'))}
/* ---------- scene 5: fix Ben's notes ---------- */
function bump(i,d){const F=FIX[i],was=S.has[i];if(was+d<0||was+d>7)return;S.has[i]+=d;const now=S.has[i];
 if(now===F.n)return tell(`Now ${plural(F.n,F.k)} and ${plural(now,'mark')}: one for each.`);
 tell(`${plural(now,'mark')} for ${plural(F.n,F.k)}: ${now>F.n?'too many marks':'too few marks'}.`,Math.abs(now-F.n)>Math.abs(was-F.n))}
/* ---------- drawing ---------- */
function word(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||ink();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function paper(z,tone){const g=A.ctx,D=night();g.fillStyle=tone==='ok'?(D?'#14532d':'#dcfce7'):tone==='no'?(D?'#450a0a':'#fee2e2'):tone==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.rr(g,z.x,z.y,z.w,z.h,14);g.fill();g.lineWidth=tone?3:1.5;g.strokeStyle=tone==='ok'?GOOD:tone==='no'?WRONG:tone==='on'?SEL:EDGE;g.stroke()}
function banner(t,won){const g=A.ctx,D=night(),px=A.narrow?17:19,f=`800 ${px}${FONT}`,rows=K.fit(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.rr(g,10,8,A.W-20,h,14);g.fill();g.strokeStyle=won?GOOD:EDGE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.msg&&!won){const mf=`700 ${px-1}${FONT}`,ls=K.fit(g,S.msg,A.W-32,mf).slice(0,3);g.font=mf;g.fillStyle=S.slip?bad():ok();ls.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
/* n marks of one kind in a row (wrapping), inside z; returns the spots */
function marks(k,n,z,col,s){const per=Math.max(1,Math.floor((z.w-8)/(s*1.1))),rows=Math.ceil(n/per),spots=[];for(let j=0;j<n;j++){const r=Math.floor(j/per),inRow=Math.min(per,n-r*per),x=z.x+z.w/2+((j%per)-(inRow-1)/2)*s*1.1,y=z.y+z.h/2+(r-(rows-1)/2)*s*1.2;K.mark(A.ctx,k,x,y,s,col);spots.push({x,y})}return spots}
const DRAW={
 ducks(y){const g=A.ctx,D=night(),ph=(A.H-y)*.58,pw=A.W-20;g.fillStyle=D?'#0c4a6e':'#bae6fd';g.beginPath();g.ellipse(10+pw/2,y+ph/2,pw/2,ph/2-4,0,0,7);g.fill();
  const s=Math.min(pw*.2,ph*.42);POND.forEach(([fx,fy],i)=>{const x=10+pw*fx,yy=y+ph*fy-s*.2;K.pic(g,'duck',x,yy,s);if(S.duck[i])word('\u2713',x+s*.45,yy-s*.45,22,D?'#86efac':GOOD);hot.push({x:x-s*.6,y:yy-s*.6,w:s*1.2,h:s*1.2,duck:i})});
  const z={x:A.W*.18,y:y+ph+12,w:A.W*.64,h:A.H-y-ph-22};paper(z,Object.keys(S.duck).length===4?'ok':'');word('My note:',z.x+12,z.y+18,A.narrow?15:17,ink(),'left');
  marks('line',Object.keys(S.duck).length,{x:z.x,y:z.y+14,w:z.w,h:z.h-14},pen(),Math.min(40,z.h*.5))},
 notes(y){const g=A.ctx,cols=A.narrow?2:3,bh=Math.min(120,(A.H-y)*.3),top=A.H-y-bh-24,rows=Math.ceil(6/cols),gw=(A.W-20-(cols-1)*8)/cols,gh=(top-(rows-1)*8)/rows;
  word('3 cakes:',A.W/2-62,y+12,A.narrow?15:17,ink(),'right');[0,1,2].forEach(j=>K.pic(g,'cake',A.W/2-36+j*36,y+12,28));y+=18;
  NOTES.forEach((N,i)=>{if(S.put[i]!=null)return;const z0={x:10+(i%cols)*(gw+8),y:y+14+Math.floor(i/cols)*(gh+8),w:gw,h:gh-14},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-gw/2,y:S.drag.y-z0.h/2}:z0;
   paper(z,S.sel===i?'on':'');if(N.k==='scrib')K.scribble(g,z.x+14,z.y+z.h*.25,z.w-28,z.h*.5,pen());else if(N.k==='cake')K.pic(g,'cake',z.x+z.w/2,z.y+z.h/2,Math.min(z.w,z.h)*.7);else marks(N.k,N.n,z,pen(),Math.min(34,z.h*.5));hot.push({...z0,note:i})});
  BOX.forEach((t,b)=>{const z={x:10+b*((A.W-30)/2+10),y:A.H-bh-10,w:(A.W-30)/2,h:bh};paper(z,b?'no':'ok');word(t,z.x+z.w/2,z.y+18,A.narrow?14:16);
   let n=0;NOTES.forEach((N,i)=>{if(S.put[i]===b){const zz={x:z.x+6+(n%3)*(z.w-12)/3,y:z.y+34+Math.floor(n/3)*36,w:(z.w-12)/3-4,h:32};n++;if(N.k==='scrib')K.scribble(g,zz.x+4,zz.y+6,zz.w-8,zz.h-12,pen());else if(N.k==='cake')K.pic(g,'cake',zz.x+zz.w/2,zz.y+zz.h/2,24);else marks(N.k,N.n,zz,pen(),Math.min(14,(zz.w-8)/4.6))}});hot.push({...z,box:b})})},
 tins(y){const g=A.ctx,D=night(),w=(A.W-40)/3,th=Math.min((A.H-y)*.42,w*1.1),lh=Math.min(64,(A.H-y)*.17),ty=y+lh+20;
  [0,1,2].forEach(pos=>{const i=S.stage==='mark'?pos:MIX[pos],T=TINS[i],x=10+pos*(w+10),lz={x,y,w,h:lh};
   paper(lz,S.stage==='found'&&S.open===pos?'ok':'');marks('line',S.lid[i],lz,pen(),Math.min(30,lh*.55,(w-12)/5.6));hot.push({...lz,lid:pos});
   const shut=S.stage!=='mark'&&!(S.stage==='found'&&S.open===pos);K.tin(g,x+w*.08,ty,w*.84,th,shut?(D?'#475569':'#64748b'):T.col,!shut,T.n);hot.push({x,y:ty,w,h:th,tin:pos});
   word(S.stage==='mark'?`${T.c}: ${plural(T.n,'brick')}`:`tin ${pos+1}`,x+w/2,ty+th+16,A.narrow?13:16)});
  if(S.stage==='mark'){const z={x:A.W/2-Math.min(140,A.W*.3),y:ty+th+34,w:Math.min(280,A.W*.6),h:Math.min(58,A.H-ty-th-44)};paper(z,'on');word('Close and mix',z.x+z.w/2,z.y+z.h/2,A.narrow?18:22);hot.push({...z,shut:1})}},
 park(y){const g=A.ctx,ch=Math.min(60,(A.H-y)*.15),nh=(A.H-y-ch-40)/2;
  PARK.forEach((P,i)=>{const z={x:10,y:y+i*(nh+8),w:A.W-20,h:nh};paper(z,S.got[i]!=null?'ok':i===S.at?'on':'');K.pic(g,P.k,z.x+34,z.y+z.h/2,Math.min(48,z.h*.6));
   const sp=marks(P.m,P.n,{x:z.x+70,y:z.y,w:z.w-140,h:z.h},pen(),Math.min(44,z.h*.5));
   sp.forEach((s,j)=>{const n=i===S.at?S.seen.indexOf(j):-1;if(n>=0)word(String(n+1),s.x,s.y-Math.min(30,z.h*.36),16,night()?'#93c5fd':SEL);if(i===S.at)hot.push({x:s.x-22,y:s.y-26,w:44,h:52,dot:j})});
   if(S.got[i]!=null)word(String(S.got[i]),z.x+z.w-34,z.y+z.h/2,30,ok())});
  if(S.at<PARK.length){const n=5,gap=8,w=(A.W-20-(n-1)*gap)/n;for(let v=1;v<=n;v++){const z={x:10+(v-1)*(w+gap),y:A.H-ch-10,w,h:ch};paper(z,'');word(String(v),z.x+w/2,z.y+ch/2,A.narrow?22:26);hot.push({...z,num:v})}}},
 fix(y){const g=A.ctx,nh=(A.H-y-16)/2;
  FIX.forEach((F,i)=>{const z={x:10,y:y+i*(nh+8),w:A.W-20,h:nh-8},done=S.has[i]===F.n;paper(z,done?'ok':'');const s=Math.min(36,(z.w-130)/7.5,z.h*.3),top=z.y+z.h*.3,low=z.y+z.h*.72,x0=z.x+16+s/2;
   for(let j=0;j<Math.max(F.n,S.has[i]);j++){const x=x0+j*s*1.15;if(j<F.n)K.pic(g,F.k,x,top,s);if(j<S.has[i])K.mark(g,'line',x,low,s*.8,pen());
    if(j<F.n&&j<S.has[i]){g.strokeStyle=night()?'#93c5fd':SEL;g.lineWidth=1.5;g.setLineDash([4,4]);g.beginPath();g.moveTo(x,top+s*.45);g.lineTo(x,low-s*.45);g.stroke();g.setLineDash([])}
    else{g.strokeStyle=bad();g.lineWidth=3;g.beginPath();g.arc(x,j<F.n?top:low,s*.6,0,7);g.stroke()}}
   const bw=48,bx=z.x+z.w-bw*2-18;[['+',1],['\u2212',-1]].forEach(([t,d],k)=>{const b={x:bx+k*(bw+6),y:z.y+z.h/2-bw/2,w:bw,h:bw};paper(b,'on');word(t,b.x+bw/2,b.y+bw/2,28);hot.push({...b,fix:i,d})})})}};
const FINISHED={ducks:()=>Object.keys(S.duck).length===4,notes:()=>Object.keys(S.put).length===NOTES.length,tins:()=>S.stage==='found',park:()=>S.at>=PARK.length,fix:()=>FIX.every((F,i)=>S.has[i]===F.n)};
function prompt(k){if(k==='ducks')return'Tap each duck once to make its mark.';if(k==='notes')return'Which notes show 3 cakes?';
 if(k==='tins')return S.stage==='mark'?'Tap each lid: one mark for each brick in its tin.':'Which tin has 3 bricks? Use the marks.';
 if(k==='park')return S.at===0?'How many birds did Sam see? Touch each mark, then tap the number.':'How many dogs did Sam see?';return'Match each thing to a mark. Add or rub out marks.'}
function draw(){const g=A.ctx,k=SCN[A.step];hot=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: marks that show how many',1),s=Math.min(A.W*.16,(A.H-y)*.35);[0,1,2].forEach(j=>K.mark(g,'line',A.W*(.38+j*.12),y+s,s,pen()));return}
 const won=FINISHED[k]();DRAW[k](banner(won?DONE[A.step]:prompt(k),won));A.fx.draw(g)}
/* ---------- pointer: tap anything; drag notes into a box ---------- */
function find(p,key){return[...hot].reverse().find(r=>r[key]!=null&&within(p,r))}
function down(p){const k=SCN[A.step];
 if(k==='notes'){const z=find(p,'note');if(z){S.drag={i:z.note,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=find(p,'box');if(b)file(S.sel,b.box);return false}
 const z=[...hot].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.duck!=null)duck(z.duck);else if(z.lid!=null){if(S.stage==='mark')lid(z.lid);else peek(z.lid)}else if(z.tin!=null){if(S.stage==='mark')lid(z.tin);else peek(z.tin)}
 else if(z.shut)shut();else if(z.dot!=null)touch(z.dot);else if(z.num!=null)say(z.num);else if(z.fix!=null)bump(z.fix,z.d);return false}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const moved=Math.hypot(p.x-d.x0,p.y-d.y0)>12,b=find(p,'box');if(moved&&b)file(d.i,b.box);else if(!moved)choose(d.i);else A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){if(!ctl)return;ctl.innerHTML='';const k=SCN[A.step],b=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);e.onclick=f};
 if(k==='ducks')POND.forEach((_,i)=>b(`Mark duck ${i+1}`,()=>duck(i),!!S.duck[i]));
 if(k==='notes'){NOTES.forEach((N,i)=>{if(S.put[i]==null)b(`Note: ${N.t}`,()=>choose(i),S.sel===i)});if(Object.keys(S.put).length<NOTES.length)BOX.forEach((t,j)=>b(`Put in: ${t}`,()=>file(S.sel,j)))}
 if(k==='tins'){if(S.stage==='mark'){TINS.forEach((T,i)=>{b(`Mark the ${T.c} lid`,()=>lid(i));b(`Clear the ${T.c} lid`,()=>wipe(i))});b('Close and mix the tins',shut)}
  else if(S.stage==='shut')[0,1,2].forEach(pos=>b(`Open tin ${pos+1} (lid: ${plural(S.lid[MIX[pos]],'mark')})`,()=>peek(pos)))}
 if(k==='park'&&S.at<PARK.length){const P=PARK[S.at];for(let j=0;j<P.n;j++)if(!S.seen.includes(j))b(`Touch ${P.k} mark ${j+1}`,()=>touch(j));[1,2,3,4,5].forEach(v=>b(`${plural(v,P.k)}`,()=>say(v)))}
 if(k==='fix')FIX.forEach((F,i)=>{b(`Add a mark to the ${F.k} note`,()=>bump(i,1));b(`Rub out a mark on the ${F.k} note`,()=>bump(i,-1))})}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=ASKS[qi%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qi+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}.`:reply(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(msg)}
/* ---------- steps ---------- */
function reset(){run++;for(const k in S)delete S[k];
 Object.assign(S,{duck:{},put:{},sel:null,drag:null,stage:'mark',lid:[0,0,0],open:null,at:0,seen:[],got:[null,null],has:FIX.map(F=>F.had),msg:null,slip:false,check:()=>{}})}
function enter(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCN[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'One mark for each',p:INTRO[0],predict:{q:'Mia drew one big duck for all the ducks. Does her note show how many ducks?',opts:['Yes: it shows ducks','No: it needs a mark for each duck'],ans:1},task:'Make a mark for every duck',
 show:()=>play(0,[0,1,2,3].map(i=>()=>duck(i)),500),go:()=>enter(0)},
{h:'Any mark will do',p:INTRO[1],predict:{q:'Lines, dots or ticks: which kind of mark can show 3 cakes?',opts:['Only lines','Any kind, if there are 3'],ans:1},task:'Sort all six notes',
 show:()=>play(1,NOTES.flatMap((N,i)=>[()=>choose(i),()=>file(i,N.ok?0:1)]),320),go:()=>enter(1)},
{h:'The tins game',p:INTRO[2],predict:{q:'The tins are closed and look the same. Can you find the tin with 3 bricks?',opts:['No: open every tin','Yes: the marks on the lids tell you'],ans:1},task:'Mark the lids, then find 3',
 show:()=>play(2,[()=>lid(0),()=>lid(0),()=>lid(1),()=>lid(1),()=>lid(1),()=>lid(2),()=>shut(),()=>peek(MIX.indexOf(1))],420),go:()=>enter(2)},
{h:'Read the marks back',p:INTRO[3],task:'Count both of Sam\u2019s notes',show:()=>play(3,[0,1,2,3].map(j=>()=>touch(j)).concat([()=>say(4)],[0,1,2].map(j=>()=>touch(j)),[()=>say(3)]),380),go:()=>enter(3)},
{h:'Too many or too few?',p:INTRO[4],task:'Fix both of Ben\u2019s notes',show:()=>play(4,[()=>bump(0,1),()=>bump(1,-1)],900),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.35,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Making marks lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});controls()}}).start()})})();
