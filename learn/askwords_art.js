/* Data for flagaskwords (Ask with words: say what you want; Personal & Social, ages 3-4).
   Ask with words: look at the person, say the word for the thing you want ('milk'), add please ('milk, please'),
   ask for help with words ('help, please'). Crying, pointing or grabbing does not tell people which thing you want.
   If the answer is 'not now', wait or ask again later. DfE (2021) Development Matters, Communication and Language
   and PSED 3-4; EYFS ELG Speaking. */
const ASKWORDSKIT=(()=>{
const TONE={ink:['#1E2230','#F6EFE2'],soft:['#3A3F4F','#D8CFC0'],bg:['#FBF6EC','#1B1916'],card:['#FFFDF8','#27231E'],
 rim:['#6F6757','#A89E8C'],line:['#6F6757','#A89E8C'],good:['#3F5A24','#B5D48A'],goodbg:['#EAF1DF','#2A3A1C'],
 warn:['#A8381F','#F4A08C'],pick:['#2F55B8','#8FAAF0'],pickbg:['#E3EAFB','#1F2C4D'],
 tray:['#F3EBDD','#2A2621'],person:['#3E5C76','#9DBBD6'],skin:['#E8C9A0','#E8C9A0'],
 milk:['#F4F1EA','#E8E2D6'],cup:['#C8553D','#E08A72'],ball:['#C8322B','#F07A70'],book:['#2E7D3A','#86C98E'],
 hat:['#E0B020','#F2D060'],apple:['#C8322B','#F07A70'],lid:['#7A5A12','#E2C26A'],jar:['#BFE0F2','#6FA8C8'],
 outline:['#1E2230','#F6EFE2']};
const FONT='px "Nunito",ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif';
/* SAY: the child wants one thing. cards are word cards. ok is the word for the thing. */
const SAY=[
 {want:'milk',pic:'milk',cards:['milk','ball','hat'],ok:'milk'},
 {want:'ball',pic:'ball',cards:['cup','ball','book'],ok:'ball'},
 {want:'book',pic:'book',cards:['book','apple','milk'],ok:'book'}];
/* PLEASE: say the word, then add please. */
const PLEASE=[
 {want:'milk',pic:'milk',word:'milk'},
 {want:'ball',pic:'ball',word:'ball'},
 {want:'apple',pic:'apple',word:'apple'}];
/* HELP: something is hard. Ask for help with words. */
const HELP=[
 {job:'The lid is stuck on the jar.',cards:['help, please','more','bye'],ok:'help, please'},
 {job:'The zip on the coat is stuck.',cards:['hat','help, please','milk'],ok:'help, please'},
 {job:'The box is too heavy to open.',cards:['help, please','ball','please'],ok:'help, please'}];
/* WAYS: which way tells the grown-up which thing you want? */
const WAYS=[
 {want:'milk',pic:'milk',ways:['Cry','Point','Say \'milk, please\''],ok:2},
 {want:'ball',pic:'ball',ways:['Grab it','Say \'ball, please\'','Cry'],ok:1},
 {want:'book',pic:'book',ways:['Say \'book, please\'','Point','Grab it'],ok:0}];
/* NOTNOW: the answer is not now. */
const NOTNOW=[
 {s:'You say \'apple, please.\' The grown-up says \'Not now.\'',opts:['Wait, or ask again later','Grab the apple','Cry until you get it'],ok:0,
  why:'Yes. If the answer is not now, you can wait or ask again later.'},
 {s:'You say \'ball, please.\' Your friend says \'Not now, I am playing with it.\'',opts:['Snatch the ball','Wait for a turn','Shout'],ok:1,
  why:'Yes. If the answer is not now, you can wait for a turn.'},
 {s:'You say \'help, please.\' The grown-up says \'In a minute.\'',opts:['Throw the jar','Wait a minute','Cry'],ok:1,
  why:'Yes. \'In a minute\' means not now. You can wait a minute.'}];
const TED=[{s:'If I want milk, I can look at the grown-up and say \'milk, please.\'',ok:true,why:'Yes! Look at the person and say the word, then please.'},
 {s:'If I cry, the grown-up knows which thing I want.',ok:false,why:'No. Crying does not say which thing you want. A word tells them.'},
 {s:'Pointing tells the grown-up exactly which thing I want.',ok:false,why:'No. Pointing can help, but the word says which thing you want.'},
 {s:'When something is hard, I can say \'help, please.\'',ok:true,why:'Yes! \'Help, please\' asks for help with words.'},
 {s:'If the answer is \'not now\', I can wait or ask again later.',ok:true,why:'Yes! Not now is not never. You can wait or ask again later.'}];
const HEAD=['Say the word','Add please','Help, please','Words, not crying','Not now','Is Ted right?'];
const DONE=['You said the word for the thing you want.',
 'You added please: milk, please.',
 'You asked for help with words: help, please.',
 'Words tell which thing you want. Crying, pointing or grabbing does not.',
 'If the answer is not now, you can wait or ask again later.',
 'Ask with words: look at the person, say the word, and add please.'];
const SAYS=['Look at the grown-up. Tap the word for the thing you want.',
 'Tap the word, then drag please next to it, or tap please.',
 'Something is hard. Tap the words that ask for help.',
 'Tap the way that tells the grown-up which thing you want.',
 'The answer is not now. Tap what you can do.',
 'Ted says something about asking with words. Is Ted right?'];
const QS=[{q:'You want milk. What do you say?',a:'Milk, please',o:[['Cry','cry'],['Point at it','point']]},
 {q:'Why is saying the word better than crying?',a:'The word tells which thing you want',o:[['Crying is louder','cry'],['Words are not needed','cry']]},
 {q:'The lid is stuck. How do you ask for help?',a:'Help, please',o:[['Grab the jar','grab'],['Cry','cry']]},
 {q:'You say \'ball, please.\' The answer is \'not now\'. What can you do?',a:'Wait, or ask again later',o:[['Grab the ball','grab'],['Cry','cry']]},
 {q:'What do you do before you ask?',a:'Look at the person',o:[['Look away','look'],['Hide the thing','look']]},
 {q:'Does pointing say which thing you want?',a:'It can help, but the word says which thing',o:[['Yes, pointing is enough','point'],['No, only crying works','cry']]}];
return{TONE,FONT,SAY,PLEASE,HELP,WAYS,NOTNOW,TED,HEAD,DONE,SAYS,QS}})();
