/* Data and pictures for flagsaymem (Say it out loud to remember it; Learning to Learn, ages 7-8). The production effect:
   words said aloud are remembered better than words read silently, because saying them makes them stand out.
   Pritchard, Heron-Delaney, Malone and MacLeod (2020), 'The production effect improves memory in 7- to 10-year-old
   children', Child Development 91: recognition hit rates 0.84 for words read aloud against 0.68 read silently (n = 41).
   Icht and Mama (2015), Journal of Child Language: 5-year-olds recalled pictures they named aloud better than ones they
   looked at or heard named. Forrin and MacLeod (2018), Memory: saying it > hearing yourself > hearing someone else >
   reading silently. MacLeod, Gopie, Hourihan, Neary and Ozubko (2010), JEP:LMC: mouthing gives a smaller benefit than
   saying aloud. */
const SMKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#94a3b8',HI='#1d4ed8',TYPE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: ten words; mark five to say aloud, then see the next-day test */
const TEN=['lemon','rabbit','candle','window','pirate','garden','hammer','dragon','jacket','basket'];
const STUDY={n:25,aloud:21,silent:17,kids:41};
/* scene 2: put three ways in order, most remembered first */
const WAYS=[{k:'say',t:'I say it out loud'},{k:'hear',t:'I hear someone else say it'},{k:'read',t:'I read it silently'}];
const WAYWHY={say:'Saying it yourself works best: your mouth moves and you hear your own voice.',hear:'Hearing someone else say it helps a bit, but you did not say it yourself.',read:'Reading silently is the least memorable: nothing makes the word stand out.'};
/* scene 3: a page about the Moon; key = a new word worth saying aloud */
const PAGE=[{w:'The',key:0},{w:'Moon',key:0},{w:'travels',key:0},{w:'in',key:0},{w:'an',key:0},{w:'orbit',key:1},{w:'round',key:0},{w:'the',key:0},{w:'Earth.',key:0},{w:'Its',key:0},{w:'bowl-shaped',key:0},{w:'holes',key:0},{w:'are',key:0},{w:'craters,',key:1},{w:'and',key:0},{w:'its',key:0},{w:'dark',key:0},{w:'patches',key:0},{w:'are',key:0},{w:'maria.',key:1}];
/* scene 4: where are you, and which way fits? ok = index into QUIETWAYS */
const QUIETWAYS=['Say it out loud','Whisper or mouth it','Just read it'];
const PLACES=[{k:'home',t:'At home, learning spellings at the table',ok:0,no:{1:'At home you can use your voice, and saying it out loud helps most.',2:'Reading it silently helps least. At home you can say it.'}},
 {k:'library',t:'In the library, where you must be quiet',ok:1,no:{0:'The library is a quiet place. Mouth or whisper the word instead.',2:'You can still move your lips with no sound. Mouthing helps a little.'}},
 {k:'class',t:'In class while others are working',ok:1,no:{0:'Talking out loud would stop others working. Whisper or mouth it.',2:'Move your lips with no sound: mouthing still helps a little.'}}];
const LADDER=[{t:'Say it out loud',v:3},{t:'Mouth it',v:2},{t:'Read it silently',v:1}];
/* scene 5: six words to study; say = say this one aloud; then find them among twelve */
const SIX=[{w:'anchor',say:1},{w:'cactus',say:0},{w:'violin',say:1},{w:'igloo',say:0},{w:'walrus',say:1},{w:'kettle',say:0}];
const LURES=['ladder','pencil','tiger','button','rocket','castle'];
const GRID=['tiger','anchor','pencil','igloo','button','walrus','cactus','rocket','kettle','ladder','violin','castle'];
const ASKS=[{q:'Ava reads ten words silently and says ten others out loud. Which will she remember more of?',a:'The ones she said out loud',o:[['The same: words are words','same'],['The ones she read silently','same']]},
 {q:'Is hearing your teacher say a word as good as saying it yourself?',a:'No: saying it yourself works better',o:[['Yes: you hear it either way','hear'],['Hearing is better than saying','hear']]},
 {q:'Which words on a science page should you say out loud?',a:'The new words, like orbit',o:[['Every word, even the and and','all'],['Only the first word','all']]},
 {q:'You are in the library and must be quiet. What can you do?',a:'Mouth the word with no sound',o:[['Shout it: louder is better','quiet'],['Nothing: only sound helps','quiet']]},
 {q:'Ben tried it once and remembered more of his silent words. What does that show?',a:'One small test can go either way',o:[['Saying it out loud never works','one'],['Silent reading is always best','one']]},
 {q:'Why does saying a word help you remember it?',a:'It makes the word stand out',o:[['It makes the word shorter','same'],['It is the same as reading','same']]}];
