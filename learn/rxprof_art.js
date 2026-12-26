/* Data for flagrxprof (Reaction profiles and activation energy; Science, ages 15-17): colours, the energy scale,
   the build targets, the arrow-placing profile, the catalyst profile, three profiles to read and compare, scene text
   and challenge questions with the reply to each wrong answer. Sources: AQA GCSE Chemistry 8462 specification
   4.5.1.2 (reaction profiles) and 4.6.1.4 (catalysts); OCR Gateway C3.2; NGSS HS-PS1-4. Energies in kJ/mol. */
const RPKIT=(()=>{
const INK={fg:['#0f172a','#e5e7eb'],dim:['#475569','#a8b3c4'],grid:['#e2e8f0','#1f2a3a'],page:['#ffffff','#0b1220'],panel:['#f8fafc','#111a2b'],
 curve:['#7c2d12','#fdba74'],cat:['#0e7490','#67e8f9'],ea:['#6d28d9','#c4b5fd'],dh:['#be123c','#fda4af'],
 yes:['#166534','#86efac'],yesbg:['#dcfce7','#123b25'],no:['#b91c1c','#fca5a5'],nobg:['#fee2e2','#3f0d0d'],sel:['#1d4ed8','#93c5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif',TOPE=300,SNAP=10;
/* build scenes: fixed reactants R; target products Q and peak P; starting Q and P; exo (true) or endo */
const BUILD=[{R:150,Q:60,P:210,q0:200,p0:250,exo:true},{R:100,Q:150,P:220,q0:60,p0:160,exo:false}];
/* arrow scene: one endothermic profile; the levels a learner can start or end an arrow on */
const ARROWS={R:80,P:230,Q:140},LEVELS=['zero','reactants','products','peak'];
/* catalyst scene: the uncatalysed profile and the catalysed peak to reach */
const CAT={R:150,P:250,Q:70,goal:190};
/* read scene: three profiles and three questions [question, right profile, reply for each wrong profile] */
const TRIO=[{n:'A',R:200,P:260,Q:60},{n:'B',R:80,P:220,Q:150},{n:'C',R:180,P:290,Q:120}];
const READQ=[['Which reaction is endothermic?',1,{0:'A\'s products are below its reactants, so energy is given out: A is exothermic.',2:'C\'s products are below its reactants too: C is exothermic.'}],
 ['Which reaction has the largest activation energy?',1,{0:'A\'s hump is only 260 − 200 = 60 kJ/mol above its reactants.',2:'C has the highest peak on the axis, but Ea is measured from its own reactants: 290 − 180 = 110. B\'s is 220 − 80 = 140.'}],
 ['At the same temperature, which reaction is likely to be fastest?',0,{1:'B has the largest Ea, so the fewest collisions have enough energy: it is the slowest.',2:'A large ΔH does not make a reaction fast. The rate depends on the hump: A has the smallest Ea, 60 kJ/mol.'}]];
const AIMS=['Drag the products line and the peak (or use the buttons) to draw an exothermic profile with Ea = 60 kJ/mol and ΔH = −90 kJ/mol.',
 'Draw the two arrows. Tap the level each arrow starts from, then the level it ends at.',
 'Now draw an endothermic profile: ΔH = +50 kJ/mol and Ea = 120 kJ/mol.',
 'Add a catalyst. Drag the catalysed peak down until Ea is 40 kJ/mol.',
 'Three reactions, A, B and C, drawn on the same energy scale. Answer the question by tapping a profile.'];
const ALT=['An energy axis from 0 to 300 kJ/mol. Reactants at 150 on the left, a hump, and a products line on the right that you can move.',
 'An endothermic profile: reactants at 80, peak at 230, products at 140 kJ/mol, with tappable levels for zero, reactants, products and peak.',
 'An energy axis. Reactants at 100 on the left, a hump, and a products line on the right that you can move.',
 'An exothermic profile with reactants at 150, peak at 250 and products at 70 kJ/mol, and a second, catalysed hump you can lower.',
 'Three small reaction profiles, A, B and C, side by side on the same energy scale.'];
const DONE=['Exothermic: products below reactants. Ea is measured up from the reactants to the peak, and ΔH from the reactants to the products.',
 'Ea starts at the reactants and ends at the peak. ΔH starts at the reactants and ends at the products, so here it is +60 kJ/mol.',
 'Endothermic: products above reactants, and the peak is above both, so Ea is always bigger than ΔH.',
 'The catalyst lowered the hump only. Reactants, products and ΔH stayed the same.',
 'Products above reactants means endothermic, Ea is measured from each reaction\'s own reactants, and the smallest Ea gives the fastest reaction.'];
const QS=[{q:'On a reaction profile, the products are lower than the reactants. What does the reaction do to the surroundings?',a:'Heats them: it is exothermic',o:[['Cools them: it is endothermic','endo'],['Nothing, because the peak is higher than both','peakeffect']]},
 {q:'Reactants 120 kJ/mol, peak 200 kJ/mol, products 40 kJ/mol. What is the activation energy?',a:'80 kJ/mol',o:[['200 kJ/mol','fromzero'],['160 kJ/mol','fromprod']]},
 {q:'Reactants 120 kJ/mol, peak 200 kJ/mol, products 40 kJ/mol. What is ΔH?',a:'−80 kJ/mol',o:[['+80 kJ/mol','sign'],['−160 kJ/mol','dhpeak']]},
 {q:'A catalyst is added to a reaction. What happens to the profile?',a:'The hump is lower; reactants, products and ΔH stay the same',o:[['The products move down, so ΔH gets bigger','catdh'],['The hump gets higher, so the reaction is controlled','cathigh']]},
 {q:'An endothermic reaction has ΔH = +70 kJ/mol. Which activation energy is possible?',a:'110 kJ/mol',o:[['50 kJ/mol','endoea'],['0 kJ/mol','noea']]},
 {q:'Reaction X has Ea = 50 kJ/mol and ΔH = −20 kJ/mol. Reaction Y has Ea = 150 kJ/mol and ΔH = −300 kJ/mol. Same temperature: which is likely faster?',a:'X, because its activation energy is smaller',o:[['Y, because it gives out more energy','bigdh'],['They are the same, because both are exothermic','same']]}];
/* challenge feedback: the reply to a wrong answer names the slip */
function slip(tag){let m='Look at where the reactants, the peak and the products sit.';
 if(tag==='endo')m='Products below reactants means energy was given out, so the surroundings warm up: exothermic.';
 if(tag==='peakeffect')m='The hump is the energy needed to start the reaction. The overall change is products minus reactants.';
 if(tag==='fromzero')m='200 is the peak\'s energy above zero. Ea is measured from the reactants: 200 − 120 = 80 kJ/mol.';
 if(tag==='fromprod')m='160 is the peak above the products: that is Ea for the reverse reaction. Measure from the reactants.';
 if(tag==='sign')m='The products are lower, so energy is given out and ΔH is negative: 40 − 120 = −80 kJ/mol.';
 if(tag==='dhpeak')m='−160 is from the peak to the products. ΔH is products minus reactants: −80 kJ/mol.';
 if(tag==='catdh')m='A catalyst does not change the reactants or the products, so ΔH stays the same.';
 if(tag==='cathigh')m='A catalyst gives a different route with a lower activation energy, so more collisions succeed.';
 if(tag==='endoea')m='The peak must be above the products, so for an endothermic reaction Ea is bigger than ΔH: more than 70.';
 if(tag==='noea')m='Every reaction needs some activation energy, and here it must be more than 70 kJ/mol.';
 if(tag==='bigdh')m='ΔH is how much energy is given out overall, not how fast. The smaller Ea makes X faster.';
 if(tag==='same')m='Being exothermic does not set the rate. The reaction with the lower hump, X, is faster.';
 return m}
return{INK,FONT,TOPE,SNAP,BUILD,ARROWS,LEVELS,CAT,TRIO,READQ,AIMS,ALT,DONE,QS,slip}})();
