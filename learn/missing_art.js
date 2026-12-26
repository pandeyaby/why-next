/* Data for flagmissing (What is missing? Look, say, then remember; Learning to Learn, ages 3-4).
   The tray game (Kim's game): look at the things on a tray, say each name out loud, cover them; one thing is taken away;
   uncover and say which one is missing. Saying the names helps you remember; a quick peek is easy to forget. Check by
   looking at what is still there and thinking of what was there before. More things are harder to hold in your head.
   DfE (2021) Development Matters, 3 and 4 year olds. */
const MISSKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 tray:['#E9C98F','#6B5232'],trayEdge:['#7A5520','#D9B77A'],cloth:['#6C5BA7','#9C8BD6'],clothEdge:['#3E3170','#CFC3F5'],
 red:['#C8374A','#EE7A88'],blue:['#2F55B8','#8FAAF0'],yellow:['#B8860B','#F0C95A'],green:['#3F7A2E','#9CCB7A'],
 orange:['#C8641A','#F2A15E'],brown:['#8A5A2B','#C8966A'],pink:['#C2417A','#F08CB6'],white:['#FFFFFF','#E8E2D6'],
 ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0'],gap:['#B9AE98','#5A5246']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* things: name -> drawing kind and colour */
const TH={ball:['ball','red'],cup:['cup','blue'],duck:['duck','yellow'],car:['car','green'],book:['book','orange'],
 hat:['hat','pink'],apple:['apple','green'],star:['star','yellow'],spoon:['spoon','blue'],teddy:['teddy','brown'],
 sock:['sock','pink'],drum:['drum','red']};
/* step 0: look and say (tap each thing to say its name) */
const LOOK=[['ball','cup','duck'],['car','book','hat','apple']];
/* step 1: cover, take one away, find what is missing (3 things) */
const MISS1=[{items:['ball','cup','duck'],miss:'cup'},{items:['car','hat','apple'],miss:'car'},{items:['book','star','spoon'],miss:'spoon'}];
/* step 2: check: what is still there? pick the thing that was there before but is gone now (choices include things still there) */
const CHECK=[{items:['duck','car','book','hat'],miss:'book'},{items:['apple','star','cup','teddy'],miss:'apple'},
 {items:['sock','drum','ball','spoon'],miss:'drum'},{items:['hat','cup','car','duck'],miss:'hat'}];
/* step 3: more things on the tray (5 things) */
const MISS3=[{items:['ball','cup','duck','car','book'],miss:'duck'},{items:['hat','apple','star','spoon','teddy'],miss:'star'}];
/* step 4: Ted the teddy */
const TED=[{s:'I said the names: ball, cup, duck. That helped me remember.',ok:true,why:'Yes! Saying the names helps you remember what was on the tray.'},
 {s:'The cup is still on the tray, so the cup is missing.',ok:false,why:'No. A thing that is still on the tray is not missing. The missing one is the one that is gone.'},
 {s:'A quick peek is enough. I do not need to look at each thing.',ok:false,why:'No. A quick peek is easy to forget. Look at each thing and say its name.'},
 {s:'I look at what is still there. Then I think: what was there before?',ok:true,why:'Yes! Check by comparing what is there now with what was there before.'},
 {s:'Five things on the tray are harder to remember than three.',ok:true,why:'Yes! More things are harder to hold in your head, so look at each one.'}];
const HEAD=['Look and say','What is missing?','Check what is still there','More things to remember','Is Ted right?'];
const DONE=['You looked at each thing and said its name.','You found what was missing.','You checked what is still there.',
 'You remembered five things.','Look, say, then remember what is missing.'];
const SAY=['Tap each thing on the tray to look at it and say its name.',
 'Look and say the names. Tap Cover. One thing goes away. Then tap the thing that is missing, or drag it onto the gap.',
 'Look at the tray now. Tap the thing that was there before but is gone now.',
 'Five things are on the tray. Look and say each name, then find what is missing.',
 'Ted the teddy says something about the tray game. Is Ted right?'];
const QS=[{q:'Three toys are on a tray: a ball, a cup and a duck. You cover them and take one away. Now you see a ball and a duck. What is missing?',a:'The cup',o:[['The ball','still'],['The duck','still']]},
 {q:'What helps you remember what was on the tray?',a:'Look at each thing and say its name',o:[['Take a quick peek','peek'],['Close your eyes and guess','guess']]},
 {q:'The tray had a car, a hat and an apple. Now it has a car and a hat. What is missing?',a:'The apple',o:[['The car','still'],['The hat','still']]},
 {q:'Ted says the duck is missing, but the duck is still on the tray. Is Ted right?',a:'No, the missing one is gone',o:[['Yes, Ted picked a toy','still'],['Yes, any toy can be missing','still']]},
 {q:'Which tray is harder to remember?',a:'A tray with 5 things',o:[['A tray with 3 things','fewer'],['They are the same','fewer']]},
 {q:'How do you check what is missing?',a:'Look at what is there now and think what was there before',o:[['Pick the toy you like best','guess'],['Pick a toy that is still there','still']]}];
