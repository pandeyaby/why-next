/* Data for flaggrowup (Human life stages: growing up and growing older; Science, Organisms & Life Processes, ages
   9-10; NC 2013 Year 5 Animals including humans "describe the changes as humans develop to old age"): colours,
   height data, puberty timing, life-stage cards, scene text and challenge questions.
   Heights are medians, rounded to the nearest cm: ages 0-5 from the WHO Child Growth Standards (2006), ages 6-18 from
   the WHO Growth Reference 2007 (5-19 years). Medians smooth out each child's own growth spurt, which is sharper.
   Adult height loss follows Sorkin, Muller and Andres (1999, Am J Epidemiol 150:969): from age 30, men lose about
   3 cm by 70 and 5 cm by 80, women about 5 cm by 70 and 8 cm by 80. Puberty timing follows the NHS (Stages of puberty;
   Early or late puberty): girls usually start between 8 and 13, boys between 9 and 14; no signs by 13 (girls) or 14
   (boys) is worth a check with a GP. Stage ages: WHO defines adolescence as 10 to 19 years; milk teeth start to fall
   out at about 6 (NHS); most babies walk by about 18 months (NHS). */
const HLKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#475569','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1e293b'],girl:['#be185d','#f9a8d4'],boy:['#0e7490','#67e8f9'],mark:['#7c3aed','#c4b5fd'],band:['#ede9fe','#2e1065'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const GIRL=[49,74,86,95,103,109,115,121,127,133,139,145,151,156,160,162,162,163,163];   /* cm, ages 0-18 */
const BOY=[50,76,88,96,103,110,116,122,127,133,138,143,149,156,163,169,173,175,176];
const OLD=[20,30,40,50,60,70,80],WOMAN=[163,163,163,162,161,158,155],MAN=[176,176,176,175,174,173,171];
const READ=[0,1,10,18],READOLD=[20,50,80],READSPURT=[12,15];
/* [name, girl?, age of first signs or -1 for none yet at 15] */
const FRIENDS=[['Mia',1,9],['Ava',1,13],['Leo',0,10],['Sam',0,14],['Zoe',1,11],['Kai',0,-1]];
const BANDS=[[8,13],[9,14]];         /* usual start: girls, boys */
const STAGES=[['Baby','0–1'],['Toddler','1–3'],['Child','3–10'],['Adolescent','10–19'],['Adult','20–64'],['Older adult','65+']];
/* [card, right stage, what to say if it is put somewhere else] */
const CARDS=[['First smile, first tooth',0,'The first smile comes at about 6 weeks and the first tooth at about 6 months: that is a baby.'],
 ['Learns to walk',1,'Most children walk by about 18 months: that is when a baby becomes a toddler.'],
 ['Milk teeth fall out',2,'Milk teeth start to fall out at about 6, years before puberty: that is childhood.'],
 ['Growth spurt, body hair',3,'The growth spurt and body hair come with puberty, in adolescence.'],
 ['Voice deepens or periods start',3,'These are puberty changes, so they happen in adolescence.'],
 ['Height stops going up',4,'Most people reach their full height by about 18 to 20: that is an adult.'],
 ['Grey hair, slower healing',5,'Hair turning grey and cuts healing more slowly are common in older adults.']];
const HEAD=['Drag along the ages, or use the buttons. Read the height at 0, 1, 10 and 18 years.','Now the adult years. Read the height at 20, 50 and 80.',
 'Compare girls and boys. Read the heights at 12 and at 15.','When does puberty start? Tap each friend to put them on the age line.',
 'Tap a change, then tap the life stage where it happens.'];
const TELL=['A growth chart: age 0 to 18 along the bottom, height in cm up the side, one line for girls and one for boys.','A chart of adult height from age 20 to 80 for women and men.',
 'The growth chart from age 8 to 18 with lines for girls and boys.','An age line from 6 to 16 with the usual puberty start ages shaded for girls and boys, and six friends.',
 'Six life stages from baby to older adult, and seven changes to place.'];
const WON=['About 25 cm in the first year, then about 6 cm a year, then growth stops near 18.','Height stays the same through adult life, then shrinks a few cm in old age.',
 'At 12 girls are a little taller; by 15 boys are taller. Girls start their spurt earlier.','Puberty starts at different ages: 8 to 13 for girls, 9 to 14 for boys.',
 'Every change is on its stage: baby, toddler, child, adolescent, adult, older adult.'];
const QS=[{q:'Which list puts the human life stages in order?',a:'baby, toddler, child, adolescent, adult, older adult',o:[['baby, child, toddler, adolescent, adult, older adult','order'],['toddler, baby, child, adult, adolescent, older adult','order']]},
 {q:'When does a person grow fastest?',a:'In the first year after birth',o:[['About the same every year','steady'],['In the teenage years','spurt']]},
 {q:'Who usually starts puberty first?',a:'Girls, by about a year',o:[['Boys','first'],['Everyone at exactly 12','same']]},
 {q:'Mia is 9 and has started puberty. Ava is 12 and has not. Who is unusual?',a:'Neither: both are in the usual range',o:[['Mia: 9 is too young','same'],['Ava: everyone has started by 12','same']]},
 {q:'What happens to most people\u2019s height in old age?',a:'It shrinks a few centimetres',o:[['It keeps growing','grow'],['It never changes after 18','grow']]},
 {q:'Which change is part of puberty?',a:'A growth spurt and body hair',o:[['Milk teeth falling out','teeth'],['Hair turning grey','old']]},
 {q:'Which change is common in older adults?',a:'Cuts take longer to heal',o:[['A growth spurt','old'],['Milk teeth fall out','teeth']]}];
function slipFor(tag){let m='People grow fastest as babies, change most at puberty, stop growing taller as adults and change again in old age.';
 if(tag==='order')m='A baby becomes a toddler at about 1, a child at about 3, an adolescent at about 10, an adult at about 20.';
 if(tag==='steady')m='Growth is not steady: about 25 cm in the first year, then about 6 cm a year, with a spurt at puberty.';
 if(tag==='spurt')m='The teenage spurt is about 6 to 9 cm a year. The first year after birth is about 25 cm.';
 if(tag==='first')m='Girls usually start puberty between 8 and 13 and boys between 9 and 14, so girls tend to start about a year earlier.';
 if(tag==='same')m='Puberty starts at different ages: anywhere from 8 to 13 for girls and 9 to 14 for boys is usual.';
 if(tag==='grow')m='Growing taller stops at about 18 to 20. Later, the discs in the spine get thinner, so people lose a few cm.';
 if(tag==='teeth')m='Milk teeth start to fall out at about 6, in childhood, long before puberty or old age.';
 if(tag==='old')m='Grey hair and slower healing come with old age. A growth spurt comes with puberty.';
 return m}
return{HUE,FONT,GIRL,BOY,OLD,WOMAN,MAN,READ,READOLD,READSPURT,FRIENDS,BANDS,STAGES,CARDS,HEAD,TELL,WON,QS,slipFor}})();
