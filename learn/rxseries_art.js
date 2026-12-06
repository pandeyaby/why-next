/* Data and pictures for flagrxser (The Reactivity Series; Science, Matter & Materials, ages 12-14). Metals are ranked
   by how vigorously they react: with cold water potassium bursts into a lilac flame, sodium fizzes and melts, calcium
   bubbles steadily and magnesium barely reacts; with dilute hydrochloric acid magnesium fizzes fast, zinc steadily,
   iron slowly and copper not at all. A more reactive metal displaces a less reactive one from a solution of its
   compound (Fe + CuSO4 -> FeSO4 + Cu). Carbon (between aluminium and zinc) can take the oxygen from oxides of metals
   below it; aluminium is extracted by electrolysis (Hall-Heroult, 1886); gold is found as the metal. England's KS3
   chemistry: 'the order of metals and carbon in the reactivity series', 'displacement reactions', 'the use of carbon
   in obtaining metals from metal oxides'; AQA GCSE 8462 4.4.1.2-4.4.1.3. */
const RSERKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const SERIES=['K','Na','Ca','Mg','Al','Zn','Fe','Cu','Ag','Au'];
const NAME={K:'potassium',Na:'sodium',Ca:'calcium',Mg:'magnesium',Al:'aluminium',Zn:'zinc',Fe:'iron',Cu:'copper',Ag:'silver',Au:'gold'};
const SHADE={K:'#cbd5e1',Na:'#d1d5db',Ca:'#e5e7eb',Mg:'#cbd5e1',Al:'#d4d4d8',Zn:'#a1a1aa',Fe:'#52525b',Cu:'#c2410c',Ag:'#e5e7eb',Au:'#eab308'};
/* scene 1: dilute hydrochloric acid; rate = bubbles per second */
const ACID={Mg:{rate:16,see:'fizzes fast and the tube gets warm'},Zn:{rate:6,see:'fizzes steadily'},Fe:{rate:1.6,see:'gives a few slow bubbles'},Cu:{rate:0,see:'does nothing at all'}};
const ACID_ORDER=['Zn','Cu','Mg','Fe'];
/* scene 2: cards to place on the ladder; Mg, Zn, Fe and Cu are already there from the acid test */
const LADDER={K:{clue:'Lilac flame on cold water',why:'Potassium reacts most violently of all: it bursts into a lilac flame on cold water, so it goes at the top.'},
 Na:{clue:'Fizzes and melts into a ball on cold water',why:'Sodium fizzes and whizzes about on water but does not catch fire like potassium, so it goes just below potassium.'},
 Ca:{clue:'Bubbles steadily in cold water',why:'Calcium bubbles steadily in cold water: less than sodium, but far more than magnesium, which barely reacts with cold water.'},
 Al:{clue:'Fizzes in acid once its oxide skin is off',why:'Aluminium goes just below magnesium and above zinc. A thin oxide skin protects it, so it only looks unreactive.'},
 Ag:{clue:'No fizz in acid; copper pushes it out of solution',why:'Silver does not fizz in acid, like copper, but copper pushes silver out of its solutions, so silver goes below copper.'},
 Au:{clue:'Never tarnishes; found as the metal',why:'Gold is the least reactive: it is found as the metal and stays shiny for thousands of years, so it goes at the bottom.'}};
const PLACE=['Au','K','Al','Na','Ag','Ca'];
/* scene 3: metal in a solution; yes = displacement happens; colours of the solution before and after */
const SWAP=[{m:'Fe',sol:'copper sulfate',ion:'Cu',yes:true,from:'#3b82f6',to:'#bbf7d0',coat:'#b45309',eq:'iron + copper sulfate \u2192 iron sulfate + copper'},
 {m:'Cu',sol:'iron sulfate',ion:'Fe',yes:false,from:'#d9f99d'},
 {m:'Zn',sol:'copper sulfate',ion:'Cu',yes:true,from:'#3b82f6',to:'#f1f5f9',coat:'#b45309',eq:'zinc + copper sulfate \u2192 zinc sulfate + copper'},
 {m:'Cu',sol:'silver nitrate',ion:'Ag',yes:true,from:'#f8fafc',to:'#60a5fa',coat:'#e5e7eb',eq:'copper + silver nitrate \u2192 copper nitrate + silver'}];
/* scene 4: how each metal is got; bin 0 found as the metal, 1 heat with carbon, 2 electrolysis */
const BINS=['Found as the metal','Heat with carbon','Electrolysis'];
const ORES=[{k:'Au',t:'Gold nugget',bin:0},{k:'Cu',t:'Copper oxide',bin:1},{k:'Al',t:'Aluminium oxide',bin:2},{k:'Fe',t:'Iron oxide',bin:1},{k:'Zn',t:'Zinc oxide',bin:1}];
/* scene 5: easiest to get from rock first */
const PAST=[{m:'Au',when:'Found as the metal: no smelting needed'},{m:'Cu',when:'Smelted with charcoal about 7,000 years ago'},{m:'Fe',when:'Hotter furnaces: the Iron Age, about 3,200 years ago'},{m:'Al',when:'Electrolysis, made cheap in 1886'}];
const PAST_ORDER=['Al','Au','Fe','Cu'];
const ASKS=[{q:'Which metal is the most reactive?',a:'Potassium',o:[['Gold','gold'],['Iron','common']]},
 {q:'An iron nail goes into blue copper sulfate solution. What happens?',a:'Copper coats the nail and the blue fades',o:[['Nothing: iron and copper are both metals','nothing'],['Iron comes out on the copper','backwards']]},
 {q:'Copper goes into iron sulfate solution. What happens?',a:'Nothing: copper is less reactive than iron',o:[['Iron coats the copper','below'],['The copper fizzes','fizz']]},
 {q:'Why can iron be got by heating iron oxide with carbon?',a:'Iron is below carbon in the reactivity series',o:[['Carbon takes oxygen from every metal oxide','allc'],['Iron is above carbon','abovec']]},
 {q:'Why is aluminium extracted by electrolysis?',a:'It is above carbon, so carbon cannot take its oxygen',o:[['It is too unreactive to react with carbon','unreact'],['Electrolysis is the cheapest way','cheap']]},
 {q:'Aluminium pans do not fizz with vinegar. Why?',a:'A thin oxide layer protects the aluminium',o:[['Aluminium is below copper','alu'],['Aluminium is not really a metal','notmetal']]},
 {q:'Which pair will react?',a:'Zinc in copper sulfate',o:[['Copper in zinc sulfate','backwards2'],['Silver in copper sulfate','silver']]},
 {q:'Why did people use gold thousands of years before aluminium?',a:'Gold is found as the metal; aluminium needs electrolysis',o:[['Gold is more reactive, so it is easy to find','goldreact'],['Rocks hold more gold than aluminium','abundance']]}];