return{TONE,FONT,TH,LOOK,MISS1,CHECK,MISS3,TED,HEAD,DONE,SAY,QS}})();
/* Drawing for flagmissing: toys on a tray. Loaded before the lab. */
function missDraw(g,tone,K){
function rr(x,y,w,h,r){const k=g();k.beginPath();k.moveTo(x+r,y);k.arcTo(x+w,y,x+w,y+h,r);k.arcTo(x+w,y+h,x,y+h,r);k.arcTo(x,y+h,x,y,r);k.arcTo(x,y,x+w,y,r);k.closePath()}
function thing(name,x,y,r,dim){const k=g(),[kind,col]=K.TH[name]||['ball','red'];k.save();if(dim)k.globalAlpha=.35;
k.fillStyle=tone(col);k.strokeStyle=tone('ink');k.lineWidth=2;k.lineJoin='round';k.beginPath();
if(kind==='ball'){k.arc(x,y,r,0,7);k.fill();k.stroke();k.beginPath();k.arc(x,y,r*.55,0,7);k.stroke()}
else if(kind==='cup'){k.moveTo(x-r*.7,y-r*.7);k.lineTo(x+r*.7,y-r*.7);k.lineTo(x+r*.5,y+r*.8);k.lineTo(x-r*.5,y+r*.8);k.closePath();k.fill();k.stroke();
 k.beginPath();k.arc(x+r*.8,y,r*.35,-1.4,1.4);k.stroke()}
else if(kind==='duck'){k.ellipse(x-r*.1,y+r*.25,r*.85,r*.55,0,0,7);k.fill();k.stroke();k.beginPath();k.arc(x+r*.45,y-r*.4,r*.38,0,7);k.fill();k.stroke();
 k.fillStyle=tone('orange');k.beginPath();k.moveTo(x+r*.8,y-r*.45);k.lineTo(x+r*1.15,y-r*.3);k.lineTo(x+r*.8,y-r*.2);k.closePath();k.fill();
 k.fillStyle=tone('ink');k.beginPath();k.arc(x+r*.52,y-r*.48,r*.08,0,7);k.fill()}
else if(kind==='car'){rr(x-r,y-r*.15,r*2,r*.7,r*.2);k.fill();k.stroke();k.beginPath();rr(x-r*.5,y-r*.75,r*1.05,r*.65,r*.15);k.fill();k.stroke();
 k.fillStyle=tone('ink');[-.55,.55].forEach(q=>{k.beginPath();k.arc(x+q*r,y+r*.6,r*.25,0,7);k.fill()})}
else if(kind==='book'){rr(x-r*.8,y-r*.9,r*1.6,r*1.8,r*.12);k.fill();k.stroke();k.strokeStyle=tone('white');k.lineWidth=3;k.beginPath();k.moveTo(x-r*.45,y-r*.9);k.lineTo(x-r*.45,y+r*.9);k.stroke()}
else if(kind==='hat'){k.moveTo(x-r*.6,y+r*.3);k.quadraticCurveTo(x-r*.6,y-r,x,y-r);k.quadraticCurveTo(x+r*.6,y-r,x+r*.6,y+r*.3);k.closePath();k.fill();k.stroke();
 k.beginPath();k.ellipse(x,y+r*.4,r*1.05,r*.3,0,0,7);k.fill();k.stroke()}
else if(kind==='apple'){k.arc(x,y+r*.1,r*.85,0,7);k.fill();k.stroke();k.strokeStyle=tone('brown');k.lineWidth=3;k.beginPath();k.moveTo(x,y-r*.7);k.lineTo(x+r*.1,y-r*1.05);k.stroke()}
else if(kind==='star'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;k.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}k.closePath();k.fill();k.stroke()}
else if(kind==='spoon'){k.beginPath();k.ellipse(x,y-r*.45,r*.45,r*.55,0,0,7);k.fill();k.stroke();rr(x-r*.13,y,r*.26,r,r*.1);k.fill();k.stroke()}
else if(kind==='teddy'){[[-.6,-.65],[.6,-.65]].forEach(([a,b])=>{k.beginPath();k.arc(x+a*r*.8,y+b*r*.8,r*.32,0,7);k.fill();k.stroke()});
 k.beginPath();k.arc(x,y,r*.85,0,7);k.fill();k.stroke();k.fillStyle=tone('tedin');k.beginPath();k.ellipse(x,y+r*.25,r*.38,r*.28,0,0,7);k.fill();
 k.fillStyle=tone('ink');[-.3,.3].forEach(q=>{k.beginPath();k.arc(x+q*r,y-r*.12,r*.08,0,7);k.fill()})}
else if(kind==='sock'){k.moveTo(x-r*.4,y-r*.9);k.lineTo(x+r*.3,y-r*.9);k.lineTo(x+r*.3,y+r*.2);k.quadraticCurveTo(x+r*.3,y+r*.8,x-r*.3,y+r*.8);
 k.quadraticCurveTo(x-r*1.05,y+r*.8,x-r*.8,y+r*.3);k.lineTo(x-r*.4,y+r*.1);k.closePath();k.fill();k.stroke()}
else{rr(x-r*.85,y-r*.5,r*1.7,r*1.1,r*.15);k.fill();k.stroke();k.fillStyle=tone('white');k.beginPath();k.ellipse(x,y-r*.5,r*.85,r*.28,0,0,7);k.fill();k.stroke();
 k.strokeStyle=tone('brown');k.lineWidth=3;k.beginPath();k.moveTo(x-r*.6,y-r*1.1);k.lineTo(x+r*.2,y-r*.5);k.moveTo(x+r*.6,y-r*1.1);k.lineTo(x-r*.2,y-r*.5);k.stroke()}
k.restore()}
return {thing}}
