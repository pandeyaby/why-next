/* Data and pictures for flagfwork (Fireworks and sparklers: stand back and stay safe; Personal & Social, ages 6-7).
   RoSPA 'Firework safety tips' and the Firework Code: only adults handle fireworks; children watch from a safe distance;
   never return to a firework once it has been lit; never give sparklers to children under five; gloves, arm's length,
   one at a time, never run or wave one near anyone; a sparkler reaches about 20 times the temperature of boiling water
   and stays hot after it goes out, so used sparklers go hot end down into a bucket of cold water (Merseyside and
   Buckinghamshire Fire and Rescue). Burns: cool under cool running water and tell a grown-up; no butter (NHS). */
const FWKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',SKY='#1e1b4b',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: where each child stands; zone 2 is behind the rope */
const KIDS=[['Mia','#db2777'],['Ben','#2563eb'],['Sam','#ea580c']];
const ZONES=['By the firework','In front of the rope','Behind the rope'];
/* scene 2: [job, 0 a grown-up's job / 1 my job] */
const JOBS=[['Light the fireworks',0],['Watch from behind the rope',1],['Set up the fireworks',0],['Hold a grown-up\'s hand',1],['Clear up used fireworks',0],['Cover my ears if it is loud',1]];
const BINS=['A grown-up\'s job','My job'];
/* scene 3: what to do; ok = index of the safe choice */
const DUDS=[{pic:'fizz',say:'The firework was lit, but it did not go off.',opts:['Go and look at it','Light it again','Stay back and tell a grown-up'],ok:2},
 {pic:'grass',say:'The next day you find an old firework on the grass.',opts:['Pick it up','Leave it and tell a grown-up','Put it in your pocket'],ok:1},
 {pic:'dog',say:'Your dog is scared of the bangs.',opts:['Keep the dog indoors with a grown-up','Take the dog to watch','Let the dog run outside'],ok:0}];
/* scene 5: where a used sparkler goes */
const SPOTS=[['a bucket of water','bucket'],['the grass','grass'],['my pocket','pocket'],['the bin','bin']];
const ASKS=[{q:'Who lights the fireworks?',a:'Only a grown-up',o:[['Me, if I am careful','child'],['Any big child','child']]},
 {q:'Where do you watch fireworks from?',a:'Behind the rope, far back',o:[['Close up, to see better','close'],['Next to the grown-up who lights them','close']]},
 {q:'A lit firework did not go off. What do you do?',a:'Stay back and tell a grown-up',o:[['Go and look','dud'],['Pick it up','dud']]},
 {q:'Your little brother is 3. Can he hold a sparkler?',a:'No, sparklers are not for under-fives',o:[['Yes, if he holds it tight','under5'],['Yes, a small one','under5']]},
 {q:'How do you hold a sparkler?',a:'Gloves on, arm out straight, one at a time',o:[['Close to my face, to see it','hold'],['Two at once, waving it at friends','hold']]},
 {q:'The sparks have stopped. What do you do with the sparkler?',a:'Put it in a bucket of water',o:[['Put it in my pocket','cool'],['Drop it on the grass','cool']]},
 {q:'A spark burns your hand. What do you do?',a:'Cool it under running water and tell a grown-up',o:[['Keep quiet and carry on','burn'],['Rub butter on it','burn']]}];
const INTRO=['A grown-up lights the firework. Where should the children stand? Drag each child to a safe place, or use the buttons.',
 'Some jobs are only for grown-ups. Some jobs are yours. Put each card in the right box.',
 'Fireworks can still go bang later. Choose the safe thing to do each time.',
 'Sparklers are never for children under five. If you are five or older: put on the gloves, drag your hand out until your arm is straight, and hold only one.',
 'The sparks have stopped, but the sparkler is still very hot. Drag it to a safe place.'];
const ALT=['A firework on the ground, a grown-up, a rope, and three children waiting at the top.',
 'Six job cards, and two boxes: a grown-up\'s job and my job.',
 'A picture of a firework problem and three things you could do.',
 'A child holding a sparkler, gloves on the ground, a second sparkler, and a friend called Ben.',
 'A used sparkler and four places: a bucket of water, the grass, a pocket and a bin.'];
