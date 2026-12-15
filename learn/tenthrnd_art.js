/* Data for flagtenthrnd (Rounding to one decimal place; Mathematics, Fractions & decimals, ages 9-10).
   Numbers are kept as whole hundredths (3.47 is 347), never as floats. To round to one decimal place, the hundredths
   digit decides: 0-4 keep the tenths digit, 5-9 add one tenth (halfway rounds up by the usual convention). To round
   to the nearest whole number the tenths digit decides, on the original number: 3.47 rounds to 3, not 3.5 then 4
   (rounding twice). Rounding a 9 up carries: 3.96 rounds to 4.0 and 12.95 to 13.0, and the .0 is written because it
   shows the answer is to one decimal place. Sources: DfE National Curriculum 2013, Year 5 Number - fractions (including
   decimals and percentages): 'round decimals with two decimal places to the nearest whole number and to one decimal
   place'; CCSS 5.NBT.A.4 (use place value understanding to round decimals to any place). */
const RDPKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],cut:['#dc2626','#f87171'],dec:['#b45309','#fbbf24'],
 decbg:['#fef3c7','#422006'],line:['#475569','#cbd5e1'],bead:['#1d4ed8','#60a5fa'],half:['#7c3aed','#c4b5fd'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: put the marker on the number between two tenths, then pick the nearer tenth */
const NEAR=[347,682,35];
/* scene 1: [number, 1 = to one decimal place, 0 = to the nearest whole number] */
const CUTS=[[483,1],[483,0],[725,1],[261,0]];
/* scene 2: rounding a 9 up, then choosing how to write the answer */
const NINES=[396,1295,997];
/* scene 3: to the nearest whole number on a line with its halfway mark */
const WHOLE=[347,248,651];
/* scene 4: measures to drop into the 4.6, 4.7 or 4.8 box */
const SORT=[467,474,475,461,458,483,470,465];
const HEAD=['Drag the marker to the number. Then tap the tenth it is nearer to.',
 'Drag the red cut to where you round. The digit just after the cut decides. Then tap Keep or Round up.',
 'The hundredths digit says round up, and the tenths digit is a 9. Tap Round up, then pick how to write it.',
 'Nearest whole number: drag the marker to the number, then tap the whole number it is nearer to.',
 'Round each length to one decimal place. Drag the card into a box, or tap a box.'];
const SAY=['A number line from one tenth to the next, with ten small steps of one hundredth and a halfway mark.',
 'The number in place value columns, with a red cut line you can move between the columns.',
 'The number in place value columns, with the cut after the tenths. The digit after the cut is 5 or more.',
 'A number line from one whole number to the next, marked in tenths, with the halfway point.',
 'A length card and three boxes: 4.6 metres, 4.7 metres and 4.8 metres.'];
const DONE=['Look at the hundredths: 5 or more goes up to the next tenth, 4 or less stays.',
 'Cut after the place you round to. The next digit decides: 0 to 4 keep, 5 to 9 round up.',
 'Ten tenths make one whole, so a 9 that rounds up carries. Write 4.0, not 4 or 3.10.',
 'For the nearest whole number only the tenths digit decides. Never round twice.',
 'Rounded to one decimal place, each length is 4.6, 4.7 or 4.8 metres.'];
/* challenge: number to show, question, right answer, wrong options [text, slip tag] */
const QS=[{n:538,q:'Round 5.38 to one decimal place.',a:'5.4',o:[['5.3','chop'],['5.40','twodp']]},
 {n:764,q:'Round 7.64 to the nearest whole number.',a:'8',o:[['7','chopw'],['7.6','wrongplace']]},
 {n:245,q:'Round 2.45 to the nearest whole number.',a:'2',o:[['3','twice'],['2.5','wrongplace']]},
 {n:996,q:'Round 9.96 to one decimal place.',a:'10.0',o:[['9.10','ten'],['9.9','chop']]},
 {n:35,q:'Round 0.35 to one decimal place.',a:'0.4',o:[['0.3','half'],['0.35','none']]},
 {n:1497,q:'A pencil is 14.97 cm long. Round it to one decimal place.',a:'15.0 cm',o:[['14.10 cm','ten'],['14.9 cm','chop']]},
 {n:483,q:'Estimate 4.83 + 2.17 by rounding each number to the nearest whole number first.',a:'5 + 2 = 7',o:[['4 + 2 = 6','chopw'],['4.8 + 2.2 = 7.0','wrongplace']]},
 {n:366,q:'Which number rounds to 3.7 to one decimal place?',a:'3.66',o:[['3.76','far'],['3.75','half2']]}];
/* challenge feedback for the slips the lab does not name itself */
const WHY={twodp:'5.40 still has two decimal places. One decimal place means one digit after the point: 5.4.',
 chopw:'Chopping off the decimals is not rounding. 5 tenths or more is halfway or past it, so round up to the next whole number.',
 wrongplace:'That answer still has a tenths digit. Rounding to the nearest whole number leaves no digits after the point.',
 half:'0.35 is exactly halfway between 0.3 and 0.4. Halfway rounds up: 0.4.',none:'0.35 has two decimal places. Rounding to one decimal place leaves one digit after the point.',
 far:'3.76 has 6 hundredths, so it rounds up to 3.8, not 3.7.',half2:'3.75 is halfway between 3.7 and 3.8, and halfway rounds up: 3.8.'};
return {TONE,FONT,NEAR,CUTS,NINES,WHOLE,SORT,HEAD,SAY,DONE,QS,WHY}})();
