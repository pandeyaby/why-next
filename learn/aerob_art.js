/* Data and pictures for flagaerob (Aerobic respiration; Science, ages 12-13). Respiration is a chemical reaction in
   every living cell that releases energy from glucose: glucose + oxygen -> carbon dioxide + water, mostly in the
   mitochondria (AQA GCSE Biology 8461 4.4.2.1; KS3 'aerobic respiration in animals and plants'). Plant cells respire
   day and night. During exercise muscle cells respire faster, so breathing rate and depth and heart rate rise to bring
   oxygen and glucose and take carbon dioxide away. Evidence: exhaled air turns limewater milky faster than inhaled air
   (about 4% carbon dioxide against about 0.04%); germinating peas in a vacuum flask warm up, boiled (disinfected) peas
   do not. Symbol equation C6H12O6 + 6O2 -> 6CO2 + 6H2O. */
const RESPKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: word equation; side 0 = goes in (reactant), 1 = comes out (product), -1 = not a substance in respiration */
const TOKENS=[['glucose',0],['oxygen',0],['carbon dioxide',1],['water',1],['light',-1],['nitrogen',-1],['energy',-1]];
const TOKWHY={light:'Light is needed for photosynthesis, not respiration. Cells respire in the dark too.',nitrogen:'Nitrogen is most of the air, but cells do not use it. You breathe it out unchanged.',
 energy:'Energy is not a substance. It is released by the reaction, so it goes on the arrow, not in a box.',
 'carbon dioxide':'Carbon dioxide is made by respiration. It comes out: you breathe it out.',water:'Water is made by respiration. It is a product, not something used up.',
 glucose:'Glucose is used up: it is the fuel that goes in.',oxygen:'Oxygen is used up: it goes in, from the air you breathe.'};
/* scene 2: cell parts; [name, which cell (0 muscle, 1 leaf, 2 root), x, y, kind] in 0-1 of that cell's box */
const CELLS=['Muscle cell','Leaf cell','Root cell'];
const PARTWHY={nucleus:'The nucleus holds the DNA and controls the cell. Aerobic respiration happens in the mitochondria.',
 membrane:'The cell membrane lets glucose and oxygen in. The reaction itself happens in the mitochondria.',
 cytoplasm:'Many reactions happen in the cytoplasm, but aerobic respiration happens mainly in the mitochondria.',
 chloroplast:'Chloroplasts do photosynthesis. Plant cells respire in their mitochondria, just like animal cells.',
 wall:'The cell wall holds the plant cell\u2019s shape. Respiration happens inside, in the mitochondria.',vacuole:'The vacuole stores sap and keeps the cell firm. Look for the mitochondria.'};
/* scene 3: activity levels; need = oxygen the muscles use, in multiples of resting */
const LEVELS=[{name:'Resting',need:1,br:14,hr:70},{name:'Walking',need:1.5},{name:'Jogging',need:2.4}];
const BRK=14,HRK=62;  /* oxygen delivered = min(breaths per minute / 14, heart beats per minute / 62), in multiples of resting */
/* scene 4: tests; [name, result] */
const TESTS=[{k:'in',name:'Breathe in through limewater',res:'Breathed-in air: the limewater stays clear for a long time. Air has only about 0.04% carbon dioxide.'},
 {k:'out',name:'Breathe out through limewater',res:'Breathed-out air: the limewater turns milky fast. It has about 4% carbon dioxide, made by respiration in your cells.'},
 {k:'peas',name:'Leave both flasks for 2 days',res:'Germinating peas warmed from 20 \u00b0C to about 25 \u00b0C. Boiled peas stayed at 20 \u00b0C: dead cells do not respire, so no energy is released as heat.'}];
/* scene 5: symbol equation; the learner sets the number of O2, CO2 and H2O */
const MOLS=[{f:'O\u2082',side:0,a:{O:2}},{f:'CO\u2082',side:1,a:{C:1,O:2}},{f:'H\u2082O',side:1,a:{H:2,O:1}}];
const GLU={C:6,H:12,O:6};
const ASKS=[{q:'Which word equation is aerobic respiration?',a:'glucose + oxygen \u2192 carbon dioxide + water',o:[['carbon dioxide + water \u2192 glucose + oxygen','photo'],['oxygen \u2192 carbon dioxide','turn']]},
 {q:'Where in a cell does most aerobic respiration happen?',a:'Mitochondria',o:[['Nucleus','nucleus'],['Chloroplasts','chloro']]},
 {q:'Is respiration the same as breathing?',a:'No: respiration is a reaction in cells; breathing moves air in and out',o:[['Yes, they are two words for the same thing','breathe'],['Yes, respiration happens in the lungs','lungs']]},
 {q:'When do plant cells respire?',a:'All the time, day and night',o:[['Only at night, when they stop photosynthesising','night'],['Never: plants photosynthesise instead','noplant']]},
 {q:'Why does your heart beat faster when you jog?',a:'To carry more oxygen and glucose to muscle cells, and take carbon dioxide away',o:[['To make more energy from nothing','make'],['To cool your blood down','cool']]},
 {q:'What does respiration do with energy?',a:'Releases it from glucose so cells can use it',o:[['Makes new energy','make'],['Uses up oxygen to make energy','make']]},
 {q:'Where does the carbon in the carbon dioxide you breathe out come from?',a:'Glucose from your food',o:[['The oxygen you breathed in','turn'],['The air in your lungs','lungs']]},
 {q:'Boiled peas in a flask stay at room temperature. Why?',a:'Dead cells do not respire, so no heat is released',o:[['Boiled peas have no glucose','gluc'],['Peas only respire in the light','night']]}];
