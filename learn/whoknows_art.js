/* Data and pictures for flagwhoknows (Who knows? Ask the one who saw it, Learning to Learn, ages 4-5).
   To find something out, ask the one who saw it or has been right before. Seeing is knowing: Pratt and Bryant (1990,
   Child Development 61, 973-982): children aged 3-4 judge that the one who looked into a box knows what is in it and the
   one who only lifted it does not. Koenig and Harris (2005, Child Development 76, 1261-1277): after one speaker named
   familiar things right and another named them wrong (a ball called a shoe), 4-year-olds chose to ask, and believed,
   the accurate speaker about the names of new things. */
const WHOKKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',YES='#15803d',NO='#b91c1c',LINE='#94a3b8',HI='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: who knows what is in the box? act = what each child did; k = who knows; toy = what is inside */
const BOXES=[{toy:'duck',acts:['looked inside','only lifted the box'],k:0},{toy:'car',acts:['only shook the box','looked inside'],k:1},
 {toy:'teddy',acts:['was told by Mum, who packed it','only guessed'],k:0}];
const KIDS=['Kai','Zoe'];
/* scene 2: Bo and Pip name things we know. say = what they call it */
const NAMES=[{who:0,thing:'ball',say:'ball'},{who:1,thing:'ball',say:'shoe'},{who:0,thing:'cup',say:'cup'},{who:1,thing:'cup',say:'hat'},{who:0,thing:'shoe',say:'shoe'},{who:1,thing:'shoe',say:'spoon'}];
const HELP=['Bo','Pip'];
/* scene 3: new things. what each helper calls it */
const NEW=[{thing:'whisk',say:['whisk','comb']},{thing:'funnel',say:['funnel','hat']}];
/* scene 4: does this one know, or just guess? 0 = knows, 1 = just guessing */
const SAYS=[['I looked in the bag',0],['I am SURE! (but I did not look)',1],['I am the biggest, so I know',1],['Gran packed it and told me',0],['I said it the loudest',1],['I saw Dad put it in',0]];
/* scene 5: nobody saw. good = a way to find out */
const WAYS=[['Look inside for myself',1],['Pick the loudest guess',0],['Ask the one who packed it',1],['Say the first thing I think of',0]];
const ASKS=[{q:'Kai looked in the box. Zoe only lifted it. Who knows what is inside?',a:'Kai',o:[['Zoe','lift'],['Both of them','both']]},
 {q:'Pip called a ball a shoe. Bo called it a ball. Who should you ask about a new thing?',a:'Bo',o:[['Pip','wrong'],['Whoever talks first','first']]},
 {q:'Max shouts, \u2018It is a car! I am sure!\u2019 but he did not look. Is he right?',a:'Maybe not: he did not look',o:[['Yes: he is sure','sure'],['Yes: he is loud','loud']]},
 {q:'Nobody looked in the bag. What can you do?',a:'Look for yourself',o:[['Pick the loudest guess','loud'],['Say it is a car','guess']]},
 {q:'Who knows what is in a lunch box?',a:'The one who packed it',o:[['The biggest child','big'],['The one who shouted','loud']]},
 {q:'Ivy saw Dad hide the teddy. Ben did not see. Who knows where it is?',a:'Ivy',o:[['Ben','lift'],['Nobody can know','none']]},
 {q:'Bo got the ball and the cup right. Bo says a new thing is a whisk. What do you think?',a:'Bo is a good one to believe',o:[['Bo must be wrong','wrong'],['Nobody can tell','none']]},
 {q:'Zoe is very sure, but she was wrong about the last three things. Should you ask her?',a:'Ask someone who has been right',o:[['Yes: she is sure','sure'],['Yes: she is big','big']]}];
const SLIP={lift:'Lifting or shaking tells you it is heavy or rattles, not what it is. The one who looked knows.',both:'Only one of them looked. Seeing is knowing.',
 first:'Talking first does not make someone right. Ask the one who has been right before.',sure:'Feeling sure is not the same as knowing. Did they look?',
 loud:'Being loud does not make an answer right. Ask the one who saw it.',guess:'Saying a thing does not make it so. Look, or ask the one who knows.',
 big:'Being big does not make someone right. Who saw it, or packed it?',none:'Someone can know: the one who saw it.'};
