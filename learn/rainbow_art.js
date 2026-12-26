/* Data for flagrainbow (Rainbows: the sun behind you, the rain in front; Science, Waves, Light & Sound, ages 4-6).
   Facts follow the Met Office ('Rainbows: optical wonders'; Met Office for Schools 'I can make a rainbow'): a rainbow
   needs sunlight and water drops at once, with the sun behind the viewer and the drops in front; each drop bends the
   light, reflects it off its back and bends it again, which spreads white sunlight into colours. Royal Meteorological
   Society (MetMatters, 28 April 2020) and Bureau of Meteorology (Ask BOM, 2016, updated 2019): the bow sits about 42
   degrees from the point opposite the sun, so the sun must be lower than about 42 degrees to see one from the ground
   (morning or late afternoon; in a summer midday the sun is too high); each viewer sees their own bow, so its end can
   never be reached. Primary bow: red outside, violet inside (Stull, Practical Meteorology, 22.2). Sun heights used
   here: morning 20 degrees, summer midday 60 degrees, late afternoon 25 degrees (UK summer: midday about 62 degrees). */
const RBKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],sky:['#e0f2fe','#0b1530'],ground:['#bbf7d0','#14361f'],line:['#166534','#4ade80'],
 card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],sun:['#f59e0b','#fbbf24'],sunrim:['#b45309','#fde68a'],cloud:['#94a3b8','#475569'],rain:['#1d4ed8','#93c5fd'],
 mark:['#7c3aed','#c4b5fd'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],skin:['#d6a77a','#c08a5b'],coat:['#be123c','#fb7185']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the bow, outside to inside: [name, light theme fill, dark theme fill] (fills are pictures; the name is always written too) */
const BANDS=[['red','#dc2626','#f87171'],['orange','#ea580c','#fb923c'],['yellow','#eab308','#fde047'],['green','#16a34a','#4ade80'],
 ['blue','#2563eb','#60a5fa'],['indigo','#4338ca','#818cf8'],['violet','#7e22ce','#c084fc']];
/* scene 0: weather to try; [key, sun on, rain on, what happens] */
const WEATHER=[['sun',1,0,'Sun but no rain. No rainbow: there are no drops for the light to go through.'],
 ['rain',0,1,'Rain but no sun. No rainbow: there is no sunlight to shine through the drops.'],
 ['both',1,1,'Sun and rain at the same time. A rainbow!']];
/* scene 2: times of day; [key, label, sun height in degrees] */
const TIMES=[['morning','Morning',20],['midday','Summer midday',60],['evening','Late afternoon',25]];
const HEAD=['Tap the sun and the rain cloud to turn them on and off. When do you see a rainbow?',
 'Mia looks at the rain. Drag the sun in front of her, then behind her.',
 'The sun is behind Mia. Tap a time of day and watch how high the sun goes.',
 'Build the rainbow from the top down. Drag a colour onto the rainbow, or tap it.',
 'Walk Mia towards the rainbow. Does she get any closer?'];
const TELL=['A sky with the sun and a rain cloud, and Mia standing on the grass.',
 'Mia faces a rain cloud. The sun can go in front of her, by the rain, or behind her back.',
 'Mia with her back to the sun and rain in front. Three times of day: morning, summer midday and late afternoon.',
 'An empty rainbow with seven stripes and seven colour cards: red, orange, yellow, green, blue, indigo and violet.',
 'Mia, three trees and a rainbow far away. A walk button moves Mia past the trees.'];
const WON=['A rainbow needs sun and rain at the same time.','The sun must be behind you and the rain in front of you.',
 'A low sun makes a rainbow: morning or late afternoon. A high summer sun makes it hide below the ground.',
 'The colours always go in the same order: red at the top, then orange, yellow, green, blue, indigo and violet.',
 'Mia walked past three trees and the rainbow stayed just as far away. A rainbow is light, so you can never reach its end.'];
const QS=[{q:'Mia sees rain, but the sun is hidden behind thick clouds. Can she see a rainbow?',a:'No: a rainbow needs sun and rain at the same time',o:[['Yes: rain makes rainbows','rainonly'],['Yes, if she waits until night','night']]},
 {q:'To see a rainbow, where should the sun be?',a:'Behind you',o:[['In front of you, next to the rain','front'],['Right above your head','overhead']]},
 {q:'Which colour is on the outside, at the top of a rainbow?',a:'Red',o:[['Violet (purple)','violet'],['Green','middle']]},
 {q:'When are you most likely to see a rainbow?',a:'Morning or late afternoon, when the sun is low',o:[['Summer midday, when the sun is highest','midday'],['At night, in the dark','night']]},
 {q:'Leo runs towards a rainbow. What happens?',a:'It moves with him, so he never reaches the end',o:[['He reaches the end of it','reach'],['It stays still and he walks under it','still']]},
 {q:'You want to make a rainbow in the garden. What do you need?',a:'Sunshine behind you and spray from a hose',o:[['Spray from a hose on a cloudy day','rainonly'],['A sunny sky and no water','sunonly']]},
 {q:'In a rainbow, which colour comes just after red?',a:'Orange',o:[['Green','order'],['Violet','violet']]}];
return{HUE,FONT,BANDS,WEATHER,TIMES,HEAD,TELL,WON,QS}})();
