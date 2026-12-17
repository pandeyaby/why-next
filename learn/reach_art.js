/* Data for flagreach (Using a tool to reach it: long enough, stiff, with a hook; Learning to Learn, ages 3-4).
   Means-end problem solving: when a toy is out of reach, check what a tool can do before trying it. It must be long
   enough to get past the toy, stiff so it can be pushed out (a ribbon or rope flops down), and have a hook or bent end
   to get behind the toy and pull it back (a straight stick slides past or pushes it away). Thick or bright does not
   help if it is short. The same checks pick a new-looking tool for a new problem. Chen and Siegler (2000) Monographs
   SRCD 65(2): toddlers learn to choose the tool that is long enough with the right end, and transfer the idea to tools
   that look different; Bates, Carlson-Luden and Bretherton (1980); Keen (2011) Annual Review of Psychology 62.
   len = how far the tool reaches, as a share of the picture width; end: hook | straight | rake | scoop. */
const REACHKIT=(()=>{
const TONE={ink:['#111827','#f1f5f9'],soft:['#374151','#cbd5e1'],bg:['#f8fafc','#0f172a'],card:['#ffffff','#1e293b'],rim:['#6b7280','#94a3b8'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],warn:['#b91c1c','#fca5a5'],floor:['#e7d3b0','#3f3a2e'],wall:['#eef2ff','#172036'],
 gate:['#475569','#94a3b8'],bed:['#7c3aed','#a78bfa'],quilt:['#ddd6fe','#4c1d95'],skin:['#d6a77a','#e0b48a'],shirt:['#0e7490','#22d3ee'],
 wood:['#92400e','#f59e0b'],ribbon:['#db2777','#f472b6'],rope:['#a16207','#facc15'],tube:['#6b7280','#d1d5db'],car:['#dc2626','#f87171'],
 ball:['#2563eb','#60a5fa'],teddy:['#a16207','#d97706'],tray:['#f1f5f9','#111c2e'],pick:['#6d28d9','#c4b5fd'],pickbg:['#f5f3ff','#2e1065'],pip:['#0f766e','#5eead4']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the tools in each scene: name, how far it reaches, its end, floppy or stiff, thick or thin, colour key */
const TOOL={
 shorthook:{name:'short hook stick',len:.3,end:'hook',col:'wood'},fathook:{name:'big fat stick',len:.32,end:'hook',fat:1,col:'car'},
 longhook:{name:'long hook stick',len:.7,end:'hook',col:'wood'},straight:{name:'long straight stick',len:.7,end:'straight',col:'tube'},
 ribbon:{name:'long ribbon',len:.7,end:'straight',flop:1,col:'ribbon'},rope:{name:'rope with a hook',len:.7,end:'hook',flop:1,col:'rope'},
 rake:{name:'toy rake',len:.68,end:'rake',col:'pip'},skip:{name:'skipping rope',len:.7,end:'straight',flop:1,col:'ribbon'},
 spade:{name:'toy spade',len:.3,end:'scoop',col:'ball'},tubeL:{name:'long tube',len:.66,end:'straight',fat:1,col:'tube'}};
/* scenes 0-3: the toy, where it is (share of width), what is in the way, and the tools on the tray */
const SCENE=[{toy:'car',at:.74,block:'gate',tools:['fathook','shorthook','longhook']},
 {toy:'ball',at:.74,block:'gate',tools:['straight','longhook']},
 {toy:'teddy',at:.74,block:'gate',tools:['ribbon','rope','longhook']},
 {toy:'ball',at:.72,block:'bed',tools:['spade','skip','tubeL','rake']}];
/* scene 4: Pip the puppet picks a tool for a toy; a = the right verdict (0 works, 1 too short, 2 no hook, 3 too floppy) */
const PIP=[{tool:'spade',toy:'car',a:1,why:'The spade stops before the car. It is too short.'},
 {tool:'tubeL',toy:'ball',a:2,why:'The tube is long, but it has no hook. It would push the ball away.'},
 {tool:'skip',toy:'teddy',a:3,why:'The skipping rope is long, but it flops down. It cannot push out.'},
 {tool:'rake',toy:'car',a:0,why:'The rake is long and stiff, and its teeth catch the car. It works.'}];
const VERDICT=['It will work','Too short','No hook','Too floppy'];
const HEAD=['Get the car. Which stick reaches?','Get the ball back. Which stick pulls it?','Get the teddy. Which one can push out?','The ball is under the bed. Pick a tool.','Will Pip\'s tool work?'];
const DONE=['Long enough wins. Big and fat did not help.','The hook got behind the ball and pulled it back.','Stiff and long with a hook. Floppy things flop.','Long, stiff, something to catch it: the toy rake.','You can check a tool before you try it.'];
const SAY=['The car is behind the gate. Drag a stick from the tray to the gate, or tap it, to try it.',
 'The ball is behind the gate. Both sticks are long. Drag one to the gate to try it.',
 'The teddy is behind the gate. Try the ribbon, the rope and the stick.',
 'The ball rolled under the bed. These tools look new. Check each one: long, stiff, something to catch it.',
 'Pip the puppet picks a tool. Look at it. Will it work, or is it too short, with no hook, or too floppy?'];
/* challenge: a = right answer, o = [wrong answer, tag] */
const QS=[{q:'A toy is far away. Which stick do you pick?',a:'The long one',o:[['The big fat one','fat'],['The bright red one','bright']]},
 {q:'Both sticks are long. One has a hook. Which pulls the toy back?',a:'The one with a hook',o:[['Either one','nohook'],['The straight one','nohook']]},
 {q:'A long ribbon has a hook on the end. Will it get the teddy?',a:'No, it flops down',o:[['Yes, it is long','floppy'],['Yes, it has a hook','floppy']]},
 {q:'The rake got your ball. Now a car is under the sofa. What do you look for?',a:'Long, stiff, something to catch it',o:[['A tool that is red, like the rake','looks'],['Any tool at all','any']]},
 {q:'A short stick did not work. What do you do next?',a:'Pick a longer one',o:[['Try the same stick again and again','same'],['Give up','same']]},
 {q:'Your ball is in the pond. What do you do?',a:'Ask a grown-up to get it',o:[['Lean over the water with a stick','lean'],['Climb in to get it','lean']]},
 {q:'Teddy is on a high shelf. What do you do?',a:'Ask a grown-up',o:[['Climb up the shelves','climb'],['Stand on a wobbly chair','climb']]}];
return{TONE,FONT,TOOL,SCENE,PIP,VERDICT,HEAD,DONE,SAY,QS}})();
