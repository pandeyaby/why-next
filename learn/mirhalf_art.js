/* Data and pictures for flagmirhalf (Mirror halves: making both sides match; Maths, Geometry, ages 4-5). A picture has
   mirror symmetry when it folds along a line so the two halves match exactly. Each part has a partner on the other side,
   the same distance from the fold, and the other half is flipped over, not slid across. Some pictures have no mirror
   line, and some have two (a window). Children notice up-and-down mirror symmetry earliest (Bornstein, Ferdinandsen
   and Gross 1981); England's National Curriculum names line symmetry in a vertical line in Year 2. */
const MHKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: pictures to sort; sym = the two halves match when folded down the middle */
const SORT=[{k:'butterfly',name:'butterfly',sym:true},{k:'boot',name:'boot',sym:false},{k:'heart',name:'heart',sym:true},{k:'teapot',name:'teapot',sym:false}];
/* scene 2: paint blobs on the left half; d = distance from the fold (0 near, 1 middle, 2 near the edge), y = height 0-1 */
const BLOBS=[{d:2,y:.3,col:'#2563eb'},{d:0,y:.7,col:'#dc2626'},{d:1,y:.45,col:'#16a34a'}];
const SPOTS=['near the fold','in the middle','near the edge'];
/* scene 3: half pictures to finish; the pieces are the flipped half (right), a slid copy and an upside-down half */
const FLIP=[{k:'butterfly',name:'butterfly'},{k:'heart',name:'heart'},{k:'rocket',name:'rocket'}];
/* scene 4: pegs on the left half of the board: row 0-2, c = holes from the line (0 next to it, 1 far), col */
const PEGS=[{r:0,c:1,col:'red'},{r:1,c:0,col:'blue'},{r:2,c:0,col:'red'}];
const PEGCOL={red:'#dc2626',blue:'#2563eb'};
/* scene 5: which fold lines work: up = down the middle, across = side to side */
const LINES=[{k:'heart',name:'heart',up:true,across:false},{k:'window',name:'window',up:true,across:true},{k:'teapot',name:'teapot',up:false,across:false}];
const ASKS=[{q:'You fold a butterfly picture down the middle. What happens?',a:'The two halves match',o:[['The wings point the same way','slide'],['One wing is left over','gone']]},
 {q:'Paint is near the fold. You press the paper shut. Where is the print?',a:'Near the fold, on the other side',o:[['Near the far edge','edge'],['On top of the first blob','same']]},
 {q:'A wing on the left points to the left. Which way does its mirror partner point?',a:'To the right',o:[['To the left','slide'],['Down','turn']]},
 {q:'Which picture folds down the middle with both halves matching?',a:'A heart',o:[['A boot','boot'],['A teapot with a spout','spout']]},
 {q:'A red peg is next to the line on the left. Where does its partner go?',a:'Next to the line on the right, and red',o:[['Far from the line on the right','far'],['Next to the line, but blue','colour']]},
 {q:'How many fold lines make a window\u2019s halves match?',a:'Two: up and down, and across',o:[['Only one','one'],['Four, corner to corner too','corner']]},
 {q:'Is your face exactly the same on both sides?',a:'Nearly the same, but not exactly',o:[['Yes, exactly the same','exact'],['No, not at all alike','none']]},
 {q:'Tom folds a boot picture. The halves do not match. What does that tell him?',a:'This fold is not a mirror line for the boot',o:[['He folded it the wrong way','fold'],['All pictures match if you fold hard','hard']]}];
const INTRO=['Drag each picture to Match or No match, or use the buttons. It folds down the dashed line so you can check.',
 'Paint is on the left. Tap where the print will land on the right: near the fold, in the middle or near the edge.',
 'Half of a picture is missing. Drag the piece that finishes it, or use the buttons.',
 'Pick a colour, then tap a hole on the right so both sides of the board match.',
 'Tap each dashed line to fold on it. Find every fold line that makes the halves match.'];
