/* Data for flagdry (Wet things dry: where does the water go?; Science, Matter & Materials, ages 3-4).
   Wet things get dry because the water goes into the air, in bits too small to see (early evaporation). They dry
   faster in the sun (warmer), in the wind (moving air carries the damp air away) and spread out flat (more of the
   wet surface meets the air) than in the shade, in still air or bunched up in a heap. Shut in a bag or a box with a
   lid they stay wet: the air inside soon holds all the water it can. An open dish of water goes down day by day; a
   dish with a lid keeps its water. A cold lid held over warm water gets little drops: the water that went into the
   air turns back into drops on the cold surface (condensation). Young children often say the water just disappears,
   soaks in, or is taken by the sun before they say it goes into the air: Russell, Harlen and Watt 1989, International
   Journal of Science Education 11(5): 566-576; Bar and Galili 1994, IJSE 16(2): 157-174. Curriculum: DfE Development
   Matters 2021, 3 and 4-year-olds: 'Talk about the differences between materials and changes they notice'. */
const DRYKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],sky:['#e0f2fe','#0c4a6e'],shade:['#e5e7eb','#334155'],
 sun:['#d97706','#fbbf24'],leaf:['#15803d','#4ade80'],wood:['#92400e','#d97706'],line:['#475569','#cbd5e1'],cloth:['#7c3aed','#c4b5fd'],
 wet:['#3b0764','#ede9fe'],drop:['#1d4ed8','#93c5fd'],water:['#3b82f6','#2563eb'],bag:['#4b5563','#9ca3af'],glass:['#94a3b8','#64748b'],
 pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],lid:['#0e7490','#67e8f9'],warm:['#dc2626','#f87171']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: where each wet sock can go. rate = how much drier it gets each hour (1 is soaking wet, 0 is dry) */
const PLACES=[{k:'sun',name:'in the sun',btn:'Hang a sock in the sun',rate:.5,slip:''},
 {k:'shade',name:'in the shade',btn:'Hang a sock in the shade',rate:.2,slip:'Not the shade sock: feel it, it is still wet. The warm sun dries things faster than the shade.'},
 {k:'bag',name:'in the bag',btn:'Put a sock in the bag',rate:0,slip:'The sock in the bag is still soaking! Shut in a bag, the water cannot get out into the air.'}];
/* scene 1: two races. Do the change first (act), then wait. a is the one we change, and it dries first */
const PAIRS=[{a:'spread-out towel',b:'towel in a heap',act:'Spread one towel on the line',did:'Spread out on the line! The other towel stays in a heap. Now wait.',
  first:'First spread one towel out: drag it up to the line, or tap it.',ka:'towel',kb:'heap',ra:.5,rb:.15,
  slip:'The heap is still wet inside. Spread out, all of the towel meets the air, so the water gets out faster.'},
 {a:'painting in the wind',b:'painting in still air',act:'Turn on the fan',did:'The fan blows wind on one painting. The other is in still air. Now wait.',
  first:'First turn on the fan: tap the fan, or tap the painting next to it.',ka:'paint',kb:'paint',ra:.5,rb:.2,
  slip:'Still air dries slowly. The wind blows the damp air away, so the painting in the wind dries faster.'}];
/* scenes 2 and 3: answer choices [text, slip tag]; the first one is right */
const DISH=[['Into the air','ok'],['It just vanished','gone'],['The dish drank it','drank']];
const LID=[['From the warm water','ok'],['From the lid','lid'],['From the rain','rain2']];
/* scene 4: [card, 0 dries fast, 1 dries slowly or stays wet] */
const SORT=[['Wet socks on a sunny washing line',0],['A wet towel left in a heap',1],['Swimming things shut in a bag',1],['Washing on a windy day',0],
 ['A wet coat in a dark cupboard',1],['A puddle on a hot sunny day',0],['A wet sponge in a box with a lid',1],['A wet painting by a sunny window',0]];
