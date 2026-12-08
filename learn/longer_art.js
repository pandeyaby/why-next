/* Data and drawing helpers for flaglonger (Comparing lengths by measuring; Mathematics, measurement, ages 7-8). Sources:
   CCSS Mathematics 2.MD.4 ('measure to determine how much longer one object is than another, expressing the length
   difference in terms of a standard length unit') and 2.MD.5-6 (lengths on a number line diagram); DfE (2013) National
   Curriculum Year 2 and Year 3 measurement (compare lengths; measure, compare, add and subtract lengths in cm); Lehrer
   (2003) Developing understanding of measurement (reading the end mark when an object does not start at 0; counting
   marks instead of spaces); Riley, Greeno and Heller (1983) and Carpenter et al. (1999, CGI) on compare problems ('how
   much longer', 'how much shorter') as the hardest add-subtract type, where children add or answer with the larger
   amount; Clements and Sarama (2009) length learning trajectory. */
const LNG=(()=>{
const TXT=['The crayon is on the ruler, but it does not start at 0. Drag the crayon until its left end sits on 0.',
 'The pencil and the crayon both start at 0. Drag the orange bracket so it covers only the part of the pencil that sticks out.',
 'Find 16 − 9 by hopping on the number line. Start at 9 (the crayon). Tap a number to hop there. Stop at 16 (the pencil).',
 'The desk and the shelf are in different rooms, so they cannot stand side by side. Drag the tape measure onto each one, then pick how much taller the shelf is.',
 'The red snake is 14 cm long. Drag the end of the green snake so it is 5 cm shorter than the red one.'];
const DESC=['A centimetre ruler from 0 to 20. A blue crayon lies on it from 3 to 12.',
 'A ruler from 0 to 20. A yellow pencil lies from 0 to 16 and a blue crayon from 0 to 9. An orange bracket starts at 9 with no width.',
 'A number line from 0 to 20 with a frog on 9. The goal is 16.',
 'A desk and a tall shelf, far apart, and a tape measure marked from 0 to 100 cm.',
 'A ruler from 0 to 20. A red snake from 0 to 14 and a green snake from 0 to 12.'];
const DONE=['The crayon starts at 0 and ends at 9, so it is 9 cm long. Always start at 0, or take the start from the end.',
 'The part that sticks out is 7 cm. So the pencil is 7 cm longer than the crayon.',
 'The hops make 7 altogether: 16 − 9 = 7. Counting on from the shorter length finds the difference.',
 'Desk 60 cm, shelf 85 cm: 85 − 60 = 25. The shelf is 25 cm taller. Measure each one, then find the difference.',
 'Green is 9 cm: 14 − 5 = 9. The red snake is 5 cm longer, and the green snake is 5 cm shorter. Same gap.'];
const QS=[{q:'A pencil is 16 cm. A crayon is 9 cm. How much longer is the pencil?',a:'7 cm',o:[['25 cm','add'],['16 cm','big']]},
 {q:'A ribbon starts at 2 and ends at 10 on a ruler. How long is it?',a:'8 cm',o:[['10 cm','end'],['9 cm','marks']]},
 {q:'A desk is 60 cm tall. A shelf is 85 cm tall. How much taller is the shelf?',a:'25 cm',o:[['145 cm','add'],['35 cm','tens']]},
 {q:'A red rope is 14 cm. A blue rope is 5 cm shorter. How long is the blue rope?',a:'9 cm',o:[['19 cm','shortadd'],['5 cm','diffonly']]},
 {q:'A worm is 12 cm. Another is 8 cm. Sam says, "It is 4 longer." What is missing?',a:'The unit: 4 cm longer',o:[['Nothing: 4 is right','unit'],['It should be 20','add']]},
 {q:'Two sticks start at 0. One ends at 13 and one at 8. How can you find how much longer?',a:'Count on from 8 to 13',o:[['Add 13 and 8','add'],['Count from 0 to 13','big']]},
 {q:'A crayon is 9 cm. A pencil is 16 cm. How much shorter is the crayon?',a:'7 cm',o:[['25 cm','add'],['9 cm','short9']]}];
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function words(g,s,w,font){g.font=font;const out=[];let cur='';s.split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){out.push(cur);cur=x}else cur=t});if(cur)out.push(cur);return out}
function text(g,t,x,y,size,col,al,wt){g.font=`${wt||800} ${size}${F}`;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
/* instruction card at the top, with the latest reply under it; returns the y where the scene can start */
function head(g,W,narrow,dk,txt,win,msg,bad){const s=narrow?16:19,f=`800 ${s}${F}`,L=words(g,txt,W-36,f),lh=s*1.28,h=L.length*lh+14;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,W-16,h,12);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';L.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-1,f2=`700 ${s2}${F}`,M=words(g,msg,W-28,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);M.forEach((t,i)=>g.fillText(t,14,y+i*s2*1.3));y+=M.length*s2*1.3+4}return y}
/* a wooden centimetre ruler from 0 to n along y (top edge), x0 = the 0 mark, u px per cm */
function ruler(g,x0,y,u,n,narrow){g.fillStyle='#fef3c7';rr(g,x0-12,y,n*u+44,44,6);g.fill();g.strokeStyle='#92400e';g.lineWidth=1.5;g.stroke();
 for(let i=0;i<=n;i++){const x=x0+i*u;g.strokeStyle='#78350f';g.lineWidth=i%5?1.2:2.2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+(i%5?11:18));g.stroke();
  if(!narrow||i%2===0)text(g,String(i),x,y+30,narrow?11:13,'#451a03')}text(g,'cm',x0+n*u+9,y+30,narrow?10:12,'#451a03','left',700)}
/* a stick lying on the ruler: a rounded bar with a name inside */
function stick(g,x,y,w,h,col,ink,name,tip){rr(g,x,y,Math.max(4,w),h,h/2.4);g.fillStyle=col;g.fill();g.strokeStyle='rgba(15,23,42,.55)';g.lineWidth=1.5;g.stroke();
 if(tip){g.fillStyle='#fcd9b6';g.beginPath();g.moveTo(x+w-12,y);g.lineTo(x+w+0,y+h/2);g.lineTo(x+w-12,y+h);g.closePath();g.fill();g.fillStyle='#1f2937';g.beginPath();g.arc(x+w-3,y+h/2,2.5,0,7);g.fill()}
 if(w>60)text(g,name,x+Math.min(w/2,w-40),y+h/2,Math.min(15,h*.55),ink)}
return{TXT,DESC,DONE,QS,INK,PALE,OK,NO,RIM,F,rr,words,text,head,ruler,stick}})();
