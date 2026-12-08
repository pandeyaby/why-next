/* Data and drawing helpers for flagcalcpick (In your head or on paper? Choosing how to calculate; Maths, ages 7-8).
   Strategic choice of calculation method: look at the numbers first, then choose a mental method (a hundred changing,
   counting back from 1000, rounding to a near hundred and adjusting, counting on between close numbers) or a formal
   written column method when several columns need exchanging; then check any answer, written or from a calculator,
   with an estimate. National Curriculum in England, Year 3 Number: add and subtract mentally, 'add and subtract numbers
   with up to three digits, using formal written methods of columnar addition and subtraction', 'estimate the answer to
   a calculation and use inverse operations to check answers'. Threlfall (2009) ZDM 41(5): flexible mental calculation
   starts from noticing the numbers; Torbeyns, De Smedt, Ghesquiere and Verschaffel (2009) Educational Studies in
   Mathematics 71(1): children rarely count on (indirect addition) for subtractions such as 506 - 499 even where it is
   far quicker; Brown and VanLehn (1980) Cognitive Science 4(4): the 'smaller from larger' subtraction bug. */
const CPKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',HEAD='#c4b5fd',COL='#7dd3fc',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: head (0) or column (1), with the reason */
const SUMS=[{t:'345 + 200',to:0,why:'Only the hundreds change: 3 hundreds and 2 hundreds make 5. So 545.'},
 {t:'457 + 386',to:1,why:'7 + 6 and 5 + 8 both go over 10, so there are two exchanges to keep track of. Write it in columns.'},
 {t:'1000 \u2212 3',to:0,why:'Count back 3 from 1000: 999, 998, 997. A column would need exchanges through two zeros.'},
 {t:'398 + 145',to:0,why:'398 is nearly 400. Add 400 to get 545, then take the extra 2 away: 543.'},
 {t:'645 \u2212 278',to:1,why:'5 \u2212 8 and 3 \u2212 7 both need an exchange, and neither number is near a hundred. Write it in columns.'},
 {t:'506 \u2212 499',to:0,why:'The numbers are close: count on 1 to 500, then 6 more. The difference is 7.'}];
/* scene 2: count on from 499 to 506 on a number line */
const LINE={from:496,to:508,a:499,b:506,stop:500,gap:7,opts:[[7,'ok'],[13,'hops'],[193,'digit']]};
/* scene 3: round to a near hundred, then adjust */
const ROUNDS=[{a:398,b:145,near:400,picks:[390,400,410]},{a:299,b:136,near:300,picks:[200,300,310]}];
/* scene 4: 457 + 386 in columns: each place has one right and two wrong choices */
const COLUMN={a:[4,5,7],b:[3,8,6],places:[
 {name:'ones',opts:[['Write 3, carry 1 ten','ok'],['Write 13','two'],['Write 3, drop the 10','lost']]},
 {name:'tens',opts:[['Write 4, carry 1 hundred','ok'],['Write 3, carry 1','nocarry'],['Write 14','two']]},
 {name:'hundreds',opts:[['Write 8','ok'],['Write 7','nocarry'],['Write 17','two']]}],digits:[8,4,3]};
/* scene 5: does the answer make sense? ok = it does */
const CHECKS=[{who:'Ali, in columns',t:'345 + 278 = 523',ok:0,est:'350 + 280 is about 630, so 523 is too small. The carried hundred was lost: it is 623.'},
 {who:'Bea, in columns',t:'506 \u2212 499 = 193',ok:0,est:'506 and 499 are very close, so the difference must be small. 193 comes from taking 6 from 9 instead of exchanging. It is 7.'},
 {who:'Cal, in his head',t:'398 + 145 = 543',ok:1,est:'400 + 150 is about 550, so 543 makes sense.'},
 {who:'Kai, on a calculator',t:'645 \u2212 278 = 923',ok:0,est:'650 \u2212 280 is about 370, so 923 is far off. Kai pressed + instead of \u2212. It is 367.'}];
const ASKS=[{q:'Which way is best for 600 + 300?',a:'In my head: only the hundreds change',o:[['A written column: it always works','always'],['A calculator','always']]},
 {q:'Mo works out 299 + 136 as 300 + 136 = 436. What next?',a:'Take 1 away: 435',o:[['Add 1 more: 437','adjust'],['Stop: it is 436','adjust']]},
 {q:'What is 702 \u2212 698?',a:'4: count on 2 to 700, then 2 more',o:[['196','digit'],['14','hops']]},
 {q:'Jo adds 568 + 275 in columns and gets 733. What went wrong?',a:'Jo did not add the 1s she carried',o:[['Nothing: 733 is right','trust'],['Jo should have used a calculator','always']]},
 {q:'A calculator shows 1,848 for 398 + 145. What should you do?',a:'Estimate: about 550, so check the keys',o:[['Trust it: calculators are always right','trust'],['Write 1,848','trust']]},
 {q:'Which needs a written column method most?',a:'627 + 285',o:[['500 + 400','always'],['1000 \u2212 2','always']]}];
const INTRO=['Look at the numbers first. Drag each sum to the way you would work it out, or use the buttons.',
 '506 \u2212 499: the numbers are close. Count on from 499. Tap where the first hop lands, then the second.',
 '398 is nearly 400. Round it, add, then put it right.',
 '457 + 386 has two exchanges. Work it out in columns, from the ones.',
 'Every answer needs a check. Estimate: does each answer make sense?'];
const ALT=['A sum card and two boxes: In my head, and Written column. Six sums to sort.',
 'A number line from 496 to 508 with 499 and 506 marked. Tap where each hop lands.',
 'Two bars: 398, which is 2 short of 400, and 145. Buttons to round, add and adjust.',
 'A column sum: 457 plus 386, with a box for the ones, tens and hundreds.',
 'Four answers from Ali, Bea, Cal and Kai, each with Makes sense and Check again buttons.'];
const DONE=['Look first: easy numbers in your head, two or more exchanges on paper.','Count on for close numbers: 1 to 500, 6 more. 7, in two hops.','Round to the hundred, add, then take the extra away.','457 + 386 = 843. About 450 + 390 = 840, so it makes sense.','An estimate catches slips, from a pencil or a calculator.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* a hop arc from x0 to x1 above baseline y with a label */
function hop(g,x0,x1,y,lab,c,fs){const m=(x0+x1)/2,h=Math.min(60,Math.abs(x1-x0)*.6+18);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo(m,y-h*1.6,x1,y);g.stroke();
 g.fillStyle=c;g.beginPath();g.moveTo(x1,y);g.lineTo(x1-8,y-9);g.lineTo(x1+3,y-11);g.closePath();g.fill();g.font=`800 ${fs}${FONT}`;g.textAlign='center';g.textBaseline='bottom';g.fillText(lab,m,y-h*.8-4)}
/* a base-ten style bar of n, scaled so 500 fills width w */
function bar(g,x,y,w,h,n,c,gapC){const k=w/560,len=n*k;g.fillStyle=c;path(g,x,y,len,h,6);g.fill();if(gapC){const r=Math.ceil(n/100)*100;g.strokeStyle=gapC;g.setLineDash([5,4]);g.lineWidth=2;path(g,x+len,y,(r-n)*k+2,h,4);g.stroke();g.setLineDash([])}return len}
return{SUMS,LINE,ROUNDS,COLUMN,CHECKS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,HEAD,COL,FONT,path,lines,hop,bar}})();
