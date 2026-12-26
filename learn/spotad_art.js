/* Data for flagspotad (Is it an advert? Spotting ads online; Personal & Social, Responsible Decision-Making, ages 8-9).
   Facts: CAP Code (UK Code of Non-broadcast Advertising, Direct and Promotional Marketing) rule 2.1, marketing must be
   obviously identifiable as such; ASA and CMA 'Influencers' guide to making clear that ads are ads' (2020): label
   paid content upfront with '#ad' or 'Ad', and say so when a brand gave you something for free; Ofcom, Children and
   Parents: Media Use and Attitudes Report 2024: shown a Google search for children's trainers, only 29% of 8-11s who
   use search engines picked 'they are adverts' as the only reason the top results came first; PSHE Association
   Programme of Study (2020) KS2 L13; DfE 'Teaching online safety in schools' (2019, updated 2023). Brands, people and
   products in the tasks are made up. Pictures are emoji with words always written next to them. */
const ADKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f1f5f9','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 phone:['#1e293b','#cbd5e1'],tag:['#92400e','#fcd34d'],tagbg:['#fef3c7','#422006'],ad:['#9d174d','#f9a8d4'],adbg:['#fce7f3','#500724'],
 no:['#1e40af','#93c5fd'],nobg:['#dbeafe','#172554'],mark:['#7c3aed','#c4b5fd'],ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 0, sort: [picture, what you see, 'ad' or 'not', why] */
const WHAT=[['\u{1F4FA}','A cartoon episode','not','A cartoon is made to entertain you. Nobody is selling you something in it.'],
 ['\u{1F9F8}','"Get Robo-Pup now! Only \u00A319.99"','ad','A toy company paid for this to make you want Robo-Pup.'],
 ['\u{1F327}','Weather news for today','not','News tells you what is happening. It is not selling anything.'],
 ['\u{1F963}','"Crunchy Os! Buy a box today!"','ad','A cereal company paid for this to sell Crunchy Os.'],
 ['\u{1F4F9}','A video your cousin made for fun','not','Your cousin made it for fun and nobody paid them.'],
 ['\u{1F45F}','"Sponsored: Zoom trainers"','ad','Sponsored means a company paid for it. It is an advert.']];
/* scene 1, a feed: [picture, post, label or ''] */
const FEED=[['\u{1F436}','Sam: my puppy learned to sit!',''],['\u{1F3AE}','Galaxy Quest: play free today','Sponsored'],
 ['\u{1F355}','Pizza Palace: 2 for 1 tonight','Ad'],['\u{1F3F0}','Mia: our sandcastle at the beach',''],['\u{1F6F9}','Jaz: my new board from SkateCo','#ad']];
/* scene 2, a search for football boots: [result, label or ''] */
const SEARCH=[['Kickers Store: boots from \u00A320','Sponsored'],['BootBarn: big sale on boots','Sponsored'],
 ['How to choose football boots: a guide',''],['Football boots: reviews by players','']];
/* scene 3, a video star's posts: [picture, what she says, 'paid' or 'own', why] */
const STAR=[['\u{1F6F4}','"Thanks ZoomCo for sending me this scooter! #gifted"','paid','ZoomCo gave her the scooter, so she must say so. It is an advert.'],
 ['\u{1F45F}','"I saved up and bought these trainers myself."','own','She paid with her own money and nobody gave her anything, so it is not an advert.'],
 ['\u{1F36B}','"Paid partnership with SnackBar"','paid','SnackBar paid her. The label tells you it is an advert.'],
 ['\u{1F3A7}','"Free from BeatCo, and I love them! #ad"','paid','BeatCo gave her the headphones. Even if she likes them, it is still an advert.']];
/* scene 4, a game screen: [picture, what it says, 'ad' or 'not', why] */
const GAME=[['\u{1FA99}','Watch a video for 50 coins','ad','The video is an advert. The coins are your reward for watching it.'],
 ['\u2B50','Level 3 complete!','not','This is the game telling you how you did. It is not selling anything.'],
 ['\u{1F409}','Banner: Play DragonRun now!','ad','This banner is an advert for a different game.'],
 ['\u{1F48C}','Ola sent you a heart','not','This is a message from a friend in the game.']];
const HEAD=['Is it an advert? Drag the card to a box, or tap a box.','Tap every post that is an advert. Look for a small label.',
 'You searched for football boots. Tap the results a company paid to put there.','Did a company pay Jaz or give her something? Drag each post to a box.',
 'Tap each thing on the game screen that is an advert.'];
const TELL=['Six things you might see on a screen, one at a time, and two boxes: Advert and Not an advert.','A feed of five posts. Some have a small label.',
 'Four search results for football boots.','Four posts by a video star called Jaz, one at a time, and two boxes: Paid or gifted, and Bought it herself.',
 'A game screen with four things on it.'];
const WON=['An advert is paid for by a company, to make you want to buy or use something.','Adverts online carry a small label: Ad, Sponsored or #ad. Look for it before you tap.',
 'The top results are often adverts that a company paid for. They are not always the best answers.','If a company pays a video star or gives them something free, they must say so. Then it is an advert.',
 'Games have adverts too: a video you watch for coins is an advert, and so is a banner for another game.'];
const QS=[{q:'What is an advert?',a:'Something a company pays for, to make you want to buy or use something',o:[['Anything bright and exciting on a screen','bright'],['A video your friend made for fun','friend']]},
 {q:'A post says "Sponsored" in small letters. What does that mean?',a:'A company paid to put it there, so it is an advert',o:[['It is the most popular post','popular'],['It won a prize','prize']]},
 {q:'You search for trainers. Why might the top two results be first?',a:'A company paid to put them at the top',o:[['They are always the best answers','best'],['Most people clicked on them','popular']]},
 {q:'A video star got free trainers from a company and shows them. What must she do?',a:'Say so, with a label such as #ad or #gifted',o:[['Nothing, because she did not get any money','gift'],['Hide the name of the company','hide']]},
 {q:'A game says "Watch a video for 50 coins". What is the video?',a:'An advert: the coins pay you for watching it',o:[['A free present from the game','reward'],['The next level of the game','level']]},
 {q:'You spot an advert for a toy. Which question helps you most?',a:'Who paid for this, and do I really need it?',o:[['How fast can I get it?','rush'],['It is at the top, so it must be the best?','best']]},
 {q:'A post has no label, but it says "Buy now, only today!" What should you think?',a:'It may still be an advert: check who made it and why',o:[['No label means it cannot be an advert','nolabel'],['Only today means I must hurry','rush']]}];
return{HUE,FONT,WHAT,FEED,SEARCH,STAR,GAME,HEAD,TELL,WON,QS}})();
