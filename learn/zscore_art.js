/* Data for flagzscore (Standardising with z-scores; Mathematics, Data & Statistics, ages 16-18): colours, the five
   scenes (scores, means and standard deviations), scene text and challenge questions. z = (x − μ) ÷ σ counts how many
   standard deviations a value is above (+) or below (−) the mean, so values on different scales can be compared, and
   x = μ + zσ turns a z-score back into a value (CCSS S-ID.A.4; Edexcel 9MA0 and AQA 7357 A-level Statistics,
   Z = (X − μ)/σ; AP Statistics CED unit 1, standardized scores). Percentages below use the standard normal Φ and only
   hold when the data are roughly normal. The data set 2, 4, 4, 4, 5, 5, 7, 9 has mean 5 and (population) SD 2. */
const ZSKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],bg:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1f2a3d'],axis:['#334155','#cbd5e1'],curve:['#1d4ed8','#93c5fd'],fill:['#dbeafe','#1e3a5f'],mean:['#7c3aed','#c4b5fd'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],aim:['#c2410c','#fdba74'],phy:['#0e7490','#67e8f9'],chem:['#a21caf','#f0abfc']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: a maths test, mean 60, SD 8; place the scores with these z-scores */
const MEAS={mu:60,sd:8,lo:36,hi:84,targets:[2,-1,1.5]};
/* scene 2: work out z; each chip is a value with the slip that gives it */
const CALC=[{x:45,mu:54,sd:6,z:-1.5,chips:[[1.5,'sign'],[-9,'nodiv'],[-1.5,'ok'],[-0.25,'var']]},
 {x:130,mu:100,sd:15,z:2,chips:[[30,'nodiv'],[2,'ok'],[0.13,'var'],[8.67,'xs']]},
 {x:7.2,mu:6,sd:0.4,z:3,chips:[[-3,'sign'],[1.2,'nodiv'],[18,'xs'],[3,'ok']]}];
