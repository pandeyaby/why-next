/* Flagship – Human life stages: growing up and growing older (Science, ages 9-10; NC Year 5 Animals including humans).
   Five scenes: drag along a WHO growth chart and read heights at 0, 1, 10 and 18 (25 cm in the first year, about 6 cm
   a year after, then growth stops); read adult height at 20, 50 and 80 (it stays, then shrinks a little); compare girls
   and boys at 12 and 15 (girls' spurt comes first); put six friends on a puberty age line with the NHS usual ranges;
   and place seven changes on the six life stages. Distinct from flaglifest (ages 6-7: ordering stages and animal
   young). Every drag or tap has a button twin and every result is read out. Data and sources: growup_art.js. */
(()=>{const {HUE,FONT,GIRL,BOY,OLD,WOMAN,MAN,READ,READOLD,READSPURT,FRIENDS,BANDS,STAGES,CARDS,HEAD,TELL,WON,QS,slipFor}=HLKIT;
VIS.reg('flaggrowup',c=>{
let A,row,chal,qi=-1,gen=0,grab=null,box=null,hot=[];const V={};
const PARTS=['grow','stop','spurt','start','changes','chal'];
const col=k=>HUE[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const part=()=>PARTS[A.step];
/* the chart for each chart scene: ages shown, height range, the two series, the ages to read */
const CH={grow:{a0:0,a1:18,h0:40,h1:180,ages:null,s:[GIRL,BOY],names:['Girls','Boys'],read:READ},
 stop:{a0:20,a1:80,h0:140,h1:180,ages:OLD,s:[WOMAN,MAN],names:['Women','Men'],read:READOLD},
 spurt:{a0:8,a1:18,h0:120,h1:180,ages:null,s:[GIRL,BOY],names:['Girls','Boys'],read:READSPURT}};
const hAt=(C,k,a)=>C.ages?C.s[k][C.ages.indexOf(a)]:C.s[k][a],stepOf=C=>C.ages?10:1;
/* say it, show it, label the canvas, then see if the task is done */
function report(t,wrong){V.msg=t;V.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();V.check()}
/* ---- chart scenes: the age marker settles on an age ---- */
function setAge(a){const C=CH[part()],s=stepOf(C);V.age=Math.max(C.a0,Math.min(C.a1,Math.round((a-C.a0)/s)*s+C.a0));const g=hAt(C,0,V.age),b=hAt(C,1,V.age),n=C.names;
 if(C.read.includes(V.age))V.got[V.age]=1;let m=`Age ${V.age}: ${n[0].toLowerCase()} about ${g} cm, ${n[1].toLowerCase()} about ${b} cm.`;
 if(part()==='grow'&&V.age>0)m+=` Grew about ${Math.round((GIRL[V.age]-GIRL[V.age-1]+BOY[V.age]-BOY[V.age-1])/2)} cm in that year.`;
 if(part()==='stop'&&V.age>=60)m+=` ${g<163?`${163-g} cm shorter than at 30 for women, `:''}${176-b} cm for men.`;
 if(part()==='spurt')m+=g>b?' Girls are taller on average.':g<b?' Boys are taller on average.':' About the same.';
 report(m)}
/* ---- puberty age line ---- */
function friend(i){const [n,girl,age]=FRIENDS[i],[lo,hi]=BANDS[girl?0:1];V.placed[i]=1;V.sel=i;let m;
 if(age<0){m=`${n} is 15 with no signs yet. Boys usually start by 14, so it is worth a check with a doctor. Most are fine, just later.`;return report(m,true)}
 report(`${n} started at ${age}. ${girl?'Girls':'Boys'} usually start between ${lo} and ${hi}, so ${age} is in the usual range.`)}
/* ---- life stages: pick a card, then a stage ---- */
function pickCard(i){if(V.done[i])return;V.card=i;V.msg=`Picked: ${CARDS[i][0]}. Now tap its stage.`;V.wrong=false;c.say(V.msg);A.cv.setAttribute('aria-label',V.msg);A.sound.tick();controls();A.redraw()}
function putOn(st){const i=V.card;if(i==null){V.msg='Tap a change first, then its stage.';V.wrong=true;c.say(V.msg);return A.redraw()}const [t,right,why]=CARDS[i];let m;
 if(st===right){V.done[i]=1;V.card=null;return report(`\u2713 ${t}: ${STAGES[st][0].toLowerCase()} (${STAGES[st][1]}). ${Object.keys(V.done).length} of ${CARDS.length} placed.`)}
 m=`Not ${STAGES[st][0].toLowerCase()}. ${why}`;report(m,true)}
/* ---- drawing ---- */
function slab(r,fill,line,w){A.paint.rrect(r.x,r.y,r.w,r.h,10);K().fillStyle=fill;K().fill();if(line){K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}}
function word(t,x,y,px,ink,al,wt){const k=K();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=ink||col('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function split(t,w,px){const k=K(),rows=[];k.font=`700 ${px}${FONT}`;for(const s of t.split(' ')){const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)}return rows}
function banner(t,won){const px=A.narrow?15:17,rows=split(t,A.W-40,px),h=rows.length*(px+6)+14;slab({x:8,y:6,w:A.W-16,h},won?col('okbg'):col('card'),won?col('ok'):col('edge'),won?3:1.5);
 rows.forEach((r,i)=>word(r,20,13+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(V.msg&&!won){split(V.msg,A.W-30,px-2).slice(0,3).forEach(r=>{word(r,14,y+px/2,px-2,V.wrong?col('bad'):col('ok'));y+=px+2});y+=6}return y}
function chart(y){const C=CH[part()],k=K(),r={x:50,y:y+22,w:A.W-66,h:A.H-y-112};r.px=a=>r.x+(a-C.a0)/(C.a1-C.a0)*r.w;r.py=h=>r.y+r.h-(h-C.h0)/(C.h1-C.h0)*r.h;r.va=p=>C.a0+(p.x-r.x)/r.w*(C.a1-C.a0);
 slab(r,col('card'),col('edge'),1);k.lineWidth=1;const as=C.ages||Array.from({length:C.a1-C.a0+1},(_,i)=>C.a0+i),lab=C.a1-C.a0>12?2:1;
 as.forEach((a,i)=>{k.strokeStyle=col('grid');k.beginPath();k.moveTo(r.px(a),r.y);k.lineTo(r.px(a),r.y+r.h);k.stroke();if(C.ages||a%lab===0)word(String(a),r.px(a),r.y+r.h+12,12,col('dim'),'center',600)});
 for(let h=C.h0;h<=C.h1;h+=C.h1-C.h0>80?20:10){k.beginPath();k.moveTo(r.x,r.py(h));k.lineTo(r.x+r.w,r.py(h));k.stroke();word(String(h),r.x-6,r.py(h),12,col('dim'),'right',600)}
 word('age (years)',r.x+r.w,r.y+r.h+28,13,col('dim'),'right',800);word('height (cm)',r.x,r.y-11,13,col('dim'),'left',800);
 C.s.forEach((S,j)=>{const ink=col(j?'boy':'girl');k.strokeStyle=ink;k.lineWidth=4;k.setLineDash(j?[10,6]:[]);k.beginPath();as.forEach((a,i)=>{const X=r.px(a),Y=r.py(hAt(C,j,a));i?k.lineTo(X,Y):k.moveTo(X,Y)});k.stroke();k.setLineDash([]);
  word(`${C.names[j]}${j?' (dashed)':''}`,r.x+r.w-10,r.y+r.h-34+j*20,14,ink,'right',800)});
 const X=r.px(V.age);k.strokeStyle=col('mark');k.lineWidth=3;k.beginPath();k.moveTo(X,r.y);k.lineTo(X,r.y+r.h);k.stroke();
 [0,1].forEach(j=>{k.beginPath();k.arc(X,r.py(hAt(C,j,V.age)),7,0,7);k.fillStyle=col(j?'boy':'girl');k.fill()});
 box=r;hot.push({...r,chart:1});
 let yy=r.y+r.h+46;const got=C.read.map(a=>`${V.got[a]?'\u2713':'\u25CB'} ${a}`).join('   ');word(`Ages to read: ${got}`,14,yy,A.narrow?14:16,null,'left',800);
 word(`Age ${V.age}: ${C.names[0]} ${hAt(C,0,V.age)} cm, ${C.names[1]} ${hAt(C,1,V.age)} cm`,14,yy+22,A.narrow?14:16,col('mark'),'left',800)}
const SCENE={grow:chart,stop:chart,spurt:chart,
 start(y){const k=K(),r={x:24,y:y+30,w:A.W-48},a0=6,a1=16,px=a=>r.x+(a-a0)/(a1-a0)*r.w,rowH=34;
  BANDS.forEach(([lo,hi],j)=>{const by=r.y+j*rowH;slab({x:px(lo),y:by,w:px(hi)-px(lo),h:24},col('band'),col(j?'boy':'girl'),2);word(`${j?'Boys':'Girls'} usually ${lo}–${hi}`,px(lo)+6,by+12,13,col('ink'),'left',800)});
  const ly=r.y+2*rowH+8;k.strokeStyle=col('edge');k.lineWidth=2;k.beginPath();k.moveTo(r.x,ly);k.lineTo(r.x+r.w,ly);k.stroke();
  for(let a=a0;a<=a1;a++){k.beginPath();k.moveTo(px(a),ly-5);k.lineTo(px(a),ly+5);k.stroke();word(String(a),px(a),ly+16,12,col('dim'),'center',600)}
  FRIENDS.forEach(([n,g,age],i)=>{if(!V.placed[i])return;const X=px(age<0?15:age);k.beginPath();k.arc(X,ly,8,0,7);k.fillStyle=col(g?'girl':'boy');k.fill();
   A.paint.label(age<0?`${n}: none at 15`:`${n} ${age}`,X,ly+40+(i%3)*22,{bg:col(g?'girl':'boy'),col:col('card'),font:`800 12${FONT}`})});
  const cols=A.narrow?3:6,gap=8,bw=(A.W-28-gap*(cols-1))/cols,bh=50,ty=A.H-(bh+gap)*Math.ceil(FRIENDS.length/cols)-6;
  FRIENDS.forEach(([n,g,age],i)=>{const b={x:14+(i%cols)*(bw+gap),y:ty+Math.floor(i/cols)*(bh+gap),w:bw,h:bh},on=V.placed[i];slab(b,on?col('okbg'):col('card'),on?col('ok'):col(g?'girl':'boy'),on?3:2);
   word(n,b.x+bw/2,b.y+17,15,null,'center',800);word(`${g?'girl':'boy'} ${on?'\u2713':''}`,b.x+bw/2,b.y+36,12,col('dim'),'center',700);hot.push({...b,fr:i})})},
 changes(y){const n=STAGES.length,cols=A.narrow?3:6,gap=8,sw=(A.W-28-gap*(cols-1))/cols,sh=58;
  STAGES.forEach(([name,ages],i)=>{const b={x:14+(i%cols)*(sw+gap),y:y+4+Math.floor(i/cols)*(sh+gap),w:sw,h:sh},here=CARDS.filter((c2,j)=>V.done[j]&&c2[1]===i).length;
   slab(b,col('card'),V.card!=null?col('mark'):col('edge'),V.card!=null?3:2);word(name,b.x+sw/2,b.y+18,A.narrow?13:15,null,'center',800);word(`${ages}${here?`  \u2713${here}`:''}`,b.x+sw/2,b.y+40,12,here?col('ok'):col('dim'),'center',700);hot.push({...b,st:i})});
  const top=y+4+Math.ceil(n/cols)*(sh+gap)+10,cc=A.narrow?2:3,cw=(A.W-28-gap*(cc-1))/cc,ch=46;
  CARDS.forEach(([t],i)=>{const b={x:14+(i%cc)*(cw+gap),y:top+Math.floor(i/cc)*(ch+gap),w:cw,h:ch},d=V.done[i],on=V.card===i;
   slab(b,d?col('okbg'):on?col('band'):col('card'),d?col('ok'):on?col('mark'):col('edge'),on?4:2);split(t,cw-14,13).slice(0,2).forEach((s,j,a)=>word(s,b.x+cw/2,b.y+ch/2+(j-(a.length-1)/2)*16,13,null,'center',800));if(!d)hot.push({...b,card:i})})}};
const DONE={grow:()=>READ.every(a=>V.got[a]),stop:()=>READOLD.every(a=>V.got[a]),spurt:()=>READSPURT.every(a=>V.got[a]),start:()=>FRIENDS.every((_,i)=>V.placed[i]),changes:()=>CARDS.every((_,i)=>V.done[i])};
function render(){hot=[];box=null;K().fillStyle=col('back');K().fillRect(0,0,A.W,A.H);const p=part();
 if(p==='chal'){const y=banner('Challenge: grow fast as a baby, change at puberty, stop as an adult, change again when old.',1);word('0 \u2192 1 \u2192 3 \u2192 10 \u2192 20 \u2192 65',A.W/2,y+(A.H-y)/2,A.narrow?22:32,col('mark'),'center',800);return}
 const won=DONE[p]();SCENE[p](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: drag on a chart moves the age marker; tap a friend, a card or a stage */
function down(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;if(z.fr!=null){friend(z.fr);return false}if(z.card!=null){pickCard(z.card);return false}if(z.st!=null){putOn(z.st);return false}
 if(z.chart){grab=1;move(p);return true}return false}
function move(p){if(!grab||!box)return;const C=CH[part()];V.age=Math.max(C.a0,Math.min(C.a1,Math.round((box.va(p)-C.a0)/stepOf(C))*stepOf(C)+C.a0));A.redraw()}
function up(){if(!grab)return;grab=null;setAge(V.age)}
/* buttons for everything the canvas does */
function controls(){if(!row)return;row.innerHTML='';const p=part(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(CH[p]){const s=stepOf(CH[p]);b(`${s} year${s>1?'s':''} younger`,()=>setAge(V.age-s));b(`${s} year${s>1?'s':''} older`,()=>setAge(V.age+s));CH[p].read.forEach(a=>b(`Go to ${a}`,()=>setAge(a)))}
 if(p==='start')FRIENDS.forEach(([n],i)=>b(`Place ${n}`,()=>friend(i)));
 if(p==='changes'){if(V.card==null)CARDS.forEach(([t],i)=>{if(!V.done[i])b(t,()=>pickCard(i))});else STAGES.forEach(([n],i)=>b(`Put on ${n}`,()=>putOn(i)))}}
/* challenge */
function nextQ(){qi++;const Q=QS[qi%QS.length],sh=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(sh),...all.slice(0,sh)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const bx=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},bx,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* steps */
function clean(){gen++;grab=null;for(const k in V)delete V[k];Object.assign(V,{age:0,got:{},placed:{},sel:null,card:null,done:{},msg:null,wrong:false,check:()=>{}})}
function enter(i){clean();const C=CH[PARTS[i]];if(C)V.age=C.a0;c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const p=PARTS[i];
 V.check=()=>{if(A.step===i&&!A.isDone&&DONE[p]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'How fast do we grow?',p:'This chart shows the middle height for girls and boys at each age (WHO data). Half of children are taller, half shorter.',
 predict:{q:'In which year of life does a person grow the most?',opts:['About the same every year','The first year: about 25 cm'],ans:1},
 task:'Read the heights at 0, 1, 10 and 18',show:()=>demo(0,READ.map(a=>()=>setAge(a)),500),go:()=>enter(0)},
{h:'Do we ever stop growing?',p:'Growing taller stops at about 18 to 20. What happens after that?',
 predict:{q:'After the teenage years, does height keep going up?',opts:['Yes, a little every year','No: it stops, and can shrink a little when old'],ans:1},
 task:'Read the heights at 20, 50 and 80',show:()=>demo(1,READOLD.map(a=>()=>setAge(a)),500),go:()=>enter(1)},
{h:'The growth spurt at puberty',p:'Puberty is when a child\u2019s body changes into an adult\u2019s. It brings a growth spurt, and it often starts earlier for girls.',
 predict:{q:'At age 12, who is usually taller?',opts:['Boys, at every age','Girls, because their spurt starts earlier'],ans:1},
 task:'Read the heights at 12 and 15',show:()=>demo(2,READSPURT.map(a=>()=>setAge(a)),550),go:()=>enter(2)},
{h:'Puberty starts at different ages',p:'The NHS says girls usually start puberty between 8 and 13, and boys between 9 and 14.',
 predict:{q:'Mia starts puberty at 9 and Ava at 13. Is one of them unusual?',opts:['Yes: puberty should start at 12','No: both are in the usual range'],ans:1},
 task:'Put all six friends on the age line',show:()=>demo(3,FRIENDS.map((_,i)=>()=>friend(i)),450),go:()=>enter(3)},
{h:'Changes at each stage',p:'Each stage of life has its own changes, from a first tooth to grey hair.',
 predict:{q:'When do milk teeth start to fall out?',opts:['At puberty','In childhood, from about age 6'],ans:1},
 task:'Place all seven changes',show:()=>demo(4,CARDS.flatMap(([,st],i)=>[()=>pickCard(i),()=>putOn(st)]),300),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{clean();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.65,draw:()=>render(),onStep:Z=>{chal.hidden=Z.step!==5;row.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Life stages lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clean();
  A.gest({down,move,up});controls()}}).start()})})();
