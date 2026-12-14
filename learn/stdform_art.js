/* Data for flagstdform (Standard form: A × 10ⁿ; Mathematics, Number Representation & Place Value, ages 12-14).
   Rules: DfE (2013) Mathematics programmes of study, Key Stage 3: interpret and compare numbers in standard form
   A × 10ⁿ, 1 ≤ A < 10, where n is a positive or negative integer or zero; CCSS 8.EE.A.3 and 8.EE.A.4 (scientific
   notation). Facts: the speed of light in a vacuum is 299,792,458 m/s exactly (BIPM SI Brochure, 9th edition,
   2019), about 3 × 10⁸ m/s. Numbers are kept as digit strings with the place of their first digit, so every
   value, A and ordinary number on screen is built from text and never rounded by floating point. */
const SFKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],head:['#475569','#a5b4c8'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],
 edge:['#64748b','#94a3b8'],cell:['#eef2ff','#1e1b4b'],zero:['#1d4ed8','#93c5fd'],point:['#be185d','#f9a8d4'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],sel:['#7c3aed','#c4b5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup=n=>String(n).split('').map(ch=>SUP[ch]).join('');
/* the decimal string of digits d whose first digit sits in place 10^top (3 digits '708', top 5 -> 708,000) */
function dec(d,top){const last=top-d.length+1;let ip='',fp='';
 if(top>=0)for(let q=top;q>=0;q--)ip+=q>=last?d[top-q]:'0';else ip='0';
 for(let q=-1;q>=last;q--)fp+=q<=top?d[top-q]:'0';
 if(ip.length>4)ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g,',');return fp?ip+'.'+fp:ip}
/* scene numbers: [digits, place of the first digit]; value = digits read from that place */
const BIG=[['34',6],['52',4],['3',8]],SMALL=[['52',-3],['7',-2],['81',-4]],BACK=[['61',4],['25',-3],['708',5]];
/* scene 1: [card, 0 = standard form, 1 = not, why] */
const CARDS=[['3.4 × 10⁶',0,'3.4 is between 1 and 10, so this is standard form.'],
 ['34 × 10⁵',1,'34 is 10 or more. It equals 3,400,000, but in standard form that is 3.4 × 10⁶.'],
 ['7 × 10⁻³',0,'7 is between 1 and 10. A negative power is fine: this is 0.007.'],
 ['0.34 × 10⁷',1,'0.34 is less than 1. Move the point one place: 3.4 × 10⁶.'],
 ['10 × 10³',1,'A must be less than 10, and 10 is not. This is 1 × 10⁴.'],
 ['9.99 × 10²',0,'9.99 is at least 1 and less than 10, so this is standard form for 999.']];
const BINS=['Standard form','Not standard form'];
/* scene 4: [card, A, n] */
const ORDER=[['9.1 × 10³',9.1,3],['8 × 10⁻⁵',8,-5],['1.2 × 10⁵',1.2,5],['4 × 10⁻²',4,-2]];
const HEAD=['Drag the pink point, or use the buttons, until one digit (not 0) is in front of it. Then Check.',
 'Is it in standard form? Drag the card into a box, or tap the card, then a box.',
 'Small numbers: move the point right until one digit (not 0) is in front of it. Then Check.',
 'Move the point until the power is 0, to get the ordinary number. Then Check.',
 'Tap the numbers from smallest to largest. Compare the powers first.'];
const TELL=['A place value strip shows 3,400,000 with the decimal point after the units. Below it: 3,400,000 × 10⁰.',
 'A card says 3.4 × 10⁶. Two boxes: standard form and not standard form.',
 'A place value strip shows 0.0052 with the decimal point after the units.',
 'A place value strip shows 6.1 × 10⁴, with the point after the 6.',
 'Four cards: 9.1 × 10³, 8 × 10⁻⁵, 1.2 × 10⁵ and 4 × 10⁻². A number line from smallest to largest.'];
const WON=['n counts the places the point moves, not the zeros: 3,400,000 has 5 zeros but is 3.4 × 10⁶.',
 'A must be at least 1 and less than 10. Negative powers are fine.',
 'Small numbers get negative powers. 0.0052 has 2 zeros after the point, but the point moves 3 places: 5.2 × 10⁻³.',
 'A positive power moves the point right (a big number); a negative power moves it left (a small number, not a negative one).',
 'Compare the powers first; only when the powers match do you compare A. 10⁻⁵ is smaller than 10⁻².'];
/* challenge: answer a, wrong options [text, slip tag] */
const QS=[{q:'Write 4,700,000 in standard form.',a:'4.7 × 10⁶',o:[['47 × 10⁵','notstd'],['4.7 × 10⁵','zeros']]},
 {q:'Write 0.0039 in standard form.',a:'3.9 × 10⁻³',o:[['3.9 × 10⁻²','zerosneg'],['3.9 × 10³','sign']]},
 {q:'What is 6 × 10⁻² as an ordinary number?',a:'0.06',o:[['−600','negnum'],['0.006','offone']]},
 {q:'Which of these is in standard form?',a:'9.5 × 10⁻⁴',o:[['95 × 10⁻⁵','notstd'],['0.95 × 10⁻³','under1']]},
 {q:'Which is bigger: 2 × 10⁵ or 9 × 10⁴?',a:'2 × 10⁵',o:[['9 × 10⁴, because 9 is bigger than 2','compareA'],['They are equal','equal']]},
 {q:'Which is smaller: 3 × 10⁻⁴ or 3 × 10⁻⁶?',a:'3 × 10⁻⁶',o:[['3 × 10⁻⁴, because 4 is less than 6','negpow'],['They are equal','equal']]},
 {q:'What is 7.08 × 10⁵ as an ordinary number?',a:'708,000',o:[['70,800,000','addzeros'],['70,800','offone']]},
 {q:'Light travels about 300,000,000 metres every second. In standard form that is…',a:'3 × 10⁸ m/s',o:[['30 × 10⁷ m/s','notstd'],['3 × 10⁹ m/s','digits']]}];
return {HUE,FONT,sup,dec,BIG,SMALL,BACK,CARDS,BINS,ORDER,HEAD,TELL,WON,QS}})();
