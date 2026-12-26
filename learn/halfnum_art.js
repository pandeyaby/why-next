/* Data for flaghalfnum (Half of a number: two equal groups; Maths, ages 4-6).
   Half of a number means sharing the things into two equal groups. Share one at a time: one for this plate, one for that
   plate. If both plates get the same number, each plate has half. Half of 6 is 3, half of 8 is 4, half of 10 is 5.
   Even numbers split into two equal groups. An odd number like 7 leaves one over, so it has no whole-number half here.
   Half of a double is the number you doubled: double 4 is 8, so half of 8 is 4. Two halves make the whole: 3 and 3 make 6.
   DfE (2021) Development Matters, Mathematics, Reception; DfE (2013) NC Mathematics Year 1. */
const HALFKIT=(()=>{
/* warm paper and ink, flat subject colours (Maths: blueberry), night values for the dark theme */
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 slot:['#F3ECDD','#332E27'],plate:['#FFFFFF','#3A352E'],plateRim:['#5B6B8C','#9FB0D6'],grape:['#7B4FB3','#A986DC'],
 grapeEdge:['#4E2F78','#D3C0F2'],berry:['#C8374A','#EE7A88'],leaf:['#4F7A32','#A9C77F'],sun:['#8A5F12','#E8BE62'],
 ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* step 0: share one at a time between two plates (guided) */
const SHARE0=[{n:6,kind:'grape'},{n:8,kind:'berry'},{n:4,kind:'grape'}];
/* step 1: how many is half? pick the number on each plate */
const HALF1=[{n:10,kind:'berry'},{n:6,kind:'grape'},{n:12,kind:'berry'},{n:2,kind:'grape'}];
/* step 2: even or odd? can it split into two equal groups with none left over */
const ODDS=[{n:7,kind:'grape'},{n:8,kind:'berry'},{n:5,kind:'grape'},{n:10,kind:'berry'},{n:9,kind:'grape'}];
/* step 3: use a double: double k is n, so half of n is k; and put two halves back together */
const DOUBLES=[{k:3},{k:5},{k:4},{k:6}];
/* step 4: Ted the teddy */
const TED=[{s:'Half of 8 is 4, because 4 and 4 make 8.',ok:true,why:'Yes! 8 shared into two equal groups gives 4 on each plate.'},
 {s:'Half of 6 is 4, because half means take away 2.',ok:false,why:'No. Half means two equal groups. 6 shared into two equal groups gives 3 and 3, so half of 6 is 3.'},
 {s:'7 grapes cannot go into two equal groups. One is left over.',ok:true,why:'Yes! 7 gives 3 and 3, and 1 is left over. 7 is odd.'},
 {s:'Double 5 is 10, so half of 10 is 5.',ok:true,why:'Yes! Half of a double is the number you doubled.'},
 {s:'Half of 10 is 2, because there are two plates.',ok:false,why:'No. Two is the number of plates. Each plate gets 5, so half of 10 is 5.'}];
const HEAD=['Share one at a time','How many is half?','Even or odd?','Use a double','Is Ted right?'];
const DONE=['You shared one at a time, and both plates got the same.','Each plate has half.',
 'Even numbers split into two equal groups. Odd numbers leave one over.','Half of a double is the number you doubled.',
 'Half: two equal groups.'];
const SAY=['Tap Share one to put the next grape on the plate that has fewer, or drag a grape to a plate. Share one at a time.',
 'The grapes are shared into two equal groups. How many is half? Tap the number.',
 'Share the grapes one at a time. Do the two plates get the same, or is one left over? Tap your answer.',
 'Look at the double. Then tap half of the big number.',
 'Ted the teddy says something about halves. Is Ted right?'];
const QS=[{q:'Half of 6 is...',a:'3',o:[['4','take2'],['2','plates']]},
 {q:'Half of 10 is...',a:'5',o:[['8','take2'],['2','plates']]},
 {q:'8 sweets are shared onto 2 plates, 4 each. How many is half of 8?',a:'4',o:[['2','plates'],['6','take2']]},
 {q:'Can 7 grapes go into two equal groups?',a:'No, one is left over',o:[['Yes, 3 and 4','uneven'],['Yes, 7 and 7','double']]},
 {q:'Double 4 is 8. What is half of 8?',a:'4',o:[['6','take2'],['2','plates']]},
 {q:'Ted says half of 6 is 4. Is Ted right?',a:'No, half of 6 is 3',o:[['Yes, half means take away 2','take2'],['Yes, 6 take away 2 is 4','take2']]}];
return{TONE,FONT,SHARE0,HALF1,ODDS,DOUBLES,TED,HEAD,DONE,SAY,QS}})();
/* Drawing for flaghalfnum: plates and fruit. Loaded before the lab. */
function halfDraw(g,tone,K){
function plate(x,y,w,h,label,count,hot){const k=g();k.save();k.fillStyle=tone('plate');k.strokeStyle=hot?tone('pick'):tone('plateRim');k.lineWidth=hot?4:2.5;
k.beginPath();k.ellipse(x,y,w/2,h/2,0,0,7);k.fill();k.stroke();k.beginPath();k.ellipse(x,y,w/2*.72,h/2*.62,0,0,7);k.lineWidth=1.5;k.stroke();
k.fillStyle=tone('soft');k.font='800 14'+K.FONT;k.textAlign='center';k.textBaseline='middle';if(label)k.fillText(label,x,y-h/2-12);k.restore()}
function fruit(kind,x,y,r){const k=g();k.save();const fill=kind==='berry'?'berry':'grape',edge=kind==='berry'?'warn':'grapeEdge';
k.fillStyle=tone(fill);k.strokeStyle=tone(edge);k.lineWidth=1.8;k.beginPath();
if(kind==='berry'){k.moveTo(x,y+r);k.bezierCurveTo(x-r*1.2,y+r*.2,x-r*.9,y-r*.8,x,y-r*.6);k.bezierCurveTo(x+r*.9,y-r*.8,x+r*1.2,y+r*.2,x,y+r)}else k.arc(x,y,r,0,7);
k.fill();k.stroke();k.fillStyle=tone('leaf');k.beginPath();k.ellipse(x+r*.25,y-r*.95,r*.45,r*.2,-.5,0,7);k.fill();
k.fillStyle='rgba(255,255,255,.45)';k.beginPath();k.arc(x-r*.3,y-r*.3,r*.22,0,7);k.fill();k.restore()}
return {plate,fruit}}
