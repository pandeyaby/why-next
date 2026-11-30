/* Flagship – gambling, loot boxes and the house edge (Personal & Social, Responsible Decision-Making, ages 12-13;
   DfE 2019 RSHE internet safety and harms, Gambling Act 2005, DCMS 2023 loot box guidance). Spin a European roulette
   wheel (drag it or press Spin) and find the green 0 that makes red 18 in 37; drag a slider from 10 to 10,000 bets and
   watch 20 players' balances fan out and then all sink along the -1/37 line; run 400,000 spins to test whether red is
   'due' after 3, 5 or 7 blacks; choose what to do after a near miss, at your limit and when offered a system; then
   drag the loot box slider to find how many boxes give an even chance of a 1 in 100 item. Data: house_art.js. */
(()=>{const H=HE;
VIS.reg('flaghouse',c=>{let A,ctl,chal,qn=-1,era=0,grip=null;const S={};
const PARTS=['wheel','many','streak','moment','loot','quiz'],part=()=>PARTS[A.step];
const dark=()=>A.col.dark,ink=()=>dark()?'#f1f5f9':H.INK,sz=n=>Math.round(A.narrow?n:n*1.08);
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const shuffle=(good,bad,k)=>{const a=[[good,'ok'],...bad],s=(k+1)%a.length;return a.slice(s).concat(a.slice(0,s))};
const pounds=v=>Math.abs(v)<1&&v?(v<0?'-':'')+Math.round(Math.abs(v)*100)+'p':(v<0?'-':'')+'\u00A3'+Math.abs(Math.round(v)).toLocaleString('en-GB');
let WH=null,TRACK=null,TILES=[];
function head(t,tone){const g=A.ctx;g.font=`800 ${sz(15)}${H.FONT}`;const L=H.wrap(g,t,A.W-34),lh=sz(15)*1.3,h=L.length*lh+14;
 g.fillStyle=tone==='ok'?(dark()?'#14532d':'#dcfce7'):tone==='no'?(dark()?'#7f1d1d':'#fee2e2'):(dark()?'#1e293b':'#ffffff');H.rr(g,8,8,A.W-16,h,12);g.fill();
 g.strokeStyle=tone==='ok'?H.OK:tone==='no'?H.NO:H.RIM;g.lineWidth=tone?2.4:1.1;g.stroke();g.fillStyle=ink();g.textAlign='left';g.textBaseline='top';L.forEach((r,i)=>g.fillText(r,17,15+i*lh));
 let y=h+12;if(S.say){g.font=`700 ${sz(13)}${H.FONT}`;g.fillStyle=S.oops?(dark()?'#fca5a5':H.NO):(dark()?'#86efac':H.OK);const k=A.narrow?3:2;H.wrap(g,S.say,A.W-34).slice(0,k).forEach((r,i)=>g.fillText(r,17,y+i*sz(13)*1.3));y+=k*sz(13)*1.3}return y+4}
function option(b,t,bad){const g=A.ctx;g.fillStyle=bad?'#fee2e2':'#ffffff';H.rr(g,b.x,b.y,b.w,b.h,12);g.fill();g.strokeStyle=bad?H.NO:H.RIM;g.lineWidth=bad?3.5:1.6;g.stroke();
 let n=sz(14),L;do{g.font=`700 ${n}${H.FONT}`;L=H.wrap(g,t,b.w-16);n--}while(L.length*n*1.25>b.h-8&&n>10);g.fillStyle=H.INK;g.textAlign='center';g.textBaseline='middle';L.forEach((s,i)=>g.fillText(s,b.x+b.w/2,b.y+b.h/2+(i-(L.length-1)/2)*n*1.25))}
function stat(x,y,label,val,col){const g=A.ctx;g.font=`600 ${sz(12)}${H.FONT}`;g.fillStyle=dark()?'#cbd5e1':'#475569';g.textAlign='left';g.textBaseline='top';g.fillText(label,x,y);g.font=`800 ${sz(18)}${H.FONT}`;g.fillStyle=col||ink();g.fillText(val,x,y+sz(12)*1.3)}
function slider(r,t,label){const g=A.ctx;TRACK=r;g.fillStyle=dark()?'#334155':'#e2e8f0';H.rr(g,r.x,r.y+r.h/2-5,r.w,10,5);g.fill();g.fillStyle='#7c3aed';H.rr(g,r.x,r.y+r.h/2-5,r.w*t,10,5);g.fill();
 g.fillStyle='#ffffff';g.strokeStyle='#5b21b6';g.lineWidth=3;g.beginPath();g.arc(r.x+r.w*t,r.y+r.h/2,15,0,7);g.fill();g.stroke();g.font=`700 ${sz(12)}${H.FONT}`;g.fillStyle=ink();g.textAlign='center';g.textBaseline='bottom';g.fillText(label,r.x+r.w*t,r.y+r.h/2-17)}
/* ---- 1: the wheel ---- */
function spin(k){const W=S.w;for(let j=0;j<k;j++){const i=Math.floor(W.r()*37),n=H.WHEEL[i];W.hit=i;W.spins++;if(H.colour(n)==='red'){W.wins++;W.bal++}else W.bal--;W.last=n}W.angle+=1.7+W.r()*2;A.sound.tick();
 tell(`Landed on ${W.last} (${H.colour(W.last)}). Red has won ${W.wins} of ${W.spins}. Money: ${pounds(W.bal)}.`,false)}
function zero(){S.w.found=true;A.sound.pop();tell('The green 0 is neither red nor black. So red wins in 18 of 37 pockets, and black in 18 of 37.',false)}
function paintWheel(){const W=S.w,g=A.ctx,fin=W.spins>=10&&W.found,y0=head(fin?H.DONE[0]:`Bet 1 pound on red: spin at least 10 times (${W.spins} so far), then find the pocket that is not red or black.`,fin?'ok':S.oops?'no':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 const side=A.narrow?0:r.w*.36,R=Math.min((r.w-side)/2-12,(A.narrow?r.h*.62:r.h)/2-12),cx=r.x+(r.w-side)/2,cy=r.y+R+12;H.wheel(g,cx,cy,R,W.angle,W.hit,W.found,dark());WH={cx,cy,R};
 const sx=A.narrow?r.x+8:r.x+r.w-side+8,sy=A.narrow?cy+R+18:r.y+20,gap=A.narrow?(r.w-16)/3:0;
 stat(sx,sy,'Red pockets','18 of 37','#dc2626');stat(sx+gap,sy+(A.narrow?0:sz(12)*4),'Red wins',`${W.wins} of ${W.spins}`);stat(sx+2*gap,sy+(A.narrow?0:sz(12)*8),'Money',pounds(W.bal),W.bal<0?(dark()?'#fca5a5':H.NO):(dark()?'#86efac':H.OK))}
/* ---- 2: many bets ---- */
const nOf=t=>Math.round(Math.pow(10,1+3*Math.max(0,Math.min(1,t))));
function setBets(t){const M=S.m;M.t=Math.max(0,Math.min(1,t));M.n=nOf(M.t);M.paths=H.players(20,M.n,11);const up=M.paths.filter(p=>p[p.length-1]>0).length;M.up=up;A.redraw();buttons();S.check()}
function paintMany(){const M=S.m,g=A.ctx,fin=M.n>=10000,y0=head(fin?H.DONE[1]:'Drag the slider to 10,000 bets. Watch how many players stay ahead.',fin?'ok':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 const ch={x:r.x,y:r.y,w:r.w,h:r.h*.62};H.chart(g,ch,M.paths,M.n,dark());const y1=ch.y+ch.h+8,avg=M.paths.reduce((s,p)=>s+p[p.length-1],0)/20;
 stat(r.x+6,y1,'Players ahead',`${M.up} of 20`,M.up?ink():(dark()?'#fca5a5':H.NO));stat(r.x+r.w*.36,y1,'Average',pounds(avg));stat(r.x+r.w*.68,y1,'Edge: 1/37',pounds(-M.n/37),dark()?'#fde047':'#a16207');
 slider({x:r.x+24,y:r.y+r.h-46,w:r.w-48,h:44},M.t,`${M.n.toLocaleString('en-GB')} bets`)}
/* ---- 3: is red due? ---- */
function test(L){const T=S.s;if(T.done.includes(L))return;const res=H.streakTest(400000,40+L,L);T.res[L]=res;T.done.push(L);A.sound.pop();
 tell(`After ${L} blacks in a row: red came next ${res.red.toLocaleString('en-GB')} times out of ${res.after.toLocaleString('en-GB')} (${(100*res.red/res.after).toFixed(1)}%). 18 in 37 is 48.6%.`,false)}
function paintStreak(){const T=S.s,g=A.ctx,fin=T.done.length>=2,y0=head(fin?H.DONE[2]:`Run the test for 2 streak lengths (${T.done.length} of 2). Tap a streak button below the spins.`,fin?'ok':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 const seq=[17,4,26,15,2,8,10,13,24,33],cw=Math.min(40,(r.w-20)/10);seq.forEach((n,i)=>{const x=r.x+10+i*(cw+2),y=r.y+4,c=H.colour(n);g.fillStyle=c==='red'?'#dc2626':c==='black'?'#111827':'#15803d';H.rr(g,x,y,cw,cw,6);g.fill();g.fillStyle='#ffffff';g.font=`700 ${Math.round(cw*.4)}${H.FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),x+cw/2,y+cw/2)});
 g.fillStyle=ink();g.font=`700 ${sz(13)}${H.FONT}`;g.textAlign='left';g.textBaseline='top';g.fillText('Last 10 spins: 5 blacks in a row. Next?',r.x+10,r.y+cw+10);
 const top=r.y+cw+12+sz(13)*1.6;TILES=[3,5,7].map((L,i)=>({i:L,x:r.x+8+i*(r.w-16)/3,y:top,w:(r.w-16)/3-8,h:48}));TILES.forEach(b=>option(b,`After ${b.i} blacks`+(T.done.includes(b.i)?' \u2713':''),false));
 const bt=top+60,bw=r.w-24,rows=[['All spins',T.done.length?T.res[T.done[0]].allRed/400000:18/37]].concat(T.done.map(L=>[`After ${L} blacks`,T.res[L].red/T.res[L].after]));
 rows.forEach(([lab,v],i)=>{const y=bt+i*44;g.fillStyle=dark()?'#334155':'#e2e8f0';H.rr(g,r.x+12,y+18,bw,18,6);g.fill();g.fillStyle='#dc2626';H.rr(g,r.x+12,y+18,bw*v,18,6);g.fill();
  g.fillStyle=ink();g.font=`700 ${sz(12)}${H.FONT}`;g.textAlign='left';g.textBaseline='top';g.fillText(`${lab}: red ${(100*v).toFixed(1)}%`,r.x+12,y)});
 const x5=r.x+12+bw*18/37;g.strokeStyle=dark()?'#fde047':'#a16207';g.lineWidth=2;g.setLineDash([4,3]);g.beginPath();g.moveTo(x5,bt+12);g.lineTo(x5,bt+rows.length*44);g.stroke();g.setLineDash([])}
/* ---- 4: moments ---- */
function pick(j){const Q=S.q;if(Q.k>=3||Q.wait)return;const E=H.MOMENTS[Q.k],[,tag]=shuffle(E.ok,E.o,Q.k)[j];if(tag!=='ok'){Q.miss=j;A.sound.miss();return tell(slip(tag),true)}
 Q.miss=-1;Q.wait=true;A.sound.pop();tell('Yes: '+E.ok,false);const e0=era;setTimeout(()=>{if(e0!==era)return;Q.wait=false;Q.k++;tell(Q.k>=3?'Three good calls.':'Next moment...',false)},700)}
function paintMoment(){const Q=S.q,g=A.ctx,fin=Q.k>=3,E=H.MOMENTS[Math.min(Q.k,2)],y0=head(fin?H.DONE[3]:`${E.cue} (${Q.k+1} of 3)`,fin?'ok':S.oops?'no':''),r={x:8,y:y0,w:A.W-16,h:(A.H-y0)*.3};
 g.fillStyle=dark()?'#1e293b':'#ede9fe';H.rr(g,r.x,r.y,r.w,r.h,12);g.fill();H.emo(g,fin?'\u2705':E.e,r.x+r.w/2,r.y+r.h/2,r.h*.6);if(fin){TILES=[];return}
 const o=shuffle(E.ok,E.o,Q.k),cols=A.narrow?1:3,top=r.y+r.h+10,w=(A.W-16-10*(cols-1))/cols,h=Math.max(50,Math.min(84,(A.H-top-8)/Math.ceil(3/cols)-10));
 TILES=o.map((x,i)=>({i,x:8+(i%cols)*(w+10),y:top+Math.floor(i/cols)*(h+10),w,h}));TILES.forEach((b,i)=>option(b,o[i][0],Q.miss===i))}
/* ---- 5: loot boxes ---- */
function setBoxes(n){const B=S.b;B.n=Math.max(1,Math.min(200,Math.round(n)));A.redraw();buttons();S.check()}
function paintLoot(){const B=S.b,g=A.ctx,p=H.pRare(B.n),fin=B.n===69,y0=head(fin?H.DONE[4]:'A rare item is 1 in 100. Find the fewest boxes that give at least an even (50%) chance.',fin?'ok':''),r={x:8,y:y0,w:A.W-16,h:A.H-y0-8};
 const ch={x:r.x,y:r.y,w:r.w,h:r.h*.55};g.fillStyle=dark()?'#0f172a':'#ffffff';H.rr(g,ch.x,ch.y,ch.w,ch.h,10);g.fill();g.strokeStyle=H.RIM;g.lineWidth=1;g.stroke();
 const X=n=>ch.x+14+(ch.w-28)*n/200,Y=v=>ch.y+ch.h-14-(ch.h-28)*v;g.strokeStyle=dark()?'#94a3b8':'#64748b';g.setLineDash([4,3]);g.beginPath();g.moveTo(X(0),Y(.5));g.lineTo(X(200),Y(.5));g.moveTo(X(100),Y(0));g.lineTo(X(100),Y(1));g.stroke();g.setLineDash([]);
 g.strokeStyle='#7c3aed';g.lineWidth=3;g.beginPath();for(let n=0;n<=200;n+=2){const x=X(n),y=Y(H.pRare(n));n?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.fillStyle='#7c3aed';g.beginPath();g.arc(X(B.n),Y(p),7,0,7);g.fill();
 g.font=`600 ${sz(11)}${H.FONT}`;g.fillStyle=ink();g.textAlign='left';g.textBaseline='bottom';g.fillText('50%',X(0)+2,Y(.5)-2);g.fillText('100 boxes',X(100)+4,Y(0)-2);
 const y1=ch.y+ch.h+8;stat(r.x+6,y1,'Boxes',String(B.n));stat(r.x+r.w*.33,y1,'Chance of the item',`${(100*p).toFixed(1)}%`,p>=.5?(dark()?'#86efac':H.OK):ink());stat(r.x+r.w*.76,y1,'Cost at \u00A31',pounds(B.n));
 slider({x:r.x+24,y:r.y+r.h-46,w:r.w-48,h:44},(B.n-1)/199,`${B.n} boxes`)}
/* ---- wiring ---- */
const PAINT={wheel:paintWheel,many:paintMany,streak:paintStreak,moment:paintMoment,loot:paintLoot};
function draw(){const g=A.ctx;g.fillStyle=dark()?'#0f172a':'#f8fafc';g.fillRect(0,0,A.W,A.H);if(part()==='quiz'){const y0=head('Challenge: odds, edges and loot boxes','ok'),R=Math.min(A.W,A.H-y0)/2-16;H.wheel(g,A.W/2,y0+R+8,R,0,-1,true,dark());return}PAINT[part()]();A.fx.draw(g)}
function down(p){const m=part();
 if(m==='wheel'&&WH){const d=Math.hypot(p.x-WH.cx,p.y-WH.cy);if(d<WH.R){grip={wheel:1,a:Math.atan2(p.y-WH.cy,p.x-WH.cx),a0:S.w.angle,moved:0,p};return true}return false}
 if((m==='many'||m==='loot')&&TRACK&&p.y>TRACK.y-10&&p.y<TRACK.y+TRACK.h+10){grip={slide:1};move(p);return true}
 if(m==='streak'){const b=TILES.find(q=>within(p,q));if(b)test(b.i);return false}
 if(m==='moment'){const b=TILES.find(q=>within(p,q));if(b)pick(b.i)}return false}
function move(p){if(!grip)return;if(grip.wheel){const a=Math.atan2(p.y-WH.cy,p.x-WH.cx);grip.moved+=Math.abs(a-grip.a);S.w.angle=grip.a0+(a-grip.a);A.redraw();return}
 const t=(p.x-TRACK.x)/TRACK.w;if(part()==='many')setBets(t);else setBoxes(1+199*Math.max(0,Math.min(1,t)))}
function up(p){if(!grip)return;const G=grip;grip=null;if(!G.wheel)return;if(G.moved>.25)return spin(1);
 const n=37,a0=-Math.PI/2+S.w.angle;let a=Math.atan2(G.p.y-WH.cy,G.p.x-WH.cx)-a0;a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);const num=H.WHEEL[Math.floor(a/(2*Math.PI/n))];
 if(num===0)zero();else{A.sound.miss();tell(`That pocket is ${num}, ${H.colour(num)}. Look for the one pocket that is neither red nor black.`,true)}}
function fresh(){era++;grip=null;for(const k in S)delete S[k];Object.assign(S,{w:{r:H.rng(5),angle:0,hit:-1,spins:0,wins:0,bal:0,found:false},m:{t:0,n:10,paths:H.players(20,10,11),up:H.players(20,10,11).filter(p=>p[10]>0).length},s:{done:[],res:{}},q:{k:0,miss:-1,wait:false},b:{n:1},say:null,oops:false,check:()=>{}})}
function tell(t,bad){S.say=t;S.oops=!!bad;c.say(t);A.cv.setAttribute('aria-label',t);A.redraw();buttons();S.check()}
function open(i,met){fresh();c.say(H.DESC[i]);A.cv.setAttribute('aria-label',H.DESC[i]);S.check=()=>{if(A.step===i&&met()&&(!steps[i].predict||A.pred[i]!=null)&&!A.isDone)A.done(H.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){steps[i].go();const e0=era;acts.reduce((t,f)=>{t+=ms;setTimeout(()=>{if(e0===era)f()},t);return t},0)}
function buttons(){if(!ctl)return;ctl.innerHTML='';const m=part(),b=(t,f,l)=>{c.el('button',{type:'button',class:'lbtn','aria-label':l||t},ctl,t).onclick=f};
 if(m==='wheel'){b('Spin',()=>spin(1),'Spin the wheel: bet 1 pound on red');b('Spin 10',()=>spin(10),'Spin 10 times');b('Find the green 0',zero,'Point to the green 0 pocket')}
 if(m==='many')[[0,'10 bets'],[1/3,'100'],[2/3,'1,000'],[1,'10,000']].forEach(([t,l])=>b(l,()=>setBets(t),`Set ${l} bets`));
 if(m==='streak')[3,5,7].forEach(L=>{if(!S.s.done.includes(L))b(`Test after ${L} blacks`,()=>test(L))});
 if(m==='moment'&&S.q.k<3){const E=H.MOMENTS[S.q.k];shuffle(E.ok,E.o,S.q.k).forEach(([t],j)=>b(t,()=>pick(j)))}
 if(m==='loot')[[-10,'\u221210'],[-1,'\u22121'],[1,'+1'],[10,'+10']].forEach(([d,l])=>b(l,()=>setBoxes(S.b.n+d),`${d>0?'Add':'Remove'} ${Math.abs(d)} boxes`))}
const steps=[
{h:'The wheel',p:H.TXT[0],predict:{q:'Half the numbers are red. Is a bet on red a fair 50:50?',opts:['Yes, red and black are equal','No, the green 0 tips it'],ans:1},task:'Spin 10 times, then find the green 0',
 show:()=>play(0,[()=>spin(10),zero],800),go:()=>open(0,()=>S.w.spins>=10&&S.w.found)},
{h:'Many bets',p:H.TXT[1],predict:{q:'20 players each bet 1 pound on red 10,000 times. How many end up ahead?',opts:['About half of them','Almost none'],ans:1},task:'Drag the slider to 10,000 bets',
 show:()=>play(1,[()=>setBets(1/3),()=>setBets(2/3),()=>setBets(1)],800),go:()=>open(1,()=>S.m.n>=10000)},
{h:'Is red due?',p:H.TXT[2],predict:{q:'Black came up 5 times in a row. What is the chance the next spin is red?',opts:['More than 18 in 37: red is due','Still 18 in 37'],ans:1},task:'Run the test for 2 streak lengths',
 show:()=>play(2,[()=>test(3),()=>test(5)],900),go:()=>open(2,()=>S.s.done.length>=2)},
{h:'Hooks',p:H.TXT[3],task:'Choose what to do 3 times',show:()=>play(3,H.MOMENTS.map((E,k)=>()=>pick(shuffle(E.ok,E.o,k).findIndex(x=>x[1]==='ok'))),950),go:()=>open(3,()=>S.q.k>=3)},
{h:'Loot boxes',p:H.TXT[4],predict:{q:'A rare item is 1 in 100. You buy 100 boxes. Are you sure to get it?',opts:['Yes: 100 \u00D7 1% = 100%','No: only about 63%'],ans:1},task:'Find the fewest boxes for an even chance',
 show:()=>play(4,[()=>setBoxes(100),()=>setBoxes(60),()=>setBoxes(69)],800),go:()=>open(4,()=>S.b.n===69)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
steps.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
/* each wrong answer names the slip */
function slip(tag){let m='Every bet carries the house edge, results do not remember, and a limit is a limit.';
 if(tag==='half')m='The green 0 is neither red nor black, so red wins 18 times in 37, not half. That gap is the house edge.';
 if(tag==='due')m='Spins do not remember. After any streak, red is still 18 in 37. A win is never due.';
 if(tag==='hot')m='There are no hot streaks either: each spin is new, and red stays 18 in 37.';
 if(tag==='all')m='You lose on average 1 pound in every 37 bet: 3,700 / 37 = about 100 pounds, not everything.';
 if(tag==='nearmiss')m='A near miss pays nothing: it is a loss. It feels close, which is why it keeps people playing.';
 if(tag==='chase')m='Betting more to win back losses is chasing, a warning sign of harm. Losses usually get bigger.';
 if(tag==='borrow')m='Borrowing to gamble turns a loss into debt. Stop at your limit and talk to someone you trust.';
 if(tag==='system')m='No system changes the odds. Every bet still loses 1/37 on average.';
 if(tag==='sum')m='Chances do not add like that. Each box misses 99 times in 100, so 100 boxes miss about 37% of the time.';
 if(tag==='age')m='In the UK you must be 18 for scratchcards, the National Lottery, betting and casinos.';
 return m}
function ask(){qn++;const Q=H.QS[qn%H.QS.length],o=shuffle(Q.a,Q.o,qn);
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');o.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},row,v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 fb.innerHTML=(ok?`\u2713 Yes: ${a}`:'\u2717 '+slip(t))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(ok?'Yes.':slip(t))}
FK.shell(c,{steps,ratio:.66,tall:1.35,draw,onStep:X=>{chal.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Gambling lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);fresh();A.gest({down,move,up});buttons()}}).start()})})();
