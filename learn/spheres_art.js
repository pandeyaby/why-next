/* Data for flagspheres (Earth's four spheres; Science, ages 10-11, NGSS 5-ESS2-1): colours, the four spheres, the
   things to sort, the two-sphere events, the mountain heights for the rain-shadow model, the cleared-hill chain, the
   water drop's trip, scene text and challenge questions. NGSS ESS2.A: the geosphere is solid and molten rock, soil
   and sediments; the hydrosphere is water and ice; the atmosphere is air; the biosphere is living things, including
   humans; mountain ranges change winds and clouds. Rain shadow: Pacific air rises over the Olympic Mountains and the
   Hoh Rain Forest gets about 140 inches (3.6 m) of rain a year, while Sequim, on the far side, gets about 16 inches
   (0.4 m) (US National Park Service, Olympic National Park). */
const ESKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd'],
 geo:['#92400e','#fdba74'],hydro:['#1d4ed8','#93c5fd'],atmo:['#0e7490','#67e8f9'],bio:['#15803d','#86efac'],
 sea:['#bfdbfe','#1e3a8a'],land:['#d6b48a','#57391f'],air:['#e0f2fe','#0c1e33'],rain:['#2563eb','#93c5fd'],cloud:['#94a3b8','#cbd5e1']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the four spheres: [name, what it is, emoji, colour key] */
const SPH=[['Geosphere','rock, soil and land','\u26F0\uFE0F','geo'],['Hydrosphere','water and ice','\u{1F4A7}','hydro'],['Atmosphere','air','\u{1F4A8}','atmo'],['Biosphere','living things','\u{1F331}','bio']];
/* things to sort: [name, emoji, sphere, slip line if put in the wrong box] */
const THINGS=[['A mountain','\u26F0\uFE0F',0,''],['The ocean','\u{1F30A}',1,''],['The wind','\u{1F4A8}',2,''],['An oak tree','\u{1F333}',3,''],
 ['Glacier ice','\u{1F9CA}',1,'Ice is frozen water, so a glacier is part of the hydrosphere, not the rock.'],
 ['You','\u{1F9D2}',3,'People are living things, so you are part of the biosphere, like every plant and animal.'],
 ['Cloud drops','\u2601\uFE0F',1,'A cloud floats in the air, but it is made of tiny drops of water. The drops are hydrosphere.'],
 ['Sand on a beach','\u{1F3D6}\uFE0F',0,'Sand is tiny bits of broken rock, so it is geosphere, even when the sea wets it.']];
/* events: [what happens, the two spheres, why] */
const EVENTS=[['Rain wears away a rocky hill',[2,0],'Rain falls from the air (atmosphere) and wears the rock (geosphere).'],
 ['Tree roots crack a rock',[3,0],'Roots are part of a living tree (biosphere); they split the rock (geosphere).'],
 ['The Sun warms the sea and water rises as vapour',[1,2],'Sea water (hydrosphere) turns to vapour and joins the air (atmosphere).'],
 ['Waves wear a cliff into sand',[1,0],'Waves are sea water (hydrosphere); the cliff and sand are rock (geosphere).'],
 ['Plants give out oxygen into the air',[3,2],'Plants are alive (biosphere) and add oxygen to the air (atmosphere).']];
