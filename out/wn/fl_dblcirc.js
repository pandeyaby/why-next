/* Flagship – Heart & Blood Circulation (Science, ages 9-11): label the chambers of a diagram that faces you, move a blood
   cell round the double circulation, sort artery/vein/capillary facts, colour the big vessels by oxygen (dark red, never
   blue) and match spun blood's layers to their jobs. Not flagheart (lesson 540) or flagaerob. Data: dblcirc_art.js. */
(()=>{const K=DBLKIT,{INK,PALE,OK,BAD,EDGE,SEL,FONT,ROOMS,ROUTE,WRONGWAY,CARDS,KINDS,PIPES,PARTS,JOBWRONG,QUIZ,SLIPS,INTRO,ALT,DONE}=K;
function slip(tag){let m=SLIPS[tag]||'Follow the blood: away from the heart in arteries, back in veins, and through the heart twice.';
 if(tag==='mirror')m='The diagram faces you. Its left side is on your right, so the left chambers are on the right of the page.';
 if(tag==='oneloop')m='One loop is the usual slip. The heart sends blood to the lungs first, and it comes back to the heart before going to the body.';
 if(tag==='blue')m='Blood is never blue. Blood low in oxygen is dark red; veins only look blue through your skin.';
 return m}
VIS.reg('flagdblcirc',c=>{
let A,ctl,quizEl,qn=-1,gen=0,zones=[];const S={};
const ORDER=['rooms','route','sort','colour','blood','chal'],scene=()=>ORDER[A.step];
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dark=()=>A.col.dark,txt=()=>dark()?PALE:INK,good=()=>dark()?'#86efac':OK,bad=()=>dark()?'#fca5a5':BAD;
const rich=()=>dark()?K.RICHN:K.RICH,low=()=>dark()?K.LOWN:K.LOW;
/* one message for screen readers, the canvas and the sound */
function tell(msg,wrong){S.msg=msg;S.wrong=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* ---------- scene 1: label the chambers ---------- */
function holdLabel(i){if(S.put[i]!=null)return tell(`${ROOMS[i][0]} is placed already.`,true);S.hold=i;tell(`${ROOMS[i][0]}: tap the chamber it names.`)}
function dropLabel(i,room){if(i==null)return tell('Pick a label first, then a chamber.',true);S.hold=null;
 if(Object.values(S.put).includes(room))return tell('That chamber has its label already.',true);
 const[name,col,row]=ROOMS[i],[,rc,rr]=ROOMS[room];
 if(i!==room){const why=row===rr?slip('mirror'):col===rc?(row===0?'Atria are the top chambers. They collect blood coming in.':'Ventricles are the bottom chambers. They pump blood out.'):'Check both: top or bottom, and which side faces you.';return tell(`Not there. ${why}`,true)}
 S.put[i]=room;tell(`Yes: the ${name.toLowerCase()} is ${row?'a bottom, pumping chamber':'a top, collecting chamber'} on the heart's ${name.split(' ')[0].toLowerCase()} side.`)}
/* ---------- scene 2: the route of one blood cell ---------- */
function stepTo(zone){if(S.at>=ROUTE.length-1)return;const from=ROUTE[S.at][0],want=ROUTE[S.at+1][0],got=zone==='body'?(S.at>=5?'body2':'body'):zone;
 if(got!==want){const msg=WRONGWAY[`${from}>${got==='body'?'body2':got}`]||(from==='body'?'Blood from the body comes back into the right atrium first, through the vena cava.':`From the ${ROUTE[S.at][1].toLowerCase()}, the blood goes to the ${ROUTE[S.at+1][1].toLowerCase()} next.`);return tell(msg,true)}
 S.at++;const end=S.at===ROUTE.length-1;tell(end?'Back out to the body. The blood passed through the heart twice: a double circulation.':`Into the ${ROUTE[S.at][1].toLowerCase()}.`+(want==='lungs'?' It drops carbon dioxide and picks up oxygen.':''))}
/* ---------- scene 3: artery, vein or capillary ---------- */
function binIt(kind){if(S.card>=CARDS.length)return;const[t,want,why]=CARDS[S.card];
 if(kind!==want)return tell(`Not ${KINDS[kind].toLowerCase()}. ${why}`,true);S.tally[kind]++;S.card++;
 tell(`Yes: ${KINDS[want].toLowerCase()}. ${t}.`+(S.card<CARDS.length?' Next card.':''))}
/* ---------- scene 4: rich or low in oxygen ---------- */
function pickPipe(i){S.pipe=i;tell(`${PIPES[i][1]}: rich in oxygen or low in oxygen?`)}
function paint(v){if(S.pipe==null)return tell('Tap a blood vessel first.',true);const[key,name,want,why]=PIPES[S.pipe];
 if(v!==want)return tell(`Not quite. ${why}`,true);S.ox[key]=v;S.pipe=null;tell(`Yes: ${name.split(' (')[0]} carries blood ${v?'rich':'low'} in oxygen, ${v?'bright':'dark'} red.`)}
/* ---------- scene 5: parts of the blood ---------- */
function takePart(i){if(S.paired[i]!=null)return tell(`${PARTS[i][0]} is matched already.`,true);S.part=i;tell(`${PARTS[i][0]}: which job?`)}
function giveJob(j,i){if(i==null)return tell('Pick a part of the blood first, then a job.',true);S.part=null;
 if(Object.values(S.paired).includes(j))return tell('That job is matched already.',true);
 if(i!==j)return tell(`Not that job. ${JOBWRONG[i]}`,true);S.paired[i]=j;tell(`Yes: ${PARTS[i][0].toLowerCase()}: ${PARTS[i][1].toLowerCase()}.`)}
/* ---------- drawing helpers ---------- */
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function lines(t,x,y,w,px,al,wt){const L=K.wrap(A.ctx,t,w,`${wt||700} ${px}${FONT}`),lh=px*1.22;L.forEach((s,i)=>text(s,al==='left'?x:x+w/2,y+lh/2+i*lh,px,txt(),al||'center',wt));return L.length*lh}
function card(z,mode){const g=A.ctx,N=dark();g.fillStyle={ok:N?'#14532d':'#dcfce7',no:N?'#450a0a':'#fee2e2',sel:N?'#172554':'#dbeafe'}[mode]||(N?'#1e293b':'#ffffff');
 K.box(g,z.x,z.y,z.w,z.h,10);g.fill();g.lineWidth=mode?2.5:1.3;g.strokeStyle={ok:OK,no:BAD,sel:SEL}[mode]||EDGE;g.stroke()}
function banner(t,won){const g=A.ctx,px=A.narrow?15:17,L=K.wrap(g,t,A.W-40,`800 ${px}${FONT}`),h=L.length*px*1.3+14;card({x:10,y:8,w:A.W-20,h},won?'ok':'');
 L.forEach((s,i)=>text(s,20,15+px*.6+i*px*1.3,px,txt(),'left',800));let y=h+12;
 if(S.msg&&!won){const M=K.wrap(g,S.msg,A.W-32,`700 ${px-1}${FONT}`).slice(0,4);M.forEach((s,i)=>text(s,16,y+px*.5+i*(px+3),px-1,S.wrong?bad():good(),'left'));y+=M.length*(px+3)+6}
 return y}
/* the heart as a 2 by 2 grid: page-left column is the heart's right side */
function heartBox(y,w,h){const x=(A.W-w)/2,cw=w/2,top=h*.4,g=A.ctx;g.fillStyle=dark()?'#3f1d1d':'#fde2e2';K.box(g,x-6,y-6,w+12,h+12,22);g.fill();
 const room=i=>{const[,col,row]=ROOMS[i];return{x:x+col*cw+5,y:y+(row?top:0)+5,w:cw-10,h:(row?h-top:top)-10}};
 g.strokeStyle=dark()?'#fca5a5':'#991b1b';g.lineWidth=4;g.beginPath();g.moveTo(x+cw,y-4);g.lineTo(x+cw,y+h+4);g.stroke();return{x,y,w,h,room}}
function roomLabel(R,i,px){const z=R.room(i),n=ROOMS[i][0].split(' ');text(n[0],z.x+z.w/2,z.y+z.h/2-px*.6,px,txt());text(n[1],z.x+z.w/2,z.y+z.h/2+px*.6,px,txt())}
const DRAW={
 rooms(y){const w=Math.min(A.W-60,360),h=Math.min(w*.78,A.H*.36),R=heartBox(y+8,w,h),px=A.narrow?13:15;
  ROOMS.forEach((_,j)=>{const z=R.room(j),k=Object.keys(S.put).find(i=>S.put[i]===j);card(z,k!=null?'ok':'');
   if(k!=null)roomLabel(R,j,px);if(j===3){A.ctx.strokeStyle=dark()?'#fca5a5':'#991b1b';A.ctx.lineWidth=5;K.box(A.ctx,z.x+3,z.y+3,z.w-6,z.h-6,8);A.ctx.stroke()}zones.push({...z,room:j})});
  text('The diagram faces you',A.W/2,R.y+R.h+22,A.narrow?12:14,txt(),'center',600);
  const ty=R.y+R.h+40,tw=(A.W-30)/2;ROOMS.forEach(([n],i)=>{if(S.put[i]!=null)return;const z0={x:10+(i%2)*(tw+10),y:ty+Math.floor(i/2)*54,w:tw,h:46},
   z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-tw/2,y:S.drag.y-23}:z0;card(z,S.hold===i?'sel':'');text(n,z.x+tw/2,z.y+23,px);zones.push({...z0,label:i})})},
 route(y){const g=A.ctx,px=A.narrow?12:14,lz={x:20,y:y+4,w:A.W-40,h:66};card(lz,'');K.lungs(g,A.W/2,lz.y+36,Math.min(200,A.W*.5),50,dark()?'#be7a8a':'#f9a8b8',dark()?'#fecdd3':'#9f1239');zones.push({...lz,zone:'lungs'});
  const w=Math.min(A.W-80,300),h=Math.min(w*.75,A.H*.3),R=heartBox(lz.y+lz.h+26,w,h),keys=['ra','la','rv','lv'];
  keys.forEach((k,i)=>{card(R.room(i),'');zones.push({...R.room(i),zone:k})});
  const bz={x:20,y:R.y+R.h+26,w:A.W-40,h:64};card(bz,'');zones.push({...bz,zone:'body'});
  /* each stop sits on the outer half of its chamber, so the path runs down each side and never over the septum */
  const spot=k=>{if(k==='lungs')return{x:A.W/2,y:lz.y+40};if(k.startsWith('body'))return{x:k==='body'?R.x+R.w*.2:R.x+R.w*.8,y:bz.y+bz.h-18};
   const z=R.room(keys.indexOf(k)),left=k[0]==='r';return{x:left?z.x+z.w*.3:z.x+z.w*.7,y:z.y+z.h*.68}};
  g.strokeStyle=dark()?'#fca5a5':'#b91c1c';g.lineWidth=3;g.setLineDash([6,5]);g.beginPath();for(let i=0;i<=S.at;i++){const q=spot(ROUTE[i][0]);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)}g.stroke();g.setLineDash([]);
  const tag=(t,x,yy)=>{g.font=`800 ${px}${FONT}`;const tw=g.measureText(t).width+12;g.fillStyle=dark()?'#1e293b':'#ffffff';K.box(g,x-tw/2,yy-px*.75,tw,px*1.5,6);g.fill();text(t,x,yy,px,txt(),'center',800)};
  tag('Lungs',lz.x+34,lz.y+16);keys.forEach((k,i)=>{const z=R.room(i);tag(ROOMS[i][0],z.x+z.w/2,z.y+px+4)});tag('Body: muscles, brain, gut',A.W/2,bz.y+16);
  const q=spot(ROUTE[S.at][0]);K.cell(g,q.x,q.y,13,S.at>=3?rich():low());
  text(`Stop ${S.at+1} of ${ROUTE.length}`,14,A.H-14,px,txt(),'left')},
 sort(y){const px=A.narrow?15:17,done=S.card>=CARDS.length,cz={x:20,y:y+8,w:A.W-40,h:96};
  if(!done){const z=S.drag?{...cz,x:S.drag.x-cz.w/2,y:S.drag.y-cz.h/2}:cz;card(z,'sel');const L=K.wrap(A.ctx,CARDS[S.card][0],cz.w-24,`700 ${px}${FONT}`);lines(CARDS[S.card][0],z.x+12,z.y+(cz.h-L.length*px*1.22)/2,cz.w-24,px);zones.push({...cz,grab:1})}
  else lines('All eight cards sorted.',20,cz.y+30,A.W-40,px);
  const by=cz.y+cz.h+30,bw=(A.W-40)/3,bh=Math.min(170,A.H-by-30);KINDS.forEach((k,i)=>{const z={x:10+i*(bw+10),y:by,w:bw,h:bh};card(z,'');text(k,z.x+bw/2,z.y+20,A.narrow?13:15);
   for(let n=0;n<S.tally[i];n++)K.cell(A.ctx,z.x+18+(n%3)*((bw-36)/2),z.y+48+Math.floor(n/3)*26,9,i===1?low():rich());zones.push({...z,kind:i})});
  text(`Card ${Math.min(S.card+1,CARDS.length)} of ${CARDS.length}`,14,A.H-14,A.narrow?12:14,txt(),'left')},
 colour(y){const g=A.ctx,px=A.narrow?12:14,lz={x:50,y:y+4,w:A.W-100,h:56};card(lz,'');K.lungs(g,A.W/2,lz.y+28,Math.min(160,A.W*.4),44,dark()?'#be7a8a':'#f9a8b8',dark()?'#fecdd3':'#9f1239');
  const w=Math.min(A.W-140,230),h=w*.62,R=heartBox(lz.y+lz.h+30,w,h);[0,1,2,3].forEach(i=>roomLabel(R,i,px-1));
  const bz={x:20,y:R.y+R.h+30,w:A.W-40,h:40};card(bz,'');text('Body',A.W/2,bz.y+22,px+1);
  const ra=R.room(0),rv=R.room(2),la=R.room(1),lv=R.room(3),cxL=R.x+R.w*.4,cxR=R.x+R.w*.6,
   path={vc:[[R.x-26,bz.y],[R.x-26,ra.y+ra.h/2],[ra.x,ra.y+ra.h/2]],pa:[[cxL,rv.y+12],[cxL,lz.y+lz.h]],pv:[[cxR,lz.y+lz.h],[cxR,la.y+12]],ao:[[lv.x+lv.w,lv.y+lv.h/2],[R.x+R.w+26,lv.y+lv.h/2],[R.x+R.w+26,bz.y]]};
  PIPES.forEach(([k],i)=>{const v=S.ox[k],P=path[k];g.lineCap='round';g.lineJoin='round';g.strokeStyle=S.pipe===i?SEL:(dark()?'#e2e8f0':'#334155');g.lineWidth=17;g.beginPath();P.forEach(([x,yy],j)=>j?g.lineTo(x,yy):g.moveTo(x,yy));g.stroke();
   g.strokeStyle=v==null?(dark()?'#475569':'#cbd5e1'):v?rich():low();g.lineWidth=11;g.stroke();
   const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2;g.fillStyle=dark()?'#0f172a':'#fff';g.beginPath();g.arc(mx,my,11,0,7);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.5;g.stroke();text(String(i+1),mx,my,12,txt(),'center',800);
   zones.push({x:Math.min(...xs)-14,y:Math.min(...ys)-14,w:Math.max(...xs)-Math.min(...xs)+28,h:Math.max(...ys)-Math.min(...ys)+28,pipe:i})});
  let ly=bz.y+bz.h+10;const lw=(A.W-28)/2;PIPES.forEach(([k,n],i)=>{const v=S.ox[k];text(`${i+1}. ${n.split(' (')[0]}${v==null?'':v?': rich':': low'}`,14+(i%2)*lw,ly+8+Math.floor(i/2)*(px+6),px-1,v==null?txt():good(),'left')});ly+=2*(px+6);
  const sw=(A.W-30)/2;[[1,'Rich in oxygen'],[0,'Low in oxygen']].forEach(([v,t],i)=>{const z={x:10+i*(sw+10),y:ly+6,w:sw,h:42};card(z,'');g.fillStyle=v?rich():low();K.box(g,z.x+8,z.y+11,20,20,4);g.fill();text(t,z.x+36,z.y+21,px,txt(),'left');zones.push({...z,swatch:v})})},
 blood(y){const g=A.ctx,px=A.narrow?13:15,tz={x:20,y:y+6,w:A.W-40,h:44};let x=tz.x;
  g.save();K.box(g,tz.x,tz.y,tz.w,tz.h,14);g.clip();[['#fde68a',.55],['#f8fafc',.04],['#b91c1c',.41]].forEach(([col,f])=>{const w=tz.w*f;g.fillStyle=col;g.fillRect(x,tz.y,w,tz.h);x+=w});g.restore();g.strokeStyle=EDGE;g.lineWidth=2;K.box(g,tz.x,tz.y,tz.w,tz.h,14);g.stroke();
  text('about 55%',tz.x+tz.w*.27,tz.y+tz.h/2,px-1,INK);text('under 1%',tz.x+tz.w*.57,tz.y+tz.h+12,px-2,txt());text('about 45%',tz.x+tz.w*.8,tz.y+tz.h/2,px-1,PALE);
  const py=tz.y+tz.h+28,pw=(A.W-30)/2;PARTS.forEach(([n],i)=>{if(S.paired[i]!=null)return;const z0={x:10+(i%2)*(pw+10),y:py+Math.floor(i/2)*50,w:pw,h:42},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-pw/2,y:S.drag.y-21}:z0;card(z,S.part===i?'sel':'');text(n,z.x+pw/2,z.y+21,px);zones.push({...z0,part:i})});
  let jy=py+108;PARTS.forEach(([,job],j)=>{const k=Object.keys(S.paired).find(i=>S.paired[i]===j),L=K.wrap(g,job,A.W-44,`700 ${px}${FONT}`),h=Math.max(44,L.length*px*1.22+(k!=null?px*1.4:0)+16),z={x:14,y:jy,w:A.W-28,h};card(z,k!=null?'ok':'');
   let yy=z.y+8;if(k!=null){text(PARTS[k][0],z.x+12,yy+px*.6,px,good(),'left',800);yy+=px*1.4}lines(job,z.x+12,yy,A.W-52,px,'left');zones.push({...z,job:j});jy+=h+8})}};
const FINISHED={rooms:()=>Object.keys(S.put).length===4,route:()=>S.at>=ROUTE.length-1,sort:()=>S.card>=CARDS.length,colour:()=>Object.keys(S.ox).length===4,blood:()=>Object.keys(S.paired).length===4};
const goal=k=>K.GOALS[k];
function draw(){const g=A.ctx,k=scene();zones=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='chal'){const y=banner('Challenge: follow the blood',1);K.cell(g,A.W*.35,y+80,28,rich());K.cell(g,A.W*.65,y+80,28,low());return}
 const won=FINISHED[k]();DRAW[k](banner(won?DONE[A.step]:goal(k),won));A.fx.draw(g)}
/* ---------- pointer: drag labels, cards and blood parts; tap everything else ---------- */
const under=(p,key)=>[...zones].reverse().find(z=>z[key]!=null&&inside(p,z));
function down(p){const k=scene();
 if(k==='rooms'){const z=under(p,'label');if(z){S.drag={i:z.label,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const r=under(p,'room');if(r)dropLabel(S.hold,r.room);return false}
 if(k==='route'){const z=under(p,'zone');if(z)stepTo(z.zone);return false}
 if(k==='sort'){if(under(p,'grab')){S.drag={x:p.x,y:p.y,x0:p.x,y0:p.y};return true}const b=under(p,'kind');if(b)binIt(b.kind);return false}
 if(k==='colour'){const s=under(p,'swatch');if(s){paint(s.swatch);return false}const z=under(p,'pipe');if(z)pickPipe(z.pipe);return false}
 if(k==='blood'){const z=under(p,'part');if(z){S.drag={i:z.part,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const j=under(p,'job');if(j)giveJob(j.job,S.part);return false}
 return false}
function move(p){if(S.drag){S.drag.x=p.x;S.drag.y=p.y;A.redraw()}}
function up(p){const d=S.drag,k=scene();if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12;
 if(k==='rooms'){const r=under(p,'room');if(far&&r)dropLabel(d.i,r.room);else if(!far)holdLabel(d.i);else A.redraw();return}
 if(k==='sort'){const b=under(p,'kind');if(far&&b)binIt(b.kind);else if(far)tell('Drop the card in a box.',true);else A.redraw();return}
 if(k==='blood'){const j=under(p,'job');if(far&&j)giveJob(j.job,d.i);else if(!far)takePart(d.i);else A.redraw()}}
/* ---------- the same actions as buttons ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=scene(),add=(t,f,on)=>{const b=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);b.onclick=f};
 if(k==='rooms'&&!FINISHED.rooms()){ROOMS.forEach(([n],i)=>{if(S.put[i]==null)add(`Label: ${n}`,()=>holdLabel(i),S.hold===i)});['Top left','Top right','Bottom left','Bottom right'].forEach((t,j)=>add(`Put on: ${t} chamber`,()=>dropLabel(S.hold,j)))}
 if(k==='route'&&!FINISHED.route())[['lungs','Lungs'],['ra','Right atrium'],['rv','Right ventricle'],['la','Left atrium'],['lv','Left ventricle'],['body','Body']].forEach(([z,t])=>add(`Go to: ${t}`,()=>stepTo(z)));
 if(k==='sort'&&!FINISHED.sort())KINDS.forEach((t,i)=>add(t,()=>binIt(i)));
 if(k==='colour'&&!FINISHED.colour()){PIPES.forEach(([key,n],i)=>{if(S.ox[key]==null)add(n,()=>pickPipe(i),S.pipe===i)});add('Rich in oxygen',()=>paint(1));add('Low in oxygen',()=>paint(0))}
 if(k==='blood'&&!FINISHED.blood()){PARTS.forEach(([n],i)=>{if(S.paired[i]==null)add(n,()=>takePart(i),S.part===i)});PARTS.forEach(([,job],j)=>add(`Job: ${job}`,()=>giveJob(j,S.part)))}}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=QUIZ[qn%QUIZ.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quizEl.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quizEl.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quizEl.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quizEl.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const msg=right?`Yes: ${a}.`:slip(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(msg)}
/* ---------- steps ---------- */
function reset(){gen++;for(const x in S)delete S[x];Object.assign(S,{put:{},hold:null,drag:null,at:0,card:0,tally:[0,0,0],ox:{},pipe:null,paired:{},part:null,msg:null,wrong:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=ORDER[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,j)=>setTimeout(()=>{if(g0===gen)f()},(j+1)*ms))}
const STEPS=[
{h:'Four chambers',p:INTRO[0],predict:{q:'This heart diagram faces you. Where is the heart\u2019s left side?',opts:['On the left of the page','On the right of the page'],ans:1},
 task:'Label all 4 chambers',show:()=>play(0,ROOMS.flatMap((_,i)=>[()=>holdLabel(i),()=>dropLabel(i,i)]),350),go:()=>open(0)},
{h:'Twice through the heart',p:INTRO[1],predict:{q:'Blood comes back from the body into the heart. Where does the heart pump it next?',opts:['Out to the body again','To the lungs'],ans:1},
 task:'Take the blood all the way round',show:()=>play(1,['ra','rv','lungs','la','lv','body'].map(z=>()=>stepTo(z)),450),go:()=>open(1)},
{h:'Arteries, veins and capillaries',p:INTRO[2],predict:{q:'The pulmonary artery carries blood low in oxygen. Is it still an artery?',opts:['No: arteries carry blood rich in oxygen','Yes: arteries carry blood away from the heart'],ans:1},
 task:'Sort all 8 cards',show:()=>play(2,CARDS.map(([,k])=>()=>binIt(k)),350),go:()=>open(2)},
{h:'Rich or low in oxygen',p:INTRO[3],predict:{q:'What colour is blood that is low in oxygen?',opts:['Blue','Dark red'],ans:1},
 task:'Colour all 4 big vessels',show:()=>play(3,PIPES.flatMap(([,,v],i)=>[()=>pickPipe(i),()=>paint(v)]),350),go:()=>open(3)},
{h:'What blood is made of',p:INTRO[4],task:'Match all 4 parts',show:()=>play(4,PARTS.flatMap((_,i)=>[()=>takePart(i),()=>giveJob(i,i)]),350),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.9,tall:1.75,draw:()=>draw(),onStep:X=>{quizEl.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Circulation lab buttons'},w);quizEl=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
