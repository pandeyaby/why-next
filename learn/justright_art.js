/* Data for flagjustright (Too easy, just right, too hard: picking a challenge; Learning to Learn, ages 6-7): colours,
   Mo's three sum pages with how each try went, the level ladder rounds, Ruby's three book pages, the goal cards for
   'easy practice or just-right challenge', scene text and challenge questions. The idea follows the zone of proximal
   development (Vygotsky 1978) and the region of proximal learning (Metcalfe and Kornell 2005); learning is fastest when
   most but not all tries are right (Wilson et al. 2019, about 85%); reading at about 93-97% of words known is the usual
   instructional level (Gickling and Armstrong 1978; Treptow, Burns and McComas 2007), so 1 tricky word in 20 (95%) is
   just right, 0 is easy reading and 7 in 20 (65%) is too hard alone. */
const JRKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],fix:['#b45309','#fcd34d'],fixbg:['#fef3c7','#422006'],aim:['#1d4ed8','#93c5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* a try: 'ok' right first go, 'fix' wrong then fixed after a think or a hint, 'bad' still wrong after a hint */
const PAGES=[{name:'Page A',sums:['2 + 3','4 + 1','5 + 2','3 + 3','6 + 2'],tries:['ok','ok','ok','ok','ok'],kind:0,time:'1 minute'},
 {name:'Page B',sums:['8 + 7','9 + 6','7 + 5','8 + 8','6 + 9'],tries:['ok','fix','ok','fix','ok'],kind:1,time:'4 minutes'},
 {name:'Page C',sums:['47 + 38','56 + 67','29 + 85','64 + 59','78 + 46'],tries:['bad','fix','bad','bad','bad'],kind:2,time:'10 minutes'}];
const BINS=['Too easy','Just right','Too hard'];
const MARK={ok:'\u2713',fix:'\u2717 \u2192 \u2713',bad:'\u2717'};
/* ladder rounds: [level Mo is on, how his tries went] and the right move: up 1, stay 0, down -1 */
const ROUNDS=[[2,'easy'],[3,'right'],[3,'easy'],[4,'hard']];
const MOVE={easy:1,right:0,hard:-1};
const SAYRES={easy:'every one right first go, fast',right:'slipped on 2, then fixed them with a hint',hard:'4 wrong, even with a hint'};
/* Ruby's books: [title, emoji, words she is stuck on out of 20] */
const BOOKS=[['Big Red Bus','\u{1F68C}',0],['The Lost Kite','\u{1FA81}',1],['Volcano Facts','\u{1F30B}',7]];
/* goals: [words, emoji, 0 easy practice, 1 just-right challenge] */
const GOALS=[['Get quick at my 2 times table','\u{26A1}',0],['Learn to add tens','\u{1F522}',1],['Read a bedtime book for fun','\u{1F319}',0],['Learn some new words','\u{1F4D6}',1]];
const KINDS=['Easy practice','Just-right challenge'];
const HEAD=['Mo did three pages of sums. Tap each page to see how it went.','Drag each page to Too easy, Just right or Too hard.','How did Mo do? Tap Up, Stay or Down.','Open each of Ruby\'s books, then pick the one to learn from.','What is each goal for? Drag it to a box.'];
const TELL=['Three pages of sums, A, B and C. Each has five sums with a tick or a cross.','Three page cards and three boxes: Too easy, Just right and Too hard.','A ladder of levels 1 to 5 with Mo on one level, his result, and buttons Up, Stay and Down.','Three books. Each opens to a page of 20 words, with the words Ruby is stuck on in red.','Four goal cards and two boxes: Easy practice and Just-right challenge.'];
const WON=['Page A: all right first go. Page B: some slips, fixed with a hint. Page C: stuck, even with a hint.','A is too easy, B is just right, C is too hard. Mo learns most from B, where he slips and fixes it.','All right and fast: go up. Slips you can fix: stay. Stuck even with a hint: go down or ask for help.','The Lost Kite: 1 tricky word in 20 is just right. 0 is easy reading. 7 is too hard alone.','Easy work helps you get quick. Just-right work teaches you something new.'];
const QS=[{q:'Sam got every sum right first go, fast. What should Sam do next?',a:'Try a harder level',o:[['Do the same page again','same'],['Try an easier level','down']]},
 {q:'Which page teaches you the most?',a:'Some slips, and I fix them',o:[['All right, very fast','allright'],['All wrong, even with help','hardest']]},
 {q:'Lily is stuck on every one, even after a hint. What next?',a:'An easier level, or ask for help',o:[['A harder level','up'],['Keep guessing alone','guess']]},
 {q:'Ben slipped on two sums but fixed them. Is it...?',a:'Just right',o:[['Too hard','slipbad'],['Too easy','sliplow']]},
 {q:'You want to get quick at your 5 times table. Which work helps?',a:'Easy practice',o:[['The hardest page','hardest'],['No practice at all','none']]},
 {q:'A book page has 20 words. Which is just right to learn from?',a:'1 word I am stuck on',o:[['0 words I am stuck on','allright'],['8 words I am stuck on','hardest']]},
 {q:'Max got all right but it felt boring. Is that...?',a:'Too easy',o:[['Just right','sliplow'],['Too hard','feel']]}];
function slipFor(tag){let m='Look at how the tries went: all right, some fixed slips, or stuck.';
 if(tag==='same')m='Sam already knows these. The same page again teaches nothing new. Move up one level.';
 if(tag==='down')m='All right and fast means too easy. An easier level would be even easier. Move up.';
 if(tag==='allright')m='Getting all right feels great, but you already knew it. New learning needs a few slips.';
 if(tag==='hardest')m='The hardest is not the best. If you are stuck even with help, you cannot fix the slips.';
 if(tag==='up')m='Stuck even with a hint means too hard. A harder level would be worse. Go down or ask.';
 if(tag==='guess')m='Guessing alone when stuck does not help. Go down one level or ask a grown-up.';
 if(tag==='slipbad')m='Slips you can fix are not too hard. Fixing them is how you learn. That is just right.';
 if(tag==='sliplow')m='Too easy means every one right first go. Ben slipped and fixed it, so it is just right.';
 if(tag==='none')m='To get quick, you need lots of easy practice: things you know, again and again.';
 if(tag==='feel')m='All right first go is too easy, even if you were bored. Look at the tries, not the feeling.';
 return m}
return{PAL,FACE,PAGES,BINS,MARK,ROUNDS,MOVE,SAYRES,BOOKS,GOALS,KINDS,HEAD,TELL,WON,QS,slipFor}})();
