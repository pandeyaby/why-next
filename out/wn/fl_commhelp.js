/* Flagship – People who help us: who does which job? (Personal & Social, Empathy & Social Awareness, ages 3-4).
   Five scenes with big tap targets: meet six helpers; find who uses each tool; send each problem to the helper who can
   fix it (a poorly cat goes to the vet); take helpers to where they work; pick everyone who could be a firefighter or a
   nurse (anyone can). Cards can also be dragged onto a helper. Data and sources: commhelp_art.js. */
(()=>{const {PAL,FACE,SKIN,HELP,JOBS,CLUES,PLACES,FOLK,ROLES,HEAD,TELL,WON,QS,slipFor}=CHKIT;
VIS.reg('flagcommhelp',c=>{c.fig.classList.add('young');
let A,bar,chal,turn=-1,gen=0,drag=null,zones=[];const st={};
const KIND=['meet','clue','match','place','anyone','chal'];
const tone=n=>PAL[n][A.col.dark?1:0],at=k=>HELP.findIndex(h=>h[0]===k),hitOf=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const X=()=>A.ctx;
/* announce: banner line, live region, canvas description, then see if the task is finished */
function note(words,wrong){st.line=words;st.oops=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(words);A.cv.setAttribute('aria-label',words);keypad();A.redraw();st.test()}
/* scene actions */
function meet(i){st.seen[i]=1;const h=HELP[i];note(`This is a ${h[1]}. A ${h[1]} ${h[2]}.`)}
function clue(i){if(st.ci>=CLUES.length)return;const want=at(CLUES[st.ci]),h=HELP[i];let m;
 if(i!==want){st.miss=i;m=`A ${h[1]} ${h[2]}. Who uses ${HELP[want][6]}?`;return note(m,true)}
 st.miss=null;st.ci++;note(`Yes! A ${h[1]} uses ${h[6]}.`)}
function match(i){if(st.mi>=JOBS.length)return;const job=JOBS[st.mi],want=at(job[2]),h=HELP[i];let m;
 if(i!==want){st.miss=i;m=h[0]==='doctor'&&job[2]==='vet'?'A doctor helps people. A poorly pet goes to the vet.':`A ${h[1]} ${h[2]}. Who can help with this?`;return note(m,true)}
 st.miss=null;st.mi++;note(`Yes! The ${h[1]} ${h[2]}.`)}
function place(k){if(st.pi>=PLACES.length)return;const who=HELP[at(PLACES[st.pi])],spot=HELP[at(k)];let m;
 if(k!==who[0]){st.miss=k;m=`That is the ${spot[7]}. A ${spot[1]} works there. Where does a ${who[1]} work?`;return note(m,true)}
 st.miss=null;st.pi++;note(`Yes! A ${who[1]} works at the ${who[7]}.`)}
function pick(j){if(st.ri>=ROLES.length)return;st.chosen[j]=!st.chosen[j];st.line=null;c.say(`${FOLK[j][0]} ${st.chosen[j]?'picked':'not picked'}.`);keypad();A.redraw()}
function check(){if(st.ri>=ROLES.length)return;const role=ROLES[st.ri][0],left=FOLK.filter((f,j)=>!st.chosen[j]).map(f=>f[0]);let m;
 if(left.length){m=`${left.join(' and ')} could be a ${role} too! Anyone who learns the job can do it.`;return note(m,true)}
 st.ri++;st.chosen=FOLK.map(()=>false);note(st.ri<ROLES.length?`Yes, all of them! Anyone can be a ${role}. Now: a ${ROLES[st.ri][0]}.`:`Yes, all of them! Anyone can be a ${role}.`)}
/* painting */
function card(z,fill,line,lw,r){const k=X();A.paint.rrect(z.x,z.y,z.w,z.h,r||16);k.fillStyle=fill;k.fill();k.strokeStyle=line;k.lineWidth=lw||2;k.stroke()}
function word(t,x,y,size,col,align,weight){const k=X();k.font=`${weight||700} ${size}${FACE}`;k.fillStyle=col||tone('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function split(t,maxW,size){const k=X();k.font=`700 ${size}${FACE}`;return t.split(' ').reduce((rows,w)=>{const last=rows[rows.length-1];if(last&&k.measureText(last+' '+w).width<=maxW)rows[rows.length-1]=last+' '+w;else rows.push(w);return rows},[])}
function title(t,done){const size=A.narrow?17:19,rows=split(t,A.W-44,size),h=rows.length*(size+7)+18;card({x:10,y:8,w:A.W-20,h},done?tone('goodbg'):tone('tile'),done?tone('good'):tone('edge'),done?3:1.5,14);
 rows.forEach((r,i)=>word(r,24,18+i*(size+7)+size/2,size,null,'left',800));let y=h+16;
 if(st.line&&!done){split(st.line,A.W-40,size-2).slice(0,3).forEach((r,i)=>word(r,20,y+i*(size+3)+size/2,size-2,st.oops?tone('bad'):tone('good'),'left',700));y+=Math.min(3,split(st.line,A.W-40,size-2).length)*(size+3)+8}return y}
/* a simple person: skin tone, body in work colour, hat, optional long hair */
function person(cx,top,s,skin,body,hat,hair){const k=X(),hr=s*.2;
 k.fillStyle=body;A.paint.rrect(cx-s*.32,top+hr*2.1,s*.64,s*.5,s*.14);k.fill();k.strokeStyle='#334155';k.lineWidth=2;k.stroke();
 if(hair){k.fillStyle='#3f2a1d';A.paint.rrect(cx-hr*1.3,top+hr*.05,hr*2.6,hr*3.5,hr*.9);k.fill()}
 k.beginPath();k.arc(cx,top+hr*1.1,hr,0,7);k.fillStyle=skin;k.fill();k.strokeStyle='#334155';k.stroke();
 if(hat===1){k.beginPath();k.ellipse(cx,top+hr*.45,hr*1.25,hr*.75,0,Math.PI,0);k.fillStyle='#facc15';k.fill();k.stroke()}
 if(hat===2){k.fillStyle=body;k.fillRect(cx-hr*1.05,top-hr*.05,hr*2.1,hr*.6);k.strokeRect(cx-hr*1.05,top-hr*.05,hr*2.1,hr*.6)}}
function tiles(n,top,bottom,cols){const gap=10,rows=Math.ceil(n/cols),w=(A.W-24-gap*(cols-1))/cols,h=Math.min(150,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:12+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
function helperTiles(top,mark){const cols=A.narrow?2:3,list=tiles(6,top,A.H-10,cols);
 list.forEach((z,i)=>{const h=HELP[i],m=mark(i);card(z,m==='ok'?tone('goodbg'):m==='bad'?tone('badbg'):tone('tile'),m==='ok'?tone('good'):m==='bad'?tone('bad'):tone('edge'),m?3.5:2);
  const s=Math.min(z.h-34,z.w*.55);person(z.x+z.w*.42,z.y+6,s,SKIN[i],h[3],h[4],i%2===0);word(h[5],z.x+z.w-24,z.y+26,Math.min(30,z.h*.22),null);
  word(h[1]+(m==='ok'?' \u2713':''),z.x+z.w/2,z.y+z.h-16,A.narrow?15:16,m==='ok'?tone('good'):null);zones.push({...z,tile:i})});return list}
function topCard(y,emoji,label,h){const z={x:A.W/2-Math.min(170,A.W*.42),y,w:Math.min(340,A.W*.84),h};if(drag){z.x=drag.x-z.w/2;z.y=drag.y-z.h/2}
 card(z,tone('tile'),tone('aim'),3.5,18);word(emoji,z.x+38,z.y+h/2,Math.min(40,h*.5));split(label,z.w-90,18).slice(0,2).forEach((r,i,a)=>word(r,z.x+z.w/2+24,z.y+h/2+(i-(a.length-1)/2)*22,18));
 if(!drag)zones.push({...z,lift:1});return z}
const PAINT={
 meet(y){helperTiles(y+4,i=>st.seen[i]?'ok':'')},
 clue(y){if(st.ci<CLUES.length){const h=HELP[at(CLUES[st.ci])];topCard(y,h[5],h[6],76)}helperTiles(y+90,i=>st.miss===i?'bad':'')},
 match(y){if(st.mi<JOBS.length){const j=JOBS[st.mi];topCard(y,j[1],j[0],76)}helperTiles(y+90,i=>st.miss===i?'bad':'')},
 place(y){const left=st.pi<PLACES.length;if(left){const i=at(PLACES[st.pi]),h=HELP[i],z={x:A.W/2-80,y,w:160,h:120};card(z,tone('tile'),tone('aim'),3);person(A.W/2,y+6,84,SKIN[i],h[3],h[4],i%2===0);word(h[1],A.W/2,y+106,16)}
  const order=['doctor','fire','lib','vet'],list=tiles(4,y+(left?132:4),A.H-10,2);
  list.forEach((z,n)=>{const h=HELP[at(order[n])],done=PLACES.slice(0,st.pi).includes(order[n]),bad=st.miss===order[n];
   card(z,done?tone('goodbg'):bad?tone('badbg'):tone('tile'),done?tone('good'):bad?tone('bad'):tone('edge'),done||bad?3.5:2);
   const k=X(),mx=z.x+z.w/2,roof=z.y+12;k.beginPath();k.moveTo(mx-z.w*.3,roof+z.h*.25);k.lineTo(mx,roof);k.lineTo(mx+z.w*.3,roof+z.h*.25);k.closePath();k.fillStyle=h[3];k.fill();k.strokeStyle='#334155';k.lineWidth=2;k.stroke();
   word(h[8],mx,z.y+z.h*.52,Math.min(34,z.h*.28));word(h[7]+(done?' \u2713':''),mx,z.y+z.h-18,A.narrow?15:17,done?tone('good'):null);zones.push({...z,spot:order[n]})})},
 anyone(y){const end=st.ri>=ROLES.length,r=ROLES[Math.min(st.ri,1)];card({x:A.W/2-120,y,w:240,h:60},tone('tile'),tone('aim'),3,16);word(end?`${ROLES[0][1]} ${ROLES[1][1]} anyone!`:`${r[1]} a ${r[0]}?`,A.W/2,y+30,20,null,'center',800);
  const cols=A.narrow?2:4,list=tiles(4,y+72,A.H-90,cols);
  list.forEach((z,j)=>{const f=FOLK[j],on=end||st.chosen[j];card(z,on?tone('goodbg'):tone('tile'),on?tone('good'):tone('edge'),on?4:2);
   person(z.x+z.w/2,z.y+8,Math.min(z.h-40,z.w*.6),SKIN[f[1]],'#64748b',0,f[2]);word(f[0]+(on?' \u2713':''),z.x+z.w/2,z.y+z.h-16,17,on?tone('good'):null);if(!end)zones.push({...z,folk:j})});if(end)return;
  const b={x:A.W/2-90,y:A.H-74,w:180,h:62};card(b,tone('aim'),tone('aim'),2,18);word('Check',A.W/2,b.y+31,22,tone('sky'),'center',800);zones.push({...b,go:1})}};
const FIN={meet:()=>HELP.every((_,i)=>st.seen[i]),clue:()=>st.ci>=CLUES.length,match:()=>st.mi>=JOBS.length,place:()=>st.pi>=PLACES.length,anyone:()=>st.ri>=ROLES.length};
function draw(){const kind=KIND[A.step];zones=[];X().fillStyle=tone('sky');X().fillRect(0,0,A.W,A.H);
 if(kind==='chal'){const y=title('Challenge: people who help us',1);person(A.W/2,y+20,Math.min(160,A.H-y-40),SKIN[0],HELP[1][3],1,1);return}
 const done=FIN[kind]();PAINT[kind](title(done?WON[A.step]:HEAD[A.step],done));A.fx.draw(X())}
/* pointer: tap a tile, or drag the top card onto a helper */
function press(p){const z=[...zones].reverse().find(q=>hitOf(p,q));if(!z)return false;
 if(z.lift){drag={x:p.x,y:p.y,x0:p.x,y0:p.y};return true}act(z);return false}
function act(z){const kind=KIND[A.step];if(z.tile!=null)({meet,clue,match})[kind](z.tile);else if(z.spot)place(z.spot);else if(z.folk!=null)pick(z.folk);else if(z.go)check()}
function slide(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function letGo(){if(!drag)return;const d=drag;drag=null;const z=zones.find(q=>q.tile!=null&&hitOf(d,q));if(z)return act(z);A.redraw()}
/* buttons that do everything the canvas does */
function keypad(){if(!bar)return;bar.innerHTML='';const kind=KIND[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(kind==='meet')HELP.forEach((h,i)=>add(`Meet the ${h[1]}`,()=>meet(i)));
 if((kind==='clue'&&!FIN.clue())||(kind==='match'&&!FIN.match()))HELP.forEach((h,i)=>add(`The ${h[1]}`,()=>(kind==='clue'?clue:match)(i)));
 if(kind==='place'&&!FIN.place())['doctor','fire','lib','vet'].forEach(k=>add(`The ${HELP[at(k)][7]}`,()=>place(k)));
 if(kind==='anyone'&&!FIN.anyone()){FOLK.forEach((f,j)=>add(`${st.chosen[j]?'\u2713 ':''}${f[0]}`,()=>pick(j)));add('Check',check)}}
/* challenge */
function quiz(){turn++;const Q=QS[turn%QS.length],rot=turn%3,all=[[Q.a,'ok'],...Q.o],shown=[...all.slice(rot),...all.slice(0,rot)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,a){row().forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),right=tag==='ok',say=right?`Yes: ${a}.`:slipFor(tag);right?A.win():A.sound.miss();
 fb.innerHTML=(right?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(say)}
const row=()=>chal.querySelectorAll('.fl-pick button');
/* steps */
function clear(){gen++;drag=null;Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,{seen:{},ci:0,mi:0,pi:0,ri:0,chosen:FOLK.map(()=>false),miss:null,line:null,oops:false,test:()=>{}})}
function begin(i){clear();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const kind=KIND[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&FIN[kind]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};keypad();A.redraw()}
function demo(i,list,ms){STEPS[i].go();const g=gen;list.forEach((f,n)=>setTimeout(()=>{if(g===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Meet the helpers',p:'Lots of grown-ups have jobs that help us. Tap each helper to find out what they do.',task:'Tap all six helpers',show:()=>demo(0,HELP.map((_,i)=>()=>meet(i)),450),go:()=>begin(0)},
{h:'Tools are clues',p:'Helpers use special things for their job. What someone uses tells you who they are.',task:'Find who uses each of the four things',show:()=>demo(1,[()=>clue(1),()=>clue(0),()=>clue(4),()=>clue(5),()=>clue(1)],600),go:()=>begin(1)},
{h:'Who can help?',p:'Something has gone wrong, or you need something. Which helper do you go to?',predict:{q:'Your dog is poorly. Who helps?',opts:['A doctor','A vet'],ans:1},
 task:'Send all six problems to the right helper',show:()=>demo(2,[()=>match(0),()=>match(3),()=>match(1),()=>match(0),()=>match(4),()=>match(5),()=>match(2)],550),go:()=>begin(2)},
{h:'Where do they work?',p:'Each helper has a place where they work. Take each helper to their place.',task:'Take four helpers to where they work',show:()=>demo(3,[()=>place('lib'),()=>place('fire'),()=>place('doctor'),()=>place('lib'),()=>place('vet')],600),go:()=>begin(3)},
{h:'Anyone can do it',p:'Lucy, Sam, Amy and Raj all want to help. Who could do each job?',predict:{q:'Can a woman be a firefighter?',opts:['No, only men','Yes, anyone can'],ans:1},
 task:'Pick everyone who could be a firefighter, then a nurse',show:()=>demo(4,[()=>pick(1),()=>pick(3),check,()=>pick(0),()=>pick(2),check,()=>pick(0),()=>pick(1),()=>pick(2),()=>pick(3),check],450),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;bar.hidden=Z.step===5;keypad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Helpers lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down:press,move:slide,up:letGo});keypad()}}).start()})})();
