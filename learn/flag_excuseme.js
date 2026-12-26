/* Flagship - Excuse me: wait for a gap, or tell right now (Personal & Social, ages 4-5).
   A grown-up's talk is a strip of blocks with quiet gaps. The child drops "Excuse me" into a gap, puts the four
   moves in order, then sorts what can wait from what must be told at once. */
(()=>{
const HEAD="Fraunces,Georgia,serif",BODY="Nunito,system-ui,sans-serif";
const DAY={paper:'#fbf5ea',ink:'#2a2118',soft:'#574a3b',line:'#7a6a55',tile:'#fffdf8',pick:'#fde9a8',pickLine:'#7a5200',yes:'#1f6b3a',no:'#9a3412',talk:'#eadfcb'};
const NIGHT={paper:'#1c1712',ink:'#f6eee0',soft:'#d6c8b2',line:'#a8977d',tile:'#28211a',pick:'#4a3a08',pickLine:'#ffd766',yes:'#8fdca6',no:'#ffb396',talk:'#3d3327'};
/* 1 = a quiet gap, 0 = Mum is talking */
const STRIPS=[[0,0,1,0,0],[0,0,0,0,1],[0,1,0,0,0]];
const WORDS=['and then','we went','to the','shop to','get some'];
const MOVES=['Touch her arm gently','Wait for the gap','Say "Excuse me"','Say what you need'];
const MIXED=[2,0,3,1];
const CARDS=[['You want to show your drawing.',false],['Your friend fell and is crying. Her knee is bleeding.',true],['You want a snack.',false],['A pan on the cooker is smoking.',true],['You found a funny leaf.',false],['The baby is crawling to the stairs.',true]];
const PASTIMES=[[['Count on my fingers',true],['Shout her name',false]],[['Pull hard on her top',false],['Look at a book',true]],[['Climb on her lap and talk',false],['Say my idea in my head',true]]];
const SAM=[['If I shout, I should get my turn to talk first.',false,'Shouting talks over people. Touch gently and wait for the gap.'],['If someone is hurt, I tell a grown-up right now.',true,'Yes. Hurt and danger never wait.'],['A gentle hand on an arm can say: I need you.',true,'Yes. Then wait for the gap.'],['I must always wait, even if something is dangerous.',false,'No. Danger is told at once, loud and clear.']];
const ASK=[{q:'Dad is on the phone. You want juice. What do you do?',good:'Touch his arm and wait for a gap',bad:[['Shout "Juice!"','shout'],['Keep saying "Dad, Dad, Dad"','repeat']]},
{q:'Your brother cut his finger. Mum is talking.',good:'Tell her right now',bad:[['Wait until she has finished','waits'],['Say nothing','silent']]},
{q:'What do you say when the gap comes?',good:'"Excuse me", then what you need',bad:[['"Stop talking now!"','shout'],['Pull her hand and say nothing','grab']]},
{q:'You touched her arm. She is still talking.',good:'Keep waiting for the gap',bad:[['Tug harder','grab'],['Say it again and again','repeat']]}];
VIS.reg('flagexcuse',box=>{box.fig.classList.add('young');
let A,keysRow,quiz,hot=[],S={},turn=-1;
const P=()=>A.col.dark?NIGHT:DAY;
const big=()=>A.narrow?17:20;
function reset(){S={k:0,order:[],note:'',wrong:false,held:null,press:null}}
function say(words,wrong){S.note=words;S.wrong=!!wrong;A.sound[wrong?'miss':'tick']();box.say(words);A.cv.setAttribute('aria-label',words);buttons();A.redraw();settle()}
function settle(){const n=A.step,pg=BOOK[n];if(!pg||!pg.goal||A.isDone||!pg.goal())return;if(pg.predict&&A.pred[n]==null)return;A.done(pg.yay+A.reveal(n))}
function dropExcuse(i){if(A.step!==0||S.k>=STRIPS.length)return;if(STRIPS[S.k][i]){S.k++;say('Yes. That is a gap. Mum hears you.'+(S.k<STRIPS.length?' Find the next gap.':''))}else say('Mum is still talking there. Look for the quiet gap.',true)}
function move(i){if(A.step!==1||S.order.includes(i))return;const want=S.order.length;if(i!==want)return say('Not yet. Next comes: '+MOVES[want]+'.',true);S.order.push(i);say(S.order.length<4?'Good. What comes next?':'All four, in order.')}
function sort(now){if(A.step!==2||S.k>=CARDS.length)return;const[,urgent]=CARDS[S.k];if(now!==urgent)return say(urgent?'Someone could get hurt. Tell right now.':'No one is hurt or in danger. This can wait.',true);S.k++;say((urgent?'Yes, that one had to be told right now.':'Yes, that one could wait for a gap.')+(S.k<CARDS.length?' Next card.':''))}
function pastime(j){if(A.step!==3||S.k>=PASTIMES.length)return;const[words,ok]=PASTIMES[S.k][j];if(!ok)return say(words+' breaks into the talk. Pick a quiet one.',true);S.k++;say('Yes. A quiet job makes waiting easier.')}
function sam(v){if(A.step!==4||S.k>=SAM.length)return;const[,ok,why]=SAM[S.k];if(v!==ok)return say('Think again. '+why,true);S.k++;say('Last one: '+why)}
function lines(t,cx,y,w,sz,col,face){const g=A.ctx;g.font='700 '+sz+'px '+(face||BODY);g.textAlign='center';g.textBaseline='middle';let row='';const out=[];for(const word of t.split(' ')){const next=row?row+' '+word:word;if(row&&g.measureText(next).width>w){out.push(row);row=word}else row=next}out.push(row);g.fillStyle=col||P().ink;out.forEach((r,i)=>g.fillText(r,cx,y+i*sz*1.3));return y+out.length*sz*1.3}
function tile(z,fill,edge,dash){const g=A.ctx;A.paint.rrect(z.x,z.y,z.w,z.h,14);g.fillStyle=fill||P().tile;g.fill();g.setLineDash(dash?[7,5]:[]);g.lineWidth=2.5;g.strokeStyle=edge||P().line;g.stroke();g.setLineDash([])}
function press(z,label,run,fill){tile(z,fill,fill?P().pickLine:null);const sz=A.narrow?16:18;const g=A.ctx;g.font='700 '+sz+'px '+BODY;const two=g.measureText(label).width>z.w-16;lines(label,z.x+z.w/2,z.y+z.h/2-(two?sz*.65:0),z.w-16,sz);hot.push({...z,run})}
function scene(){hot=[];const g=A.ctx,c=P(),n=A.step,W=A.W,H=A.H,mid=W/2;g.fillStyle=c.paper;g.fillRect(0,0,W,H);
const cheer=t=>lines(t,mid,H*.4,W-40,22,c.yes,HEAD);
if(n===0){if(S.k>=STRIPS.length)cheer('You found every gap!');else{lines('Mum is talking. Where is the gap?',mid,26,W-24,big(),null,HEAD);
  const w=(W-20-4*6)/5,y=H*.24;STRIPS[S.k].forEach((gap,i)=>{const z={x:10+i*(w+6),y,w,h:104,gap:i};tile(z,gap?c.paper:c.talk,null,gap);if(gap)lines('gap',z.x+w/2,y+52,w,17,c.ink);else{g.beginPath();for(let x=8;x<=w-8;x+=4)g.lineTo(z.x+x,y+38+Math.sin(x/5+i)*9);g.lineWidth=3;g.strokeStyle=c.ink;g.stroke();lines(WORDS[i],z.x+w/2,y+74,w-4,A.narrow?12:15,c.ink)}hot.push(z)});
  const cw=Math.min(220,W-40),home={x:mid-cw/2,y:H*.56,w:cw,h:64},h=S.held,at=h?{x:h.x-cw/2,y:h.y-32,w:cw,h:64}:home;tile(at,c.pick,c.pickLine);lines('Excuse me',at.x+cw/2,at.y+32,cw,21);hot.push({...home,carry:true});
  lines('Drag it into the gap, or tap the gap.',mid,H*.56+84,W-30,15,c.soft)}}
else if(n===1){lines('Tap the four moves in order.',mid,26,W-24,big(),null,HEAD);MIXED.forEach((m,j)=>{const z={x:16,y:58+j*76,w:W-32,h:66},at=S.order.indexOf(m);press(z,(at>=0?(at+1)+'. ':'')+MOVES[m],()=>move(m),at>=0?c.pick:null)})}
else if(n===2){if(S.k>=CARDS.length)cheer('You know what can wait!');else{lines('Grandad is busy talking.',mid,24,W-24,16,c.soft);const cw=Math.min(W-40,420),home={x:mid-cw/2,y:48,w:cw,h:122},h=S.held,at=h?{x:h.x-cw/2,y:h.y-61,w:cw,h:122}:home,bw=(W-36)/2,by=H-124;
  [['Wait for a gap',false],['Tell right now',true]].forEach(([t,v],j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:108,bin:v};tile(z,c.tile,v?c.no:c.yes);lines(t,z.x+bw/2,by+54-(A.narrow?11:0),bw-20,big(),v?c.no:c.yes,HEAD);hot.push(z)});
  tile(at,c.pick,c.pickLine);lines(CARDS[S.k][0],at.x+cw/2,at.y+(A.narrow?36:46),cw-24,big());hot.push({...home,carry:true})}}
else if(n===3){if(S.k>=PASTIMES.length)cheer('You can wait well!');else{lines('Waiting for the gap. What can you do?',mid,28,W-24,big(),null,HEAD);PASTIMES[S.k].forEach(([t],j)=>press({x:16,y:H*.22+j*102,w:W-32,h:88},t,()=>pastime(j)))}}
else if(n===4){if(S.k>=SAM.length)cheer('You checked what Sam said!');else{lines('Sam says:',mid,26,W,16,c.soft);lines(SAM[S.k][0],mid,58,W-32,big(),null,HEAD);const bw=(W-36)/2;press({x:12,y:H-108,w:bw,h:84},'Sam is right',()=>sam(true));press({x:24+bw,y:H-108,w:bw,h:84},'Not right',()=>sam(false))}}
else{lines('Wait for a gap, or tell right now?',mid,H*.4,W-40,22,null,HEAD)}
if(S.note&&n<5){const at=n===1?58+4*76+24:n===0?H*.83:H*(n===2?.52:.7);lines(S.note,mid,at,W-28,A.narrow?15:17,S.wrong?c.no:c.yes)}
A.fx.draw(g)}
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const touch={down(p){const z=[...hot].reverse().find(z=>inside(p,z));if(!z)return false;S.press={z,x:p.x,y:p.y};if(z.carry)S.held={x:p.x,y:p.y};return true},
move(p){if(S.held){S.held={x:p.x,y:p.y};A.redraw()}},
up(p){const s=S.press;S.press=null;const held=S.held;S.held=null;if(!s||!p)return A.redraw();
 if(held&&Math.hypot(p.x-s.x,p.y-s.y)>10){const t=hot.find(z=>(z.gap!=null||z.bin!=null)&&inside(p,z));if(t)return t.gap!=null?dropExcuse(t.gap):sort(t.bin);return A.redraw()}
 const z=s.z;if(!inside(p,z))return A.redraw();if(z.gap!=null)return dropExcuse(z.gap);if(z.bin!=null)return sort(z.bin);if(z.run)z.run();else A.redraw()}};
function buttons(){if(!keysRow)return;keysRow.textContent='';const n=A.step,add=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},keysRow,t).onclick=f};
if(n===0&&S.k<STRIPS.length)STRIPS[S.k].forEach((gap,i)=>add('Block '+(i+1)+(gap?': quiet':': talking'),()=>dropExcuse(i)));
if(n===1&&S.order.length<4)MIXED.forEach(m=>add(MOVES[m],()=>move(m)));
if(n===2&&S.k<CARDS.length){add('It can wait',()=>sort(false));add('Tell now',()=>sort(true))}
if(n===3&&S.k<PASTIMES.length)PASTIMES[S.k].forEach(([t],j)=>add(t,()=>pastime(j)));
if(n===4&&S.k<SAM.length){add('Sam is right',()=>sam(true));add('Sam is not right',()=>sam(false))}
if(n<5)add('Start again',()=>BOOK[n].go())}
function why(k){let m='';
if(k==='shout')m='Shouting talks over people. Touch gently, wait, then say "Excuse me".';
if(k==='repeat')m='Saying it again and again does not make the gap come sooner.';
if(k==='waits')m='A cut finger cannot wait. Someone hurt is told at once.';
if(k==='silent')m='If you say nothing, no one can help him. Tell right now.';
if(k==='grab')m='Tugging can hurt or startle. A gentle hand is enough.';
return m}
function challenge(){turn++;const Q=ASK[turn%ASK.length],opts=[[Q.good,'ok'],...Q.bad];for(let i=0;i<(turn+2)%3;i++)opts.push(opts.shift());
quiz.textContent='';box.el('b',{},box.el('p',{},quiz),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},quiz),out=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz);
opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(b=>b.disabled=true);const good=k==='ok',msg=good?'Yes: '+Q.good+'.':why(k);good?A.win():A.sound.miss();out.textContent=(good?'\u2713 ':'\u2717 ')+msg+' ';box.el('button',{type:'button',class:'linkish'},out,'Next question \u2192').onclick=challenge;box.say(msg)}});
A.cv.setAttribute('aria-label','Challenge: '+Q.q);box.say('Challenge: '+Q.q);A.redraw()}
function open(label){reset();A.cv.setAttribute('aria-label',label);box.say(label);buttons();A.redraw()}
function watch(n,once){BOOK[n].go();let left=30;const tick=()=>{if(A.step!==n||BOOK[n].goal()||left--<1)return;once();setTimeout(tick,110)};setTimeout(tick,150)}
const BOOK=[
{h:'Find the gap',p:'Put "Excuse me" where Mum is quiet.',predict:{q:'When is a good time to say "Excuse me"?',opts:['While she is talking','When she stops for a moment'],ans:1},task:'Find 3 gaps',yay:'You found 3 gaps.',goal:()=>S.k>=STRIPS.length,once:()=>dropExcuse(STRIPS[S.k].indexOf(1)),label:'Five blocks of talk. One is a quiet gap. Put Excuse me in the gap.'},
{h:'Hand, then wait',p:'Four moves get a busy grown-up to hear you.',task:'Put 4 moves in order',yay:'Hand, wait, Excuse me, then tell.',goal:()=>S.order.length>=4,once:()=>move(S.order.length),label:'Four move cards to tap in order.'},
{h:'Can it wait?',p:'Drag the card, or tap a box.',predict:{q:'Your friend is hurt. Grandad is talking. What do you do?',opts:['Wait for a gap','Tell him right now'],ans:1},task:'Sort 6 cards',yay:'You sorted all 6.',goal:()=>S.k>=CARDS.length,once:()=>sort(CARDS[S.k][1]),label:'A card to sort: wait for a gap, or tell right now.'},
{h:'While I wait',p:'Pick a quiet thing to do.',task:'Pick 3 quiet jobs',yay:'You picked 3 quiet jobs.',goal:()=>S.k>=PASTIMES.length,once:()=>pastime(PASTIMES[S.k].findIndex(o=>o[1])),label:'Two things to do while waiting. One is quiet.'},
{h:'Is Sam right?',p:'Listen to Sam. Is he right?',task:'Check 4 things Sam says',yay:'You checked everything Sam said.',goal:()=>S.k>=SAM.length,once:()=>sam(SAM[S.k][1]),label:'Sam says something about waiting. Is Sam right?'},
{h:'Challenge',p:''}];
BOOK.forEach((pg,n)=>{pg.go=n===5?()=>{reset();challenge()}:()=>open(pg.label);if(pg.task){pg.show=()=>watch(n,pg.once);pg.onPredict=()=>settle()}});
FK.shell(box,{steps:BOOK,ratio:.82,tall:1.5,draw:()=>scene(),onStep:Z=>{quiz.hidden=Z.step!==5;keysRow.hidden=Z.step===5;buttons()},
init:Z=>{A=Z;reset();const under=box.el('div',{class:'fl-below'},A.below);keysRow=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Answer buttons'},under);quiz=box.el('div',{class:'fl-chal'},A.below);A.gest(touch);buttons()}}).start()})})();
