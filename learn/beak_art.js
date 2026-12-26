/* Data and drawing for flagbeak (Bird beaks: the shape fits the food; Science, ages 5-6): colours, the beak shapes,
   the foods, what happens when each beak tries each food, scene text and challenge questions. Beak jobs follow the
   classroom 'bird beak buffet' (tools as model beaks) and field guides: finches crack seeds with short, thick,
   cone beaks; hummingbirds reach nectar with long, thin beaks; eagles and owls tear meat with hooked beaks; ducks
   sieve food from water with wide, flat bills edged with comb-like plates (lamellae); woodpeckers drill wood with
   strong, pointed beaks; herons grab fish with long dagger beaks; curlews probe mud for worms with long, curved
   beaks. */
const BEAKKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],aimbg:['#dbeafe','#172554'],
 head:['#fde68a','#ca8a04'],eye:['#1e293b','#0b1220'],beak:['#ea580c','#fb923c'],beakline:['#7c2d12','#fed7aa']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* beak shapes: [key, short name, what it looks like] */
const SHAPES={cone:['short, thick beak','short, thick and strong'],sip:['long, thin beak','long and thin, like a straw'],hook:['hooked beak','sharp, with a hook at the tip'],
 bill:['wide, flat bill','wide and flat, like a scoop'],drill:['pointed beak','strong and pointed, like a chisel'],spear:['dagger beak','long and sharp, like a dagger'],probe:['curved beak','long, thin and curved']};
/* foods: [key, name, emoji] */
const FOODS={seed:['hard seeds','\u{1F330}'],nectar:['nectar in a flower','\u{1F33A}'],meat:['meat','\u{1F356}'],pond:['tiny food in pond water','\u{1F4A7}'],
 bug:['bugs inside wood','\u{1FAB5}'],fish:['fish','\u{1F41F}'],worm:['worms deep in mud','\u{1FAB1}']};
const FITS={cone:'seed',sip:'nectar',hook:'meat',bill:'pond',drill:'bug',spear:'fish',probe:'worm'};
/* birds: [name, beak shape, what the beak does] */
const BIRDS=[['Finch','cone','cracks open hard seeds'],['Hummingbird','sip','reaches deep into flowers to sip nectar'],['Eagle','hook','tears meat into bites'],['Duck','bill','sieves tiny food out of pond water']];
const MYSTERY=[['Woodpecker','drill',['bug','seed','nectar']],['Heron','spear',['fish','seed','nectar']],['Curlew','probe',['worm','meat','seed']]];
/* why a beak does or does not work on a food (buffet scene) */
const WHY={cone:{seed:'Crack! The short, thick beak is strong enough to crack the seed.',nectar:'The short beak cannot reach the nectar deep in the flower.',meat:'The short beak can pinch, but it has no hook to tear the meat.',pond:'The thin cone lets the water and tiny food run out.'},
 sip:{seed:'The thin beak is too weak. It cannot crack the hard seed.',nectar:'Yes! The long, thin beak reaches deep into the flower to sip.',meat:'The thin beak cannot tear meat. It just pokes it.',pond:'The thin beak cannot scoop. The tiny food slips past.'},
 hook:{seed:'The big hook is clumsy. The tiny seed rolls away.',nectar:'The hook is too short and wide to reach inside the flower.',meat:'Rip! The sharp hook tears the meat into bites.',pond:'The hook cannot scoop or sieve water.'},
 bill:{seed:'The flat bill is not strong enough to crack the seed.',nectar:'The wide bill will not fit inside the flower.',meat:'The flat bill cannot tear meat.',pond:'Yes! The wide, flat bill scoops water and sieves out the tiny food.'}};
