/* Data and pictures for flagsndword (Sound words: buzz, splash and pop; English, ages 4-5). Some words copy the sound
   they name (onomatopoeia); a sound word is not a naming word; a loud sound gets a big word and a quiet sound a small
   one; other languages copy the same sound with different words (a dog's bark: woof in English, guau in Spanish, wan wan
   in Japanese, wau wau in German); sound words bring a story to life read aloud. Assaneo, Nichols and Trevisan 2011;
   Imai et al. 2008; Laing 2019; Rosen and Oxenbury 1989. The walk story in scene 5 is made up for the lab. */
const SWKIT=(()=>{
const INK='#0f172a',CHALK='#f8fafc',YES='#15803d',NO='#b91c1c',LINE='#94a3b8',BLUE='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [thing, its sound word, picture] */
const PAIRS=[['bee','buzz','bee'],['balloon','pop','balloon'],['clock','tick-tock','clock'],['tap','drip','drop']];
/* scene 2: [card, 0 = names a thing, 1 = copies a sound, its partner] */
const KINDS=[['duck',0,'quack'],['quack',1,'duck'],['drum',0,'boom'],['boom',1,'drum'],['snake',0,'hiss'],['hiss',1,'snake']];
const KBINS=['Names a thing','Copies a sound'];
/* scene 3: [picture, label, big?, loud word, quiet word] */
const SIZES=[['bigdrum','A big drum',1,'BOOM','tap'],['drop','A tap drips',0,'SPLASH','drip'],['wave','A big wave hits the rocks',1,'SPLASH','drip'],['bell','A tiny bell',0,'DONG','ting']];
/* scene 4: [place, word for a dog's bark, shirt colour] */
const WORLD=[['England','woof','#2563eb'],['Spain','guau','#dc2626'],['Japan','wan wan','#7c3aed'],['Germany','wau wau','#0f766e']];
const WOPTS=[['All of them: each one copies the bark','ok'],['Only woof is right','lang'],['Dogs in each place bark differently','dogs']];
/* scene 5, a walk story: [place, the sound word that fits, picture] */
const WALK=[['Long grass','swish','grass'],['A river','splash','river'],['Thick mud','squelch','mud'],['An old door','creak','door']];
const ASKS=[{q:'Which one is a sound word?',a:'splash',o:[['water','name'],['puddle','name']]},
 {q:'A balloon bursts. What sound word fits?',a:'pop',o:[['buzz','match'],['moo','match']]},
 {q:'A giant stamps his big feet. Which word fits?',a:'STOMP',o:[['tip','size'],['tap','size']]},
 {q:'In Japan, people say a dog goes wan wan. Is that wrong?',a:'No, it copies the same bark',o:[['Yes, dogs say woof','lang'],['Yes, dogs in Japan bark differently','dogs']]},
 {q:'Which word copies the sound a snake makes?',a:'hiss',o:[['snake','name'],['quack','match']]},
 {q:'A tiny mouse is in the house. Which word fits?',a:'squeak',o:[['ROAR','size'],['mouse','name']]},
 {q:'Why is BOOM in big letters in the book?',a:'It is a loud sound',o:[['It is a long word','size'],['It is the name of a thing','name']]}];
const INTRO=['Some words copy a sound. A bee goes buzz. Put each sound word on the thing that makes it.',
 'Duck is the name of a thing. Quack is the sound it makes. Sort the words.',
 'A loud sound gets a big word. A quiet sound gets a small word. Pick the word that fits.',
 'Children all over the world copy a dog\u2019s bark. Tap each child to hear their word.',
 'Sound words make a story fun to read out loud. Put a sound word in each part of the walk.'];
const ALT=['Four pictures: a bee, a balloon, a clock and a dripping tap, and four sound words. Drag a word onto a picture, or use the buttons.',
 'Six word cards to sort: words that name a thing and words that copy a sound. Drag a card to a box, or use the buttons.',
 'A picture and two words, one big and loud, one small and quiet. Tap the word that fits, or use the buttons.',
 'Four children from England, Spain, Japan and Germany. Tap a child to see their word for a dog\u2019s bark, or use the buttons.',
 'Four parts of a walk: long grass, a river, thick mud and an old door, with four sound words. Drag a word to each part, or use the buttons.'];
const DONE=['Buzz, pop, tick-tock, drip: each word sounds like the thing.','Duck, drum and snake name things. Quack, boom and hiss copy sounds.',
 'Big sound, big word: BOOM, SPLASH. Small sound, small word: drip, ting.','Woof, guau, wan wan, wau wau: four words for one bark. They are all right.','Swish, splash, squelch, creak. Now read it out loud!'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function split(g,t,w,f){g.font=f;const out=[];let row='';String(t).split(' ').forEach(p=>{const n=row?row+' '+p:p;if(row&&g.measureText(n).width>w){out.push(row);row=p}else row=n});if(row)out.push(row);return out}
/* a picture of one thing, centred on (x,y), about s across */
function pic(g,x,y,s,kind,dark){g.save();g.lineWidth=Math.max(2,s*.03);g.strokeStyle=dark?CHALK:INK;g.lineJoin='round';
 if(kind==='bee'){g.fillStyle='#e0f2fe';g.beginPath();g.ellipse(x-s*.08,y-s*.22,s*.14,s*.1,-.5,0,7);g.ellipse(x+s*.1,y-s*.22,s*.14,s*.1,.5,0,7);g.fill();g.stroke();
  g.fillStyle='#facc15';g.beginPath();g.ellipse(x,y,s*.3,s*.2,0,0,7);g.fill();g.stroke();g.fillStyle=INK;[-.08,.08].forEach(d=>g.fillRect(x+d*s-s*.03,y-s*.19,s*.06,s*.38));g.beginPath();g.arc(x+s*.22,y-s*.04,s*.03,0,7);g.fill()}
 if(kind==='balloon'){g.fillStyle='#ef4444';g.beginPath();g.ellipse(x,y-s*.1,s*.26,s*.32,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(x,y+s*.22);g.quadraticCurveTo(x-s*.1,y+s*.34,x+s*.04,y+s*.46);g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(x-s*.1,y-s*.22,s*.05,s*.09,-.4,0,7);g.fill()}
 if(kind==='clock'){g.fillStyle=dark?'#334155':'#ffffff';g.beginPath();g.arc(x,y,s*.36,0,7);g.fill();g.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(x+Math.cos(a)*s*.29,y+Math.sin(a)*s*.29);g.lineTo(x+Math.cos(a)*s*.33,y+Math.sin(a)*s*.33);g.stroke()}
  g.beginPath();g.moveTo(x,y);g.lineTo(x,y-s*.24);g.moveTo(x,y);g.lineTo(x+s*.16,y+s*.06);g.stroke()}
 if(kind==='drop'){g.fillStyle='#94a3b8';g.fillRect(x-s*.36,y-s*.36,s*.4,s*.1);g.fillRect(x-s*.02,y-s*.36,s*.1,s*.2);g.strokeRect(x-s*.36,y-s*.36,s*.4,s*.1);
  g.fillStyle='#38bdf8';[[.03,-.02,.07],[.03,.2,.05]].forEach(([dx,dy,r])=>{g.beginPath();g.moveTo(x+dx*s,y+dy*s-r*s*1.6);g.quadraticCurveTo(x+dx*s+r*s*1.2,y+dy*s+r*s*.4,x+dx*s,y+dy*s+r*s);g.quadraticCurveTo(x+dx*s-r*s*1.2,y+dy*s+r*s*.4,x+dx*s,y+dy*s-r*s*1.6);g.fill()})}
 if(kind==='bigdrum'||kind==='smalldrum'){const k=kind==='bigdrum'?1:.55;g.fillStyle='#dc2626';g.fillRect(x-s*.34*k,y-s*.18*k,s*.68*k,s*.42*k);g.strokeRect(x-s*.34*k,y-s*.18*k,s*.68*k,s*.42*k);g.fillStyle=dark?'#e2e8f0':'#fef3c7';g.beginPath();g.ellipse(x,y-s*.18*k,s*.34*k,s*.1*k,0,0,7);g.fill();g.stroke()}
 if(kind==='wave'){g.fillStyle='#57534e';g.beginPath();g.moveTo(x+s*.1,y+s*.35);g.lineTo(x+s*.22,y-s*.05);g.lineTo(x+s*.42,y+s*.35);g.fill();g.fillStyle='#0284c7';g.beginPath();g.moveTo(x-s*.45,y+s*.35);g.quadraticCurveTo(x-s*.3,y-s*.4,x+s*.12,y-s*.2);g.quadraticCurveTo(x-s*.1,y-s*.1,x-s*.05,y+s*.35);g.closePath();g.fill();g.stroke();
  g.fillStyle='#e0f2fe';[[.1,-.24],[.2,-.3],[.16,-.14]].forEach(([dx,dy])=>{g.beginPath();g.arc(x+dx*s,y+dy*s,s*.04,0,7);g.fill()})}
 if(kind==='bell'){g.fillStyle='#eab308';g.beginPath();g.moveTo(x-s*.16,y+s*.12);g.quadraticCurveTo(x-s*.14,y-s*.2,x,y-s*.22);g.quadraticCurveTo(x+s*.14,y-s*.2,x+s*.16,y+s*.12);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(x,y+s*.15,s*.04,0,7);g.fill();g.stroke()}
 if(kind==='grass'){g.strokeStyle='#16a34a';g.lineWidth=Math.max(3,s*.04);for(let i=0;i<9;i++){const bx=x-s*.36+i*s*.09;g.beginPath();g.moveTo(bx,y+s*.3);g.quadraticCurveTo(bx+s*.05,y-s*.05,bx+(i%2?s*.08:-s*.04),y-s*.3);g.stroke()}}
 if(kind==='river'){g.fillStyle='#0ea5e9';g.beginPath();g.moveTo(x-s*.42,y-s*.1);g.quadraticCurveTo(x,y-s*.3,x+s*.42,y-s*.1);g.lineTo(x+s*.42,y+s*.25);g.quadraticCurveTo(x,y+s*.05,x-s*.42,y+s*.25);g.closePath();g.fill();g.strokeStyle='#e0f2fe';g.beginPath();g.moveTo(x-s*.2,y);g.quadraticCurveTo(x-s*.1,y-s*.05,x,y);g.moveTo(x+s*.05,y+s*.08);g.quadraticCurveTo(x+s*.15,y+s*.03,x+s*.25,y+s*.08);g.stroke()}
 if(kind==='mud'){g.fillStyle='#78350f';g.beginPath();g.ellipse(x,y+s*.12,s*.42,s*.18,0,0,7);g.fill();g.fillStyle='#451a03';[[-.18,.1],[.05,.16],[.2,.06]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(x+dx*s,y+dy*s,s*.06,s*.035,0,0,7);g.fill()});
  g.fillStyle='#1d4ed8';g.fillRect(x-s*.06,y-s*.3,s*.12,s*.34);g.fillRect(x-s*.06,y-s*.02,s*.2,s*.08)}
 if(kind==='door'){g.fillStyle='#92400e';rr(g,x-s*.2,y-s*.38,s*.4,s*.72,s*.04);g.fill();g.stroke();g.strokeStyle=dark?'#fde68a':'#451a03';[-.2,.02,.24].forEach(dy=>{g.beginPath();g.moveTo(x-s*.16,y+dy*s);g.lineTo(x+s*.16,y+dy*s);g.stroke()});g.fillStyle='#facc15';g.beginPath();g.arc(x+s*.12,y,s*.03,0,7);g.fill()}
 g.restore()}
/* a child with a shirt colour, centred on (x,y = feet) */
function kid(g,x,y,s,shirt){g.save();g.fillStyle='#d6a374';g.beginPath();g.arc(x,y-s*.78,s*.15,0,7);g.fill();g.fillStyle='#3f2a14';g.beginPath();g.arc(x,y-s*.83,s*.15,Math.PI,0);g.fill();
 g.fillStyle=shirt;rr(g,x-s*.17,y-s*.6,s*.34,s*.36,s*.06);g.fill();g.fillStyle='#334155';g.fillRect(x-s*.14,y-s*.26,s*.11,s*.26);g.fillRect(x+s*.03,y-s*.26,s*.11,s*.26);
 g.fillStyle=INK;g.beginPath();g.arc(x-s*.05,y-s*.79,s*.02,0,7);g.arc(x+s*.05,y-s*.79,s*.02,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(x,y-s*.75,s*.05,.3,2.8);g.stroke();g.restore()}
/* a small dog, facing right */
function dog(g,x,y,s,dark){g.save();g.fillStyle='#a16207';g.beginPath();g.ellipse(x,y-s*.25,s*.3,s*.15,0,0,7);g.fill();g.beginPath();g.arc(x+s*.3,y-s*.42,s*.13,0,7);g.fill();
 g.fillStyle='#713f12';g.beginPath();g.ellipse(x+s*.24,y-s*.5,s*.05,s*.1,-.4,0,7);g.fill();[-.2,-.08,.12,.22].forEach(dx=>g.fillRect(x+dx*s,y-s*.15,s*.06,s*.15));
 g.fillStyle=INK;g.beginPath();g.arc(x+s*.34,y-s*.45,s*.02,0,7);g.arc(x+s*.43,y-s*.4,s*.03,0,7);g.fill();g.strokeStyle='#a16207';g.lineWidth=4;g.beginPath();g.moveTo(x-s*.28,y-s*.3);g.lineTo(x-s*.4,y-s*.45);g.stroke();g.restore()}
return{INK,CHALK,YES,NO,LINE,BLUE,FACE,PAIRS,KINDS,KBINS,SIZES,WORLD,WOPTS,WALK,ASKS,INTRO,ALT,DONE,rr,split,pic,kid,dog}})();
