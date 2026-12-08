/* Data for flagmislead (Spotting misleading graphs and statistics; Maths, ages 13-15). Five tricks from the GCSE and
   CCSS S-IC.6 lists of ways a display misleads: a truncated vertical axis, unequal intervals on the time axis, a
   picture scaled in two directions (area grows as the square of the scale factor), a cherry-picked time window, and an
   average (the mean) pulled by one extreme value where the median describes a typical person. */
const MGKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: two brands, percent of users happy */
const HAPPY=[['Brand A',92],['Brand B',96]];
/* scene 2: equally spaced labels hide two 10-year gaps; the real rate is 2 a year all along */
const YEARS=[2000,2010,2020,2021,2022,2023],TREES=[20,40,60,62,64,66];
/* scene 3: bikes sold, doubled */
const BIKES=[['2022',20],['2023',40]];
/* scene 4: a price index over 24 months; months 13 to 17 fall 30%, the whole run rises 20% */
const PRICE=[100,104,107,110,108,113,117,120,122,125,127,129,130,128,112,100,91,97,103,108,111,115,118,120];
const PICKED=[13,17];
/* scene 5: yearly pay in thousands of pounds at a small firm; the last one is the boss */
const PAY=[20,21,22,22,23,24,25,26,26,250];
const ASKS=[{q:'A bar chart\u2019s vertical axis starts at 90. Bar B looks 3 times as tall as bar A. What should you check first?',a:'Where the axis starts',o:[['The colours of the bars','axis'],['Nothing: 3 times as tall means 3 times as much','axis']]},
 {q:'Sales doubled, so an advert drew its bike picture twice as tall and twice as wide. How many times bigger does it look?',a:'4 times, because the area is 2 \u00d7 2',o:[['2 times','area'],['It looks the same size','area']]},
 {q:'A time axis is labelled 2000, 2010, 2020, 2021, 2022 at equal spacing. What is wrong?',a:'The intervals are not equal',o:[['Nothing: the labels go up','interval'],['It should start at year 0','axis']]},
 {q:'An advert shows only the 4 months when prices fell, out of 2 years of data. What is this called?',a:'Cherry-picking the data',o:[['A fair sample','window'],['A truncated axis','axis']]},
 {q:'Nine people earn about \u00a323k and one earns \u00a3250k. Which average best describes typical pay?',a:'The median',o:[['The mean','average'],['The highest value','average']]},
 {q:'Which change makes a misleading bar chart fair?',a:'Start the axis at 0 and keep the bars the same width',o:[['Draw the bars in 3-D','area'],['Show only the best year','window']]},
 {q:'A company says its average pay is \u00a345 900 when most staff earn under \u00a327k. How?',a:'It used the mean, pulled up by one very high pay',o:[['It used the median','average'],['It used a truncated axis','axis']]}];
const INTRO=['An advert compares two brands. Drag the slider to move where the vertical axis starts, and watch how big the gap looks.',
 'This graph says growth slowed down after 2020. Look at the years on the axis. Tap each gap that is not 1 year.',
 'Bike sales doubled. The advert drew the bike twice as tall and twice as wide. Drag the slider until the picture\u2019s area is only twice as big.',
 'An advert says prices crashed 30%. Drag the two handles to find the months it chose, then show all 24 months.',
 'Ten people work here. The advert says average pay is \u00a345 900. Drag the boss\u2019s dot, then pick the fairer average.'];
const ALT=['A bar chart of percent of users happy: Brand A 92, Brand B 96, with a vertical axis that starts at 90 and a slider for the axis start.',
 'A line graph of trees planted, with years 2000, 2010, 2020, 2021, 2022 and 2023 equally spaced along the bottom.',
 'Two bike pictures for 20 and 40 thousand bikes sold, with a slider for the size of the second picture.',
 'A line graph of a price over 24 months with a window between two handles.',
 'A dot plot of ten yearly pays from 20 to 250 thousand pounds, with the mean and the median marked.'];
const DONE=['From 0, the bars are 92 and 96: B is about 4% more, not 3 times.','Spaced by real years, it is a straight line: 2 more a year all along.','Scale factor about 1.41 (\u221a2) gives twice the area. Fair pictograms repeat one icon instead.','Months 13 to 17 fall 30%, but over all 24 months the price rose 20%.','The mean is pulled up by one pay. The median, \u00a323 500, describes a typical worker.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* a simple bike, fitting a box w by h with its bottom-left at (x,y) */
function bike(g,x,y,w,h,col){const r=Math.min(w*.22,h*.36),y0=y-r-2,ax=x+r+2,bx=x+w-r-2;g.save();g.lineWidth=Math.max(2,w*.035);g.strokeStyle=col;g.lineCap='round';
 g.beginPath();g.arc(ax,y0,r,0,7);g.moveTo(bx+r,y0);g.arc(bx,y0,r,0,7);g.stroke();const sx=x+w*.42,sy=y0-r*1.1;
 g.beginPath();g.moveTo(ax,y0);g.lineTo(sx,sy);g.lineTo(x+w*.62,y0);g.lineTo(ax,y0);g.moveTo(sx,sy);g.lineTo(x+w*.7,sy);g.lineTo(bx,y0);g.moveTo(x+w*.7,sy);g.lineTo(x+w*.66,sy-r*.5);g.lineTo(x+w*.78,sy-r*.5);
 g.moveTo(sx-w*.06,sy-r*.25);g.lineTo(sx+w*.06,sy-r*.25);g.stroke();g.restore()}
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
function median(a){const b=[...a].sort((p,q)=>p-q),n=b.length;return n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,HAPPY,YEARS,TREES,BIKES,PRICE,PICKED,PAY,ASKS,INTRO,ALT,DONE,rr,lines,bike,mean,median}})();
