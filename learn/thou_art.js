/* Data and drawings for flagthou (1,000 more or less; Mathematics, number and place value, ages 8-9). Sources:
   National Curriculum in England (2013) Year 4 'find 1000 more or less than a given number' and 'recognise the place
   value of each digit in a four-digit number'; NCETM Primary Mastery Professional Development, Spine 1 (1.25: numbers
   to 10,000 and beyond; 1.26: 10 of one place make 1 of the next); White Rose Maths Year 4 Autumn Block 1 (1,000 more
   or less). A row of digit wheels works like a counter: turning the thousands wheel up adds 1,000, and when it passes 9
   it rolls to 0 and the ten thousands wheel goes up (9,350 + 1,000 = 10,350). Slips it targets: changing the hundreds
   digit (4,562 + 1,000 = 4,662); changing the first digit in a 5-digit number (23,416 + 1,000 = 33,416); rolling 9 to 0
   without the new ten thousand (1,350); dropping the 1 instead of regrouping (10,200 − 1,000 = 200 or 10,100);
   going the wrong way for 'less'; and losing zeros that hold a place (5,009 − 1,000 = 409). */
const THO=(()=>{
const PL=[10000,1000,100,10,1],PN=['Ten thousands','Thousands','Hundreds','Tens','Ones'],PS=['10,000s','1,000s','100s','10s','1s'];
/* goals: each task starts at s and asks for 1,000 more (d=1) or less (d=-1) */
const TASKS=[[{s:4562,d:1},{s:4562,d:-1}],[{s:6048,d:1},{s:1307,d:-1}],[{s:9350,d:1}],[{s:10200,d:-1}],[{s:23416,d:1},{s:23416,d:-1}]];
const TXT=['4,562 has 4 thousands. Turn the thousands wheel up one notch for 1,000 more. Then turn it down for 1,000 less. Watch which wheels stay still.',
 'Zeros hold places, so they stay. Find 1,000 more than 6,048. Then find 1,000 less than 1,307, where only 1 thousand is left to take.',
 '9,350 has 9 thousands. A wheel only goes up to 9. What happens when you add 1 more thousand?',
 '10,200 has 0 thousands, so there is no thousand to take away. Turn the thousands wheel down and watch the ten thousands wheel.',
 'In 23,416 the first digit is ten thousands, not thousands. Find 1,000 more, then 1,000 less. Which wheel is the thousands?'];
const DESC=['Five digit wheels show 04,562: ten thousands 0, thousands 4, hundreds 5, tens 6, ones 2. Turn a wheel up or down by dragging it or tapping its arrows.',
 'Digit wheels show 6,048. Each wheel has an up arrow and a down arrow.',
 'Digit wheels show 9,350. The thousands wheel is at 9.',
 'Digit wheels show 10,200. The thousands wheel is at 0 and the ten thousands wheel is at 1.',
 'Digit wheels show 23,416: ten thousands 2, thousands 3, hundreds 4, tens 1, ones 6.'];
const DONE=['4,562 + 1,000 = 5,562 and 4,562 − 1,000 = 3,562. Only the thousands digit moved.',
 '6,048 + 1,000 = 7,048 and 1,307 − 1,000 = 307. The zeros kept their places.',
 '10 thousands make 1 ten thousand: 9,350 + 1,000 = 10,350.',
 '1 ten thousand broke into 10 thousands, and 1 was taken away: 10,200 − 1,000 = 9,200.',
 '23,416 + 1,000 = 24,416 and 23,416 − 1,000 = 22,416. The 2 at the front is ten thousands, so it stays.'];
const QS=[{q:'What is 1,000 more than 3,456?',a:'4,456',o:[['3,556','hund'],['13,456','tenk']]},
 {q:'What is 1,000 less than 7,200?',a:'6,200',o:[['7,100','hund'],['8,200','dir']]},
 {q:'What is 1,000 more than 9,604?',a:'10,604',o:[['1,604','wrap'],['9,704','hund']]},
 {q:'What is 1,000 less than 10,050?',a:'9,050',o:[['9,950','hund'],['1,050','drop']]},
 {q:'What is 1,000 more than 42,318?',a:'43,318',o:[['52,318','first'],['42,418','hund']]},
 {q:'What is 1,000 less than 5,009?',a:'4,009',o:[['5,008','ones'],['409','place']]},
 {q:'4,560 is 1,000 more than which number?',a:'3,560',o:[['5,560','inverse'],['4,460','hund']]}];
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',GOLD='#b45309',BLUE='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function words(g,s,w,font){g.font=font;const out=[];let cur='';s.split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){out.push(cur);cur=x}else cur=t});if(cur)out.push(cur);return out}
function head(g,W,narrow,dk,text,win,msg,bad){const s=narrow?16:19,f=`800 ${s}${F}`,L=words(g,text,W-36,f),lh=s*1.28,h=L.length*lh+14;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,W-16,h,12);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';L.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-1,f2=`700 ${s2}${F}`,M=words(g,msg,W-28,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);M.forEach((t,i)=>g.fillText(t,14,y+i*s2*1.3));y+=M.length*s2*1.3+4}return y}
/* an up or down arrow button */
function arrow(g,r,up,on,dk){g.fillStyle=on?BLUE:(dk?'#1e293b':'#e2e8f0');rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=dk?'#94a3b8':RIM;g.lineWidth=1.2;g.stroke();
 const cx=r.x+r.w/2,cy=r.y+r.h/2,s=Math.min(r.w,r.h)*.28;g.fillStyle=on?'#ffffff':(dk?PALE:INK);g.beginPath();g.moveTo(cx-s,cy+(up?s*.5:-s*.5));g.lineTo(cx+s,cy+(up?s*.5:-s*.5));g.lineTo(cx,cy+(up?-s*.7:s*.7));g.closePath();g.fill()}
return{PL,PN,PS,TASKS,TXT,DESC,DONE,QS,fmt,INK,PALE,OK,NO,RIM,GOLD,BLUE,F,rr,words,head,arrow}})();
