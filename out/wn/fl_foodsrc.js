/* Flagship – Where our food comes from: plants and animals (Science, ages 5-6).
   Five scenes and a challenge: trace cheese, bread and chips back link by link to a cow, wheat and potatoes (the shop,
   bakery and factory are traps); sort six foods by plant or animal; build two food chains that end with me (grass, cow,
   milk; flowers, bee, honey) past shop and fridge cards; match foods that look nothing like their source (fish fingers
   to fish, not chicken); then label the parts of a pizza and fish fingers, which come from both. Not flagrainfood
   (rainforest crops) or flagfarm (wild, farm and pet animals). Data and pictures: foodsrc_art.js. */
(()=>{const K=FDKIT,{TRACE,SELLER,FOODS,BINS,CHAINS,TRAPS,MATCH,DECOY,DISHES,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const SRC=['a plant','an animal'];
/* the reply for each wrong challenge answer */
function whyNot(tag){let m='Think back step by step: what was it before?';
 if(tag==='plant')m='This one comes from an animal. Cheese is made from milk, and honey is made by bees.';
 if(tag==='animal')m='This one comes from a plant. Pasta is made from wheat, and chips from potatoes.';
 if(tag==='shop')m='The shop or the cupboard only keeps it. It came from a plant or an animal first.';
 if(tag==='looks')m='Food can look different from what it was. Fish fingers are made from fish, with crumbs outside.';
 if(tag==='chain')m='The animal eats plants. A cow eats grass, and that helps it make milk.';
 if(tag==='mixed')m='A pizza is made from both: a wheat base and tomatoes from plants, and cheese from milk.';
 return m}
VIS.reg('flagfoodsrc',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,gen=0,held=null,spots=[];const S={};
const PART=['trace','sort','chain','match','mix','quiz'];
const isIn=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say what happened, describe the canvas, repaint, and test the goal */
function say(msg,bad){S.msg=msg;S.bad=!!bad;if(bad)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* scene 1: choose word w as the next link back for the current food */
function trace(w){const T=TRACE[S.tr];if(!T)return;const [right]=T.links[S.li];
 if(w!==right){S.miss=w;return say(SELLER.includes(w)?`${cap(w)} sells it, but it was made from something that grew or lived first.`:`${cap(T.food)} ${S.li?`comes from ${right}`:`is made from ${right}`}, not ${w}.`,true)}
 S.li++;S.miss=null;S.path.push(w);if(S.li<T.links.length)return say(`Yes: ${w}. What was ${w} before?`,false);
 const done=TRACE[S.tr];S.tr++;S.li=0;S.last=[done.food,...S.path];S.path=[];say(`${cap(S.last.join(', then '))}: ${done.food} comes from ${SRC[done.end]}.`,false)}
/* scene 2: food i into box b */
function sortFood(i,b){if(i==null||i<0||S.box[i]!=null)return;const [w,,src,from]=FOODS[i];
 if(b!==src){S.miss=i;return say(`${cap(w)} is made from ${from}, so it comes from ${SRC[src]}.`,true)}
 S.box[i]=b;S.pick=null;S.miss=null;say(`${cap(w)}: from ${SRC[src]} (${from}).`,false)}
const nextFood=()=>FOODS.findIndex((_,i)=>S.box[i]==null);
/* scene 3: add card w to the chain */
const deck=()=>{const ch=CHAINS[S.ch]||[];return [ch[2],ch[3],ch[0],TRAPS[0],ch[1],TRAPS[1]]};
function link(w){const ch=CHAINS[S.ch];if(!ch)return;const want=ch[S.links.length];
 if(w!==want){S.miss=w;return say(TRAPS.includes(w)?`${cap(w)} only keeps food. A food chain starts with a plant.`:w==='me'?'You come at the end: you eat the food last.':S.links.length===0?'A food chain starts with a plant.':`Not yet. What comes straight after ${S.links[S.links.length-1]}?`,true)}
 S.links.push(w);S.miss=null;if(S.links.length<ch.length)return say(`${cap(w)}.`,false);
 S.ch++;S.links=[];say(`${cap(ch.join(', then '))}.`,false)}
/* scene 4: tap a food, then the thing it was before */
function chooseFood(i){if(S.done.includes(i))return;S.sel=i;S.miss=null;say(`${cap(MATCH[i][0])}: now tap what it was before.`,false)}
const ORIG=()=>[MATCH[2][1],DECOY,MATCH[0][1],MATCH[3][1],MATCH[1][1]];
function chooseOrigin(o){if(S.sel==null)return say('Tap a food first.',true);const [f,was]=MATCH[S.sel];
 if(o!==was){S.miss='o:'+o;return say(o===DECOY&&f==='fish fingers'?'Fish fingers are made from fish, such as cod, not chicken.':`${cap(f)} ${f==='chips'?'were':'was'} not ${o}. Think: what is it made from?`,true)}
 S.done.push(S.sel);S.sel=null;S.miss=null;say(`${cap(f)} ${f==='chips'?'were':'was'} ${o}.`,false)}
/* scene 5: pick part j, then plant (0) or animal (1) */
const parts=()=>DISHES.flatMap((d,di)=>d.parts.map(p=>({dish:d.name,di,w:p[0],src:p[1],from:p[2]})));
function choosePart(j){if(S.lab[j]!=null)return;S.sel=j;S.miss=null;say(`The ${parts()[j].w}: plant or animal?`,false)}
function label(v){const j=S.sel!=null?S.sel:parts().findIndex((_,k)=>S.lab[k]==null);if(j<0)return;const P=parts()[j];
 if(v!==P.src){S.miss=j;S.sel=j;return say(`The ${P.w} is made from ${P.from}, which comes from ${SRC[P.src]}.`,true)}
 S.lab[j]=v;S.sel=null;S.miss=null;say(`The ${P.w}: from ${SRC[v]}.`,false)}
/* ---------- drawing ---------- */
const dk=()=>A.col.dark;
function tile(r,state){const g=A.ctx,D=dk();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[state]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.4;g.stroke()}
function label2(t,x,y,w,size,weight){const g=A.ctx,f=`${weight||800} ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=dk()?PALE:INK;g.textAlign='center';g.textBaseline='top';
 rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+4)));return rows.length*(size+4)}
function title(t,won){const g=A.ctx,D=dk(),fs=A.narrow?16:18,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f2=`700 ${fs-1}${FONT}`,r=K.lines(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
const draw=(k,x,y,s)=>K.pic(A.ctx,k,x,y,s);
function slotsRow(n,y,h){const gap=A.narrow?16:26,w=(A.W-20-gap*(n-1))/n;return [...Array(n)].map((_,i)=>({x:10+i*(w+gap),y,w,h}))}
function arrows(rs){const g=A.ctx;g.strokeStyle=dk()?PALE:INK;g.fillStyle=g.strokeStyle;g.lineWidth=2.5;
 for(let i=0;i<rs.length-1;i++){const a=rs[i].x+rs[i].w+2,b=rs[i+1].x-2,y=rs[i].y+rs[i].h/2;g.beginPath();g.moveTo(a,y);g.lineTo(b-5,y);g.stroke();g.beginPath();g.moveTo(b,y);g.lineTo(b-7,y-5);g.lineTo(b-7,y+5);g.fill()}}
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
function card(r,w,state,fs){tile(r,state);draw(w,r.x+r.w/2,r.y+r.h*.4,Math.min(r.w*.7,r.h*.52));label2(w,r.x+r.w/2,r.y+r.h*.74,r.w,fs||(A.narrow?13:15),700)}
const SCENE={
 trace(y){const T=TRACE[S.tr];if(!T){const rs=slotsRow(3,y+20,Math.min(150,(A.H-y)*.4));['cheese','milk','a cow'].forEach((w,i)=>card(rs[i],w,'good'));arrows(rs);
   label2('Every food comes from something that grew or lived.',A.W/2,rs[0].y+rs[0].h+20,A.W-40,A.narrow?16:19);return}
  const chain=[T.food,...S.path],n=T.links.length+1,rs=slotsRow(n,y+6,Math.min(140,(A.H-y)*.36));
  rs.forEach((r,i)=>{if(i<chain.length)card(r,chain[i],i?'good':'');else{tile(r,'sel');label2('?',r.x+r.w/2,r.y+r.h/2-16,r.w,28,900)}});arrows(rs);
  const opts=T.links[S.li][1],cs=grid(3,3,rs[0].y+rs[0].h+40,A.H-12,170);label2(`What was ${chain[chain.length-1]} made from?`.replace('made from?',S.li?'before?':'made from?'),A.W/2,rs[0].y+rs[0].h+12,A.W,14,700);
  opts.forEach((w,i)=>{card(cs[i],w,S.miss===w?'bad':'');spots.push({...cs[i],tap:()=>trace(w)})})},
 sort(y){const bh=Math.min(120,(A.H-y)*.26),cs=grid(6,3,y+4,A.H-bh-24,150),bins=grid(2,2,A.H-bh-12,A.H-12,bh);
  bins.forEach((r,b)=>{tile(r,held&&isIn(held,r)?'sel':'');label2(BINS[b],r.x+r.w/2,r.y+10,r.w,A.narrow?14:16);
   FOODS.map((_,i)=>i).filter(i=>S.box[i]===b).forEach((i,n)=>draw(FOODS[i][1],r.x+r.w*(n+.5)/3,r.y+r.h*.68,Math.min(r.w/3.6,r.h*.44)));spots.push({...r,bin:b,tap:()=>sortFood(S.pick!=null?S.pick:nextFood(),b)})});
  cs.forEach((r,i)=>{if(S.box[i]!=null)return;let q=r;if(held&&held.i===i)q={...r,x:held.x-r.w/2,y:held.y-r.h/2};
   card(q,FOODS[i][0],S.miss===i?'bad':S.pick===i?'sel':'');if(!held)spots.push({...r,card:i})})},
 chain(y){const ch=CHAINS[S.ch];if(!ch){[0,1].forEach(k=>{const rs=slotsRow(4,y+10+k*((A.H-y)/2),Math.min(110,(A.H-y)*.3));CHAINS[k].forEach((w,i)=>card(rs[i],w,'good',12));arrows(rs)});return}
  const rs=slotsRow(4,y+6,Math.min(120,(A.H-y)*.28));rs.forEach((r,i)=>{const w=S.links[i];if(w)card(r,w,'good',12);else{tile(r,i===S.links.length?'sel':'');label2(String(i+1),r.x+r.w/2,r.y+r.h/2-14,r.w,24,900)}});arrows(rs);
  label2(`Chain ${S.ch+1} of ${CHAINS.length}: tap the next card`,A.W/2,rs[0].y+rs[0].h+10,A.W,14,700);
  const d=deck(),cs=grid(6,3,rs[0].y+rs[0].h+36,A.H-12,150);d.forEach((w,i)=>{if(S.links.includes(w))return;card(cs[i],w,S.miss===w?'bad':'');spots.push({...cs[i],tap:()=>link(w)})})},
 match(y){const g=A.ctx,top=y+6,lh=(A.H-top-10)/5,colW=A.W*.38,L=MATCH.map((m,i)=>({x:10,y:top+i*lh*1.25,w:colW,h:lh*1.1})),O=ORIG(),R=O.map((o,i)=>({x:A.W-10-colW,y:top+i*lh,w:colW,h:lh*.9}));
  S.done.forEach(i=>{const a=L[i],b=R[O.indexOf(MATCH[i][1])];g.strokeStyle=OK;g.lineWidth=4;g.beginPath();g.moveTo(a.x+a.w,a.y+a.h/2);g.lineTo(b.x,b.y+b.h/2);g.stroke()});
  L.forEach((r,i)=>{const st=S.done.includes(i)?'good':S.sel===i?'sel':'';tile(r,st);draw(MATCH[i][0],r.x+r.h*.5,r.y+r.h/2,r.h*.7);label2(MATCH[i][0],r.x+r.h+(r.w-r.h)/2,r.y+r.h/2-9,r.w-r.h,A.narrow?13:15,700);spots.push({...r,tap:()=>chooseFood(i)})});
  R.forEach((r,i)=>{const o=O[i],used=S.done.some(k=>MATCH[k][1]===o);tile(r,used?'good':S.miss==='o:'+o?'bad':'');draw(o,r.x+r.h*.5,r.y+r.h/2,r.h*.7);label2(o,r.x+r.h+(r.w-r.h)/2,r.y+r.h/2-9,r.w-r.h,A.narrow?13:15,700);spots.push({...r,tap:()=>chooseOrigin(o)})})},
 mix(y){const all=parts(),half=(A.H-y-112)/2;DISHES.forEach((d,di)=>{const y0=y+6+di*(half+8),pr={x:10,y:y0,w:Math.min(A.W*.3,half),h:half};tile(pr,'');draw(d.name,pr.x+pr.w/2,pr.y+pr.h*.45,Math.min(pr.w,pr.h)*.7);label2(d.name,pr.x+pr.w/2,pr.y+pr.h-26,pr.w,13,700);
   const mine=all.map((p,j)=>[p,j]).filter(([p])=>p.di===di),w=(A.W-pr.w-30)/mine.length;
   mine.forEach(([p,j],n)=>{const r={x:pr.x+pr.w+10+n*w,y:y0,w:w-8,h:half},v=S.lab[j];tile(r,v!=null?'good':S.miss===j?'bad':S.sel===j?'sel':'');label2(p.w,r.x+r.w/2,r.y+12,r.w,A.narrow?13:15);
    if(v!=null){draw(v?'a cow':'wheat',r.x+r.w/2,r.y+r.h*.6,Math.min(r.w*.5,r.h*.4));label2(SRC[v],r.x+r.w/2,r.y+r.h-26,r.w,12,700)}spots.push({...r,tap:()=>choosePart(j)})})});
  grid(2,2,A.H-88,A.H-10,78).forEach((r,v)=>{tile(r,'');draw(v?'a cow':'wheat',r.x+28,r.y+r.h/2,40);label2(cap(SRC[v]),r.x+56+(r.w-56)/2,r.y+r.h/2-10,r.w-60,A.narrow?15:17);spots.push({...r,tap:()=>label(v)})})}};
const GOAL={trace:()=>S.tr>=TRACE.length,sort:()=>nextFood()<0,chain:()=>S.ch>=CHAINS.length,match:()=>S.done.length===MATCH.length,mix:()=>parts().every((_,j)=>S.lab[j]!=null)};
const ASK={trace:()=>`Where does ${(TRACE[S.tr]||{}).food} come from?`,sort:()=>'Plant or animal?',chain:()=>'Who eats what? Build the chain.',match:()=>'What was it before?',mix:()=>'Plant or animal: label every part.'};
function paint(){const g=A.ctx,k=PART[A.step];spots=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=title('Challenge: plant or animal?',1);grid(4,4,y+8,A.H-12,120).forEach((r,i)=>{tile(r,'');draw(['cheese','pasta','honey','pizza'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.7)});return}
 const won=GOAL[k]();SCENE[k](title(won?DONE[A.step]:ASK[k](),won));A.fx.draw(g)}
/* ---------- pointer: drag foods into a box, or tap ---------- */
function press(p){const z=[...spots].reverse().find(r=>isIn(p,r));if(!z)return false;
 if(z.card!=null){held={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function drag(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function drop(p){if(!held)return;const h=held;held=null;A.redraw();
 if(Math.hypot(p.x-h.x0,p.y-h.y0)<=12){S.pick=h.i;return say(`${cap(FOODS[h.i][0])}: now tap a box.`,false)}
 const z=spots.find(r=>r.bin!=null&&isIn(p,r));if(z)sortFood(h.i,z.bin)}
/* ---------- buttons for every action ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=PART[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='trace'&&S.tr<TRACE.length)TRACE[S.tr].links[S.li][1].forEach(w=>add(`It was ${w}`,()=>trace(w)));
 if(k==='sort'){const i=S.pick!=null?S.pick:nextFood();if(i>=0)BINS.forEach((b,n)=>add(`${cap(FOODS[i][0])}: ${b.toLowerCase()}`,()=>sortFood(i,n)))}
 if(k==='chain'&&S.ch<CHAINS.length)deck().forEach(w=>{if(!S.links.includes(w))add(`Next: ${w}`,()=>link(w))});
 if(k==='match'){if(S.sel==null)MATCH.forEach(([f],i)=>{if(!S.done.includes(i))add(`Choose ${f}`,()=>chooseFood(i))});else ORIG().forEach(o=>add(`It was ${o}`,()=>chooseOrigin(o)))}
 if(k==='mix'){const j=S.sel!=null?S.sel:parts().findIndex((_,n)=>S.lab[n]==null);if(j>=0){const P=parts()[j];add(`The ${P.w} (${P.dish}): from a plant`,()=>label(0));add(`The ${P.w} (${P.dish}): from an animal`,()=>label(1))}}}
/* ---------- challenge ---------- */
function pose(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=(round+1)%3,opts=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:whyNot(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(line)}
/* ---------- steps ---------- */
function wipe(){gen++;held=null;for(const k in S)delete S[k];Object.assign(S,{tr:0,li:0,path:[],last:null,box:{},pick:null,ch:0,links:[],done:[],sel:null,lab:{},miss:null,msg:null,bad:false,check:()=>{}})}
function open(i){wipe();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const g0=gen;acts.forEach((f,n)=>setTimeout(()=>{if(g0===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Trace it back',p:INTRO[0],predict:{q:'Cheese: does it come from a plant or an animal?',opts:['A plant','An animal'],ans:1},task:'Trace all three foods back',
 show:()=>demo(0,[()=>trace('a shop'),()=>trace('milk'),()=>trace('a cow'),()=>trace('flour'),()=>trace('wheat'),()=>trace('potatoes')],600),go:()=>open(0)},
{h:'Plant or animal?',p:INTRO[1],predict:{q:'Pasta: does it come from a plant or an animal?',opts:['An animal','A plant'],ans:1},task:'Sort all six foods',
 show:()=>demo(1,[()=>sortFood(0,1),()=>sortFood(0,0),()=>sortFood(1,1),()=>sortFood(2,0),()=>sortFood(3,1),()=>sortFood(4,0),()=>sortFood(5,1)],450),go:()=>open(1)},
{h:'Food chains',p:INTRO[2],predict:{q:'A cow gives us milk. What does the cow eat?',opts:['Milk','Grass, a plant'],ans:1},task:'Build both food chains',
 show:()=>demo(2,[()=>link('a shop'),()=>link('grass'),()=>link('a cow'),()=>link('milk'),()=>link('me'),()=>link('flowers'),()=>link('a bee'),()=>link('honey'),()=>link('me')],500),go:()=>open(2)},
{h:'Looks can trick you',p:INTRO[3],task:'Match all four foods',
 show:()=>demo(3,[()=>chooseFood(1),()=>chooseOrigin(DECOY),()=>chooseOrigin('fish'),()=>chooseFood(0),()=>chooseOrigin('potato'),()=>chooseFood(2),()=>chooseOrigin('maize'),()=>chooseFood(3),()=>chooseOrigin('milk')],450),go:()=>open(3)},
{h:'Plants and animals together',p:INTRO[4],task:'Label all five parts',
 show:()=>demo(4,[()=>choosePart(2),()=>label(0),()=>label(1),()=>choosePart(0),()=>label(0),()=>choosePart(1),()=>label(0),()=>choosePart(3),()=>label(1),()=>choosePart(4),()=>label(0)],450),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Where food comes from lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down:press,move:drag,up:drop});controls()}}).start()})})();
