/* Data and pictures for flagjoke (Joking or hurting? Funny for everyone, or stop; Personal & Social, ages 6-7).
   A joke is only a joke if the person it is about is having fun too. Signs it has stopped being fun: not laughing,
   going quiet, looking down, walking away, saying stop. Stop straight away, even if you meant it kindly; 'I was only
   joking' does not undo hurt; say sorry and change the game. Jokes about how someone looks or talks, or their name,
   hurt most. If teasing goes on after you say stop, tell a grown-up: that is asking for help, not telling tales.
   PSHE Association Programme of Study (2020) KS1 R10-R12; DfE (2019) Relationships Education, Respectful relationships. */
const JOKKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [what you see, face mood, box] box 0 = still fun, 1 = stop now */
const FACES=[['Laughing too','laugh',0],['Not laughing','flat',1],['Makes a joke back','joke',0],['Looks down and goes quiet','down',1],['Smiles and joins in','grin',0],['Says "Stop!"','stop',1]];
const FBOX=['Still fun','Stop now'];
/* scene 2: three games; each frame = [what happens, friend's face]; a frame is fun unless the face shows a stop sign */
const GAMES=[{who:'Ollie',frames:[['You both play silly robots.','laugh'],['Ollie makes a robot joke back.','joke'],['You call Ollie "Robot Ears" because of his big ears.','flat']]},
 {who:'Mo',frames:[['You tickle Mo. He giggles.','laugh'],['Mo is still giggling, but he says "Stop!"','stop']]},
 {who:'Ava',frames:[['You and Ava make up a silly cat song.','laugh'],['Ava sings a new line. She grins.','grin'],['You sing about Ava\'s lunch. Ava looks down.','down']]}];
const FUN=m=>m==='laugh'||m==='joke'||m==='grin';
/* scene 3: it hurt; each has the right card and two slips (kind = the slip it names) */
const FIX=[{what:'Ollie stopped laughing at "Robot Ears".',mood:'flat',cards:[['Say sorry and play something else','ok'],['Say "I was only joking"','only'],['Say "Do not be a baby"','baby']]},
 {what:'Ava looks sad about the lunch song.',mood:'down',cards:[['Sing it louder','louder'],['Say sorry and stop the song','ok'],['Sing it again tomorrow','again']]},
 {what:'Mo said stop, so you stopped.',mood:'stop',cards:[['Tickle him one more time','more'],['Say he is no fun','nofun'],['Ask "Are you OK?"','ok']]}];
const FIXWHY={only:'"Only joking" does not take the hurt away. Say sorry and change the game.',baby:'Blaming Ollie makes it hurt more. You made the joke, so you say sorry.',
 louder:'Louder makes it worse. Ava is sad, so the song stops now.',again:'If it hurt today, it will hurt tomorrow too. Stop the song.',
 more:'Stop means stop, even for one more time.',nofun:'Mo is allowed to say stop. Saying he is no fun is unkind.'};
/* scene 4: [joke, picture, box] box 0 = fun to share, 1 = hurts: do not joke */
const JOKES=[['A knock-knock joke','door',0],['A joke about glasses someone wears','glasses',1],['A silly face you both pull','silly',0],
 ['A joke about the way someone talks','talk',1],['A joke about a dog in a hat','dog',0],['A joke about someone\'s name','name',1]];
const JBOX=['Fun to share','Hurts: do not joke'];
/* scene 5: someone keeps teasing you; tap the three steps in order */
const ORDER=['Say "Stop. I do not like it."','Walk away to a friend','Tell a grown-up if it goes on'];
const ORDERWHY=['First, say stop in a clear, strong voice.','After you say stop, move away to a friend.','A grown-up comes last, if it still goes on. You do not have to wait long.'];
const ASKS=[{q:'When is a joke a good joke?',a:'When everyone is having fun, even the one it is about',o:[['When I think it is funny','me'],['When lots of people laugh','crowd']]},
 {q:'Mo is giggling, but he says "Stop!" What do you do?',a:'Stop',o:[['Keep going, he is laughing','giggle'],['Do it once more','more']]},
 {q:'Ollie stops laughing. What do you say?',a:'Sorry. Let us play something else',o:[['I was only joking','only'],['Do not be a baby','baby']]},
 {q:'Which joke is fun to share?',a:'A joke about a dog in a hat',o:[['A joke about someone\'s glasses','looks'],['A joke about how someone talks','looks']]},
 {q:'Someone keeps teasing you after you said stop. Is telling a grown-up telling tales?',a:'No, it is asking for help',o:[['Yes, it is telling tales','tales'],['Yes, so keep quiet','tales']]},
 {q:'Ava looks down and goes quiet. What does that mean?',a:'The joke is not fun for her any more',o:[['She is fine, she did not say stop','quiet'],['She is thinking of a joke','quiet']]}];
