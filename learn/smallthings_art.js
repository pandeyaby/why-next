/* Data and pictures for flagsmallthings (Small things stay out of mouths, noses and ears; Personal & Social, ages 3-4).
   Only food goes in your mouth; small things (coins, beads, marbles, buttons, pen lids, stones, toy parts) can get stuck
   in a young child's throat and stop them breathing: CAPT 'Safe from choking' says anything smaller than a 2p coin can
   choke a young child. Nothing goes up the nose or into the ears; if something is stuck, leave it and tell a grown-up
   (NHS 'What to do if your child has an accident'). Button batteries and small magnets: a grown-up gets help straight
   away if one is swallowed, even if the child seems fine (NHS; CAPT 'Button batteries: in an emergency'). */
const SMTKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [name, picture, box] box 0 = in my mouth (food), 1 = give to a grown-up (small thing) */
const MOUTH=[['apple slice','apple',0],['coin','coin',1],['toast','toast',0],['bead','bead',1],['banana','banana',0],['button','button',1]];
const BINS=['In my mouth','Give to a grown-up'];
/* scene 2: the checking circle is a 2p coin (25.9 mm); size = how wide the thing is, in circle widths */
const TEST=[['marble','marble',.62],['big ball','ball',2.6],['pen lid','lid',.5],['teddy','teddy',2.9],['little stone','stone',.7],['big block','block',1.9]];
/* scene 3: something is stuck; each has the right card and two slips (kind = the slip it names) */
const STUCK=[{who:'Ben',pr:'his',what:'a bead',where:'nose',cards:[['Poke it out','poke'],['Tell a grown-up','ok'],['Sniff hard','sniff']]},
 {who:'Ava',pr:'her',what:'a pea',where:'ear',cards:[['Hide it','hide'],['Poke it with a pencil','poke'],['Tell a grown-up','ok']]},
 {who:'Leo',pr:'his',what:'a little stone',where:'ear',cards:[['Tell a grown-up','ok'],['Shake it out hard','shake'],['Keep it a secret','hide']]}];
const STUCKWHY={poke:'Poking pushes it further in. Tell a grown-up.',sniff:'Sniffing can pull it further up. Breathe through your mouth and tell a grown-up.',
 hide:'A grown-up needs to know, so they can get it out safely. You are not in trouble.',shake:'Shaking will not get it out and can hurt. Tell a grown-up.'};
/* scene 4: a room; [name, picture, x, y (0-1 of the room), danger] tap the tiny batteries and magnets */
const ROOM=[['tiny round battery','battery',.16,.72,true],['book','book',.42,.78,false],['tiny magnets','magnets',.8,.36,true],['cup','cup',.62,.3,false],
 ['teddy','teddy',.86,.74,false],['tiny round battery','battery',.36,.28,true],['ball','ball',.6,.74,false]];
/* scene 5: [what happened, picture, 0 = tell a grown-up now, 1 = all fine] */
const TELL=[['Sam swallowed a tiny battery. He feels fine.','battery',0],['Raj eats his apple sitting at the table.','apple',1],['Mia swallowed two tiny magnets.','magnets',0],
 ['Kai plays with his big ball.','ball',1],['Zoe finds a tiny battery on the floor.','battery',0],['Lily has a bead stuck in her ear.','bead',0]];
const TELLBOX=['Tell a grown-up now','All fine'];
const ASKS=[{q:'Which one can go in your mouth?',a:'An apple slice',o:[['A coin','coin'],['A bead','bead']]},
 {q:'Is it OK to suck a marble if you do not swallow it?',a:'No, it can slip down and get stuck',o:[['Yes, just suck it','suck'],['Yes, if it is clean','clean']]},
 {q:'You have a bead stuck up your nose. What do you do?',a:'Tell a grown-up',o:[['Poke it out','poke'],['Sniff hard','sniff']]},
 {q:'You find a tiny round battery. What do you do?',a:'Leave it and tell a grown-up',o:[['Put it in my pocket','pocket'],['Lick it to see','lick']]},
 {q:'Your friend swallowed a tiny battery but feels fine. What now?',a:'Tell a grown-up straight away',o:[['Wait and see','wait'],['Keep it a secret','hide']]},
 {q:'What can go in your ear?',a:'Nothing',o:[['A small bead','ear'],['A pea','ear']]},
 {q:'How do you eat a snack?',a:'Sitting down',o:[['Running about','run'],['Lying down','run']]},
 {q:'Why must small things stay out of your mouth?',a:'They can get stuck and stop you breathing',o:[['They taste bad','taste'],['They are dirty','clean']]}];
