/* Data and pictures for flagsaythink (Speech bubbles and thought bubbles; English, ages 4-5). A speech bubble is a
   smooth balloon with a pointed tail: the words are said out loud and the tail points to the speaker. A thought bubble
   is a cloud joined to the character by little circles: only that character knows it. Read bubbles from the top down
   and left to right. Thought bubbles: Wellman, Hollander and Schult (1996), Child Development 67; CCSS RL.1.6, RL.K.7. */
const SAYKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const WHO={mia:'Mia',ben:'Ben',gran:'Gran',dog:'the dog',cat:'the cat'};
/* scene 1: one speech bubble sits over cast[over], but its tail points to cast[to] */
const TAILS=[{cast:['mia','dog','cat'],text:'Woof! Throw the ball!',over:2,to:1},
 {cast:['gran','ben','dog'],text:'Hello, Ben! Come in.',over:1,to:0},
 {cast:['cat','mia','ben'],text:'Can I have a go on the swing?',over:0,to:2}];
/* scene 2: give each bubble a tail; [words, who says them] */
const AIMS=[['Woof! Woof!','dog'],['Miaow! Feed me!','cat'],['I like my red boots!','mia']];
const AIMCAST=['cat','mia','dog'];
/* scene 3: [words, 0 speech bubble / 1 thought bubble]; the shape decides, not the words */
const KINDS=[['Hello!',0],['I wish I had a cake.',1],['Look at me!',0],['Is that a ghost?',1],['Come and play!',0],['I hope Gran comes.',1]];
const BINS=['Said out loud','Thinking'];
/* scene 4: a chat that zigzags down the page; data order is reading order */
const CHAT=[['ben','Look, a big box!'],['mia','What is in it?'],['ben','Let us open it!'],['mia','A kitten!']];
const ASKORDER=[2,0,3,1];
/* scene 5: says one thing, thinks another; feel = index in FEELS */
const STORIES=[{who:'mia',other:'gran',say:'Thank you, Gran!',think:'Oh no, socks again.',feel:1},
 {who:'ben',other:'dog',say:'I am not scared!',think:'Help! That dog is so big!',feel:2}];
const FEELS=['Happy','Not happy','Scared'];
const ASKS=[{q:'The tail of a speech bubble points to…',a:'The one who is talking',o:[['The one who is listening','listen'],['The one under the bubble','near']]},
 {q:'A cloud with little circles under it is a…',a:'Thought bubble',o:[['Speech bubble','shape'],['Rain cloud','shape']]},
 {q:'Mia has a thought bubble. Can her dog hear it?',a:'No, only Mia knows it',o:[['Yes, it is loud','hear'],['Yes, if the dog is near','hear']]},
 {q:'Which bubble do you read first?',a:'The one at the top',o:[['The one at the bottom','order'],['The biggest one','order']]},
 {q:'Ben says, "I am not scared!" He thinks, "Help!" How does Ben feel?',a:'Scared',o:[['Not scared','say'],['Happy','say']]},
 {q:'A bubble sits over the cat, but its tail points to the dog. Who is talking?',a:'The dog',o:[['The cat','near'],['Nobody','listen']]},
 {q:'Which words can the others hear?',a:'The words in a speech bubble',o:[['The words in a thought bubble','hear'],['Both kinds','hear']]}];
const INTRO=['A speech bubble holds the words someone says. Follow its tail to find who is talking. Tap them.',
 'These bubbles have no tails yet. Drag from a bubble to the one who says it, or use the buttons.',
 'A smooth bubble with a point is said out loud. A cloud with little circles is a thought. Sort them by shape.',
 'Read the bubbles in order: start at the top, then go down, left to right. Tap them in order.',
 'People can think one thing and say another. Read both bubbles. How do they really feel?'];
const ALT=['Three characters and one speech bubble. Its tail points to one of them.',
 'Three speech bubbles with no tails at the top. A cat, Mia and a dog at the bottom.',
 'Six bubbles: three smooth speech bubbles and three cloud thought bubbles, and two boxes: said out loud and thinking.',
 'Ben and Mia talking. Four speech bubbles go down the page from the top, left, right, left, right.',
 'A character with a speech bubble and a thought bubble, and three faces: happy, not happy and scared.'];
