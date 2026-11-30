/* Data and drawings for flagshapejob (Modelling with sketches: how the shape of a design does its job; Science,
   engineering design, ages 5-8). Sources: NGSS K-2-ETS1-2 'Develop a simple sketch, drawing, or physical model to
   illustrate how the shape of an object helps it function as needed to solve a given problem'; NGSS K-2-ETS1-1 (define
   a simple problem); NC England (2013) KS1 Design and Technology ('generate, develop, model and communicate their ideas
   through talking, drawing, templates, mock-ups'). The roof, wheel and cup results are simple, true physics: water runs
   down a slope and pools on a flat or dipped surface; a round wheel keeps its axle at one height so it rolls, while a
   square or triangle lifts and drops the cart at every corner; water stays in a container only if it has sides and no
   holes. Slips it targets: bigger is better; colour matters; a good sketch is a pretty one; any shape will do. */
const SHJ=(()=>{
const ROOFS=[{k:'flat',t:'Flat roof'},{k:'point',t:'Pointed roof'},{k:'dip',t:'Roof with a dip'}];
const WHEELS=[{k:'sq',t:'Big square wheels',s:1.3,c:'#be123c'},{k:'tri',t:'Triangle wheels',s:1.05,c:'#7c3aed'},{k:'round',t:'Small round wheels',s:.8,c:'#0f766e'}];
const TOOLS=[{k:'card',t:'Flat card'},{k:'sieve',t:'Big sieve'},{k:'cup',t:'Cup'}];
const TAGS=[{k:'side',t:'Tall sides keep the water in'},{k:'base',t:'No holes in the bottom'},{k:'handle',t:'A handle to hold it'}];
const PICS=[{k:'pretty',t:'Bright picture'},{k:'label',t:'Sketch with labels'},{k:'flat',t:'Flat roof sketch'}];
const TXT=['The problem: rain must not get into the little house. Try each roof. Watch where the rain goes.',
 'The problem: the cart must roll to the flag. Pick some wheels, then push the cart.',
 'The problem: the plant needs water from the tap. Pick something to carry the water.',
 'A sketch is a quick drawing of your design. Labels say how each part helps. Put each label on the cup.',
 'Your friend wants to build a house that stays dry. Which sketch shows them how?'];
const DESC=['A little house with no roof. Rain clouds above. Three roofs to try: flat, pointed and a roof with a dip.',
 'A toy cart on the left and a flag on the right. Three sets of wheels to try: big square, triangle and small round.',
 'A tap on the left and a dry plant on the right. Three things to carry water: a flat card, a big sieve and a cup.',
 'A line sketch of a cup with a handle. Three labels to put on the sides, the bottom and the handle.',
 'Three sketches of a house: a bright picture with no labels, a sketch with labels, and a flat roof sketch.'];
const DONE=['The pointed roof slopes, so the rain runs off. Flat roofs and dips hold water.',
 'Round wheels roll. Square and triangle wheels bump at every corner, even big ones.',
 'The cup has sides and no holes, so the water stays in. The plant has a drink.',
 'Your sketch shows the shape and says how each part does its job.',
 'Yes. The labels show how the pointed roof keeps the rain out.'];
const QS=[{q:'Which wheels make a cart roll best?',a:'Round wheels',o:[['Big square wheels','big'],['Bright red triangle wheels','colour']]},
 {q:'Which roof lets the rain run off?',a:'A pointed roof that slopes',o:[['A flat roof','flat'],['A roof with a dip','dip']]},
 {q:'You need to carry water. Which shape?',a:'A cup with sides and no holes',o:[['A big sieve','holes'],['A flat plate','noside']]},
 {q:'What makes a design sketch helpful?',a:'Labels that say how each part helps',o:[['Lots of bright colours','pretty'],['A big sun in the corner','decor']]},
 {q:'A slide has raised sides. What job do they do?',a:'They stop you falling off',o:[['They make it look nice','look'],['They make you go faster','fast']]},
 {q:'Your cup leaks. What should you do?',a:'Fix the hole, then test it again',o:[['Paint it a new colour','colour'],['Make it bigger','big']]}];
const SAY={'roofflat': 'Flat roof: the rain sits on top in a puddle and drips inside.', 'roofpoint': 'Pointed roof: the rain runs down the slopes and off. Dry inside!', 'roofdip': 'Roof with a dip: the rain runs into the dip, makes a pool and leaks in.', 'sq': 'Bump, bump, stop. The square corners lift the cart and drop it. Big is not enough: the shape matters.', 'tri': 'Bump! The triangle has sharp corners, so the cart stops almost at once.', 'round': 'The round wheels roll all the way to the flag.', 'card': 'The water runs straight off the flat card. It has no sides to hold it.', 'cup': 'The cup has sides and no holes, so the water stayed in. The plant has a drink.', 'sieve': 'All the water dripped out of the holes on the way. Big, but leaky.', 'nothing': 'There is nothing to pour. The card has no sides.', 'pretty': 'It is bright, but it has no labels. It does not show how the roof keeps the rain out.', 'flatpic': 'It has labels, but a flat roof holds water. Look for a roof that slopes.', 'label': 'This sketch shows the roof slopes and the rain runs off. Your friend can build it.'};
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',PICK='#1d4ed8',WET='#0369a1',F='px system-ui,sans-serif';
function box(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
function lines(g,s,w,font){g.font=font;const out=[];let row='';for(const word of String(s).split(' ')){const tryRow=row?row+' '+word:word;if(row&&g.measureText(tryRow).width>w){out.push(row);row=word}else row=tryRow}if(row)out.push(row);return out}
/* roof outline above a wall top at y, wall from x0 to x1 */
function roofPath(g,k,x0,x1,y){const m=(x0+x1)/2,o=10,w=x1-x0;g.beginPath();
 if(k==='point'){g.moveTo(x0-o,y);g.lineTo(m,y-w*.5);g.lineTo(x1+o,y)}
 else if(k==='dip'){g.moveTo(x0-o,y);g.lineTo(x0-o,y-w*.3);g.lineTo(m,y-6);g.lineTo(x1+o,y-w*.3);g.lineTo(x1+o,y)}
 else{g.moveTo(x0-o,y);g.lineTo(x0-o,y-12);g.lineTo(x1+o,y-12);g.lineTo(x1+o,y)}g.closePath()}
function poly(g,x,y,r,n,a){g.beginPath();for(let i=0;i<n;i++){const t=a+i*2*Math.PI/n-Math.PI/2;i?g.lineTo(x+r*Math.cos(t),y+r*Math.sin(t)):g.moveTo(x+r*Math.cos(t),y+r*Math.sin(t))}g.closePath()}
/* a wheel of kind k, centre x,y, size r, turned by a */
function wheel(g,k,x,y,r,a,col,dk){g.fillStyle=col;g.strokeStyle=dk?PALE:INK;g.lineWidth=2.5;
 if(k==='round'){g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.strokeStyle='#ffffff';g.lineWidth=2;for(let i=0;i<3;i++){const t=a+i*Math.PI/3;g.beginPath();g.moveTo(x-r*.75*Math.cos(t),y-r*.75*Math.sin(t));g.lineTo(x+r*.75*Math.cos(t),y+r*.75*Math.sin(t));g.stroke()}}
 else{poly(g,x,y,r,k==='sq'?4:3,a+(k==='sq'?Math.PI/4:0));g.fill();g.stroke()}
 g.fillStyle='#ffffff';g.beginPath();g.arc(x,y,3,0,7);g.fill()}
function plant(g,x,y,s,wet){const leaf=wet?'#15803d':'#a16207';g.fillStyle='#9a3412';g.beginPath();g.moveTo(x-s*.5,y-s*.7);g.lineTo(x+s*.5,y-s*.7);g.lineTo(x+s*.38,y);g.lineTo(x-s*.38,y);g.closePath();g.fill();
 g.strokeStyle=leaf;g.lineWidth=4;g.beginPath();g.moveTo(x,y-s*.7);g.quadraticCurveTo(x+(wet?0:s*.25),y-s*1.3,x+(wet?0:s*.45),y-s*(wet?1.7:1.35));g.stroke();
 g.fillStyle=leaf;[[-1,1.15],[1,1.4]].forEach(([d,h])=>{g.beginPath();g.ellipse(x+d*s*.28+(wet?0:s*.15),y-s*h+(wet?0:s*.2),s*.26,s*.11,d*(wet?-.5:.9),0,7);g.fill()})}
/* carrier k with water fill f (0-1), centre-bottom x,y, width w */
function carrier(g,k,x,y,w,f,dk){const ink=dk?PALE:INK,h=w*.75;g.lineWidth=3;g.strokeStyle=ink;
 if(k==='card'){g.fillStyle='#fde68a';g.fillRect(x-w/2,y-8,w,8);g.strokeRect(x-w/2,y-8,w,8);return}
 if(f>0){g.fillStyle=WET;g.globalAlpha=.85;g.fillRect(x-w/2+5,y-h*f,w-10,h*f-3);g.globalAlpha=1}
 g.beginPath();g.moveTo(x-w/2,y-h);g.lineTo(x-w/2+4,y);g.lineTo(x+w/2-4,y);g.lineTo(x+w/2,y-h);g.stroke();
 if(k==='sieve'){g.fillStyle=dk?'#111827':'#ffffff';for(let i=0;i<5;i++){g.beginPath();g.arc(x-w/2+10+i*(w-20)/4,y-3,2.6,0,7);g.fill()}g.strokeStyle=ink;g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-w/2+i*w/4,y-h*.15);g.lineTo(x-w/2+i*w/4,y);g.stroke()}}
 if(k==='cup'){g.beginPath();g.arc(x+w/2+6,y-h*.55,h*.25,-Math.PI/2,Math.PI/2);g.stroke()}}
function mini(g,k,r,narrow){const s=Math.min(r.w*.34,r.h*.22),x=r.x+r.w/2,b=r.y+r.h*.62,x0=x-s,x1=x+s,top=b-s*1.1;
 if(k==='pretty'){g.fillStyle='#facc15';g.beginPath();g.arc(r.x+r.w-16,r.y+18,10,0,7);g.fill();g.fillStyle='#f472b6';[x0-6,x1+6].forEach(fx=>{g.beginPath();g.arc(fx,b-4,5,0,7);g.fill()});g.fillStyle='#fca5a5';g.fillRect(x0,top,s*2,b-top);g.fillStyle='#7c3aed';roofPath(g,'point',x0,x1,top);g.fill();return}
 g.strokeStyle=INK;g.lineWidth=2;g.strokeRect(x0,top,s*2,b-top);roofPath(g,k==='flat'?'flat':'point',x0,x1,top);g.stroke();
 const f=`800 ${narrow?11:13}${F}`;g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='bottom';
 if(k==='flat')g.fillText('Flat roof',x,top-16);else{g.strokeStyle=WET;g.lineWidth=2.5;[[-1],[1]].forEach(([d])=>{g.beginPath();g.moveTo(x+d*s*.3,top-s*.95);g.lineTo(x+d*s*1.1,top-s*.3);g.stroke();g.beginPath();g.moveTo(x+d*s*1.1,top-s*.3);g.lineTo(x+d*s*1.1-d*7,top-s*.3-1);g.lineTo(x+d*s*1.1-d*2,top-s*.3-7);g.stroke()});g.fillText('Rain runs off',x,top-s-6);g.textBaseline='top';g.fillText('Slopes down',x,b+4)}}
function banner(g,W,narrow,dk,text,win,msg,bad){const s=narrow?17:20,f=`800 ${s}${F}`,rows=lines(g,text,W-40,f),lh=s*1.28,h=rows.length*lh+16;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');box(g,8,8,W-16,h,14);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?3:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,20,16+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-2,f2=`700 ${s2}${F}`,r2=lines(g,msg,W-32,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,16,y+i*s2*1.3));y+=r2.length*s2*1.3+4}return y}
function clouds(g,W,dk,y){g.fillStyle=dk?'#64748b':'#94a3b8';[[.3,1],[.5,1.3],[.7,1]].forEach(([fx,s])=>{g.beginPath();g.ellipse(W*fx,y,34*s,14*s,0,0,7);g.fill()})}
return{banner,clouds,mini,SAY,ROOFS,WHEELS,TOOLS,TAGS,PICS,TXT,DESC,DONE,QS,INK,PALE,OK,NO,RIM,PICK,WET,F,box,lines,roofPath,poly,wheel,plant,carrier}})();
