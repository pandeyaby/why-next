/* Flagship – Big groups of living things: plants, animals, fungi and micro-organisms (Science, ages 10-11).
   Five scenes: sort living things into the four big groups by a test, not by looks; open clue questions to classify a
   sea anemone, a Venus flytrap and a puffball; zoom a microscope into a drop of pond water and tap the single-celled
   swimmers and the bacteria; sort microbes into helpful and harmful; and place yeast, bacteria and others in a
   fungi / micro-organisms Venn diagram. Every canvas action has a button twin and every result is read out.
   Data, pictures and sources: kingdom_art.js. */
(()=>{const K=KINGKIT,{HUE,FONT,GROUPS,RULE,SORT,CLUES,MYST,ZOOM,HELP,VENN,REGION,HEAD,SAY,DONE,QS}=K;
VIS.reg('flagkingdom',c=>{
let A,ctl,quiz,qn=-1,ticket=0,drag=null,hot=[];const R={};
const hue=k=>HUE[k][A.col.dark?1:0],G=()=>A.ctx,inBox=(p,b)=>p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* swimmers and bacteria inside the drop, as fractions of its radius: [x, y, turn] */
const SWIM=[[-.45,-.25,.3],[.35,.05,-.5],[-.1,.45,1.2]],RODS=[[-.5,-.2,.4],[-.15,-.5,-.8],[.3,-.35,1.1],[.5,.15,-.2],[.05,.2,.7],[-.4,.4,-1.3]];
/* has this scene been finished? */
function complete(){const s=A.step;if(s===0)return R.round>=SORT.length;if(s===1)return R.round>=MYST.length;if(s===2)return R.para>0&&R.bact.size>=3;
 if(s===3)return R.round>=HELP.length;if(s===4)return R.round>=VENN.length;return false}
/* one place for every result: note, live region, canvas label, fresh buttons, task check */
function tell(t,miss){R.msg=t;R.miss=!!miss;(miss?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();R.check()}
/* ---------- scene 0: sort into the four big groups ---------- */
function sortInto(g){const it=SORT[R.round];if(!it)return;const [name,right,,why,slip]=it;
 if(g===right){R.round++;return tell(`Yes: ${name} goes in ${GROUPS[right]}. ${why}`)}
 tell(slip&&slip[0]===g?slip[1]:`Not ${GROUPS[g]} (${RULE[g]}). ${why}`,true)}
/* ---------- scene 1: clue questions, then the group ---------- */
function openClue(i){const it=MYST[R.round];if(!it)return;R.open.add(i);tell(`${CLUES[i]} ${it[2][i]}.`)}
function name(g){const it=MYST[R.round];if(!it)return;
 if(g===it[3]){R.round++;R.open=new Set();return tell('Yes! '+it[4])}
 const hint=R.open.size<3?' Tap the clue questions first.':'';
 tell(g===0?`Plants make their own food from light. Does the ${it[0].toLowerCase()}?${hint}`:g===1?`Animals catch or eat other living things to get food. Does the ${it[0].toLowerCase()}?${hint}`
  :g===2?`Fungi have no green parts and feed on dead things. Check the clues for the ${it[0].toLowerCase()}.${hint}`:`You can see a ${it[0].toLowerCase()} without a microscope, so it is not a micro-organism.`,true)}
/* ---------- scene 2: the microscope ---------- */
function zoomTo(z){z=Math.max(0,Math.min(ZOOM.length-1,z));if(z===R.z&&R.msg)return;R.z=z;tell(`×${ZOOM[z][0]}: ${ZOOM[z][1]}`)}
function tapLife(kind,i){if(kind==='para'){R.para++;return tell(`A single-celled swimmer (Paramecium). It is one cell, yet it moves, feeds and grows. Now zoom further.`)}
 if(kind==='bact'){R.bact.add(i);return tell(`A bacterium: ${R.bact.size} found. ${R.bact.size>=3?'Bacteria are living micro-organisms.':'Find more.'}`)}
 tell('Too small to tell what that is yet. Zoom in more.',true)}
/* ---------- scene 3: helpful or harmful ---------- */
function judge(b){const it=HELP[R.round];if(!it)return;if(b===it[1]){R.round++;return tell((b?'Harmful: ':'Helpful: ')+it[2])}
 tell(b?`Not harmful. ${it[2]}`:`This one can harm you. ${it[2]}`,true)}
/* ---------- scene 4: the Venn diagram ---------- */
function place(r){const it=VENN[R.round];if(!it)return;if(r===it[1]){R.placed.push(R.round);R.round++;return tell(`${it[0]}: ${REGION[r]}. ${it[3]}`)}
 let m=`${it[0]} does not go in "${REGION[r]}".`;if(it[1]===1)m='Yeast is a fungus, and one yeast cell is too small to see. So it belongs in both circles.';
 else if(r===1)m=`${it[0]} is not in both groups. ${it[3]}`;else if(it[1]===3)m='A daisy makes food from light. It is a plant, so it is outside both circles.';tell(m,true)}
/* the message for each kind of slip in the challenge */
function slip(tag){let m='Use the tests: food from light, eats other living things, feeds on dead things, or too small to see.';
 if(tag==='plant')m='Growing in the ground does not make it a plant. Fungi have no green parts and cannot make food from light.';
 if(tag==='still')m='Staying still is not the test. Ask how it gets its food.';
 if(tag==='human')m='People are animals. We move about and eat other living things, just like other animals.';
 if(tag==='looks')m='It looks like a flower, but it catches and eats small animals. That makes it an animal.';
 if(K.SLIP[tag])m=K.SLIP[tag];return m}
/* ---------- drawing ---------- */
function plate(b,fill,edge,w,r){if(!(b.w>0&&b.h>0))return;A.paint.rrect(b.x,b.y,b.w,b.h,Math.min(r||12,b.w/2,b.h/2));G().fillStyle=fill;G().fill();if(edge){G().strokeStyle=edge;G().lineWidth=w||2;G().stroke()}}
function text(t,x,y,px,col,align,wt){const k=G();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px,wt){const k=G(),out=[''];k.font=`${wt||800} ${px}${FONT}`;t.split(' ').forEach(word=>{const last=out[out.length-1],t2=last?last+' '+word:word;if(last&&k.measureText(t2).width>w)out.push(word);else out[out.length-1]=t2});return out}
function header(){const px=A.narrow?15:17,s=A.step,ok=s<5&&complete(),t=s===5?'Challenge: which group?':ok?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 plate({x:8,y:6,w:A.W-16,h},ok?hue('yesbg'):hue('card'),ok?hue('yes'):hue('line'),ok?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(R.msg&&!ok&&s<5){wrap(R.msg,A.W-24,px-1,700).slice(0,4).forEach(r=>{text(r,12,y+px/2,px-1,R.miss?hue('oops'):hue('yes'),'left',700);y+=px+3});y+=4}return y}
function finish(y,lines){const px=A.narrow?15:17;text('All done ✓',A.W/2,y+18,19,hue('yes'));lines.flatMap(t=>wrap(t,A.W-28,px,700)).forEach((t,j)=>text(t,A.W/2,y+50+j*(px+8),px,null,'center',700))}
/* a living-thing card, which can be dragged */
function card(cx,cy,w,h,label,kind){const held=drag&&drag.x!=null&&drag.z.kind==='card',b={x:(held?drag.x:cx)-w/2,y:(held?drag.y:cy)-h/2,w,h};
 plate(b,hue('card'),held?hue('pick'):hue('line'),held?3.5:2.5,16);const ph=kind?Math.min(h*.55,90):0;if(kind)K.pic(G(),kind,b.x+w/2,b.y+ph*.6+8,ph,hue('ink'),hue('card'));
 const px=A.narrow?17:20;wrap(label,w-20,px).forEach((r,j,arr)=>text(r,b.x+w/2,b.y+(kind?ph+24:h/2-(arr.length-1)*(px+4)/2)+j*(px+4),px));hot.push({kind:'card',...b});return b}
/* the four group boxes in a 2 by 2 grid */
function groupBoxes(top,h){const gp=10,w=(A.W-24-gp)/2,bh=(h-gp)/2;GROUPS.forEach((g,j)=>{const b={x:12+(j%2)*(w+gp),y:top+Math.floor(j/2)*(bh+gp),w,h:bh};plate(b,hue(`g${j}bg`),hue(`g${j}`),3);
 let px=A.narrow?16:19;G().font=`800 ${px}${FONT}`;while(px>12&&G().measureText(g).width>w-12){px--;G().font=`800 ${px}${FONT}`}const rules=bh>=64;
 text(g,b.x+w/2,b.y+(rules?bh*.3:bh/2),px,hue(`g${j}`));if(rules)wrap(RULE[j],w-14,A.narrow?12:14,700).slice(0,2).forEach((r,k)=>text(r,b.x+w/2,b.y+bh*.58+k*16,A.narrow?12:14,hue('mute'),'center',700));hot.push({kind:'group',j,...b})})}
function sortScene(y){if(R.round>=SORT.length)return finish(y,GROUPS.map((g,j)=>`${g}: ${SORT.filter(s=>s[1]===j).map(s=>s[0]).join(', ')}`));
 const it=SORT[R.round],gh=A.narrow?190:170,top=A.H-gh-10;groupBoxes(top,gh);card(A.W/2,y+(top-y)/2,Math.min(260,A.W-60),Math.min(top-y-16,170),it[0],it[2]);
 text(`${R.round+1} of ${SORT.length}`,A.W-14,y+6,13,hue('mute'),'right',700)}
function mystScene(y){if(R.round>=MYST.length)return finish(y,MYST.map(m=>m[4]));const it=MYST[R.round],gh=A.narrow?110:130,top=A.H-gh-10;groupBoxes(top,gh);
 const cw=A.narrow?A.W-24:Math.min(220,A.W*.3),ch=A.narrow?70:top-y-16;if(A.narrow){plate({x:12,y,w:cw,h:ch},hue('card'),hue('line'),2.5);K.pic(G(),it[1],56,y+ch/2,60,hue('ink'),hue('card'));text(it[0],110,y+ch/2,19,null,'left')}
 else{plate({x:12,y,w:cw,h:ch},hue('card'),hue('line'),2.5);K.pic(G(),it[1],12+cw/2,y+ch*.42,Math.min(120,ch*.6),hue('ink'),hue('card'));text(it[0],12+cw/2,y+ch-22,19)}
 const qx=A.narrow?12:cw+24,qw=A.W-qx-12,qy=A.narrow?y+ch+8:y,qh=Math.max(30,(top-qy-14)/3-6);CLUES.forEach((q,i)=>{const b={x:qx,y:qy+i*(qh+6),w:qw,h:qh},open=R.open.has(i);plate(b,open?hue('g3bg'):hue('card'),open?hue('g3'):hue('line'),2);
  const px=A.narrow?13:15,lines=wrap(open?`${q} ${it[2][i]}.`:`${q} (tap)`,qw-16,px,700).slice(0,3);lines.forEach((r,k)=>text(r,qx+8,b.y+qh/2+(k-(lines.length-1)/2)*(px+3),px,open?hue('ink'):hue('mute'),'left',700));hot.push({kind:'clue',i,...b})});
 text(`${R.round+1} of ${MYST.length}`,A.W-14,top-6,13,hue('mute'),'right',700)}
function drop(){const rr=Math.max(40,Math.min(A.W*.45,(A.H-80-R.y0)/2-6)),y0=R.y0+Math.max(0,(A.H-R.y0-(2*rr+84))/2);return{x:A.W/2,y:y0+rr+2,r:rr,top:y0+2*rr+34}}
function zoomScene(y){R.y0=y;const D=drop(),z=R.z,k=G();k.save();k.beginPath();k.arc(D.x,D.y,D.r,0,7);k.fillStyle=hue('drop');k.fill();k.clip();
 const life=hue('g3'),soft=hue('drop');if(z===1||z===2)for(let i=0;i<9;i++){k.fillStyle=hue('mute');k.beginPath();k.arc(D.x+Math.cos(i*2.4)*D.r*.7*((i%3+1)/3),D.y+Math.sin(i*2.4)*D.r*.6,z===1?2:1.5,0,7);k.fill()}
 if(z===2)SWIM.forEach(([a,b,t],i)=>{k.save();k.translate(D.x+a*D.r,D.y+b*D.r);k.rotate(t);K.pic(k,'para',0,0,D.r*.42,life,soft);k.restore();hot.push({kind:'para',i,x:D.x+a*D.r-D.r*.2,y:D.y+b*D.r-D.r*.12,w:D.r*.4,h:D.r*.24})});
 if(z===3){k.save();k.translate(D.x-D.r*.2,D.y);k.rotate(.3);K.pic(k,'para',0,0,D.r*1.5,life,soft);k.restore();RODS.forEach(([a,b],i)=>{k.fillStyle=hue('g1');k.beginPath();k.arc(D.x+a*D.r*1.1+D.r*.3,D.y+b*D.r,3,0,7);k.fill();hot.push({kind:'dot',i,x:D.x+a*D.r*1.1+D.r*.3-12,y:D.y+b*D.r-12,w:24,h:24})})}
 if(z===4){k.globalAlpha=.35;K.pic(k,'para',D.x-D.r*1.6,D.y,D.r*3.2,life,soft);k.globalAlpha=1;RODS.forEach(([a,b,t],i)=>{const x=D.x+a*D.r,yy=D.y+b*D.r;k.save();k.translate(x,yy);k.rotate(t);k.fillStyle=R.bact.has(i)?hue('yes'):hue('g1');k.beginPath();k.ellipse(0,0,D.r*.13,D.r*.05,0,0,7);k.fill();k.restore();hot.push({kind:'bact',i,x:x-D.r*.14,y:yy-D.r*.14,w:D.r*.28,h:D.r*.28})})}
 k.restore();k.strokeStyle=hue('rim');k.lineWidth=4;k.beginPath();k.arc(D.x,D.y,D.r,0,7);k.stroke();text(`×${ZOOM[z][0]}`,D.x+D.r*.72,D.y-D.r*.85,18,hue('rim'));
 const tx=24,tw=A.W-48,ty=D.top+24;k.strokeStyle=hue('line');k.lineWidth=6;k.beginPath();k.moveTo(tx,ty);k.lineTo(tx+tw,ty);k.stroke();
 ZOOM.forEach(([m],i)=>{const x=tx+tw*i/(ZOOM.length-1);text('×'+m,x,ty+24,13,hue('mute'),'center',700);hot.push({kind:'stop',i,x:x-22,y:ty-24,w:44,h:56})});
 const kx=tx+tw*z/(ZOOM.length-1);k.fillStyle=hue('pick');k.beginPath();k.arc(kx,ty,14,0,7);k.fill();text(`Found: ${R.para?'swimmer ✓':'swimmer ?'}, bacteria ${R.bact.size} of 3`,12,D.top-2,13,hue('mute'),'left',700)}
function twoBins(y,names,keys,obj){const bh=A.narrow?78:90,bw=(A.W-34)/2,by=A.H-bh-12;names.forEach((n,j)=>{const b={x:12+j*(bw+10),y:by,w:bw,h:bh};plate(b,hue(keys[j]+'bg'),hue(keys[j]),3);text(n,b.x+bw/2,by+bh/2,A.narrow?18:21,hue(keys[j]));hot.push({kind:'bin',j,...b})});
 card(A.W/2,y+(by-y)/2,Math.min(340,A.W-50),Math.min(by-y-20,130),obj[0])}
function helpScene(y){if(R.round>=HELP.length)return finish(y,['Helpful: '+HELP.filter(h=>!h[1]).length+' of '+HELP.length,'Harmful: tooth decay and food poisoning bacteria']);
 twoBins(y,['Helpful','Harmful'],['g0','oops'],HELP[R.round]);text(`${R.round+1} of ${HELP.length}`,A.W-14,y+6,13,hue('mute'),'right',700)}
/* Venn circles: fungi on the left, micro-organisms on the right */
function venn(y){const top=y+(A.narrow?150:120),box={x:12,y:top,w:A.W-24,h:A.H-top-12},r=Math.min(box.w*.29,box.h*.36),cy=top+r+34,d=r*.62;return{box,r,cy,a:A.W/2-d,b:A.W/2+d}}
function regionAt(p,V){const ia=Math.hypot(p.x-V.a,p.y-V.cy)<V.r,ib=Math.hypot(p.x-V.b,p.y-V.cy)<V.r;return ia&&ib?1:ia?0:ib?2:inBox(p,V.box)?3:-1}
function vennScene(y){R.vy=y;const V=venn(y),k=G();plate(V.box,hue('card'),hue('line'),2);text('Neither (outside both circles)',V.box.x+V.box.w-10,V.box.y+V.box.h-14,13,hue('mute'),'right',700);
 [[V.a,'g2','Fungi'],[V.b,'g3','Micro-organisms']].forEach(([x,key,n],j)=>{k.globalAlpha=.55;k.fillStyle=hue(key+'bg');k.beginPath();k.arc(x,V.cy,V.r,0,7);k.fill();k.globalAlpha=1;k.strokeStyle=hue(key);k.lineWidth=3;k.stroke();text(n,x+(j?.3:-.3)*V.r,V.cy-V.r-14,A.narrow?14:16,hue(key))});
 R.placed.forEach(i=>{const it=VENN[i],n=R.placed.filter(j=>VENN[j][1]===it[1]).indexOf(i),x=[V.a-V.r*.38,A.W/2,V.b+V.r*.4,V.box.x+34][it[1]],yy=it[1]===3?V.box.y+V.box.h-30:V.cy+(n?.4:-.3)*V.r;K.pic(k,it[2],x,yy-10,34,hue('ink'),hue('card'));text(it[0],x,yy+18,12,hue('ink'),'center',700)});
 hot.push({kind:'venn',...V.box});if(R.round<VENN.length){const it=VENN[R.round];card(A.W/2,y+(V.box.y-y)/2,Math.min(240,A.W-60),V.box.y-y-14,it[0],A.narrow?null:it[2])}else finish(y-10,[])}
function quizScene(y){const Q=QS[qn%QS.length]||QS[0],s=Math.min(180,A.H-y-30);K.pic(G(),Q.d,A.W/2,y+(A.H-y)/2,s,hue('ink'),hue('bg'))}
function paint(){hot=[];G().fillStyle=hue('bg');G().fillRect(0,0,A.W,A.H);const y=header(),s=A.step;[sortScene,mystScene,zoomScene,helpScene,vennScene,quizScene][s](y);A.fx.draw(G())}
/* ---------- pointer: drag a card or the zoom knob; tap boxes, clues, stops and living things ---------- */
function down(p){if(A.step>4)return false;const z=hot.slice().reverse().find(q=>inBox(p,q)&&q.kind!=='venn')||hot.find(q=>q.kind==='venn'&&inBox(p,q));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag)return;const k=drag.z.kind;if(k!=='card'&&k!=='stop')return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;
 if(k==='stop'){const tw=A.W-48;R.z=Math.round(Math.max(0,Math.min(1,(p.x-24)/tw))*(ZOOM.length-1));A.redraw();return}drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z,s=A.step;A.redraw();
 if(z.kind==='stop'){const tw=A.W-48,nz=d.x==null?z.i:Math.round(Math.max(0,Math.min(1,(p.x-24)/tw))*(ZOOM.length-1));R.z=-1;return zoomTo(nz)}
 if(z.kind==='card'&&d.x!=null){if(s===4){const r=regionAt(p,venn(R.vy));return r<0?tell('Drop the card inside the big box.',true):place(r)}
  const t=hot.find(q=>(q.kind==='group'||q.kind==='bin')&&inBox(p,q));if(!t)return tell('Drop the card on one of the boxes.',true);return s===0?sortInto(t.j):s===1?name(t.j):judge(t.j)}
 if(z.kind==='card')return tell(s===4?'Drag the card to a place, or tap a place.':'Drag the card to a box, or tap a box.',true);
 if(z.kind==='group')return s===0?sortInto(z.j):name(z.j);if(z.kind==='clue')return openClue(z.i);if(z.kind==='bin')return judge(z.j);
 if(z.kind==='venn'){const r=regionAt(p,venn(R.vy));return r<0?null:place(r)}if(['para','bact','dot'].includes(z.kind))return tapLife(z.kind,z.i)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s===0&&R.round<SORT.length)GROUPS.forEach((g,j)=>add(g,()=>sortInto(j)));
 if(s===1&&R.round<MYST.length){CLUES.forEach((q,i)=>{if(!R.open.has(i))add(q,()=>openClue(i))});GROUPS.forEach((g,j)=>add(g,()=>name(j)))}
 if(s===2){add('Zoom in',()=>zoomTo(R.z+1));add('Zoom out',()=>zoomTo(R.z-1));if(R.z===2)add('Tap a swimmer',()=>tapLife('para',0));
  if(R.z===4){const i=RODS.findIndex((_,j)=>!R.bact.has(j));if(i>=0)add('Tap a bacterium',()=>tapLife('bact',i))}}
 if(s===3&&R.round<HELP.length){add('Helpful',()=>judge(0));add('Harmful',()=>judge(1))}
 if(s===4&&R.round<VENN.length)REGION.forEach((r,j)=>add(r,()=>place(j)));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,Q){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function reset(){ticket++;drag=null;for(const k in R)delete R[k];Object.assign(R,{round:0,msg:null,miss:false,open:new Set(),z:0,para:0,bact:new Set(),placed:[],y0:80,vy:80,check:()=>{}})}
function begin(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 R.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: the right moves, one after another */
function showMe(i){STEPS[i].go();const t=ticket,moves=[];
 if(i===0)SORT.forEach(it=>moves.push(()=>sortInto(it[1])));
 if(i===1)MYST.forEach(it=>moves.push(()=>openClue(0),()=>openClue(1),()=>openClue(2),()=>name(it[3])));
 if(i===2)moves.push(()=>zoomTo(1),()=>zoomTo(2),()=>tapLife('para',0),()=>zoomTo(3),()=>zoomTo(4),()=>tapLife('bact',0),()=>tapLife('bact',2),()=>tapLife('bact',4));
 if(i===3)HELP.forEach(it=>moves.push(()=>judge(it[1])));
 if(i===4)VENN.forEach(it=>moves.push(()=>place(it[1])));
 moves.forEach((f,k)=>setTimeout(()=>{if(t===ticket)f()},(k+1)*240))}
const STEPS=[
{h:'Four big groups',p:'Scientists sort living things into big groups by tests you can check, not by where they live.',
 predict:{q:'A toadstool grows out of the ground, like a plant. Which group is it in?',opts:['Plants','Fungi'],ans:1},
 task:'Sort all 8 living things',show:()=>showMe(0),go:()=>begin(0)},
{h:'Ask, don’t guess',p:'Some living things look like they belong in the wrong group. The clue questions decide.',
 predict:{q:'A sea anemone stays in one place and looks like a flower. What is it?',opts:['A plant','An animal'],ans:1},
 task:'Classify all 3 mystery living things',show:()=>showMe(1),go:()=>begin(1)},
{h:'Too small to see',p:'Micro-organisms are living things too small to see without a microscope. Most are a single cell.',
 predict:{q:'A drop of pond water looks clear. Is anything living in it?',opts:['No, it is empty','Yes, things too small to see'],ans:1},
 task:'Find a swimmer and 3 bacteria',show:()=>showMe(2),go:()=>begin(2)},
{h:'Helpful or harmful?',p:'Some microbes cause illness, but many help us every day.',
 predict:{q:'Are all microbes germs that make you ill?',opts:['Yes, all of them','No, most are harmless or helpful'],ans:1},
 task:'Sort all 6 microbes',show:()=>showMe(3),go:()=>begin(3)},
{h:'Groups can overlap',p:'Fungi is about how it lives. Micro-organism is about size. One living thing can be both.',
 predict:{q:'Yeast is a fungus. Can it be a micro-organism as well?',opts:['No, each living thing has one group','Yes, groups can overlap'],ans:1},
 task:'Place all 5 cards',show:()=>showMe(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.75,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Grouping buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
