/* Flagship - Who does it? Word order in a sentence (English, ages 5-6).
   Animals act out an active sentence. Swapping the animals before and after the verb reverses the action. */
(()=>{
const LIGHT={bg:'#f5f3e8',ink:'#24211c',muted:'#504a3e',line:'#716957',paper:'#fffdf6',stage:'#e3efd9',accent:'#155b83',bad:'#982d18',good:'#145e31'};
const DARK={bg:'#191d20',ink:'#f5f1e7',muted:'#d3cdbf',line:'#a69e8e',paper:'#293033',stage:'#243a32',accent:'#9ed8fa',bad:'#ffb7a5',good:'#9fe0b1'};
const ANIMALS={
 cat:{color:'#e9b66f'},dog:{color:'#c99a70'},mouse:{color:'#c8c5c2'},lion:{color:'#f0cc64'},
 frog:{color:'#a6cf7c'},duck:{color:'#f5dc72'},pig:{color:'#f0b5bd'},rabbit:{color:'#f3ead9'},
 bear:{color:'#b98c68'},fox:{color:'#e9a15d'}
};
const scenes=[
 {animals:['dog','cat'],start:['dog','pushes','cat'],goal:['cat','pushes','dog'],verbs:['pushes']},
 {animals:['lion','mouse'],start:['lion','follows','mouse'],goal:['mouse','follows','lion'],verbs:['follows']},
 {animals:['frog','duck','pig'],start:['pig','washes','frog'],goal:['frog','washes','duck'],verbs:['washes']},
 {animals:['bear','rabbit','fox'],start:['rabbit','pushes','bear'],goal:['fox','washes','rabbit'],verbs:['pushes','washes']},
 {animals:['cat','duck','fox'],start:['cat','follows','duck'],goal:null,verbs:['follows','pushes','washes']}
];
const challenges=[
 {animals:['rabbit','fox'],start:['fox','follows','rabbit'],goal:['rabbit','follows','fox'],verbs:['follows']},
 {animals:['pig','cat','lion'],start:['lion','pushes','cat'],goal:['pig','pushes','lion'],verbs:['pushes']},
 {animals:['dog','frog','bear'],start:['bear','follows','dog'],goal:['dog','washes','frog'],verbs:['follows','pushes','washes']},
 {animals:['mouse','duck','rabbit'],start:['mouse','pushes','duck'],goal:['duck','pushes','mouse'],verbs:['pushes','follows']}
];
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const sentence=a=>'The '+a[0]+' '+a[1]+' the '+a[2]+'.';

VIS.reg('flagwhoaction',view=>{
 view.fig.classList.add('young');
 let A,bar,quiz;
 let cfg,cur,selected=null,drag=null,note='',wrong=false,qi=0,solved=false,token=0,tried=new Set();
 const pal=()=>A.col.dark?DARK:LIGHT;
 const pending=()=>A.step<5&&!!STEPS[A.step].predict&&A.pred[A.step]==null;

 function txt(s,x,y,size=17,color=pal().ink,max=A.W-24){
   const g=A.ctx;g.font='800 '+size+'px Nunito,system-ui,sans-serif';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
   const lines=[];let row='';
   for(const w of s.split(' ')){
     const next=row?row+' '+w:w;
     if(row&&g.measureText(next).width>max){lines.push(row);row=w}else row=next;
   }
   if(row)lines.push(row);
   lines.forEach((l,i)=>g.fillText(l,x,y+(i-(lines.length-1)/2)*(size+3),max));
 }
 function box(x,y,w,h,fill,stroke,lw=2){
   const g=A.ctx;A.paint.rrect(x,y,w,h,12);g.fillStyle=fill;g.fill();
   if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
 }
 function ellipse(x,y,rx,ry,fill){
   const g=A.ctx;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=fill;g.fill();
   g.strokeStyle='#352d25';g.lineWidth=2;g.stroke();
 }
 function animal(name,x,y,r=30){
   const g=A.ctx,c=ANIMALS[name].color,ink='#352d25';
   if(name==='lion')ellipse(x,y,r*1.28,r*1.28,'#b97c3d');
   if(name==='rabbit'){ellipse(x-r*.40,y-r*1.10,r*.23,r*.65,c);ellipse(x+r*.40,y-r*1.10,r*.23,r*.65,c)}
   else if(name==='cat'||name==='fox'){
     for(const d of [-1,1]){g.beginPath();g.moveTo(x+d*r*.95,y-r*.15);g.lineTo(x+d*r*.85,y-r*1.22);g.lineTo(x+d*r*.12,y-r*.75);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke()}
   }else if(name==='frog'){
     ellipse(x-r*.48,y-r*.65,r*.38,r*.38,c);ellipse(x+r*.48,y-r*.65,r*.38,r*.38,c);
   }else if(name!=='duck'){
     const big=name==='mouse';
     for(const d of [-1,1])ellipse(x+d*r*.78,y+(name==='dog'?-r*.22:-r*.72),r*(big?.53:.35),r*(name==='dog'?.75:big?.53:.35),c);
   }
   ellipse(x,y,r,r*.90,c);
   const eyeY=y-(name==='frog'?r*.62:r*.12);
   g.fillStyle=ink;
   for(const d of [-1,1]){g.beginPath();g.arc(x+d*r*.35,eyeY,Math.max(2.4,r*.10),0,Math.PI*2);g.fill()}
   if(name==='duck')ellipse(x,y+r*.25,r*.43,r*.20,'#e69b35');
   else if(name==='pig'){
     ellipse(x,y+r*.30,r*.35,r*.24,'#df939f');
   }else{
     ellipse(x,y+r*.23,r*.18,r*.13,ink);
     g.beginPath();g.arc(x,y+r*.30,r*.32,.15*Math.PI,.85*Math.PI);g.strokeStyle=ink;g.lineWidth=2;g.stroke();
   }
 }
 function arrow(x1,x2,y,label){
   const g=A.ctx,c=pal(),dir=x2>x1?1:-1;
   g.save();g.strokeStyle=c.accent;g.fillStyle=c.accent;g.lineWidth=4;g.lineCap='round';
   g.beginPath();g.moveTo(x1,y);g.lineTo(x2-dir*8,y);g.stroke();
   g.beginPath();g.moveTo(x2,y);g.lineTo(x2-dir*13,y-8);g.lineTo(x2-dir*13,y+8);g.closePath();g.fill();g.restore();
 }
 function layout(){
   const W=A.W,n=cfg.animals.length;
   const stage=cfg.animals.map((name,i)=>({name,x:W*(i+.5)/n,y:139,w:W/n-8}));
   const gap=8,left=10,unit=(W-20-2*gap)/3;
   const slots=[0,1,2].map(i=>({i,x:left+i*(unit+gap),y:325,w:unit,h:104}));
   return {stage,slots};
 }
 function goalText(){
   if(A.step===4)return 'Try a new action and swap who does it.';
   const t=cfg.goal;
   const clues={
     pushes:'The '+t[2]+' gets a push. The '+t[0]+' does it.',
     follows:'The '+t[2]+' goes in front. The '+t[0]+' goes behind.',
     washes:'The '+t[2]+' gets washed. The '+t[0]+' does it.'
   };
   return clues[t[1]];
 }
 function draw(){
   if(!A||!cfg)return;
   if(A.H!==540){A.H=540;A.cv.height=Math.round(540*A.dpr);A.cv.style.aspectRatio=A.W+' / 540';A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
   const g=A.ctx,c=pal(),W=A.W,L=layout(),hide=pending();
   g.fillStyle=c.bg;g.fillRect(0,0,W,540);
   txt(goalText(),W/2,29,19,c.ink,W-24);
   box(10,59,W-20,218,c.stage,c.line);
   L.stage.forEach(a=>{
     const active=a.name===cur[0]||a.name===cur[2];
     const pick=selected&&selected.kind==='animal'&&selected.name===a.name;
     if(pick)box(a.x-a.w/2+2,91,a.w-4,132,c.paper,c.accent,3);
     const r=Math.min(31,a.w*.27);
     animal(a.name,a.x,a.y,r);
     txt(cap(a.name),a.x,190,17,c.ink,a.w);
     txt(hide?'':a.name===cur[0]?'does it':a.name===cur[2]?(cur[1]==='follows'?'goes in front':'gets it'):'not in it',a.x,212,14,active&&!hide?c.accent:c.muted,a.w);
   });
   if(!hide){
     const from=L.stage.find(a=>a.name===cur[0]),to=L.stage.find(a=>a.name===cur[2]);
     // A following action points from the follower to the one in front: the arrow shows direction of the sentence.
     const y=249;
     arrow(from.x,to.x,y);
   }else txt('What do you think?',W/2,249,17,c.muted);

   L.slots.forEach((s,i)=>{
     const chosen=selected&&selected.kind==='slot'&&selected.i===i;
     txt(i===0?'Does it':i===1?'Action':'Gets it',s.x+s.w/2,307,14,c.muted,s.w+5);
     box(s.x,s.y,s.w,s.h,c.paper,chosen?c.accent:c.line,chosen?4:2);
     if(i===1){
       txt(cur[1],s.x+s.w/2,s.y+s.h/2,18,c.accent,s.w-8);
     }else{
       animal(cur[i],s.x+s.w/2,s.y+36,19);
       txt((i===0?'The ':'the ')+cur[i]+(i===2?'.':''),s.x+s.w/2,s.y+81,16,c.ink,s.w-6);
     }
   });
   txt(hide?'Read the cards from left to right.':sentence(cur),W/2,452,18,c.ink,W-20);
   txt(note||(pending()?'Pick what you think first.':'Drag an animal onto a word card.'),W/2,501,16,wrong?c.bad:c.ink,W-28);
   if(drag&&drag.moved&&drag.name){ellipse(drag.x,drag.y,27,27,c.paper);animal(drag.name,drag.x,drag.y,19)}
   A.fx.draw(g);
 }
 function equal(a,b){return a.every((v,i)=>v===b[i])}
 function clearQuiz(){if(quiz)quiz.querySelectorAll('.fl-fb').forEach(e=>e.remove())}
 function finish(){
   if(A.step===5||pending())return;
   const ok=A.step===4?tried.has('swap')&&tried.has('verb'):equal(cur,cfg.goal);
   if(ok&&!A.isDone)A.done(STEPS[A.step].yay+A.reveal(A.step));
 }
 function renderButtons(){
   if(!bar)return;
   const focused=document.activeElement;
   const key=focused&&view.fig.contains(focused)?focused.getAttribute('data-ws'):null;
   bar.replaceChildren();quiz.querySelectorAll('[data-ws]').forEach(e=>e.remove());
   if(A.step===5&&solved)return;
   const parent=A.step===5?quiz:bar;
   const add=(id,text,fn)=>{
     const b=view.el('button',{type:'button',class:'lbtn','data-ws':id},parent,text);
     b.style.minHeight='48px';b.style.fontSize='16px';b.style.padding='7px 11px';b.onclick=fn;
   };
   add('swap','Swap animals',swap);
   if(cfg.animals.length>2){
     // Selection buttons give every animal access to either sentence position without dragging.
     add('first',selected&&selected.kind==='animal'?'Put '+selected.name+' first':'Choose animal for first place',()=>chooseSlot(0));
     add('last',selected&&selected.kind==='animal'?'Put '+selected.name+' last':'Choose animal for last place',()=>chooseSlot(2));
     if(selected&&selected.kind==='slot'){
       cfg.animals.forEach(n=>add('pick-'+n,'Use '+n,()=>place(selected.i,n)));
     }
   }
   if(cfg.verbs.length>1)cfg.verbs.forEach(v=>add('verb-'+v,'Action: '+v,()=>verb(v)));
   if(A.step===5)add('check','Check',check);
   else add('reset','Start again',reset);
   if(key){
     const all=[...view.fig.querySelectorAll('[data-ws]')];
     const match=all.find(e=>e.getAttribute('data-ws')===key)||all.find(e=>e.getAttribute('data-ws').startsWith('pick-'));
     if(match)match.focus({preventScroll:true});
   }
 }
 function render(){
   if(!A||!cfg)return;
   A.cv.setAttribute('aria-label',goalText()+' Current sentence: '+sentence(cur)+(pending()?'': ' '+cap(cur[0])+' does the action.')+(note?' '+note:''));
   renderButtons();A.redraw();
 }
 function ready(){
   if(A.step===5&&solved)return false;
   if(pending()){note='Pick what you think first.';wrong=false;render();return false}
   return true;
 }
 function update(){
   wrong=false;
   if(A.step===5)clearQuiz();
   finish();render();
   view.say(sentence(cur)+(A.step===4?'':' '+(A.step!==5&&A.isDone?STEPS[A.step].yay:'')));
 }
 function swap(){
   if(!ready())return;
   [cur[0],cur[2]]=[cur[2],cur[0]];selected=null;tried.add('swap');
   note='The animals swapped places, so the action turned round.';A.sound.tick();update();
   finishNote();
 }
 function place(i,name){
   if(!ready())return;
   const other=i===0?2:0;
   if(cur[other]===name){[cur[i],cur[other]]=[cur[other],cur[i]];tried.add('swap')}
   else cur[i]=name;
   selected=null;note='Now read: '+sentence(cur);A.sound.tick();update();finishNote();
 }
 function verb(v){
   if(!ready())return;
   if(cur[1]!==v)tried.add('verb');
   cur[1]=v;selected=null;note='The action changed to "'+v+'".';A.sound.tick();update();finishNote();
 }
 function finishNote(){
   if(A.step!==5&&A.step!==4&&A.isDone){note=STEPS[A.step].yay}
   if(A.step===4)note=A.isDone?STEPS[4].yay:tried.has('swap')?'Now change the action.':tried.has('verb')?'Now swap the two animals.':note;
   if(A.step!==5&&A.step!==4&&!A.isDone){
     const t=cfg.goal;
     if(cur[0]===t[2]&&cur[2]===t[0])note='This turns the action round. Check who starts the sentence.';
     else if(cur[0]!==t[0])note='Look at the first animal. Who should do the action?';
     else if(cur[2]!==t[2])note='The first animal is right. Check the last animal.';
     else if(cur[1]!==t[1])note='The animals are right. Change the action.';
     wrong=true;
   }
   render();
 }
 function chooseSlot(i){
   if(!ready())return;
   if(selected&&selected.kind==='animal'){place(i,selected.name);return}
   if(selected&&selected.kind==='slot'&&selected.i!==i){swap();return}
   selected={kind:'slot',i};note='Choose an animal for the '+(i===0?'first':'last')+' place.';wrong=false;render();
 }
 function check(){
   if(A.step!==5||solved)return;
   const t=cfg.goal;let m='';
   if(equal(cur,t)){
     solved=true;wrong=false;note='✓ Yes! '+sentence(cur);A.win();
   }else{
     if(cur[0]===t[2]&&cur[2]===t[0])m='The animals are in the wrong order. In your sentence, the '+cur[0]+' '+cur[1]+' the '+cur[2]+'. Swap them.';
     else if(cur[0]!==t[0]&&cur[2]!==t[2])m='Neither animal is in the right place. Start with the animal that does the action.';
     else if(cur[0]!==t[0])m='The last animal is right, but the '+cur[0]+' is not the one that should do the action.';
     else if(cur[2]!==t[2])m='You chose the right animal to do the action. Change the animal after the action.';
     else m='Both animals are in the right places. Your action is "'+cur[1]+'", but the task needs "'+t[1]+'".';
     wrong=true;note=m;A.sound.miss();
   }
   clearQuiz();
   view.el('p',{class:'fl-fb',role:'status'},quiz,(solved?'':'✗ ')+note);
   if(solved){
     const b=view.el('button',{type:'button',class:'lbtn big'},quiz,'Next challenge →');
     b.onclick=()=>{qi=(qi+1)%challenges.length;reset()};
   }
   render();
 }
 function hit(p){
   const L=layout();
   for(const s of L.slots)if(p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h)return {kind:'slot',i:s.i,name:s.i===1?null:cur[s.i]};
   for(const a of L.stage)if(Math.abs(p.x-a.x)<=a.w/2&&p.y>=83&&p.y<=227)return {kind:'animal',name:a.name};
   return null;
 }
 function tap(h){
   if(!ready())return;
   if(h.kind==='animal'){
     if(selected&&selected.kind==='slot'){place(selected.i,h.name);return}
     if(cfg.animals.length===2){swap();return}
     selected={kind:'animal',name:h.name};note='Now tap the first or last place for the '+h.name+'.';wrong=false;render();return;
   }
   if(h.i===1){
     if(cfg.verbs.length>1)verb(cfg.verbs[(cfg.verbs.indexOf(cur[1])+1)%cfg.verbs.length]);
     else{note='This is the action. Change the animals before and after it.';wrong=false;render()}
     return;
   }
   if(cfg.animals.length===2&&!selected){swap();return}
   chooseSlot(h.i);
 }
 function reset(){
   if(!A)return;
   token++;cfg=A.step===5?challenges[qi]:scenes[A.step];cur=[...cfg.start];
   selected=null;drag=null;note='';wrong=false;solved=false;tried=new Set();
   if(A.step===5){quiz.replaceChildren();view.el('p',{},quiz,goalText())}
   render();
 }
 function demo(n){
   reset();const id=token;
   const t=cfg.goal;
   const actions=n===4?[swap,()=>verb('washes')]:[()=>place(0,t[0]),()=>place(2,t[2]),()=>{if(cur[1]!==t[1])verb(t[1])}];
   let k=0;
   const next=()=>{if(id!==token||A.step!==n)return;const f=actions[k++];if(f){f();setTimeout(next,350)}};
   setTimeout(next,120);
 }
 const STEPS=[
  {h:'Swap the animals',p:'The dog pushes the cat. Swap the two animals in the sentence by dragging or tapping.',predict:{q:'Put "the cat" first and "the dog" last. Who pushes?',opts:['The dog pushes','The cat pushes','Both push'],ans:1},task:'Make the cat push the dog',yay:'Now the cat pushes the dog.'},
  {h:'Big or small?',p:'A big lion and a small mouse are here. Read the words in order.',predict:{q:'"The mouse follows the lion." Can the small mouse be the one that follows?',opts:['No, the big lion does it','Yes, the mouse comes first','No animal follows'],ans:1},task:'Make the mouse follow the lion',yay:'The mouse follows the lion. Size does not tell you who does it.'},
  {h:'Pick from three',p:'Drag a friend onto a word card. Or tap a friend, then tap a card.',predict:{q:'Ben says, "If two sentences have the same animals and action, they mean the same." Is Ben right?',opts:['Yes, same words mean the same','No, the order can change who does it'],ans:1},task:'Make the frog wash the duck',yay:'The frog washes the duck. The first animal does the washing.'},
  {h:'Change the action',p:'Pick who does it, pick the action, and pick who gets it. Tap the action card to change it.',task:'Make the fox wash the rabbit',yay:'The fox washes the rabbit. Each place has its own job.'},
  {h:'Make your own',p:'Swap who does it, then choose a new action. Watch the arrow turn.',task:'Swap the animals and change the action',yay:'You changed who does it and what happens.'},
  {h:'Challenge',p:''}
 ];
 STEPS.forEach((s,n)=>{s.go=()=>{if(A.step===n)reset()};if(s.task){s.show=()=>demo(n);s.onPredict=()=>{note='';render()}}});
 FK.shell(view,{steps:STEPS,ratio:.85,tall:1.9,draw,
  onStep:z=>{bar.hidden=z.step===5;quiz.hidden=z.step!==5;renderButtons()},
  init:z=>{
   A=z;bar=view.el('div',{class:'fl-ctl',role:'group','aria-label':'Change the sentence'},A.below);
   quiz=view.el('div',{class:'fl-chal'},A.below);
   A.gest({
    down(p){const h=hit(p);if(!h)return false;drag={...h,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};return true},
    move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;A.redraw()},
    up(p){
      const d=drag;drag=null;if(!d||!p){A.redraw();return}
      const h=hit(p);
      if(d.moved){
        if(h&&h.kind==='slot'&&h.i!==1&&d.name)place(h.i,d.name);
        else A.redraw();
      }else if(h&&h.kind===d.kind&&h.i===d.i&&h.name===d.name)tap(h);
      else A.redraw();
    }
   });
  }}).start();
})})();
