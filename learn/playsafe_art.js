/* Data and pictures for flagplaysafe (Playing safely at the playground: swings, slides and climbing; Personal & Social,
   ages 4-5). U.S. CPSC Public Playground Safety Handbook (2015): walk wide around moving swings, never close in front of
   or behind them; sit in the swing, one child per seat, hold on with both hands, stop before getting off; on slides wait
   until the child in front has moved away from the bottom, go down sitting up and feet first, one at a time, never climb
   up the sliding surface; remove bike helmets, scarves, necklaces and clothes with drawstrings before playing, because
   they can catch and strangle; metal slides in the sun can burn, so feel them first; report broken equipment to an
   adult. RoSPA play safety advice and Nemours KidsHealth 'Playground Safety' say the same. */
const PYKIT=(()=>{
const INK='#0f172a',CHALK='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#64748b',BLUE='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: three ways to walk past a moving swing to the sandpit; tag 'ok' is the safe way */
const PATHS=[['Right in front of the swing','front'],['Just behind the swing','behind'],['Wide round the side','ok']];
/* scene 2: [card, 0 safe / 1 not safe, reason when put in the wrong box] */
const SEAT=[['Sit down in the middle',0,'Sitting down in the middle is the safe way to swing.'],
 ['Stand up on the seat',1,'Standing on a swing seat is not safe. You can fall off. Sit down.'],
 ['Hold on with both hands',0,'Both hands on the chains keeps you on the seat.'],
 ['Two children on one seat',1,'One child on each seat. Two can bump and fall off.'],
 ['Wait until it stops, then get off',0,'Waiting until the swing stops is safe.'],
 ['Jump off while it moves',1,'Jumping off a moving swing is not safe. Wait until it stops.']];
const SBINS=['Safe','Not safe'];
/* scene 3: two choices at the top of the slide */
const SLIDE=[{say:'Sam is still at the bottom of the slide.',opts:[['Go down now','clear'],['Wait until Sam gets off','ok']]},
 {say:'Sam has moved away. How does Mia go down?',opts:[['Head first, on my tummy','head'],['Sitting up, feet first','ok'],['Standing up','head']]}];
/* scene 4: [thing Mia has on, 0 take off / 1 keep on, reason when wrong] */
const WEAR=[['Bike helmet',0,'helmet'],['Scarf',0,'cords'],['Shoes',1,'Keep your shoes on. They help you grip and keep your feet safe.'],
 ['Necklace',0,'cords'],['Coat with no cords',1,'A coat with no cords or strings is fine to keep on.']];
const WBINS=['Take off','Keep on'];
/* scene 5: after feeling the hot slide, then a broken swing */
const HOT=[{say:'The metal slide is very hot from the sun.',opts:[['Slide down quickly','hot'],['Do not go on it. Tell a grown-up.','ok']]},
 {say:'One swing has a broken chain.',opts:[['Play on it carefully','broken'],['Tell a grown-up','ok'],['Try to fix it','broken']]}];
const ASKS=[{q:'A swing is moving. How do you walk past it?',a:'Wide round the side',o:[['Just behind it','behind'],['Right in front of it','front']]},
 {q:'How do you sit on a swing?',a:'Sit down, both hands on, one child on each seat',o:[['Stand up on the seat','seat'],['Two on one seat, holding on','seat']]},
 {q:'A child is still at the bottom of the slide. What do you do?',a:'Wait until they have got off',o:[['Go now, quickly','clear'],['Shout and go','clear']]},
 {q:'How do you go down a slide?',a:'Sitting up, feet first',o:[['Head first, on my tummy','head'],['Standing up','head']]},
 {q:'How do you get to the top of the slide?',a:'Up the ladder or steps',o:[['Up the slide part','climb'],['Up the outside of the rails','climb']]},
 {q:'You rode your bike to the park. Before you climb, what do you do with your helmet?',a:'Take it off',o:[['Keep it on to keep my head safe','helmet'],['Push it back on my neck','helmet']]},
 {q:'You have a long scarf on. Can you go on the climbing frame?',a:'Take the scarf off first',o:[['Yes, tuck it in a bit','cords'],['Yes, scarves are fine','cords']]},
 {q:'It is a hot, sunny day. What do you do before you go down a metal slide?',a:'Feel it with my hand first',o:[['Nothing, slides are never hot','hot'],['Go down fast so it does not burn','hot']]},
 {q:'A step on the climbing frame is broken. What do you do?',a:'Tell a grown-up',o:[['Climb round it','broken'],['Jump over it','broken']]}];
const INTRO=['Mia wants to get to the sandpit. The swing is moving. Drag Mia to the safe way past, or tap a way.',
 'How do you play on a swing? Put each card in the right box.',
 'Mia is at the top of the slide. Choose what she does, one step at a time.',
 'Mia rode her bike here. Before she climbs, what comes off and what stays on? Put each thing in a box.',
 'It is a hot, sunny day. Drag the hand onto the slide to feel it. Then choose what to do.'];
const ALT=['A swing moving back and forth, Mia on the left, the sandpit on the right, and three ways past.',
 'Six swing cards and two boxes: safe and not safe.',
 'A slide with Mia at the top and Sam sitting at the bottom.',
 'Mia in a bike helmet, scarf, necklace, shoes and a coat, and two boxes: take off and keep on.',
 'A metal slide in the hot sun, a hand to drag onto it, and a swing with a broken chain.'];
const DONE=['Wide round the side: a moving swing comes back fast, in front and behind.',
 'Sit down in the middle, both hands on, one child on a seat, and wait until it stops.',
 'Wait until the bottom is clear, then go down sitting up, feet first.',
 'Helmet, scarf and necklace off: they can catch. Shoes and coat stay on.',
 'A hot slide can burn, and broken things are for a grown-up to sort out.'];
const rr=(g,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const pen=(g,c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* a child with feet at (x,y), height s; o: sit (bool), helmet, scarf, necklace, shoes, coat (bools), shirt colour */
function child(g,x,y,s,o){o=o||{};const u=s/10,top=y-(o.sit?7:10)*u,hy=top+1.6*u,body=o.coat?'#0e7490':(o.shirt||'#db2777');g.save();
 if(o.sit){pen(g,'#334155',1.1*u,[[x-.6*u,y-3*u],[x+2.6*u,y-3*u],[x+2.8*u,y-.4*u]]);if(o.shoes!==false)dot(g,x+3.1*u,y-.3*u,.6*u,'#111827')}
 else{pen(g,'#334155',1.1*u,[[x-.8*u,y-4*u],[x-.9*u,y-.5*u]]);pen(g,'#334155',1.1*u,[[x+.8*u,y-4*u],[x+.9*u,y-.5*u]]);if(o.shoes!==false){dot(g,x-1.1*u,y-.4*u,.65*u,'#111827');dot(g,x+1.1*u,y-.4*u,.65*u,'#111827')}}
 g.fillStyle=body;rr(g,x-2*u,hy+1.6*u,4*u,(o.sit?3.2:4.4)*u,1.1*u);g.fill();
 pen(g,body,.9*u,[[x-1.8*u,hy+2.4*u],[x-2.8*u,hy+(o.arms?0:4.2)*u]]);pen(g,body,.9*u,[[x+1.8*u,hy+2.4*u],[x+2.8*u,hy+(o.arms?0:4.2)*u]]);
 dot(g,x,hy,1.6*u,'#f2c9a0');dot(g,x-.55*u,hy-.1*u,.22*u,INK);dot(g,x+.55*u,hy-.1*u,.22*u,INK);
 g.strokeStyle=INK;g.lineWidth=.2*u;g.beginPath();g.arc(x,hy+.35*u,.7*u,.3,Math.PI-.3);g.stroke();
 if(o.helmet){g.fillStyle='#f59e0b';g.beginPath();g.arc(x,hy-.3*u,1.95*u,Math.PI,0);g.fill();pen(g,'#78350f',.2*u,[[x-1.5*u,hy],[x,hy+1.7*u],[x+1.5*u,hy]])}
 else dot(g,x,hy-1.1*u,1.2*u,'#422006');
 if(o.scarf){pen(g,'#7c3aed',.8*u,[[x-1.4*u,hy+1.6*u],[x+1.4*u,hy+1.6*u]]);pen(g,'#7c3aed',.7*u,[[x+1*u,hy+1.8*u],[x+1.6*u,hy+4.8*u]])}
 if(o.necklace){g.strokeStyle='#ca8a04';g.lineWidth=.25*u;g.beginPath();g.arc(x,hy+1.6*u,1.2*u,.2,Math.PI-.2);g.stroke();dot(g,x,hy+2.8*u,.35*u,'#ca8a04')}
 g.restore();return{head:{x,y:hy},top}}
/* a swing frame of width w, height h with feet at y; a = swing angle in radians; kid draws a child on the seat */
function swing(g,x,y,w,h,a,o){o=o||{};const px=x+w/2,py=y-h,L=h*.78;pen(g,'#475569',Math.max(3,w*.035),[[x,y],[x+w*.2,py],[x+w*.8,py],[x+w,y]]);
 const sx=px+Math.sin(a)*L,sy=py+Math.cos(a)*L;pen(g,o.broken?'#94a3b8':'#334155',2,[[px-6,py],[sx-10,sy]]);
 if(o.broken){pen(g,'#334155',2,[[px+6,py],[px+6+Math.sin(a)*L*.45,py+L*.45]]);g.save();g.translate(sx,sy);g.rotate(.5);g.fillStyle='#b45309';rr(g,-w*.11,-4,w*.22,8,3);g.fill();g.restore();return{x:sx,y:sy}}
 pen(g,'#334155',2,[[px+6,py],[sx+10,sy]]);g.fillStyle='#b45309';rr(g,sx-w*.12,sy-4,w*.24,8,3);g.fill();
 if(o.kid)child(g,sx,sy+h*.18,h*.34,{sit:1,arms:1,shirt:'#2563eb'});return{x:sx,y:sy}}
/* a slide: ladder at the left, chute down to the right; hot tints it red */
function slide(g,x,y,w,h,hot){const tx=x+w*.25,ty=y-h;pen(g,'#475569',3,[[x,y],[tx-w*.06,ty]]);pen(g,'#475569',3,[[x+w*.16,y],[tx+w*.04,ty]]);
 for(let k=1;k<6;k++){const f=k/6;pen(g,'#475569',2,[[x+(tx-w*.06-x)*f,y-h*f],[x+w*.16+(tx+w*.04-x-w*.16)*f,y-h*f]])}
 g.fillStyle=hot?'#dc2626':'#94a3b8';g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(x+w*.62,ty+h*.2,x+w*.84,y-h*.12);g.lineTo(x+w,y-h*.1);g.lineTo(x+w,y-h*.02);g.lineTo(x+w*.84,y-h*.02);g.quadraticCurveTo(x+w*.58,ty+h*.34,tx,ty+h*.14);g.closePath();g.fill();
 g.fillStyle='#475569';rr(g,tx-w*.08,ty-4,w*.16,8,3);g.fill();return{top:{x:tx,y:ty},end:{x:x+w*.94,y:y-h*.08}}}
function sun(g,x,y,r){g.save();g.strokeStyle='#f59e0b';g.lineWidth=Math.max(2,r*.12);for(let k=0;k<8;k++){const t=k*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(t)*r*1.25,y+Math.sin(t)*r*1.25);g.lineTo(x+Math.cos(t)*r*1.7,y+Math.sin(t)*r*1.7);g.stroke()}dot(g,x,y,r,'#fbbf24');g.restore()}
function hand(g,x,y,s){g.save();g.fillStyle='#f2c9a0';g.strokeStyle='#92400e';g.lineWidth=1.5;rr(g,x-s*.35,y-s*.2,s*.7,s*.6,s*.18);g.fill();g.stroke();
 for(let k=0;k<4;k++){rr(g,x-s*.33+k*s*.17,y-s*.55,s*.14,s*.42,s*.07);g.fill();g.stroke()}g.restore()}
function sandpit(g,x,y,w,h){g.fillStyle='#fde68a';rr(g,x,y-h,w,h,h*.4);g.fill();g.strokeStyle='#b45309';g.lineWidth=2;g.stroke();g.fillStyle='#dc2626';rr(g,x+w*.6,y-h*.8,w*.2,h*.45,3);g.fill()}
return{INK,CHALK,YES,NO,LINE,BLUE,FACE,PATHS,SEAT,SBINS,SLIDE,WEAR,WBINS,HOT,ASKS,INTRO,ALT,DONE,rr,wrap,dot,pen,child,swing,slide,sun,hand,sandpit}})();
