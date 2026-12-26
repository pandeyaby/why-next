/* Data for flagchainr (The chain rule; Mathematics, Calculus, ages 17-18; Edexcel 9MA0 / AQA 7357 / OCR H240 pure
   content 'differentiate using the chain rule'). Composite y = f(u) with u = g(x): dy/dx = dy/du × du/dx, that is
   f′(g(x)) × g′(x). Standard results used: d/dx xⁿ = nxⁿ⁻¹, d/dx eˣ = eˣ, d/dx sin x = cos x (x in radians). The rates
   scene uses straight-line links (u = ax, y = bu), where the rates are constant, before curves, where they change
   from point to point but still multiply at each point. Slopes in the check scene are compared with a central
   difference (f(x+h) − f(x−h))/2h with h = 0.0005. */
const CRKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#475569','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 grid:['#e2e8f0','#1e293b'],xx:['#1d4ed8','#93c5fd'],uu:['#7c3aed','#c4b5fd'],yy:['#be185d','#f9a8d4'],inbg:['#ede9fe','#2e1065'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0: [du/dx, dy/du] for straight-line links u = a·x, y = b·u */
const RATES=[[3,4],[2,5]];
/* scene 1: an expression as [text, inner?] pieces */
const SPOT=[[['(',0],['3x + 2',1],[')\u2075',0]],[['e^(',0],['x\u00B2',1],[')',0]],[['\u221A(',0],['1 + x\u00B2',1],[')',0]],[['sin(',0],['4x',1],[')',0]],[['cos(',0],['x\u00B3',1],[')',0]]];
const OUTNAME=['a fifth power','e to a power','a square root','sin','cos'];
/* scene 2: f, outer-derivative cards, inner-derivative cards ([text, slip tag or '' if right]), the answer */
const BUILD=[{f:'(3x + 2)\u2075',u:'3x + 2',o:[['5x\u2074','swap'],['5(3x + 2)\u2074',''],['\u2159(3x + 2)\u2076','integ']],i:[['3x','keep'],['2','const'],['3','']],ans:'15(3x + 2)\u2074'},
 {f:'e^(x\u00B2)',u:'x\u00B2',o:[['x\u00B2e^(x\u00B2 \u2212 1)','epow'],['e^(2x)','inside'],['e^(x\u00B2)','']],i:[['2x',''],['x\u00B2','keep'],['2','half']],ans:'2x\u00B7e^(x\u00B2)'},
 {f:'sin(4x)',u:'4x',o:[['\u2212cos(4x)','sign'],['cos(4x)',''],['cos(4)','inside']],i:[['1','forgot'],['4',''],['4x','keep']],ans:'4cos(4x)'}];
/* scene 3: outer f(u) and inner g(x) to combine: [label, f, f′] */
const OUTS=[['u\u00B3',u=>u*u*u,u=>3*u*u],['e\u1D58',Math.exp,Math.exp],['sin u',Math.sin,Math.cos]];
const INS=[['x\u00B2',x=>x*x,x=>2*x],['2x',x=>2*x,()=>2],['1 \u2212 x',x=>1-x,()=>-1]];
/* scene 4: a derivative and three candidates [text, slip tag or ''] */
const BACK=[{d:'6x(x\u00B2 + 1)\u00B2',c:[['(x\u00B2 + 1)\u00B2','power'],['(x\u00B2 + 1)\u00B3',''],['2x(x\u00B2 + 1)\u00B3','factor']]},
 {d:'3e^(3x)',c:[['3e^(3x)','same'],['e^(3x)\u00F73','divide'],['e^(3x)','']]},
 {d:'2cos(2x)',c:[['sin(2x)',''],['cos(2x)','sign'],['2sin(x)','inside']]},
 {d:'10(2x + 1)\u2074',c:[['2(2x + 1)\u2075','factor'],['(2x + 1)\u2075',''],['5(2x + 1)\u2074','power']]}];
