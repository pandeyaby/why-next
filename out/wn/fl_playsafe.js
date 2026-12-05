/* Flagship – Playing safely at the playground: swings, slides and climbing (Personal & Social, ages 4-5; CPSC Public
   Playground Safety Handbook, RoSPA, KidsHealth). Five scenes and a challenge: drag Mia past a moving swing by the safe
   way (wide round the side, not just in front or just behind); sort swing cards into safe and not safe; at the top of a
   slide, wait until the bottom is clear and go down sitting up, feet first; sort what comes off before climbing (bike
   helmet, scarf, necklace) from what stays on; and drag a hand onto a sunny metal slide to feel that it is hot, then
   choose what to do about it and about a broken swing. Not flagsafe (rules that keep us safe) or flaghelmet.
   Pictures and data: playsafe_art.js. */
(()=>{const P=PYKIT,{PATHS,SEAT,SBINS,SLIDE,WEAR,WBINS,HOT,ASKS,INTRO,ALT,DONE,INK,CHALK,YES,NO,LINE,BLUE,FACE}=P;
/* the reply for each kind of slip */
function coach(tag){let m='Think about what could hurt you, and what keeps everyone safe.';
 if(tag==='front')m='Right in front of a swing, it hits you as it comes forward. Walk wide round the side.';
 if(tag==='behind')m='A swing going away comes back fast and hard. Never walk just behind it.';
 if(tag==='seat')m='Sit down in the middle, one child on each seat, both hands on, and wait until it stops.';
 if(tag==='clear')m='Wait until the child at the bottom has got off and moved away.';
 if(tag==='head')m='Go down sitting up and feet first, one at a time.';
 if(tag==='climb')m='Climb up the ladder or steps, never up the slide part. Someone may be coming down.';
 if(tag==='helmet')m='Take a bike helmet off to climb. Its straps can catch and pull tight round your neck.';
 if(tag==='cords')m='Scarves, necklaces and cords can catch on the frame and pull tight. Take them off first.';
 if(tag==='hot')m='A metal slide in the sun can burn. Feel it with your hand first. If it is hot, do not go on it.';
 if(tag==='broken')m='Never play on broken things. Tell a grown-up so they can sort it out.';
 return m}
VIS.reg('flagplaysafe',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,epoch=0,held=null,hits=[];const S={};
const SCENE=['swing','seat','slide','wear','hot','quiz'];
const dark=()=>A.col.dark,inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* every move ends here: say it, describe the canvas, refresh the buttons, repaint, test the goal */
function tell(msg,slip){S.msg=msg;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* scene 1: Mia takes path k past the swing */
function walk(k){if(S.safe)return;const [name,tag]=PATHS[k];S.wrong=k;
 if(tag!=='ok')return tell(`${name}: not safe. ${coach(tag)}`,true);
 S.wrong=null;S.safe=1;A.tween(S,{go:1},900,'io');tell('Wide round the side. Mia is safe at the sandpit.',false)}
/* scene 2 and 4: card i goes in box b of a two-box sort */
const LIST=()=>A.step===1?SEAT:WEAR,BOXES=()=>A.step===1?SBINS:WBINS,todo=()=>LIST().findIndex((_,i)=>S.box[i]==null);
function sort(i,b){if(i==null||i<0||S.box[i]!=null)return;const [t,want,why]=LIST()[i];S.sel=null;
 if(b!==want){S.wrong=i;return tell(why==='helmet'||why==='cords'?coach(why):why,true)}
 S.box[i]=b;S.wrong=null;tell(`${t}: ${BOXES()[b].toLowerCase()}.`,false)}
/* scene 3 and 5: choose option j for question S.k */
const QS=()=>A.step===2?SLIDE:HOT;
function choose(j){const Q=QS()[S.k];if(!Q||(A.step===4&&!S.felt))return;const [t,tag]=Q.opts[j];
 if(tag!=='ok'){S.wrong=j;return tell(coach(tag),true)}
 S.wrong=null;const k=S.k;S.k++;
 if(A.step===2){if(k===0){A.tween(S,{sam:1},800,'io');return tell('Sam has got off and moved away. Now the slide is clear.',false)}A.tween(S,{ride:1},900,'io');return tell('Sitting up, feet first. Whee!',false)}
 tell(k===0?'Yes. Do not go on a hot slide. Tell a grown-up.':'Yes. Tell a grown-up about broken things.',false)}
function feel(){if(S.felt)return;S.felt=1;tell('Ouch! The metal slide is hot from the sun. It could burn you.',false)}
/* ---------- drawing ---------- */
function box(r,mode){const g=A.ctx,N=dark();g.fillStyle={bad:N?'#450a0a':'#fee2e2',good:N?'#14532d':'#dcfce7',pick:N?'#172554':'#dbeafe'}[mode]||(N?'#1e293b':'#ffffff');
 P.rr(g,r.x,r.y,r.w,r.h,14);g.fill();g.strokeStyle={bad:NO,good:YES,pick:BLUE}[mode]||LINE;g.lineWidth=mode?3.5:1.5;g.stroke()}
function words(t,r,size,col){const g=A.ctx,f=`800 ${size}${FACE}`,rows=P.wrap(g,t,r.w-14,f).slice(0,3);g.font=f;g.fillStyle=col||(dark()?CHALK:INK);g.textAlign='center';g.textBaseline='top';
 const y0=r.y+(r.h-rows.length*(size+4))/2+2;rows.forEach((s,k)=>g.fillText(s,r.x+r.w/2,y0+k*(size+4)))}
function head(t,won){const g=A.ctx,N=dark(),fs=A.narrow?17:20,f=`800 ${fs}${FACE}`,rows=P.wrap(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');P.rr(g,10,8,A.W-20,h,14);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?CHALK:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((s,k)=>g.fillText(s,20,16+k*fs*1.3));let y=h+14;
 if(S.msg&&!won){const f2=`700 ${fs-2}${FACE}`,r2=P.wrap(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.slip?(N?'#fca5a5':NO):(N?'#86efac':YES);r2.forEach((s,k)=>g.fillText(s,16,y+k*(fs+2)));y+=r2.length*(fs+2)+6}
 return y}
function ground(y,y2){const g=A.ctx;g.fillStyle=dark()?'#14532d':'#bbf7d0';g.fillRect(0,y,A.W,(y2||A.H)-y)}
/* option cards along the bottom; returns the top of the cards */
function options(opts,act,wrongAt){const n=opts.length,col=A.narrow?1:n,rows=Math.ceil(n/col),ch=A.narrow?54:70,gap=8,top=A.H-rows*(ch+gap)-4,cw=(A.W-20-gap*(col-1))/col;
 opts.forEach((o,j)=>{const r={x:10+(j%col)*(cw+gap),y:top+Math.floor(j/col)*(ch+gap),w:cw,h:ch};box(r,wrongAt===j?'bad':held&&held.kind==='mia'&&inside(held,r)?'pick':'');
  words((A.step===0?(j+1)+'  ':'')+o[0],r,A.narrow?16:18,dark()?'#93c5fd':BLUE);hits.push({...r,tap:()=>act(j),drop:j})});return top}
function swingScene(y){const g=A.ctx,N=dark(),ch=A.narrow?3*62:78,base=A.H-ch-72,h=Math.min(base-y-10,A.W*(A.narrow?.62:.42)),w=Math.min(A.W*(A.narrow?.44:.34),h*1.1),sx=A.W/2-w/2;
 ground(base-h*.1);const zx=A.W/2,zr=w*.62,zy=base-h*.04;g.fillStyle=N?'rgba(248,113,113,.28)':'rgba(220,38,38,.16)';g.beginPath();g.ellipse(zx,zy,zr,h*.09,0,0,7);g.fill();
 if(S.wrong!=null){g.strokeStyle=N?'#fca5a5':NO;g.lineWidth=3;g.stroke()}
 const a=A.reduced()?.55:Math.sin(S.t*2.4)*.7;P.swing(g,sx,zy,w,h*.9,a,{kid:1});P.sandpit(g,A.W-10-A.W*.16,base-h*.02,A.W*.16,h*.12);
 const from=[A.W*.08,zy],to=[A.W*.88,zy],ways=[[zx+zr*.5,zy],[zx-zr*.5,zy],[zx,zy+h*.09+18]];
 ways.forEach(([mx,my],k)=>{g.setLineDash([7,7]);P.pen(g,k===2?(N?'#86efac':YES):(N?'#fca5a5':NO),3,k===2?[from,[zx-zr,my],[zx+zr,my],to]:[from,[mx,my],to]);g.setLineDash([]);
  g.fillStyle=N?'#0f172a':'#ffffff';g.beginPath();g.arc(mx,my,14,0,7);g.fill();g.strokeStyle=LINE;g.lineWidth=2;g.stroke();words(String(k+1),{x:mx-14,y:my-14,w:28,h:28},16)});
 const f=S.go||0,lo=ways[2][1],pts=[from,[zx-zr,lo],[zx+zr,lo],to],seg=Math.min(2,Math.floor(f*3)),u=f*3-seg,q0=pts[seg],q1=pts[seg+1]||to;
 const mx=q0[0]+(q1[0]-q0[0])*u,my=q0[1]+(q1[1]-q0[1])*u,ms=Math.min(h*.36,80);
 const at=held&&held.kind==='mia'?{x:held.x,y:held.y+ms/2}:{x:mx,y:my};P.child(g,at.x,at.y,ms,{shirt:'#db2777'});if(!S.safe&&!held)hits.push({x:mx-ms*.35,y:my-ms,w:ms*.7,h:ms,kind:'mia'});
 options(PATHS,walk,S.wrong)}
function sortScene(y){const g=A.ctx,L=LIST(),B=BOXES(),bh=A.narrow?86:84,bt=A.H-bh-6,bw=(A.W-30)/2;let left=10,cx=A.W;
 if(A.step===3){const ms=A.narrow?Math.min((bt-y)*.42,120):Math.min(bt-y-10,190),wear={};L.forEach(([t],i)=>wear[i]=S.box[i]!==0);
  if(A.narrow){P.child(g,A.W/2,y+ms,ms,{helmet:wear[0],scarf:wear[1],shoes:true,necklace:wear[3],coat:true});y+=ms+8}
  else{P.child(g,A.W*.14,y+ms,ms,{helmet:wear[0],scarf:wear[1],shoes:true,necklace:wear[3],coat:true});left=A.W*.28;cx=A.W-left+10}}
 B.forEach((label,b)=>{const r={x:10+b*(bw+10),y:bt,w:bw,h:bh};box(r,held&&held.kind==='card'&&inside(held,r)?'pick':'');words(label,{...r,h:30},A.narrow?16:18);
  const got=L.filter((_,i)=>S.box[i]===b).length;g.fillStyle=YES;for(let k=0;k<got;k++){g.beginPath();g.arc(r.x+20+k*22,r.y+bh-20,8,0,7);g.fill()}
  hits.push({...r,bin:b,tap:()=>sort(S.sel!=null?S.sel:todo(),b)})});
 const cols=A.narrow?2:(A.step===3?2:3),gap=8,cw=(cx-20-gap*(cols-1))/cols,rows=Math.ceil(L.length/cols),ch=Math.min(A.narrow?72:84,(bt-y-12)/rows-gap);
 L.forEach(([t],i)=>{if(S.box[i]!=null)return;const home={x:left+(i%cols)*(cw+gap),y:y+Math.floor(i/cols)*(ch+gap),w:cw,h:ch};const r=held&&held.i===i?{...home,x:held.x-cw/2,y:held.y-ch/2}:home;
  box(r,S.wrong===i?'bad':S.sel===i?'pick':'');words(t,r,A.narrow?16:18);if(!held)hits.push({...home,kind:'card',i})})}
function slideScene(y){const g=A.ctx,Q=SLIDE[Math.min(S.k,1)],top=S.k<2?options(Q.opts,choose,S.wrong):A.H-10,base=top-14,h=Math.min(base-y-20,A.W*.45),w=Math.min(A.W*.7,h*1.6),x0=(A.W-w)/2;
 ground(base,top);const sl=P.slide(g,x0,base,w,h,false),ks=h*.32,samX=sl.end.x+(S.sam||0)*w*.5;
 if((S.sam||0)<1)P.child(g,Math.min(samX,A.W-ks*.4),base,ks,{sit:!(S.sam>0),shirt:'#ea580c'});
 const f=S.ride||0,mx=sl.top.x+(sl.end.x-sl.top.x)*f,my=sl.top.y+(sl.end.y-sl.top.y)*Math.pow(f,.8);P.child(g,mx,my,ks,{sit:1,shirt:'#db2777'});
 if(S.k<2)words(Q.say,{x:10,y:y,w:A.W-20,h:26},A.narrow?16:18)}
function hotScene(y){const g=A.ctx,Q=HOT[Math.min(S.k,1)],top=S.felt&&S.k<2?options(Q.opts,choose,S.wrong):A.H-(A.narrow?70:80),base=top-14,h=Math.min(base-y-24,A.W*.42),w=Math.min(A.W*.62,h*1.6),x0=(A.W-w)/2;
 ground(base,S.felt&&S.k<2?top:A.H);if(S.k>=1){P.swing(g,A.W/2-w*.25,base,w*.5,h,.15,{broken:1});words(S.k<2?Q.say:'Thank you for telling.',{x:10,y,w:A.W-20,h:26},A.narrow?16:18);return}
 const sl=P.slide(g,x0,base,w,h,!!S.felt);P.sun(g,A.W-40,y+84,16);S.chute={x:sl.top.x,y:sl.top.y-10,w:sl.end.x-sl.top.x,h:sl.end.y-sl.top.y+30};
 if(S.felt){g.fillStyle=dark()?'#fca5a5':NO;words('HOT!',{x:sl.top.x+w*.2,y:sl.top.y+h*.1,w:w*.4,h:30},26,dark()?'#fca5a5':NO);words(Q.say,{x:10,y,w:A.W-20,h:26},A.narrow?16:18);return}
 const hs=A.narrow?46:54,home={x:20,y:A.H-hs-20,w:hs,h:hs},at=held&&held.kind==='hand'?{x:held.x,y:held.y}:{x:home.x+hs/2,y:home.y+hs/2};
 P.hand(g,at.x,at.y,hs);words('Drag the hand onto the slide',{x:hs+30,y:home.y,w:A.W-hs-40,h:hs},A.narrow?15:17);if(!held)hits.push({...home,kind:'hand'})}
const GOAL={swing:()=>!!S.safe,seat:()=>A.step===1&&todo()<0,slide:()=>S.k>=2,wear:()=>A.step===3&&todo()<0,hot:()=>S.k>=2};
const ASK={swing:()=>'Which way is safe past the moving swing?',seat:()=>'Safe or not safe on a swing?',slide:()=>S.k?'How does Mia go down?':'Can Mia go down yet?',wear:()=>'Take it off, or keep it on, to climb?',hot:()=>S.felt?'What do you do?':'Feel the slide first.'};
function paint(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=dark()?'#0f172a':'#f0f9ff';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: playground safety',1),h=Math.min((A.H-y)*.7,A.W*.4);ground(A.H-20);P.swing(g,A.W*.1,A.H-20,h*.9,h,.3,{kid:1});P.slide(g,A.W*.5,A.H-20,A.W*.42,h*.8,false);return}
 const won=GOAL[k](),y=head(won?DONE[A.step]:ASK[k](),won);({swing:swingScene,seat:sortScene,wear:sortScene,slide:slideScene,hot:hotScene})[k](y);A.fx.draw(g)}
/* ---------- pointer: drag Mia, a card or the hand; tap anything ---------- */
function down(p){const z=[...hits].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.kind){held={kind:z.kind,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){if(!held)return;const h=held;held=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<=12;
 if(h.kind==='mia'){if(tap)return tell('Now tap a way past the swing.',false);const z=hits.find(r=>r.drop!=null&&inside(p,r));if(z)walk(z.drop);else A.redraw();return}
 if(h.kind==='hand'){if(inside(p,S.chute))feel();else if(tap)tell('Drag the hand up onto the slide.',false);else A.redraw();return}
 if(tap){S.sel=h.i;return tell(`${LIST()[h.i][0]}: now tap a box.`,false)}const z=hits.find(r=>r.bin!=null&&inside(p,r));if(z)sort(h.i,z.bin);else A.redraw()}
/* ---------- a button for every canvas action ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='swing'&&!S.safe)PATHS.forEach(([t],j)=>add(`Mia: ${t.toLowerCase()}`,()=>walk(j)));
 if(k==='seat'||k==='wear'){const i=S.sel!=null?S.sel:todo();if(i>=0)BOXES().forEach((b,n)=>add(`${LIST()[i][0]}: ${b.toLowerCase()}`,()=>sort(i,n)))}
 if(k==='hot'&&!S.felt)add('Feel the slide with my hand',feel);
 if((k==='slide'||(k==='hot'&&S.felt))&&QS()[S.k])QS()[S.k].opts.forEach(([t],j)=>add(t,()=>choose(j)))}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Yes: ${a}.`:coach(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in S)delete S[k];Object.assign(S,{t:0,go:0,safe:0,box:{},sel:null,wrong:null,k:0,sam:0,ride:0,felt:0,msg:null,slip:false,test:()=>{}})}
function begin(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Past the swings',p:INTRO[0],predict:{q:'The swing is going away from you. Is it safe to walk just behind it?',opts:['Yes, it is going away','No, it comes back fast'],ans:1},task:'Get Mia to the sandpit the safe way',
 show:()=>demo(0,[()=>walk(1),()=>walk(2)],700),go:()=>begin(0)},
{h:'On the swing',p:INTRO[1],task:'Sort all six cards',
 show:()=>demo(1,[()=>sort(1,0),()=>sort(0,0),()=>sort(1,1),()=>sort(2,0),()=>sort(3,1),()=>sort(4,0),()=>sort(5,1)],420),go:()=>begin(1)},
{h:'Down the slide',p:INTRO[2],predict:{q:'Sam is still sitting at the bottom. Can Mia go down now?',opts:['Yes, she will be quick','No, wait until he gets off'],ans:1},task:'Get Mia down the slide safely',
 show:()=>demo(2,[()=>choose(0),()=>choose(1),()=>choose(0),()=>choose(1)],700),go:()=>begin(2)},
{h:'Ready to climb',p:INTRO[3],predict:{q:'Mia came on her bike. Should she keep her bike helmet on to climb?',opts:['Yes, it keeps her head safe','No, take it off to climb'],ans:1},task:'Put all five things in a box',
 show:()=>demo(3,[()=>sort(0,1),()=>sort(0,0),()=>sort(1,0),()=>sort(2,1),()=>sort(3,0),()=>sort(4,1)],450),go:()=>begin(3)},
{h:'Hot or broken',p:INTRO[4],task:'Feel the slide, then choose twice',
 show:()=>demo(4,[()=>feel(),()=>choose(0),()=>choose(1),()=>choose(1)],650),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.5,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Playground lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.every(dt=>{if(A.step!==0||A.reduced())return false;S.t+=dt;return true});A.gest({down,move,up});buttons()}}).start()})})();