const DONE=['The tail points to who is talking, even when the bubble sits over someone else.',
 'Every tail now points to its speaker: the dog says woof, the cat says miaow, and Mia likes her boots.',
 'Smooth with a point: said out loud. Cloud with little circles: a thought. The shape tells you.',
 'Top to bottom, left to right: Ben, Mia, Ben, Mia.',
 'The thought bubble shows how they really feel. Mia is not happy and Ben is scared.'];
const rr=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const egg=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const box=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||0);g.fill()};
const tri=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
/* a face: eyes, and a mouth for the mood (0 happy, 1 not happy, 2 scared) */
function face(g,x,y,u,mood){dot(g,x-1*u,y-.3*u,.32*u,INK);dot(g,x+1*u,y-.3*u,.32*u,INK);g.strokeStyle=INK;g.lineWidth=.3*u;g.beginPath();
 if(mood===2){g.ellipse(x,y+1*u,.6*u,.75*u,0,0,7)}else if(mood===1){g.arc(x,y+1.6*u,.9*u,Math.PI*1.15,Math.PI*1.85)}else g.arc(x,y+.5*u,1*u,.2,Math.PI-.2);g.stroke()}
/* each character stands with feet at y; s is its height; returns the point above its head */
const SKIN='#f2c9a0',SKIN2='#a16207';
const PEOPLE={mia:{top:'#db2777',hair:'#7c2d12',legs:'#dc2626'},ben:{top:'#2563eb',hair:'#1c1917',legs:'#334155'},gran:{top:'#7c3aed',hair:'#d6d3d1',legs:'#475569'}};
function person(g,k,x,y,s,mood){const P=PEOPLE[k],u=s/10,hx=x,hy=y-7.6*u;
 box(g,x-1.6*u,y-3*u,1.3*u,3*u,P.legs,.4*u);box(g,x+.3*u,y-3*u,1.3*u,3*u,P.legs,.4*u);box(g,x-2.4*u,y-6.4*u,4.8*u,3.8*u,P.top,1.2*u);
 dot(g,hx,hy-.6*u,2.1*u,P.hair);dot(g,hx,hy,1.9*u,k==='ben'?SKIN2:SKIN);
 if(k==='mia'){dot(g,hx-2.2*u,hy,.8*u,P.hair);dot(g,hx+2.2*u,hy,.8*u,P.hair)}
 if(k==='gran'){g.strokeStyle=INK;g.lineWidth=.2*u;g.beginPath();g.arc(hx-.9*u,hy-.3*u,.6*u,0,7);g.moveTo(hx+1.5*u,hy-.3*u);g.arc(hx+.9*u,hy-.3*u,.6*u,0,7);g.stroke()}
 face(g,hx,hy,u*.9,mood||0);return{x:hx,y:hy-2.8*u}}
function dog(g,x,y,s,mood){const u=s/10;egg(g,x,y-2.6*u,3.4*u,1.9*u,'#a16207');box(g,x-2.8*u,y-1.6*u,1*u,1.6*u,'#854d0e');box(g,x+1.8*u,y-1.6*u,1*u,1.6*u,'#854d0e');
 dot(g,x+3*u,y-4.8*u,1.8*u,'#a16207');egg(g,x+1.9*u,y-4.6*u,.6*u,1.3*u,'#713f12');egg(g,x+4.1*u,y-4.6*u,.6*u,1.3*u,'#713f12');face(g,x+3*u,y-4.9*u,u*.75,mood||0);
 g.strokeStyle='#854d0e';g.lineWidth=.6*u;g.beginPath();g.moveTo(x-3.2*u,y-3*u);g.lineTo(x-4.4*u,y-4.6*u);g.stroke();return{x:x+3*u,y:y-7*u}}
