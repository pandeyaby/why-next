/* Flagship – Tall, small and tail letters (English, Handwriting & Transcription, ages 4-7). Five scenes and a
   challenge: tap the four writing lines to learn their names; drag the end of a stick to grow n into h, a into d, a
   into q and v into y; sort d, e, g, k, o and y into tall, small and tail letters; drag floating letters down until
   they sit on the base line (g and j with their tails below it); and find the letter written at the wrong size in
   each of Sam's four words. Not flagforms (letter families by first move), flagcaps (capitals) or flagprewrite.
   Letter strokes, lines and data: tall_art.js. */
(()=>{const K=TLKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,GROW,SORT,SIT,FIX,ASKS,INTRO,ALT,DONE,LINES,kind}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Look at where the letter reaches: the top line (tall), the middle line (small), or below the base line (tail).';
 if(tag==='curly')m='d starts like c, but its stick goes up to the top line, so d is a tall letter.';
 if(tag==='float')m='No letter floats. g\u2019s round body sits on the base line, and only its tail goes below.';
 if(tag==='tall')m='Tall letters go up to the top line: b, d, f, h, k, l and t.';
 return m}
VIS.reg('flagtall',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,gen=0,drag=null,zones=[];const S={};
const SCENE=['lines','grow','sort','sit','fix','quiz'];
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txt=()=>dk()?PALE:INK,yes=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,pick=()=>dk()?'#93c5fd':PICK;
const REACH={tall:'reaches up to the top line',small:'stops at the dashed middle line',tail:'hangs a tail below the base line'};
/* every action: speak it, describe the canvas, redraw, then test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 0: the lines ---------- */
function tapLine(i){const L=LINES[i];S.hi=L.v;S.seen[i]=true;say(`That is ${L.name}. ${L.say}`)}
/* ---------- scene 1: grow a stick ---------- */
const neutral=G=>G.dir==='up'?1:0;
function made(G,t){if(t>=1.5)return G.from==='v'?'v':G.from==='n'?'h':'d';if(t<=-.5)return G.from==='n'?'tailn':G.from==='v'?'y':'q';return G.from}
function setT(t){const G=GROW[S.gi];if(!G)return;S.t=t>=1.5?2:t<=-.5?-1:neutral(G);if(G.from==='v'&&S.t>0)S.t=0;const r=made(G,S.t),where=G.dir==='up'?'up to the top line':'down below the base line';
 if(r===G.to){S.gi++;S.t=null;return say(`Yes! ${G.from} with ${G.from==='v'?'a tail':G.dir==='up'?'a tall stick':'a stick down below the line'} is ${G.to}.`+(S.gi<GROW.length?' Try the next one.':''))}
 if(r===G.from)return say(`Still ${G.from}. The stick must go ${where} to make ${G.to}.`,true);
 if(r==='tailn')return say(`That stick hangs below the line, like a tail. h\u2019s stick goes up to the top line.`,true);
 if(r==='q')return say(`That makes q: its stick hangs below the line. d\u2019s stick goes up to the top line.`,true);
 return say(`That makes d, a tall letter. q\u2019s stick goes down below the base line.`,true)}
/* ---------- scene 2: tall, small or tail? ---------- */
function sortPick(k){const ch=SORT[S.si];if(!ch)return;const right=kind(ch);
 if(k!==right){if(ch==='d'&&k==='small')return say('d starts like c, but its stick goes up to the top line. d is tall.',true);
  return say(`Look again: ${ch} ${REACH[right]}.`,true)}
 S.sorted.push(ch);S.si++;say(`Yes! ${ch} ${REACH[right]}, so it is a ${right} letter.`)}
/* ---------- scene 3: sit on the line ---------- */
function nudge(i,d){const W=SIT[S.wi];if(!W||S.off[i]===0)return;setOff(i,S.off[i]+d)}
function setOff(i,v){const W=SIT[S.wi],ch=W.w[i];v=Math.max(-1,Math.min(2,Math.round(v*2)/2));S.off[i]=v;S.hiL=i;
 if(v===0){if(S.off.every(o=>o===0)){const w=W.w;S.wi++;S.off=SIT[S.wi]?[...SIT[S.wi].off]:[];return say(`Yes! Every letter in ${w} sits on the base line.`+(S.wi<SIT.length?' Now the next word.':''))}
  return say(`Yes! ${ch} sits on the base line.`+(kind(ch)==='tail'?' Its tail hangs below.':''))}
 if(v<0)return say(`Too low! ${ch}\u2019s body sits on the base line, not under it.`,true);
 if(kind(ch)==='tail'&&v===1)return say(`${ch}\u2019s tail is on the line, so ${ch} is floating. Its body sits on the base line and the tail hangs below.`,true);
 say(`${ch} is still floating. Move it down to the base line.`,true)}
/* ---------- scene 4: Sam's words ---------- */
const FIXMSG={hen:'Sam\u2019s h had a short stick, so hen looked like nen. h is tall: up to the top line.',dog:'Sam\u2019s g was floating with its tail on the line. g\u2019s body sits on the base line, and its tail hangs below.',
 lip:'Sam\u2019s l only reached the middle line. l is tall: it goes right up to the top line.',cup:'Sam\u2019s p was floating. p\u2019s body sits on the base line, and its tail hangs below.'};
function check(wi,li){const F=FIX[wi];if(!F||S.fixed[wi])return;const ch=F.w[li];S.tapped=[wi,li];
 if(li!==F.bad)return say(`${ch} in ${F.w} is the right size: it ${REACH[kind(ch)]}. Find the letter that is wrong.`,true);
 S.fixed[wi]=true;say(FIXMSG[F.w])}
/* ---------- drawing ---------- */
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function card(z,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,z.x,z.y,z.w,z.h,14);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,lines=K.wrap(g,S.msg,A.W-32,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?no():yes();lines.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=lines.length*(px+3)+6}
 return y}
