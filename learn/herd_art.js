/* Data and pictures for flagherd (Animal Groups & Survival; Science, ages 8-9; NGSS 3-LS2-1: construct an argument
   that some animals form groups that help members survive). Evidence used:
   - Dilution (Hamilton 1971): if a predator takes one animal from a group of n, each member's chance of being the one
     is about 1 in n. Foster and Treherne (1981, Nature 293, 466-467): fish attacking groups of ocean skaters
     (Halobates) attacked each insect less often in bigger groups.
   - Many eyes (Pulliam 1973; Kenward 1978, J. Animal Ecology 47, 449-460): a trained goshawk caught a lone wood pigeon
     in about 8 of 10 attacks, and far fewer when it attacked big flocks, which took off when the hawk was further away.
   - Hunting together (MacNulty et al. 2012, Behavioral Ecology 23, 75-82; 2014, PLoS ONE 9, e112884): in Yellowstone,
     wolf packs caught elk more often as the pack grew to about 4 wolves, and bison as it grew to about 9-13 wolves;
     beyond that, extra wolves added little, and every wolf in the pack shares the meat.
   - Costs (Krause and Ruxton 2002, Living in Groups): food is shared, germs and parasites spread, big groups are easy
     to find. */
const HERDKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',YOU='#c2410c',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* a small seeded random generator, so every run and every Show me gives the same result */
const rng=seed=>{let s=seed>>>0;return()=>{s=(s*1103515245+12345)>>>0;return s/4294967296}};
/* scene 2: a hawk starts 100 m away and closes 5 m each moment; each pigeon looks up with chance LOOK each moment.
   Spotted closer than SAFE metres is too late. Returns the distance when spotted (0 = never spotted). */
const LOOK=.03,SAFE=25;
function hawkRun(rand,n){for(let d=100;d>0;d-=5){for(let i=0;i<n;i++)if(rand()<LOOK)return d}return 0}
/* scene 3: Yellowstone wolves. need = pack size where the hunt works about as well as it gets; more add little */
const PREY={elk:{name:'elk',need:4,top:4,word:'an elk'},bison:{name:'bison',need:9,top:13,word:'a bison'}};
function huntLevel(p,n){const P=PREY[p];if(p==='elk')return n<=1?.25:n<P.need?.25+.5*(n-1)/(P.need-1):.75;
 return n<=1?.02:n<P.need?.05+.6*(n-1)/(P.need-1):.7}
function huntWords(p,n){const P=PREY[p];if(p==='bison'){if(n<4)return'The bison usually wins. A few wolves rarely bring down a bison.';if(n<P.need)return'Sometimes it works. Each extra wolf still helps.';
  return n<=P.top?'This size of pack catches bison most often (about 9 to 13 wolves).':'No better than 13 wolves: the extra wolves add little.'}
 if(n===1)return'One wolf can catch an elk, but not often.';if(n<P.need)return'Each extra wolf makes the hunt work more often.';return n===P.need?'About 4 wolves: the hunt works about as often as it ever does.':'No better than 4 wolves: the extra wolves add little, and the meat is cut into more shares.'}
/* scene 4: benefit (0) or cost (1) of living in a group, with the reason */
const CARDS=[['More eyes spot a hunter sooner',0,'Many eyes: someone in the group usually looks up in time.'],
 ['The food has to be shared',1,'A cost: every wolf in the pack eats from the same meal.'],
 ['Germs and fleas spread more easily',1,'A cost: animals packed close pass on illness and parasites.'],
 ['Huddling keeps everyone warm',0,'A benefit: emperor penguins huddle to save heat in the Antarctic winter.'],
 ['A big group is easy for a hunter to find',1,'A cost: a big herd or flock is hard to hide.'],
 ['Hunting animals bigger than you',0,'A benefit: a wolf pack can bring down a bison that one wolf cannot.'],
 ['Less chance that you are the one caught',0,'A benefit: if a hunter takes one of 20, the chance it is you is 1 in 20.'],
 ['Fights over the best spot to eat',1,'A cost: group members compete for food and space.']];