const ALT=['Four pictures with a dashed line down the middle: a butterfly, a boot, a heart and a teapot.',
 'A sheet of paper with a fold line down the middle and a blob of paint on the left half.',
 'Half of a picture on the left of a dashed line, and three pieces below it.',
 'A peg board with a line down the middle and coloured pegs on the left half.',
 'A picture with two dashed lines: one down the middle and one across.'];
const DONE=['The butterfly and heart match when folded. The boot and teapot do not.','Each print lands the same distance from the fold as its paint, on the other side.','The missing half is flipped over, not slid across.','Each peg has a partner the same colour, the same number of holes from the line.','A heart has one fold line, a window has two, and a teapot has none.'];
/* challenge replies that name the slip (the lab adds the rest) */
const SLIP={gone:'Nothing is left over when the halves match: each wing lands right on top of the other wing.',same:'The print lands on the other half of the paper, the same distance from the fold, not on top of the first blob.',turn:'A mirror swaps left and right, but up stays up. The partner of a wing pointing left points right.',boot:'A boot\u2019s toe sticks out on one side only, so its halves do not match when folded.',spout:'The spout is on one side and the handle on the other, so the halves of a teapot do not match.',far:'Count the holes from the line. Next to the line on one side means next to the line on the other side.',one:'Fold a window up and down, then fold it across. Both times the halves match, so it has two fold lines.',exact:'Faces are nearly the same on both sides, but a freckle or a parting can be on one side only.',none:'Your two eyes, ears and cheeks are partners across the middle of your face, so the sides are nearly the same.',fold:'Folding a different way will not make the boot match. Its halves are not the same shape.',hard:'Pressing harder does not change the shapes. Only pictures with a mirror line have halves that match.'};
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const ell=(g,x,y,rx,ry,a,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
/* one picture, about s across, centred on (x,y). The symmetric ones are drawn mirror-exact about x. */
function pic(g,k,x,y,s,dk){const u=s/20;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='butterfly'){[-1,1].forEach(d=>{ell(g,x+d*4.6*u,y-2.6*u,4.6*u,3.8*u,d*.5,'#f97316');ell(g,x+d*3.6*u,y+3.4*u,3.2*u,2.6*u,-d*.4,'#fb923c');ell(g,x+d*5.2*u,y-3*u,1.4*u,1.4*u,0,'#fde047');ell(g,x+d*3.4*u,y+3.6*u,.9*u,.9*u,0,'#7c2d12')});
  ell(g,x,y,1.1*u,6.2*u,0,dk?'#e2e8f0':'#1e293b');g.strokeStyle=dk?'#e2e8f0':'#1e293b';g.lineWidth=.5*u;[-1,1].forEach(d=>{g.beginPath();g.moveTo(x,y-5.6*u);g.quadraticCurveTo(x+d*1.2*u,y-8.6*u,x+d*2.6*u,y-9*u);g.stroke()})}
 if(k==='heart'){g.fillStyle='#e11d48';g.beginPath();g.moveTo(x,y+8*u);g.bezierCurveTo(x-9*u,y+1*u,x-9*u,y-7.5*u,x,y-3.5*u);g.bezierCurveTo(x+9*u,y-7.5*u,x+9*u,y+1*u,x,y+8*u);g.fill()}
 if(k==='rocket'){g.fillStyle='#dc2626';[-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*2.6*u,y+2*u);g.lineTo(x+d*6*u,y+8*u);g.lineTo(x+d*2.6*u,y+7*u);g.fill()});
  g.fillStyle=dk?'#e2e8f0':'#cbd5e1';g.beginPath();g.moveTo(x,y-9*u);g.quadraticCurveTo(x+4*u,y-4*u,x+3*u,y+7*u);g.lineTo(x-3*u,y+7*u);g.quadraticCurveTo(x-4*u,y-4*u,x,y-9*u);g.fill();ell(g,x,y-1*u,1.7*u,1.7*u,0,'#38bdf8');ell(g,x,y+8.2*u,1.6*u,1.4*u,0,'#f59e0b')}
 if(k==='boot'){g.fillStyle='#92400e';g.beginPath();g.moveTo(x-5*u,y-8*u);g.lineTo(x+1*u,y-8*u);g.lineTo(x+1*u,y+1*u);g.quadraticCurveTo(x+8*u,y+2*u,x+8.5*u,y+6*u);g.lineTo(x+8.5*u,y+8*u);g.lineTo(x-5*u,y+8*u);g.closePath();g.fill();rect(g,x-5*u,y+6.6*u,13.5*u,1.4*u,'#451a03')}
 if(k==='teapot'){g.strokeStyle='#0f766e';g.lineWidth=1.4*u;g.beginPath();g.arc(x-7*u,y+1*u,3*u,Math.PI*.5,Math.PI*1.5);g.stroke();g.fillStyle='#0d9488';g.beginPath();g.moveTo(x+4.5*u,y+2*u);g.lineTo(x+9*u,y-4*u);g.lineTo(x+9.6*u,y-3.2*u);g.lineTo(x+6*u,y+4.5*u);g.fill();
  ell(g,x-.5*u,y+2*u,6.5*u,5.5*u,0,'#0d9488');rect(g,x-4*u,y-4.4*u,7*u,1.4*u,'#0f766e');ell(g,x-.5*u,y-5.4*u,1.2*u,1*u,0,'#0f766e')}
 if(k==='window'){g.fillStyle=dk?'#1e3a8a':'#bfdbfe';g.fillRect(x-8*u,y-6*u,16*u,12*u);g.strokeStyle='#a16207';g.lineWidth=1.4*u;g.strokeRect(x-8*u,y-6*u,16*u,12*u);g.beginPath();g.moveTo(x,y-6*u);g.lineTo(x,y+6*u);g.moveTo(x-8*u,y);g.lineTo(x+8*u,y);g.stroke()}
 g.restore()}
