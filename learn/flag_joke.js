/* Flagship – Joking or hurting? Funny for everyone, or stop (Personal & Social, Friendship & Cooperation, ages 6-7).
   Five scenes and a challenge: sort friends' faces into still fun or stop now; play three games frame by frame and tap
   Stop at the first stop sign (Mo giggles but says stop, so giggling is not a yes); choose the repair after a joke hurt
   ('only joking', 'do not be a baby' and 'one more time' are traps); sort jokes that are fun to share from jokes about
   looks, talk and names; and put say stop, walk away, tell a grown-up in order. Data and pictures: joke_art.js. */
(()=>{const J=JOKKIT,{FACES,FBOX,GAMES,FUN,FIX,FIXWHY,JOKES,JBOX,ORDER,ORDERWHY,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=J;
/* the reply to a wrong challenge answer, naming the slip */
function slip(tag){let m=FIXWHY[tag]||'A joke is only a joke if the other person is having fun too.';
 if(tag==='me')m='It has to be fun for the person it is about, not only for you.';
 if(tag==='crowd')m='Lots of people laughing does not count if the one it is about is not.';
 if(tag==='giggle')m='Giggling is not a yes. When someone says stop, you stop.';
 if(tag==='looks')m='Jokes about how someone looks or talks hurt. Pick a joke that is fun for everyone.';
 if(tag==='tales')m='Telling a grown-up when teasing goes on is asking for help. It is not telling tales.';
 if(tag==='quiet')m='Going quiet and looking down are stop signs, even without the word stop.';
 return m}
VIS.reg('flagjoke',c=>{c.fig.classList.add('young');
let A,pad,chal,cq=-1,run=0,drag=null,zones=[];const st={};
const KIND=['faces','game','fix','jokes','order','quiz'];
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const night=()=>A.col.dark,fg=()=>night()?PALE:INK,yes=()=>night()?'#86efac':OK,no=()=>night()?'#fca5a5':BAD;
function report(text,slipped){st.note=text;st.slipped=!!slipped;slipped?A.sound.miss():A.sound.pop();c.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();st.check()}
const firstOpen=(list,map)=>list.findIndex((_,i)=>map[i]==null);
/* scenes 0 and 3: drop card i into box b */
function drop(list,map,i,b,okText,noText){if(i==null||i<0||map[i]!=null)return;st.pick=null;
 if(b!==list[i][2]){st.bad=i;return report(noText(list[i]),true)}map[i]=b;st.bad=null;report(okText(list[i],b))}
const dropFace=(i,b)=>drop(FACES,st.faces,i,b,(f,b)=>b===0?`Yes. "${f[0]}" means the joke is still fun.`:`Yes. "${f[0]}" is a stop sign. Stop now.`,
 f=>f[2]===1?`"${f[0]}" is a stop sign. The joke is not fun for them any more.`:`"${f[0]}" means they are having fun too.`);
const dropJoke=(i,b)=>drop(JOKES,st.jokes,i,b,(j,b)=>b===0?`Yes. ${j[0]} can be fun for everyone.`:`Yes. ${j[0]} can hurt. Do not tell it.`,
 j=>j[2]===1?`${j[0]} is about the person, and they cannot change it. It hurts.`:`${j[0]} is not about anyone. It can be fun to share.`);
/* scene 1: at the current frame the learner keeps going (go=true) or stops */
function play(go){const G=GAMES[st.g];if(!G)return;const [line,mood]=G.frames[st.f],fun=FUN(mood);
 if(go&&!fun){st.bad=1;return report(mood==='stop'?`${G.who} said stop. Giggling is not a yes. Stop now.`:`Look at ${G.who}'s face. That is a stop sign, so stop now.`,true)}
 if(!go&&fun){st.bad=0;return report(`${G.who} is still having fun. You can keep going for now.`,true)}
 st.bad=null;if(go){st.f++;return report(`${G.who} is having fun. Keep watching the face.`)}
 st.g++;st.f=0;report(`Good stop! You saw the stop sign.`+(st.g<GAMES.length?' Next game.':''))}
/* scene 2: pick card j for the current problem */
function mend(j){const P=FIX[st.k];if(!P)return;const t=P.cards[j][1];if(t!=='ok'){st.bad=j;return report(FIXWHY[t],true)}
 st.k++;st.bad=null;report('Yes. That helps.'+(st.k<FIX.length?' Next one.':''))}
/* scene 4: tap step s; it must be the next one */
function step(s){if(st.done.includes(s))return;if(s!==st.done.length){st.bad=s;return report(ORDERWHY[st.done.length],true)}st.done.push(s);st.bad=null;report(`Step ${st.done.length}: ${ORDER[s]}.`)}
/* ---------- drawing ---------- */
function tile(z,tone){const g=A.ctx,D=night();g.fillStyle=tone==='ok'?(D?'#14532d':'#dcfce7'):tone==='no'?(D?'#450a0a':'#fee2e2'):tone==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 J.rr(g,z.x,z.y,z.w,z.h,14);g.fill();g.lineWidth=tone?3:1.5;g.strokeStyle=tone==='ok'?OK:tone==='no'?BAD:tone==='on'?PICK:RULE;g.stroke()}
function words(t,x,y,w,px,wt,lines){const g=A.ctx,f=`${wt||800} ${px}${FONT}`,ls=J.wrap(g,t,w-12,f).slice(0,lines||3);g.font=f;g.fillStyle=fg();g.textAlign='center';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,x,y+i*(px+4)));return ls.length*(px+4)}
function mid(t,x,cy,w,px){const g=A.ctx,f=`800 ${px}${FONT}`,n=Math.min(3,J.wrap(g,t,w-12,f).length);return words(t,x,cy-n*(px+4)/2+2,w,px)}
function header(t,won){const g=A.ctx,D=night(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,ls=J.wrap(g,t,A.W-40,f),h=ls.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');J.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=fg();g.textAlign='left';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(st.note&&!won){const nf=`700 ${px-1}${FONT}`,ns=J.wrap(g,st.note,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=st.slipped?no():yes();ns.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ns.length*(px+3)+6}
 return y}
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||999,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
/* cards above two boxes; draw(i,x,y,s) paints card i's picture */
function sortBoard(y,list,heads,map,onDrop,draw){const bh=Math.min(112,(A.H-y)*.27),cols=A.narrow?2:3,cs=grid(list.length,cols,y+4,A.H-bh-22,150),bx=grid(2,2,A.H-bh-12,A.H-12,bh);
 bx.forEach((z,b)=>{tile(z,drag&&inside(drag,z)?'on':'');words(heads[b],z.x+z.w/2,z.y+8,z.w,A.narrow?15:17);
  const ins=list.map((_,i)=>i).filter(i=>map[i]===b);ins.forEach((i,n)=>draw(i,z.x+z.w*(n+.5)/Math.max(3,ins.length),z.y+z.h*.66,Math.min(z.w/4,z.h*.5)));
  zones.push({...z,box:b,tap:()=>onDrop(st.pick!=null?st.pick:firstOpen(list,map),b)})});
 cs.forEach((z,i)=>{if(map[i]!=null)return;let q=z;if(drag&&drag.i===i)q={...z,x:drag.x-z.w/2,y:drag.y-z.h/2};
  tile(q,st.bad===i?'no':st.pick===i?'on':'');const s=Math.min(q.w*.44,q.h*.4);draw(i,q.x+q.w/2,q.y+q.h*.27,s);
  words(list[i][0],q.x+q.w/2,q.y+q.h*.52,q.w,A.narrow?12:15,700,2);if(!drag)zones.push({...z,card:i})})}
const faceAt=(i,x,y,s)=>J.face(A.ctx,x,y,s,FACES[i][1],night(),i),jokeAt=(i,x,y,s)=>J.pic(A.ctx,JOKES[i][1],x,y,s,night());
function choiceRow(y,labels,onPick,tones){const nar=A.narrow,h=nar?54:70,cs=grid(labels.length,nar?1:labels.length,A.H-(nar?labels.length*(h+10):h)-10,A.H-10,h);
 cs.forEach((z,j)=>{tile(z,tones(j));mid(labels[j],z.x+z.w/2,z.y+z.h/2,z.w,nar?16:17);zones.push({...z,act:()=>onPick(j)})});return cs[0].y}
const PAINT={
 faces(y){sortBoard(y,FACES,FBOX,st.faces,dropFace,faceAt)},
 game(y){const G=GAMES[st.g];if(!G){J.face(A.ctx,A.W/2,y+(A.H-y)/2,Math.min(A.W*.4,(A.H-y)*.6),'grin',night(),1);return}
  const [line,mood]=G.frames[st.f],top=choiceRow(y,['Keep going','Stop'],j=>play(j===0),j=>st.bad===j?'no':''),room=top-y-10,
   fs=Math.min(A.W*.38,room*.6);J.face(A.ctx,A.W/2,y+fs*.62+6,fs,mood,night(),st.g+1);
  const g=A.ctx;G.frames.forEach((_,i)=>{const x=A.W/2+(i-(G.frames.length-1)/2)*22;g.beginPath();g.arc(x,y+6,6,0,7);g.fillStyle=i<st.f?OK:i===st.f?PICK:RULE;g.fill()});
  words(`${G.who}: ${line}`,A.W/2,y+fs*1.2+10,A.W-20,A.narrow?16:18,800,3)},
 fix(y){const P=FIX[st.k];if(!P){words('Sorry, then a new game.',A.W/2,y+30,A.W,A.narrow?20:24);return}
  const top=choiceRow(y,P.cards.map(c=>c[0]),mend,j=>st.bad===j?'no':''),room=top-y-10,fs=Math.min(A.W*.34,room*.55);
  J.face(A.ctx,A.W/2,y+fs*.6+4,fs,P.mood,night(),st.k);words(P.what,A.W/2,y+fs*1.15+8,A.W-20,A.narrow?16:18)},
 jokes(y){sortBoard(y,JOKES,JBOX,st.jokes,dropJoke,jokeAt)},
 order(y){const g=A.ctx,cs=grid(3,1,y+8,A.H-10,A.narrow?70:80),shown=[2,0,1];
  cs.forEach((z,n)=>{const s=shown[n],at=st.done.indexOf(s);tile(z,at>=0?'ok':st.bad===s?'no':'');
   if(at>=0){g.beginPath();g.arc(z.x+30,z.y+z.h/2,18,0,7);g.fillStyle=OK;g.fill();g.fillStyle='#fff';g.font=`800 18${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(at+1),z.x+30,z.y+z.h/2+1)}
   mid(ORDER[s],z.x+z.w/2+22,z.y+z.h/2,z.w-70,A.narrow?16:18);zones.push({...z,act:()=>step(s)})})}};
const FINISHED={faces:()=>FACES.every((_,i)=>st.faces[i]!=null),game:()=>st.g>=GAMES.length,fix:()=>st.k>=FIX.length,jokes:()=>JOKES.every((_,i)=>st.jokes[i]!=null),order:()=>st.done.length>=3};
function prompt(k){if(k==='faces')return'Still fun, or stop now?';if(k==='game')return`Game ${Math.min(st.g+1,GAMES.length)} of ${GAMES.length}: keep going, or stop?`;
 if(k==='fix')return'The joke hurt. What is the best thing to do?';if(k==='jokes')return'Fun to share, or hurts?';return`Someone keeps teasing you. Step ${Math.min(st.done.length+1,3)} of 3?`}
function paint(){const g=A.ctx,k=KIND[A.step];zones=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: joking or hurting?',1),s=Math.min((A.H-y)*.55,A.W/5);['laugh','down','stop'].forEach((m,i)=>J.face(g,A.W*(i+1)/4,y+(A.H-y)/2,s,m,night(),i));return}
 const won=FINISHED[k]();PAINT[k](header(won?DONE[A.step]:prompt(k),won));A.fx.draw(g)}
/* ---------- pointer: drag a card to a box; tap cards, boxes and choices ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.card!=null){drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}if(z.box!=null)z.tap();else if(z.act)z.act();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;const k=KIND[A.step];
 if(Math.hypot(d.x-d.x0,d.y-d.y0)<8){st.pick=d.i;st.bad=null;A.redraw();return}
 const z=zones.find(r=>inside(d,r)&&r.box!=null);if(!z)return A.redraw();k==='faces'?dropFace(d.i,z.box):dropJoke(d.i,z.box)}
/* ---------- buttons that do everything the canvas does ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=KIND[A.step],btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='faces'){const i=firstOpen(FACES,st.faces);if(i>=0)FBOX.forEach((t,b)=>btn(`${FACES[i][0]}: ${t.toLowerCase()}`,()=>dropFace(i,b)))}
 if(k==='game'&&GAMES[st.g]){btn('Keep going',()=>play(true));btn('Stop',()=>play(false))}
 const P=FIX[st.k];if(k==='fix'&&P)P.cards.forEach((cd,j)=>btn(cd[0],()=>mend(j)));
 if(k==='jokes'){const i=firstOpen(JOKES,st.jokes);if(i>=0)JBOX.forEach((t,b)=>btn(`${JOKES[i][0]}: ${t.toLowerCase()}`,()=>dropJoke(i,b)))}
 if(k==='order')[2,0,1].forEach(s=>{if(!st.done.includes(s))btn(ORDER[s],()=>step(s))})}
/* ---------- challenge ---------- */
function ask(){cq++;const Q=ASKS[cq%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(cq+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';right?A.win():A.sound.miss();
 const m=right?`Yes: ${a}.`:slip(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function fresh(){run++;drag=null;for(const k in st)delete st[k];Object.assign(st,{faces:{},jokes:{},g:0,f:0,k:0,done:[],pick:null,bad:null,note:null,slipped:false,check:()=>{}})}
function enter(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=KIND[i];
 st.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e=run;acts.forEach((f,n)=>setTimeout(()=>{if(e===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Read the face',p:INTRO[0],task:'Sort all six faces',show:()=>auto(0,[()=>dropFace(0,1),()=>dropFace(0,0),()=>dropFace(1,1),()=>dropFace(2,0),()=>dropFace(3,1),()=>dropFace(4,0),()=>dropFace(5,1)],520),go:()=>enter(0)},
{h:'Stop at the first sign',p:INTRO[1],predict:{q:'Mo is giggling, but he says "Stop!" Do you keep going?',opts:['Yes, he is laughing','No, stop means stop'],ans:1},task:'Play all three games',
 show:()=>auto(1,[()=>play(true),()=>play(true),()=>play(true),()=>play(false),()=>play(true),()=>play(false),()=>play(true),()=>play(true),()=>play(false)],620),go:()=>enter(1)},
{h:'When a joke hurt',p:INTRO[2],predict:{q:'Ollie is upset. You say "I was only joking!" Is that enough?',opts:['Yes, I did not mean it','No, say sorry and stop'],ans:1},task:'Help Ollie, Ava and Mo',
 show:()=>auto(2,[()=>mend(1),()=>mend(0),()=>mend(1),()=>mend(2)],650),go:()=>enter(2)},
{h:'Jokes that hurt',p:INTRO[3],task:'Sort all six jokes',show:()=>auto(3,[()=>dropJoke(0,1),()=>dropJoke(0,0),()=>dropJoke(1,1),()=>dropJoke(2,0),()=>dropJoke(3,1),()=>dropJoke(4,0),()=>dropJoke(5,1)],520),go:()=>enter(3)},
{h:'If someone teases you',p:INTRO[4],predict:{q:'Someone keeps teasing you after you said stop. Is telling a grown-up telling tales?',opts:['Yes, it is telling tales','No, it is asking for help'],ans:1},task:'Tap the three steps in order',
 show:()=>auto(4,[()=>step(2),()=>step(0),()=>step(1),()=>step(2)],650),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw:X=>{paint()},onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Joke lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