/* scene 5: build two arguments. k = c (claim), e (evidence), r (reasoning) or x (does not fit), with why */
const ARGS=[{t:'Wood pigeons and the goshawk',cards:[
  {s:'Living in a flock helps wood pigeons survive.',k:'c'},
  {s:'A goshawk caught about 8 in 10 lone pigeons it attacked, but far fewer from big flocks.',k:'e'},
  {s:'In a flock, someone spots the hawk sooner, so they all fly off in time.',k:'r'},
  {s:'I think pigeons like having friends.',k:'x',why:'That is an opinion. Evidence is something that was seen or measured.'},
  {s:'Wood pigeons eat seeds and leaves.',k:'x',why:'True, but it says nothing about flocks or survival, so it does not support the claim.'}]},
 {t:'Wolves and bison',cards:[
  {s:'Hunting in a pack helps wolves get food they could not get alone.',k:'c'},
  {s:'In Yellowstone, packs of about 9 to 13 wolves caught bison most often; small packs rarely did.',k:'e'},
  {s:'A bison is too big and strong for one wolf, but many wolves can hold it.',k:'r'},
  {s:'Wolves are the coolest animals.',k:'x',why:'That is an opinion, not a claim you can test with evidence.'},
  {s:'Wolves have thick fur.',k:'x',why:'True, but fur has nothing to do with hunting in a pack.'}]}];
const SLOT={c:'Claim',e:'Evidence',r:'Reasoning'};
const ASKS=[{q:'A shark attacks a shoal of 10 fish and catches one. What is the chance it is you?',a:'1 in 10',o:[['10 in 10','alone'],['1 in 1','alone']]},
 {q:'Why can a big flock of pigeons fly off before a hawk gets close?',a:'More eyes: someone looks up sooner',o:[['Big flocks are faster','fast'],['Hawks are scared of pigeons','scared']]},
 {q:'Wolves hunt elk. Does every extra wolf make the hunt work more often?',a:'No: after about 4, more add little',o:[['Yes, always','more'],['No: one wolf works best','one']]},
 {q:'Which of these is a cost of living in a group?',a:'The food has to be shared',o:[['More eyes spot danger','mixcost'],['Keeping warm together','mixcost']]},
 {q:'Which sentence is evidence?',a:'Hawks caught 8 in 10 lone pigeons but far fewer in flocks',o:[['Pigeons are happier in flocks','opinion'],['Flocks are nice to look at','opinion']]},
 {q:'"A goshawk caught fewer pigeons from big flocks." In an argument, this sentence is the\u2026',a:'evidence',o:[['claim','claimev'],['reasoning','reason']]},
 {q:'Tigers mostly live and hunt alone. What does this show?',a:'Not every animal lives in a group',o:[['Tigers are not animals','all'],['Groups always help','all']]},
 {q:'A lion catches one zebra from a herd of 30. What is the chance it is one particular zebra?',a:'About 1 in 30',o:[['About 1 in 2','half'],['30 in 30','alone']]}];
const SLIP={alone:'In a group of 10, the hunter takes one, so your chance is 1 in 10. Only an animal on its own is the one every time.',
 fast:'A flock is no faster than one pigeon. It flies off sooner because one of many eyes spots the hawk sooner.',
 scared:'Hawks hunt pigeons. The flock is safer because it spots the hawk sooner, not because the hawk is scared.',
 more:'In Yellowstone, elk hunts worked more often up to about 4 wolves. After that, more wolves added little and the meat was cut into more shares.',
 one:'Lone wolves can catch elk, but less often than a small pack of about 4.',
 mixcost:'That one is a benefit. A cost is something that makes life harder, like sharing the food.',
 opinion:'That is an opinion: nobody saw or measured it. Evidence is what was seen or measured.',
 claimev:'The claim is the idea you are arguing. A result someone measured is the evidence.',
 reason:'Reasoning explains why the evidence supports the claim. A measured result is the evidence.',
 all:'Some animals do better in groups and some, like tigers, hunt alone by sneaking up. Groups help some animals, not all.',
 half:'There are 30 zebras, not 2. If the lion takes one, the chance it is any one zebra is about 1 in 30.'};
