/* Data and drawing helpers for flagsoapbub (Blowing bubbles; Science, Matter & Materials, ages 3-4). Sources: DfE
   Development Matters (2021) Understanding the World 3-4 ('explore how things work', 'talk about the differences between
   materials and changes they notice'); Isenberg and Boys, The Science of Soap Films and Soap Bubbles (1992): soap lowers
   the surface tension and steadies the thin film, so plain water drains and breaks at once; a free bubble pulls into the
   shape with the least skin for the air inside, a sphere, whatever the wand; a dry or sharp object breaks the film, a
   surface wet with solution joins it. The three blow strengths are a teaching model of 'slow and steady', not a measure. */
const DBUB=(()=>{
/* wand outlines as polygons on a unit circle; the circle wand has none */
const star=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.46:1;star.push([r*Math.cos(a),r*Math.sin(a)])}
const SH={circle:null,square:[[-.82,-.82],[.82,-.82],[.82,.82],[-.82,.82]],star};
const WANDS=[{k:'circle',t:'Circle wand'},{k:'square',t:'Square wand'},{k:'star',t:'Star wand'}];
/* distance from the centre to the outline along angle a */
function polyR(a,V){if(!V)return 1;const dx=Math.cos(a),dy=Math.sin(a);for(let j=0;j<V.length;j++){const P=V[j],Q=V[(j+1)%V.length],ex=Q[0]-P[0],ey=Q[1]-P[1],den=dx*ey-dy*ex;
 if(Math.abs(den)<1e-9)continue;const t=(P[0]*ey-P[1]*ex)/den,u=(P[0]*dy-P[1]*dx)/den;if(t>0&&u>=-1e-9&&u<=1+1e-9)return t}return 1}
/* outline that morphs from the wand shape (k=0) to a round bubble (k=1) */
function blob(g,x,y,R,shape,k){const V=SH[shape];g.beginPath();for(let i=0;i<=96;i++){const a=i/96*2*Math.PI,rs=R*polyR(a,V),r=rs+(R-rs)*k,px=x+r*Math.cos(a),py=y+r*Math.sin(a);i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}
const FRIENDS=[{n:'Mia',fix:'soap',has:'Mia dipped her wand in plain water. No bubble.'},{n:'Leo',fix:'gentle',has:'Leo blew a hard puff. Pop!'},{n:'Sam',fix:'wet',has:'Sam caught a bubble with a dry finger. Pop!'}];
const FIXES=[{k:'soap',t:'Add soap to the water'},{k:'gentle',t:'Blow gently and slowly'},{k:'wet',t:'Wet your hand with bubble mix'}];
const QS=[{q:'Which one can make a bubble?',a:'Soapy water',o:[['Plain water','water'],['A dry wand','drywand']]},
 {q:'You blow through a star wand. What shape is the bubble?',a:'Round',o:[['A star','shape'],['A square','shape']]},
 {q:'How do you blow a big bubble?',a:'Gently and slowly',o:[['Hard and fast','hard'],['Do not blow at all','noblow']]},
 {q:'How can you hold a bubble without popping it?',a:'With a hand wet with bubble mix',o:[['With a dry finger','dry'],['With a stick','dry']]},
 {q:'What is inside a bubble?',a:'Air',o:[['Water','fullwater'],['Nothing at all','nothing']]},
 {q:'Leo blows hard and gets lots of tiny bubbles. What should he try?',a:'Blow gently',o:[['Blow even harder','hard'],['Use plain water','water']]}];
const TXT=['Two pots. One has water. One has soapy water. Dip the wand and blow.',
 'Three wands: a circle, a square and a star. Dip one and blow.',
 'Slide to pick how hard to blow. Then blow.',
 'A bubble is floating. Try to catch it on your hand.',
 'Three friends need help. Drag the right fix to each friend.'];
const DESC=['Two pots on a table: water on the left, soapy water on the right. A bubble wand in the middle. Tap a pot to dip the wand, then tap the wand to blow.',
 'A bubble wand dipped in soapy water. Three wand tiles at the bottom: circle, square and star. Tap a tile to blow through that wand.',
 'A bubble wand dipped in soapy water and a slider from gentle to hard. Slide it, then tap the wand to blow.',
 'One bubble floats in the air. Your hand is at the bottom, and it is dry. A pot of bubble mix is on the right. Drag your hand to the bubble.',
 'Three friends whose bubbles went wrong: Mia, Leo and Sam. Three fix cards to drag onto them.'];
const DONE=['Soapy water makes a bubble. Plain water does not.',
 'Every wand made a round bubble.',
 'Gentle and slow made a big bubble.',
 'Your wet hand caught the bubble.',
 'All three friends made bubbles.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
return{SH,WANDS,blob,FRIENDS,FIXES,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap}})();
