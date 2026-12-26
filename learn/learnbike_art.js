/* Data for flaglearnbike (Learning to ride a bike: push, glide, balance, then pedal; Personal & Social Development,
   Responsible Decision-Making, ages 6-7).
   Learn to ride by learning to balance first: on a balance bike, or a bike with the pedals taken off, sit with both
   feet flat on the ground, push with the feet, then lift both feet and glide. Look ahead, not down at the front wheel,
   and make small steering moves to stay up. When gliding is easy, put the pedals on and pedal, one pedal up to start.
   Learn the brake and practise stopping. Wear a helmet that fits, and ride away from roads and car parks, with a
   grown-up. Bikeability Balance (learn to ride: balance before pedals); DfE (2013) National Curriculum PE Key Stage 1. */
const RIDEKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],sky:['#dbeafe','#1e293b'],grass:['#86efac','#14532d'],
 path:['#e5e7eb','#475569'],road:['#4b5563','#334155'],line:['#f8fafc','#e2e8f0'],frame:['#be123c','#fb7185'],wheel:['#1f2937','#0b1120'],
 spoke:['#9ca3af','#cbd5e1'],shirt:['#1d4ed8','#60a5fa'],skin:['#fcd9b6','#f5c9a0'],helmet:['#0f766e','#2dd4bf'],pick:['#6d28d9','#c4b5fd'],
 pickbg:['#f5f3ff','#2e1065'],cone:['#c2410c','#fb923c'],car:['#1e40af','#93c5fd'],tree:['#15803d','#4ade80'],trunk:['#78350f','#b45309']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* step 0: where to learn, and the helmet */
const PLACES=[{k:'road',t:'On the road',ok:false,why:'Cars drive on the road. Learn where there are no cars.'},
 {k:'park',t:'In the park',ok:true,why:'Yes! The park has no cars. A grown-up stays near.'},
 {k:'carpark',t:'In the car park',ok:false,why:'Cars move and reverse in a car park. A driver may not see you.'}];
/* step 1: push, push, glide (feet: down = pushing, up = gliding) */
const MOVES=[{k:'push',t:'Push with feet'},{k:'glide',t:'Feet up: glide'},{k:'pedal',t:'Pedal'}];
const PLAN=['push','push','glide','glide'];
/* step 2: look ahead and steer a little */
const LOOKS=[{k:'ahead',t:'Look ahead',ok:true},{k:'down',t:'Look down at the wheel',ok:false}];
const STEERS=[{k:'small',t:'Turn a little',ok:true},{k:'big',t:'Turn a lot',ok:false},{k:'none',t:'Hold stiff',ok:false}];
/* step 3: balance first, then pedals: put the cards in order */
const ORDER=[{k:'sit',t:'Sit, feet flat'},{k:'push',t:'Push with feet'},{k:'glide',t:'Glide, feet up'},{k:'pedal',t:'Put pedals on and pedal'}];
/* step 4: stop with the brake before the cone */
/* step 5: Bo the puppet says things; a = true if Bo is right */
const BO=[{s:'Put the pedals on first, then learn to balance.',a:false,why:'Balance comes first. Push and glide with no pedals, then add the pedals.'},
 {s:'Look down at the front wheel to keep my balance.',a:false,why:'Look ahead, not down. Looking down makes you wobble.'},
 {s:'Push with my feet, then lift both feet and glide.',a:true,why:'Yes! Push, then glide with both feet up. That is how you learn balance.'},
 {s:'A car park is a good place to learn, because it is flat.',a:false,why:'Cars move and reverse in a car park. Learn in the park, away from cars.'},
 {s:'I learn the brake and practise stopping before I ride faster.',a:true,why:'Yes! Know how to stop before you ride faster.'}];
const HEAD=['Get ready: helmet on, safe place','Push, then glide','Look ahead and steer a little','Balance first, then pedals','Stop with the brake','Is Bo right?'];
const DONE=['Helmet on, and a safe place to learn.','Push, push, glide, glide: you are balancing!','Look ahead and steer a little to stay up.','Balance first, then pedals.','You stopped before the cone with the brake.','You can learn to ride: balance first, then pedals.'];
const SAY=['Drag the helmet onto the rider, or tap it. Then pick a safe place to learn to ride.',
 'Make the bike go: push with your feet, then lift both feet and glide. Drag the bike forward, or tap the move buttons.',
 'Pick where to look. Then pick how to steer to stay up.',
 'Put the four steps in order. Drag a card up or down, or use the Move up and Move down buttons. Then tap Check the order.',
 'Drag the brake lever, or tap Squeeze the brake, to stop before the cone.',
 'Bo the puppet says something about learning to ride. Is Bo right?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'What do you learn first when you learn to ride a bike?',a:'Balance: push and glide',o:[['Pedalling fast','pedals'],['Looking down at the wheel','down']]},
 {q:'Where should you look while you ride?',a:'Ahead, where you are going',o:[['Down at the front wheel','down'],['Down at your feet','down']]},
 {q:'Where is a safe place to learn to ride?',a:'In the park, with a grown-up',o:[['On the road','place'],['In the car park','place']]},
 {q:'You can glide with both feet up. What comes next?',a:'Put the pedals on and pedal',o:[['Ride on the road','road'],['Take the helmet off','helmet']]},
 {q:'How do you stop the bike?',a:'Squeeze the brake',o:[['Drag your feet on the ground while going fast','brake'],['Turn the handlebars hard','brake']]},
 {q:'How do you steer to stay up?',a:'Turn the handlebars a little',o:[['Turn the handlebars a lot','steer'],['Hold the handlebars stiff and never turn','steer']]}];
return{TONE,FONT,PLACES,MOVES,PLAN,LOOKS,STEERS,ORDER,BO,HEAD,DONE,SAY,QS}})();
