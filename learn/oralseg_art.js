/* Data for flagoralseg (Say the sounds: split a word into its sounds; English Phonics, ages 3-4).
   Oral segmenting: say a spoken word slowly and pull it apart into its sounds in order (c-a-t), tap once for each
   sound, count two letters that make one sound (sh, ch, ck) as one sound, and say the sounds from start to end.
   Letters and Sounds Phase 1 Aspect 7; DfE (2021) Development Matters, Literacy 3-4. */
const ORALSEGKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 tile:['#FFF4D6','#3A3322'],slot:['#F3EBDD','#2A2621'],dot:['#C8641A','#F2A15E'],
 cat:['#D98A3A','#E8A85C'],dog:['#9A6234','#C08A55'],sun:['#E0A020','#F2C14E'],ship:['#2F6F9F','#8CC4EA'],
 duck:['#E2B93B','#F0D070'],fish:['#C2557A','#D98AAA'],sky:['#DCEBF7','#24384A'],
 ted:['#9A6234','#C08A55'],tedin:['#E8C9A0','#E8C9A0']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* sounds in order; letters = how many letters the written word has (a trap when a digraph is one sound) */
const W={
 cat:{w:'cat',s:['c','a','t'],letters:3,pic:'cat'},
 dog:{w:'dog',s:['d','o','g'],letters:3,pic:'dog'},
 sun:{w:'sun',s:['s','u','n'],letters:3,pic:'sun'},
 pig:{w:'pig',s:['p','i','g'],letters:3,pic:'pig'},
 ship:{w:'ship',s:['sh','i','p'],letters:4,pic:'ship'},
 duck:{w:'duck',s:['d','u','ck'],letters:4,pic:'duck'},
 fish:{w:'fish',s:['f','i','sh'],letters:4,pic:'fish'},
 chip:{w:'chip',s:['ch','i','p'],letters:4,pic:'chip'}};
const PULL=[['cat','dog','sun'],['pig','cat','dog']];
const COUNT=[['sun','pig','cat'],['dog','sun','pig']];
const DIG=[['ship','duck','fish'],['chip','ship','duck']];
const ORDER=[['dog','cat','sun'],['fish','pig','ship']];
const TED=[{s:'Cat is c-a-t. It has 3 sounds.',ok:true,why:'Yes! c-a-t is 3 sounds, in that order.'},
 {s:'Ship is s-h-i-p. It has 4 sounds.',ok:false,why:'No. sh is two letters but one sound: sh-i-p. Ship has 3 sounds.'},
 {s:'Duck is d-u-ck. It has 3 sounds.',ok:true,why:'Yes! ck is one sound, so duck is d-u-ck: 3 sounds.'},
 {s:'Dog is g-o-d. I said the sounds from the end.',ok:false,why:'No. Say the sounds in order, from the start: d-o-g.'},
 {s:'Fish is f-i-sh. I tapped once for each sound: 3 taps.',ok:true,why:'Yes! One tap for each sound. sh is one sound, so fish has 3.'}];
const HEAD=['Pull the word apart','Tap once for each sound','Two letters, one sound','Sounds in order','Say them yourself','Is Ted right?'];
const DONE=['You pulled the words apart into their sounds.','You tapped once for each sound.',
 'sh, ch and ck are two letters but one sound.','You said the sounds in order, from the start.',
 'You split the words into their sounds.','Say a word slowly and pull it apart into its sounds.'];
const SAY=['Drag each sound tile into the boxes in order, or tap the tiles in order, to pull the word apart.',
 'Tap the word once for each sound you hear. Then tap how many sounds.',
 'Some sounds use two letters, like sh. Tap once for each sound, not each letter.',
 'Put the sound tiles in order, from the start of the word to the end.',
 'Tap the sounds in order to split the word.',
 'Ted says something about the sounds in a word. Is Ted right?'];
const QS=[{q:'Pull cat apart into its sounds. What do you say?',a:'c-a-t',o:[['t-a-c','order'],['c-a-t-s','extra']]},
 {q:'How many sounds are in dog?',a:'3',o:[['1','whole'],['4','letters']]},
 {q:'Ship is sh-i-p. How many sounds?',a:'3',o:[['4','letters'],['2','whole']]},
 {q:'Duck has 4 letters. How many sounds?',a:'3',o:[['4','letters'],['5','extra']]},
 {q:'Which is the sounds of sun in order?',a:'s-u-n',o:[['n-u-s','order'],['s-n-u','order']]},
 {q:'What do you do to split a word into its sounds?',a:'Say it slowly and pull it apart',o:[['Say it fast','whole'],['Count the letters','letters']]}];
return{TONE,FONT,W,PULL,COUNT,DIG,ORDER,TED,HEAD,DONE,SAY,QS}})();