const INTRO=['Kai and Zoe want to know what is in the box. Only one of them looked inside. Tap the one who knows.',
 'Bo and Pip name things we all know. Are they right? Tap the tick or the cross for each one.',
 'Here is a new thing. Bo and Pip call it different names. Tap the one you believe.',
 'Who knows, and who is just guessing? Drag each card to a box, or tap it and then a box.',
 'Nobody looked in this box! Tap the two good ways to find out what is inside.'];
const ALT=['A box with a toy hidden inside, and two children, Kai and Zoe.','Bo the owl and Pip the cat naming a ball, a cup and a shoe, with a tick and a cross for each.',
 'A new thing, with Bo the owl and Pip the cat saying what it is called.','Six cards of things children say, and two boxes: Knows, and Just guessing.','A closed box and four cards: ways to find out what is inside.'];
const DONE=['The one who looked, or was told by the one who packed it, knows. Seeing is knowing.','Bo got all three right. Pip got all three wrong.',
 'You believed Bo, who has been right before. Pip has been wrong, so do not learn new words from Pip.','Looking and being told by the one who knows mean you know. Being sure, big or loud does not.',
 'When nobody saw, look for yourself or ask the one who knows. Do not pick the loudest guess.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function rows(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
const blob=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
/* a child: face and body; k 0 Kai, 1 Zoe; eyes look 'in' (down at the box) or ahead */
function kid(g,k,x,y,s,look){const u=s/20;g.save();g.fillStyle=k?'#db2777':'#0891b2';rr(g,x-7*u,y+3*u,14*u,13*u,5*u);g.fill();blob(g,x,y-4*u,7*u,k?'#f5c6a5':'#c68642');
 g.fillStyle=k?'#7c2d12':'#1c1917';g.beginPath();g.arc(x,y-6*u,7.4*u,Math.PI,0);g.fill();if(k){blob(g,x-7.5*u,y-3*u,2.6*u,'#7c2d12');blob(g,x+7.5*u,y-3*u,2.6*u,'#7c2d12')}
 const dy=look?1.6*u:0;blob(g,x-2.6*u,y-3.6*u+dy,1.1*u,'#0f172a');blob(g,x+2.6*u,y-3.6*u+dy,1.1*u,'#0f172a');g.strokeStyle='#0f172a';g.lineWidth=u;g.beginPath();g.arc(x,y-1*u,2.4*u,.2,Math.PI-.2);g.stroke();g.restore()}
/* helpers: Bo the owl (0) and Pip the cat (1) */
function helper(g,k,x,y,s){const u=s/20;g.save();if(!k){g.fillStyle='#92400e';g.beginPath();g.ellipse(x,y+2*u,8*u,10*u,0,0,7);g.fill();blob(g,x-3.4*u,y-3*u,3.4*u,'#fef3c7');blob(g,x+3.4*u,y-3*u,3.4*u,'#fef3c7');blob(g,x-3.4*u,y-3*u,1.5*u,'#0f172a');blob(g,x+3.4*u,y-3*u,1.5*u,'#0f172a');
  g.fillStyle='#f59e0b';g.beginPath();g.moveTo(x-1.4*u,y);g.lineTo(x+1.4*u,y);g.lineTo(x,y+2.6*u);g.fill()}
 else{blob(g,x,y,8.5*u,'#6b7280');g.fillStyle='#6b7280';g.beginPath();g.moveTo(x-8*u,y-3*u);g.lineTo(x-6*u,y-11*u);g.lineTo(x-2*u,y-7*u);g.moveTo(x+8*u,y-3*u);g.lineTo(x+6*u,y-11*u);g.lineTo(x+2*u,y-7*u);g.fill();
  blob(g,x-3*u,y-2*u,1.4*u,'#a3e635');blob(g,x+3*u,y-2*u,1.4*u,'#a3e635');blob(g,x,y+1.6*u,1*u,'#f9a8d4')}g.restore()}
/* things: ball, cup, shoe, whisk, funnel, duck, car, teddy */
function thing(g,k,x,y,s){const u=s/20;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='ball'){blob(g,x,y,8*u,'#2563eb');g.strokeStyle='#fde047';g.lineWidth=1.8*u;g.beginPath();g.moveTo(x-8*u,y);g.quadraticCurveTo(x,y+5*u,x+8*u,y);g.stroke()}
 if(k==='cup'){g.fillStyle='#e11d48';g.beginPath();g.moveTo(x-7*u,y-6*u);g.lineTo(x+5*u,y-6*u);g.lineTo(x+4*u,y+7*u);g.lineTo(x-6*u,y+7*u);g.closePath();g.fill();g.strokeStyle='#e11d48';g.lineWidth=2*u;g.beginPath();g.arc(x+6*u,y,3.4*u,-1.4,1.4);g.stroke()}
 if(k==='shoe'){g.fillStyle='#7c3aed';g.beginPath();g.moveTo(x-9*u,y+5*u);g.lineTo(x-9*u,y-5*u);g.lineTo(x-3*u,y-5*u);g.quadraticCurveTo(x,y,x+9*u,y+1*u);g.lineTo(x+9*u,y+5*u);g.closePath();g.fill();g.fillStyle='#f5f5f4';g.fillRect(x-9*u,y+4*u,18*u,2*u)}
 if(k==='whisk'){g.strokeStyle='#64748b';g.lineWidth=1.3*u;for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(x+i*.9*u,y-3*u,(3.2-Math.abs(i)*.6)*u+2*u,7*u,0,0,7);g.stroke()}g.fillStyle='#b45309';rr(g,x-1.6*u,y+4*u,3.2*u,7*u,1*u);g.fill()}
 if(k==='funnel'){g.fillStyle='#0d9488';g.beginPath();g.moveTo(x-9*u,y-7*u);g.lineTo(x+9*u,y-7*u);g.lineTo(x+2*u,y+2*u);g.lineTo(x+2*u,y+9*u);g.lineTo(x-2*u,y+9*u);g.lineTo(x-2*u,y+2*u);g.closePath();g.fill()}
 if(k==='duck'){blob(g,x-1*u,y+2*u,7*u,'#facc15');blob(g,x+5*u,y-4*u,4.4*u,'#facc15');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+9*u,y-5*u);g.lineTo(x+13*u,y-3.4*u);g.lineTo(x+9*u,y-2*u);g.fill();blob(g,x+6*u,y-5*u,1*u,'#0f172a')}
 if(k==='car'){g.fillStyle='#dc2626';rr(g,x-9*u,y-2*u,18*u,7*u,2*u);g.fill();rr(g,x-5*u,y-7*u,10*u,6*u,2*u);g.fill();blob(g,x-5*u,y+5*u,2.6*u,'#0f172a');blob(g,x+5*u,y+5*u,2.6*u,'#0f172a')}
 if(k==='teddy'){blob(g,x,y+3*u,7*u,'#b45309');blob(g,x,y-5*u,5*u,'#b45309');blob(g,x-4.4*u,y-9*u,2.2*u,'#b45309');blob(g,x+4.4*u,y-9*u,2.2*u,'#b45309');blob(g,x-1.8*u,y-5.6*u,.9*u,'#0f172a');blob(g,x+1.8*u,y-5.6*u,.9*u,'#0f172a')}
 g.restore()}
/* a box, open or shut, w x h at x, y */
function box(g,x,y,w,h,open,dk){g.save();g.fillStyle=dk?'#a16207':'#d97706';g.fillRect(x,y,w,h);g.strokeStyle=dk?'#fde68a':'#78350f';g.lineWidth=2;g.strokeRect(x,y,w,h);
 g.fillStyle=dk?'#ca8a04':'#f59e0b';if(open){g.beginPath();g.moveTo(x,y);g.lineTo(x-w*.12,y-h*.32);g.lineTo(x+w*.4,y-h*.32);g.lineTo(x+w*.5,y);g.fill()}else g.fillRect(x-4,y-h*.14,w+8,h*.16);g.restore()}
return{INK,PALE,YES,NO,LINE,HI,FONT,BOXES,KIDS,NAMES,HELP,NEW,SAYS,WAYS,ASKS,SLIP,INTRO,ALT,DONE,rr,rows,blob,kid,helper,thing,box}})();
