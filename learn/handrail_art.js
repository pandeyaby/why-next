/* Data and drawing for flaghandrail (On the stairs: hold the rail, one step at a time; Personal & Social, ages 4-5).
   Use the stairs safely: hold the handrail with one hand, take one step at a time, walk and never run, jump or slide,
   do not push or play on the stairs, keep toys, bags and shoes off the steps, and if you feel wobbly or your hands are
   full, sit down and bump down on your bottom, one step at a time. RoSPA and CAPT home safety; EYFS 2021 managing self. */
const RAILKIT=(()=>{
/* warm paper and ink, flat colours, night values for the dark theme */
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#8A4A12','#F2B27A'],pickbg:['#FBEBDD','#45291A'],
 slot:['#F3ECDD','#332E27'],wood:['#D9B27A','#B98E55'],wood2:['#8A6234','#E0BE86'],rail:['#2F55B8','#8FAAF0'],
 shoe:['#B23F27','#EE8168'],hand:['#F1C9A5','#E8BC95'],handline:['#8A5A3A','#F1C9A5'],bag:['#5C7A3A','#A9C77F'],
 ball:['#D9553B','#EE8168'],toy:['#C9922A','#E8BE62'],basket:['#8A6234','#C9A36E']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
const N=5; /* steps in each staircase */
/* step 1: things left on the steps; every one must go in the basket */
const MESS=[{items:['ball','bag','shoe']},{items:['toy','shoe','ball']},{items:['bag','toy']}];
/* step 2: safe or not safe on the stairs */
const WAYS=[{t:'Walk. Hold the rail.',ok:true,pic:'walk',why:'Yes. Walk, and hold the rail.'},
 {t:'Run down the stairs.',ok:false,pic:'run',why:'No. Running can make you trip and fall. Walk.'},
 {t:'Jump down two steps.',ok:false,pic:'jump',why:'No. Jumping can make you fall. One step at a time.'},
 {t:'Slide down the rail.',ok:false,pic:'slide',why:'No. You can slip off the rail and fall. Walk down and hold it.'},
 {t:'Push on the stairs.',ok:false,pic:'push',why:'No. Pushing can knock someone down the stairs.'},
 {t:'Take one step at a time.',ok:true,pic:'walk',why:'Yes. One step at a time is safe.'}];
/* step 3: how to go down; ans 0 = walk and hold the rail, 1 = sit and bump down */
const DOWN=[{t:'Going down. Hands are free.',ans:0,pic:'free'},
 {t:'Going down. Hands full of toys.',ans:1,pic:'toys'},
 {t:'Going down. You feel wobbly.',ans:1,pic:'wobbly'},
 {t:'Going down. No rail. Hold a grown-up\'s hand.',ans:0,pic:'norail',adult:true},
 {t:'Going down. Carrying a big box.',ans:1,pic:'box'}];
/* step 4: claims to check */
const CLAIMS=[{s:'Hold the rail and take one step at a time.',ok:true,why:'Yes! Hold the rail, one step at a time.'},
 {s:'It is fine to run down the stairs.',ok:false,why:'No. Running can make you trip and fall. Walk on the stairs.'},
 {s:'A toy can stay on a step.',ok:false,why:'No. A toy on a step can trip someone. Put it in the basket.'},
 {s:'Hands full? Sit and bump down on your bottom.',ok:true,why:'Yes! If your hands are full, sit and bump down, one step at a time.'},
 {s:'Sliding down the handrail is safe.',ok:false,why:'No. You can slip off the rail and fall.'}];
const HEAD=['Hold the rail, one step at a time','Clear the steps','Safe, or not safe?','How do you go down?','Is this right?'];
const DONE=['You held the rail and took one step at a time.','The steps are clear. Nothing to trip on.','You know the safe way on the stairs.',
 'You know when to walk and when to bump down.','You checked the stair rules.'];
const SAY=['Drag the hand onto the handrail, or tap the hand and then the rail. Then tap One step up, one step at a time, up and back down.',
 'Drag each thing off the steps into the basket, or tap a thing and then the basket.',
 'Look at the stairs. Is this safe, or not safe?',
 'How should you go down? Walk and hold the rail, or sit and bump down?',
 'Read what it says. Is it right?'];
const QS=[{q:'What do you hold on the stairs?',a:'The handrail',o:[['A toy','toy'],['Nothing','norail']]},
 {q:'How do you go up the stairs?',a:'One step at a time',o:[['Two steps at a time','jump'],['Run up','run']]},
 {q:'A ball is on a step. What do you do?',a:'Put it in the basket',o:[['Leave it there','mess'],['Kick it down','mess']]},
 {q:'Your hands are full of toys. How do you go down?',a:'Sit and bump down',o:[['Walk down holding the toys','full'],['Jump down','jump']]},
 {q:'Can you slide down the handrail?',a:'No, walk and hold it',o:[['Yes, it is fun','slide'],['Yes, if you go slowly','slide']]},
 {q:'Going down, where do you look?',a:'At the steps',o:[['At the ceiling','look'],['Behind you','look']]}];
return{TONE,FONT,N,MESS,WAYS,DOWN,CLAIMS,HEAD,DONE,SAY,QS}})();

