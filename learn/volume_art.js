/* Data and drawing helpers for flagvolume (Using the right voice; English, Speaking & Listening, ages 4-5). Sources: Voice 21
   and Oracy Cambridge, The Oracy Framework (physical strand: voice projection, pace, clarity of pronunciation); DfE
   Development Matters (2021) and the EYFS Early Learning Goal Speaking; NC England (2013) KS1 spoken language ('speak
   audibly and fluently'). The four voices and how far they reach are a teaching model, not a measurement. */
const DVOL=(()=>{
const VOX=[{k:'whisper',t:'Whisper',r:1},{k:'talk',t:'Talking voice',r:2},{k:'big',t:'Big, clear voice',r:3},{k:'out',t:'Outdoor voice',r:4}];
const SPOTS=['Next to you','At your table','Across the room','Far away'];
const CARDS=[{n:'In the library',v:'whisper',why:'People are reading, so whisper.'},{n:'The baby is asleep',v:'whisper',why:'A whisper will not wake the baby.'},
 {n:'Friend at your table',v:'talk',why:'Your friend is close, so a talking voice is just right.'},{n:'Show and tell',v:'big',why:'Everyone in the group needs to hear, so use a big, clear voice.'},
 {n:'Friend far away in the park',v:'out',why:'Outside and far away, an outdoor voice is OK.'}];
const QS=[{q:'Your friend is right next to you in the library. Which voice?',a:'Whisper',o:[['Talking voice','libtalk'],['Outdoor voice','shoutin']]},
 {q:'Your friend is across the classroom. What is best?',a:'Walk closer, then talk',o:[['Shout across the room','shoutin'],['Whisper from here','tooquiet']]},
 {q:'At show and tell, the back row cannot hear. What helps?',a:'A big, clear voice, looking at the group',o:[['Talk faster','fast'],['Look down at your toy','face']]},
 {q:'When is an outdoor voice OK?',a:'Outside, to call a friend far away',o:[['In the classroom','shoutin'],['When the baby is asleep','baby']]},
 {q:'Is the loudest voice always the best?',a:'No. Pick the voice that fits',o:[['Yes, loud is clear','loud'],['Yes, so everyone hears','loud']]},
 {q:'Your friend is at your table. Which voice?',a:'Talking voice',o:[['Big, clear voice','toobig'],['Outdoor voice','shoutin']]}];
const TXT=['Tap each voice. Watch how far it goes and who can hear it.',
 'You are in the library. Your friend is next to you. Other people are reading.',
 'Your friend is across the room. Drag yourself closer, or use the buttons. Then pick a voice.',
 'It is show and tell. Everyone in the group needs to hear you, even the back row.',
 'Which voice fits each place? Drag each card to a voice, or tap a card and then a voice.'];
const DESC=['A child on the left and four friends standing further and further away. Pick a voice to see which friends can hear it.',
 'A library. You stand on the left, your friend is next to you, and two people read at the next tables. Pick a voice.',
 'A classroom. You are on the left and your friend is across the room. Drag yourself closer or use Walk closer, then pick a voice.',
 'Show and tell. You hold a toy and look down at it. Three rows of children sit in front of you. Pick a voice and tap yourself to look up.',
 'Four voice boxes: whisper, talking voice, big clear voice and outdoor voice. Five place cards to sort.'];
const DONE=['Each voice goes further. A whisper reaches one friend. An outdoor voice reaches far away.',
 'A whisper! Your friend hears you, and the readers are not bothered.',
 'You walked closer, so a talking voice was enough. No shouting inside.',
 'Big and clear, looking at the group: now the back row can hear.',
 'All sorted. Pick the voice that fits who is listening and where you are.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif',WAVE=['#0e7490','#1d4ed8','#7c3aed','#c2410c'];
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
return{VOX,SPOTS,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,WAVE,rr,wrap}})();
