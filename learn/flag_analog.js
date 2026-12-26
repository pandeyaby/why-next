/* Flagship – Finding the same link: bird and nest, dog and kennel (Learning to Learn, ages 4-5).
   Five scenes: name the link between two pictures; finish a new pair with the same link, passing over the thing that
   only goes with it, the look-alike and the first pair's answer; spot the look-alike trap with melting things; say the
   link sentence with every card to test it; and make three 'lives in' pairs from eight cards. Every canvas action has
   a button twin and every result is read out. Data, pictures and sources: analog_art.js. */
(()=>{const P=ANALOGKIT,{HUE,FONT,PIC,MASS,NAME,PAIR,TRAP,TEST,MAKE,HEAD,SAY,DONE,QS}=P;
VIS.reg('flaganalog',c=>{c.fig.classList.add('young');
let A,bar,chal,qi=-1,gen=0,held=null,spots=[];const st={};
const tone=k=>HUE[k][A.col.dark?1:0],g=()=>A.ctx,hit=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const word=k=>PIC[k][1],art=k=>MASS.includes(k)||/^another|^more/.test(word(k))?word(k):(/^[aeiou]/.test(word(k))?'an ':'a ')+word(k);
const cap=t=>t[0].toUpperCase()+t.slice(1),line=(x,link,y)=>`${cap(art(x))} ${link} ${art(y)}`;
/* a result goes to the canvas note, the live region and the canvas label, then buttons and the task check */
function say(t,bad){st.msg=t;st.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);twins();A.redraw();st.check()}
const set=()=>A.step===1?PAIR:A.step===2?TRAP:A.step===3?TEST:NAME,cur=()=>set()[st.round];
/* the option order turns each round, so the right answer is not always in the same place */
const turn=list=>{const k=st.round%list.length;return[...list.slice(k),...list.slice(0,k)]};
/* ---------- scene 0: name the link ---------- */
function linkWords(){const it=NAME[st.round];return it?turn([it[2],...it[3]]):[]}
function pickLink(j){const it=NAME[st.round];if(!it)return;const w=linkWords()[j];
 if(w===it[2]){st.round++;return say(`Yes! ${line(it[0],w,it[1])}.`)}say(`${line(it[0],w,it[1])}? No! Try another.`,true)}
/* ---------- scenes 1 and 2: same link, new pair ---------- */
function miss(tag,it,x){const [a,,link,cc]=it;let m=`${line(cc,link,x)}? No! Say it and check.`;
 if(tag==='goes')m=`${cap(art(cc))} and ${art(x)} go together. But ${line(cc,link,x).toLowerCase()}? No! Find the same link.`;
 if(tag==='looks')m=`That looks like the ${word(cc)}, but looking the same is not the link. ${line(it[0],link,it[1])}. ${cap(art(cc))} ${link} what?`;
 if(tag==='copy')m=`That one goes with the ${word(a)}. Now find what ${art(cc)} ${link}.`;return m}
function choose(j){const it=cur();if(!it)return;const [key,tag]=turn(it[4])[j];
 if(tag==='ok'){st.round++;st.drop=null;return say(`Yes! ${line(it[3],it[2],key)}.`)}st.drop=null;say(miss(tag,it,key),true)}
/* ---------- scene 3: test every card ---------- */
function tryCard(j){const it=TEST[st.round];if(!it)return;const [key,yes]=turn(it[4])[j];st.tried.add(key);
 const t=`${line(it[3],it[2],key)}? ${yes?'Yes!':'No!'}`;if(st.tried.size<4)return say(t+` ${4-st.tried.size} more to test.`,!yes);
 const right=it[4].find(o=>o[1])[0];st.round++;st.tried=new Set();say(`${t} All tested: ${line(it[3],it[2],right).toLowerCase()}.`)}
/* ---------- scene 4: make pairs ---------- */
const animal=k=>['bird','dog','spider'].includes(k),isPair=(x,y,list)=>list.some(([a,b])=>(a===x&&b===y)||(a===y&&b===x));
function tapCard(i){const k=MAKE.cards[i];if(st.made.some(p=>p.includes(k)))return say(`The ${word(k)} is already in a pair.`);
 if(st.first==null){st.first=i;return say(`${cap(word(k))}. Now tap ${animal(k)?'where it lives':'who lives there'}.`)}
 const f=MAKE.cards[st.first];st.first=null;if(f===k)return say('Picked again, so that card is let go.');
 const [an,other]=animal(f)?[f,k]:[k,f];
 if(isPair(f,k,MAKE.pairs)){st.made.push([an,other]);return say(`Yes! ${line(an,'lives in',other)}. ${3-st.made.length?`${3-st.made.length} more.`:'All three made.'}`)}
 if(isPair(f,k,MAKE.eats))return say(`${cap(art(an))} eats ${art(other)}. That is a different link. Find where it lives.`,true);
 if(!animal(f)&&!animal(k))return say('Those are two homes or foods. Pick an animal, then where it lives.',true);
 say(`${line(an,'lives in',other)}? No!`,true)}
/* ---------- drawing ---------- */
function card(r,key,ring,fill,lw){A.paint.rrect(r.x,r.y,r.w,r.h,14);g().fillStyle=fill||tone('card');g().fill();g().strokeStyle=ring||tone('line');g().lineWidth=lw||2;g().stroke();
 if(key){const s=Math.min(r.w,r.h-24);P.pic(g(),key,r.x+r.w/2,r.y+(r.h-22)/2+2,s,A.col.dark);write(word(key),r.x+r.w/2,r.y+r.h-13,A.narrow?13:15,tone('ink'),'center')}}
function write(t,x,y,px,cl,al,wt){g().font=`${wt||800} ${px}${FONT}`;g().fillStyle=cl||tone('ink');g().textAlign=al||'left';g().textBaseline='middle';g().fillText(t,x,y)}
function lines(t,w,px){const out=[''];g().font=`800 ${px}${FONT}`;t.split(' ').forEach(wd=>{const l=out[out.length-1],n=l?l+' '+wd:wd;if(l&&g().measureText(n).width>w)out.push(wd);else out[out.length-1]=n});return out}
function arrow(x0,x1,y,label){g().strokeStyle=tone('link');g().lineWidth=3;g().beginPath();g().moveTo(x0,y);g().lineTo(x1-8,y);g().stroke();g().fillStyle=tone('link');g().beginPath();g().moveTo(x1,y);g().lineTo(x1-12,y-7);g().lineTo(x1-12,y+7);g().closePath();g().fill();
 if(label)lines(label,x1-x0+10,A.narrow?13:15).forEach((t,i,a)=>write(t,(x0+x1)/2,y-14-(a.length-1-i)*16,A.narrow?13:15,tone('link'),'center'))}
function over(){const s=A.step;if(s===4)return st.made.length===3;if(s>4)return false;return st.round>=set().length}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<5&&over(),t=s===5?'Challenge: find the same link.':ok?DONE[s]:HEAD[s],L=lines(t,A.W-36,px),h=L.length*(px+6)+12;
 A.paint.rrect(8,6,A.W-16,h,12);g().fillStyle=ok?tone('yesbg'):tone('card');g().fill();g().strokeStyle=ok?tone('yes'):tone('line');g().lineWidth=ok?3:1.5;g().stroke();
 L.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(st.msg&&!ok&&s<5){lines(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,px-2,st.bad?tone('oops'):tone('yes'),'left',700);y+=px+3});y+=2}return y}
