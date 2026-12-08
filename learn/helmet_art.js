/* Data and drawing helpers for flaghelmet (Wearing a helmet that fits; Personal & Social, Responsible Decision-Making,
   ages 6-7). Sources: NHTSA 'Easy Steps to Properly Fit a Bicycle Helmet' (one or two finger-widths above the eyebrow;
   side straps form a V under, slightly in front of, the ears; no more than one or two fingers under the chin strap; open
   wide and the helmet should pull down on the head); CPSC bike helmet guidance (replace a helmet after a crash, because
   the foam liner is made to crush once; children take bike helmets off on play equipment and when climbing trees);
   Olivier and Creighton (2017), Int J Epidemiol 46(1): helmets roughly halve the odds of head injury. */
const HKIT=(()=>{
const ACTS=[{t:'Bike ride to school',on:1},{t:'Scooter in the park',on:1},{t:'A short ride round the block',on:1,why:'Falls happen on short rides too.'},
 {t:'Roller skates on the path',on:1},{t:'Climbing frame',on:0,why:'The strap can catch on the bars.'},{t:'Climbing a tree',on:0,why:'The strap can catch on a branch.'},
 {t:'Going down the slide',on:0,why:'Play equipment: helmet off, so the strap cannot catch.'},{t:'Swings in the playground',on:0,why:'Play equipment: helmet off, so the strap cannot catch.'}];
const CRASH=[{k:'keep',t:'Keep using it: no crack',ok:0,why:'No crack is not enough. The foam inside is squashed and cannot squash again.'},
 {k:'tape',t:'Put tape on the dent',ok:0,why:'Tape does not fix squashed foam. It will not protect your head next time.'},
 {k:'new',t:'Get a new helmet',ok:1,why:'Yes. A helmet that hit the ground hard in a crash is replaced, even if it looks fine.'}];
const QS=[{q:'Where does the front of your helmet sit?',a:'Two fingers above your eyebrows',o:[['Pushed back, off your forehead','back'],['Down over your eyes','low']]},
 {q:'How many fingers fit under the chin strap?',a:'One or two',o:[['A whole hand','loose'],['None: as tight as it goes','tight']]},
 {q:'You say "Aaah" and the helmet does not pull down. What now?',a:'Make the chin strap tighter',o:[['Nothing, it is fine','loose'],['Push the helmet back','back']]},
 {q:'Your helmet hit the road hard. There is no crack. What now?',a:'Get a new helmet',o:[['Keep using it','crack'],['Use it for short rides only','crack']]},
 {q:'You are going for a short ride round the block. Helmet?',a:'Helmet on and clicked',o:[['No helmet: it is a short ride','short'],['Hold it in your hand','short']]},
 {q:'You want to go on the climbing frame. Your helmet is on. What do you do?',a:'Take it off first',o:[['Keep it on to stay safe','climb'],['Undo the strap and leave it on','climb']]},
 {q:'Where do the two side straps meet?',a:'In a V just under your ear',o:[['On top of your ear','ear'],['Low down by your neck','vlow']]}];
const TXT=['A helmet must sit in the right place. Drag the helmet up or down, or use the buttons.',
 'The side straps meet at a clip. Drag the clip so the straps make a V just under the ear.',
 'Now the chin strap. Make it snug, then open wide and say "Aaah". Does the helmet pull down?',
 'This helmet hit the road hard in a fall. Tap it to look inside the foam. Then choose.',
 'Helmet on or helmet off? Drag each card into a box, or tap a card and then a box.'];
const DESC=['A child seen from the side wearing a bike helmet. The helmet is pushed back and the forehead is bare. Move it so the front sits two fingers above the eyebrows.',
 'A child seen from the side. Two side straps hang from the helmet and meet at a clip, low down by the neck. Move the clip up so the straps make a V just under the ear.',
 'A child seen from the side. The chin strap hangs loose, with four fingers of room under the chin. Make it snug, then say Aaah.',
 'A helmet lies on the road after a fall. It has a scrape but no crack. Look inside the foam, then choose what to do.',
 'Two boxes: helmet on and helmet off. Eight cards to sort.'];
const DONE=['Two fingers above the eyebrows: low and level.','A V just under the ear.','Snug! The helmet pulled down when you said Aaah.','Squashed foam cannot protect you again, so the helmet is replaced.','All 8 sorted. Helmet on to ride, off to climb.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',SKIN='#f3d2b3',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* head geometry: centre (x,y), radius R, facing right. BROW = angle of the eyebrow on the head circle; FW = one
   finger-width. The helmet is a cap: its lower edge runs from the front rim (on the forehead) back to the back rim,
   and pushing it back rotates both rims round the head. */
const BROW=-0.32,FW=0.17,CLIPS=[.98,.72,.46,.12],GOODCLIP=2;
const rimAngle=pos=>BROW-pos*FW;
const at=(H,a,r)=>({x:H.x+Math.cos(a)*H.R*r,y:H.y+Math.sin(a)*H.R*r});
const rims=(H,pos,tug)=>{const af=rimAngle(pos)+(tug||0),ab=Math.PI+.5+(af-rimAngle(2));return{af,ab,f:at(H,af,1),b:at(H,ab,1)}};
const chin=H=>({x:H.x+H.R*.5,y:H.y+H.R*1.02});
const clipAt=(H,v)=>{const lo=Math.floor(v),hi=Math.min(3,lo+1),f=v-lo,y=CLIPS[lo]+(CLIPS[hi]-CLIPS[lo])*f;return{x:H.x-H.R*.04,y:H.y+H.R*y}};
function head(g,H,dk,mouth){const R=H.R,ink=dk?LIGHT:INK;g.lineWidth=2.5;g.strokeStyle=ink;g.fillStyle=SKIN;
 g.beginPath();g.ellipse(H.x+R*.28,H.y+R*.55,R*.62,R*.5,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(H.x,H.y,R,0,7);g.fill();g.stroke();
 g.beginPath();g.ellipse(H.x+R*.28,H.y+R*.55,R*.58,R*.46,0,0,7);g.fill();
 g.beginPath();g.moveTo(H.x+R*.97,H.y-R*.06);g.lineTo(H.x+R*1.13,H.y+R*.14);g.lineTo(H.x+R*.95,H.y+R*.2);g.closePath();g.fill();g.stroke();
 g.fillStyle='#e8b996';g.beginPath();g.ellipse(H.x-R*.06,H.y+R*.14,R*.13,R*.21,0,0,7);g.fill();g.stroke();
 g.fillStyle=INK;g.beginPath();g.arc(H.x+R*.72,H.y-R*.12,R*.07,0,7);g.fill();
 g.strokeStyle='#78350f';g.lineWidth=Math.max(3,R*.06);g.lineCap='round';g.beginPath();g.moveTo(H.x+R*.58,H.y-R*.27);g.quadraticCurveTo(H.x+R*.75,H.y-R*.34,H.x+R*.9,H.y-R*.29);g.stroke();
 g.strokeStyle=ink;g.lineWidth=2.5;if(mouth){g.fillStyle='#7f1d1d';g.beginPath();g.ellipse(H.x+R*.68,H.y+R*.62,R*.1,R*.16,0,0,7);g.fill();g.stroke()}
 else{g.beginPath();g.moveTo(H.x+R*.58,H.y+R*.6);g.quadraticCurveTo(H.x+R*.68,H.y+R*.66,H.x+R*.8,H.y+R*.58);g.stroke()}}
function helmet(g,H,pos,dk,tug){const R=H.R,{af,ab,f,b}=rims(H,pos,tug),o0=at(H,ab,1.22),o1=at(H,af,1.16);
 g.fillStyle=dk?'#3b82f6':'#1d4ed8';g.strokeStyle=dk?LIGHT:INK;g.lineWidth=2.5;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(o0.x,o0.y);g.arc(H.x,H.y,R*1.22,ab,af+Math.PI*2);g.lineTo(o1.x,o1.y);g.lineTo(f.x,f.y);
 g.quadraticCurveTo((f.x+b.x)/2,Math.max(f.y,b.y)+R*.12,b.x,b.y);g.closePath();g.fill();g.stroke();
 g.fillStyle=dk?'#0f172a':'#1e293b';for(let k=1;k<5;k++){const a=ab+k*((af+Math.PI*2-ab)/5),p=at(H,a,1.08);g.beginPath();g.ellipse(p.x,p.y,R*.12,R*.045,a+Math.PI/2,0,7);g.fill()}
 const v1=at(H,af,1.2),v2=at(H,af+.2,1.42);g.fillStyle=dk?'#93c5fd':'#1e3a8a';g.beginPath();g.moveTo(o1.x,o1.y);g.lineTo(v2.x,v2.y);g.lineTo(v1.x,v1.y-R*.1);g.closePath();g.fill()}
/* finger-widths between the brow and the front rim */
function fingers(g,H,n,dk){const R=H.R;for(let k=0;k<n;k++){const a=BROW-(k+.5)*FW,p=at(H,a,1.0);g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='#fcd9b8';g.strokeStyle=dk?'#fdba74':'#9a3412';g.lineWidth=2;rr(g,-R*.02,-R*FW*.45,R*.34,R*FW*.9,R*.07);g.fill();g.stroke();g.restore()}}
/* side straps: from the helmet edge in front of and behind the ear to the clip, then the chin strap (gap = fingers of room) */
function straps(g,H,pos,v,gap,dk){const R=H.R,{f,b}=rims(H,pos,0),mid=t=>({x:f.x+(b.x-f.x)*t,y:f.y+(b.y-f.y)*t+R*.1}),fa=mid(.32),ba=mid(.8),c=clipAt(H,v),ch=chin(H),col=dk?'#fbbf24':'#92400e';
 g.strokeStyle=col;g.lineWidth=Math.max(3,R*.05);g.lineCap='round';g.beginPath();g.moveTo(fa.x,fa.y);g.lineTo(c.x,c.y);g.moveTo(ba.x,ba.y);g.lineTo(c.x,c.y);g.stroke();
 if(gap!=null){const low=ch.y+gap*R*.1;g.beginPath();g.moveTo(c.x,c.y);g.quadraticCurveTo(ch.x-R*.25,low+R*.04,ch.x+R*.05,low);g.stroke();
  g.fillStyle='#fcd9b8';g.strokeStyle=dk?'#fdba74':'#9a3412';g.lineWidth=2;for(let k=0;k<gap;k++){rr(g,ch.x-R*.2,ch.y+k*R*.1+R*.01,R*.3,R*.085,R*.04);g.fill();g.stroke()}}
 g.fillStyle=dk?'#1e293b':'#ffffff';g.strokeStyle=col;g.lineWidth=3;rr(g,c.x-R*.09,c.y-R*.06,R*.18,R*.12,R*.03);g.fill();g.stroke();return c}
/* the crashed helmet: shell and scrape; cut open, the foam liner is thick all round except where it hit, where it is
   crushed into a thin, dense layer */
function crashed(g,x,y,s,open,dk){const ink=dk?LIGHT:INK,bg=dk?'#111827':'#fafaf9',hitA=-.55,band=(r0,r1,a0,a1)=>{g.beginPath();g.arc(x,y,r1,a0,a1);g.arc(x,y,r0,a1,a0,true);g.closePath()};
 g.lineWidth=2.5;g.strokeStyle=ink;g.fillStyle=dk?'#3b82f6':'#1d4ed8';g.beginPath();g.arc(x,y,s,Math.PI,0);g.closePath();g.fill();g.stroke();
 g.strokeStyle=dk?'#fca5a5':NO;g.lineWidth=3;[0,.12,.24].forEach(d=>{const p=at({x,y,R:s},hitA-.12+d,.97),q=at({x,y,R:s},hitA-.02+d,1.08);g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()});
 if(!open)return;g.fillStyle=bg;g.beginPath();g.arc(x,y,s*.92,Math.PI,0);g.closePath();g.fill();
 g.strokeStyle=ink;g.lineWidth=2;g.fillStyle=dk?'#cbd5e1':'#e2e8f0';band(s*.55,s*.92,Math.PI,hitA-.3);g.fill();g.stroke();band(s*.55,s*.92,hitA+.3,0);g.fill();g.stroke();
 g.fillStyle=dk?'#475569':'#94a3b8';band(s*.8,s*.92,hitA-.3,hitA+.3);g.fill();g.stroke();
 g.fillStyle=dk?'#64748b':'#94a3b8';for(let a=Math.PI+.12;a<2*Math.PI-.1;a+=.2){if(Math.abs(a-2*Math.PI-hitA)<.35)continue;const p=at({x,y,R:s},a,.73);g.beginPath();g.arc(p.x,p.y,s*.035,0,7);g.fill()}}
return{ACTS,CRASH,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,rimAngle,clipAt,chin,head,helmet,fingers,straps,crashed,GOODCLIP,FW}})();
