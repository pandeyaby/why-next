/* Flagship – Wearing a helmet that fits (Personal & Social, Responsible Decision-Making, ages 6-7; NHTSA helmet fit
   steps, CPSC helmet guidance). Five hands-on scenes on one child's head: slide the helmet to two finger-widths above
   the eyebrows (pushed back leaves the forehead bare, too low covers the eyes), move the strap clip to make a V just
   under the ear, tighten the chin strap to one or two fingers and say "Aaah" to feel the helmet pull down, cut open a
   crashed helmet to see the squashed foam, and sort rides from climbing. Not flagbuckle (car seats) or flagsafe
   (general rules). Data and drawing: helmet_art.js. */
(()=>{const {ACTS,CRASH,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,clipAt,chin,head,helmet,fingers,straps,crashed,GOODCLIP}=HKIT;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m='Check the helmet again: low and level, a V under each ear, a snug strap.';
 if(tag==='back')m='A helmet pushed back leaves your forehead bare. Pull it down to two fingers above your eyebrows.';
 if(tag==='low')m='Down over your eyes, you cannot see where you are going. Two fingers above your eyebrows.';
 if(tag==='loose')m='Too loose: a fall can knock the helmet off. Make it tighter until only one or two fingers fit.';
 if(tag==='tight')m='Too tight pinches your neck. Leave room for one or two fingers.';
 if(tag==='crack')m='The foam inside squashes once in a crash, even with no crack. It cannot protect you again. Get a new one.';
 if(tag==='short')m='Falls happen on short rides too. Helmet on and clicked, every ride.';
 if(tag==='climb')m='A strap can catch on a climbing frame or a branch. Take the helmet off before you climb.';
 if(tag==='ear')m='Straps on your ear rub and slip. The V goes just under your ear.';
 if(tag==='vlow')m='A V down by your neck lets the helmet wobble. Slide the clip up to just under your ear.';
 return m}
VIS.reg('flaghelmet',c=>{c.fig.classList.add('young');
let A,bar,chal,qi=-1,gen=0,hold=null,L={};const S={};
const SCENE=['sit','vee','chin','crash','sort','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* speak a reply: status line, canvas label, buttons and goal check all follow it */
function answer(text,wrong){S.say=text;S.wrong=!!wrong;c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.goal()}
/* ---- 1: where the helmet sits (pos = finger-widths between eyebrows and rim) ---- */
function sitWord(p){return p<1?'Too low: it sits on your eyebrows and tips over your eyes.':p>2?`Pushed back: ${p} fingers up, and your forehead is bare.`:`${p} finger${p>1?'s':''} above your eyebrows: low and level.`}
function setPos(p){if(S.busy)return;S.pos=clamp(Math.round(p),0,4);A.sound.tick();const good=S.pos>=1&&S.pos<=2;S.sat=good;answer(sitWord(S.pos),!good)}
/* ---- 2: the V of the side straps ---- */
function veeWord(v){return v===GOODCLIP?'The straps make a V just under the ear.':v===3?'The clip is on the ear. The straps will rub and slip.':'The V is too low, down by the neck. The helmet can wobble.'}
function setClip(v){S.clip=clamp(Math.round(v),0,3);A.sound.tick();S.veeOk=S.clip===GOODCLIP;answer(veeWord(S.clip),!S.veeOk)}
/* ---- 3: chin strap gap (fingers of room) and the open-wide test ---- */
function strap(d){if(S.busy||S.pulled)return;S.gap=clamp(S.gap+d,0,4);A.sound.tick();S.tried=0;
 answer(S.gap===0?'Very tight. No fingers fit. That pinches.':`${S.gap} finger${S.gap>1?'s':''} of room under the chin.`,S.gap===0||S.gap>2)}
function aah(){if(S.busy||S.pulled)return;S.busy=1;S.mouth=1;const e=gen;A.sound.whoosh();
 if(S.gap===0){S.busy=0;S.mouth=0;return answer('Ouch! Too tight to open wide. Let it out to one or two fingers.',true)}
 if(S.gap>2){A.tween(S,{tug:0},500,'io',()=>{if(e!==gen)return;S.busy=0;S.mouth=0;A.sound.miss();answer('Nothing pulled. The strap is too loose, so a fall could knock the helmet off. Make it tighter.',true)});return}
 A.tween(S,{tug:.07},350,'out',()=>{if(e!==gen)return;A.tween(S,{tug:0},350,'io',()=>{if(e!==gen)return;S.busy=0;S.mouth=0;S.pulled=1;A.sound.pop();answer(DONE[2],false)})})}
/* ---- 4: the crashed helmet ---- */
function look(){if(S.opened)return;S.opened=1;A.sound.pop();answer('Inside, the foam is squashed flat where it hit. Foam squashes once to save your head.',false)}
function decide(k){if(S.replaced)return;const C=CRASH.find(x=>x.k===k);S.choice=k;if(!C.ok){A.sound.miss();return answer(C.why,true)}S.replaced=1;A.sound.pop();answer(C.why,false)}
/* ---- 5: helmet on or off ---- */
function drop(i,on){const o=S.sorted;if(o[i]!=null)return;S.held=null;const K=ACTS[i];
 if(!!K.on!==on){S.miss=i;A.sound.miss();return answer(K.on?`"${K.t}" is a ride: helmet on. ${K.why||''}`:`"${K.t}": helmet off. ${K.why}`,true)}
 o[i]=on;S.miss=-1;A.sound.pop();const n=Object.keys(o).length;answer(`${K.t}: helmet ${on?'on':'off'}.${n<8?` ${8-n} left.`:''}`,false)}
/* ---- drawing ---- */
function header(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.say&&!good){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.say,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.wrong?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function geo(y0,room){const R=Math.min(A.W*.25,(A.H-y0-room)/3.0,130);return{x:A.W*.42,y:y0+R*1.55,R}}
function tag(text,x,y,col){const g=A.ctx;g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,x,y)}
function drawSit(y0){const g=A.ctx,dk=A.col.dark,H=geo(y0,10),p=hold&&hold.sit?hold.v:S.pos;L.head=H;head(g,H,dk,0);const n=Math.round(p);fingers(g,H,clamp(n,0,4),dk);helmet(g,H,p,dk,0);
 const good=n>=1&&n<=2,R=H.R;tag(n<1?'Over the eyes':n>2?'Forehead bare':'Just right',H.x+R*1.15,H.y-R*1.05,good?(dk?'#86efac':OK):(dk?'#fca5a5':NO));
 tag(`${n} finger${n===1?'':'s'}`,H.x+R*1.15,H.y-R*.7,dk?LIGHT:INK);L.grab={x:H.x-R*1.3,y:H.y-R*1.35,w:R*2.6,h:R*1.2}}
function drawVee(y0){const g=A.ctx,dk=A.col.dark,H=geo(y0,10),v=hold&&hold.vee?hold.v:S.clip;L.head=H;head(g,H,dk,0);helmet(g,H,2,dk,0);const c=straps(g,H,2,v,null,dk),R=H.R;
 L.clip={x:c.x-R*.35,y:c.y-R*.3,w:R*.7,h:R*.6};const r=Math.round(v);tag(r===GOODCLIP?'\u2713 V under the ear':r===3?'On the ear':'Too low',12,H.y+R*1.4,r===GOODCLIP?(dk?'#86efac':OK):(dk?'#fca5a5':NO))}
function drawChin(y0){const g=A.ctx,dk=A.col.dark,H=geo(y0,10),R=H.R,gp=hold&&hold.chin?hold.v:S.gap;L.head=H;head(g,H,dk,S.mouth);helmet(g,H,2,dk,S.tug);straps(g,H,2,GOODCLIP,Math.round(gp),dk);
 const ch=chin(H);L.strap={x:ch.x-R*.6,y:ch.y-R*.1,w:R*1.0,h:R*.7};L.face={x:H.x+R*.3,y:H.y+R*.3,w:R*.75,h:R*.6};const n=Math.round(gp),good=n>=1&&n<=2;
 tag(n===0?'Too tight':n>2?'Too loose':'Snug',ch.x+R*.6,ch.y+R*.2,good?(dk?'#86efac':OK):(dk?'#fca5a5':NO));if(S.pulled)tag('\u2713 Pulled down',H.x+R*1.15,H.y-R*1.05,dk?'#86efac':OK)}
function drawCrash(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,th=Math.min(76,(bot-y0)*.24),gy=bot-th-16,s=Math.min(A.W*.4,(gy-y0)*.85);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(14,gy);g.lineTo(A.W-14,gy);g.stroke();crashed(g,A.W/2,gy-4,s,S.opened,dk);L.crash={x:A.W/2-s,y:gy-4-s,w:2*s,h:s};
 if(S.opened){const g2=A.ctx;tag('Squashed foam',Math.min(A.W-118,A.W/2+s*.55),gy-s*1.08,dk?'#fca5a5':NO);tag('Thick foam',A.W/2-s*.98,gy-s*.98,dk?LIGHT:INK)}else tag('Tap to look inside',A.W/2-s*.7,gy-s-14,dk?'#93c5fd':SEL);
 L.tiles=[];if(!S.replaced){const tw=(A.W-32)/3;CRASH.forEach((K,i)=>{const r={k:K.k,x:8+i*(tw+8),y:bot-th,w:tw,h:th};L.tiles.push(r);box(r,K.t,S.choice===K.k?'no':'')})}}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,bh=Math.max(64,(A.H-y0)*.18),bw=(A.W-24)/2,o=S.sorted;L.bins=[];
 [['Helmet on',true],['Helmet off',false]].forEach(([t,on],i)=>{const r={on,x:8+i*(bw+8),y:y0+4,w:bw,h:bh},over=hold&&hold.card!=null&&hit(hold,r);L.bins.push(r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:on?OK:EDGE;g.lineWidth=over?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+r.w/2,r.y+8);
  const n=Object.keys(o).filter(j=>o[j]===on).length;if(n){g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;g.fillText(`\u2713 ${n}`,r.x+r.w/2,r.y+34)}});
 const cw=(A.W-24)/2,ch=Math.min(52,(A.H-y0-bh-24)/4-8);let k=0;L.cards=[];
 ACTS.forEach((K,i)=>{if(o[i]!=null)return;const r={i,x:8+(k%2)*(cw+8),y:y0+bh+14+Math.floor(k/2)*(ch+8),w:cw,h:ch};k++;L.cards.push(r);if(hold&&hold.card===i)return;box(r,K.t,S.miss===i?'no':S.held===i?'sel':'')});
 if(hold&&hold.card!=null)box({x:hold.x-cw/2,y:hold.y-ch/2,w:cw,h:ch},ACTS[hold.card].t,'sel')}
function box(r,t,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`800 ${A.narrow?13:15}${F}`,rows=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';rows.forEach((x,j)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(j-(rows.length-1)/2)*16))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=SCENE[A.step];
 if(m==='quiz'){header('Challenge: does your helmet fit?',1);return}const n=Object.keys(S.sorted).length;
 const top={sit:[S.sat?DONE[0]:'Slide the helmet to two fingers above the eyebrows.',S.sat],vee:[S.veeOk?DONE[1]:'Move the clip to make a V just under the ear.',S.veeOk],
  chin:[S.pulled?DONE[2]:'Make the strap snug, then say "Aaah".',S.pulled],crash:[S.replaced?DONE[3]:'Look inside, then choose what to do.',S.replaced],sort:[n===8?DONE[4]:`Helmet on or off? (${n} of 8)`,n===8]}[m];
 const y=header(top[0],top[1]);({sit:drawSit,vee:drawVee,chin:drawChin,crash:drawCrash,sort:drawSort})[m](y);A.fx.draw(g)}
/* ---- pointer: drag the helmet, the clip, the chin strap or a card; tap the face, the helmet or a tile ---- */
function down(p){const m=SCENE[A.step],H=L.head;
 if(m==='sit'&&!S.busy&&hit(p,L.grab)){hold={sit:1,v:S.pos,y0:p.y,p0:S.pos};return true}
 if(m==='vee'&&hit(p,L.clip)){hold={vee:1,v:S.clip};return true}
 if(m==='chin'&&!S.pulled){if(hit(p,L.face)){aah();return false}if(hit(p,L.strap)){hold={chin:1,v:S.gap,y0:p.y,g0:S.gap};return true}return false}
 if(m==='crash'){const t=(L.tiles||[]).find(r=>hit(p,r));if(t){decide(t.k);return false}if(hit(p,L.crash))look();return false}
 if(m==='sort'){const r=(L.cards||[]).find(q=>hit(p,q));if(r){hold={card:r.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=(L.bins||[]).find(q=>hit(p,q));if(b&&S.held!=null)drop(S.held,b.on)}
 return false}
function move(p){if(!hold)return;const H=L.head;
 if(hold.sit)hold.v=clamp(hold.p0+(hold.y0-p.y)/(H.R*.22),0,4);
 else if(hold.vee){const ys=[.98,.72,.46,.12].map(k=>H.y+H.R*k);let best=0;ys.forEach((y,i)=>{if(Math.abs(p.y-y)<Math.abs(p.y-ys[best]))best=i});hold.v=best}
 else if(hold.chin)hold.v=clamp(hold.g0+(p.y-hold.y0)/(H.R*.1),0,4);
 else{hold.x=p.x;hold.y=p.y}A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;if(h.sit)return setPos(h.v);if(h.vee)return setClip(h.v);if(h.chin)return strap(Math.round(h.v)-S.gap);
 const b=L.bins.find(q=>hit(p,q));if(b)return drop(h.card,b.on);if(Math.hypot(p.x-h.x0,p.y-h.y0)<10){S.held=h.card;return answer(`Picked "${ACTS[h.card].t}". Now tap a box.`,false)}A.redraw()}
/* ---- buttons for every drag and tap ---- */
function buttons(){if(!bar)return;bar.innerHTML='';const m=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='sit'){b('Pull the helmet down',()=>setPos(S.pos-1));b('Push the helmet back',()=>setPos(S.pos+1))}
 if(m==='vee'){b('Move the clip up',()=>setClip(S.clip+1));b('Move the clip down',()=>setClip(S.clip-1))}
 if(m==='chin'&&!S.pulled){b('Make the strap tighter',()=>strap(-1));b('Make the strap looser',()=>strap(1));b('Open wide: say "Aaah"',aah)}
 if(m==='crash'&&!S.replaced){if(!S.opened)b('Look inside the foam',look);CRASH.forEach(K=>b(K.t,()=>decide(K.k)))}
 if(m==='sort'){const i=ACTS.findIndex((_,j)=>S.sorted[j]==null);if(i>=0){b(`${ACTS[i].t}: helmet on`,()=>drop(i,true));b(`${ACTS[i].t}: helmet off`,()=>drop(i,false))}}}
/* ---- challenge: every wrong option is tagged with the slip it shows ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,order=opts.slice(k).concat(opts.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Yes: ${a}.`:slipOf(t);
 fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---- steps ---- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{pos:4,sat:false,clip:0,veeOk:false,gap:4,tug:0,mouth:0,pulled:0,tried:0,opened:0,choice:null,replaced:0,sorted:{},held:null,miss:-1,busy:0,say:null,wrong:false,goal:()=>{}})}
function begin(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.goal=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const STEPS=[
{h:'Where does it sit?',p:TXT[0],predict:{q:'Where should the front of a helmet sit?',opts:['Pushed back, so your face is free','Low, two fingers above your eyebrows'],ans:1},task:'Slide the helmet to the right spot',show:()=>play(0,[()=>setPos(3),()=>setPos(2)],800),go:()=>begin(0,()=>S.sat)},
{h:'Make a V',p:TXT[1],task:'Make a V just under the ear',show:()=>play(1,[()=>setClip(1),()=>setClip(2)],800),go:()=>begin(1,()=>S.veeOk)},
{h:'Snug chin strap',p:TXT[2],predict:{q:'How many fingers should fit under the chin strap?',opts:['A whole hand','One or two fingers','None, as tight as it goes'],ans:1},task:'Make it snug, then say "Aaah"',show:()=>play(2,[aah,()=>strap(-1),()=>strap(-1),aah],1000),go:()=>begin(2,()=>S.pulled)},
{h:'After a crash',p:TXT[3],predict:{q:'This helmet hit the road hard. There is no crack. Is it still OK?',opts:['Yes, no crack means it is fine','No, it needs to be replaced'],ans:1},task:'Look inside, then choose',show:()=>play(3,[look,()=>decide('keep'),()=>decide('new')],900),go:()=>begin(3,()=>S.replaced)},
{h:'Helmet on or off?',p:TXT[4],predict:{q:'A ride just round the block. Do you need a helmet?',opts:['No, it is only a short ride','Yes, on every ride'],ans:1},task:'Sort all 8 cards',show:()=>play(4,ACTS.map((K,i)=>()=>drop(i,!!K.on)),500),go:()=>begin(4,()=>Object.keys(S.sorted).length===8)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Helmet lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
