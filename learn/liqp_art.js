/* Data for flagliqp (Calculating pressure in liquids, p = hρg; Science, Forces & Motion, ages 14-16): colours, the
   liquids, the reading targets, the containers, the dam shapes, scene text and challenge questions. Physics follows
   AQA GCSE Physics (8463) 4.5.5.1.2 Pressure in a fluid 2 (physics only): the pressure due to a column of liquid is
   p = h ρ g, it increases with depth and with density, and upthrust comes from the greater pressure on the deeper
   face. g = 9.8 N/kg as on the AQA equation sheet (Edexcel uses 10 N/kg). Densities (kg/m³): sunflower oil 920, fresh
   water 1000, sea water 1025, glycerol 1260 (CRC Handbook of Chemistry and Physics, about 20 °C). The pressures shown
   are from the liquid only; atmospheric pressure (about 100 kPa at sea level) is extra. Hoover Dam is about 200 m
   thick at its base and 14 m at its crest (US Bureau of Reclamation). */
const LQKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#475569','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 water:['#bfdbfe','#1e3a8a'],deep:['#1d4ed8','#93c5fd'],arrow:['#b45309','#fbbf24'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],
 bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],probe:['#7c3aed','#c4b5fd'],wall:['#78716c','#a8a29e']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif',G=9.8,MAXD=10;
/* [name, density in kg/m³, tint light, tint dark] */
const LIQ=[['Sunflower oil',920,'#fde68a','#713f12'],['Fresh water',1000,'#bfdbfe','#1e3a8a'],['Sea water',1025,'#99f6e4','#134e4a'],['Glycerol',1260,'#e9d5ff','#4c1d95']];
const MARKS=[2,4,6];                 /* scene 1: depths to read, in m */
const AIMS=[49,29.4,78.4];           /* scene 4: target pressures in fresh water, kPa (5 m, 3 m, 8 m) */
/* scene 3: containers filled with water to the same depth; [name, shape] */
const POTS=[['Wide tank','wide'],['Thin tube','tube'],['Vase','vase']];
const POTDEPTH=0.8;
/* scene 5: dam shapes; [name, thickness at top, thickness at bottom (share of the drawing), holds?, why] */
const DAMS=[['Same all the way',.35,.35,0,'Too thin at the bottom, where the water pushes hardest. It cracks low down.'],
 ['Thick at the top',.6,.2,0,'The thick part is at the top, where the pressure is smallest. It cracks at the bottom.'],
 ['Thick at the bottom',.12,.7,1,'Thickest where the pressure is greatest. It holds.']];
const DAMH=40;                       /* reservoir depth for scene 5, m */
const CUBE=.5;                       /* scene 6: cube side, m */
const HEAD=['Drag the probe down the tank, or use the buttons. Read the pressure at 2 m, 4 m and 6 m.','Tap each liquid. The probe stays 3 m down.',
 'Every container is filled with water to 0.8 m. Tap each one to read the pressure at the bottom.','Move the probe to the depth that gives each target pressure.',
 'The reservoir is 40 m deep. Tap a dam shape to test it.','Drag the block down, or use the buttons. Read the upthrust at three depths.'];
const TELL=['A tall tank of fresh water, 10 m deep, with a pressure probe and a gauge.','A tank 3 m deep and four liquids to choose from: oil, fresh water, sea water and glycerol.',
 'Three containers with water 0.8 m deep: a wide tank, a thin tube and a vase.','A tank of fresh water, a probe and a target pressure to find.',
 'A dam holding back a 40 m reservoir, with pressure arrows, and three dam shapes to test.','A 0.5 m cube under water with force arrows on its top and bottom faces.'];
const WON=['p went 19.6, 39.2, 58.8 kPa: double the depth, double the pressure.','Same depth, more density, more pressure. Runny or thick makes no difference.',
 'All three read 7.84 kPa. Only the depth counts, not the amount of water.','h = p ÷ (ρg): 5 m, 3 m and 8 m.',
 'Thick at the bottom, where 40 m of water pushes with 392 kPa.','Upthrust stayed 1225 N at every depth: both faces gain the same pressure.'];
const QS=[{q:'What is the pressure from the water 2 m down in a pool? (ρ = 1000 kg/m³, g = 9.8 N/kg)',a:'19.6 kPa',o:[['2.0 kPa','g'],['196 kPa','scale']]},
 {q:'A thin tube and a wide tank hold water 1 m deep. Which has more pressure at the bottom?',a:'Neither: it is the same',o:[['The wide tank','shape'],['The thin tube','shape']]},
 {q:'What is the pressure from the water 30 cm down? (ρ = 1000 kg/m³, g = 9.8 N/kg)',a:'2.94 kPa',o:[['294 kPa','cm'],['29.4 kPa','cm']]},
 {q:'At the same depth, which liquid gives the greatest pressure?',a:'The densest one',o:[['The runniest one','visc'],['The one in the widest container','shape']]},
 {q:'A submarine goes from 100 m to 200 m deep. The pressure from the water on it…',a:'doubles',o:[['goes up a little','prop'],['stays the same','prop']]},
 {q:'A block that is already under water is pushed deeper. Its upthrust…',a:'stays the same',o:[['gets bigger','deeper'],['gets smaller','deeper']]},
 {q:'Why is a dam built thicker at the bottom?',a:'Water pressure is greatest at the bottom',o:[['Water pressure is greatest at the surface','dir'],['The water at the bottom is denser','dense']]},
 {q:'At one point in a liquid, the pressure pushes…',a:'equally in all directions',o:[['only downwards','dir'],['only sideways','dir']]}];
function slipFor(tag){let m='p = hρg: pressure in a liquid depends only on depth, density and g.';
 if(tag==='g')m='That leaves out g. p = h × ρ × g = 2 × 1000 × 9.8 = 19,600 Pa.';
 if(tag==='scale')m='Check the units: 19,600 Pa is 19.6 kPa, not 196 kPa.';
 if(tag==='shape')m='Width and amount of water do not matter. Same depth, same liquid: same pressure.';
 if(tag==='cm')m='Turn cm into m first: 30 cm = 0.3 m, so p = 0.3 × 1000 × 9.8 = 2940 Pa.';
 if(tag==='visc')m='Runniness (viscosity) is not density. Pressure depends on density.';
 if(tag==='prop')m='p is proportional to h: twice the depth gives twice the pressure from the water.';
 if(tag==='deeper')m='Both faces go deeper by the same amount, so the pressure difference, and the upthrust, stay the same.';
 if(tag==='dir')m='Pressure at a point in a liquid pushes in all directions, and it is greatest at the bottom.';
 if(tag==='dense')m='Water barely compresses, so its density hardly changes. The depth is what makes the pressure big.';
 return m}
return{HUE,FONT,G,MAXD,LIQ,MARKS,AIMS,POTS,POTDEPTH,DAMS,DAMH,CUBE,HEAD,TELL,WON,QS,slipFor}})();
