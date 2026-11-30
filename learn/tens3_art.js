/* Data and drawings for flagtens3 (Mentally adding and subtracting tens with a 3-digit number; Mathematics, Number -
   addition and subtraction, ages 7-8). Sources: National Curriculum in England (2013) Year 3 'add and subtract numbers
   mentally, including a three-digit number and tens'; NCETM Primary Mastery Professional Development, Spine 1 (1.10-1.12:
   ten tens make one hundred; regrouping across a hundred); Common Core 2.NBT.B.8 (mentally add 10 or 100) and 3.NBT.A.2
   (add and subtract within 1000 using place value). Slips it targets: adding the tens to the ones digit (354 + 40 = 358);
   adding them to the hundreds (354 + 40 = 754); writing 13 tens as '13' in the middle (382 + 50 = 3132) or dropping the
   new hundred (332); 'smaller from bigger' in the tens when taking away (415 - 30 = 425); not taking the broken hundred
   away (485); and reading 5 tens as 5 (247 + 5 = 297). */
const TN3=(()=>{
/* chart tasks: s = start, d = tens to add (negative = take away); goal = make the chart show this number */
const TASKS=[{s:354,d:4},{s:462,d:-3},{s:382,d:5},{s:415,d:-3},{s:247,goal:297}];
const split=n=>({h:Math.floor(n/100),t:Math.floor(n/10)%10,o:n%10});
const TXT=['40 is 4 tens. Add 4 ten rods to the tens column. Watch which digit moves and which digits stay still.',
 '30 is 3 tens. Take 3 ten rods out of the tens column. The hundreds and the ones do not move.',
 '8 tens and 5 more tens is 13 tens. A column can only show 0 to 9, so swap 10 tens for 1 hundred.',
 '415 has only 1 ten, but you need to take away 3 tens. Break 1 hundred into 10 tens first.',
 'Compare 247 and 297. Only the tens digit is different. Add tens until the chart shows 297, then count them.'];
const DESC=['A place value chart shows 354: 3 hundred squares, 5 ten rods and 4 ones. A ten rod waits in the tray. Drag tens into the tens column, or use the buttons, to add 40.',
 'A place value chart shows 462: 4 hundreds, 6 tens and 2 ones. Drag ten rods out of the tens column into the tray, or use the buttons, to take away 30.',
 'A place value chart shows 382: 3 hundreds, 8 tens and 2 ones. Add 5 tens. When the tens column has 10 tens, drag the bundle to the hundreds column.',
 'A place value chart shows 415: 4 hundreds, 1 ten and 5 ones. Take away 3 tens. Drag a hundred square into the tens column to break it into 10 tens.',
 'A place value chart shows 247. The goal is 297. Add or take away ten rods until the chart shows 297.'];
const DONE=['354 + 40 = 394. Only the tens digit changed: 5 tens and 4 tens is 9 tens.',
 '462 \u2212 30 = 432. Only the tens digit changed: 6 tens take away 3 tens is 3 tens.',
 '382 + 50 = 432. 13 tens is 1 hundred and 3 tens, so the hundreds digit went up too.',
 '415 \u2212 30 = 385. 1 hundred became 10 tens: 11 tens take away 3 tens is 8 tens.',
 '247 + 50 = 297. You added 5 tens, and 5 tens is 50, not 5.'];
/* challenge: a = right answer; o = [wrong answer, slip tag] */
const QS=[{q:'354 + 40 = ?',a:'394',o:[['358','ones'],['754','hund']]},
 {q:'462 \u2212 30 = ?',a:'432',o:[['459','ones'],['162','hund']]},
 {q:'382 + 50 = ?',a:'432',o:[['332','lost'],['3132','join']]},
 {q:'415 \u2212 30 = ?',a:'385',o:[['425','flip'],['485','kept']]},
 {q:'247 + ? = 297',a:'50',o:[['5','value'],['500','place']]},
 {q:'605 \u2212 20 = ?',a:'585',o:[['625','flip'],['405','hund']]}];
/* ---------- drawings ---------- */
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
const HUN='#2563eb',TEN='#ea580c',ONE='#16a34a',FULL='#7c3aed';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function lines(g,text,maxW,font){g.font=font;const out=[];let cur='';String(text).split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&g.measureText(t).width>maxW){out.push(cur);cur=w}else cur=t});if(cur)out.push(cur);return out}
/* banner with the task (and the latest reply under it); returns the y below it */
function banner(A,text,tone,reply,bad){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:18,f=`800 ${s}${F}`,rows=lines(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone==='ok'?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(reply){const f2=`700 ${s-2}${F}`,r2=lines(g,reply,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-2)*1.28));y+=r2.length*(s-2)*1.28+6}return y}
/* one hundred: a 10 by 10 flat */
function flat(g,x,y,s,dk,ghost){g.globalAlpha=ghost?.55:1;g.fillStyle=HUN;g.fillRect(x,y,s,s);g.strokeStyle=dk?'#bfdbfe':'#1e3a8a';g.lineWidth=1;
 for(let i=1;i<10;i++){g.beginPath();g.moveTo(x+i*s/10,y);g.lineTo(x+i*s/10,y+s);g.moveTo(x,y+i*s/10);g.lineTo(x+s,y+i*s/10);g.stroke()}g.lineWidth=1.5;g.strokeRect(x,y,s,s);g.globalAlpha=1}
