/* Data for flagdigifoot (Digital footprint and reputation, Personal & Social, ages 14-15). Five scenes: active and passive
   traces; a deleted post whose copies live on; audience settings and their limit; the five-year test for future readers
   (CareerBuilder/Harris Poll 2018: 70% of 1,012 US hiring managers researched candidates on social media, and of those,
   57% found content that made them not hire and 43% found content that made them hire; Kaplan 2023: 28% of US admissions
   officers had looked at an applicant's social media); and replies to pressure to post or send. UK law: UK GDPR Article 17
   right to erasure, given particular weight for data shared as a child (ICO); Childline and IWF Report Remove for nude
   images of under-18s. DfE RSHE (2019) secondary Online and media: material sent to another person can be shared on and is
   hard to remove. */
const DFTKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',GOOD='#15803d',WARN='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [trace, 0 you chose to share / 1 collected or posted about you, reason] */
const TRACES=[['A photo you posted from a match',0,'You chose to post it: an active trace.'],
 ['Your phone\u2019s location history',1,'Recorded in the background: a passive trace.'],
 ['A comment you left on a video',0,'You typed and sent it: an active trace.'],
 ['A friend tags you in their party photo',1,'Someone else posted it about you, so it is passive for you.'],
 ['Your search history',1,'The search engine keeps it as you go: a passive trace.'],
 ['Your username on a gaming forum',0,'You chose it and you post under it: an active trace.'],
 ['Cookies recording the sites you visit',1,'Sites collect them automatically: a passive trace.'],
 ['A review you wrote of a shop',0,'You wrote and posted it: an active trace.']];
const SIDES=['You chose to share it','Collected or posted about you'];
/* scene 2: a photo sent to 30 friends. Minute marks when copies leave your control. */
const SPREAD=[{t:3,who:'Ali screenshots it',n:1},{t:8,who:'Ali shares the screenshot in a group chat of 40',n:1},{t:25,who:'Someone in the chat reposts it publicly',n:1}];
const END=30;
/* scene 3: audience for each post: 0 Public, 1 Friends, 2 Close friends, 3 Don't post. [post, best, note per choice] */
const LEVELS=['Public','Friends','Close friends','Don\u2019t post'];
const POSTS=[{t:'Your art portfolio, for a college to see',best:0,why:['Yes: you want strangers like a college to find it, so make it public.','Friends only, and the college cannot see it.','Close friends only, and the college cannot see it.','It helps your footprint. You want it seen.']},
 {t:'Holiday photos for your family',best:2,why:['Public means anyone, for ever. These are just for family.','Better, but friends can reshare to people your family does not know.','Yes: a small, chosen audience.','Fine to share with the right audience.']},
 {t:'A party invite showing your home address',best:3,why:['Your address public? Anyone can find your house.','Friends can screenshot and pass it on. Send it privately instead.','Still a post, and posts get copied. Send the address in a private message to each guest.','Yes: an address never goes in a post. Message guests one by one.']},
 {t:'A video of your band\u2019s first gig',best:0,why:['Yes: it shows a skill and effort, a footprint that helps you.','Fine, but this is something you could be proud for anyone to see.','Fine, but this is something you could be proud for anyone to see.','Nothing wrong with it. It is a good trace to leave.']}];
const VIEWERS=[['Gran',[1,1,1,0]],['Classmates',[1,1,0,0]],['A stranger',[1,0,0,0]],['A future employer',[1,0,0,0]]];
/* scene 4: the five-year test. 0 post it, 1 change or ask first, 2 don't post. [post, best, reason] */
const FUTURE=[['A rude comment about a named teacher',2,'Bad-mouthing people you work with was a reason 25% of rejecting employers gave in 2018.'],
 ['A photo of you drinking at a party',2,'Posts about drinking or drugs were a top reason employers rejected people (36%).'],
 ['A joke that mocks people of one religion',2,'Discriminatory comments hurt people, and 31% of employers who rejected someone gave this reason.'],
 ['A photo of your friend asleep on the bus',1,'Ask your friend first. It is their face and their footprint.'],
 ['A video of your science fair project',0,'Shows creativity and effort: 34% of employers who hired from social media liked seeing creativity.'],
 ['A thank-you post for your football coach',0,'Kind, positive and true. A trace you will be glad of.']];
const EVID='Survey of 1,012 US hiring managers (2018): 70% looked at candidates\u2019 social media. Of those, 57% found a reason not to hire, and 43% a reason to hire.';
const ACTS=['Post it','Change it or ask first','Don\u2019t post'];
/* scene 5: pressure. [message, options [text, good?, reply]] */
const PRESS=[{m:'\u201cPost the pic of Sam asleep on the bus, it\u2019s so funny!\u201d',opts:[['\u201cNot without asking Sam. Let\u2019s ask him.\u201d',1,'Yes: their face, their choice. Asking first protects Sam\u2019s footprint.'],['Post it, then delete it later',0,'Deleting later does not undo the copies made in the meantime.'],['Post it on a story: it disappears in 24 hours',0,'Stories can be screenshotted or recorded before they vanish.']]},
 {m:'\u201cSend me a pic. Everyone does. I\u2019ll delete it, promise.\u201d',opts:[['Send it: they promised to delete it',0,'A promise cannot stop a screenshot or a forward. Once sent, it is out of your hands.'],['Say no, and tell a trusted adult if they keep pushing',1,'Yes. Pushing you to send images is pressure, not friendship. You can block and report too.'],['Send it on a disappearing-message app',0,'Disappearing messages can still be screenshotted or filmed on another phone.']]},
 {m:'A nude photo of a 15-year-old classmate is going round. What helps?',opts:[['Forward it to warn others',0,'Sharing it spreads the harm. Sharing nude images of under-18s is also a crime, even between teens.'],['Do not share it; tell a trusted adult. Childline\u2019s Report Remove can help get it taken down',1,'Yes. Report Remove (Childline and the Internet Watch Foundation) is for under-18s.'],['Ignore it: nothing can be done',0,'Something can be done: report it, tell a trusted adult, and the platform and IWF can remove it.']]}];
