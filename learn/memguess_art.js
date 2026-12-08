/* Data and pictures for flagmemguess (Guess, then check: how much will I remember? Learning to Learn, ages 5-7).
   Guess how many you will remember, then find out by testing yourself: cover it and try, do not just look again.
   Flavell, Friedrichs and Hoyt (1970, Cognitive Psychology 1, 324-340): over half of children aged about 4-6 said they
   could remember a series of all 10 pictures; Lipko, Dunlosky and Merriman (2009, J. Experimental Child Psychology
   103, 152-166): preschoolers predicted about 8 of 10 pictures and recalled about 4, trial after trial. */
const MEMGKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* the six pictures for the memory tray, with their names */
const PICS=['apple','ball','star','fish','hat','key'];
/* scene 2: ways to check, and whether each shows if you know it (0) or only makes it feel known (1) */
const WAYS=[['Cover it and say it',0],['Read it again',1],['Write it with the word hidden',0],['Look at it for a long time',1],['Ask someone to test me',0],['Say \u2018I know this\u2019',1]];
/* scene 3: Mia's spelling test. sure = thumbs up before the test; ok = right in the test; w = what she wrote */
const MIA=[{k:'said',sure:1,ok:0,w:'sed'},{k:'the',sure:1,ok:1,w:'the'},{k:'was',sure:0,ok:1,w:'was'},{k:'they',sure:1,ok:0,w:'thay'},{k:'come',sure:0,ok:0,w:'cum'},{k:'my',sure:1,ok:1,w:'my'}];
/* scene 4: Sam's picture-name test (ok = remembered) */
const SAM=[{k:'star',ok:1},{k:'fish',ok:0},{k:'hat',ok:1},{k:'key',ok:0},{k:'ball',ok:1},{k:'apple',ok:0}];
/* scene 5: Ben's rounds with 8 pictures. got = what he really remembered each round */
const BEN={first:8,got:[4,5,5]};
const ASKS=[{q:'Leo guessed he would remember 6 pictures. He remembered 3. What was his guess?',a:'Too big',o:[['Too small','flip'],['Just right','right']]},
 {q:'What is the best way to find out if you know your spellings?',a:'Cover them and try to write them',o:[['Read them again','reread'],['See if you feel sure','feel']]},
 {q:'Ava was sure she could spell \u2018said\u2019. She wrote \u2018sed\u2019. What does this show?',a:'Feeling sure is not the same as knowing',o:[['She knew it really','feel'],['Tests do not matter','skip']]},
 {q:'After a test, which words should you practise?',a:'The ones you got wrong',o:[['The ones you got right','easy'],['All of them, the same','all']]},
 {q:'Ben guessed 8 and remembered 4. What is a good guess for next time?',a:'About 4 or 5',o:[['8 again','same'],['10','more']]},
 {q:'Most children guess they will remember\u2026',a:'more than they really do',o:[['fewer than they really do','flip'],['exactly the right number','right']]},
 {q:'Why test yourself before a quiz?',a:'To find what you still need to practise',o:[['To feel good','easy'],['Tests are only for teachers','skip']]},
 {q:'Sam looked at 6 pictures for a long time. Will he remember them all?',a:'He can only tell by trying',o:[['Yes: he looked for a long time','reread'],['Yes: he feels sure','feel']]}];
const SLIP={flip:'Look at the numbers: remembering fewer than you guessed means the guess was too big. Most people guess too big.',right:'The guess and the score were not the same. Most people guess more than they really remember.',
 reread:'Looking again makes it feel easy, but it does not show what you can do. Cover it and try.',feel:'Feeling sure is a guess, not a check. Only trying it shows if you know it.',skip:'A test you give yourself is for you: it shows what to practise next.',
 easy:'You know those already. Practise the ones you got wrong, so they get better too.',all:'The ones you got right are fine. Spend your practice on the ones you missed.',same:'Ben got 4 last time. Guessing 8 again is the same too-big guess. Use the last score.',more:'That is even further from his score of 4. Use the last score to guess.'};
const INTRO=['Guess first! How many of these 6 pictures will you remember, in the right order? Tap a number. Then look, tap Hide, and put them back.',
 'Mia wants to know if she knows her spellings. Which ways really show if she knows them? Tap or drag each card to a box.',
 'Before her test, Mia gave each word a thumbs up (sure) or a thumbs down (not sure). Tap Check, then find the words she was sure about but got wrong.',
 'Sam tested himself on 6 pictures. Drag or tap the ones he got wrong into the practise basket.',
 'Ben guessed he would remember all 8 pictures. He remembered 4. Help him make a closer guess next time.'];