/* a row: picture, arrow with the link, picture or a ? box */
function pairRow(y,a,link,b,size,qbox){const gap=A.W-24-2*size,x1=12+size,x2=A.W-12-size;card({x:12,y,w:size,h:size+20},a);arrow(x1+8,x2-8,y+size/2+16,link);
 const r={x:x2,y,w:size,h:size+20};if(b)card(r,b);else{card(r,null,tone('q'),tone('qbg'),3);write('?',r.x+size/2,r.y+r.h/2,40,tone('q'),'center');if(qbox)spots.push({kind:'box',...r})}return gap}
function allDone(y,text){write('All done ✓',A.W/2,y+20,20,tone('yes'),'center');lines(text,A.W-28,A.narrow?16:18).forEach((t,j)=>write(t,A.W/2,y+56+j*26,A.narrow?16:18,tone('ink'),'center'))}
function nameScene(y){if(st.round>=NAME.length)return allDone(y,DONE[0]);const it=NAME[st.round],sz=Math.min(110,(A.W-24)/3.4);pairRow(y+6,it[0],'?',it[1],sz);
 const bh=A.narrow?58:62,y0=y+sz+50;linkWords().forEach((w,j)=>{const r={x:24,y:y0+j*(bh+12),w:A.W-48,h:bh};card(r,null,tone('link'),tone('linkbg'),3);write(w,A.W/2,r.y+bh/2,A.narrow?21:23,tone('link'),'center');spots.push({kind:'link',j,...r})});
 write(`${st.round+1} of ${NAME.length}`,A.W-12,A.H-14,14,tone('mute'),'right',700)}
