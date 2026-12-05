/* Data and pictures for flagselftalk (Talking myself through it (self-talk); Learning to Learn, ages 4-6). Private
   speech used as self-instruction: saying the next step quietly to yourself keeps a job on track (Vygotsky 1934;
   Winsler, Fernyhough and Montero 2009). Helpful self-talk names a step or a check; 'Hurry!' or 'I can't' does not say
   what to do. Children talk to themselves most on a job that is a bit tricky, less on an easy one (Berk 1992). A
   whisper or an inside voice works too, and self-talk moves inside as children grow (Winsler and Naglieri 2003).
   Blocking children's inner speech made their planning worse (Lidstone, Meins and Fernyhough 2010). Handwashing steps
   follow the NHS: wet, soap, rub for 20 seconds, rinse, dry. */
const STKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',RULE='#94a3b8',PICK='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: the sandwich; at each step three things Pip could say: [words, tag]; 'ok' moves the job on */
const SANDWICH=[{layer:'bread',say:[['First, a slice of bread.','ok'],['Hurry, hurry!','hurry'],['La la la, banana!','off']]},
 {layer:'butter',say:[['I am rubbish at this.','cant'],['Next, spread the butter.','ok'],['Hurry, hurry!','hurry']]},
 {layer:'jam',say:[['La la la, banana!','off'],['I can\u2019t do it.','cant'],['Now the jam on top.','ok']]},
 {layer:'lid',say:[['Last, the bread lid. Check: all done?','ok'],['Hurry, hurry!','hurry'],['La la la, banana!','off']]}];
/* scene 2: helps (0) or does not help (1) */
const SORTS=[['First the socks, then the shoes.',0],['Hurry up!',1],['Slow down. Look at the picture.',0],['I can\u2019t do it.',1],['Oops. Try the blue one instead.',0],['Banana, banana!',1]];
const WHY={hurry:'"Hurry!" does not say what to do next. Say the step instead.',off:'Those words are not about the job, so they do not help Pip remember the next step.',cant:'"I can\u2019t" does not say what to do. Say the next step, like "Next, the butter."',
 help:'It helps: it names a step or a check, so you know what to do next.',not:'It does not help: it does not say what to do next.'};
/* scene 3: two jobs; talk = how many things Pip says to himself (more on the tricky one: Berk 1992) */
const JOBS=[{k:'easy',name:'Stack 2 cups',lines:['Cup on cup.']},{k:'tricky',name:'Copy a 5-block pattern',lines:['First red.','Next blue... no, yellow!','Check the picture.','Then blue, then red.']}];
/* scene 4: voices; ok = good for the library */
const VOICES=[{k:'loud',name:'Loud',ok:false},{k:'whisper',name:'Whisper',ok:true},{k:'inside',name:'Inside voice',ok:true}];
const TOWER=['#dc2626','#2563eb','#ca8a04'];
/* scene 5: handwashing steps in order (NHS) */
const WASH=['Wet my hands.','Put on soap.','Rub for 20 seconds.','Rinse the soap off.','Dry my hands.'];
const ASKS=[{q:'Which words help you most while you make a sandwich?',a:'"Next, the butter."',o:[['"Hurry, hurry!"','hurry'],['"La la la, banana!"','off']]},
 {q:'When do people talk to themselves the most?',a:'When a job is a bit tricky',o:[['When a job is very easy','easy'],['Never: it is silly','silly']]},
 {q:'You are in a library. How can you talk yourself through a puzzle?',a:'In a whisper, or in my head',o:[['Very loudly, or it will not work','loud'],['I cannot: talking is not allowed','silly']]},
 {q:'Is talking to yourself silly?',a:'No: it is a thinking tool',o:[['Yes: only babies do it','silly'],['Yes: it makes you slower','silly']]},
 {q:'You keep putting the wrong block on. What could you say to yourself?',a:'"Slow down. Look at the picture."',o:[['"I can\u2019t do it."','cant'],['"Hurry up!"','hurry']]},
 {q:'What does helpful self-talk do?',a:'It says the next step or a check',o:[['It makes you go faster','hurry'],['It has to be loud','loud']]},
 {q:'You wash your hands. What do you say to yourself after "Put on soap"?',a:'"Rub for 20 seconds."',o:[['"Dry my hands."','order'],['"Wet my hands."','order']]}];
const INTRO=['Pip is making a jam sandwich. He stops: what comes next? Tap what Pip should say to himself.',
 'Does it help? Drag each thing Pip says into a box, or tap it and then a box.',
 'Tap each job to watch Pip do it. Count what he says to himself. Then tap the job where he talked most.',
 'Pip is in the library and wants to build a tower. Drag the dial to choose his voice, then tap Build.',
 'Pip talks himself through washing his hands. Drag the step that comes next into his speech bubble, or tap it.'];
