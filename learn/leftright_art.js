/* Data and pictures for flagleftright (Left and right; Maths, Geometry, ages 4-6). Left and right belong to a person,
   not to the page: hold both hands out, palms down, thumbs out, and the left hand makes an L you can read. Someone with
   their back to you has their left on your left; someone facing you has their left on your right; a car coming towards
   you that turns right moves to your left. Children name their own left and right by about 6 and another person's
   later (Benton 1959; Rigal 1994, Perceptual and Motor Skills 79). NC Year 1-2 position and direction. */
const LRKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 2: toys to place beside the teddy; side -1 = the learner's left, +1 = the learner's right */
const SHELF=[{k:'ball',name:'ball',side:-1},{k:'car',name:'car',side:1},{k:'duck',name:'duck',side:-1}];
/* scenes 3 and 4: Pip's body parts to tap; side 'L' or 'R' is Pip's own left or right */
const BACK_ASK=[['hand','L'],['foot','R'],['ear','L']],FACE_ASK=[['hand','L'],['hand','R'],['foot','L']];
/* scene 5: the car comes from 'up' (driving up the page, away from you) or 'down' (driving down, towards you) */
const DRIVE=[{from:'up',turn:'right'},{from:'down',turn:'right'},{from:'up',turn:'left'},{from:'down',turn:'left'}];
const ASKS=[{q:'Hold both hands out, palms down, thumbs out. Which hand makes an L you can read?',a:'My left hand',o:[['My right hand','L'],['The hand I write with','write']]},
 {q:'Sam stands facing you and waves his right hand. Which side of you is it on?',a:'My left side',o:[['My right side','page'],['Right in front of my nose','swap']]},
 {q:'You stand behind Mia in a line. Mia lifts her left hand. Which side is it on for you?',a:'My left side',o:[['My right side','flip'],['You cannot tell','swap']]},
 {q:'A car drives towards you and turns right. Which way does it go, as you look at it?',a:'Over to my left',o:[['Over to my right','driver'],['Straight on','swap']]},
 {q:'You put a cup on the right of your plate. Which hand is nearer the cup?',a:'My right hand',o:[['My left hand','swap'],['The L hand','L']]},
 {q:'Your friend says "Turn left". Which hand points the way to go?',a:'The hand that makes the L',o:[['The hand I write with','write'],['The hand nearer the window','fixed']]},
 {q:'Which is true?',a:'Left and right go with the person, so they can swap sides on the page',o:[['Left is always the left side of the page','page'],['Left is always the hand you write with','write']]}];
const INTRO=['Hold both hands out, palms down, thumbs out. Tap the hand that makes an L you can read. Then drag the star and the ring.',
 'Drag each toy to the side of the teddy that you are asked for, or use the buttons. Use your L hand to check.',
 'Pip has his back to you, like when you stand behind him in a line. Tap the part of Pip you are asked for.',
 'Now Pip faces you. He holds a balloon in his left hand. Tap the part you are asked for. Try Turn Pip round to check.',
 'Pretend you are the driver. Tap the road the car turns into, or use the buttons.'];
const ALT=['Two hands seen from above, palms down, thumbs out, a gold star and a blue ring.',
 'A shelf with a teddy in the middle and a ball, a car and a duck waiting below.',
 'Pip, a boy seen from behind, with his arms out to the sides.',
 'Pip facing you, with his arms out to the sides and a red balloon on a string.',
 'A crossroads seen from above, with a red car on one of the roads.'];
