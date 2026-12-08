/* Data and pictures for flaglastsnd (Hearing the last sound in a word; English, ages 4-5). Phoneme isolation of the
   final sound in spoken CVC words: CCSS RF.K.2d 'isolate and pronounce the initial, medial vowel, and final sounds
   (phonemes) in three-phoneme (CVC) words'; Letters and Sounds (DfES 2007) Phase 1 Aspect 7, oral blending and
   segmenting, leading into Phase 2. The last sound is heard, not read: cake ends /k/ (the e is silent), bell ends with
   one /l/ (ll is one sound), fish ends /sh/ (two letters, one sound). Ending with the same sound is not rhyming:
   cat and boat share /t/ but not -at. */
const LSKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: say it slowly; s = the sounds in order, shown by their letters; last = index of the end sound */
const TRAIN=[{w:'cat',s:['c','a','t']},{w:'sun',s:['s','u','n']},{w:'dog',s:['d','o','g']}];
/* scene 2: sort by last sound; net starts with n and ten starts with t, so the first sound is a trap */
const BINS=['t','n'],SORT=[['hat',0],['sun',1],['net',0],['ten',1],['boat',0],['pen',1]];
const START={hat:'h',sun:'s',net:'n',ten:'t',boat:'b',pen:'p'};
/* scene 3: last sound, not last letter; opts = [shown, kind]; kind ok / letter / first / double */
const TRICK=[{w:'cake',boxes:['c','a-e','k'],opts:[['k','ok'],['e','letter'],['c','first']],why:'The e at the end makes no sound of its own. Cake ends with /k/.'},
 {w:'bell',boxes:['b','e','ll'],opts:[['l','ok'],['l l','double'],['b','first']],why:'Two l letters make one /l/ sound. B-e-ll ends with one /l/.'},
 {w:'fish',boxes:['f','i','sh'],opts:[['sh','ok'],['h','letter'],['f','first']],why:'S and h together make one sound, /sh/. F-i-sh ends with /sh/.'}];
/* scene 4: pairs; kind 0 = rhyme, 1 = same last sound only, 2 = different last sound */
const PAIRS=[{a:'cat',b:'boat',k:1},{a:'cat',b:'hat',k:0},{a:'sun',b:'pen',k:1},{a:'dog',b:'sun',k:2}];
const KINDS=['They rhyme','Same last sound, no rhyme','Different last sound'];
/* scene 5: I spy something that ends with /g/ */
const SPY=['dog','goat','pig','cup','bag','bus'],SPY_ENDS={dog:'g',goat:'t',pig:'g',cup:'p',bag:'g',bus:'s'};
const SOUNDS={dog:'d-o-g',goat:'g-oa-t',pig:'p-i-g',cup:'c-u-p',bag:'b-a-g',bus:'b-u-s',hat:'h-a-t',sun:'s-u-n',net:'n-e-t',ten:'t-e-n',boat:'b-oa-t',pen:'p-e-n',cat:'c-a-t'};
const END={cat:'t',boat:'t',hat:'t',sun:'n',pen:'n',dog:'g'};
const ASKS=[{q:'What is the last sound in dog?',a:'/g/',o:[['/d/','first'],['/o/','middle']]},
 {q:'Cake ends with the letter e. What sound do you hear at the end?',a:'/k/',o:[['/e/','letter'],['/ay/','middle']]},
 {q:'Which word ends with the same sound as cat?',a:'boat',o:[['cup','first'],['car','first']]},
 {q:'Cat and boat both end with /t/. Do they rhyme?',a:'No: only the last sound is the same',o:[['Yes, they rhyme','rhyme'],['Yes, they start the same','first']]},
 {q:'Bell has two l letters at the end. How many /l/ sounds do you hear?',a:'One /l/ sound',o:[['Two /l/ sounds','double'],['No sound','letter']]},
 {q:'Which word ends with /n/?',a:'sun',o:[['net','first'],['nut','first']]},
 {q:'What is the last sound in fish?',a:'/sh/',o:[['/h/','letter'],['/f/','first']]}];
const INTRO=['Tap Say it slowly to hear each sound go by. Then tap the sound you heard last.',
 'Say each word slowly. Drag it to the box for its last sound, or use the buttons.',
 'Listen, do not look at the last letter. Tap the sound you hear at the very end.',
 'Do these two words rhyme, or do they only end with the same sound?',
 'I spy something that ends with /g/. Tap every one you can find.'];