const SLIP={coin:'A coin is small and can get stuck in your throat. Only food goes in your mouth.',bead:'A bead is tiny and can get stuck. Only food goes in your mouth.',
 suck:'A marble is smooth and round. It can slip to the back of your throat in a second.',clean:'Clean or dirty, a small thing can still get stuck in your throat.',
 poke:'Poking pushes it further in. Tell a grown-up.',sniff:'Sniffing can pull it further up. Breathe through your mouth and tell a grown-up.',
 pocket:'Tiny batteries are not for keeping. Leave it where it is and tell a grown-up.',lick:'Never put a tiny battery near your mouth. It can burn inside you.',
 wait:'Do not wait. A tiny battery can hurt inside, even when you feel fine.',hide:'Always tell. A grown-up can help, and you are not in trouble.',
 ear:'Nothing goes in your ears, not even a tiny thing. It can get stuck.',run:'Sit down to eat. Food can go down the wrong way if you run or lie down.',
 taste:'The danger is not the taste. Small things can get stuck in your throat.'};
const INTRO=['Only food goes in your mouth. Drag each thing to the right box, or tap it and then a box.',
 'This circle is as big as a small coin. Things that fit inside it can get stuck in a throat. Drag each thing onto the circle, or tap it.',
 'Uh-oh! Something is stuck. Tap the best thing to do.',
 'Tiny round batteries and tiny magnets are not toys. Tap each one you can see in the room.',
 'Who needs to tell a grown-up now? Drag each card to a box, or tap it and then a box.'];