const SLIP={photo:'That is photosynthesis, the reverse. Respiration uses glucose and oxygen.',turn:'Oxygen does not turn into carbon dioxide. The carbon comes from glucose.',
 nucleus:'The nucleus holds DNA and controls the cell. Respiration happens in the mitochondria.',chloro:'Chloroplasts do photosynthesis. Respiration happens in the mitochondria.',
 breathe:'Breathing moves air in and out of the lungs. Respiration is a chemical reaction inside every cell.',lungs:'The lungs exchange gases. Respiration itself happens inside cells all over the body.',
 night:'Plants respire all the time. In the light, photosynthesis is just faster, so it hides respiration.',noplant:'Plant cells respire too, day and night, to release energy from glucose.',
 make:'Energy cannot be made. Respiration releases energy that was stored in glucose.',cool:'The faster heartbeat is about delivering oxygen and glucose, not cooling the blood.',
 gluc:'Boiled peas still contain glucose. Boiling killed the cells, so no respiration happens.'};
const INTRO=['Build the word equation for aerobic respiration. Drag each word to a box, or tap it and then a box.',
 'Respiration happens inside cells. Tap the part of each cell where aerobic respiration happens.',
 'Your muscles need more oxygen when you move. Drag the two sliders, or use the buttons, to deliver enough oxygen.',
 'Test for respiration. Run the three tests and look at what changes.',
 'Now count atoms. Set how many oxygen, carbon dioxide and water molecules make every atom balance.'];
