/* Data for flagbackup (Driveways and car parks: a reversing car cannot see you; Personal & Social, Responsible
   Decision-Making, ages 6-7): colours, the four cars, the spots behind a car the driver cannot see, the places to wave
   goodbye, the car-park routes, the play-place cards, step text and challenge questions. Sources: Kidsafe QLD
   (look for reversing lights, listen for engines, stay away from moving cars, never play near cars or on driveways,
   wave goodbye from a safe place); Kidsafe SA and Kidsafe VIC (Supervise, Separate, See; a large blind space behind
   every car, in some cars up to 15 m, and cameras or sensors do not replace holding a child close); RoSPA 'Child on
   the Drive!'. Slips it targets: 'if I can see the car, the driver can see me'; 'a parked car will not move'; 'the
   camera will spot me'; 'the driveway is a fine place to play or to wave goodbye'; 'I can fetch a ball from under a
   car'; 'I can run ahead or cut between cars in a car park'. */
const BKKIT=(()=>{
const COL={ink:['#0f172a','#f8fafc'],soft:['#334155','#cbd5e1'],sky:['#eff6ff','#0b1220'],card:['#ffffff','#1e293b'],rim:['#64748b','#94a3b8'],
 ok:['#047857','#6ee7b7'],okbg:['#d1fae5','#064e3b'],no:['#b91c1c','#fca5a5'],nobg:['#fee2e2','#450a0a'],car:['#2563eb','#3b82f6'],glass:['#bfdbfe','#1e3a8a'],
 tar:['#cbd5e1','#334155'],grass:['#bbf7d0','#14532d'],path:['#e7e5e4','#57534e'],blind:['rgba(185,28,28,.22)','rgba(252,165,165,.25)'],walk:['#86efac','#166534']};
const FONT='px ui-rounded,system-ui,-apple-system,Segoe UI,sans-serif',EMOJI='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif';
/* step 1: four cars. clue: what you can see or hear; move: could it go any second? */
const CARS=[{k:'driver',n:1,driver:1,move:1,t:'A driver is inside'},{k:'empty',n:2,move:0,t:'Nobody inside, no lights, no sound'},
 {k:'lights',n:3,lights:1,move:1,t:'White lights at the back'},{k:'engine',n:4,puff:1,move:1,t:'The engine is on: brrm!'}];
/* step 2: spots behind a car, 3 across and 3 down, numbered 1-9. The driver cannot see the hidden ones. */
const HIDE=[1,2,3,5,8];
const SPOTS=[1,2,3,4,5,6,7,8,9];
const NEED=3;
/* step 3: places to wave goodbye. x,y,w,h are fractions of the map. */
const PLACES=[{k:'door',t:'Doorstep with Grandma',ok:1,x:.02,y:.32,w:.44,h:.2},{k:'garden',t:'Garden, gate shut',ok:1,x:.02,y:.55,w:.44,h:.27},
 {k:'behind',t:'Behind the car',x:.52,y:.46,w:.46,h:.36},{k:'path',t:'Footpath',x:.02,y:.85,w:.96,h:.13}];
/* step 4: car-park routes to the shop */
const ROUTES=[{k:'side',t:'Along the side path, holding hands',ok:1},{k:'between',t:'Between the parked cars'},{k:'run',t:'Run ahead across the car park'}];
/* step 5: play place or not? [card, 0 play place, 1 not a play place, why] */
const CARDS=[['The garden with the gate shut',0,'A shut gate keeps play away from cars.'],['The driveway',1,'A driveway is a small road for cars.'],
 ['The park playground',0,'Playgrounds are made for play.'],['Behind a parked car',1,'A driver cannot see you there.'],
 ['The car park',1,'Cars back out of spaces all the time.'],['The living room',0,'Inside, away from cars.']];
const BINS=['A play place','Not a play place'];
const TXT=['Cars can go backwards too. Look and listen. White lights at the back, an engine sound or a driver inside mean a car may move.',
 'Mia is small. The driver sits up high and looks back. Behind a car is a big space the driver cannot see, even with a camera.',
 'Mum is going to work. Mia wants to wave bye-bye. Where is a safe place to wave?',
 'In a car park, cars back out of spaces. Hold hands with your grown-up. Walk along the side path to the shop.',
 'Driveways and car parks are for cars. Where is a good place to play?'];
const DESC=['Four cars on a street, numbered 1 to 4. Tap each car that might move, or use the buttons.',
 'A car seen from above, backing out. Behind it are 9 spots. Drag Mia to a spot, or use the number buttons, and look in the driver\u2019s mirror.',
 'A map: a house with a doorstep, a garden with a gate, a driveway with a car, and a footpath. Drag Mia to a safe place, or use the buttons.',
 'A car park with parked cars, a lane, a side path and a shop. Drag Mia to Mum to hold hands, then pick a way to the shop.',
 'A card and two boxes: A play place, and Not a play place. Drag the card to a box, or use the buttons.'];
const DONE=['White lights, an engine sound or a driver inside: that car may move. Step away.','The driver could not see Mia in that big space behind the car.',
 'Safe! Mia waves from a safe place while the car backs out.','Hand in hand, along the side path, all the way to the shop.','Play where there are no cars. Driveways and car parks are for cars.'];
const QS=[{q:'A car has white lights on at the back. What might it do?',a:'Go backwards',o:[['Stay still all day','lights'],['Nothing, lights are just for fun','lights']]},
 {q:'You can see a car. Can the driver always see you?',a:'No: a driver may not see a small child',o:[['Yes, always','see'],['Yes, the car has a camera','camera']]},
 {q:'Dad is driving off to work. Where do you wave bye-bye?',a:'On the doorstep with a grown-up',o:[['Behind the car','wave'],['On the driveway','wave']]},
 {q:'Your ball rolls under a parked car. What do you do?',a:'Ask a grown-up to get it',o:[['Crawl under to get it','ball'],['Go behind the car to look','ball']]},
 {q:'Where is a good place to play?',a:'In the garden with the gate shut',o:[['On the driveway','play'],['In the car park','play']]},
 {q:'You are in a car park with Mum. How do you walk?',a:'Hold hands and walk along the side',o:[['Run ahead to the shop','run'],['Walk behind the parked cars','between']]}];
return{COL,FONT,EMOJI,CARS,HIDE,SPOTS,NEED,PLACES,ROUTES,CARDS,BINS,TXT,DESC,DONE,QS}})();
