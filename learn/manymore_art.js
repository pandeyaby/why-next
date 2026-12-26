/* Data for flagmanymore (How many more? Count the ones left over; Mathematics, ages 4-5).
   Match two groups one to one; the things left over, with no partner, show how many more; count only the leftovers;
   add that many to the smaller group to make them the same; nothing left over means 0 more.
   DfE (2021) Development Matters, Mathematics; EYFS ELG Numerical Patterns. */
const MANYMOREKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],warnbg:['#FBE5DE','#4A241C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 top:['#2F55B8','#8FAAF0'],bot:['#C8641A','#F2A15E'],pair:['#3F5A24','#B5D48A'],left:['#8A3E8F','#E0A0E4'],
 tray:['#F3EBDD','#2A2621'],white:['#FFFFFF','#E8E2D6'],ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
const TOP='blue circles',BOT='orange squares';
/* rounds: a = top row count, b = bottom row count, spread = bottom row spread out (looks longer) */
const MATCH=[{a:5,b:3},{a:4,b:6},{a:6,b:4,spread:true}];
const COUNT=[{a:5,b:2},{a:7,b:4},{a:3,b:6}];
const ONLY=[{a:6,b:2},{a:5,b:1},{a:2,b:7}];
const SAME=[{a:3,b:5},{a:6,b:4},{a:2,b:2}];
const ZERO=[{a:4,b:4},{a:5,b:3},{a:6,b:6}];
const TED=[{s:'5 circles and 3 squares. I matched them. 2 circles are left over, so there are 2 more circles.',ok:true,why:'Yes! Count only the ones left over. 2 circles have no square, so there are 2 more circles.'},
 {s:'5 circles and 3 squares. There are 5 more circles, because I count all the circles.',ok:false,why:'No. Count only the circles left over, not all the circles. 2 are left over, so there are 2 more.'},
 {s:'4 circles and 4 squares. Nothing is left over, so there are 0 more.',ok:true,why:'Yes! Nothing left over means the groups are the same, so there are 0 more.'},
 {s:'3 circles and 5 squares. I add 2 circles, and now both groups have 5.',ok:true,why:'Yes! 2 squares were left over, so adding 2 to the smaller group makes them the same.'},
 {s:'6 circles and 4 squares. To make them the same, I add 6 squares.',ok:false,why:'No. 2 circles are left over, so add 2 squares, not 6. Then both groups have 6.'}];
const HEAD=['Match them one to one','Count the ones left over','Count only the leftovers','Make them the same','Nothing left over?','Is Ted right?'];
const DONE=['You matched them one to one. The ones left over show how many more.','You counted the ones left over. That is how many more.',
 'You counted only the leftovers, not the whole group.','You made the groups the same by adding the leftovers.',
 'Nothing left over means the same: 0 more.','Count the ones left over to find how many more.'];
const SAY=['Drag each orange square up to a blue circle, or tap a square and then a circle, to make pairs.',
 'Match the groups one to one. Then count the ones left over and tap that number.',
 'How many more? Count only the ones left over, not the whole group. Tap the number.',
 'Match the groups. Then drag spare things, or tap Add one, to give the smaller group as many as were left over.',
 'Match the groups. If nothing is left over, the groups are the same: 0 more. Tap how many more.',
 'Ted says something about how many more. Is Ted right?'];
const QS=[{q:'5 cars and 3 buses are matched. 2 cars are left over. How many more cars?',a:'2',o:[['5','whole'],['3','small']]},
 {q:'6 cups and 2 plates are matched. 4 cups are left over. How many more cups?',a:'4',o:[['6','whole'],['2','small']]},
 {q:'Ted says 7 apples and 4 pears means 7 more apples. What did Ted count?',a:'All the apples, not just the leftovers',o:[['Only the leftovers','misc'],['The pears','misc']]},
 {q:'4 stars and 4 moons. Nothing is left over. How many more stars?',a:'0',o:[['4','whole'],['1','misc']]},
 {q:'3 hats and 5 coats. 2 coats are left over. How many hats make them the same?',a:'2',o:[['5','whole'],['3','small']]},
 {q:'After matching, which things do you count to find how many more?',a:'Only the ones left over',o:[['All of the bigger group','whole'],['All of the smaller group','small']]}];
return{TONE,FONT,TOP,BOT,MATCH,COUNT,ONLY,SAME,ZERO,TED,HEAD,DONE,SAY,QS}})();
