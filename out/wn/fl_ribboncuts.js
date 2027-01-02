/* Flagship - Each cut makes one more piece (Mathematics, ages 5-6).
   Scissors split a strip at chosen marks. The separated pieces reveal why a straight strip has one more piece than cuts.
   A closed loop breaks that rule: its first cut only opens the loop. */
(()=>{
const LIGHT={bg:'#f5f3eb',ink:'#22201c',muted:'#4e493f',line:'#756c5c',paper:'#fffdf7',good:'#145f32',bad:'#962b16'};
const DARK={bg:'#181d21',ink:'#f6f2e8',muted:'#d5cfc2',line:'#aaa393',paper:'#282f34',good:'#a0e3b4',bad:'#ffbbaa'};
const RIBBON=['#f2b8a2','#f6d77b','#acd8c1','#aecdea','#d8bce7','#f3c5dc'];
const CH=[
 {q:'Give 3 friends one piece each. Make 3 pieces from this straight ribbon.',loop:false,want:3,start:[]},
 {q:'Make 3 pieces from this ribbon loop.',loop:true,want:3,start:[]},
 {q:'Make 5 pieces from this straight ribbon.',loop:false,want:5,start:[1]},
 {q:'Join these pieces back. Make 2 pieces from the straight ribbon.',loop:false,want:2,start:[0,2,4]}
];
const N=5,HT=548;
const countWord=(n,one,many)=>n+' '+(n===1?one:many);
VIS.reg('flagribboncuts',holder=>{
 holder.fig.classList.add('young');
 let A,bar,quizBox;
 let cuts=[],loop=false,note='',bad=false,qi=0,solved=false,demo=0,drag=null,seen=new Set();
 const P=()=>A.col.dark?DARK:LIGHT;
 const isLoop=()=>A.step===5?CH[qi].loop:A.step===2||(A.step===4&&loop);
 const pieces=()=>isLoop()?Math.max(1,cuts.length):cuts.length+1;
 const waiting=()=>A.step<5&&!!STEPS[A.step].predict&&A.pred[A.step]==null;
 const summary=()=>countWord(cuts.length,'cut','cuts')+', '+countWord(pieces(),'piece','pieces')+'.';

 function segments(){
   /* Return groups of the six little sections; groups are consecutive sections between cuts. */
   const cutsSorted=[...cuts].sort((a,b)=>a-b);
   if(!cutsSorted.length)return [N+1];
   if(!isLoop()){
     const bounds=[-1,...cutsSorted,N];
     return bounds.slice(1).map((b,i)=>b-bounds[i]);
   }
   return cutsSorted.map((v,i)=>i<cutsSorted.length-1?cutsSorted[i+1]-v:N+1-v+cutsSorted[0]);
 }
 function geometry(){
   const W=A.W;
   if(isLoop()){
     const cx=W/2,cy=181,rx=Math.min(W*.32,150),ry=100;
     return {cx,cy,rx,ry,marks:Array.from({length:N},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/N;return {x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a),a}})};
   }
   const left=15,right=W-15,span=(right-left)/(N+1);
   return {left,right,span,marks:Array.from({length:N},(_,i)=>({x:left+span*(i+1),y:155}))};
 }
 function label(str,x,y,size=17,color=P().ink,width=A.W-28){
   const g=A.ctx;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
   g.font='800 '+size+'px Nunito,system-ui,sans-serif';
   const lines=[];let line='';
   for(const word of str.split(' ')){
     const test=line?line+' '+word:word;
     if(line&&g.measureText(test).width>width){lines.push(line);line=word}else line=test;
   }
   if(line)lines.push(line);
   lines.forEach((l,i)=>g.fillText(l,x,y+(i-(lines.length-1)/2)*(size+3),width));
 }
 function rect(x,y,w,h,fill,stroke,r=10){
   const g=A.ctx;A.paint.rrect(x,y,Math.max(w,2),Math.max(h,2),Math.min(r,Math.max(w,2)/2,Math.max(h,2)/2));
   g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}
 }
 function scissors(x,y){
   const g=A.ctx;g.save();g.translate(x,y);g.lineCap='round';
   g.strokeStyle='#30291f';g.fillStyle='#fff4cf';g.lineWidth=3;
   g.beginPath();g.arc(0,0,23,0,2*Math.PI);g.fill();g.stroke();
   g.strokeStyle='#40372c';g.lineWidth=4;
   g.beginPath();g.moveTo(-9,10);g.lineTo(13,-15);g.moveTo(9,10);g.lineTo(-13,-15);g.stroke();
   g.strokeStyle='#a52f35';g.lineWidth=3.5;
   for(const d of [-1,1]){g.beginPath();g.arc(d*10,12,6,0,2*Math.PI);g.stroke()}
   g.restore();
 }
 const tool=()=>({x:A.W/2,y:331});

 function draw(){
   if(!A)return;
   if(A.H!==HT){A.H=HT;A.cv.height=Math.round(HT*A.dpr);A.cv.style.aspectRatio=A.W+' / '+HT;A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
   const g=A.ctx,c=P(),W=A.W,geo=geometry(),closed=isLoop();
   const hide=waiting()||(A.step===5&&!solved);
   g.fillStyle=c.bg;g.fillRect(0,0,W,HT);
   label(closed?'Ribbon loop':'Straight ribbon',W/2,27,21,c.ink);

   if(!closed){
     /* Separated sections keep their original lengths, but shift apart so every piece is visible. */
     let group=0;
     const start=[0];
     const sorted=[...cuts].sort((a,b)=>a-b);
     const bounds=[0,...sorted.map(i=>i+1),N+1];
     const gap=sorted.length?Math.min(9,5+sorted.length):0;
     const usable=W-30-gap*(bounds.length-2);
     const unit=usable/(N+1);
     for(let i=0;i<bounds.length-1;i++){
       const x=15+bounds[i]*unit+i*gap,w=(bounds[i+1]-bounds[i])*unit;
       group=i;
       rect(x,128,w,54,RIBBON[group%RIBBON.length],'#40372c',5);
       g.fillStyle='#6b4b35';
       for(let dx=12;dx<w-6;dx+=20){g.beginPath();g.arc(x+dx,137,2,0,Math.PI*2);g.fill()}
     }
   }else{
     const sorted=[...cuts].sort((a,b)=>a-b);
     const at=i=>-Math.PI/2+i*2*Math.PI/N;
     if(!sorted.length)arc(geo,0,2*Math.PI,RIBBON[0]);
     else sorted.forEach((v,k)=>{
       const next=k+1<sorted.length?sorted[k+1]:sorted[0]+N;
       const a=at(v),b=at(next),mid=(a+b)/2;
       g.save();
       if(sorted.length>1)g.translate(Math.cos(mid)*9,Math.sin(mid)*9);
       arc(geo,a+.10,b-.10,RIBBON[k%RIBBON.length]);
       g.restore();
     });
   }

   geo.marks.forEach((m,i)=>{
     const cut=cuts.includes(i);
     let x=m.x,y=m.y;
     if(!closed){
       /* Marker positions sit above the ribbon; cutting separates the ribbon itself below them. */
       const sorted=[...cuts].sort((a,b)=>a-b);
       const gap=sorted.length?Math.min(9,5+sorted.length):0;
       const unit=(W-30-gap*sorted.length)/(N+1);
       const before=sorted.filter(v=>v<i).length;
       x=15+(i+1)*unit+before*gap+(cut?gap/2:0);
       y=96;
       g.save();g.strokeStyle=cut?c.bad:c.line;g.lineWidth=2;g.setLineDash(cut?[]:[5,4]);
       g.beginPath();g.moveTo(x,117);g.lineTo(x,127);g.moveTo(x,183);g.lineTo(x,194);g.stroke();g.restore();
     }else{
       x=geo.cx+(m.x-geo.cx)*1.0;y=m.y;
     }
     g.beginPath();g.arc(x,y,cut?18:19,0,Math.PI*2);
     g.fillStyle=cut?'#402f29':'#fffdf5';g.fill();g.strokeStyle=A.col.dark?'#d5cfc2':'#40372c';g.lineWidth=2.5;g.stroke();
     label(cut?'×':String(i+1),x,y+1,17,cut?'#fff8e8':'#272219',34);
   });

   if(closed&&!hide)label(countWord(pieces(),'piece','pieces'),geo.cx,geo.cy,20,c.ink,geo.rx*1.35);
   if(!closed)label('Tap a number to cut. Tap × to join.',W/2,235,16,c.muted);
   else label('Tap a number to cut. Tap × to join.',W/2,305,15,c.muted);

   /* Lower tray lists the separate pieces as individual ribbons. */
   if(!hide){
     const seg=segments(),total=seg.reduce((a,b)=>a+b,0);
     const available=W-40,spacing=7,u=(available-spacing*(seg.length-1))/total;
     let x=20;
     const y=closed?270:270;
     if(!closed){
       label('Pieces side by side',W/2,263,14,c.muted);
       seg.forEach((len,i)=>{rect(x,y+12,len*u,17,RIBBON[i%RIBBON.length],'#40372c',4);x+=len*u+spacing});
     }
   }
   const t=tool();
   if(!(drag&&drag.moved))scissors(t.x,t.y+9);
   label('Drag scissors to a number to cut',W/2,373,15,c.muted);

   rect(12,391,W-24,57,c.paper,c.line);
   if(hide)label(waiting()?'Pick what you think first.':'Check when you are ready.',W/2,419,17,c.ink);
   else{
     label('Cuts: '+cuts.length,W*.27,419,21,c.ink,W*.4);
     label('Pieces: '+pieces(),W*.72,419,21,c.ink,W*.43);
   }
   const msg=waiting()?'What do you think will happen?':note||instructions();
   label(msg,W/2,500,17,bad?c.bad:c.ink,W-28);
   if(drag&&drag.moved)scissors(drag.x,drag.y);
   A.fx.draw(g);
 }
 function arc(geo,a,b,color){
   const g=A.ctx;
   for(const [width,col] of [[25,'#40372c'],[20,color]]){
     g.beginPath();g.ellipse(geo.cx,geo.cy,geo.rx,geo.ry,0,a,b);
     g.lineWidth=width;g.strokeStyle=col;g.lineCap='butt';g.stroke();
   }
 }
 function instructions(){
   switch(A.step){
     case 0:return 'Cut the ribbon once.';
     case 1:return 'Make 4 pieces. Each friend gets one.';
     case 2:return cuts.length===0?'Cut the loop twice.':cuts.length===1?'The first cut opened the loop. Cut once more.':'The loop is cut.';
     case 3:return 'Join pieces until 2 are left.';
     case 4:return 'Make 3 pieces with a straight ribbon, and 3 with a loop.';
     default:return solved?'Done!':'Change the cuts, then press Check.';
   }
 }
 function resetChallenge(){if(quizBox)quizBox.querySelectorAll('.fl-fb').forEach(e=>e.remove())}
 function finish(){
   const n=A.step;if(n===5||waiting())return;
   let ok=false;
   if(n===0)ok=cuts.length===1;
   if(n===1)ok=pieces()===4;
   if(n===2)ok=cuts.length===2;
   if(n===3)ok=pieces()===2&&seen.has('joined');
   if(n===4){
     if(pieces()===3)seen.add(isLoop()?'loop3':'straight3');
     ok=seen.has('loop3')&&seen.has('straight3');
   }
   if(ok&&!A.isDone){A.done(STEPS[n].yay+A.reveal(n))}
   return ok;
 }
 function refresh(){
   if(!A)return;
   const hide=waiting()||(A.step===5&&!solved);
   const desc=(isLoop()?'Ribbon loop. ':'Straight ribbon. ')+
     (cuts.length?'Cut at spots '+[...cuts].sort((a,b)=>a-b).map(i=>i+1).join(', ')+'. ':'No cuts. ')+
     (hide?'':summary()+' ')+(note||instructions());
   A.cv.setAttribute('aria-label',desc.trim());
   renderControls();A.redraw();
 }
 function changed(){
   refresh();
   holder.say(waiting()?'Pick what you think first.':[note||instructions(),(A.step===5&&!solved)?'':summary()].filter(Boolean).join(' '));
 }
 function toggle(i,onlyCut=false){
   if(A.step===5&&solved)return;
   if(waiting()){note='Pick what you think first.';changed();return}
   bad=false;note='';
   if(cuts.includes(i)){
     if(onlyCut){note='This spot is already cut. Pick another spot.';changed();return}
     cuts=cuts.filter(v=>v!==i);seen.add('joined');
     note='Joined. Two pieces are now one piece.';
     if(isLoop()&&cuts.length===0)note='Joined back into a loop. Still one piece.';
   }else{
     const opening=isLoop()&&cuts.length===0;
     cuts.push(i);
     note=opening?'The loop opens. It is still one piece.':'One cut split one piece into two.';
   }
   if(A.step===5)resetChallenge();
   A.sound.tick();
   if(finish()&&A.step!==5)note=STEPS[A.step].yay;
   if(A.step===4&&!A.isDone)note=(seen.has('straight3')?'Straight: done. ':'')+(seen.has('loop3')?'Loop: done. ':'')+
       (!seen.has('straight3')?'Make 3 pieces with a straight ribbon. ':'Make 3 pieces with a loop. ');
   changed();
 }
 function check(){
   if(A.step!==5||solved)return;
   const q=CH[qi],p=pieces();let m='';
   if(p===q.want){
     solved=true;bad=false;note='✓ Yes! '+summary();A.win();
   }else{
     if(!cuts.length&&!q.start.length)m='You have not cut yet. Start by cutting at one spot.';
     else if(!q.loop&&cuts.length===q.want)m='You made '+q.want+' cuts. A straight ribbon starts as 1 piece, so join one cut.';
     else if(q.loop&&p===q.want-1)m='The first cut only opened the loop. A loop needs one cut for each piece.';
     else if(p<q.want)m='You have '+countWord(p,'piece','pieces')+'. You still need '+countWord(q.want-p,'more piece','more pieces')+'. Cut again.';
     else m='You have '+countWord(p,'piece','pieces')+', too many for this task. Join some pieces to get '+q.want+'.';
     bad=true;note=m;A.sound.miss();
   }
   resetChallenge();
   holder.el('p',{class:'fl-fb',role:'status'},quizBox,(solved?'':'✗ ')+note);
   if(solved){
     const b=holder.el('button',{type:'button',class:'lbtn big'},quizBox,'Next challenge →');
     b.onclick=()=>{qi=(qi+1)%CH.length;begin()};
   }
   changed();
 }
 function switchShape(value){
   if(loop===value)return;
   loop=value;cuts=[];note='';bad=false;
   changed();
 }
 function renderControls(){
   if(!bar)return;
   const focused=document.activeElement,key=focused&&holder.fig.contains(focused)?focused.getAttribute('data-rc'):null;
   bar.replaceChildren();
   const parent=A.step===5?quizBox:bar;
   quizBox.querySelectorAll('[data-rc]').forEach(e=>e.remove());
   const button=(id,text,fn,pressed)=>{
     const attrs={type:'button',class:'lbtn','data-rc':id};
     if(pressed!==undefined)attrs['aria-pressed']=String(pressed);
     const b=holder.el('button',attrs,parent,text);
     Object.assign(b.style,{minHeight:'48px',minWidth:'48px',fontSize:'16px',padding:'7px 11px'});
     b.onclick=fn;
   };
   if(A.step===5&&solved)return;
   if(A.step===4){
     button('straight','Straight ribbon',()=>switchShape(false),!loop);
     button('loop','Ribbon loop',()=>switchShape(true),loop);
   }
   for(let i=0;i<N;i++)button('s'+i,(cuts.includes(i)?'Join ':'Cut ')+'spot '+(i+1),()=>toggle(i));
   if(A.step===5)button('check','Check',check);
   else button('reset','Start again',begin);
   if(key){const el=[...holder.fig.querySelectorAll('[data-rc]')].find(e=>e.getAttribute('data-rc')===key);if(el)el.focus({preventScroll:true})}
 }
 function hitMark(p){
   const geo=geometry();let best=-1,dist=Infinity;
   geo.marks.forEach((m,i)=>{
     let x=m.x,y=m.y;
     if(!isLoop()){
       const sorted=[...cuts].sort((a,b)=>a-b),gap=sorted.length?Math.min(9,5+sorted.length):0;
       const unit=(A.W-30-gap*sorted.length)/(N+1);
       x=15+(i+1)*unit+sorted.filter(v=>v<i).length*gap+(cuts.includes(i)?gap/2:0);
       y=145;
     }
     const d=isLoop()?Math.hypot(p.x-x,p.y-y):(p.y>=65&&p.y<=211?Math.abs(p.x-x):Infinity);
     if(d<dist){dist=d;best=i}
   });
   return dist<=(isLoop()?34:Math.max(25,(A.W-30)/12)) ? best:-1;
 }
 function begin(){
   if(!A)return;
   demo++;drag=null;note='';bad=false;solved=false;seen=new Set();loop=false;
   cuts=A.step===3?[0,1,3]:A.step===5?[...CH[qi].start]:[];
   if(A.step===5){quizBox.replaceChildren();holder.el('p',{},quizBox,CH[qi].q)}
   refresh();
 }
 function demonstrate(n){
   begin();const token=demo;
   let plan=[];
   if(n===0)plan=[()=>toggle(2,true)];
   if(n===1)plan=[1,2,4].map(i=>()=>toggle(i,true));
   if(n===2)plan=[0,2].map(i=>()=>toggle(i,true));
   if(n===3)plan=[()=>toggle(0),()=>toggle(3)];
   if(n===4)plan=[()=>toggle(1,true),()=>toggle(3,true),()=>switchShape(true),()=>toggle(0,true),()=>toggle(2,true),()=>toggle(4,true)];
   let k=0;
   const run=()=>{if(token!==demo||A.step!==n)return;const action=plan[k++];if(action){action();setTimeout(run,300)}};
   setTimeout(run,120);
 }
 const STEPS=[
  {h:'Make one cut',p:'Drag the scissors onto the ribbon, or tap a number. Each cut goes all the way across.',predict:{q:'Cut one straight ribbon once. How many pieces?',opts:['1 piece','2 pieces','3 pieces'],ans:1},task:'Cut the ribbon once',yay:'One cut makes two pieces.'},
  {h:'Make four pieces',p:'Sam says, "Four cuts make four pieces." Test Sam on a straight ribbon.',predict:{q:'How many cuts make 4 pieces from one straight ribbon?',opts:['4 cuts','3 cuts','2 cuts'],ans:1},task:'Make 4 pieces',yay:'Four pieces need three cuts. You started with one piece.'},
  {h:'Try a loop',p:'This ribbon is joined end to end. Cut the loop.',predict:{q:'Cut a ribbon loop once. How many pieces?',opts:['1 piece','2 pieces','3 pieces'],ans:0},task:'Cut the loop twice',yay:'The first cut opened the loop. Two cuts made two pieces.'},
  {h:'Put pieces back',p:'Tap × to join two pieces. Can you leave just 2 pieces?',task:'Join pieces to make 2',yay:'Each join takes away one piece.'},
  {h:'Compare two ribbons',p:'Switch between a straight ribbon and a loop. Make 3 pieces with each.',task:'Make 3 pieces with each ribbon',yay:'Three pieces: 2 cuts for a straight ribbon, 3 cuts for a loop.'},
  {h:'Challenge',p:''}
 ];
 STEPS.forEach((s,n)=>{s.go=()=>{if(A.step===n)begin()};if(s.task){s.show=()=>demonstrate(n);s.onPredict=()=>{note='';refresh()}}});
 FK.shell(holder,{steps:STEPS,ratio:.85,tall:1.9,draw,
   onStep:z=>{bar.hidden=z.step===5;quizBox.hidden=z.step!==5;renderControls()},
   init:z=>{
     A=z;const below=holder.el('div',{class:'fl-below'},A.below);
     bar=holder.el('div',{class:'fl-ctl',role:'group','aria-label':'Cut or join the ribbon'},below);
     quizBox=holder.el('div',{class:'fl-chal'},A.below);
     A.gest({
       down(p){const t=tool();if(Math.hypot(p.x-t.x,p.y-(t.y+13))<=30){drag={x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false,tool:true};return true}
         const i=hitMark(p);if(i<0)return false;drag={x:p.x,y:p.y,i,tool:false};return true},
       move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;if(drag.tool&&Math.hypot(p.x-drag.sx,p.y-drag.sy)>6)drag.moved=true;A.redraw()},
       up(p){const d=drag;drag=null;if(!d||!p){A.redraw();return}
         const i=hitMark(p);
         if(d.tool){if(i>=0)toggle(i,true);else{note='Drop the scissors on a numbered spot.';bad=false;changed()}}
         else if(i===d.i)toggle(i);else A.redraw()}
     });
   }}).start();
})})();