const INTRO=['A shark is hunting. You are the orange fish. Tap the sea to add fish to your shoal, then let the shark attack.',
 'Wood pigeons feed with their heads down. Every so often one looks up. Add pigeons, then send in the hawk.',
 'A wolf pack hunts elk and bison in Yellowstone. Pick the prey and set the size of the pack.',
 'Living in a group is not all good. Is each card a benefit or a cost? Drag it to a box, or tap a box.',
 'Build an argument. Put a card in each box: the Claim, the Evidence that supports it, and the Reasoning that links them.'];
const ALT=['A sea with a shoal of fish. The orange fish is you. A shark waits at the side.','A field of pigeons feeding, with a hawk far away on the left.','A wolf pack, an elk and a bison, a bar for how often the hunt works, and the meat cut into shares.','A card at the top, with a Benefit box and a Cost box below.','Three boxes, Claim, Evidence and Reasoning, and five sentence cards to place.'];
const DONE=['Alone, the shark got you every time. In a shoal of 10 or more, it was rarely you: about 1 in 10 or less.','A lone pigeon often spotted the hawk too late. In a big flock, someone looked up early, and they all flew off.','One wolf rarely catches a bison. A big pack can, but after a point extra wolves add little, and everyone shares the meat.','Groups have benefits and costs. Animals live in groups when the benefits are bigger.','Claim, evidence, reasoning: that is an argument. The opinions and the facts that do not fit stay out.'];
/* seeded spots in a unit box, kept a little apart */
function scatter(seed,n,x0,x1,y0,y1){const r=rng(seed),out=[];let tries=0;while(out.length<n&&tries<4000){tries++;const p={x:x0+r()*(x1-x0),y:y0+r()*(y1-y0)};if(out.every(q=>Math.hypot(q.x-p.x,(q.y-p.y)*1.4)>.07)||tries>3000)out.push(p)}return out}
/* the task line shown above each scene until it is done */
function nudge(k,S){if(k==='dilute')return S.alone<3?'Make it just you (1 fish) and let the shark attack 3 times.':'Now make a shoal of 10 or more and let the shark attack 5 times.';
 if(k==='eyes')return S.e1<3?'Send the hawk at 1 pigeon, 3 times.':'Now make a flock of 10 or more and send the hawk 3 times.';
 if(k==='hunt')return'Hunt an elk with 1 wolf and with 4 or more, and a bison with 9 or more.';if(k==='cost')return'Benefit or cost? Drag the card to a box.';return'Put the Claim, Evidence and Reasoning in their boxes.'}
/* scene 5 card order on screen, so the right answer is never simply first */
const ORDER=[[3,1,4,0,2],[2,4,0,3,1]];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* pictures */
function fish(g,x,y,s,col,f){g.save();g.translate(x,y);g.scale(f||1,1);g.fillStyle=col;g.beginPath();g.ellipse(0,0,s*.5,s*.27,0,0,7);g.fill();g.beginPath();g.moveTo(-s*.4,0);g.lineTo(-s*.72,-s*.24);g.lineTo(-s*.72,s*.24);g.closePath();g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(s*.26,-s*.05,s*.07,0,7);g.fill();g.restore()}
function shark(g,x,y,s,dk){g.save();g.translate(x,y);g.fillStyle=dk?'#cbd5e1':'#475569';g.beginPath();g.ellipse(0,0,s*.6,s*.2,0,0,7);g.fill();g.beginPath();g.moveTo(-s*.05,-s*.15);g.lineTo(s*.12,-s*.45);g.lineTo(s*.2,-s*.15);g.fill();
 g.beginPath();g.moveTo(-s*.5,0);g.lineTo(-s*.85,-s*.3);g.lineTo(-s*.75,0);g.lineTo(-s*.85,s*.3);g.closePath();g.fill();g.fillStyle=dk?'#0f172a':'#fff';g.beginPath();g.arc(s*.38,-s*.05,s*.05,0,7);g.fill();g.restore()}
