/* Data and pictures for flagbulb (Seeds and bulbs; Science, plants, ages 4-6). A bulb (onion, garlic, daffodil, tulip)
   is a short, flat stem (the basal plate) with thick, fleshy leaves wrapped round a bud; the fleshy leaves store food.
   Roots grow from the flat base and the shoot from the pointed tip, so a bulb is planted tip up, about two to three
   times as deep as it is tall (RHS). The stored food lets an onion sprout in a dark cupboard (the shoot is pale without
   light) and lets daffodils flower early in spring. After flowering the green leaves make food that refills the bulb:
   the RHS advises leaving daffodil leaves for at least six weeks, because cutting them early gives a small bulb that
   may not flower the next year. A seed is made by a flower and holds a tiny plant with a small store of food. National
   Curriculum Year 2 plants: 'observe and describe how seeds and bulbs grow into mature plants'. */
const BULBKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: parts of a cut onion to find, in order */
const PARTS=[{k:'layers',say:'the food layers'},{k:'base',say:'the flat base'},{k:'tip',say:'the pointed tip'}];
/* scene 2: each bulb arrives turned by rot quarter-turns (0 = tip up) */
const PLANT=[{k:'daffodil',name:'daffodil bulb',rot:2},{k:'tulip',name:'tulip bulb',rot:1},{k:'garlic',name:'garlic bulb',rot:3}];
/* scene 4: the year for a daffodil; 'choice' is where the leaves are cut or left */
const YEAR=['Autumn: plant the bulb','Winter: roots grow','Early spring: leaves and a flower','The flower has died','Summer: the bulb rests','Next spring'];
/* scene 5: seed or bulb? bin 0 = seed, 1 = bulb */
const SORT=[{k:'bean',name:'Bean',bin:0},{k:'onion',name:'Onion',bin:1},{k:'acorn',name:'Acorn',bin:0},{k:'tulip',name:'Tulip bulb',bin:1},{k:'sunflower',name:'Sunflower seed',bin:0},{k:'garlic',name:'Garlic',bin:1}];
const WHY_SORT={bean:'A bean is a seed. A flower made it, and a tiny plant is inside with a small lunch.',acorn:'An acorn is big, but it is a seed. An oak flower made it, and a tiny oak plant is inside.',sunflower:'A sunflower seed is a seed. The big flower head made hundreds of them.',
 onion:'An onion is a bulb. Cut it and you see thick layers full of food.',tulip:'A tulip bulb is a bulb: thick food layers round a bud, with a flat base for roots.',garlic:'Garlic is a bulb. Each clove is a thick leaf full of food, and it can grow a new bulb.'};
const ASKS=[{q:'What are the rings inside a cut onion?',a:'Thick leaves full of food',o:[['Roots','root'],['Seeds','seed']]},
 {q:'Which way up do you plant a bulb?',a:'Pointed tip up, flat base down',o:[['Flat base up','upside'],['Any way: it does not matter at all','any']]},
 {q:'An onion sits in a dark cupboard for three weeks. What happens?',a:'It grows a pale shoot, using its own food',o:[['Nothing: it needs light to start','light'],['It turns into a seed','seed']]},
 {q:'A daffodil flower has died. What should you do with the green leaves?',a:'Leave them, so they make food for next year',o:[['Cut them off now','cut'],['Pull the bulb up','pull']]},
 {q:'Is an acorn a seed or a bulb?',a:'A seed: an oak flower made it',o:[['A bulb, because it is big','big'],['A bulb, because it is brown','big']]},
 {q:'Where do the roots of a bulb grow from?',a:'The flat base',o:[['The pointed tip','upside'],['The middle of the layers','root']]},
 {q:'Why can daffodils flower so early in spring?',a:'The bulb has food stored from last year',o:[['They grow fast from seed every spring','seed'],['They do not need any food','light']]}];