const INTRO=['Four metals and four tubes of dilute hydrochloric acid. Drag each metal into a tube, or use the buttons. Then tap the tubes from most bubbles to fewest.',
 'Your acid results are on the ladder. Drag each new card to its rung, or tap a card and then a rung. The most reactive metal goes at the top.',
 'A strip of metal goes into a solution of another metal\u2019s compound. Will the strip push the other metal out? Tap Reacts or No change.',
 'How do we get each metal out of the ground? Drag each card into a box, or tap a card and then a box.',
 'Tap the metals in the order people learned to get them out of rock, easiest first.'];
const ALT=['Four test tubes of acid and four metal pieces: magnesium, zinc, iron and copper.','A ladder of ten rungs with the most reactive metal at the top, and six metal cards to place.','A beaker of solution with a metal strip, and the reactivity ladder beside it.','Five cards (a gold nugget and four metal oxides) and three boxes: found as the metal, heat with carbon, electrolysis.','A timeline with four empty slots and four metal buttons.'];
const DONE=['Magnesium fizzes most, then zinc, then iron; copper does not react with dilute acid.','The ladder: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, copper, silver, gold.','A metal pushes out any metal below it on the ladder, and never one above it.','Metals below carbon come out when their oxide is heated with carbon; aluminium, above carbon, needs electrolysis; gold is found as the metal.','The more reactive the metal, the harder it is to get out of rock, and the later people learned how.'];
/* challenge replies that name the slip (the lab adds the rest) */
const SLIP={gold:'Gold is the least reactive metal: it never tarnishes. Potassium is at the top.',common:'Iron rusts slowly over days. Potassium bursts into flame on water in a second.',nothing:'Iron is above copper on the ladder, so it pushes copper out: the nail turns pink-brown and the blue fades.',backwards:'Only copper can come out of copper sulfate. Iron goes into solution as iron sulfate.',fizz:'Copper does not fizz in solutions or in dilute acid; it is below hydrogen.',allc:'Carbon only takes oxygen from metals below it. Aluminium is above carbon.',abovec:'Iron is below carbon. That is why carbon can take its oxygen.',unreact:'It is the other way round: aluminium is too reactive. It holds its oxygen more tightly than carbon can pull it away.',cheap:'Electrolysis uses a lot of electricity, so it is expensive. It is used only because carbon cannot do the job.',alu:'Aluminium is above zinc on the ladder. The oxide layer hides how reactive it is.',notmetal:'Aluminium is a metal: it is shiny and conducts electricity. A thin oxide layer protects it.',backwards2:'Copper is below zinc, so it cannot push zinc out. Zinc in copper sulfate works.',silver:'Silver is below copper, so it cannot push copper out of copper sulfate.',goldreact:'Gold is the least reactive metal. That is why it is found as the metal, ready to pick up.',abundance:'Aluminium is the most common metal in rocks. It was used late because it is so hard to extract.'};
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* a test tube (or beaker if wide) of liquid col, top-left x,y; returns the liquid box */
function vessel(g,x,y,w,h,col,dk){const lt=y+h*.3;g.save();path(g,x,y,w,h,Math.min(w/2,18));g.clip();g.fillStyle=dk?'#1e293b':'#f8fafc';g.fillRect(x,y,w,h);g.fillStyle=col;g.globalAlpha=.75;g.fillRect(x,lt,w,h-lt+y);g.restore();
 g.strokeStyle=dk?'#cbd5e1':'#475569';g.lineWidth=2;path(g,x,y,w,h,Math.min(w/2,18));g.stroke();return{x,y:lt,w,h:y+h-lt}}
/* a metal piece: a small rounded bar */
function chunk(g,m,x,y,w,h,coat){g.fillStyle=SHADE[m];path(g,x,y,w,h,4);g.fill();g.strokeStyle='#334155';g.lineWidth=1.2;g.stroke();if(coat){g.fillStyle=coat;g.globalAlpha=.85;path(g,x,y+h*.35,w,h*.65,4);g.fill();g.globalAlpha=1}}
return{SLIP,INK,PALE,OK,BAD,RULE,PICK,FONT,SERIES,NAME,SHADE,ACID,ACID_ORDER,LADDER,PLACE,SWAP,BINS,ORES,PAST,PAST_ORDER,ASKS,INTRO,ALT,DONE,path,wrap,vessel,chunk}})();
