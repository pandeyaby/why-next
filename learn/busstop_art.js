/* Data for flagbusstop (Short division: the bus stop method; Mathematics, Multiplication & Division, ages 9-10).
   Facts: DfE (2013) Mathematics programmes of study, Year 5: divide numbers up to 4 digits by a one-digit number using
   the formal written method of short division and interpret remainders appropriately for the context; Year 6 repeats
   it with remainders as fractions or decimals. CCSS 4.NBT.B.6: whole-number quotients and remainders with up to
   four-digit dividends and one-digit divisors, using strategies based on place value. NCETM primary mastery
   materials (multiplication and division spine): short division as sharing each place in turn, largest place first,
   and exchanging what is left for ten of the next place. Every division below was worked by hand and checked by multiplying back. */
const DVKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 th:['#6d28d9','#c4b5fd'],h:['#1d4ed8','#93c5fd'],t:['#b45309','#fcd34d'],o:['#047857','#6ee7b7'],
 cur:['#be185d','#f9a8d4'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],plate:['#eef2ff','#1e1b4b']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const PLACE=[['th','thousands','1000'],['h','hundreds','100'],['t','tens','10'],['o','ones','1']];
/* one division per scene: dividend a, divisor d, story for the groups */
const SCENES=[{a:639,d:3,who:'3 groups'},{a:856,d:4,who:'4 groups'},{a:618,d:6,who:'6 groups'},{a:2457,d:6,who:'6 groups'},
 {a:125,d:8,who:'bags of 8 sweets',check:1}];
const HEAD=['639 ÷ 3. Tap a column to share it between the 3 groups.','856 ÷ 4. Share each column. Drag what is left over to the next column.',
 '618 ÷ 6. Share each column. Watch the tens.','2457 ÷ 6. Share each column, starting on the left.',
 '125 sweets go into bags of 8. Share each column, then press Check.'];
const TELL=['Place value columns: 6 hundreds, 3 tens and 9 ones, and 3 empty groups. The bus stop shows 3 dividing 639.',
 'Place value columns: 8 hundreds, 5 tens and 6 ones, and 4 empty groups.','Place value columns: 6 hundreds, 1 ten and 8 ones, and 6 empty groups.',
 'Place value columns: 2 thousands, 4 hundreds, 5 tens and 7 ones, and 6 empty groups.','Place value columns: 1 hundred, 2 tens and 5 ones, and 8 empty bags.'];
const WON=['639 ÷ 3 = 213. Share the biggest place first, then the next, and write each answer digit above its own digit.',
 '856 ÷ 4 = 214. The 1 ten left over became 10 ones, so there were 16 ones to share. That small 1 is the carried digit.',
 '618 ÷ 6 = 103. 1 ten cannot be shared between 6, so the tens digit is 0. The 0 keeps the 3 in the ones place.',
 '2457 ÷ 6 = 409 r 3. 2 thousands cannot go into 6 groups, so they became 24 hundreds, and the answer has 3 digits.',
 '125 ÷ 8 = 15 r 5: 15 full bags and 5 sweets left over. Check: 15 × 8 = 120, and 120 + 5 = 125.'];
/* challenge: answer a, wrong options tagged with the slip they show */
const QS=[{q:'Work out 721 ÷ 7.',a:'103',o:[['13','zero'],['130','place']]},
 {q:'Work out 96 ÷ 4.',a:'24',o:[['21 r 2','carry'],['2 r 16','stop']]},
 {q:'Ben writes 61 ÷ 6 = 9 r 7. What is wrong?',a:'7 is more than 6, so one more 6 fits: 10 r 1',o:[['Nothing, it is right','big'],['The remainder should go first','order']]},
 {q:'150 children go on minibuses that seat 8. How many minibuses are needed?',a:'19',o:[['18','down'],['18 r 6','raw']]},
 {q:'Which check shows that 4932 ÷ 6 = 822 is right?',a:'822 × 6 = 4932',o:[['4932 × 6','wrongop'],['822 + 6','add']]},
 {q:'How many digits does the answer to 3528 ÷ 7 have?',a:'3, because 3 thousands cannot be shared between 7',o:[['4, one for each digit','digits'],['2, because there is a 0','dropzero']]},
 {q:'In 845 ÷ 5, which digit do you share first?',a:'8, the hundreds',o:[['5, the ones','right'],['4, the tens','mid']]}];
return{HUE,FONT,PLACE,SCENES,HEAD,TELL,WON,QS}})();
