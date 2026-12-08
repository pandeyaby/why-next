/* Data and letter drawing for flagtall (Tall, small and tail letters; English, Handwriting & Transcription, ages 4-7).
   Lower-case letters come in three sizes on the writing lines: small letters sit on the base line and reach the dashed
   middle line; tall letters (b, d, f, h, k, l; t is a little shorter) reach the top line; tail letters (g, j, p, q, y)
   hang a tail below the base line. England's National Curriculum Year 2: 'form lower-case letters of the correct size
   relative to one another'. Letters are drawn as print strokes in units of the small-letter height (1 = middle line,
   2 = top line, -1 = tail line), so a stick can grow and n becomes h. */
const TLKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const TALL='bdfhklt',TAIL='gjpqy',kind=ch=>TALL.includes(ch)?'tall':TAIL.includes(ch)?'tail':'small';
/* scene 1: grow a stick; from = the letter now, to = the letter it becomes, dir = up (top line) or down (tail line) */
const GROW=[{from:'n',to:'h',dir:'up'},{from:'a',to:'d',dir:'up'},{from:'a',to:'q',dir:'down'},{from:'v',to:'y',dir:'down'}];
/* scene 2: tall, small or tail? */
const SORT=['d','e','g','k','o','y'];
/* scene 3: sit each letter on the base line; off = how far above the line it floats (units) */
const SIT=[{w:'dog',off:[1,.5,1.5]},{w:'jam',off:[1.5,.5,1]}];
/* scene 4: Sam's words; bad = the letter at the wrong size, fault = what Sam did */
const FIX=[{w:'hen',bad:0,fault:'short'},{w:'dog',bad:2,fault:'lift'},{w:'lip',bad:0,fault:'short'},{w:'cup',bad:2,fault:'lift'}];
const ASKS=[{q:'Which letter is tall?',a:'h',o:[['n','n'],['g','tailtall']]},
 {q:'Which letter has a tail below the line?',a:'p',o:[['b','b'],['o','o']]},
 {q:'d starts like c. Is d tall or small?',a:'Tall: its stick goes up to the top line',o:[['Small, like c','curly'],['A tail letter','dtail']]},
 {q:'Where does the round body of g go?',a:'On the base line, with the tail below',o:[['Up high, so the tail sits on the line','float'],['Below the line, tail and all','sink']]},
 {q:'Sam wrote h with a short stick. What does it look like?',a:'n',o:[['h, it is fine','fine'],['m','m']]},
 {q:'How tall is a small letter, like a or o?',a:'Up to the dashed middle line',o:[['Up to the top line','toptall'],['Below the base line','sink']]},
 {q:'Which word has two tall letters?',a:'bed',o:[['pen','pen'],['can','can']]},
 {q:'v grows a tail below the line. Which letter is it now?',a:'y',o:[['w','w'],['x','x']]}];
const SLIP={n:'n is a small letter: its stick stops at the dashed middle line. h is the tall one.',tailtall:'g has a tail that hangs below the line. Tall letters go up, like h.',b:'b goes up to the top line: it is tall, not a tail letter.',o:'o is a small letter: it sits on the line and has no tail.',dtail:'d goes up, not down: it is a tall letter with its stick at the top line.',sink:'Every letter sits on the base line. Only a tail goes below it.',fine:'A short stick turns h into n. h needs its tall stick up to the top line.',m:'m has two humps. h with a short stick has one hump, so it looks like n.',toptall:'Only tall letters reach the top line. Small letters stop at the dashed middle line.',pen:'pen has p, a tail letter, and e and n, which are small. No tall letters.',can:'c, a and n are all small letters.',w:'w is a small letter with no tail. v with a tail is y.',x:'x is a small letter made of two crossing lines. v with a tail is y.'};
const INTRO=['Writing has lines. Tap each line to find out its name.',
 'Each letter has a stick. Drag the dot on the stick up or down to make a new letter, or use the buttons.',
 'Look at each letter on the lines. Is it tall, small, or does it have a tail? Tap the right box.',
 'These letters are floating! Drag each one down so it sits on the base line, or use the buttons.',
 'Sam wrote four words. In each word one letter is the wrong size. Tap it.'];
