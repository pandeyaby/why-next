/* Data and pictures for flagmidsnd (Hearing the middle sound: cat, cot, cut; English, ages 4-5). Phoneme isolation of
   the medial vowel in spoken CVC words: CCSS RF.K.2d 'isolate and pronounce the initial, medial vowel, and final sounds
   (phonemes) in three-phoneme (CVC) words'; Letters and Sounds (DfES 2007) Phase 1 Aspect 7 into Phase 2. The middle
   vowel is the hardest of the three to isolate (Stahl and Murray 1994). Words are shown by their sounds: d-u-ck has /u/
   in the middle even though it has four letters, and b-oa-t has /oa/, two letters for one sound. Short /e/ and /i/ are
   the pair children mix up most (pen, pin; peg, pig). */
const MDKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: sandwich words; s = the three sounds */
const SANDWICH=[{w:'pig',s:['p','i','g']},{w:'jam',s:['j','a','m']},{w:'bus',s:['b','u','s']}];
/* scene 2: p _ n; vowel tiles and the word each makes */
const FRAME=['p','n'],TILES=['a','e','i','o'],MAKES={a:'pan',e:'pen',i:'pin',o:null},TARGETS=['pan','pen','pin'];
/* scene 3: sort by middle sound; map and mop share the first and last sounds */
const BOXES=['a','o'],CARDS=[['map',0],['mop',1],['cat',0],['dog',1],['jam',0],['pot',1]];
const SAY={pig:'p-i-g',jam:'j-a-m',bus:'b-u-s',pan:'p-a-n',pen:'p-e-n',pin:'p-i-n',map:'m-a-p',mop:'m-o-p',cat:'c-a-t',dog:'d-o-g',pot:'p-o-t',duck:'d-u-ck',boat:'b-oa-t',ship:'sh-i-p',fish:'f-i-sh',peg:'p-e-g',ten:'t-e-n',bed:'b-e-d'};
/* scene 4: middle sound, not middle letter; opts = [shown, tag] */
const LETTERS=[{w:'duck',letters:['d','u','c','k'],boxes:['d','u','ck'],opts:[['u','ok'],['c','letter'],['k','last']]},
 {w:'boat',letters:['b','o','a','t'],boxes:['b','oa','t'],opts:[['oa','ok'],['o and a','two'],['t','last']]},
 {w:'ship',letters:['s','h','i','p'],boxes:['sh','i','p'],opts:[['i','ok'],['h','letter'],['sh','first']]}];
/* scene 5: odd one out by middle sound; odd = index of the picture whose middle differs */
const ODD=[{set:['pig','fish','peg'],odd:2,mid:['i','i','e']},{set:['ten','bed','fish'],odd:2,mid:['e','e','i']},{set:['pen','pig','bed'],odd:1,mid:['e','i','e']}];
const ASKS=[{q:'What is the middle sound in c-a-t?',a:'/a/',o:[['/c/','first'],['/t/','last']]},
 {q:'Change the middle sound of pin to /a/. What word do you get?',a:'pan',o:[['nip','order'],['pin','same']]},
 {q:'Map and mop start and end the same. Are they the same word?',a:'No: the middle sound is different',o:[['Yes: the ends match','same'],['Yes: they both have a p','same']]},
 {q:'Duck has four letters: d, u, c, k. What sound is in the middle?',a:'/u/',o:[['/c/','letter'],['/k/','last']]},
 {q:'Which word has the same middle sound as pig?',a:'fish',o:[['peg','close'],['pot','first']]},
 {q:'Boat is b-oa-t. What is in the middle?',a:'One sound, /oa/',o:[['Two sounds, /o/ and /a/','two'],['/t/','last']]},
 {q:'Is the middle sound of cat the letter name "ay" or the sound /a/?',a:'The sound /a/, as in apple',o:[['The letter name "ay"','name'],['/c/','first']]}];
const INTRO=['A word is like a sandwich: a sound at the top, one in the middle, one at the bottom. Drag the middle to stretch it, or tap Stretch. Then tap the middle sound.',
 'This is p-_-n. Drag a sound into the middle, or use the buttons. Watch the picture change.',
 'Say each word slowly. Drag it to the box for its middle sound, or use the buttons.',
 'Listen, do not count letters. Tap the sound you hear in the middle.',
 'Two pictures have the same middle sound. Tap the odd one out.'];