/* scene 3: two tests on different scales */
const COMP={a:{name:'Physics',x:85,mu:65,sd:16,z:1.25},b:{name:'Chemistry',x:78,mu:66,sd:6,z:2}};
/* scene 4: reaction times in ms, mean 250, SD 30; find the time for each z */
const REV={mu:250,sd:30,lo:160,hi:340,step:5,targets:[-1.5,2]};
/* scene 5: standardise a whole data set */
const SET={data:[2,4,4,4,5,5,7,9],mu:5,sd:2};
const fmt=n=>{const r=Math.round(n*100)/100;return(r<0?'\u2212':'')+Math.abs(r)};
const sgn=n=>(n>0?'+':'')+fmt(n);
/* standard normal cumulative probability (Abramowitz and Stegun 26.2.17, error under 1e-7) */
function phi(z){const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
const HEAD=['Drag the score along the line. Place the scores with z = 2, z = \u22121 and z = 1.5.','Tap the right z-score for each student.','Drag each result onto the shared z line, then tap the better one.','Drag the time to match each z-score.','Tap the steps in order and watch the mean and the SD.'];
const TELL=['A number line for a maths test, mean 60 and SD 8, marked every 8 marks from 36 to 84, with a score you can drag.','A student\u2019s score, the class mean and SD, and four possible z-scores to tap.','Two number lines, Physics mean 65 SD 16 and Chemistry mean 66 SD 6, above a shared z line from \u22123 to 3.','A line of reaction times from 160 to 340 ms, mean 250 and SD 30, with a time you can drag.','A dot plot of 2, 4, 4, 4, 5, 5, 7, 9 with buttons to take away the mean and divide by the SD.'];
const WON=['z = (x \u2212 60) \u00f7 8. Each z step is 8 marks: z = 2 is 76, z = \u22121 is 52, z = 1.5 is 72.','z = (x \u2212 \u03bc) \u00f7 \u03c3: take away the mean first, keep the sign, then divide by the SD (not the variance).','Physics z = 20 \u00f7 16 = 1.25; Chemistry z = 12 \u00f7 6 = 2. Chemistry is further above its class, so it is the better result.','x = \u03bc + z\u03c3: 250 + (\u22121.5)(30) = 205 ms, and 250 + 2(30) = 310 ms. A negative z here is a fast time.','Take away the mean, then divide by the SD: the new mean is 0, the new SD is 1, and the shape does not change.'];
const QS=[{q:'Mean 40, SD 5. What is the z-score of 32?',a:'\u22121.6',o:[['1.6','sign'],['\u22128','nodiv']]},
 {q:'X ~ N(100, 225). What is the z-score of 130?',a:'2',o:[['0.13','var'],['30','nodiv']]},
 {q:'Ana got 68 in History (mean 60, SD 4) and 81 in Art (mean 70, SD 11). Which result was better?',a:'History, z = 2 against z = 1',o:[['Art, because 81 is the higher mark','raw'],['Art, because 11 above the mean beats 8','rawdiff']]},
 {q:'Mean 20, SD 6. Which value has z = \u22120.5?',a:'17',o:[['23','revsign'],['19.5','addz']]},
 {q:'A sprinter\u2019s 100 m time has z = \u22122. What does that tell you?',a:'It is 2 SDs below the mean time: very fast',o:[['It is a mistake: a z-score cannot be negative','negbad'],['It is 2 seconds below the mean time','units']]},
 {q:'Every value in a data set is standardised. What are the new mean and SD?',a:'Mean 0 and SD 1',o:[['The same mean, and SD 1','shift'],['Mean 0, and the same SD','scale']]},
 {q:'Scores are roughly normal. Is a score with z = 2.5 unusual?',a:'Yes: under 1% of scores are that high',o:[['No: 2.5 is a small number','small'],['Yes: exactly 2.5% are above it','pct']]}];
function slipFor(tag){const S={sign:'Take x \u2212 \u03bc, in that order: 32 \u2212 40 = \u22128, so z = \u22128 \u00f7 5 = \u22121.6. Below the mean is negative.',
 nodiv:'\u22128 is the gap in marks. z counts standard deviations, so divide by \u03c3 = 5: z = \u22121.6.',
 var:'225 is the variance \u03c3\u00b2. Divide by \u03c3 = \u221a225 = 15: z = 30 \u00f7 15 = 2.',
 raw:'The two tests have different means and spreads, so raw marks cannot be compared. History z = 8 \u00f7 4 = 2, Art z = 11 \u00f7 11 = 1.',
 rawdiff:'11 marks is only 1 SD in Art (SD 11), but 8 marks is 2 SDs in History (SD 4). Compare z-scores, not gaps.',
 revsign:'z = \u22120.5 is below the mean: x = 20 + (\u22120.5)(6) = 20 \u2212 3 = 17.',
 addz:'Multiply z by the SD before adding: x = 20 + (\u22120.5 \u00d7 6) = 17, not 20 \u2212 0.5.',
 negbad:'A negative z just means below the mean. For a race time, below the mean means faster.',
 units:'z has no units: it counts standard deviations, not seconds. z = \u22122 is 2 SDs below the mean.',
 shift:'Taking away the mean moves the centre to 0, and dividing by the SD makes the spread 1, so the mean is 0 too.',
 scale:'Dividing by the SD also changes the spread: the new SD is \u03c3 \u00f7 \u03c3 = 1.',
 small:'z = 2.5 is 2.5 SDs above the mean. In a normal model under 1% (about 0.6%) of values are that high, so it is unusual.',
 pct:'z = 2.5 is not 2.5%. In a normal model about 0.6% of values lie above z = 2.5.'};
 return S[tag]||'Write z = (x \u2212 \u03bc) \u00f7 \u03c3 and put the numbers in.'}
return{PAL,FACE,MEAS,CALC,COMP,REV,SET,fmt,sgn,phi,HEAD,TELL,WON,QS,slipFor}})();
