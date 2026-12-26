/* Data for flagchat (Keeping a chat going: my turn, your turn; English, Speaking & Listening, ages 3-4): colours, the
   two friends, the chat-ball script, the same-thing cards, the keep-going rounds, the ask-one-back rounds, the
   start-a-chat cards, scene text and challenge questions. Ideas follow DfE Development Matters (2021), 3 and 4 year
   olds, Communication and Language ('start a conversation with an adult or a friend and continue it for many turns')
   and the EYFS (2021) Early Learning Goal for Listening, Attention and Understanding ('hold conversation when engaged
   in back-and-forth exchanges'). Turns are counted the way researchers count conversational turns: each time the
   talker changes (Romeo et al. 2018, Psychological Science 29(5)). Words are kept very short for ages 3-4. */
const CHATKIT=(()=>{
const COL={ink:['#1f2937','#f3f4f6'],mute:['#4b5563','#d1d5db'],paper:['#fffbeb','#111827'],tile:['#ffffff','#1f2937'],rim:['#9ca3af','#6b7280'],
 good:['#166534','#86efac'],goodbg:['#dcfce7','#14532d'],stop:['#9f1239','#fda4af'],stopbg:['#ffe4e6','#4c0519'],
 pip:['#92400e','#fcd34d'],pipbg:['#fef3c7','#422006'],bea:['#6d28d9','#c4b5fd'],beabg:['#ede9fe','#2e1065']};
const TYPE='px ui-rounded,system-ui,-apple-system,Segoe UI,sans-serif';
/* the two friends: [name, face] */
const FRIENDS=[['Pip','\u{1F43B}'],['Bea','\u{1F430}']];
/* scene 1: the chat-ball script, [who talks (0 Pip, 1 Bea), words, 1 if they are not finished yet] */
const LINES=[[1,'I went to the park\u2026',1],[1,'\u2026and I saw a duck!',0],[0,'A duck! Was it big?',0],[1,'Yes, very big!',0],[0,'Did it quack?',0],[1,'It said QUACK!',0]];
/* scene 2: Bea says 'I have a puppy!'. [Pip's turn, 0 same thing or 1 something else, why] */
const PUPPY=[['What is your puppy called?',0,'It is about the puppy. Bea can tell Pip more.'],['I like trains.',1,'Trains are something else. Bea wanted to talk about her puppy.'],
 ['My nan has a puppy too!',0,'Puppies again. That is the same thing.'],['Look, a bus!',1,'A bus is something else. The puppy chat stops.'],
 ['Can I stroke it?',0,'Stroking the puppy: the same thing.'],['I want my lunch.',1,'Lunch is something else. Wait and talk about the puppy.']];
const BINS=['Same thing','Something else'];
/* scene 3: Bea asks; [Bea's question, Bea's next words, [Pip's reply, 'go' or why it stops]] */
const ROUNDS=[['Do you like cake?','Me too! I like jam cake.',[['Yes.','one'],['Yes! Chocolate cake is my best.','go'],['I like cars.','off']]],
 ['What did you play today?','Fun! I played with blocks.',[['I played on the slide. It was fast!','go'],['Nothing.','one'],['My shoes are red.','off']]],
 ['Is that your new hat?','It is so spotty!',[['A cat!','off'],['Yes.','one'],['Yes! Gran gave it to me.','go']]]];
/* scene 4: Bea tells; [Bea's news, Bea's answer when asked, [Pip's reply, 'ask' or why it stops]] */
const NEWS=[['I made a sandcastle.','It was as big as me!',[['Wow.','short'],['Wow! How big was it?','ask'],['OK.','short']]],
 ['I have a new book.','It is about a dragon!',[['What is it about?','ask'],['Good.','short'],['Bye.','bye']]]];
/* scene 5: starting a chat with Bea, who is building far away; [card, its place (0, 1, 2) or -1 for not yet] */
const START=[['Go close to Bea',0],['Say: Hi, Bea!',1],['Ask: What are you making?',2],['Shout from far away: LOOK AT ME!',-1]];
const SLOTS=['1','2','3'];
const HEAD=['Pass the chat ball to the one who talks next. Drag it, or tap a friend.','Bea says: I have a puppy! Drag each card to a box, or tap a box.',
 'Bea asks a question. Tap the reply that keeps the chat going.','Bea tells you some news. Tap the reply that gives Bea a turn.',
 'Pip wants to play with Bea. Put the cards in order: 1, 2, 3.'];
const TELL=['Pip the bear and Bea the rabbit, a chat ball and a speech bubble.','A reply card for Pip and two boxes: Same thing and Something else.',
 'Bea asks a question. Three reply tiles for Pip and a chain that counts the turns.','Bea tells some news. Three reply tiles for Pip and a chain that counts the turns.',
 'Bea builds far away. Four cards and three places: 1, 2 and 3.'];
const WON=['Turns go back and forth: Bea, Pip, Bea, Pip. Wait until your friend stops.','Same thing keeps the chat going. Something else stops it.',
 'Seven turns! Say yes, and then say a bit more.','A question gives Bea a turn. Wow on its own stops the chat.',
 'Go close, say hi and her name, then ask. Bea says: A rocket! Want to help?'];
const QS=[{q:'Bea is still talking. What does Pip do?',a:'Wait until Bea stops',o:[['Talk now, so he does not forget','over'],['Talk louder than Bea','over']]},
 {q:'Bea says: I have a puppy! What is a good turn?',a:'What is your puppy called?',o:[['I like trains.','off'],['Look, a bus!','off']]},
 {q:'Bea asks: Do you like cake? Which reply keeps the chat going?',a:'Yes! I like jam cake.',o:[['Yes.','one'],['No.','one']]},
 {q:'Bea says: I made a sandcastle. Which reply gives Bea a turn?',a:'How big was it?',o:[['Wow.','short'],['OK.','short']]},
 {q:'Pip has just talked. Whose turn is it now?',a:'Bea\u2019s turn',o:[['Pip\u2019s turn again','twice'],['Nobody\u2019s turn','twice']]},
 {q:'Pip wants to talk to Bea. She is far away. What does he do first?',a:'Go close to Bea',o:[['Shout: LOOK AT ME!','shout'],['Ask: What are you making?','order']]}];
function slipFor(tag){let m='A good chat goes back and forth: wait, talk about the same thing, and ask one back.';
 if(tag==='over')m='If two friends talk at once, nobody hears. Wait until your friend stops.';
 if(tag==='off')m='That is something else. Talk about the same thing your friend said.';
 if(tag==='one')m='Just yes or no stops the chat. Say a bit more.';
 if(tag==='short')m='Wow or OK on its own stops the chat. Ask a question to give your friend a turn.';
 if(tag==='twice')m='Turns go back and forth. Pip talked, so now it is Bea\u2019s turn.';
 if(tag==='shout')m='Shouting from far away makes your friend jump. Go close first.';
 if(tag==='order')m='Go close and say hi first, so Bea knows you are talking to her.';
 return m}
return{COL,TYPE,FRIENDS,LINES,PUPPY,BINS,ROUNDS,NEWS,START,SLOTS,HEAD,TELL,WON,QS,slipFor}})();