/* a word on its own lines, centred at cx; off = per-letter lift; returns each letter's box */
function word(w,cx,base,u,opt={}){const g=A.ctx,ww=K.wordW(w)*u;let x=cx-ww/2;const boxes=[];
 [...w].forEach((ch,i)=>{const dy=opt.off?opt.off[i]:0,col=opt.col?opt.col(i):txt();const M=opt.M&&opt.M(i);const wd=K.glyph(g,ch,x,base,u,col,dy,M);
  boxes.push({x:x-u*.12,y:base-(2.2+dy)*u,w:wd+u*.24,h:3.4*u,i});x+=wd+u*.32});return boxes}
function note(t,y){const g=A.ctx,px=A.narrow?17:21;K.wrap(g,t,A.W-30,`800 ${px}${FONT}`).forEach((r,i)=>text(r,A.W/2,y+i*(px+5),px,yes()))}
const DRAW={
 lines(y){const g=A.ctx,u=Math.min((A.H-y-30)/3.6,A.W/9),base=y+u*2.4,x0=20,x1=A.W-20;K.lines(g,x0,x1,base,u,dk(),S.hi);
  word('hug',A.W/2,base,u);LINES.forEach((L,i)=>{zones.push({x:x0,y:base-L.v*u-u*.35,w:x1-x0,h:u*.7,line:i});if(S.seen[i]&&!A.narrow)text('\u2713',x1-8,base-L.v*u-u*.2,16,yes(),'right')})},
 grow(y){const g=A.ctx,G=GROW[S.gi];const u=Math.min((A.H-y-30)/3.8,A.W/6),base=y+u*2.5;
  if(!G){const uu=Math.min(u*.75,A.W/12);K.lines(g,20,A.W-20,base,uu,dk());word('hdqy',A.W/2,base,uu,{col:()=>yes()});note('A tall stick or a tail makes a new letter.',base+uu*1.6);return}
  S.u=u;K.lines(g,20,A.W-20,base,u,dk());const t=S.t==null?neutral(G):S.t,ww=K.wid(G.from)*u,x=A.W/2-ww/2;K.glyph(g,G.from,x,base,u,txt(),0,K.morph(G,t));
  const hx=G.from==='n'?x+.05*u:G.from==='v'?x+(.44-.2*Math.max(0,Math.min(1,-t)))*u:x+.89*u,hy=base-t*u;g.fillStyle=pick();g.beginPath();g.arc(hx,hy,Math.max(14,u*.2),0,7);g.fill();g.strokeStyle=dk()?'#0f172a':'#fff';g.lineWidth=3;g.stroke();
  zones.push({x:hx-34,y:hy-34,w:68,h:68,handle:1});text(`${G.from} \u2192 ${G.to}?`,24,base-2.45*u,A.narrow?18:22,txt(),'left')},
 sort(y){const g=A.ctx,ch=SORT[S.si],bh=Math.min(84,(A.H-y)*.24),by=A.H-bh-10;
  if(!ch){const cw=(A.W-40)/3,u=Math.min(cw/2.9,(A.H-y-90)/3.6);['tall','small','tail'].forEach((k,i)=>{const x=20+i*cw,base=y+34+u*2.2;text(k==='tall'?'Tall':k==='small'?'Small':'Tail',x+cw/2,y+12,A.narrow?16:19,txt());
    K.lines(g,x+6,x+cw-6,base,u,dk());word(S.sorted.filter(s=>kind(s)===k).join(''),x+cw/2,base,u,{col:()=>yes()})});note('Tall: top line. Small: middle line. Tail: below the line.',y+34+u*3.8);return}
  const u=Math.min((by-y-20)/3.4,A.W/7),base=y+u*2.3;K.lines(g,A.W*.25,A.W*.75,base,u,dk());word(ch,A.W/2,base,u);
  const bw=(A.W-40)/3;['tall','small','tail'].forEach((k,i)=>{const z={x:10+i*(bw+10),y:by,w:bw,h:bh};card(z,'');text(k==='tall'?'Tall':k==='small'?'Small':'Tail',z.x+bw/2,by+bh/2,A.narrow?20:24);zones.push({...z,kind:k})})},
 sit(y){const g=A.ctx,W=SIT[S.wi];const u=Math.min((A.H-y-30)/4.2,A.W/(W?K.wordW(W.w)*1.6+1:8)),base=y+u*3.1;
  if(!W){const uu=Math.min(u,A.W/14);K.lines(g,20,A.W-20,base,uu,dk());word('dog',A.W*.3,base,uu,{col:()=>yes()});word('jam',A.W*.7,base,uu,{col:()=>yes()});note('Bodies on the base line, tails below.',base+uu*1.6);return}
  S.u=u;K.lines(g,20,A.W-20,base,u,dk());const bx=word(W.w,A.W/2,base,u,{off:S.off.map((o,i)=>drag&&drag.i===i?drag.v:o),col:i=>S.off[i]===0?yes():i===S.hiL&&S.bad?no():txt()});
  bx.forEach(b=>{if(S.off[b.i]!==0)zones.push({...b,letter:b.i})})},
 fix(y){const g=A.ctx,cols=A.narrow?1:2,rows=Math.ceil(FIX.length/cols),cw=(A.W-30)/cols,ch=(A.H-y-10)/rows,u=Math.min(ch/3.6,cw/(K.wordW('cup')*1.5+1));
  FIX.forEach((F,i)=>{const cx=15+(i%cols)*cw+cw/2,base=y+Math.floor(i/cols)*ch+u*2.3;K.lines(g,cx-cw/2+8,cx+cw/2-8,base,u,dk());
   const bad=!S.fixed[i];const bx=word(F.w,cx,base,u,{off:[...F.w].map((_,j)=>bad&&j===F.bad&&F.fault==='lift'?1:0),M:j=>bad&&j===F.bad&&F.fault==='short'?(F.w[j]==='h'?[['s',.05,1,0],['h',.05,.85]]:[['s',.18,1,0]]):null,
    col:j=>S.fixed[i]&&j===F.bad?yes():S.tapped&&S.tapped[0]===i&&S.tapped[1]===j&&!S.fixed[i]?no():txt()});if(!S.fixed[i])bx.forEach(b=>zones.push({...b,wi:i,li:b.i}))})}};
