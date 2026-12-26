/* Data for flagcellview (Cells Under the Microscope; Science, Organisms & Life Processes, ages 11-12): colours, the
   school light microscope (eyepiece x10; objectives x4, x10, x40; field of view about 4.5 mm across at x40 total,
   shrinking in proportion as the magnification rises), onion epidermis cells drawn about 0.25 mm by 0.08 mm, the
   slide-making choices, the cell-part cards, scene text and challenge questions. Method and stains follow the AQA GCSE Biology
   required practical 1 student sheet (onion epidermis, iodine, coverslip lowered with a mounted needle, lowest power
   first) and WJEC's cell practical (cheek cells with methylene blue) and the DfE (2013) KS3 programme of study: observe, interpret and record cell
   structure using a light microscope. */
const CVKIT=(()=>{
const PAL={ink:['#0f172a','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],line:['#94a3b8','#64748b'],
 metal:['#cbd5e1','#475569'],metalln:['#334155','#94a3b8'],glass:['#e0f2fe','#164e63'],glassln:['#0369a1','#7dd3fc'],light:['#fef9c3','#fef3c7'],
 wall:['#a16207','#a16207'],wallpale:['#d6d3d1','#d6d3d1'],cyto:['#fef3c7','#fef3c7'],nuc:['#78350f','#78350f'],cheek:['#bfdbfe','#bfdbfe'],cheeknuc:['#1e3a8a','#1e3a8a'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],onlight:['#0f172a','#0f172a']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
const EYE=10,OBJ=[4,10,40];
/* field of view across, in mm, for a total magnification: 4.5 mm at x40, so 1.8 mm at x100 and 0.45 mm at x400 */
const fov=total=>4.5*40/total;
const CELL={len:.25,wid:.08};
/* focusing: stage height 0 (low) to 40; both objectives are in focus at 30 (parfocal); the lens touches the slide at
   38 for x4 and 32 for x40 (the x40 lens is much longer); coarse knob moves 4, fine knob 1 */
const FOCUS={start:8,sharp:30,touch:{4:38,40:32},coarse:4,fine:1};
/* slide making: [good choice, poor choice, what the poor choice does to the view, the tag that view uses] */
const PREP=[['Peel a thin, see-through layer','Cut a thick slice','Too thick: light cannot get through, so the view is dark. The layer must be one cell thick.','dark'],
 ['Add a drop of iodine stain','Just add water','Almost see-through: without a stain you can hardly see the nucleus. Iodine colours it brown.','pale'],
 ['Lower the coverslip at an angle with a needle','Drop the coverslip flat','Black-ringed circles: those are air bubbles, not cells. Lower the coverslip slowly at an angle.','bubbles']];
/* cell part cards: [part, 0 onion cell only / 1 onion and cheek cells / 2 neither, why] */
const CARDS=[['Cell wall',0,'Plant cells have a cell wall. Cheek cells are animal cells, so they have none.'],
 ['Nucleus',1,'Both have a nucleus. The stain makes it show up as a dark spot.'],
 ['Cell membrane',1,'Every cell has a membrane. In onion cells it is pressed against the wall, so it is hard to see.'],
 ['Cytoplasm',1,'Both cells are filled with cytoplasm.'],
 ['Chloroplasts',2,'Onion bulb cells grow under the ground in the dark, so they have no chloroplasts. Cheek cells never do.'],
 ['Large vacuole',0,'Onion cells have a large permanent vacuole full of sap. Cheek cells do not.']];
const BINS=['Onion only','Both','Neither'];
const HEAD=['Turn the nosepiece. Tap \u00d74, \u00d710 or \u00d740 and watch the onion cells.',
 'Focus on the onion cells. Drag the stage, or use the coarse and fine knob buttons.',
 'Bring the cell with the blue ring to the middle. Drag the slide, or use the buttons.',
 'Make a slide of onion skin. Pick the right way for each step.',
 'Onion cell or cheek cell? Drag each part to a box, or tap a part and then a box.'];
const TELL=['A microscope view of onion skin cells, with a nosepiece showing three objective lenses: \u00d74, \u00d710 and \u00d740.',
 'A side view of a microscope: the objective lens above the stage and slide, and the view through the eyepiece.',
 'A view of stained onion cells at \u00d7100, a slide on the stage below, and one cell marked with a blue ring off to one side.',
 'Three steps for making an onion slide, each with two choices, and the view the slide gives.',
 'A stained onion cell and a stained cheek cell, six cell parts and three boxes: Onion only, Both, Neither.'];
const WON=['\u00d710 eyepiece \u00d7 \u00d740 objective = \u00d7400. More magnified means a smaller field of view: fewer cells, each one bigger.',
 'Focus at \u00d74 first, then turn to \u00d740 and use only the fine knob. The image stays nearly in focus.',
 'The image moves the opposite way to the slide, because the microscope turns the image upside down and back to front.',
 'A thin layer lets light through, iodine shows the nucleus, and an angled coverslip keeps air bubbles out.',
 'Onion cells have a wall and a large vacuole; both have a nucleus, membrane and cytoplasm; neither has chloroplasts.'];
const QS=[{q:'The eyepiece is \u00d710 and the objective is \u00d740. What is the total magnification?',a:'\u00d7400',o:[['\u00d750','add'],['\u00d740','obj']]},
 {q:'You switch from the \u00d710 to the \u00d740 objective. What happens to the number of cells you can see?',a:'Fewer cells, each one bigger',o:[['More cells, each one bigger','more'],['The same cells, just sharper','same']]},
 {q:'Which knob should you use once the \u00d740 objective is in place?',a:'Only the fine focusing knob',o:[['The coarse knob, to find the image fast','coarse'],['Either knob: it makes no difference','either']]},
 {q:'A cell is at the bottom of your view. Which way do you move the slide to bring it to the middle?',a:'Towards you (down)',o:[['Away from you (up)','away'],['You cannot move it: it is fixed','fixed']]},
 {q:'You see round shapes with thick black rings in your onion slide. What are they?',a:'Air bubbles under the coverslip',o:[['Cells with a big nucleus','nucleus'],['Chloroplasts','chloro']]},
 {q:'Why is a drop of iodine added to onion skin?',a:'To stain the nucleus so it shows up',o:[['To kill germs on the slide','germs'],['To make the cells bigger','bigger']]},
 {q:'Your onion cells show no green chloroplasts. Why?',a:'Onion bulb cells grow in the dark',o:[['The microscope is not strong enough','power'],['They are animal cells','animal']]}];
/* lab messages */
const SAY={crack:'Crunch! The lens hit the slide and cracked it. The stage went too high. Start again lower down.',
 crack40:'Crunch! The long \u00d740 lens hit the slide. The stage was too high for it.',
 early:'Very blurry and dim. Go back to \u00d74, get it sharp there first, then turn to \u00d740.',
 turned:'Sharp at \u00d7400! The image stayed in focus when you turned the nosepiece.',turnedNear:'Turned to \u00d740. Nearly sharp: use the fine knob.',
 back:'Back to \u00d74. Plenty of room between the lens and the slide.',
 hiSharp:'Sharp at \u00d7400! You can see the nucleus in each cell.',hiNear:'Nearly sharp. Turn the fine knob a little.',hiBlur:'Very blurry. At \u00d740 it is hard to find the image.',
 loSharp:'Sharp at \u00d740 total. Now you could turn to the \u00d740 objective.',loNear:'Almost sharp. Use the fine knob to finish.',
 loLow:'Blurry. Raise the stage closer to the lens.',loHigh:'Blurry. The stage is too high: lower it a little.',
 centred:'The ringed cell is in the middle. You moved the slide the opposite way to where you wanted the image to go.',
 prepOk:['Good: a layer one cell thick lets light through.','Good: the iodine stains the nucleus and wall brown.','Good: no air bubbles. Your slide is ready to look at.']};
/* onion epidermis drawn like brickwork, centred on slide position (sx, sy) mm, px pixels per mm; st = stained */
const hash=(i,j,s)=>{const v=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};
function onion(k,cx,cy,R,px,st,sx,sy,hue){const half=R/px,j0=Math.floor((sy-half)/CELL.wid)-1,j1=Math.ceil((sy+half)/CELL.wid)+1;
 for(let j=j0;j<=j1;j++){const off=(j&1)*CELL.len/2,i0=Math.floor((sx-half-off)/CELL.len)-1,i1=Math.ceil((sx+half-off)/CELL.len)+1;
  for(let i=i0;i<=i1;i++){const x=cx+(i*CELL.len+off-sx)*px,y=cy+(j*CELL.wid-sy)*px,w=CELL.len*px,h=CELL.wid*px;
   k.fillStyle=st?hue('cyto'):'#fffdf5';k.fillRect(x,y,w,h);k.strokeStyle=st?hue('wall'):hue('wallpale');k.lineWidth=Math.max(.6,Math.min(3,px*.004));k.strokeRect(x,y,w,h);
   const nr=.012*px;if(nr>.8){k.beginPath();k.ellipse(x+w*(.25+.5*hash(i,j,1)),y+h*(.3+.4*hash(i,j,2)),nr*1.2,nr,0,0,7);k.fillStyle=st?hue('nuc'):'rgba(120,113,108,.18)';k.fill()}}}}
/* three cheek cells stained with methylene blue, in a round view */
function cheek(k,cx,cy,R,hue){k.save();k.beginPath();k.arc(cx,cy,R,0,7);k.fillStyle='#fffbeb';k.fill();k.clip();
 [[-.3,-.2],[.35,.15],[-.05,.45]].forEach(([a,b],n)=>{k.beginPath();for(let t=0;t<6.3;t+=.5){const r=R*.32*(1+.18*Math.sin(t*3+n)),x=cx+a*R+Math.cos(t)*r,y=cy+b*R+Math.sin(t)*r*.8;t?k.lineTo(x,y):k.moveTo(x,y)}k.closePath();k.fillStyle=hue('cheek');k.fill();k.strokeStyle='#1e40af';k.lineWidth=1.5;k.stroke();
  k.beginPath();k.arc(cx+a*R,cy+b*R,R*.07,0,7);k.fillStyle=hue('cheeknuc');k.fill()});k.restore();k.beginPath();k.arc(cx,cy,R,0,7);k.strokeStyle=hue('metalln');k.lineWidth=4;k.stroke()}
function slipFor(tag){let m='Think about what the microscope and the stain each do.';
 if(tag==='add')m='Lenses multiply, they do not add: 10 \u00d7 40 = 400.';
 if(tag==='obj')m='The eyepiece magnifies too, so multiply both: 10 \u00d7 40 = 400.';
 if(tag==='more')m='Magnifying more shows a smaller patch of the slide, so you see fewer cells, each one bigger.';
 if(tag==='same')m='More magnified means a smaller field of view: some cells drop out of sight.';
 if(tag==='coarse')m='The \u00d740 lens almost touches the slide. The coarse knob can crack the slide, so use only the fine knob.';
 if(tag==='either')m='The coarse knob moves the stage a long way. At \u00d740 that can crash the lens into the slide.';
 if(tag==='fixed')m='You move the slide on the stage. The image moves the opposite way, so move the slide towards you.';
 if(tag==='away')m='The image moves the opposite way to the slide. To move the image up, move the slide towards you.';
 if(tag==='nucleus')m='Thick black rings are the edge of an air bubble. Lower the coverslip at an angle to keep them out.';
 if(tag==='chloro')m='Chloroplasts are small green discs inside cells. Onion bulb cells have none. Black-ringed circles are air bubbles.';
 if(tag==='germs')m='Iodine here is a stain. It colours the nucleus and the wall so you can see them.';
 if(tag==='bigger')m='Only the lenses change how big cells look. The stain colours the nucleus so it shows up.';
 if(tag==='power')m='At \u00d7400 you would see chloroplasts if they were there. Onion bulb cells grow underground, with no light.';
 if(tag==='animal')m='Onion cells are plant cells: look for the cell wall. They have no chloroplasts because the bulb grows in the dark.';
 return m}
return{PAL,FACE,EYE,OBJ,fov,CELL,FOCUS,PREP,CARDS,BINS,HEAD,TELL,WON,QS,SAY,slipFor,onion,cheek}})();
