/* Flagship – Writing a list: one thing on each line (English, ages 4-5). Five scenes and a challenge:
   give each list the heading that says its job (towel is on two lists, so only the heading tells them apart); write a
   picnic list with one thing on each line from the left edge; choose the naming word, not a sentence; judge muddled
   papers (a list still works in any order, steps do not); tick off what is in the basket and find what is left.
   Not flaglabel (one word in a picture), flagcard (To, message, From) or the commas-in-lists lab. Data: mylist_art.js. */
(()=>{const L=MLKIT,{NAME,HEADS,UNNAMED,PACK,PAIRSW,PAPERS,SHOP,FOUND,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=L;
const big=s=>s[0].toUpperCase()+s.slice(1);
/* why a challenge answer is wrong */
function slipNote(tag){let m='Think about what makes a list easy to use.';
 if(tag==='head')m='Without a heading you cannot tell what the list is for. Towel could be for the bath or the beach.';
 if(tag==='line')m='Put one thing on each line, starting at the left. Then your eye can run down the list.';
 if(tag==='sent')m='A list needs just the naming word, like milk. No whole sentence, so no full stop.';
 if(tag==='order')m='A list can go in any order: you still get every thing. Steps, like making a sandwich, need their order.';
 if(tag==='tick')m='Only tick a thing when you have it. The things with no tick are what you still need.';
 return m}
VIS.reg('flagmylist',c=>{c.fig.classList.add('young');
let A,ctl,quiz,turn=-1,run=0,held=null,hits=[];const S={};
const SCENE=['heads','pad','words','order','ticks','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say the outcome, put it on the canvas label, redraw, then test the step goal */
function tell(msg,wrong){S.msg=msg;S.err=!!wrong;c.say(msg);A.cv.setAttribute('aria-label',msg);fillCtl();A.redraw();S.check()}
/* scene 1: pick heading h for the current list */
function nameList(h){const U=UNNAMED[S.hd];if(!U)return;
 if(h!==U.to){S.oops=h;A.sound.miss();return tell(`${big(NAME[U.odd[h]])} is not for ${HEADS[h].toLowerCase()}. Look at all three things.`,true)}
 S.named[S.hd]=h;S.hd++;S.oops=null;A.sound.pop();tell(U.items.includes('towel')?`Yes: ${HEADS[h]}. Towel is on this list too, so the heading tells you the job.`:`Yes: ${HEADS[h]}. Teddy, book and pillow are for bed.`,false)}
/* scene 2: write the next picnic thing on line j */
const nextCard=()=>PACK.findIndex(w=>!S.lines.includes(w));
function writeOn(j){const n=nextCard();if(n<0)return;
 if(S.lines[j]!=null){S.oops=j;A.sound.miss();return tell(`Line ${j+1} has ${NAME[S.lines[j]]} on it. One thing on each line: use an empty line.`,true)}
 S.lines[j]=PACK[n];S.oops=null;A.sound.pop();tell(`${big(NAME[PACK[n]])} on line ${j+1}, at the left edge.`,false)}
/* scene 3: choose option o for the next shop thing */
function chooseWord(o){const P=PAIRSW[S.pw];if(!P)return;
 if(o!==P.ok){S.oops=o;A.sound.miss();return tell(`That is a whole sentence. A list just needs the naming word: ${P.opts[P.ok]}.`,true)}
 S.wrote.push(P.opts[o]);S.pw++;S.oops=null;A.sound.pop();tell(`${big(P.opts[o])}: one word on its own line, no full stop.`,false)}
/* scene 4: say paper n still works (1) or is muddled (0) */
function judge(n,works){const P=PAPERS[n];if(S.verdict[n]!=null)return;
 if(works!==P.list){S.oops=n;A.sound.miss();return tell(P.list?`Look again. ${P.why}`:`Look again. ${P.why}`,true)}
 S.verdict[n]=works;S.oops=null;A.sound.pop();tell(P.why,false)}
const judged=()=>PAPERS.every((_,n)=>S.verdict[n]!=null);
/* scene 5: tick line i of the shop list */
const inBasket=w=>FOUND.includes(w)||(w==='milk'&&S.milkOut);
function tickLine(i){const w=SHOP[i];if(S.ticked[i])return tell(`${big(NAME[w])} is ticked already.`,false);
 if(!inBasket(w)){S.oops=i;A.sound.miss();return tell(`${big(NAME[w])} is not in the basket yet. Only tick what you have.`,true)}
 S.ticked[i]=1;S.oops=null;A.sound.pop();
 if(FOUND.every(f=>S.ticked[SHOP.indexOf(f)])&&!S.milkOut){S.milkOut=true;return tell('Milk has no tick, so you still need it. Here it is! Now tick milk.',false)}
 tell(`Tick: ${NAME[w]} is in the basket.`,false)}
const allTicked=()=>SHOP.every((_,i)=>S.ticked[i]);
/* ---------- drawing ---------- */
function topBar(t,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,rows=L.wrap(g,t,A.W-40,`800 ${fs}${FONT}`),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');L.path(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.msg&&!won){const f=`700 ${fs-1}${FONT}`,r=L.wrap(g,S.msg,A.W-32,f).slice(0,3);g.font=f;g.fillStyle=S.err?(dk?'#fca5a5':BAD):(dk?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
function card(r,state){const g=A.ctx,dk=A.col.dark;g.fillStyle={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',sel:dk?'#172554':'#dbeafe'}[state]||(dk?'#1e293b':'#ffffff');
 L.path(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[state]||RULE;g.lineWidth=state?3:1.5;g.stroke()}
function words(t,x,y,w,size,weight,align){const g=A.ctx,fs=size||(A.narrow?15:17);g.font=`${weight||700} ${fs}${FONT}`;g.fillStyle=A.col.dark?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 const rows=L.wrap(g,t,w-8,g.font).slice(0,3);rows.forEach((s,i)=>g.fillText(s,align==='left'?x:x,y+i*(fs+4)));return rows.length*(fs+4)}
const icon=(k,cx,cy,s)=>L.pic(A.ctx,k,cx,cy,s,A.col.dark);
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=10,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
/* a list of things on ruled lines, ticks optional */
function itemRow(r,k,tick,state){card(r,state);const s=Math.min(r.h-8,40);icon(k,r.x+8+s/2,r.y+r.h/2,s);words(NAME[k],r.x+s+18,r.y+r.h/2-10,r.w-s-30,A.narrow?16:18,800,'left');
 if(tick!=null){const g=A.ctx,b={x:r.x+r.w-40,y:r.y+r.h/2-14,w:28,h:28};g.strokeStyle=A.col.dark?PALE:INK;g.lineWidth=2;L.path(g,b.x,b.y,b.w,b.h,5);g.stroke();
  if(tick){g.strokeStyle=OK;g.lineWidth=4;g.beginPath();g.moveTo(b.x+5,b.y+15);g.lineTo(b.x+12,b.y+22);g.lineTo(b.x+24,b.y+6);g.stroke()}}}
const DRAW={
 heads(y){const chipH=A.narrow?54:58,bottom=A.H-chipH-22,cards=grid(3,3,y+4,bottom,A.narrow?330:250);
  cards.forEach((r,i)=>{const U=UNNAMED[i],named=S.named[i];card(r,named!=null?'good':i===S.hd?(S.oops!=null?'bad':'sel'):'');
   words(named!=null?HEADS[named]:'? ? ?',r.x+r.w/2,r.y+8,r.w,A.narrow?15:18,800);
   const rh=(r.h-40)/3;U.items.forEach((k,j)=>{const cy=r.y+36+j*rh,s=Math.min(rh*.6,56);icon(k,r.x+r.w/2,cy+s/2,s);words(NAME[k],r.x+r.w/2,cy+s+4,r.w,A.narrow?13:15,700)})});
  if(S.hd<3)grid(3,3,A.H-chipH-12,A.H-12,chipH).forEach((r,h)=>{card(r,'');words(HEADS[h],r.x+r.w/2,r.y+r.h/2-10,r.w,A.narrow?15:18,800);hits.push({...r,tap:()=>nameList(h)})})},
 pad(y){const g=A.ctx,dk=A.col.dark;words('Jo wrote: rug apple cup banana, all on one line.',A.W/2,y,A.W-20,A.narrow?13:15,600);
  const n=nextCard(),top=y+30,padR={x:10,y:top,w:A.W-20,h:(A.H-top-12)*(n<0?1:.66)};card(padR,n<0?'good':'');
  words('Picnic',padR.x+18,padR.y+10,padR.w,A.narrow?19:22,800,'left');g.fillStyle=dk?PALE:INK;g.fillRect(padR.x+18,padR.y+(A.narrow?36:40),70,3);
  const lh=(padR.h-56)/4;for(let j=0;j<4;j++){const r={x:padR.x+12,y:padR.y+50+j*lh,w:padR.w-24,h:lh-6},w=S.lines[j];
   g.strokeStyle=RULE;g.lineWidth=1.5;g.beginPath();g.moveTo(r.x,r.y+r.h);g.lineTo(r.x+r.w,r.y+r.h);g.stroke();
   if(held&&within(held,r)||S.oops===j)card(r,S.oops===j?'bad':'sel');
   if(w){const s=Math.min(r.h-6,36);icon(w,r.x+6+s/2,r.y+r.h/2,s);words(NAME[w],r.x+s+16,r.y+r.h/2-10,r.w-s,A.narrow?17:19,800,'left')}else words(`line ${j+1}`,r.x+r.w-40,r.y+r.h/2-8,80,13,600);
   hits.push({...r,slot:j})}
  if(n<0)return;const home={x:A.W/2-80,y:padR.y+padR.h+10,w:160,h:Math.min(70,A.H-padR.y-padR.h-20)},at=held?{...home,x:held.x-home.w/2,y:held.y-home.h/2}:home;
  card(at,'sel');const s=Math.min(at.h-12,44);icon(PACK[n],at.x+10+s/2,at.y+at.h/2,s);words(NAME[PACK[n]],at.x+s+20,at.y+at.h/2-11,at.w-s-24,A.narrow?18:20,800,'left');if(!held)hits.push({...home,lift:1})},
 words(y){const half=A.narrow?A.W:A.W/2,padR={x:10,y:y+4,w:half-20,h:A.narrow?150:A.H-y-16};card(padR,S.pw>=3?'good':'');
  words('Shop',padR.x+16,padR.y+8,padR.w,A.narrow?18:21,800,'left');const lh=(padR.h-42)/3;
  for(let j=0;j<3;j++){const g=A.ctx,yy=padR.y+38+j*lh;g.strokeStyle=RULE;g.lineWidth=1.2;g.beginPath();g.moveTo(padR.x+14,yy+lh-4);g.lineTo(padR.x+padR.w-14,yy+lh-4);g.stroke();if(S.wrote[j])words(S.wrote[j],padR.x+16,yy+lh/2-12,padR.w,A.narrow?17:19,800,'left')}
  const P=PAIRSW[S.pw];if(!P)return;const x0=A.narrow?10:half,y0=A.narrow?padR.y+padR.h+10:y+4,w0=A.narrow?A.W-20:half-10,ph=A.narrow?90:120;
  icon(P.pic,x0+w0/2,y0+ph/2,ph*.8);grid(2,1,y0+ph+8,A.H-12,74).forEach((r,o)=>{const rr={...r,x:x0,w:w0};card(rr,S.oops===o?'bad':'');words(P.opts[o],rr.x+rr.w/2,rr.y+rr.h/2-11,rr.w,A.narrow?17:19,800);hits.push({...rr,tap:()=>chooseWord(o)})})},
 order(y){grid(4,A.narrow?1:2,y+4,A.H-12,A.narrow?128:200).forEach((r,n)=>{const P=PAPERS[n],v=S.verdict[n];card(r,v!=null?'good':S.oops===n?'bad':'');
   const fs=A.narrow?14:16;words(P.title,r.x+12,r.y+6,r.w-20,fs+1,800,'left');P.lines.forEach((t,j)=>words(t,r.x+16,r.y+28+j*(fs+5),r.w-30,fs,600,'left'));
   const by=r.y+r.h-44,bw=(r.w-34)/2;if(v==null){const k1={x:r.x+10,y:by,w:bw,h:38},k2={x:r.x+20+bw,y:by,w:bw,h:38};card(k1,'');card(k2,'');words('Still OK',k1.x+bw/2,by+10,bw,15,800);words('Muddled',k2.x+bw/2,by+10,bw,15,800);
    hits.push({...k1,tap:()=>judge(n,1)},{...k2,tap:()=>judge(n,0)})}else words(v?'\u2713 Still OK: any order':'\u2713 Muddled: steps need order',r.x+12,by+12,r.w-20,15,800,'left')})},
 ticks(y){const half=A.narrow?A.W:A.W*.56,padR={x:10,y:y+4,w:half-20,h:A.narrow?(A.H-y)*.58:A.H-y-16};card(padR,allTicked()?'good':'');
  words('Shop',padR.x+16,padR.y+8,padR.w,A.narrow?18:21,800,'left');const lh=(padR.h-44)/4;
  SHOP.forEach((k,i)=>{const r={x:padR.x+10,y:padR.y+40+i*lh,w:padR.w-20,h:lh-8};itemRow(r,k,!!S.ticked[i],S.oops===i?'bad':'');hits.push({...r,tap:()=>tickLine(i)})});
  const bx=A.narrow?10:half,by=A.narrow?padR.y+padR.h+10:y+4,bw=A.narrow?A.W-20:A.W-half-10,bh=A.H-by-12,g=A.ctx;
  g.fillStyle=A.col.dark?'#78350f':'#fde68a';L.path(g,bx+10,by+bh*.3,bw-20,bh*.68,14);g.fill();g.strokeStyle='#92400e';g.lineWidth=3;g.beginPath();g.arc(bx+bw/2,by+bh*.3,Math.min(bw*.35,bh*.26),Math.PI,0);g.stroke();
  const got=FOUND.concat(S.milkOut?['milk']:[]),sz=Math.min((bw-30)/got.length,bh*.42);got.forEach((k,i)=>icon(k,bx+15+sz*(i+.5),by+bh*.62,sz*.8));words('Basket',bx+bw/2,by+bh-30,bw,14,800)}};
const GOAL={heads:()=>S.hd>=3,pad:()=>nextCard()<0,words:()=>S.pw>=PAIRSW.length,order:judged,ticks:allTicked};
const TODO={heads:'Which heading fits this list?',pad:'Put each thing on its own line.',words:'Tap the word for the list.',order:'Still OK, or muddled?',ticks:'Tick what is in the basket.'};
function paint(){const g=A.ctx,dk=A.col.dark,k=SCENE[A.step];hits=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=topBar('Challenge: make a good list',1);grid(4,4,y+8,A.H-12,130).forEach((r,i)=>{card(r,'');icon(['milk','towel','apple','bread'][i],r.x+r.w/2,r.y+r.h/2,Math.min(r.w,r.h)*.6)});return}
 const ok=GOAL[k]();DRAW[k](topBar(ok?DONE[A.step]:TODO[k],ok));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const h=[...hits].reverse().find(r=>within(p,r)&&(r.tap||r.lift));if(!h)return false;
 if(h.lift){held={x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}h.tap();return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){if(!held)return;const h0=held;held=null;A.redraw();if(Math.hypot(p.x-h0.sx,p.y-h0.sy)<=12)return;const s=hits.find(r=>r.slot!=null&&within(p,r));if(s)writeOn(s.slot)}
/* ---------- a button for every action ---------- */
function fillCtl(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='heads'&&S.hd<3)HEADS.forEach((h,i)=>b(`Heading: ${h}`,()=>nameList(i)));
 if(k==='pad'){const n=nextCard();if(n>=0)[0,1,2,3].forEach(j=>b(`Write ${NAME[PACK[n]]} on line ${j+1}`,()=>writeOn(j)))}
 if(k==='words'&&S.pw<PAIRSW.length)PAIRSW[S.pw].opts.forEach((t,o)=>b(`Write: ${t}`,()=>chooseWord(o)));
 if(k==='order')PAPERS.forEach((P,n)=>{if(S.verdict[n]==null){b(`${P.title}: still OK`,()=>judge(n,1));b(`${P.title}: muddled`,()=>judge(n,0))}});
 if(k==='ticks')SHOP.forEach((w,i)=>{if(!S.ticked[i])b(`Tick ${NAME[w]}`,()=>tickLine(i))})}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(turn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>reply(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function reply(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:slipNote(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{hd:0,named:{},lines:[null,null,null,null],pw:0,wrote:[],verdict:{},ticked:{},milkOut:false,oops:null,msg:null,err:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillCtl();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'What is it for?',p:INTRO[0],predict:{q:'Does a list need a heading at the top?',opts:['No: the things are enough','Yes: it says what the list is for'],ans:1},task:'Give all three lists a heading',
 show:()=>play(0,[()=>nameList(1),()=>nameList(2),()=>nameList(0),()=>nameList(1)],650),go:()=>open(0)},
{h:'One on each line',p:INTRO[1],predict:{q:'Which list is quicker to read?',opts:['All the things on one long line','One thing on each line'],ans:1},task:'Write all four picnic things',
 show:()=>play(1,[()=>writeOn(0),()=>writeOn(0),()=>writeOn(1),()=>writeOn(2),()=>writeOn(3)],650),go:()=>open(1)},
{h:'Just the word',p:INTRO[2],predict:{q:'Does each line of a list need a full stop?',opts:['Yes, like a sentence','No: a line is just a naming word'],ans:1},task:'Write three things on the shop list',
 show:()=>play(2,[()=>chooseWord(1),()=>chooseWord(0),()=>chooseWord(1),()=>chooseWord(0)],700),go:()=>open(2)},
{h:'Does order matter?',p:INTRO[3],predict:{q:'Mum moves milk to the top of the shop list. Does it still work?',opts:['No: the list is wrong now','Yes: a list can go in any order'],ans:1},task:'Check all four papers',
 show:()=>play(3,[()=>judge(0,0),()=>judge(0,1),()=>judge(1,0),()=>judge(2,1),()=>judge(3,0)],700),go:()=>open(3)},
{h:'Tick it off',p:INTRO[4],task:'Tick every thing on the shop list',show:()=>play(4,[()=>tickLine(1),()=>tickLine(0),()=>tickLine(2),()=>tickLine(3),()=>tickLine(1)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.75,draw:paint,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;fillCtl()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'List lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});fillCtl()}}).start()})})();
