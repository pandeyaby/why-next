/* Data for flagoddone (Which one does not belong? Find it and say why; Learning to Learn, ages 4-5).
   Odd one out: look at every thing in a set, see what most of them share (colour, shape, size, kind), pick the one that
   does not share it, and say why: 'because the others are all ...'. The same set can have a different odd one out when
   you look at something else. DfE (2021) Development Matters, Mathematics 3-4; EYFS ELG Numerical Patterns. */
const ODDONEKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 tray:['#F3EBDD','#2A2621'],box:['#EFE3CF','#332E27'],
 red:['#C8322B','#F07A70'],blue:['#2456B8','#8FB0F5'],yellow:['#E0B020','#F2D060'],green:['#2E7D3A','#86C98E'],
 outline:['#1E2230','#F6EFE2']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* an item: [shape, colour, size, name]. shape: circle, square, triangle, star. size: big or small. */
const I=(shape,col,size)=>({shape,col,size:size||'big',n:(size==='small'?'small ':'')+col+' '+shape});
/* FIND: sets where one thing does not share what the others share. odd: index. share: what the others share. */
const FIND=[
 {items:[I('circle','red'),I('circle','red'),I('circle','blue'),I('circle','red')],odd:2,share:'red',look:'colour'},
 {items:[I('square','blue'),I('circle','blue'),I('square','blue'),I('square','blue')],odd:1,share:'squares',look:'shape'},
 {items:[I('star','yellow'),I('star','yellow','small'),I('star','yellow'),I('star','yellow')],odd:1,share:'big',look:'size'}];
/* WHY: pick the odd one, then pick the reason. */
const WHY=[
 {items:[I('triangle','green'),I('triangle','green'),I('triangle','green'),I('triangle','red')],odd:3,share:'green',look:'colour',
  reasons:['because the others are all green','because it is a triangle','because it is the last one'],ok:0},
 {items:[I('circle','yellow'),I('circle','yellow'),I('star','yellow'),I('circle','yellow')],odd:2,share:'circles',look:'shape',
  reasons:['because it is yellow','because the others are all circles','because it is big'],ok:1},
 {items:[I('square','red','small'),I('square','red'),I('square','red'),I('square','red')],odd:0,share:'big',look:'size',
  reasons:['because it is red','because it is a square','because the others are all big'],ok:2}];
/* DRAG: drag the odd one out into the 'does not belong' box. */
const DRAG=[
 {items:[I('star','blue'),I('star','blue'),I('star','yellow'),I('star','blue')],odd:2,share:'blue',look:'colour'},
 {items:[I('triangle','red'),I('triangle','red'),I('triangle','red'),I('square','red')],odd:3,share:'triangles',look:'shape'},
 {items:[I('circle','green'),I('circle','green','small'),I('circle','green'),I('circle','green')],odd:1,share:'big',look:'size'}];
/* RULE: the same set, two ways of looking. ask says what to look at. */
const RULE=[
 {items:[I('circle','red'),I('circle','blue'),I('square','red'),I('circle','red')],
  asks:[{look:'colour',odd:1,share:'red'},{look:'shape',odd:2,share:'circles'}]},
 {items:[I('star','yellow','small'),I('star','yellow'),I('circle','yellow'),I('star','yellow')],
  asks:[{look:'size',odd:0,share:'big'},{look:'shape',odd:2,share:'stars'}]},
 {items:[I('square','green'),I('triangle','green'),I('square','green'),I('square','blue')],
  asks:[{look:'shape',odd:1,share:'squares'},{look:'colour',odd:3,share:'green'}]}];
const TED=[{s:'The blue circle does not belong, because the others are all red.',ok:true,why:'Yes! The others are all red, so the blue circle is the odd one out.'},
 {s:'The first one is always the odd one out.',ok:false,why:'No. Where a thing sits does not matter. Look at what most of them share.'},
 {s:'I only need to look at two things to find the odd one out.',ok:false,why:'No. Look at every thing. Two things can look different, and you need the others to see which one does not belong.'},
 {s:'The same things can have a different odd one out when we look at shape instead of colour.',ok:true,why:'Yes! What you look at can change which one does not belong.'},
 {s:'The odd one out is the one that is not the same as most of the others.',ok:true,why:'Yes! Most of them share something, and the odd one out does not.'}];
const HEAD=['Find the odd one out','Say why','Drag it to the box','A new way to look','Look at every one','Is Ted right?'];
const DONE=['You found the odd one out: the one that does not share what most of the others share.',
 'You said why: because the others are all the same in one way.',
 'You dragged the odd one out into the box.',
 'You looked in a new way, and a different one did not belong.',
 'You looked at every one before you chose.',
 'The odd one out does not share what most of the others share, and you can say why.'];
const SAY=['Look at every thing. Tap the one that does not belong, or drag it into the box.',
 'Tap the odd one out. Then tap why it does not belong.',
 'Drag the odd one out into the box that says does not belong. Or tap it, then tap the box.',
 'Read what to look at: colour, shape or size. Tap the one that does not belong that way.',
 'Look at every thing in the set. Then tap the odd one out.',
 'Ted says something about the odd one out. Is Ted right?'];
const QS=[{q:'Three circles are red and one circle is blue. Which one does not belong?',a:'The blue circle',o:[['The first red circle','first'],['All of them belong','all']]},
 {q:'Three blue squares and one blue circle. Why does the circle not belong?',a:'Because the others are all squares',o:[['Because it is blue','colour'],['Because it is the second one','first']]},
 {q:'Why should you look at every thing before you choose?',a:'To see what most of them share',o:[['Because the first one is always odd','first'],['You do not need to look','look']]},
 {q:'Three big stars and one small star. Which one does not belong?',a:'The small star',o:[['A big star','share'],['None, they are all stars','all']]},
 {q:'A set has three red circles and one red square. We look at shape. Which one does not belong?',a:'The red square',o:[['A red circle','share'],['None, they are all red','look']]},
 {q:'Can the same set have a different odd one out?',a:'Yes, if you look at something else, like shape instead of colour',o:[['No, it is always the same one','same'],['No, there is never an odd one out','all']]}];
return{TONE,FONT,FIND,WHY,DRAG,RULE,TED,HEAD,DONE,SAY,QS}})();