function cat(g,x,y,s){const u=s/10;egg(g,x,y-2.4*u,2.6*u,2.2*u,'#64748b');dot(g,x,y-5.6*u,1.8*u,'#64748b');
 tri(g,'#64748b',[[x-1.7*u,y-6.4*u],[x-1.2*u,y-8.2*u],[x-.3*u,y-7.1*u]]);tri(g,'#64748b',[[x+1.7*u,y-6.4*u],[x+1.2*u,y-8.2*u],[x+.3*u,y-7.1*u]]);
 dot(g,x-.7*u,y-5.8*u,.28*u,'#fde047');dot(g,x+.7*u,y-5.8*u,.28*u,'#fde047');g.strokeStyle=PALE;g.lineWidth=.15*u;g.beginPath();
 [-1,1].forEach(d=>{g.moveTo(x+d*.5*u,y-5.1*u);g.lineTo(x+d*2.3*u,y-5.4*u);g.moveTo(x+d*.5*u,y-5*u);g.lineTo(x+d*2.3*u,y-4.7*u)});g.stroke();return{x,y:y-8.4*u}}
/* draw any character; returns where a tail should point (just above the head) */
function who(g,k,x,y,s,mood){g.save();g.lineCap='round';g.lineJoin='round';const r=k==='dog'?dog(g,x,y,s,mood):k==='cat'?cat(g,x,y,s):person(g,k,x,y,s,mood);g.restore();return r}
/* speech bubble: rounded box with a pointed tail whose tip is at (tx,ty) */
function speech(g,x,y,w,h,tx,ty,edge){g.save();g.lineJoin='round';const bx=Math.max(x+w*.18,Math.min(x+w*.82,tx)),by=ty>y+h?y+h:y,half=Math.min(14,w*.1);
 g.fillStyle='#ffffff';g.strokeStyle=edge||INK;g.lineWidth=2.2;rr(g,x,y,w,h,h*.4);g.fill();g.stroke();
 if(tx!=null){g.beginPath();g.moveTo(bx-half,by);g.lineTo(tx,ty);g.lineTo(bx+half,by);g.fill();g.stroke();g.fillRect(bx-half+1.6,by-1.6,2*half-3.2,3.2)}g.restore()}
/* thought bubble: a cloud, then three little circles that shrink towards (tx,ty) */
function thought(g,x,y,w,h,tx,ty,edge){g.save();const cx=x+w/2,cy=y+h/2,n=9,puffs=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;puffs.push([cx+Math.cos(a)*w*.38,cy+Math.sin(a)*h*.34,Math.min(w,h)*.26])}
 g.fillStyle=edge||INK;puffs.forEach(([a,b,r])=>{g.beginPath();g.arc(a,b,r+2.2,0,7);g.fill()});g.beginPath();g.ellipse(cx,cy,w*.38+2,h*.34+2,0,0,7);g.fill();
 g.fillStyle='#ffffff';puffs.forEach(([a,b,r])=>{g.beginPath();g.arc(a,b,r,0,7);g.fill()});g.beginPath();g.ellipse(cx,cy,w*.4,h*.36,0,0,7);g.fill();
 if(tx!=null){const sx=Math.max(x+w*.2,Math.min(x+w*.8,tx)),sy=ty>cy?y+h:y,d=Math.hypot(tx-sx,ty-sy)||1,L=Math.min(d,130)/d;[.25,.55,.85].forEach((t,i)=>{const r=[6,4.5,3][i],px=sx+(tx-sx)*t*L,py=sy+(ty-sy)*t*L;g.beginPath();g.arc(px,py,r+2,0,7);g.fillStyle=edge||INK;g.fill();g.beginPath();g.arc(px,py,r,0,7);g.fillStyle='#ffffff';g.fill()})}g.restore()}
/* words inside a bubble, always dark ink on the white bubble */
function words(g,t,x,y,w,h,size){const f=`700 ${size}${FONT}`,rows=lines(g,t,w*.78,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';
 rows.forEach((s,i)=>g.fillText(s,x+w/2,y+h/2+(i-(rows.length-1)/2)*(size+3)))}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,WHO,TAILS,AIMS,AIMCAST,KINDS,BINS,CHAT,ASKORDER,STORIES,FEELS,ASKS,INTRO,ALT,DONE,rr,lines,who,speech,thought,words,face}})();