/* draw picture k folded: axis 'up' (vertical line at x) or 'across' (horizontal at y); t 0 = open, 1 = folded flat.
   The left (or top) half swings over onto the other half, drawn see-through so a mismatch shows. */
function folded(g,k,x,y,s,dk,axis,t){const h=s*.75;g.save();g.beginPath();if(axis==='up')g.rect(x,y-h,h*2,h*2);else g.rect(x-h,y,h*2,h*2);g.clip();pic(g,k,x,y,s,dk);g.restore();
 const c=Math.cos(Math.PI*t);g.save();g.globalAlpha=t>0?.72:1;if(axis==='up'){g.translate(x,0);g.scale(c,1);g.translate(-x,0)}else{g.translate(0,y);g.scale(1,c);g.translate(0,-y)}
 g.beginPath();if(axis==='up')g.rect(x-h*2,y-h,h*2,h*2);else g.rect(x-h,y-h*2,h*2,h*2);g.clip();pic(g,k,x,y,s,dk);g.restore()}
/* half of picture k, right half (side 1) or left half (side -1); flipX mirrors it about x, flipY turns it upside down */
function half(g,k,x,y,s,dk,side,flipX,flipY){const h=s*.75;g.save();g.translate(x,y);g.scale(flipX?-1:1,flipY?-1:1);g.translate(-x,-y);g.beginPath();g.rect(side>0?x:x-h*2,y-h,h*2,h*2);g.clip();pic(g,k,x,y,s,dk);g.restore()}
function dash(g,x1,y1,x2,y2,col,w){g.save();g.strokeStyle=col;g.lineWidth=w||2.5;g.setLineDash([7,6]);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()}
return{SLIP,INK,PALE,OK,BAD,RULE,PICK,FONT,SORT,BLOBS,SPOTS,FLIP,PEGS,PEGCOL,LINES,ASKS,INTRO,ALT,DONE,path,wrap,ell,pic,folded,half,dash}})();
