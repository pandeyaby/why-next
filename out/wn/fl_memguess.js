/* Flagship – Guess, then check: how much will I remember? (Learning to Learn, ages 5-7). Five scenes and a challenge:
   guess how many of 6 pictures you will put back in order, then hide them and really try (the score is set beside the
   guess); sort ways of checking into 'shows if I know it' and 'only feels like I know it'; check Mia's spelling test
   and find the words she was sure about but got wrong; drag Sam's missed pictures into the practise basket; and use
   Ben's last score to make a closer guess. Not flagcalib (percent confidence for older learners) or a memory-trick lab.
   Pictures and data: memguess_art.js. */
(()=>{const K=MEMGKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,PICS,WAYS,MIA,SAM,BEN,ASKS,INTRO,ALT,DONE}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Guess first, then check by trying. Use what you find to choose what to practise.';
 if(tag==='flip')m='Remembering fewer than you guessed means the guess was too big. Most people guess too big, so check by trying.';
 if(tag==='reread')m='Looking again makes it feel easy, but only trying it with it covered shows what you know.';
 if(tag==='same')m='Ben remembered 4 last time. Guessing 8 again is the same too-big guess. Use the last score.';
 return m}
VIS.reg('flagmemguess',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,gen=0,zones=[];const S={};
const SCENE=['tray','look','sure','practise','again','quiz'],ROW=[3,0,5,1,4,2],POOL=[4,1,3,5,0,2];
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txt=()=>dk()?PALE:INK,yes=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,cap=s=>s[0].toUpperCase()+s.slice(1);
const BINS=['Shows if I know it','Only feels like I know it'];
/* every action: speak it, describe the canvas, redraw, then test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: guess, then try ---------- */
function guess(n){if(S.phase!=='guess')return say('You have made your guess. Now put the pictures back in order.',true);S.guess=n;say(`Your guess: ${n} of 6. Look at the pictures, then tap Hide.`)}
function hide(){if(S.phase!=='guess')return;if(S.guess==null)return say('Guess first! Tap a number: how many will you remember?',true);S.phase='recall';say('The pictures are hidden. Tap them in the same order, first to last.')}
function place(k){if(S.phase!=='recall')return say(S.phase==='guess'?'Guess, look, then tap Hide first.':'All 6 are back. Look at your score.',true);if(S.placed.includes(k))return say(`You put the ${k} back already.`,true);
 S.placed.push(k);if(S.placed.length<6)return say(`${cap(k)} in place ${S.placed.length}.`);
 const got=S.placed.filter((x,i)=>x===PICS[ROW[i]]).length;S.got=got;S.phase='score';
 say(`You guessed ${S.guess}. You got ${got} in the right place. `+(got<S.guess?'Your guess was too big. That happens to most people!':got===S.guess?'Spot on: your guess matched!':'You did better than you guessed!'))}
/* ---------- scene 2: which ways really check? ---------- */
function pick(i){if(S.bin[i]!=null)return say(`\u2018${WAYS[i][0]}\u2019 is in a box already.`,true);S.sel=i;say(`\u2018${WAYS[i][0]}\u2019: which box?`)}
function drop(i,b){if(i==null)return say('Tap a card first, then a box.',true);S.sel=null;const[t,right]=WAYS[i];
 if(b!==right)return say(right?`\u2018${t}\u2019 does not check anything. It only makes the words feel easy.`:`\u2018${t}\u2019 is a real check: Mia has to remember it with no help.`,true);
 S.bin[i]=b;say(b?`Yes: \u2018${t}\u2019 only makes it feel known.`:`Yes: \u2018${t}\u2019 shows what Mia really knows.`)}
/* ---------- scene 3: sure, but wrong ---------- */
function check(){if(S.checked)return;S.checked=true;say('Here is what Mia wrote. Now find the words she was sure about but got wrong.')}
function word(i){if(!S.checked)return say('Tap Check first to see Mia\u2019s test.',true);const W=MIA[i];
 if(S.found[i])return say(`You found \u2018${W.k}\u2019 already.`,true);
 if(!W.sure)return say(`Mia was not sure about \u2018${W.k}\u2019: thumbs down. Look for a thumbs up with a cross.`,true);
 if(W.ok)return say(`Mia was sure about \u2018${W.k}\u2019 and she was right. Look for a thumbs up with a cross.`,true);
 S.found[i]=true;say(`Yes! Mia was sure about \u2018${W.k}\u2019, but she wrote \u2018${W.w}\u2019. Feeling sure did not mean she knew it.`)}
/* ---------- scene 4: practise the misses ---------- */
function put(i){const P=SAM[i];if(S.bask[i])return say(`The ${P.k} is in the basket already.`,true);
 if(P.ok)return say(`Sam got the ${P.k} right, so he knows it. Practise the ones he got wrong.`,true);
 S.bask[i]=true;const left=SAM.filter((x,j)=>!x.ok&&!S.bask[j]).length;say(`The ${P.k} goes in the basket.`+(left?` ${left} more to find.`:' Those are all the ones Sam missed.'))}
/* ---------- scene 5: a closer guess ---------- */
function next(n){const r=S.round;if(r>2)return;const last=BEN.got[r-1];
 if(n>last+1)return say(n===8?`Ben got ${last} last time. Guessing 8 again is the same too-big guess. Use his last score.`:`Ben got ${last} last time. ${n} is still too big a guess. Try a number near ${last}.`,true);
 if(n<last-1)return say(`Ben already got ${last} last time, so ${n} is less than he can do. Try a number near ${last}.`,true);
 S.g[r]=n;S.round++;say(`Good: ${n} is near his last score. Ben remembered ${BEN.got[r]}, so his guess was close.`)}
/* ---------- drawing ---------- */
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function lines(t,x,y,w,px,col,wt){const g=A.ctx,f=`${wt||700} ${px}${FONT}`,rows=K.wrap(g,t,w,f);rows.forEach((r,i)=>text(r,x,y+(i-(rows.length-1)/2)*px*1.2,px,col,'center',wt||700));return rows.length}
function card(z,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.bad?no():yes();ls.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
/* n boxes in a grid of `cols` columns inside x, y, w, h */
function grid(n,cols,x,y,w,h,gap){const rows=Math.ceil(n/cols),bw=(w-(cols-1)*gap)/cols,bh=(h-(rows-1)*gap)/rows;return[...Array(n).keys()].map(i=>({x:x+(i%cols)*(bw+gap),y:y+Math.floor(i/cols)*(bh+gap),w:bw,h:bh}))}
function tiles(list,y,h,tag,on){const n=list.length,gap=6,w=(A.W-20-(n-1)*gap)/n;list.forEach((v,i)=>{const z={x:10+i*(w+gap),y,w,h};card(z,on===v?'on':'');text(String(v),z.x+w/2,y+h/2,A.narrow?20:24);zones.push({...z,[tag]:v})})}
const DRAW={
 tray(y){const g=A.ctx,cols=A.narrow?3:6,av=A.H-y-10,top=av*.46;
  grid(6,cols,10,y,A.W-20,top,8).forEach((z,i)=>{const s=Math.min(z.w,z.h)*.62;
   if(S.phase==='guess'){card(z,'');K.pic(g,PICS[ROW[i]],z.x+z.w/2,z.y+z.h/2,s)}
   else{const k=S.placed[i],mood=S.phase==='score'?(k===PICS[ROW[i]]?'ok':'no'):'';card(z,mood);if(k)K.pic(g,k,z.x+z.w/2,z.y+z.h/2,s);else text('?',z.x+z.w/2,z.y+z.h/2,A.narrow?26:30,dk()?'#94a3b8':'#475569');
    if(S.phase==='score'&&k!==PICS[ROW[i]]){g.globalAlpha=.9;K.pic(g,PICS[ROW[i]],z.x+z.w-16,z.y+16,22);g.globalAlpha=1}}
   text(String(i+1),z.x+12,z.y+12,13,dk()?'#cbd5e1':'#475569','center',800)});
  let yy=y+top+12;const bh=Math.min(58,(av-top-24)/2.3);
  if(S.phase==='guess'){text('My guess:',14,yy+8,A.narrow?15:17,txt(),'left',800);tiles([0,1,2,3,4,5,6],yy+20,bh,'num',S.guess);
   const z={x:A.W/2-Math.min(150,A.W*.3),y:yy+28+bh,w:Math.min(300,A.W*.6),h:bh};card(z,S.guess==null?'':'ok');text('Hide',z.x+z.w/2,z.y+z.h/2,A.narrow?20:24);zones.push({...z,hide:1})}
  else if(S.phase==='recall'){text('Tap them in order:',14,yy+8,A.narrow?15:17,txt(),'left',800);grid(6,cols,10,yy+20,A.W-20,A.H-yy-30,8).forEach((z,i)=>{const k=PICS[POOL[i]];if(S.placed.includes(k))return;card(z,'');K.pic(g,k,z.x+z.w/2,z.y+z.h/2,Math.min(z.w,z.h)*.6);zones.push({...z,pic:k})})}
  else{const px=A.narrow?20:26;text(`I guessed ${S.guess}`,A.W*.3,yy+40,px,txt());text(`I got ${S.got}`,A.W*.7,yy+40,px,S.got<S.guess?no():yes());
   [[S.guess,.3],[S.got,.7]].forEach(([v,f])=>{for(let j=0;j<6;j++){const x=A.W*f-55+j*22;g.fillStyle=j<v?(f<.5?(dk()?'#93c5fd':PICK):(S.got<S.guess?no():yes())):(dk()?'#334155':'#e2e8f0');K.path(g,x-9,yy+70,18,18,4);g.fill()}})}},
 look(y){const g=A.ctx,cols=A.narrow?2:3,bh=Math.min(130,(A.H-y)*.36),top=A.H-y-bh-22,cz=grid(6,cols,10,y,A.W-20,top,8);
  cz.forEach((z,i)=>{if(S.bin[i]!=null)return;const dz=S.drag&&S.drag.i===i?{...z,x:S.drag.x-z.w/2,y:S.drag.y-z.h/2}:z;card(dz,S.sel===i?'on':'');lines(WAYS[i][0],dz.x+dz.w/2,dz.y+dz.h/2,dz.w-14,A.narrow?15:17);zones.push({...z,way:i})});
  BINS.forEach((t,b)=>{const z={x:10+b*((A.W-30)/2+10),y:A.H-bh-10,w:(A.W-30)/2,h:bh};card(z,b?'no':'ok');lines(t,z.x+z.w/2,z.y+18,z.w-12,A.narrow?14:16,txt(),800);
   let iy=z.y+40;const px=A.narrow?12:14;WAYS.forEach(([w],i)=>{if(S.bin[i]===b){const rows=K.wrap(g,w,z.w-12,`600 ${px}${FONT}`);rows.forEach((r,j)=>text(r,z.x+z.w/2,iy+j*(px+2),px,txt(),'center',600));iy+=rows.length*(px+2)+4}});zones.push({...z,bin:b})})},
 sure(y){const g=A.ctx,cols=A.narrow?2:3,ch=Math.min(60,(A.H-y)*.14),top=A.H-y-ch-22;
  grid(6,cols,10,y,A.W-20,top,8).forEach((z,i)=>{const W=MIA[i],mood=S.found[i]?'ok':S.checked&&!W.ok?'no':'';card(z,mood);const px=A.narrow?22:26;
   text(W.k,z.x+z.w*.42,z.y+z.h*.32,px);K.thumb(g,z.x+z.w*.82,z.y+z.h*.32,Math.min(30,z.h*.3),W.sure,W.sure?(dk()?'#86efac':OK):(dk()?'#fca5a5':BAD));
   if(S.checked){text(`Mia wrote: ${W.w}`,z.x+z.w/2,z.y+z.h*.68,A.narrow?14:16,txt(),'center',700);text(W.ok?'\u2713':'\u2717',z.x+z.w/2,z.y+z.h*.88,A.narrow?18:20,W.ok?yes():no())}
   zones.push({...z,word:i})});
  const z={x:A.W/2-Math.min(150,A.W*.3),y:A.H-ch-10,w:Math.min(300,A.W*.6),h:ch};card(z,S.checked?'ok':'on');text(S.checked?'Checked':'Check Mia\u2019s test',z.x+z.w/2,z.y+ch/2,A.narrow?17:20);zones.push({...z,check:1})},
 practise(y){const g=A.ctx,bh=Math.min(120,(A.H-y)*.3),top=A.H-y-bh-22,cz=grid(6,3,10,y,A.W-20,top,8);
  cz.forEach((z,i)=>{if(S.bask[i])return;const P=SAM[i],dz=S.drag&&S.drag.i===i?{...z,x:S.drag.x-z.w/2,y:S.drag.y-z.h/2}:z;card(dz,P.ok?'ok':'no');K.pic(g,P.k,dz.x+dz.w/2,dz.y+dz.h*.45,Math.min(dz.w,dz.h)*.5);
   text(P.ok?'\u2713':'\u2717',dz.x+dz.w-16,dz.y+16,20,P.ok?yes():no());text(P.k,dz.x+dz.w/2,dz.y+dz.h-14,A.narrow?14:16,txt(),'center',700);zones.push({...z,card:i})});
  const bw=Math.min(A.W*.7,380),z={x:(A.W-bw)/2,y:A.H-bh-10,w:bw,h:bh};K.basket(g,z.x,z.y+bh*.25,z.w,bh*.75,dk());text('Practise basket',z.x+z.w/2,z.y+12,A.narrow?15:17,txt());
  SAM.forEach((P,i)=>{if(S.bask[i]){const n=SAM.filter((_,j)=>S.bask[j]&&j<i).length,cx=z.x+z.w*(.25+n*.25),cy=z.y+bh*.62,r=Math.min(26,bh*.22);g.fillStyle=dk()?'#1e293b':'#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();K.pic(g,P.k,cx,cy,r*1.5)}});zones.push({...z,basket:1})},
 again(y){const g=A.ctx,ch=Math.min(56,(A.H-y)*.14),cy=A.H-ch-34,h=(cy-y-66)*8/9,cw=(A.W-40)/3;y+=22;
  for(let r=0;r<3;r++){const x=20+r*cw,gv=r?S.g[r]:BEN.first,got=r<S.round?BEN.got[r]:null,bw=cw*.3,base=y+h;
   text(`Round ${r+1}`,x+cw/2,base+16,A.narrow?14:16,txt(),'center',800);
   if(gv!=null){const bhh=h*gv/8;g.strokeStyle=dk()?'#93c5fd':PICK;g.lineWidth=3;g.setLineDash([6,4]);g.strokeRect(x+cw*.15,base-bhh,bw,bhh);g.setLineDash([]);text(`guess ${gv}`,x+cw*.15+bw/2,base-bhh-12,A.narrow?12:14,txt(),'center',700)}
   if(got!=null){const bhh=h*got/8;g.fillStyle=OK;g.fillRect(x+cw*.55,base-bhh,bw,bhh);text('got',x+cw*.55+bw/2,base-bhh+14,A.narrow?12:14,'#fff','center',800);text(String(got),x+cw*.55+bw/2,base-bhh+32,A.narrow?16:18,'#fff','center',800)}
   if(r===S.round){text('?',x+cw/2,base-h*.3,A.narrow?30:36,dk()?'#93c5fd':PICK)}}
  g.strokeStyle=RULE;g.lineWidth=1.5;g.beginPath();g.moveTo(14,y+h);g.lineTo(A.W-14,y+h);g.stroke();
  if(S.round<3){text(`Ben\u2019s guess for round ${S.round+1}:`,14,cy-8,A.narrow?15:17,txt(),'left',800);tiles([1,2,3,4,5,6,7,8],cy+4,ch,'num2',null)}}};
const OVER={tray:()=>S.phase==='score',look:()=>Object.keys(S.bin).length===WAYS.length,sure:()=>MIA.every((W,i)=>!(W.sure&&!W.ok)||S.found[i]),practise:()=>SAM.every((P,i)=>P.ok||S.bask[i]),again:()=>S.round>=3};
function ask(k){if(k==='tray')return S.phase==='guess'?'How many will you remember? Guess, look, then Hide.':S.phase==='recall'?'Put the pictures back in the same order.':'Your guess and your score.';
 if(k==='look')return'Which ways really show if Mia knows her spellings?';if(k==='sure')return S.checked?'Find the words Mia was sure about but got wrong.':'Tap Check to see Mia\u2019s test.';
 if(k==='practise')return'Put the pictures Sam got wrong in the basket.';return'Use Ben\u2019s last score to guess.'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: guess, then check',1),s=Math.min(A.W*.2,(A.H-y)*.4);PICS.slice(0,3).forEach((p,i)=>K.pic(g,p,A.W*(.25+i*.25),y+s,s));return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: tap anything; drag cards into a box or the basket ---------- */
function hit(p,key){return[...zones].reverse().find(r=>r[key]!=null&&inside(p,r))}
function down(p){const k=SCENE[A.step];
 if(k==='look'||k==='practise'){const z=hit(p,k==='look'?'way':'card');if(z){const i=k==='look'?z.way:z.card;S.drag={i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
  if(k==='look'){const b=hit(p,'bin');if(b)drop(S.sel,b.bin)}if(k==='practise'&&hit(p,'basket'))say('Drag a picture Sam got wrong into the basket, or tap it.',true);return false}
 const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.num!=null)guess(z.num);else if(z.hide)hide();else if(z.pic)place(z.pic);else if(z.check)check();else if(z.word!=null)word(z.word);else if(z.num2!=null)next(z.num2);return false}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const k=SCENE[A.step],far=Math.hypot(p.x-d.x0,p.y-d.y0)>12;
 if(k==='look'){const b=hit(p,'bin');if(far&&b)drop(d.i,b.bin);else if(!far)pick(d.i);else{A.redraw()}}
 else{if(!far||hit(p,'basket'))put(d.i);else A.redraw()}}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);e.onclick=f};
 if(k==='tray'){if(S.phase==='guess'){[0,1,2,3,4,5,6].forEach(n=>b(`Guess ${n}`,()=>guess(n),S.guess===n));b('Hide the pictures',hide)}
  else if(S.phase==='recall')POOL.forEach(i=>{const p=PICS[i];if(!S.placed.includes(p))b(cap(p),()=>place(p))})}
 if(k==='look'){WAYS.forEach(([t],i)=>{if(S.bin[i]==null)b(t,()=>pick(i),S.sel===i)});if(Object.keys(S.bin).length<WAYS.length)BINS.forEach((t,j)=>b(`Put in: ${t}`,()=>drop(S.sel,j)))}
 if(k==='sure'){b('Check Mia\u2019s test',check);MIA.forEach((W,i)=>b(`\u2018${W.k}\u2019`,()=>word(i)))}
 if(k==='practise')SAM.forEach((P,i)=>{if(!S.bask[i])b(`Put the ${P.k} in the basket`,()=>put(i))});
 if(k==='again'&&S.round<3)[1,2,3,4,5,6,7,8].forEach(n=>b(`Guess ${n}`,()=>next(n)))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;for(const k in S)delete S[k];
 Object.assign(S,{phase:'guess',guess:null,placed:[],got:null,sel:null,bin:{},drag:null,checked:false,found:{},bask:{},round:1,g:[BEN.first,null,null],msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Guess, then try',p:INTRO[0],predict:{q:'Most children guess they will remember all the pictures. How many do they really remember?',opts:['All of them','Fewer than they guessed'],ans:1},task:'Guess, look, then put them back',
 show:()=>demo(0,[()=>guess(6),()=>hide(),...['fish','apple','ball','key','hat','star'].map(k=>()=>place(k))],480),go:()=>open(0)},
{h:'Look again, or test?',p:INTRO[1],predict:{q:'Mia read her spellings five times. Now they look easy. Does she know them?',opts:['Yes: they look easy','She must test herself to find out'],ans:1},task:'Sort all six ways',
 show:()=>demo(1,WAYS.flatMap(([,r],i)=>[()=>pick(i),()=>drop(i,r)]),330),go:()=>open(1)},
{h:'Sure is not the same as right',p:INTRO[2],task:'Find the sure-but-wrong words',show:()=>demo(2,[()=>check(),()=>word(0),()=>word(3)],800),go:()=>open(2)},
{h:'Practise the ones you missed',p:INTRO[3],predict:{q:'Which pictures should Sam practise?',opts:['The ones he got right','The ones he got wrong'],ans:1},task:'Fill the practise basket',
 show:()=>demo(3,[()=>put(1),()=>put(3),()=>put(5)],800),go:()=>open(3)},
{h:'A closer guess',p:INTRO[4],task:'Guess rounds 2 and 3',show:()=>demo(4,[()=>next(5),()=>next(5)],1000),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.35,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Guess, then check lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