const ALT=['Six things to sort: food for your mouth, or small things to give to a grown-up.','A checking circle the size of a small coin, and six things to test.','A child with something stuck in their nose or ear, and three cards to choose from.','A room with toys, a book, a cup, and some tiny batteries and magnets to find.','Six cards about what happened, and two boxes: tell a grown-up now, or all fine.'];
const DONE=['Food goes in your mouth. Small things go to a grown-up.','Marbles, pen lids and little stones fit the circle: small enough to get stuck. Keep them out of mouths.','Something stuck? Do not poke, sniff or hide it. Tell a grown-up.','You found the tiny batteries and magnets. Leave them and tell a grown-up.','Swallowed a battery or magnet, or something stuck? Tell a grown-up now, even if you feel fine.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
const disc=(g,x,y,r,fill,line,lw)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill();if(line){g.strokeStyle=line;g.lineWidth=lw||2;g.stroke()}};
/* draw picture k centred at (x, y), about s px across */
function pic(g,k,x,y,s,dk){const r=s/2,ol=dk?'#e2e8f0':'#334155';g.save();g.lineJoin='round';g.lineCap='round';
 if(k==='apple'){g.beginPath();g.arc(x,y-r*.2,r*.8,0,Math.PI);g.closePath();g.fillStyle='#fef3c7';g.fill();g.lineWidth=Math.max(3,r*.14);g.strokeStyle='#dc2626';g.stroke();disc(g,x-r*.2,y+r*.1,r*.08,'#422006');disc(g,x+r*.2,y+r*.1,r*.08,'#422006')}
 else if(k==='banana'){g.beginPath();g.arc(x,y-r*.7,r*.95,.35,Math.PI-.35);g.lineWidth=r*.36;g.strokeStyle='#facc15';g.stroke();g.lineWidth=2;g.strokeStyle='#a16207';g.beginPath();g.arc(x,y-r*.7,r*1.13,.4,Math.PI-.4);g.stroke()}
 else if(k==='toast'){rr(g,x-r*.75,y-r*.7,r*1.5,r*1.4,r*.35);g.fillStyle='#b45309';g.fill();rr(g,x-r*.58,y-r*.52,r*1.16,r*1.06,r*.25);g.fillStyle='#fde68a';g.fill()}
 else if(k==='coin'){disc(g,x,y,r*.62,'#c2410c',ol,2);disc(g,x,y,r*.46,'#ea580c');g.fillStyle='#fff7ed';g.font=`800 ${Math.round(r*.5)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('2p',x,y+1)}
 else if(k==='bead'){disc(g,x,y,r*.42,'#9333ea',ol,2);disc(g,x,y,r*.13,dk?'#1e293b':'#fff')}
 else if(k==='button'){disc(g,x,y,r*.52,'#2563eb',ol,2);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>disc(g,x+a*r*.16,y+b*r*.16,r*.08,'#dbeafe'))}
 else if(k==='marble'){disc(g,x,y,r*.4,'#38bdf8',ol,2);g.beginPath();g.arc(x,y,r*.22,.5,3.4);g.strokeStyle='#be185d';g.lineWidth=Math.max(2,r*.08);g.stroke();disc(g,x-r*.14,y-r*.16,r*.07,'#fff')}
 else if(k==='lid'){rr(g,x-r*.13,y-r*.45,r*.26,r*.8,r*.12);g.fillStyle='#dc2626';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.fillStyle='#991b1b';g.fillRect(x+r*.1,y-r*.4,r*.08,r*.5)}
 else if(k==='stone'){g.beginPath();g.ellipse(x,y,r*.42,r*.3,.3,0,7);g.fillStyle='#78716c';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke()}
 else if(k==='battery'){disc(g,x,y,r*.55,'#cbd5e1',ol,2);disc(g,x,y,r*.4,'#94a3b8');g.fillStyle='#0f172a';g.font=`800 ${Math.round(r*.4)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('+',x,y+1)}
 else if(k==='magnets'){[[-.22,.12],[.22,.12],[0,-.22]].forEach(([a,b])=>{disc(g,x+a*r,y+b*r,r*.26,'#64748b',ol,1.5);disc(g,x+a*r-r*.07,y+b*r-r*.07,r*.06,'#f8fafc')})}
 else if(k==='ball'){disc(g,x,y,r*.9,'#ef4444',ol,2);g.beginPath();g.ellipse(x,y,r*.9,r*.3,0,0,7);g.strokeStyle='#fef2f2';g.lineWidth=Math.max(2,r*.1);g.stroke()}
 else if(k==='teddy'){disc(g,x-r*.42,y-r*.5,r*.22,'#92400e');disc(g,x+r*.42,y-r*.5,r*.22,'#92400e');disc(g,x,y-r*.15,r*.55,'#b45309',ol,2);disc(g,x,y,r*.22,'#fde68a');disc(g,x-r*.2,y-r*.3,r*.06,'#1c1917');disc(g,x+r*.2,y-r*.3,r*.06,'#1c1917');disc(g,x,y-r*.05,r*.07,'#1c1917')}
 else if(k==='block'){rr(g,x-r*.8,y-r*.8,r*1.6,r*1.6,r*.15);g.fillStyle='#16a34a';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.fillStyle='#f0fdf4';g.font=`800 ${Math.round(r)}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('A',x,y+2)}
 else if(k==='book'){rr(g,x-r*.7,y-r*.5,r*1.4,r*1,r*.1);g.fillStyle='#0d9488';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.fillStyle='#ccfbf1';g.fillRect(x-r*.6,y+r*.3,r*1.2,r*.12)}
 else if(k==='cup'){rr(g,x-r*.45,y-r*.45,r*.8,r*.9,r*.12);g.fillStyle='#f59e0b';g.fill();g.strokeStyle=ol;g.lineWidth=2;g.stroke();g.beginPath();g.arc(x+r*.42,y,r*.22,-1.4,1.4);g.lineWidth=Math.max(3,r*.1);g.strokeStyle='#f59e0b';g.stroke()}
 g.restore()}
/* a child's face; mark = 'nose' or 'ear' draws a small thing stuck there */
function face(g,x,y,s,mark,dk){const r=s/2,skin='#f5c9a6',ol=dk?'#e2e8f0':'#334155';disc(g,x-r*.92,y,r*.18,skin,ol,2);disc(g,x+r*.92,y,r*.18,skin,ol,2);disc(g,x,y,r*.9,skin,ol,2.5);
 g.beginPath();g.arc(x,y-r*.35,r*.92,Math.PI*1.05,Math.PI*1.95);g.lineWidth=r*.18;g.strokeStyle='#422006';g.stroke();
 disc(g,x-r*.32,y-r*.15,r*.08,'#1c1917');disc(g,x+r*.32,y-r*.15,r*.08,'#1c1917');g.beginPath();g.moveTo(x,y-r*.05);g.lineTo(x-r*.1,y+r*.2);g.lineTo(x+r*.05,y+r*.22);g.strokeStyle='#9a3412';g.lineWidth=2.5;g.stroke();
 g.beginPath();g.arc(x,y+r*.38,r*.22,.3,Math.PI-.3);g.stroke();
 if(mark){const mx=mark==='nose'?x-r*.04:x+r*.95,my=mark==='nose'?y+r*.2:y;disc(g,mx,my,Math.max(5,r*.07),'#9333ea','#fff',2);g.beginPath();g.arc(mx,my,Math.max(16,r*.22),0,7);g.setLineDash([5,4]);g.strokeStyle=BAD;g.lineWidth=3;g.stroke();g.setLineDash([])}}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,MOUTH,BINS,TEST,STUCK,STUCKWHY,ROOM,TELL,TELLBOX,ASKS,SLIP,INTRO,ALT,DONE,rr,wrap,pic,face}})();
