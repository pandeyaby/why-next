/* Data and drawings for flaghouse (Gambling, loot boxes and the house edge; Personal & Social, Responsible
   Decision-Making, ages 12-13). Maths: a European roulette wheel has 37 pockets (0 to 36): 18 red, 18 black and one
   green 0. A 1 pound bet on red wins 1 pound with probability 18/37 and loses 1 pound with probability 19/37, so the
   expected result per bet is (18 - 19)/37 = -1/37, about -2.7p (the house edge). Over n bets the average loss is n/37
   and the spread grows only like the square root of n, so the share of players who are ahead shrinks: about 4 in 10
   after 100 bets, 2 in 10 after 1,000 and almost none after 10,000. Spins are independent, so after five blacks the
   chance of red is still 18/37. A 1 in 100 loot box item: P(at least one in n boxes) = 1 - 0.99^n, first 50% or more
   at n = 69 and about 63% at n = 100. Sources: DfE (2019) RSHE statutory guidance, Internet safety and harms (risks of
   online gambling including the accumulation of debt); Gambling Act 2005 and Gambling Commission guidance (18+ for
   almost all gambling; low-stakes category D machines such as coin pushers and cranes are the exception); DCMS (2023)
   loot box guidance and Ukie principles (probability disclosure; no paid loot boxes for under-18s without a parent's
   consent); GamCare National Gambling Helpline 0808 8020 133. */
const HE=(()=>{
const INK='#0f172a',OK='#047857',NO='#b91c1c',RIM='#64748b',FONT='px system-ui,sans-serif',RED_C='#dc2626',BLK_C='#111827',GRN_C='#15803d';
const WHEEL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const REDS=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const colour=n=>n===0?'green':REDS.has(n)?'red':'black';
/* seeded random numbers so every learner sees the same 'random' runs and Show me is repeatable */
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
/* players each bet 1 pound on red n times; returns their running balances at chosen points */
function players(k,n,seed){const r=rng(seed),out=[];for(let p=0;p<k;p++){let b=0;const path=[0],step=Math.max(1,Math.floor(n/120));for(let i=1;i<=n;i++){b+=r()*37<18?1:-1;if(i%step===0||i===n)path.push(b)}out.push(path)}return out}
/* after every run of L blacks, what came next? */
function streakTest(spins,seed,L){L=L||5;const r=rng(seed);let run=0,after=0,red=0,allRed=0;for(let i=0;i<spins;i++){const n=Math.floor(r()*37),c=colour(n);if(c==='red')allRed++;if(run>=L){after++;if(c==='red')red++}run=c==='black'?run+1:0}return{after,red,allRed,spins}}
const pRare=n=>1-Math.pow(.99,n);
/* step 4: moments that test a gambler */
const MOMENTS=[{cue:'The slot reels stop: cherry, cherry, and the third cherry just above the line.',e:'\u{1F352}',ok:'It is a loss. Near misses pay nothing.',o:[['So close: one more go','nearmiss'],['The machine is warming up','nearmiss']]},
 {cue:'You set 5 pounds for a game at the arcade. It is all gone.',e:'\u{1FA99}',ok:'Stop. That was my limit.',o:[['Spend 5 more to win it back','chase'],['Borrow from a friend','borrow']]},
 {cue:'A friend says he has a system that always wins at roulette.',e:'\u{1F3B0}',ok:'No system beats the house edge.',o:[['Try it with my savings','system'],['Bet bigger after each loss','chase']]}];
const DESC=['A roulette wheel with 37 pockets: 18 red, 18 black and one green 0. Drag the wheel or press Spin to bet 1 pound on red.',
 'A graph of 20 players who each bet 1 pound on red again and again. Drag the slider to change how many bets they make.',
 'The last ten spins, with black five times in a row. Run a test of what comes next after five blacks.',
 'Three moments that test a gambler. Choose what to do.',
 'A loot box with a rare item at 1 in 100. Drag the slider to change how many boxes you buy.'];
const TXT=['The green 0 is the edge.','The more you play, the surer the loss.','Results do not remember.','Near misses, limits and systems.','Loot boxes are chance for money.'];
const DONE=['Red wins in 18 of 37 pockets, not half. Each 1 pound bet loses about 2.7p on average: the house edge.',
 'After 10,000 bets almost every player is down, by about 1/37 of what they bet. Luck evens out; the edge does not.',
 'After five blacks, red still came up about 18 times in 37. A win is never due.',
 'A near miss is a loss, stop at your limit, and no system beats the edge. Chasing losses is a warning sign.',
 'You need 69 boxes for an even chance of a 1 in 100 item, and 100 boxes still miss it about 1 time in 3.'];
const QS=[{q:'A roulette wheel has 18 red, 18 black and 1 green pocket. What is the chance a bet on red wins?',a:'18 in 37',o:[['1 in 2','half'],['18 in 36','half']]},
 {q:'Black has come up 6 times in a row. What is the chance of red on the next spin?',a:'Still 18 in 37',o:[['Higher: red is due','due'],['Lower: black is on a streak','hot']]},
 {q:'You bet 1 pound on red 3,700 times. About how much do you expect to lose?',a:'About 100 pounds',o:[['Nothing: wins and losses even out','half'],['All 3,700 pounds','all']]},
 {q:'Two cherries line up and the third stops just above the line. What was it?',a:'A loss',o:[['Nearly a win, so try again','nearmiss'],['A sign a win is coming','due']]},
 {q:'You have spent the money you planned on a game. What is the safest choice?',a:'Stop, it was my limit',o:[['Spend more to win it back','chase'],['Borrow from a friend','borrow']]},
 {q:'A rare loot box item has a 1% chance. You buy 100 boxes. Are you sure to get it?',a:'No, only about a 63% chance',o:[['Yes, 100 times 1% is 100%','sum'],['Yes, the game owes you one','due']]},
 {q:'Which is a warning sign of gambling harm?',a:'Chasing losses and hiding it',o:[['Winning once','system'],['Knowing the odds','system']]},
 {q:'How old must you be to buy a scratchcard in the UK?',a:'18',o:[['16','age'],['Any age with a grown-up','age']]}];
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,t,max){const out=[];let cur='';for(const w of String(t).split(' ')){const nx=cur?cur+' '+w:w;if(cur&&g.measureText(nx).width>max){out.push(cur);cur=w}else cur=nx}if(cur)out.push(cur);return out}
function emo(g,e,x,y,s){g.save();g.font=`${Math.round(s)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(e,x,y);g.restore()}
/* the wheel: angle = rotation, hit = index of the winning pocket (or -1), mark0 = ring the green 0 */
function wheel(g,cx,cy,R,angle,hit,mark0,dk){const n=WHEEL.length,a0=-Math.PI/2+angle;g.fillStyle=dk?'#78350f':'#a16207';g.beginPath();g.arc(cx,cy,R*1.06,0,7);g.fill();
 for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n,b=a+2*Math.PI/n,c=colour(WHEEL[i]);g.fillStyle=c==='green'?GRN_C:c==='red'?RED_C:BLK_C;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,a,b);g.closePath();g.fill();
  g.strokeStyle='#e5e7eb';g.lineWidth=.8;g.stroke();if(R>110){g.save();g.translate(cx+Math.cos(a+Math.PI/n)*R*.86,cy+Math.sin(a+Math.PI/n)*R*.86);g.rotate(a+Math.PI/n+Math.PI/2);g.fillStyle='#ffffff';g.font=`700 ${Math.round(R*.075)}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(WHEEL[i]),0,0);g.restore()}}
 g.fillStyle=dk?'#1e293b':'#f8fafc';g.beginPath();g.arc(cx,cy,R*.55,0,7);g.fill();
 const ring=(i,col,w)=>{const a=a0+i*2*Math.PI/n;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(cx,cy,R*.78,a,a+2*Math.PI/n);g.stroke()};
 if(mark0)ring(0,'#facc15',R*.2);if(hit>=0){const a=a0+(hit+.5)*2*Math.PI/n;g.fillStyle='#ffffff';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(cx+Math.cos(a)*R*.66,cy+Math.sin(a)*R*.66,R*.06,0,7);g.fill();g.stroke()}}
