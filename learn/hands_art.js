/* Data for flaghands (Use your hands to think: gesture as you explain, Learning to Learn, ages 9-10). Scene 1: the V-hand
   grouping gesture on 6 + 3 + 4 = __ + 4 (Goldin-Meadow, Cook and Mitchell 2009, Psychological Science 20(3): ages 9-10
   taught to point a V-hand at 6 + 3 and then at the blank learned more than children taught the words alone). Scene 2: a
   simple model of Goldin-Meadow, Nusbaum, Kelly and Wagner (2001, Psychological Science 12(6)): children about 10 years old
   remembered more words while explaining a sum with hands free than with hands kept still, and the difference showed on
   three-word lists, not one-word lists; the counts are a model, not the real scores. Scene 3: gestures carry size, shape
   and movement. Scene 4: say in words what the hands show (in the 2009 study the gain came through adding the grouping
   idea to speech). Scene 5: trace worked examples with a finger on the page (Hu, Ginns and Bobis 2015, Learning and
   Instruction 35: Year 5 pupils who traced solved more harder new problems; tracing on the paper beat tracing above it).
   Errors on equivalence problems (Perry, Church and Goldin-Meadow 1988; McNeil and Alibali 2005): add all the numbers,
   or add up to the equals sign. */
const HANDKIT=(()=>{
const INK='#0f172a',PALE='#f8fafc',YES='#15803d',NO='#b91c1c',RIM='#94a3b8',FOCUS='#1d4ed8',TYPE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: a + b + c = __ + c */
const SUMS=[[6,3,4],[5,2,7],[8,4,3]];
/* scene 2: words kept in a simple model of the 2001 result: [list length][hands free?] */
const KEPT={1:[1,1],3:[2,3]};
const WORDS=['cat','sun','book'];
/* scene 3: gesture cards and sentences. [gesture, what it shows] and [sentence, gesture index] */
const MOVES=[['Hands held far apart','how long','apart'],['Finger circling round','round and round','circle'],['Flat hand sloping up','a slope','slope'],['Hand chopping down 3 times','equal parts','chop']];
const SAYS=[['\u201cThe fish was this long!\u201d',0],['\u201cThe water swirled down the plughole.\u201d',1],['\u201cThe ramp rises like this.\u201d',2],['\u201cCut the cake into 4 equal pieces.\u201d',3]];
/* scene 4: the hands show one idea; pick the words that match. [hands, said, options [text, right?, reply]] */
const MATCH=[{ico:'v',hands:'V-hand under 6 and 3, then a point at the blank',said:'\u201cI added all the numbers.\u201d',opts:[['\u201cI added 6 and 3 to get 9 for the blank.\u201d',1,'Yes: now your words say what your hands showed. That is when the idea sticks.'],['\u201cI added everything and got 13.\u201d',0,'Your hands grouped only 6 and 3. Adding everything is a different idea, and it gives the wrong answer.'],['\u201cI copied the 4.\u201d',0,'Your hands pointed at 6 and 3, not the 4. Say what the hands showed.']]},
 {ico:'hop',hands:'Three big hops along a number line from 34 to 64',said:'\u201cI counted on in ones.\u201d',opts:[['\u201cI counted on in ones.\u201d',0,'Three big hops are not ones. Your hands showed jumps of ten.'],['\u201cI jumped 3 tens: 44, 54, 64.\u201d',1,'Yes: three hops of ten, from 34 to 64. Words and hands agree.'],['\u201cI added 34 and 64.\u201d',0,'The hands hopped from 34 to 64. They did not add the two numbers.']]},
 {ico:'chop',hands:'Hand chopping a bar into 4 equal parts',said:'\u201cEach part is a half.\u201d',opts:[['\u201cEach part is a half.\u201d',0,'4 equal parts, not 2. Count the chops your hand made.'],['\u201cIt has 4 parts, so it is bigger.\u201d',0,'More parts means smaller parts. Say what each part is.'],['\u201cEach part is a quarter.\u201d',1,'Yes: 4 equal parts, so each part is one quarter.']]}];
/* scene 5: worked examples; each part [text, highlighted?] in reading order; trace the highlighted ones in order */
const WORKED=[{rows:[['3 + 4 \u00d7 2',0],['4 \u00d7 2 = 8',1],['3 + 8',1],['= 11',1]],rule:'Multiply before you add.'},
 {rows:[['20 \u2212 6 \u00f7 2',0],['6 \u00f7 2 = 3',1],['20 \u2212 3',1],['= 17',1]],rule:'Divide before you subtract.'}];
const ASKS=[{q:'6 + 3 + 4 = __ + 4. Where does the V-hand go?',a:'Under the 6 and the 3',o:[['Under the 3 and the 4','pair'],['Under all three numbers','addall']]},
 {q:'5 + 2 + 7 = __ + 7. What goes in the blank?',a:'7',o:[['14','toequal'],['21','addall']]},
 {q:'Children explained a sum while holding words in mind. What happened when they kept their hands still?',a:'They remembered fewer words',o:[['They remembered more words','still'],['It made no difference at all','same']]},
 {q:'When did free hands help memory most in that study?',a:'With 3 words to remember, not 1',o:[['With only 1 word to remember','short'],['Never: hands make no difference','same']]},
 {q:'Your hands grouped 8 and 4 in 8 + 4 + 3 = __ + 3. What should you say?',a:'\u201cI added 8 and 4 to get 12 for the blank.\u201d',o:[['\u201cI added all the numbers.\u201d','addall'],['Nothing: the hands are enough','words']]},
 {q:'What is the best way to study a worked example?',a:'Trace its key parts with a finger, on the page',o:[['Trace it in the air above the page','air'],['Read it with your hands in your lap','still']]},
 {q:'Does any hand movement help you learn?',a:'No: the hands must point at the right parts',o:[['Yes: just wave your hands','any'],['Yes: hands do the thinking for you','any']]}];
const SLIP={pair:'3 + 4 makes 7, and 7 + 4 is 11, not 13. Group the two numbers that are not on the other side.',
 addall:'Adding every number is the most common slip. The blank plus 4 must equal 6 + 3 + 4, so the blank is just 6 + 3.',
 toequal:'14 is everything up to the equals sign. But the blank still has + 7 after it, so the blank must be 5 + 2.',
 still:'In the study, children who kept their hands still remembered fewer words, not more. Free hands share the load.',
 same:'It did make a difference: more words were remembered with hands free, mainly on the longer lists.',
 short:'With only 1 word there was little to remember, so hands made little difference. It helped most with 3 words.',
 words:'Say it too. In the study, children learned most when they put the idea their hands showed into words.',
 air:'Tracing above the page helped less than tracing on it. Touch the page and follow the key parts.',
 any:'Waving does not teach. The V-hand helped when it grouped the right numbers; pointing at the wrong ones taught less.'};
const INTRO=['Point with a V of two fingers at the two numbers that make the blank, then point at the blank. Drag the V-hand under two numbers, or tap the buttons.',
 'Children explained a sum while holding words in mind. Choose the list length and the hands, then run it. Try all four.',
 'Hands can show what words find hard to say. Drag each gesture onto the sentence it fits, or tap a gesture and then a sentence.',
 'Here the hands show one idea and the words say another. Pick the words that match the hands.',
 'Trace each worked example with your finger: drag across the highlighted parts in order, or tap the buttons.'];
const ALT=['A sum with a blank, such as 6 + 3 + 4 = blank + 4, and a V-hand to drag under two numbers.','A child explaining a sum, switches for list length and hands, and a table of words remembered.',
 'Four gesture cards and four sentences to match them to.','A pair of hands showing an idea, a speech bubble, and three choices of words.','A worked example with highlighted parts to trace in order.'];
const DONE=['Group the two numbers that are not on the other side, then point at the blank. Your hands found 9, 7 and 12.','Free hands helped most when there was more to remember. These counts model the 2001 study; they are not its real scores.',
 'Gestures show size, shape and movement, so they carry ideas words leave out.','Say what your hands show. Words and hands together make the idea stick.',
 'Tracing the key parts on the page, in order, helps you see how an example works.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function split(g,t,w,font){g.font=font;const out=[];let cur='';for(const wd of String(t).split(' ')){const s=cur?cur+' '+wd:wd;if(cur&&g.measureText(s).width>w){out.push(cur);cur=wd}else cur=s}if(cur)out.push(cur);return out}
/* a simple V-hand: palm with two raised fingers */
function vhand(g,x,y,s,col){g.save();g.translate(x,y);g.fillStyle=col;g.strokeStyle='#0f172a';g.lineWidth=1.5;rr(g,-s*.35,0,s*.7,s*.6,s*.15);g.fill();g.stroke();
 [[-.22,-.15],[.08,.15]].forEach(([a,b])=>{g.save();g.rotate(a+b*0);g.beginPath();rr(g,(a<0?-.3:.05)*s,-s*.75,s*.22,s*.8,s*.1);g.fill();g.stroke();g.restore()});g.restore()}
function finger(g,x,y,s,col){g.save();g.translate(x,y);g.fillStyle=col;g.strokeStyle='#0f172a';g.lineWidth=1.5;rr(g,-s*.3,0,s*.6,s*.55,s*.14);g.fill();g.stroke();rr(g,-s*.1,-s*.7,s*.2,s*.75,s*.1);g.fill();g.stroke();g.restore()}
/* small pictures of each gesture: apart, circle, slope, chop, hop, v */
function glyph(g,kind,x,y,s,ink,hand){g.save();g.translate(x,y);g.strokeStyle=ink;g.fillStyle=hand;g.lineWidth=Math.max(2,s*.07);g.lineCap='round';g.lineJoin='round';
 const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),h=s*.14;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(a-.5),y2-h*Math.sin(a-.5));g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(a+.5),y2-h*Math.sin(a+.5));g.stroke()};
 if(kind==='v')vhand(g,0,s*.05,s*.8,hand);
 if(kind==='apart'){[-1,1].forEach(d=>{rr(g,d*s*.42-s*.08,-s*.28,s*.16,s*.5,s*.06);g.fill();g.stroke()});arrow(-s*.2,0,-s*.32,0);arrow(s*.2,0,s*.32,0);g.beginPath();g.moveTo(-s*.2,0);g.lineTo(s*.2,0);g.stroke()}
 if(kind==='circle'){g.beginPath();g.arc(0,0,s*.32,-.3,4.4);g.stroke();arrow(s*.3*Math.cos(4.2),s*.3*Math.sin(4.2),s*.32*Math.cos(4.5),s*.32*Math.sin(4.5));g.beginPath();g.arc(0,0,s*.07,0,7);g.fill()}
 if(kind==='slope'){g.beginPath();g.moveTo(-s*.4,s*.3);g.lineTo(s*.4,-s*.3);g.stroke();g.save();g.rotate(-.64);rr(g,-s*.25,-s*.16,s*.5,s*.14,s*.05);g.fill();g.stroke();g.restore()}
 if(kind==='chop'){rr(g,-s*.44,-s*.1,s*.88,s*.24,s*.04);g.stroke();[-.22,0,.22].forEach(k=>{g.beginPath();g.moveTo(k*s,-s*.32);g.lineTo(k*s,s*.2);g.stroke()})}
 if(kind==='hop'){g.beginPath();g.moveTo(-s*.45,s*.25);g.lineTo(s*.45,s*.25);g.stroke();[-.45,-.15,.15].forEach(k=>{g.beginPath();g.arc(k*s+s*.15,s*.25,s*.15,Math.PI,0);g.stroke()})}
 g.restore()}
return{INK,PALE,YES,NO,RIM,FOCUS,TYPE,SUMS,KEPT,WORDS,MOVES,SAYS,MATCH,WORKED,ASKS,SLIP,INTRO,ALT,DONE,rr,split,vhand,finger,glyph}})();
