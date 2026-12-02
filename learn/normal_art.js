/* Data and maths for flagnormal (The normal distribution; Mathematics, ages 16-18; CCSS HSS-ID.A.4, AQA 7357 and
   Edexcel 9MA0 statistics: X ~ N(mu, sigma^2), symmetric bell curve, points of inflection at mu +/- sigma, total area 1,
   about 68%, 95% and 99.7% within 1, 2 and 3 standard deviations (exact: 68.27%, 95.45%, 99.73%).
   Peak height is 1 / (sigma sqrt(2 pi)), so doubling sigma halves it. The apple and height models are stated as models
   in the lab (N(150, 10^2) grams; N(170, 8^2) cm, the topic's own assessment prompt), not as survey data. */
const NRM=(()=>{
const INK='#0f172a',PAPER='#f8fafc',BLUE='#1d4ed8',SKY='#93c5fd',GOLD='#b45309',GOOD='#15803d',BAD='#b91c1c',GRID='#94a3b8',FF='px system-ui,-apple-system,Segoe UI,sans-serif';
/* erf by Abramowitz and Stegun 7.1.26 (error under 1.5e-7) */
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+.3275911*x),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return s*y}
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
const pdf=(x,m,s)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
/* expected counts of n values of N(m, s^2) in bins of width w from a to b: a smooth, honest 'data' histogram */
function bins(n,m,s,a,b,w){const out=[];for(let x=a;x<b;x+=w)out.push({x0:x,x1:x+w,c:n*(Phi((x+w-m)/s)-Phi((x-m)/s))});return out}
/* the 68-95-99.7 pieces between whole standard deviations, from below -3 to above +3 */
const PIECES=[.15,2.35,13.5,34,34,13.5,2.35,.15];
function ruleArea(lo,hi){let a=lo===-3?PIECES[0]:0;for(let k=lo;k<hi;k++)a+=PIECES[k+4];if(hi===3)a+=PIECES[7];return Math.round(a*100)/100}  /* lo, hi in -3..3; -3 means 'and below', +3 'and above' */
const fmt=v=>(Math.round(v*100)/100).toString();
const DATA=[{t:'Heights of adult women in one country',s:'Adult heights',fit:1,why:'Fits: a single group, piled up in the middle, tailing off evenly both ways.',k:'bell'},
 {t:'Household incomes in a town',s:'Incomes',fit:0,why:'Not normal: incomes are skewed right. A few very high incomes make a long right tail, and none can be below 0.',k:'skew'},
 {t:'Errors when one length is measured many times',s:'Measuring errors',fit:1,why:'Fits: small random errors either way, symmetric about the true length.',k:'bell'},
 {t:'Heights of 6-year-olds and their parents together',s:'Children and parents',fit:0,why:'Not normal: two groups make two peaks (bimodal). Model each group on its own.',k:'two'},
 {t:'Scores from rolling one fair dice',s:'One dice',fit:0,why:'Not normal: each score 1 to 6 is equally likely, so the bars are flat (uniform).',k:'flat'},
 {t:'Masses of apples from one orchard',s:'Apple masses',fit:1,why:'Fits: one crop, most near the mean, a few light and a few heavy.',k:'bell'}];
const BINS=['Normal model fits','Not a good fit'];
const QUIZ=[{q:'X ~ N(50, 5\u00b2). About what percentage of values are above 60?',a:'2.5%',o:[['5%','onetail'],['95%','flip']]},
 {q:'IQ-style scores are modelled as N(100, 15\u00b2). About what percentage lie between 85 and 115?',a:'68%',o:[['95%','k2'],['34%','half']]},
 {q:'Keep the mean, double \u03c3. What happens to the height of the peak?',a:'It halves',o:[['It doubles','height'],['It stays the same','same']]},
 {q:'X ~ N(20, 9). What is the standard deviation?',a:'3',o:[['9','var'],['81','square']]},
 {q:'Which of these is least suited to a normal model?',a:'Waiting times: many short, a few very long',o:[['Adult heights','fits'],['Repeated measurement errors','fits']]},
 {q:'X ~ N(170, 8\u00b2) for heights in cm. What is P(X = 170) exactly?',a:'0: a single value has no area',o:[['The height of the peak','exact'],['50%','exact']]},
 {q:'Where are the points of inflection of the normal curve?',a:'At \u03bc \u2212 \u03c3 and \u03bc + \u03c3',o:[['At \u03bc \u2212 2\u03c3 and \u03bc + 2\u03c3','infl'],['At the peak','infl']]}];
const TXT=['Each ball bounces left or right at every row of pegs, by chance. Tap the board to drop balls and watch the pile.',
 'The mean \u03bc sets where the curve is centred. Drag the curve so its peak sits on the apple data.',
 'The standard deviation \u03c3 sets the spread. Drag the orange handle at \u03bc + \u03c3, where the curve changes from bending down to bending up.',
 'The area under the curve is a proportion: all of it is 100%. Drag the handle to shade a band either side of the mean.',
 'Heights are modelled as N(170, 8\u00b2) in cm. Drag the two handles to shade each range, and read off the percentage.',
 'A normal model needs one group, symmetric, with thin tails. Sort each data set.'];
const SEE=['A board of pegs over eleven bins, empty so far.','A histogram of 200 apple masses from 115 g to 185 g, and a normal curve centred at 130 g.',
 'Apple data with spread 10 g, and a normal curve with mean 150 g and spread 6 g. Its peak height is shown.',
 'A standard normal curve with a band shaded from 0.5 standard deviations below the mean to 0.5 above.','A curve for heights from 146 cm to 194 cm, shaded from 154 cm to 170 cm, with a handle at each end.',
 'Six data sets to sort: normal model fits, or not a good fit.'];
const DONE=['Chance left-right bounces pile up into a symmetric bell, highest in the middle.','The mean moved; the shape did not. Adding 10 g to every apple shifts the curve 10 g right.',
 'From \u03c3 = 10 to \u03c3 = 20 the curve is twice as wide and the peak half as high: the area stays 1.','About 68% within 1\u03c3, 95% within 2\u03c3, 99.7% within 3\u03c3.',
 'Add the pieces: 34 + 34 = 68; 2.35 + 0.15 = 2.5; 13.5 + 34 + 34 = 81.5.','Use a normal model only for one symmetric group with thin tails.'];
return{INK,PAPER,BLUE,SKY,GOLD,GOOD,BAD,GRID,FF,erf,Phi,pdf,bins,ruleArea,PIECES,fmt,DATA,BINS,QUIZ,TXT,SEE,DONE}})();