/* build-a-beak: the three choices and the beaks they make */
const PARTS=[['Length',['Short','Long']],['Width',['Thick','Thin']],['Tip',['Straight','Hooked']]];
const BUILD=[['seed',[0,0,0]],['nectar',[1,1,0]],['meat',[0,0,1]]];
const HEAD=['Tap each bird. Look at its beak.','Pick a beak. Then tap a food to try it.','Drag each bird to the food its beak fits.','A new bird! Look at its beak. What does it eat?','Build a beak for the food.'];
const TELL=['Four birds: a finch, a hummingbird, an eagle and a duck, each with a different beak.','Four beaks to pick from and four foods: seeds, nectar, meat and pond water.','A bird card on top and four food boxes.','A new bird with its beak, and three foods to pick from.','A beak you can change: short or long, thick or thin, straight or hooked.'];
const WON=['Four birds, four beaks, four jobs: crack, sip, tear and sieve.','Each beak was good at one food. No beak was best for every food.','Look at the beak to find the food.','The beak tells you the food: drill for bugs, dagger for fish, curve for worms.','Short and thick cracks, long and thin sips, and a hook tears.'];
const QS=[{q:'A bird has a short, thick, strong beak. What does it eat?',a:'Hard seeds',o:[['Nectar in flowers','sip'],['Fish','spear']]},
 {q:'A bird has a long, thin beak. What does it eat?',a:'Nectar in flowers',o:[['Hard seeds','cone'],['Meat','hook']]},
 {q:'Which beak tears meat?',a:'A sharp, hooked beak',o:[['A long, thin beak','sip'],['A wide, flat bill','bill']]},
 {q:'A duck dips its wide, flat bill in the pond. What is it doing?',a:'Sieving tiny food from the water',o:[['Cracking seeds','cone'],['Drinking nectar','sip']]},
 {q:'Is one beak best for every food?',a:'No, each beak fits its own food',o:[['Yes, the biggest beak','big'],['Yes, the longest beak','big']]},
 {q:'A hummingbird wants to eat a hard nut. Can it grow a new beak?',a:'No, it eats what its beak fits',o:[['Yes, if it tries hard','swap'],['Yes, by next day','swap']]},
 {q:'A bird has a long, curved beak and walks on mud. What does it eat?',a:'Worms deep in the mud',o:[['Meat','hook'],['Hard seeds','cone']]}];
function slipFor(tag){let m='Look at the beak shape. It tells you the food.';
 if(tag==='sip')m='A long, thin beak sips nectar. It is too weak to crack seeds or tear meat.';
 if(tag==='cone')m='A short, thick beak cracks seeds. It is too short to reach into flowers.';
 if(tag==='hook')m='A hooked beak tears meat. It is not for seeds or nectar.';
 if(tag==='bill')m='A wide, flat bill sieves food from water. It cannot tear meat.';
 if(tag==='spear')m='A dagger beak grabs fish. This beak is a different shape.';
 if(tag==='big')m='Big or long does not mean best. Each beak shape fits its own food.';
 if(tag==='swap')m='A bird cannot change its beak. It eats the food its beak fits.';
 return m}
/* shape numbers for the drawing: [length, thickness, hook, curve, flat] as multiples of the head radius */
const GEOM={cone:[.62,.62,0,0,0],sip:[2.1,.14,0,0,0],hook:[.85,.66,1,0,0],bill:[1.05,.42,0,0,1],drill:[1.15,.34,0,0,0],spear:[1.7,.26,0,0,0],probe:[1.9,.16,0,1,0]};
function partsGeom(p){return[p[0]?1.8:.66,p[1]?.16:.6,p[2],0,0]}
/* draw a bird head facing right at (x,y), radius r, beak geometry gm */
function head(k,x,y,r,gm,col){const [len,th,hook,curve,flat]=gm,bx=x+r*.86,L=len*r,T=th*r;
 k.save();k.lineJoin='round';k.fillStyle=col('beak');k.strokeStyle=col('beakline');k.lineWidth=2;k.beginPath();
 if(flat){k.moveTo(bx,y-T/2);k.lineTo(bx+L-T/2,y-T/2);k.arc(bx+L-T/2,y,T/2,-Math.PI/2,Math.PI/2);k.lineTo(bx,y+T/2)}
 else if(curve){k.moveTo(bx,y-T);k.quadraticCurveTo(bx+L*.7,y-T*.6,bx+L,y+L*.45);k.quadraticCurveTo(bx+L*.6,y+T*.8,bx,y+T)}
 else if(hook){k.moveTo(bx,y-T/2);k.quadraticCurveTo(bx+L*1.05,y-T*.75,bx+L*.92,y+T*.95);k.quadraticCurveTo(bx+L*.84,y+T*.42,bx+L*.62,y+T*.3);k.lineTo(bx,y+T/2)}
 else{k.moveTo(bx,y-T/2);k.lineTo(bx+L,y);k.lineTo(bx,y+T/2)}
 k.closePath();k.fill();k.stroke();k.beginPath();k.arc(x,y,r,0,7);k.fillStyle=col('head');k.fill();k.strokeStyle=col('edge');k.lineWidth=2;k.stroke();
 k.beginPath();k.arc(x+r*.38,y-r*.28,r*.14,0,7);k.fillStyle=col('eye');k.fill();k.beginPath();k.arc(x+r*.42,y-r*.33,r*.05,0,7);k.fillStyle='#ffffff';k.fill();k.restore()}
return{PAL,FACE,SHAPES,FOODS,FITS,BIRDS,MYSTERY,WHY,PARTS,BUILD,HEAD,TELL,WON,QS,slipFor,GEOM,partsGeom,head}})();
