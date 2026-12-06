/* Data and pictures for flagfloss (Double letters at the end: off, bell, kiss and buzz; English, Phonics & Word
   Reading, ages 4-6). ff, ll, ss and zz are double-letter graphemes: two letters, one sound, so bell is b-e-ll and gets
   one sound button (a bar) under ll. England's National Curriculum, English Appendix 1, Year 1: the /f/, /l/, /s/, /z/
   and /k/ sounds are usually spelt ff, ll, ss, zz and ck if they come straight after a single vowel letter in short
   words; exceptions if, pal, us, bus, yes. After two vowel letters the end sound takes one letter (leaf, wheel, roof).
   Letters and Sounds (DfES 2007) teaches ff, ll and ss in Phase 2 and zz in Phase 3. */
const FFKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',VOW='#c2410c',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: count the sounds; g = graphemes (one sound each) */
const COUNT=[{w:'bell',g:['b','e','ll'],pic:'bell'},{w:'kiss',g:['k','i','ss'],pic:'lips'},{w:'off',g:['o','ff'],pic:'switch'},{w:'buzz',g:['b','u','zz'],pic:'bee'}];
/* scenes 2-4: finish the word; stem + one or two letters; v = vowel letters in the stem; brk = rule breaker */
const ENDS=[{stem:'hi',one:'l',dbl:true,pic:'hill'},{stem:'dre',one:'s',dbl:true,pic:'dress'},{stem:'fi',one:'z',dbl:true,pic:'fizz'},{stem:'cli',one:'f',dbl:true,pic:'cliff'}];
const TWOS=[{stem:'lea',one:'f',dbl:false,pic:'leaf'},{stem:'gla',one:'s',dbl:true,pic:'glass'},{stem:'whee',one:'l',dbl:false,pic:'wheel'},{stem:'roo',one:'f',dbl:false,pic:'roof'}];
const BREAKS=[{stem:'bu',one:'s',dbl:false,pic:'bus',brk:1},{stem:'do',one:'l',dbl:true,pic:'doll'},{stem:'ye',one:'s',dbl:false,pic:'tick',brk:1},{stem:'pu',one:'f',dbl:true,pic:'puff'}];
/* scene 5: Sam's list; fix = the right spelling when Sam got it wrong, why = what the rule says */
const LIST=[{s:'bel',fix:'bell',why:'one vowel letter, e, so ll'},{s:'leaf',why:'two vowel letters, e and a, so one f'},{s:'fiz',fix:'fizz',why:'one vowel letter, i, so zz'},{s:'buss',fix:'bus',why:'bus is a rule breaker: one s'},{s:'wheel',why:'two vowel letters, e and e, so one l'}];
const VOWELS='aeiou';
const ASKS=[{q:'How many sounds are in kiss?',a:'3: k-i-ss',o:[['4: one for each letter','letters'],['2: ki-ss','chunk']]},
 {q:'Which word is spelt right?',a:'bell',o:[['bel','single'],['belll','triple']]},
 {q:'Which word ends with just one l?',a:'wheel',o:[['hill','hill'],['doll','doll']]},
 {q:'Leaf has two vowel letters, e and a, before the f sound. How does it end?',a:'One f: leaf',o:[['Two f\u2019s: leaff','twovow'],['No f: lea','drop']]},
 {q:'Which word breaks the double-letter rule?',a:'bus',o:[['kiss','kiss'],['puff','puff']]},
 {q:'Why does cliff end in ff?',a:'The f sound comes straight after one vowel letter',o:[['Every word ends in a double letter','every'],['ff makes two sounds','twosnd']]},
 {q:'Sam wrote fiz. What should it be?',a:'fizz',o:[['fiss','zs'],['fize','e']]},
 {q:'Which word ends with zz?',a:'buzz',o:[['bus','bus'],['his','his']]}];
