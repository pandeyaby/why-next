/* Data and pictures for flagmovebrk (Moving breaks: get up, move, then get back to work; Learning to Learn, ages 8-9).
   Evidence: Mahar et al. 2006 (Med Sci Sports Exerc 38(12)): third and fourth graders were on task in about 71 of 100
   observations before a 10-minute 'Energizers' activity and about 79 of 100 after it; the least on-task children rose
   about 20 points. Watson et al. 2017 (IJBNPA 14:114): classroom activity breaks improved on-task behaviour (SMD 0.60)
   with no clear effect on cognitive tests, so a moving break helps you settle back to work, not 'get cleverer'. */
const MBKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',GOOD='#15803d',WARN='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: six children at desks; drift = attention has drifted */
const KIDS=[['Mia wriggles and taps her pencil','fidget',true],['Leo writes the next answer','write',false],['Sam reads the same line again','reread',true],
 ['Ava stares out of the window','window',true],['Noor points to each word as she reads','point',false],['Kai yawns and slumps','yawn',true]];
/* scene 2: breaks to sort; 0 = moving break, 1 = still break */
const BREAKS=[['Ten star jumps','jump',0],['Videos on a tablet','tablet',1],['Stretch up, then touch toes','stretch',0],
 ['Lie on the sofa','sofa',1],['Walk to get a drink of water','walk',0],['A game on a phone','phone',1]];
const BINS=['Moving break','Still break'];
/* scene 3: Mahar et al. 2006, on-task observations out of 100 */
const STUDY={before:71,after:79,low:20};
/* scene 4: what to do; first option is right, others carry a slip tag */
const CASES=[{q:'You have read the same line three times. What now?',a:'Stretch and jump for 2 minutes, then go back',o:[['Keep reading it again and again','push'],['Watch videos for 30 minutes','screen']]},
 {q:'You just did 2 minutes of star jumps. What next?',a:'Go straight back to the same work',o:[['Start a game on the tablet','screen'],['Have another long break','long']]},
 {q:'Your friend says breaks waste learning time. Are they right?',a:'No, children were on task more after a short moving break',o:[['Yes, never stop working','waste'],['Yes, moving makes you too wild','wild']]}];
/* scene 5: the plan; number = order, string = trap tag */
const PLAN=[['Notice: I keep reading the same line',1],['Pick up the tablet','screen'],['Stand up and move for 2 minutes',2],['Keep reading it again and again','push'],['Go straight back to the next line',3],['Stop work for the day','quit']];
const QUIZ=[{q:'Which one is a sign your attention has drifted?',a:'Reading the same line again',o:[['Writing the next answer','sign'],['Pointing to each word as you read','sign']]},
 {q:'Which one is a moving break?',a:'A walk to get a drink of water',o:[['A game on a phone','screen'],['Lying on the sofa','still']]},
 {q:'After a 10-minute moving break, were children on task more or less?',a:'More: about 79 in 100 looks, up from 71',o:[['Less: moving made them too wild','wild'],['The same: breaks do nothing','waste']]},
 {q:'How long should a moving break be?',a:'Short, like a couple of minutes',o:[['As long as you like','long'],['The rest of the day','quit']]},
 {q:'What do you do right after your moving break?',a:'Go straight back to the same work',o:[['Start something new and fun','long'],['Pick up the tablet','screen']]},
 {q:'Does a moving break make you cleverer?',a:'No, it helps you settle back to work',o:[['Yes, it makes you a genius','clever'],['Yes, so skip the work','waste']]},
 {q:'You keep reading one line again and again. What helps?',a:'A short moving break, then back to it',o:[['Read it ten more times','push'],['Give up for today','quit']]}];
const INTRO=['Some of these children have been sitting still for a long time. Tap every child whose attention has drifted.',
 'A moving break gets your body moving. A still break keeps you sitting. Drag each break into its box, or use the buttons.',
 'A study watched 8- to 10-year-olds before and after a 10-minute moving break. Drag the orange bar to show your guess, then check.',
 'What would you do? Pick the best answer for each one.',
 'Make the plan. Put three steps in order, and leave out the traps.'];
const ALT=['Six children at desks. Mia wriggles and taps her pencil, Leo writes, Sam reads the same line again, Ava stares out of the window, Noor points to each word, Kai yawns.',
 'Six break cards and two boxes: moving break and still break.',
 'Two bars. Before the break, about 71 of 100 looks found children on task. Drag the after bar to make a guess.',
 'A question card with answer buttons.',
 'Three empty plan slots and six cards to choose from.'];
const DONE=['You found all four. Wriggling, reading the same line, staring and yawning are signs your attention has drifted.',
 'Star jumps, stretches and a walk move your body. Screens and the sofa keep you sitting still.',
 'The children were on task more after moving, not less: about 79 in 100 looks, up from 71.',
 'Short and moving, then straight back to the same work.',
 'Notice, move for 2 minutes, then go straight back to the next line.'];
