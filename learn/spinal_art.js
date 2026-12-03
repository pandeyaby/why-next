/* Data and drawing helpers for flagspinal (The Nervous System; Science, The Human Body, ages 9-11; NGSS 4-LS1-2:
   animals receive information through their senses, process it in the brain and respond). Model taught: the central
   nervous system (CNS) is the brain and the spinal cord; nerves link it to every part of the body. Sensory nerves carry
   signals in from receptors, motor nerves carry signals out to muscles (effectors). Signals from the body below the head
   travel up the spinal cord; the optic nerve runs from each eye straight into the brain. A reflex is an automatic, fast
   response that you do not decide: in the hand-off-a-hot-pan withdrawal reflex the spinal cord sends the signal straight
   back out to the arm muscles, and the pain is felt a moment later when the signal reaches the brain. Blinking and the
   pupil reflex are run by the brainstem, still without a decision. Ruler drop: distance fallen d = 1/2 g t^2 with
   g = 9.81 m/s^2, so t = sqrt(2d/g): 10 cm = 0.14 s, 20 cm = 0.20 s, 30 cm = 0.25 s. The fastest nerve fibres carry
   signals at up to about 120 m/s (Kandel et al., Principles of Neural Science). */
const SPKIT=(()=>{
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',NERVE='#f59e0b',F='px system-ui,sans-serif';
const G=981; /* cm per second squared */
const fallTime=d=>Math.sqrt(2*d/G),fallDist=t=>.5*G*t*t;
/* parts of the body map: k, label, central?, what tapping it says */
const PARTS=[{k:'brain',t:'Brain',cns:1,say:'The brain: it takes in signals, makes sense of them and decides what to do. Part of the central nervous system.'},
 {k:'cord',t:'Spinal cord',cns:1,say:'The spinal cord: a thick bundle of nerve cells running down inside your backbone. Part of the central nervous system.'},
 {k:'bone',t:'Backbone',cns:0,say:'The backbone is a stack of bones called vertebrae. It is not nerve tissue: it is the armour that protects the spinal cord inside it.'},
 {k:'arm',t:'Nerve in the arm',cns:0,say:'A nerve in the arm. It carries signals between the hand and the spinal cord, but it is not part of the central nervous system.'},
 {k:'leg',t:'Nerve in the leg',cns:0,say:'A nerve in the leg. It links the foot to the spinal cord. Nerves outside the brain and spinal cord are not central.'},
 {k:'eye',t:'Eye',cns:0,say:'The eye is a sense organ. Its receptors detect light and send signals along the optic nerve to the brain.'}];
/* step 2: where each message starts and the words for it */
const SRC=[{k:'foot',t:'Stub a toe',done:'Toe to brain: along the leg nerve, into the bottom of the spinal cord, then all the way up it to the brain.'},
 {k:'hand',t:'Touch a cold can',done:'Hand to brain: along the arm nerve, into the spinal cord at the neck, then up into the brain.'},
 {k:'eye',t:'See a ball',done:'Eye to brain: along the optic nerve, straight into the brain. It does not need the spinal cord.'}];
/* step 4: reflex or a choice you make */
const CARDS=[{t:'Knee kicks when tapped',r:1},{t:'Catching a ball',r:0},{t:'Blinking when a fly zooms at your eye',r:1},{t:'Putting your hand up to answer',r:0},
 {t:'Pulling your foot off a pin',r:1},{t:'Choosing an apple',r:0},{t:'Pupils shrinking in bright light',r:1},{t:'Kicking a ball at the goal',r:0}];
const CARDWHY={1:'You do not decide to do it. It happens by itself, very fast. That makes it a reflex.',0:'You think about it and decide first. That is a choice, not a reflex.'};
const QS=[{q:'Which two parts make up the central nervous system?',a:'The brain and the spinal cord',o:[['The brain and the backbone','bone'],['The heart and the brain','heart']]},
 {q:'You touch a hot pan. What happens first?',a:'Your hand pulls away',o:[['You feel the pain','feelfirst'],['Your brain decides to move','brainall']]},
 {q:'How does a signal from your toe reach your brain?',a:'Along nerves and up the spinal cord',o:[['In your blood','blood'],['Along the backbone bones','bone']]},
 {q:'Mo catches the ruler at 24 cm. Ella catches it at 11 cm. Who reacted faster?',a:'Ella: the ruler fell less far',o:[['Mo: 24 is a bigger number','bigger'],['Both the same','same']]},
 {q:'Why is a reflex faster than catching a ball?',a:'The signal takes a short cut and nobody has to decide',o:[['Reflex nerves are made of metal','slow'],['The brain thinks faster in a reflex','brainall']]},
 {q:'Which of these is a reflex?',a:'Blinking when something flies at your eye',o:[['Choosing what to eat','choice'],['Answering a question','choice']]},
 {q:'Which nerves carry signals from the spinal cord out to a muscle?',a:'Motor nerves',o:[['Sensory nerves','sensory'],['The optic nerve','sensory']]}];
const TXT=['Your nervous system has a control centre. Tap each part of the body map. Which parts make up the central nervous system?',
 'Signals from your senses must reach the brain. Send a message from your toe, your hand and your eye. Watch the route each one takes.',
 'Ouch, a hot pan! Touch it with the reflex working, then imagine waiting for the brain to decide. How long does the hand stay on the pan?',
 'A reflex happens by itself. A choice needs your brain to decide. Drag each card into a box, or tap a card and then a box.',
 'Test your reaction time. Press Get ready. When the ruler starts to fall, tap Catch as fast as you can. The ruler shows how far it fell.'];
const DESC=['A body map. The brain is in the head, the spinal cord runs down the back inside the backbone, and nerves branch out to the arms, legs and eyes. Tap a part.',
 'The body map with three places a message can start: a toe, a hand and an eye. Tap one to send a signal.',
 'A hand on a hot pan, with nerves from the hand to the spinal cord and up to the brain. Touch the pan to send the signals.',
 'Two boxes: reflex and choice. Eight cards to sort.',
 'A ruler hangs between a finger and thumb. A scale from 0 to 30 centimetres. Press Get ready, then catch it when it falls.'];
const DONE=['Brain + spinal cord = the central nervous system (CNS).','Body signals ride up the spinal cord; eye signals go straight in.',
 'Reflex first, feeling second: the spinal cord acts before you feel it.','Reflexes are automatic. Choices go through the brain.',
 'Shorter fall = faster reaction. A choice takes about a fifth of a second.'];
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
function pill(g,text,x,y,col,bg,size){g.font=`800 ${size||14}${F}`;const w=g.measureText(text).width+16,h=(size||14)+12,CW=g.canvas.width/(g.getTransform().a||1),bx=Math.max(4,Math.min(x-w/2,CW-w-4));
 g.fillStyle=bg;rr(g,bx,y-h/2,w,h,h/2);g.fill();g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,bx+8,y+1);return{x:bx,y:y-h/2,w,h}}
/* key points of a front-facing body of height h, top of head at (cx, top) */
function geo(cx,top,h){const u=h/20;return{u,head:{x:cx,y:top+2.2*u,r:2*u},brain:{x:cx,y:top+1.9*u},eye:{x:cx+.75*u,y:top+2.7*u},
 cordTop:{x:cx,y:top+3.6*u},neck:{x:cx,y:top+5.2*u},cordBot:{x:cx,y:top+11.2*u},shoulder:{x:cx+2.5*u,y:top+5.2*u},elbow:{x:cx+3.6*u,y:top+8.3*u},
 hand:{x:cx+4.3*u,y:top+11.4*u},hip:{x:cx+1.2*u,y:top+11.2*u},knee:{x:cx+1.45*u,y:top+15.3*u},foot:{x:cx+1.7*u,y:top+19.4*u}}}
/* skin, backbone, cord and nerves; hl = key of a part to highlight; dk = dark theme */
function body(g,P,hl,dk,found){const u=P.u,skin=dk?'#334155':'#e2e8f0',edge=dk?'#94a3b8':'#64748b';g.lineCap='round';g.lineJoin='round';
 g.strokeStyle=skin;g.lineWidth=2.2*u;[[P.shoulder,P.elbow,P.hand],[{x:2*P.head.x-P.shoulder.x,y:P.shoulder.y},{x:2*P.head.x-P.elbow.x,y:P.elbow.y},{x:2*P.head.x-P.hand.x,y:P.hand.y}],
  [P.hip,P.knee,P.foot],[{x:2*P.head.x-P.hip.x,y:P.hip.y},{x:2*P.head.x-P.knee.x,y:P.knee.y},{x:2*P.head.x-P.foot.x,y:P.foot.y}]].forEach(L=>{g.beginPath();g.moveTo(L[0].x,L[0].y);L.slice(1).forEach(p=>g.lineTo(p.x,p.y));g.stroke()});
 g.fillStyle=skin;rr(g,P.head.x-2.6*u,P.shoulder.y-.9*u,5.2*u,P.cordBot.y-P.shoulder.y+1.6*u,1.4*u);g.fill();g.fillRect(P.head.x-.8*u,P.head.y+1.6*u,1.6*u,1.6*u);
 g.beginPath();g.arc(P.head.x,P.head.y,P.head.r,0,7);g.fill();
 /* backbone: a column of vertebrae */
 for(let y=P.cordTop.y+.6*u;y<P.cordBot.y+.4*u;y+=.85*u){g.fillStyle=hl==='bone'?'#93c5fd':(dk?'#cbd5e1':'#f8fafc');rr(g,P.head.x-.75*u,y,1.5*u,.62*u,.25*u);g.fill();g.strokeStyle=edge;g.lineWidth=1;g.stroke()}
 /* brain */
 g.fillStyle=hl==='brain'||found.brain?'#f472b6':'#f9a8d4';g.beginPath();g.ellipse(P.brain.x,P.brain.y,1.45*u,1.05*u,0,0,7);g.fill();g.strokeStyle='#9d174d';g.lineWidth=1.2;g.stroke();
 /* nerves */
 const nerve=(pts,on)=>{g.strokeStyle=on?'#ea580c':NERVE;g.lineWidth=on?3.2:2;g.beginPath();g.moveTo(pts[0].x,pts[0].y);pts.slice(1).forEach(p=>g.lineTo(p.x,p.y));g.stroke()};
 nerve([P.neck,P.shoulder,P.elbow,P.hand],hl==='arm');nerve([{x:P.head.x,y:P.neck.y},{x:2*P.head.x-P.shoulder.x,y:P.shoulder.y},{x:2*P.head.x-P.elbow.x,y:P.elbow.y},{x:2*P.head.x-P.hand.x,y:P.hand.y}],0);
 nerve([P.cordBot,P.hip,P.knee,P.foot],hl==='leg');nerve([P.cordBot,{x:2*P.head.x-P.hip.x,y:P.hip.y},{x:2*P.head.x-P.knee.x,y:P.knee.y},{x:2*P.head.x-P.foot.x,y:P.foot.y}],0);
 nerve([P.eye,{x:P.brain.x+.6*u,y:P.brain.y+.4*u}],hl==='eye');
 /* spinal cord, drawn over the backbone */
 g.strokeStyle=hl==='cord'||found.cord?'#ea580c':'#fbbf24';g.lineWidth=hl==='cord'||found.cord?.55*u:.4*u;g.beginPath();g.moveTo(P.cordTop.x,P.brain.y+.8*u);g.lineTo(P.cordBot.x,P.cordBot.y);g.stroke();
 /* eyes */
 g.fillStyle=hl==='eye'?'#2563eb':'#0f172a';[P.eye.x,2*P.head.x-P.eye.x].forEach(x=>{g.beginPath();g.arc(x,P.eye.y,.32*u,0,7);g.fill()})}
/* a point along a polyline at fraction f (0..1) */
function along(pts,f){const seg=[];let L=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);seg.push(d);L+=d}
 let s=Math.max(0,Math.min(1,f))*L;for(let i=0;i<seg.length;i++){if(s<=seg[i]||i===seg.length-1){const k=seg[i]?Math.min(1,s/seg[i]):0;return{x:pts[i].x+(pts[i+1].x-pts[i].x)*k,y:pts[i].y+(pts[i+1].y-pts[i].y)*k}}s-=seg[i]}return pts[pts.length-1]}
