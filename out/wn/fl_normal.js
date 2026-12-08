/* Flagship – The normal distribution (Mathematics, ages 16-18; CCSS HSS-ID.A.4, A-level statistics). The learner drops
   balls through a peg board and sees chance build a bell; drags a curve onto apple data to see that mu only moves it;
   drags the inflection handle at mu + sigma and watches the peak halve as sigma doubles; shades bands to find 68, 95 and
   99.7%; shades height ranges for N(170, 8^2); and sorts data sets into normal or not. Then a challenge.
   Not flagsdev (computing a standard deviation) or the distribution-shape sorter: this lab is the normal model itself. */
(()=>{const N=NRM,{INK,PAPER,BLUE,SKY,GOLD,GOOD,BAD,GRID,FF}=N;
function slip(tag){let m='Sketch the curve, mark \u03bc and each \u03c3 step, then add the 68-95-99.7 pieces.';
 if(tag==='onetail')m='95% is inside \u03bc \u00b1 2\u03c3, so 5% is outside, split over two tails. Above 60 (that is \u03bc + 2\u03c3) is only half of it: 2.5%.';
 if(tag==='flip')m='That is the part below 60. Above \u03bc + 2\u03c3 is the small right tail: 2.5%.';
 if(tag==='k2')m='85 to 115 is \u03bc \u00b1 1\u03c3 (15 each way), so it is about 68%. 95% needs \u00b1 2\u03c3: 70 to 130.';
 if(tag==='half')m='34% is only one side, 100 to 115. Both sides of the mean give 34 + 34 = 68%.';
 if(tag==='height'||tag==='same')m='The area must stay 1. Twice as wide means half as high: the peak is 1 \u00f7 (\u03c3\u221a(2\u03c0)).';
 if(tag==='var')m='N(\u03bc, \u03c3\u00b2) gives the variance second. Variance 9 means \u03c3 = \u221a9 = 3.';
 if(tag==='square')m='81 squares it again. The second number is already \u03c3\u00b2 = 9, so \u03c3 = 3.';
 if(tag==='fits')m='That one is a single symmetric group, so a normal model is fine. Waiting times are skewed, with a long right tail and none below 0.';
 if(tag==='exact')m='Probability is area. A single value has no width, so P(X = 170) = 0; ask for a range such as P(169.5 < X < 170.5).';
 if(tag==='infl')m='The curve changes from bending down to bending up at exactly one \u03c3 either side of the mean.';
 return m}
VIS.reg('flagnormal',c=>{
let A,pad,quiz,qi=-1,ep=0,grab=null,zones=[];const S={};
const MODE=['board','mean','sd','band','use','fit','quiz'];
const on=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const USE=[[-1,1],[2,3],[-2,1]],USEWORD=['162 to 178 cm','taller than 186 cm','154 to 178 cm'];
function tell(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' '+state());buttons();A.redraw();S.check()}
function state(){const m=MODE[A.step];if(m==='board')return`${S.n} balls dropped.`;if(m==='mean')return`Curve mean ${S.mu} g; data centred at ${S.dm} g.`;
 if(m==='sd')return`\u03c3 = ${S.sd} g, peak height ${(N.pdf(0,0,S.sd)).toFixed(4)}; data \u03c3 = ${S.ds} g.`;if(m==='band')return`Shaded within ${S.k.toFixed(1)}\u03c3: ${(N.erf(S.k/Math.SQRT2)*100).toFixed(1)}%.`;
 if(m==='use')return`Shaded ${hLabel(S.lo,0)} to ${hLabel(S.hi,1)}: about ${N.ruleArea(S.lo,S.hi)}%.`;return''}
const hLabel=(k,top)=>k===-3&&!top?'146 cm and below':k===3&&top?'194 cm and above':`${170+8*k} cm`;
/* ---- step 1: the peg board, seeded so a run is repeatable ---- */
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
function drop(k){if(S.n>=600)return;for(let i=0;i<k;i++){let b=0;const path=[0];for(let r=0;r<10;r++){b+=rnd()<.5?0:1;path.push(b)}S.box[b]++;S.path=path}S.n+=k;A.sound.tick();
 const mid=S.box[4]+S.box[5]+S.box[6],edge=S.box[0]+S.box[1]+S.box[9]+S.box[10];tell(`${S.n} balls. Middle three bins: ${mid}. Four edge bins: ${edge}.`)}
/* ---- step 2: the mean ---- */
function setMu(v){v=Math.max(115,Math.min(195,Math.round(v)));if(v===S.mu)return;S.mu=v;A.sound.tick();
 if(v===S.dm){if(S.dm===150){S.dm=160;A.sound.pop();return tell('On the data. Now every apple gains 10 g. Fit the curve again.')}S.won=1;A.sound.pop();return tell('On the data again: \u03bc = 160 g. Same shape, moved 10 g right.')}
 tell(`\u03bc = ${v} g. The peak is ${Math.abs(v-S.dm)} g ${v<S.dm?'left':'right'} of the data.`,false)}
/* ---- step 3: the standard deviation ---- */
function setSd(v){v=Math.max(5,Math.min(25,Math.round(v)));if(v===S.sd)return;S.sd=v;A.sound.tick();const h=N.pdf(0,0,v).toFixed(4);
 if(v===S.ds){if(S.ds===10){S.ds=20;S.h10=h;A.sound.pop();return tell(`\u03c3 = 10 g fits batch A. Peak height ${h}. Now fit batch B.`)}S.won=1;A.sound.pop();return tell(`\u03c3 = 20 g fits batch B. Peak height ${h}: half of ${S.h10}.`)}
 tell(`\u03c3 = ${v} g, peak height ${h}. ${v<S.ds?'Too narrow':'Too wide'} for the data.`)}
/* ---- step 4: a band of +/- k sigma ---- */
function setK(v){v=Math.max(.1,Math.min(3.5,Math.round(v*10)/10));if(v===S.k)return;S.k=v;A.sound.tick();const pc=(N.erf(v/Math.SQRT2)*100).toFixed(1);
 if([1,2,3].includes(v)&&!S.hit[v]){S.hit[v]=1;A.sound.pop();return tell(`Within ${v}\u03c3: ${pc}%, about ${['68','95','99.7'][v-1]}%.`)}tell(`Within ${v.toFixed(1)}\u03c3: ${pc}%.`)}
/* ---- step 5: shade a height range ---- */
function setEnd(which,k){k=Math.max(-3,Math.min(3,Math.round(k)));if(which==='lo'){if(k>=S.hi||k===S.lo)return;S.lo=k}else{if(k<=S.lo||k===S.hi)return;S.hi=k}A.sound.tick();
 const pc=N.ruleArea(S.lo,S.hi),T=USE[S.u];let msg=`${hLabel(S.lo,0)} to ${hLabel(S.hi,1)}: about ${pc}%.`;
 if(S.lo===T[0]&&S.hi===T[1]){A.sound.pop();msg=`${USEWORD[S.u]}: about ${pc}%.`;S.u++;if(S.u<USE.length)msg+=` Next: shade ${USEWORD[S.u]}.`;else S.won=1}tell(msg)}
/* ---- step 6: sort data sets ---- */
function sortCard(i,b){const D=N.DATA[i];if(S.put[i]!=null)return;if((b===0)!==!!D.fit){S.miss=b;A.sound.miss();return tell(D.why,true)}S.put[i]=b;S.miss=null;A.sound.pop();tell(D.why)}
const nextCard=()=>N.DATA.findIndex((_,i)=>S.put[i]==null);
/* ---------- drawing ---------- */
const dark=()=>A.col.dark,ink=()=>dark()?PAPER:INK;
function rowsOf(g,text,w){const rows=[];let row='';for(const x of text.split(' ')){const t=row?row+' '+x:x;if(row&&g.measureText(t).width>w){rows.push(row);row=x}else row=t}rows.push(row);return rows}
function head(text,won){const g=A.ctx,fs=A.narrow?15:17;g.font=`700 ${fs}${FF}`;const rows=rowsOf(g,text,A.W-40),h=rows.length*fs*1.3+12;
 g.fillStyle=won?(dark()?'#14532d':'#dcfce7'):(dark()?'#1e293b':'#ffffff');g.fillRect(10,8,A.W-20,h);g.strokeStyle=won?GOOD:GRID;g.lineWidth=won?2.5:1;g.strokeRect(10,8,A.W-20,h);
 g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,20,14+i*fs*1.3));let y=h+14;
 if(S.msg&&!won){g.font=`600 ${fs-2}${FF}`;g.fillStyle=S.bad?(dark()?'#fca5a5':BAD):(dark()?'#93c5fd':BLUE);rowsOf(g,S.msg,A.W-32).slice(0,3).forEach(t=>{g.fillText(t,16,y);y+=fs+2});y+=4}return y}
/* an axis from a to b along the bottom; returns the x mapping */
function axis(a,b,top,ticks,lab){const g=A.ctx,L=30,R=A.W-18,base=A.H-34,X=v=>L+(v-a)/(b-a)*(R-L);g.strokeStyle=GRID;g.lineWidth=1.5;g.beginPath();g.moveTo(L,base);g.lineTo(R,base);g.stroke();
 g.font=`600 ${A.narrow?11:12}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';ticks.forEach(t=>{g.fillRect(X(t)-.5,base,1,5);g.fillText(lab?lab(t):String(t),X(t),base+7)});return{X,base,top,L,R}}
function curve(ax,m,s,scale,col,fill){const g=A.ctx;g.beginPath();for(let px=ax.L;px<=ax.R;px+=2){const v=ax.vOf(px),y=ax.base-scale*N.pdf(v,m,s);px===ax.L?g.moveTo(px,y):g.lineTo(px,y)}
 if(fill){g.lineTo(ax.R,ax.base);g.lineTo(ax.L,ax.base);g.closePath();g.fillStyle=fill;g.fill()}else{g.strokeStyle=col;g.lineWidth=3;g.stroke()}}
function shade(ax,m,s,scale,v0,v1,col){const g=A.ctx;g.beginPath();g.moveTo(ax.X(v0),ax.base);for(let v=v0;v<=v1+1e-9;v+=(v1-v0)/80)g.lineTo(ax.X(v),ax.base-scale*N.pdf(v,m,s));g.lineTo(ax.X(v1),ax.base);g.closePath();g.fillStyle=col;g.fill()}
function bars(ax,list,scale){const g=A.ctx;g.fillStyle=dark()?'#334155':'#cbd5e1';list.forEach(b=>{const x=ax.X(b.x0),w=ax.X(b.x1)-x-1,h=b.c*scale;g.fillRect(x,ax.base-h,w,h)})}
function knob(x,y,label){const g=A.ctx;g.fillStyle=GOLD;g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle=dark()?PAPER:'#ffffff';g.lineWidth=2.5;g.stroke();
 g.font=`700 ${A.narrow?11:12}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='bottom';g.fillText(label,x,y-16)}
const mk=(a,b,top,ticks,lab)=>{const ax=axis(a,b,top,ticks,lab);ax.vOf=px=>a+(px-ax.L)/(ax.R-ax.L)*(b-a);return ax};
const PAINT={
 board(y){const g=A.ctx,cx=A.W/2,rowH=Math.min(16,(A.H-y-150)/11),gap=Math.min(26,(A.W-60)/11);S.rect={x:cx-gap*6,y,w:gap*12,h:rowH*11+8};
  g.fillStyle=ink();for(let r=0;r<10;r++)for(let j=0;j<=r;j++){g.beginPath();g.arc(cx+(j-r/2)*gap,y+10+r*rowH,3,0,7);g.fill()}
  if(S.path){g.strokeStyle=GOLD;g.lineWidth=2;g.beginPath();S.path.forEach((b,r)=>{const x=cx+(b-r/2)*gap,yy=y+4+r*rowH;r?g.lineTo(x,yy):g.moveTo(x,yy)});g.stroke()}
  const base=A.H-34,top=y+rowH*11+16,mx=Math.max(20,...S.box);g.font=`600 ${A.narrow?10:12}${FF}`;g.textAlign='center';g.textBaseline='top';
  S.box.forEach((n,k)=>{const x=cx+(k-5)*gap,h=n/mx*(base-top);g.fillStyle=dark()?'#60a5fa':BLUE;g.fillRect(x-gap/2+2,base-h,gap-4,h);g.fillStyle=ink();g.fillText(String(n),x,base+6)});
  if(S.n>=200){g.strokeStyle=GOLD;g.lineWidth=3;g.beginPath();for(let k=0;k<=100;k++){const v=k/10,x=cx+(v-5)*gap,h=S.n*N.pdf(v,5,Math.sqrt(2.5))/mx*(base-top);k?g.lineTo(x,base-h):g.moveTo(x,base-h)}g.stroke()}
  zones.push({...S.rect,tap:()=>drop(20)})},
 mean(y){const ax=mk(110,200,y,[120,140,160,180,200]),data=N.bins(200,S.dm,10,S.dm-35,S.dm+35,5),sc=(ax.base-y-20)/Math.max(...data.map(b=>b.c));bars(ax,data,sc);
  const k=sc*200*5;curve(ax,S.mu,10,k,dark()?'#60a5fa':BLUE);const px=ax.X(S.mu),py=ax.base-k*N.pdf(S.mu,S.mu,10);knob(px,py,`\u03bc = ${S.mu} g`);zones.push({x:px-26,y:py-26,w:52,h:52,drag:'mu',ax})},
 sd(y){const ax=mk(90,210,y,[90,110,130,150,170,190,210]),data=N.bins(200,150,S.ds,150-3*S.ds,150+3*S.ds,5),sc=(ax.base-y-30)/(200*5*N.pdf(0,0,5));bars(ax,data,sc);
  const k=sc*200*5;curve(ax,150,S.sd,k,dark()?'#60a5fa':BLUE);const px=ax.X(150+S.sd),py=ax.base-k*N.pdf(150+S.sd,150,S.sd);knob(px,py,`\u03c3 = ${S.sd}`);
  const g=A.ctx;g.font=`600 ${A.narrow?12:13}${FF}`;g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';g.fillText(`Peak height ${N.pdf(0,0,S.sd).toFixed(4)}  \u00b7  area 1`,34,y);zones.push({x:px-26,y:py-26,w:52,h:52,drag:'sd',ax})},
 band(y){const ax=mk(-3.6,3.6,y,[-3,-2,-1,0,1,2,3],t=>t?`${t>0?'+':'\u2212'}${Math.abs(t)}\u03c3`:'\u03bc'),k=(ax.base-y-30)/N.pdf(0,0,1);
  shade(ax,0,1,k,-S.k,S.k,dark()?'rgba(96,165,250,.45)':'rgba(29,78,216,.25)');curve(ax,0,1,k,dark()?'#60a5fa':BLUE);const px=ax.X(S.k),g=A.ctx;
  g.font=`700 ${A.narrow?14:16}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';g.fillText(`${(N.erf(S.k/Math.SQRT2)*100).toFixed(1)}% within ${S.k.toFixed(1)}\u03c3`,A.W/2,y);
  knob(px,ax.base-14,'');zones.push({x:px-26,y:ax.base-40,w:52,h:52,drag:'k',ax})},
 use(y){const ax=mk(142,198,y,[146,154,162,170,178,186,194]),k=(ax.base-y-30)/N.pdf(170,170,8),v0=S.lo===-3?142:170+8*S.lo,v1=S.hi===3?198:170+8*S.hi;
  shade(ax,170,8,k,v0,v1,dark()?'rgba(96,165,250,.45)':'rgba(29,78,216,.25)');curve(ax,170,8,k,dark()?'#60a5fa':BLUE);const g=A.ctx;
  g.font=`700 ${A.narrow?14:16}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';g.fillText(`About ${N.ruleArea(S.lo,S.hi)}%`,A.W/2,y);
  [['lo',S.lo],['hi',S.hi]].forEach(([w,e])=>{const px=ax.X(170+8*e);knob(px,ax.base-14,'');zones.push({x:px-24,y:ax.base-40,w:48,h:52,drag:w,ax})})},
 fit(y){const g=A.ctx,cols=2,gap=10,w=(A.W-30)/cols,bh=A.narrow?84:96;N.BINS.forEach((t,b)=>{const r={x:10+b*(w+gap),y,w,h:bh};g.fillStyle=grab&&on(grab,r)?(dark()?'#172554':'#dbeafe'):S.miss===b?(dark()?'#450a0a':'#fee2e2'):(dark()?'#1e293b':'#f8fafc');
   g.fillRect(r.x,r.y,r.w,r.h);g.strokeStyle=S.miss===b?BAD:GRID;g.strokeRect(r.x,r.y,r.w,r.h);g.font=`700 ${A.narrow?13:15}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+w/2,r.y+8);
   g.font=`600 ${A.narrow?11:12}${FF}`;N.DATA.forEach((D,i)=>{if(S.put[i]!==b)return;const n=N.DATA.slice(0,i).filter((_,j)=>S.put[j]===b).length;g.fillText(D.s,r.x+w/2,r.y+28+n*16,w-10)});zones.push({...r,drop:b})});
  const i=nextCard();if(i<0)return;const D=N.DATA[i],cw=Math.min(300,A.W-40),home={x:A.W/2-cw/2,y:y+bh+16,w:cw,h:Math.min(130,A.H-y-bh-26)},r=grab?{...home,x:grab.x-cw/2,y:grab.y-home.h/2}:home;
  g.fillStyle=dark()?'#172554':'#dbeafe';g.fillRect(r.x,r.y,r.w,r.h);g.strokeStyle=BLUE;g.lineWidth=2.5;g.strokeRect(r.x,r.y,r.w,r.h);mini(D.k,r.x+20,r.y+r.h-22,r.w-40,r.h-60);
  g.font=`700 ${A.narrow?13:15}${FF}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='top';g.fillText(D.t,r.x+r.w/2,r.y+8,r.w-12);if(!grab)zones.push({...home,lift:i})}};
/* a small sketch of each data shape */
function mini(k,x,base,w,h){const g=A.ctx,f={bell:t=>Math.exp(-(((t-.5)*5)**2)),skew:t=>t<.15?t/.15:Math.exp(-(t-.15)*4.5),two:t=>Math.exp(-(((t-.25)*10)**2))+.8*Math.exp(-(((t-.75)*10)**2)),flat:t=>t>.05&&t<.95?.8:0}[k];
 g.fillStyle=dark()?'#60a5fa':BLUE;for(let i=0;i<12;i++){const t=(i+.5)/12,v=f(t);g.fillRect(x+i*w/12+1,base-v*h,w/12-2,v*h)}}
const AIM={board:()=>S.n>=200,mean:()=>!!S.won,sd:()=>!!S.won,band:()=>S.hit[1]&&S.hit[2]&&S.hit[3],use:()=>!!S.won,fit:()=>nextCard()<0};
const ASK={board:'Tap the board to drop 20 balls. Drop at least 200.',mean:'Drag the knob to put the peak on the data.',sd:'Drag the knob to fit \u03c3 to batch A, then batch B.',band:'Drag the knob: shade within 1\u03c3, 2\u03c3 and 3\u03c3.',use:'Shade 162 to 178 cm.',fit:'Drag each data set to a box.'};
function draw(){const g=A.ctx,m=MODE[A.step];zones=[];g.fillStyle=dark()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(m==='quiz'){const y=head('Challenge: use the normal model.',1),ax=mk(-3.6,3.6,y,[-3,-2,-1,0,1,2,3],t=>t?`${t>0?'+':'\u2212'}${Math.abs(t)}\u03c3`:'\u03bc');curve(ax,0,1,(ax.base-y-20)/N.pdf(0,0,1),dark()?'#60a5fa':BLUE);return}
 const i=MODE.indexOf(m),won=AIM[m]();PAINT[m](head(won?N.DONE[i]:m==='use'&&S.u?'Shade '+USEWORD[S.u]+'.':ASK[m],won));A.fx.draw(g)}
/* ---------- pointer ---------- */
function down(p){const z=[...zones].reverse().find(r=>on(p,r));if(!z)return false;if(z.drag){grab={k:z.drag,ax:z.ax,x:p.x,y:p.y};return true}
 if(z.lift!=null){grab={k:'card',i:z.lift,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;const v=grab.ax?grab.ax.vOf(p.x):0;
 if(grab.k==='mu')setMu(v);if(grab.k==='sd')setSd(v-150);if(grab.k==='k')setK(v);if(grab.k==='lo'||grab.k==='hi')setEnd(grab.k,(v-170)/8);if(grab.k==='card')A.redraw()}
function up(p){if(!grab)return;const G=grab;grab=null;A.redraw();if(G.k!=='card')return;const t=zones.find(r=>r.drop!=null&&on(p,r));if(t)sortCard(G.i,t.drop)}
/* ---------- buttons ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='board'){b('Drop 20 balls',()=>drop(20));b('Drop 100 balls',()=>drop(100))}
 if(m==='mean'){b('\u03bc \u2212 5 g',()=>setMu(S.mu-5));b('\u03bc \u2212 1 g',()=>setMu(S.mu-1));b('\u03bc + 1 g',()=>setMu(S.mu+1));b('\u03bc + 5 g',()=>setMu(S.mu+5))}
 if(m==='sd'){b('\u03c3 \u2212 1 g',()=>setSd(S.sd-1));b('\u03c3 + 1 g',()=>setSd(S.sd+1));b('\u03c3 + 5 g',()=>setSd(S.sd+5))}
 if(m==='band'){b('Narrower by 0.1\u03c3',()=>setK(S.k-.1));b('Wider by 0.1\u03c3',()=>setK(S.k+.1));b('Wider by 0.5\u03c3',()=>setK(S.k+.5))}
 if(m==='use'){b('Lower end \u2190 8 cm',()=>setEnd('lo',S.lo-1));b('Lower end \u2192 8 cm',()=>setEnd('lo',S.lo+1));b('Upper end \u2190 8 cm',()=>setEnd('hi',S.hi-1));b('Upper end \u2192 8 cm',()=>setEnd('hi',S.hi+1))}
 if(m==='fit'){const i=nextCard();if(i>=0)N.BINS.forEach((t,k)=>b(`${N.DATA[i].t}: ${t.toLowerCase()}`,()=>sortCard(i,k)))}}
/* ---------- challenge ---------- */
function ask(){qi++;const Q=N.QUIZ[qi%N.QUIZ.length],opts=[[Q.a,'ok'],...Q.o],s=(qi+2)%3,list=opts.slice(s).concat(opts.slice(0,s));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Pick an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),yes=t==='ok';if(yes)A.win();else A.sound.miss();
 const m=yes?`Yes: ${a}.`:slip(t);fb.innerHTML=(yes?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function reset(){ep++;grab=null;seed=7;for(const k in S)delete S[k];Object.assign(S,{n:0,box:Array(11).fill(0),path:null,mu:130,dm:150,sd:6,ds:10,h10:'',k:.5,hit:{},lo:-3,hi:3,u:0,put:{},miss:null,won:0,msg:null,bad:false,check:()=>{}})}
function enter(i){reset();if(MODE[i]==='use'){S.lo=-2;S.hi=0}c.say(N.SEE[i]);A.cv.setAttribute('aria-label',N.SEE[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&AIM[MODE[i]]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(N.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,fs,ms){STEPS[i].go();const e=ep;fs.forEach((f,k)=>setTimeout(()=>{if(e===ep)f()},(k+1)*(ms||420)))}
const STEPS=[
{h:'A bell from chance',p:N.TXT[0],predict:{q:'Drop 200 balls. Where will most land?',opts:['Spread evenly across the bins','Piled in the middle, thinning out both ways','Mostly at the two edges'],ans:1},task:'Drop at least 200 balls',
 show:()=>demo(0,[()=>drop(100),()=>drop(100)],600),go:()=>enter(0)},
{h:'\u03bc moves the curve',p:N.TXT[1],predict:{q:'Every apple gains 10 g. What happens to the fitted curve?',opts:['It moves 10 g right, same shape','It gets 10 g wider','It gets taller'],ans:0},task:'Fit the curve, then fit it again',
 show:()=>demo(1,[()=>setMu(140),()=>setMu(150),()=>setMu(160)],600),go:()=>enter(1)},
{h:'\u03c3 sets the spread',p:N.TXT[2],predict:{q:'Keep \u03bc, double \u03c3. What happens to the peak height?',opts:['It stays the same','It halves','It doubles'],ans:1},task:'Fit \u03c3 to batch A, then batch B',
 show:()=>demo(2,[()=>setSd(10),()=>setSd(15),()=>setSd(20)],600),go:()=>enter(2)},
{h:'68, 95, 99.7',p:N.TXT[3],predict:{q:'About what percentage lies within 1\u03c3 of the mean?',opts:['50%','68%','95%'],ans:1},task:'Shade within 1\u03c3, 2\u03c3 and 3\u03c3',
 show:()=>demo(3,[()=>setK(1),()=>setK(2),()=>setK(3)],600),go:()=>enter(3)},
{h:'Heights: N(170, 8\u00b2)',p:N.TXT[4],task:'Shade the three ranges',
 show:()=>demo(4,[()=>setEnd('lo',-1),()=>setEnd('hi',1),()=>setEnd('hi',3),()=>setEnd('lo',2),()=>setEnd('lo',-2),()=>setEnd('hi',1)],450),go:()=>enter(4)},
{h:'Normal or not?',p:N.TXT[5],predict:{q:'Incomes in a town: mean \u00a335,000, SD \u00a325,000. Is a normal model sensible?',opts:['Yes: any data with a mean and SD','No: it predicts many incomes below \u00a30'],ans:1},task:'Sort all six data sets',
 show:()=>demo(5,[()=>sortCard(0,0),()=>sortCard(1,0),()=>sortCard(1,1),()=>sortCard(2,0),()=>sortCard(3,1),()=>sortCard(4,1),()=>sortCard(5,0)],420),go:()=>enter(5)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.15,draw,onStep:X=>{quiz.hidden=X.step!==6;pad.hidden=X.step===6;buttons()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Normal curve buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