/* Drawing for flaghandrail: staircase with handrail, the climbing shoe, the holding hand, things on steps, basket. */
function railDraw(g,tone,K){
function stairs(L){const k=g(),n=K.N,sw=L.sw,sh=L.sh;
k.beginPath();k.moveTo(L.x,L.base);
for(let i=0;i<n;i++){k.lineTo(L.x+i*sw,L.base-(i+1)*sh);k.lineTo(L.x+(i+1)*sw,L.base-(i+1)*sh)}
k.lineTo(L.x+n*sw+L.top,L.base-n*sh);k.lineTo(L.x+n*sw+L.top,L.base);k.closePath();
k.fillStyle=tone('wood');k.fill();k.strokeStyle=tone('wood2');k.lineWidth=2.5;k.stroke();
k.strokeStyle=tone('wood2');k.lineWidth=2;for(let i=1;i<n;i++){k.beginPath();k.moveTo(L.x+i*sw,L.base-i*sh);k.lineTo(L.x+i*sw,L.base);k.stroke()}
if(L.rail!==false){const up=sh*1.15;k.strokeStyle=tone('rail');k.lineWidth=7;k.lineCap='round';
k.beginPath();k.moveTo(L.x+sw*.5,L.base-sh-up);k.lineTo(L.x+n*sw+L.top*.5,L.base-n*sh-up);k.stroke();
k.lineWidth=4;[.5,n-.2].forEach(i=>{const px=L.x+i*sw+ (i>.5?L.top*.2:0),py=L.base-i*sh-up+(i>.5?0:0);
const t=(i-.5)/(n);const yy=L.base-sh-up-(n-1)*sh*t;k.beginPath();k.moveTo(px,yy);k.lineTo(px,yy+up*.9);k.stroke()})}}
/* tread centre for position p: 0 = floor in front, 1..n = steps, n+1 = top landing */
function tread(L,p){const n=K.N;if(p<=0)return{x:Math.max(28,L.x-L.sw*.3),y:L.base};if(p>=n+1)return{x:L.x+n*L.sw+L.top*.5,y:L.base-n*L.sh};
return{x:L.x+(p-.5)*L.sw,y:L.base-p*L.sh}}
function railPoint(L,p){const n=K.N,q=Math.max(.5,Math.min(n,p-.5)),t=(q-.5)/(n-.5||1);
const x0=L.x+L.sw*.5,x1=L.x+n*L.sw+L.top*.5,y0=L.base-L.sh*2.15,y1=L.base-n*L.sh-L.sh*1.15;
return{x:x0+(x1-x0)*t,y:y0+(y1-y0)*t}}
function shoe(x,y,s,tilt){const k=g();k.save();k.translate(x,y);k.rotate(tilt||0);k.fillStyle=tone('shoe');k.strokeStyle=tone('ink');k.lineWidth=2;
k.beginPath();k.moveTo(-s*.5,0);k.lineTo(-s*.5,-s*.42);k.quadraticCurveTo(-s*.45,-s*.62,-s*.2,-s*.55);k.lineTo(-s*.05,-s*.3);k.quadraticCurveTo(s*.3,-s*.28,s*.55,-s*.12);k.quadraticCurveTo(s*.62,0,s*.45,0);k.closePath();k.fill();k.stroke();
k.strokeStyle=tone('card');k.lineWidth=2;k.beginPath();k.moveTo(-s*.05,-s*.36);k.lineTo(s*.12,-s*.24);k.stroke();k.restore()}
function hand(x,y,s,held){const k=g();k.save();k.translate(x,y);k.fillStyle=tone('hand');k.strokeStyle=held?tone('rail'):tone('handline');k.lineWidth=held?3.5:2;k.lineJoin='round';
k.beginPath();k.moveTo(-s*.3,s*.4);k.lineTo(-s*.32,-s*.05);k.quadraticCurveTo(-s*.5,-s*.2,-s*.38,-s*.34);k.quadraticCurveTo(-s*.26,-s*.42,-s*.2,-s*.22);
[-.12,.04,.2].forEach(f=>{k.lineTo(s*f,-s*.42);k.quadraticCurveTo(s*(f+.07),-s*.56,s*(f+.14),-s*.42);k.lineTo(s*(f+.15),-s*.1)});
k.lineTo(s*.36,s*.1);k.quadraticCurveTo(s*.34,s*.4,s*.1,s*.42);k.closePath();k.fill();k.stroke();k.restore()}
function thing(kind,x,y,s){const k=g();k.save();k.lineWidth=2;k.strokeStyle=tone('ink');
if(kind==='ball'){k.fillStyle=tone('ball');k.beginPath();k.arc(x,y,s*.42,0,7);k.fill();k.stroke();k.strokeStyle=tone('card');k.lineWidth=s*.07;
k.beginPath();k.arc(x-s*.5,y,s*.36,-1,1);k.stroke();k.beginPath();k.arc(x+s*.5,y,s*.36,Math.PI-1,Math.PI+1);k.stroke()}
else if(kind==='bag'){k.fillStyle=tone('bag');k.beginPath();k.rect(x-s*.4,y-s*.25,s*.8,s*.65);k.fill();k.stroke();k.beginPath();k.arc(x,y-s*.25,s*.22,Math.PI,0);k.stroke()}
else if(kind==='shoe'){shoe(x,y+s*.3,s*1.1,0)}
else if(kind==='toy'){k.fillStyle=tone('toy');k.beginPath();k.rect(x-s*.38,y-s*.38,s*.76,s*.76);k.fill();k.stroke();k.fillStyle=tone('ink');k.font='800 '+Math.round(s*.5)+K.FONT;k.textAlign='center';k.textBaseline='middle';k.fillText('A',x,y+s*.03)}
else if(kind==='box'){k.fillStyle=tone('wood');k.beginPath();k.rect(x-s*.45,y-s*.4,s*.9,s*.8);k.fill();k.stroke();k.beginPath();k.moveTo(x,y-s*.4);k.lineTo(x,y+s*.4);k.stroke()}
k.restore()}
function basket(r){const k=g();k.fillStyle=tone('slot');k.strokeStyle=tone('basket');k.lineWidth=3;k.beginPath();
k.moveTo(r.x,r.y);k.lineTo(r.x+r.w,r.y);k.lineTo(r.x+r.w-r.w*.1,r.y+r.h);k.lineTo(r.x+r.w*.1,r.y+r.h);k.closePath();k.fill();k.stroke();
k.lineWidth=2;for(let i=1;i<4;i++){const yy=r.y+r.h*i/4;k.beginPath();k.moveTo(r.x+r.w*.04,yy);k.lineTo(r.x+r.w*.96,yy);k.stroke()}}
return{stairs,tread,railPoint,shoe,hand,thing,basket}}
