/* Flagship - Where you put "only" changes the meaning (English, ages 8-9).
   Drag the focusing adverb "only" to a person, a thing, or a day or place. Each place limits one group of events.
   Build or read a complete record to see at once whether the sentence is true, which entry breaks it, and what it rules out. */
(()=>{
const SANS='Nunito,system-ui,sans-serif',SERIF='Fraunces,Georgia,serif';
const LIGHT={bg:'#f7f5ee',ink:'#20262b',muted:'#4d5358',edge:'#6f7476',card:'#fffefa',sel:'#dcecf8',selEdge:'#154f7d',tile:'#ffe18a',tileInk:'#302400',good:'#176333',bad:'#a1261d',badBg:'#fde6e1',goodBg:'#e1f2e5'};
const DARK={bg:'#171c21',ink:'#f3f1e9',muted:'#cbd0d2',edge:'#919ba3',card:'#232b32',sel:'#193d59',selEdge:'#8cc8f5',tile:'#f4d373',tileInk:'#261c00',good:'#91dda7',bad:'#ffb0a5',badBg:'#482521',goodBg:'#1c3c29'};
const WORLD=[
{who:'Leo',verb:'fed',obj:'the cat',when:'on Monday',
 heads:['Who else fed the cat on Monday?','What else did Leo feed on Monday?','When else did Leo feed the cat?'],
 limits:['other people','other animals','other days'],
 nobody:['Nobody else fed the cat on Monday.','Leo fed no other animal on Monday.','Leo fed the cat on no other day.'],
 ev:[[['Ava','Ava fed the cat on Monday'],['Ben','Ben fed the cat on Monday']],
     [['the dog','Leo fed the dog on Monday'],['the hen','Leo fed the hen on Monday']],
     [['on Tuesday','Leo fed the cat on Tuesday'],['on Friday','Leo fed the cat on Friday']]]},
{who:'Mia',verb:'played',obj:'the piano',when:'in the hall',
 heads:['Who else played the piano in the hall?','What else did Mia play in the hall?','Where else did Mia play the piano?'],
 limits:['other people','other instruments','other places'],
 nobody:['Nobody else played the piano in the hall.','Mia played no other instrument in the hall.','Mia played the piano nowhere else.'],
 ev:[[['Kai','Kai played the piano in the hall'],['Zoe','Zoe played the piano in the hall']],
     [['the drum','Mia played the drum in the hall'],['the flute','Mia played the flute in the hall']],
     [['in the park','Mia played the piano in the park'],['in the garden','Mia played the piano in the garden']]]}
];
const focus=w=>[w.who,w.obj,w.when];
function phrase(wi,pos){const w=WORLD[wi],p=[w.who,w.obj,w.when];if(pos>=0)p[pos]='only '+p[pos];
 const s=p[0]+' '+w.verb+' '+p[1]+' '+p[2]+'.';return s[0].toUpperCase()+s.slice(1)}
function clashes(st,pos=st.pos){if(pos<0)return [];return [0,1].filter(j=>st.ev[pos][j]);}
function truth(st,pos=st.pos){return st.main&&clashes(st,pos).length===0}
function explain(st,pos=st.pos){const w=WORLD[st.w];
 if(!st.main)return 'False. '+phrase(st.w,-1).slice(0,-1)+' is missing from the record, and every version says this happened.';
 if(pos<0)return 'True. The main event happened. With no "only", the sentence does not rule out any other event.';
 const c=clashes(st,pos);
 if(c.length)return 'False. "Only" is before '+w.whoOr(pos)+'. That rules out '+w.limits[pos]+', but '+w.ev[pos][c[0]][1]+'.';
 return 'True. The main event happened. '+w.nobody[pos];}
WORLD.forEach(w=>{w.whoOr=pos=>focus(w)[pos]});
const blank=()=>[[false,false],[false,false],[false,false]];
function rec(list){const e=blank();list.forEach(([a,b])=>{e[a][b]=true});return e}
/* fixed records: edit=false; fixed sentence: fixed position */
const ROUNDS={
0:[{w:0,pos:-1,ev:rec([[1,0]]),edit:false}],
1:[{w:0,pos:1,ev:rec([]),edit:true,lock:true}],
2:[{w:0,pos:-1,ev:rec([[0,0],[1,0]]),edit:false},
   {w:0,pos:-1,ev:rec([[0,1],[2,0]]),edit:false}],
3:[{w:0,pos:0,ev:rec([]),edit:true,lock:true}],
4:[{w:1,pos:-1,ev:rec([[0,0],[2,0]]),edit:false},
   {w:1,pos:0,ev:rec([[0,1],[1,1],[2,1]]),edit:false}],
5:[{w:0,pos:0,ev:rec([[0,0],[2,1]]),edit:true,base:true}],
6:[{w:0,pos:-1,ev:rec([[0,1],[1,1]]),edit:false},
   {w:1,pos:-1,ev:rec([[1,0],[2,1]]),edit:false},
   {w:0,pos:-1,ev:rec([[0,0],[2,1],[2,0]]),edit:false},
   {w:1,pos:-1,ev:rec([[0,0],[1,0],[2,0]]),edit:false}]
};
VIS.reg('flagmoveonly',box=>{
let A,ctrl,chal,hits=[],st={};
const C=()=>A.col.dark?DARK:LIGHT;
const R=()=>ROUNDS[A.step][st.r||0];
function fresh(n,r=0,override){const q=override||ROUNDS[n][r];
 st={w:q.w,pos:q.pos,ev:q.ev.map(a=>a.slice()),main:true,r,seen:[],broken:false,safe:false,solved:false,note:'',drag:null,checks:0,stories:[],spent:false};
}
function describe(){const w=WORLD[st.w];
 const yes=[];st.ev.forEach((a,i)=>a.forEach((v,j)=>{if(v)yes.push(w.ev[i][j][1])}));
 const main=phrase(st.w,-1).slice(0,-1);
 return 'Sentence: '+phrase(st.w,st.pos)+' Record: '+(st.main?main+'. ':'Main event missing: '+main+'. ')+(yes.length?'Also: '+yes.join('; ')+'.':'No other events.')+' '+(A.step===6&&!st.solved?'Choose a place for "only", then check.':explain(st));}
function update(note){
 const n=A.step;
 if(note!==undefined)st.note=note;
 if(n<6&&!A.isDone)finishIf();
 const text=describe();A.cv.setAttribute('aria-label',text);
 box.say((st.note?st.note+' ':'')+(n===6&&!st.solved?phrase(st.w,st.pos):explain(st)));
 controls();A.redraw();
}
function roundDone(){const n=A.step;
 if(n===0)return st.seen.length===3;
 if(n===1)return st.broken&&st.safe;
 if(n===2)return st.pos>=0&&truth(st);
 if(n===3){let k=0;st.ev.flat().forEach(v=>{if(v)k++});return k>=2&&truth(st)}
 if(n===4)return st.r===0?(st.pos>=0&&truth(st)):(st.pos<0&&st.spent&&truth(st));
 if(n===5)return st.stories.length===2;
 return false;}
function finishIf(){const n=A.step;if(!roundDone())return;
 if(st.r<ROUNDS[n].length-1){st.solved=true;return}
 st.solved=true;
 const s=STEPS[n];if(s.predict&&A.pred[n]==null)return;
 A.done(s.yay+A.reveal(n));}
function nextRound(){const n=A.step;if(!st.solved||st.r>=ROUNDS[n].length-1)return;
 const seen=st.seen;fresh(n,st.r+1);st.seen=seen;update('');}
function place(pos){const n=A.step,q=R();
 if(q.lock){st.note='In this step the sentence stays as it is. Change the record instead.';A.sound.miss();update();return}
 if(n===6&&st.solved)return;
 st.pos=pos;if(pos<0)st.spent=true;else if(!st.seen.includes(pos))st.seen.push(pos);
 if(n===5&&!st.stories.includes(st.w))st.stories.push(st.w);
 if(n===6){st.note='';chal.querySelectorAll('p[role=status]').forEach(e=>e.remove())}
 A.sound[n!==6&&!truth(st)?'miss':'tick']();
 if(n!==6)st.note='';
 update();}
function toggle(i,j){const n=A.step,q=R();
 if(!q.edit){update('This record is fixed. Move "only" to fit it.');return}
 if(i<0){if(!q.base){update('The main event stays in this record.');return}st.main=!st.main}
 else{st.ev[i][j]=!st.ev[i][j];
   if(n===1&&st.ev[i][j]){if(i===st.pos)st.broken=true;else st.safe=true}}
 if(n===5&&!st.stories.includes(st.w))st.stories.push(st.w);
 A.sound[truth(st)?'tick':'miss']();update('');}
function switchWorld(){if(A.step!==5)return;const stories=st.stories.slice(),w=1-st.w;
 fresh(5,0,{w,pos:0,ev:rec([[0,0],[2,1]]),edit:true,base:true});st.stories=stories;update('');}

function lines(text,max,size,font){const g=A.ctx;g.font='700 '+size+'px '+(font||SANS);const out=[];let cur='';
 for(const word of text.split(' ')){const t=cur?cur+' '+word:word;if(cur&&g.measureText(t).width>max){out.push(cur);cur=word}else cur=t}
 if(cur)out.push(cur);return out}
function label(text,x,y,max,size,color,align='center',font){const g=A.ctx,ls=lines(text,max,size,font),lh=size+3;
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=color||C().ink;
 ls.forEach((l,i)=>g.fillText(l,x,y+(i-(ls.length-1)/2)*lh));return ls.length*lh}
function rect(x,y,w,h,fill,stroke,lw=1.5){const g=A.ctx;A.paint.rrect(x,y,w,h,9);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function region(x,y,w,h,act,kind,pos){hits.push({x,y,w,h,act,kind,pos})}
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;

function draw(){if(!A||st.ev==null)return;
 // The kit sizes narrow canvases by width; a mid-width desktop panel would become far taller than this lab needs.
 if(A.H>640){A.H=640;A.cv.height=Math.round(640*A.dpr);A.cv.style.aspectRatio=A.W+' / 640';A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
 const g=A.ctx,c=C(),W=A.W,H=A.H,n=A.step,q=R(),w=WORLD[st.w];
 hits=[];g.fillStyle=c.bg;g.fillRect(0,0,W,H);
 const pad=10,inner=W-2*pad,gap=7;
 const hide=n===6&&!st.solved,ok=truth(st);
 // fixed vertical plan, stretched a little on taller canvases
 const baseH=48+44+54+36+3*66+64+7*6;
 const extra=Math.max(0,H-16-baseH),stretch=Math.min(A.narrow?8:4,extra/8);
 let y=8;
 const sentenceH=48+stretch,tokenH=44,slotH=54,mainH=36,groupH=66+stretch;
 rect(pad,y,inner,sentenceH,hide?c.card:ok?c.goodBg:c.badBg,c.edge);
 const ph=phrase(st.w,st.pos); let size=A.narrow?19:24;
 while(size>16&&lines(ph,inner-16,size,SERIF).length>1)size--;
 while(size>15&&lines(ph,inner-16,size,SERIF).length>2)size--;
 label(ph,W/2,y+sentenceH/2,inner-16,size,c.ink,'center',SERIF);y+=sentenceH+gap;

 const tw=Math.min(170,inner*.46);
 rect(pad,y,tw,tokenH,c.tile,c.tileInk,2);
 label('✥ only',pad+tw/2,y+tokenH/2,tw-10,18,c.tileInk);
 region(pad,y,tw,tokenH,()=>update('Drag "only" onto a part of the sentence, or tap that part.'),'tile');
 const rx=pad+tw+gap,rw=inner-tw-gap;
 if(n<6&&st.solved&&st.r<ROUNDS[n].length-1){
   rect(rx,y,rw,tokenH,c.sel,c.selEdge,2);label('Next record →',rx+rw/2,y+tokenH/2,rw-8,A.narrow?15:17,c.ink);region(rx,y,rw,tokenH,nextRound,'next');
 }else if(n===5){
   rect(rx,y,rw,tokenH,c.card,c.edge);label('Change story',rx+rw/2,y+tokenH/2,rw-8,A.narrow?15:17,c.ink);region(rx,y,rw,tokenH,switchWorld,'switch');
 }else if(!q.lock){
   rect(rx,y,rw,tokenH,st.pos<0?c.sel:c.card,st.pos<0?c.selEdge:c.edge,st.pos<0?3:1.5);
   label('Take "only" out',rx+rw/2,y+tokenH/2,rw-8,A.narrow?15:17,c.ink);region(rx,y,rw,tokenH,()=>place(-1),'slot',-1);
 }else{label('Sentence fixed',rx+rw/2,y+tokenH/2,rw-8,15,c.muted)}
 y+=tokenH+gap;

 const sw=(inner-2*gap)/3;
 focus(w).forEach((f,i)=>{const x=pad+i*(sw+gap),on=st.pos===i;
   rect(x,y,sw,slotH,on?c.sel:c.card,on?c.selEdge:c.edge,on?3:1.5);
   label(on?'only ↓':'drop only',x+sw/2,y+15,sw-6,13,c.muted);
   let fs=A.narrow?15:17;while(fs>12&&lines(f,sw-8,fs).length>1)fs--;
   label(f,x+sw/2,y+39,sw-8,fs,c.ink);
   region(x,y,sw,slotH,()=>place(i),'slot',i);
 });
 y+=slotH+gap;

 const total=ROUNDS[n].length;
 const heading=(q.edit?'Your record':'Record')+(total>1&&n!==5?' '+(st.r+1)+' of '+total:'')+' — every event is shown';
 // main event line doubles as the record heading area; keep it compact
 rect(pad,y,inner,mainH,!st.main&&!hide?c.badBg:c.card,c.edge);
 (()=>{const mt=(total>1?''+(st.r+1)+'/'+total+'  ':'')+(st.main?'✓ ':'× ')+phrase(st.w,-1).slice(0,-1)+(q.base?' (tap)':'');
 let mf=A.narrow?14:16;while(mf>12&&lines(mt,inner-10,mf).length>1)mf--;label(mt,W/2,y+mainH/2,inner-10,mf,c.ink)})();
 if(q.base)region(pad,y,inner,mainH,()=>toggle(-1,0),'event');
 y+=mainH+gap;

 for(let i=0;i<3;i++){
   const limited=st.pos===i;
   label(w.heads[i],pad+2,y+10,inner-4,A.narrow?14:16,limited&&!hide?c.selEdge:c.muted,'left');
   const bw=(inner-gap)/2;
   for(let j=0;j<2;j++){const x=pad+j*(bw+gap),on=st.ev[i][j],bad=on&&limited&&!hide;
     rect(x,y+22,bw,groupH-22,bad?c.badBg:on?c.sel:c.card,bad?c.bad:limited?c.selEdge:c.edge,limited?2.5:1.3);
     const name=w.ev[i][j][0];
     const status=bad?'× breaks sentence':on?'✓ happened':(limited&&!hide?'+ add event':q.edit?'+ add event':'did not happen');
     let fs=A.narrow?14:16;
     // two-part label on one line when it fits
     g.font='700 '+fs+'px '+SANS;
     const combined=name;
     label(combined,x+bw/2,y+22+(groupH-22)*.32,bw-8,fs,c.ink);
     label(status,x+bw/2,y+22+(groupH-22)*.73,bw-8,13,bad?c.bad:c.muted);
     if(q.edit)region(x,y+22,bw,groupH-22,()=>toggle(i,j),'event');
   }
   y+=groupH+gap;
 }
 const fb=hide?(st.note||'Put "only" where the sentence is true, or take it out if no place works. Then check.'):(st.note?st.note:explain(st));
 const avail=H-y-6;
 let fsize=A.narrow?15:17;
 while(fsize>12&&lines(fb,inner-8,fsize).length*(fsize+3)>avail)fsize--;
 const lh=lines(fb,inner-8,fsize).length*(fsize+3);
 label(fb,W/2,y+Math.max(lh/2,Math.min(avail/2,lh/2+8)),inner-8,fsize,hide?(st.note?c.bad:c.ink):st.note?c.ink:ok?c.good:c.bad);
 if(st.drag){rect(st.drag.x-36,st.drag.y-22,72,44,c.tile,c.tileInk,2);label('only',st.drag.x,st.drag.y,64,18,c.tileInk)}
 A.fx.draw(g);
}
const gesture={
 down(p){const z=[...hits].reverse().find(h=>inside(p,h));if(!z)return false;st.from={z,x:p.x,y:p.y};return true},
 move(p){const f=st.from;if(!f)return;const can=f.z.kind==='tile'||(f.z.kind==='slot'&&f.z.pos===st.pos&&st.pos>=0);
   if(can&&Math.hypot(p.x-f.x,p.y-f.y)>8){st.drag={x:p.x,y:p.y};A.redraw()}},
 up(p){const f=st.from,d=st.drag;st.from=null;st.drag=null;if(!f||!p){A.redraw();return}
   if(d){const t=hits.find(h=>h.kind==='slot'&&inside(p,h));if(t)place(t.pos);else{A.redraw() }return}
   if(inside(p,f.z))f.z.act();else A.redraw();}
};

function challengeCheck(){if(A.step!==6||st.solved)return;
 const w=WORLD[st.w];let m='';
 if(st.pos>=0&&truth(st)){st.solved=true;A.win();chal.textContent='';const p=box.el('p',{role:'status'},chal,'Right. '+explain(st).replace('True. ',''));nextChallenge(p)}
 else if(st.pos<0&&![0,1,2].some(i=>truth(st,i))){st.solved=true;A.win();chal.textContent='';const p=box.el('p',{role:'status'},chal,'✓ Right. Every place for "only" would rule out an event that happened, so the plain sentence is the true one.');nextChallenge(p)}
 else{
   if(st.pos<0)m='The plain sentence is true, but it says less than you know. One group in the record has nothing else in it. Put "only" before that part.';
   else if(![0,1,2].some(i=>truth(st,i)))m='Every group in this record has another event, so every place for "only" makes the sentence false. Take "only" out to keep a true sentence.';
   else if(st.pos===0)m='Putting "only" before the person rules out other people. You missed that '+w.ev[0][clashes(st)[0]][1]+'.';
   else if(st.pos===1)m='Putting "only" before the thing rules out other things. Look again: '+w.ev[1][clashes(st)[0]][1]+'.';
   else m='Putting "only" before '+w.when+' rules out '+w.limits[2]+'. You missed that '+w.ev[2][clashes(st)[0]][1]+'.';
   A.sound.miss();st.note=m;chal.textContent='';box.el('p',{role:'status'},chal,'✗ '+m);
 }
 update();
}
let chalCount=0;
function nextChallenge(p){const b=box.el('button',{type:'button',class:'lbtn'},chal,'Next challenge →');b.onclick=()=>{chalCount=(chalCount+1)%ROUNDS[6].length;open(6)}}
function controls(){if(!ctrl)return;
 const active=document.activeElement,focusKey=active&&ctrl.contains(active)?active.getAttribute('data-k'):null;
 ctrl.textContent='';const n=A.step,q=R(),w=WORLD[st.w];
 const b=(key,text,fn,parent=ctrl,pressed)=>{const attrs={type:'button',class:'lbtn','data-k':key};if(pressed!==undefined)attrs['aria-pressed']=String(pressed);
   const el=box.el('button',attrs,parent,text);el.onclick=fn;return el};
 const target=n===6?chal:ctrl;
 if(n===6){
   target.querySelectorAll('[data-k]').forEach(e=>e.remove());
   if(!st.solved){const row=chal.querySelector('.fl-pick')||box.el('div',{class:'fl-pick',role:'group','aria-label':'Challenge controls'},chal);
     focus(w).forEach((f,i)=>b('p'+i,'Put "only" before '+f,()=>place(i),row,st.pos===i));
     b('none','Take "only" out',()=>place(-1),row,st.pos<0);b('check','Check sentence',challengeCheck,row);}
   else{const row=chal.querySelector('.fl-pick');if(row)row.remove()}
 }else{
   if(!q.lock){focus(w).forEach((f,i)=>b('p'+i,'Put "only" before '+f,()=>place(i),ctrl,st.pos===i));b('none','Take "only" out',()=>place(-1),ctrl,st.pos<0)}
   if(q.edit){if(q.base)b('main',(st.main?'Remove':'Add')+': '+phrase(st.w,-1).slice(0,-1),()=>toggle(-1,0));
     w.ev.forEach((a,i)=>a.forEach((e,j)=>b('e'+i+j,(st.ev[i][j]?'Remove: ':'Add: ')+e[1],()=>toggle(i,j))))}
   if(st.solved&&st.r<ROUNDS[n].length-1)b('next','Next record →',nextRound);
   if(n===5)b('switch','Change story',switchWorld);
   b('reset','Start this step again',()=>open(n));
 }
 if(focusKey){const again=[...box.fig.querySelectorAll('[data-k]')].find(e=>e.getAttribute('data-k')===focusKey&&e.offsetParent!==null);if(again)again.focus({preventScroll:true})}
}
function open(n){if(!A)return;fresh(n,n===6?chalCount:0);A.isDone=A.step===n?(STEPS[n].task?false:A.isDone):A.isDone;
 if(n===6){chal.textContent='';box.el('p',{},chal,'Choose the sentence that tells the most and is still true. Use "only" if one place works. If none works, take "only" out.');}
 update('');}
let demoRun=0;
function demo(n){open(n);let k=0;const runId=++demoRun;
 const plans={
  0:[()=>place(0),()=>place(1),()=>place(2)],
  1:[()=>toggle(1,0),()=>toggle(0,0)],
  2:[()=>place(2),()=>nextRound(),()=>place(1)],
  3:[()=>toggle(1,0),()=>toggle(2,1)],
  4:[()=>place(1),()=>nextRound(),()=>place(-1)],
  5:[()=>toggle(1,0),()=>switchWorld(),()=>place(1)]
 };
 const run=()=>{if(A.step!==n||runId!==demoRun)return;const p=plans[n][k++];if(!p)return;p();setTimeout(run,180)};
 setTimeout(run,150);
}
const STEPS=[
{h:'Move one small word',p:'Leo fed the cat and the dog on Monday. Drag the yellow "only" to each part of the sentence, or tap a part.',
 predict:{q:'Leo fed the dog as well as the cat. Can moving "only" change the sentence from true to false?',opts:['No, the same words mean the same thing','Yes, each place rules out something different'],ans:1},
 task:'Put "only" in all 3 places',yay:'The same words can say different things. Where "only" sits decides what the sentence rules out.'},
{h:'Break the sentence',p:'The sentence now limits the animal. Add events to the record to test it.',
 predict:{q:'Leo fed only the cat on Monday. Which event would make this false?',opts:['Ava fed the cat on Monday','Leo fed the dog on Monday','Leo fed the cat on Friday'],ans:1},
 task:'Add one event that breaks the sentence and one that does not',yay:'"Only" checks one group. An event in another group does not break this sentence.'},
{h:'Match a record',p:'A helper app wrote "Only Leo fed the cat on Monday" for the first record. Read the record and place "only" so the sentence is true.',
 predict:{q:'The helper app says: "Only Leo fed the cat on Monday" must be true, because Leo fed the cat. Is it right?',opts:['Yes, Leo did feed the cat','No, the record also shows Ava feeding the cat'],ans:1},
 task:'Write a true sentence with "only" for 2 records',yay:'You checked both records and put "only" where nothing else happened.'},
{h:'Keep it true',p:'The sentence is "Only Leo fed the cat on Monday." Add two events, but keep the sentence true.',
 task:'Add 2 events and keep the sentence true',yay:'You chose two events that "Only Leo" allows. There was more than one way to do it.'},
{h:'A new story',p:'Now Mia is playing music. Make a true sentence for each record.',
 predict:{q:'First record: Kai also played the piano in the hall, and Mia also played the piano in the park. Where can "only" go?',opts:['Before Mia','Before the piano','Before in the hall'],ans:1},
 task:'Match 2 music records, taking "only" out if needed',yay:'Sometimes no place for "only" works. Then a sentence without "only" tells the truth.'},
{h:'Try your own',p:'Change the sentence and the record any way you like. Try both stories, and try taking out the main event.',
 task:'Change something in both stories',yay:'You tested both stories. Every sentence says the main event happened, and "only" rules out more.'},
{h:'Challenge',p:''}
];
STEPS.forEach((s,n)=>{s.go=()=>open(n);if(s.task){s.show=()=>demo(n);s.onPredict=()=>update()}});
FK.shell(box,{steps:STEPS,ratio:.88,tall:1.85,draw,onStep:Z=>{ctrl.hidden=Z.step===6;chal.hidden=Z.step!==6;controls()},
init:Z=>{A=Z;fresh(0);const under=box.el('div',{class:'fl-below'},A.below);ctrl=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Move only and change the record'},under);
 chal=box.el('div',{class:'fl-chal'},A.below);A.gest(gesture);controls()}}).start()})})();