const DONE=['Your left hand makes the L. The star is on your left hand, the ring on your right.','The ball and the duck sit on your left of the teddy, the car on your right.','With his back to you, Pip\u2019s left is on your left, just like yours.','Facing you, Pip\u2019s left hand is on your right side. Left goes with Pip, not the page.','Coming towards you, the car\u2019s right is your left. Think like the driver.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const box=(g,x,y,w,h,r,c)=>{g.fillStyle=c;path(g,x,y,w,h,r);g.fill()};
/* one hand seen from above, palm down, in the L pose: first finger up, thumb out to the side, centred on (cx,cy).
   side 'L' = the viewer's left hand (thumb points right, so it reads as L); 'R' = right hand (thumb points left).
   mark = draw the L (or back-to-front L) over the finger and thumb in colour col */
function hand(g,side,cx,cy,u,skin,mark,col){const d=side==='L'?1:-1,x=cx-d*1.9*u,y=cy+1.1*u,fx=x+(d>0?.9:-2.6)*u;g.save();
 box(g,x-2.6*u,y-1.6*u,5.2*u,5.6*u,1.8*u,skin);
 [0,1,2].forEach(i=>box(g,x-d*(2.6-i*1.17)*u-(d>0?0:1.17*u),y-2.5*u,1.17*u,2.2*u,.58*u,skin));
 box(g,fx,y-6.4*u,1.7*u,6*u,.85*u,skin);
 box(g,x+(d>0?1.6:-6.4)*u,y+.5*u,4.8*u,1.7*u,.85*u,skin);
 g.strokeStyle='rgba(15,23,42,.4)';g.lineWidth=Math.max(1,u*.18);[0,1,2].forEach(i=>{const kx=x-d*(2.6-i*1.17)*u-(d>0?0:1.17*u);g.beginPath();g.moveTo(kx+.15*u,y-.6*u);g.lineTo(kx+1.02*u,y-.6*u);g.stroke()});
 g.beginPath();g.moveTo(fx+.85*u,y-5.6*u);g.lineTo(fx+.85*u,y-5*u);g.stroke();
 if(mark){g.strokeStyle=col;g.lineWidth=u*.55;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(fx+.85*u,y-5.8*u);g.lineTo(fx+.85*u,y+1.35*u);g.lineTo(x+(d>0?5.8:-5.8)*u,y+1.35*u);g.stroke()}
 g.restore()}
/* toys, about s across */
function toy(g,k,x,y,s){const u=s/10;g.save();
 if(k==='ball'){dot(g,x,y,4*u,'#dc2626');g.strokeStyle='#fde68a';g.lineWidth=u*.8;g.beginPath();g.arc(x,y,4*u,-.6,.6);g.stroke();g.beginPath();g.arc(x,y,4*u,2.5,3.7);g.stroke()}
 if(k==='car'){box(g,x-4.6*u,y-1*u,9.2*u,3.2*u,u,'#2563eb');box(g,x-2.6*u,y-3.2*u,5.2*u,2.6*u,u,'#2563eb');box(g,x-2*u,y-2.7*u,1.8*u,1.6*u,.4*u,'#bfdbfe');box(g,x+.3*u,y-2.7*u,1.8*u,1.6*u,.4*u,'#bfdbfe');dot(g,x-2.6*u,y+2.4*u,1.2*u,INK);dot(g,x+2.6*u,y+2.4*u,1.2*u,INK)}
 if(k==='duck'){dot(g,x-.6*u,y+1.2*u,3.4*u,'#facc15');dot(g,x+2*u,y-2.2*u,2*u,'#facc15');g.fillStyle='#f97316';g.beginPath();g.moveTo(x+3.6*u,y-2.4*u);g.lineTo(x+5.4*u,y-1.8*u);g.lineTo(x+3.6*u,y-1.2*u);g.fill();dot(g,x+2.4*u,y-2.8*u,.45*u,INK)}
 if(k==='teddy'){[-1,1].forEach(d=>dot(g,x+d*2.6*u,y-4.4*u,1.4*u,'#92400e'));dot(g,x,y-2.6*u,2.8*u,'#b45309');dot(g,x,y+2*u,3.4*u,'#b45309');dot(g,x,y-1.8*u,1.1*u,'#fde68a');dot(g,x-1*u,y-3.2*u,.4*u,INK);dot(g,x+1*u,y-3.2*u,.4*u,INK);dot(g,x,y-2*u,.4*u,INK)}
 if(k==='star'){g.fillStyle='#eab308';g.beginPath();for(let i=0;i<10;i++){const r=i%2?1.8*u:4.2*u,a=-Math.PI/2+i*Math.PI/5;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill();g.strokeStyle='#a16207';g.lineWidth=u*.4;g.stroke()}
 if(k==='ring'){g.strokeStyle='#2563eb';g.lineWidth=1.3*u;g.beginPath();g.arc(x,y+.6*u,2.8*u,0,7);g.stroke();dot(g,x,y-2.6*u,1.2*u,'#38bdf8')}
 g.restore()}
/* Pip seen from the back (front=false) or the front; returns where each body part is on screen.
   Pip's own left is on the screen's left when we see his back, and on the screen's right when he faces us. */
function pip(g,x,y,s,front,dk){const u=s/10,side=p=>(front?(p==='L'?1:-1):(p==='L'?-1:1)),skin='#d6a77a',shirt='#0d9488',hair='#3f2a1d',parts={};
 g.save();g.lineCap='round';
 g.strokeStyle='#1e3a8a';g.lineWidth=1.6*u;[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*1.1*u,y+3.4*u);g.lineTo(x+d*1.6*u,y+7.6*u);g.stroke()});
 g.strokeStyle=shirt;g.lineWidth=1.4*u;[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*1.6*u,y-.8*u);g.lineTo(x+d*5*u,y+.2*u);g.stroke()});
 box(g,x-2.2*u,y-1.6*u,4.4*u,5.4*u,1.2*u,shirt);
 ['L','R'].forEach(p=>{const d=side(p),h={x:x+d*5.5*u,y:y+.3*u},f={x:x+d*1.9*u,y:y+8.1*u},e={x:x+d*2.2*u,y:y-4.4*u};
  dot(g,h.x,h.y,.95*u,skin);box(g,f.x-(d>0?.4:1.6)*u,f.y-.5*u,2*u,1.1*u,.5*u,dk?'#cbd5e1':'#334155');dot(g,e.x,e.y,.7*u,skin);
  parts['hand'+p]=h;parts['foot'+p]=f;parts['ear'+p]=e});
 dot(g,x,y-4.4*u,2.3*u,front?skin:hair);
 if(front){g.fillStyle=hair;g.beginPath();g.arc(x,y-4.9*u,2.35*u,Math.PI*1.05,Math.PI*1.95);g.fill();dot(g,x-.8*u,y-4.4*u,.3*u,INK);dot(g,x+.8*u,y-4.4*u,.3*u,INK);g.strokeStyle=INK;g.lineWidth=.3*u;g.beginPath();g.arc(x,y-3.9*u,.9*u,.3,2.8);g.stroke()}
 g.restore();return parts}