const HEAD=['Drag x along its line, or use the buttons. Watch u and y move.','Tap the inner function in each expression.',
 'Build each derivative: pick the outer derivative, then the inner derivative.','Pick an outer and an inner function, then drag the point along the curve.',
 'Each line is a derivative. Tap the function it came from.'];
const TELL=['Three number lines for x, u and y, linked by u = 3x and y = 4u.','Five composite functions, each split into an outer part and an inner part.',
 'A composite function with three outer-derivative cards and three inner-derivative cards.','A graph of y = f(g(x)) with a tangent from the chain rule and a dashed line that forgets the inner derivative.',
 'A derivative and three functions that might have produced it.'];
const WON=['The rates multiply: dy/dx = dy/du \u00D7 du/dx, so 3 \u00D7 4 = 12 and 2 \u00D7 5 = 10.','The inner function is what the outer function is applied to.',
 'Outer derivative with the inside left alone, times the inner derivative.','Only f\u2032(g(x)) \u00D7 g\u2032(x) touches the curve and matches the measured slope.',
 'Each derivative carries the inner derivative as a factor: that is the chain rule run backwards.'];
const QS=[{q:'d/dx (5x \u2212 1)\u2074 =',a:'20(5x \u2212 1)\u00B3',o:[['4(5x \u2212 1)\u00B3','forgot'],['20x\u00B3','swap']]},
 {q:'d/dx e^(3x\u00B2) =',a:'6x\u00B7e^(3x\u00B2)',o:[['e^(3x\u00B2)','forgot'],['3x\u00B2e^(3x\u00B2 \u2212 1)','epow']]},
 {q:'d/dx sin(x\u00B2) =',a:'2x\u00B7cos(x\u00B2)',o:[['cos(2x)','inside'],['cos(x\u00B2)','forgot']]},
 {q:'d/dx \u221A(1 + x\u00B2) =',a:'x \u00F7 \u221A(1 + x\u00B2)',o:[['1 \u00F7 (2\u221A(1 + x\u00B2))','forgot'],['\u00BD(2x)\u207B\u00BD','inside']]},
 {q:'u changes 2 times as fast as x and y changes 7 times as fast as u. dy/dx =',a:'14',o:[['9','add'],['3.5','divide']]},
 {q:'In y = (x\u00B3 + 4)\u2076, which is the inner function?',a:'x\u00B3 + 4',o:[['u\u2076','outer'],['x\u00B3','part']]},
 {q:'d/dx cos(5x) =',a:'\u22125sin(5x)',o:[['5sin(5x)','sign'],['\u2212sin(5x)','forgot']]}];
function slipFor(tag){let m='Differentiate the outer function with the inside left alone, then multiply by the derivative of the inside.';
 if(tag==='forgot')m='That is only the outer derivative. Multiply by the derivative of the inner function too.';
 if(tag==='swap')m='The bracket is the variable of the outer power: keep (5x \u2212 1) inside, do not replace it with x.';
 if(tag==='epow')m='e to a power is not a power of the base: d/du e\u1D58 = e\u1D58, so the exponent stays and the power rule does not apply.';
 if(tag==='inside')m='Differentiating inside the outer function is not the chain rule: keep the inside as it is and multiply by its derivative outside.';
 if(tag==='add')m='Rates in a chain multiply, they do not add: 2 \u00D7 7 = 14.';
 if(tag==='divide')m='Rates in a chain multiply: dy/dx = dy/du \u00D7 du/dx.';
 if(tag==='outer')m='u\u2076 is the outer function. The inner function is the bracket it is applied to: x\u00B3 + 4.';
 if(tag==='part')m='The inner function is the whole bracket, x\u00B3 + 4, not just part of it.';
 if(tag==='sign')m='d/dx cos u = \u2212sin u and d/dx sin u = cos u: check the sign of the outer derivative.';
 return m}
return{HUE,FONT,RATES,SPOT,OUTNAME,BUILD,OUTS,INS,BACK,HEAD,TELL,WON,QS,slipFor}})();
