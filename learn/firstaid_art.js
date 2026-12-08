/* Data and pictures for flagfirstaid (First aid for small hurts: cuts, nosebleeds and burns; Personal & Social, ages
   8-10). NHS 'Cuts and grazes' (reviewed April 2026): wash hands, stop the bleeding by pressing with a clean cloth,
   rinse with tap water, pat dry, cover with a plaster; call 999 or go to A&E if you cannot stop the bleeding or something
   is stuck in the cut. NHS 'Nosebleed': sit down and lean forward, pinch the nose just above the nostrils for 10 to 15
   minutes, breathe through the mouth; A&E if it lasts longer than 10 to 15 minutes or started after a blow to the head.
   NHS 'Burns and scalds' (reviewed March 2026): cool running water for 20 minutes; no creams, oils, butter or plasters;
   999 or A&E if very large or deep, on the face, or from electricity or chemicals. */
const AIDKIT=(()=>{
const INK='#1e293b',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#64748b',PICK='#1d4ed8',RED='#dc2626',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: the steps for a small cut, in order; early = what to say if this card is picked too soon */
const CUT=[{t:'Tell a grown-up and wash your hands',early:''},
 {t:'Press on it with a clean cloth until it stops bleeding',early:'Wash your hands first, so germs on your fingers do not get into the cut. And tell a grown-up.'},
 {t:'Rinse it with clean tap water',early:'Stop the bleeding first: press on it with a clean cloth. Then rinse it.'},
 {t:'Pat it dry and put on a plaster',early:'Not yet. The plaster goes on last, when the cut has stopped bleeding and is clean and dry.'}];
const DEAL=[2,0,3,1];
/* scene 3: what goes on a burn */
const BURN=[{t:'Ice',why:'Ice is too cold. It can hurt the skin even more. Use cool running water instead.'},{t:'Cool running water',ok:1},
 {t:'Butter',why:'Butter keeps the heat in and can bring germs. Never put butter on a burn.'},
 {t:'Cream',why:'Creams and oils keep the heat in. The NHS says not to put any cream, oil or butter on a burn.'},
 {t:'A plaster',why:'A plaster sticks to a burn and hurts when it comes off. Later a grown-up can lay cling film on top.'}];
/* scene 4: small hurt or call 999? */
const HELP=[{t:'A small graze from falling off a scooter',big:0,why:'Press, rinse, dry and cover it, and tell a grown-up.'},
 {t:'A cut that is still bleeding after pressing hard',big:1,why:'Bleeding that will not stop needs help now: a grown-up calls 999.'},
 {t:'A nosebleed that stopped after 10 minutes of pinching',big:0,why:'It stopped. Rest, tell a grown-up and do not blow your nose for a day.'},
 {t:'A nosebleed that started after a hard hit on the head',big:1,why:'A nosebleed after a hit on the head needs a doctor to check it now.'},
 {t:'A small burn from a hot pan, cooled for 20 minutes',big:0,why:'A small burn that has been cooled is not a 999 call. Tell a grown-up, who checks it and may ask a doctor or call 111.'},
 {t:'A piece of glass stuck in a cut',big:1,why:'Never pull it out. A grown-up calls 999 or goes to A&E.'},
 {t:'A big burn, or a burn on the face',big:1,why:'Large or deep burns and burns on the face need 999 or A&E.'}];
/* scene 5: Jay's first aid tips; fix = the right tip when Jay got it wrong */
const TIPS=[{s:'Tip your head back for a nosebleed',fix:'Lean forward',why:'tipping back sends blood down the throat'},
 {s:'Press a bleeding cut with a clean cloth',why:'pressing stops the bleeding'},
 {s:'Put ice on a burn',fix:'Use cool running water',why:'ice can hurt the skin more'},
 {s:'Pinch the soft part of the nose',why:'that is just above the nostrils, where it bleeds'},
 {s:'Cool a burn for 1 minute',fix:'Cool it for 20 minutes',why:'it needs 20 minutes under cool running water'},
 {s:'Tell a grown-up straight away',why:'a grown-up can check how bad it is'}];
const ASKS=[{q:'Your friend has a nosebleed. What should they do?',a:'Sit, lean forward and pinch the soft part of the nose',o:[['Tip their head back','back'],['Lie down flat','flat']]},
 {q:'How long should a burn go under cool running water?',a:'20 minutes',o:[['1 minute','short'],['Until it stops hurting','pain']]},
 {q:'A small cut is bleeding. You have washed your hands. What next?',a:'Press on it with a clean cloth',o:[['Put a plaster on straight away','plaster'],['Rinse it while it is still bleeding a lot','rinse']]},
 {q:'Which one needs a grown-up to call 999?',a:'A cut that will not stop bleeding',o:[['A small graze','graze'],['A nosebleed that has stopped','stopped']]},
 {q:'Why not put butter on a burn?',a:'It keeps the heat in and can bring germs',o:[['It is too cold','cold'],['Butter is fine to use','fine']]},
 {q:'How long do you pinch for a nosebleed?',a:'10 to 15 minutes',o:[['1 minute, then let go to check','check'],['A whole hour','hour']]}];
const SLIP={flat:'Lying flat lets blood run down the throat too. Sit up and lean forward.',
 pain:'A burn can stop hurting before it has cooled. Keep it under cool running water for the full 20 minutes.',
 plaster:'A plaster on a cut that is still bleeding will not stay on and traps germs. Press first, then rinse, dry and cover.',
 rinse:'Stop the bleeding first by pressing with a clean cloth. Rinse it when it has stopped.',
 graze:'A small graze is first aid at home: press, rinse, dry, cover and tell a grown-up.',
 stopped:'A nosebleed that has stopped does not need 999. Rest and tell a grown-up.',
 cold:'Butter is not cold. It keeps heat in the skin and can bring germs. Cool running water takes the heat out.',
 fine:'The NHS says never to put butter, oil or cream on a burn. Use cool running water.',
 hour:'If it is still bleeding after 15 minutes, a grown-up takes you to hospital (A&E). Pinch for 10 to 15 minutes.'};
const INTRO=['Sam cut a knee. Put the steps in order. Drag each card to the next empty step, or tap it.',
 'Mo has a nosebleed. Choose how Mo should sit, then where to pinch, then how long.',
 'Ana touched a hot pan. What goes on the burn? Drag a card onto the hand, or tap it. Then set the timer.',
 'Some hurts are too big for first aid. Is each one small, or does a grown-up need to call 999 now?',
 'Jay wrote some first aid tips. Tap each tip that is wrong. Some are right!'];
const ALT=['Four step slots, numbered 1 to 4, and four step cards to put in order.','Two heads: one leaning forward, one tipped back, with a nosebleed.',
 'A hand with a red burn on it, and five cards: ice, cool running water, butter, cream and a plaster.','A card describing a hurt, and two boxes: small, or call 999 now.',
 'A list of six first aid tips on lined paper.','Challenge: questions about first aid for small hurts.'];
const DONE=['Wash your hands, press until it stops bleeding, rinse, then dry and cover. Tell a grown-up.','Sit, lean forward and pinch the soft part of the nose for 10 to 15 minutes.',
 'Cool a burn under cool running water for 20 minutes. No ice, butter, cream or plaster.','Bleeding that will not stop, something stuck in a cut, a hit on the head and big burns need 999.',
 'Lean forward for a nosebleed, and use cool running water for 20 minutes on a burn.',''];
function wrap(g,t,max,font){g.font=font;const out=[];let row='';for(const w of String(t).split(' ')){const tr=row?row+' '+w:w;if(row&&g.measureText(tr).width>max){out.push(row);row=w}else row=tr}if(row)out.push(row);return out}
const skin=D=>D?'#d6a57c':'#f2c9a0',edge=D=>D?'#f1f5f9':'#7c4a2d';
/* a head seen from the side, tilted forward (tilt<0) or back (tilt>0); blood drips out front or a dashed line runs down the throat */
function head(g,x,y,r,tilt,D){g.save();g.translate(x,y);g.rotate(tilt);g.fillStyle=skin(D);g.strokeStyle=edge(D);g.lineWidth=2.5;
 g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(r*.9,-r*.2);g.lineTo(r*1.3,r*.18);g.lineTo(r*.92,r*.3);g.fill();g.stroke();
 g.fillStyle=edge(D);g.beginPath();g.arc(r*.45,-r*.25,r*.09,0,7);g.fill();g.restore();
 g.fillStyle=skin(D);g.strokeStyle=edge(D);g.fillRect(x-r*.3,y+r*.85,r*.6,r*.6);g.strokeRect(x-r*.3,y+r*.85,r*.6,r*.6)}
/* the nose from the front: returns the bony top and the soft lower part as tap zones */
function face(g,x,y,r,D){g.fillStyle=skin(D);g.strokeStyle=edge(D);g.lineWidth=3;g.beginPath();g.ellipse(x,y,r*.8,r,0,0,7);g.fill();g.stroke();
 g.fillStyle=edge(D);[-1,1].forEach(s=>{g.beginPath();g.arc(x+s*r*.32,y-r*.3,r*.08,0,7);g.fill()});
 g.strokeStyle=edge(D);g.beginPath();g.moveTo(x-r*.08,y-r*.3);g.lineTo(x-r*.12,y+r*.1);g.moveTo(x+r*.08,y-r*.3);g.lineTo(x+r*.12,y+r*.1);g.stroke();
 g.beginPath();g.ellipse(x,y+r*.22,r*.24,r*.13,0,0,7);g.stroke();g.fillStyle=edge(D);[-1,1].forEach(s=>{g.beginPath();g.ellipse(x+s*r*.1,y+r*.28,r*.05,r*.03,0,0,7);g.fill()});
 g.beginPath();g.moveTo(x-r*.25,y+r*.55);g.quadraticCurveTo(x,y+r*.68,x+r*.25,y+r*.55);g.stroke();
 return{bony:{x:x-r*.3,y:y-r*.45,w:r*.6,h:r*.45},soft:{x:x-r*.36,y:y+r*.02,w:r*.72,h:r*.36}}}
/* the back of a hand with a red burn patch */
function hand(g,x,y,s,D){g.fillStyle=skin(D);g.strokeStyle=edge(D);g.lineWidth=2.5;const rr=(a,b,w,h)=>{g.beginPath();g.roundRect?g.roundRect(a,b,w,h,w/2.4):g.rect(a,b,w,h);g.fill();g.stroke()};
 for(let i=0;i<4;i++)rr(x-s*.42+i*s*.22,y-s*.95+(i===0||i===3?s*.12:0),s*.18,s*.6);rr(x+s*.42,y-s*.15,s*.18,s*.5);rr(x-s*.45,y-s*.45,s*.9,s*.85);
 g.fillStyle='rgba(220,38,38,.75)';g.beginPath();g.ellipse(x,y-s*.05,s*.22,s*.15,0,0,7);g.fill()}
/* a timer dial, 0 to 60 minutes like a clock; the minutes so far shaded */
function dial(g,x,y,r,min,D,col){g.fillStyle=D?'#1e293b':'#fff';g.strokeStyle=D?PALE:INK;g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();
 if(min>0){g.fillStyle=col;g.globalAlpha=.35;g.beginPath();g.moveTo(x,y);g.arc(x,y,r-4,-Math.PI/2,-Math.PI/2+min/60*Math.PI*2);g.fill();g.globalAlpha=1}
 g.font=`700 ${Math.round(r*.16)}${FONT}`;g.fillStyle=D?PALE:INK;g.textAlign='center';g.textBaseline='middle';
 for(let m=0;m<60;m+=5){const a=-Math.PI/2+m/60*Math.PI*2;g.fillText(String(m),x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8)}
 const a=-Math.PI/2+min/60*Math.PI*2;g.strokeStyle=col;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62);g.stroke();g.lineCap='butt';
 g.fillStyle=col;g.beginPath();g.arc(x,y,6,0,7);g.fill()}
return{INK,PALE,OK,BAD,RULE,PICK,RED,FONT,CUT,DEAL,BURN,HELP,TIPS,ASKS,SLIP,INTRO,ALT,DONE,wrap,head,face,hand,dial}})();
