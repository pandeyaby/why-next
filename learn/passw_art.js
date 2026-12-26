/* Data for flagpassw (Strong passwords: three random words; Personal & Social, ages 8-9): colours, Mo's four test
   passwords and what Guess-Bot (a guessing program) does with each, the sort cards, the word bank, the people
   cards, the three accounts, scene text and challenge questions. Facts follow the NCSC (UK National Cyber Security
   Centre): guessing programs try the most common passwords first (NCSC 2019: 123456 was found about 23 million
   times in breached accounts), then facts people can find out, and they try common swaps like @ for a and 0 for o;
   'three random words' (NCSC Cyber Aware, 2021) is long, hard to guess and easy to remember; email needs its own
   password so one leak does not open other accounts. Ages 7-11: UKCIS Education for a Connected World (2020),
   Privacy and security. The 1,000-word bank is a teaching number: each extra random word multiplies the count. */
const PWKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],bg:['#f8fafc','#0b1220'],card:['#ffffff','#1e293b'],line:['#94a3b8','#64748b'],
 safe:['#15803d','#86efac'],safebg:['#dcfce7','#14532d'],risk:['#b91c1c','#fca5a5'],riskbg:['#fee2e2','#450a0a'],key:['#1d4ed8','#93c5fd'],keybg:['#dbeafe','#172554'],bot:['#7c3aed','#c4b5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* Mo: the facts anyone can find in Mo's posts */
const MO={name:'Mo',pet:'Biscuit',year:'2016',team:'Rovers'};
/* scene 1: [password, 0 guessed or 1 not guessed, tries shown, what happened] */
const TESTS=[['123456',0,'Guessed on try 1','Guessed on try 1. It is the most common password there is.'],
 ['Biscuit2016',0,'Guessed fast','Guessed fast. Mo\u2019s posts show a dog called Biscuit and the year Mo was born. Guess-Bot tries pets and years.'],
 ['P@ssw0rd',0,'Guessed fast','Guessed fast. Guess-Bot tries password with swaps like @ for a and 0 for o.'],
 ['LemonRocketSock',1,'Not guessed','Not guessed. Three random words, none about Mo: about a billion to try.']];
/* scene 2: [card, 0 easy to guess or 1 hard to guess, why] */
const GUESS=[['qwerty',0,'qwerty is the top row of keys. Guess-Bot tries it early.'],['TeapotCloudJump',1,'Three random words, not about Mo: hard to guess.'],
 ['Rovers2016',0,'Mo\u2019s team and the year Mo was born. People can find those out.'],['Pa55word',0,'5 for s is a swap. Guess-Bot tries swaps.'],
 ['BrickOwlSpoon',1,'Three random words: long and hard to guess.'],['MoMoMo',0,'Your own name is one of the first things tried.']];
const SIDES=['Easy to guess','Hard to guess'];
/* scene 3: the word bank: [word, '' or why it is about Mo] */
const BANK=[['Lemon',''],['Biscuit','Biscuit is Mo\u2019s dog. People can find that out.'],['Rocket',''],['Rovers','Rovers is Mo\u2019s team. People can find that out.'],
 ['Sock',''],['Penguin',''],['Mo','Mo is Mo\u2019s own name. It is tried first.'],['Ladder',''],['Cloud','']];
/* scene 4: [person or message, 0 can know it or 1 keep it secret, why] */
const WHO=[['My mum, dad or carer',0,'A parent or carer can keep it safe for you.'],['My best friend',1,'Even a best friend can tell someone else by mistake. Keep it secret.'],
 ['A message: Game team here! Type your password for free gems.',1,'The real game team never asks for your password. Do not type it. Tell a grown-up.'],
 ['A player who says they will give me coins',1,'Nobody needs your password to give you anything. Keep it secret.']];
const BOXES=['Can know it','Keep it secret'];
/* scene 5: the three accounts */
const ACCTS=['Game','Email','School'];
const HEAD=['Guess-Bot is a guessing program. Tap each of Mo\u2019s passwords to see if it gets guessed.','Drag each password to a box, or tap a box.',
 'Tap three words to make a password. Watch how many tries Guess-Bot would need.','Who can know your password? Drag each card to a box, or tap a box.',
 'Give each account the same password or its own. Then tap Game gets hacked.'];
const TELL=['Four password cards and Guess-Bot, a guessing program.','A password card and two boxes: Easy to guess and Hard to guess.',
 'A bank of nine word tiles and a password line with a tries counter.','A person or message card and two boxes: Can know it and Keep it secret.',
 'Three accounts, Game, Email and School, each with a lock, and a hack button.'];
const WON=['Only the three random words beat Guess-Bot. Common passwords, facts about you and swaps get guessed fast.','Easy: common words, facts about you and swaps. Hard: three random words.',
 'Three random words: 1,000 × 1,000 × 1,000 = 1,000,000,000 tries. Each word multiplies.','Only a parent or carer can know it. Keep it secret from everyone else.',
 'One leaked password only opens accounts that share it. Give email its own password.'];
const QS=[{q:'Which password is the strongest?',a:'GrapeTigerShelf',o:[['P@ssw0rd!','swap'],['Biscuit2016','personal']]},
 {q:'Your best friend asks for your password. What do you do?',a:'Keep it secret, even from a friend',o:[['Tell them, they are your friend','friend'],['Tell them half of it','friend']]},
 {q:'A message says: Game team here! Type your password to get free gems.',a:'Do not type it, and tell a grown-up',o:[['Type it to get the gems','fake'],['Type it, then change it later','fake']]},
 {q:'You add one more random word, from 1,000 words. The number of possible passwords…',a:'is 1,000 times bigger',o:[['goes up by 1,000','add'],['doubles','add']]},
 {q:'Why is 123456 a bad password?',a:'Guessing programs try the most common ones first',o:[['Numbers are not allowed','nums'],['It is fine if nobody sees you type it','seen']]},
 {q:'Your game password leaks. Which account is still safe?',a:'Email, if it has its own password',o:[['All of them, if they share it','reuse'],['None: all passwords leak together','reuse']]},
 {q:'Is your dog\u2019s name and your birth year a good password?',a:'No: people can find those out',o:[['Yes, if I add a !','swap'],['Yes, my dog is not famous','personal']]}];
function slipFor(tag){let m='A strong password is three random words, kept secret, and different for important accounts.';
 if(tag==='swap')m='Guessing programs try swaps like @ for a, 0 for o and a ! on the end. Swaps do not make a weak password strong.';
 if(tag==='personal')m='Pets, names, teams and birthdays are easy to find in posts. Guess-Bot tries them early.';
 if(tag==='friend')m='Even a best friend can tell someone by mistake. Only a parent or carer can know it.';
 if(tag==='fake')m='A real game team never asks for your password. Do not type it, and tell a grown-up.';
 if(tag==='add')m='Each new word can be any of 1,000 words, so the count is multiplied by 1,000, not added to.';
 if(tag==='nums')m='Numbers are allowed. The problem is that 123456 is the most common password, so it is tried first.';
 if(tag==='seen')m='Nobody has to see you. Guess-Bot tries 123456 on its very first go.';
 if(tag==='reuse')m='A leaked password opens every account that uses the same one. An account with its own password stays locked.';
 return m}
return{PAL,FONT,MO,TESTS,GUESS,SIDES,BANK,WHO,BOXES,ACCTS,HEAD,TELL,WON,QS,slipFor}})();