/* the crossroads seen from above, and a car pointing at angle a (radians; -PI/2 = up the page) */
function roads(g,W,cy,top,bot,dk){g.fillStyle=dk?'#475569':'#64748b';const w=Math.min(64,W*.16);g.fillRect(W/2-w/2,top,w,bot-top);g.fillRect(10,cy-w/2,W-20,w);
 g.strokeStyle='#f8fafc';g.lineWidth=2;g.setLineDash([8,8]);g.beginPath();g.moveTo(W/2,top);g.lineTo(W/2,bot);g.moveTo(10,cy);g.lineTo(W-10,cy);g.stroke();g.setLineDash([]);return w}
function car(g,x,y,a,s){const u=s/10;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);box(g,-2.4*u,-4.2*u,4.8*u,8.4*u,1.2*u,'#dc2626');box(g,-1.8*u,-2.6*u,3.6*u,1.8*u,.4*u,'#bfdbfe');box(g,-1.8*u,1.6*u,3.6*u,1.3*u,.4*u,'#fecaca');dot(g,-1.5*u,-4*u,.5*u,'#fde047');dot(g,1.5*u,-4*u,.5*u,'#fde047');g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,SHELF,BACK_ASK,FACE_ASK,DRIVE,ASKS,INTRO,ALT,DONE,path,wrap,hand,toy,pip,roads,car}})();
