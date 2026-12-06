/* Data and pictures for flagfuelpol (Sulfur dioxide, nitrogen oxides and particulates from fuels; Science, ages 14-16).
   AQA GCSE Chemistry 8462 4.9.3.1-4.9.3.2: fuels may contain sulfur, which burns to sulfur dioxide; oxides of nitrogen
   form when nitrogen and oxygen from the air react at the high temperatures in engines and furnaces; particulates (soot
   and unburnt hydrocarbons) come from incomplete combustion; SO2 and NOx cause breathing problems and acid rain,
   particulates cause global dimming and health problems. US EPA 'What is acid rain?': normal rain about pH 5.6 (dissolved
   CO2), acid rain usually pH 4.2-4.4. EU Fuel Quality Directive 2009/30/EC: road diesel and petrol at most 10 mg/kg (10
   ppm) sulfur. Thermal NO model: rate-limiting Zeldovich step N2 + O -> NO + N, activation energy about 318 kJ/mol
   (Turns, An Introduction to Combustion), so each tick on the rate scale is ten times faster. S = 32, O = 16, SO2 = 64. */
const FPKIT=(()=>{
const INK='#0f172a',CHALK='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#64748b',BLUE='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: exhaust products and where their atoms came from: [product, bin, tag when wrong] */
const GASES=[['CO₂',0,'fuelC'],['H₂O',0,'fuelC'],['SO₂',1,'hydro'],['NO',2,'fuelN'],['NO₂',2,'fuelN'],['Soot (C)',0,'fuelC']];
const SOURCES=['Fuel: its C and H','Sulfur impurity in the fuel','Air: N₂ and O₂'];
/* scene 2: flame or engine temperatures (°C) and the rate model (each tick = 10x) */
const EA_R=318000/8.314,TMIN=800,TMAX=2600;
const rateTicks=T=>EA_R*(1/(TMIN+273)-1/(T+273))/Math.LN10;  // log10 of rate relative to 800 °C
const PLACES=[['Candle flame',1000],['Gas hob',1500],['Car engine cylinder',2200]];
/* scene 3: fuels, % sulfur by mass, per 1000 kg burned */
const FUELS=[['Coal',2],['Old diesel (1990s)',0.2],['Ultra-low-sulfur diesel',0.001]];
/* scene 4: what the cloud passes over: label, rain pH, effects */
const AIRS=[{n:'Clean air (CO₂ only)',ph:5.6,acid:0,soot:0},{n:'Coal power station: SO₂ and NOₓ',ph:4.3,acid:1,soot:0},{n:'Old diesel trucks: soot',ph:5.6,acid:0,soot:1}];
/* scene 5: [problem, fix bin, tag when wrong] */
const JOBS=[['NO and NO₂ from a petrol car',0,'cat'],['Carbon monoxide from a petrol car',0,'cat'],['SO₂ from a coal power station',1,'scrub'],
 ['Sulfur in diesel fuel',1,'desulf'],['Soot from a diesel engine',2,'dpf']];
const FIXES=['Catalytic converter','Remove the sulfur','Particulate filter'];
const ASKS=[{q:'Petrol is a hydrocarbon. Where does the nitrogen in a car\u2019s NOₓ come from?',a:'Nitrogen in the air drawn into the engine',o:[['Nitrogen compounds in the petrol','fuelN'],['The catalytic converter','cat']]},
 {q:'Why does burning coal give sulfur dioxide?',a:'Coal contains sulfur impurities that burn',o:[['Carbon and oxygen make SO₂','hydro'],['Air contains sulfur','hydro']]},
 {q:'Why do engines make more nitrogen oxides than a candle?',a:'They are much hotter, so N₂ and O₂ react far faster',o:[['They burn more nitrogen-rich fuel','fuelN'],['Candles have more oxygen','linear']]},
 {q:'1000 kg of fuel contains 10 kg of sulfur. All of it burns. What mass of SO₂ forms?',a:'20 kg',o:[['10 kg','mass'],['5 kg','mass']]},
 {q:'Rain falling through clean air has a pH of about…',a:'5.6, because of dissolved CO₂',o:[['7, it is pure water','neutral'],['4, like acid rain','co2acid']]},
 {q:'Which gases cause acid rain?',a:'Sulfur dioxide and nitrogen oxides',o:[['Carbon dioxide','co2acid'],['Carbon monoxide','co2acid']]},
 {q:'What do particulates from fuels cause?',a:'Global dimming and breathing problems',o:[['The hole in the ozone layer','ozone'],['Acid rain on their own','warming']]},
 {q:'A three-way catalytic converter changes NO into…',a:'Nitrogen, N₂',o:[['Nitrogen dioxide, NO₂','cat'],['Nothing: it removes CO₂','catco2']]},
 {q:'How is SO₂ cut at a coal power station?',a:'Scrub the waste gas with limestone',o:[['Fit a catalytic converter to the chimney','scrub'],['Burn the coal hotter','linear']]}];
const INTRO=['A fuel burns in air. Put each exhaust product with the source of its atoms. Drag a card to a box, or tap a card and then a box.',
 'Drag the temperature slider, or use the buttons. Watch how fast N₂ and O₂ from the air react to make NO.',
 'Tap a fuel to burn 1000 kg of it. Read the sulfur and the SO₂. Then tap Remove the sulfur.',
 'Drag the rain cloud over each place, or tap a place. Read the rain\u2019s pH and watch what happens.',
 'Each problem needs a fix. Put each card in the right box.'];
const ALT=['Six exhaust products and three boxes: fuel carbon and hydrogen, sulfur impurity, and air.',
 'A flame with a temperature slider from 800 to 2600 degrees and a log-scale bar for how fast NO forms.',
 'Three fuels to burn, with bars for the mass of sulfur in 1000 kg and the mass of sulfur dioxide made.',
 'A rain cloud above clean air, a coal power station and diesel trucks, with a pH meter, a limestone statue, a lake and the sun.',
 'Five pollution problems and three fixes: catalytic converter, remove the sulfur, particulate filter.'];
const DONE=['C and H come from the fuel, S from impurities, and the N in NOₓ from the air.',
 'NO forms far faster the hotter it gets: engines and furnaces make it, cool flames hardly do.',
 'Each 32 g of sulfur makes 64 g of SO₂. Taking sulfur out of the fuel, or scrubbing SO₂ from the waste gas, cuts it.',
 'SO₂ and NOₓ make acid rain (about pH 4.3). Soot dims the sunlight. Both harm lungs.',
 'Catalytic converters for NOₓ and CO, sulfur removal for SO₂, filters for soot.'];
const rr=(g,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const blob=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const stroke=(g,c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* a flame of height h with its base at (x,y); hot 0..1 shifts it from orange to blue-white */
function flame(g,x,y,h,hot){const w=h*.45;g.fillStyle=hot>.6?'#93c5fd':hot>.3?'#fb923c':'#f97316';g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(x+w,y-h*.35,x,y);g.quadraticCurveTo(x-w,y-h*.35,x,y-h);g.fill();
 g.fillStyle=hot>.6?'#eff6ff':'#fde68a';g.beginPath();g.moveTo(x,y-h*.6);g.quadraticCurveTo(x+w*.45,y-h*.2,x,y);g.quadraticCurveTo(x-w*.45,y-h*.2,x,y-h*.6);g.fill()}
function cloud(g,x,y,s,col){[[0,0,.5],[-.45,.12,.36],[.45,.12,.38],[.2,-.2,.34],[-.2,-.18,.3]].forEach(([a,b,r])=>blob(g,x+a*s,y+b*s,r*s,col))}
/* a chimney stack at (x, ground y), height h, puffing colour c */
function stack(g,x,y,h,c){g.fillStyle='#78716c';g.fillRect(x-h*.09,y-h,h*.18,h);g.fillStyle='#a8a29e';g.fillRect(x-h*.36,y-h*.35,h*.42,h*.35);cloud(g,x+h*.1,y-h-h*.14,h*.24,c)}
function truck(g,x,y,s,c){g.fillStyle='#0369a1';rr(g,x-s*1.6,y-s*.9,s*1.1,s*.7,4);g.fill();g.fillStyle='#64748b';rr(g,x-s*.5,y-s*1.1,s*1.4,s*.9,4);g.fill();blob(g,x-s*1.2,y-s*.15,s*.18,'#111827');blob(g,x+s*.5,y-s*.15,s*.18,'#111827');cloud(g,x-s*1.9,y-s*.5,s*.4,c)}
/* a limestone statue (a column with a ball) eaten away by amount e 0..1 */
function statue(g,x,y,s,e,dark){const c=dark?'#e7e5e4':'#d6d3d1';g.fillStyle=c;g.fillRect(x-s*.25,y-s*1.2,s*.5,s*1.2);blob(g,x,y-s*1.45,s*.3*(1-e*.45),c);
 if(e>0){g.fillStyle='#78716c';for(let k=0;k<6;k++)blob(g,x-s*.2+(k%3)*s*.2,y-s*(.3+Math.floor(k/3)*.5),s*.06*e*2,'#78716c')}}
function sun(g,x,y,r,dim){g.save();g.globalAlpha=1-dim*.65;g.strokeStyle='#f59e0b';g.lineWidth=Math.max(2,r*.12);for(let k=0;k<8;k++){const t=k*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(t)*r*1.3,y+Math.sin(t)*r*1.3);g.lineTo(x+Math.cos(t)*r*1.75,y+Math.sin(t)*r*1.75);g.stroke()}blob(g,x,y,r,'#fbbf24');g.restore()}
return{INK,CHALK,YES,NO,LINE,BLUE,FACE,GASES,SOURCES,TMIN,TMAX,rateTicks,PLACES,FUELS,AIRS,JOBS,FIXES,ASKS,INTRO,ALT,DONE,rr,wrap,blob,stroke,flame,cloud,stack,truck,statue,sun}})();
