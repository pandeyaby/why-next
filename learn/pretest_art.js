/* Data and drawing helpers for flagpretest (Guessing before you learn; Learning to Learn, ages 9-10). Sources: Richland,
   Kornell and Kao (2009) J Exp Psych: Applied 15, 243-257 (unsuccessful retrieval attempts before study improve later
   recall); Kornell, Hays and Bjork (2009) J Exp Psych: LMC 35, 989-998; Grimaldi and Karpicke (2012) Memory & Cognition
   40, 505-513 (the benefit needs a guess related to the answer); Pan and Carpenter (2023) Educational Psychology Review
   35, 97 (review of prequestion and pretesting effects: the right answer must follow). The bar heights in the lab are a
   model of the direction of these results, not their numbers. Facts: an octopus has 3 hearts; sunlight takes about
   8 minutes to reach Earth; an adult skeleton has 206 bones; Canberra is Australia's capital; Venus is the hottest
   planet (its thick carbon dioxide atmosphere traps heat), not Mercury. */
const DPRE=(()=>{
const FACTS=[{q:'How many hearts does an octopus have?',lo:1,hi:10,st:1,a:3,unit:'hearts',start:6},
 {q:'How many minutes does sunlight take to reach Earth?',lo:1,hi:30,st:1,a:8,unit:'minutes',start:20},
 {q:'How many bones are in an adult human skeleton?',lo:50,hi:400,st:10,a:206,unit:'bones',start:350}];
const CARDS=[{n:'Capital of Australia? "Sydney, the biggest city I know there."',k:'think'},{n:'Capital of Australia? "Pizza."',k:'wild'},
 {n:'Hottest planet? "Mercury, because it is closest to the Sun."',k:'think'},{n:'Hottest planet? "I won\u2019t guess."',k:'wild'}];
const BINS=[{k:'think',t:'Thinking guess (helps most)'},{k:'wild',t:'Wild guess or no guess (helps less)'}];
const PLAN=[{k:0,t:'Try the questions at the end of the chapter'},{k:1,t:'Read the chapter'},{k:2,t:'Check your answers and fix them'},{k:-1,t:'Leave out the hard questions'}];
const TXT=['Drag the marker to make your guess, then lock it in. The answer appears straight after.',
 'Two classes learn the same 10 facts in the same time. Class A just reads them. Class B guesses each one first, then reads it.',
 'You guessed an octopus has 8 hearts. Then you saw the answer: 3. Switch the answer on and off to see what sticks.',
 'Not every guess helps the same. Sort each guess: a thinking guess uses what you know; a wild guess does not.',
 'Make a study plan for a new chapter. Drag the steps into order. One card does not belong.'];
const DESC=['A number line with a marker. A question asks for a number. Drag the marker or use the buttons, then lock in your guess to see the right answer on the line.',
 'Two rows of ten fact cards: Class A reads, Class B guesses then reads. Tap Run the test to see who remembers more a few days later.',
 'Two memory bars: your wrong guess, 8 hearts, and the right answer, 3 hearts. A switch shows or hides the answer after the guess.',
 'Two boxes: thinking guess and wild guess or no guess. Four guess cards to sort.',
 'Three numbered slots for a study plan and four step cards. Drag a card to a slot, or tap a card and then a slot.'];
const DONE=['Three guesses, three checks. Did any surprise you? Surprises are easy to remember.',
 'Class B remembered more, even though most of their guesses were wrong.',
 'With the answer shown, the right answer wins. With no answer, all you have is your guess.',
 'Both thinking guesses were wrong (Canberra; Venus), but they still help: you were thinking about the right ideas.',
 'Guess first, read, then check. That is a pretest you can use for any chapter.'];
const QS=[{q:'Why guess before you read a chapter?',a:'Guessing first helps you remember the answers',o:[['To get a good mark on the guess','mark'],['It does not help; just read','read']]},
 {q:'You guessed wrong. What must happen next for the guess to help?',a:'See the right answer soon after',o:[['Nothing: the guess is enough','nofb'],['Wait a week, then check','late']]},
 {q:'Which guess helps most?',a:'A thinking guess that uses what you know',o:[['A random number','wild'],['No guess at all','skip']]},
 {q:'You guessed 8 hearts and then saw 3. What will you remember?',a:'3 hearts, the right answer',o:[['8 hearts, the wrong guess','stick'],['Nothing at all','nothing']]},
 {q:'Mia wants to learn a new chapter. Which plan uses pretesting?',a:'Try the end questions, read, then check',o:[['Read it three times','reread'],['Skip the hard questions','skip']]},
 {q:'Who remembers more a few days later?',a:'Guess first, then read',o:[['Just read','read'],['Both the same','same']]}];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif',GA='#64748b',GB='#7c3aed';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
return{FACTS,CARDS,BINS,PLAN,TXT,DESC,DONE,QS,INK,LIGHT,OK,NO,EDGE,SEL,F,GA,GB,rr,wrap}})();