const ASKS=[{q:'You never post anything. Do you have a digital footprint?',a:'Yes: searches, location data and tags by others are traces too',o:[['No: no posts, no footprint','active'],['Only if your account is public','settings']]},
 {q:'You delete a post an hour after sharing it. What is true?',a:'Your copy is gone, but screenshots and shares may still exist',o:[['It is gone everywhere for ever','gone'],['It stays only on your phone','gone']]},
 {q:'Your account is private. Can a post still reach strangers?',a:'Yes: any follower can screenshot or reshare it',o:[['No: private means only friends, for ever','settings'],['Only if you tag a stranger','settings']]},
 {q:'In a 2018 survey, how many US employers said they researched job candidates on social media?',a:'About 7 in 10',o:[['Almost none','nobody'],['Every single one','all']]},
 {q:'Can your digital footprint help you?',a:'Yes: posts that show skills, effort and kindness can help',o:[['No: the best footprint is none at all','none'],['Only if you have lots of followers','followers']]},
 {q:'A friend posts a photo of you that you hate. Best first step?',a:'Ask them to take it down, then use the report tool if they will not',o:[['Post an embarrassing one of them back','revenge'],['Nothing can be done','helpless']]},
 {q:'You shared personal data with an app at 13. Now you want it deleted. What does UK law say?',a:'You can ask for it to be erased, and data given as a child gets extra weight',o:[['Too late: data shared as a child stays','helpless'],['Only a parent can ask','helpless']]},
 {q:'Someone pushes you to send a photo and promises to delete it. What do you do?',a:'Say no; block, report or tell a trusted adult if they keep pushing',o:[['Send it: a promise is a promise','promise'],['Send it on a disappearing app','promise']]}];
const SLIP={active:'Passive traces count too: searches, location history, cookies and other people\u2019s tags are all part of your footprint.',
 settings:'Settings choose who sees a post first, not what they do with it. A screenshot or reshare can carry it anywhere.',
 gone:'Deleting removes your copy. Screenshots, shares and saved copies made before that stay where they are.',
 nobody:'Many do. In a 2018 survey of over 1,000 US hiring managers, about 7 in 10 researched candidates on social media.',
 all:'Not all: about 7 in 10 in that 2018 survey. Enough that it is wise to expect it.',
 none:'A footprint can help: employers who hired after looking online liked seeing skills, creativity and a professional image.',
 followers:'Follower counts are not the point. What helps is content that shows skills, effort and good character.',
 revenge:'Revenge spreads the harm and adds to your own footprint. Ask, then report.',
 helpless:'There are tools: ask the poster, report it to the platform, and under UK GDPR ask a company to erase data, with extra weight for data given as a child.',
 promise:'A promise or a timer cannot stop a screenshot. Say no, and get help if the pressure goes on.'};
const INTRO=['Your digital footprint is every trace you leave online. Some you share on purpose; some are collected or posted about you. Drag each trace into a box, or tap it and then a box.',
 'You send a photo to 30 friends. Drag the red marker along the timeline to choose when you delete it, or use the buttons. Watch how many copies are out of your hands.',
 'Privacy settings choose your first audience. Pick a setting for each post and see who can see it.',
 'Picture a college or employer reading your posts in five years. For each post choose: post it, change it or ask first, or don\u2019t post.',
 'Friends can push you to post or send. Pick the reply that protects you and others.'];
const ALT=['Eight trace cards and two boxes: You chose to share it, and Collected or posted about you.','A 30-minute timeline with a red delete marker and three moments when copies were made.',
 'Four posts, each with four audience choices, and a row of people who can or cannot see them.','Six possible posts, each to be marked post it, change it or ask first, or don\u2019t post.',
 'Three pressure messages, each with three possible replies.'];
const DONE=['Active traces you choose; passive traces are collected or posted about you. Both make your footprint.','Delete before anyone copies it and it is gone. After a screenshot, deleting only removes your copy.',
 'Settings pick who sees a post first. They cannot stop a friend from passing it on.','Ask: would I be fine with a college or employer reading this in five years? Some posts help you.',
 'Say no, ask first, and report. No promise or timer makes a shared image safe.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function lines(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
return{INK,PALE,GOOD,WARN,EDGE,SEL,FACE,TRACES,SIDES,SPREAD,END,LEVELS,POSTS,VIEWERS,FUTURE,EVID,ACTS,PRESS,ASKS,SLIP,INTRO,ALT,DONE,rr,lines}})();
