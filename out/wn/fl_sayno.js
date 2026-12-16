/* Flagship – Saying no in a sentence: not, don't and can't (English, ages 3-4).
   Five scenes: tap the picture that fits a sentence with or without not; drag a not card into the right gap of a
   sentence (after is, are or am); drag don't, no or not before a doing word; pick can or can't from what a picture
   shows; and tap the big-child way to say Teddy's baby sentences ('No I want it', 'I no like peas'). Every canvas
   action has a button twin, and every result is read out. Data, pictures and sources: sayno_art.js. */
(()=>{const {TONE,FONT,PICK,SLOT,DONT,CANT,TEDDY,HEAD,SAY,DONE,QS,art}=NEGKIT;
VIS.reg('flagsayno',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,epoch=0,hold=null,zones=[];const S={};
const tone=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const grow=(r,d)=>({x:r.x-d,y:r.y-d,w:r.w+2*d,h:r.h+2*d}),bare=w=>w.toLowerCase().replace(/[^a-z']/g,'');
const LISTS=[PICK,SLOT,DONT,CANT,TEDDY];
/* the item in play, and whether this scene is finished */
const now=()=>{const L=LISTS[A.step];return L&&L[S.n]},complete=()=>A.step<5&&S.n>=LISTS[A.step].length;
/* the same shape for the two gap scenes: sentence, right word, word cards, doing word, picture */
function gapItem(){const it=now();if(!it)return null;if(A.step===2)return {sent:it[0],right:it[1],cards:it[2],verb:it[3],pic:[it[4],'']};
 return {sent:it[2],right:it[3],cards:['can',"can't"],verb:null,pic:[it[0],it[1]],why:it[4]}}
/* one result: note under the heading, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- scene 0: which picture fits? ---------- */
function choosePic(j){const it=now();if(!it)return;const neg=/\bnot\b/.test(it[1]);
 if(j===it[2]){S.n++;return tell(`Yes: ${it[1]} ${neg?`Not turns it round, so the picture shows ${it[4][j]}.`:`No not, so it is just as it says: ${it[4][j]}.`}`)}
 tell(neg?`Listen for not. That picture shows ${it[4][j]}, but not turns the sentence round.`:`This sentence has no not in it. That picture shows ${it[4][j]}.`,true)}
/* ---------- scene 1: where does not go? ---------- */
const withNot=(words,i)=>words.slice(0,i).concat('not',words.slice(i)).join(' ');
function placeNot(i){const it=now();if(!it)return;const right=it[1],be=it[0][right-1],made=withNot(it[0],i);
 if(i===right){S.n++;return tell(`Yes! ${made} Not comes straight after ${be}.`)}
 if(i===0)return tell(`"${made}" is how a baby says it. Not goes inside the sentence, after ${be}.`,true);
 tell(i<right?`"${made}" Not comes after ${be}, not before it.`:`"${made}" Too far along. Put not straight after ${be}.`,true)}
/* ---------- scenes 2 and 3: a word in the gap ---------- */
function fill(w){const g=gapItem();if(!g)return;const made=g.sent.replace('_',w);
 if(w===g.right){S.n++;return tell(A.step===2?`Yes: ${made} Don't goes before the doing word ${g.verb}.`:`Yes: ${made} ${g.why}`)}
 if(A.step===3)return tell(`Look at the picture. ${g.why}`,true);
 tell(w==='no'?`No stands on its own, like "No!" Before a doing word, say don't.`:`"${made}" is a little-child slip. Before a doing word like ${g.verb}, say don't.`,true)}
/* ---------- scene 4: fix Teddy ---------- */
const order=()=>{const it=now(),r=S.n%3;return it?[...it[1].slice(r),...it[1].slice(0,r)]:[]};
function chooseFix(j){const it=now();if(!it)return;const [t,tag]=order()[j];
 if(tag==='ok'){S.n++;return tell(`Yes! A big child says: ${t}`)}tell(slipOf(tag),true)}
/* what a wrong choice shows, for Teddy and for the challenge */
function slipOf(tag){let m='Keep the not word inside the sentence, in the right place.';
 if(tag==='flip')m='That says the opposite. Without not or don\'t, it means yes.';
 if(tag==='front')m='No is still stuck at the front. Put don\'t or not inside the sentence.';
 if(tag==='noin')m='No stands on its own. Inside a sentence, before a doing word, say don\'t.';
 if(tag==='notverb')m='Before a doing word, not needs a helper: say don\'t or can\'t.';
 if(tag==='order')m='Not comes after is: the cat is not on the bed.';
 if(tag==='able')m='Look again: the picture shows it is not able to. Say can\'t.';
 if(tag==='dontable')m='Don\'t is for what you do or like. For not able, say can\'t.';
 if(tag==='mixed')m='Say it the same way twice: No, I don\'t, or Yes, I do.';
 if(tag==='dontis')m='After am, is or are, just say not: I am not tired.';
 return m}
/* ---------- drawing ---------- */
function box(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);X().fillStyle=fill;X().fill();if(edge){X().strokeStyle=edge;X().lineWidth=lw||2;X().stroke()}}
function txt(t,x,y,px,cl,al,wt){const k=X();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=cl||tone('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function rows(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function header(){const px=A.narrow?16:18,s=A.step,fin=s<5&&complete(),t=s===5?"Challenge: not, don't and can't.":fin?DONE[s]:HEAD[s],L=rows(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},fin?tone('okbg'):tone('card'),fin?tone('ok'):tone('edge'),fin?3:1.5,12);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.note&&!fin&&s<5){rows(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?tone('warn'):tone('ok'),'left',700);y+=px+3});y+=2}return y}
/* a sentence on one or two lines; not, don't and can't glow in the not colour */
function saySentence(t,cy){const px=A.narrow?22:26,L=rows(t,A.W-30,px);L.forEach((r,j)=>{const yy=cy+(j-(L.length-1)/2)*(px+10),k=X();k.font=`800 ${px}${FONT}`;
 const ws=r.split(' '),sp=k.measureText(' ').width,tot=ws.reduce((a,w)=>a+k.measureText(w).width,0)+sp*(ws.length-1);let x=(A.W-tot)/2;
 ws.forEach(w=>{const wd=k.measureText(w).width,neg=/^(not|don't|can't)$/.test(bare(w));txt(w,x+wd/2,yy,px,neg?tone('neg'):null);
  if(neg){k.strokeStyle=tone('neg');k.lineWidth=4;k.beginPath();k.moveTo(x,yy+px*.6);k.lineTo(x+wd,yy+px*.6);k.stroke()}x+=wd+sp})})}
/* a picture centred in the band between y0 and y1 */
function stagePic(kind,v,y0,y1,max){const sz=Math.max(60,Math.min(max,(y1-y0)*.9,A.W*.5));art(X(),kind,v,A.W/2,y0+(y1-y0)/2+sz/2,sz,A.col.dark);return sz}
function tally(y){txt(`${S.n+1} of ${LISTS[A.step].length}`,A.W-12,y+8,14,tone('soft'),'right',700)}
function finale(y,list){const px=A.narrow?16:18;txt('All done ✓',A.W/2,y+18,19,tone('ok'));list.flatMap(t=>rows(t,A.W-28,px)).forEach((t,j)=>txt(t,A.W/2,y+52+j*(px+9),px))}
function pickScene(y){if(S.n>=PICK.length)return finale(y,PICK.map(z=>z[1]));const it=PICK[S.n],gap=12,cw=(A.W-24-gap)/2,ch=Math.min(A.H-y-110,A.narrow?220:250);
 for(let j=0;j<2;j++){const r={x:12+j*(cw+gap),y:y+18,w:cw,h:ch};box(r,tone('card'),tone('edge'),2.5,16);art(X(),it[0],it[3][j],r.x+cw/2,r.y+ch-14,Math.min(cw*.85,ch*.9),A.col.dark);
  txt(String(j+1),r.x+16,r.y+18,16,tone('soft'));zones.push({kind:'card',j,...r})}
 saySentence(it[1],y+18+ch+(A.H-(y+18+ch))/2);tally(y)}
/* scene 1: words with a gap box before, between and after them */
function slotScene(y){if(S.n>=SLOT.length)return finale(y,SLOT.map(z=>withNot(z[0],z[1])));const it=SLOT[S.n],px=A.narrow?22:26,k=X();k.font=`800 ${px}${FONT}`;
 const sw=A.narrow?30:38,sp=8,lh=px+34,th=A.narrow?56:62,ty=A.H-th-12,toks=[];it[0].forEach((w,i)=>{toks.push({i,w:sw});toks.push({t:w,w:k.measureText(w).width})});toks.push({i:it[0].length,w:sw});
 const lines=[[]];let x=12;toks.forEach(z=>{if(x+z.w>A.W-12&&lines[lines.length-1].length){lines.push([]);x=12}z.x=x;lines[lines.length-1].push(z);x+=z.w+sp});
 const sy=ty-20-lines.length*lh;stagePic(it[2],it[3],y+20,sy-6,230);
 lines.forEach((ln,li)=>{const end=ln[ln.length-1],shift=(A.W-(end.x+end.w)-12)/2,yy=sy+li*lh+lh/2;ln.forEach(z=>{const zx=z.x+shift;
  if(z.t)return txt(z.t,zx+z.w/2,yy,px);const r={x:zx,y:yy-px*.8,w:z.w,h:px*1.6};box(r,tone('slotbg'),tone('slot'),2.5,8);txt('·',zx+z.w/2,yy,px,tone('slot'));zones.push({kind:'slot',i:z.i,...r})})});
 const held=hold&&hold.x!=null,tw=A.narrow?96:110,r={x:held?hold.x-tw/2:(A.W-tw)/2,y:held?hold.y-th/2:ty,w:tw,h:th};box(r,tone('negbg'),tone('neg'),3,14);txt('not',r.x+tw/2,r.y+th/2,A.narrow?24:26,tone('neg'));zones.push({kind:'tile',t:'not',...r});tally(y)}
function nearestSlot(p){let best=null,d=60;zones.filter(z=>z.kind==='slot').forEach(z=>{const e=Math.hypot(p.x-(z.x+z.w/2),p.y-(z.y+z.h/2));if(e<d){d=e;best=z.i}});return best}
/* scenes 2 and 3: picture, sentence with a gap, word cards */
function gapScene(y){const L=LISTS[A.step];if(S.n>=L.length)return finale(y,L.map(z=>A.step===2?z[0].replace('_',z[1]):z[2].replace('_',z[3])));const g=gapItem(),px=A.narrow?22:26,k=X();
 const th=A.narrow?56:62,ty=A.H-th-12,sy=ty-22-(px+34);if(A.step===2){const sz=Math.max(60,Math.min(200,(sy-y-26)*.9)),base=y+20+(sy-y-26)/2+sz/2;art(X(),'kid','',A.W/2-sz*.45,base,sz*.95,A.col.dark);art(X(),g.pic[0],'',A.W/2+sz*.3,base,sz*.8,A.col.dark)}else stagePic(g.pic[0],g.pic[1],y+20,sy-6,240);
 k.font=`800 ${px}${FONT}`;const sp=k.measureText(' ').width,gw=A.narrow?84:100,parts=g.sent.split(' ').map(t=>({t,w:t==='_'?gw:k.measureText(t).width}));
 let x=(A.W-(parts.reduce((a,z)=>a+z.w,0)+sp*(parts.length-1)))/2;const yy=sy+(px+34)/2;S.gap=null;
 parts.forEach(z=>{if(z.t==='_'){const r={x,y:yy-px*.85,w:gw,h:px*1.7};box(r,tone('slotbg'),tone('slot'),3,10);txt('?',x+gw/2,yy,px,tone('slot'));S.gap=r}
  else{txt(z.t,x+z.w/2,yy,px);if(g.verb&&bare(z.t)===g.verb){k.strokeStyle=tone('verb');k.lineWidth=4;k.beginPath();k.moveTo(x,yy+px*.62);k.lineTo(x+z.w,yy+px*.62);k.stroke();txt('doing word',x+z.w/2,yy+px*.62+12,12,tone('verb'),'center',700)}}x+=z.w+sp});
 const n=g.cards.length,gp=10,cw=Math.min(118,(A.W-20-gp*(n-1))/n),x0=(A.W-(n*cw+(n-1)*gp))/2;let lift=null;
 g.cards.forEach((t,j)=>{const up=hold&&hold.x!=null&&hold.z.t===t,r={x:x0+j*(cw+gp),y:ty,w:cw,h:th};if(up){lift={t,r};return}box(r,tone('card'),tone('edge'),2.5,12);txt(t,r.x+cw/2,r.y+th/2,A.narrow?22:24);zones.push({kind:'tile',t,...r})});
 if(lift){const r={x:hold.x-cw/2,y:hold.y-th/2,w:cw,h:th};box(r,tone('card'),tone('slot'),3.5,12);txt(lift.t,r.x+cw/2,r.y+th/2,A.narrow?22:24);zones.push({kind:'tile',t:lift.t,...r})}tally(y)}
/* scene 4: Teddy and a speech bubble, three ways to say it */
function teddyScene(y){if(S.n>=TEDDY.length)return finale(y,TEDDY.map(z=>z[1][0][0]));const it=now(),s=A.narrow?120:150,cardH=A.narrow?52:56,gp=10,cy=A.H-3*(cardH+gp)-4;
 art(X(),'teddy','',s*.55,Math.min(cy-8,y+s+6),s,A.col.dark);const bx=s*1.1,bw=A.W-bx-12,bh=A.narrow?64:70,by=y+10;box({x:bx,y:by,w:bw,h:bh},tone('card'),tone('edge'),2,18);
 X().fillStyle=tone('edge');X().beginPath();X().moveTo(bx,by+bh*.55);X().lineTo(bx-14,by+bh*.75);X().lineTo(bx+2,by+bh*.75);X().fill();
 txt('Teddy says:',bx+12,by+16,13,tone('soft'),'left',700);txt(`"${it[0]}"`,bx+12,by+bh*.62,A.narrow?18:22,tone('ink'),'left');
 order().forEach(([t],j)=>{const r={x:12,y:cy+j*(cardH+gp),w:A.W-24,h:cardH};box(r,tone('card'),tone('edge'),2.5,12);txt(t,A.W/2,r.y+cardH/2,A.narrow?19:22);zones.push({kind:'fix',j,...r})});tally(y)}
function chalScene(y){const Q=QS[qi%QS.length]||QS[0];stagePic(Q.p[0],Q.p[1],y+10,A.H-70,260);if(Q.q.includes('_'))saySentence(Q.q.replace('_','___'),A.H-36)}
function draw(){zones=[];S.gap=null;X().fillStyle=tone('bg');X().fillRect(0,0,A.W,A.H);const y=header(),s=A.step;
 if(s===5)chalScene(y);else if(s===0)pickScene(y);else if(s===1)slotScene(y);else if(s===4)teddyScene(y);else gapScene(y);A.fx.draw(X())}
/* ---------- pointer: tap a picture, a gap or a card; drag a word card ---------- */
function down(p){if(A.step>4)return false;const z=zones.slice().reverse().find(q=>inside(p,q.kind==='slot'?grow(q,8):q));if(!z)return false;hold={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!hold||hold.z.kind!=='tile')return;if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<10)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;const z=h.z;
 if(z.kind==='card')return choosePic(z.j);if(z.kind==='slot')return placeNot(z.i);if(z.kind==='fix')return chooseFix(z.j);
 if(A.step===1){if(h.x==null)return tell('Drag not into one of the gaps, or tap the gap where it goes.',true);const i=nearestSlot(p);A.redraw();return i==null?tell('Drop not in one of the gaps between the words.',true):placeNot(i)}
 if(h.x==null)return fill(z.t);if(S.gap&&inside(p,grow(S.gap,20)))return fill(z.t);A.redraw();tell('Drop the word in the gap.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f},it=now();
 if(it&&s===0)[0,1].forEach(j=>add(`Picture ${j+1}: ${it[4][j]}`,()=>choosePic(j)));
 if(it&&s===1)it[0].concat('').forEach((w,i)=>add(i===0?'Put not at the start':`Put not after ${it[0][i-1]}`,()=>placeNot(i)));
 if(it&&(s===2||s===3))gapItem().cards.forEach(w=>add(`Put ${w} in the gap`,()=>fill(w)));
 if(it&&s===4)order().forEach(([t],j)=>add(`Teddy should say: ${t}`,()=>chooseFix(j)));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q.replace('_','___')}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});
 c.say('Challenge: '+Q.q.replace('_','blank'));A.cv.setAttribute('aria-label','Challenge picture for: '+Q.q.replace('_','blank'));A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.q.includes('_')?Q.q.replace('_',Q.a):Q.a}`:slipOf(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){epoch++;hold=null;for(const k in S)delete S[k];Object.assign(S,{n:0,note:null,bad:false,gap:null,test:()=>{}})}
function open(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const e=epoch,n=LISTS[i].length;
 for(let k=0;k<n;k++)setTimeout(()=>{if(e!==epoch)return;const it=now();if(!it)return;
  if(i===0)choosePic(it[2]);else if(i===1)placeNot(it[1]);else if(i===4)chooseFix(order().findIndex(o=>o[1]==='ok'));else fill(gapItem().right)},(k+1)*400)}
const STEPS=[
{h:'Not turns it round',p:'Add not, and a sentence means the opposite. Listen for it.',
 predict:{q:'"The dog is not in the box." Where is the dog?',opts:['In the box: I heard "in the box"','Out of the box'],ans:1},
 task:'Match all 4 sentences',show:()=>demo(0),go:()=>open(0)},
{h:'Where does not go?',p:'Not goes inside the sentence, straight after is, are or am.',
 predict:{q:'Which one sounds right?',opts:['Not the cat is on the bed','The cat is not on the bed'],ans:1},
 task:'Put not in 4 sentences',show:()=>demo(1),go:()=>open(1)},
{h:'Don\'t before a doing word',p:'Before a doing word like like, run or want, say don\'t. No stands on its own.',
 task:'Fill all 4 gaps',show:()=>demo(2),go:()=>open(2)},
{h:'Can or can\'t?',p:'Can\'t means not able. Look at the picture to see who is able.',
 predict:{q:"The jar is up high and Ted's arm is too short. What does Ted say?",opts:['I can reach it','I can\'t reach it'],ans:1},
 task:'Fill all 4 gaps',show:()=>demo(3),go:()=>open(3)},
{h:'Fix Teddy',p:'Little children say "No I want it". Big children put the not word inside.',
 predict:{q:'Teddy says "I no like peas." What does Teddy mean?',opts:['He likes peas','He does not like peas'],ans:1},
 task:'Fix all 4 of Teddy\'s sentences',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Not, don\'t and can\'t buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
