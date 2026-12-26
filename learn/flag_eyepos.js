/* Flagship – Eyes at the front or the side? Hunters and the hunted (Science, ages 5-7).
   A top-down model of an animal's head: each eye sees a half-circle fan, coloured blue (left eye) and orange (right
   eye), and the strip where the fans overlap is what both eyes see. Five scenes: drag a rabbit's eyes round its head
   until it can see two foxes creeping up from behind; pounce on toy mice with a cat, which only lands on target
   inside the both-eyes strip; slide the eyes from front to side and watch the all-round bar grow as the both-eyes bar
   shrinks; sort animal faces by eye position and learn who hunts and who is hunted; and drag a carrot to find a
   rabbit's blind spots under its nose and behind it. Every drag has button twins and every result is read out.
   Data and sources: eyepos_art.js. */
(()=>{const {SHADE,FONT,FAN,MINA,MAXA,FOXES,MICE,FACES,HEAD,SAY,DONE,QS}=EYKIT;
VIS.reg('flageyepos',c=>{c.fig.classList.add('young');
let A,keys,quizBox,qk=-1,epoch=0,drag=null,hot=[];const V={};
const tint=k=>SHADE[k][A.col.dark?1:0],X=()=>A.ctx,within=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const rad=d=>d*Math.PI/180,diff=(a,b)=>((a-b+540)%360)-180,clampA=t=>Math.max(MINA,Math.min(MAXA,Math.round(t)));
/* what an eye position can see at angle a (degrees from straight ahead) and distance f (share of the fan radius) */
function view(a,f,theta){const L=Math.abs(diff(a,-theta))<=FAN,R=Math.abs(diff(a,theta))<=FAN,nose=A.step===4&&Math.abs(a)<16&&f<.34;return {seen:(L||R)&&!nose,both:L&&R&&!nose}}
const allRound=t=>Math.min(360,2*t+2*FAN),bothWide=t=>Math.max(0,2*FAN-2*t);
function words(t){return t>=60?'Eyes on the sides: it sees nearly all the way round, and both eyes see only a thin strip in front.':t<=30?'Eyes at the front: both eyes see a wide part in front, but it cannot see behind.':'Eyes in between: some all-round view and some both-eyes view.'}
/* is the scene finished? */
function complete(){const s=A.step;if(s===0)return FOXES.every(F=>view(F[0],F[1],V.t).seen);if(s===1)return V.caught.length>=MICE.length;
 if(s===2)return V.lo&&V.hi;if(s===3)return V.k>=FACES.length;if(s===4)return V.found.length>=2;return false}
/* say what happened, refresh the buttons, then test the task */
function say(t,bad){V.note=t;V.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);keys&&refresh();A.redraw();V.test()}
/* ---------- actions ---------- */
function setEyes(t,quiet){const was=complete();V.t=clampA(t);if(A.step===2){if(V.t<=25)V.lo=true;if(V.t>=75)V.hi=true}
 const sight=A.step===0?FOXES.filter(F=>view(F[0],F[1],V.t).seen).length:null;
 let t2=words(V.t);if(A.step===0)t2=sight===2?'The rabbit sees both foxes! Eyes on the sides watch all round.':`The rabbit sees ${sight} of 2 foxes. Move the eyes more to the sides.`;
 if(A.step===2)t2+=V.lo&&V.hi?'':V.lo?' Now try the sides.':V.hi?' Now try the front.':'';
 if(!quiet||complete()!==was)say(t2);else{V.note=t2;A.cv.setAttribute('aria-label',t2);A.redraw();V.test()}}
function pounce(k){if(V.caught.includes(k))return say('That mouse is caught already. Try another one.',true);const M=MICE[k],v=view(M[0],M[1],V.t);
 if(!v.seen)return say('The cat cannot see that mouse at all. Move the eyes.',true);
 if(!v.both){V.miss=k;return say('Missed! Only one eye saw that mouse, so the cat could not judge how far. Move the eyes to the front.',true)}
 V.miss=null;V.caught.push(k);say(`Got it! Both eyes saw mouse ${k+1}, so the cat judged how far to pounce.`)}
function sortFace(box){const F=FACES[V.k];if(!F)return;if(box!==F[1])return say(F[1]==='side'?`Look again: the ${F[0].toLowerCase()}'s eyes are on the sides of its head.`:`Look again: the ${F[0].toLowerCase()}'s eyes are at the front, close together.`,true);
 V.k++;say(`${F[0]}: eyes ${F[1]==='side'?'on the sides':'at the front'}. It is ${F[2]==='hunter'?'a hunter (predator)':'hunted (prey)'}. ${F[3]}`)}
function putCarrot(a,f){V.c=[a,f];const v=view(a,f,80);if(v.seen)return say(`The rabbit can see the carrot there${v.both?', with both eyes':''}. Find a spot it cannot see.`);
 const z=Math.abs(a)<16?'nose':'back';if(V.found.includes(z))return say(z==='nose'?'Yes, under the nose is hidden. Now find the other spot.':'Yes, behind is hidden. Now find the other spot.');
 V.found.push(z);say(z==='nose'?'Hidden! Right under its nose, the rabbit cannot see the carrot. It finds it by smell and its whiskers.':'Hidden! A thin strip right behind the rabbit is out of view.')}
/* ---------- drawing ---------- */
function plate(r,fill,edge,lw,rr){A.paint.rrect(r.x,r.y,r.w,r.h,rr||12);X().fillStyle=fill;X().fill();if(edge){X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}}
function label(t,x,y,px,c2,al,wt){const k=X();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=c2||tint('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function header(){const px=A.narrow?15:18,s=Math.min(A.step,4),won=A.step<5&&complete(),t=A.step===5?'Challenge: eyes, hunters and the hunted.':won?DONE[s]:HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+5)+12;
 plate({x:8,y:6,w:A.W-16,h},won?tint('okbg'):tint('card'),won?tint('ok'):tint('line'),won?3:1.5);L.forEach((r,j)=>label(r,18,12+j*(px+5)+px/2,px,null,'left'));let y=h+8;
 if(V.note&&!won&&A.step<5){lines(V.note,A.W-24,px-1).slice(0,3).forEach(r=>{label(r,12,y+px/2,px-1,V.bad?tint('no'):tint('ok'),'left',700);y+=px+3});y+=2}return y}
/* the top-down field: centre, fan radius; returns geometry used by drawing and pointer code */
function field(y,bottom){const h=A.H-y-bottom,R=Math.max(70,Math.min(A.W*.44,h/2-12)),G={cx:A.W/2,cy:y+h/2+R*.12,R};V.geo=G;return G}
const at=(G,a,f)=>({x:G.cx+Math.sin(rad(a))*f*G.R,y:G.cy-Math.cos(rad(a))*f*G.R});
function fan(G,dir,fill){const k=X();k.fillStyle=fill;k.beginPath();k.moveTo(G.cx,G.cy);k.arc(G.cx,G.cy,G.R,rad(dir-FAN-90),rad(dir+FAN-90));k.closePath();k.fill()}
function headTop(G,kind,t){const k=X(),r=G.R*.17;
 if(kind==='rabbit'){k.fillStyle=tint('fur');[-1,1].forEach(d=>{k.beginPath();k.ellipse(G.cx+d*r*.45,G.cy+r*1.2,r*.28,r*.9,d*.15,0,7);k.fill()})}
 if(kind==='cat'){k.fillStyle=tint('ginger');[-1,1].forEach(d=>{k.beginPath();k.moveTo(G.cx+d*r*.3,G.cy-r*.6);k.lineTo(G.cx+d*r*1.05,G.cy-r*.95);k.lineTo(G.cx+d*r*.9,G.cy-r*.15);k.fill()})}
 k.fillStyle=kind==='cat'?tint('ginger'):tint('fur');k.beginPath();k.ellipse(G.cx,G.cy,r*.95,r*1.1,0,0,7);k.fill();
 k.fillStyle='#0f172a';k.beginPath();k.arc(G.cx,G.cy-r*1.08,r*.16,0,7);k.fill();
 [-1,1].forEach(d=>{const e={x:G.cx+Math.sin(rad(d*t))*r*.98,y:G.cy-Math.cos(rad(d*t))*r*1.05};k.fillStyle='#ffffff';k.beginPath();k.arc(e.x,e.y,r*.3,0,7);k.fill();
  k.fillStyle='#0f172a';k.beginPath();k.arc(e.x,e.y,r*.17,0,7);k.fill();k.strokeStyle=tint('hand');k.lineWidth=3;k.beginPath();k.arc(e.x,e.y,r*.42,0,7);k.stroke();hot.push({kind:'eye',x:e.x-24,y:e.y-24,w:48,h:48})})}
function scope(G,kind,t){fan(G,-t,tint('lefty'));fan(G,t,tint('righty'));const k=X();k.strokeStyle=tint('line');k.lineWidth=1.5;k.setLineDash([4,6]);k.beginPath();k.arc(G.cx,G.cy,G.R,0,7);k.stroke();k.setLineDash([]);
 const b=bothWide(t);if(b>0){k.strokeStyle=tint('hand');k.lineWidth=3;[90-t,-(90-t)].forEach(a=>{const p=at(G,a,1);k.beginPath();k.moveTo(G.cx,G.cy);k.lineTo(p.x,p.y);k.stroke()});if(t<=60){const q=at(G,0,.55);label('both eyes',q.x,q.y,A.narrow?13:15,tint('ink'))}}
 if(kind==='rabbit'&&A.step===4){k.fillStyle=tint('sky');k.beginPath();k.moveTo(G.cx,G.cy);k.arc(G.cx,G.cy,G.R*.34,rad(-106),rad(-74));k.closePath();k.fill()}
 const back=360-allRound(t);if(back>0){const q=at(G,180,.6);label('cannot see',q.x,q.y,A.narrow?13:15,tint('mute'))}
 headTop(G,kind,t)}
function critter(p,col,s,ear){const k=X();if(!ear){k.strokeStyle=col;k.lineWidth=2;k.beginPath();k.moveTo(p.x+s*.9,p.y);k.quadraticCurveTo(p.x+s*1.6,p.y-s*.6,p.x+s*1.9,p.y+s*.1);k.stroke()}k.fillStyle=col;k.beginPath();k.ellipse(p.x,p.y,s,s*.7,0,0,7);k.fill();if(ear){k.beginPath();k.moveTo(p.x-s*.6,p.y-s*.4);k.lineTo(p.x-s*.3,p.y-s*1.2);k.lineTo(p.x,p.y-s*.5);k.moveTo(p.x+s*.6,p.y-s*.4);k.lineTo(p.x+s*.3,p.y-s*1.2);k.lineTo(p.x,p.y-s*.5);k.fill()}}
function bars(y){const w=A.W-40,h=16,t=V.t;[['All-round view',allRound(t)/360,'bar'],['Both-eyes view',bothWide(t)/(2*FAN-2*MINA),'bar2']].forEach(([n,v,cl],j)=>{const yy=y+j*36;
 label(n,20,yy,A.narrow?13:14,tint('ink'),'left');plate({x:20,y:yy+9,w,h},tint('card'),tint('line'),1.5,8);if(v>0)plate({x:20,y:yy+9,w:Math.max(8,w*v),h},tint(cl),null,0,8)})}
function sceneFox(y){const G=field(y,8);scope(G,'rabbit',V.t);FOXES.forEach((F,j)=>{const p=at(G,F[0],F[1]),s=view(F[0],F[1],V.t).seen;critter(p,'#c2410c',G.R*.1,1);label(s?'seen ✓':'not seen',p.x,p.y+G.R*.14,A.narrow?13:14,s?tint('ok'):tint('no'))})}
function sceneMice(y){const G=field(y,8);scope(G,'cat',V.t);MICE.forEach((M,j)=>{const p=at(G,M[0],M[1]),got=V.caught.includes(j);critter(p,'#78716c',G.R*.08,0);
 label(got?'✓':`${j+1}`,p.x,p.y-G.R*.13,A.narrow?14:16,got?tint('ok'):V.miss===j?tint('no'):tint('ink'));hot.push({kind:'mouse',k:j,x:p.x-26,y:p.y-26,w:52,h:52})})}
function sceneBars(y){const G=field(y,84);scope(G,'cat',V.t);bars(A.H-76)}
function face(cx,cy,r,F){const k=X(),side=F[1]==='side',kind=F[0];k.fillStyle=kind==='Cat'||kind==='Fox'||kind==='Lion'?tint('ginger'):tint('fur');
 if(kind==='Rabbit'||kind==='Horse'){[-1,1].forEach(d=>{k.beginPath();k.ellipse(cx+d*r*.4,cy-r*1.05,r*.2,r*.6,0,0,7);k.fill()})}
 else if(kind==='Mouse'){[-1,1].forEach(d=>{k.beginPath();k.arc(cx+d*r*.75,cy-r*.7,r*.42,0,7);k.fill()})}
 else{[-1,1].forEach(d=>{k.beginPath();k.moveTo(cx+d*r*.25,cy-r*.8);k.lineTo(cx+d*r*.85,cy-r*1.2);k.lineTo(cx+d*r*.9,cy-r*.35);k.fill()})}
 if(kind==='Lion'){k.fillStyle='#92400e';k.beginPath();k.arc(cx,cy,r*1.22,0,7);k.fill();k.fillStyle=tint('ginger')}
 k.beginPath();k.ellipse(cx,cy,r,kind==='Horse'?r*1.25:r,0,0,7);k.fill();
 const ex=side?r*.9:r*.36,ey=side?-r*.15:-r*.2;[-1,1].forEach(d=>{k.fillStyle='#ffffff';k.beginPath();k.ellipse(cx+d*ex,cy+ey,side?r*.13:r*.18,r*.18,0,0,7);k.fill();k.fillStyle='#0f172a';k.beginPath();k.arc(cx+d*ex,cy+ey,r*.1,0,7);k.fill()});
 k.fillStyle='#0f172a';k.beginPath();k.arc(cx,cy+r*.35,r*.11,0,7);k.fill();label(kind,cx,cy+r*1.5,A.narrow?17:19,tint('ink'))}
function sceneFaces(y){const bh=A.narrow?70:76,by=A.H-bh-10,half=(A.W-30)/2;if(V.k>=FACES.length){label('All done ✓',A.W/2,y+20,19,tint('ok'));
  ['Sides: rabbit, horse, mouse (hunted)','Front: cat, fox, lion (hunters)'].forEach((s,j)=>label(s,A.W/2,y+56+j*28,A.narrow?15:17));return}
 const r=Math.min(64,(by-y)*.26),hold=drag&&drag.kind==='face'&&drag.x!=null;face(hold?drag.x:A.W/2,hold?drag.y:y+(by-y)*.45,r,FACES[V.k]);hot.push({kind:'face',x:A.W/2-r*1.3,y:y+(by-y)*.45-r*1.6,w:r*2.6,h:r*3.2});
 [['side','Eyes on the sides',10],['front','Eyes at the front',20+half]].forEach(([key,t,x])=>{const b={x,y:by,w:half,h:bh};plate(b,tint('card'),tint('line'),2.5,14);lines(t,half-14,A.narrow?15:17).forEach((s,j,a)=>label(s,x+half/2,by+bh/2+(j-(a.length-1)/2)*19,A.narrow?15:17));hot.push({kind:'box',key,...b})});
 label(`Face ${V.k+1} of ${FACES.length}`,A.W/2,by-14,A.narrow?13:14,tint('mute'))}
function sceneCarrot(y){const G=field(y,8);scope(G,'rabbit',80);const p=drag&&drag.kind==='carrot'&&drag.x!=null?{x:drag.x,y:drag.y}:at(G,V.c[0],V.c[1]),k=X();
 k.fillStyle='#ea580c';k.beginPath();k.moveTo(p.x,p.y+16);k.lineTo(p.x-8,p.y-10);k.lineTo(p.x+8,p.y-10);k.fill();k.fillStyle='#16a34a';k.fillRect(p.x-5,p.y-18,10,8);hot.push({kind:'carrot',x:p.x-26,y:p.y-28,w:52,h:52});
 label(`Hidden spots found: ${V.found.length} of 2`,A.W/2,A.H-14,A.narrow?13:14,tint('mute'))}
function sceneQuiz(y){const Q=QS[qk%QS.length]||QS[0],G=field(y,8);if(Q.d==='mid'){scope(G,'cat',48)}else scope(G,Q.d,Q.d==='rabbit'?80:20)}
function draw(){hot=[];X().fillStyle=tint('sky');X().fillRect(0,0,A.W,A.H);const y=header();[sceneFox,sceneMice,sceneBars,sceneFaces,sceneCarrot,sceneQuiz][Math.min(A.step,5)](y);A.fx.draw(X())}
/* ---------- pointer: drag an eye (or anywhere on the field) to move both eyes; tap a mouse; drag a face or the carrot ---------- */
function angleAt(p){const G=V.geo;return Math.atan2(p.x-G.cx,G.cy-p.y)*180/Math.PI}
function down(p){const s=A.step;if(s>4)return false;const z=hot.slice().reverse().find(q=>within(p,q));
 if(s===1&&z&&z.kind==='mouse'){drag={kind:'tap',k:z.k};return true}
 if(s<=2&&V.geo&&Math.hypot(p.x-V.geo.cx,p.y-V.geo.cy)<=V.geo.R){drag={kind:'eye'};setEyes(Math.abs(angleAt(p)),true);return true}
 if(s===3&&z&&z.kind==='face'){drag={kind:'face',x:null,x0:p.x,y0:p.y};return true}if(s===3&&z&&z.kind==='box'){drag={kind:'boxtap',key:z.key};return true}
 if(s===4&&z&&z.kind==='carrot'){drag={kind:'carrot',x:null,x0:p.x,y0:p.y};return true}return false}
function move(p){if(!drag)return;if(drag.kind==='eye')return setEyes(Math.abs(angleAt(p)),true);
 if(drag.kind==='face'||drag.kind==='carrot'){if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<8)return;drag.x=p.x;drag.y=p.y;A.redraw()}}
function up(p){const d=drag;drag=null;if(!d)return;if(d.kind==='tap')return pounce(d.k);if(d.kind==='boxtap')return sortFace(d.key);if(d.kind==='eye')return setEyes(V.t);
 if(d.kind==='face'){const b=hot.find(q=>q.kind==='box'&&within(p,q));if(b)return sortFace(b.key);A.redraw();return say('Drop the face on a box.',true)}
 if(d.kind==='carrot'){if(d.x==null)return A.redraw();const G=V.geo,f=Math.min(1,Math.hypot(p.x-G.cx,p.y-G.cy)/G.R);return putCarrot(angleAt(p),f)}}
/* ---------- buttons for everything the canvas does ---------- */
function refresh(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s<=2){add('Eyes more to the front',()=>setEyes(V.t-10));add('Eyes more to the sides',()=>setEyes(V.t+10))}
 if(s===1)MICE.forEach((M,j)=>{if(!V.caught.includes(j))add(`Pounce on mouse ${j+1}`,()=>pounce(j))});
 if(s===3&&V.k<FACES.length){add('Eyes on the sides',()=>sortFace('side'));add('Eyes at the front',()=>sortFace('front'))}
 if(s===4){add('Carrot beside it',()=>putCarrot(70,.6));add('Carrot under its nose',()=>putCarrot(0,.22));add('Carrot right behind it',()=>putCarrot(180,.6))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Side eyes watch all round; front eyes judge how far. It is mostly, not always.';
 if(tag==='jumpside')m='Judging how far needs both eyes on the same thing. Side eyes give an all-round view instead.';
 if(tag==='dark')m='Eye position is about where the eyes look, not the dark. Side eyes see nearly all the way round.';
 if(tag==='frontmore')m='Front eyes see less all round, not more. They overlap in front, which helps judge how far.';
 if(tag==='hide')m='Front eyes do not hide anything. They let both eyes look at the prey to judge how far.';
 if(tag==='swap')m='Hunters mostly have front eyes; hunted animals mostly have side eyes. Check where the eyes are.';
 if(tag==='both')m='Eyes can only point one way. Turn them to the sides and the both-eyes strip shrinks.';
 if(tag==='sidebad')m='Off to the sides is just what side eyes see best. The hidden spot is right under the nose.';
 if(tag==='nose')m='Even a rabbit has blind spots: right under its nose and a thin strip behind.';
 if(tag==='always')m='It is a pattern, not a rule. People and monkeys have front eyes too, and front eyes help anyone reach and grab.';
 if(tag==='colour')m='Each eye sees colour on its own. Two eyes together are what judge how far.';
 if(tag==='tired')m='It is not tiredness. With one eye shut you lose the both-eyes view that judges how far.';
 if(tag==='top')m='Look at a horse: its eyes are on the sides of its head, so it watches all round while it eats.';
 return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
const START=[20,80,50,50,80];
function wipe(i){epoch++;drag=null;for(const k in V)delete V[k];Object.assign(V,{t:START[i]||50,caught:[],miss:null,lo:false,hi:false,k:0,found:[],c:[70,.6],note:null,bad:false,test:()=>{}})}
function begin(i){wipe(i);c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]+' '+(i<=2?words(V.t):''));
 V.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};refresh();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const e=epoch,q=[];
 if(i===0)[30,45,60,70].forEach(t=>q.push(()=>setEyes(t)));
 if(i===1){q.push(()=>pounce(1));[60,40,25].forEach(t=>q.push(()=>setEyes(t)));MICE.forEach((M,j)=>q.push(()=>pounce(j)))}
 if(i===2)[35,20,50,80].forEach(t=>q.push(()=>setEyes(t)));
 if(i===3)FACES.forEach(F=>q.push(()=>sortFace(F[1])));
 if(i===4)[[70,.6],[0,.22],[180,.6]].forEach(([a,f])=>q.push(()=>putCarrot(a,f)));
 q.forEach((f,k)=>setTimeout(()=>{if(e===epoch)f()},(k+1)*400))}
const STEPS=[
{h:'Spot the fox',p:'This toy rabbit has its eyes near the front. Two foxes are creeping up from behind.',
 predict:{q:'A fox creeps up behind a rabbit. Where should the rabbit\'s eyes be?',opts:['At the front, to look ahead','On the sides, to see all round'],ans:1},
 task:'Let the rabbit see both foxes',show:()=>demo(0),go:()=>begin(0)},
{h:'Judge the jump',p:'This toy cat has its eyes on the sides. Real cats hunt by pouncing.',
 predict:{q:'Which eyes help a cat judge how far to pounce?',opts:['Eyes on the sides','Eyes at the front'],ans:1},
 task:'Catch all 3 mice',show:()=>demo(1),go:()=>begin(1)},
{h:'You cannot have both',p:'Each eye sees half a circle. Where the two halves overlap, both eyes see.',
 predict:{q:'Can eyes see all the way round and see a lot with both eyes too?',opts:['Yes, if the eyes are big','No: more of one means less of the other'],ans:1},
 task:'Try the front and the sides',show:()=>demo(2),go:()=>begin(2)},
{h:'Hunters and the hunted',p:'Look at where the eyes sit on each face.',
 task:'Sort all 6 faces',show:()=>demo(3),go:()=>begin(3)},
{h:'Blind spots',p:'Rabbits see nearly all the way round. Nearly.',
 predict:{q:'Can a rabbit see a carrot right under its nose?',opts:['Yes, it is right in front','No, that spot is hidden'],ans:1},
 task:'Find both hidden spots',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe(0);ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.32,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==5;keys.hidden=Z.step===5;refresh()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Eye and animal buttons'},w);quizBox=c.el('div',{class:'fl-chal'},A.below);wipe(0);
  A.gest({down,move,up});refresh()}}).start()})})();
