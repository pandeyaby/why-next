/* Data, words and drawing helpers for flagconclude (drawing conclusions from evidence, Science, Working
   scientifically, ages 7-9). Basis: National Curriculum in England (2013), Years 3-4 Working scientifically: "using
   results to draw simple conclusions, make predictions for new values, suggest improvements and raise further
   questions" and "using straightforward scientific evidence to answer questions or to support their findings"; NGSS
   Science and Engineering Practices, grades 3-5: analysing and interpreting data, constructing explanations.
   Ball data: a bounce of about 0.6 of the drop height fits a tennis ball dropped onto a hard floor from up to 1 m
   (coefficient of restitution about 0.75 to 0.8, bounce height ratio = e squared). Ice data: an ice cube in warmer
   water melts faster (more energy flows in each second); round numbers for a class demo.
   Slips it targets: a "conclusion" that only says what happened or what we liked; turning the pattern round; quoting
   one number with no comparison; a prediction that ignores the pattern; claiming more than the test covered (all
   balls, other balls, far outside the heights tried); improvements that break the fair test. */
const CONC=(()=>{
const box=(x,y,w,h)=>({x,y,w,h}),inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const FONT='px system-ui,-apple-system,"Segoe UI",sans-serif';
function hues(dark){return dark?{bg:'#0b1220',card:'#111c33',ink:'#f1f5f9',soft:'#cbd5e1',rim:'#64748b',ok:'#4ade80',no:'#f87171',okf:'#14532d',nof:'#7f1d1d',bar:'#38bdf8',bar2:'#fbbf24',axis:'#e2e8f0',hi:'#fde047',sel:'#93c5fd',box:'#1e293b'}
 :{bg:'#f8fafc',card:'#ffffff',ink:'#0f172a',soft:'#334155',rim:'#64748b',ok:'#047857',no:'#b91c1c',okf:'#dcfce7',nof:'#fee2e2',bar:'#0369a1',bar2:'#b45309',axis:'#1e293b',hi:'#a16207',sel:'#1d4ed8',box:'#eef2ff'}}
function lines(g,t,w){const out=[];let cur='';String(t).split(' ').forEach(x=>{const s=cur?cur+' '+x:x;if(cur&&g.measureText(s).width>w){out.push(cur);cur=x}else cur=s});out.push(cur);return out}
function kit(A){const g=A.ctx,H=hues(A.col.dark),px=n=>Math.round(A.narrow?n:n*1.2);
 function say(t,x,y,n,o){o=o||{};g.font=`${o.b||700} ${px(n)}${FONT}`;g.fillStyle=o.c||H.ink;g.textAlign=o.al||'center';g.textBaseline='middle';
  const R=o.w?lines(g,t,o.w):[String(t)],lh=px(n)*1.25;R.forEach((s,i)=>g.fillText(s,x,y+(i-(R.length-1)/2)*lh));return R.length*lh}
 function round(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
 /* a card that shrinks its own words until they fit */
 function card(r,t,mark,dash){g.fillStyle=mark==='ok'?H.okf:mark==='no'?H.nof:H.card;round(r.x,r.y,r.w,r.h,12);g.fill();
  g.lineWidth=mark?3.5:1.6;g.strokeStyle=mark==='ok'?H.ok:mark==='no'?H.no:mark==='sel'?H.sel:H.rim;if(dash)g.setLineDash([7,5]);g.stroke();g.setLineDash([]);
  if(!t)return;let n=15,R;for(;;){g.font=`800 ${px(n)}${FONT}`;R=lines(g,t,r.w-14);if(R.length*px(n)*1.22<=r.h-8||n<=10)break;n--}
  g.fillStyle=H.ink;g.textAlign='center';g.textBaseline='middle';R.forEach((s,i)=>g.fillText(s,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*px(n)*1.22))}
 /* bar chart on a number-line x axis, so a new value can sit between the old ones */
 function chart(r,D,o){o=o||{};const L=r.x+px(30),B=r.y+r.h-px(34),T=r.y+px(8),R0=r.x+r.w-px(8),X=v=>L+(R0-L)*v/D.xmax,Y=v=>B-(B-T)*v/D.ymax;
  g.strokeStyle=H.axis;g.lineWidth=2;g.beginPath();g.moveTo(L,T);g.lineTo(L,B);g.lineTo(R0,B);g.stroke();
  g.font=`600 ${px(10)}${FONT}`;g.fillStyle=H.soft;g.textAlign='right';g.textBaseline='middle';
  for(let v=0;v<=D.ymax;v+=D.ystep){g.fillText(String(v),L-4,Y(v));g.strokeStyle=A.col.dark?'rgba(226,232,240,.14)':'rgba(15,23,42,.08)';g.lineWidth=1;g.beginPath();g.moveTo(L,Y(v));g.lineTo(R0,Y(v));g.stroke()}
  const bw=Math.max(14,(R0-L)/D.xmax*(D.xs[1]-D.xs[0])*.36),bars=[];
  D.xs.forEach((x,i)=>{const v=D.ys[i],cx=X(x),top=Y(v),m=(o.mark||{})[i];g.fillStyle=m==='ok'?H.ok:m==='no'?H.no:m==='sel'?H.sel:H.bar;round(cx-bw/2,top,bw,B-top,4);g.fill();
   g.font=`800 ${px(11)}${FONT}`;g.fillStyle=H.ink;g.textAlign='center';g.textBaseline='bottom';if(o.values!==false)g.fillText(String(v),cx,top-2);
   g.textBaseline='top';g.font=`700 ${px(11)}${FONT}`;g.fillText(String(x),cx,B+4);bars.push(box(cx-bw/2-6,Math.min(top,B-50)-14,bw+12,B-Math.min(top,B-50)+28))});
  g.font=`700 ${px(11)}${FONT}`;g.fillStyle=H.soft;g.textAlign='center';g.textBaseline='bottom';g.fillText(D.xl,(L+R0)/2,r.y+r.h);
  g.save();g.translate(r.x+px(9),(T+B)/2);g.rotate(-Math.PI/2);g.textBaseline='middle';g.fillText(D.yl,0,0);g.restore();
  return{bars,X,Y,B,T,bw}}
 /* a ball dropped beside a metre stick: drop height and bounce height in cm */
 function drop(r,from,up){const top=r.y+8,bot=r.y+r.h-10,sx=r.x+r.w*.32,per=(bot-top)/110,yv=v=>bot-v*per;
  g.fillStyle=A.col.dark?'#854d0e':'#fde68a';g.fillRect(sx-12,top,24,bot-top);g.strokeStyle=A.col.dark?'#fde68a':'#92400e';g.lineWidth=1.2;g.strokeRect(sx-12,top,24,bot-top);
  for(let v=0;v<=100;v+=10){g.beginPath();g.moveTo(sx-12,yv(v));g.lineTo(sx-(v%50?4:0),yv(v));g.stroke();if(v%50===0){g.font=`700 ${px(9)}${FONT}`;g.fillStyle=H.ink;g.textAlign='right';g.textBaseline='middle';g.fillText(String(v),sx-14,yv(v))}}
  g.fillStyle=A.col.dark?'#475569':'#94a3b8';g.fillRect(r.x,bot,r.w,6);
  const bx=sx+r.w*.3;if(from!=null){g.setLineDash([4,4]);g.strokeStyle=H.rim;g.beginPath();g.moveTo(sx+12,yv(from));g.lineTo(bx,yv(from));g.stroke();g.setLineDash([])}
  const by=up==null?yv(from||0):yv(up),br=Math.max(8,r.w*.06);g.fillStyle='#bef264';g.beginPath();g.arc(bx,by-br,br,0,7);g.fill();g.strokeStyle='#3f6212';g.lineWidth=2;g.stroke();
  g.beginPath();g.arc(bx-br*.9,by-br,br*.9,-.9,.9);g.stroke()}
 function rows(t,n,w,b){g.font=`${b||700} ${px(n)}${FONT}`;return lines(g,t,w).length}
 return{H,px,say,round,card,chart,drop,rows}}
const BOUNCE={q:'Does a ball bounce higher when you drop it from higher up?',xs:[25,50,75,100],ys:[15,30,45,60],xmax:110,ymax:70,ystep:10,xl:'Drop height (cm)',yl:'Bounce (cm)'};
const MELT={q:'Does ice melt faster in warmer water?',xs:[10,20,30,40],ys:[40,30,20,10],xmax:44,ymax:50,ystep:10,xl:'Water temperature (°C)',yl:'Time to melt (min)'};
/* step 1: which card answers the question? [words, slip] */
const ROUNDS=[{D:BOUNCE,cards:[['The higher the drop, the higher the bounce.',''],['The ball bounced.','vague'],['Balls are fun to drop.','like'],['The lower the drop, the higher the bounce.','flip']]},
 {D:MELT,cards:[['The ice melted.','vague'],['The warmer the water, the faster the ice melted.',''],['The warmer the water, the longer the ice took.','flipt'],['Warm baths are nice.','like']]}];
/* step 2: fill the evidence sentence by tapping bars */
const CITE=[0,3];
/* step 3: a new drop height between two we tried */
const NEW={x:60,real:36,lo:30,hi:45,start:10};
/* step 4: claims [words, 0 = our results show it, 1 = we cannot tell yet, slip] */
const CLAIMS=[['This ball bounced higher from higher drops.',0,'shows'],['From 100 cm, this ball bounced 60 cm.',0,'shows'],['All balls bounce like this one.',1,'all'],
 ['A football would bounce higher.',1,'other'],['From a roof, it would bounce over a house.',1,'far']];
/* step 5: changes to the test [words, 0 = better, 1 = worse, slip] */
const FIXES=[['Drop it 3 times from each height.',0,'repeat'],['Use a new ball for each drop.',1,'fair'],['Read the ruler level with the top of the bounce.',0,'eye'],
 ['Guess the bounce. Do not measure it.',1,'guess'],['Use the same ball every time.',0,'same'],['Drop it on grass, then on the hard floor.',1,'floor']];
const SORT=[['Our results show it','We cannot tell yet'],['Makes the test better','Makes the test worse']];
const DESC=['A bar chart of our results and four answer cards. Drag the card that answers the question into the answer box, or tap a card.',
 'A bar chart of drop height and bounce height. Tap a bar, or press its button, to put its number in the evidence sentence.',
 'A bar chart with an empty dashed bar for a 60 cm drop. Drag the top of the dashed bar, or press the buttons, then press Test it.',
 'One claim card and two boxes. Drag the card into a box, or press a box button.',
 'One change to the test and two boxes. Drag the card into a box, or press a box button.'];
const LEARNT=['A conclusion answers the question with the pattern: the higher the drop, the higher the bounce; the warmer the water, the faster the ice melted.',
 'Evidence is the numbers. From 25 cm it bounced 15 cm; from 100 cm it bounced 60 cm. Higher drop, higher bounce.',
 'The pattern helped you predict. 60 cm is between 50 and 75 cm, so the bounce is between 30 and 45 cm. It was 36 cm.',
 'Only say what you tested. One ball, from 25 to 100 cm. Other balls and big heights need new tests.',
 'Repeat, measure the same way and change only the drop. That makes the evidence stronger.'];
const QUIZ=[
 {q:'Plants with more light grew taller. Which is the best conclusion?',a:'The more light, the taller the plants grew.',o:[['The plants grew.','vague'],['The more light, the shorter the plants grew.','flip'],['Plants are pretty.','like']]},
 {q:'Ice took 40 min to melt at 10 °C, 30 min at 20 °C, 20 min at 30 °C. About how long at 25 °C?',a:'About 25 min',o:[['About 50 min','away'],['About 5 min','away']]},
 {q:'We tested one toy car on 3 slopes. Can we say every toy car goes faster on a steeper slope?',a:'Not yet: test more cars',o:[['Yes: the pattern was clear','all'],['Yes: one car is enough','all']]},
 {q:'Which makes your conclusion strongest?',a:'Quoting numbers from your results',o:[['Saying "I just know"','guess'],['Saying "everyone thinks so"','like']]},
 {q:'How could the bounce test be better?',a:'Drop it 3 times from each height',o:[['Use a new ball each time','fair'],['Drop it once, from one height','once']]},
 {q:'A conclusion should…',a:'answer the question we asked',o:[['say what we hoped would happen','hope'],['only list the numbers again','list']]}];
return{box,inside,FONT,hues,kit,BOUNCE,MELT,ROUNDS,CITE,NEW,CLAIMS,FIXES,SORT,DESC,LEARNT,QUIZ}})();