const ALT=['Six pictures in a row, number buttons 0 to 6 for your guess, and a Hide button.','Six cards about ways to check, and two boxes: Shows if I know it, and Only feels like I know it.','Mia\u2019s six spelling words, each with a thumbs up or thumbs down, and a Check button.','Sam\u2019s six picture cards with a tick or a cross, and a practise basket.','A chart of Ben\u2019s guesses and scores, and number buttons for his next guess.'];
const DONE=['That is guess, then check. Most people remember fewer than they guess, so a test tells you the truth.','Covering it and trying shows what you know. Looking again only makes it feel easy.','Mia was sure about said and they, but got them wrong. Feeling sure is not the same as knowing.','Practise the ones you got wrong. The ones you know can wait.','Using the last score makes the next guess closer.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
/* one picture, centred on x, y, about s across */
function pic(g,k,x,y,s){const u=s/20;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='apple'){dot(g,x-2.6*u,y+1*u,6*u,'#dc2626');dot(g,x+2.6*u,y+1*u,6*u,'#dc2626');g.strokeStyle='#78350f';g.lineWidth=1.6*u;g.beginPath();g.moveTo(x,y-4*u);g.lineTo(x+1*u,y-8.5*u);g.stroke();g.fillStyle='#16a34a';g.beginPath();g.ellipse(x+4*u,y-7*u,3*u,1.6*u,-.5,0,7);g.fill()}
 if(k==='ball'){dot(g,x,y,8.5*u,'#2563eb');g.strokeStyle='#fde047';g.lineWidth=1.8*u;g.beginPath();g.arc(x,y,8.5*u,-.4,.4+Math.PI*.2);g.stroke();g.beginPath();g.moveTo(x-8.5*u,y);g.quadraticCurveTo(x,y+5*u,x+8.5*u,y);g.stroke()}
 if(k==='star'){g.fillStyle='#eab308';g.beginPath();for(let i=0;i<10;i++){const r=i%2?4*u:9.5*u,a=-Math.PI/2+i*Math.PI/5;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath();g.fill();g.strokeStyle='#a16207';g.lineWidth=u;g.stroke()}
 if(k==='fish'){g.fillStyle='#f97316';g.beginPath();g.ellipse(x-1*u,y,7*u,4.6*u,0,0,7);g.fill();g.beginPath();g.moveTo(x+5*u,y);g.lineTo(x+10*u,y-5*u);g.lineTo(x+10*u,y+5*u);g.closePath();g.fill();dot(g,x-4.5*u,y-1*u,1.1*u,'#0f172a')}
 if(k==='hat'){g.fillStyle='#7c3aed';path(g,x-5.5*u,y-8*u,11*u,9*u,2*u);g.fill();g.fillRect(x-9.5*u,y,19*u,2.6*u);g.fillStyle='#fde047';g.fillRect(x-5.5*u,y-2.4*u,11*u,2*u)}
 if(k==='key'){g.strokeStyle='#ca8a04';g.lineWidth=2.4*u;g.beginPath();g.arc(x-5*u,y,4*u,0,7);g.stroke();g.beginPath();g.moveTo(x-1*u,y);g.lineTo(x+9*u,y);g.moveTo(x+6*u,y);g.lineTo(x+6*u,y+3.6*u);g.moveTo(x+9*u,y);g.lineTo(x+9*u,y+3.6*u);g.stroke()}
 g.restore()}
/* a thumb: up (sure) or down (not sure) */
function thumb(g,x,y,s,up,col){const u=s/10;g.save();g.translate(x,y);if(!up)g.rotate(Math.PI);g.fillStyle=col;path(g,-3.6*u,-1*u,7.2*u,6*u,1.6*u);g.fill();path(g,-1.6*u,-5.4*u,3.2*u,5.4*u,1.5*u);g.fill();g.restore()}
/* a basket for the practise pile */
function basket(g,x,y,w,h,dk){g.save();g.fillStyle=dk?'#92400e':'#d97706';g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w*.88,y+h);g.lineTo(x+w*.12,y+h);g.closePath();g.fill();g.strokeStyle=dk?'#fcd34d':'#78350f';g.lineWidth=2;g.stroke();
 g.strokeStyle=dk?'#fcd34d':'#92400e';g.lineWidth=1.4;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+w*.06*i/1.5,y+h*i/4);g.lineTo(x+w-w*.06*i/1.5,y+h*i/4);g.stroke()}g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,PICS,WAYS,MIA,SAM,BEN,ASKS,SLIP,INTRO,ALT,DONE,path,wrap,dot,pic,thumb,basket}})();