const ALT=['Pip, a boy at a table with a plate, bread, butter and jam, and three speech bubbles.',
 'Six speech bubbles to sort and two boxes: Helps me, and Does not help.',
 'Two jobs side by side: stacking two cups, and copying a pattern of five blocks.',
 'Pip in a quiet library with three blocks, and a voice dial: loud, whisper, inside voice.',
 'Pip at a sink with five step cards: wet, soap, rub, rinse, dry.'];
const DONE=['Each time Pip said the next step, he knew what to do. "Hurry!" and "La la la" did not tell him.','Helpful self-talk names a step or a check. "Hurry!" and "I can\u2019t" do not say what to do.','Pip said one thing on the easy job and lots on the tricky one. Self-talk helps most when a job is a bit tricky.','A whisper or an inside voice works just as well, and the library stays quiet.','First, next, then, last: saying the steps in order kept Pip on track.'];
const path=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* Pip from the waist up, head centred at (x,y), head radius r */
function pip(g,x,y,r,mood){g.save();g.fillStyle='#2563eb';path(g,x-r*1.3,y+r*.9,r*2.6,r*2.2,r*.7);g.fill();g.fillStyle='#e0ac80';g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.fillStyle='#3f2a1d';g.beginPath();g.arc(x,y-r*.35,r*.98,Math.PI*1.05,Math.PI*1.95);g.fill();g.fillStyle='#0f172a';[-1,1].forEach(d=>{g.beginPath();g.arc(x+d*r*.36,y+r*.05,r*.11,0,7);g.fill()});
 g.strokeStyle='#0f172a';g.lineWidth=Math.max(1.5,r*.08);g.beginPath();if(mood==='sad')g.arc(x,y+r*.62,r*.3,Math.PI*1.15,Math.PI*1.85);else if(mood==='o'){g.arc(x,y+r*.45,r*.12,0,7)}else g.arc(x,y+r*.3,r*.32,Math.PI*.2,Math.PI*.8);g.stroke();g.restore()}
/* a speech bubble with its tail towards (tx,ty); kind 'say', 'whisper' (dashed) or 'think' (cloud dots) */
function bubble(g,r,tx,ty,kind,fill,line){g.save();g.fillStyle=fill;g.strokeStyle=line;g.lineWidth=kind==='whisper'?2:2.5;if(kind==='whisper')g.setLineDash([6,5]);
 path(g,r.x,r.y,r.w,r.h,14);g.fill();g.stroke();g.setLineDash([]);
 if(kind==='think'){[[.55,5],[.8,3.5]].forEach(([k,s])=>{g.beginPath();g.arc(r.x+r.w/2+(tx-r.x-r.w/2)*k,r.y+r.h+(ty-r.y-r.h)*k,s,0,7);g.fill();g.stroke()})}
 else if(tx!=null){const bx=Math.max(r.x+16,Math.min(r.x+r.w-30,tx));g.beginPath();g.moveTo(bx,r.y+r.h-1);g.lineTo(tx,ty);g.lineTo(bx+14,r.y+r.h-1);g.closePath();g.fill();g.beginPath();g.moveTo(bx,r.y+r.h);g.lineTo(tx,ty);g.lineTo(bx+14,r.y+r.h);g.stroke()}
 g.restore()}
/* a sandwich with n layers (bread, butter, jam, lid) on a plate centred at x, plate top at y */
function sandwich(g,x,y,w,n){g.save();g.fillStyle='#e2e8f0';g.beginPath();g.ellipse(x,y+6,w*.62,10,0,0,7);g.fill();let top=y;
 const L=[['#d6a15c',w*.14],['#fde047',w*.04],['#be123c',w*.05],['#d6a15c',w*.14]];for(let i=0;i<n;i++){const [col,h]=L[i];top-=h;g.fillStyle=col;path(g,x-w/2,top,w,h,Math.min(8,h/2));g.fill()}g.restore()}
/* a stack of n blocks, bottom centre at (x,y), size s */
function blocks(g,x,y,s,cols,n){for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];path(g,x-s/2,y-(i+1)*s,s,s*.94,4);g.fill()}}
return{INK,PALE,OK,BAD,RULE,PICK,FONT,SANDWICH,SORTS,WHY,JOBS,VOICES,TOWER,WASH,ASKS,INTRO,ALT,DONE,path,wrap,pip,bubble,sandwich,blocks}})();
