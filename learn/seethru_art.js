/* Data for flagseethru (See-through or not? Look through it; Science, ages 3-4).
   Hold a material up and look through it: see-through (clear glass), a bit see-through (blurry: tracing paper,
   frosted glass), not see-through (card, wood, curtain). Judge by looking, not by feel or by the material's name.
   See-through lets you see out (a window); not see-through hides (a curtain, a box lid).
   DfE (2021) Development Matters, Understanding the World 3-4; EYFS ELG The Natural World. */
const SEETHRUKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 sky:['#DCEBF7','#24384A'],wall:['#EFE3CF','#332E27'],glass:['#BFE0F2','#6FA8C8'],frost:['#D9D9D2','#8E8E86'],
 board:['#C9A36B','#8A6A3E'],wood:['#A8743F','#7A5228'],cloth:['#C2557A','#D98AAA'],foil:['#B9C0C8','#9AA3AD'],
 toy:['#E0A020','#F2C14E'],tray:['#F3EBDD','#2A2621'],white:['#FFFFFF','#E8E2D6'],ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0'],
 bin0:['#2F6F9F','#8CC4EA'],bin1:['#7A5A12','#E2C26A'],bin2:['#7A3B2E','#E0A090']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* kind: 0 see-through, 1 a bit see-through (blurry), 2 not see-through. feel: how it feels. */
const MAT={
 glass:{n:'clear glass',kind:0,feel:'hard',look:'glass'},
 plastic:{n:'clear plastic',kind:0,feel:'bendy',look:'glass'},
 trace:{n:'tracing paper',kind:1,feel:'thin',look:'frost'},
 frost:{n:'frosted glass',kind:1,feel:'hard',look:'frost'},
 card:{n:'card',kind:2,feel:'stiff',look:'board'},
 wood:{n:'wood',kind:2,feel:'hard',look:'wood'},
 curtain:{n:'a thick curtain',kind:2,feel:'soft',look:'cloth'},
 foil:{n:'foil',kind:2,feel:'bendy',look:'foil'}};
const KIND=['See-through','A bit see-through','Not see-through'];
const SEES=['You can see the teddy clearly.','You can see the teddy, but it looks blurry.','You cannot see the teddy at all.'];
const LOOK=[['glass','trace','card'],['frost','plastic','curtain'],['wood','glass','foil']];
const SORT=[['plastic','frost','wood'],['glass','trace','curtain'],['card','plastic','foil']];
const FEEL=[['plastic','curtain'],['glass','wood'],['trace','plastic']];
const JOB=[{job:'window',ask:'Pick one for a window, so you can see out.',ok:0,opts:['glass','card','wood']},
 {job:'hide',ask:'Pick one for a box lid, to hide the toy inside.',ok:2,opts:['plastic','glass','card']},
 {job:'window',ask:'Pick one for a window, so you can see out.',ok:0,opts:['curtain','plastic','foil']}];
const TED=[{s:'Clear glass is see-through. I can see the teddy clearly through it.',ok:true,why:'Yes! You can see clearly through clear glass, so it is see-through.'},
 {s:'Tracing paper is see-through, because I can see the teddy.',ok:false,why:'No. Through tracing paper the teddy looks blurry, so it is a bit see-through.'},
 {s:'Card is hard, so I can see through it.',ok:false,why:'No. Hard or soft does not tell you. Look through it: card hides the teddy, so it is not see-through.'},
 {s:'A thick curtain is soft, so it is see-through.',ok:false,why:'No. Soft does not mean see-through. The curtain hides the teddy, so it is not see-through.'},
 {s:'A box lid that hides the toy is not see-through.',ok:true,why:'Yes! You cannot see through it, so it is not see-through, and it hides the toy.'}];
const HEAD=['Look through it','Three kinds','Sort them by looking','Look, do not feel','Pick one for the job','Is Ted right?'];
const DONE=['You looked through it. Clear means see-through, blurry means a bit, hidden means not.',
 'You found three kinds: see-through, a bit see-through and not see-through.',
 'You sorted them by looking through them.','You looked, and did not guess from how it feels.',
 'See-through lets you see out. Not see-through hides.','Look through it to tell see-through from not see-through.'];
const SAY=['Drag a material up in front of the teddy, or tap it, and look. Then tap what you see.',
 'Hold each material up in front of the teddy. Then tap see-through, a bit see-through or not see-through.',
 'Drag each material into a box, or tap it and then tap a box: see-through, a bit see-through, not see-through.',
 'Two materials. Hold each one up and look. Tap the one that is see-through.',
 'Read the job. Tap the material that does it.',
 'Ted says something about see-through. Is Ted right?'];
const QS=[{q:'You look through clear glass and see the teddy clearly. What is clear glass?',a:'See-through',o:[['Not see-through','hide'],['A bit see-through','blur']]},
 {q:'Through tracing paper the teddy looks blurry. What is tracing paper?',a:'A bit see-through',o:[['See-through','clear'],['Not see-through','hide']]},
 {q:'Card hides the teddy. What is card?',a:'Not see-through',o:[['See-through','clear'],['A bit see-through','blur']]},
 {q:'Clear plastic is bendy. Does that tell you if you can see through it?',a:'No, hold it up and look',o:[['Yes, bendy things are see-through','feel'],['Yes, bendy things hide things','feel']]},
 {q:'Which one is best for a window, so you can see out?',a:'Clear glass',o:[['Card','hide'],['Wood','hide']]},
 {q:'Which one hides a toy inside a box?',a:'A card lid',o:[['A clear plastic lid','clear'],['A clear glass lid','clear']]}];
return{TONE,FONT,MAT,KIND,SEES,LOOK,SORT,FEEL,JOB,TED,HEAD,DONE,SAY,QS}})();