const INTRO=['This is an onion. An onion is a bulb. Cut it in half: drag across it, or tap Cut. Then find the parts you are asked for.',
 'Each bulb comes out of the bag the wrong way. Tap it to turn it. When the pointed tip is up, drag it into the hole, or tap Plant.',
 'Put an onion in a dark cupboard. Move the weeks on: drag along the week bar, or tap the button. Watch the onion.',
 'Follow a daffodil through the year. Tap Next season. When the flower dies, you choose what to do with the leaves.',
 'Is it a seed or a bulb? Drag each one into a box, or tap it and then a box.'];
const ALT=['A brown onion with a pointed tip at the top and a flat base with little roots at the bottom.',
 'A hole in the soil and a bulb lying the wrong way up beside it.',
 'A dark cupboard with an onion on a shelf and a bar for the weeks.',
 'A daffodil bulb under the soil, with a bar showing the seasons of the year.',
 'Six things to sort: a bean, an onion, an acorn, a tulip bulb, a sunflower seed and garlic, and two boxes: Seed and Bulb.'];
const DONE=['A bulb is a short flat stem with thick leaves wrapped round it. The leaves are full of food.','Tip up, every time: roots grow down from the flat base and the shoot grows up from the tip.','No light, but the onion still grew a shoot, using food from its layers. It went pale and the onion went soft.','You left the leaves, so they made food that went back into the bulb. Next spring: a big flower!','Seeds are made by flowers and have a small lunch. Bulbs are whole small plants with a big store of food.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const SKIN={onion:['#c2763b','#7c2d12'],daffodil:['#b98a4a','#78350f'],tulip:['#8a4b2a','#431407'],garlic:['#f5f5f4','#a8a29e']};
/* teardrop outline of a bulb, tip at (0,-h/2), flat base at y=+h/2, scaled by k for the inner rings */
function drop(g,h,k){const w=h*.46*k,b=h/2,t=-h/2+h*(1-k)*.42;g.beginPath();g.moveTo(-w*.42,b*k+h*(1-k)*.06);
 g.bezierCurveTo(-w*1.25,b*.55*k,-w*1.05,-h*.1,0,t);g.bezierCurveTo(w*1.05,-h*.1,w*1.25,b*.55*k,w*.42,b*k+h*(1-k)*.06);g.closePath()}
/* a bulb centred at (x,y), h tall; o = {rot (quarter turns), cut, roots 0-1, shoot 0-1, pale, shrink 0-1, hi (part to ring)} */
function bulb(g,kind,x,y,h,o){o=o||{};const [skin,dark]=SKIN[kind]||SKIN.onion,s=1-(o.shrink||0)*.3;g.save();g.translate(x,y);g.rotate((o.rot||0)*Math.PI/2);g.scale(s,s);
 if(o.roots){g.strokeStyle='#d6d3d1';g.lineWidth=Math.max(1.5,h*.02);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*h*.05,h*.5);g.quadraticCurveTo(i*h*.09,h*(.5+.2*o.roots),i*h*.12,h*(.5+.42*o.roots));g.stroke()}}
 if(o.shoot){g.fillStyle=o.pale?'#fde68a':'#4d7c0f';g.beginPath();g.moveTo(-h*.06,-h*.42);g.quadraticCurveTo(-h*.04,-h*(.45+.5*o.shoot),0,-h*(.46+.62*o.shoot));g.quadraticCurveTo(h*.04,-h*(.45+.5*o.shoot),h*.06,-h*.42);g.fill()}
 if(o.cut){g.fillStyle='#fef9c3';drop(g,h,1);g.fill();g.strokeStyle=dark;g.lineWidth=Math.max(2,h*.03);g.stroke();g.strokeStyle='#d97706';g.lineWidth=Math.max(1.5,h*.018);
  [.82,.64,.46].forEach(k=>{drop(g,h,k);g.stroke()});g.fillStyle='#65a30d';drop(g,h,.26);g.fill();
  g.fillStyle='#a16207';g.fillRect(-h*.2,h*.42,h*.4,h*.08)}
 else{g.fillStyle=kind==='garlic'?'#fafaf9':skin;drop(g,h,1);g.fill();g.strokeStyle=dark;g.lineWidth=Math.max(1.5,h*.025);g.stroke();
  g.strokeStyle=kind==='garlic'?'#c084fc':dark;g.lineWidth=Math.max(1,h*.012);[-.5,0,.5].forEach(d=>{g.beginPath();g.moveTo(d*h*.18,h*.46);g.quadraticCurveTo(d*h*.42,0,0,-h*.44);g.stroke()});
  g.fillStyle='#a16207';g.fillRect(-h*.17,h*.44,h*.34,h*.06)}
 if(o.hi){g.strokeStyle=o.hiBad?BAD:OK;g.lineWidth=Math.max(3,h*.04);g.beginPath();const P=spot(o.hi,h);g.arc(P.x,P.y,P.r,0,7);g.stroke()}
 g.restore()}
