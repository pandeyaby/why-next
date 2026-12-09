/* Data for flagdblcirc (Heart & Blood Circulation, Science, ages 9-11). Facts checked against NHS 'How the heart works',
   the British Heart Foundation 'How your heart works', OpenStax Anatomy and Physiology 2e (ch. 18 blood, ch. 19 heart,
   ch. 20 blood vessels) and the England National Curriculum, Year 6 animals including humans ('identify and name the main
   parts of the human circulatory system, and describe the functions of the heart, blood vessels and blood').
   Four chambers: right atrium (from the body by the vena cava), right ventricle (to the lungs by the pulmonary artery),
   left atrium (from the lungs by the pulmonary veins), left ventricle (to the body by the aorta, thickest wall). A heart
   diagram faces you, so the heart's right side is on the left of the page. Blood passes through the heart twice per
   circuit (double circulation). Arteries carry blood away from the heart, veins carry it back (valves), capillaries have
   walls one cell thick where substances pass to and from cells. Blood is about 55% plasma and 45% red blood cells, with
   white blood cells and platelets under 1%. Blood low in oxygen is dark red, never blue. */
const DBLKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',OK='#15803d',BAD='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const RICH='#dc2626',LOW='#7f1d1d',RICHN='#f87171',LOWN='#a83a3a';
/* chambers: [name, column on the page (0 = page left), row (0 = top)] */
const ROOMS=[['Right atrium',0,0],['Left atrium',1,0],['Right ventricle',0,1],['Left ventricle',1,1]];
/* route stops in order: key, label, where the blood cell sits */
const ROUTE=[['body','Body'],['ra','Right atrium'],['rv','Right ventricle'],['lungs','Lungs'],['la','Left atrium'],['lv','Left ventricle'],['body2','Body']];
const WRONGWAY={
 'ra>la':'A wall called the septum keeps the two sides apart. Blood cannot cross from right to left inside the heart. It goes down to the right ventricle.',
 'ra>lv':'Blood cannot cross the septum. From the right atrium it drops down into the right ventricle.',
 'ra>lungs':'An atrium only collects blood. The ventricle below it does the big pump.',
 'ra>body2':'This blood has just come back from the body. It needs oxygen first.',
 'rv>body2':'The right ventricle pumps to the lungs, not the body. The blood is low in oxygen, so it goes to get more.',
 'rv>la':'Blood cannot cross the septum. The right ventricle pumps it out to the lungs.',
 'rv>lv':'Blood cannot cross the septum. The right ventricle pumps it out to the lungs.',
 'lungs>ra':'From the lungs, blood comes back to the left side of the heart, into the left atrium.',
 'lungs>body2':'The lungs do not pump. Blood comes back to the heart first, into the left atrium.',
 'lungs>rv':'From the lungs, blood comes back to the left side of the heart, into the left atrium.',
 'la>body2':'An atrium only collects blood. It passes down to the left ventricle, which pumps it out.',
 'la>ra':'Blood cannot cross the septum. It goes down to the left ventricle.',
 'lv>lungs':'This blood is full of oxygen now. The left ventricle pumps it to the rest of the body.',
 'lv>ra':'The left ventricle pumps blood out of the heart, through the aorta to the body.'};
/* vessel cards: [text, kind 0 artery 1 vein 2 capillary, reply when sorted wrong] */
const CARDS=[['Carries blood away from the heart',0,'Away from the heart is the job of an artery. A for artery, a for away.'],
 ['Has valves so blood cannot flow backwards',1,'Veins have valves. Their blood is at low pressure, so valves stop it slipping back.'],
 ['Wall only one cell thick',2,'Only capillaries are this thin. That lets oxygen and food pass through to the cells.'],
 ['Thick, stretchy, muscular wall',0,'Arteries get each strong push from the heart, so they need thick, stretchy walls.'],
 ['Carries blood back to the heart',1,'Back to the heart is the job of a vein.'],
 ['Pulmonary artery: takes blood low in oxygen to the lungs',0,'It carries blood away from the heart, so it is an artery, even though its blood is low in oxygen.'],
 ['Where oxygen and food pass into body cells',2,'Swaps with the cells happen in capillaries, the tiny vessels with thin walls.'],
 ['Pulmonary vein: brings blood full of oxygen from the lungs',1,'It brings blood back to the heart, so it is a vein, even though its blood is rich in oxygen.']];
const KINDS=['Artery','Vein','Capillary'];
/* big vessels: [key, name, rich in oxygen?, why] */
const PIPES=[['vc','Vena cava (from the body)',0,'It brings blood back from the body, where cells took the oxygen. So it is low in oxygen.'],
 ['pa','Pulmonary artery (to the lungs)',0,'It takes blood that came back from the body, so it is low in oxygen. It is on its way to get more.'],
 ['pv','Pulmonary vein (from the lungs)',1,'It brings blood from the lungs, where it picked up oxygen. So it is rich in oxygen.'],
 ['ao','Aorta (to the body)',1,'The left ventricle pumps blood full of oxygen into the aorta, out to the body.']];