const INTRO=['Some words are said out loud and some are read silently. Pick five to say. Then test your memory the next day.',
 'Put the three ways in order. The way that helps you remember most goes first.',
 'Tap the new words on this page that are worth saying out loud.',
 'Sometimes you must be quiet. Pick the best way to say the words in each place.',
 'Try it! Say each word with a red mouth out loud. Just look at the words with an eye. Then pick the six you saw.'];
const ALT=['Ten word cards. Each can be marked Say it or Read it. A button tests memory the next day.',
 'Three cards: I say it out loud, I hear someone else say it, I read it silently. Three places to put them, first to third.',
 'A page about the Moon. Each word can be tapped to say it out loud.',
 'A place card and three ways to learn a word: say it out loud, whisper or mouth it, or just read it.',
 'Six words shown one at a time, three to say out loud and three to look at. Then twelve words to pick from.'];
const DONE=['Words said out loud are remembered more: about 21 in 25, against 17 in 25 read silently.','Say it yourself first, hear it second, read it silently last.','Save your voice for the new words: orbit, craters, maria. You know the little words already.','Out loud is best. When you must be quiet, mouthing still helps a little.','You tried it! One small test can go either way. Big studies find the said words win.'];
const box=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function fold(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
/* a small mouth (say), ear (hear), eye (read) or lips-only (mouth) sign centred at (x,y), size s */
function sign(g,k,x,y,s,dk){const u=s/10,ln=dk?PALE:INK;g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=Math.max(1.5,u*.7);g.strokeStyle=ln;
 if(k==='say'){g.fillStyle='#dc2626';g.beginPath();g.ellipse(x-u,y,3*u,2.2*u,0,0,7);g.fill();g.fillStyle='#7f1d1d';g.beginPath();g.ellipse(x-u,y+.3*u,1.8*u,1*u,0,0,7);g.fill();
  g.strokeStyle=dk?'#fbbf24':'#b45309';[1.6,3].forEach(r=>{g.beginPath();g.arc(x+2.4*u,y,r*u,-.7,.7);g.stroke()})}
 if(k==='mouth'){g.fillStyle='#dc2626';g.beginPath();g.ellipse(x,y,3*u,1.6*u,0,0,7);g.fill();g.strokeStyle='#7f1d1d';g.beginPath();g.moveTo(x-2.4*u,y);g.lineTo(x+2.4*u,y);g.stroke()}
 if(k==='hear'){g.beginPath();g.arc(x,y-.6*u,2.8*u,Math.PI*.9,Math.PI*2.25);g.quadraticCurveTo(x+1.6*u,y+3.4*u,x-.4*u,y+3.6*u);g.stroke();g.beginPath();g.arc(x,y-.6*u,1*u,Math.PI,Math.PI*2.2);g.stroke()}
 if(k==='read'){g.fillStyle=dk?'#1e293b':'#ffffff';g.beginPath();g.ellipse(x,y,4*u,2.2*u,0,0,7);g.fill();g.stroke();g.fillStyle='#2563eb';g.beginPath();g.arc(x,y,1.4*u,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x,y,.6*u,0,7);g.fill()}
 g.restore()}
return{TEN,STUDY,WAYS,WAYWHY,PAGE,QUIETWAYS,PLACES,LADDER,SIX,LURES,GRID,ASKS,INTRO,ALT,DONE,INK,PALE,YES,NO,LINE,HI,TYPE,box,fold,sign}})();