const HEAD=['Hang each wet sock: in the sun, in the shade, in the bag. Drag a sock, or tap a place. Then wait.',
 'Make one thing dry faster. Then wait, and tap the one that dried first.',
 'Two dishes of water on a sunny window. Put the lid on one. Then wait a day at a time.',
 'A bowl of warm water. Hold a cold lid over it, then wait and look under the lid.',
 'Does it dry fast, or slowly? Drag the card into a box, or tap a box.'];
const SAY=['A basket with three wet socks, and three places: a washing line in the sun, a line in the shade, and a bag.',
 'Two wet things side by side. One can be changed to help it dry.',
 'Two dishes full of water on a sunny window sill, and a lid next to them.',
 'A bowl of warm water and a cold lid next to it.',
 'A card that says where a wet thing is, and two boxes: Dries fast and Dries slowly.'];
const DONE=['The sock in the sun dried first. The sock in the bag stayed wet.',
 'Spread out and in the wind, wet things dry faster.',
 'The water in the open dish went into the air. The lid kept the other dish full.',
 'The water from the warm bowl went into the air. On the cold lid it made drops again.',
 'Sun, wind and spreading out dry things fast. A heap, a bag or a dark cupboard is slow.'];
/* the dish and lid scenes: what we say after each wait */
const WAITSAY={hour:n=>`${n} hour${n>1?'s':''} later. Look at the drops: which one is getting dry? Wait again.`,
 day:n=>`Day ${n}: the water in the open dish went down a little. The pen line shows where it was. Wait another day.`,
 dayend:'Day 3: the open dish has much less water. The dish with the lid is still full. Where did the water go?',
 lidwait:'Wait a little more. Look under the lid.',lidend:'Look! Little drops under the cold lid. Where did they come from?',
 askfirst:'Now tap the one that dried first.',askpick:'Now pick an answer.',
 first0:'First hang all three socks: drag each one, or tap a place.',first2:'First put the lid on one dish: drag it, or tap a dish.',first3:'First hold the cold lid over the bowl: drag it, or tap the bowl.'};
/* challenge: picture, question, right answer, wrong options [text, slip tag] */
const QS=[{pic:'sun',q:'One wet sock is in the sun, one is in the shade. Which dries first?',a:'The one in the sun',o:[['The one in the shade','shade'],['They dry together','same']]},
 {pic:'heap',q:'How can you make a wet towel dry faster?',a:'Spread it out on the line',o:[['Fold it up in a heap','heap'],['Put it in a bag','bag']]},
 {pic:'bag',q:'Wet swimming things stay shut in a bag all day. What are they like?',a:'Still wet',o:[['Dry','bagdry'],['Gone','gone']]},
 {pic:'puddle',q:'After the rain there is a puddle. The sun comes out. Where does the water go?',a:'Into the air',o:[['It just vanishes','gone'],['Up into the sun','tosun']]},
 {pic:'wind',q:'Which day is best for drying the washing?',a:'A sunny, windy day',o:[['A cold day with no wind','still'],['A rainy day','rain']]},
 {pic:'lid',q:'A cold lid over warm water gets little drops. Where did the drops come from?',a:'From the warm water',o:[['From the lid','lid'],['From the rain','rain2']]},
 {pic:'dish',q:'An open dish of water sits on a sunny window for 3 days. What happens?',a:'The water goes down',o:[['It stays full','full'],['The water goes up','up']]},
 {pic:'paint',q:'Mia paints with water on a sunny wall. What happens to her picture?',a:'It dries and fades away',o:[['It stays wet for ever','forever'],['It gets wetter','wetter']]}];
