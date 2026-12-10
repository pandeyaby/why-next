/* Data for flagcommhelp (People who help us: who does which job?; Personal & Social, Empathy & Social Awareness,
   ages 3-4): colours, six helpers with what each does, a tool clue and a workplace, the problems to send to the right
   helper, the people for 'anyone can do this job', scene text and challenge questions. Jobs follow DfE Development
   Matters (2021, updated 2023), Understanding the World, 3 and 4-year-olds ('show interest in different occupations';
   meet people from a range of jobs and challenge gender and other stereotypes); the stereotype rounds follow
   Education and Employers, Redraw the Balance (2016): 61 of 66 drawings of a firefighter, surgeon and pilot were men. */
const CHKIT=(()=>{
const PAL={ink:['#1e293b','#f1f5f9'],soft:['#475569','#cbd5e1'],sky:['#f0f9ff','#0b1220'],tile:['#ffffff','#1e293b'],edge:['#94a3b8','#64748b'],
 good:['#15803d','#86efac'],goodbg:['#dcfce7','#14532d'],bad:['#b91c1c','#fca5a5'],badbg:['#fee2e2','#450a0a'],aim:['#1d4ed8','#93c5fd']};
const FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
const SKIN=['#f1c27d','#8d5524','#e0ac69','#c68642','#ffdbac','#5c3a21'];
/* [key, name, what they do, body colour, hat: 0 none 1 helmet 2 cap, tool emoji, tool words, place, place emoji] */
const HELP=[['doctor','doctor','helps you when you are ill or hurt','#f8fafc',0,'\u{1FA7A}','a stethoscope, to listen to your heart','hospital','\u{1F3E5}'],
 ['fire','firefighter','puts out fires and saves people','#b91c1c',1,'\u{1F692}','a fire engine and a hose','fire station','\u{1F692}'],
 ['police','police officer','helps keep everyone safe','#1e3a8a',2,'\u{1F693}','a police car','police station','\u{1F46E}'],
 ['vet','vet','looks after poorly animals','#15803d',0,'\u{1F43E}','pets to look after','vet\'s','\u{1F415}'],
 ['lib','librarian','helps you find a book to borrow','#7c3aed',0,'\u{1F4DA}','lots of books','library','\u{1F4D6}'],
 ['post','postal worker','brings letters and parcels','#c2410c',2,'\u{2709}\u{FE0F}','a bag of letters','post office','\u{1F4EE}']];
/* problems for the match scene: [words, emoji, helper key] */
const JOBS=[['My cat is poorly','\u{1F408}','vet'],['There is a fire!','\u{1F525}','fire'],['I feel ill','\u{1F912}','doctor'],
 ['I want a book about trains','\u{1F682}','lib'],['A letter for Gran','\u{1F48C}','post'],['I am lost in the park','\u{1F333}','police']];
/* tool clue rounds and place rounds use helper keys */
const CLUES=['doctor','lib','post','fire'];
const PLACES=['fire','doctor','lib','vet'];
/* anyone can do it: people [name, skin index, long hair], and two jobs */
const FOLK=[['Lucy',1,1],['Sam',4,0],['Amy',2,1],['Raj',3,0]];
const ROLES=[['firefighter','\u{1F692}'],['nurse','\u{1FA79}']];
const HEAD=['Meet the helpers. Tap each one.','Who uses this? Tap the helper.','Who can help? Tap the right helper.','Where does this helper work? Tap the place.','Who could do this job? Tap everyone who could, then tap Check.'];
const TELL=['Six helpers in a grid: a doctor, a firefighter, a police officer, a vet, a librarian and a postal worker.','A big picture of a tool, and six helpers to choose from.','A problem card at the top, and six helpers to choose from.','A helper at the top, and four places: a fire station, a hospital, a library and a vet\'s.','A job card and four people: Lucy, Sam, Amy and Raj, with a Check button.'];
const WON=['You met six helpers. Each one has a job that helps us.','Tools are clues. A stethoscope, books, letters and a fire engine each tell you who the helper is.','You sent every problem to the right helper. A poorly pet goes to the vet.','Each helper has a place to work: fire station, hospital, library and vet\'s.','Everyone! Anyone can learn to be a firefighter or a nurse.'];
const QS=[{q:'Your rabbit is poorly. Who can help?',a:'A vet',o:[['A doctor','doc'],['A librarian','lib']]},
 {q:'Can a man be a nurse?',a:'Yes, anyone can',o:[['No, only women','gender'],['Only if he is tall','tall']]},
 {q:'Who brings letters and parcels?',a:'A postal worker',o:[['A firefighter','fire'],['A vet','vetpost']]},
 {q:'Who puts out fires?',a:'A firefighter',o:[['A police officer','police'],['A doctor','docfire']]},
 {q:'Where does a librarian work?',a:'In a library',o:[['In a fire station','station'],['At the vet\'s','vetplace']]},
 {q:'Can a woman be a firefighter?',a:'Yes, anyone can',o:[['No, only men','gender'],['Only in stories','story']]},
 {q:'A helper finds you the book you wanted. What do you say?',a:'Thank you',o:[['Nothing','nothing'],['Give me another one','more']]}];
function slipFor(tag){let m='Think about what each helper does.';
 if(tag==='doc')m='A doctor helps people. Poorly animals go to the vet.';
 if(tag==='lib')m='A librarian helps with books. A vet looks after poorly animals.';
 if(tag==='gender'||tag==='tall'||tag==='story')m='Anyone can learn to do this job: women and men, tall and short.';
 if(tag==='fire')m='A firefighter puts out fires. A postal worker brings letters.';
 if(tag==='vetpost')m='A vet looks after animals. A postal worker brings letters and parcels.';
 if(tag==='police')m='A police officer helps keep us safe. A firefighter puts out fires.';
 if(tag==='docfire')m='A doctor helps when you are ill. A firefighter puts out fires.';
 if(tag==='station')m='Firefighters work at the fire station. A librarian works in a library.';
 if(tag==='vetplace')m='The vet works at the vet\'s. A librarian works in a library, with the books.';
 if(tag==='nothing'||tag==='more')m='Someone helped you, so say thank you.';
 return m}
return{PAL,FACE,SKIN,HELP,JOBS,CLUES,PLACES,FOLK,ROLES,HEAD,TELL,WON,QS,slipFor}})();
