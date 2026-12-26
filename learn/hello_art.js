/* Data for flaghello (Saying hello and goodbye: wave, smile and say their name; Personal & Social, ages 2-3).
   Sources: DfE (2023) Development Matters, Communication and Language, birth to three: use gestures like waving
   and pointing to communicate; understand frequently used words such as 'all gone', 'no' and 'bye-bye'. PSED,
   birth to three: develop friendships with other children; 3 and 4-year-olds: show more confidence in new social
   situations. CDC Learn the Signs. Act Early. (2022 checklists, booklet updated 2023): most babies wave bye-bye by
   12 months; by 3 years most children notice other children and join them to play. NSPCC Talk PANTS: your body
   belongs to you, no means no; so a hug is only for when both people want one, and a wave or high five is always
   a kind hello. People are drawn shapes, not photos; skin, hair and clothes colours are fixed in both themes. */
const HIKIT=(()=>{
const HUE={ink:['#0f172a','#e2e8f0'],dim:['#334155','#cbd5e1'],back:['#f8fafc','#0b1120'],card:['#ffffff','#1e293b'],edge:['#64748b','#94a3b8'],
 floor:['#e7e5e4','#292524'],wall:['#fef3c7','#1c1917'],door:['#92400e','#b45309'],bub:['#ffffff','#f8fafc'],bubink:['#0f172a','#0f172a'],
 ok:['#15803d','#86efac'],okbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],sel:['#7c3aed','#c4b5fd'],arrow:['#1d4ed8','#93c5fd']};
const FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* people: name, skin, hair, top, child?, hair style */
const PEOPLE={nana:['Nana','#f1c7a5','#cbd5e1','#7c3aed',0,'bun'],dad:['Dad','#8d5524','#1f2937','#2563eb',0,'short'],
 sam:['Sam','#c68642','#3f2a14','#dc2626',1,'short'],mia:['Mia','#f5d0b5','#b45309','#16a34a',1,'bunches'],
 leo:['Leo','#6b4226','#111827','#ea580c',1,'curly'],pip:['Pip','#e0ac69','#7c2d12','#ca8a04',1,'short'],
 gpa:['Grandpa','#d8a47f','#e5e7eb','#0f766e',0,'short'],mo:['Mo','#f1c7a5','#57534e','#0d9488',0,'long'],shop:['Shop lady','#a16207','#1f2937','#db2777',0,'long']};
/* scene 0: [who, 'in' or 'out', what happens] */
const VISITS=[['nana','in','Nana comes in.'],['dad','out','Dad goes to work.'],['sam','in','Sam comes to play.'],['nana','out','Nana goes home.']];
/* scene 1: [key, card, what Pip does, a hello?] */
const WAYS=[['wave','Wave','Pip waves. Mia waves back! A wave is a hello.',1],['smile','Smile','Pip smiles. Mia smiles back! A smile is a hello too.',1],
 ['hi','Say "Hi!"','Pip says "Hi, Mia!" Mia says "Hi, Pip!"',1],['hide','Hide','Pip hides. Mia does not know Pip saw her. Try a wave or a smile: they are easy hellos.',0]];
/* scene 2: friends who say hi while you build */
const BACK=['sam','mia','leo'];
/* scene 3: [who, what is happening, cards that are kind here, pose] */
const GREET=[['leo','Leo says: "No hugs, please."',['wave','five'],'stop'],['nana','Nana opens her arms. You want a hug too.',['hug','wave','five'],'arms'],
 ['shop','At the shop, a lady smiles at you. Your grown-up is with you.',['wave'],'still'],['sam','Sam holds up his hand.',['five','wave'],'five']];
const KINDS=[['hug','Hug'],['wave','Wave'],['five','High five']];
/* scene 4: a nursery day; [who, what happens, 'hello' or 'bye'] */
const DAY=[['mo','Morning. You come to nursery. Mo is there.','hello'],['sam','Sam comes in to play.','hello'],
 ['dad','Home time! Dad comes to get you.','hello'],['mo','Now you go home with Dad. Mo stays.','bye']];
const HEAD=['Someone comes, or someone goes. Tap Hello or Bye-bye, or drag it to them.','Pip feels shy. Tap a way for Pip to say hello to Mia.',
 'You are building. A friend says "Hi!" Tap what you do.','Pick a kind hello. Drag a card to the person, or tap it.','A day at nursery. Hello or bye-bye? Drag it to the person, or tap it.'];
const TELL=['A door. Nana comes in through the door. Two big buttons: Hello and Bye-bye.','Pip and Mia. Four cards: wave, smile, say hi, hide.',
 'You are building a tower. Sam comes and says Hi.','Leo says no hugs, please. Three cards: hug, wave, high five.','Morning at nursery. Mo the teacher is there.'];
const WON=['When someone comes, say hello. When someone goes, say bye-bye.','A wave and a smile are hellos too. You can say hello on a shy day.',
 'When a friend says hi, look up and say hi back. Use their name: "Hi, Sam!"','A wave is always a kind hello. A hug is only when you both want one.',
 'When you go, you say bye-bye too. At home time: hello, Dad! Bye-bye, Mo!'];
/* challenge: answer a, wrong options [text, slip tag] */
const QS=[{q:'Grandpa comes in the door. What do you say?',a:'Hello, Grandpa!',o:[['Bye-bye, Grandpa!','mixin'],['Nothing','nothing']],show:'in'},
 {q:'Your friend goes home. What do you say?',a:'Bye-bye!',o:[['Hello!','mixout'],['Nothing','nothing']],show:'out'},
 {q:'You feel shy. How can you say hello?',a:'Wave or smile',o:[['Hide and say nothing','hide'],['You cannot say hello','cannot']],show:'wave'},
 {q:'Mia says "Hi!" while you play. What do you do?',a:'Look up and say "Hi, Mia!"',o:[['Keep playing','ignore'],['Say "Bye-bye!"','mixout']],show:'hi'},
 {q:'Leo says "No hugs." How can you say hello?',a:'Wave or high five',o:[['Hug him anyway','hugno'],['Say nothing to him','nothing']],show:'stop'},
 {q:'A lady at the shop smiles at you. Your grown-up is with you. What can you do?',a:'Smile or wave',o:[['Give her a big hug','hugshop'],['Go off with her','goaway']],show:'shop'},
 {q:'Which hello uses a name?',a:'"Hi, Sam!"',o:[['"Hi!"','noname'],['"Bye, Sam!"','mixout']],show:'hi'},
 {q:'It is home time at nursery. What do you say to your teacher?',a:'Bye-bye!',o:[['Hello!','mixout'],['Nothing','nothing']],show:'out'}];
return {HUE,FONT,PEOPLE,VISITS,WAYS,BACK,GREET,KINDS,DAY,HEAD,TELL,WON,QS}})();