/* challenge feedback for the other slips (the lab writes the gone, shade and heap messages itself) */
const WHY={same:'Not together. The warm sun dries the sock faster than the shade.',bag:'In a bag the water cannot get out, so the towel stays wet.',
 bagdry:'Shut in a bag, the water cannot get out into the air. They stay wet.',tosun:'The sun warms the water, but the water does not go to the sun. It goes into the air all around us.',
 still:'With no sun and no wind, washing dries slowly. Sun and wind dry it fast.',rain:'Rain makes washing wetter! Sun and wind dry it.',
 lid:'The lid was dry before. The water came up from the warm bowl, into the air, and made drops on the cold lid.',rain2:'There is no rain inside. The drops came from the warm water, through the air.',
 full:'The open dish loses water every day. It goes into the air.',up:'Nothing adds water to the dish. The water goes down, because it goes into the air.',
 forever:'A thin wet picture in the sun dries fast. The water goes into the air.',wetter:'Nobody adds water, so it cannot get wetter. It dries as the water goes into the air.',drank:'A dish cannot drink. The water went into the air: the dish with a lid kept its water.'};
const SORTED=['Dries fast: in the sun, in the wind, spread out flat.','Dries slowly: in a heap, in the dark. In a bag or a box with a lid it stays wet.'];
/* drawing: drops under a wet thing (more drops, wetter), a cloth thing by kind, and the sun. k = canvas context, col = colour picker */
const ART={drops(k,col,x,y,wet,s){const n=Math.ceil(wet*3);k.fillStyle=col('drop');for(let i=0;i<n;i++){const dx=x+(i-(n-1)/2)*s*.7,dy=y+(i%2)*s*.35;k.beginPath();k.moveTo(dx,dy-s*.28);k.quadraticCurveTo(dx+s*.2,dy,dx,dy+s*.14);k.quadraticCurveTo(dx-s*.2,dy,dx,dy-s*.28);k.fill()}},
 cloth(k,col,mix,kind,x,y,s,wet){const c=mix(col('cloth'),col('wet'),Math.min(1,wet)*.6);k.fillStyle=c;k.strokeStyle=col('ink');k.lineWidth=1.5;
  if(kind==='sock'){k.beginPath();k.moveTo(x-s*.35,y-s*.9);k.lineTo(x+s*.25,y-s*.9);k.lineTo(x+s*.25,y+s*.2);k.lineTo(x+s*.75,y+s*.45);k.lineTo(x+s*.6,y+s*.9);k.lineTo(x-s*.35,y+s*.6);k.closePath();k.fill();k.stroke();return y+s*.9}
  if(kind==='towel'){k.fillRect(x-s*1.3,y-s*.8,s*2.6,s*1.6);k.strokeRect(x-s*1.3,y-s*.8,s*2.6,s*1.6);return y+s*.8}
  if(kind==='heap'){k.beginPath();k.ellipse(x,y+s*.45,s*1.05,s*.45,0,0,7);k.fill();k.stroke();k.beginPath();k.ellipse(x-s*.1,y+s*.05,s*.7,s*.32,.2,0,7);k.fill();k.stroke();return y+s*.9}
  k.fillStyle=col('card');k.fillRect(x-s*1.1,y-s*.85,s*2.2,s*1.5);k.strokeRect(x-s*1.1,y-s*.85,s*2.2,s*1.5);k.fillStyle=c;k.beginPath();k.arc(x-s*.3,y-s*.15,s*.4,0,7);k.fill();k.fillRect(x+s*.05,y-s*.05,s*.7,s*.4);return y+s*.65},
 sun(k,col,x,y,r){k.fillStyle=col('sun');k.beginPath();k.arc(x,y,r,0,7);k.fill();k.strokeStyle=col('sun');k.lineWidth=2.5;for(let a=0;a<8;a++){const u=a*Math.PI/4;k.beginPath();k.moveTo(x+Math.cos(u)*r*1.3,y+Math.sin(u)*r*1.3);k.lineTo(x+Math.cos(u)*r*1.75,y+Math.sin(u)*r*1.75);k.stroke()}}};
return {TONE,FONT,PLACES,PAIRS,DISH,LID,SORT,HEAD,SAY,DONE,WAITSAY,QS,WHY,SORTED,ART}})();
