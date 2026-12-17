/* Data for flagkeeptrack (Counting things you cannot move: rows, circles and scattered; Maths, Counting & Cardinality,
   ages 4-5). When things cannot be moved into a line, the counter has to keep track of which ones are already counted.
   A row has two ends: start at one end and go along. A circle has no end, so mark or remember the one you start on and
   stop when the count comes back to it. A scatter has no order, so mark (tick) each one as it is counted, or go across
   in lines like reading. Any one can be first; the last number said is still how many (Gelman and Gallistel 1978).
   Line, then array and circle, then scattered is the order of difficulty in CCSS K.CC.B.5 (up to 20 in a line, array
   or circle; up to 10 scattered). Keeping-track slips (missing one, counting one twice, going round a circle again)
   are described by Fuson (1988) Children's Counting and Concepts of Number and Potter and Levy (1968) Child
   Development 39(1): 265-272. Positions are fractions of the scene so they fit any screen. */
const TRACKKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],water:['#bfdbfe','#1e3a8a'],plate:['#e5e7eb','#334155'],
 sky:['#1e1b4b','#020617'],duck:['#facc15','#fde047'],beak:['#c2410c','#fb923c'],biscuit:['#b45309','#f59e0b'],crumb:['#78350f','#78350f'],
 star:['#fde68a','#fde68a'],fish:['#ea580c','#fb923c'],tag:['#1d4ed8','#93c5fd'],tagtx:['#ffffff','#0f172a'],mark:['#be185d','#f9a8d4'],
 pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],bo:['#0f766e','#5eead4']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 2: 8 stars scattered in the sky; scene 3: 9 fish in a pond (x, y as fractions of the picture) */
const STARS=[[.14,.22],[.42,.16],[.78,.2],[.26,.52],[.6,.44],[.88,.58],[.12,.84],[.5,.8]];
const FISH=[[.14,.24],[.4,.18],[.7,.26],[.9,.5],[.24,.56],[.56,.52],[.1,.86],[.42,.84],[.76,.82]];
const ROW=6,RING=7,FISHN=FISH.length;
/* scene 3: answer buttons for "How many fish?" */
const FISHPICK=[7,8,9,10];
/* scene 4: the puppet Bo counts. kind: row | ring | scatter. n = how many there really are.
   tags = Bo's numbers on each thing in order ([] = missed, two numbers = counted twice). a = 0 right, 1 missed one, 2 counted one twice */
const BO=[{kind:'scatter',n:5,tags:[[1],[2],[],[3],[4]],a:1,why:'One star has no number. Bo missed it, so 4 is too few. There are 5.'},
 {kind:'ring',n:5,tags:[[1,6],[2],[3],[4],[5]],a:2,why:'Bo went past the start and said 6 on the first biscuit again. Stop at the start: there are 5.'},
 {kind:'row',n:4,tags:[[1],[2],[3],[4]],a:0,why:'Bo started at one end, gave each duck one number and stopped at the other end. 4 is right.'},
 {kind:'scatter',n:6,tags:[[1],[2,3],[4],[5],[6],[7]],a:2,why:'One star got two numbers, 2 and 3. Bo counted it twice, so 7 is too many. There are 6.'}];
const BOOPT=['Bo is right','Bo missed one','Bo counted one twice'];
const HEAD=['Count the ducks. Start at one end.','Count the biscuits. Where will you stop?','Count the stars. Each one gets a tick.','How many fish? Count, then pick.','Is Bo the puppet right?'];
const DONE=['Start at one end and go along. 6 ducks.','The star showed where you started. Stop there: 7.','A tick on each star. None missed, none twice: 8.','Ticks kept track. The last number says how many: 9 fish.','You can spot a missed one, a twice one and a right count.'];
const SAY=['Six ducks swim in a row. Tap the ducks one by one, starting at one end. Each duck you count gets its number.',
 'Seven biscuits sit in a ring on a plate. Tap one to start. It gets a star. Go round and stop when you get back to the star.',
 'Eight stars are all over the sky. Tap each star to count it. A counted star gets a tick.',
 'Nine fish swim in a pond. Tap each fish to count it, then pick how many there are.',
 'Bo the puppet counts. Look at Bo\'s numbers. Did Bo get it right, miss one, or count one twice?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'Ducks sit in a row. Where do you start counting?',a:'At one end',o:[['In the middle','middle'],['On the biggest duck','big']]},
 {q:'Biscuits sit in a ring. When do you stop counting?',a:'When I get back to the first one',o:[['When I have been round twice','round'],['When I get tired','tired']]},
 {q:'Stars are all over a picture. How do you count each one just once?',a:'Tick each star as I count it',o:[['Count very fast','fast'],['Count the big stars only','big']]},
 {q:'Sam counted 5 ducks from the left. Mia counted from the right. How many did Mia get?',a:'5, the same',o:[['A different number','order'],['6, one more','order']]},
 {q:'Bo counted one fish two times. Is Bo\'s number too big or too small?',a:'Too big',o:[['Too small','small'],['Just right','fine']]},
 {q:'Bo missed one star. Is Bo\'s number too big or too small?',a:'Too small',o:[['Too big','bigger'],['Just right','fine']]}];
return{TONE,FONT,STARS,FISH,ROW,RING,FISHN,FISHPICK,BO,BOOPT,HEAD,DONE,SAY,QS}})();