const DONE=['Everyone is behind the rope, far back, while the grown-up lights the firework.',
 'Grown-ups light, set up and clear up. You watch, hold a hand and cover your ears.',
 'Stay back from a firework that did not go off, leave old fireworks alone and tell a grown-up.',
 'Gloves on, arm out straight, one sparkler, never near anyone, and never for under-fives.',
 'Every used sparkler is in the bucket of water, hot end down.'];
const rr=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const ball=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const blk=(g,x,y,w,h,c,r)=>{g.fillStyle=c;rr(g,x,y,w,h,r||0);g.fill()};
const poly=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
const seg=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* a child (or a grown-up when big) standing with feet at y; o.arm 0 bent .. 1 straight; o.gloves; o.lit = sparklers held */
function kid(g,x,y,s,col,o){o=o||{};const u=s/10,hx=x,hy=y-7.7*u;g.save();g.lineCap='round';
 blk(g,x-1.5*u,y-3*u,1.2*u,3*u,'#334155',.4*u);blk(g,x+.3*u,y-3*u,1.2*u,3*u,'#334155',.4*u);blk(g,x-2.3*u,y-6.5*u,4.6*u,3.9*u,col,1.2*u);
 ball(g,hx,hy-.5*u,2*u,o.hair||'#422006');ball(g,hx,hy,1.8*u,'#f2c9a0');ball(g,hx-.7*u,hy-.2*u,.25*u,INK);ball(g,hx+.7*u,hy-.2*u,.25*u,INK);
 g.strokeStyle=INK;g.lineWidth=.25*u;g.beginPath();g.arc(hx,hy+.4*u,.8*u,.3,Math.PI-.3);g.stroke();
 const sx=x+2*u,sy=y-5.8*u,a=o.arm==null?.5:o.arm,ex=sx+(1.6+1.6*a)*u,ey=sy+(1.4-1.4*a)*u,hx2=ex+(1.4+2*a)*u,hy2=ey-(1.6-1.2*a)*u;
 seg(g,col,1*u,[[sx,sy],[ex,ey],[hx2,hy2]]);ball(g,hx2,hy2,.75*u,o.gloves?'#16a34a':'#f2c9a0');
 for(let k=0;k<(o.lit||0);k++){const tx=hx2+(1.5+k*1.2)*u,ty=hy2-(3.4-k*.6)*u;seg(g,'#94a3b8',.25*u,[[hx2,hy2],[tx,ty]]);sparks(g,tx,ty,1.6*u)}
 g.restore();return{hand:{x:hx2,y:hy2},head:{x:hx,y:hy-2.6*u}}}
function sparks(g,x,y,r){g.save();g.strokeStyle='#fde047';g.lineWidth=Math.max(1,r*.18);for(let i=0;i<10;i++){const a=i*.63;g.beginPath();g.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke()}ball(g,x,y,r*.28,'#fff7ed');g.restore()}
/* a firework cone on the ground; mode 'fizz' smokes with no sparks */
function cone(g,x,y,u,mode){poly(g,'#dc2626',[[x-2*u,y],[x+2*u,y],[x+.7*u,y-5*u],[x-.7*u,y-5*u]]);blk(g,x-2*u,y-2.6*u,4*u,.8*u,'#fde047');seg(g,'#78350f',.3*u,[[x,y-5*u],[x+.6*u,y-6.2*u]]);
 if(mode==='fizz'){g.fillStyle='rgba(203,213,225,.7)';[[.8,-7.4,1],[1.8,-9,1.4],[.6,-10.8,1.8]].forEach(([a,b,r])=>{g.beginPath();g.arc(x+a*u,y+b*u,r*u,0,7);g.fill()})}
 if(mode==='lit')sparks(g,x+.6*u,y-6.4*u,1.4*u)}
