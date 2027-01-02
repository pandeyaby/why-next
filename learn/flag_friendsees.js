/* Flagship - What can my friend see? Help them see it too (Personal & Social, ages 3-4).
   Three friends sit around one toy. A box blocks only the person whose path it stands on.
   The child drags the box, and later moves a friend, to show the toy or keep a surprise. */
(()=>{
const FONT='Nunito,system-ui,sans-serif',SERIF='Fraunces,Georgia,serif';
const LIGHT={bg:'#f6f4e9',ink:'#24211b',muted:'#514b40',edge:'#716956',card:'#fffdf6',good:'#176333',bad:'#9b2c16',goodBg:'#e0f1e3',badBg:'#fbe5dc',sel:'#fff0b8',selEdge:'#795500'};
const DARK={bg:'#191d20',ink:'#f5f1e6',muted:'#d2ccbf',edge:'#a39c8e',card:'#282e32',good:'#9be0b0',bad:'#ffb8a6',goodBg:'#1d3d2b',badBg:'#4a2923',sel:'#514116',selEdge:'#ffdc78'};
const NAME={me:'You',pip:'Pip',kit:'Kit'};
const QUIZ=[
 {q:'Keep the cake as a surprise for Kit. You and Pip can see it.',hide:'kit',start:3,lock:false},
 {q:'Only you must not see the cake. Both friends can see it.',hide:'me',start:0,lock:false},
 {q:'This box is too heavy. Move a friend so everyone can see the cake.',hide:null,start:0,lock:true},
 {q:'The present is ready. Help everyone see the cake.',hide:null,start:1,lock:false}
];
VIS.reg('flagfriendsees',box=>{box.fig.classList.add('young');
let A,ctrl,chal,zones=[],s={},qi=0,demoId=0;
const C=()=>A.col.dark?DARK:LIGHT;
const locked=()=>A.step===3||(A.step===5&&QUIZ[qi].lock);
const friendsMove=()=>A.step===3||A.step===4||(A.step===5&&QUIZ[qi].lock);
const thing=()=>A.step===5?'cake':'duck';
const blocker=()=>s.seats[s.box];
const sees=w=>blocker()!==w;
const unseen=()=>A.step<5&&STEPS[A.step].predict&&A.pred[A.step]==null;

/* Each step or challenge begins with a known seating plan. */
function fresh(){
 const n=A.step;
 s={seats:['pip','kit','me',null],box:0,round:0,note:'',held:null,press:null,pick:null,movedBox:false,movedFriend:false,solved:false,wrong:false};
 if(n===1)s.box=3;
 if(n===5)s.box=QUIZ[qi].start;
}
function statusOf(w){return w==='me'?(sees(w)?'You see it':'You see box'):NAME[w]+(sees(w)?' sees it':': box')}
function plainStatus(){
 const b=blocker(),d=thing();
 if(b===null)return 'Everyone can see the '+d+'. Nothing is in the way.';
 if(b==='me')return 'You cannot see the '+d+'. Pip and Kit can see it.';
 const other=b==='pip'?'Kit':'Pip';
 return NAME[b]+' cannot see the '+d+'. You and '+other+' can see it.';
}
function goalText(){
 const n=A.step;
 if(n===0)return 'Help everyone see the duck.';
 if(n===1)return s.round===0?'Hide it from Kit only.':'Now hide it from Pip only.';
 if(n===2)return 'Put the box in your way.';
 if(n===3)return 'Move Pip to see.';
 if(n===4)return 'Move the box and a friend.';
 return seesCheck()?'✓ Done':'Try it, then check.';
}
function seesCheck(){return s.solved}
function desired(){return QUIZ[qi].hide}

/* Mark a teaching step complete once its own condition is met. */
function finish(){
 const n=A.step;if(n===5||unseen())return;
 if(n===1&&s.round===0&&blocker()==='kit'){
   s.round=1;s.note='Yes! Kit cannot see it. Now hide it from Pip only.';
   return;
 }
 let ok=false;
 if(n===0)ok=blocker()===null;
 if(n===1)ok=s.round===1&&blocker()==='pip';
 if(n===2)ok=blocker()==='me';
 if(n===3)ok=s.movedFriend&&blocker()===null;
 if(n===4)ok=s.movedBox&&s.movedFriend&&blocker()===null;
 if(ok&&!A.isDone)A.done(STEPS[n].yay+A.reveal(n));
}
function refresh(){
 if(!A)return;
 const hidden=unseen()||(A.step===5&&!s.solved);
 const desc=goalText()+' The box is '+(blocker()===null?'on the empty side.':blocker()==='me'?'between you and the '+thing()+'.':'between '+NAME[blocker()]+' and the '+thing()+'.')+
 (hidden?'': ' '+plainStatus());
 A.cv.setAttribute('aria-label',desc);
 controls();A.redraw();
}
function update(){
 refresh();
 const hidden=unseen()||(A.step===5&&!s.solved);
 box.say([s.note,hidden?'':plainStatus()].filter(Boolean).join(' '));
}
function ready(){
 if(!unseen())return true;
 s.note='First, pick what you think.';s.wrong=false;update();return false;
}
function moveBox(i){
 if(!ready())return;
 if(locked()){s.note='This box is too heavy. Move a friend instead.';s.wrong=true;A.sound.miss();update();return}
 if(A.step===5&&s.solved)return;
 if(s.box!==i)s.movedBox=true;
 s.box=i;s.note='';s.wrong=false;s.pick=null;
 if(A.step===5)clearFeedback();
 const n=A.step;
 if(n===0&&blocker()!==null){s.note=blocker()==='me'?'That box is now in your way. Try the empty side.':blocker()==='kit'?'Now Kit cannot see. Try the empty side.':'The box is still in Pip\'s way. Try another spot.';s.wrong=true}
 if(n===1){
   const want=s.round===0?'kit':'pip';
   if(blocker()!==want){s.note='Put the box between '+NAME[want]+' and the duck.';s.wrong=true}
 }
 if(n===2&&blocker()!=='me'){s.note='Look for the spot between you and the duck.';s.wrong=true}
 A.sound[s.wrong?'miss':'tick']();
 finish();update();
}
function moveFriend(from,to){
 if(!ready())return;
 if(!friendsMove())return;
 if(A.step===5&&s.solved)return;
 if(from===to||!s.seats[from]){s.pick=null;update();return}
 if(A.step===3&&s.seats[from]!=='pip'){s.note='In this game, help Pip move.';s.wrong=true;s.pick=null;update();return}
 [s.seats[from],s.seats[to]]=[s.seats[to],s.seats[from]];
 s.movedFriend=true;s.pick=null;s.note='';s.wrong=false;
 if(A.step===5)clearFeedback();
 A.sound.tick();finish();update();
}

function write(text,x,y,max,size=17,color=C().ink,font=FONT){
 const g=A.ctx;g.font='800 '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
 const rows=[];let row='';
 for(const word of text.split(' ')){const next=row?row+' '+word:word;if(row&&g.measureText(next).width>max){rows.push(row);row=word}else row=next}
 if(row)rows.push(row);
 rows.forEach((r,i)=>g.fillText(r,x,y+(i-(rows.length-1)/2)*(size+3)));
}
function panel(x,y,w,h,fill,stroke,dash=false,lw=2){
 const g=A.ctx;A.paint.rrect(x,y,w,h,12);g.fillStyle=fill;g.fill();
 if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.setLineDash(dash?[6,4]:[]);g.stroke();g.setLineDash([])}
}
function oval(x,y,rx,ry,fill,stroke){
 const g=A.ctx;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=fill;g.fill();
 if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}
}
/* Draw a child, a rabbit or a cat with a simple, large face. */
function person(w,x,y){
 const g=A.ctx,ink='#30271f';
 if(w==='pip'){oval(x-11,y-25,7,12,'#f7f1e5',ink);oval(x+11,y-25,7,12,'#f7f1e5',ink)}
 if(w==='kit'){
   for(const d of [-1,1]){g.beginPath();g.moveTo(x+d*25,y-5);g.lineTo(x+d*25,y-34);g.lineTo(x+d*5,y-23);g.closePath();g.fillStyle='#f0b56b';g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke()}
 }
 const face=w==='pip'?'#f7f1e5':w==='kit'?'#f0b56b':'#c98d62';
 oval(x,y,26,25,face,ink);
 if(w==='me'){g.beginPath();g.arc(x,y-3,25,Math.PI*1.08,Math.PI*1.92);g.lineWidth=8;g.strokeStyle=ink;g.stroke()}
 oval(x-9,y-3,3,3.5,ink);oval(x+9,y-3,3,3.5,ink);
 g.beginPath();g.arc(x,y+5,10,.15*Math.PI,.85*Math.PI);g.strokeStyle=ink;g.lineWidth=2.5;g.stroke();
 if(w!=='me')oval(x,y+4,4,3,ink);
}
function toy(x,y){
 const g=A.ctx,ink='#30271f';
 if(A.step===5){
   panel(x-28,y-10,56,34,'#f6b7c8',ink);panel(x-28,y-12,56,15,'#fff4d9',ink);
   for(const d of [-14,0,14]){g.fillStyle='#3975a5';g.fillRect(x+d-2,y-28,4,15);oval(x+d,y-31,3.5,5,'#f5b82e',ink)}
 }else{
   oval(x-5,y+8,29,20,'#f8cf46',ink);oval(x+14,y-15,18,18,'#f8cf46',ink);
   oval(x+32,y-12,11,6,'#ef8d32',ink);oval(x+18,y-20,3,3,ink);
   oval(x-10,y+7,13,8,'#e8b72d');
 }
}
function cardboard(x,y,z){
 const g=A.ctx,h=z/2;
 panel(x-h+3,y-h+3,z-6,z-6,'#d8a66b','#4d321a',false,2.5);
 g.fillStyle='#efd2a4';g.fillRect(x-6,y-h+5,12,z-10);
 if(locked())write('heavy',x,y+h-11,z-4,12,'#30271f');
}
function geometry(){
 const W=A.W,cx=W/2,cy=263;
 const seats=[[W*.23,124],[W*.77,124],[W*.23,410],[W*.77,410]];
 const spots=seats.map(([x,y])=>[cx+(x-cx)*.50,cy+(y-cy)*.50]);
 return {cx,cy,seats,spots};
}
function draw(){
 if(!A||!s.seats)return;
 // Keep the same roomy layout on phones and desktop panels.
 if(A.H!==596){A.H=596;A.cv.height=Math.round(596*A.dpr);A.cv.style.aspectRatio=A.W+' / 596';A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
 const g=A.ctx,c=C(),W=A.W,{cx,cy,seats,spots}=geometry(),n=A.step;
 const hidden=unseen()||(n===5&&!s.solved);
 zones=[];g.fillStyle=c.bg;g.fillRect(0,0,W,596);
 write(goalText(),W/2,25,W-20,20,c.ink,SERIF);
 seats.forEach(([x,y],i)=>{
   const w=s.seats[i],blocked=s.box===i;
   const len=Math.hypot(x-cx,y-cy);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+(x-cx)*(len-30)/len,cy+(y-cy)*(len-30)/len);
   g.lineWidth=w?4:2;g.strokeStyle=!w?c.edge:hidden?c.edge:blocked?c.bad:c.good;
   g.setLineDash(!w||blocked?[7,7]:[]);g.stroke();g.setLineDash([]);
 });
 toy(cx,cy);
 const z=Math.min(64,W*.19);
 spots.forEach(([x,y],i)=>{
   if(i===s.box){
     if(!s.held||s.held.kind!=='box')cardboard(x,y,z);
     else panel(x-z/2,y-z/2,z,z,c.bg,c.edge,true);
   }else{
     panel(x-z/2,y-z/2,z,z,c.card,c.edge,true);
     write(friendsMove()&&locked()?'':'·',x,y,z,22,c.muted);
   }
   zones.push({x:x-z/2-3,y:y-z/2-3,w:z+6,h:z+6,i,kind:'spot'});
 });
 seats.forEach(([x,y],i)=>{
   const w=s.seats[i];
   if(w){
     if(s.pick===i)oval(x,y,38,38,c.sel,c.selEdge);
     person(w,x,y);
     const ly=i<2?61:465;
     const text=hidden?NAME[w]:w==='me'?(sees(w)?'You see it':'You can’t see'):NAME[w]+(sees(w)?' sees it':' can’t see');
     const lw=Math.min(142,W*.46);
     if(hidden)write(text,x,ly,lw,17,c.ink);
     else{panel(x-lw/2,ly-15,lw,30,sees(w)?c.goodBg:c.badBg,null);write(text,x,ly,lw-6,16,sees(w)?c.good:c.bad)}
   }else{
     oval(x,y,28,28,c.card,c.edge);
     write('empty',x,y,55,14,c.muted);
     write('Empty seat',x,i<2?61:465,Math.min(142,W*.46),16,c.muted);
   }
   zones.push({x:x-38,y:y-35,w:76,h:72,i,kind:'seat'});
 });
 let fb=s.note;
 if(unseen())fb='What do you think? Pick first.';
 else if(!fb)fb=hidden?'Look at where the box is.':plainStatus();
 else if(!hidden&&n!==5&&s.wrong)fb=plainStatus()+' '+s.note;
 // Show the sandbox progress without relying on memory.
 if(n===4&&!s.note&&!A.isDone)fb=plainStatus()+' '+(s.movedFriend&&s.movedBox?'Now let everyone see.':s.movedFriend?'Now move the box.':s.movedBox?'Now move a friend.':'');
 panel(10,494,W-20,92,c.card,c.edge);
 let fs=W<360?17:19;g.font='800 '+fs+'px '+FONT;if(fb.length>110)fs=16;
 write(fb,W/2,540,W-40,fs,s.wrong?c.bad:c.ink);
 if(s.held&&s.held.moved){
   if(s.held.kind==='box')cardboard(s.held.x,s.held.y,z);
   else person(s.seats[s.held.i],s.held.x,s.held.y);
 }
 A.fx.draw(g);
}
const within=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;

/* Dragging moves the box or a friend; tapping does the same in one or two taps. */
const gestures={
 down(p){
   const hit=[...zones].reverse().find(h=>within(p,h));if(!hit)return false;
   s.press={...hit,sx:p.x,sy:p.y};
   if(hit.kind==='spot'&&hit.i===s.box&&!locked())s.held={kind:'box',i:hit.i,x:p.x,y:p.y,moved:false};
   if(hit.kind==='seat'&&s.seats[hit.i]&&friendsMove())s.held={kind:'friend',i:hit.i,x:p.x,y:p.y,moved:false};
   if(s.held&&unseen())s.held=null;
   return true;
 },
 move(p){if(!s.held||!s.press)return;s.held.x=p.x;s.held.y=p.y;if(Math.hypot(p.x-s.press.sx,p.y-s.press.sy)>8)s.held.moved=true;A.redraw()},
 up(p){
   const from=s.press,held=s.held;s.press=null;s.held=null;
   if(!from||!p){A.redraw();return}
   const hit=[...zones].reverse().find(h=>within(p,h));
   if(held&&held.moved){
     if(!hit){A.redraw();return}
     if(held.kind==='box')moveBox(hit.i);else moveFriend(held.i,hit.i);
     return;
   }
   if(!hit||hit.i!==from.i||hit.kind!==from.kind){A.redraw();return}
   if(!ready())return;
   if(s.pick!==null){
     if(from.i===s.pick){s.pick=null;update()}else moveFriend(s.pick,from.i);
     return;
   }
   if(from.kind==='seat'){
     if(friendsMove()&&s.seats[from.i]){s.pick=from.i;s.note='Now tap where '+(s.seats[from.i]==='me'?'you':NAME[s.seats[from.i]])+' should sit.';s.wrong=false;update()}
     return;
   }
   moveBox(from.i);
 }
};

function clearFeedback(){if(chal)chal.querySelectorAll('.fl-fb').forEach(e=>e.remove())}
function check(){
 if(A.step!==5||s.solved)return;
 const q=QUIZ[qi],b=blocker();let m='';
 if(b===q.hide){
   s.solved=true;s.note='';s.wrong=false;A.win();clearFeedback();
   box.el('p',{class:'fl-fb',role:'status'},chal,'✓ Yes! '+plainStatus());
   const next=box.el('button',{type:'button',class:'lbtn big'},chal,'Next challenge →');
   next.onclick=()=>{qi=(qi+1)%QUIZ.length;open()};
 }else{
   if(b==='me')m='The box is in front of you. You cannot see the cake. This game needs both of your friends to see it.';
   if(q.hide===null&&b!==null&&b!=='me')m=NAME[b]+' still cannot see the cake. '+(q.lock?'Move '+NAME[b]+' to the empty seat.':'Put the box on the empty side.');
   if(q.hide!==null&&b===null)m='Everyone can see the cake now. Put the box in front of '+(q.hide==='me'?'you':NAME[q.hide])+'.';
   if(q.hide!==null&&b!==null&&b!=='me')m='You hid the cake from '+NAME[b]+'. This time, hide it from '+(q.hide==='me'?'you':NAME[q.hide])+' only.';
   if(q.hide!==null&&b==='me')m='The box is in front of you, not in front of '+NAME[q.hide]+'. Put it between '+NAME[q.hide]+' and the cake.';
   if(q.hide!==null&&b==='pip'&&q.hide==='me')m='Pip cannot see the cake. Put the box between you and the cake.';
   if(q.hide!==null&&b==='kit'&&q.hide==='me')m='Kit cannot see the cake. Put the box between you and the cake.';
   s.note=m;s.wrong=true;A.sound.miss();clearFeedback();
   box.el('p',{class:'fl-fb',role:'status'},chal,'✗ '+m);
 }
 update();
}
function controls(){
 if(!ctrl)return;
 const active=document.activeElement;
 const focusKey=active&&box.fig.contains(active)?active.getAttribute('data-k'):null;
 ctrl.textContent='';
 const n=A.step;
 let parent=ctrl;
 if(n===5){
   let row=chal.querySelector('.fl-pick');
   if(!row)row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Challenge controls'},chal);
   row.textContent='';parent=row;
   if(s.solved){row.remove();return}
 }
 const add=(key,text,fn)=>{
   const b=box.el('button',{type:'button',class:'lbtn','data-k':key},parent,text);
   b.style.minHeight='48px';b.style.fontSize='17px';b.style.padding='8px 14px';b.onclick=fn;
 };
 if(!locked()){
   [0,1,2,3].forEach(i=>{const w=s.seats[i];add('b'+i,w===null?'Box to empty side':w==='me'?'Box in front of me':'Box in front of '+NAME[w],()=>moveBox(i))});
 }
 if(friendsMove()){
   const empty=s.seats.indexOf(null);
   ['pip','kit','me'].forEach(w=>{
     if(n===3&&w!=='pip')return;
     const from=s.seats.indexOf(w);
     if(n===4){
       // In free play, rotating through the other seats lets every seat be reached with buttons.
       add('f'+w,'Move '+(w==='me'?'me':NAME[w])+' to empty seat',()=>moveFriend(from,empty));
     }else add('f'+w,'Move '+(w==='me'?'me':NAME[w])+' to empty seat',()=>moveFriend(from,empty));
   });
 }
 if(n===5)add('check','Check',check);
 else add('reset','Start again',()=>open());
 if(focusKey){const el=[...box.fig.querySelectorAll('[data-k]')].find(e=>e.getAttribute('data-k')===focusKey);if(el)el.focus({preventScroll:true})}
}
function open(){
 if(!A)return;demoId++;fresh();
 if(A.step===5){chal.textContent='';box.el('p',{},chal,QUIZ[qi].q)}
 refresh();
}
function show(n){
 open();const id=demoId;
 const to=w=>moveBox(s.seats.indexOf(w));
 const walk=()=>{const f=s.seats.indexOf(blocker());if(f>=0&&blocker()!==null)moveFriend(f,s.seats.indexOf(null))};
 const plans={
  0:[()=>to(null)],
  1:[()=>to('kit'),()=>to('pip')],
  2:[()=>to('me')],
  3:[()=>walk()],
  4:[()=>walk(),()=>to('kit'),()=>to(null)]
 };
 let k=0;
 const tick=()=>{if(id!==demoId||A.step!==n)return;const f=plans[n][k++];if(!f)return;f();setTimeout(tick,350)};
 setTimeout(tick,150);
}
const STEPS=[
 {h:'Show Pip the duck',p:'Drag the box, or tap a spot. A spot is on the path to each friend.',predict:{q:'You can see the duck. A box is between Pip and the duck. Can Pip see it?',opts:['Yes, I can see it','No, the box is in the way'],ans:1},task:'Help everyone see the duck',yay:'Everyone can see the duck now.'},
 {h:'Keep a surprise',p:'Hide the duck from just one friend. Check who can see it.',task:'Hide the duck from Kit, then from Pip',yay:'You chose who could see the duck. The same box hides it from one friend at a time.'},
 {h:'What can you see?',p:'Sam says, "If I cannot see it, nobody can." Test what Sam says.',predict:{q:'Put the box between you and the duck. Can Pip and Kit see the duck?',opts:['No, nobody can see it','Yes, they can see it'],ans:1},task:'Put the box between you and the duck',yay:'You cannot see the duck, but your friends can. Each friend has their own view.'},
 {h:'Move to a new seat',p:'This box is too heavy to move. Drag Pip to the empty seat, or tap Pip and then the empty seat.',predict:{q:'The box cannot move. Can Pip still get to see the duck?',opts:['Yes, Pip can move','No, nobody can help Pip'],ans:0},task:'Move Pip so Pip can see',yay:'Pip moved. Now nothing is between Pip and the duck.'},
 {h:'Try your own',p:'Move the box. Move a friend by dragging or tapping. Then help everyone see the duck.',task:'Move the box and a friend, then show everyone',yay:'You can move the box or move a friend. Then ask, "Can you see it?"'},
 {h:'Challenge',p:''}
];
STEPS.forEach((st,n)=>{st.go=()=>{if(A.step===n)open()};if(st.task){st.show=()=>show(n);st.onPredict=()=>{s.note='';finish();update()}}});
FK.shell(box,{steps:STEPS,ratio:.9,tall:1.85,draw,onStep:Z=>{ctrl.hidden=Z.step===5;chal.hidden=Z.step!==5;controls()},
init:Z=>{A=Z;const under=box.el('div',{class:'fl-below'},A.below);ctrl=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Move the box or friends'},under);
 chal=box.el('div',{class:'fl-chal'},A.below);A.gest(gestures);}}).start()})})();
