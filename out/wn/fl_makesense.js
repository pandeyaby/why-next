/* Flagship – Does my answer make sense? (Learning to Learn, ages 6-7; sense-making in word problems, IREM Grenoble
   1980, Verschaffel, Greer and De Corte 2000; EEF 2021 monitoring). Five hands-on scenes, each a check that needs no
   new sum: point the answer the right way on a number track (adding gives more, taking away gives fewer), hand out 13
   hats to 10 children, tap what cannot be true in real life, spot the 'age of the captain' trick question, and sort
   Robo's homework. Not flagcheck (recounting and checking another way) or flagguess (estimating). Data: makesense_art.js. */
(()=>{const {DIR,REAL,BOAT,HW,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,ROBO,F,rr,wrap,robo,kid,hatAt,icon,sheep}=DSNS;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m='Stop and ask: could that be true? More or fewer? Can some be more than all?';
 if(tag==='sum')m='Using all the numbers does not make an answer right. Ask first: does the story tell us, and does it make sense?';
 if(tag==='big')m='A big number is not a right number. Check: should the answer be more or fewer than the start?';
 if(tag==='close')m='Close is not enough. Some of the apples can never be more than all of the apples.';
 if(tag==='real')m='Think about real life. A real thing has to be possible, like a baby being 0 or 1, not 40.';
 if(tag==='dir')m='More bees came, so there must be more than 8. 6 goes the wrong way.';
 if(tag==='digits')m='82 is far too many. 8 and 2 more is just over 8, so it should be a bit more than 8.';return m}
VIS.reg('flagmakesense',c=>{c.fig.classList.add('young');
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['dir','hats','real','boat','sort','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---- more or fewer ---- */
function pickWay(more){const D=DIR[S.di];if(!D||S.way!=null)return;const right=(D.ch>0)===more;A.sound[right?'tick':'miss']();
 if(!right){S.wayBad=more?2:1;return reply(D.ch>0?'More birds came, so the answer must be more than '+D.s+'. Try again.':'Some went away, so the answer must be fewer than '+D.s+'. Try again.',true)}
 S.wayBad=0;S.way=more?1:-1;S.pin=0;const e=epoch;A.tween(S,{pin:1},600,'io',()=>{if(e!==epoch)return;reply(`The answer should be ${more?'more':'fewer'} than ${D.s}. Robo says ${D.a}. Does it make sense?`,false)})}
function judgeDir(sense){const D=DIR[S.di];if(!D||S.way==null||S.pin<1)return;const fine=(D.a>D.s)===(D.ch>0);
 if(sense!==fine){A.sound.miss();return reply(fine?`${D.a} is on the ${D.ch>0?'more':'fewer'} side, so it can be right. It makes sense.`:`${D.a} is on the wrong side of ${D.s}. It cannot be right.`,true)}
 A.sound.pop();S.dirOk++;const next=S.di+1,msg=fine?`Yes, ${D.a} makes sense.`:`Yes! ${D.a} cannot be right. It should be ${D.s+D.ch}.`;
 if(next<DIR.length){S.di=next;S.way=null;S.pin=0}else S.di=next;reply(msg+(next<DIR.length?' Next story.':''),false)}
/* ---- hats ---- */
function giveHat(ci){if(S.hats>=13||S.busy)return;if(ci==null)ci=S.on.indexOf(0);if(ci<0||S.on[ci]){if(S.on.indexOf(0)<0){A.sound.miss();return reply('Every child has a hat already. 3 hats are left over!',true)}return}
 S.on[ci]=1;S.hats++;A.sound.pop();const left=10-S.hats;reply(left?`${S.hats} hats on. ${left} children have no hat yet.`:'All 10 children have a hat. Look: 3 hats are left, with nobody to wear them!',false)}
function sayHats(canBe){if(S.hats<10)return reply('Give out the hats first.',true);if(canBe){A.sound.miss();return reply('Look at the pile: 3 hats have nobody to wear them. 13 is more than all 10 children.',true)}
 S.hatOk=1;A.sound.pop();reply(DONE[1],false)}
/* ---- real life ---- */
function tapReal(i){const R=REAL[i];if(S.found[R.k]||S.okSeen[R.k])return;
 if(R.ok){S.okSeen[R.k]=1;A.sound.miss();S.wrongT=R.k;return reply('That one can be true. '+R.why,true)}
 S.found[R.k]=1;S.wrongT=null;A.sound.pop();const n=Object.keys(S.found).length;reply(R.why+(n<3?` ${3-n} more to find.`:''),false)}
/* ---- boat ---- */
function answerBoat(tag){const Q=BOAT[S.bq];if(!Q)return;if(tag!==Q.a){A.sound.miss();S.bpick=tag;
  return reply(tag==='add'||tag==='take'?'Adding or taking the sheep and goats counts animals. It cannot tell you how old a person is.':tag==='no'?'This time it does: the story tells us 5 sheep and 3 goats. How many is that?':'2 is 5 take away 3. Do the goats go away? No, they are all on the boat.',true)}
 A.sound.pop();S.bpick=null;S.bq++;reply(Q.why+(S.bq<BOAT.length?' Now the next question.':''),false)}
/* ---- sort homework ---- */
function place(hi,sense){const o=S.o;if(o.at[hi]!=null)return;o.pick=null;const H=HW[hi];
 if(!!H.ok!==sense){o.bad=hi;A.sound.miss();return reply(H.ok?`Check again: "${H.t}" can be right.`:`Not that box. ${H.why}`,true)}
 o.at[hi]=sense;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply((H.ok?'Yes, that makes sense.':'Yes, it cannot be right. '+H.why)+(n<6?` ${6-n} to go.`:''),false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function box(r,label,st,sz){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):st==='sel'?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();const f=`800 ${sz||(A.narrow?14:16)}${F}`,L=wrap(g,label,r.w-12,f),lh=(sz||16)*1.2;g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';
 L.forEach((t,k)=>g.fillText(t,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*lh))}
function drawDir(y0){const g=A.ctx,dk=A.col.dark,D=DIR[Math.min(S.di,DIR.length-1)],bot=A.H-10,th=Math.min(64,(bot-y0)*.2),N=25,x0=22,x1=A.W-22,X=v=>x0+(x1-x0)*v/N;
 const ty=y0+(bot-th-y0)*.62;g.font=`700 ${A.narrow?14:16}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';
 if(S.di<DIR.length){wrap(g,D.t,A.W-90,g.font).forEach((t,i)=>g.fillText(t,14,y0+4+i*20));robo(g,A.W-38,y0+80,Math.min(70,ty-y0-40),dk)}
 g.strokeStyle=dk?'#cbd5e1':'#334155';g.lineWidth=3;g.beginPath();g.moveTo(x0,ty);g.lineTo(x1,ty);g.stroke();
 for(let v=0;v<=N;v++){const big=v%5===0;g.lineWidth=big?2.5:1.2;g.beginPath();g.moveTo(X(v),ty-(big?10:5));g.lineTo(X(v),ty+(big?10:5));g.stroke();if(big){g.font=`700 ${A.narrow?12:14}${F}`;g.textAlign='center';g.textBaseline='top';g.fillStyle=dk?LIGHT:INK;g.fillText(v,X(v),ty+13)}}
 G.zones=[];if(S.di>=DIR.length)return;const sx=X(D.s);
 if(S.way!=null){g.fillStyle=dk?'rgba(134,239,172,.22)':'rgba(4,120,87,.14)';const a=S.way>0?sx:x0,b=S.way>0?x1:sx;g.fillRect(a,ty-22,b-a,44)}
 g.fillStyle=SEL;g.beginPath();g.moveTo(sx,ty-14);g.lineTo(sx-9,ty-30);g.lineTo(sx+9,ty-30);g.closePath();g.fill();g.font=`900 ${A.narrow?14:16}${F}`;g.textAlign='center';g.textBaseline='bottom';g.fillStyle=dk?'#93c5fd':SEL;g.fillText('Start '+D.s,sx,ty-32);
 if(S.way!=null&&S.pin>0){const ax=X(D.a),py=ty+46-S.pin*18;g.strokeStyle=ROBO;g.lineWidth=3;g.beginPath();g.moveTo(ax,ty);g.lineTo(ax,py);g.stroke();
  g.fillStyle=ROBO;rr(g,ax-36,py,72,26,8);g.fill();g.fillStyle='#ffffff';g.font=`900 15${F}`;g.textBaseline='middle';g.fillText('Robo: '+D.a,ax,py+13)}
 const tw=(A.W-24)/2,ty2=bot-th;if(S.way==null){[['\u2190 Fewer',false],['More \u2192',true]].forEach(([t,m],i)=>{const r={k:'way',m,x:8+i*(tw+8),y:ty2,w:tw,h:th};G.zones.push(r);box(r,t,S.wayBad===(m?2:1)?'no':'',A.narrow?17:19)})}
 else if(S.pin>=1){[['Makes sense',true],['Cannot be right',false]].forEach(([t,m],i)=>{const r={k:'judge',m,x:8+i*(tw+8),y:ty2,w:tw,h:th};G.zones.push(r);box(r,t,'',A.narrow?16:18)})}}
function drawHats(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,cols=5,cw=(A.W-16)/cols,u=Math.min(32,cw*.4,(bot-y0)*.085),rowH=u*2.9;G.kids=[];
 const cols2=['#2563eb','#16a34a','#db2777','#7c3aed','#ea580c'];for(let i=0;i<10;i++){const x=8+cw*(i%cols+.5),y=y0+u*1.6+Math.floor(i/cols)*rowH;kid(g,x,y,u,cols2[i%5],dk,S.on[i]);G.kids.push({i,x:x-cw/2+2,y:y-u*1.5,w:cw-4,h:u*2.8})}
 const py=y0+u*1.6+rowH*2+4,left=13-S.hats;G.pile={x:8,y:py,w:A.W-16,h:Math.max(54,bot-py)};g.fillStyle=dk?'#1e293b':'#f8fafc';rr(g,G.pile.x,G.pile.y,G.pile.w,G.pile.h,12);g.fill();g.strokeStyle=S.hats>=10?NO:EDGE;g.lineWidth=S.hats>=10?3:1.5;g.stroke();
 g.font=`800 ${A.narrow?14:16}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';g.fillText(`Robo's hats: ${left} left`,18,py+6);
 const hs=Math.min(34,(G.pile.w-24)/7);for(let k=0;k<left;k++){if(drag&&k===left-1)continue;hatAt(g,22+hs*.5+(k%7)*hs*1.02,py+30+hs*.6+Math.floor(k/7)*hs*.8,hs*.9)}
 if(S.hats>=10){g.font=`900 ${A.narrow?15:17}${F}`;g.fillStyle=dk?'#fca5a5':NO;g.textAlign='right';g.fillText('No child left!',A.W-18,py+6)}
 if(drag&&drag.hat)hatAt(g,drag.x,drag.y,hs)}
function drawReal(y0){const g=A.ctx,dk=A.col.dark,cols=A.narrow?2:3,rows=6/cols,tw=(A.W-16-(cols-1)*8)/cols,th=Math.min(140,(A.H-y0-12-(rows-1)*8)/rows);G.cards=[];
 REAL.forEach((R,i)=>{const r={i,x:8+(i%cols)*(tw+8),y:y0+4+Math.floor(i/cols)*(th+8),w:tw,h:th};G.cards.push(r);const st=S.found[R.k]?'no':S.okSeen[R.k]?'ok':'';
  g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='ok'?OK:EDGE;g.lineWidth=st?3:1.5;g.stroke();
  const s=Math.min(r.h*.5,r.w*.55,70);icon(g,R.k,r.x+r.w/2,r.y+s*.6+6,s,dk);const f=`800 ${A.narrow?13:15}${F}`,L=wrap(g,R.t,r.w-12,f);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';
  L.forEach((t,k)=>g.fillText(t,r.x+r.w/2,r.y+r.h-6-(L.length-k)*17));if(st){g.font=`900 17${F}`;g.textAlign='right';g.fillStyle=st==='no'?(dk?'#fca5a5':NO):(dk?'#86efac':OK);g.fillText(st==='no'?'\u2717':'\u2713',r.x+r.w-8,r.y+6)}})}
function drawBoat(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-10,th=Math.min(62,(bot-y0)*.17),qy=bot-th-38,wy=qy-14,bw=Math.min(A.W*.8,420),bx=(A.W-bw)/2,bh=Math.min(60,(wy-y0)*.3);
 g.fillStyle=dk?'#0c4a6e':'#bae6fd';g.fillRect(8,wy-bh*.3,A.W-16,bh*.3+6);g.fillStyle='#92400e';g.beginPath();g.moveTo(bx,wy-bh);g.lineTo(bx+bw,wy-bh);g.lineTo(bx+bw*.88,wy);g.lineTo(bx+bw*.12,wy);g.closePath();g.fill();
 const r=Math.min(16,bw/26),ay=wy-bh-r*.9;for(let i=0;i<8;i++)sheep(g,bx+bw*.1+i*(bw*.62/7),ay,r,i>=5);kid(g,bx+bw*.86,ay-r*1.4,r*1.6,'#1e3a8a',dk);
 g.fillStyle=INK;g.fillRect(bx+bw*.86-r*1.1,ay-r*3.1,r*2.2,r*.4);g.fillRect(bx+bw*.86-r*.7,ay-r*3.7,r*1.4,r*.7);
 g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';g.fillText('5 sheep and 3 goats on a boat',14,y0+2);
 G.tiles=[];if(S.bq>=BOAT.length)return;const Q=BOAT[S.bq];g.font=`900 ${A.narrow?16:18}${F}`;g.textAlign='center';g.fillText(Q.q,A.W/2,qy);
 const tw=(A.W-32)/3;Q.o.forEach(([t,tag],i)=>{const r={tag,x:8+i*(tw+8),y:bot-th,w:tw,h:th};G.tiles.push(r);box(r,t,S.bpick===tag?'no':'',A.narrow?14:16)})}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,o=S.o,bh=Math.max(64,(A.H-y0)*.18),bw=(A.W-24)/2;G.bins=[];
 [['Makes sense',true],['Cannot be right',false]].forEach(([t,sense],i)=>{const r={sense,x:8+i*(bw+8),y:y0+4,w:bw,h:bh};G.bins.push(r);const over=drag&&drag.hi!=null&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:sense?OK:NO;g.lineWidth=over?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+r.w/2,r.y+8);
  const n=Object.keys(o.at).filter(j=>o.at[j]===sense).length;g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#86efac':OK;if(n)g.fillText(`\u2713 ${n} sorted`,r.x+r.w/2,r.y+32)});
 const cw=(A.W-24)/2,ch=Math.min(76,(A.H-y0-bh-24)/3-8);let j=0;G.hcards=[];
 HW.forEach((H,i)=>{if(o.at[i]!=null)return;const r={hi:i,x:8+(j%2)*(cw+8),y:y0+bh+14+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.hcards.push(r);if(drag&&drag.hi===i)return;hcard(r,H.t,o.bad===i?'no':o.pick===i?'sel':'')});
 if(drag&&drag.hi!=null)hcard({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},HW[drag.hi].t,'sel')}
function hcard(r,t,st){const g=A.ctx;g.fillStyle=st==='no'?'#fee2e2':'#ffffff';rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`700 ${A.narrow?14:16}${F}`,L=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';L.forEach((x,k)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*17))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: does it make sense?',1);robo(g,A.W/2,A.H-20,Math.min(160,A.H*.4),dk);return}
 const n=Object.keys(S.found).length,s=Object.keys(S.o.at).length,head={dir:[S.dirOk===3?DONE[0]:`More or fewer? Story ${Math.min(S.di+1,3)} of 3.`,S.dirOk===3],hats:[S.hatOk?DONE[1]:`Give out the hats (${S.hats} of 13 given).`,S.hatOk],
  real:[n===3?DONE[2]:`Tap what cannot be true (${n} of 3).`,n===3],boat:[S.bq>=2?DONE[3]:`Question ${S.bq+1} of 2.`,S.bq>=2],sort:[s===6?DONE[4]:`Sort Robo's answers (${s} of 6).`,s===6]}[m];
 const y=banner(head[0],head[1]);({dir:drawDir,hats:drawHats,real:drawReal,boat:drawBoat,sort:drawSort})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='dir'){const z=(G.zones||[]).find(q=>inside(p,q));if(z)z.k==='way'?pickWay(z.m):judgeDir(z.m);return false}
 if(m==='hats'){if(S.hats<13&&S.on.indexOf(0)>=0&&inside(p,G.pile)){drag={hat:1,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const k=(G.kids||[]).find(q=>inside(p,q));if(k&&!S.on[k.i])giveHat(k.i);else if(inside(p,G.pile))giveHat();return false}
 if(m==='real'){const t=(G.cards||[]).find(q=>inside(p,q));if(t)tapReal(t.i);return false}
 if(m==='boat'){const t=(G.tiles||[]).find(q=>inside(p,q));if(t)answerBoat(t.tag);return false}
 if(m==='sort'){const w=(G.hcards||[]).find(q=>inside(p,q));if(w){drag={hi:w.hi,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>inside(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.sense)}return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;
 if(d.hat){const k=(G.kids||[]).find(q=>inside(p,q));if(k&&!S.on[k.i])return giveHat(k.i);if(Math.hypot(p.x-d.x0,p.y-d.y0)<10)return giveHat();return A.redraw()}
 const bn=G.bins.find(q=>inside(p,q));if(bn)return place(d.hi,bn.sense);if(Math.hypot(p.x-d.x0,p.y-d.y0)<10){S.o.pick=d.hi;return reply(`Picked "${HW[d.hi].t}" Now tap a box.`,false)}A.redraw()}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='dir'&&S.di<DIR.length){if(S.way==null){b('Fewer than the start',()=>pickWay(false));b('More than the start',()=>pickWay(true))}else if(S.pin>=1){b('Makes sense',()=>judgeDir(true));b('Cannot be right',()=>judgeDir(false))}}
 if(m==='hats'&&!S.hatOk){if(S.on.indexOf(0)>=0)b('Put a hat on the next child',()=>giveHat());else{b('13 of 10 can be right',()=>sayHats(true));b('13 of 10 cannot be right',()=>sayHats(false))}}
 if(m==='real')REAL.forEach((R,i)=>{if(!S.found[R.k]&&!S.okSeen[R.k])b(`Cannot be true: ${R.t}`,()=>tapReal(i))});
 if(m==='boat'&&S.bq<BOAT.length)BOAT[S.bq].o.forEach(([t,tag])=>b(t,()=>answerBoat(tag)));
 if(m==='sort'&&S.o){const hi=HW.findIndex((_,i)=>S.o.at[i]==null);if(hi>=0){b(`"${HW[hi].t}" makes sense`,()=>place(hi,true));b(`"${HW[hi].t}" cannot be right`,()=>place(hi,false))}}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>judge(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function judge(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=slipOf(tag);fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+m)+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':m)}
/* ---- steps ---- */
function wipe(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{di:0,way:null,wayBad:0,pin:0,dirOk:0,on:Array(10).fill(0),hats:0,hatOk:0,found:{},okSeen:{},wrongT:null,bq:0,bpick:null,busy:0,o:{at:{},pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){wipe();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,gap){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=gap;setTimeout(()=>{if(e===epoch)f()},t)})}
const dirActs=[];DIR.forEach(D=>{dirActs.push(()=>pickWay(D.ch>0),()=>judgeDir((D.a>D.s)===(D.ch>0)))});
const STEPS=[
{h:'More or fewer?',p:TXT[0],predict:{q:'Robo used both numbers in his sum. Does that mean his answer is right?',opts:['Yes, he used the numbers','Not always: check it makes sense'],ans:1},task:'Check all 3 of Robo\'s answers',show:()=>auto(0,dirActs,850),go:()=>enter(0,()=>S.dirOk===3)},
{h:'Some and all',p:TXT[1],predict:{q:'There are 10 children. Can 13 of them have a hat?',opts:['Yes, if there are 13 hats','No, 13 is more than all 10'],ans:1},task:'Give out the hats, then decide',show:()=>auto(1,[...Array(10)].map(()=>()=>giveHat()).concat([()=>sayHats(false)]),300),go:()=>enter(1,()=>S.hatOk)},
{h:'Could it be true?',p:TXT[2],task:'Find the 3 that cannot be true',show:()=>auto(2,[1,2,4].map(i=>()=>tapReal(i)),800),go:()=>enter(2,()=>Object.keys(S.found).length===3)},
{h:'The trick question',p:TXT[3],predict:{q:'5 sheep and 3 goats are on a boat. How old is the captain?',opts:['8, because 5 and 3 make 8','The story does not tell us'],ans:1},task:'Answer both questions',show:()=>auto(3,[()=>answerBoat('add'),()=>answerBoat('tell'),()=>answerBoat('8')],1000),go:()=>enter(3,()=>S.bq>=2)},
{h:'Check Robo\'s homework',p:TXT[4],task:'Sort all 6 answers',show:()=>auto(4,HW.map((H,i)=>()=>place(i,!!H.ok)),550),go:()=>enter(4,()=>Object.keys(S.o.at).length===6)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Make sense lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});controls()}}).start()})})();