/* ---------- drawing helpers ---------- */
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,t,w,font){g.font=font;const out=[];let line='';t.split(' ').forEach(word=>{const s=line?line+' '+word:word;if(g.measureText(s).width>w&&line){out.push(line);line=word}else line=s});if(line)out.push(line);return out}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const seg=(g,pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
/* a child figure: pose decides arms and legs; s = height */
function kid(g,x,y,s,pose,dk,shirt){const u=s/12,line=dk?'#e2e8f0':'#334155';
 const head=pose==='yawn'?[x+.6*u,y-6.4*u]:pose==='window'?[x-.6*u,y-7*u]:[x,y-7*u];
 seg(g,[[x,y-4.6*u],[x,y+.6*u]],shirt||'#2563eb',2.4*u);disc(g,head[0],head[1],1.9*u,'#d6a77a');
 if(pose==='jump'){seg(g,[[x,y-4*u],[x-3.6*u,y-7*u]],line,.8*u);seg(g,[[x,y-4*u],[x+3.6*u,y-7*u]],line,.8*u);seg(g,[[x,y+.6*u],[x-2.8*u,y+4.6*u]],line,.9*u);seg(g,[[x,y+.6*u],[x+2.8*u,y+4.6*u]],line,.9*u)}
 else if(pose==='stretch'){seg(g,[[x,y-4*u],[x-1*u,y-9.6*u]],line,.8*u);seg(g,[[x,y-4*u],[x+1*u,y-9.6*u]],line,.8*u);seg(g,[[x,y+.6*u],[x-1.2*u,y+4.6*u]],line,.9*u);seg(g,[[x,y+.6*u],[x+1.2*u,y+4.6*u]],line,.9*u)}
 else if(pose==='walk'){seg(g,[[x,y-4*u],[x+2.6*u,y-1.6*u]],line,.8*u);seg(g,[[x,y-4*u],[x-2*u,y-1*u]],line,.8*u);seg(g,[[x,y+.6*u],[x+2.2*u,y+4.6*u]],line,.9*u);seg(g,[[x,y+.6*u],[x-1.8*u,y+4.6*u]],line,.9*u);
  g.fillStyle='#38bdf8';g.fillRect(x+2.2*u,y-2.8*u,1.4*u,1.8*u)}
 else if(pose==='sofa'){g.fillStyle='#a16207';rr(g,x-5*u,y-1*u,10*u,3.4*u,u);g.fill();seg(g,[[x-3*u,y-1.6*u],[x+3.4*u,y-1.6*u]],shirt||'#2563eb',2.2*u);disc(g,x-4*u,y-2.4*u,1.7*u,'#d6a77a');return}
 else{/* sitting at a desk */g.fillStyle=dk?'#64748b':'#cbd5e1';g.fillRect(x-5*u,y-1.6*u,10*u,1*u);seg(g,[[x,y+.6*u],[x+2.4*u,y+.8*u],[x+2.4*u,y+4.2*u]],line,.9*u);
  const hand=pose==='point'?[x+2.6*u,y-2*u]:pose==='write'?[x+2.4*u,y-1.8*u]:pose==='fidget'?[x+3*u,y-2.4*u]:[x+1.8*u,y-1.8*u];seg(g,[[x,y-4*u],hand],line,.8*u);
  g.fillStyle='#fef3c7';g.fillRect(x+.6*u,y-2.4*u,4*u,.8*u)}
 /* activity marks */
 if(pose==='fidget'){seg(g,[[x+3*u,y-2.4*u],[x+4.4*u,y-4.4*u]],'#ca8a04',.5*u);[[-3.6,-5],[-4.2,-3.4],[4.6,-6]].forEach(([a,b])=>seg(g,[[x+a*u,y+b*u],[x+(a+.9)*u,y+(b-.6)*u]],WARN,.35*u))}
 if(pose==='reread'){g.strokeStyle=WARN;g.lineWidth=.4*u;g.beginPath();g.arc(x+2.6*u,y-4.6*u,1.4*u,.3,5.6);g.stroke();seg(g,[[x+3.8*u,y-5.6*u],[x+4.1*u,y-4.5*u],[x+3*u,y-4.7*u]],WARN,.4*u)}
 if(pose==='window'){g.strokeStyle=line;g.lineWidth=.35*u;g.strokeRect(x-6*u,y-10*u,3.4*u,3.4*u);seg(g,[[x-4.3*u,y-10*u],[x-4.3*u,y-6.6*u]],line,.3*u);disc(g,x-5*u,y-9*u,.5*u,'#facc15')}
 if(pose==='yawn'){disc(g,head[0]+.2*u,head[1]+.6*u,.6*u,'#7f1d1d');g.fillStyle=dk?PALE:INK;g.font=`800 ${2*u}${FACE}`;g.textAlign='left';g.fillText('z',head[0]+2.2*u,head[1]-1.6*u);g.fillText('z',head[0]+3.2*u,head[1]-3*u)}
 if(pose==='write'){seg(g,[[x+2.4*u,y-1.8*u],[x+3.6*u,y-3.4*u]],'#ca8a04',.5*u)}
 if(pose==='point'){disc(g,x+2.6*u,y-2*u,.45*u,line)}}
/* things for the still breaks */
function thing(g,k,x,y,s,dk){const u=s/12;
 if(k==='tablet'||k==='phone'){const w=k==='tablet'?7:4,h=k==='tablet'?9:7.6;g.fillStyle='#1e293b';rr(g,x-w/2*u,y-h/2*u,w*u,h*u,u);g.fill();g.fillStyle='#38bdf8';g.fillRect(x-(w/2-.6)*u,y-(h/2-.8)*u,(w-1.2)*u,(h-2)*u);
  g.fillStyle='#f8fafc';g.beginPath();g.moveTo(x-.8*u,y-1.6*u);g.lineTo(x+1.4*u,y-.4*u);g.lineTo(x-.8*u,y+.8*u);g.fill();return}
 kid(g,x,y+1*u,s,k,dk,'#7c3aed')}
return{INK,PALE,GOOD,WARN,EDGE,SEL,FACE,KIDS,BREAKS,BINS,STUDY,CASES,PLAN,QUIZ,INTRO,ALT,DONE,rr,wrap,kid,thing}})();
