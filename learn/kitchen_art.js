/* Data and drawing helpers for flagkitchen (Helping safely in the kitchen; Personal & Social, Responsible
   Decision-Making, ages 6-7). Sources: PSHE Association Programme of Study (2020) KS1 Health and Wellbeing, Keeping safe
   ('how to keep safe at home'); DfE (2019) Health Education, Health and prevention and Basic first aid; RoSPA home safety
   and Child Accident Prevention Trust (CAPT) burns and scalds advice (turn pan handles in, keep hot drinks out of reach:
   a hot drink can still scald long after it was made); NHS Burns and scalds. Kid jobs follow common family cooking
   guidance for 5-7 year olds (wash, stir cold mixtures, tear, spread with a blunt knife) with a grown-up present. */
const DKIT=(()=>{
const ITEMS=[{k:'oven',t:'Oven',hot:1,why:'The oven is very hot inside, and its door gets hot too.'},{k:'kettle',t:'Kettle',hot:1,why:'Boiling water and steam from a kettle burn.'},
 {k:'pan',t:'Pan on the hob',hot:1,why:'A pan on the hob is hot, and so is the food in it.'},{k:'tea',t:'Tea, no steam now',hot:1,why:'A hot drink can still burn long after the steam has gone.'},
 {k:'apples',t:'Bowl of apples',hot:0,why:'Apples are not hot. They are safe to touch.'},{k:'milk',t:'Cold milk',hot:0,why:'Cold milk from the fridge is not hot.'}];
const CARRY=[{k:'up',t:'Open, points up',ok:0,why:'Open scissors with the points up can poke you or a friend if you trip.'},
 {k:'down',t:'Closed, points down',ok:1,why:'Closed, points down, and walking: safe.'},{k:'run',t:'Open, and run fast',ok:0,why:'Running with open scissors is how people get cut. Close them and walk.'}];
const GLASS=[{k:'pick',t:'Pick up the pieces',ok:0,why:'Broken glass is sharp and cuts fingers. Leave it for a grown-up.'},
 {k:'look',t:'Walk over to look',ok:0,why:'Tiny pieces fly far. Feet can get cut. Stay back.'},{k:'tell',t:'Stay back and tell a grown-up',ok:1,why:'The grown-up sweeps it up with a dustpan and brush.'}];
const JOBS=[{t:'Wash the apples',kid:1},{t:'Stir a cold cake mix',kid:1},{t:'Tear the lettuce',kid:1},{t:'Spread butter with a blunt knife',kid:1},
 {t:'Take a tray out of the oven',kid:0,why:'The oven and the tray are very hot.'},{t:'Pour from the kettle',kid:0,why:'Boiling water can scald.'},
 {t:'Cut with a sharp knife',kid:0,why:'A sharp knife can cut your fingers.'},{t:'Lift a hot pan off the hob',kid:0,why:'A hot pan is heavy and can spill.'}];
const QS=[{q:'Which one is a kid job in the kitchen?',a:'Washing the fruit',o:[['Taking a tray out of the oven','oven'],['Cutting with a sharp knife','knife']]},
 {q:'Which way should a pan handle point?',a:'In, away from the edge',o:[['Out over the edge','handle'],['Towards you, so it is easy to grab','handle']]},
 {q:'How do you carry scissors?',a:'Closed, with the points down',o:[['Open, with the points up','open'],['Fast, running to your friend','run']]},
 {q:'How do you pass scissors to a friend?',a:'Handles first',o:[['Points first','points'],['Throw them across','throw']]},
 {q:'A glass breaks on the floor. What do you do?',a:'Stay back and tell a grown-up',o:[['Pick up the pieces','pick'],['Hide it under the table','hide']]},
 {q:'The tea has no steam now. Is it safe to grab?',a:'No, it can still burn',o:[['Yes, no steam means cool','steam'],['Yes, if you are quick','quick']]}];
const TXT=['Some things in a kitchen can burn you. Tap each thing that could be hot.',
 'A pan is on the hob. Its handle sticks out over the edge. Your little brother is coming.',
 'Take the scissors to your friend. Pick how to carry them, then pass them.',
 'Crash! A glass fell and broke on the floor. What do you do?',
 'Kid job or grown-up job? Drag each job into a box, or tap a job and then a box.'];
const DESC=['A kitchen with six things: an oven, a kettle, a pan on the hob, a cup of tea with no steam, a bowl of apples and cold milk. Tap each one that could be hot.',
 'A hob seen from above. A pan sits on the front ring with its handle sticking out over the edge of the counter. Drag the handle round, or use the buttons, then let your brother walk past.',
 'You are on the left with scissors. Your friend is on the right. Pick how to carry them, then turn them and pass them.',
 'Broken glass on the kitchen floor. You are on the left. A grown-up is in the next room. Pick what to do.',
 'Two boxes: kid job and grown-up job. Eight job cards to sort.'];
const DONE=['You found all 4 hot things. Stay back from them.','The handle points in, so nobody can knock the pan.','Closed, points down, and handles first: safe scissors.','You stayed back and told a grown-up.','All 8 jobs sorted. Kid jobs are cold, blunt and safe.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',HOT='#c2410c',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* small kitchen icons, centred on x,y with size s */
function icon(g,k,x,y,s,dk){const ink=dk?LIGHT:INK;g.lineWidth=2.5;g.strokeStyle=ink;g.lineCap='round';
 const steam=n=>{g.strokeStyle=dk?'#cbd5e1':'#64748b';g.lineWidth=2;for(let i=0;i<n;i++){const sx=x-s*.2+i*s*.2;g.beginPath();g.moveTo(sx,y-s*.45);g.quadraticCurveTo(sx+s*.08,y-s*.6,sx,y-s*.75);g.stroke()}};
 if(k==='oven'){g.fillStyle=dk?'#334155':'#e2e8f0';rr(g,x-s*.45,y-s*.45,s*.9,s*.9,6);g.fill();g.stroke();g.fillStyle='#f97316';rr(g,x-s*.3,y-s*.15,s*.6,s*.42,4);g.fill();g.stroke();[-.2,0,.2].forEach(d=>{g.beginPath();g.arc(x+d*s,y-s*.3,s*.05,0,7);g.stroke()})}
 if(k==='kettle'){g.fillStyle=dk?'#475569':'#cbd5e1';g.beginPath();g.moveTo(x-s*.32,y+s*.35);g.lineTo(x-s*.24,y-s*.2);g.lineTo(x+s*.24,y-s*.2);g.lineTo(x+s*.32,y+s*.35);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x+s*.26,y);g.lineTo(x+s*.45,y-s*.2);g.stroke();steam(2)}
 if(k==='pan'||k==='pantop'){g.fillStyle=dk?'#475569':'#94a3b8';g.beginPath();g.ellipse(x,y,s*.34,s*.2,0,0,7);g.fill();g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(x+s*.34,y);g.lineTo(x+s*.55,y);g.stroke();steam(3)}
 if(k==='tea'){g.fillStyle='#ffffff';rr(g,x-s*.25,y-s*.25,s*.5,s*.55,5);g.fill();g.stroke();g.fillStyle='#92400e';rr(g,x-s*.2,y-s*.2,s*.4,s*.12,3);g.fill();g.beginPath();g.arc(x+s*.3,y+s*.02,s*.1,-1.4,1.4);g.stroke()}
 if(k==='apples'){g.fillStyle=dk?'#475569':'#e2e8f0';g.beginPath();g.arc(x,y,s*.38,0,Math.PI);g.closePath();g.fill();g.stroke();g.fillStyle='#dc2626';[-.18,0,.18].forEach((d,i)=>{g.beginPath();g.arc(x+d*s,y-s*.08-(i===1?s*.08:0),s*.12,0,7);g.fill()})}
 if(k==='milk'){g.fillStyle='#ffffff';rr(g,x-s*.22,y-s*.35,s*.44,s*.7,6);g.fill();g.stroke();g.fillStyle='#1d4ed8';rr(g,x-s*.22,y-s*.05,s*.44,s*.14,2);g.fill()}}
return{ITEMS,CARRY,GLASS,JOBS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,HOT,F,rr,wrap,icon}})();
