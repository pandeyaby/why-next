/* Data and drawing helpers for flagenvprint (Reading signs and logos around us; English, Phonics & Word Reading,
   ages 3-4: environmental print). Sources: Development Matters (DfE 2021), 3- and 4-year-olds, Literacy: 'Notice some
   print, such as the first letter of their name, a bus or door number, or a familiar logo', and the first concept
   about print, 'print has meaning'; Masonheimer, Drum and Ehri (1984): pre-readers who 'read' logos in context mostly
   could not read the same word in plain print and missed a changed letter, so they read the picture and colour, not
   the letters; Neumann et al. (2012): pointing out the letters in environmental print helps letter knowledge. */
const EPKIT=(()=>{
/* the signs: k = how it is drawn, t = its letters, say = what it tells us */
const SIGNS={stop:{k:'stop',t:'STOP',say:'STOP. It tells cars and people to stop and wait.'},
 toilet:{k:'toilet',t:'TOILETS',say:'TOILETS. It shows where the toilets are.'},
 bus:{k:'bus',t:'BUS',say:'BUS. The bus stops here, so you wait here for the bus.'},
 open:{k:'open',t:'OPEN',say:'OPEN. The shop is open, so you can go in.'},
 cafe:{k:'cafe',t:'CAFE',say:'CAFE. You can get a drink and a snack here.'},
 milk:{k:'milk',t:'MILK',say:'MILK. The words on the packet say what is inside.'},
 spot:{k:'stop',t:'SPOT',say:'S-P-O-T. It looks like a stop sign, but the letters say SPOT.'}};
const TAP=['stop','toilet','bus','open'];
/* step 2: each sign goes to its place; why = the clue that tells you, said after a wrong drop */
const PLACES=[{k:'road',t:'The road',sign:'stop',why:'The red STOP sign goes by the road, where cars must stop.'},
 {k:'loo',t:'The toilet door',sign:'toilet',why:'The sign with two people and TOILETS goes on the toilet door.'},
 {k:'busstop',t:'Where the bus stops',sign:'bus',why:'The sign with a bus on it goes where the bus stops.'}];
const PLAIN=['stop','bus','open'];
const HUNT=['stop','open','bus','cafe','toilet','milk'];   /* S is in stop, bus and toilet(s) */
const DOORS=[1,3,8],BUSES=[2,5,7],DOOR=3,BUSNO=5;
const QS=[{q:'A red sign says STOP. What does it tell you?',a:'Stop and wait',o:[['Nothing: it is just pretty','pretty'],['Go fast','guess']]},
 {q:'Silly Fox wrote SPOT on a red sign. Does it say STOP?',a:'No: the letters are different',o:[['Yes: it is red','colour'],['Yes: it is the same shape','colour']]},
 {q:'STOP is written in plain black letters. What does it say?',a:'Stop',o:[['Nothing: it is not red','plain'],['Toilets','guess']]},
 {q:'You need the toilet. Which sign helps you?',a:'TOILETS, with two people on it',o:[['The STOP sign','guess'],['The BUS sign','guess']]},
 {q:'Sam looks for his letter, S. Which word has an S?',a:'BUS',o:[['OPEN','letter'],['CAFE','letter']]},
 {q:'Your bus is number 5. A red bus comes with 2 on the front. Do you get on?',a:'No: wait for bus 5',o:[['Yes: any red bus is fine','colour'],['Yes: it is a bus','number']]},
 {q:'Where can you find words?',a:'On signs, packets and doors',o:[['Only in books','books'],['Nowhere outside','books']]}];
const TXT=['Signs say something. Tap each sign to hear what it says.',
 'Clues help. Look at the picture and the colour. Drag each sign to its place, or use the buttons.',
 'The letters say the word. Drag each plain word to the sign with the same letters.',
 'Silly Fox changed one sign. Look at the letters. Tap the sign that does not say STOP.',
 'Sam\u2019s name starts with S. Tap every sign that has an S in it.',
 'Numbers are on doors and buses too. Find Grandma\u2019s door, number 3, then our bus, number 5.'];
const DESC=['A street with four signs: a red STOP sign, a blue TOILETS sign, a BUS sign and a green OPEN sign. Tap each sign to hear it.',
 'Three places at the top: a road, a toilet door and a bus. Three signs at the bottom: STOP, TOILETS and BUS. Put each sign in its place.',
 'Three signs at the top: STOP, BUS and OPEN. Three plain words in black letters at the bottom. Match each word to its sign.',
 'Three red signs with the same shape. Two say STOP. One has different letters. Find it.',
 'Six signs and packets: STOP, OPEN, BUS, CAFE, TOILETS and MILK. Find the three with the letter S.',
 'Three front doors, numbered 1, 3 and 8, and three red buses, numbered 2, 5 and 7. Find door 3, then bus 5.'];
const DONE=['All 4 signs say something.','The pictures and colours were clues.','The letters say the word, even with no colour.','Same red, same shape, but different letters, so it does not say stop.','S is in STOP, BUS and TOILETS.','Door 3 and bus 5: the number tells you.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* a word drawn letter by letter, so one letter can be ringed (hi) */
function word(g,t,cx,cy,size,col,hi,hiCol){g.font=`900 ${size}${F}`;g.textBaseline='middle';g.textAlign='left';const gap=size*.08,ws=[...t].map(ch=>g.measureText(ch).width),W=ws.reduce((a,b)=>a+b,0)+gap*(t.length-1);let x=cx-W/2;
 [...t].forEach((ch,i)=>{if(hi&&ch===hi){g.strokeStyle=hiCol;g.lineWidth=Math.max(3,size*.12);g.beginPath();g.ellipse(x+ws[i]/2,cy,ws[i]*.75,size*.62,0,0,7);g.stroke()}g.fillStyle=col;g.fillText(ch,x,cy+size*.04);x+=ws[i]+gap});return W}
function fit(g,t,w,max){let s=max;g.font=`900 ${s}${F}`;while(s>10&&g.measureText(t).width*1.1>w){s--;g.font=`900 ${s}${F}`}return s}
function person(g,x,y,s,col,skirt){g.fillStyle=col;g.beginPath();g.arc(x,y-s*.75,s*.2,0,7);g.fill();g.beginPath();if(skirt){g.moveTo(x-s*.28,y+s*.15);g.lineTo(x,y-s*.5);g.lineTo(x+s*.28,y+s*.15)}else rr(g,x-s*.2,y-s*.5,s*.4,s*.6,s*.08);g.fill();g.fillRect(x-s*.15,y+s*.1,s*.1,s*.42);g.fillRect(x+s*.05,y+s*.1,s*.1,s*.42)}
function busPic(g,x,y,w,col,dk){const h=w*.55;g.fillStyle=col;rr(g,x-w/2,y-h/2,w,h*.85,w*.1);g.fill();g.fillStyle=dk?'#e0f2fe':'#e0f2fe';for(let i=0;i<3;i++)rr(g,x-w*.42+i*w*.29,y-h*.38,w*.24,h*.3,3),g.fill();g.fillStyle='#111827';[-.28,.28].forEach(d=>{g.beginPath();g.arc(x+w*d,y+h*.38,w*.09,0,7);g.fill()})}
function cup(g,x,y,s,col){g.fillStyle=col;g.beginPath();g.moveTo(x-s*.4,y-s*.3);g.lineTo(x+s*.4,y-s*.3);g.lineTo(x+s*.3,y+s*.35);g.lineTo(x-s*.3,y+s*.35);g.closePath();g.fill();g.strokeStyle=col;g.lineWidth=Math.max(2,s*.12);g.beginPath();g.arc(x+s*.45,y,s*.18,-1.4,1.4);g.stroke()}
/* one sign, centred in box r. o.hi rings a letter; o.plain draws only the letters, black on white */
function sign(g,r,id,dk,o){o=o||{};const K=SIGNS[id],cx=r.x+r.w/2,cy=r.y+r.h/2,m=Math.min(r.w,r.h),ink=dk?LIGHT:INK,hiCol=dk?'#fde047':'#a16207';g.lineWidth=2.5;
 if(o.plain){g.fillStyle='#ffffff';rr(g,cx-r.w*.42,cy-m*.3,r.w*.84,m*.6,10);g.fill();g.strokeStyle=dk?'#cbd5e1':EDGE;g.stroke();word(g,K.t,cx,cy,fit(g,K.t,r.w*.74,m*.36),INK,o.hi,'#a16207');return}
 if(K.k==='stop'){const R=m*.44;g.fillStyle='#b91c1c';g.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;g.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R)}g.closePath();g.fill();g.strokeStyle='#ffffff';g.lineWidth=Math.max(2,R*.06);
  g.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;g.lineTo(cx+Math.cos(a)*R*.9,cy+Math.sin(a)*R*.9)}g.closePath();g.stroke();word(g,K.t,cx,cy,fit(g,K.t,R*1.5,R*.5),'#ffffff',o.hi,'#fde047');return}
 if(K.k==='toilet'){const w=r.w*.8,h=m*.86;g.fillStyle='#1d4ed8';rr(g,cx-w/2,cy-h/2,w,h,10);g.fill();person(g,cx-w*.17,cy-h*.02,h*.4,'#ffffff',0);person(g,cx+w*.17,cy-h*.02,h*.4,'#ffffff',1);
  word(g,K.t,cx,cy+h*.33,fit(g,K.t,w*.86,h*.2),'#ffffff',o.hi,'#fde047');return}
 if(K.k==='bus'){const w=r.w*.8,h=m*.86;g.fillStyle='#ffffff';rr(g,cx-w/2,cy-h/2,w,h,10);g.fill();g.strokeStyle='#0f172a';g.stroke();busPic(g,cx,cy-h*.12,Math.min(w*.6,h*.9),'#b91c1c',dk);
  word(g,K.t,cx,cy+h*.3,fit(g,K.t,w*.8,h*.26),INK,o.hi,'#a16207');return}
 if(K.k==='open'){const w=r.w*.82,h=m*.6;g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.moveTo(cx-w*.25,cy-h/2);g.lineTo(cx,cy-h*.85);g.lineTo(cx+w*.25,cy-h/2);g.stroke();g.fillStyle='#047857';rr(g,cx-w/2,cy-h/2,w,h,10);g.fill();
  word(g,K.t,cx,cy,fit(g,K.t,w*.8,h*.5),'#ffffff',o.hi,'#fde047');return}
 if(K.k==='cafe'){const w=r.w*.82,h=m*.78;g.fillStyle='#78350f';rr(g,cx-w/2,cy-h/2,w,h,10);g.fill();cup(g,cx,cy-h*.16,h*.36,'#fef3c7');word(g,K.t,cx,cy+h*.27,fit(g,K.t,w*.8,h*.26),'#ffffff',o.hi,'#fde047');return}
 if(K.k==='milk'){const w=m*.62,h=m*.86,top=cy-h/2;g.fillStyle='#ffffff';g.strokeStyle='#0f172a';g.beginPath();g.moveTo(cx-w/2,top+h*.22);g.lineTo(cx,top);g.lineTo(cx+w/2,top+h*.22);g.lineTo(cx+w/2,top+h);g.lineTo(cx-w/2,top+h);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1e40af';rr(g,cx-w*.44,cy-h*.06,w*.88,h*.34,6);g.fill();word(g,K.t,cx,cy+h*.11,fit(g,K.t,w*.8,h*.22),'#ffffff',o.hi,'#fde047')}}
/* the three places a sign can go */
function place(g,r,k,dk){const cx=r.x+r.w/2,cy=r.y+r.h*.55,m=Math.min(r.w,r.h),ink=dk?LIGHT:INK;
 if(k==='road'){g.fillStyle='#475569';g.fillRect(r.x+6,cy-m*.18,r.w-12,m*.36);g.fillStyle='#ffffff';for(let i=0;i<5;i++)g.fillRect(cx-m*.3+i*m*.13,cy-m*.15,m*.07,m*.3);
  g.fillStyle='#0e7490';rr(g,r.x+r.w*.08,cy-m*.33,m*.32,m*.16,5);g.fill();g.fillStyle='#111827';[.13,.3].forEach(d=>{g.beginPath();g.arc(r.x+r.w*.08+m*d,cy-m*.17,m*.05,0,7);g.fill()})}
 if(k==='loo'){g.fillStyle=dk?'#a16207':'#b45309';rr(g,cx-m*.28,cy-m*.42,m*.56,m*.78,6);g.fill();g.fillStyle='#ffffff';rr(g,cx-m*.17,cy-m*.06,m*.34,m*.1,4);g.fill();g.beginPath();g.ellipse(cx,cy+m*.08,m*.17,m*.12,0,0,Math.PI);g.fill();rr(g,cx-m*.08,cy-m*.27,m*.16,m*.2,3);g.fill()}
 if(k==='busstop'){g.strokeStyle=ink;g.lineWidth=4;g.beginPath();g.moveTo(r.x+r.w*.18,cy+m*.35);g.lineTo(r.x+r.w*.18,cy-m*.35);g.stroke();busPic(g,cx+m*.12,cy+m*.08,m*.62,'#b91c1c',dk)}}
function door(g,r,n,dk){const cx=r.x+r.w/2,m=Math.min(r.w,r.h);g.fillStyle=dk?'#334155':'#e2e8f0';g.beginPath();g.moveTo(r.x+6,r.y+r.h*.35);g.lineTo(cx,r.y+6);g.lineTo(r.x+r.w-6,r.y+r.h*.35);g.lineTo(r.x+r.w-6,r.y+r.h-4);g.lineTo(r.x+6,r.y+r.h-4);g.closePath();g.fill();
 g.fillStyle=['#1d4ed8','#047857','#7c2d12'][DOORS.indexOf(n)%3];rr(g,cx-m*.2,r.y+r.h*.42,m*.4,r.h*.54,4);g.fill();g.fillStyle='#ffffff';rr(g,cx-m*.17,r.y+r.h*.47,m*.34,m*.3,5);g.fill();word(g,String(n),cx,r.y+r.h*.47+m*.15,m*.26,INK)}
function bus(g,r,n,dk){const cx=r.x+r.w/2,cy=r.y+r.h/2,w=Math.min(r.w*.9,r.h*1.5);busPic(g,cx,cy+r.h*.14,w*.9,'#b91c1c',dk);g.fillStyle='#000000';rr(g,cx-w*.2,r.y+2,w*.4,r.h*.36,5);g.fill();word(g,String(n),cx,r.y+2+r.h*.18,r.h*.28,'#fde047')}
return{SIGNS,TAP,PLACES,PLAIN,HUNT,DOORS,BUSES,DOOR,BUSNO,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,word,sign,place,door,bus}})();