const ALT=['A picture of a cat and a train with three empty carriages for its sounds.',
 'Six pictures: hat, sun, net, ten, boat and pen, and two boxes: ends with /t/ and ends with /n/.',
 'A picture of a cake and three sound cards: k, e and c.',
 'Two pictures side by side: a cat and a boat, and three answer cards.',
 'Six pictures: dog, goat, pig, cup, bag and bus.'];
const DONE=['The last sound is at the end of the train: /t/, /n/, /g/.','Net starts with /n/ but ends with /t/. Ten starts with /t/ but ends with /n/.','You listened to the sound, not the last letter: /k/, /l/, /sh/.','Rhymes end the same from the vowel on. Words can share only the last sound.','Dog, pig and bag end with /g/. Goat only starts with /g/.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const rect=(g,x,y,w,h,c,r)=>{g.fillStyle=c;path(g,x,y,w,h,r||1);g.fill()};
const poly=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
/* picture k centred on (x,y), about s across; dk = dark theme (for outlines and eyes) */
function pic(g,k,x,y,s,dk){const u=s/10,line=dk?PALE:INK,eye=(a,b)=>ell(g,x+a*u,y+b*u,.35*u,.35*u,INK);g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='cat'){poly(g,'#f97316',[[x-3*u,y-2*u],[x-2.4*u,y-4.4*u],[x-1*u,y-2.8*u]]);poly(g,'#f97316',[[x+3*u,y-2*u],[x+2.4*u,y-4.4*u],[x+1*u,y-2.8*u]]);ell(g,x,y-.8*u,3.2*u,2.6*u,'#f97316');ell(g,x,y+3*u,2.6*u,1.8*u,'#f97316');eye(-1.1,-1.2);eye(1.1,-1.2);ell(g,x,y-.2*u,.4*u,.3*u,'#be185d')}
 if(k==='dog'){ell(g,x,y-.8*u,3*u,2.8*u,'#d97706');ell(g,x-3*u,y-.4*u,1*u,2.2*u,'#92400e');ell(g,x+3*u,y-.4*u,1*u,2.2*u,'#92400e');ell(g,x,y+3*u,2.6*u,1.6*u,'#d97706');eye(-1.1,-1.4);eye(1.1,-1.4);ell(g,x,y+.2*u,.7*u,.5*u,INK)}
 if(k==='sun'){g.strokeStyle='#eab308';g.lineWidth=u*.7;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(a)*3.2*u,y+Math.sin(a)*3.2*u);g.lineTo(x+Math.cos(a)*4.6*u,y+Math.sin(a)*4.6*u);g.stroke()}ell(g,x,y,2.6*u,2.6*u,'#facc15')}
 if(k==='hat'){rect(g,x-2.2*u,y-3.6*u,4.4*u,4.4*u,'#1e3a8a',u*.4);rect(g,x-4.4*u,y+.6*u,8.8*u,1.4*u,'#1e3a8a',u*.6);rect(g,x-2.2*u,y-.6*u,4.4*u,1*u,'#dc2626')}
 if(k==='net'){g.strokeStyle='#78350f';g.lineWidth=u*.6;g.beginPath();g.moveTo(x-4*u,y+4.4*u);g.lineTo(x-.8*u,y+.4*u);g.stroke();g.strokeStyle='#0d9488';g.lineWidth=u*.5;g.beginPath();g.ellipse(x+1.4*u,y-1.6*u,2.8*u,2.8*u,0,0,7);g.stroke();
  g.lineWidth=u*.25;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+1.4*u+i*u,y-4.2*u);g.lineTo(x+1.4*u+i*u,y+1*u);g.stroke();g.beginPath();g.moveTo(x-1.2*u,y-1.6*u+i*u);g.lineTo(x+4*u,y-1.6*u+i*u);g.stroke()}}
 if(k==='ten'){rect(g,x-4.4*u,y-3*u,8.8*u,6*u,'#7c3aed',u*1);g.fillStyle='#ffffff';g.font=`800 ${4.6*u}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('10',x,y+.3*u)}
 if(k==='boat'){poly(g,'#b45309',[[x-4.4*u,y+1*u],[x+4.4*u,y+1*u],[x+3*u,y+3.4*u],[x-3*u,y+3.4*u]]);rect(g,x-.3*u,y-4*u,.6*u,5*u,'#78350f');poly(g,'#f8fafc',[[x+.4*u,y-4*u],[x+3.6*u,y+.4*u],[x+.4*u,y+.4*u]]);g.strokeStyle='#64748b';g.lineWidth=u*.25;g.stroke()}
 if(k==='pen'){g.save();g.translate(x,y);g.rotate(-.7);rect(g,-1*u,-4.4*u,2*u,7*u,'#2563eb',u*.4);poly(g,'#fcd34d',[[-1*u,2.6*u],[1*u,2.6*u],[0,4.6*u]]);g.restore()}
 if(k==='cake'){rect(g,x-4*u,y-.6*u,8*u,4*u,'#f9a8d4',u*.6);rect(g,x-4*u,y-.6*u,8*u,1.2*u,'#fdf2f8',u*.6);rect(g,x-.4*u,y-3.4*u,.8*u,2.6*u,'#60a5fa');ell(g,x,y-4*u,.6*u,.9*u,'#f97316')}
 if(k==='bell'){g.fillStyle='#eab308';g.beginPath();g.moveTo(x-3.6*u,y+2.4*u);g.quadraticCurveTo(x-3*u,y-3.6*u,x,y-3.8*u);g.quadraticCurveTo(x+3*u,y-3.6*u,x+3.6*u,y+2.4*u);g.closePath();g.fill();ell(g,x,y+3.2*u,.9*u,.9*u,'#a16207');rect(g,x-.5*u,y-4.8*u,1*u,1.2*u,'#a16207')}
 if(k==='fish'){ell(g,x-.6*u,y,3.4*u,2.2*u,'#0ea5e9');poly(g,'#0ea5e9',[[x+2.2*u,y],[x+4.6*u,y-2.2*u],[x+4.6*u,y+2.2*u]]);eye(-2.4,-.5)}
 if(k==='pig'){ell(g,x,y,3.6*u,3.2*u,'#f9a8d4');poly(g,'#f472b6',[[x-3*u,y-2*u],[x-2.6*u,y-4*u],[x-1.2*u,y-2.8*u]]);poly(g,'#f472b6',[[x+3*u,y-2*u],[x+2.6*u,y-4*u],[x+1.2*u,y-2.8*u]]);ell(g,x,y+.8*u,1.4*u,1*u,'#f472b6');eye(-1.3,-1);eye(1.3,-1);ell(g,x-.5*u,y+.8*u,.25*u,.3*u,'#9d174d');ell(g,x+.5*u,y+.8*u,.25*u,.3*u,'#9d174d')}
 if(k==='bag'){rect(g,x-3.6*u,y-1.6*u,7.2*u,5.6*u,'#dc2626',u*.8);g.strokeStyle='#991b1b';g.lineWidth=u*.6;g.beginPath();g.arc(x,y-1.6*u,2*u,Math.PI,0);g.stroke()}
 if(k==='goat'){ell(g,x,y+.4*u,2.6*u,3*u,'#e7e5e4');g.strokeStyle='#57534e';g.lineWidth=u*.5;g.beginPath();g.moveTo(x-1.2*u,y-2.2*u);g.quadraticCurveTo(x-2.6*u,y-4.6*u,x-3.4*u,y-3*u);g.moveTo(x+1.2*u,y-2.2*u);g.quadraticCurveTo(x+2.6*u,y-4.6*u,x+3.4*u,y-3*u);g.stroke();
  g.lineWidth=u*.2;g.beginPath();g.ellipse(x,y+.4*u,2.6*u,3*u,0,0,7);g.stroke();poly(g,'#a8a29e',[[x-.8*u,y+3.2*u],[x+.8*u,y+3.2*u],[x,y+4.8*u]]);eye(-1,-.4);eye(1,-.4)}
 if(k==='cup'){poly(g,'#16a34a',[[x-3*u,y-2.6*u],[x+2.2*u,y-2.6*u],[x+1.6*u,y+3*u],[x-2.4*u,y+3*u]]);g.strokeStyle='#16a34a';g.lineWidth=u*.8;g.beginPath();g.arc(x+2.4*u,y,1.4*u,-1.3,1.3);g.stroke()}
 if(k==='bus'){rect(g,x-4.6*u,y-3*u,9.2*u,5.4*u,'#facc15',u*.8);[-3,-.6,1.8].forEach(d=>rect(g,x+d*u,y-2.2*u,1.8*u,1.8*u,'#bfdbfe',u*.2));ell(g,x-2.6*u,y+2.6*u,1.1*u,1.1*u,INK);ell(g,x+2.6*u,y+2.6*u,1.1*u,1.1*u,INK)}
 g.restore();void line}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,TRAIN,BINS,SORT,START,TRICK,PAIRS,KINDS,SPY,SPY_ENDS,SOUNDS,END,ASKS,INTRO,ALT,DONE,path,wrap,pic}})();
