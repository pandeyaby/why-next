/* Data and pictures for flagbatbark (Words with two meanings: bat, bark and duck; English, ages 4-5). Multiple-meaning
   words (homonyms: same spelling, same sound, two meanings) and sentence context clues: Common Core L.K.4a 'Identify new
   meanings for familiar words and apply them accurately (e.g., knowing duck is a bird and learning the verb to duck)'
   and L.1.4a 'Use sentence-level context as a clue to the meaning of a word or phrase'. Mazzocco (1997), Journal of
   Child Language 24(2): children often keep the meaning they know best even when the sentence points to the other one;
   Doherty (2000), Journal of Child Language 27(2): knowing that one word can have two meanings grows in the early years. */
const BBKIT=(()=>{
const DARKINK='#0f172a',LITEINK='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#94a3b8',HOLD='#1d4ed8',FF='px system-ui,-apple-system,Segoe UI,sans-serif';
/* each picture: key, the word it shows, and a short name for its meaning */
const PIX={batfly:{w:'bat',m:'a bat that flies'},batwood:{w:'bat',m:'a bat to hit a ball'},barkdog:{w:'bark',m:'a dog\u2019s bark'},barktree:{w:'bark',m:'bark on a tree'},
 duckbird:{w:'duck',m:'a duck that swims'},duckdown:{w:'duck',m:'duck down fast'},ringhand:{w:'ring',m:'a ring you wear'},ringbell:{w:'ring',m:'a bell that rings'}};
/* scene 1: six tiles, three pairs */
const PAIRS=['batfly','duckdown','barktree','batwood','barkdog','duckbird'];
/* scene 2: which bat? 0 = flies, 1 = hits a ball */
const BATS=['batfly','batwood'];
const LINES=[{t:'The bat flies at night.',to:0,clue:'flies at night'},{t:'Hit the ball with the bat.',to:1,clue:'hit the ball'},{t:'The bat sleeps in a cave.',to:0,clue:'sleeps in a cave'},{t:'Jo swings the bat.',to:1,clue:'swings'}];
/* scene 3: tap a clue word; good = a word that tells you which meaning */
const CLUES=[{w:['The','dog','has','a','loud','bark.'],good:[1,4],pic:'barkdog'},{w:['The','tree','bark','is','rough.'],good:[1,4],pic:'barktree'},{w:['Duck!','The','ball','is','coming!'],good:[2,4],pic:'duckdown'}];
/* scene 4: does the picture fit? ok = it makes sense */
const FITS=[{t:'The duck swims on the pond.',pic:'duckdown',fix:'duckbird',ok:0},{t:'The dog\u2019s bark woke me up.',pic:'barkdog',ok:1},{t:'Mum has a ring on her finger.',pic:'ringbell',fix:'ringhand',ok:0},{t:'The bat sleeps in a cave.',pic:'batfly',ok:1}];
/* scene 5: finish the sentence so it means the picture */
const MAKES=[{pic:'batfly',start:'The bat',opts:[['flies to its cave.',1],['hits the ball.',0]]},{pic:'batwood',start:'The bat',opts:[['eats bugs.',0],['is made of wood.',1]]},{pic:'barktree',start:'The bark',opts:[['is loud.',0],['on the tree is rough.',1]]}];
const ASKS=[{q:'\u201cHit the ball with the bat.\u201d Which bat is it?',a:'The bat you hit a ball with',o:[['The bat that flies','stuck'],['Both at once','one']]},
 {q:'\u201cThe bat flies out of the cave.\u201d Which word is a clue?',a:'flies',o:[['the','small'],['bat','word']]},
 {q:'\u201cDuck! The ball is coming!\u201d What does duck mean here?',a:'Bend down fast',o:[['A bird that swims','stuck'],['A toy duck','stuck']]},
 {q:'\u201cMum has a ring on her finger.\u201d Sam pictures a bell. What should Sam do?',a:'Try the other ring: one you wear',o:[['Keep the bell picture','stuck'],['Say the sentence is wrong','one']]},
 {q:'Can one word name two different things?',a:'Yes, like a bat that flies and a bat for a ball',o:[['No, never','one'],['Only long words','one']]},
 {q:'\u201cThe tree bark is rough.\u201d Which word tells you which bark?',a:'tree',o:[['The','small'],['bark','word']]}];
const INTRO=['Some words name two different things. Tap two pictures that have the same word.',
 'The other words in the sentence tell you which bat. Drag each sentence to its bat, or use the buttons.',
 'Find a clue. Tap a word that tells you which meaning it is.',
 'Does the picture fit the sentence? If it is silly, swap it for the other meaning.',
 'Now you make the clue. Pick the ending that makes the sentence mean the picture.'];
const ALT=['Six pictures: a bat that flies, a child ducking down, bark on a tree, a bat for hitting a ball, a dog barking and a duck on the water. Each word has two pictures.',
 'Two bats: a bat that flies, and a bat for hitting a ball. Four sentences about a bat to sort.',
 'A sentence with each word on its own button. Tap a word that is a clue to the meaning.',
 'Four sentences, each with a picture. Two pictures fit and two are silly.',
 'A picture and the start of a sentence. Two endings to choose from.'];
const DONE=['Three words, two things each: bat, duck and bark.','Words like flies, cave, ball and swings told you which bat.','You found a clue word in every sentence.','Both silly pictures swapped. Each picture now fits its sentence.','Your endings show which meaning: the clue words do the work.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function fit(g,t,w,font){g.font=font;const rows=[];let row='';for(const word of String(t).split(' ')){const s=row?row+' '+word:word;if(row&&g.measureText(s).width>w){rows.push(row);row=word}else row=s}if(row)rows.push(row);return rows}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const egg=(g,x,y,a,b,c,t)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t||0,0,7);g.fill()};
const bar=(g,x,y,w,h,c,r)=>{g.fillStyle=c;path(g,x,y,w,h,r||2);g.fill()};
/* sound lines beside a picture */
function waves(g,x,y,u,c){g.strokeStyle=c;g.lineWidth=u*.45;for(let i=1;i<=3;i++){g.beginPath();g.arc(x,y,i*1.1*u,-.7,.7);g.stroke()}}
/* picture k centred on (x,y), about s across; dk = dark theme */
function pic(g,k,x,y,s,dk){const u=s/10,ink=dk?LITEINK:DARKINK;g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='batfly'){if(dk)disc(g,x+3.4*u,y-3*u,1.3*u,'#fde047');else disc(g,x+3.4*u,y-3*u,1.3*u,'#ca8a04');g.fillStyle=dk?'#a78bfa':'#4c1d95';g.beginPath();g.moveTo(x,y-.6*u);
  g.quadraticCurveTo(x-2*u,y-3*u,x-4.8*u,y-1.6*u);g.quadraticCurveTo(x-3.6*u,y-.2*u,x-3.8*u,y+1.4*u);g.quadraticCurveTo(x-1.8*u,y+.2*u,x,y+1.6*u);
  g.quadraticCurveTo(x+1.8*u,y+.2*u,x+3.8*u,y+1.4*u);g.quadraticCurveTo(x+3.6*u,y-.2*u,x+4.8*u,y-1.6*u);g.quadraticCurveTo(x+2*u,y-3*u,x,y-.6*u);g.fill();
  disc(g,x-.5*u,y-.4*u,.3*u,'#fde047');disc(g,x+.5*u,y-.4*u,.3*u,'#fde047')}
 if(k==='batwood'){g.save();g.translate(x-.8*u,y);g.rotate(-.7);bar(g,-.6*u,-4.4*u,1.2*u,3*u,'#78350f',u*.5);egg(g,0,1*u,1.4*u,3.6*u,'#d97706');g.restore();disc(g,x+3*u,y+2.4*u,1.2*u,'#dc2626')}
 if(k==='barkdog'){const c='#92400e';egg(g,x-1.4*u,y+1.2*u,2.8*u,1.8*u,c);disc(g,x+1.4*u,y-.8*u,1.8*u,c);egg(g,x+.6*u,y-1.2*u,.7*u,1.4*u,'#451a03',.3);disc(g,x+2*u,y-1.2*u,.35*u,LITEINK);disc(g,x+3*u,y-.4*u,.4*u,DARKINK);
  g.strokeStyle=c;g.lineWidth=u*.8;[-3.4,-2,-.6,.6].forEach(d=>{g.beginPath();g.moveTo(x+d*u,y+2.4*u);g.lineTo(x+d*u,y+4*u);g.stroke()});waves(g,x+3.4*u,y-.6*u,u,ink)}
 if(k==='barktree'){bar(g,x-2.4*u,y-4.4*u,4.8*u,8.8*u,'#78350f',u*.6);g.strokeStyle='#451a03';g.lineWidth=u*.45;[[-1.4,-3.4,-1,-.4],[.6,-2.6,1.2,1],[-.6,.6,-1.2,3.6],[1.2,2,.8,4]].forEach(([a,b,c2,d])=>{g.beginPath();g.moveTo(x+a*u,y+b*u);g.lineTo(x+c2*u,y+d*u);g.stroke()})}
 if(k==='duckbird'){egg(g,x,y+2.6*u,4.6*u,1*u,dk?'#0369a1':'#7dd3fc');egg(g,x-.6*u,y+.6*u,3*u,1.8*u,'#facc15');disc(g,x+2*u,y-1.6*u,1.4*u,'#facc15');g.fillStyle='#ea580c';g.beginPath();g.moveTo(x+3.2*u,y-1.8*u);g.lineTo(x+4.6*u,y-1.3*u);g.lineTo(x+3.2*u,y-.9*u);g.closePath();g.fill();disc(g,x+2.3*u,y-2*u,.32*u,DARKINK)}
 if(k==='duckdown'){disc(g,x-1.6*u,y-.4*u,1.4*u,'#d6a77a');g.strokeStyle='#2563eb';g.lineWidth=u*1.3;g.beginPath();g.moveTo(x-.8*u,y+.4*u);g.quadraticCurveTo(x+1.2*u,y+.6*u,x+1.4*u,y+2.6*u);g.stroke();
  g.strokeStyle=ink;g.lineWidth=u*.6;g.beginPath();g.moveTo(x-1.8*u,y+1.2*u);g.lineTo(x-2.4*u,y+3.6*u);g.moveTo(x+1.4*u,y+2.6*u);g.lineTo(x+2.6*u,y+3.8*u);g.stroke();
  disc(g,x+2.8*u,y-3.4*u,1.1*u,'#dc2626');g.strokeStyle=LINE;g.lineWidth=u*.35;[0,1].forEach(i=>{g.beginPath();g.moveTo(x+4.2*u+i*.6*u,y-3.8*u+i*.8*u);g.lineTo(x+5.4*u+i*.6*u,y-3.8*u+i*.8*u);g.stroke()})}
 if(k==='ringhand'){egg(g,x,y+.8*u,2*u,3.6*u,'#d6a77a',.3);g.strokeStyle='#ca8a04';g.lineWidth=u*.8;g.beginPath();g.ellipse(x+.2*u,y-.2*u,1.6*u,.7*u,.3,0,7);g.stroke();disc(g,x+1.2*u,y-1*u,.7*u,'#38bdf8')}
 if(k==='ringbell'){g.fillStyle='#ca8a04';g.beginPath();g.moveTo(x-3*u,y+2*u);g.quadraticCurveTo(x-3*u,y-3.4*u,x,y-3.4*u);g.quadraticCurveTo(x+3*u,y-3.4*u,x+3*u,y+2*u);g.closePath();g.fill();disc(g,x,y+2.6*u,.8*u,'#a16207');waves(g,x+3.6*u,y-.8*u,u,ink)}
 g.restore()}
return{PIX,PAIRS,BATS,LINES,CLUES,FITS,MAKES,ASKS,INTRO,ALT,DONE,DARKINK,LITEINK,YES,NO,LINE,HOLD,FF,path,fit,pic}})();
