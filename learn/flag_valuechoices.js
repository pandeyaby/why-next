/* Flagship - Values and identity (Personal & Social, ages 14-16).
  Learners reorder value priorities and see how a simple decision model favours different actions,
  including when origins, group pressure or a newly invented option enter the decision. */
(()=>{
const V=['Family','Achievement','Friendship'];
const SHORT=['Family','Achieve','Friends'];
const FILL=['#f3c9b5','#c4d9ef','#cce3c5'];
const ACT=[{name:'Family picnic',e:[1,-1,0]},{name:'Audition practice',e:[-1,1,0]},{name:'Friends outing',e:[0,-1,1]},{name:'Visit, then practise',e:[1,1,-1]}];
const ORIG=[{text:'Mastering a difficult song by practising alone',v:1},{text:'A classmate helped Sam through a hard week',v:2},{text:'Cooking dinner with relatives every Sunday',v:0}];
const CH=[{type:'choose',order:[1,0,2],q:'Nia’s order is Achievement, Family, Friendship. Choose the action that best fits Nia’s values.'},{type:'choose',order:[0,2,1],pressure:2,q:'Omar’s own order is Family, Friendship, Achievement. His friends are pushing him towards their outing. Choose the action that best fits Omar’s own values.'},{type:'rank',order:[0,1,2],q:'Arrange the values so Friends outing is the only leading action. Ravi also puts Family above Achievement.'},{type:'choose',order:[1,0,2],extra:true,q:'Priya’s order is Achievement, Family, Friendship. Choose the best fit for Priya from all four options.'}];
const HT=582,DARK_INK='#24211c';
VIS.reg('flagvaluechoices',holder=>{
 let A,controls,chal,order=[],picked=null,drag=null,note='',bad=false,qi=0,solved=false,timer=0,hits=[],placed=new Set(),added=false,pressure=null,chosen=null,seen=new Set();
 const C=()=>A.col.dark?
 {bg:'#191d20',ink:'#f6f2e8',muted:'#d3cec3',paper:'#293036',line:'#aaa59a',good:'#a5e5b7',bad:'#ffb9aa'}:
 {bg:'#f5f2e9',ink:'#24211c',muted:'#514b40',paper:'#fffdf7',line:'#756d5f',good:'#155e32',bad:'#972b17'};
 const mode=()=>A.step===5?CH[qi].type:['rank','origin','pressure','new','choose'][A.step];
 const locked=()=>A.step===5&&CH[qi].type==='choose';
 const waiting=()=>A.step<5&&!!STEPS[A.step].predict&&A.pred[A.step]==null;
 const weights=()=>{const w=[0,0,0];order.forEach((v,i)=>w[v]=3-i);return w};
 const actions=()=>added?[0,1,2,3]:[0,1,2];
 
 function own(a){const w=weights();return ACT[a].e.reduce((sum,e,v)=>sum+e*w[v],0)}
 function total(a){return own(a)+(pressure===a?4:0)}
 function leaders(personal=false){
  const list=actions(),f=personal?own:total,best=Math.max(...list.map(f));
  return list.filter(a=>f(a)===best);
 }
 function leadText(personal=false){
  const l=leaders(personal);
  return (l.length>1?'Tie: ':'Leading: ')+l.map(a=>ACT[a].name).join(' and ')+'.';
 }
 function text(s,x,y,size=15,color=C().ink,width=A.W-24,align='center'){
  const g=A.ctx;g.fillStyle=color;g.font='800 '+size+'px Nunito,system-ui,sans-serif';g.textAlign=align;g.textBaseline='middle';
  const out=[];let cur='';
  for(const word of String(s).split(' ')){
 const n=cur?cur+' '+word:word;
 if(cur&&g.measureText(n).width>width){out.push(cur);cur=word}else cur=n;
  }
  if(cur)out.push(cur);
  out.forEach((l,i)=>g.fillText(l,x,y+(i-(out.length-1)/2)*(size+2),width));
 }
 function panel(x,y,w,h,fill,stroke,thick=1.5){
  const g=A.ctx;A.paint.rrect(x,y,w,h,8);g.fillStyle=fill;g.fill();
  if(stroke){g.strokeStyle=stroke;g.lineWidth=thick;g.stroke()}
 }
 function region(kind,id,x,y,w,h){hits.push({kind,id,x,y,w,h})}
 function cols(){
  const left=12,right=A.W-12,nameW=Math.max(116,(right-left)*.38),fitW=43;
  const cw=(right-left-nameW-fitW-6)/3;
  return {left,right,nameW,fitW,cw,x:v=>left+nameW+cw*(v+.5),fit:right-fitW/2-3};
 }
 function defaultNote(){
  switch(mode()){
  case 'rank':return 'Drag one value onto another to swap them.';
  case 'origin':return 'Drag each experience onto the value it shaped.';
  case 'pressure':return 'Drag pressure to an action or back to the tray.';
  case 'new':return added?'The new option is on the board.':'Drag the new option from the tray onto the board.';
  default:return locked()?'Drag an action into My choice.':'Rank your values, then drag an action into My choice.';
  }
 }
 function draw(){
 if(!A)return;
 if(A.H!==HT){A.H=HT;A.cv.height=Math.round(HT*A.dpr);A.cv.style.aspectRatio=A.W+' / '+HT;A.ctx.setTransform(A.dpr,0,0,A.dpr,0,0)}
 const g=A.ctx,c=C(),W=A.W,m=mode();hits=[];
 g.fillStyle=c.bg;g.fillRect(0,0,W,HT);
 text(m==='origin'?'Where Sam’s values came from':locked()?'This person’s priorities':m==='choose'&&A.step===4?'Your priorities':'Priority order',W/2,20,20,c.ink);
 if(m==='origin'){
  for(let v=0;v<3;v++){
 const y=40+v*64;
 panel(12,y,W-24,56,FILL[v],DARK_INK);
 text(V[v],26,y+28,18,DARK_INK,150,'left');
 const found=ORIG.findIndex((o,i)=>placed.has(i)&&o.v===v);
 text(found>=0?'✓ Experience '+(found+1):'Drop an experience',W-26,y+28,14,DARK_INK,W*.48,'right');
 region('originTarget',v,12,y,W-24,56);
  }
  ORIG.forEach((o,i)=>{
 const y=247+i*83;
 const sel=picked&&picked.kind==='origin'&&picked.id===i;
 panel(12,y,W-24,72,c.paper,sel?c.ink:c.line,sel?3:1.5);
 text((i+1)+'. '+o.text,26,y+(placed.has(i)?27:36),16,c.ink,W-52,'left');
 if(placed.has(i))text('Linked to '+V[o.v],26,y+56,13,c.good,W-52,'left');
 region('origin',i,12,y,W-24,72);
  });
  text('One value can grow from several experiences.',W/2,503,14,c.muted);
 }else{
  order.forEach((v,i)=>{
  const cw=(W-24-12)/3,x=12+i*(cw+6),y=38;
  const sel=picked&&picked.kind==='value'&&picked.id===v;
  panel(x,y,cw,79,FILL[v],sel?c.ink:DARK_INK,sel?4:1.5);
  text(i===0?'1st · most':i===1?'2nd':'3rd · least',x+cw/2,y+16,13,DARK_INK,cw-8);
  text(V[v],x+cw/2,y+40,14,DARK_INK,cw-6);
  text('weight '+(3-i),x+cw/2,y+63,12,DARK_INK,cw-8);
  region('value',v,x,y,cw,79);
  });
  text('+ supports  − goes against  · no effect',W/2,134,13,c.muted);
  const k=cols(),w=weights();
  V.forEach((v,i)=>{text(SHORT[i],k.x(i),156,12,c.ink,k.cw-2);text('×'+w[i],k.x(i),173,12,c.muted,k.cw-2)});
  text('Fit',k.fit,164,13,c.ink,k.fitW);
  const hide=waiting()||(A.step===5&&!solved);
  const rows=added||m==='new'?4:3,pitch=256/rows,rh=pitch-7;
 for(let r=0;r<rows;r++){
 const y=187+r*pitch;
 if(r===3&&!added){
  panel(12,y,W-24,rh,c.bg,c.line);
  text(m==='new'?'Space for another option':'',W/2,y+28,14,c.muted);
  continue;
 }
 const isLead=!hide&&leaders().includes(r);
 panel(12,y,W-24,rh,isLead?'#fff4cf':c.paper,chosen===r||isLead?(A.col.dark?'#f3d77f':'#5c4b20'):c.line,isLead||chosen===r?2.5:1.2);
 const ink=isLead?DARK_INK:c.ink;
 text(ACT[r].name,22,y+(pressure===r?18:rh/2),13,ink,k.nameW-16,'left');
 if(pressure===r)text('Pressure +4',22,y+rh-10,12,ink,k.nameW-16,'left');
 ACT[r].e.forEach((e,v)=>text(e>0?'+':e<0?'−':'·',k.x(v),y+rh/2,21,ink,k.cw-4));
 text(hide?'?':String(total(r)),k.fit,y+rh/2,18,ink,k.fitW);
 region('action',r,12,y,W-24,rh);
  }
  const ty=450;
  panel(12,ty,W-24,69,c.paper,c.line);
  if(m==='pressure'){
 if(pressure===null){
  panel(W/2-85,ty+12,170,44,'#e7c5df',DARK_INK);
  text('Group pressure +4',W/2,ty+34,15,DARK_INK,160);
  region('pressure',0,W/2-85,ty+12,170,44);
 }else text('Drop pressure here to remove it',W/2,ty+34,15,c.ink,W-40);
 region('tray',0,12,ty,W-24,69);
  }else if(m==='new'&&!added){
 panel(W/2-112,ty+10,224,49,'#e7c5df',DARK_INK);
 text('New: visit, then practise',W/2,ty+34,15,DARK_INK,214);
 region('new',3,W/2-112,ty+10,224,49);
  }else if(m==='choose'){
 text(chosen===null?'My choice: drop an action here':'My choice: '+ACT[chosen].name,W/2,ty+34,16,c.ink,W-40);
 region('tray',0,12,ty,W-24,69);
  }else{
 text(hide?'Fit scores are hidden.':leadText(),W/2,ty+23,16,c.ink,W-40);
 text('Fit = sum of effects × weights.',W/2,ty+49,13,c.muted,W-40);
  }
 }
 text(waiting()?'Make a prediction first.':note||defaultNote(),W/2,550,15,bad?c.bad:c.ink,W-24);
 if(drag&&drag.moved){
  const d=drag;
  const s=d.kind==='value'?V[d.id]:d.kind==='origin'?'Experience '+(d.id+1):d.kind==='action'?ACT[d.id].name:d.kind==='pressure'?'Group pressure +4':'Visit, then practise';
  panel(d.x-75,d.y-23,150,46,'#e7c5df',DARK_INK,2);text(s,d.x,d.y,14,DARK_INK,140);
 }
 A.fx.draw(g);
 }
 function progress(){
  if(A.step===5||waiting())return false;
  let ok=false;
  if(A.step===0){const l=leaders();ok=l.length===1&&l[0]===1}
  if(A.step===1)ok=placed.size===3;
  if(A.step===2)ok=seen.has('moved')&&pressure===null;
  if(A.step===3)ok=added;
  if(A.step===4)ok=chosen!==null&&leaders(true).includes(chosen);
  if(ok&&!A.isDone)A.done(STEPS[A.step].yay+A.reveal(A.step));
  return ok;
 }
 function description(){
  if(mode()==='origin')return 'Where Sam’s values came from. '+ORIG.map((o,i)=>(i+1)+'. '+o.text+(placed.has(i)?': linked to '+V[o.v]:': not linked')).join('. ')+'. '+(note||defaultNote());
  const hide=waiting()||(A.step===5&&!solved);
  return 'Priorities: '+order.map(v=>V[v]).join(', ')+'. '+actions().map(a=>ACT[a].name+': '+V.map((v,i)=>v+' '+(ACT[a].e[i]>0?'supported':ACT[a].e[i]<0?'against':'unchanged')).join(', ')+(pressure===a?', group pressure +4':'')+(hide?'':', fit '+total(a))).join('. ')+'. '+(hide?'':leadText()+' ')+(note||defaultNote());
 }
 function update(announce=true){
  if(!A)return;
  if(progress())note=STEPS[A.step].yay;
  const d=description();A.cv.setAttribute('aria-label',d);buttons();A.redraw();
  if(announce)holder.say(d);
 }
 function clear(){if(chal)chal.querySelectorAll('.fl-fb').forEach(e=>e.remove())}
 function unavailable(){
  if(A.step===5&&solved)return true;
  if(waiting()){note='Make a prediction first.';update();return true}
  return false;
 }
 function say(s,isBad=false){note=s;bad=isBad;if(A.step===5)clear();update()}
 function swap(a,b){
  if(unavailable()||a===b)return;
  if(locked()){say('Priorities are given. Choose a matching action.');return}
  const i=order.indexOf(a),j=order.indexOf(b);
  [order[i],order[j]]=[order[j],order[i]];
  chosen=null;picked=null;
  say(V[a]+' and '+V[b]+' swapped. '+(A.step===5?'Check when ready.':leadText()));
 }
 function link(i,v){
  if(unavailable())return;
  picked=null;
  if(ORIG[i].v!==v){say('Look again at experience '+(i+1)+'. It describes '+['time with relatives','working to improve a skill','help from a classmate'][ORIG[i].v]+'.',true);return}
  placed.add(i);say('Experience '+(i+1)+' helped shape '+V[v]+'.');
 }
 function setPressure(a){
  if(unavailable())return;
  if(a!==null&&a!==pressure)seen.add('moved');
  pressure=a;picked=null;
  if(a===null)say('Pressure removed. '+leadText(true));
  else say('Pressure added to '+ACT[a].name+'. Without pressure, '+leadText(true).replace(/^Leading: /,'the leading action is ').replace(/^Tie: /,'there is a tie: '));
 }
 function addOption(){
  if(unavailable()||added)return;
  added=true;picked=null;say('Added visit, then practise. '+leadText());
 }
 function choose(a){
  if(unavailable())return;
  chosen=a;picked=null;
  if(A.step===4&&!leaders(true).includes(a)){
 say(ACT[a].name+' scores '+own(a)+'. '+leadText(true)+' Change your priorities or choose again.',true);return;
  }
  say('Chosen: '+ACT[a].name+'.');
 }
 function check(){
  if(A.step!==5||solved)return;
  const q=CH[qi];let m='';
  if(q.type==='choose'){
 if(chosen===null)m='Choose an action first by dragging it into My choice.';
 else if(!leaders(true).includes(chosen)){
  if(pressure===chosen)m='Group pressure raised this action’s score. Set the pressure aside and compare the actions using this person’s own values.';
  else if(ACT[chosen].e[q.order[0]]<0)m='This action goes against '+V[q.order[0]]+', this person’s highest priority. Compare it with the other actions.';
  else m='This action supports some values, but another action fits the full set of priorities better. Check every action'+(q.extra?' on the board.':' and value.');
 }
  }else{
 const l=leaders();
 if(order.indexOf(0)>order.indexOf(1))m='Ravi puts Family above Achievement. Reverse those two here.';
 else if(l.length>1)m='Two actions are tied. Change the order so only Friends outing leads.';
 else if(l[0]!==2)m=ACT[l[0]].name+' leads with this order. Raise the value that Friends outing supports.';
  }
  if(!m){solved=true;bad=false;note='✓ This matches the person’s priorities.';A.win()}
  else{bad=true;note=m;A.sound.miss()}
  clear();holder.el('p',{class:'fl-fb',role:'status'},chal,(solved?'':'✗ ')+note);
  if(solved){const b=holder.el('button',{type:'button',class:'lbtn big'},chal,'Next challenge →');b.onclick=()=>{qi=(qi+1)%CH.length;begin()}}
  update(false);
 }
 function buttons(){
  if(!controls)return;
  const active=document.activeElement,key=active&&holder.fig.contains(active)?active.getAttribute('data-vc'):null;
  controls.replaceChildren();chal.querySelectorAll('[data-vc]').forEach(e=>e.remove());
  if(A.step===5&&solved)return;
  const parent=A.step===5?chal:controls,m=mode();
  const add=(id,label,fn,disabled=false)=>{
 const b=holder.el('button',{type:'button',class:'lbtn','data-vc':id},parent,label);
 Object.assign(b.style,{minHeight:'48px',minWidth:'48px',fontSize:'15px',padding:'7px 10px'});
 b.disabled=disabled;b.onclick=fn;
  };
  if(m==='origin'){
 ORIG.forEach((o,i)=>{
  if(!placed.has(i))add('o'+i,'Experience '+(i+1),()=>tap({kind:'origin',id:i}));
 });
 V.forEach((v,j)=>add('ov'+j,'Link to '+v,()=>{
  if(picked&&picked.kind==='origin')link(picked.id,j);else say('Select an experience first.');
 }));
  }else{
 if(!locked())order.forEach((v,i)=>{
  if(i>0)add('up'+v,'Raise '+V[v],()=>swap(v,order[i-1]));
 });
 if(m==='pressure'){
  actions().forEach(a=>add('p'+a,'Pressure: '+ACT[a].name,()=>setPressure(a)));
  add('remove','Remove pressure',()=>setPressure(null));
 }
 if(m==='new'&&!added)add('add','Add new option',addOption);
 if(m==='choose')actions().forEach(a=>add('c'+a,'Choose '+ACT[a].name,()=>choose(a)));
  }
  if(A.step===5)add('check','Check',check);else add('reset','Start again',begin);
  if(key){const el=[...holder.fig.querySelectorAll('[data-vc]')].find(e=>e.getAttribute('data-vc')===key);if(el)el.focus({preventScroll:true})}
 }
 function begin(){
  if(!A)return;
  timer++;order=[0,1,2];picked=null;drag=null;note='';bad=false;solved=false;placed=new Set();added=false;pressure=null;chosen=null;seen=new Set();
  if(A.step===2){order=[0,2,1];pressure=2}
  if(A.step===5){
 const q=CH[qi];order=[...q.order];pressure=q.pressure??null;added=!!q.extra;
 chal.replaceChildren();holder.el('p',{},chal,q.q);
  }
  update(false);
 }
 function show(n){
  if(unavailable())return;
  begin();const t=timer;let plan=[];
  if(n===0)plan=[()=>swap(0,1)];
  if(n===1)plan=ORIG.map((o,i)=>()=>link(i,o.v));
  if(n===2)plan=[()=>setPressure(1),()=>setPressure(null)];
  if(n===3)plan=[addOption];
  if(n===4)plan=[()=>swap(0,2),()=>choose(leaders(true)[0])];
  let i=0;const run=()=>{if(t!==timer||A.step!==n)return;const f=plan[i++];if(f){f();setTimeout(run,180)}};
  setTimeout(run,100);
 }
 const STEPS=[
 {h:'Rank what matters',p:'This Saturday, each plan supports one value and goes against another. The weights model a person’s priorities.',predict:{q:'Two people share these three values. Must they choose the same action?',opts:['Yes, same values mean same choices','No, they may give those values different importance','No, values never affect choices'],ans:1},task:'Make Audition practice the only leader',yay:'Changing the order of the same values can change the leading choice.'},
 {h:'Find where values come from',p:'Link each of Sam’s experiences to the value it helped shape.',task:'Link all three experiences to their values',yay:'Values can grow from family, practice and other people.'},
 {h:'Separate pressure from values',p:'This person’s priorities are Family, Friendship, then Achievement. Their friends push for the outing.',predict:{q:'With pressure, Friends outing scores highest. Which action fits this person’s own values best?',opts:['Friends outing, because its total is highest','Family picnic, because Family is their top value','Audition practice, because it avoids both groups'],ans:1},task:'Move the pressure to another action, then remove it',yay:'Pressure can favour an action without changing your own values.'},
 {h:'Look for another option',p:'The first two plans each go against one value. Another plan waits in the tray.',predict:{q:'When two values clash, must every choice sacrifice one of them?',opts:['Yes, every choice gives one up','No, another option may support both values','Yes, unless one value stops mattering'],ans:1},task:'Add the new option to the board',yay:'The new plan supports family and achievement, with less time for friends.'},
 {h:'Make your own choice',p:'Arrange these values, or imagine another person’s. Then choose the action that best fits.',task:'Set priorities and choose a matching action',yay:'Your choice fits your order. This lab saves none of your choices.'},
 {h:'Challenge',p:''}
 ];
 STEPS.forEach((s,n)=>{s.go=()=>{if(A.step===n)begin()};if(s.task){s.show=()=>show(n);s.onPredict=()=>{note='';update(false)}}});
 /* Find canvas regions from the latest frame; earlier, smaller regions take priority over outer trays. */
 function at(p,kinds){return hits.find(h=>kinds.includes(h.kind)&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h)||null}
 function drop(src,p){
  const m=mode();
  if(src.kind==='value'){
 const t=at(p,['value']);if(t)swap(src.id,t.id);return;
  }
  if(src.kind==='origin'){
 const t=at(p,['originTarget']);if(t)link(src.id,t.id);else say('Drop it on a value.');return;
  }
  if(src.kind==='pressure'){
 const t=at(p,['action','tray']);
 if(t)setPressure(t.kind==='tray'?null:t.id);else say('Drop pressure on an action or tray.');return;
  }
  if(src.kind==='new'){
 if(p.y>=35&&p.y<=443)addOption();else say('Drop the new option onto the board above.');return;
  }
  if(src.kind==='action'&&m==='choose'){
 if(at(p,['tray']))choose(src.id);else say('Drop the action into My choice.');
  }
 }
 function tap(h){
  const m=mode();
  if(h.kind==='value'&&!locked()){
 if(picked&&picked.kind==='value'){
  if(picked.id===h.id){picked=null;update(false)}else swap(picked.id,h.id);
 }else{picked={kind:'value',id:h.id};say(V[h.id]+' selected. Tap a value to swap.');}
 return;
  }
  if(h.kind==='origin'&&!placed.has(h.id)){picked={kind:'origin',id:h.id};say('Experience '+(h.id+1)+' selected. Tap its value.');return}
  if(h.kind==='originTarget'&&picked&&picked.kind==='origin'){link(picked.id,h.id);return}
  if(m==='pressure'){
 if(h.kind==='action')setPressure(h.id);
 else if(h.kind==='tray')setPressure(null);
 return;
  }
  if(h.kind==='new')addOption();
  else if(h.kind==='action'&&m==='choose')choose(h.id);
 }
 FK.shell(holder,{steps:STEPS,ratio:.85,tall:1.9,draw,
 onStep:z=>{controls.hidden=z.step===5;chal.hidden=z.step!==5;buttons()},
 init:z=>{
  A=z;const below=holder.el('div',{class:'fl-below'},A.below);
  controls=holder.el('div',{class:'fl-ctl',role:'group','aria-label':'Arrange values and choose actions'},below);
  chal=holder.el('div',{class:'fl-chal'},A.below);
  A.gest({
  down(p){
 if(unavailable())return false;
 draw();const h=at(p,['value','origin','originTarget','pressure','action','new','tray']);
 if(!h)return false;
 if(mode()==='pressure'&&h.kind==='action'&&pressure===h.id)drag={kind:'pressure',id:0,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};
 else drag={kind:h.kind,id:h.id,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};return true;
  },
  move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>8)drag.moved=true;A.redraw()},
  up(p){const d=drag;drag=null;if(!d)return;if(!p){A.redraw();return}
 draw();if(d.moved)drop(d,p);else tap({kind:d.kind,id:d.id});A.redraw()}
  });
 }}).start();
})})();