/* where each part sits on an upright bulb h tall, relative to its centre */
function spot(k,h){return k==='tip'?{x:0,y:-h*.42,r:h*.14}:k==='base'?{x:0,y:h*.47,r:h*.13}:{x:-h*.16,y:h*.06,r:h*.14}}
/* a daffodil above ground: stage 0 none, 1 leaves, 2 leaves and flower, 3 leaves and dead flower, 4 yellow leaves */
function daffodil(g,x,ground,h,stage){if(!stage)return;const lc=stage===4?'#ca8a04':'#4d7c0f';g.fillStyle=lc;
 [-1,1].forEach(d=>{g.beginPath();g.moveTo(x+d*h*.03,ground);g.quadraticCurveTo(x+d*h*.18,ground-h*.4,x+d*h*.12,ground-h*.7);g.quadraticCurveTo(x+d*h*.1,ground-h*.4,x-d*h*.02,ground);g.fill()});
 if(stage<2||stage===4)return;g.strokeStyle='#4d7c0f';g.lineWidth=Math.max(2,h*.03);g.beginPath();g.moveTo(x,ground);g.lineTo(x,ground-h*.85);g.stroke();
 const fx=x+h*.08,fy=ground-h*.86;if(stage===3){g.fillStyle='#a16207';g.beginPath();g.ellipse(fx,fy+h*.04,h*.05,h*.09,.3,0,7);g.fill();return}
 g.fillStyle='#facc15';for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.ellipse(fx+Math.cos(a)*h*.08,fy+Math.sin(a)*h*.08,h*.08,h*.045,a,0,7);g.fill()}
 g.fillStyle='#f97316';g.beginPath();g.arc(fx,fy,h*.055,0,7);g.fill()}
/* seeds for the sorter */
function seed(g,k,x,y,s){g.save();const u=s/10;
 if(k==='bean'){g.fillStyle='#b45309';g.beginPath();g.ellipse(x,y,3.6*u,2.4*u,0,0,7);g.fill();g.fillStyle='#fde68a';g.beginPath();g.ellipse(x,y-1.6*u,1*u,.4*u,0,0,7);g.fill()}
 if(k==='acorn'){g.fillStyle='#a16207';g.beginPath();g.ellipse(x,y+1*u,2.6*u,3.2*u,0,0,7);g.fill();g.fillStyle='#78350f';g.beginPath();g.ellipse(x,y-1.6*u,3.2*u,1.7*u,0,Math.PI,0);g.fill();g.fillRect(x-.3*u,y-4.4*u,.6*u,1.4*u)}
 if(k==='sunflower'){g.fillStyle='#1c1917';g.beginPath();g.ellipse(x,y,1.8*u,3.8*u,0,0,7);g.fill();g.strokeStyle='#a8a29e';g.lineWidth=Math.max(1.5,.35*u);g.stroke();g.strokeStyle='#e7e5e4';g.lineWidth=Math.max(1,.4*u);[-.8,0,.8].forEach(d=>{g.beginPath();g.moveTo(x+d*u,y-3*u);g.lineTo(x+d*u,y+3*u);g.stroke()})}
 g.restore()}
function thing(g,k,x,y,s){if(SKIN[k])bulb(g,k,x,y,s*.85,{roots:.25});else seed(g,k,x,y,s)}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,PARTS,PLANT,YEAR,SORT,WHY_SORT,ASKS,INTRO,ALT,DONE,path,wrap,bulb,spot,daffodil,thing}})();
