/* Data and drawing helpers for flagrescue (Protecting endangered animals; Science, ages 9-11). Sources: USFWS
   California Condor Recovery Program 2024 population status (566 condors on 31 Dec 2024, 369 flying wild) and
   California Department of Fish and Wildlife (all 27 left were taken into captivity in April 1987; 161 by mid 1999;
   446 in 2016); Finkelstein et al. (2012), PNAS 109(28): lead from spent ammunition is the main threat to wild
   condors; IUCN (2011) Arabian oryx factsheet (last wild oryx shot in 1972, first release in Oman in 1982, Vulnerable
   in 2011); IUCN (2018) mountain gorilla moved from Critically Endangered to Endangered, over 1,000 counted, about 250
   in the Virungas in 1981; Parks Canada, Banff wildlife crossings (6 overpasses and 38 underpasses with fencing cut
   wildlife-vehicle collisions by more than 80%); CITES (1975) and its 1989 ivory trade ban. */
const RSKIT=(()=>{
const CONDOR=[[1987,27],[1999,161],[2016,446],[2024,566]];
const condorAt=y=>{for(let i=1;i<CONDOR.length;i++){const[a,p]=CONDOR[i-1],[b,q]=CONDOR[i];if(y<=b)return Math.round(p+(q-p)*(y-a)/(b-a))}return CONDOR[CONDOR.length-1][1]};
/* release model (step 2): yearly survival of released condors, with lead bullets in use or not (a teaching model) */
const SURVIVE={lead:.72,free:.94},RELEASE=10,YEARS=5;
/* gorilla groups (x, y as fractions of the park map) and the 3 ranger posts that can cover them */
const GROUPS=[[.18,.3],[.28,.52],[.62,.24],[.74,.42],[.46,.8]],POSTS=[{t:'west slopes',x:.23,y:.41},{t:'east slopes',x:.68,y:.33},{t:'south valley',x:.46,y:.74}],REACH=.2;
const CARDS=[{t:'Buy an ivory carving',ok:0,why:'Buying ivory pays poachers to kill elephants.'},{t:'Buy a turtle-shell souvenir',ok:0,why:'Shell souvenirs come from hunted sea turtles.'},
 {t:'Buy a parrot caught in the wild',ok:0,why:'Taking wild parrots for pets empties their forests.'},{t:'Leave shells and coral on the beach',ok:1},
 {t:'Plant flowers that local insects use',ok:1},{t:'Visit a park that pays its rangers',ok:1},{t:'Buy wood or paper with a forest label (FSC)',ok:1},
 {t:'Cut a path through a nature reserve',ok:0,why:'Paths and noise break up the place where animals live.'}];
const QS=[{q:'The Arabian oryx was extinct in the wild by 1972. What brought it back?',a:'Zoo herds were bred, then released into protected land',o:[['It came back by itself','itself'],['A law against hunting, on its own','oneway']]},
 {q:'Condors bred in zoos kept dying after they were released. Why?',a:'Lead from bullets still poisoned them',o:[['There were too few of them','few'],['Zoo birds cannot fly','myth']]},
 {q:'A busy road splits a forest in two. What helps the bears most?',a:'A wildlife bridge, with fences that guide them to it',o:[['A sign telling animals to cross with care','sign'],['Moving all the bears to one side','oneway']]},
 {q:'Why does a ban on selling ivory help elephants?',a:'With nowhere to sell it, poaching pays less',o:[['It makes elephants grow bigger tusks','myth'],['It stops elephants getting ill','myth']]},
 {q:'Only 27 California condors were left in 1987. What happened next?',a:'Captive breeding grew them to over 500',o:[['They went extinct','few'],['They were kept in zoos for ever','oneway']]},
 {q:'Which choice helps wildlife?',a:'Leave shells and coral on the beach',o:[['Buy a turtle-shell souvenir','trade'],['Buy a parrot caught in the wild','trade']]},
 {q:'Rangers patrol where mountain gorillas live. What do they stop?',a:'Poachers and their snares',o:[['Gorillas leaving the park','oneway'],['Gorillas eating too much','myth']]}];
const TXT=['In 1987 every California condor left alive, just 27 birds, was taken into a zoo to breed. Drag the year marker along the timeline, or use the buttons.',
 'The zoos now have chicks to release. Choose lead or lead-free bullets for the hunters nearby, then release 10 condors and watch 5 years.',
 'Poachers set snares for mountain gorillas. Drag each ranger to a post so every gorilla group is guarded, or use the buttons.',
 'A busy road splits the forest. The bears on each side are cut off. Drag the wildlife bridge onto the road where it helps.',
 'Laws such as CITES ban trade in the most endangered animals, and people choose what they buy. Sort each card: helps or harms wildlife?'];
const DESC=['A timeline from 1987 to 2024 with a graph of California condor numbers. The marker is at 1987: 27 condors.',
 'A switch for lead or lead-free bullets, a release button, and 10 condor icons to watch over 5 years.',
 'A map of a mountain park with five gorilla groups, snares and three rangers waiting at the bottom.',
 'Two forests with a busy road between them. Bears on both sides. A bridge waits at the bottom.',
 'Two boxes, Helps wildlife and Harms wildlife, and eight cards to sort.'];
const DONE=['From 27 condors in 1987 to 566 in 2024, with 369 flying wild.','Lead-free: most released condors survive. Breeding only works when the threat is fixed too.','Every group is guarded. Mountain gorillas went from about 250 in the Virungas in 1981 to over 1,000 in 2018.','The bridge joins the forests, so bears can reach food and mates on both sides.','All 8 sorted. Leave wild animals in the wild, and protect the places they live.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* a condor in flight: wide dark wings with white underwing bands, pink head */
function condor(g,x,y,s,dk,faded){g.save();g.globalAlpha=faded?.22:1;g.fillStyle=dk?'#e2e8f0':'#111827';g.beginPath();g.moveTo(x-s,y);g.quadraticCurveTo(x-s*.5,y-s*.45,x,y-s*.08);g.quadraticCurveTo(x+s*.5,y-s*.45,x+s,y);g.quadraticCurveTo(x+s*.5,y-s*.12,x,y+s*.12);g.quadraticCurveTo(x-s*.5,y-s*.12,x-s,y);g.fill();
 g.fillStyle=dk?'#94a3b8':'#e5e7eb';g.beginPath();g.ellipse(x-s*.45,y-s*.1,s*.3,s*.05,-.25,0,7);g.ellipse(x+s*.45,y-s*.1,s*.3,s*.05,.25,0,7);g.fill();g.fillStyle='#f472b6';g.beginPath();g.arc(x,y-s*.14,s*.1,0,7);g.fill();g.restore()}
function gorilla(g,x,y,s,dk){g.fillStyle=dk?'#cbd5e1':'#1f2937';g.beginPath();g.ellipse(x,y+s*.15,s*.55,s*.45,0,0,7);g.fill();g.beginPath();g.arc(x,y-s*.38,s*.3,0,7);g.fill();g.fillStyle=dk?'#475569':'#9ca3af';g.beginPath();g.ellipse(x,y-s*.32,s*.17,s*.13,0,0,7);g.fill()}
function snare(g,x,y,s,col){g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();g.arc(x,y,s*.3,0,7);g.moveTo(x,y-s*.3);g.lineTo(x,y-s*.7);g.stroke()}
function ranger(g,x,y,s,dk,on){g.fillStyle=on?'#047857':'#1d4ed8';g.beginPath();g.arc(x,y,s*.5,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();g.fillStyle='#ffffff';g.beginPath();g.arc(x,y-s*.14,s*.14,0,7);g.fill();rr(g,x-s*.2,y+s*.02,s*.4,s*.28,4);g.fill()}
function tree(g,x,y,s,dk){g.fillStyle=dk?'#166534':'#15803d';g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.5,y);g.lineTo(x-s*.5,y);g.closePath();g.fill()}
function bear(g,x,y,s,dk){g.fillStyle=dk?'#d6a77a':'#78350f';g.beginPath();g.ellipse(x,y,s*.55,s*.32,0,0,7);g.fill();g.beginPath();g.arc(x+s*.5,y-s*.18,s*.22,0,7);g.fill();g.fillRect(x-s*.42,y+s*.1,s*.16,s*.3);g.fillRect(x+s*.22,y+s*.1,s*.16,s*.3)}
return{CONDOR,condorAt,SURVIVE,RELEASE,YEARS,GROUPS,POSTS,REACH,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,condor,gorilla,snare,ranger,tree,bear}})();