const INTRO=['Look at each word. How many sounds can you hear? Tap the number. Two letters that are the same make one sound.',
 'Each word ends with an f, l, s or z sound straight after one vowel letter. Drag one letter or two into the gap, or use the buttons.',
 'Now count the vowel letters before the end sound. Drag one letter or two into the gap.',
 'Some short words break the rule. Drag one letter or two into the gap, and find the rule breakers.',
 'Sam wrote a list. Tap each word Sam got wrong. Some words are right!'];
const ALT=['A word with a picture, and buttons for 2, 3 or 4 sounds.','A picture, a word with a gap at the end, and two letter tiles.','A picture, a word with a gap at the end, and two letter tiles. The vowel letters are coloured.','A picture of a short word with a gap at the end, and two letter tiles.','Sam\u2019s list of five words on lined paper.'];
const DONE=['ff, ll, ss and zz are two letters but one sound: bell is b-e-ll.','After one vowel letter, the end sound is ff, ll, ss or zz: hill, dress, fizz, cliff.','After two vowel letters, use one letter: leaf, wheel, roof. Glass has one vowel letter, so ss.','Most short words follow the rule (doll, puff), but bus and yes break it.','Sam\u2019s fixes: bell and fizz need a double letter; bus breaks the rule, so it has one s.'];
/* challenge replies that name the slip (the lab adds the rest) */
const SLIP={chunk:'Say it slowly: k-i-ss. That is three sounds. The ss at the end is one sound.',triple:'Only two l\u2019s. ll is two letters for one sound; three would be too many.',hill:'Hill has one vowel letter, i, before the l sound, so it ends in ll.',doll:'Doll has one vowel letter, o, before the l sound, so it ends in ll.',drop:'You can hear an f sound at the end of leaf, so it needs an f. Just one, because ea is two vowel letters.',kiss:'Kiss follows the rule: one vowel letter, i, so ss.',puff:'Puff follows the rule: one vowel letter, u, so ff.',every:'Lots of words end in one letter, like leaf, wheel and bus. Double letters come after one vowel letter.',twosnd:'ff is two letters but one sound. Cliff is c-l-i-ff.',zs:'Fizz ends with a /z/ sound, a buzzy sound, so the letters are zz, not ss.',e:'There is no e at the end. Fizz has one vowel letter, i, so it ends in zz.',bus:'Bus ends with an s sound, and it is a rule breaker with one s. Buzz has zz.',his:'His ends in a /z/ sound but is spelt with one s. It is a tricky word. Buzz has zz.'};
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const oval=(g,x,y,rx,ry,a,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
const line=(g,pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
/* one picture about s across, centred on (x,y) */
function pic(g,k,x,y,s,dk){const u=s/20,ink=dk?'#e2e8f0':'#334155';g.save();g.lineCap='round';g.lineJoin='round';
 if(k==='bell'){g.fillStyle='#eab308';g.beginPath();g.moveTo(x-7*u,y+5*u);g.quadraticCurveTo(x-6*u,y-8*u,x,y-8*u);g.quadraticCurveTo(x+6*u,y-8*u,x+7*u,y+5*u);g.closePath();g.fill();g.fillRect(x-8.5*u,y+4*u,17*u,2.4*u);oval(g,x,y+8*u,2*u,2*u,0,'#a16207');oval(g,x,y-9*u,1.6*u,1.6*u,0,'#a16207')}
 if(k==='lips'){g.fillStyle='#e11d48';g.beginPath();g.moveTo(x-9*u,y);g.quadraticCurveTo(x-4*u,y-6*u,x,y-2.5*u);g.quadraticCurveTo(x+4*u,y-6*u,x+9*u,y);g.quadraticCurveTo(x,y+7*u,x-9*u,y);g.fill();line(g,[[x-8*u,y],[x+8*u,y]],'#881337',.8*u)}
 if(k==='switch'){g.fillStyle=dk?'#cbd5e1':'#e2e8f0';path(g,x-6*u,y-9*u,12*u,18*u,2*u);g.fill();g.strokeStyle=ink;g.lineWidth=.8*u;g.stroke();g.fillStyle='#64748b';path(g,x-2.4*u,y-1*u,4.8*u,7*u,1*u);g.fill();g.font=`800 ${4*u}${FONT}`;g.fillStyle=INK;g.textAlign='center';g.fillText('OFF',x,y-4*u)}
 if(k==='bee'){oval(g,x-2*u,y-6*u,4*u,3*u,-.5,'#bae6fd');oval(g,x+2*u,y-6*u,4*u,3*u,.5,'#bae6fd');oval(g,x,y+1*u,8*u,5.5*u,0,'#facc15');[-3,1,5].forEach(d=>{g.fillStyle='#1f2937';g.fillRect(x+(d-1)*u,y-4.6*u,1.8*u,11.2*u)});oval(g,x-8*u,y,1*u,1*u,0,'#1f2937')}
 if(k==='hill'){g.fillStyle='#16a34a';g.beginPath();g.moveTo(x-10*u,y+7*u);g.quadraticCurveTo(x,y-14*u,x+10*u,y+7*u);g.closePath();g.fill();oval(g,x+6*u,y-7*u,2.2*u,2.2*u,0,'#f59e0b')}
 if(k==='dress'){g.fillStyle='#a855f7';g.beginPath();g.moveTo(x-3*u,y-9*u);g.lineTo(x+3*u,y-9*u);g.lineTo(x+4*u,y-2*u);g.lineTo(x+9*u,y+9*u);g.lineTo(x-9*u,y+9*u);g.lineTo(x-4*u,y-2*u);g.closePath();g.fill();g.fillStyle='#7e22ce';g.fillRect(x-4*u,y-3*u,8*u,1.6*u)}
 if(k==='fizz'){g.fillStyle=dk?'#334155':'#e0f2fe';g.beginPath();g.moveTo(x-6*u,y-8*u);g.lineTo(x+6*u,y-8*u);g.lineTo(x+4.5*u,y+9*u);g.lineTo(x-4.5*u,y+9*u);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=.7*u;g.stroke();g.fillStyle='#f97316';g.beginPath();g.moveTo(x-5.5*u,y-3*u);g.lineTo(x+5.5*u,y-3*u);g.lineTo(x+4.5*u,y+9*u);g.lineTo(x-4.5*u,y+9*u);g.fill();[[-2,2],[1,5],[2,-1],[-1,-5],[2,-7],[-3,-9]].forEach(([a,b])=>{g.strokeStyle=dk?'#f8fafc':'#0369a1';g.lineWidth=.5*u;g.beginPath();g.arc(x+a*u,y+b*u,.9*u,0,7);g.stroke()})}
 if(k==='cliff'){g.fillStyle='#2563eb';g.fillRect(x-10*u,y+3*u,20*u,6*u);g.fillStyle='#78716c';g.beginPath();g.moveTo(x-10*u,y+9*u);g.lineTo(x-10*u,y-8*u);g.lineTo(x+2*u,y-8*u);g.lineTo(x+1*u,y-2*u);g.lineTo(x+3*u,y+3*u);g.lineTo(x+1*u,y+9*u);g.closePath();g.fill();g.fillStyle='#22c55e';g.fillRect(x-10*u,y-9*u,12*u,1.6*u)}
 if(k==='leaf'){oval(g,x,y,9*u,5*u,-.6,'#22c55e');line(g,[[x-7*u,y+5*u],[x+6*u,y-4*u]],'#166534',.7*u)}
 if(k==='glass'){g.fillStyle=dk?'#334155':'#e0f2fe';g.beginPath();g.moveTo(x-6*u,y-9*u);g.lineTo(x+6*u,y-9*u);g.lineTo(x+5*u,y+9*u);g.lineTo(x-5*u,y+9*u);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=.8*u;g.stroke();g.fillStyle='#93c5fd';g.fillRect(x-5.4*u,y,10.8*u,8.6*u)}
 if(k==='wheel'){g.strokeStyle=ink;g.lineWidth=2.4*u;g.beginPath();g.arc(x,y,8*u,0,7);g.stroke();g.lineWidth=.8*u;for(let i=0;i<6;i++){const a=i*Math.PI/3;line(g,[[x,y],[x+7*u*Math.cos(a),y+7*u*Math.sin(a)]],ink,.8*u)}oval(g,x,y,1.6*u,1.6*u,0,'#dc2626')}
 if(k==='roof'){g.fillStyle='#fde68a';g.fillRect(x-7*u,y-1*u,14*u,10*u);g.fillStyle='#b91c1c';g.beginPath();g.moveTo(x-10*u,y);g.lineTo(x,y-9*u);g.lineTo(x+10*u,y);g.closePath();g.fill();g.fillStyle='#92400e';g.fillRect(x-1.6*u,y+3*u,3.2*u,6*u)}
 if(k==='bus'){g.fillStyle='#dc2626';path(g,x-10*u,y-7*u,20*u,13*u,2*u);g.fill();g.fillStyle='#bfdbfe';for(let i=0;i<4;i++)g.fillRect(x+(-8.4+i*4.4)*u,y-5*u,3.4*u,4*u);oval(g,x-5.5*u,y+7*u,2.4*u,2.4*u,0,'#1f2937');oval(g,x+5.5*u,y+7*u,2.4*u,2.4*u,0,'#1f2937')}
 if(k==='doll'){oval(g,x,y-5.5*u,3.4*u,3.4*u,0,'#fcd5b5');g.fillStyle='#92400e';g.beginPath();g.arc(x,y-6.2*u,3.6*u,Math.PI,0);g.fill();g.fillStyle='#ec4899';g.beginPath();g.moveTo(x-2.4*u,y-2*u);g.lineTo(x+2.4*u,y-2*u);g.lineTo(x+6*u,y+8*u);g.lineTo(x-6*u,y+8*u);g.closePath();g.fill();line(g,[[x-2*u,y+8*u],[x-2*u,y+10*u]],ink,.9*u);line(g,[[x+2*u,y+8*u],[x+2*u,y+10*u]],ink,.9*u)}
 if(k==='tick'){oval(g,x,y,9*u,9*u,0,'#16a34a');line(g,[[x-4.5*u,y],[x-1*u,y+3.6*u],[x+5*u,y-3.6*u]],'#fff',2*u)}
 if(k==='puff'){[[-4,1,4],[1,-2,4.6],[5,2,3.6],[0,3,4]].forEach(([a,b,r])=>oval(g,x+a*u,y+b*u,r*u,r*.85*u,0,dk?'#cbd5e1':'#94a3b8'));line(g,[[x-10*u,y+7*u],[x-6*u,y+4*u]],ink,.9*u)}
 g.restore()}
/* a word drawn letter by letter from x (left), baseline-centred at y; returns each letter's box. Vowel letters can be coloured. */
function letters(g,word,x,y,px,col,vow){g.font=`800 ${px}${FONT}`;g.textBaseline='middle';g.textAlign='left';const out=[];let cx=x;
 for(const ch of word){const w=g.measureText(ch).width;g.fillStyle=vow&&VOWELS.includes(ch)?vow:col;g.fillText(ch,cx,y);out.push({ch,x:cx,w});cx+=w+px*.06}return out}
/* sound buttons: a dot under a one-letter sound, a bar under a two-letter sound */
function buttons(g,boxes,graph,y,col,px){let i=0;graph.forEach(gr=>{const a=boxes[i],b=boxes[i+gr.length-1];i+=gr.length;if(!a||!b)return;
 if(gr.length===1)oval(g,a.x+a.w/2,y,px*.09,px*.09,0,col);else line(g,[[a.x+a.w*.2,y],[b.x+b.w*.8,y]],col,px*.12)})}
return{SLIP,INK,PALE,OK,BAD,RULE,PICK,VOW,FONT,COUNT,ENDS,TWOS,BREAKS,LIST,VOWELS,ASKS,INTRO,ALT,DONE,path,wrap,oval,line,pic,letters,buttons}})();