/* option cards under the two pair rows: as big as fits, 2 columns on phones and 4 on wider screens */
function grid(y0,n){const cols=A.narrow?2:4,gp=12,rows=Math.ceil(n/cols),room=A.H-y0-10,ow=Math.max(64,Math.min(130,(A.W-24-gp*(cols-1))/cols,(room-gp*rows)/rows-18)),oh=ow+18,oy=A.H-rows*(oh+gp)-4;
 return j=>({x:(A.W-(cols*ow+(cols-1)*gp))/2+(j%cols)*(ow+gp),y:oy+(j/cols|0)*(oh+gp),w:ow,h:oh})}
function pairScene(y){const list=set(),it=list[st.round];if(!it)return allDone(y,DONE[A.step]);const sz=Math.min(100,(A.W-24)/3.8);
 pairRow(y+4,it[0],it[2],it[1],sz);pairRow(y+sz+34,it[3],it[2],null,sz,true);const opts=turn(it[4]),at=grid(y+2*sz+64,opts.length);
 opts.forEach(([key],j)=>{if(held&&held.z.j===j&&held.x!=null)return;const r=at(j);card(r,key);spots.push({kind:'opt',j,...r})});
 if(held&&held.x!=null){const key=opts[held.z.j][0],r=at(held.z.j);card({x:held.x-r.w/2,y:held.y-r.h/2,w:r.w,h:r.h},key,tone('q'),null,3.5)}write(`${st.round+1} of ${list.length}`,A.W/2,y+sz+28,13,tone('mute'),'center',700)}
function testScene(y){const it=TEST[st.round];if(!it)return allDone(y,DONE[3]);const sz=Math.min(100,(A.W-24)/3.8);pairRow(y+4,it[0],it[2],it[1],sz);pairRow(y+sz+34,it[3],it[2],null,sz);
 const opts=turn(it[4]),at=grid(y+2*sz+64,opts.length);
 opts.forEach(([key,yes],j)=>{const r=at(j),done=st.tried.has(key);
  card(r,key,done?(yes?tone('yes'):tone('no')):tone('line'),done?(yes?tone('yesbg'):tone('nobg')):null,done?3.5:2);if(done)write(yes?'✓':'✗',r.x+r.w-16,r.y+18,22,yes?tone('yes'):tone('no'),'center');spots.push({kind:'test',j,...r})})}
function makeScene(y){const cols=4,gp=10,cw=Math.min(130,(A.W-24-gp*3)/cols),ch=cw+20,y0=y+10;
 MAKE.cards.forEach((k,i)=>{const r={x:(A.W-(cols*cw+3*gp))/2+(i%cols)*(cw+gp),y:y0+(i/cols|0)*(ch+gp),w:cw,h:ch},used=st.made.some(p=>p.includes(k)),sel=st.first===i;
  card(r,k,used?tone('yes'):sel?tone('q'):tone('line'),used?tone('yesbg'):sel?tone('qbg'):null,used||sel?3.5:2);spots.push({kind:'make',i,...r})});
 const py=y0+2*(ch+gp)+18;write('Pairs that share the link “lives in”:',12,py,A.narrow?15:17,tone('mute'),'left',700);
 st.made.forEach(([a,b],j)=>write(`✓ ${line(a,'lives in',b)}`,12,py+30+j*28,A.narrow?16:18,tone('yes'),'left'))}
function chalScene(y){const Q=QS[qi%QS.length]||QS[0],d=Q.d,sz=Math.min(110,(A.W-24)/3.6),mid=y+(A.H-y)/2;
 if(d.length===3){pairRow(mid-sz-24,d[0],'',d[1],sz);pairRow(mid+12,d[2],'',null,sz)}else pairRow(mid-sz/2-10,d[0],'',d[1],sz)}
