/* Flagship – Milk teeth and adult teeth: why a wobbly tooth falls out (Science, The Human Body, ages 6-7).
   Scenes: compare a child's 20 milk teeth with a grown-up's 32; in a cut-away jaw, push the hidden adult tooth up and
   watch the milk tooth's root melt until it wobbles and falls out; tap the bottom teeth that usually go first; drag
   the six-year molars into the new spaces behind the last milk teeth (no tooth falls out for them); sort milk-or-adult
   cards. Data and sources: wobble_art.js (NHS children's teeth and teething pages; ADA MouthHealthy eruption charts). */
(()=>{const {PAL,FACE,JAW,CARDS,BOXES,HEAD,TELL,WON,QS,slipFor}=WBKIT;
VIS.reg('flagwobble',c=>{c.fig.classList.add('young');
let A,keys,chal,round=-1,epoch=0,held=null,taps=[];const S={};
const PLACE=['sets','under','first','molar','sort','quiz'];
const col=k=>PAL[k][A.col.dark?1:0],inside=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* say what happened (good news or a named slip), update the canvas description and buttons, then check the task */
function speak(t,slip){S.msg=t;S.slip=!!slip;if(slip)A.sound.miss();else A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.check()}
/* ---------- scene 1: push the adult tooth up under the milk tooth ---------- */
function lift(v){if(S.up>=1)return;S.up=Math.min(1,Math.round(v*4)/4);let m;
 if(S.up<=0)m='The adult tooth is still deep in the jaw. Push it up.';
 else if(S.up<.5)m='The adult tooth moves up. The milk tooth\'s root is getting shorter.';
 else if(S.up<.75)m='The root is half gone. The milk tooth feels wobbly!';
 else if(S.up<1)m='Hardly any root is left. The milk tooth is very wobbly.';
 else m='Out it comes! The milk tooth has almost no root. The bigger adult tooth comes into the gap.';
 speak(m)}
function yank(){if(S.up>=1)return;let m='Not yet. The milk tooth still has a long root holding it tight.';
 if(S.up>=.5)m='Nearly! Let the adult tooth push a bit more and the milk tooth will come out by itself.';
 speak(m,true)}
/* ---------- scene 2: which teeth go first ---------- */
function pickTooth(i){if(S.first.includes(i)||S.first.length>=2)return;const t=JAW[i];S.seen[i]=1;let m;
 if(t[1]==='central'){S.first.push(i);S.wrong=null;return speak(S.first.length<2?'Yes! A bottom front tooth, at about 6 to 7. Find the other one.':'Yes! The two bottom front teeth usually go first.')}
 S.wrong=i;if(t[1]==='lateral')m=`Close. This side front tooth usually goes a little later, at about ${t[2]}.`;
 else if(t[1]==='canine')m=`Not yet. The pointy tooth stays until about ${t[2]}.`;
 else m=`Back milk teeth stay the longest, until about ${t[2]}.`;
 speak(m,true)}
/* ---------- scene 3: six-year molars ---------- */
function placeMolar(spot){if(S.molars.length>=2)return;
 if(spot==='milk')return speak('No milk tooth falls out for this one. It grows in a new space behind the last milk tooth.',true);
 if(spot==='front')return speak('The big new back tooth grows at the back of the mouth, not at the front.',true);
 if(S.molars.includes(spot))return speak('That space is full. Put the other one on the other side.',true);
 S.molars.push(spot);speak(S.molars.length<2?'Yes! It grows behind the last milk tooth. Now the other side.':'Both six-year molars are in. Count: 10 milk teeth and 2 new adult teeth on the bottom.')}
/* ---------- scene 4: milk or adult ---------- */
function chooseCard(i){if(S.home[i]!=null)return;S.pick=i;S.msg=null;c.say(`You picked: ${CARDS[i][0]}. Now choose a box.`);buttons();A.redraw()}
function fileCard(b){const i=S.pick;if(i==null||S.home[i]!=null)return speak('Pick a card first.',true);const card=CARDS[i];
 if(b!==card[1]){S.badBox=b;return speak('Not that box. '+card[2],true)}
 S.home[i]=b;S.badBox=null;S.pick=CARDS.findIndex((_,j)=>S.home[j]==null);if(S.pick<0)S.pick=null;speak('Yes. '+card[2])}
/* ---------- drawing helpers ---------- */
const g=()=>A.ctx;
function box(x,y,w,h,r,fill,line,lw){const k=g();k.beginPath();if(k.roundRect)k.roundRect(x,y,w,h,r);else k.rect(x,y,w,h);if(fill){k.fillStyle=fill;k.fill()}if(line){k.strokeStyle=line;k.lineWidth=lw||2;k.stroke()}}
function write(t,x,y,px,fill,align,wt){const k=g();k.font=`${wt||600} ${px}${FACE}`;k.fillStyle=fill||col('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px,wt){const k=g();k.font=`${wt||600} ${px}${FACE}`;const out=[];let cur='';for(const word of t.split(' ')){const nx=cur?cur+' '+word:word;if(cur&&k.measureText(nx).width>w){out.push(cur);cur=word}else cur=nx}if(cur)out.push(cur);return out}
function banner(t,won){const px=A.narrow?16:18,rows=wrap(t,A.W-40,px,700),h=rows.length*(px+7)+16;box(10,8,A.W-20,h,14,won?col('goodbg'):col('card'),won?col('good'):col('milkln'),won?3:1.5);
 rows.forEach((s,i)=>write(s,22,16+i*(px+7)+px/2,px,null,'left',700));let y=h+16;
 if(S.msg&&!won){const fr=wrap(S.msg,A.W-36,px-1,600).slice(0,3);fr.forEach((s,i)=>write(s,18,y+i*(px+4)+px/2,px-1,S.slip?col('bad'):col('good'),'left',600));y+=fr.length*(px+4)+8}return y}
/* a tooth seen from the side: crown on top, root below; tilt in radians */
function sideTooth(x,top,w,crown,root,fill,line,tilt){const k=g();k.save();k.translate(x,top+crown);k.rotate(tilt||0);
 k.beginPath();k.moveTo(-w/2,0);k.lineTo(-w/2,-crown*.7);k.quadraticCurveTo(-w/2,-crown,-w/4,-crown);k.quadraticCurveTo(0,-crown*.86,w/4,-crown);k.quadraticCurveTo(w/2,-crown,w/2,-crown*.7);k.lineTo(w/2,0);
 if(root>2){k.lineTo(w*.3,root*.8);k.quadraticCurveTo(w*.22,root,w*.1,root);k.lineTo(-w*.1,root);k.quadraticCurveTo(-w*.22,root,-w*.3,root*.8)}k.closePath();
 k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=2.5;k.stroke();k.restore()}
/* a tooth seen from above: round for back teeth, narrower for front teeth */
function topTooth(x,y,r,kind,fill,line,lw){const k=g(),w=kind.startsWith('molar')||kind==='six'?r*1.15:kind==='canine'?r*.9:r*.8;k.beginPath();k.ellipse(x,y,w,r*.85,0,0,7);k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=lw||2;k.stroke();
 if(kind.startsWith('molar')||kind==='six'){k.beginPath();k.moveTo(x-w*.45,y);k.lineTo(x+w*.45,y);k.moveTo(x,y-r*.45);k.lineTo(x,y+r*.45);k.strokeStyle=line;k.lineWidth=1.2;k.stroke()}}
/* point on the U-shaped jaw: t=0 back left, .5 front, 1 back right */
function arch(t,y0){const cx=A.W/2,rx=Math.min(A.W*.36,300),ry=Math.max(80,Math.min(A.H-y0-(A.narrow?200:150),rx*(A.narrow?1.25:.8)));return{x:cx-rx*Math.cos(Math.PI*t),y:y0+(A.narrow?74:70)+ry*Math.sin(Math.PI*t)}}
const SPOTS=[.06,.155,.25,.335,.43,.57,.665,.75,.845,.94];
function drawJaw(y0,look){const r=A.narrow?21:24,out=[];const a=arch(.5,y0),b=arch(0,y0);
 g().beginPath();for(let t=-.1;t<=1.1;t+=.02){const p=arch(t,y0);t<-.09?g().moveTo(p.x,p.y):g().lineTo(p.x,p.y)}g().strokeStyle=col('gum');g().lineWidth=r*2.9;g().lineCap='round';g().stroke();
 JAW.forEach((t,i)=>{const p=arch(SPOTS[i],y0),s=look(i);topTooth(p.x,p.y,r,t[1],s.fill||col('milk'),s.line||col('milkln'),s.lw);out.push({x:p.x-r,y:p.y-r,w:2*r,h:2*r,i});
  if(s.label&&JAW[i][1]!=='central'){const ux=a.x-p.x,uy=(a.y-r*4)-p.y,d=Math.hypot(ux,uy)||1;write(s.label,p.x+ux/d*(r*2.4),p.y+uy/d*(r*1.8),13,s.line||col('soft'),'center',700)}});
 write('front',a.x,a.y+r+32,13,col('soft'),'center',700);return{teeth:out,r,back:[arch(-.07,y0),arch(1.07,y0)],top:b.y}}
/* ---------- the scenes ---------- */
const DRAW={
 sets(y){const half=A.narrow?(A.H-y-20)/2:A.H-y-20,w=A.narrow?A.W-24:(A.W-36)/2,boxes=[[12,y],[A.narrow?12:24+w,A.narrow?y+half+8:y]];
  [[20,'Child: 20 milk teeth','10 on top, 10 on the bottom',col('milk'),col('milkln')],[32,'Grown-up: up to 32 teeth','16 on top, 16 on the bottom',col('adult'),col('adultln')]].forEach(([n,t,sub,f,l],k)=>{const [bx,by]=boxes[k],bh=half-10;
   box(bx,by,w,bh,16,col('card'),col('milkln'),1.5);write(t,bx+w/2,by+24,A.narrow?16:17,null,'center',800);write(sub,bx+w/2,by+48,13,col('soft'));
   const per=n/2,cx=bx+w/2,cy=by+bh*.58,rx=w*.36,ry=bh*.26,r=Math.min(n===20?13:10,rx*1.5/per);
   for(let row=0;row<2;row++)for(let j=0;j<per;j++){const t=(j+.5)/per,x=cx-rx*Math.cos(Math.PI*t),yy=row?cy+12+ry*Math.sin(Math.PI*t)*.8:cy-12-ry*Math.sin(Math.PI*t)*.8;topTooth(x,yy,r,(n===20?j<2||j>per-3:j<5||j>per-6)?'molar1':'central',f,l,1.5)}})},
 under(y){const gy=y+(A.H-y)*.36,cw=Math.max(40,Math.min(130,A.W*.26,(A.H-102-gy)/2.89)),cx=A.W*(A.narrow?.42:.4),crown=cw*.85,root0=crown*1.15;
  box(8,gy,A.W-16,A.H-gy-8,18,col('bone'),col('boneln'),1.5);box(8,gy-6,A.W-16,46,18,col('gum'),col('gumln'),2);
  write('gum',20,gy+18,13,col('ink'),'left',700);write('jaw bone',20,gy+62,13,col('ink'),'left',700);
  const aw=cw*1.25,ac=aw*.9,deep=gy+root0+18,top=deep+(gy-ac*.92-deep)*S.up,root=root0*(1-S.up);
  sideTooth(cx,top,aw,ac,ac*.7,col('adult'),col('adultln'),0);write('adult tooth',cx+aw/2+10,top+ac*.5,14,col('adultln'),'left',800);
  S.handle={x:cx-aw/2,y:top-6,w:aw,h:ac+30};
  if(S.up<1){const tilt=S.up>=.5?(S.up-.4)*.22:0;sideTooth(cx,gy-crown,cw,crown,root,col('milk'),col('milkln'),tilt);write('milk tooth',cx+cw/2+12,gy-crown*.55,14,col('milkln'),'left',800);
   if(S.up>=.5){write('wobble!',cx-cw/2-12,gy-crown-6,15,col('bad'),'right',800)}S.milkBox={x:cx-cw/2,y:gy-crown-4,w:cw,h:crown+8};taps.push({...S.milkBox,tap:yank})}
  else{sideTooth(A.W*.8,gy-crown*1.9,cw*.8,crown*.8,crown*.14,col('milk'),col('milkln'),.5);write('fell out: tiny root',A.W*.8,gy-crown*1.9-14,13,col('milkln'),'center',700)}
  if(S.up<1){const bb={x:A.W/2-120,y:A.H-74,w:240,h:56};box(bb.x,bb.y,bb.w,bb.h,16,col('card'),col('aim'),3);write('Push it up \u2191',A.W/2,bb.y+28,18,col('aim'),'center',800);taps.push({...bb,tap:()=>lift(S.up+.25)});taps.push({...S.handle,grab:'adult'})}},
 first(y){const J=drawJaw(y,i=>S.first.includes(i)?{fill:col('goodbg'),line:col('good'),lw:3.5}:S.wrong===i?{fill:col('badbg'),line:col('bad'),lw:3.5,label:'about '+JAW[i][2]}:S.seen[i]?{label:'about '+JAW[i][2]}:{});
  if(S.first.length){const f=arch(.5,y);write('about 6',f.x,f.y-J.r-16,14,col('good'),'center',800)}
  J.teeth.forEach(t=>taps.push({x:t.x-6,y:t.y-6,w:t.w+12,h:t.h+12,tap:()=>pickTooth(t.i)}))},
 molar(y){const J=drawJaw(y,()=>({})),r=J.r;S.spots=[];
  J.back.forEach((p,k)=>{const side=k?'right':'left',full=S.molars.includes(side);if(full)topTooth(p.x,p.y-r*.2,r*1.15,'six',col('adult'),col('adultln'),3);
   else{g().setLineDash([6,5]);box(p.x-r*1.4,p.y-r*1.5,r*2.8,r*2.6,12,null,held?col('aim'):col('soft'),2.5);g().setLineDash([]);write('?',p.x,p.y-r*.2,18,col('soft'))}
   const b={x:p.x-r*1.6,y:p.y-r*1.7,w:r*3.2,h:r*3,side};S.spots.push(b);if(!full)taps.push({...b,tap:()=>placeMolar(side)})});
  J.teeth.forEach(t=>S.spots.push({...t,side:'milk'}));
  const left=2-S.molars.length,ty=A.H-(A.narrow?92:70);if(left>0){write('big new back teeth:',A.W/2,ty-26,14,col('soft'),'center',700);
   for(let j=0;j<left;j++){const x=A.W/2+(j-(left-1)/2)*90;if(held&&held.j===j)continue;topTooth(x,ty+12,r*1.25,'six',col('adult'),col('adultln'),3);taps.push({x:x-r*1.6,y:ty-16,w:r*3.2,h:r*3.2,grab:'molar',j})}}
  if(held&&held.kind==='molar')topTooth(held.x,held.y,r*1.25,'six',col('adult'),col('aim'),4)},
 sort(y){const cols=A.narrow?2:3,gap=10,cw=(A.W-24-gap*(cols-1))/cols,binH=A.narrow?96:86,binY=A.H-binH-10,rows=Math.ceil(CARDS.length/cols),ch=Math.min(78,(binY-y-16-gap*(rows-1))/rows),px=A.narrow?15:16;
  CARDS.forEach((cd,i)=>{if(held&&held.i===i)return;const b={x:12+(i%cols)*(cw+gap),y:y+4+Math.floor(i/cols)*(ch+gap),w:cw,h:ch},home=S.home[i]!=null,on=S.pick===i;
   box(b.x,b.y,b.w,b.h,14,home?col('goodbg'):col('card'),on?col('aim'):home?col('good'):col('milkln'),on?4:1.5);
   const ls=wrap(cd[0],b.w-18,px).slice(0,3);ls.forEach((s,j)=>write(s,b.x+b.w/2,b.y+b.h/2+(j-(ls.length-1)/2)*(px+4),px,home?col('good'):null));
   if(!home)taps.push({...b,grab:'card',i,tap:()=>chooseCard(i)})});
  S.bins=BOXES.map((n,k)=>{const bw=(A.W-24-gap)/2,b={x:12+k*(bw+gap),y:binY,w:bw,h:binH},over=held&&inside(held,b);
   box(b.x,b.y,b.w,b.h,16,S.badBox===k?col('badbg'):k?col('adult'):col('milk'),over?col('aim'):S.badBox===k?col('bad'):k?col('adultln'):col('milkln'),over||S.badBox===k?4:2.5);
   write(n,b.x+b.w/2,b.y+28,A.narrow?17:18,col('onlight'),'center',800);write(`${S.home.filter(v=>v===k).length} cards`,b.x+b.w/2,b.y+b.h-22,13,col('onlight'));taps.push({...b,tap:()=>fileCard(k)});return b});
  if(held&&held.kind==='card'){box(held.x-cw/2,held.y-ch/2,cw,ch,14,col('card'),col('aim'),4);wrap(CARDS[held.i][0],cw-18,px).slice(0,3).forEach((s,j,a)=>write(s,held.x,held.y+(j-(a.length-1)/2)*(px+4),px))}}};
const FINISHED={sets:()=>true,under:()=>S.up>=1,first:()=>S.first.length>=2,molar:()=>S.molars.length>=2,sort:()=>S.home.every(v=>v!=null)};
function render(){const k=g(),s=PLACE[A.step];taps=[];k.fillStyle=col('sky');k.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=banner('Challenge: milk teeth and adult teeth',1);write('\u{1F9B7}',A.W/2,(y+A.H)/2,64,col('ink'));return}
 const won=s!=='sets'&&FINISHED[s]();DRAW[s](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(k)}
/* ---------- pointer: drag the adult tooth, a molar or a card, or tap ---------- */
function press(p){const z=[...taps].reverse().find(q=>inside(p,q));if(!z)return false;
 if(z.grab){held={kind:z.grab,i:z.i,j:z.j,x:p.x,y:p.y,x0:p.x,y0:p.y,up0:S.up,tap:z.tap};return true}z.tap();return false}
function drag(p){if(!held)return;held.x=p.x;held.y=p.y;if(held.kind==='adult'){const v=Math.max(held.up0,Math.min(1,held.up0+(held.y0-p.y)/(A.H*.32)));if(v<1)S.up=v}A.redraw()}
function release(){if(!held)return;const h=held;held=null;const s=PLACE[A.step],still=Math.hypot(h.x-h.x0,h.y-h.y0)<8;
 if(h.kind==='adult'){if(still)return lift(S.up+.25);return lift(S.up>=.9?1:S.up)}
 if(still){if(h.tap)h.tap();return A.redraw()}
 if(s==='molar'){const z=(S.spots||[]).find(b=>inside(h,b));if(!z)return A.redraw();return placeMolar(z.side==='milk'&&/central|lateral/.test(JAW[z.i][1])?'front':z.side)}
 if(s==='sort'){const k=(S.bins||[]).findIndex(b=>inside(h,b));if(k>=0){S.pick=h.i;return fileCard(k)}}A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!keys)return;keys.innerHTML='';const s=PLACE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s==='under'&&S.up<1){add('Push the adult tooth up',()=>lift(S.up+.25));add('Pull the milk tooth out',yank)}
 if(s==='first'&&S.first.length<2)JAW.forEach((t,i)=>{if(!S.first.includes(i))add(`Bottom ${t[0]} ${i<5?'on the left':'on the right'}`,()=>pickTooth(i))});
 if(s==='molar'&&S.molars.length<2){['left','right'].forEach(sd=>{if(!S.molars.includes(sd))add(`Put it behind the last tooth on the ${sd}`,()=>placeMolar(sd))});add('Put it in place of a milk tooth',()=>placeMolar('milk'))}
 if(s==='sort'){CARDS.forEach((cd,i)=>{if(S.home[i]==null)add((S.pick===i?'\u2713 ':'')+cd[0],()=>chooseCard(i))});if(S.home.some(v=>v==null))BOXES.forEach((b,k)=>add('Put in: '+b,()=>fileCard(k)))}}
/* ---------- challenge ---------- */
function ask(){round++;const Q=QS[round%QS.length],all=[[Q.a,'ok'],...Q.o],sh=round%3,list=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in S)delete S[k];Object.assign(S,{up:0,first:[],seen:{},wrong:null,molars:[],home:CARDS.map(()=>null),pick:0,badBox:null,msg:null,slip:false,check:()=>{}})}
function open(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=PLACE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,moves,ms){STEPS[i].go();const e0=epoch;moves.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Two sets of teeth',p:'You grow two sets of teeth in your life. First come small milk teeth. Then bigger adult teeth take their place, and some new ones grow at the back.',go:()=>open(0)},
{h:'What pushes a milk tooth out?',p:'Under each milk tooth, an adult tooth is growing in the jaw. Push it up and watch the milk tooth.',predict:{q:'Where does the new adult tooth come from?',opts:['It grows out of the old milk tooth','It was growing under the gum all along'],ans:1},
 task:'Push the adult tooth up until the milk tooth falls out',show:()=>demo(1,[yank,()=>lift(.25),()=>lift(.5),()=>lift(.75),()=>lift(1)],650),go:()=>open(1)},
{h:'Which teeth go first?',p:'Milk teeth fall out one by one, from about age 6 to about 12. These are the bottom teeth, seen from above.',predict:{q:'Which milk teeth usually fall out first?',opts:['The big back teeth','The two bottom front teeth'],ans:1},
 task:'Tap the two teeth that usually fall out first',show:()=>demo(2,[()=>pickTooth(0),()=>pickTooth(4),()=>pickTooth(3),()=>pickTooth(5)],650),go:()=>open(2)},
{h:'The six-year molars',p:'At about 6, big new back teeth come through. They are adult teeth. Where do they go?',predict:{q:'Which milk tooth falls out to make room for a six-year molar?',opts:['A back milk tooth','None. It grows in a new space at the back'],ans:1},
 task:'Put both six-year molars where they grow in',show:()=>demo(3,[()=>placeMolar('milk'),()=>placeMolar('left'),()=>placeMolar('right')],700),go:()=>open(3)},
{h:'Milk teeth or adult teeth?',p:'Sort the six cards. Each one is true about milk teeth or about adult teeth.',
 task:'Sort all six cards',show:()=>demo(4,[()=>fileCard(1),()=>fileCard(0),()=>fileCard(1),()=>fileCard(0),()=>fileCard(1),()=>fileCard(1),()=>fileCard(0)],520),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:()=>render(),onStep:X=>{chal.hidden=X.step!==5;keys.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Teeth lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:drag,up:release});buttons()}}).start()})})();
