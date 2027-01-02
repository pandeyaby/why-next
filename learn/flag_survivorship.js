/* Flagship - Find the missing attempts: survivorship bias (Learning to Learn, ages 9-10).
   A harbour display shows only boats that arrived. Opening the full record reveals sunk boats and can reverse a conclusion. */
(()=>{
const LIGHT={bg:'#f4f1e8',ink:'#22201c',muted:'#4d473c',line:'#756c5c',paper:'#fffdf7',water:'#d7e8ec',deep:'#b9d3dc',good:'#145f32',bad:'#962b16',track:'#e5dfd0'};
const DARK={bg:'#181d21',ink:'#f6f2e8',muted:'#d5cfc2',line:'#aaa393',paper:'#282f34',water:'#d7e8ec',deep:'#b9d3dc',good:'#a0e3b4',bad:'#ffbbaa',track:'#3a4248'};
const HT=566,INK='#28251f';
const SC=[
 {kind:'plain',names:['Boats'],data:['111','100']},
 {kind:'sail',names:['Triangle sails','Square sails'],data:['1110','11']},
 {kind:'flag',names:['With flags','No flags'],data:['1100','00']},
 {kind:'plain',names:['Boats'],data:['1100','1100']},
 {kind:'sail',names:['Triangle sails','Square sails'],data:['1111','1111']}
];
const CH=[
 {q:'The harbour sign says every boat arrived. Build a fair record to check this claim.',kind:'plain',names:['Boats'],data:['110','100'],want:'all'},
 {q:'Check the claim: all triangle boats arrived. Record every triangle boat and no square boats.',kind:'sail',names:['Triangle sails','Square sails'],data:['1101','101'],want:'g0'},
 {q:'Check the claim: every boat with a flag arrived. Record all boats with flags, and only those.',kind:'flag',names:['With flags','No flags'],data:['1100','110'],want:'g0'},
 {q:'A visitor asks only which boats are on show in the harbour now. The harbour shows boats that arrived. Record just those boats.',kind:'sail',names:['Triangle sails','Square sails'],data:['101','110'],want:'arrived'}
];
VIS.reg('flagsurvivorship',holder=>{
 let A,bar,quizBox,boats=[],opening=0,picked=new Set(),note='',bad=false,qi=0,solved=false,demo=0,drag=null,seen=new Set(),hits=[];
 const P=()=>A.col.dark?DARK:LIGHT;
 const spec=()=>A.step===5?CH[qi]:SC[A.step];
 const recordMode=()=>A.step===3||A.step===5;
 const waiting=()=>A.step<5&&!!STEPS[A.step].predict&&A.pred[A.step]==null;
 const hiddenBoats=()=>boats.filter(b=>!b.ok);
 /* Opening the cover reveals sunk boats one at a time, in launch order. */
 function visible(b){
   if(recordMode()||b.ok)return true;
   const lost=hiddenBoats(),i=lost.indexOf(b);
   return i<Math.round(opening*lost.length);
 }
 /* Cards count as evidence when selected in record mode; otherwise every visible card is shown. */
 const counted=b=>recordMode()?picked.has(b.id):visible(b);
 function boatName(b){
   const s=spec();
   if(s.kind==='plain')return 'Boat '+(b.id+1);
   const types=s.kind==='sail'?['triangle sail','square sail']:['flag','no flag'];
   return 'Boat '+(b.id+1)+' ('+types[b.g]+')';
 }
 function summary(){
   const s=spec(),list=boats.filter(counted);
   if(!recordMode()&&!hiddenBoats().every(visible)){
     if(s.kind==='plain')return list.length+' '+(list.length===1?'boat':'boats')+' on show.';
     return [0,1].map(g=>s.names[g]+': '+list.filter(b=>b.g===g).length+' on show').join('. ')+'.';
   }
   if(!list.length)return 'No boats in the record.';
   if(s.kind==='plain'){
     const a=list.filter(b=>b.ok).length;
     return list.length+' '+(list.length===1?'boat':'boats')+': '+a+' arrived, '+(list.length-a)+' sunk.';
   }
   return [0,1].map(g=>{
     const l=list.filter(b=>b.g===g),a=l.filter(b=>b.ok).length;
     return s.names[g]+': '+a+' arrived'+(recordMode()||opening>0?', '+(l.length-a)+' sunk':' on show');
   }).join('. ')+'.';
 }
 function txt(str,x,y,size=16,color=P().ink,width=A.W-24,align='center'){
   const g=A.ctx;g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';
   g.font='800 '+size+'px Nunito,system-ui,sans-serif';
   const out=[];let cur='';
   for(const w of String(str).split(' ')){
     const next=cur?cur+' '+w:w;
     if(cur&&g.measureText(next).width>width){out.push(cur);cur=w}else cur=next;
   }
   if(cur)out.push(cur);
   out.forEach((l,i)=>g.fillText(l,x,y+(i-(out.length-1)/2)*(size+3),width));
 }
 function box(x,y,w,h,fill,stroke,dash=false){
   const g=A.ctx;g.save();A.paint.rrect(x,y,Math.max(2,w),Math.max(2,h),Math.min(10,Math.max(2,w)/2,Math.max(2,h)/2));
   g.fillStyle=fill;g.fill();
   if(stroke){g.strokeStyle=stroke;g.lineWidth=2;if(dash)g.setLineDash([5,4]);g.stroke()}
   g.restore();
 }
 function path(points,fill){
   const g=A.ctx;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
   g.fillStyle=fill;g.fill();g.strokeStyle=INK;g.lineWidth=1.8;g.stroke();
 }
 function drawBoat(b,x,y,scale=1){
   const g=A.ctx,s=spec();g.save();g.translate(x,y);g.scale(scale,scale);
   if(!b.ok){g.translate(0,12);g.rotate(-.28)}
   g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(0,9);g.lineTo(0,-36);g.stroke();
   if(s.kind==='sail'){
     if(b.g===0)path([[-2,-32],[-2,4],[-27,4]],'#edaa91');
     else path([[2,-29],[27,-29],[27,3],[2,3]],'#a9cbea');
   }else{
     path([[2,-29],[23,3],[2,3]],b.id%2?'#f3dda0':'#c6dfbf');
     if(s.kind==='flag'&&b.g===0)path([[0,-40],[-23,-36],[-19,-29],[-23,-23],[0,-26]],'#e8a65f');
   }
   path([[-29,8],[29,8],[19,23],[-19,23]],'#bd8d61');
   g.strokeStyle=INK;g.lineWidth=1.3;g.beginPath();g.moveTo(-23,14);g.lineTo(23,14);g.stroke();
   g.restore();
   g.save();g.strokeStyle='#315f70';g.lineWidth=2;
   const wy=y+(b.ok?22:13)*scale;
   g.beginPath();
   for(let k=-30;k<=30;k+=10){const xx=x+k*scale;if(k===-30)g.moveTo(xx,wy);else g.lineTo(xx,wy+(k%20===0?0:-3))}
   g.stroke();g.restore();
 }
 function track(){return {x:30,y:347,w:A.W-60,h:48}}
 function draw(){
   if(!A)return;
   if(A.H!==HT){A.H=HT;A.cv.height=Math.round(HT*A.dpr);A.cv.style.aspectRatio=A.W+' / '+HT;A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
   const g=A.ctx,c=P(),W=A.W,s=spec();
   g.fillStyle=c.bg;g.fillRect(0,0,W,HT);
   const full=hiddenBoats().every(visible);
   const heading=recordMode()?'Choose boats for your record':full?'Full record of every launch':opening>0?'Opening the full record':'Harbour display';
   txt(heading,W/2,21,19,c.ink);
   hits=[];
   box(10,38,W-20,292,c.water);
   for(let r=0;r<2;r++){
     const top=42+r*143;
     const row=boats.filter(b=>b.row===r);
     const shown=row.filter(visible);
     let rowName=s.kind==='plain'?(r===0?'First launches':'Later launches'):s.names[r];
     txt(rowName,22,top+13,15,INK,W-44,'left');
     const slot=(W-32)/4;
     shown.forEach((b,i)=>{
       const cx=W/2+(i-(shown.length-1)/2)*slot,cy=top+76;
       const w=Math.min(slot-6,112);
       if(recordMode()){
         const on=picked.has(b.id);
         box(cx-w/2,top+28,w,108,on?'#fff8df':c.water,on?'#174f35':'#55717a',!on);
       }else if(!b.ok)box(cx-w/2,top+28,w,108,c.deep,'#55717a',true);
       drawBoat(b,cx,cy-2,Math.min(1,(w-4)/62));
       const status=b.ok?'Arrived':'× Sunk';
       txt((b.id+1)+': '+status,cx,top+124,13,INK,w-2);
       if(recordMode())txt(picked.has(b.id)?'✓':'–',cx+w/2-10,top+39,14,INK,18);
       hits.push({id:b.id,x:cx-w/2,y:top+28,w,h:108});
     });
     if(!shown.length)txt('No boats on show',W/2,top+76,16,INK,W-50);
   }
   const t=track();
   if(recordMode()){
     box(12,t.y,W-24,t.h,c.paper,c.line,true);
     txt('Drop a boat here to add it to the record',W/2,t.y+24,15,c.ink,W-40);
   }else{
     box(12,t.y,W-24,t.h,c.paper,c.line);
     g.strokeStyle=c.line;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(t.x+8,t.y+33);g.lineTo(t.x+t.w-8,t.y+33);g.stroke();
     txt('Harbour',t.x+4,t.y+13,13,c.ink,100,'left');
     txt('Full record',t.x+t.w-4,t.y+13,13,c.ink,110,'right');
     const hx=t.x+16+opening*(t.w-32);
     g.beginPath();g.arc(hx,t.y+33,10,0,Math.PI*2);g.fillStyle='#f3d77f';g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
     txt('↔',hx,t.y+33,13,INK,20);
   }
   box(12,404,W-24,76,c.paper,c.line);
   const hideChallenge=A.step===5&&!solved;
   if(waiting())txt('Make your prediction first.',W/2,442,17,c.ink);
   else if(hideChallenge)txt('In your record: '+picked.size+' '+(picked.size===1?'boat':'boats'),W/2,442,17,c.ink);
   else{
     txt(recordMode()?'Your record':full?'Every launch counted':'What you can see now',W/2,419,14,c.muted);
     txt(summary(),W/2,450,16,c.ink,W-40);
   }
   txt(waiting()?'What do you think?':note||hint(),W/2,523,16,bad?c.bad:c.ink,W-28);
   if(drag&&drag.moved&&drag.id!=null){const b=boats[drag.id];drawBoat(b,drag.x,drag.y,.85)}
   A.fx.draw(g);
 }
 function hint(){
   switch(A.step){
    case 0:case 1:case 2:return 'Drag the slider to the right to open the full record.';
    case 3:return 'Add every sunk boat to the record.';
    case 4:return 'Tap square-sail boats to sink them.';
    default:return solved?'Record complete.':'Tap boats to add or remove them, then check.';
   }
 }
 function evaluate(){
   const n=A.step;if(n===5||waiting())return false;
   const full=opening===1;
   let ok=false;
   if(n<=2)ok=full;
   if(n===3)ok=boats.every(b=>picked.has(b.id));
   if(n===4){
     const tri=boats.some(b=>b.g===0&&b.ok),sq=boats.filter(b=>b.g===1&&b.ok).length;
     const sunkSq=boats.filter(b=>b.g===1&&!b.ok).length;
     const misleading=tri&&sq===0&&sunkSq>=2;
     if(!misleading)seen.delete('display');
     if(misleading&&opening===0)seen.add('display');
     ok=misleading&&full&&seen.has('display');
   }
   if(ok&&!A.isDone)A.done(STEPS[n].yay+A.reveal(n));
   return ok;
 }
 function refresh(announce=false){
   if(!A)return;
   const list=boats.filter(visible).map(b=>boatName(b)+(b.ok?' arrived':' sunk')+(recordMode()?(picked.has(b.id)?', in record':', not in record'):''));
   const desc=(recordMode()?'Record selection. ':opening===1?'Full record. ':'Harbour display. ')+list.join('; ')+'. '+(A.step===5&&!solved?'':summary()+' ')+(note||hint());
   A.cv.setAttribute('aria-label',desc.trim());
   controls();A.redraw();
   if(announce)holder.say(desc);
 }
 function clearFeedback(){if(quizBox)quizBox.querySelectorAll('.fl-fb').forEach(e=>e.remove())}
 function blocked(){
   if(A.step===5&&solved)return true;
   if(waiting()){note='Make your prediction first.';refresh(true);return true}
   return false;
 }
 function updated(){
   if(A.step===5)clearFeedback();
   if(evaluate())note=STEPS[A.step].yay;
   refresh(true);
 }
 function setOpening(v){
   if(blocked()||recordMode())return;
   opening=Math.max(0,Math.min(1,v));bad=false;
   if(opening===1)note='The sunk boats were launched too. Now every attempt counts.';
   else if(opening===0)note='Only boats that arrived are on show.';
   else note='Some sunk boats are now visible.';
   if(A.step===4){
     if(opening===0&&boats.some(b=>b.g===0&&b.ok)&&!boats.some(b=>b.g===1&&b.ok))note='The harbour now shows only triangle sails. Open the full record.';
     else if(opening>0&&!seen.has('display'))note='Sink every square sail, close the cover, then open it.';
   }
   updated();
 }
 function tapBoat(id,forceAdd=false){
   if(blocked())return;
   const b=boats[id];bad=false;
   if(recordMode()){
     if(picked.has(id)&&!forceAdd){picked.delete(id);note=boatName(b)+' removed from the record.'}
     else{picked.add(id);note=boatName(b)+' added to the record.'}
   }else if(A.step===4){
     b.ok=!b.ok;note='Boat '+(id+1)+(b.ok?' now arrives.':' now sinks.');
     evaluate();
     const ready=boats.some(z=>z.g===0&&z.ok)&&!boats.some(z=>z.g===1&&z.ok);
     if(ready&&opening===1)note='Every square sail has sunk. Close the cover to see the harbour display.';
     if(!boats.some(z=>z.g===0&&z.ok))note='Keep at least one triangle sail arriving.';
   }else{
     note=b.ok?'This boat arrived. The harbour shows successful boats.':'This boat sank, so the harbour display left it out.';
   }
   updated();
 }
 function target(b,want){return want==='all'||(want==='arrived'?b.ok:b.g===0)}
 function check(){
   if(A.step!==5||solved)return;
   const q=CH[qi],missing=boats.filter(b=>target(b,q.want)&&!picked.has(b.id)),extra=boats.filter(b=>!target(b,q.want)&&picked.has(b.id));
   let m='';
   if(!missing.length&&!extra.length){solved=true;bad=false;note='✓ Your record matches the question.';A.win()}
   else{
     if(!picked.size)m='Your record is empty. Add the boats needed to answer this question.';
     else if(q.want==='arrived'&&extra.length)m='You added sunk boats. This visitor asks only about boats on show in the harbour.';
     else if(extra.length)m='You added boats from the other group. The claim is only about '+(q.kind==='flag'?'boats with flags':'triangle sails')+'.';
     else if(missing.some(b=>!b.ok))m='You left out sunk boats. A fair test of this claim counts every attempt, including those that failed.';
     else m='You left out some boats that arrived. Add them too, so the record has every boat the question needs.';
     bad=true;note=m;A.sound.miss();
   }
   clearFeedback();
   holder.el('p',{class:'fl-fb',role:'status'},quizBox,(solved?'':'✗ ')+note);
   if(solved){
     const next=holder.el('button',{type:'button',class:'lbtn big'},quizBox,'Next challenge →');
     next.onclick=()=>{qi=(qi+1)%CH.length;begin()};
   }
   refresh(false);
 }
 function controls(){
   if(!bar)return;
   const f=document.activeElement,key=f&&holder.fig.contains(f)?f.getAttribute('data-sv'):null;
   bar.replaceChildren();quizBox.querySelectorAll('[data-sv]').forEach(e=>e.remove());
   if(A.step===5&&solved)return;
   const parent=A.step===5?quizBox:bar;
   const add=(id,text,fn,pressed)=>{
     const at={type:'button',class:'lbtn','data-sv':id};if(pressed!==undefined)at['aria-pressed']=String(pressed);
     const b=holder.el('button',at,parent,text);
     Object.assign(b.style,{minHeight:'48px',minWidth:'48px',fontSize:'16px',padding:'7px 10px'});b.onclick=fn;
   };
   if(!recordMode()){
     add('harbour','Harbour display',()=>setOpening(0),opening===0);
     add('full','Full record',()=>setOpening(1),opening===1);
   }
   if(recordMode()||A.step===4)boats.forEach(b=>{
     if(recordMode())add('b'+b.id,boatName(b),()=>tapBoat(b.id),picked.has(b.id));
     else add('b'+b.id,'Boat '+(b.id+1)+(b.g===0?' ▲': ' ■')+(b.ok?': sink':': fix'),()=>tapBoat(b.id));
   });
   if(A.step===5)add('check','Check',check);
   else add('reset','Start again',begin);
   if(key){const el=[...holder.fig.querySelectorAll('[data-sv]')].find(e=>e.getAttribute('data-sv')===key);if(el)el.focus({preventScroll:true})}
 }
 function begin(){
   if(!A)return;
   demo++;drag=null;note='';bad=false;solved=false;seen=new Set();opening=A.step===4?1:0;boats=[];
   spec().data.forEach((row,r)=>[...row].forEach(ch=>boats.push({id:boats.length,row:r,g:spec().kind==='plain'?0:r,ok:ch==='1'})));
   picked=new Set(boats.filter(b=>b.ok||(A.step===5&&CH[qi].want==='arrived')).map(b=>b.id));
   if(A.step===5){quizBox.replaceChildren();holder.el('p',{},quizBox,CH[qi].q)}
   refresh(false);
 }
 function demonstrate(n){
   if(waiting())return;
   begin();const token=demo;let plan=[];
   if(n<=2)plan=[()=>setOpening(.5),()=>setOpening(1)];
   if(n===3)plan=boats.filter(b=>!b.ok).map(b=>()=>tapBoat(b.id,true));
   if(n===4)plan=[...boats.filter(b=>b.g===1).map(b=>()=>tapBoat(b.id)),()=>setOpening(0),()=>setOpening(1)];
   let k=0;
   const run=()=>{if(token!==demo||A.step!==n)return;const fn=plan[k++];if(fn){fn();setTimeout(run,180)}};
   setTimeout(run,100);
 }
 const STEPS=[
  {h:'The harbour display',p:'An AI helper looks at the harbour and says, "Every boat on show arrived, so every boat that was launched arrived."',predict:{q:'Is the AI helper right?',opts:['Yes, the display shows real boats','Not necessarily: some boats may be missing','No, none of these boats arrived'],ans:1},task:'Open the full record',yay:'The display was true, but it left out the sunk boats.'},
  {h:'Compare two kinds of sail',p:'The harbour shows 3 triangle sails and 2 square sails. A friend says triangle sails must work better.',predict:{q:'Does the harbour display prove that triangle sails work better?',opts:['Yes, more triangle boats are on show','No, compare every boat that was launched','No, because square boats never arrived'],ans:1},task:'Open the full record of both sails',yay:'Both square sails arrived. Only 3 of 4 triangle sails did.'},
  {h:'What the successes share',p:'Every boat on show has a flag. Jo says, "All the boats that arrived had flags. Flags must keep boats afloat."',predict:{q:'What could weaken Jo’s claim?',opts:['Finding another arrived boat with a flag','Finding a sunk boat with a flag','Counting the harbour boats again'],ans:1},task:'Find out what happened to the other boats',yay:'Two boats with flags sank. A shared feature does not prove a cause.'},
  {h:'Recover the missing attempts',p:'Divers found the sunk boats. The log still lists only the boats that arrived.',task:'Add every sunk boat to the log',yay:'The log now has all 8 launches: 4 arrived and 4 sank.'},
  {h:'Make a misleading display',p:'Tap boats to sink or fix them. Make the harbour show only triangle sails, although square sails were launched too.',task:'Show only triangle sails, then open the full record',yay:'You made a true display that still hid a whole group.'},
  {h:'Challenge',p:''}
 ];
 STEPS.forEach((s,n)=>{s.go=()=>{if(A.step===n)begin()};if(s.task){s.show=()=>demonstrate(n);s.onPredict=()=>{note='';refresh(false)}}});
 /* Locate the boat card under a pointer, using the positions from the latest drawing. */
 function hitBoat(p){draw();const h=hits.find(z=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h);return h?h.id:null}
 function sliderValue(p){const t=track();return Math.max(0,Math.min(1,(p.x-(t.x+16))/(t.w-32)))}
 FK.shell(holder,{steps:STEPS,ratio:.85,tall:1.9,draw,
  onStep:z=>{bar.hidden=z.step===5;quizBox.hidden=z.step!==5;controls()},
  init:z=>{
   A=z;const below=holder.el('div',{class:'fl-below'},A.below);
   bar=holder.el('div',{class:'fl-ctl',role:'group','aria-label':'Explore the boat records'},below);
   quizBox=holder.el('div',{class:'fl-chal'},A.below);
   A.gest({
    down(p){
      if(blocked())return false;
      const t=track();
      if(!recordMode()&&p.y>=t.y-4&&p.y<=t.y+t.h+4){drag={slider:true,x:p.x,y:p.y};setOpening(sliderValue(p));return true}
      const id=hitBoat(p);if(id==null)return false;
      drag={id,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};return true;
    },
    move(p){
      if(!drag)return;
      if(drag.slider){setOpening(sliderValue(p));return}
      drag.x=p.x;drag.y=p.y;
      if(recordMode()&&Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;
      A.redraw();
    },
    up(p){
      const d=drag;drag=null;
      if(!d)return;
      if(d.slider){
        /* Snap to the nearest end so the final view is either the harbour or the full record. */
        setOpening(opening>=.5?1:0);return;
      }
      if(!p){A.redraw();return}
      if(d.moved){
        const t=track();
        if(p.y>=t.y-12&&p.y<=t.y+t.h+20)tapBoat(d.id,true);
        else{note='Drop the boat on the record area below.';bad=false;refresh(true)}
      }else tapBoat(d.id);
    }
   });
  }}).start();
})})();