const OVER={lines:()=>LINES.every((_,i)=>S.seen[i]),grow:()=>S.gi>=GROW.length,sort:()=>S.si>=SORT.length,sit:()=>S.wi>=SIT.length,fix:()=>FIX.every((_,i)=>S.fixed[i])};
function ask(k){if(k==='lines')return'Tap each of the four lines.';if(k==='grow'){const G=GROW[S.gi];return`Make ${G.to} from ${G.from}: move the dot on the stick.`}
 if(k==='sort')return`Is ${SORT[S.si]} tall, small, or a tail letter?`;if(k==='sit')return`Make every letter in ${SIT[S.wi].w} sit on the base line.`;return'Tap the letter Sam wrote at the wrong size in each word.'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: tall, small and tail letters',1),u=Math.min((A.H-y)/4.5,A.W/10),base=y+u*2.6;K.lines(g,20,A.W-20,base,u,dk());word('hop',A.W/2,base,u);return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: tap a line, a box or a letter; drag a stick end or a floating letter ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.handle){drag={grow:1,y0:p.y,t0:S.t==null?neutral(GROW[S.gi]):S.t};return true}
 if(z.letter!=null){drag={i:z.letter,y0:p.y,v0:S.off[z.letter],v:S.off[z.letter]};return true}
 if(z.line!=null)tapLine(z.line);else if(z.kind)sortPick(z.kind);else if(z.wi!=null)check(z.wi,z.li);return false}