function pigeon(g,x,y,s,up,dk){g.save();g.translate(x,y);g.fillStyle=dk?'#cbd5e1':'#64748b';g.beginPath();g.ellipse(0,0,s*.45,s*.28,0,0,7);g.fill();const hx=up?s*.38:s*.5,hy=up?-s*.42:s*.12;
 g.beginPath();g.arc(hx,hy,s*.17,0,7);g.fill();g.fillStyle=dk?'#fdba74':'#9a3412';g.beginPath();g.moveTo(hx+s*.15,hy);g.lineTo(hx+s*.3,hy+s*.04);g.lineTo(hx+s*.15,hy+s*.08);g.fill();
 if(up){g.strokeStyle=dk?'#fde68a':'#b45309';g.lineWidth=2;g.beginPath();g.arc(hx,hy,s*.3,-1.2,.2);g.stroke()}g.restore()}
function hawk(g,x,y,s,dk){g.save();g.translate(x,y);g.fillStyle=dk?'#fcd34d':'#78350f';g.beginPath();g.moveTo(-s*.6,-s*.25);g.quadraticCurveTo(-s*.1,-s*.05,0,0);g.quadraticCurveTo(s*.1,-s*.05,s*.6,-s*.25);g.quadraticCurveTo(s*.2,s*.15,0,s*.2);g.quadraticCurveTo(-s*.2,s*.15,-s*.6,-s*.25);g.fill();g.restore()}
function wolf(g,x,y,s,dk){g.save();g.translate(x,y);g.fillStyle=dk?'#e2e8f0':'#334155';g.beginPath();g.ellipse(0,0,s*.4,s*.18,0,0,7);g.fill();g.beginPath();g.moveTo(s*.3,-s*.1);g.lineTo(s*.55,-s*.18);g.lineTo(s*.62,-s*.02);g.lineTo(s*.35,s*.08);g.fill();
 g.beginPath();g.moveTo(s*.42,-s*.15);g.lineTo(s*.46,-s*.32);g.lineTo(s*.52,-s*.16);g.fill();[-.28,-.16,.16,.28].forEach(k=>g.fillRect(s*k-1.5,s*.1,3,s*.25));g.beginPath();g.moveTo(-s*.38,-s*.04);g.lineTo(-s*.62,s*.1);g.lineTo(-s*.38,s*.06);g.fill();g.restore()}
function bigbeast(g,x,y,s,kind,dk){g.save();g.translate(x,y);g.fillStyle=kind==='bison'?(dk?'#d6b38a':'#5b3a1e'):(dk?'#fcd9a8':'#a16207');g.beginPath();g.ellipse(0,0,s*.45,s*.25,0,0,7);g.fill();
 if(kind==='bison'){g.beginPath();g.ellipse(s*.3,-s*.12,s*.22,s*.22,0,0,7);g.fill()}else{g.fillRect(s*.3,-s*.38,s*.1,s*.3);g.strokeStyle=g.fillStyle;g.lineWidth=3;g.beginPath();g.moveTo(s*.38,-s*.4);g.lineTo(s*.3,-s*.62);g.moveTo(s*.38,-s*.4);g.lineTo(s*.5,-s*.6);g.stroke()}
 [-.3,-.15,.15,.3].forEach(k=>g.fillRect(s*k-2,s*.18,4,s*.3));g.restore()}
return{scatter,nudge,ORDER,INK,PALE,OK,BAD,RULE,PICK,YOU,FONT,rng,LOOK,SAFE,hawkRun,PREY,huntLevel,huntWords,CARDS,ARGS,SLOT,ASKS,SLIP,INTRO,ALT,DONE,path,wrap,fish,shark,pigeon,hawk,wolf,bigbeast}})();