function rope(g,x,y0,y1,u){blk(g,x-.4*u,y0,.8*u,y1-y0,'#a16207');blk(g,x+5*u,y0,.8*u,y1-y0,'#a16207');g.strokeStyle='#facc15';g.lineWidth=.5*u;g.beginPath();g.moveTo(x,y0+.6*u);g.quadraticCurveTo(x+2.7*u,y0+2.2*u,x+5.4*u,y0+.6*u);g.stroke()}
function burst(g,x,y,r,c){g.save();g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke()}g.restore()}
/* small pictures for places and problems, centred at (x,y), about 10u across */
const PIC={
 bucket:(g,x,y,u)=>{poly(g,'#64748b',[[x-3.4*u,y-2.6*u],[x+3.4*u,y-2.6*u],[x+2.6*u,y+3*u],[x-2.6*u,y+3*u]]);blk(g,x-3.2*u,y-2.6*u,6.4*u,1.2*u,'#38bdf8');g.strokeStyle='#475569';g.lineWidth=.4*u;g.beginPath();g.arc(x,y-2.6*u,3.4*u,Math.PI,0);g.stroke()},
 grass:(g,x,y,u)=>{blk(g,x-4*u,y+1*u,8*u,2*u,'#15803d',u);for(let k=-3;k<=3;k++)poly(g,'#22c55e',[[x+k*u-.5*u,y+1.2*u],[x+k*u+.5*u,y+1.2*u],[x+k*u+.2*u,y-1.6*u]])},
 pocket:(g,x,y,u)=>{blk(g,x-3.2*u,y-3*u,6.4*u,6*u,'#1d4ed8',.8*u);poly(g,'#1e3a8a',[[x-2.2*u,y-1.6*u],[x+2.2*u,y-1.6*u],[x+1.6*u,y+1.6*u],[x-1.6*u,y+1.6*u]]);seg(g,'#93c5fd',.3*u,[[x-2.2*u,y-1.6*u],[x+2.2*u,y-1.6*u]])},
 bin:(g,x,y,u)=>{blk(g,x-2.6*u,y-2.4*u,5.2*u,5.6*u,'#475569',.4*u);blk(g,x-3.2*u,y-3.4*u,6.4*u,1.2*u,'#334155',.4*u);[-1.2,0,1.2].forEach(d=>seg(g,'#94a3b8',.3*u,[[x+d*u,y-1.6*u],[x+d*u,y+2.4*u]]))},
 fizz:(g,x,y,u)=>{blk(g,x-4.6*u,y+2.6*u,9.2*u,1*u,'#15803d');cone(g,x,y+2.6*u,u*.9,'fizz')},
 dog:(g,x,y,u)=>{g.fillStyle='#a16207';g.beginPath();g.ellipse(x-.6*u,y+.6*u,3.2*u,1.8*u,0,0,7);g.fill();ball(g,x+2.6*u,y-1.4*u,1.7*u,'#a16207');ball(g,x+2.2*u,y-1.8*u,.25*u,INK);ball(g,x+3.2*u,y-1.8*u,.25*u,INK);
  blk(g,x-3.2*u,y+1.6*u,1*u,1.6*u,'#854d0e');blk(g,x+1.2*u,y+1.6*u,1*u,1.6*u,'#854d0e');burst(g,x-3*u,y-3.6*u,1.8*u,'#fde047');g.strokeStyle=INK;g.lineWidth=.25*u;g.beginPath();g.arc(x+2.7*u,y-.4*u,.5*u,Math.PI+.4,-.4);g.stroke()},
 used:(g,x,y,u,flip)=>{const d=flip?-1:1;seg(g,'#94a3b8',.5*u,[[x,y+3.4*u*d],[x,y-3.4*u*d]]);seg(g,'#57534e',.9*u,[[x,y-.6*u*d],[x,y-3.4*u*d]]);ball(g,x,y-3.4*u*d,.6*u,'#f97316')}};
PIC.grass2=PIC.grass;
function pic(g,k,x,y,s,flip){const f=PIC[k];if(!f)return;g.save();g.lineCap='round';g.lineJoin='round';f(g,x,y,s/10,flip);g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,SKY,FONT,KIDS,ZONES,JOBS,BINS,DUDS,SPOTS,ASKS,INTRO,ALT,DONE,rr,lines,kid,cone,rope,burst,sparks,pic}})();