const INTRO=['Look at your friend\'s face. Is the joke still fun for them? Drag each face to a box, or tap it and then a box.',
 'Play the game. Tap Keep going while your friend is having fun. Tap Stop the moment you see a stop sign.',
 'Uh-oh. The joke hurt. Tap the best thing to do now.',
 'Some jokes are fun for everyone. Jokes about how someone looks, talks or their name hurt. Drag each joke to a box.',
 'Someone keeps teasing you. Tap the three steps in the right order.'];
const ALT=['Six faces to sort: still having fun, or time to stop.','A friend\'s face changing as a game goes on, with Keep going and Stop.','A sad friend and three things you could say or do.','Six jokes to sort: fun to share, or hurts.','Three steps to put in order when someone keeps teasing you.'];
const DONE=['Laughing and joking back mean fun. Not laughing, looking down or "Stop!" mean stop now.','You stopped at the first stop sign. A joke has to be fun for both of you.','Say sorry and change the game. "Only joking" does not fix it.','Jokes about how someone looks, talks or their name hurt. Pick jokes that are fun for everyone.','Say stop, walk away, then tell a grown-up if it goes on. Telling is asking for help.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,fill,line,lw)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill();if(line){g.strokeStyle=line;g.lineWidth=lw||2;g.stroke()}};
const SKIN=['#f5c9a6','#c68642','#8d5524','#e0ac69'],HAIR=['#422006','#111827','#1c1917','#7c2d12'];
/* a friend's face showing a mood: laugh, joke, grin (fun) or flat, down, stop (stop signs); n picks skin and hair */
function face(g,x,y,s,mood,dk,n){const r=s/2,ol=dk?'#e2e8f0':'#334155',sk=SKIN[(n||0)%4],ink='#1c1917',lw=Math.max(2,r*.07);g.save();g.lineCap='round';
 const dy=mood==='down'?r*.12:0;dot(g,x,y,r*.82,sk,ol,2.5);g.beginPath();g.arc(x,y-r*.22,r*.62,Math.PI*1.1,Math.PI*1.9);g.lineWidth=r*.16;g.strokeStyle=HAIR[(n||0)%4];g.stroke();
 g.lineWidth=lw;g.strokeStyle=ink;
 if(mood==='laugh'){[-1,1].forEach(k=>{g.beginPath();g.arc(x+k*r*.3,y-r*.12,r*.1,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.beginPath();g.moveTo(x-r*.34,y+r*.18);g.quadraticCurveTo(x,y+r*.72,x+r*.34,y+r*.18);g.closePath();g.fillStyle='#7f1d1d';g.fill();g.stroke()}
 else if(mood==='grin'||mood==='joke'){[-1,1].forEach(k=>dot(g,x+k*r*.3,y-r*.15,r*.08,ink));g.beginPath();g.arc(x,y+r*.12,r*.32,.35,Math.PI-.35);g.stroke()}
 else if(mood==='flat'){[-1,1].forEach(k=>dot(g,x+k*r*.3,y-r*.15,r*.08,ink));g.beginPath();g.moveTo(x-r*.24,y+r*.36);g.lineTo(x+r*.24,y+r*.36);g.stroke()}
 else if(mood==='down'){[-1,1].forEach(k=>{g.beginPath();g.arc(x+k*r*.3,y-r*.04+dy*.2,r*.1,.2,Math.PI-.2);g.stroke()});g.beginPath();g.arc(x,y+r*.58,r*.24,Math.PI*1.2,Math.PI*1.8);g.stroke();dot(g,x+r*.42,y+r*.12,r*.07,'#38bdf8')}
 else if(mood==='stop'){[-1,1].forEach(k=>{dot(g,x+k*r*.3,y-r*.13,r*.08,ink);g.beginPath();g.moveTo(x+k*r*.44,y-r*.36);g.lineTo(x+k*r*.16,y-r*.28);g.stroke()});g.beginPath();g.ellipse(x,y+r*.36,r*.16,r*.1,0,0,7);g.fillStyle='#7f1d1d';g.fill();
  const hx=x+r*.95,hy=y+r*.2;rr(g,hx-r*.2,hy-r*.34,r*.4,r*.5,r*.12);g.fillStyle=sk;g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke()}
 if(mood==='joke'){const bx=x+r*.55,by=y-r*1.0;rr(g,bx,by,r*.9,r*.5,r*.18);g.fillStyle=dk?'#1e293b':'#fff';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.fillStyle=dk?PALE:INK;g.font=`800 ${Math.round(r*.3)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('Ha!',bx+r*.45,by+r*.26)}
 g.restore()}
/* small pictures for the jokes */
function pic(g,k,x,y,s,dk){const r=s/2,ol=dk?'#e2e8f0':'#334155';g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(2,r*.08);
 if(k==='door'){rr(g,x-r*.45,y-r*.75,r*.9,r*1.5,r*.1);g.fillStyle='#b45309';g.fill();g.strokeStyle=ol;g.stroke();dot(g,x+r*.25,y,r*.08,'#fde68a')}
 else if(k==='glasses'){[-1,1].forEach(k2=>{g.beginPath();g.arc(x+k2*r*.38,y,r*.28,0,7);g.strokeStyle=ol;g.stroke()});g.beginPath();g.moveTo(x-r*.1,y);g.lineTo(x+r*.1,y);g.stroke()}
 else if(k==='silly'){dot(g,x,y,r*.7,'#fde047',ol,2);dot(g,x-r*.25,y-r*.2,r*.12,'#fff',ol,1.5);dot(g,x+r*.25,y-r*.15,r*.18,'#fff',ol,1.5);dot(g,x-r*.25,y-r*.2,r*.05,'#111');dot(g,x+r*.25,y-r*.15,r*.06,'#111');g.beginPath();g.ellipse(x,y+r*.32,r*.14,r*.18,0,0,7);g.fillStyle='#f43f5e';g.fill()}
 else if(k==='talk'){rr(g,x-r*.7,y-r*.5,r*1.4,r*.85,r*.25);g.fillStyle=dk?'#334155':'#e0f2fe';g.fill();g.strokeStyle=ol;g.stroke();g.beginPath();g.moveTo(x-r*.3,y+r*.35);g.lineTo(x-r*.45,y+r*.7);g.lineTo(x,y+r*.35);g.fill();[-1,0,1].forEach(k2=>dot(g,x+k2*r*.35,y-r*.08,r*.08,ol))}
 else if(k==='dog'){dot(g,x,y+r*.15,r*.5,'#d6a35c',ol,2);g.beginPath();g.ellipse(x-r*.48,y+r*.1,r*.15,r*.3,.3,0,7);g.ellipse(x+r*.48,y+r*.1,r*.15,r*.3,-.3,0,7);g.fillStyle='#92400e';g.fill();dot(g,x-r*.17,y+r*.05,r*.06,'#111');dot(g,x+r*.17,y+r*.05,r*.06,'#111');dot(g,x,y+r*.28,r*.09,'#111');
  g.beginPath();g.moveTo(x-r*.42,y-r*.28);g.lineTo(x,y-r*.95);g.lineTo(x+r*.42,y-r*.28);g.closePath();g.fillStyle='#7c3aed';g.fill();dot(g,x,y-r*.95,r*.09,'#facc15')}
 else if(k==='name'){rr(g,x-r*.75,y-r*.42,r*1.5,r*.84,r*.15);g.fillStyle=dk?'#1e293b':'#fff';g.fill();g.strokeStyle='#dc2626';g.stroke();g.fillStyle='#dc2626';g.fillRect(x-r*.75,y-r*.42,r*1.5,r*.24);g.fillStyle=dk?PALE:INK;g.font=`800 ${Math.round(r*.3)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('NAME',x,y+r*.12)}
 g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,FACES,FBOX,GAMES,FUN,FIX,FIXWHY,JOKES,JBOX,ORDER,ORDERWHY,ASKS,INTRO,ALT,DONE,rr,wrap,face,pic}})();