function paint(){spots=[];g().fillStyle=tone('bg');g().fillRect(0,0,A.W,A.H);const y=top();[nameScene,pairScene,pairScene,testScene,makeScene,chalScene][A.step](y);A.fx.draw(g())}
/* ---------- pointer: drag a picture to the ? box, or tap ---------- */
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(q=>hit(p,q));if(!z)return false;held={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!held||held.z.kind!=='opt')return;if(held.x==null&&Math.hypot(p.x-held.x0,p.y-held.y0)<10)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){const h=held;held=null;if(!h)return;const z=h.z;
 if(h.x!=null){const box=spots.find(q=>q.kind==='box'&&hit(p,q));A.redraw();return box?choose(z.j):say('Drop the picture on the ? box.',true)}
 if(z.kind==='link')return pickLink(z.j);if(z.kind==='opt')return choose(z.j);if(z.kind==='box')return say('Drag a picture here, or tap one.');if(z.kind==='test')return tryCard(z.j);if(z.kind==='make')return tapCard(z.i)}
/* ---------- buttons for everything the canvas does ---------- */
function twins(){if(!bar)return;bar.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(s===0)linkWords().forEach((w,j)=>add(w,()=>pickLink(j)));
 if((s===1||s===2)&&cur())turn(cur()[4]).forEach(([k],j)=>add(word(k),()=>choose(j)));
 if(s===3&&cur())turn(cur()[4]).forEach(([k],j)=>add(`Test: ${word(k)}`,()=>tryCard(j)));
 if(s===4)MAKE.cards.forEach((k,i)=>add(word(k),()=>tapCard(i)));add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){const T={goes:'It goes with it, but it does not have the same link. Say the sentence and check.',looks:'Looking the same is not the link. Say the link sentence with it.',
 copy:'That is the answer for the first pair. Find the one for the new thing.',first:'The first card is not always right. Test each one with the sentence.',silly:'A dog does not live in a bone, on any day. Say it and check.'};return T[tag]||'Say the link sentence with each picture to check.'}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],order=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');order.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>reply(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;held=null;for(const k in st)delete st[k];Object.assign(st,{round:0,msg:null,bad:false,tried:new Set(),first:null,made:[],drop:null,check:()=>{}})}
function open(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&over()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};twins();A.redraw()}
/* Show me: the right moves, one by one */
function show(i){STEPS[i].go();const t=gen,moves=[];
 if(i===0)NAME.forEach((it,r)=>moves.push(()=>pickLink(linkWords().indexOf(it[2]))));
 if(i===1||i===2)(i===1?PAIR:TRAP).forEach(()=>moves.push(()=>choose(turn(cur()[4]).findIndex(o=>o[1]==='ok'))));
 if(i===3)TEST.forEach(()=>[0,1,2,3].forEach(j=>moves.push(()=>tryCard(j))));
 if(i===4)MAKE.pairs.forEach(([a,b])=>moves.push(()=>tapCard(MAKE.cards.indexOf(a)),()=>tapCard(MAKE.cards.indexOf(b))));
 moves.forEach((f,k)=>setTimeout(()=>{if(t===gen)f()},(k+1)*320))}
const STEPS=[
{h:'What is the link?',p:'Two things can be linked. Say the link as a sentence: a bird lives in a nest.',task:'Find 4 links',show:()=>show(0),go:()=>open(0)},
{h:'Same link, new pair',p:'Bird and nest. Dog and ...? Find the thing with the same link: where does a dog live?',
 predict:{q:'Bird and nest. Dog and ...? Dogs love bones. Is the bone the answer?',opts:['Yes: a dog and a bone go together','No: find where a dog lives'],ans:1},task:'Finish 3 pairs',show:()=>show(1),go:()=>open(1)},
{h:'Looks the same? Careful!',p:'A picture that looks just like the new thing is a trap. Find the one with the same link.',
 predict:{q:'Ice melts into water. What does a snowman melt into?',opts:['Another snowman: it looks the same','A puddle: it melts, like the ice'],ans:1},task:'Finish 2 melting pairs',show:()=>show(2),go:()=>open(2)},
{h:'Say it to test it',p:'Put each card into the link sentence. Only one makes a true sentence.',task:'Test every card, 2 times',show:()=>show(3),go:()=>open(3)},
{h:'Make your own pairs',p:'Use one link, lives in, to make new pairs.',task:'Make 3 pairs',show:()=>show(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.8,tall:1.85,draw:()=>paint(),onStep:Z=>{chal.hidden=Z.step!==5;bar.hidden=Z.step===5;twins()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Picture buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});twins()}}).start()})})();
