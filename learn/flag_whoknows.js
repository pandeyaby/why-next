/* Flagship – Who knows? Ask the one who saw it (Learning to Learn, ages 4-5). Five scenes and a challenge: pick which
   child knows what is in a box (the one who looked, or was told by the one who packed it, not the one who lifted, shook
   or guessed); tick or cross Bo's and Pip's names for a ball, a cup and a shoe; choose whom to believe about the names
   of two new things; sort what children say into 'knows' and 'just guessing'; and, when nobody saw, pick the ways to
   find out. Not flagfind (asking a person) or flagmemguess (checking your own memory). Pictures and data: whoknows_art.js. */
(()=>{const W=WHOKKIT,{INK,PALE,YES,NO,LINE,HI,FONT,BOXES,KIDS,NAMES,HELP,NEW,SAYS,WAYS,ASKS,INTRO,ALT,DONE}=W;
/* the reply to a wrong challenge answer names the slip */
function slipFor(tag){let m=W.SLIP[tag]||'Ask the one who saw it, or who has been right before.';
 if(tag==='wrong')m='Pip has been wrong before: the ball is not a shoe. Learn new words from the one who has been right.';
 if(tag==='lift')m='Lifting or shaking a box does not show what is in it. The one who looked knows.';
 if(tag==='sure')m='Being sure is not the same as knowing. Ask: did they see it?';
 return m}
VIS.reg('flagwhoknows',c=>{c.fig.classList.add('young');
let A,pad,chal,q=-1,epoch=0,taps=[];const S={};
const PART=['look','names','newword','sort','findout','chal'],BINS=['Knows','Just guessing'];
const dark=()=>A.col.dark,fg=()=>dark()?PALE:INK,good=()=>dark()?'#86efac':YES,poor=()=>dark()?'#fca5a5':NO,hi=()=>dark()?'#93c5fd':HI;
const hits=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h,they=k=>k?'she':'he';
/* each action speaks, describes the canvas, redraws and tests the task */
function note(msg,miss){S.say=msg;S.miss=!!miss;miss?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);keys();A.redraw();S.test()}
/* ---------- part 1: seeing is knowing ---------- */
function who(k){const B=BOXES[S.r];if(!B)return;
 if(k!==B.k)return note(`${KIDS[k]} ${B.acts[k]}. That does not tell ${KIDS[k]} what is inside. Who ${B.k===0&&S.r===2?'was told':'looked'}?`,true);
 S.seen.push(B.toy);S.r++;note(`Yes! ${KIDS[k]} ${B.acts[k]}, so ${they(k)} knows: it is a ${B.toy}.`+(S.r<BOXES.length?' Here is the next box.':''))}
/* ---------- part 2: who names things right? ---------- */
function rate(i,v){const N=NAMES[i],right=N.say===N.thing;if(S.mark[i]!=null)return note(`You marked what ${HELP[N.who]} said about the ${N.thing} already.`,true);
 if(v!==right)return note(right?`${HELP[N.who]} called the ${N.thing} a ${N.say}. That is right, so give a tick.`:`${HELP[N.who]} called the ${N.thing} a ${N.say}. That is wrong, so give a cross.`,true);
 S.mark[i]=v;note(`${v?'Tick':'Cross'}: ${HELP[N.who]} called the ${N.thing} a ${N.say}.`)}
/* ---------- part 3: believe the one who has been right ---------- */
function trust(h){const T=NEW[S.n];if(!T)return;
 if(h===1)return note(`Pip called the ball a shoe and the cup a hat. Pip may be wrong again. Who has been right?`,true);
 S.n++;note(`Yes: Bo has been right before, so believe Bo. It is a ${T.say[0]}.`+(S.n<NEW.length?' Here is another new thing.':''))}
/* ---------- part 4: knows, or just guessing? ---------- */
function grab(i){if(S.bin[i]!=null)return note(`\u2018${SAYS[i][0]}\u2019 is in a box already.`,true);S.pick=i;note(`\u2018${SAYS[i][0]}\u2019: which box?`)}
function drop(i,b){if(i==null)return note('Tap a card first, then a box.',true);S.pick=null;const[t,g]=SAYS[i];
 if(b!==g)return note(g?`\u2018${t}\u2019: being sure, big or loud is not seeing. That is just guessing.`:`\u2018${t}\u2019: that one saw it, or was told by the one who knows.`,true);
 S.bin[i]=b;note(b?`Yes: \u2018${t}\u2019 is just guessing.`:`Yes: \u2018${t}\u2019 means they know.`)}
/* ---------- part 5: nobody saw, so find out ---------- */
function way(i){const[t,ok]=WAYS[i];if(S.way[i])return note(`You chose \u2018${t}\u2019 already.`,true);
 if(!ok)return note(i===1?'The loudest guess is still a guess. Nobody saw, so it may be wrong.':'The first thing you think of is a guess. Find out instead.',true);
 S.way[i]=1;const left=WAYS.filter(([,o],j)=>o&&!S.way[j]).length;note(left?`Yes: \u2018${t}\u2019. Find one more way.`:`Yes! You looked: it is a car. Now you know.`)}
/* ---------- drawing ---------- */
function say(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function tile(z,how){const g=A.ctx,D=dark(),fill={yes:D?'#14532d':'#dcfce7',no:D?'#450a0a':'#fee2e2',sel:D?'#172554':'#dbeafe'}[how]||(D?'#1e293b':'#fff');
 g.fillStyle=fill;W.rr(g,z.x,z.y,z.w,z.h,14);g.fill();g.lineWidth=how?3:1.5;g.strokeStyle={yes:YES,no:NO,sel:HI}[how]||LINE;g.stroke()}
function wrapSay(t,x,y,w,px,col){const g=A.ctx,f=`700 ${px}${FONT}`,ls=W.rows(g,t,w,f);ls.forEach((r,i)=>say(r,x,y+(i-(ls.length-1)/2)*px*1.2,px,col,'center',700))}
function top(t,won){const g=A.ctx,D=dark(),px=A.narrow?17:19,f=`800 ${px}${FONT}`,ls=W.rows(g,t,A.W-40,f),h=ls.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');W.rr(g,10,8,A.W-20,h,14);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=fg();g.textAlign='left';g.textBaseline='top';ls.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.say&&!won){const nf=`700 ${px-1}${FONT}`,ms=W.rows(g,S.say,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.miss?poor():good();ms.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ms.length*(px+3)+6}
 return y}
/* a speech bubble with text, pointing down to x, y */
function bubble(t,x,y,w,px){const g=A.ctx,h=px*1.9;g.fillStyle=dark()?'#334155':'#f1f5f9';W.rr(g,x-w/2,y-h-10,w,h,10);g.fill();g.beginPath();g.moveTo(x-6,y-10);g.lineTo(x,y);g.lineTo(x+6,y-10);g.fill();say(t,x,y-10-h/2,px,fg(),'center',800)}
const DRAW={
 look(y){const g=A.ctx,B=BOXES[S.r],av=A.H-y-10,strip=Math.min(80,av*.22),main=av-strip-10;
  if(B){const bw=Math.min(A.W*.28,150),bh=bw*.7,bx=A.W/2-bw/2,by=y+main*.5-bh/2;W.box(g,bx,by,bw,bh,false,dark());say('?',A.W/2,by+bh/2,36,'#fff');
   [0,1].forEach(k=>{const cx=k?A.W*.84:A.W*.16,s=Math.min(A.W*.22,main*.42),cy=y+main*.42,z={x:cx-s*.6,y:cy-s*.6,w:s*1.2,h:s*1.35};
    tile(z,'');W.kid(g,k,cx,cy,s,B.acts[k].startsWith('looked'));say(KIDS[k],cx,z.y+z.h+16,A.narrow?17:19);wrapSay(B.acts[k],cx,z.y+z.h+48,Math.min(A.W*.3,170),A.narrow?13:15);taps.push({...z,kid:k})})}
  if(!B){const bw=Math.min((A.W-60)/3,130),bh=bw*.7;BOXES.forEach((X,i)=>{const bx=(A.W-3*bw-40)/2+i*(bw+20),by=y+main*.45;W.box(g,bx,by,bw,bh,true,dark());W.thing(g,X.toy,bx+bw/2,by-bh*.05,bw*.55);say(X.toy,bx+bw/2,by+bh+18,A.narrow?15:17)})}
  say(`Found: ${S.seen.length} of 3`,14,A.H-strip-6,A.narrow?14:16,fg(),'left');
  S.seen.forEach((t,i)=>{const s=strip*.8,x=20+s/2+i*(s+12),yy=A.H-strip/2-4;tile({x:x-s/2,y:yy-s/2,w:s,h:s},'yes');W.thing(g,t,x,yy,s*.7)})},
 names(y){const g=A.ctx,rh=(A.H-y-50)/3,cw=(A.W-30)/2;
  HELP.forEach((h,k)=>{const cx=10+k*(cw+10)+cw/2;W.helper(g,k,cx-34,y+20,32);say(h,cx+8,y+20,A.narrow?17:19,fg(),'left')});
  ['ball','cup','shoe'].forEach((t,r)=>[0,1].forEach(k=>{const i=NAMES.findIndex(N=>N.thing===t&&N.who===k),N=NAMES[i],z={x:10+k*(cw+10),y:y+46+r*rh,w:cw,h:rh-8},m=S.mark[i];
   tile(z,m==null?'':m?'yes':'no');const s=Math.min(z.h*.4,40),ty=z.y+z.h*.27;W.thing(g,t,z.x+s*.75,ty,s);say(`\u2018a ${N.say}\u2019`,z.x+s*1.5,ty,A.narrow?15:18,fg(),'left');
   if(m==null)[['\u2713',true],['\u2717',false]].forEach(([c2,v],j)=>{const bw=(z.w-18)/2,b={x:z.x+6+j*(bw+6),y:z.y+z.h*.52,w:bw,h:z.h*.42};tile(b,'sel');say(c2,b.x+bw/2,b.y+b.h/2,24,v?good():poor());taps.push({...b,rate:i,v})});
   else say(m?'\u2713':'\u2717',z.x+z.w-24,z.y+z.h/2,30,m?good():poor())}))},
 newword(y){const g=A.ctx,T=NEW[Math.min(S.n,NEW.length-1)],av=A.H-y,s=Math.min(A.W*.3,av*.32);
  tile({x:A.W/2-s*.7,y:y+8,w:s*1.4,h:s*1.2},S.n>=NEW.length?'yes':'');W.thing(g,T.thing,A.W/2,y+8+s*.6,s*.9);
  const hy=y+s*1.2+av*.32,hs=Math.min(A.W*.2,av*.2);[0,1].forEach(k=>{const cx=k?A.W*.75:A.W*.25,z={x:cx-hs*.9,y:hy-hs*.7,w:hs*1.8,h:hs*1.6};
   tile(z,'');W.helper(g,k,cx,hy,hs);say(HELP[k],cx,hy+hs*.7,A.narrow?16:18);bubble(`a ${T.say[k]}!`,cx,z.y-2,Math.min(A.W*.4,170),A.narrow?16:18);taps.push({...z,help:k})});
  const tl=A.H-24;say(`Pip: ball \u2192 \u2018shoe\u2019, cup \u2192 \u2018hat\u2019.   Bo: all right.`,A.W/2,tl,A.narrow?12:14,fg(),'center',700)},
 sort(y){const g=A.ctx,cols=A.narrow?2:3,bh=Math.min(150,(A.H-y)*.32),gap=8,area=A.H-y-bh-24,nr=Math.ceil(6/cols),w=(A.W-20-(cols-1)*gap)/cols,h=(area-(nr-1)*gap)/nr;
  SAYS.forEach(([t],i)=>{if(S.bin[i]!=null)return;const z0={x:10+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},z=S.drag&&S.drag.i===i?{...z0,x:S.drag.x-w/2,y:S.drag.y-h/2}:z0;
   tile(z,S.pick===i?'sel':'');wrapSay(t,z.x+z.w/2,z.y+z.h/2,z.w-14,A.narrow?15:17);taps.push({...z0,card:i})});
  BINS.forEach((t,b)=>{const z={x:10+b*((A.W-30)/2+10),y:A.H-bh-10,w:(A.W-30)/2,h:bh};tile(z,b?'no':'yes');say(t,z.x+z.w/2,z.y+18,A.narrow?15:17);
   let yy=z.y+40;const px=A.narrow?12:14;SAYS.forEach(([s2],i)=>{if(S.bin[i]===b){const ls=W.rows(g,s2,z.w-12,`600 ${px}${FONT}`);ls.forEach((r,j)=>say(r,z.x+z.w/2,yy+j*(px+2),px,fg(),'center',600));yy+=ls.length*(px+2)+4}});taps.push({...z,bin:b})})},
 findout(y){const g=A.ctx,av=A.H-y,bw=Math.min(A.W*.3,140),bh=bw*.7,open=WAYS.every(([,o],j)=>!o||S.way[j]);
  W.box(g,A.W/2-bw/2,y+bh*.4,bw,bh,open,dark());if(open)W.thing(g,'car',A.W/2,y+bh*.2,bw*.5);else say('?',A.W/2,y+bh*.9,36,'#fff');
  const gy=y+bh*1.5,gap=8,cols=2,w=(A.W-20-gap)/2,h=Math.min(90,(A.H-gy-10-gap)/2);
  WAYS.forEach(([t],i)=>{const z={x:10+(i%cols)*(w+gap),y:gy+Math.floor(i/cols)*(h+gap),w,h};tile(z,S.way[i]?'yes':'');wrapSay(t,z.x+z.w/2,z.y+z.h/2,z.w-16,A.narrow?16:18);taps.push({...z,way:i})})}};
const MET={look:()=>S.r>=BOXES.length,names:()=>NAMES.every((_,i)=>S.mark[i]!=null),newword:()=>S.n>=NEW.length,sort:()=>Object.keys(S.bin).length===SAYS.length,findout:()=>WAYS.every(([,o],j)=>!o||S.way[j])};
function aim(k){if(k==='look')return`Box ${S.r+1} of 3: who knows what is inside?`;if(k==='names')return'Tick the right names. Cross the wrong ones.';
 if(k==='newword')return`New thing ${S.n+1} of 2: who do you believe?`;if(k==='sort')return'Who knows, and who is just guessing?';return'Nobody saw. How can you find out?'}
function draw(){const g=A.ctx,k=PART[A.step];taps=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='chal'){const y=top('Challenge: who knows?',1),s=Math.min(A.W*.2,(A.H-y)*.4);W.kid(g,0,A.W*.3,y+s,s,true);W.box(g,A.W*.5-s*.4,y+s*.6,s*.8,s*.56,false,dark());W.kid(g,1,A.W*.7,y+s,s,false);return}
 const won=MET[k]();DRAW[k](top(won?DONE[A.step]:aim(k),won));A.fx.draw(g)}
/* ---------- pointer: tap anything; drag cards in part 4 ---------- */
function pickAt(p,key){return[...taps].reverse().find(r=>r[key]!=null&&hits(p,r))}
function down(p){const k=PART[A.step];
 if(k==='sort'){const z=pickAt(p,'card');if(z){S.drag={i:z.card,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const b=pickAt(p,'bin');if(b)drop(S.pick,b.bin);return false}
 const z=[...taps].reverse().find(r=>hits(p,r));if(!z)return false;
 if(z.kid!=null)who(z.kid);else if(z.rate!=null)rate(z.rate,z.v);else if(z.help!=null)trust(z.help);else if(z.way!=null)way(z.way);return false}
function move(p){if(!S.drag)return;S.drag.x=p.x;S.drag.y=p.y;A.redraw()}
function up(p){const d=S.drag;if(!d)return;S.drag=null;const far=Math.hypot(p.x-d.x0,p.y-d.y0)>12,b=pickAt(p,'bin');if(far&&b)drop(d.i,b.bin);else if(!far)grab(d.i);else A.redraw()}
/* ---------- buttons for everything on the canvas ---------- */
function keys(){if(!pad)return;pad.innerHTML='';const k=PART[A.step],add=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},pad,t);e.onclick=f};
 if(k==='look'&&S.r<BOXES.length)[0,1].forEach(j=>add(`${KIDS[j]} (${BOXES[S.r].acts[j]})`,()=>who(j)));
 if(k==='names')NAMES.forEach((N,i)=>{if(S.mark[i]==null){add(`Tick: ${HELP[N.who]} says the ${N.thing} is a ${N.say}`,()=>rate(i,true));add(`Cross: ${HELP[N.who]} says the ${N.thing} is a ${N.say}`,()=>rate(i,false))}});
 if(k==='newword'&&S.n<NEW.length)[0,1].forEach(h=>add(`Believe ${HELP[h]}: \u2018a ${NEW[S.n].say[h]}\u2019`,()=>trust(h)));
 if(k==='sort'){SAYS.forEach(([t],i)=>{if(S.bin[i]==null)add(t,()=>grab(i),S.pick===i)});if(Object.keys(S.bin).length<SAYS.length)BINS.forEach((t,j)=>add(`Put in: ${t}`,()=>drop(S.pick,j)))}
 if(k==='findout')WAYS.forEach(([t],i)=>add(t,()=>way(i),!!S.way[i]))}
/* ---------- challenge ---------- */
function quizNext(){q++;const Q=ASKS[q%ASKS.length],all=[[Q.a,'ok'],...Q.o],sh=q%3,opts=all.slice(sh).concat(all.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>score(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function score(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),yes=t==='ok';yes?A.win():A.sound.miss();
 const msg=yes?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quizNext;c.say(msg)}
/* ---------- steps ---------- */
function fresh(){epoch++;for(const k in S)delete S[k];Object.assign(S,{r:0,seen:[],mark:{},n:0,bin:{},pick:null,drag:null,way:{},say:null,miss:false,test:()=>{}})}
function begin(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PART[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&MET[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};keys();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Seeing is knowing',p:INTRO[0],predict:{q:'Zoe held the box. Kai looked inside. Who knows what is in it?',opts:['Zoe: she held it','Kai: he looked inside'],ans:1},task:'Find who knows, for all 3 boxes',
 show:()=>demo(0,BOXES.map(B=>()=>who(B.k)),700),go:()=>begin(0)},
{h:'Who gets it right?',p:INTRO[1],task:'Mark all six names',show:()=>demo(1,NAMES.map((N,i)=>()=>rate(i,N.say===N.thing)),400),go:()=>begin(1)},
{h:'Believe the one who was right',p:INTRO[2],predict:{q:'Pip called a ball a shoe. Who should you ask about a new thing?',opts:['Pip','Bo'],ans:1},task:'Choose who to believe, twice',
 show:()=>demo(2,[()=>trust(0),()=>trust(0)],900),go:()=>begin(2)},
{h:'Loud is not the same as right',p:INTRO[3],predict:{q:'Max is very loud and very sure, but he did not look. Does he know?',opts:['Yes: he is so sure','No: he did not look'],ans:1},task:'Sort all six cards',
 show:()=>demo(3,SAYS.flatMap(([,b],i)=>[()=>grab(i),()=>drop(i,b)]),320),go:()=>begin(3)},
{h:'Nobody saw? Find out',p:INTRO[4],task:'Pick the two good ways',show:()=>demo(4,[()=>way(0),()=>way(2)],1000),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();quizNext()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.35,draw:()=>draw(),onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Who knows lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});keys()}}).start()})})();
