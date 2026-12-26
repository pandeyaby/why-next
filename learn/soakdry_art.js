/* Data for flagsoakdry (Soaks up or keeps out? Absorbent and waterproof materials; Science, ages 4-6).
   Test what happens when water lands on a material. An absorbent material soaks the water up and goes wet: paper towel,
   sponge, cotton cloth. A waterproof material keeps the water out: plastic, rubber, a waxed coat, so the water sits on
   top in drops or runs off. Being hard or soft does not tell you: a soft teddy and a hard cracker both soak up water.
   Pick the material for the job: absorbent to dry or wipe up, waterproof to keep things dry.
   DfE (2013) NC Science Year 1 Everyday materials; DfE (2021) Development Matters, Understanding the World. */
const SOAKKIT=(()=>{
/* warm paper and ink, science greens and water blue, night values for the dark theme */
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#2F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],pick:['#1F5F8B','#8FC4EC'],pickbg:['#E1EFF8','#1B3044'],
 water:['#2A7FC1','#6FB6EE'],waterEdge:['#174E7A','#BFE0FA'],wet:['#8FB8D8','#3E6A8C'],
 towel:['#F4EFE3','#D9D2C2'],towelEdge:['#8C8470','#F1EBDD'],sponge:['#E3B93C','#E8C65E'],spongeEdge:['#8A6A12','#F6E2A0'],
 cloth:['#D98C8C','#E3A3A3'],clothEdge:['#8A3F3F','#F4CACA'],plastic:['#CFE3EE','#9FC3D6'],plasticEdge:['#4F7C93','#D6ECF7'],
 rubber:['#3E6B4F','#6FA383'],rubberEdge:['#21402E','#B5DCC3'],wax:['#C9A24A','#D9B968'],waxEdge:['#6E5316','#F0DDA0'],
 teddy:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0'],cracker:['#D9B27A','#E2C08E'],crackerEdge:['#7A5A2A','#F2DCB4'],
 bin:['#F3ECDD','#332E27']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* a: absorbent (true) or waterproof (false) */
const MAT={
 towel:{name:'Paper towel',short:'Paper towel',a:true,draw:'towel'},
 sponge:{name:'Sponge',short:'Sponge',a:true,draw:'sponge'},
 cloth:{name:'Cotton cloth',short:'Cotton cloth',a:true,draw:'cloth'},
 plastic:{name:'Plastic bag',short:'Plastic bag',a:false,draw:'plastic'},
 rubber:{name:'Rubber boot',short:'Rubber boot',a:false,draw:'rubber'},
 wax:{name:'Waxed coat',short:'Waxed coat',a:false,draw:'wax'},
 teddy:{name:'Soft teddy',short:'Soft teddy',a:true,draw:'teddy',feel:'soft'},
 cracker:{name:'Hard cracker',short:'Hard cracker',a:true,draw:'cracker',feel:'hard'},
 plasticS:{name:'Soft plastic bag',short:'Plastic bag',a:false,draw:'plastic',feel:'soft'},
 rubberH:{name:'Hard rubber boot',short:'Rubber boot',a:false,draw:'rubber',feel:'hard'}};
/* step 0: drop water on one material at a time */
const TEST0=['towel','plastic','sponge','rubber'];
/* step 1: sort */
const SORT1=['cloth','wax','towel','plastic','sponge','rubber'];
/* step 2: hard or soft does not tell */
const FEEL2=['teddy','rubberH','cracker','plasticS'];
/* step 3: pick the material for the job; want true = absorbent */
const JOBS=[
 {job:'Juice is spilled on the table. What do you use to wipe it up?',want:true,opts:['towel','plastic'],why:'A paper towel soaks the juice up. A plastic bag keeps water out, so the juice stays on the table.'},
 {job:'It is raining. What keeps your coat dry?',want:false,opts:['cloth','wax'],why:'A waxed coat keeps the rain out. A cotton cloth soaks the rain up, so you get wet.'},
 {job:'Your hands are wet. What do you use to dry them?',want:true,opts:['plastic','cloth'],why:'A cotton cloth soaks the water off your hands. A plastic bag keeps water out, so your hands stay wet.'},
 {job:'You want to keep a book dry in the rain. What do you put it in?',want:false,opts:['sponge','plastic'],why:'A plastic bag keeps the rain out, so the book stays dry. A sponge soaks water up.'}];
/* step 4: Mia the mouse */
const MIA=[
 {s:'The paper towel soaked the water up. It is absorbent.',ok:true,why:'Yes! The water went into the paper towel. It is absorbent.'},
 {s:'The plastic bag is soft, so it soaks up water.',ok:false,why:'No. Soft does not tell. The water sits on the plastic bag in drops. Plastic keeps water out.'},
 {s:'The water sits on the rubber boot in drops. Rubber is waterproof.',ok:true,why:'Yes! The drops sit on top, so the rubber boot keeps water out.'},
 {s:'The cracker is hard, so it keeps water out.',ok:false,why:'No. Hard does not tell. A hard cracker soaks water up.'},
 {s:'To wipe up a spill, pick something absorbent.',ok:true,why:'Yes! Absorbent materials soak the spill up.'}];
const HEAD=['Drop water on it','Sort the materials','Does hard or soft tell?','Pick for the job','Is Mia right?'];
const DONE=['You tested them all!','All sorted!','Hard or soft does not tell.','You picked for each job!','All checked!'];
const SAY=['Drag the dropper onto the material, or tap Drop water. Then see if the water soaks in or sits on top.',
 'Drag each material into a box, or tap the material and then tap a box: Soaks up, or Keeps out.',
 'Look at how the material feels. Guess if it soaks up water. Then drop water and see.',
 'Read the job. Tap the material that does the job.',
 'Mia the mouse says something about materials. Is Mia right?'];
const QS=[
 {q:'What does a paper towel do with water?',a:'Soaks it up',o:[['Keeps it out','keeps'],['Makes it disappear for good','gone']]},
 {q:'Water sits on a plastic bag in drops. What is the plastic bag?',a:'Waterproof',o:[['Absorbent','absorb'],['Soft, so it soaks','soft']]},
 {q:'A cracker is hard. Does that mean it keeps water out?',a:'No, hard does not tell',o:[['Yes, hard things keep water out','hard'],['Yes, only soft things soak','softonly']]},
 {q:'Juice is spilled. What do you use to wipe it up?',a:'A paper towel',o:[['A plastic bag','jobwet'],['A rubber boot','jobwet']]},
 {q:'What keeps you dry in the rain?',a:'A waxed coat',o:[['A cotton cloth','jobdry'],['A sponge','jobdry']]},
 {q:'Water goes into a sponge. What is the sponge?',a:'Absorbent',o:[['Waterproof','water'],['Hard, so it keeps water out','hard']]}];
return{TONE,FONT,MAT,TEST0,SORT1,FEEL2,JOBS,MIA,HEAD,DONE,SAY,QS}})();
/* Drawing for flagsoakdry: material swatches, dropper and drops. Loaded before the lab. */
function soakDraw(g,tone,K){
function rr(x,y,w,h,r){const k=g();k.beginPath();k.moveTo(x+r,y);k.arcTo(x+w,y,x+w,y+h,r);k.arcTo(x+w,y+h,x,y+h,r);k.arcTo(x,y+h,x,y,r);k.arcTo(x,y,x+w,y,r);k.closePath()}
function swatch(id,x,y,w,h,wet){const k=g(),M=K.MAT[id],d=M.draw;k.save();
const fill=wet&&M.a?tone('wet'):tone(d==='plasticS'?'plastic':d==='rubberH'?'rubber':d);
const ek=(d==='plasticS'?'plastic':d==='rubberH'?'rubber':d)+'Edge',edge=K.TONE[ek]?tone(ek):tone('rim');
k.lineWidth=2.5;k.strokeStyle=edge;
if(d==='teddy'){const r=Math.min(w,h)*.34,cx=x,cy=y+r*.15;k.fillStyle=tone('teddy');
[[-.8,-.8],[.8,-.8]].forEach(([a,b])=>{k.beginPath();k.arc(cx+a*r,cy+b*r,r*.4,0,7);k.fill();k.stroke()});
k.beginPath();k.arc(cx,cy,r,0,7);k.fillStyle=wet?tone('wet'):tone('teddy');k.fill();k.stroke();
k.fillStyle=tone('tedin');k.beginPath();k.ellipse(cx,cy+r*.3,r*.45,r*.32,0,0,7);k.fill();
k.fillStyle=tone('ink');[-.32,.32].forEach(q=>{k.beginPath();k.arc(cx+q*r,cy-r*.12,r*.09,0,7);k.fill()});
k.restore();return}
if(d==='rubber'||d==='rubberH'){k.fillStyle=fill;k.beginPath();const bw=w*.42,bh=h*.8,l=x-bw*.7,t=y-bh/2;
k.moveTo(l,t);k.lineTo(l+bw,t);k.lineTo(l+bw,t+bh*.62);k.lineTo(l+bw*1.7,t+bh*.62);k.quadraticCurveTo(l+bw*1.95,t+bh*.62,l+bw*1.95,t+bh*.82);k.lineTo(l+bw*1.95,t+bh);k.lineTo(l,t+bh);k.closePath();k.fill();k.stroke();k.restore();return}
rr(x-w/2,y-h/2,w,h,d==='plastic'||d==='plasticS'?16:8);k.fillStyle=fill;k.fill();k.stroke();
if(d==='towel'){k.strokeStyle=edge;k.lineWidth=1;k.globalAlpha=.45;for(let i=1;i<4;i++){k.beginPath();k.moveTo(x-w/2+6,y-h/2+i*h/4);k.lineTo(x+w/2-6,y-h/2+i*h/4);k.stroke()}k.globalAlpha=1}
if(d==='sponge'){k.fillStyle=edge;[[-.3,-.2],[.2,.25],[-.1,.3],[.32,-.25],[0,-.05]].forEach(([a,b])=>{k.beginPath();k.arc(x+a*w,y+b*h,Math.min(w,h)*.05,0,7);k.fill()})}
if(d==='cloth'||d==='wax'){k.strokeStyle=edge;k.lineWidth=1.2;k.globalAlpha=.5;for(let i=-2;i<=2;i++){k.beginPath();k.moveTo(x+i*w/6-h*.2,y-h/2+4);k.lineTo(x+i*w/6+h*.2,y+h/2-4);k.stroke()}k.globalAlpha=1}
if(d==='plastic'||d==='plasticS'){k.strokeStyle='rgba(255,255,255,.7)';k.lineWidth=3;k.beginPath();k.moveTo(x-w*.3,y+h*.25);k.lineTo(x-w*.05,y-h*.25);k.stroke();
k.strokeStyle=edge;k.beginPath();k.moveTo(x-w*.18,y-h/2);k.quadraticCurveTo(x,y-h/2-10,x+w*.18,y-h/2);k.stroke()}
if(d==='cracker'){k.fillStyle=edge;[[-.25,-.2],[.2,-.25],[0,.05],[-.2,.25],[.25,.22]].forEach(([a,b])=>{k.beginPath();k.arc(x+a*w,y+b*h,2.2,0,7);k.fill()})}
k.restore()}
function drop(x,y,r){const k=g();k.save();k.fillStyle=tone('water');k.strokeStyle=tone('waterEdge');k.lineWidth=1.5;
k.beginPath();k.moveTo(x,y-r*1.4);k.bezierCurveTo(x+r*1.1,y,x+r,y+r,x,y+r);k.bezierCurveTo(x-r,y+r,x-r*1.1,y,x,y-r*1.4);k.fill();k.stroke();
k.fillStyle='rgba(255,255,255,.55)';k.beginPath();k.arc(x-r*.3,y+r*.2,r*.25,0,7);k.fill();k.restore()}
function dropper(x,y,s){const k=g();k.save();k.translate(x,y);k.scale(s,s);
k.fillStyle=tone('rubber');k.beginPath();k.ellipse(0,-26,11,14,0,0,7);k.fill();
k.fillStyle='rgba(255,255,255,.75)';k.strokeStyle=tone('waterEdge');k.lineWidth=2;rr(-6,-14,12,30,3);k.fill();k.stroke();
k.fillStyle=tone('water');rr(-4,-2,8,16,2);k.fill();
k.fillStyle='rgba(255,255,255,.75)';k.beginPath();k.moveTo(-5,16);k.lineTo(5,16);k.lineTo(1,28);k.lineTo(-1,28);k.closePath();k.fill();k.stroke();k.restore()}
return {swatch,drop,dropper}}
