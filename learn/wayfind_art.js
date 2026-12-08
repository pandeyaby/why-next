/* Data and pictures for flagwayfind (Finding the way: landmarks on a route; Mathematics, Geometry, ages 4-5).
   Sources: Development Matters (DfE 2021), 3- and 4-year-olds, Mathematics: 'Describe a familiar route' and 'Discuss
   routes and locations, using words like "in front of" and "behind"'; Siegel and White (1975): children learn
   landmarks first, then the route that links them; Cornell, Heth and Broda (1989), Developmental Psychology 25(5):
   6-year-olds retraced a route better when told to notice landmarks at the turns; Cornell, Heth and Rowat (1992):
   people often fail to reverse a newly walked route, and young children may pick landmarks that are not permanent. */
const WFKIT=(()=>{
const DARKTX='#0f172a',PALE='#f1f5f9',GOOD='#15803d',BAD='#b91c1c',LINE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the route, as fractions of the map: home, up, right, up to the park */
const ROAD=[[.12,.9],[.12,.52],[.84,.52],[.84,.12]];
/* landmarks along the route: at = how far along (0 to 1), side = which side of the road it stands */
const MARKS=[{k:'door',t:'Red door',at:.17,dx:.11,dy:0},{k:'tree',t:'Big tree',at:.26,dx:0,dy:-.15,turn:1},
 {k:'postbox',t:'Postbox',at:.49,dx:0,dy:-.15},{k:'bench',t:'Bench',at:.74,dx:.0,dy:.1,turn:1}];
/* step 4: good landmarks stay put */
const THINGS=[{k:'tree',t:'Big tree',stay:1},{k:'cat',t:'Cat on a wall',stay:0,why:'A cat can walk away. Next time it may not be there.'},
 {k:'postbox',t:'Postbox',stay:1},{k:'car',t:'Parked car',stay:0,why:'A car can drive away, so it may be gone next time.'},
 {k:'door',t:'Red door',stay:1},{k:'puddle',t:'Puddle',stay:0,why:'A puddle dries up when the sun comes out.'}];
/* step 5: two turns; at each one, the way to go starts at the landmark we noticed */
const FORKS=[{left:'tree',right:'bin',go:'left',say:'We turned at the big tree.'},{left:'lamp',right:'bench',go:'right',say:'Then we turned at the bench.'}];
/* step 6: where is the ball? a = how the ball sits, near = which thing */
const BALLS=[{id:0,near:'tree',how:'behind'},{id:1,near:'postbox',how:'in front of'},{id:2,near:'bench',how:'next to'},{id:3,near:'tree',how:'next to'}];
const ASKS=[{want:0,q:'Find the ball behind the big tree.'},{want:1,q:'Find the ball in front of the postbox.'},{want:2,q:'Find the ball next to the bench.'}];
const QS=[{q:'On the way to the park we pass the red door, then the big tree. On the way home, which comes first?',a:'The big tree',o:[['The red door','same'],['The park','same']]},
 {q:'Which is the best thing to remember the way by?',a:'The postbox',o:[['A cat on a wall','moves'],['A parked car','moves']]},
 {q:'We turned at the big tree. Now we are at the turn. Which way?',a:'The way with the big tree',o:[['The way with the bin','turn'],['Any way','turn']]},
 {q:'The ball is behind the tree. Where is it?',a:'At the back of the tree, a bit hidden',o:[['In front, where you see it all','word'],['On top of the tree','word']]},
 {q:'Which landmark helps most?',a:'The one where we turn',o:[['One on a long straight bit','turn'],['One far away in the sky','turn']]},
 {q:'Is a puddle a good landmark?',a:'No: it dries up',o:[['Yes: it is easy to see','moves'],['Yes: it is wet','moves']]}];
const STORY=['Help Pip walk to the park. Drag Pip along the road, or use the button. Look at what Pip passes.',
 'Say the way in order. Tap the landmarks in the order Pip passed them.',
 'Now Pip walks home. The way back passes the same landmarks, but in the other order. Tap them in order for the way home.',
 'A good landmark stays in the same place. Sort each thing: does it stay, or can it move?',
 'At a turn you must choose a way. Look for the landmark you noticed there.',
 'Words tell us where. Behind means at the back. In front of means at the front. Next to means at the side.'];
const SEE=['A map seen from above. The road goes from Pip\u2019s house up, then right, then up to the park. Along it: a red door, a big tree at the first turn, a postbox, and a bench at the second turn.',
 'Four landmark cards: red door, big tree, postbox, bench. Tap them in the order Pip passed them.',
 'The same four cards. Tap them in the order Pip passes them on the way home.',
 'Six things to sort into two boxes, stays put or can move: a big tree, a cat on a wall, a postbox, a parked car, a red door and a puddle.',
 'Pip stands where the road splits into two ways. Each way starts with a landmark.',
 'A park with a big tree, a postbox and a bench. Four balls are near them. Find the ball the words tell you.'];
const WIN=['Pip is at the park! Pip passed the red door, the big tree, the postbox and then the bench.',
 'Red door, big tree, postbox, bench: that is the way, in order.',
 'Bench, postbox, big tree, red door: the way home is the same way, back to front.',
 'Things that stay put make good landmarks. Things that move may be gone next time.',
 'Pip found the way: the landmarks at the turns showed which way to go.',
 'You found every ball from the words.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';String(t).split(' ').forEach(word=>{const next=cur?cur+' '+word:word;if(cur&&g.measureText(next).width>w){out.push(cur);cur=word}else cur=next});if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const blk=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||2);g.fill()};
/* a picture of thing k, centred on x,y, about s across */
function art(g,k,x,y,s,dk){const q=s/10;g.save();g.lineWidth=Math.max(1.5,q*.45);g.strokeStyle=dk?PALE:DARKTX;
 if(k==='home'){blk(g,x-3.6*q,y-.6*q,7.2*q,4.6*q,'#2563eb');g.fillStyle='#1e3a8a';g.beginPath();g.moveTo(x-4.6*q,y-.6*q);g.lineTo(x,y-4.4*q);g.lineTo(x+4.6*q,y-.6*q);g.closePath();g.fill();blk(g,x-.9*q,y+1.2*q,1.8*q,2.8*q,'#fde047')}
 if(k==='park'){blk(g,x-4.5*q,y+2.2*q,9*q,1.6*q,'#16a34a',q*.6);g.strokeStyle='#b91c1c';g.lineWidth=q*.7;g.beginPath();g.moveTo(x-3*q,y+2.4*q);g.lineTo(x-1.5*q,y-3*q);g.lineTo(x,y+2.4*q);g.moveTo(x-1.5*q,y-3*q);g.lineTo(x+3*q,y-3*q);g.lineTo(x+3.6*q,y+2.4*q);g.stroke();g.strokeStyle=dk?PALE:DARKTX;g.lineWidth=q*.35;g.beginPath();g.moveTo(x+1.6*q,y-3*q);g.lineTo(x+1.6*q,y);g.stroke();blk(g,x+.8*q,y,1.8*q,.6*q,'#f59e0b')}
 if(k==='door'){blk(g,x-2.4*q,y-4*q,4.8*q,8*q,'#b91c1c',q*.5);dot(g,x+1.3*q,y,.55*q,'#fde047');blk(g,x-1.4*q,y-3*q,2.8*q,2*q,'#7f1d1d',q*.3)}
 if(k==='tree'){blk(g,x-.8*q,y,1.6*q,4.2*q,'#78350f');dot(g,x,y-1.6*q,3.4*q,'#15803d');dot(g,x-1.8*q,y-.2*q,2*q,'#16a34a');dot(g,x+1.8*q,y-.2*q,2*q,'#16a34a')}
 if(k==='postbox'){blk(g,x-1.8*q,y-2.6*q,3.6*q,6.8*q,'#dc2626',q*.8);g.fillStyle='#dc2626';g.beginPath();g.arc(x,y-2.6*q,1.8*q,Math.PI,0);g.fill();blk(g,x-1.2*q,y-1.8*q,2.4*q,.5*q,DARKTX)}
 if(k==='bench'){blk(g,x-4*q,y-1.4*q,8*q,1.1*q,'#a16207',q*.3);blk(g,x-4*q,y+.2*q,8*q,1.1*q,'#a16207',q*.3);blk(g,x-3.4*q,y+1.3*q,.8*q,2.4*q,'#713f12');blk(g,x+2.6*q,y+1.3*q,.8*q,2.4*q,'#713f12')}
 if(k==='cat'){blk(g,x-4*q,y+1.6*q,8*q,2.4*q,'#a8a29e');g.fillStyle='#57534e';[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*2*q,y-1.4*q);g.lineTo(x+d*1.7*q,y-3.6*q);g.lineTo(x+d*.6*q,y-2.2*q);g.closePath();g.fill()});dot(g,x,y-.3*q,2.1*q,'#57534e');dot(g,x-.8*q,y-.6*q,.4*q,'#fde047');dot(g,x+.8*q,y-.6*q,.4*q,'#fde047')}
 if(k==='car'){blk(g,x-4.2*q,y-.4*q,8.4*q,2.8*q,'#7c3aed',q*.7);blk(g,x-2.4*q,y-2.4*q,4.8*q,2.2*q,'#7c3aed',q*.7);dot(g,x-2.5*q,y+2.5*q,1.1*q,DARKTX);dot(g,x+2.5*q,y+2.5*q,1.1*q,DARKTX)}
 if(k==='puddle'){g.fillStyle='#38bdf8';g.beginPath();g.ellipse(x,y+1.4*q,4.2*q,1.8*q,0,0,7);g.fill();g.fillStyle='#0284c7';g.beginPath();g.ellipse(x+1*q,y+1*q,1.6*q,.6*q,0,0,7);g.fill()}
 if(k==='bin'){blk(g,x-2*q,y-2*q,4*q,6*q,'#475569',q*.4);blk(g,x-2.5*q,y-2.8*q,5*q,1*q,'#334155',q*.4)}
 if(k==='lamp'){blk(g,x-.4*q,y-3*q,.8*q,7*q,'#475569');blk(g,x-1.6*q,y-4.4*q,3.2*q,1.6*q,'#facc15',q*.6)}
 if(k==='ball'){dot(g,x,y,3*q,'#f97316');g.strokeStyle='#ffffff';g.beginPath();g.arc(x,y,3*q,-.7,.7);g.stroke()}
 if(k==='pip'){dot(g,x,y-2.8*q,1.7*q,'#f59e0b');blk(g,x-1.7*q,y-1*q,3.4*q,3.6*q,'#0891b2',q*.8);blk(g,x-1.4*q,y+2.6*q,1.1*q,2*q,DARKTX);blk(g,x+.3*q,y+2.6*q,1.1*q,2*q,DARKTX);dot(g,x-.6*q,y-3*q,.3*q,DARKTX);dot(g,x+.6*q,y-3*q,.3*q,DARKTX)}
 g.restore()}
return{ROAD,MARKS,THINGS,FORKS,BALLS,ASKS,QS,STORY,SEE,WIN,DARKTX,PALE,GOOD,BAD,LINE,PICK,FONT,rr,lines,dot,art}})();
