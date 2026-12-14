/* Data for flagvenn (Venn and Carroll diagrams: sorting by two rules; Maths, ages 7-9).
   Sources: NCETM National Curriculum Resource Tool, Year 3 statistics ('sort and classify objects, numbers or shapes
   according to two criteria, and display this work on Venn and Carroll diagrams'); DfE (2013) National Curriculum,
   Year 2 statistics and geometry (sorting by category and by shape properties); DfE (2020) Mathematics guidance: key
   stages 1 and 2 (non-statutory), Year 5 Venn task on factors and multiples. Region codes: 'A' fits the first rule
   only, 'B' the second rule only, 'AB' both rules (the overlap), 'N' neither rule (inside the box, outside both
   circles). In a Carroll diagram the columns are rule A and not A, the rows are rule B and not B. */
const VNKIT=(()=>{
const SHADE={hi:['rgba(124,58,237,.2)','rgba(196,181,253,.24)'],ink:['#0f172a','#f1f5f9'],mute:['#334155','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],edge:['#475569','#94a3b8'],
 fillA:['rgba(37,99,235,.16)','rgba(96,165,250,.22)'],fillB:['rgba(217,119,6,.16)','rgba(251,191,36,.2)'],ringA:['#1d4ed8','#93c5fd'],ringB:['#b45309','#fcd34d'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],no:['#b91c1c','#fca5a5'],glow:['#7c3aed','#c4b5fd'],chip:['#eef2ff','#312e81']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* rules: name on the diagram, its opposite for a Carroll diagram, what it says about a thing that fits or does not, test */
const R={even:{n:'Even',not:'Not even',y:'is even',no:'is not even',f:x=>x%2===0},three:{n:'In the 3s',not:'Not in the 3s',y:'is in the 3s',no:'is not in the 3s',f:x=>x%3===0},
 four:{n:'4 sides',not:'Not 4 sides',y:'has 4 sides',no:'does not have 4 sides',f:s=>s.sides===4},right:{n:'Right angle',not:'No right angle',y:'has a right angle',no:'has no right angle',f:s=>s.right},
 less10:{n:'Less than 10',not:'10 or more',y:'is less than 10',no:'is not less than 10',f:x=>x<10},five:{n:'In the 5s',not:'Not in the 5s',y:'is in the 5s',no:'is not in the 5s',f:x=>x%5===0},
 odd:{n:'Odd',not:'Not odd',y:'is odd',no:'is not odd',f:x=>x%2===1},more10:{n:'More than 10',not:'10 or less',y:'is more than 10',no:'is not more than 10',f:x=>x>10}};
/* shapes: outline points (unit size), number of sides, has a right angle, which corner gets the right-angle mark */
const SH={square:{t:'square',p:[[-1,-1],[1,-1],[1,1],[-1,1]],sides:4,right:true,ra:0},
 oblong:{t:'rectangle',p:[[-1.35,-.75],[1.35,-.75],[1.35,.75],[-1.35,.75]],sides:4,right:true,ra:0},
 rtri:{t:'right-angled triangle',p:[[-1,-1.05],[-1,1],[1.15,1]],sides:3,right:true,ra:1},
 rhombus:{t:'rhombus with no right angle',p:[[0,-1.2],[.85,0],[0,1.2],[-.85,0]],sides:4,right:false},
 etri:{t:'triangle with no right angle',p:[[0,-1.1],[1.1,.85],[-1.1,.85]],sides:3,right:false},
 hex:{t:'hexagon',p:[0,1,2,3,4,5].map(k=>[Math.cos(k*Math.PI/3)*1.1,Math.sin(k*Math.PI/3)*1.1]),sides:6,right:false}};
/* scenes 0-2: rule A, rule B, things to sort (numbers or shape keys) */
const SORTS=[{a:'even',b:'three',items:[4,9,6,10,3,12,8,15]},
 {a:'four',b:'right',items:['square','rtri','rhombus','etri','oblong','hex']},
 {a:'even',b:'three',items:[6,7,9,4,5,12,3,10]}];
/* scene 4: a finished diagram to read */
const READ={a:'even',b:'less10',items:[2,4,6,8,12,14,16,1,3,5,7,9,11,13,15],
 qs:[{q:'How many numbers are even and less than 10?',a:4,o:[4,3,7],tip:{7:'7 is all the even numbers. Even and less than 10 is only the overlap.',x:'Count the overlap: it is the part that fits both rules.'}},
 {q:'How many numbers are even?',a:7,o:[3,7,4],tip:{3:'3 is only the Even part outside the overlap. The overlap numbers are even too: 3 + 4 = 7.',x:'4 is only the overlap. Add the 3 even numbers outside it: 3 + 4 = 7.'}},
 {q:'How many numbers fit neither rule?',a:3,o:[0,3,5],tip:{x:'Neither means outside both circles but inside the box. Count those numbers.'}}]};
/* scene 5: hidden rules to find */
const GUESS={a:'five',b:'even',items:[5,15,25,10,20,4,8,14,7,9],pick:['odd','five','more10','even']};
const HEAD=['Drag each number into the right place. Fits both rules? Put it in the middle.',
 'Sort the shapes. Some shapes fit neither rule.',
 'This is a Carroll diagram. Drag each number into the box that fits both labels.',
 'Tap a box in the Carroll diagram, then tap the part of the Venn diagram that matches it.',
 'Read the Venn diagram. Tap a part to count it, then answer with the buttons.',
 'The labels are hidden. Tap a circle, then pick the rule that fits every number in it.'];
const SAY=['Venn diagram: a box with two circles, Even and In the 3s. A number card waits below.',
 'Venn diagram: a box with two circles, 4 sides and Right angle. A shape card waits below.',
 'Carroll diagram: a grid with Even and Not even across the top, In the 3s and Not in the 3s down the side.',
 'A Carroll diagram on one side and a Venn diagram on the other, with the same two rules.',
 'Venn diagram with Even and Less than 10, already filled with 15 numbers.',
 'Venn diagram with two hidden rules and 10 numbers already sorted.'];
const DONE=['Numbers that fit both rules go in the overlap: 6 and 12 are even and in the 3s.',
 'Shapes that fit neither rule still go in the box, outside both circles.',
 'Each Carroll box fits one label from the top and one from the side. 7 and 5 go in the Not even, Not in the 3s box.',
 'Every Carroll box matches one part of the Venn diagram. Not even and not in the 3s is the outside part.',
 'To count a whole circle, count the overlap too: 3 even only plus 4 in the middle is 7 even numbers.',
 'A rule must fit every number in its circle and no number outside it.'];
/* challenge: answer, wrong options [text, slip tag], scene to draw */
const QS=[{q:'12 is even and in the 3s. Where does it go?',a:'In the overlap of the two circles',o:[['In the Even circle only','onecircle'],['Outside both circles','outside']],d:'venn'},
 {q:'7 is not even and not in the 3s. Where does it go?',a:'Inside the box, outside both circles',o:[['Leave it off the diagram','leaveout'],['In the overlap','bothwrong']],d:'venn'},
 {q:'In a Carroll diagram with Even and Not even, where does 9 go?',a:'In the Not even column',o:[['In the Even column','oddeven'],['In both columns','twice']],d:'carroll'},
 {q:'The Even circle has 3 numbers on its own and 4 in the overlap. How many numbers are even?',a:'7',o:[['3','crescent'],['4','overlaponly']],d:'venn'},
 {q:'Which Carroll box matches the overlap of the Venn diagram?',a:'The box that is Even and In the 3s',o:[['The box that is Not even and Not in the 3s','neitherbox'],['There is no matching box','nomatch']],d:'carroll'},
 {q:'A circle holds 5, 10, 15 and 20. Which rule fits?',a:'In the 5s',o:[['Odd','oddrule'],['Even','evenrule']],d:'venn'},
 {q:'Can one number go in two places on a Venn diagram?',a:'No: each thing has exactly one place',o:[['Yes, once in each circle','twice'],['Yes, if it fits neither rule','leaveout']],d:'venn'},
 {q:'Nothing is in the overlap. What does that tell you?',a:'Nothing fits both rules',o:[['The diagram is wrong','emptybad'],['Every number fits both rules','bothwrong']],d:'venn'}];
/* challenge feedback for each slip (the lab keeps the commonest three in its own code) */
const SLIP={outside:'Outside both circles is for things that fit neither rule. 12 fits both.',bothwrong:'The overlap is only for things that fit both rules. Test each rule on its own.',
 oddeven:'9 is odd, so it is not even. It goes in the Not even column.',twice:'A thing goes in one place only. A rule and its opposite never share a thing.',
 overlaponly:'4 counts only the overlap. The 3 numbers on their own are even too: 3 + 4 = 7.',neitherbox:'That box fits neither rule: it matches the part outside both circles.',
 nomatch:'Every Carroll box matches one Venn part. Even and In the 3s is the overlap.',oddrule:'10 and 20 are in the circle, and they are not odd. The rule must fit every number.',
 evenrule:'5 and 15 are in the circle, and they are not even. The rule must fit every number.',emptybad:'An empty part is fine. It tells you no number fits both rules.'};
/* feedback while sorting and matching: a Carroll box matched to the wrong Venn part, or a card dropped outside */
const TIPS={N:'That box fits neither rule, so it matches the part outside both circles.',AB:'That box fits both rules, so it matches the overlap.',
 A:'That box fits one rule only, so it matches the Even circle without the overlap.',B:'That box fits one rule only, so it matches the In the 3s circle without the overlap.',
 grid:'Every number goes in one of the four boxes.',box:'Everything goes inside the box.',nbox:' Things that fit neither rule sit outside the circles but inside the box.'};
return {SHADE,FONT,R,SH,SORTS,READ,GUESS,HEAD,SAY,DONE,QS,SLIP,TIPS}})();
