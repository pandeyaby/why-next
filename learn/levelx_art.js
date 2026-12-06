/* Data and pictures for flaglevelx (Railways and level crossings: wait until the lights stop; Personal & Social, ages
   6-7). UK Highway Code Rule 34 (pedestrians must not cross when the red lights show, an alarm sounds or barriers are
   lowering; the alarm tone may change if another train is coming; no lights: stop, look both ways and listen) and Rule
   293 (if a train passes and the red lights keep flashing, wait: another train is coming); DfT 'Know your traffic signs'
   (when the barriers rise, do not go until the signals go out); Network Rail footpath crossing guide 2025 and 'No Second
   Chances' 2026 (never assume it is safe because a train has passed; trains cannot swerve and take about a mile to stop
   at 80 mph; live rails are always on); Highway Code stopping distances (a car at 30 mph: 23 m, about six car lengths). */
const LXKIT=(()=>{
const INK='#0f172a',CHALK='#f1f5f9',YES='#15803d',NO='#b91c1c',LINE='#64748b',BLUE='#1d4ed8',FACE='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 1: three places to cross the railway on the way to the park; 'ok' is the level crossing */
const ROUTES=[['Over the track by the trees','short'],['At the level crossing','ok'],['Walk along the track','along']];
/* scene 2: four pictures of the crossing. st: amber, red (flashing), bar (0 up .. 1 down), train; want: 0 cross, 1 wait */
const LOOKS=[{say:'Yellow light on. No red lights yet.',st:{amber:1,red:0,bar:0},want:1,tag:'amber'},
 {say:'Lights off. Barriers all the way up. No alarm.',st:{amber:0,red:0,bar:0},want:0,tag:'over'},
 {say:'Red lights flash. The alarm rings. The barriers are coming down.',st:{amber:0,red:1,bar:.5},want:1,tag:'beat'},
 {say:'Barriers down. Red lights flash. You cannot see a train.',st:{amber:0,red:1,bar:1},want:1,tag:'unseen'}];
const CHOICE=['Cross','Wait'];
/* scene 5: [card, 0 safe / 1 not safe, reason when it goes in the wrong box] */
const CARDS=[['Wait behind the line while the lights flash',0,'Waiting behind the line is the safe thing to do.'],
 ['Go round the barrier when it is down',1,'round'],
 ['Play near the track',1,'play'],
 ['Cross when the lights are off and the barriers are up',0,'Lights off and barriers up: now you can cross, with your grown-up.'],
 ['Get a ball that rolled onto the track',1,'ball'],
 ['No lights? Stop, look both ways and listen',0,'With no lights, you stop, look both ways and listen, with your grown-up.']];
const BINS=['Safe','Not safe'];
const ASKS=[{q:'You want to get to the other side of the railway. Where do you cross?',a:'At a level crossing or a bridge',o:[['Anywhere the track looks empty','short'],['Walk along the track to the next road','along']]},
 {q:'A yellow light comes on at the crossing. What do you do?',a:'Stop and wait behind the line',o:[['Run across before the red lights','amber'],['Cross slowly','amber']]},
 {q:'The barriers are coming down. What do you do?',a:'Stop and wait',o:[['Run under them quickly','beat'],['Cross if I am fast','beat']]},
 {q:'A train has just gone by, but the red lights are still flashing. What does that mean?',a:'Another train is coming, so wait',o:[['The lights are broken, so cross','gone'],['The train has gone, so cross','gone']]},
 {q:'The barriers are going up, but the red lights still flash. Can you cross?',a:'No, wait until the lights go off',o:[['Yes, the barriers are moving','rising'],['Yes, duck under them','rising']]},
 {q:'The barriers are down, but you cannot see or hear a train. What do you do?',a:'Wait: trains can be quiet and fast',o:[['Go round the barrier','round'],['Cross, there is no train','unseen']]},
 {q:'Why can a train not stop for you, like a car can?',a:'It is heavy and needs a very long way to stop',o:[['It can, trains stop quickly','stop'],['It can swerve round you','swerve']]},
 {q:'Your ball rolls onto the track. What do you do?',a:'Leave it and tell a grown-up',o:[['Run and get it quickly','ball'],['Climb down when no train is there','ball']]},
 {q:'There are no lights, barriers or alarm at the crossing. What do you do?',a:'Stop, look both ways and listen, with a grown-up',o:[['Just walk over','nolight'],['Look one way only','nolight']]}];
const INTRO=['Sam and Dad want to get to the park on the other side of the railway. Drag Sam to a place to cross, or tap one.',
 'Look at each picture of the crossing. Is it time to cross, or to wait? Tap your answer, or drag Sam over the line to cross.',
 'A train goes by. Watch the lights. Choose cross or wait each time.',
 'Brake the car. Then brake the train. Watch how far each one goes before it stops.',
 'Safe or not safe near the railway? Put each card in a box.'];
const ALT=['A map with a railway across it, Sam and Dad at the bottom, the park at the top and three places to cross.',
 'A level crossing with lights, an alarm and two barriers, and Sam waiting behind the white line.',
 'A level crossing with flashing red lights and lowered barriers, with Sam waiting behind the line.',
 'A road with a car and a railway with a train, both heading for a crossing.',
 'Six cards about the railway and two boxes: safe and not safe.'];
const DONE=['Cross the railway only at a level crossing, never on the track itself.',
 'Yellow or red lights, an alarm or moving barriers all mean: stop and wait behind the line.',
 'A train went by but the lights kept flashing: another train came. Cross only when the lights are off and the barriers are up.',
 'The car stopped in about six car lengths. The train needed far more, about a mile. It cannot swerve.',
 'Stay off the track, never go round a barrier, and with no lights: stop, look both ways and listen.'];
const rr=(g,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,font){g.font=font;const out=[];let cur='';for(const word of String(t).split(' ')){const s=cur?cur+' '+word:word;if(cur&&g.measureText(s).width>w){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const line=(g,c,w,pts)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};
/* a railway running left to right with its middle at y, from x0 to x1 */
function track(g,x0,x1,y,s,dark){const gap=s*.32;g.fillStyle=dark?'#57534e':'#a8a29e';g.fillRect(x0,y-s*.42,x1-x0,s*.84);
 for(let x=x0+4;x<x1;x+=s*.36){g.fillStyle=dark?'#78350f':'#92400e';g.fillRect(x,y-s*.38,s*.16,s*.76)}
 line(g,dark?'#cbd5e1':'#475569',Math.max(2,s*.07),[[x0,y-gap],[x1,y-gap]]);line(g,dark?'#cbd5e1':'#475569',Math.max(2,s*.07),[[x0,y+gap],[x1,y+gap]])}
/* a person standing with feet at (x,y), height s; big = a grown-up */
function person(g,x,y,s,shirt,big){const u=s/10,hy=y-8.4*u;line(g,'#334155',1.1*u,[[x-.8*u,y-4*u],[x-.9*u,y]]);line(g,'#334155',1.1*u,[[x+.8*u,y-4*u],[x+.9*u,y]]);
 g.fillStyle=shirt;rr(g,x-2*u,hy+1.5*u,4*u,4.4*u,1.1*u);g.fill();line(g,shirt,.9*u,[[x-1.8*u,hy+2.3*u],[x-2.7*u,hy+5.6*u]]);line(g,shirt,.9*u,[[x+1.8*u,hy+2.3*u],[x+2.7*u,hy+5.6*u]]);
 disc(g,x,hy,1.6*u,'#e0ac7e');disc(g,x,hy-1.1*u,1.25*u,big?'#1c1917':'#7c2d12');disc(g,x-.55*u,hy,.22*u,INK);disc(g,x+.55*u,hy,.22*u,INK)}
/* a train whose nose is at x (facing dir 1 right / -1 left), on a track at y, carriage height h */
function train(g,x,y,h,dir,n,col){const L=h*2.6;for(let k=0;k<n;k++){const x0=dir>0?x-(k+1)*(L+6):x+k*(L+6);g.fillStyle=col||'#dc2626';rr(g,x0,y-h-h*.18,L,h,h*.18);g.fill();
  g.fillStyle='#e0f2fe';for(let w=0;w<3;w++)rr(g,x0+L*.1+w*L*.3,y-h*.95,L*.2,h*.36,3),g.fill();disc(g,x0+L*.2,y-h*.12,h*.12,'#1f2937');disc(g,x0+L*.8,y-h*.12,h*.12,'#1f2937')}
 g.fillStyle='#fbbf24';rr(g,dir>0?x-h*.3:x+h*.1,y-h*.6,h*.2,h*.2,3);g.fill()}
/* a car whose nose is at x on a road at y */
function car(g,x,y,h){g.fillStyle='#2563eb';rr(g,x-h*2.2,y-h*.8,h*2.2,h*.55,h*.15);g.fill();rr(g,x-h*1.7,y-h*1.15,h*1.1,h*.45,h*.15);g.fill();disc(g,x-h*1.75,y-h*.2,h*.2,'#111827');disc(g,x-h*.45,y-h*.2,h*.2,'#111827')}
/* a barrier post at (x,y) whose arm points to side sd (1 right, -1 left), length L; down 0 up .. 1 across */
function barrier(g,x,y,L,down,sd){const a=(1-down)*Math.PI/2,ex=x+Math.cos(a)*L*sd,ey=y-Math.sin(a)*L;g.fillStyle='#334155';g.fillRect(x-4,y-8,8,22);
 for(let k=0;k<6;k++){const f0=k/6,f1=(k+1)/6;line(g,k%2?'#dc2626':'#ffffff',9,[[x+(ex-x)*f0,y+(ey-y)*f0],[x+(ex-x)*f1,y+(ey-y)*f1]])}g.strokeStyle='#7f1d1d';g.lineWidth=1;g.stroke()}
/* crossing lights on a post at (x,y top): amber above two reds; flash 0/1 picks which red is lit */
function lights(g,x,y,s,st,flash,dark){g.fillStyle='#334155';g.fillRect(x-3,y,6,s*2.4);g.fillStyle='#111827';rr(g,x-s*.8,y-s*.15,s*1.6,s*1.25,6);g.fill();
 disc(g,x,y+s*.15,s*.18,st.amber?'#f59e0b':(dark?'#374151':'#4b5563'));
 [[-1,0],[1,1]].forEach(([sd,k])=>{const on=st.red&&flash===k;disc(g,x+sd*s*.4,y+s*.7,s*.28,on?'#ef4444':(dark?'#374151':'#4b5563'));if(on){g.strokeStyle='rgba(239,68,68,.5)';g.lineWidth=4;g.beginPath();g.arc(x+sd*s*.4,y+s*.7,s*.4,0,7);g.stroke()}})}
function tree(g,x,y,s){g.fillStyle='#78350f';g.fillRect(x-s*.08,y-s*.5,s*.16,s*.5);disc(g,x,y-s*.7,s*.4,'#15803d');disc(g,x-s*.22,y-s*.55,s*.28,'#16a34a')}
return{INK,CHALK,YES,NO,LINE,BLUE,FACE,ROUTES,LOOKS,CHOICE,CARDS,BINS,ASKS,INTRO,ALT,DONE,rr,wrap,disc,line,track,person,train,car,barrier,lights,tree}})();