const ALT=['A word equation with two boxes before the arrow and two after it, and seven word cards.','A muscle cell, a leaf cell and a root cell with their parts labelled.','An oxygen meter for working muscles, with sliders for breathing rate and heart rate.','Two limewater tubes and two vacuum flasks with peas and thermometers.','The symbol equation for respiration with atom counts for carbon, hydrogen and oxygen on each side.'];
const DONE=['glucose + oxygen \u2192 carbon dioxide + water. Energy is released.','Aerobic respiration happens in the mitochondria, in muscle, leaf and root cells alike.','Faster breathing brings in oxygen; a faster heart carries it to the muscles. Both must rise.','Breathed-out air has more carbon dioxide, and living seeds release heat: both show respiration.','C\u2086H\u2081\u2082O\u2086 + 6O\u2082 \u2192 6CO\u2082 + 6H\u2082O. Every atom is kept; the carbon comes from glucose.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
/* parts of cell c inside box b; returns [{kind,x,y,r}] hit circles */
function cellParts(c,b){const P=[],cx=b.x+b.w/2,cy=b.y+b.h/2,u=Math.min(b.w,b.h);
 P.push({kind:'nucleus',x:cx-u*.12,y:cy-u*.06,r:u*.13});
 const mito=c===0?[[.22,.22],[.75,.3],[.3,.78],[.72,.72]]:[[.25,.78],[.74,.76]];mito.forEach(([a,d])=>P.push({kind:'mito',x:b.x+a*b.w,y:b.y+d*b.h,r:u*.09}));
 if(c===1)[[.24,.24],[.76,.22],[.5,.86]].forEach(([a,d])=>P.push({kind:'chloroplast',x:b.x+a*b.w,y:b.y+d*b.h,r:u*.08}));
 if(c>0)P.push({kind:'vacuole',x:cx+u*.16,y:cy+u*.02,r:u*.14});
 P.push({kind:'cytoplasm',x:cx+(c===0?u*.2:-u*.28),y:cy+(c===0?u*.05:u*.12),r:u*.08});
 return P}
function drawCell(g,c,b,dk,hit){const ol=dk?'#e2e8f0':'#334155',u=Math.min(b.w,b.h);g.save();
 if(c===0){g.beginPath();g.ellipse(b.x+b.w/2,b.y+b.h/2,b.w*.47,b.h*.44,0,0,7);g.fillStyle=dk?'#3f1d2e':'#fde2e7';g.fill();g.strokeStyle=ol;g.lineWidth=2.5;g.stroke()}
 else{rr(g,b.x+3,b.y+3,b.w-6,b.h-6,8);g.fillStyle=dk?'#14532d':'#bbf7d0';g.fill();g.strokeStyle=dk?'#86efac':'#166534';g.lineWidth=5;g.stroke();rr(g,b.x+9,b.y+9,b.w-18,b.h-18,6);g.fillStyle=dk?'#1f2937':'#f0fdf4';g.fill();g.strokeStyle=ol;g.lineWidth=1.5;g.stroke()}
 for(const p of cellParts(c,b)){const on=hit&&hit(p);g.beginPath();
  if(p.kind==='nucleus'){g.arc(p.x,p.y,p.r,0,7);g.fillStyle=dk?'#6d28d9':'#c4b5fd';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke()}
  else if(p.kind==='mito'){g.ellipse(p.x,p.y,p.r*1.15,p.r*.62,.4,0,7);g.fillStyle='#f97316';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.beginPath();for(let i=-3;i<=3;i++){const t=i/3.6;g.lineTo(p.x+t*p.r*Math.cos(.4)-Math.sin(.4)*(i%2?1:-1)*p.r*.3,p.y+t*p.r*Math.sin(.4)+Math.cos(.4)*(i%2?1:-1)*p.r*.3)}g.strokeStyle='#7c2d12';g.lineWidth=1.5;g.stroke()}
  else if(p.kind==='chloroplast'){g.ellipse(p.x,p.y,p.r*1.1,p.r*.6,-.3,0,7);g.fillStyle='#16a34a';g.fill();g.strokeStyle=ol;g.lineWidth=1.5;g.stroke()}
  else if(p.kind==='vacuole'){g.ellipse(p.x,p.y,p.r,p.r*1.3,0,0,7);g.fillStyle=dk?'#1e3a5f':'#dbeafe';g.fill();g.strokeStyle=ol;g.lineWidth=1.5;g.stroke()}
  else if(p.kind==='cytoplasm'){g.setLineDash([3,3]);g.arc(p.x,p.y,p.r,0,7);g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=1.5;g.stroke();g.setLineDash([])}
  if(on){g.beginPath();g.arc(p.x,p.y,p.r*1.45,0,7);g.strokeStyle=on;g.lineWidth=3.5;g.stroke()}}
 g.restore()}
/* a test tube of limewater; milk = 0 (clear) to 1 (milky) */
function tube(g,x,y,w,h,milk,dk){const ol=dk?'#e2e8f0':'#334155';g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-w/2);g.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true);g.lineTo(x+w,y);g.strokeStyle=ol;g.lineWidth=2.5;g.stroke();
 g.beginPath();g.moveTo(x+2,y+h*.35);g.lineTo(x+2,y+h-w/2);g.arc(x+w/2,y+h-w/2,w/2-2,Math.PI,0,true);g.lineTo(x+w-2,y+h*.35);g.closePath();
 const c=Math.round(255-milk*20);g.fillStyle=milk>.05?`rgba(${c},${c},${c},${.35+milk*.6})`:(dk?'rgba(186,230,253,.35)':'rgba(186,230,253,.6)');g.fill();g.restore()}
/* a vacuum flask of peas with a thermometer reading t (deg C) */
function flask(g,x,y,w,h,t,dead,dk){const ol=dk?'#e2e8f0':'#334155';g.save();rr(g,x,y+h*.15,w,h*.85,w*.18);g.fillStyle=dk?'#334155':'#e2e8f0';g.fill();g.strokeStyle=ol;g.lineWidth=2.5;g.stroke();
 for(let i=0;i<15;i++){const jx=[.1,.6,.3,.8,.45][i%5],jy=[.2,.7,.4][i%3];g.beginPath();g.arc(x+w*(.14+.18*(i%5)+.04*jx),y+h*(.6+.11*Math.floor(i/5)+.03*jy),w*.075,0,7);g.fillStyle=dead?'#a3a38a':'#65a30d';g.fill()}
 const tx=x+w/2,top=y,bot=y+h*.7;rr(g,tx-5,top,10,bot-top,5);g.fillStyle=dk?'#0f172a':'#fff';g.fill();g.strokeStyle=ol;g.lineWidth=1.5;g.stroke();
 const f=Math.max(0,Math.min(1,(t-15)/15));g.fillStyle='#dc2626';g.fillRect(tx-2.5,bot-6-(bot-top-12)*f,5,(bot-top-12)*f+6);g.beginPath();g.arc(tx,bot,8,0,7);g.fill();g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TOKENS,TOKWHY,CELLS,PARTWHY,LEVELS,BRK,HRK,TESTS,MOLS,GLU,ASKS,SLIP,INTRO,ALT,DONE,rr,wrap,cellParts,drawCell,tube,flask}})();
