/* Data and drawing helpers for flagbeseen (Being seen near roads: bright by day, reflective at night; Personal & Social,
   Responsible Decision-Making, ages 6-7). Source: UK Highway Code (GOV.UK), Rule 3: wear or carry something
   light-coloured, bright or fluorescent in poor daylight; when it is dark, use reflective materials, which drivers using
   headlights can see up to three times as far away as non-reflective materials; Rule 5: fluorescent in daylight,
   reflective in the dark. Fluorescent dyes glow by turning the sun's ultraviolet light into visible colour, so they
   do not glow under headlights at night. Spotting distances below are relative (a light coat = 1 share, reflective
   strips = 3 shares, a dark coat less than a light one); the lesson quotes no distance in metres. */
const BSKIT=(()=>{
const WEAR=[{k:'dark',t:'Dark coat',coat:'#1f2937',see:.13,strip:0},{k:'white',t:'White coat',coat:'#f1f5f9',see:.28,strip:0},
 {k:'fluor',t:'Bright yellow coat',coat:'#d4f000',see:.28,strip:0},{k:'refl',t:'Dark coat + strips',coat:'#1f2937',see:.84,strip:1}];
const SAY={dark:'Dark coat: the driver saw you only when the car was very close.',white:'White coat: seen a bit sooner than the dark coat, but still close.',
 fluor:'Bright yellow coat: no sunlight at night, so it does not glow. Seen about as late as the white coat.',
 refl:'Reflective strips: the driver saw you from far away, up to 3 times as far as the white coat!'};
const RAYS={dark:'The dark cloth soaks up most of the light. Almost nothing comes back to the driver.',
 white:'The white cloth sends the light out in all directions. Only a little reaches the driver.',
 refl:'The reflective strip sends the light straight back to the car, where the driver sits!'};
const TIMES=[{k:'sun',t:'Sunny day',best:'fluor'},{k:'dull',t:'Dull, rainy day',best:'fluor'},{k:'night',t:'Dark night',best:'refl'}];
const PICKS=[{k:'dark',t:'Dark coat'},{k:'fluor',t:'Bright yellow vest'},{k:'refl',t:'Reflective strips'}];
const WHY={sun:{dark:'A dark coat blends in. Pick something bright.',refl:'In sunshine, reflective strips just look grey. A bright yellow vest stands out more.'},
 dull:{dark:'On a dull day a dark coat is hard to see. Pick something bright.',refl:'It is still daytime. A bright yellow vest glows in daylight, even on a dull day.'},
 night:{dark:'At night a dark coat is very hard to see.',fluor:'At night there is no sunlight, so the yellow vest does not glow. Reflective strips shine back in the headlights.'}};
const CARDS=[{t:'Reflective armband',h:1},{t:'Black coat',h:0},{t:'Small torch',h:1},{t:'Dark grey hoodie',h:0},
 {t:'Reflective strips on shoes',h:1},{t:'Navy blue hat',h:0},{t:'Reflector on your bag',h:1},{t:'Dark jeans',h:0}];
const QS=[{q:'It is dark. Which helps a driver see you from furthest away?',a:'Reflective strips',o:[['A bright yellow coat','fluor'],['A dark coat','dark']]},
 {q:'You can see a car\u2019s bright lights. Can the driver see you?',a:'Not always: you may be in the dark',o:[['Yes: if I see them, they see me','iseeyou'],['Yes: cars can see in the dark','iseeyou']]},
 {q:'Where does a reflective strip send a car\u2019s light?',a:'Straight back to the car',o:[['Out in all directions','scatter'],['It soaks it all up','soak']]},
 {q:'A dull, rainy afternoon. What helps drivers see you?',a:'Something bright, like a yellow vest',o:[['A dark coat','dark'],['Nothing: it is daytime','day']]},
 {q:'Why does a bright yellow coat not glow at night?',a:'It needs sunlight to glow',o:[['It glows the same at night','fluor'],['Yellow is too dark','dark']]},
 {q:'You are walking home in the dark with a grown-up. What do you wear?',a:'Something with reflective strips',o:[['My darkest coat','dark'],['Anything: the grown-up is there','iseeyou']]},
 {q:'Which coat does a driver see first at night?',a:'A dark coat with reflective strips',o:[['A white coat','scatter'],['A bright yellow coat','fluor']]}];
const TXT=['It is night. A car is coming. Pick a coat for the child, then press Drive. When does the driver see them?',
 'Why do strips help? Shine the car\u2019s lights on each cloth. Where does the light go?',
 'You can see the car\u2019s lights. But can the driver see you? Look from both sides.',
 'Day or night? Pick the best thing to wear for each time of day.',
 'Which things help a driver see you at night? Drag each card into a box, or tap a card and then a box.'];
const DESC=['A dark road at night. A car with its headlights on drives from the left. A child stands on the pavement on the right. Pick a coat and press Drive.',
 'The car\u2019s headlights shine at three pieces of cloth: dark, white and a reflective strip. Tap one to shine the light on it.',
 'Two views of the same dark road. Your view shows the car\u2019s bright headlights. The driver\u2019s view shows the road ahead.',
 'A sky that changes: sunny day, dull rainy day, dark night. Pick what to wear for each one.',
 'Two boxes: helps at night and does not help at night. Eight cards to sort.'];
const DONE=['Reflective strips: the driver saw the child from far away.','Reflective strips send light straight back to the driver.','Seeing the car\u2019s lights does not mean the driver sees you.','Bright by day, reflective at night.','All 8 sorted: reflectors and lights help at night.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
const SKY={sun:['#7dd3fc','#e0f2fe'],dull:['#94a3b8','#cbd5e1'],night:['#020617','#1e293b']};
function sky(g,W,y0,gy,k){const s=SKY[k];g.fillStyle=s[0];g.fillRect(0,y0,W,gy-y0);g.fillStyle=s[1];g.globalAlpha=.55;g.fillRect(0,y0+(gy-y0)*.55,W,(gy-y0)*.45);g.globalAlpha=1;
 if(k==='night'){g.fillStyle='#e2e8f0';[[.12,.2],[.3,.12],[.55,.25],[.7,.1],[.88,.3]].forEach(([a,b])=>{g.beginPath();g.arc(W*a,y0+(gy-y0)*b,1.6,0,7);g.fill()});g.beginPath();g.arc(W*.82,y0+(gy-y0)*.2,11,0,7);g.fill();g.fillStyle=s[0];g.beginPath();g.arc(W*.82+5,y0+(gy-y0)*.2-3,10,0,7);g.fill()}
 if(k==='sun'){g.fillStyle='#facc15';g.beginPath();g.arc(W*.85,y0+(gy-y0)*.25,16,0,7);g.fill()}
 if(k==='dull'){g.fillStyle='#64748b';[[.2,.25],[.5,.18],[.78,.28]].forEach(([a,b])=>{g.beginPath();g.ellipse(W*a,y0+(gy-y0)*b,34,12,0,0,7);g.fill()});
  g.strokeStyle='#475569';g.lineWidth=1.5;for(let i=0;i<14;i++){const x=(i*53)%W,y=y0+(gy-y0)*(.4+(i%4)*.13);g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+10);g.stroke()}}}
function road(g,W,gy,H,k){const n=k==='night';g.fillStyle=n?'#334155':'#9ca3af';g.fillRect(0,gy,W,12);g.fillStyle=n?'#111827':'#4b5563';g.fillRect(0,gy+12,W,H-gy-12);
 g.fillStyle=n?'#475569':'#f8fafc';for(let x=10;x<W;x+=60)g.fillRect(x,gy+12+(H-gy-12)*.5-2,30,4)}
/* car facing right; (x,y) = front bumper at road level; s = car length */
function car(g,x,y,s,lights){const h=s*.32,top=y-h;if(lights){g.fillStyle='rgba(254,240,138,.9)';g.beginPath();g.arc(x-2,top+h*.42,s*.045,0,7);g.fill()}
 g.fillStyle='#dc2626';rr(g,x-s,top+h*.2,s,h*.62,h*.18);g.fill();g.beginPath();g.moveTo(x-s*.78,top+h*.22);g.lineTo(x-s*.62,top-h*.38);g.lineTo(x-s*.28,top-h*.38);g.lineTo(x-s*.12,top+h*.22);g.closePath();g.fill();
 g.fillStyle='#bae6fd';g.beginPath();g.moveTo(x-s*.43,top+h*.16);g.lineTo(x-s*.43,top-h*.28);g.lineTo(x-s*.3,top-h*.28);g.lineTo(x-s*.19,top+h*.16);g.closePath();g.fill();
 g.fillStyle='#f3d2b3';g.beginPath();g.arc(x-s*.36,top-h*.06,h*.13,0,7);g.fill();
 g.fillStyle='#111827';[x-s*.78,x-s*.24].forEach(cx=>{g.beginPath();g.arc(cx,y-h*.18,h*.2,0,7);g.fill()});g.fillStyle='#9ca3af';[x-s*.78,x-s*.24].forEach(cx=>{g.beginPath();g.arc(cx,y-h*.18,h*.08,0,7);g.fill()})}
/* headlight beam from (x,y) to the right, length L */
function beam(g,x,y,L,a){const gr=g.createLinearGradient(x,0,x+L,0);gr.addColorStop(0,`rgba(254,249,195,${.55*a})`);gr.addColorStop(1,'rgba(254,249,195,0)');g.fillStyle=gr;
 g.beginPath();g.moveTo(x,y-4);g.lineTo(x+L,y-L*.16);g.lineTo(x+L,y+L*.2);g.lineTo(x,y+4);g.closePath();g.fill()}
/* child standing at (x, feet y), height s; vis 0..1 = how much light reaches them; w = one of WEAR (or a pick key) */
function kid(g,x,y,s,w,vis,night,sv){sv=sv==null?vis:sv;const dim=c=>night?FK.mix(c,'#020617',.92-.82*vis):c,u=s/10;
 g.fillStyle=dim('#1e293b');g.fillRect(x-u*1.2,y-u*3.2,u,u*3.2);g.fillRect(x+u*.2,y-u*3.2,u,u*3.2);
 g.fillStyle=dim(w.coat);rr(g,x-u*1.8,y-u*7,u*3.6,u*4.2,u*.9);g.fill();g.fillRect(x-u*2.6,y-u*6.6,u*.9,u*3.2);g.fillRect(x+u*1.7,y-u*6.6,u*.9,u*3.2);
 g.fillStyle=dim('#f3d2b3');g.beginPath();g.arc(x,y-u*8.2,u*1.25,0,7);g.fill();g.fillStyle=dim('#3f2a1d');g.beginPath();g.arc(x,y-u*8.5,u*1.25,Math.PI,0);g.fill();
 if(w.strip){g.fillStyle=night?FK.mix('#475569','#fffbeb',sv):'#cbd5e1';g.fillRect(x-u*1.8,y-u*4.4,u*3.6,u*.55);g.fillRect(x-u*2.6,y-u*4.6,u*.9,u*.5);g.fillRect(x+u*1.7,y-u*4.6,u*.9,u*.5);g.fillRect(x-u*1.2,y-u*1.2,u,u*.45);g.fillRect(x+u*.2,y-u*1.2,u,u*.45);
  if(night&&sv>.3){g.save();g.shadowColor='#fef9c3';g.shadowBlur=16*sv;g.fillRect(x-u*1.8,y-u*4.4,u*3.6,u*.55);g.restore()}}}
function pill(g,text,x,y,col,bg,size){g.font=`800 ${size||14}${F}`;const w=g.measureText(text).width+16,h=(size||14)+12,bx=Math.max(4,Math.min(x-w/2,g.canvas.width/(g.getTransform().a||1)-w-4));
 g.fillStyle=bg;rr(g,bx,y-h/2,w,h,h/2);g.fill();g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,bx+8,y+1);return{x:bx,y:y-h/2,w,h}}
return{WEAR,SAY,RAYS,TIMES,PICKS,WHY,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,sky,road,car,beam,kid,pill}})();
