/* Data and pictures for flagcaprec (Capture-recapture estimates; Maths, ages 14-16). The Petersen (Lincoln-Petersen)
   method: catch M animals, mark them and release them; later catch C and count the R that are marked. If the marked
   fraction of the sample matches the marked fraction of the population, R/C = M/N, so N = M x C / R. Assumes a closed
   population, marks that stay on, marked animals that mix and are no easier or harder to catch. Pearson Edexcel GCSE
   (9-1) Mathematics 1MA1 Higher, S1 (the Petersen capture-recapture method). */
const CAPRKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',TAG='#ea580c',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
const N=150,M=30,C=40,R=8;
/* a small seeded random generator, so every run and every Show me is the same */
const rng=seed=>{let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
/* catch k of n fish, of which m are tagged (no replacement); returns the number tagged in the catch */
function sample(rand,n,m,k){let t=m,u=n-m,r=0;for(let i=0;i<k;i++){if(rand()*(t+u)<t){r++;t--}else u--}return r}
/* scene 2: the second catch of 40, with 8 tagged in fixed places */
const NET=[...Array(C).keys()].map(i=>[3,9,14,20,22,29,33,38].includes(i));
/* scene 5: things that break the method. r = tagged fish in a second catch of 40, dir = 'small' or 'big' */
const BREAK=[{k:'Caught again at once, where the tagged fish were let go',r:20,dir:'small',why:'The tagged fish had not mixed, so the net was full of them. R is too big, so M \u00d7 C \u00f7 R is too small.'},
 {k:'Half of the tags fell off before the second catch',r:4,dir:'big',why:'Lost tags make tagged fish look untagged. R is too small, so the estimate is too big.'},
 {k:'Tagged fish learned to keep away from the net',r:5,dir:'big',why:'Net-shy tagged fish are caught less often. R is too small, so the estimate is too big.'},
 {k:'Tagged fish learned the net has food in it',r:14,dir:'small',why:'Net-happy tagged fish are caught more often. R is too big, so the estimate is too small.'}];
const ASKS=[{q:'50 fish are tagged. Later 60 are caught and 10 of them are tagged. Estimate the population.',a:'300',o:[['110','add'],['12','invert']]},
 {q:'40 fish are tagged. In the second catch, 1 in 4 fish has a tag. Estimate the population.',a:'160',o:[['10','divide'],['44','add']]},
 {q:'Some tags wash off between the two catches. The estimate will be\u2026',a:'too big',o:[['too small','dirlost'],['unchanged','none']]},
 {q:'The second catch is taken where the tagged fish were let go, before they mix. The estimate will be\u2026',a:'too small',o:[['too big','dirmix'],['unchanged','none']]},
 {q:'Which usually gives a more reliable estimate?',a:'A bigger second catch',o:[['A smaller second catch','small'],['The size makes no difference','size']]},
 {q:'In R/C = M/N, which fraction is the tagged share of the whole population?',a:'M/N',o:[['R/M','frac'],['C/N','frac']]},
 {q:'200 are tagged. Later 100 are caught and 25 are tagged. Estimate the population.',a:'800',o:[['300','add'],['50','invert']]},
 {q:'A second catch of 30 has no tagged fish at all. What should you do?',a:'Catch a bigger second sample',o:[['Say the lake has no fish','zero'],['Put R = 0 in the formula','zero']]}];
const SLIP={add:'Adding the two catches counts fish you caught, some of them twice. It is not the population. Use R/C = M/N, so N = M \u00d7 C \u00f7 R.',
 invert:'That fraction is upside down. Few tags in a big catch means a big population: N = M \u00d7 C \u00f7 R.',
 divide:'If 1 in 4 is tagged, the tagged fish are a quarter of the lake. So the lake is 4 times the tagged fish: M \u00d7 4.',
 dirlost:'Lost tags make R too small. Dividing by a smaller R gives a bigger answer, so the estimate is too big.',
 dirmix:'Unmixed tagged fish crowd the net, so R is too big. Dividing by a bigger R gives a smaller answer.',
 none:'R changes, so the estimate changes too. Ask: is R too big or too small?',
 small:'A small catch has few tags, so one more or one less tag changes the answer a lot. Bigger samples vary less.',
 size:'Run it again: small catches scatter widely, big catches cluster near the true value.',
 frac:'M/N is the tagged fish out of the whole population. R/C is the tagged fish out of the second catch.',
 zero:'R = 0 means you cannot divide. The lake is not empty: the sample was too small to find a tag. Catch more.'};
const INTRO=['Nobody can count every fish in a lake. Catch 30, tag them, put them back, and let them swim off.',
 'Days later, catch 40 fish. Tap every tagged fish in the net to count them.',
 'In the net, R out of C fish are tagged. If the lake has the same share, how many fish must it hold? Drag the slider.',
 'A second catch is a sample, so it changes each time. Run the survey again with a small net and a big net.',
 'The method only works if its assumptions hold. For each problem, will the estimate be too big or too small?'];
const ALT=['A lake with 150 fish, a net, and buttons to catch, tag, release and wait.','A second catch of 40 fish in a grid. Some carry an orange tag.','Two bars: the tagged share of the net, and of the lake, with a slider for the lake size.','A number line from 0 to 600 with a line at 150, and buttons to run small and big surveys.','Four problem cards with Too big and Too small buttons, and the estimate they give.'];
const DONE=['30 tagged fish are now mixed through the lake.','8 of the 40 fish in the net are tagged: 1 in 5.','R/C = M/N gives N = M \u00d7 C \u00f7 R = 30 \u00d7 40 \u00f7 8 = 150. The lake really holds 150.','Every estimate is a sample. Bigger catches cluster nearer the true 150.','If R is too big the estimate is too small. If R is too small the estimate is too big.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* a fish facing f (1 right, -1 left), about s long; tagged fish carry an orange square tag on the fin */
function fish(g,x,y,s,tagged,f,dk){const u=s/12;g.save();g.translate(x,y);g.scale(f||1,1);g.fillStyle=dk?'#7dd3fc':'#0369a1';g.beginPath();g.ellipse(0,0,5*u,2.8*u,0,0,7);g.fill();
 g.beginPath();g.moveTo(-4*u,0);g.lineTo(-7.5*u,-2.6*u);g.lineTo(-7.5*u,2.6*u);g.closePath();g.fill();g.fillStyle=dk?'#0f172a':'#fff';g.beginPath();g.arc(2.6*u,-.6*u,.8*u,0,7);g.fill();
 if(tagged){const t=Math.max(4.4*u,5);g.fillStyle=TAG;g.fillRect(-t/2,-2.4*u-t,t,t);g.strokeStyle=dk?'#fff':'#7c2d12';g.lineWidth=Math.max(1,.5*u);g.strokeRect(-t/2,-2.4*u-t,t,t)}g.restore()}
function lake(g,x,y,w,h,dk){g.save();g.fillStyle=dk?'#0c4a6e':'#bae6fd';g.beginPath();g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);g.fill();g.strokeStyle=dk?'#38bdf8':'#0284c7';g.lineWidth=2;g.stroke();g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,TAG,FONT,N,M,C,R,rng,sample,NET,BREAK,ASKS,SLIP,INTRO,ALT,DONE,path,wrap,fish,lake}})();
