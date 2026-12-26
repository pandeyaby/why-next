/* Flagship – Saying hello and goodbye: wave, smile and say their name (Personal & Social, ages 2-3).
   Drawn people at a door, at play and at nursery, with big cards at the bottom. Five scenes: say hello when
   someone comes and bye-bye when someone goes; help shy Pip find three hellos (wave, smile, say hi) and see that
   hiding is not one; look up and say hi back, with the friend's name, when a friend greets you mid-game; pick a
   kind hello when Leo says no hugs, Nana wants a hug, a shop lady smiles and Sam holds up a hand; and a nursery
   day where you say bye-bye when you are the one going. Cards can be tapped or dragged to the person; every card
   has a big button twin and every result is read out. Data and sources: hello_art.js. */
(()=>{const {HUE,FONT,PEOPLE,VISITS,WAYS,BACK,GREET,KINDS,DAY,HEAD,TELL,WON,QS}=HIKIT;
VIS.reg('flaghello',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,run=0,hold=null,zones=[];const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,nm=k=>PEOPLE[k][0];
const LIST=[VISITS,WAYS,BACK,GREET,DAY];
/* the cards for this scene: [key, label] */
function cards(){const i=A.step;if(i===0||i===4)return [['hello','Hello!'],['bye','Bye-bye!']];if(i===1)return WAYS.map(w=>[w[0],w[1]]);
 if(i===2){const f=nm(BACK[Math.min(S.k,2)]);return [['keep','Keep building'],['hi','Hi!'],['name',`Hi, ${f}!`]]}if(i===3)return KINDS;return []}
/* is the scene finished? */
function complete(){const i=A.step;if(i===1)return WAYS.filter(w=>w[3]).every(w=>S.tried.includes(w[0]));if(i>4)return false;return S.k>=LIST[i].length}
/* say what happened: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- scene actions ---------- */
function visit(key){const V=VISITS[S.k];if(!V)return;const n=nm(V[0]),right=V[1]==='in'?'hello':'bye';
 if(key!==right)return tell(V[1]==='in'?`${n} is coming in, not going. When someone comes, we say hello.`:`${n} is going out of the door. When someone goes, we say bye-bye.`,true);
 S.k++;tell(`${key==='hello'?'Hello':'Bye-bye'}, ${n}! ${n} is ${V[1]==='in'?'coming in, so we say hello':'going, so we say bye-bye'}.`)}
function tryWay(key){const W=WAYS.find(w=>w[0]===key);S.act=key;if(W[3]&&!S.tried.includes(key))S.tried.push(key);
 const left=WAYS.filter(w=>w[3]&&!S.tried.includes(w[0])).length;tell(W[2]+(W[3]&&left?` Find ${left} more.`:''),!W[3])}
function reply(key){const f=BACK[S.k];if(!f)return;const n=nm(f);
 if(key==='keep'){S.sad=true;return tell(`${n} looks sad. ${n} thinks you did not hear. Look up and say hi back.`,true)}
 S.k++;S.sad=false;tell(key==='name'?`"Hi, ${n}!" ${n} smiles. You looked up and said the name.`:`${n} smiles. Good hello! Next time add the name: "Hi, ${n}!"`)}
const RIGHT={'leo:wave':'A wave for Leo. He said no hugs, and a wave is a kind hello.','leo:five':'A high five for Leo. No hug, just like he asked.',
 'nana:hug':'A big hug for Nana. You both wanted one.','nana:wave':'A wave is kind too. A hug is fine here, because you both want one.','nana:five':'A high five is kind too. A hug is fine here, because you both want one.',
 'shop:wave':'A wave and a smile for the lady. You stay with your grown-up.','sam:five':'High five, Sam!','sam:wave':'A wave for Sam. A high five works too: he held up his hand.'};
const WRONG={'leo:hug':'Leo said no hugs. A hug is only when you both want one. Try a wave or a high five.',
 'shop:hug':'We hug people we know well. For a lady at the shop, a wave or a smile is kind.','shop:five':'The lady did not hold up her hand. A wave or a smile is best.',
 'sam:hug':'Sam held up his hand for a high five, not a hug. Try a high five or a wave.'};
function greet(key){const G=GREET[S.k];if(!G)return;const id=G[0]+':'+key;if(!G[2].includes(key))return tell(WRONG[id],true);S.k++;tell(RIGHT[id])}
function day(key){const D=DAY[S.k];if(!D)return;
 if(key!==D[2])return tell(D[2]==='bye'?'You are going home now. When you go, you say bye-bye to Mo.':`${S.k===0?'You':nm(D[0])} just came in. When someone comes, we say hello.`,true);
 S.k++;tell(D[2]==='bye'?'Bye-bye, Mo! When you go, you say bye-bye too.':`Hello, ${nm(D[0])}!${D[0]==='dad'?' Dad came to get you.':''}`)}
const ACT=[visit,tryWay,reply,greet,day],act=k=>ACT[A.step]&&ACT[A.step](k);
/* ---------- drawing ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function rows(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function banner(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=A.step<5&&complete(),t=A.step===5?'Challenge: hello, bye-bye and kind hellos.':won?WON[i]:HEAD[i],L=rows(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(S.note&&!won&&A.step<5){rows(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'),'left',700);y+=px+3});y+=2}return y}
function line(x0,y0,x1,y1,w,col){const k=X();k.strokeStyle=col;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(x0,y0);k.lineTo(x1,y1);k.stroke()}
function dot(x,y,r,col){const k=X();k.fillStyle=col;k.beginPath();k.arc(x,y,r,0,7);k.fill()}
/* one person standing on footY, h tall for a grown-up (children are shorter); pose and mood change the arms and mouth */
function person(key,cx,fy,h,pose,mood,label){const [n,skin,hair,top,kid,style]=PEOPLE[key],H=kid?h*.74:h,r=H*.15,hy=fy-H+r,bt=hy+r*.95,bh=H*.4,lt=bt+bh,k=X();
 line(cx-r*.4,lt,cx-r*.45,fy,r*.45,'#475569');line(cx+r*.4,lt,cx+r*.45,fy,r*.45,'#475569');
 const arm=(x1,y1)=>{line(cx+Math.sign(x1-cx)*r*.9,bt+r*.35,x1,y1,r*.42,top);dot(x1,y1,r*.3,skin)};
 if(pose==='arms'){arm(cx-r*2.3,bt+r*.1);arm(cx+r*2.3,bt+r*.1)}else{arm(cx-r*1.5,bt+bh*.9);
  if(pose==='wave')arm(cx+r*1.8,hy-r*.9);else if(pose==='five')arm(cx+r*2,bt-r*.6);else if(pose==='stop'){arm(cx+r*2.1,bt+r*.3);dot(cx+r*2.1,bt+r*.3,r*.42,skin)}else arm(cx+r*1.5,bt+bh*.9)}
 A.paint.rrect(cx-r*1.05,bt,r*2.1,bh,r*.5);k.fillStyle=top;k.fill();
 if(style==='long'){k.fillStyle=hair;A.paint.rrect(cx-r*1.15,hy-r*.6,r*2.3,r*1.7,r*.6);k.fill()}
 dot(cx,hy,r,skin);k.fillStyle=hair;k.beginPath();k.ellipse(cx,hy-r*.38,r*1.04,r*.68,0,Math.PI,0);k.fill();
 if(style==='bun')dot(cx,hy-r*1.15,r*.42,hair);if(style==='bunches'){dot(cx-r*1.1,hy-r*.25,r*.38,hair);dot(cx+r*1.1,hy-r*.25,r*.38,hair)}
 if(style==='curly')for(let j=-2;j<=2;j++)dot(cx+j*r*.42,hy-r*.85+Math.abs(j)*r*.12,r*.3,hair);
 dot(cx-r*.38,hy-r*.02,r*.11,'#0f172a');dot(cx+r*.38,hy-r*.02,r*.11,'#0f172a');k.strokeStyle='#0f172a';k.lineWidth=Math.max(2,r*.1);k.beginPath();
 if(mood==='sad')k.arc(cx,hy+r*.72,r*.36,Math.PI*1.2,Math.PI*1.8);else if(mood==='plain'){k.moveTo(cx-r*.25,hy+r*.42);k.lineTo(cx+r*.25,hy+r*.42)}else k.arc(cx,hy+r*.2,r*.42,Math.PI*.15,Math.PI*.85);k.stroke();
 txt(label||n,cx,fy+14,A.narrow?14:16,hue('ink'),'center',800);return {x:cx-r*2.4,y:hy-r*1.6,w:r*4.8,h:fy-hy+r*1.6+20,top:hy-r*1.6}}
function bubble(x,y,t){const px=A.narrow?15:17,k=X();k.font=`800 ${px}${FONT}`;const w=k.measureText(t).width+22,h=px+18,bx=Math.max(6,Math.min(A.W-w-6,x-w/2)),by=y-h-12;
 box({x:bx,y:by,w,h},hue('bub'),hue('edge'),2,12);k.fillStyle=hue('bub');k.beginPath();k.moveTo(x-8,by+h-1);k.lineTo(x+8,by+h-1);k.lineTo(x,by+h+10);k.fill();txt(t,bx+w/2,by+h/2,px,hue('bubink'),'center',800)}
function door(x,top,w,h){box({x,y:top,w,h},hue('door'),hue('edge'),2,6);dot(x+w*.2,top+h*.55,5,'#fde68a')}
function arrow(x0,x1,y,label){const k=X(),d=Math.sign(x1-x0);line(x0,y,x1,y,5,hue('arrow'));k.fillStyle=hue('arrow');k.beginPath();k.moveTo(x1+d*10,y);k.lineTo(x1-d*6,y-10);k.lineTo(x1-d*6,y+10);k.fill();txt(label,(x0+x1)/2,y-16,A.narrow?14:15,hue('ink'),'center',800)}
function floor(fy){X().fillStyle=hue('floor');X().fillRect(8,fy,A.W-16,6)}
function stage(y){const ch=A.narrow?62:68,cy=A.H-ch-10,fy=cy-34,ph=Math.min(200,fy-y-50);return {ch,cy,fy,ph}}
function cardRow(cy,ch){const C=cards(),gap=8,cw=(A.W-20-gap*(C.length-1))/C.length;C.forEach(([key,label],j)=>{const held=hold&&hold.key===key&&hold.x!=null,r={x:held?hold.x-cw/2:10+j*(cw+gap),y:held?hold.y-ch/2:cy,w:cw,h:ch};
  box(r,hue('card'),held?hue('sel'):A.step===1&&S.tried.includes(key)?hue('ok'):hue('edge'),held?3.5:2.5,14);rows(label,cw-10,A.narrow?15:17).forEach((s,i,a)=>txt(s,r.x+cw/2,r.y+ch/2+(i-(a.length-1)/2)*19,A.narrow?15:17,hue('ink'),'center',800));zones.push({kind:'card',key,...r})})}
function summary(y,lines){txt('All done ✓',A.W/2,y+16,18,hue('ok'),'center',800);lines.forEach((s,j)=>txt(s,A.W/2,y+48+j*28,A.narrow?16:18,hue('ink'),'center',800))}
function doorScene(y){const st=stage(y);if(S.k>=VISITS.length)return summary(y,VISITS.map(([w,d])=>`${d==='in'?'Hello':'Bye-bye'}, ${nm(w)}!`));
 const [w,d,what]=VISITS[S.k],dw=Math.min(80,A.W*.2),dx=A.W-dw-16;floor(st.fy);door(dx,st.fy-st.ph*1.05,dw,st.ph*1.05);txt(what,A.W/2,y+12,A.narrow?16:18,hue('dim'),'center',800);
 const px=d==='in'?A.W*.3:A.W*.3,box_=person(w,px,st.fy,st.ph,'wave','happy');if(d==='out'){X().fillStyle='#78350f';A.paint.rrect(px-st.ph*.17,st.fy-st.ph*.42,st.ph*.12,st.ph*.16,4);X().fill()}
 const ay=st.fy-st.ph*.42;d==='in'?arrow(dx-10,px+st.ph*.3,ay,'comes in'):arrow(px+st.ph*.3,dx-10,ay,'goes out');zones.push({kind:'who',...box_});cardRow(st.cy,st.ch)}
function shyScene(y){const st=stage(y),a=S.act,W=WAYS.find(x=>x[0]===a)||[0,0,0,1],hello=a&&W[3];floor(st.fy);
 const pb=person('pip',A.W*.28,st.fy,st.ph,a==='wave'?'wave':'still',a==='smile'||a==='hi'||a==='wave'?'happy':'plain');
 if(a==='hide'){X().fillStyle='#15803d';X().beginPath();X().ellipse(A.W*.28,st.fy-st.ph*.3,st.ph*.32,st.ph*.36,0,0,7);X().fill()}
 const mb=person('mia',A.W*.72,st.fy,st.ph,hello?'wave':'still',hello?'happy':'plain');if(a==='hi'){bubble(A.W*.28,pb.top,'Hi, Mia!');bubble(A.W*.72,mb.top,'Hi, Pip!')}
 txt(`Hellos found: ${S.tried.length} of 3`,A.W/2,y+12,A.narrow?15:17,hue('dim'),'center',800);zones.push({kind:'who',...mb});cardRow(st.cy,st.ch)}
function blocks(x,fy,s){['#dc2626','#2563eb','#ca8a04'].forEach((col,j)=>{X().fillStyle=col;X().fillRect(x-s/2+(j%2)*4,fy-(j+1)*s,s,s-2)})}
function playScene(y){const st=stage(y);if(S.k>=BACK.length)return summary(y,BACK.map(f=>`Hi, ${nm(f)}!`));const f=BACK[S.k];floor(st.fy);
 person('pip',A.W*.24,st.fy,st.ph,'still',S.sad?'plain':'happy','You');blocks(A.W*.42,st.fy,Math.min(30,st.ph*.16));
 const fb=person(f,A.W*.74,st.fy,st.ph,'wave',S.sad?'sad':'happy');bubble(A.W*.74,fb.top,'Hi!');txt(`Friend ${S.k+1} of 3`,A.W/2,y+12,A.narrow?15:17,hue('dim'),'center',800);zones.push({kind:'who',...fb});cardRow(st.cy,st.ch)}
function kindScene(y){const st=stage(y);if(S.k>=GREET.length)return summary(y,['Leo: a wave','Nana: a hug','Shop lady: a wave','Sam: a high five']);
 const [w,what,,pose]=GREET[S.k];floor(st.fy);rows(what,A.W-30,A.narrow?16:18).forEach((s,j)=>txt(s,A.W/2,y+12+j*22,A.narrow?16:18,hue('dim'),'center',800));
 const pb=person(w,A.W/2,st.fy,st.ph*.92,pose,'happy');if(w==='leo')bubble(A.W/2,pb.top,'No hugs, please.');
 if(w==='shop')box({x:A.W/2-st.ph*.5,y:st.fy-st.ph*.35,w:st.ph,h:st.ph*.35},hue('edge'),null,0,4);zones.push({kind:'who',...pb});cardRow(st.cy,st.ch)}
function dayScene(y){const st=stage(y),labels=['Morning','Play','Home time','Go home'],i=Math.min(S.k,3),bw=(A.W-40)/4;
 labels.forEach((l,j)=>{const x=20+bw*(j+.5);dot(x,y+12,j===i&&S.k<4?10:7,j<S.k?hue('ok'):j===i?hue('sel'):hue('edge'));txt(l,x,y+32,A.narrow?12:13,hue('dim'),'center',700)});
 if(S.k>=DAY.length)return summary(y+40,['Hello, Mo!','Hello, Sam!','Hello, Dad!','Bye-bye, Mo!']);const [w,what,kind]=DAY[S.k];floor(st.fy);
 rows(what,A.W-30,A.narrow?15:17).forEach((s,j)=>txt(s,A.W/2,y+56+j*21,A.narrow?15:17,hue('dim'),'center',800));const h=st.ph*.8;let pb;
 if(kind==='bye'){const dw=Math.min(64,A.W*.16);door(A.W-dw-14,st.fy-h,dw,h);pb=person('mo',A.W*.2,st.fy,h,'wave','happy');person('dad',A.W*.5,st.fy,h,'still','happy');person('pip',A.W*.68,st.fy,h,'still','happy','You');arrow(A.W*.5,A.W*.76,st.fy-h-14,'you go')}
 else{person('pip',A.W*.22,st.fy,h,'still','happy','You');pb=person(w,A.W*.62,st.fy,h,'wave','happy')}zones.push({kind:'who',...pb});cardRow(st.cy,st.ch)}
function chalScene(y){const Q=QS[qn%QS.length]||QS[0],fy=A.H-40,h=Math.min(190,fy-y-60),s=Q.show;floor(fy);
 if(s==='in'||s==='out'){const dw=Math.min(70,A.W*.18);door(A.W-dw-20,fy-h,dw,h);person(s==='in'?'gpa':'sam',A.W*.45,fy,h,'wave','happy',s==='in'?'Grandpa':'Friend')}
 else if(s==='stop'){const b=person('leo',A.W/2,fy,h,'stop','happy');bubble(A.W/2,b.top,'No hugs.')}
 else if(s==='shop'){person('shop',A.W/2,fy,h,'still','happy');box({x:A.W/2-h*.5,y:fy-h*.35,w:h,h:h*.35},hue('edge'),null,0,4)}
 else{person('pip',A.W*.3,fy,h,s==='wave'?'wave':'still','happy','You');const b=person('mia',A.W*.7,fy,h,'wave','happy');bubble(A.W*.7,b.top,'Hi!')}}
function draw(){zones=[];X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner();
 [doorScene,shyScene,playScene,kindScene,dayScene,chalScene][Math.min(A.step,5)](y);A.fx.draw(X())}
/* ---------- pointer: tap a card, or drag it to the person ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>q.kind==='card'&&inside(p,q));if(!z)return false;hold={key:z.key,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!hold)return;if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<10)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;if(h.x==null)return act(h.key);const z=zones.find(q=>q.kind==='who'&&inside(p,q));if(z)return act(h.key);tell('Drop the card on the person.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(!complete()||A.step===1)cards().forEach(([key,label])=>add(label,()=>act(key)));add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Hello when someone comes, bye-bye when someone goes, and a hug only when you both want one.';
 if(tag==='mixin')m='Grandpa is coming in, not going. When someone comes, we say hello.';
 if(tag==='mixout')m='Someone is going. When someone goes, or when you go, we say bye-bye.';
 if(tag==='nothing')m='Saying nothing can make someone feel you did not see them. A word, a wave or a smile is kind.';
 if(tag==='hide')m='Hiding is not a hello. On a shy day, a little wave or a smile is enough.';
 if(tag==='cannot')m='You can! A wave or a smile is a hello too, with no words at all.';
 if(tag==='ignore')m='Mia thinks you did not hear. Look up from your game and say "Hi, Mia!"';
 if(tag==='hugno')m='Leo said no hugs. A hug is only when you both want one. A wave or a high five is kind.';
 if(tag==='hugshop')m='We hug people we know well. For a lady at the shop, a smile or a wave is kind.';
 if(tag==='goaway')m='Always stay with your grown-up. A smile or a wave is all you need.';
 if(tag==='noname')m='"Hi!" is a good hello, but it has no name in it. "Hi, Sam!" uses the name.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{k:0,tried:[],act:null,sad:false,note:null,bad:false,test:()=>{}})}
function begin(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: the right moves, one at a time */
function auto(i){STEPS[i].go();const r=run,acts=[];
 if(i===0)VISITS.forEach(V=>acts.push(()=>visit(V[1]==='in'?'hello':'bye')));
 if(i===1)WAYS.filter(w=>w[3]).forEach(w=>acts.push(()=>tryWay(w[0])));
 if(i===2)BACK.forEach(()=>acts.push(()=>reply('name')));
 if(i===3)GREET.forEach(G=>acts.push(()=>greet(G[2][0])));
 if(i===4)DAY.forEach(D=>acts.push(()=>day(D[2])));
 acts.forEach((f,k)=>setTimeout(()=>{if(r===run)f()},(k+1)*380))}
const STEPS=[
{h:'Hello or bye-bye?',p:'When someone comes, we say hello. When someone goes, we say bye-bye.',
 predict:{q:'Nana is going home. What do we say?',opts:['Hello','Bye-bye'],ans:1},
 task:'Say the right word to all 4',show:()=>auto(0),go:()=>begin(0)},
{h:'A wave is a hello',p:'Pip feels shy today. Mia is here.',
 predict:{q:'Pip feels shy. Can Pip still say hello?',opts:['No, Pip has to talk','Yes, with a wave or a smile'],ans:1},
 task:'Find all 3 ways to say hello',show:()=>auto(1),go:()=>begin(1)},
{h:'Say hi back',p:'You are building a tower. Your friends come to say hi.',
 task:'Say hi back to all 3 friends',show:()=>auto(2),go:()=>begin(2)},
{h:'A kind hello',p:'There are lots of kind hellos: a wave, a high five, or a hug.',
 predict:{q:'Leo says "No hugs, please." Can you still say hello?',opts:['No, not without a hug','Yes, with a wave or a high five'],ans:1},
 task:'Pick a kind hello for all 4',show:()=>auto(3),go:()=>begin(3)},
{h:'Hello and bye-bye at nursery',p:'A day at nursery, from morning to home time.',
 predict:{q:'Home time: Dad comes in, and you leave Mo. What do you say?',opts:['Hello to both','Hello to Dad, bye-bye to Mo'],ans:1},
 task:'Get through the whole day',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.4,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Hello and bye-bye buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
