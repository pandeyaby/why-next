/* Flagship – Hearing the middle sound: cat, cot, cut (English phonics, ages 4-5). Five scenes and a challenge:
   a word is a sound sandwich, and the filling is the middle sound you can stretch; swap the filling of p_n to make pan,
   pen and pin; sort map and mop (same ends, different middles) by middle sound; pick the middle sound, not the middle
   letter, in d-u-ck, b-oa-t and sh-i-p; and find the odd one out when /e/ and /i/ sit side by side.
   Not flaglastsnd (final sound), flagallit (first sound), flagrime (onset swap) or flagsegbox (all sounds for
   spelling). Pictures and data: midsnd_art.js. */
(()=>{const M=MDKIT,{SANDWICH,FRAME,TILES,MAKES,TARGETS,BOXES,CARDS,SAY,LETTERS,ODD,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=M;
/* the slip behind a wrong challenge answer */
function slip(tag){let m='Say the word slowly and stretch the middle: caaat.';
 if(tag==='first')m='That is the first sound, the top of the sandwich. The middle sound comes next.';
 if(tag==='last')m='That is the last sound, the bottom of the sandwich. The middle sound comes before it.';
 if(tag==='letter')m='Listen, do not count letters. The middle letter is not always the middle sound.';
 if(tag==='two')m='O and a together make one sound, /oa/. Boat has three sounds: b-oa-t.';
 if(tag==='close')m='Peg has /e/, like egg. Pig has /i/, like in. They are close, so listen with care.';
 if(tag==='same')m='The ends match, but the middle sound is different, so it is a different word.';
 if(tag==='order')m='Keep the first and last sounds where they are. Only the middle sound changes.';
 if(tag==='name')m='Use the sound, not the letter name. Cat has the short sound /a/, as in apple.';
 return m}
VIS.reg('flagmidsnd',c=>{c.fig.classList.add('young');
let A,bar,chal,q=-1,epoch=0,grab=null,spots=[];const st={};
const SCENES=['stretch','swap','sort','letters','odd','quiz'];
const within=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const ORDER=[[2,0,1],[1,2,0],[0,1,2]];
/* show and speak the result of an action, then redraw and test the goal */
function flash(msg,bad){Object.assign(st,{msg,bad:!!bad});A.sound[bad?'miss':'pop']();c.say(msg);A.cv.setAttribute('aria-label',msg);ctlFill();A.redraw();st.test()}
/* scene 1: stretch the filling, then pick the middle sound (j = 0 first, 1 middle, 2 last) */
function stretch(){if(!SANDWICH[st.w])return;st.pull=0;A.tween(st,{pull:1},450,'out');c.say(SAY[SANDWICH[st.w].w].replace(/-(\w+)-/,(x,v)=>'-'+v+v+v+'-'))}
function pickMid(j){const W=SANDWICH[st.w];if(!W)return;
 if(j!==1){st.wrong=j;return flash(j===0?`/${W.s[0]}/ is the top of the sandwich, the first sound. Find the filling.`:`/${W.s[2]}/ is the bottom of the sandwich, the last sound. Find the filling.`,true)}
 st.w++;st.pull=0;st.wrong=null;flash(`Yes! ${W.s.join('-')} has /${W.s[1]}/ in the middle.`,false)}
/* scene 2: put vowel v in the gap of p _ n */
function putTile(v){st.slot=v;const w=MAKES[v];
 if(!w){st.wrong=v;return flash(`p-${v}-n is not a word we know. Try another middle sound.`,true)}
 st.wrong=null;if(!st.made.includes(w))st.made.push(w);flash(`p-${v}-n makes ${w}. Only the middle sound changed.`,false)}
/* scene 3: put card i in box b */
const firstLeft=()=>CARDS.findIndex((x,i)=>st.box[i]==null);
function boxIt(i,b){if(i<0||st.box[i]!=null)return;const [w,right]=CARDS[i];
 if(b!==right){st.wrong=i;return flash(w==='mop'||w==='map'?`Map and mop start and end the same. Listen to the middle: ${SAY[w]} has /${BOXES[right]}/.`:`Say it slowly: ${SAY[w]}. The middle sound is /${BOXES[right]}/.`,true)}
 st.box[i]=b;st.chosen=null;st.wrong=null;flash(`${SAY[w]}: /${BOXES[b]}/ in the middle.`,false)}
/* scene 4: choose option o for the current word */
function pickLetter(o){const W=LETTERS[st.li];if(!W)return;const [shown,tag]=W.opts[o];
 if(tag!=='ok'){st.wrong=o;const m=tag==='letter'?`${shown} is a middle letter, but listen: ${SAY[W.w]}. The middle sound is /${W.opts[0][0]}/.`:tag==='two'?`O and a make one sound here: ${SAY[W.w]}.`:`/${shown}/ is at the ${tag==='last'?'end':'start'}. Listen for the middle: ${SAY[W.w]}.`;return flash(m,true)}
 st.li++;st.wrong=null;flash(`Yes: ${SAY[W.w]}, with /${shown}/ in the middle.`,false)}
/* scene 5: tap picture i as the odd one out */
function oddOut(i){const G=ODD[st.oi];if(!G)return;
 if(i!==G.odd){st.wrong=i;const w=G.set[i];return flash(`${SAY[w]} has /${G.mid[i]}/ in the middle, like ${G.set.find((x,n)=>n!==i&&n!==G.odd)}. Find the one that is different.`,true)}
 st.oi++;st.wrong=null;flash(`Yes: ${SAY[G.set[i]]} has /${G.mid[i]}/. The other two have /${G.mid[(i+1)%3]}/.`,false)}
/* ---------- drawing ---------- */
const night=()=>A.col.dark,ink=()=>night()?PALE:INK;
function panel(b,kind){const g=A.ctx,n=night(),fill={bad:n?'#450a0a':'#fee2e2',good:n?'#14532d':'#dcfce7',sel:n?'#172554':'#dbeafe'};
 g.fillStyle=fill[kind]||(n?'#1e293b':'#ffffff');M.path(g,b.x,b.y,b.w,b.h,12);g.fill();g.lineWidth=kind?3:1.5;g.strokeStyle=kind==='bad'?BAD:kind==='good'?OK:kind==='sel'?PICK:RULE;g.stroke()}
function word(t,x,y,px,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function topLine(t,won){const g=A.ctx,n=night(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,lines=M.wrap(g,t,A.W-40,f),h=lines.length*px*1.3+16;
 panel({x:10,y:8,w:A.W-20,h},won?'good':'');g.font=f;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';lines.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(st.msg&&!won){const f2=`700 ${px-1}${FONT}`,ms=M.wrap(g,st.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=st.bad?(n?'#fca5a5':BAD):(n?'#86efac':OK);ms.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ms.length*(px+3)+6}
 return y}
function grid(n,per,y0,y1,cap){const rows=Math.ceil(n/per),gap=10,w=(A.W-20-gap*(per-1))/per,h=Math.min(cap||999,(y1-y0-gap*(rows-1))/rows);return Array.from({length:n},(_,i)=>({x:10+(i%per)*(w+gap),y:y0+Math.floor(i/per)*(h+gap),w,h}))}
const DRAW={
 stretch(y){const W=SANDWICH[st.w],g=A.ctx;if(!W){const rs=grid(3,3,y+4,A.H-12,200);SANDWICH.forEach((x,i)=>{panel(rs[i],'good');M.pic(g,x.w,rs[i].x+rs[i].w/2,rs[i].y+rs[i].h*.38,Math.min(rs[i].w,rs[i].h)*.5);word(x.s.join('-'),rs[i].x+rs[i].w/2,rs[i].y+rs[i].h*.78,A.narrow?18:22)});return}
  const ps=Math.min(110,(A.H-y)*.2);M.pic(g,W.w,A.W/2,y+ps*.6,ps);const bw=Math.min(220,A.W*.55),bh=Math.min(54,(A.H-y)*.1),x0=A.W/2-bw/2;let yy=y+ps*1.25;
  const slab=(t,col,wide,b)=>{const w=bw*wide,r={x:A.W/2-w/2,y:yy,w,h:bh};g.fillStyle=col;M.path(g,r.x,r.y,r.w,r.h,bh/2.4);g.fill();g.fillStyle=INK;g.font=`800 ${A.narrow?24:28}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,A.W/2,yy+bh/2);yy+=bh+6;return r};
  slab(W.s[0],'#fcd34d',1);const mid=slab(st.pull>.2?W.s[1].repeat(2+Math.round(st.pull*3)):W.s[1],'#86efac',.62+st.pull*.5);slab(W.s[2],'#fcd34d',1);spots.push({...mid,fill:1});void x0;
  word(st.pull>.2?'Hear the long middle sound?':'Drag the filling to stretch it',A.W/2,yy+8,A.narrow?14:15,700);
  grid(3,3,yy+24,A.H-12,84).forEach((r,n)=>{const j=ORDER[st.w][n];panel(r,st.wrong===j?'bad':'');word(W.s[j],r.x+r.w/2,r.y+r.h/2,30);spots.push({...r,act:()=>pickMid(j)})})},
 swap(y){const g=A.ctx,w=MAKES[st.slot],ps=Math.min(120,(A.H-y)*.24),sz=Math.min(78,(A.W-60)/3.4);
  if(w)M.pic(g,w,A.W/2,y+ps*.6,ps);else word(st.slot?'not a word':'?',A.W/2,y+ps*.6,A.narrow?20:24);
  const fy=y+ps*1.3,x0=A.W/2-(sz*3+16)/2;[FRAME[0],st.slot||'',FRAME[1]].forEach((t,i)=>{const r={x:x0+i*(sz+8),y:fy,w:sz,h:sz};panel(r,i===1?(grab&&within(grab,r)?'sel':st.slot&&!w?'bad':st.slot?'good':''):'');word(t,r.x+sz/2,r.y+sz/2,38);if(i===1)spots.push({...r,gap:1})});
  const ty=fy+sz+22;grid(4,4,ty,ty+sz,sz).forEach((r,i)=>{const v=TILES[i];let b=r;if(grab&&grab.v===v)b={...r,x:grab.x-r.w/2,y:grab.y-r.h/2};panel(b,'sel');word(v,b.x+b.w/2,b.y+b.h/2,34);if(!grab)spots.push({...r,tile:v})});
  const gy=ty+sz+18,gs=grid(3,3,gy,A.H-12,110);TARGETS.forEach((t,i)=>{const r=gs[i],got=st.made.includes(t);panel(r,got?'good':'');g.globalAlpha=got?1:.35;M.pic(g,t,r.x+r.w/2,r.y+r.h*.42,Math.min(r.w,r.h)*.5);g.globalAlpha=1;word(got?t+' \u2713':t,r.x+r.w/2,r.y+r.h-16,A.narrow?16:18)})},
 sort(y){const g=A.ctx,bh=Math.min(120,(A.H-y)*.26),bx=grid(2,2,y+4,y+4+bh,bh);
  bx.forEach((r,b)=>{panel(r,grab&&within(grab,r)?'sel':'');word(`Middle /${BOXES[b]}/`,r.x+r.w/2,r.y+16,A.narrow?16:18);
   CARDS.forEach(([w],i)=>{if(st.box[i]!==b)return;const n=CARDS.slice(0,i).filter((x,k)=>st.box[k]===b).length;M.pic(g,w,r.x+r.w*(n+.5)/3,r.y+r.h*.62,Math.min(r.w/3.3,r.h*.48))});spots.push({...r,bin:b})});
  grid(6,3,y+bh+18,A.H-12,140).forEach((r,i)=>{if(st.box[i]!=null)return;const w=CARDS[i][0];let b=r;if(grab&&grab.i===i)b={...r,x:grab.x-r.w/2,y:grab.y-r.h/2};
   panel(b,st.wrong===i?'bad':st.chosen===i?'sel':'');M.pic(g,w,b.x+b.w/2,b.y+b.h*.42,Math.min(b.w,b.h)*.52);word(w,b.x+b.w/2,b.y+b.h-16,A.narrow?16:18);if(!grab)spots.push({...r,card:i})})},
 letters(y){const g=A.ctx,W=LETTERS[st.li];if(!W){const rs=grid(3,1,y+4,A.H-12,90);LETTERS.forEach((x,i)=>{panel(rs[i],'good');M.pic(g,x.w,rs[i].x+rs[i].h*.6,rs[i].y+rs[i].h/2,rs[i].h*.7);
   const bw=Math.min(66,(rs[i].w-rs[i].h*1.3)/3);x.boxes.forEach((t,j)=>{const q={x:rs[i].x+rs[i].h*1.25+j*(bw+6),y:rs[i].y+10,w:bw,h:rs[i].h-20};g.strokeStyle=j===1?OK:ink();g.lineWidth=j===1?3:2;g.strokeRect(q.x,q.y,q.w,q.h);word(t,q.x+q.w/2,q.y+q.h/2,22)})});return}
  const ps=Math.min(110,(A.H-y)*.22);M.pic(g,W.w,A.W/2,y+ps*.6,ps);const lw=Math.min(62,(A.W-60)/4.6),lx=A.W/2-(lw*4+18)/2,ly=y+ps*1.25;
  W.letters.forEach((t,i)=>{const r={x:lx+i*(lw+6),y:ly,w:lw,h:lw};panel(r,'');word(t,r.x+lw/2,r.y+lw/2,30,700)});
  word('Letters, not sounds. Listen!',A.W/2,ly+lw+18,A.narrow?15:16,700);
  grid(3,3,ly+lw+38,A.H-12,84).forEach((r,n)=>{const o=ORDER[st.li][n];panel(r,st.wrong===o?'bad':'');word(W.opts[o][0],r.x+r.w/2,r.y+r.h/2,A.narrow?22:28);spots.push({...r,act:()=>pickLetter(o)})})},
 odd(y){const G=ODD[st.oi];if(!G){const g=A.ctx;const rs=grid(3,1,y+4,A.H-12,96);ODD.forEach((G2,i)=>{panel(rs[i],'good');G2.set.forEach((w,j)=>{const cx=rs[i].x+rs[i].w*(j+.5)/3;M.pic(g,w,cx,rs[i].y+rs[i].h*.38,rs[i].h*.48);word(`/${G2.mid[j]}/`,cx,rs[i].y+rs[i].h-14,A.narrow?16:18,j===G2.odd?900:600)})});return}
  grid(3,3,y+4,A.H-12,220).forEach((r,i)=>{const w=G.set[i];panel(r,st.wrong===i?'bad':'');M.pic(A.ctx,w,r.x+r.w/2,r.y+r.h*.4,Math.min(r.w,r.h)*.6);word(SAY[w],r.x+r.w/2,r.y+r.h-22,A.narrow?16:19);spots.push({...r,act:()=>oddOut(i)})});
  word(`Set ${st.oi+1} of ${ODD.length}`,A.W/2,A.H-6,12,700)}};
const FINISHED={stretch:()=>st.w>=SANDWICH.length,swap:()=>TARGETS.every(t=>st.made.includes(t)),sort:()=>firstLeft()<0,letters:()=>st.li>=LETTERS.length,odd:()=>st.oi>=ODD.length};
const ASKING={stretch:'Which sound is the filling, in the middle?',swap:'Put a sound in the middle. Make pan, pen and pin.',sort:'Which box? Listen to the middle sound.',letters:'Which sound is in the middle?',odd:'Which one has a different middle sound?'};
function paint(){const g=A.ctx,k=SCENES[A.step];spots=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=topLine('Challenge: listen for the middle',1);grid(3,3,y+8,A.H-12,130).forEach((r,i)=>{panel(r,'');M.pic(g,['cat','pin','duck'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.6)});return}
 const won=FINISHED[k]();DRAW[k](topLine(won?DONE[A.step]:ASKING[k],won));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const s=[...spots].reverse().find(b=>within(p,b));if(!s)return false;
 if(s.fill){grab={fill:1,x:p.x,x0:p.x,y0:p.y};return true}
 if(s.tile){grab={v:s.tile,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(s.card!=null){grab={i:s.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(s.bin!=null){boxIt(st.chosen!=null?st.chosen:firstLeft(),s.bin);return false}
 if(s.act)s.act();return false}
function move(p){if(!grab)return;if(grab.fill){st.pull=Math.max(0,Math.min(1,Math.abs(p.x-grab.x0)/90));A.redraw();return}grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){if(!grab)return;const h=grab;grab=null;A.redraw();const tap=Math.hypot(p.x-h.x0,p.y-(h.y0||p.y))<=12;
 if(h.fill){if(tap)stretch();else c.say(SAY[SANDWICH[st.w]?SANDWICH[st.w].w:'pig']);return}
 if(h.v){if(tap||spots.some(b=>b.gap&&within(p,b)))putTile(h.v);return}
 if(tap){st.chosen=h.i;return flash(`Say ${CARDS[h.i][0]} slowly. Now tap a box.`,false)}
 const b=spots.find(s=>s.bin!=null&&within(p,s));if(b)boxIt(h.i,b.bin)}
/* ---------- buttons for every action ---------- */
function ctlFill(){if(!bar)return;bar.innerHTML='';const k=SCENES[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(k==='stretch'&&SANDWICH[st.w]){const W=SANDWICH[st.w];add('Stretch the middle',stretch);ORDER[st.w].forEach(j=>add(`Middle sound: ${W.s[j]}`,()=>pickMid(j)))}
 if(k==='swap')TILES.forEach(v=>add(`Put ${v} in the middle`,()=>putTile(v)));
 if(k==='sort'){const i=st.chosen!=null?st.chosen:firstLeft();if(i>=0)BOXES.forEach((v,b)=>add(`Put ${CARDS[i][0]} in middle /${v}/`,()=>boxIt(i,b)))}
 if(k==='letters'&&LETTERS[st.li])ORDER[st.li].forEach(o=>add(`Middle sound: ${LETTERS[st.li].opts[o][0]}`,()=>pickLetter(o)));
 if(k==='odd'&&ODD[st.oi])ODD[st.oi].set.forEach((w,i)=>add(`Odd one out: ${w}`,()=>oddOut(i)))}
/* ---------- challenge ---------- */
function quizNext(){q++;const Q=ASKS[q%ASKS.length],rot=q%3,list=[[Q.a,'ok'],...Q.o],opts=list.slice(rot).concat(list.slice(0,rot));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;const row=chal.querySelector('.fl-pick');
 opts.forEach(([label,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,label).onclick=()=>quizPick(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function quizPick(tag,a){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const ok=tag==='ok',fb=chal.querySelector('.fl-fb');ok?A.win():A.sound.miss();
 const text=ok?`Yes: ${a}.`:slip(tag);fb.innerHTML=`${ok?'\u2713':'\u2717'} ${text} <button type="button" class="linkish">Next one \u2192</button>`;fb.querySelector('button').onclick=quizNext;c.say(text)}
/* ---------- steps ---------- */
function wipe(){epoch++;grab=null;Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,{w:0,pull:0,slot:null,made:[],box:{},chosen:null,li:0,oi:0,wrong:null,msg:null,bad:false,test:()=>{}})}
function begin(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENES[i];
 st.test=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};ctlFill();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'A sound sandwich',p:INTRO[0],task:'Find the middle sound in pig, jam and bus',
 show:()=>auto(0,[stretch,()=>pickMid(0),()=>pickMid(1),stretch,()=>pickMid(1),stretch,()=>pickMid(1)],600),go:()=>begin(0)},
{h:'Swap the middle',p:INTRO[1],predict:{q:'This is a pin: p-i-n. Change the middle sound to /a/. What do you get?',opts:['A pan','Still a pin','A nip'],ans:0},task:'Make pan, pen and pin',
 show:()=>auto(1,[()=>putTile('o'),()=>putTile('a'),()=>putTile('e'),()=>putTile('i')],700),go:()=>begin(1)},
{h:'Sort by the middle',p:INTRO[2],predict:{q:'Map and mop both start with /m/ and end with /p/. Do they go in the same box?',opts:['Yes: the ends match','No: the middle sound is different'],ans:1},task:'Sort all six pictures',
 show:()=>auto(2,[()=>boxIt(1,0),()=>boxIt(0,0),()=>boxIt(1,1),()=>boxIt(2,0),()=>boxIt(3,1),()=>boxIt(4,0),()=>boxIt(5,1)],580),go:()=>begin(2)},
{h:'Sound, not letter',p:INTRO[3],predict:{q:'Duck has four letters: d, u, c, k. Which sound is in the middle?',opts:['/c/, the middle letter','/u/'],ans:1},task:'Find the middle sound in duck, boat and ship',
 show:()=>auto(3,[()=>pickLetter(1),()=>pickLetter(0),()=>pickLetter(0),()=>pickLetter(0)],700),go:()=>begin(3)},
{h:'/e/ or /i/?',p:INTRO[4],task:'Find the odd one out in all three sets',show:()=>auto(4,[()=>oddOut(0),()=>oddOut(2),()=>oddOut(2),()=>oddOut(1)],700),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();quizNext()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{chal.hidden=X.step!==5;bar.hidden=X.step===5;ctlFill()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Middle sound lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});ctlFill()}}).start()})})();
