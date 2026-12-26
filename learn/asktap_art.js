/* Data for flagasktap (Stop and ask before you tap: pop-ups, buying and messages; Personal & Social, ages 4-5):
   colours, the four things on Mo's tablet, the sort cards, the gem shop, the three steps for something scary, the
   call and message cards, scene text and challenge questions. Messages follow Childnet's The Adventures of Smartie
   the Penguin for 3-7 year olds ('Before you tap and click, you need to stop and think, and tell someone'; pop-ups,
   in-app purchases, upsetting content, strangers and personal information) and UKCIS Education for a Connected World
   (2020), early years to age 7: ask permission before doing something online, talk online with adult support to
   people you know, and name, address, birthday, age and location are personal information. */
const TAPKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f8fafc','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],stop:['#b45309','#fcd34d'],stopbg:['#fef3c7','#422006'],
 aim:['#1d4ed8','#93c5fd'],pad:['#334155','#475569'],glass:['#e0f2fe','#0c1e33']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* things on Mo's tablet: [what it says, emoji, what it really is, 0 fine to tap or 1 stop and ask] */
const SCREEN=[['Play my game','\u25B6\uFE0F','This is Mo\u2019s own game. A grown-up said yes, so Mo can tap it.',0],
 ['You won a prize! Tap here','\u{1F381}','This popped up. It is an advert that wants Mo to tap. Stop and ask.',1],
 ['Buy 100 gems','\u{1F48E}','Gems can cost real money from a grown-up\u2019s card. Stop and ask.',1],
 ['Hi! I am Star99. Be my friend?','\u{1F4AC}','Mo does not know Star99. Stop and tell a grown-up.',1]];
const BINS=['Fine to tap','Stop and ask'];
/* sort cards: [words, emoji, bin, slip line] */
const CARDS=[['Play my game','\u25B6\uFE0F',0,'Mo\u2019s own game, and a grown-up said yes. That is fine to tap.'],
 ['You won a prize! Tap here','\u{1F381}',1,'A sign that pops up wants you to tap it. It is not a real prize. Stop and ask.'],
 ['Next page of my story','\u{1F4D6}',0,'Turning the page in Mo\u2019s own story book is fine.'],
 ['Buy 100 gems','\u{1F48E}',1,'Buy means paying. Gems can cost real money. Stop and ask.'],
 ['Get a new game','\u2B07\uFE0F',1,'A new game is a new thing. Ask a grown-up first.'],
 ['A message from someone I do not know','\u{1F4AC}',1,'Mo does not know them. Stop and tell a grown-up.']];
/* scary picture: the three steps in order */
const STEPS3=[['Stop: hands off','\u270B'],['Turn it over','\u{1F504}'],['Tell a grown-up','\u{1F5E3}\uFE0F']];
const SHOWN3=[2,0,1];
/* calls and messages: [words, emoji, 0 OK with a grown-up there or 1 stop and tell, slip line] */
const WHO=[['Video call with Grandma. Dad is with me.','\u{1F475}',0,'Mo knows Grandma, and Dad is right there. That is OK.'],
 ['A player in a game asks where I live','\u{1F3E0}',1,'Where you live is about you. Do not tell. Stop and tell a grown-up.'],
 ['Someone I do not know says, be my friend','\u{1F464}',1,'Mo does not know them, even if they are friendly. Stop and tell.'],
 ['Video call with my friend Lily. Mum set it up.','\u{1F467}',0,'Mo knows Lily, and Mum set it up. That is OK.']];
const KINDS=['OK, a grown-up is with me','Stop and tell'];
const HEAD=['Mo is playing on a tablet. Tap each thing to see what it is.','Drag each card to Fine to tap or Stop and ask.','Tap Buy and watch the grown-up\u2019s purse.','A scary picture popped up! Tap the three steps in order.','Who is it? Drag each card to a box.'];
const TELL=['A tablet with four big buttons: play, a prize sign, buy gems, and a message.','A card on top and two boxes: Fine to tap and Stop and ask.','A game shop with a Buy button, and a grown-up\u2019s purse with five coins.','A scary picture on the tablet and three step buttons.','A call or message card and two boxes: OK, a grown-up is with me, and Stop and tell.'];
const WON=['Only Play my game was fine. The prize, the gems and the message all need a grown-up.','New things, buying and people you do not know: stop and ask first.','Gems can cost real money. Stop and ask a grown-up first.','Stop, turn it over, tell a grown-up. You are not in trouble.','Talk only to people you know, with a grown-up there.'];
const QS=[{q:'A sign pops up: You won a prize! Tap here. What do you do?',a:'Stop and ask a grown-up',o:[['Tap it to get the prize','prize'],['Tap it lots','prize']]},
 {q:'Are gems in a game free?',a:'No, they can cost real money',o:[['Yes, they are pretend','free'],['Yes, if you tap fast','free']]},
 {q:'A scary picture pops up. What is first?',a:'Stop: hands off',o:[['Keep watching','watch'],['Tell nobody','hide']]},
 {q:'Will you be in trouble if you tell a grown-up?',a:'No, telling is right',o:[['Yes, you will be told off','trouble'],['Only if you broke it','trouble']]},
 {q:'Someone you do not know says, be my friend. What do you do?',a:'Stop and tell a grown-up',o:[['Say yes','stranger'],['Tell them where you live','private']]},
 {q:'A game player asks where you live. What do you do?',a:'Do not tell. Tell a grown-up',o:[['Tell them','private'],['Tell them your school','private']]},
 {q:'Which one is fine to tap?',a:'Next page of my story',o:[['Get a new game','newthing'],['Buy 100 gems','free']]}];
function slipFor(tag){let m='New things, buying and people you do not know: stop and ask first.';
 if(tag==='prize')m='Pop-up prizes want you to tap. They are not real prizes. Stop and ask.';
 if(tag==='free')m='Gems and coins can cost real money from a grown-up\u2019s card. Ask first.';
 if(tag==='watch')m='If it is scary, stop and turn it over. Then tell a grown-up.';
 if(tag==='hide')m='Always tell a grown-up. They can make it go away.';
 if(tag==='trouble')m='You are not in trouble. Telling is the right thing to do.';
 if(tag==='stranger')m='You do not know them, even if they are friendly. Stop and tell.';
 if(tag==='private')m='Where you live and your school are about you. Do not tell. Get a grown-up.';
 if(tag==='newthing')m='A new game is a new thing. Ask a grown-up first.';
 return m}
return{PAL,FACE,SCREEN,BINS,CARDS,STEPS3,SHOWN3,WHO,KINDS,HEAD,TELL,WON,QS,slipFor}})();