const ALT=['A picture of a pig and a sandwich made of three sound cards: p, i and g.',
 'The letters p and n with a gap between them, and four sound tiles: a, e, i and o.',
 'Six pictures: map, mop, cat, dog, jam and pot, and two boxes: middle /a/ and middle /o/.',
 'A picture of a duck with its four letters, d, u, c and k, and three sound cards.',
 'Three pictures in a row: a pig, a fish and a peg.'];
const DONE=['The middle is the stretchy sound: /i/ in pig, /a/ in jam, /u/ in bus.','Only the middle sound changed, and each time you made a new word: pan, pen, pin.','Map and mop start and end the same. Only the middle sound puts them in different boxes.','You listened for the middle sound, not the middle letter: /u/, /oa/, /i/.','You heard /e/ and /i/ apart. They are close, so listen with care.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const O=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const R=(g,x,y,w,h,c,r)=>{g.fillStyle=c;path(g,x,y,w,h,r||1);g.fill()};
const T=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill()};
const line=(g,c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* picture k centred on (x,y), about s across */
function pic(g,k,x,y,s){const u=s/10,e=(a,b)=>O(g,x+a*u,y+b*u,.38*u,.38*u,INK);g.save();
 const D={
  pig:()=>{O(g,x,y,3.6*u,3.1*u,'#f9a8d4');T(g,'#f472b6',[[x-2.9*u,y-2*u],[x-2.5*u,y-4*u],[x-1.1*u,y-2.7*u]]);T(g,'#f472b6',[[x+2.9*u,y-2*u],[x+2.5*u,y-4*u],[x+1.1*u,y-2.7*u]]);O(g,x,y+.9*u,1.4*u,1*u,'#ec4899');e(-1.3,-1);e(1.3,-1)},
  jam:()=>{R(g,x-2.8*u,y-2*u,5.6*u,6*u,'#be123c',u);R(g,x-3.2*u,y-3.6*u,6.4*u,1.8*u,'#facc15',.5*u);R(g,x-1.8*u,y-.4*u,3.6*u,2.4*u,'#fff1f2',.4*u)},
  bus:()=>{R(g,x-4.6*u,y-3*u,9.2*u,5.4*u,'#facc15',.8*u);[-3.4,-1,1.4].forEach(d=>R(g,x+d*u,y-2.2*u,1.8*u,1.8*u,'#bfdbfe',.2*u));O(g,x-2.6*u,y+2.6*u,1.1*u,1.1*u,INK);O(g,x+2.6*u,y+2.6*u,1.1*u,1.1*u,INK)},
  pan:()=>{O(g,x-1*u,y,3.4*u,3.4*u,'#57534e');O(g,x-1*u,y,2.6*u,2.6*u,'#a8a29e');R(g,x+2.2*u,y-.6*u,3*u,1.2*u,'#78350f',.5*u)},
  pen:()=>{g.translate(x,y);g.rotate(-.7);R(g,-.9*u,-4.4*u,1.8*u,7*u,'#2563eb',.4*u);T(g,'#cbd5e1',[[-.9*u,2.6*u],[.9*u,2.6*u],[0,4.6*u]]);R(g,.9*u,-4*u,.5*u,3*u,'#1e3a8a')},
  pin:()=>{line(g,'#64748b',.5*u,[[x-3*u,y+3*u],[x+1.4*u,y-1.4*u]]);O(g,x+2*u,y-2*u,1.6*u,1.6*u,'#dc2626')},
  map:()=>{T(g,'#fde68a',[[x-4.4*u,y-3*u],[x-1.5*u,y-2.2*u],[x+1.5*u,y-3*u],[x+4.4*u,y-2.2*u],[x+4.4*u,y+3*u],[x+1.5*u,y+2.2*u],[x-1.5*u,y+3*u],[x-4.4*u,y+2.2*u]]);line(g,'#dc2626',.4*u,[[x-3*u,y+1*u],[x-1*u,y-.6*u],[x+1*u,y+.4*u],[x+2.6*u,y-1*u]]);O(g,x+2.8*u,y-1.2*u,.5*u,.5*u,'#dc2626')},
  mop:()=>{line(g,'#92400e',.6*u,[[x+2*u,y-4.6*u],[x-.2*u,y+1.4*u]]);T(g,'#e2e8f0',[[x-2*u,y+1*u],[x+1.6*u,y+1.6*u],[x+1.4*u,y+4.4*u],[x-2.8*u,y+3.6*u]]);line(g,'#94a3b8',.2*u,[[x-1.4*u,y+1.4*u],[x-2*u,y+3.6*u]])},
  cat:()=>{T(g,'#f97316',[[x-3*u,y-2*u],[x-2.4*u,y-4.4*u],[x-1*u,y-2.8*u]]);T(g,'#f97316',[[x+3*u,y-2*u],[x+2.4*u,y-4.4*u],[x+1*u,y-2.8*u]]);O(g,x,y-.6*u,3.2*u,2.7*u,'#f97316');O(g,x,y+3*u,2.4*u,1.6*u,'#f97316');e(-1.1,-1);e(1.1,-1)},
  dog:()=>{O(g,x,y-.6*u,3*u,2.8*u,'#d97706');O(g,x-3*u,y-.2*u,1*u,2.2*u,'#92400e');O(g,x+3*u,y-.2*u,1*u,2.2*u,'#92400e');O(g,x,y+3*u,2.4*u,1.5*u,'#d97706');e(-1.1,-1.2);e(1.1,-1.2);O(g,x,y+.4*u,.7*u,.5*u,INK)},
  pot:()=>{R(g,x-3.6*u,y-1.6*u,7.2*u,5*u,'#78716c',1.2*u);R(g,x-4.2*u,y-2.6*u,8.4*u,1.4*u,'#a8a29e',.6*u);R(g,x-.7*u,y-3.6*u,1.4*u,1.2*u,'#a8a29e',.4*u);line(g,'#94a3b8',.4*u,[[x-5*u,y-.6*u],[x-3.6*u,y-.6*u]]);line(g,'#94a3b8',.4*u,[[x+3.6*u,y-.6*u],[x+5*u,y-.6*u]])},
  duck:()=>{O(g,x-.6*u,y+1.2*u,3.4*u,2.4*u,'#facc15');O(g,x+2*u,y-2*u,1.8*u,1.8*u,'#facc15');T(g,'#f97316',[[x+3.5*u,y-2.3*u],[x+5.2*u,y-1.7*u],[x+3.5*u,y-1.1*u]]);e(2.3,-2.5)},
  boat:()=>{T(g,'#b45309',[[x-4.4*u,y+1*u],[x+4.4*u,y+1*u],[x+3*u,y+3.4*u],[x-3*u,y+3.4*u]]);R(g,x-.3*u,y-4*u,.6*u,5*u,'#78350f');T(g,'#e2e8f0',[[x+.4*u,y-4*u],[x+3.6*u,y+.4*u],[x+.4*u,y+.4*u]])},
  ship:()=>{T(g,'#1e40af',[[x-4.8*u,y+.6*u],[x+4.8*u,y+.6*u],[x+3.6*u,y+3.4*u],[x-3.6*u,y+3.4*u]]);R(g,x-3*u,y-1.6*u,5.6*u,2.2*u,'#e2e8f0',.4*u);R(g,x-1.4*u,y-3.8*u,1.6*u,2.4*u,'#dc2626',.3*u);R(g,x+.8*u,y-3.4*u,1.6*u,2*u,'#dc2626',.3*u)},
  fish:()=>{O(g,x-.6*u,y,3.4*u,2.2*u,'#0ea5e9');T(g,'#0ea5e9',[[x+2.2*u,y],[x+4.6*u,y-2.2*u],[x+4.6*u,y+2.2*u]]);e(-2.4,-.5)},
  peg:()=>{R(g,x-3.6*u,y-1.1*u,7.2*u,1*u,'#a16207',.3*u);R(g,x-3.6*u,y+.2*u,7.2*u,1*u,'#a16207',.3*u);R(g,x-.8*u,y-1.6*u,1.6*u,3.2*u,'#64748b',.4*u)},
  ten:()=>{R(g,x-4.2*u,y-3*u,8.4*u,6*u,'#7c3aed',u);g.fillStyle='#ffffff';g.font=`800 ${4.4*u}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('10',x,y+.3*u)},
  bed:()=>{R(g,x-4.6*u,y-.4*u,9.2*u,2.4*u,'#2563eb',.5*u);R(g,x-4.6*u,y-3*u,1*u,6*u,'#92400e',.3*u);R(g,x+3.6*u,y-1.2*u,1*u,4.2*u,'#92400e',.3*u);R(g,x-3.4*u,y-1.8*u,2.6*u,1.4*u,'#f1f5f9',.6*u)}};
 if(D[k])D[k]();g.restore()}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,SANDWICH,FRAME,TILES,MAKES,TARGETS,BOXES,CARDS,SAY,LETTERS,ODD,ASKS,INTRO,ALT,DONE,path,wrap,pic}})();
