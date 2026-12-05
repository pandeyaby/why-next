/* Data and pictures for flagmetbond (Metallic bonding; Science, ages 15-17). AQA GCSE Chemistry 8462 4.2.1.5 and
   4.2.2.7-8: metals are giant structures of atoms in a regular pattern; the outer-shell electrons are delocalised and
   free to move through the whole structure; metallic bonding is the strong electrostatic attraction between the positive
   metal ions and the delocalised electrons; the layers of atoms can slide over each other, so metals can be bent and
   shaped; delocalised electrons carry electrical charge and thermal energy through the metal; alloys are harder because
   atoms of different sizes distort the layers and make it harder for them to slide. Melting points from the RSC
   periodic table: sodium 98 °C, magnesium 650 °C, aluminium 660 °C (boiling points 883, 1090 and 2519 °C). */
const MBDKIT=(()=>{
const INK='#0f172a',CHALK='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#64748b',BLUE='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 2: [metal, symbol, ion charge, melting point °C, boiling point °C] */
const METALS=[['Sodium','Na',1,98,883],['Magnesium','Mg',2,650,1090],['Aluminium','Al',3,660,2519]];
const ASKS=[{q:'What holds the particles in a metal together?',a:'Attraction between positive ions and delocalised electrons',o:[['Shared pairs of electrons between two atoms','covalent'],['Attraction between positive and negative ions','ionic']]},
 {q:'Which particles carry the current in a copper wire?',a:'Delocalised electrons',o:[['Positive copper ions','ionmove'],['Protons','protons']]},
 {q:'Why does a metal bend when hammered instead of shattering?',a:'The layers of ions slide over each other and stay bonded',o:[['The bonds break and re-form as covalent bonds','covalent'],['Like charges line up and repel','shatter']]},
 {q:'Why is brass (copper with zinc) harder than pure copper?',a:'The different-sized atoms distort the layers, so they cannot slide as easily',o:[['The zinc forms covalent bonds with the copper','covalent'],['It is less pure, so it has fewer bonds','alloysoft']]},
 {q:'A metal ion has a charge of 2+. How did it get that charge?',a:'Its atom gave 2 outer electrons to the sea of electrons',o:[['It gained 2 protons','protons'],['It shared 2 electrons with a neighbour','covalent']]},
 {q:'Which has the higher melting point, and why: sodium or magnesium?',a:'Magnesium: 2+ ions and twice as many delocalised electrons per ion',o:[['Sodium: its ions are bigger','charge'],['They are the same: all metallic bonds are equal','charge']]},
 {q:'Is an alloy a compound?',a:'No, it is a mixture of a metal with other elements',o:[['Yes, the metals react together','compound'],['Yes, it has a fixed formula','compound']]},
 {q:'Why does a metal conduct heat well?',a:'Delocalised electrons carry thermal energy through the structure',o:[['Its ions move from the hot end to the cold end','ionmove'],['Heat travels along shared electron pairs','covalent']]}];
const FIX={covalent:'Metallic bonding is not shared pairs between two atoms. The outer electrons leave every atom and are shared by the whole structure: positive ions held in a sea of delocalised electrons.',
 ionic:'There are no negative ions in a metal. The positive ions are held by the negative delocalised electrons around them.',
 ionmove:'The ions are fixed in the lattice and only vibrate. The delocalised electrons are free to move, so they carry the charge and the thermal energy.',
 protons:'Protons never move or change. A metal ion is positive because its atom lost its outer electrons to the sea.',
 shatter:'Like charges lining up is what makes an ionic crystal shatter. In a metal every ion is surrounded by the electron sea, so the layers slide and stay bonded.',
 alloysoft:'Less pure does not mean softer. Atoms of a different size distort the layers, so the layers cannot slide as easily and the alloy is harder.',
 charge:'A higher ion charge means more delocalised electrons per ion and a stronger attraction, so more energy is needed to melt the metal.',
 compound:'An alloy is a mixture: the atoms are mixed in the lattice, not joined in a fixed ratio by a reaction.'};
const INTRO=['Each magnesium atom has 2 electrons in its outer shell. Tap an atom (or use the buttons) to let those electrons go free into the whole structure. Watch what each atom becomes.',
 'Sodium ions are 1+, magnesium 2+ and aluminium 3+. Each ion gives that many electrons to the sea. Put the three metals in order, weakest metallic bonding first.',
 'Close the switch to put a potential difference across the metal. Then tap the kind of particle that carries the current through it.',
 'Drag the top layer of the metal one place to the right. Then do the same to a layer of an ionic crystal, sodium chloride, and compare.',
 'Make an alloy: tap three ions to swap them for bigger atoms of another element. Then try to slide the top layer again.'];
const ALT=['A row of magnesium atoms, each with two outer electrons.',
 'A lattice of metal ions in a sea of electrons, with sodium, magnesium and aluminium to put in order.',
 'A metal bar in a circuit with a cell and an open switch.',
 'A metal lattice whose top layer can be dragged sideways, and an ionic lattice of sodium and chloride ions.',
 'A metal lattice where three ions can be swapped for bigger atoms of another element.'];
const DONE=['Every atom has lost its outer electrons. Positive ions sit in a sea of delocalised electrons, and the attraction between them is the metallic bond.',
 'Na⁺ < Mg²⁺ < Al³⁺: more charge per ion and more delocalised electrons per ion make a stronger attraction and higher melting and boiling points.',
 'The delocalised electrons drift towards the positive terminal and carry the charge. The ions stay in place and only vibrate.',
 'The metal layers slide and stay bonded, so the metal bends (malleable). In the ionic crystal like charges meet and repel, so it shatters (brittle).',
 'The bigger atoms distort the layers, so the layers cannot slide past each other easily. The alloy is harder than the pure metal.'];
const rr=(g,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
/* a positive metal ion of radius r with its charge label; big = an alloy atom */
function ion(g,x,y,r,label,dark,o){o=o||{};g.save();disc(g,x,y,r,o.big?(dark?'#a16207':'#fde68a'):o.neg?(dark?'#065f46':'#bbf7d0'):(dark?'#7f1d1d':'#fecaca'));
 g.strokeStyle=o.big?'#a16207':o.neg?'#047857':'#b91c1c';g.lineWidth=2;g.stroke();g.fillStyle=dark?CHALK:INK;let fs=Math.max(11,r*.62);g.font=`800 ${fs}${FACE}`;while(fs>8&&g.measureText(label).width>r*1.75){fs-=.5;g.font=`800 ${fs}${FACE}`}g.textAlign='center';g.textBaseline='middle';g.fillText(label,x,y+1);g.restore()}
/* a neutral atom: core plus n outer electrons on a shell ring */
function atom(g,x,y,r,sym,n,dark){g.save();g.strokeStyle=LINE;g.lineWidth=1.5;g.setLineDash([4,4]);g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.setLineDash([]);
 disc(g,x,y,r*.5,dark?'#334155':'#e2e8f0');g.fillStyle=dark?CHALK:INK;g.font=`800 ${Math.max(11,r*.4)}${FACE}`;g.textAlign='center';g.textBaseline='middle';g.fillText(sym,x,y+1);
 for(let k=0;k<n;k++){const t=-Math.PI/2+k*2*Math.PI/n;electron(g,x+Math.cos(t)*r,y+Math.sin(t)*r,Math.max(4,r*.16),dark)}g.restore()}
function electron(g,x,y,r,dark){disc(g,x,y,r,dark?'#60a5fa':'#1d4ed8')}
/* a cell (long line +, short line −) between (x,y) and (x+w,y), with an open or closed switch */
function circuit(g,box,closed,dark){const c=dark?CHALK:INK,{x,y,w,h}=box,top=y-h*.55;g.save();g.strokeStyle=c;g.lineWidth=2.5;
 g.beginPath();g.moveTo(x,y);g.lineTo(x,top);g.lineTo(x+w*.42,top);g.moveTo(x+w*.58,top);g.lineTo(x+w,top);g.lineTo(x+w,y);g.stroke();
 g.beginPath();g.moveTo(x+w*.46,top-14);g.lineTo(x+w*.46,top+14);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(x+w*.54,top-8);g.lineTo(x+w*.54,top+8);g.stroke();
 g.font=`800 15${FACE}`;g.fillStyle=c;g.textAlign='center';g.fillText('+',x+w*.46,top-22);g.fillText('−',x+w*.54,top-22);
 const sx=x+w*.18;g.lineWidth=2.5;g.beginPath();g.moveTo(sx-14,top);g.lineTo(closed?sx+14:sx+10,closed?top:top-14);g.stroke();disc(g,sx-14,top,3.5,c);disc(g,sx+14,top,3.5,c);g.restore();
 return{x:sx-22,y:top-26,w:44,h:40}}
return{INK,CHALK,YES,NO,LINE,BLUE,FACE,METALS,ASKS,FIX,INTRO,ALT,DONE,rr,wrap,disc,ion,atom,electron,circuit}})();