/* a line chart of balances: paths = arrays of balances, n = bets, expected line = -n/37 */
function chart(g,r,paths,n,dk){g.fillStyle=dk?'#0f172a':'#ffffff';rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=RIM;g.lineWidth=1;g.stroke();
 let lo=-n/37-2.6*Math.sqrt(n)-2,hi=2.6*Math.sqrt(n)+2;const X=i=>r.x+30+(r.w-40)*i,Y=v=>r.y+10+(r.h-34)*(hi-v)/(hi-lo);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.setLineDash([3,3]);g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(1),Y(0));g.stroke();g.setLineDash([]);
 paths.forEach((p,k)=>{const up=p[p.length-1]>0;g.strokeStyle=up?(dk?'#4ade80':'#16a34a'):(dk?'#f87171':'#dc2626');g.globalAlpha=.75;g.lineWidth=1.6;g.beginPath();p.forEach((v,i)=>{const x=X(i/(p.length-1)),y=Y(v);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()});g.globalAlpha=1;
 g.strokeStyle=dk?'#fde047':'#a16207';g.lineWidth=3;g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(1),Y(-n/37));g.stroke();
 g.font=`700 12${FONT}`;g.fillStyle=dk?'#e2e8f0':INK;g.textAlign='left';g.textBaseline='bottom';g.fillText('0',r.x+6,Y(0)+5);g.textBaseline='top';g.fillText(`${n.toLocaleString('en-GB')} bets`,X(0),r.y+r.h-20)}
return{INK,OK,NO,RIM,FONT,WHEEL,REDS,colour,rng,players,streakTest,pRare,MOMENTS,DESC,TXT,DONE,QS,rr,wrap,emo,wheel,chart}})();
