/* Flagship – And, but or or? Picking the joining word (English, ages 6-7).
   Two picture cards hold the two parts of a sentence, with a gap between them. Five scenes: join parts that go
   together with and; tell and from but (a surprise or the opposite); add or for a choice; join the same two parts
   with and or with or to match a picture that says "both" or "only one"; and fix a robot that puts and in every gap.
   Word tiles can be dragged into the gap or tapped, every action has a button twin, and every result is read out.
   Data, pictures and sources: butor_art.js. */
(()=>{const KIT=ABOKIT;
VIS.reg('flagbutor',c=>{c.fig.classList.add('young');
let A,keys,chal,qi=-1,epoch=0,held=null,hot=[];const R={};
const tone=n=>KIT.TONE[n][A.col.dark?1:0],ctx=()=>A.ctx,within=(p,b)=>p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const SCENES=[KIT.AND,KIT.BUT,KIT.OR,KIT.SAME,KIT.ROBOT],round=()=>{const L=SCENES[A.step];return L?L[R.n]:null};
const over=()=>A.step<5&&R.n>=SCENES[A.step].length;
const whole=(it,w)=>`${it.a[1]} ${w} ${it.b[1]}`;
/* tell the child what happened: on the canvas, in the live region and in the canvas label */
function tell(t,bad){R.note=t;R.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();R.check()}
/* a word was put in the gap */
function join(w){const it=round();if(!it)return;
 if(w!==it.w)return tell(KIT.SLIP[w+'>'+it.w],true);
 R.n++;const why=A.step===3?KIT.WHY3[w]:A.step===4&&w==='and'?'The robot was right this time: the parts go together.':KIT.WHY[w];
 tell(`${whole(it,w)} ${why}`)}
/* ---------- drawing ---------- */
function box(b,fill,edge,lw,r){A.paint.rrect(b.x,b.y,b.w,b.h,r||14);ctx().fillStyle=fill;ctx().fill();if(edge){ctx().strokeStyle=edge;ctx().lineWidth=lw||2;ctx().stroke()}}
function text(t,x,y,px,colr,align,weight){const k=ctx();k.font=`${weight||800} ${px}${KIT.FONT}`;k.fillStyle=colr||tone('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px){const k=ctx(),out=[];k.font=`800 ${px}${KIT.FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function header(){const px=A.narrow?16:18,s=Math.min(A.step,4),fin=over(),t=A.step===5?'Challenge: and, but or or?':fin?KIT.DONE[s]:KIT.HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},fin?tone('goodbg'):tone('card'),fin?tone('good'):tone('rim'),fin?3:1.5,12);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(R.note&&!fin&&A.step<5){for(const r of lines(R.note,A.W-24,px-2).slice(0,3)){text(r,12,y+px/2,px-2,R.bad?tone('bad'):tone('good'),'left',700);y+=px+3}y+=2}return y}
/* one part of the sentence: a picture on the left and the words beside it */
function part(p,y,h){const px=A.narrow?19:22,b={x:12,y,w:A.W-24,h};box(b,tone('card'),tone('rim'),2,14);const s=Math.min(h-14,56);KIT.pic(ctx(),p[0],b.x+12+s/2,y+h/2,s,A.col.dark);
 const L=lines(p[1],b.w-s-34,px);L.forEach((r,j)=>text(r,b.x+s+24,y+h/2+(j-(L.length-1)/2)*(px+5),px,null,'left'))}
/* the gap between the parts; it shows the word in it, or the robot's and */
function slot(y,word){const w=Math.min(150,A.W*.36),h=A.narrow?48:52,b={x:(A.W-w)/2,y,w,h};box(b,tone('slotbg'),tone('slot'),3,24);
 text(word||'?',A.W/2,y+h/2,A.narrow?22:24,word?tone(word):tone('slot'));R.gap=b;return y+h}
function tiles(ws,y){const gap=12,n=ws.length,w=Math.min(118,(A.W-24-gap*(n-1))/n),h=A.narrow?58:62,x0=(A.W-(n*w+(n-1)*gap))/2;
 ws.forEach((t,j)=>{const lift=held&&held.t===t&&held.x!=null,b={x:lift?held.x-w/2:x0+j*(w+gap),y:lift?held.y-h/2:y,w,h};box(b,tone('tilebg'),tone(t),lift?4:3,16);text(t,b.x+w/2,b.y+h/2,A.narrow?24:26,tone(t));hot.push({t,...b})})}
/* scene 3: what the picture says, both or only one */
function meaning(it,y){const h=A.narrow?62:68,b={x:12,y,w:A.W-24,h},both=it.pic==='both',s=h-22,mid=A.W/2;box(b,tone('card'),tone(both?'and':'or'),3,14);
 KIT.pic(ctx(),it.a[0],mid-s*1.3,y+h/2,s,A.col.dark);KIT.pic(ctx(),it.b[0],mid+s*1.3,y+h/2,s,A.col.dark);
 text(both?'+':'1?',mid,y+h/2,24,tone(both?'and':'or'));text(both?'Both!':'Only one!',b.x+12,y+16,15,tone(both?'and':'or'),'left');return y+h+8}
function robot(x,y,s){const k=ctx();k.fillStyle='#64748b';k.fillRect(x-1.5,y-s*.62,3,s*.18);k.beginPath();k.arc(x,y-s*.66,s*.07,0,7);k.fillStyle='#ef4444';k.fill();
 A.paint.rrect(x-s*.38,y-s*.46,s*.76,s*.6,s*.12);k.fillStyle='#94a3b8';k.fill();k.fillStyle='#0f172a';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.16,y-s*.2,s*.07,0,7);k.fill()});k.fillRect(x-s*.15,y-s*.02,s*.3,s*.05)}
function finale(y){const L=SCENES[A.step],px=A.narrow?15:17;text('All done ✓',A.W/2,y+18,19,tone('good'));let yy=y+50;
 for(const it of L)for(const r of lines(whole(it,it.w),A.W-28,px)){text(r,A.W/2,yy,px);yy+=px+9}}
function scene(y){if(over())return finale(y);const it=round(),th=A.narrow?58:62,ty=A.H-th-12,n=SCENES[A.step].length;let top=y+2;
 text(`${R.n+1} of ${n}`,A.W-14,A.H-th-26,14,tone('soft'),'right',700);
 if(A.step===3)top=meaning(it,top);
 if(A.step===4){const s=A.narrow?48:56;robot(36,top+s*.75,s);text('Robot says:',70,top+s*.45,15,tone('soft'),'left',700);top+=s*.95}
 const gh=A.narrow?48:52,room=ty-34-top-gh-16,ph=Math.max(58,Math.min(84,room/2));
 part(it.a,top,ph);const sy=slot(top+ph+8,A.step===4?'and':null);part(it.b,sy+8,ph);
 const ws=KIT.TILES[A.step];tiles(ws.filter(t=>!(held&&held.x!=null&&held.t===t)),ty);if(held&&held.x!=null)tiles([held.t],ty)}
function chalArt(y){const Q=KIT.QS[qi%KIT.QS.length]||KIT.QS[0],px=A.narrow?20:24,shown=R.solved||Q.q.replace('_','___'),L=lines(shown,A.W-48,px),h=L.length*(px+10)+28,b={x:12,y:y+10,w:A.W-24,h};
 box(b,R.solved?tone('goodbg'):tone('card'),R.solved?tone('good'):tone('rim'),2,14);L.forEach((r,j)=>text(r,A.W/2,b.y+24+j*(px+10),px));
 /* the three questions to ask, as a key under the sentence */
 const kh=A.narrow?50:56,room=A.H-(b.y+h+14);let ky=b.y+h+14;const gap=Math.min(10,(room-3*kh)/3);
 [['and','They go together'],['but','A surprise or the opposite'],['or','A choice: only one']].forEach(([w,t])=>{box({x:12,y:ky,w:A.W-24,h:kh},tone('card'),tone(w),3,12);
  text(w,30,ky+kh/2,A.narrow?22:24,tone(w),'left');text(t,A.narrow?80:100,ky+kh/2,A.W<340?14:A.narrow?16:18,tone('ink'),'left',700);ky+=kh+gap})}
function draw(){hot=[];R.gap=null;ctx().fillStyle=tone('bg');ctx().fillRect(0,0,A.W,A.H);const y=header();A.step===5?chalArt(y):scene(y);A.fx.draw(ctx())}
/* ---------- pointer: drag a word tile into the gap, or just tap it ---------- */
function down(p){if(A.step>4||over())return false;const z=hot.slice().reverse().find(q=>within(p,q));if(!z)return false;held={t:z.t,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!held)return;if(held.x==null&&Math.hypot(p.x-held.x0,p.y-held.y0)<10)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){const g=held;held=null;if(!g)return;if(g.x==null)return join(g.t);
 const G=R.gap;if(G&&within(p,{x:G.x-24,y:G.y-24,w:G.w+48,h:G.h+48}))return join(g.t);A.redraw();tell('Drop the word in the gap between the two cards.',true)}
/* ---------- a button for everything the canvas does ---------- */
function buttons(){if(!keys)return;keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(round())KIT.TILES[s].forEach(w=>add(`Put ${w} in the gap`,()=>join(w)));add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slipFor(tag){let m='Ask: do the parts go together, is the second a surprise, or is it a choice?';
 if(tag==='andclash')m='The second part goes against the first. And just adds, so say but.';
 if(tag==='orclash')m='Or is for a choice, but nobody is choosing here. The second part is a surprise, so but.';
 if(tag==='andone')m='And would mean both. You can only have one, so or.';
 if(tag==='butchoice')m='But is for a surprise. Here you pick one thing, so or.';
 if(tag==='butsame')m='But is for a surprise or the opposite. These two parts go together, so and.';
 if(tag==='orboth')m='Or means only one of them. Here it is both, so and. With or, you get one, not both.';
 if(tag==='neither')m='Or still lets you have one of them: cake, or ice cream.';
 if(tag==='because')m='Because tells why. Playing outside did not make it cold: it is a surprise, so but.';
 return m}
function ask(){qi++;R.solved=null;const Q=KIT.QS[qi%KIT.QS.length],turn=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(turn),...all.slice(0,turn)];
 chal.innerHTML=`<p><b>${Q.q.replace('_','___')}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});
 const said='Challenge: '+Q.q.replace('_','blank');c.say(said);A.cv.setAttribute('aria-label',said);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.q.includes('_')?Q.q.replace('_',Q.a):Q.a}`:slipFor(tag);if(ok)R.solved=Q.q.includes('_')?Q.q.replace('_',Q.a):Q.a;ok?A.win():A.sound.miss();A.redraw();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in R)delete R[k];Object.assign(R,{n:0,note:null,bad:false,gap:null,check:()=>{}})}
function begin(i){reset();c.say(KIT.SAY[i]);A.cv.setAttribute('aria-label',KIT.SAY[i]);
 R.check=()=>{if(A.step===i&&!A.isDone&&over()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(KIT.DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: put the right word in each gap, one at a time */
function showMe(i){STEPS[i].go();const e=epoch;SCENES[i].forEach((_,k)=>setTimeout(()=>{if(e!==epoch)return;const it=round();if(it)join(it.w)},(k+1)*400))}
const STEPS=[
{h:'And adds',p:'And joins two parts that go together. The second part adds one more thing.',
 task:'Fill all 4 gaps',show:()=>showMe(0),go:()=>begin(0)},
{h:'But: a surprise',p:'But joins a part that is a surprise, or the opposite of what you would think.',
 predict:{q:'I wanted to play outside ___ it was raining. Which word fits?',opts:['and, because and joins any two parts','but, because the rain spoils the plan'],ans:1},
 task:'Fill all 4 gaps',show:()=>showMe(1),go:()=>begin(1)},
{h:'Or: pick one',p:'Or gives a choice. Only one of the two will happen.',
 predict:{q:'Mum asks: "Do you want milk or juice?" Can you have both?',opts:['Yes, milk and juice','No, just one of them'],ans:1},
 task:'Fill all 4 gaps',show:()=>showMe(2),go:()=>begin(2)},
{h:'Both, or only one?',p:'The two parts stay the same. Change the joining word and the meaning changes.',
 predict:{q:'Swap and for or. Does the sentence mean the same?',opts:['Yes, they mean the same','No: and is both, or is only one'],ans:1},
 task:'Match all 4 pictures',show:()=>showMe(3),go:()=>begin(3)},
{h:'Fix the robot',p:'The robot says and every time. Sometimes it is right. Sometimes but or or fits better.',
 predict:{q:'The robot says: "I like apples and I do not like pears." Is and the best word?',opts:['Yes, and joins them','No: but, because the second part is the opposite'],ans:1},
 task:'Check all 4 sentences',show:()=>showMe(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.46,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;keys.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Joining word buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
