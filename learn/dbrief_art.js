/* Data and pictures for flagdbrief (Simple design problems: needs, criteria and constraints; Science, ages 8-11;
   NGSS 3-5-ETS1-1 "define a simple design problem reflecting a need or a want that includes specified criteria for
   success and constraints on materials, time, or cost"). A design problem starts from a need, not from a solution idea;
   criteria say what a solution must do to count as a success and are written so a test can check them; constraints are
   the limits on making it (materials, time, cost); a design solves the problem only if it meets every criterion and
   stays inside every constraint. The crayon carriers, tokens and minutes are a made-up classroom brief. */
const DBKIT=(()=>{
const INK='#0f172a',SNOW='#f8fafc',GOOD='#15803d',WRONG='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',TYPE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: [card, 0 = a need (the problem), 1 = a solution idea, why] */
const NEEDS=[['Crayons spill out of Mia\u2019s bag',0],['Make a box with a lid',1],['Our class plant dries out at weekends',0],
 ['Buy a robot that waters plants',1],['Pencils roll off the desk',0],['Glue a ridge along the desk edge',1]];
const NBINS=['A need: the problem','An idea: a solution'];
/* scene 2, the crayon carrier brief: [card, 0 = criterion, 1 = constraint, what kind] */
const RULES=[['Holds all 12 crayons',0,'size'],['Use only card, tape and one elastic band',1,'materials'],['No crayons fall out when it is shaken',0,'spill'],
 ['Make it in 20 minutes',1,'time'],['Mia can open it in 5 seconds',0,'open'],['Spend at most 5 tokens',1,'cost']];
const RBINS=['Criteria: what it must do','Constraints: limits on making it'];
/* scene 3: a vague criterion and three rewrites; option 0 can be checked with a test */
const VAGUE=[{say:'It is strong.',test:'count',opts:[['It holds all 12 crayons without bending','ok'],['It is really, really strong','vague'],['It looks strong','looks']]},
 {say:'It does not spill.',test:'shake',opts:[['No crayons fall out when shaken upside down 5 times','ok'],['It hardly ever spills','vague'],['Mia thinks it will not spill','guess']]},
 {say:'It is easy to open.',test:'clock',opts:[['Mia can open it in 5 seconds','ok'],['It opens nicely','vague'],['It has a big lid','idea']]}];
/* scene 4: three crayon carriers and their test results. crit = [holds 12, no spill, opens in 5 s]; cons = [card/tape/band, 20 min, 5 tokens] */
const DESIGNS=[{name:'Metal tin',kind:'tin',crit:[1,1,1],cons:[0,1,0],note:['holds 12','no spill','opens in 3 s','metal, not card','bought: 0 min','8 tokens']},
 {name:'Open card cup',kind:'cup',crit:[1,0,1],cons:[1,1,1],note:['holds 12','4 fell out','opens at once','card and tape','10 min','2 tokens']},
 {name:'Card box with band',kind:'box',crit:[1,1,1],cons:[1,1,1],note:['holds 12','no spill','opens in 4 s','card, tape, band','18 min','4 tokens']}];
const ROWS=['Holds 12','No spill','Opens in 5 s','Card, tape, band','20 min or less','5 tokens or less'];
/* scene 5, a new brief: [card, bin 0 need, 1 criterion, 2 constraint, 3 leave out, slip tag] */
const BRIEF=[['The plant needs water while no one is at school',0,''],['The soil is still damp after 3 days',1,''],['Use only things from the recycling box',2,''],
 ['Use a plastic bottle with holes in the lid',3,'idea'],['No water spills onto the shelf',1,''],['Ready by Friday',2,''],['It works well',3,'vague']];
const BBINS=['Need','Criteria','Constraints','Leave out'];
const ASKS=[{q:'Which one is a criterion for a lunch box?',a:'Keeps a sandwich cool for 4 hours',o:[['Costs at most 3 tokens','swap'],['Made from an old box','swap']]},
 {q:'Which one is a constraint for a paper bridge?',a:'Use only 10 sheets of paper',o:[['Holds a toy car','swap'],['Crosses a 30 cm gap','swap']]},
 {q:'Which criterion can a test check?',a:'Holds 1 kg without bending',o:[['Is really strong','vague'],['Looks nice','vague']]},
 {q:'Design X meets every criterion but takes 2 hours to make. The limit is 1 hour. Does it solve the problem?',a:'No, it breaks a constraint',o:[['Yes, it works best','best'],['Yes, time does not matter','ignore']]},
 {q:'Which one is a problem, not a solution?',a:'Rain drips onto the bike seats',o:[['Build a roof over the bikes','idea'],['Cover the seats with bags','idea']]},
 {q:'Design Y costs 1 token and is quick to make, but water leaks out. Does it solve "carry water without leaking"?',a:'No, it fails a criterion',o:[['Yes, it is cheap and quick','fail'],['Yes, it keeps to the limits','fail']]},
 {q:'Why write the criteria and constraints before you build?',a:'So you can tell if a design solves the problem',o:[['So the design looks good','vague'],['They only matter at the end','ignore']]}];
const INTRO=['A design starts with a need: what is wrong, or what someone wants. An idea for fixing it comes later. Sort the cards.',
 'Criteria say what the design must do to succeed. Constraints are the limits on making it: materials, time and cost. Sort Mia\u2019s brief.',
 'A good criterion can be checked with a test. Swap each fuzzy criterion for one you could test.',
 'A design solves the problem only if it meets every criterion and keeps inside every constraint. Check all three carriers, then pick one.',
 'Now write a whole brief for a new problem. Put each card in its place, and leave out ideas and fuzzy words.'];
const ALT=['Six cards: three needs and three solution ideas. Drag each card to a box, or use the buttons.',
 'Six cards from Mia\u2019s crayon carrier brief to sort into criteria and constraints. Drag a card to a box, or use the buttons.',
 'A fuzzy criterion and three ways to rewrite it. Tap the one a test can check, or use the buttons.',
 'Three crayon carriers. Drag one onto the check board, or use the buttons, to tick it against the brief.',
 'Seven cards for the plant brief and four boxes: need, criteria, constraints and leave out. Drag or use the buttons.'];
const DONE=['A need says what is wrong. Box, robot and ridge are ideas for later.','Criteria are jobs it must do. Card only, 20 minutes and 5 tokens are limits.',
 'Each criterion now names a test: count, shake, time it.','Only the card box meets every criterion and stays inside every limit.','Need, two criteria, two constraints. The idea and the fuzzy words are left out.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,f){g.font=f;const rows=[];let cur='';String(t).split(' ').forEach(word=>{const nx=cur?cur+' '+word:word;if(cur&&g.measureText(nx).width>w){rows.push(cur);cur=word}else cur=nx});if(cur)rows.push(cur);return rows}
/* a crayon standing up, tip at the top */
function crayon(g,x,y,h,col){const w=h*.22;g.fillStyle=col;g.fillRect(x-w/2,y-h*.78,w,h*.78);g.beginPath();g.moveTo(x-w/2,y-h*.78);g.lineTo(x,y-h);g.lineTo(x+w/2,y-h*.78);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x-w/2,y-h*.5,w,h*.08)}
const HUES=['#dc2626','#2563eb','#16a34a','#eab308','#9333ea','#ea580c'];
/* a crayon carrier: tin, cup or box; s = height */
function carrier(g,x,y,s,kind,dark,spill){g.save();g.lineWidth=2;const w=s*.9,base=y;g.strokeStyle=dark?SNOW:INK;
 for(let i=0;i<6;i++)crayon(g,x-w*.34+i*w*.136,base-s*.3,s*.55,HUES[i]);
 if(kind==='tin'){g.fillStyle=dark?'#64748b':'#cbd5e1';rr(g,x-w/2,base-s*.62,w,s*.62,6);g.fill();g.stroke();g.fillStyle=dark?'#94a3b8':'#94a3b8';rr(g,x-w/2-4,base-s*.72,w+8,s*.12,4);g.fill();g.stroke()}
 if(kind==='cup'){g.fillStyle=dark?'#a16207':'#fde68a';g.beginPath();g.moveTo(x-w/2,base-s*.55);g.lineTo(x+w/2,base-s*.55);g.lineTo(x+w*.4,base);g.lineTo(x-w*.4,base);g.closePath();g.fill();g.stroke()}
 if(kind==='box'){g.fillStyle=dark?'#a16207':'#fde68a';rr(g,x-w/2,base-s*.62,w,s*.62,4);g.fill();g.stroke();g.beginPath();g.moveTo(x-w/2,base-s*.62);g.lineTo(x-w/2+w*.12,base-s*.8);g.lineTo(x+w/2+w*.12,base-s*.8);g.lineTo(x+w/2,base-s*.62);g.closePath();g.fill();g.stroke();
  g.strokeStyle=dark?'#f472b6':'#be185d';g.lineWidth=4;g.beginPath();g.moveTo(x+w*.1,base-s*.8);g.lineTo(x+w*.05,base);g.stroke()}
 if(spill){g.save();g.translate(x+w*.42,base-s*.02);g.rotate(1.3);crayon(g,0,0,s*.4,HUES[1]);g.restore();g.save();g.translate(x+w*.56,base+s*.02);g.rotate(1.5);crayon(g,0,0,s*.4,HUES[3]);g.restore()}
 g.restore()}
/* a round token with a number on it */
function token(g,x,y,r,n,dark){g.fillStyle=dark?'#ca8a04':'#facc15';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=dark?'#fde68a':'#a16207';g.lineWidth=2;g.stroke();
 g.fillStyle=INK;g.font=`900 ${Math.round(r*1.1)}${TYPE}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),x,y+1)}
/* the tool a test needs: count (12 crayons), shake (arrows) or clock */
function tool(g,x,y,s,kind,dark){g.save();g.strokeStyle=dark?SNOW:INK;g.fillStyle=dark?SNOW:INK;g.lineWidth=2.5;
 if(kind==='clock'){g.beginPath();g.arc(x,y,s*.4,0,7);g.stroke();g.beginPath();g.moveTo(x,y);g.lineTo(x,y-s*.3);g.moveTo(x,y);g.lineTo(x+s*.2,y);g.stroke();g.font=`800 ${Math.round(s*.22)}${TYPE}`;g.textAlign='center';g.fillText('5 s',x,y+s*.62)}
 if(kind==='shake'){carrier(g,x,y+s*.35,s*.7,'box',dark,false);[[-1,0],[1,0]].forEach(([d])=>{g.beginPath();g.moveTo(x+d*s*.5,y-s*.2);g.quadraticCurveTo(x+d*s*.65,y,x+d*s*.5,y+s*.2);g.stroke()});g.font=`800 ${Math.round(s*.22)}${TYPE}`;g.textAlign='center';g.fillText('\u00d75',x,y-s*.42)}
 if(kind==='count'){for(let i=0;i<12;i++)crayon(g,x-s*.55+i*s*.1,y+s*.35,s*.5,HUES[i%6]);g.font=`800 ${Math.round(s*.22)}${TYPE}`;g.textAlign='center';g.fillText('12',x,y-s*.3)}
 g.restore()}
/* a pot plant with dry or damp soil */
function plant(g,x,y,s,damp,dark){g.save();g.fillStyle='#c2410c';g.beginPath();g.moveTo(x-s*.3,y-s*.4);g.lineTo(x+s*.3,y-s*.4);g.lineTo(x+s*.22,y);g.lineTo(x-s*.22,y);g.closePath();g.fill();
 g.fillStyle=damp?'#3f2a14':'#a8865a';g.fillRect(x-s*.28,y-s*.44,s*.56,s*.06);g.strokeStyle='#15803d';g.lineWidth=3;g.beginPath();g.moveTo(x,y-s*.44);g.lineTo(x,y-s*.9);g.stroke();
 g.fillStyle=damp?'#16a34a':'#a3a35a';[[-1,.62],[1,.74],[-1,.86]].forEach(([d,h])=>{g.beginPath();g.ellipse(x+d*s*.14,y-s*h,s*.14,s*.06,d*.5,0,7);g.fill()});g.restore()}
return{INK,SNOW,GOOD,WRONG,EDGE,SEL,TYPE,NEEDS,NBINS,RULES,RBINS,VAGUE,DESIGNS,ROWS,BRIEF,BBINS,ASKS,INTRO,ALT,DONE,rr,wrap,crayon,carrier,token,tool,plant}})();