const SLIP={heart:'The heart pumps blood. The central nervous system is the brain and the spinal cord.',
 brainall:'In a reflex nobody decides. The spinal cord sends the signal straight back to the muscle.',
 blood:'Blood carries oxygen and food. Signals travel along nerves, as tiny electrical messages.',
 same:'Compare the distances. The ruler falls further the longer you take to react.',
 slow:'All nerves are living cells. A reflex is fast because its route is short and there is no decision.',
 choice:'You decide to do that, so it goes through your brain. A reflex happens by itself.',
 sensory:'Sensory nerves carry signals in from the senses. Motor nerves carry signals out to the muscles.'};
/* the ruler-drop stage: a ruler whose 0 cm end starts level with finger and thumb, and a table of catches */
function ruler(g,A,S,y0){const dk=A.col.dark,top=y0+6,span=A.H-top-70,px=span/42,rw=Math.min(64,A.W*.13),rx=A.W*.3-rw/2,catchY=top+8*px,off=(S.d||0)*px;
 g.fillStyle='#fde68a';rr(g,rx,catchY+off-32*px,rw,35*px,4);g.fill();g.strokeStyle='#a16207';g.lineWidth=1.5;g.stroke();
 g.font=`700 ${A.narrow?10:12}${F}`;g.fillStyle='#422006';g.textAlign='left';g.textBaseline='middle';
 for(let cm=0;cm<=30;cm++){const y=catchY+off-cm*px,L=cm%5?rw*.18:rw*.38;g.strokeStyle='#422006';g.lineWidth=1;g.beginPath();g.moveTo(rx,y);g.lineTo(rx+L,y);g.stroke();if(cm%5===0)g.fillText(String(cm),rx+L+3,y)}
 g.fillStyle=dk?'#e7c3a3':'#f3d2b3';g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=1;[rx-36,rx+rw+4].forEach(x=>{rr(g,x,catchY-8,32,16,8);g.fill();g.stroke()});
 const sz=A.narrow?12:14;pill(g,S.armed?'Ready\u2026':S.falling?'Falling!':S.caught?`${S.d.toFixed(1)} cm`:'Hold',rx+rw/2,A.H-50,'#0f172a',S.falling?'#fecaca':S.caught?'#bbf7d0':'#e2e8f0',sz);
 const tx=A.W*.56,tw=A.W-tx-10;g.fillStyle=dk?'#1e293b':'#ffffff';rr(g,tx,top,tw,Math.min(A.H-top-60,40+6*26),10);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.2;g.stroke();
 g.font=`800 ${sz}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='middle';g.fillText('Catch   Fell   Time',tx+10,top+18);
 S.catches.slice(-6).forEach((d,i)=>{g.font=`700 ${sz}${F}`;g.fillText(`${i+1}     ${d.toFixed(1)} cm   ${fallTime(d).toFixed(2)} s`,tx+10,top+44+i*24)});
 const f=`600 ${A.narrow?11:13}${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';wrap(g,'10 cm = 0.14 s, 20 cm = 0.20 s, 30 cm = 0.25 s',tw-14,f).forEach((t,i)=>{g.font=f;g.fillText(t,tx+8,A.H-62+i*15)})}
function spark(g,p,col){g.save();g.shadowColor=col;g.shadowBlur=12;g.fillStyle=col;g.beginPath();g.arc(p.x,p.y,6,0,7);g.fill();g.restore()}
return{SLIP,ruler,PARTS,SRC,CARDS,CARDWHY,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,G,fallTime,fallDist,rr,wrap,pill,geo,body,along,spark}})();
