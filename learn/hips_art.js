/* Data and drawings for flaghips (Dinosaur Hip Groups; Science, Dinosaurs and palaeontology, ages 9-11). Sources: H. G.
   Seeley (1887) 'On the classification of the fossil animals commonly named Dinosauria', Proc. R. Soc. 43 (Saurischia
   and Ornithischia split by the pelvis); Natural History Museum, London, 'Dinosaur hips' and 'Saurischia/Ornithischia';
   UCMP Berkeley 'Introduction to the Ornithischia' (backward pubis alongside the ischium; predentary bone); Baron, Norman
   and Barrett (2017) Nature 543:501-506 (Ornithoscelida: the classic split is being re-tested). Birds are saurischian
   theropods whose pubis turned backward on its own (convergence). Slips it targets: 'bird-hipped' means 'birds came from
   them'; plant-eaters must be bird-hipped (Diplodocus is lizard-hipped); judging by the ilium or by size; and thinking any
   bone direction will do. */
const DHIP=(()=>{
/* pubis angle in degrees from straight down: negative = forward (toward the head, drawn to the left) */
const ISCH=50,FWD=-35,BACK=36,TOL=15;
const BONES=[{k:'ilium',say:'The ilium is the big blade on top. It joins the hip to the backbone.'},
 {k:'ischium',say:'The ischium points down and back, toward the tail.'},
 {k:'pubis',say:'The pubis is the bone that points a different way in the two groups. Watch this one.'}];
const FOSSIL=[{name:'T. rex',tgt:FWD,start:BACK},{name:'Triceratops',tgt:BACK,start:FWD}];
/* sort cards: f = pubis points forward (lizard-hipped) */
const CARDS=[{n:'Diplodocus',f:true,food:'plants'},{n:'Stegosaurus',f:false,food:'plants'},{n:'Allosaurus',f:true,food:'meat'},
 {n:'Ankylosaurus',f:false,food:'plants'},{n:'Brachiosaurus',f:true,food:'plants'},{n:'Iguanodon',f:false,food:'plants'}];
const BINS=[{k:true,t:'Lizard-hipped (Saurischia)'},{k:false,t:'Bird-hipped (Ornithischia)'}];
const sortNo=C=>C.f?`${C.n}'s pubis points forward, so it is lizard-hipped${C.food==='plants'?'. It ate plants, but food does not decide the group: the hip does':''}.`:`${C.n}'s pubis points back, next to the ischium, so it is bird-hipped.`;
/* family tree slots for the pigeon */
const SLOTS=[{k:'orni',t:'Bird-hipped dinosaurs',ex:'Triceratops, Stegosaurus'},{k:'sauro',t:'Long-necked sauropods',ex:'Diplodocus'},{k:'thero',t:'Theropods',ex:'T. rex, Allosaurus'}];
const TREE_NO={orni:'Not there. The name bird-hipped is only about the hip shape. Birds share a wishbone and hollow bones with theropods like T. rex.',
 sauro:'Close: sauropods are lizard-hipped too. But birds share a wishbone, hollow bones and three main toes with the theropods.'};
const TXT=['Every dinosaur hip has three bones around an open hip socket. Tap each bone to name it.',
 'The dashed outline shows where a T. rex fossil pubis points. Drag the end of the pubis to match it.',
 'Now a Triceratops fossil. Drag the pubis to match its dashed outline.',
 'Look at the pubis on each card. Forward means lizard-hipped. Back, next to the ischium, means bird-hipped.',
 'Birds are living dinosaurs. Where on the family tree do they belong? Drag the pigeon to a branch.'];
const DESC=['A side view of a dinosaur hip, head to the left. Three bones meet at the hip socket: the ilium on top, the ischium pointing down and back, and the pubis. Tap a bone or use the buttons to name it.',
 'A T. rex hip. A dashed outline shows the fossil pubis pointing forward and down. The movable pubis points back. Drag its end, or use the buttons, to point it.',
 'A Triceratops hip. A dashed outline shows the fossil pubis pointing back, next to the ischium. The movable pubis points forward. Drag its end, or use the buttons.',
 'Two boxes: lizard-hipped and bird-hipped. Six dinosaur cards, each with a small hip drawing. Drag each card into a box, or tap a card and then a box.',
 'A family tree: dinosaurs split into bird-hipped dinosaurs and lizard-hipped dinosaurs; the lizard-hipped branch splits into sauropods and theropods. Drag the pigeon card to a branch, or use the buttons.'];
const DONE=['Ilium, ischium and pubis: the three hip bones.',
 'T. rex\u2019s pubis points forward. That makes it lizard-hipped (Saurischia), like a lizard.',
 'Triceratops\u2019s pubis points back, next to the ischium. That makes it bird-hipped (Ornithischia).',
 'All 6 sorted by the pubis. Diet did not matter: long-necked plant-eaters are lizard-hipped.',
 'Birds are theropods, so they are lizard-hipped dinosaurs! Their pubis turned back later, on its own.'];
/* challenge: a = right answer; o = [wrong answer, slip tag] */
const QS=[{q:'A fossil hip has a pubis that points forward. Which group is it?',a:'Lizard-hipped (Saurischia)',o:[['Bird-hipped (Ornithischia)','swap'],['Not a dinosaur','notdino']]},
 {q:'Stegosaurus has its pubis pointing back, beside the ischium. Which group is it?',a:'Bird-hipped (Ornithischia)',o:[['Lizard-hipped (Saurischia)','swap'],['Theropods','thero']]},
 {q:'Diplodocus ate plants. Which group was it in?',a:'Lizard-hipped (Saurischia)',o:[['Bird-hipped, because it ate plants','diet'],['Bird-hipped, because it was big','size']]},
 {q:'Birds are dinosaurs. Which group are they in?',a:'Lizard-hipped, with the theropods',o:[['Bird-hipped, as the name says','name'],['Neither: birds are not dinosaurs','notbird']]},
 {q:'Which hip bone tells the two groups apart?',a:'The pubis',o:[['The ilium','ilium'],['The ischium','isch']]},
 {q:'T. rex or Triceratops: which one is bird-hipped?',a:'Triceratops',o:[['T. rex','trex'],['Both of them','both']]}];
/* ---------- drawings ---------- */
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
const PUB='#c2410c',BONE='#f5e6c8',BONE_D='#d6c3a0';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function lines(g,text,maxW,font){g.font=font;const out=[];let cur='';String(text).split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&g.measureText(t).width>maxW){out.push(cur);cur=w}else cur=t});if(cur)out.push(cur);return out}
function banner(A,text,tone,reply,bad){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:18,f=`800 ${s}${F}`,rows=lines(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone==='ok'?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(reply){const f2=`700 ${s-1}${F}`,r2=lines(g,reply,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
const rad=d=>d*Math.PI/180,tip=(cx,cy,a,L)=>[cx+Math.sin(rad(a))*L,cy+Math.cos(rad(a))*L];
/* a long bone from the socket at angle a (degrees from straight down) */
function rodBone(g,cx,cy,a,L,w,fill,edge,dash){const [x1,y1]=tip(cx,cy,a,L);g.save();g.lineCap='round';if(dash){g.setLineDash([8,6]);g.strokeStyle=edge;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(x1,y1);g.stroke();
  g.beginPath();g.arc(x1,y1,w*.6,0,7);g.stroke();g.restore();return[x1,y1]}
 g.strokeStyle=edge;g.lineWidth=w+4;g.beginPath();g.moveTo(cx,cy);g.lineTo(x1,y1);g.stroke();g.strokeStyle=fill;g.lineWidth=w;g.beginPath();g.moveTo(cx,cy);g.lineTo(x1,y1);g.stroke();
 g.fillStyle=fill;g.beginPath();g.arc(x1,y1,w*.62,0,7);g.fill();g.strokeStyle=edge;g.lineWidth=2;g.stroke();g.restore();return[x1,y1]}
/* the whole hip: o = {pub (angle), ghost (angle|null), lit (bone key), named {k:true}} ; returns geometry for hit tests */
function hip(g,cx,cy,u,o,dk){const edge=dk?'#e7e5e4':'#57534e',ink=dk?LIGHT:INK;
 g.fillStyle=BONE;g.strokeStyle=o.lit==='ilium'?SEL:edge;g.lineWidth=o.lit==='ilium'?4:2.5;g.beginPath();g.moveTo(cx-2.3*u,cy-.9*u);
 g.quadraticCurveTo(cx-1.4*u,cy-2.1*u,cx+.2*u,cy-1.9*u);g.quadraticCurveTo(cx+2.2*u,cy-1.8*u,cx+2.6*u,cy-1.1*u);g.quadraticCurveTo(cx+1.1*u,cy-.55*u,cx,cy-.45*u);g.quadraticCurveTo(cx-1.2*u,cy-.4*u,cx-2.3*u,cy-.9*u);g.closePath();g.fill();g.stroke();
 const isE=rodBone(g,cx+.15*u,cy+.2*u,ISCH,2.7*u,u*.42,BONE,o.lit==='ischium'?SEL:edge);
 let ghE=null;if(o.ghost!=null)ghE=rodBone(g,cx-.1*u,cy+.25*u,o.ghost,2.9*u,u*.46,null,dk?'#fde68a':'#92400e',true);
 const puE=rodBone(g,cx-.1*u,cy+.25*u,o.pub,2.9*u,u*.46,dk?'#fdba74':PUB,o.lit==='pubis'?SEL:(dk?'#fff7ed':'#7c2d12'));
 g.fillStyle=dk?'#0f172a':'#44403c';g.beginPath();g.arc(cx,cy,u*.42,0,7);g.fill();g.strokeStyle=edge;g.lineWidth=2;g.stroke();
 const lab=(t,x,y,al)=>{g.font=`800 ${Math.max(12,Math.round(u*.34))}${F}`;g.fillStyle=ink;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)};
 if(o.named){if(o.named.ilium)lab('ilium',cx+.2*u,cy-2.25*u,'center');if(o.named.ischium)lab('ischium',isE[0],isE[1]+.75*u,'center');if(o.named.pubis){if(o.pub<0)lab('pubis',puE[0]-.3*u,puE[1]+.6*u,'right');else lab('pubis',puE[0]-.45*u,puE[1]+.15*u,'right')}}
 if(!o.noDir){g.font=`700 ${Math.max(11,Math.round(u*.3))}${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.textBaseline='middle';g.textAlign='left';g.fillText('\u2190 head',cx-3*u,cy+.2*u);g.textAlign='right';g.fillText('tail \u2192',cx+3*u,cy+.2*u)}
 return{puE,isE,sock:[cx-.1*u,cy+.25*u],ilium:{x:cx-2.3*u,y:cy-2*u,w:4.9*u,h:1.6*u},isS:[cx+.15*u,cy+.2*u],u}}
/* a small hip drawing for the sort cards */
function mini(g,x,y,s,fwd,darkBg){const edge=darkBg?'#e7e5e4':'#57534e';g.save();g.lineCap='round';g.strokeStyle=edge;g.lineWidth=s*.16;g.beginPath();g.moveTo(x-s*.7,y-s*.35);g.lineTo(x+s*.75,y-s*.4);g.stroke();
 g.strokeStyle='#a8a29e';g.lineWidth=s*.13;g.beginPath();g.moveTo(x,y);const [ix,iy]=tip(x,y,ISCH,s*.9);g.lineTo(ix,iy);g.stroke();
 g.strokeStyle=PUB;g.beginPath();g.moveTo(x,y);const [px,py]=tip(x,y,fwd?FWD:BACK,s*.95);g.lineTo(px,py);g.stroke();g.fillStyle=darkBg?'#e7e5e4':'#44403c';g.beginPath();g.arc(x,y,s*.13,0,7);g.fill();g.restore()}
function card(g,r,label,st,dk,fwd){g.fillStyle=st==='no'?'#fee2e2':st==='sel'?'#dbeafe':'#ffffff';rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?4:2;g.stroke();
 const s=Math.min(r.h*.36,20);if(fwd!=null)mini(g,r.x+s*1.05,r.y+r.h*.45,s,fwd,false);const tx=r.x+(fwd!=null?s*2.1:10);let n=15;g.font=`800 ${n}${F}`;while(n>11&&g.measureText(label).width>r.x+r.w-tx-6){n--;g.font=`800 ${n}${F}`}g.fillStyle=INK;g.textAlign='left';g.textBaseline='middle';
 const rows=lines(g,label,r.x+r.w-tx-4,g.font);rows.forEach((t,i)=>g.fillText(t,tx,r.y+r.h/2+(i-(rows.length-1)/2)*16))}
return{ISCH,FWD,BACK,TOL,BONES,FOSSIL,CARDS,BINS,sortNo,SLOTS,TREE_NO,TXT,DESC,DONE,QS,INK,LIGHT,OK,NO,EDGE,SEL,F,PUB,rr,lines,banner,tip,hip,mini,card}})();