/* one ten: a rod of 10 cubes */
function rod(g,x,y,w,h,dk,ghost){g.globalAlpha=ghost?.55:1;g.fillStyle=TEN;g.fillRect(x,y,w,h);g.strokeStyle=dk?'#fed7aa':'#7c2d12';g.lineWidth=1;
 for(let i=1;i<10;i++){g.beginPath();g.moveTo(x,y+i*h/10);g.lineTo(x+w,y+i*h/10);g.stroke()}g.lineWidth=1.5;g.strokeRect(x,y,w,h);g.globalAlpha=1}
function cube(g,x,y,s,dk){g.fillStyle=ONE;g.fillRect(x,y,s,s);g.strokeStyle=dk?'#bbf7d0':'#14532d';g.lineWidth=1.5;g.strokeRect(x,y,s,s)}
/* the place value chart: st = {h,t,o}, was = start {h,t,o}; over = 'H'|'T'|null (drop highlight). Returns hit boxes */
function chart(g,A,box,st,was,over,lift){const dk=A.col.dark,cw=(box.w-16)/3,R={};const names=['Hundreds','Tens','Ones'],keys=['H','T','O'],cnt=[st.h,st.t,st.o],old=[was.h,was.t,was.o];
 const dg=Math.min(46,box.h*.2);
 keys.forEach((k,i)=>{const x=box.x+i*(cw+8),r={x,y:box.y,w:cw,h:box.h};R[k]=r;const full=k==='T'&&st.t>=10;
  g.fillStyle=over===k?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,x,box.y,cw,box.h,12);g.fill();g.strokeStyle=over===k?SEL:full?FULL:EDGE;g.lineWidth=over===k||full?3:1.5;g.stroke();
  g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(names[i],x+cw/2,box.y+6);
  const top=box.y+26,bot=box.y+box.h-dg-12,ih=bot-top;
  if(k==='H'){const s=Math.min(cw*.4,ih/3.3),n=cnt[0]-(lift==='H'?1:0);for(let j=0;j<n;j++){const cx=x+cw/2+(j%2?4:-s-4),cy=top+Math.floor(j/2)*(s+6);flat(g,cx,cy,s,dk)}}
  if(k==='T'){const n=cnt[1]-(lift==='T'?1:0),per=10,rw=Math.min(12,(cw-12)/12.6),rows=n>per?2:1,rh=Math.min(rw*10,(ih-6*(rows-1))/rows);
   for(let j=0;j<n;j++){const row=Math.floor(j/per),col=j%per;rod(g,x+6+col*(rw*1.28),top+row*(rh+6),rw,rh,dk)}
   if(full){g.font=`900 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#c4b5fd':'#5b21b6';g.fillText(`${st.t} tens!`,x+cw/2,bot-14)}}
  if(k==='O'){const s=Math.min(14,cw/5);for(let j=0;j<cnt[2];j++)cube(g,x+cw/2-1.6*s+(j%3)*(s*1.1),top+Math.floor(j/3)*(s*1.1),s,dk)}
  const changed=cnt[i]!==old[i],bx=x+cw/2-dg*.6;g.fillStyle=changed?(dk?'#3b0764':'#ede9fe'):(dk?'#0f172a':'#ffffff');rr(g,bx,bot+4,dg*1.2,dg,9);g.fill();
  g.strokeStyle=changed?FULL:EDGE;g.lineWidth=changed?3.5:1.5;g.stroke();g.font=`900 ${Math.round(dg*.66)}${F}`;g.fillStyle=cnt[i]>9?(dk?'#fca5a5':NO):(dk?LIGHT:INK);g.textBaseline='middle';g.fillText(String(cnt[i]),x+cw/2,bot+4+dg*.54)});
 return R}
/* the tray under the chart: where new tens come from and taken tens go */
function tray(g,A,r,mode,gone,dk,over){g.setLineDash([7,5]);g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#111827':'#fff7ed');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:TEN;g.lineWidth=2;g.stroke();g.setLineDash([]);
 const rh=r.h-16,rw=Math.max(8,rh/10*1.1);rod(g,r.x+12,r.y+8,rw,rh,dk);
 for(let j=0;j<gone;j++)rod(g,r.x+r.w-14-(j+1)*(rw*1.2),r.y+8,rw,rh,dk,true);
 g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='middle';
 g.fillText(mode==='add'?'Drag a ten from here':mode==='take'?'Drop tens here to take them away':'Drag tens in or out',r.x+rw+22,r.y+r.h/2)}
return{TASKS,split,TXT,DESC,DONE,QS,INK,LIGHT,OK,NO,EDGE,SEL,F,HUN,TEN,rr,lines,banner,flat,rod,chart,tray}})();
