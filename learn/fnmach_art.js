/* Data for flagfnmach (Function machines: one step and two steps, forwards and backwards; Maths, Algebra, ages 9-11):
   colours, operations, the machines for each scene, the rule cards, the build-a-machine tiles, scene text and challenge
   questions. Follows DfE (2013) National Curriculum Year 6 algebra and White Rose Maths Year 6 Algebra (one-step and
   two-step function machines, find a rule): steps are done in order; to work backwards, undo the last step first with
   its inverse; one input-output pair fits many rules. */
const FMKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],line:['#94a3b8','#64748b'],
 body:['#ede9fe','#2e1065'],bodyln:['#6d28d9','#c4b5fd'],ball:['#fef3c7','#713f12'],ballln:['#b45309','#fcd34d'],out:['#e0f2fe','#0c4a6e'],outln:['#0369a1','#7dd3fc'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* an operation is [sign, number]; do() runs it, undo() names its inverse */
const SIGN={'+':'+','-':'\u2212','x':'\u00D7','/':'\u00F7'};
const name=o=>SIGN[o[0]]+o[1];
const run=(o,v)=>o[0]==='+'?v+o[1]:o[0]==='-'?v-o[1]:o[0]==='x'?v*o[1]:v/o[1];
const inv=o=>[{'+':'-','-':'+','x':'/','/':'x'}[o[0]],o[1]];
/* scene 1: a one-step machine to try */
const ONE={op:['x',3],ins:[2,4,5,10]};
/* scene 2: a two-step machine and its swapped twin */
const ORDER={steps:[['x',2],['+',1]],input:4};
/* scene 3: work backwards: [steps, output] */
const BACK=[{steps:[['x',2],['+',1]],out:15},{steps:[['+',3],['x',4]],out:32}];
const BACKTILES=[['-',1],['/',2],['+',1],['x',2],['-',3],['/',4],['+',3],['x',4]];
/* scene 4: a hidden rule (x 2 then + 1) and the rule cards to test */
const HIDDEN=[['x',2],['+',1]],PROBE=[2,1,3,4,5];
const RULES=[{t:'+3',steps:[['+',3]]},{t:'\u00D72 then +1',steps:[['x',2],['+',1]],ok:1},{t:'\u00D73 then \u22121',steps:[['x',3],['-',1]]},{t:'+1 then \u00D72',steps:[['+',1],['x',2]]}];
/* scene 5: build a machine that turns 3 into 11, twice in different ways */
const BUILD={input:3,target:11,tiles:[['x',2],['x',3],['x',4],['+',1],['+',2],['+',5],['-',1]]};
const HEAD=['A function machine. Drag a number into the top, or tap it, and watch what comes out.',
 'Drag 4 into the machine. Then swap the two steps and run 4 again.',
 'Work backwards. Drag an undo tile into each slot, or tap a tile. Undo the last step first.',
 'Find the secret rule. Tap inputs to test them, then tap the rule that fits every pair.',
 'Build a machine that turns 3 into 11. Tap two tiles. Can you find two different machines?'];
const TELL=['A machine with one step, times 3. Four numbers wait to go in.',
 'A machine with two steps, times 2 then add 1. The number 4 waits at the top.',
 'A two-step machine with its output shown and its input missing. Two empty undo slots and a row of undo tiles.',
 'A secret machine, five input numbers to try, a table of results, and four rule cards.',
 'An empty two-step machine with input 3 and target 11, and a row of operation tiles.'];
const WON=['The input goes in, the step is done, and the output comes out.',
 'Same steps, same input, different outputs: 4 \u00D7 2 + 1 = 9, but (4 + 1) \u00D7 2 = 10. Order matters.',
 'Undo the last step first, with its inverse: \u2212 undoes +, and \u00F7 undoes \u00D7. Then check by going forwards.',
 'Only \u00D72 then +1 fits every pair. One pair can fit many rules, so test them all.',
 'Two different machines both turn 3 into 11. That is why one pair is not enough to find a rule.'];
const QS=[{q:'5 goes into a machine: \u00D73, then \u22122. What comes out?',a:'13',o:[['9','order'],['15','onestep']]},
 {q:'A machine does +4, then \u00D72. The output is 18. What was the input?',a:'5',o:[['7','backorder'],['44','same']]},
 {q:'3 \u2192 7 and 5 \u2192 11. Which rule fits both pairs?',a:'\u00D72 then +1',o:[['+4','onepair'],['\u00D73 then \u22122','onepair']]},
 {q:'Do \u00D72 then +3 and +3 then \u00D72 always give the same output?',a:'No: the order changes the output',o:[['Yes: they are the same steps','order2'],['Only when the input is big','big']]},
 {q:'What undoes \u00D75?',a:'\u00F75',o:[['\u22125','wronginv'],['\u00D75 again','same']]},
 {q:'A machine does \u00F72, then +6. The output is 20. What was the input?',a:'28',o:[['34','backorder'],['16','same']]}];
/* challenge feedback: the reply to a wrong answer names the slip */
function slipFor(tag){let m='Do the steps in order, and work backwards by undoing the last step first.';
 if(tag==='order')m='That did \u22122 first. The machine does \u00D73 first: 5 \u00D7 3 = 15, then 15 \u2212 2 = 13.';
 if(tag==='onestep')m='15 is only the first step. The machine still has to do \u22122: 15 \u2212 2 = 13.';
 if(tag==='backorder')m='That undid the first step first. The last step happened last, so undo it first, then the one before.';
 if(tag==='same')m='That ran the steps again. To go back you use the inverse: \u2212 undoes +, and \u00F7 undoes \u00D7.';
 if(tag==='onepair')m='That rule fits one pair but not the other. Test a rule on every pair before you trust it.';
 if(tag==='order2')m='Try 1: 1 \u00D7 2 + 3 = 5, but (1 + 3) \u00D7 2 = 8. Swapping the steps changes the output.';
 if(tag==='big')m='Input size does not fix it. \u00D72 then +3 adds 3, but +3 then \u00D72 adds 6, so they never match.';
 if(tag==='wronginv')m='\u22125 undoes +5. \u00D75 is undone by its inverse, \u00F75.';
 return m}
return{PAL,FACE,name,run,inv,ONE,ORDER,BACK,BACKTILES,HIDDEN,PROBE,RULES,BUILD,HEAD,TELL,WON,QS,slipFor}})();
