/* Flagship – Railways and level crossings: wait until the lights stop (Personal & Social, ages 6-7; UK Highway Code
   Rules 34 and 293, Network Rail, Operation Lifesaver). Five scenes and a challenge: drag Sam to the one safe place to
   cross a railway; judge four pictures of a crossing (yellow light, all clear, barriers lowering, barriers down with no
   train in sight); watch a train go by while the red lights keep flashing and see a second train come the other way,
   then wait for the barriers to lift and the lights to go out; brake a car and a train from the same spot and see how
   much further the train slides; and sort railway cards into safe and not safe. Not flagroad (stop, look, listen at the
   road) or flagbeseen. Pictures and data: levelx_art.js. */
(()=>{const K=LXKIT,{ROUTES,LOOKS,CHOICE,CARDS,BINS,ASKS,INTRO,ALT,DONE,INK,CHALK,YES,NO,LINE,BLUE,FACE}=K;
/* the reply for each kind of slip */
function coach(tag){let m='Ask yourself: could a train be coming? If you are not sure, wait.';
 if(tag==='short')m='Never cross on the track itself. Use the level crossing, a bridge or a subway.';
 if(tag==='along')m='Never walk on or along the track. Trains come fast and cannot stop for you.';
 if(tag==='amber')m='A yellow light means the red lights are next. Stop and wait behind the line.';
 if(tag==='beat')m='Never try to beat the barriers. Stop and wait until the train has gone and the lights are off.';
 if(tag==='unseen')m='Barriers down means a train is coming, even if you cannot see or hear it yet. Trains can be quiet and fast.';
 if(tag==='gone')m='The lights are still flashing, so another train is coming, maybe from the other way. Keep waiting.';
 if(tag==='rising')m='Wait until the lights go off and the barriers are all the way up.';
 if(tag==='round')m='Never go round or under a barrier. It is down because a train is coming.';
 if(tag==='play')m='The track is never a place to play. Some rails and wires carry electricity that is always on.';
 if(tag==='ball')m='Leave it. Never go onto the track, even for a ball. Tell a grown-up.';
 if(tag==='stop')m='A train is so heavy it needs a very long way to stop, about a mile when it is going fast.';
 if(tag==='swerve')m='A train runs on rails. It cannot swerve round you.';
 if(tag==='nolight')m='With no lights, stop, look both ways and listen. A train can come from either side.';
 if(tag==='over')m='Lights off and barriers all the way up: now it is safe to cross with your grown-up.';
 return m}
VIS.reg('flaglevelx',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,grab=null,zones=[];const S={};
const KIND=['map','look','again','brake','sort','quiz'];
const dk=()=>A.col.dark,hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* every action ends here: say it, describe the canvas, rebuild the buttons, repaint, check the goal */
function note(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);rebuild();A.redraw();S.check()}
/* scene 1: Sam tries route k */
function route(k){if(S.there)return;const [name,tag]=ROUTES[k];if(tag!=='ok'){S.wrong=k;return note(`${name}: not safe. ${coach(tag)}`,true)}
 S.wrong=null;S.there=1;A.tween(S,{walk:1},1000,'io');note('At the level crossing, with Dad. The lights are off, so they cross to the park.',false)}
/* scene 2: answer a (0 cross, 1 wait) for picture S.k */
function judge(a){const L=LOOKS[S.k];if(!L)return;if(a!==L.want){S.wrong=a;return note(coach(L.tag),true)}
 S.wrong=null;S.k++;if(S.k>=LOOKS.length){S.run=1;S.dir=1;S.tx=.25;A.tween(S,{tx:2.1},1400,'io')}
 note(a?'Yes, wait behind the line.':'Yes. Lights off and barriers up: cross with your grown-up.',false)}
/* scene 3: the second train. ph 0 after train one, 1 barriers lifting, 2 all clear, 3 crossed */
function pass(dir,then){S.dir=dir;S.tx=dir>0?.25:.75;S.busy=1;rebuild();A.tween(S,{tx:dir>0?2.1:-1.1},1100,'io',()=>{S.busy=0;then&&then();rebuild();A.redraw()})}
function again(a){if(S.busy||S.ph>2)return;const want=S.ph<2?1:0;
 if(a!==want){S.wrong=a;return note(coach(S.ph===0?'gone':S.ph===1?'rising':'over'),true)}S.wrong=null;
 if(S.ph===0){S.ph=1;note('Good waiting! Here comes another train, from the other way.',false);return pass(-1,()=>{S.bar=.5;note('The barriers start to lift. The red lights still flash.',false)})}
 if(S.ph===1){S.ph=2;S.busy=1;A.tween(S,{bar:0},700,'io',()=>{S.red=0;S.busy=0;note('Now the lights are off and the barriers are all the way up.',false)});return note('Yes, keep waiting until the lights go off.',false)}
 S.ph=3;A.tween(S,{sam:1},800,'io');note('Lights off, barriers up. Sam and Dad cross to the park.',false)}
/* scene 4: brake vehicle v ('car' or 'train') */
function brake(v){if(S.stop[v])return;S.stop[v]=1;
 if(v==='car'){A.tween(S,{cx:.5},700,'out');return note('The car stops in about six car lengths, before the crossing.',false)}
 A.tween(S,{rx:1.25},1300,'out');note('The train is still sliding past the crossing! A fast train needs about a mile to stop.',false)}
/* scene 5: card i into box b */
const left=()=>CARDS.findIndex((_,i)=>S.box[i]==null);
function file(i,b){if(i==null||i<0||S.box[i]!=null)return;const [t,want,why]=CARDS[i];S.pick=null;
 if(b!==want){S.wrong=i;return note(want===1?coach(why):why,true)}S.box[i]=b;S.wrong=null;note(`${t}: ${BINS[b].toLowerCase()}.`,false)}
/* ---------- drawing ---------- */
function card(r,mode){const g=A.ctx,N=dk();g.fillStyle={bad:N?'#450a0a':'#fee2e2',good:N?'#14532d':'#dcfce7',hot:N?'#172554':'#dbeafe'}[mode]||(N?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:NO,good:YES,hot:BLUE}[mode]||LINE;g.lineWidth=mode?3.5:1.5;g.stroke()}
function text(t,r,size,col,rows){const g=A.ctx,f=`800 ${size}${FACE}`,ls=K.wrap(g,t,r.w-12,f).slice(0,rows||3);g.font=f;g.fillStyle=col||(dk()?CHALK:INK);g.textAlign='center';g.textBaseline='top';
 const y0=r.y+(r.h-ls.length*(size+4))/2+2;ls.forEach((s,k)=>g.fillText(s,r.x+r.w/2,y0+k*(size+4)))}
function banner(t,won){const g=A.ctx,N=dk(),fs=A.narrow?17:20,f=`800 ${fs}${FACE}`,ls=K.wrap(g,t,A.W-40,f),h=ls.length*fs*1.3+16;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?CHALK:INK;g.textAlign='left';g.textBaseline='top';ls.forEach((s,k)=>g.fillText(s,20,16+k*fs*1.3));let y=h+14;
 if(S.msg&&!won){const f2=`700 ${fs-2}${FACE}`,m=K.wrap(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(N?'#fca5a5':NO):(N?'#86efac':YES);m.forEach((s,k)=>g.fillText(s,16,y+k*(fs+2)));y+=m.length*(fs+2)+6}
 return y}
/* answer pads along the bottom; returns their top edge */
function pads(list,act,bad){const n=list.length,cols=A.narrow&&n>2?1:n,rows=Math.ceil(n/cols),ph=A.narrow?54:66,gap=8,top=A.H-rows*(ph+gap)-4,pw=(A.W-20-gap*(cols-1))/cols;
 list.forEach((o,j)=>{const r={x:10+(j%cols)*(pw+gap),y:top+Math.floor(j/cols)*(ph+gap),w:pw,h:ph};card(r,bad===j?'bad':grab&&grab.what==='sam'&&hit(grab,r)?'hot':'');
  text((A.step===0?(j+1)+'  ':'')+o,r,A.narrow?16:18,dk()?'#93c5fd':BLUE);zones.push({...r,tap:()=>act(j),drop:j})});return top}
function flash(){return A.reduced()?0:Math.floor(S.t*2.5)%2}
/* the crossing seen from the side of the path: track across, path up the middle, barriers, lights, Sam and Dad */
function crossing(y,bottom,st){const g=A.ctx,N=dk(),h=bottom-y,ty=y+h*.42,s=Math.min(h*.2,A.W*.09),cx=A.W/2,pw=Math.min(A.W*.3,s*3.4);
 g.fillStyle=N?'#14532d':'#bbf7d0';g.fillRect(0,y,A.W,h);g.fillStyle=N?'#475569':'#cbd5e1';g.fillRect(cx-pw/2,y,pw,h);K.track(g,0,A.W,ty,s,N);
 const ly=ty+s*.9;K.line(g,'#ffffff',4,[[cx-pw/2,ly],[cx+pw/2,ly]]);K.barrier(g,cx-pw/2-8,ty-s*.75,pw*.95,st.bar,1);K.barrier(g,cx+pw/2+8,ty+s*.75,pw*.95,st.bar,-1);
 K.lights(g,cx-pw/2-s*1.2,ty+s*.7,s*.9,st,flash(),N);if(st.red&&!A.reduced()&&flash())text('ding ding',{x:cx+pw/2+s*.3,y:ty+s*.9,w:s*2.4,h:24},A.narrow?14:16,N?'#fca5a5':NO);
 if(S.run||S.busy||S.dir){const x=S.tx*A.W;if(S.tx>-1.1&&S.tx<2.1)K.train(g,x,ty+s*.3,s*.9,S.dir||1,3,S.dir<0?'#7c3aed':'#dc2626')}
 const ps=Math.min(h*.36,90),go=S.sam||0,sy=bottom-6-(bottom-6-(y+ps+4))*go,home={x:cx-ps*.25,y:sy};
 const at=grab&&grab.what==='sam'?{x:grab.x,y:grab.y+ps/2}:home;K.person(g,at.x+ps*.5,at.y,ps*1.25,'#0e7490',1);K.person(g,at.x,at.y,ps*.8,'#db2777');
 return{ly,ps,home}}
function scene0(y){const g=A.ctx,N=dk(),top=S.there?A.H-8:pads(ROUTES.map(r=>r[0]),route,S.wrong),bot=top-10,h=bot-y,ty=y+h*.45,s=Math.min(h*.13,A.W*.06);
 g.fillStyle=N?'#14532d':'#bbf7d0';g.fillRect(0,y,A.W,h);g.fillStyle=N?'#166534':'#86efac';g.fillRect(0,y,A.W,h*.25);text('Park',{x:A.W*.62,y:y+4,w:A.W*.3,h:h*.2},A.narrow?18:22);
 K.tree(g,A.W*.12,ty-s*.6,s*2);K.tree(g,A.W*.24,ty-s*.6,s*1.6);K.track(g,0,A.W,ty,s,N);g.fillStyle=N?'#475569':'#cbd5e1';g.fillRect(A.W*.5-s,y+h*.2,s*2,h*.8);K.track(g,A.W*.5-s,A.W*.5+s,ty,s,N);
 K.barrier(g,A.W*.5-s-6,ty-s*.7,s*1.6,0,1);K.lights(g,A.W*.5+s*1.6,ty+s*.6,s*.7,{},0,N);
 const spots=[[A.W*.18,ty],[A.W*.5,ty+s*1.5],[A.W*.82,ty]];spots.forEach(([x,yy],k)=>{g.setLineDash([6,6]);K.line(g,k===1?(N?'#86efac':YES):(N?'#fca5a5':NO),3,k===2?[[A.W*.1,bot-8],[A.W*.7,ty],[A.W*.95,ty]]:[[A.W*.1,bot-8],[x,yy],[x,y+h*.2]]);g.setLineDash([]);
  K.disc(g,x,yy,15,N?'#0f172a':'#ffffff');g.strokeStyle=LINE;g.lineWidth=2;g.beginPath();g.arc(x,yy,15,0,7);g.stroke();text(String(k+1),{x:x-15,y:yy-15,w:30,h:30},16)});
 const f=S.walk||0,ps=Math.min(h*.3,70),px=A.W*.1+(A.W*.5-A.W*.1)*Math.min(1,f*2),py=f<.5?bot-8-(bot-8-ty-s*1.5)*f*2:ty+s*1.5-(ty+s*1.5-y-h*.2)*(f-.5)*2;
 const at=grab&&grab.what==='sam'?{x:grab.x,y:grab.y+ps/2}:{x:px,y:py};K.person(g,at.x+ps*.45,at.y,ps*1.25,'#0e7490',1);K.person(g,at.x,at.y,ps*.8,'#db2777');
 if(!S.there&&!grab)zones.push({x:px-ps*.4,y:py-ps,w:ps*.8,h:ps,what:'sam'})}
function scene1(y){const L=LOOKS[Math.min(S.k,LOOKS.length-1)],done=S.k>=LOOKS.length,top=done?A.H-8:pads(CHOICE,judge,S.wrong),st=done?{red:1,bar:1}:L.st;
 if(!done)text(`Picture ${S.k+1} of ${LOOKS.length}: ${L.say}`,{x:10,y,w:A.W-20,h:A.narrow?48:30},A.narrow?15:17,null,2);
 const v=crossing(y+(done?0:A.narrow?50:32),top-8,st);if(!done&&!grab)zones.push({x:v.home.x-v.ps*.4,y:v.home.y-v.ps,w:v.ps*1.2,h:v.ps,what:'sam',line:v.ly})}
function scene2(y){const ask=!S.busy&&S.ph<3,top=ask?pads(CHOICE,again,S.wrong):A.H-8,st={red:S.red,bar:S.bar};
 const say=S.busy?'A train is going by…':['The train has gone. The red lights still flash.','The barriers are lifting. The red lights still flash.','Lights off. Barriers all the way up.','Sam and Dad are over.'][S.ph];
 text(say,{x:10,y,w:A.W-20,h:A.narrow?44:28},A.narrow?15:17,null,2);const v=crossing(y+(A.narrow?46:30),top-8,st);if(ask&&!grab)zones.push({x:v.home.x-v.ps*.4,y:v.home.y-v.ps,w:v.ps*1.2,h:v.ps,what:'sam',line:v.ly})}
function scene3(y){const g=A.ctx,N=dk(),top=pads(['Brake the car','Brake the train'],j=>brake(j?'train':'car'),null),h=top-10-y,r1=y+h*.38,r2=y+h*.86,s=Math.min(h*.16,A.W*.07),mark=A.W*.28,xing=A.W*.62;
 g.fillStyle=N?'#334155':'#94a3b8';g.fillRect(0,r1-s*.9,A.W,s*1.1);K.track(g,0,A.W,r2-s*.35,s,N);g.fillStyle=N?'#475569':'#cbd5e1';g.fillRect(xing-s*.6,y,s*1.2,h);
 g.setLineDash([5,5]);K.line(g,N?'#fbbf24':'#b45309',3,[[mark,y+4],[mark,y+h]]);g.setLineDash([]);text('Brake here',{x:mark-50,y:y,w:100,h:22},A.narrow?13:15);text('Crossing',{x:xing-50,y:y+h*.48,w:100,h:22},A.narrow?13:15);
 const cxp=(S.stop.car?S.cx:.28)*A.W,rxp=Math.min(A.W*1.4,(S.stop.train?S.rx:.28)*A.W);K.car(g,cxp,r1,s);K.train(g,rxp,r2-s*.1,s*.8,1,2,'#dc2626');
 zones.push({x:cxp-s*2.2,y:r1-s*1.2,w:s*2.2,h:s*1.2,tap:()=>brake('car')},{x:Math.max(0,rxp-s*2.2),y:r2-s,w:s*2.2,h:s,tap:()=>brake('train')})}
function scene4(y){const g=A.ctx,bh=A.narrow?84:80,bt=A.H-bh-6,bw=(A.W-30)/2;
 BINS.forEach((lab,b)=>{const r={x:10+b*(bw+10),y:bt,w:bw,h:bh};card(r,grab&&grab.what==='card'&&hit(grab,r)?'hot':'');text(lab,{...r,h:30},A.narrow?16:18);
  const n=CARDS.filter((_,i)=>S.box[i]===b).length;for(let k=0;k<n;k++)K.disc(g,r.x+20+k*22,r.y+bh-20,8,YES);zones.push({...r,bin:b,tap:()=>file(S.pick!=null?S.pick:left(),b)})});
 const cols=A.narrow?2:3,gap=8,cw=(A.W-20-gap*(cols-1))/cols,rows=Math.ceil(CARDS.length/cols),ch=Math.min(A.narrow?78:84,(bt-y-12)/rows-gap);
 CARDS.forEach(([t],i)=>{if(S.box[i]!=null)return;const home={x:10+(i%cols)*(cw+gap),y:y+Math.floor(i/cols)*(ch+gap),w:cw,h:ch},r=grab&&grab.i===i?{...home,x:grab.x-cw/2,y:grab.y-ch/2}:home;
  card(r,S.wrong===i?'bad':S.pick===i?'hot':'');text(t,r,A.narrow?14:16,null,4);if(!grab)zones.push({...home,what:'card',i})})}
const GOAL={map:()=>!!S.there,look:()=>S.k>=LOOKS.length,again:()=>S.ph>=3,brake:()=>!!(S.stop.car&&S.stop.train),sort:()=>A.step===4&&left()<0};
const ASK={map:()=>'Where is the safe place to cross the railway?',look:()=>'Cross, or wait?',again:()=>'Cross, or wait?',brake:()=>'Which stops sooner: the car or the train?',sort:()=>'Safe or not safe?'};
function draw(){const g=A.ctx,k=KIND[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#f0fdf4';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: railway safety',1);crossing(y,A.H-6,{red:1,bar:1});return}
 const won=GOAL[k](),y=banner(won?DONE[A.step]:ASK[k](),won);[scene0,scene1,scene2,scene3,scene4][A.step](y);A.fx.draw(g)}
/* ---------- pointer: drag Sam or a card; tap pads, brakes and boxes ---------- */
function down(p){const z=[...zones].reverse().find(r=>hit(p,r));if(!z)return false;
 if(z.what){grab={what:z.what,i:z.i,line:z.line,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const h=grab;grab=null;const tap=Math.hypot(p.x-h.x0,p.y-h.y0)<=12;
 if(h.what==='sam'){if(A.step===0){const z=zones.find(r=>r.drop!=null&&hit(p,r));if(z)route(z.drop);else if(tap)note('Drag Sam onto a place to cross, or tap one.',false);else A.redraw();return}
  if(!tap&&p.y<h.line)return A.step===1?judge(0):again(0);if(tap)note('Drag Sam over the white line to cross, or tap Wait.',false);else A.redraw();return}
 if(tap){S.pick=h.i;return note(`${CARDS[h.i][0]}: now tap a box.`,false)}const z=zones.find(r=>r.bin!=null&&hit(p,r));if(z)file(h.i,z.bin);else A.redraw()}
/* ---------- a button for every canvas action ---------- */
function rebuild(){if(!pad)return;pad.innerHTML='';const k=KIND[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='map'&&!S.there)ROUTES.forEach(([t],j)=>add(`Cross: ${t.toLowerCase()}`,()=>route(j)));
 if(k==='look'&&S.k<LOOKS.length)CHOICE.forEach((t,j)=>add(t,()=>judge(j)));
 if(k==='again'&&!S.busy&&S.ph<3)CHOICE.forEach((t,j)=>add(t,()=>again(j)));
 if(k==='brake'){if(!S.stop.car)add('Brake the car',()=>brake('car'));if(!S.stop.train)add('Brake the train',()=>brake('train'))}
 if(k==='sort'){const i=S.pick!=null?S.pick:left();if(i>=0)BINS.forEach((b,n)=>add(`${CARDS[i][0]}: ${b.toLowerCase()}`,()=>file(i,n)))}}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=ASKS[qi%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qi*2+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const say=ok?`Yes: ${a}.`:coach(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(say)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in S)delete S[k];Object.assign(S,{t:0,walk:0,there:0,k:0,run:0,tx:2.1,dir:0,busy:0,ph:0,red:1,bar:1,sam:0,stop:{},cx:.28,rx:.28,box:{},pick:null,wrong:null,msg:null,bad:false,check:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};
 if(k==='again')pass(1,()=>{note('The train has gone, but the red lights are still flashing.',false)});rebuild();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Where to cross',p:INTRO[0],task:'Get Sam and Dad to the park the safe way',show:()=>play(0,[()=>route(0),()=>route(1)],700),go:()=>open(0)},
{h:'Cross or wait?',p:INTRO[1],predict:{q:'The barriers are only half way down. Can Sam run across quickly?',opts:['Yes, if he runs fast','No, stop and wait'],ans:1},task:'Answer all four pictures',
 show:()=>play(1,[()=>judge(0),()=>judge(1),()=>judge(0),()=>judge(1),()=>judge(1)],500),go:()=>open(1)},
{h:'The second train',p:INTRO[2],predict:{q:'One train has gone by, but the red lights are still flashing. Is it safe to cross now?',opts:['Yes, the train has gone','No, another train may come'],ans:1},task:'Get Sam and Dad across at the right time',
 show:()=>play(2,[()=>again(0),()=>again(1),()=>again(1),()=>again(0)],1200),go:()=>open(2)},
{h:'Can a train stop?',p:INTRO[3],predict:{q:'A car and a train both brake at the same spot. Which one stops sooner?',opts:['The train, it is big and strong','The car'],ans:1},task:'Brake the car and the train',
 show:()=>play(3,[()=>brake('car'),()=>brake('train')],800),go:()=>open(3)},
{h:'Safe near the railway',p:INTRO[4],task:'Sort all six cards',
 show:()=>play(4,[()=>file(1,0),()=>file(0,0),()=>file(1,1),()=>file(2,1),()=>file(3,0),()=>file(4,1),()=>file(5,0)],420),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.7,draw:draw,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;rebuild()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Railway lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.every(dt=>{if(A.reduced())return false;const k=KIND[A.step];if(k==='quiz'||((k==='look'||k==='again')&&(S.red||S.k<LOOKS.length))){S.t+=dt;return true}return false});A.gest({down,move,up});rebuild()}}).start()})})();