/* blood parts: [name, job, share of the tube] */
const PARTS=[['Plasma','A yellow liquid that carries food, waste and the cells',.55],['White blood cells','Fight germs',.01],['Platelets','Help blood clot to plug a cut',.01],['Red blood cells','Carry oxygen',.43]];
const JOBWRONG={0:'Plasma is the liquid part. It carries things, but red cells carry the oxygen.',1:'White blood cells fight germs.',2:'Platelets stick together to plug a cut.',3:'Red blood cells carry oxygen. That is what makes blood red.'};
const QUIZ=[{q:'A heart diagram faces you. Which side of the page shows the left ventricle?',a:'The right side of the page',o:[['The left side of the page','mirror'],['The top of the page','top']]},
 {q:'Blood has just come back from the body. Where does the heart pump it next?',a:'To the lungs',o:[['Straight back to the body','oneloop'],['Into the left atrium, through the wall','septum']]},
 {q:'How many times does blood pass through the heart on one trip round the body?',a:'Twice',o:[['Once','oneloop'],['Four times, once for each chamber','four']]},
 {q:'Which chamber has the thickest wall?',a:'The left ventricle',o:[['The right atrium','atrium'],['The right ventricle','rightv']]},
 {q:'The pulmonary artery carries blood low in oxygen. Why is it still called an artery?',a:'It carries blood away from the heart',o:[['It is a mistake: arteries carry oxygen','arteryox'],['Because it has valves','valves']]},
 {q:'What colour is blood that is low in oxygen?',a:'Dark red',o:[['Blue','blue'],['Clear','clear']]},
 {q:'Where do oxygen and food pass into the body cells?',a:'Through the thin walls of capillaries',o:[['Through the thick walls of arteries','thick'],['Inside the heart','heart']]},
 {q:'Which part of the blood carries oxygen?',a:'Red blood cells',o:[['Plasma','plasma'],['Platelets','platelet']]}];
const SLIPS={mirror:'A diagram faces you, like a person facing you. Their left is on your right, so the left ventricle is on the right of the page.',
 top:'The top chambers are the atria. The ventricles are at the bottom, and they pump.',
 oneloop:'The heart sends blood to the lungs first, then it comes back and goes to the body. That is two passes: a double circulation.',
 septum:'A wall called the septum keeps the right and left sides apart. Blood goes to the lungs to get from right to left.',
 four:'Count the passes, not the chambers: once through the right side, once through the left side. Twice.',
 atrium:'The atria only push blood down into the ventricles, so their walls are thin.',
 rightv:'The right ventricle only pumps to the lungs, close by. The left ventricle pumps to the whole body, so it is thickest.',
 arteryox:'Arteries are named by direction, not oxygen. Away from the heart means artery.',
 valves:'Valves are a sign of a vein. The pulmonary artery is an artery because it leads away from the heart.',
 blue:'Blood is never blue. Low in oxygen it is dark red. Veins only look blue through skin.',
 clear:'Blood low in oxygen is still full of red cells, so it is dark red, not clear.',
 thick:'Thick walls are too thick for things to pass through. Swaps happen in capillaries, one cell thick.',
 heart:'The heart pumps the blood, but swaps with the cells happen in the capillaries all over the body.',
 plasma:'Plasma is the liquid that carries the cells and food. Red blood cells carry the oxygen.',
 platelet:'Platelets help blood clot. Red blood cells carry the oxygen.'};
const INTRO=['This heart diagram faces you, like a person facing you. Drag each label onto its chamber, or tap a label and then a chamber.',
 'A blood cell has just come back from the body. Tap where it goes next, all the way round, or use the buttons.',
 'Sort each card: is it about an artery, a vein or a capillary? Drag the card into a box, or tap a box.',
 'Mark each big blood vessel as rich in oxygen or low in oxygen. Tap a vessel, then a colour.',
 'Blood spun in a tube settles into layers. Match each part to its job: tap a part, then a job.'];
const ALT=['A heart diagram with four empty chambers and four labels to place.','A heart between the lungs at the top and the body at the bottom, with a blood cell to move.',
 'A vessel card and three boxes: artery, vein and capillary.','The heart joined to the lungs and the body by four big blood vessels to colour.','A tube of spun blood in layers, and four jobs to match.'];
const DONE=['The heart has four chambers: two atria on top that collect, two ventricles below that pump. The left ventricle has the thickest wall.',
 'Blood went through the heart twice: right side to the lungs, left side to the body. That is a double circulation.',
 'Arteries carry blood away from the heart, veins bring it back, and capillaries swap things with the cells.',
 'Blood to the body and back from the lungs is rich in oxygen. Blood back from the body and to the lungs is low in oxygen. Both are red.',
 'Plasma carries everything, red cells carry oxygen, white cells fight germs and platelets plug cuts.'];
const GOALS={rooms:'Put each label on its chamber.',route:'Move the blood cell all the way round.',sort:'Artery, vein or capillary?',colour:'Rich in oxygen or low in oxygen?',blood:'Match each part of the blood to its job.'};
const box=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const rows=[];let line='';for(const wd of String(t).split(' ')){const s=line?line+' '+wd:wd;if(line&&g.measureText(s).width>w){rows.push(line);line=wd}else line=s}if(line)rows.push(line);return rows}
/* a small red blood cell: a disc with a paler middle */
function cell(g,x,y,r,col){g.save();g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,r*.8,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(x,y,r*.45,r*.35,0,0,7);g.fill();g.strokeStyle='#450a0a';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,r,r*.8,0,0,7);g.stroke();g.restore()}
/* simple lungs: two rounded lobes */
function lungs(g,x,y,w,h,col,line){g.save();g.fillStyle=col;g.strokeStyle=line;g.lineWidth=1.6;[-1,1].forEach(d=>{g.beginPath();g.ellipse(x+d*w*.24,y,w*.2,h*.45,d*.15,0,7);g.fill();g.stroke()});g.beginPath();g.moveTo(x,y-h*.5);g.lineTo(x,y-h*.1);g.stroke();g.restore()}
return{GOALS,INK,PALE,OK,BAD,EDGE,SEL,FONT,RICH,LOW,RICHN,LOWN,ROOMS,ROUTE,WRONGWAY,CARDS,KINDS,PIPES,PARTS,JOBWRONG,QUIZ,SLIPS,INTRO,ALT,DONE,box,wrap,cell,lungs}})();