const ALT=['Writing lines: a top line, a dashed middle line, a base line, and a tail line below.','A letter on the writing lines with a dot at the end of its stick.','A letter on the writing lines, and three boxes: tall, small and tail.','A word with its letters floating above the base line.','Sam\u2019s four words on writing lines.'];
const DONE=['Small letters reach the middle line, tall letters the top line, and tails hang below the base line.','The size of the stick changes the letter: n and h, a and d, a and q, v and y.','d and k are tall, e and o are small, and g and y have tails.','Every letter sits on the base line. Only the tails of g and j go below it.','Sam\u2019s fixes: tall h and l, and g and p sitting on the line with their tails below.'];
const LINES=[{v:2,name:'the top line',say:'Tall letters like h, b and l reach up to the top line.'},{v:1,name:'the dashed middle line',say:'Small letters like a, o and n stop at the dashed middle line.'},{v:0,name:'the base line',say:'Every letter sits on the base line.'},{v:-1,name:'the tail line',say:'Tails of g, j, p, q and y hang down to here.'}];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* print strokes in units (x right, y up from the base line): s = stick, o = oval, a = arc, l = line, d = dot, h = hump, j = stick with a hook */
const B=['o',.47,.5,.42,.5];
const SHAPE={o:[['o',.45,.5,.42,.5]],c:[['a',.45,.5,.42,.5,.75,5.53]],a:[B,['s',.89,1,0]],d:[B,['s',.89,2,0]],q:[B,['s',.89,1,-1]],g:[B,['j',.89,1,-1]],
 b:[['s',.05,2,0],['o',.5,.5,.42,.5]],p:[['s',.05,1,-1],['o',.5,.5,.42,.5]],e:[['l',.05,.5,.87,.5],['a',.46,.5,.42,.5,0,5.6]],
 n:[['s',.05,1,0],['h',.05,.85]],h:[['s',.05,2,0],['h',.05,.85]],m:[['s',.05,1,0],['h',.05,.62],['h',.62,1.19]],r:[['s',.05,1,0],['a',.42,.5,.37,.45,3.14,.75]],
 u:[['s',.05,1,.45],['a',.45,.45,.4,.45,3.14,6.28],['s',.85,1,0]],i:[['s',.18,1,0],['d',.18,1.5]],j:[['j',.38,1,-1],['d',.38,1.5]],l:[['s',.18,2,0]],
 t:[['s',.25,1.7,0],['l',0,1,.55,1]],k:[['s',.05,2,0],['l',.78,1,.05,.42],['l',.3,.6,.82,0]],f:[['s',.32,1.6,0],['a',.6,1.6,.28,.36,3.14,.35],['l',0,1,.66,1]],
 v:[['l',0,1,.42,0],['l',.42,0,.84,1]],y:[['l',0,1,.46,0],['l',.88,1,.24,-1]],w:[['l',0,1,.3,0],['l',.3,0,.6,.8],['l',.6,.8,.9,0],['l',.9,0,1.2,1]],
 x:[['l',0,1,.8,0],['l',.8,1,0,0]],z:[['l',0,1,.8,1],['l',.8,1,0,0],['l',0,0,.8,0]],s:[['S']]};
const WID={m:1.24,w:1.2,i:.36,l:.36,j:.5,t:.6,f:.7,r:.74,v:.84,x:.8,z:.8,s:.78,k:.85,y:.88,e:.9,c:.9,o:.9,n:.9,h:.9,u:.9,b:.95,p:.95,a:.95,d:.95,q:.95,g:.95};
const wid=ch=>WID[ch]||.9,wordW=w=>[...w].reduce((s,ch)=>s+wid(ch),0)+.32*(w.length-1);
/* draw ch with its left edge at x and its base line at y; u = px per unit; dy lifts it (units); M overrides one stroke end */
function glyph(g,ch,x,y,u,col,dy,M){const P=(a,b)=>[x+a*u,y-(b+(dy||0))*u];g.save();g.strokeStyle=g.fillStyle=col;g.lineWidth=Math.max(3,u*.17);g.lineCap='round';g.lineJoin='round';
 let parts=SHAPE[ch]||SHAPE.o;if(M)parts=M;
 for(const p of parts){const k=p[0];g.beginPath();
  if(k==='s'){g.moveTo(...P(p[1],p[2]));g.lineTo(...P(p[1],p[3]))}
  else if(k==='l'){g.moveTo(...P(p[1],p[2]));g.lineTo(...P(p[3],p[4]))}
  else if(k==='o'){const[c0,c1]=P(p[1],p[2]);g.ellipse(c0,c1,p[3]*u,p[4]*u,0,0,7)}
  else if(k==='a'){const[c0,c1]=P(p[1],p[2]);g.ellipse(c0,c1,p[3]*u,p[4]*u,0,-p[5],-p[6],p[6]>p[5])}
  else if(k==='h'){const r=(p[2]-p[1])/2,[c0,c1]=P(p[1]+r,.55);g.ellipse(c0,c1,r*u,.45*u,0,Math.PI,0);g.lineTo(...P(p[2],0))}
  else if(k==='j'){g.moveTo(...P(p[1],p[2]));g.lineTo(...P(p[1],p[3]+.28));const[c0,c1]=P(p[1]-.28,p[3]+.28);g.ellipse(c0,c1,.28*u,.28*u,0,0,Math.PI*.95)}
  else if(k==='d'){const[c0,c1]=P(p[1],p[2]);g.arc(c0,c1,u*.12,0,7);g.fill();continue}
  else if(k==='S'){g.moveTo(...P(.72,.85));g.bezierCurveTo(...P(.55,1.05),...P(.05,1),...P(.1,.72));g.bezierCurveTo(...P(.16,.46),...P(.72,.56),...P(.74,.28));g.bezierCurveTo(...P(.76,-.02),...P(.2,-.06),...P(.04,.16))}
  g.stroke()}
 g.restore();return wid(ch)*u}
/* a growing letter: the stick end (or the right arm of v) is at value t, in units */
function morph(G,t){if(G.from==='n')return[['s',.05,Math.max(1,t),Math.min(0,t)],['h',.05,.85]];
 if(G.from==='v'){const k=Math.max(0,Math.min(1,-t));return[['l',0,1,.44,0],['l',.88,1,.44-.2*k,-k]]}
 return[B,['s',.89,Math.max(1,t),Math.min(0,t)]]}
/* writing lines from x0 to x1 with the base line at y */
function lines(g,x0,x1,y,u,dk,hi){const L=[[2,dk?'#64748b':'#94a3b8',[]],[1,dk?'#64748b':'#94a3b8',[8,7]],[0,dk?'#e2e8f0':'#334155',[]],[-1,dk?'#475569':'#cbd5e1',[3,6]]];
 L.forEach(([v,c,dash])=>{g.save();g.setLineDash(dash);g.strokeStyle=hi===v?PICK:c;g.lineWidth=hi===v?4:v===0?2.6:1.6;g.beginPath();g.moveTo(x0,y-v*u);g.lineTo(x1,y-v*u);g.stroke();g.restore()})}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,GROW,SORT,SIT,FIX,ASKS,SLIP,INTRO,ALT,DONE,LINES,kind,path,wrap,glyph,morph,lines,wid,wordW}})();
