/* Flagship – Using a tool to reach it: long enough, stiff, with a hook (Learning to Learn, ages 3-4).
   Scenes: a car behind a gate (a big fat short stick against a long thin one); a ball behind the gate (a straight
   stick slides over it, a hook pulls it back); a teddy (a ribbon and a hooked rope flop, a stiff hook stick works);
   a ball under a bed with new-looking tools (the toy rake); judge Pip the puppet's tool. Drag a tool from the tray
   to the toy, or tap it; every tool has a button twin and every result is read out. Data: reach_art.js. */
(()=>{const {TONE,FONT,TOOL,SCENE,PIP,VERDICT,HEAD,DONE,SAY,QS}=REACHKIT;
VIS.reg('flagreach',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,epoch=0,hits=[];const S={};
const tone=k=>TONE[k][A.col.dark?1:0],g=()=>A.ctx;
const inBox=(p,b)=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
/* sizes that every scene shares, worked out from the canvas size */
function layout(top){const W=A.W,trayH=A.step===4?96:112,y1=A.H-trayH-10,gy=y1-10,r=Math.max(14,Math.min(22,W*.036));
 return{W,top,y1,gy,r,hx:W*.17,hy:gy-2*r-12,gx:W*.36,trayY:A.H-trayH-2,trayH}}
/* what happens when this tool is tried on this toy */
function outcome(key,at){const t=TOOL[key];if(t.flop)return'floppy';if(t.len<at+.05-.17)return'short';if(t.end==='straight')return'nohook';return'ok'}
const MSG={floppy:t=>`The ${t} flops down. It is too floppy to push out to the toy.`,short:t=>`Too short! The ${t} stops before the toy.`,
 nohook:t=>`The ${t} slides over the toy. It has no hook, so nothing catches it.`};
function say(t,bad){S.line=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);ctl&&buttons();A.redraw();S.check()}
/* try a tool: it reaches out, then pulls back; the toy comes too only if the tool is long, stiff and can catch it */
function tryTool(key){const sc=SCENE[A.step];if(A.step>3||S.busy||S.got||!sc)return;const run=epoch,res=outcome(key,sc.at);
 Object.assign(S,{used:key,ext:0,pull:0,busy:true});A.sound.tick();
 A.tween(S,{ext:1},600,'out',()=>{if(run!==epoch)return;if(res!=='ok'){S.busy=false;S.tries++;return say(MSG[res](TOOL[key].name),true)}
  A.tween(S,{pull:1},700,'io',()=>{if(run!==epoch)return;S.busy=false;S.got=true;say(`Got it! The ${TOOL[key].name} is long and stiff, and it caught the ${sc.toy}.`)})})}
function verdict(k){const P=PIP[S.pi];if(A.step!==4||!P)return;if(k===P.a){S.pi++;return say('Yes! '+P.why+(S.pi<PIP.length?` ${PIP.length-S.pi} more.`:''))}say(pipHint(P,k),true)}
/* names the feature the child missed in Pip's tool */
function pipHint(P,k){const t=TOOL[P.tool];let m='Check three things: long enough, stiff, something to catch it.';
 if(k===0)m=t.flop?'Look: it flops down. A floppy tool cannot push out.':t.len<.5?'Look how far it reaches. It stops before the toy.':'Look at the end. Is there a hook to catch the toy?';
 if(k===1)m='It is long enough. Look at the end, or see if it flops.';if(k===2)m=t.end==='straight'?'':'It has something to catch the toy. Look at how long it is, or if it flops.';
 if(k===3)m='It is stiff, not floppy. Look at how long it is and at its end.';return m||'Look again at all three checks.'}
/* ---------- drawing ---------- */
function fillBox(b,fill,line,lw,rad){A.paint.rrect(b.x,b.y,b.w,b.h,rad||12);g().fillStyle=fill;g().fill();if(line){g().strokeStyle=line;g().lineWidth=lw||2;g().stroke()}}
function words(t,x,y,px,cl,al,wt){g().font=`${wt||800} ${px}${FONT}`;g().fillStyle=cl||tone('ink');g().textAlign=al||'left';g().textBaseline='middle';g().fillText(t,x,y)}
function lines(t,w,px){g().font=`800 ${px}${FONT}`;const out=[];for(const w0 of t.split(' ')){const L=out.length;if(L&&g().measureText(out[L-1]+' '+w0).width<=w)out[L-1]+=' '+w0;else out.push(w0)}return out}
function finished(){const s=A.step;if(s<4)return!!S.got;if(s===4)return S.pi>=PIP.length;return false}
function header(){const px=A.narrow?17:19,s=A.step,ok=s<5&&finished(),t=s===5?'Challenge: pick the tool':ok?DONE[s]:HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 fillBox({x:8,y:6,w:A.W-16,h},ok?tone('goodbg'):tone('card'),ok?tone('good'):tone('rim'),ok?3:1.5);L.forEach((r,j)=>words(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(S.line&&!ok&&s<5)lines(S.line,A.W-24,px-2).slice(0,3).forEach(r=>{words(r,12,y+px/2,px-2,S.bad?tone('warn'):tone('good'),'left',700);y+=px+3});return y+4}
function room(L,block){const k=g();k.fillStyle=tone('wall');k.fillRect(8,L.top,A.W-16,L.gy-L.top);k.fillStyle=tone('floor');k.fillRect(8,L.gy,A.W-16,L.y1-L.gy+4);
 if(block==='gate'){k.strokeStyle=tone('gate');k.lineWidth=5;const top=Math.max(L.top+6,L.gy-2*L.r-70),bot=L.gy-2*L.r-8;[L.gx-14,L.gx+14].forEach(x=>{k.beginPath();k.moveTo(x,top-6);k.lineTo(x,L.gy);k.stroke()});
  k.lineWidth=3;for(let y=top;y<=bot;y+=14){k.beginPath();k.moveTo(L.gx-14,y);k.lineTo(L.gx+14,y);k.stroke()}}
 if(block==='bed'){const bx=A.W*.4,top=L.gy-2*L.r-30;fillBox({x:bx,y:top,w:A.W*.55,h:24},tone('bed'),null,0,8);fillBox({x:bx+6,y:top-16,w:A.W*.5,h:18},tone('quilt'),null,0,8);
  k.fillStyle=tone('bed');k.fillRect(bx+4,top+20,8,L.gy-top-20);k.fillRect(bx+A.W*.55-12,top+20,8,L.gy-top-20)}}
function kid(L){const k=g(),cx=A.W*.08,hr=Math.min(18,L.r);k.fillStyle=tone('shirt');k.beginPath();k.ellipse(cx,L.gy-hr*1.4,hr*1.05,hr*1.4,0,0,7);k.fill();
 k.fillStyle=tone('skin');k.beginPath();k.arc(cx,L.gy-hr*3.4,hr,0,7);k.fill();k.strokeStyle=tone('skin');k.lineWidth=6;k.lineCap='round';k.beginPath();k.moveTo(cx+hr*.6,L.gy-hr*2);k.lineTo(L.hx,L.hy);k.stroke();k.lineCap='butt'}
function toy(kind,x,L){const k=g(),r=L.r,y=L.gy-r;if(kind==='ball')A.paint.ball(x,y,r,tone('ball'));
 if(kind==='car'){fillBox({x:x-r*1.3,y:y-r*.6,w:r*2.6,h:r*1.1},tone('car'),null,0,6);fillBox({x:x-r*.7,y:y-r*1.1,w:r*1.4,h:r*.6},tone('car'),null,0,5);k.fillStyle='#111827';[-.7,.7].forEach(d=>{k.beginPath();k.arc(x+d*r,y+r*.55,r*.38,0,7);k.fill()})}
 if(kind==='teddy'){k.fillStyle=tone('teddy');k.beginPath();k.arc(x,y+r*.25,r*.75,0,7);k.fill();k.beginPath();k.arc(x,y-r*.65,r*.5,0,7);k.fill();[-.42,.42].forEach(d=>{k.beginPath();k.arc(x+d*r,y-r*1.05,r*.2,0,7);k.fill()})}}
/* a tool held out from the hand; reach = how far it gets now (pixels) */
function tool(key,reach,L){const t=TOOL[key],k=g(),x0=L.hx,y0=L.hy;k.strokeStyle=tone(t.col);k.lineWidth=t.fat?13:6;k.lineCap='round';k.beginPath();
 if(t.flop){const drop=Math.min(reach,A.W*.12),end=Math.min(L.gx-24,x0+reach*.36);k.moveTo(x0,y0);k.quadraticCurveTo(x0+drop*.7,y0,x0+drop,L.gy-4);k.lineTo(end,L.gy-4);k.stroke();
  if(t.end==='hook'){k.beginPath();k.arc(end+5,L.gy-9,5,Math.PI,0);k.stroke()}k.lineCap='butt';return}
 const tip=x0+reach;k.moveTo(x0,y0);k.lineTo(tip,y0);k.stroke();k.lineWidth=t.fat?10:5;
 if(t.end==='hook'){k.beginPath();k.moveTo(tip,y0);k.lineTo(tip,L.gy-8);k.quadraticCurveTo(tip,L.gy-2,tip-10,L.gy-6);k.stroke()}
 if(t.end==='rake'){k.beginPath();k.moveTo(tip,y0-12);k.lineTo(tip,L.gy-4);k.stroke();k.lineWidth=3;for(let y=y0-8;y<L.gy;y+=8){k.beginPath();k.moveTo(tip,y);k.lineTo(tip-7,y);k.stroke()}}
 if(t.end==='scoop'){fillBox({x:tip-4,y:y0-10,w:18,h:20},tone(t.col),null,0,4)}k.lineCap='butt'}
function tray(L,keys){const n=keys.length,gp=8,bw=(A.W-24-gp*(n-1))/n,px=A.narrow?13:15;keys.forEach((key,j)=>{const b={x:12+j*(bw+gp),y:L.trayY,w:bw,h:L.trayH-6};
 const lift=S.drag&&S.drag.key===key,used=S.used===key;fillBox(b,lift?tone('pickbg'):tone('card'),used?tone('pick'):tone('rim'),used?3:1.5,14);
 icon(key,b.x+10,b.y+30,bw-20);lines(TOOL[key].name,bw-10,px).slice(0,2).forEach((r,q)=>words(r,b.x+bw/2,b.y+60+q*(px+3),px,tone('ink'),'center',800));hits.push({k:'tool',key,...b})})}
/* small picture of a tool on its tray card (or under the finger while dragging), scaled by its real length */
function icon(key,x,y,w){const t=TOOL[key],k=g(),len=Math.max(18,w*Math.min(1,t.len/.7));k.strokeStyle=tone(t.col);k.lineWidth=t.fat?9:4;k.lineCap='round';k.beginPath();
 if(t.flop){k.moveTo(x,y-6);k.bezierCurveTo(x+len*.3,y+10,x+len*.6,y-14,x+len,y+4)}else k.lineTo(x,y),k.moveTo(x,y),k.lineTo(x+len,y);k.stroke();
 if(!t.flop&&t.end==='hook'){k.beginPath();k.moveTo(x+len,y);k.lineTo(x+len,y+10);k.lineTo(x+len-6,y+12);k.stroke()}
 if(t.end==='rake'){k.beginPath();k.moveTo(x+len,y-9);k.lineTo(x+len,y+9);k.stroke()}if(t.end==='scoop')fillBox({x:x+len-4,y:y-7,w:12,h:14},tone(t.col),null,0,3);k.lineCap='butt'}
function scene(top){const sc=SCENE[A.step],L=layout(top);room(L,sc.block);kid(L);let tx=A.W*sc.at;
 if(S.used){const full=TOOL[S.used].len*A.W,res=outcome(S.used,sc.at);let reach=full*S.ext;
  if(res==='ok'&&S.pull>0){reach=full+(A.W*.14-full)*S.pull;tx=Math.min(tx,L.hx+reach-L.r-6)}toy(sc.toy,tx,L);tool(S.used,reach,L)}else toy(sc.toy,tx,L);
 hits.push({k:'zone',x:8,y:top,w:A.W-16,h:L.y1-top});tray(L,sc.tools);
 if(S.drag&&S.drag.moved)icon(S.drag.key,S.drag.x-30,S.drag.y,90)}
function pipScene(top){const P=PIP[S.pi];if(!P){words('4 tools checked ✓',A.W/2,top+60,22,tone('good'),'center');return}const L=layout(top);
 room(L,P.toy==='ball'?'bed':'gate');kid(L);toy(P.toy,A.W*.74,L);tool(P.tool,TOOL[P.tool].len*A.W,L);
 words(`Pip picks the ${TOOL[P.tool].name}`,16,top+12,16,tone('pip'),'left',900);words(`${S.pi+1} of ${PIP.length}`,A.W-16,top+12,14,tone('soft'),'right',700);
 const n=VERDICT.length,gp=8,bw=(A.W-24-gp*(n-1))/n,px=A.narrow?14:17;VERDICT.forEach((t,j)=>{const b={x:12+j*(bw+gp),y:L.trayY,w:bw,h:84};fillBox(b,tone('pickbg'),tone('pick'),2.5,14);
  const R=lines(t,bw-12,px);R.forEach((l,q)=>words(l,b.x+bw/2,b.y+42+(q-(R.length-1)/2)*(px+4),px,tone('ink'),'center',800));hits.push({k:'pip',v:j,...b})})}
function draw(){hits=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=header();if(A.step<4)scene(y);else if(A.step===4)pipScene(y);
 else{const L=layout(y);room(L,'gate');kid(L);toy('teddy',A.W*.26,L)}A.fx.draw(g())}
/* ---------- pointer: drag a tool from the tray into the picture, or tap it ---------- */
function down(p){if(A.step>4||S.busy)return false;const h=hits.slice().reverse().find(b=>b.k!=='zone'&&inBox(p,b));if(!h)return false;
 if(h.k==='tool')S.drag={key:h.key,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false};else S.press=h;return true}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;if(Math.hypot(p.x-S.drag.sx,p.y-S.drag.sy)>10)S.drag.moved=true;A.redraw()}
function up(p){const d=S.drag,pr=S.press;S.drag=null;S.press=null;
 if(d){const L=layout(0);if(!d.moved||(p&&p.y<L.trayY-4))return tryTool(d.key);return A.redraw()}if(pr&&p&&inBox(p,pr)&&pr.k==='pip')verdict(pr.v)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){ctl.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s<4&&!S.got)SCENE[s].tools.forEach(key=>add(`Try the ${TOOL[key].name}`,()=>tryTool(key)));if(s===4&&S.pi<PIP.length)VERDICT.forEach((t,k)=>add(t,()=>verdict(k)));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Check the tool first: long enough, stiff, something to catch it.';
 if(tag==='fat')m='Big and fat does not help. Only a long tool reaches far away.';
 if(tag==='bright')m='The colour does not matter. Pick the one that is long enough.';
 if(tag==='nohook')m='A straight stick slides over the toy. A hook gets behind it and pulls it back.';
 if(tag==='floppy')m='A ribbon flops down, even with a hook. A tool must be stiff to push out.';
 if(tag==='looks')m='Do not just pick one that looks the same. Check: long, stiff, something to catch it.';
 if(tag==='any')m='Some tools will not work. Check before you try: long, stiff, something to catch it.';
 if(tag==='same')m='The same short stick will stay too short. Try a different, longer one.';
 if(tag==='lean')m='Water is not safe. Do not lean over or go in. Ask a grown-up to get it.';
 if(tag==='climb')m='Climbing can make you fall. Ask a grown-up to reach high things.';return m}
function nextQ(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,Q){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function reset(){epoch++;for(const k in S)delete S[k];Object.assign(S,{used:null,ext:0,pull:0,busy:false,got:false,tries:0,pi:0,drag:null,press:null,line:null,bad:false,check:()=>{}})}
function enter(i){reset();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);S.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: pick the tool that works (or Pip's right verdicts), one move at a time */
function showMe(i){STEPS[i].go();const run=epoch;if(i<4){const key=SCENE[i].tools.find(k=>outcome(k,SCENE[i].at)==='ok');setTimeout(()=>{if(run===epoch)tryTool(key)},250);return}
 let j=0;const step=()=>{if(run!==epoch||j>=PIP.length)return;verdict(PIP[j++].a);setTimeout(step,300)};setTimeout(step,250)}
const STEPS=[
{h:'Long enough?',p:'The car is far away, behind the gate. Drag a stick to try it.',
 predict:{q:'The car is far away. Which stick will reach it?',opts:['The big fat one','The long thin one'],ans:1},
 task:'Get the car back',show:()=>showMe(0),go:()=>enter(0)},
{h:'A hook to catch it',p:'Both sticks are long. Try each one.',
 predict:{q:'Both sticks are long. Which one pulls the ball back?',opts:['Either one, they are both long','The one with a hook'],ans:1},
 task:'Pull the ball back',show:()=>showMe(1),go:()=>enter(1)},
{h:'Stiff, not floppy',p:'A ribbon, a rope with a hook, and a stick. Which can push out?',
 predict:{q:'The rope is long and has a hook. Will it get the teddy?',opts:['Yes, it is long with a hook','No, it will flop down'],ans:1},
 task:'Get the teddy',show:()=>showMe(2),go:()=>enter(2)},
{h:'A new problem',p:'New tools! Check each one: long, stiff, something to catch it.',task:'Get the ball from under the bed',show:()=>showMe(3),go:()=>enter(3)},
{h:'Check Pip\'s tool',p:'Pip the puppet picks a tool. Will it work?',task:'Check 4 of Pip\'s tools',show:()=>showMe(4),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.35,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