function move(p){if(!drag)return;const u=S.u||40;if(drag.grow){S.t=Math.max(-1.3,Math.min(GROW[S.gi].from==='v'?0:2.3,drag.t0+(drag.y0-p.y)/u))}else drag.v=Math.max(-1,Math.min(2,drag.v0+(drag.y0-p.y)/u));A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;if(d.grow)setT(S.t);else if(Math.abs(d.v-d.v0)<.1)setOff(d.i,d.v0-.5);else setOff(d.i,d.v)}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='lines')LINES.forEach((L,i)=>b(L.name[4].toUpperCase()+L.name.slice(5),()=>tapLine(i)));
 const G=GROW[S.gi];if(k==='grow'&&G){if(G.from!=='v')b('Up to the top line',()=>setT(2));b(G.from==='v'?'Stop at the base line':'Stop at the middle line',()=>setT(G.from==='v'?0:1));b('Down to the tail line',()=>setT(-1))}
 if(k==='sort'&&SORT[S.si])[['tall','Tall'],['small','Small'],['tail','Tail']].forEach(([v,t])=>b(t,()=>sortPick(v)));
 const W=SIT[S.wi];if(k==='sit'&&W)[...W.w].forEach((ch,i)=>{if(S.off[i]!==0){b(`Move ${ch} down`,()=>nudge(i,-.5));b(`Move ${ch} up`,()=>nudge(i,.5))}});
 if(k==='fix')FIX.forEach((F,i)=>{if(!S.fixed[i])[...F.w].forEach((ch,j)=>b(`${F.w}: ${ch}`,()=>check(i,j)))})}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{seen:{},hi:null,gi:0,t:null,si:0,sorted:[],wi:0,off:[...SIT[0].off],hiL:null,fixed:{},tapped:null,msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'The writing lines',p:INTRO[0],task:'Tap all four lines',show:()=>demo(0,[0,1,2,3].map(i=>()=>tapLine(i)),600),go:()=>open(0)},
{h:'Grow a stick',p:INTRO[1],predict:{q:'The first stick of n grows up to the top line. Which letter is it now?',opts:['m','h'],ans:1},task:'Make h, d, q and y',
 show:()=>demo(1,[()=>setT(-1),()=>setT(2),()=>setT(2),()=>setT(-1),()=>setT(-1)],650),go:()=>open(1)},
{h:'Tall, small or tail?',p:INTRO[2],predict:{q:'d starts like c. Is d tall or small?',opts:['Small, like c','Tall'],ans:1},task:'Sort all six letters',
 show:()=>demo(2,[()=>sortPick('small'),()=>sortPick('tall'),()=>sortPick('small'),()=>sortPick('tail'),()=>sortPick('tall'),()=>sortPick('small'),()=>sortPick('tail')],520),go:()=>open(2)},
{h:'Sit on the line',p:INTRO[3],predict:{q:'Where does the round body of g go?',opts:['Up high, so its tail sits on the line','On the base line, with its tail below'],ans:1},task:'Sit dog and jam on the base line',
 show:()=>demo(3,[[0,-.5],[0,-.5],[1,-.5],[2,-.5],[2,-.5],[2,-.5],[0,-.5],[0,-.5],[0,-.5],[1,-.5],[2,-.5],[2,-.5]].map(([i,d])=>()=>nudge(i,d)),330),go:()=>open(3)},
{h:'Fix Sam\u2019s words',p:INTRO[4],task:'Find the wrong letter in all four words',show:()=>demo(4,[()=>check(0,1),()=>check(0,0),()=>check(1,2),()=>check(2,0),()=>check(3,2)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.2,draw:X=>{draw()},onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Letter size lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