/* mountain heights in the rain-shadow model: [name, peak as a share of the land height, rain on the sea side, rain on the far side] in buckets of 0-5 */
const HILLS=[['Flat land',.05,2,2],['A low hill',.3,3,2],['A tall mountain',.62,4,1],['A very tall mountain',.88,5,0]];
/* the cleared-hill chain, in order: [what happens, from sphere, to sphere] */
const CHAIN=[['People cut down the trees on a hill',3,3],['Rain falls on the bare hill and washes the soil away',2,0],['The mud runs into the river',0,1],['Muddy water blocks light and clogs the fish\u2019s gills',1,3]];
/* the water drop's trip: [where it goes, sphere, why] */
const TRIP=[['The drop starts in the ocean',1,'It is sea water, so it is in the hydrosphere.'],['The Sun warms it and it rises as vapour',2,'Vapour is in the air: the atmosphere.'],['It falls as rain and soaks into the soil on a hill',0,'The soil is part of the geosphere.'],['A plant\u2019s roots drink it up',3,'The plant is alive: the biosphere.'],['A leaf breathes it out as vapour again',2,'Back into the air: the atmosphere. The trip never ends.']];
const HEAD=['Drag each card to its sphere, or tap a box.','Which two spheres meet? Tap two spheres for each event.','Drag the top of the mountain up or down. Watch where the rain falls.','Trees on a hill are cut down. Tap what happens next, in order.','Follow the water drop. Tap the sphere it goes into next.'];
const TELL=['A card to sort and four boxes: Geosphere, Hydrosphere, Atmosphere and Biosphere.','An event card and four sphere buttons. Pick the two spheres that meet.','Sea on the left, wet wind blowing in, a mountain in the middle and land on the far side, with rain bars on both sides.','Four cards about a cleared hill. Tap them in the order they happen.','A water drop in the ocean and four sphere buttons. Tap where it goes next.'];
const WON=['Rock and sand: geosphere. Sea, ice and cloud drops: hydrosphere. Wind: atmosphere. Trees and you: biosphere.','Every event joins two spheres: one changes the other.','A tall mountain pushes wet air up, so it rains on the sea side. The far side stays dry: a rain shadow.','A change in one sphere ripples on: trees, then soil, then river, then fish.','One drop of water visits all four spheres, again and again.'];
const QS=[{q:'Which sphere is a glacier part of?',a:'Hydrosphere',o:[['Geosphere','iceRock'],['Atmosphere','cold']]},
 {q:'Which sphere are people part of?',a:'Biosphere',o:[['None: people are separate','human'],['Geosphere','land']]},
 {q:'Waves wear away a cliff. Which two spheres meet?',a:'Hydrosphere and geosphere',o:[['Only the geosphere','oneSphere'],['Atmosphere and biosphere','wrongPair']]},
 {q:'Wet sea air meets a tall mountain. Where does most rain fall?',a:'On the sea side, as the air goes up',o:[['On the far side','farSide'],['The same on both sides','even']]},
 {q:'A cloud is made of tiny drops of...',a:'Water, so the drops are hydrosphere',o:[['Smoke, so they are atmosphere','smoke'],['Rock dust, so they are geosphere','land']]},
 {q:'Trees on a hill are cut down. What can happen to the river?',a:'Soil washes in and makes it muddy',o:[['Nothing: rivers are a different sphere','separate'],['It gets cleaner','cleaner']]},
 {q:'Roots crack a rock. Which sphere is changing the geosphere?',a:'Biosphere',o:[['Atmosphere','wrongPair'],['Nothing: rocks never change','rockFixed']]}];
function slipFor(tag){let m='Name what each thing is made of: rock, water, air or living.';
 if(tag==='iceRock')m='A glacier is hard like rock, but it is frozen water. Water and ice are the hydrosphere.';
 if(tag==='cold')m='Cold air sits above it, but the glacier itself is ice: frozen water, so hydrosphere.';
 if(tag==='human')m='People are living things. The biosphere is every living thing, people included.';
 if(tag==='land')m='Ask what it is made of. Living things are biosphere; drops of water are hydrosphere.';
 if(tag==='oneSphere')m='The cliff changes, but the waves did it. Waves are sea water, so two spheres meet.';
 if(tag==='wrongPair')m='Find the two things that touch: is each one rock, water, air or alive?';
 if(tag==='farSide')m='The air drops its rain as it rises up the sea side. By the far side it is dry: a rain shadow.';
 if(tag==='even')m='The mountain pushes the air up and it cools, so rain falls on the way up. The far side gets less.';
 if(tag==='smoke')m='Clouds form when water vapour cools into tiny drops. The drops are water: hydrosphere.';
 if(tag==='separate')m='The spheres are joined. Rain washes soil off the bare hill and into the river.';
 if(tag==='cleaner')m='Roots held the soil. Without them rain carries mud into the river, so it gets muddier.';
 if(tag==='rockFixed')m='Rocks change slowly all the time. Here living roots push into a crack and split it.';
 return m}
return{PAL,FACE,SPH,THINGS,EVENTS,HILLS,CHAIN,TRIP,HEAD,TELL,WON,QS,slipFor}})();
