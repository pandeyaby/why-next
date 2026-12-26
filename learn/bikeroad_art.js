/* Data for flagbikeroad (Riding a bike on the road: look behind, ride out from the edge, signal and turn; Personal &
   Social, Responsible Decision-Making, ages 8-10). Road skills from Bikeability Level 2 (DfT 2019 National Standard for
   Cycle Training; Bikeability Trust activity templates 14-16, 2023-2024) and The Highway Code rules 59-82: ride on the
   same side as the traffic and the same way, never facing it; ride about a metre out from the kerb (secondary
   position), out of the gutter; take the middle of the lane (primary position) at junctions and where it is too narrow
   for a car to pass safely; pass parked cars a door's width away; look behind on seeing a junction and before moving
   out; signal with the arm on the side you are turning to if someone needs to know, then both hands back on the
   handlebars; last look over the shoulder just before the turn; never ride up the inside of a lorry or bus at a
   junction. The pictures show a country that drives on the left (UK) except where a road is labelled otherwise. */
const BIKEKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],road:['#4b5563','#374151'],line:['#ffffff','#e5e7eb'],
 verge:['#4d7c0f','#365314'],kerb:['#d1d5db','#9ca3af'],car:['#2563eb','#60a5fa'],car2:['#b91c1c','#f87171'],glass:['#bfdbfe','#1e3a8a'],
 bike:['#f59e0b','#fbbf24'],rider:['#7c3aed','#c4b5fd'],skin:['#f5c7a1','#e7b48f'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],
 zone:['#fef3c7','#422006'],yes:['#166534','#86efac'],no:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: which lane? left = cars drive on the left, so the left lane goes the same way as you (up the screen) */
const ROADS=[{where:'A road in the UK',left:true},{where:'A road in France',left:false},{where:'A road in Ireland',left:true},{where:'A road in the USA',left:false}];
/* scene 1: where in the lane? zone 0 gutter, 1 about a metre out (secondary), 2 middle of the lane (primary) */
const ZONES=['In the gutter','About 1 m out','Middle of the lane'];
const SITS=[{t:'A quiet, straight road. Cars can pass you safely.',a:1,ico:'straight',why:'About a metre out: drivers see you, and you miss the drains.'},
 {t:'You are coming up to a junction.',a:2,ico:'junction',why:'Take the middle of the lane, so drivers see you and do not squeeze past as you turn.'},
 {t:'The road gets narrow. A car could not pass you safely.',a:2,ico:'narrow',why:'Take the middle of the lane, so nobody tries to squeeze past where there is no room.'},
 {t:'Cars are parked along the edge of the road.',a:2,ico:'parked',why:'Ride a car door\'s width away from parked cars, in case a door opens.'}];
/* scene 2: a left turn into a side road, in order. why = what to say if this card is tapped too early */
const ORDER=[{t:'Look behind',why:'Look behind first, as soon as you see the junction. You need to know who is there.'},
 {t:'Move out to the middle of the lane',why:'Look behind before you move out. Then move to the middle of the lane.'},
 {t:'Signal left, if someone needs to know',why:'Get into position first, then signal so others know you will turn.'},
 {t:'Both hands back on the bars',why:'The hand goes back on the bars after the signal, before the turn.'},
 {t:'Last look over your left shoulder',why:'The last look comes just before the turn, with both hands on the bars.'},
 {t:'Turn',why:'Not yet! Look, move out, signal, both hands, last look, and then turn.'}];
const SHUFFLE=[3,0,5,2,4,1];
/* scene 3: which arm? */
const TURNS=['left','right','right','left'];
/* scene 4: safe or not? [card, safe?, why] */
const CARDS=[['Riding up the inside of a lorry at a junction',0,'The driver may not see you, and a turning lorry can crush you. Wait behind it.'],
 ['Passing parked cars a door\'s width away',1,'A door could open at any moment. A door\'s width keeps you clear.'],
 ['Riding in the gutter over the drains',0,'Drains and bits of glass are there, and drivers squeeze past. Ride about a metre out.'],
 ['Looking behind before you move out',1,'You need to know who is behind you before you move.'],
 ['Riding towards the cars coming the other way',0,'Never ride facing the traffic. Go the same way as the cars.'],
 ['Taking the middle of the lane at a junction',1,'Drivers can see you and cannot squeeze past as you turn.'],
 ['Turning with one hand still out',0,'You need both hands to steer and brake in a turn.'],
 ['A last look over your shoulder just before you turn',1,'It checks that nobody has come up beside you.']];
const HEAD=['Which lane? Tap where you will ride.','Where in the lane? Drag the bike.','Turning left: tap the steps in order.','Which arm? Tap the arm to signal.','Safe or not safe? Sort the cards.'];
const DONE=['Ride on the same side as the cars, going the same way.','About 1 m out on a quiet road. Middle of the lane when it is not safe to pass.','Look, move out, signal, both hands, last look, turn.','Point with the arm on the side you are turning to.','You can spot safe and risky riding.'];
const SAY=['A road seen from above. The bike is going up the road. Tap the lane you should ride in, or use the buttons.',
 'One side of the road, seen from above, with the kerb on the left. Drag the bike across the lane, or use the buttons, to pick where to ride.',
 'You will turn left into a side road. Tap the six steps in the right order.',
 'A rider seen from behind. Tap the arm that shows which way you will turn.',
 'Put each card in Safe or Not safe. Drag the card, or tap a box.'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'In the UK, cars drive on the left. Which side do you ride on?',a:'The left, the same way as the cars',o:[['The right, facing the cars','facing'],['Either side is fine','either']]},
 {q:'Where do you ride on a quiet, straight road?',a:'About a metre out from the kerb',o:[['In the gutter, by the drains','gutter'],['On the white line in the middle','centre']]},
 {q:'When do you first look behind before a turn?',a:'As soon as I see the junction ahead',o:[['Just as I turn','late'],['I do not need to look','nolook']]},
 {q:'You will turn right. Which arm do you signal with?',a:'My right arm',o:[['My left arm','arm'],['Both arms','both']]},
 {q:'A lorry is waiting to turn left at a junction. What do you do?',a:'Wait behind it',o:[['Ride up the inside past it','lorry'],['Ride next to its door','lorry']]},
 {q:'Why do you put both hands back on the bars before you turn?',a:'To steer and brake safely',o:[['So nobody sees you','hands'],['Signals are not allowed','hands']]}];
return{TONE,FONT,ROADS,ZONES,SITS,ORDER,SHUFFLE,TURNS,CARDS,HEAD,DONE,SAY,QS}})();
