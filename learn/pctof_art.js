/* Data and drawing helpers for flagpctof (Calculating Percentages; Maths, ages 10-11). Per cent means out of 100, so
   100% is the whole amount. England's National Curriculum, Year 6 ratio and proportion: 'solve problems involving the
   calculation of percentages [for example, of measures, and such as 15% of 360] and the use of percentages for
   comparison'. The bar model: 10% is the amount divided by 10, 5% is half of 10%, 1% is the amount divided by 100,
   50% is a half and 25% a quarter; any per cent is built by adding these blocks (15% = 10% + 5%). */
const POKIT=(()=>{
const INK='#1e293b',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#64748b',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* block colours: white text on each passes 4.5:1 */
const TILE={50:'#6d28d9',25:'#be185d',10:'#1d4ed8',5:'#047857',1:'#b45309'};
const fmt=v=>String(Math.round(v*100)/100);
/* scene 1: shade tenths of a bar; scene 2: choose the 5% or 1% block (tags name the slip) */
const SHADE=[{n:360,p:10},{n:80,p:30},{n:250,p:70}];
const SPLIT=[{n:360,p:5,opts:[[72,'div5'],[18,'ok'],[36,'ten']]},{n:360,p:1,opts:[[36,'ten'],[0.36,'tiny'],[3.6,'ok']]},{n:80,p:5,opts:[[4,'ok'],[40,'half'],[16,'div5']]}];
const SPLITMSG={div5:Q=>`${Q.n} \u00f7 5 = ${fmt(Q.n/5)} is 20%, not 5%: five lots of it make all of ${Q.n}. 5% is half of 10%: half of ${fmt(Q.n/10)} is ${fmt(Q.n/20)}.`,
 ten:Q=>`${fmt(Q.n/10)} is 10% of ${Q.n}. ${Q.p}% is ${Q.p===5?'half':'a tenth'} of that: ${fmt(Q.n*Q.p/100)}.`,
 tiny:Q=>`That is 0.1%, ten times too small. 1% is ${Q.n} \u00f7 100 = ${fmt(Q.n/100)}.`,
 half:Q=>`${fmt(Q.n/2)} is 50%, half of all ${Q.n}. 5% is half of 10%: half of ${fmt(Q.n/10)} is ${fmt(Q.n/20)}.`};
/* scenes 3-4: build a per cent from blocks; pal = the blocks on offer */
const BUILD=[{n:360,p:15},{n:80,p:35},{n:250,p:12}],MORE=[{n:60,p:75},{n:80,p:90}];
/* scene 5: which is more? av and bv are the worked values */
const PAIRS=[{a:'20% of 90',b:'30% of 50',av:18,bv:15,yes:'Yes! 20% of 90 is 18 and 30% of 50 is 15. The smaller per cent gives more here, because 90 is bigger than 50.',slip:'30% is the bigger per cent, but of a smaller amount. Work them out: 20% of 90 = 18 and 30% of 50 = 15.'},
 {a:'30% off a \u00a360 coat',b:'\u00a315 off a \u00a360 coat',av:18,bv:15,pre:'\u00a3',yes:'Yes! 10% of \u00a360 is \u00a36, so 30% is 3 \u00d7 \u00a36 = \u00a318 off, more than \u00a315 off.',slip:'Work out the 30% first: 10% of \u00a360 is \u00a36, so 30% is \u00a318 off, which is more than \u00a315 off.'},
 {a:'Ali: 18 out of 25',b:'Bea: 34 out of 50',av:72,bv:68,pc:1,yes:'Yes! 18 out of 25 is 72 out of 100 (times 4), so 72%. 34 out of 50 is 68% (times 2). Ali did better.',slip:'Bea got more marks, but on a longer test. Change both to out of 100: 18 out of 25 is 72% and 34 out of 50 is 68%.'}];
const ASKS=[{q:'What is 15% of 200?',a:'30',w:'10% is 20 and 5% is 10, so 15% is 30',o:[['185','sub'],['13.3','div'],['20','tenonly']]},
 {q:'What is 5% of 240?',a:'12',w:'10% is 24, and 5% is half of that',o:[['48','div5'],['24','tenonly'],['1.2','tiny']]},
 {q:'Which is more money: 25% of \u00a340 or 40% of \u00a320?',a:'25% of \u00a340',w:'25% of \u00a340 is \u00a310 and 40% of \u00a320 is \u00a38',o:[['40% of \u00a320','bigpc'],['They are the same','same']]},
 {q:'Sam got 45 out of 50. Jo got 85 out of 100. Who did better?',a:'Sam',w:'45 out of 50 is 90 out of 100, and 90% beats 85%',o:[['Jo','raw'],['They did the same','same2']]},
 {q:'What is 1% of 750?',a:'7.5',w:'1% is 750 \u00f7 100',o:[['75','ten1'],['0.75','tiny']]},
 {q:'What is 90% of 50?',a:'45',w:'10% of 50 is 5, and 90% is 50 \u2212 5',o:[['40','sub10'],['5','tenonly']]}];
const SLIP={div5:'Dividing by 5 finds 20%, not 5%: five of those parts make the whole. 5% is half of 10%.',
 tenonly:'That is only the 10% block. Use it to build the per cent you were asked for: add more blocks, or take 10% away from 100%.',
 tiny:'That answer is ten times too small. 1% is the amount \u00f7 100, and 10% is the amount \u00f7 10.',
 bigpc:'A bigger per cent of a smaller amount can be less: 40% of \u00a320 is \u00a38, but 25% of \u00a340 is \u00a310.',
 same:'Work them out instead of guessing: 25% of \u00a340 is \u00a310 (a quarter), and 40% of \u00a320 is \u00a38.',
 same2:'Change both to out of 100: 45 out of 50 is 90 out of 100, and Jo got 85 out of 100. Sam did better.',
 ten1:'75 is 10% of 750. 1% is ten times smaller: 750 \u00f7 100 = 7.5.',
 sub10:'You took away 10, not 10%. 10% of 50 is 5, so 90% is 50 \u2212 5 = 45.'};
const INTRO=['Per cent means out of 100. The bar is the whole amount, 100%, cut into 10 equal parts. Each part is 10%. Tap parts to shade them.',
 '5% is half of 10%, and 1% is 10% divided by 10. The shaded part is 10%. Tap the block that is the size you are asked for.',
 'Build a per cent from blocks. Drag 10%, 5% and 1% blocks onto the bar, or tap them, until you reach the dashed line.',
 'Bigger per cents are quicker with 50% (a half) and 25% (a quarter) blocks. Build each one.',
 'Per cents help you compare. Work out each amount, or change scores to out of 100. Then tap the one that is more.'];
const ALT=['A bar of 360 cut into 10 equal parts, with none shaded.','A bar of 360 with one tenth shaded: 10% is 36. Three answer blocks below.',
 'An empty bar of 360 with a dashed line at 15%, and blocks for 10%, 5% and 1% below.','An empty bar of 60 with a dashed line at 75%, and blocks for 50%, 25%, 10%, 5% and 1% below.',
 'Two cards side by side: 20% of 90 and 30% of 50.','Challenge: questions about percentages of amounts.'];
const DONE=['10% is one part in ten: divide by 10. 30% is 3 parts and 70% is 7 parts.','5% is half of 10%. 1% is 10% \u00f7 10, the same as the amount \u00f7 100.',
 'Any per cent can be built from 10%, 5% and 1% blocks. Add up their values.','75% = 50% + 25%. And 90% is 100% take away 10%: 80 \u2212 8 = 72.',
 'A bigger per cent is not always more. Work out the amounts, or change to out of 100, then compare.',''];
function wrap(g,t,max,font){g.font=font;const out=[];let row='';for(const w of String(t).split(' ')){const tr=row?row+' '+w:w;if(row&&g.measureText(tr).width>max){out.push(row);row=w}else row=tr}if(row)out.push(row);return out}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TILE,fmt,SHADE,SPLIT,SPLITMSG,BUILD,MORE,PAIRS,ASKS,SLIP,INTRO,ALT,DONE,wrap}})();
