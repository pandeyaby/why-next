/* Data and pictures for flagstatuse (Uses and dangers of static electricity; Science, ages 14-16).
   Physics follows Pearson Edexcel GCSE Physics (static electricity: earthing removes excess charge by the movement of
   electrons; uses in paint and insecticide sprayers; dangers when fuelling aircraft and tankers, and earthing to stop
   charge building up) and Edexcel International GCSE Physics 2.27P-2.28P (dangers when fuelling; uses in photocopiers and
   inkjet printers). Only electrons move: protons stay in the nuclei. Charged paint droplets repel each other into a fine
   spray and are attracted to the earthed car, reaching surfaces facing away from the gun. In an electrostatic
   precipitator, wires give smoke particles a negative charge and the collecting plates (positive, or earthed) attract
   them; the plates are rapped so the dust falls into a hopper. In a photocopier, light reflected from the white parts
   of the page discharges the photoconductive drum, so charge stays only where the page is dark, and toner sticks there. */
const SUKIT=(()=>{
const INK='#0f172a',PALE='#f1f5f9',OK='#15803d',BAD='#b91c1c',LINE='#94a3b8',SEL='#1d4ed8',FONT='px system-ui,-apple-system,Segoe UI,sans-serif';
/* scene 2: objects to earth; q = charge sign; right answer: 0 = electrons flow to earth, 1 = from earth, 2 = nothing flows */
const SPHERES=[{name:'Dome A',q:-1,ans:0},{name:'Dome B',q:1,ans:1},{name:'Dome C',q:0,ans:2}];
const FLOWS=['Electrons flow down to earth','Electrons flow up from earth','Nothing flows'];
/* scene 3: spray results per setting, added to coverage of front, top and back (%), and paint missed (%) */
const SPRAY={good:[40,35,32,5],plain:[35,8,0,55],charging:[25,15,10,35],repelled:[3,0,0,95]};
/* scene 4: precipitator outcomes, % of smoke removed */
const SMOKE={good:99,same:2,off:5};
/* scene 5: the original page, a T on a 5 by 5 grid (1 = dark) */
const PAGE=[1,1,1,1,1, 0,0,1,0,0, 0,0,1,0,0, 0,0,1,0,0, 0,0,1,0,0];
const ASKS=[{q:'Why is a fuel tanker connected to the ground by a cable before it unloads?',a:'So charge flows away as it forms and no spark can ignite the fuel vapour',o:[['To stop the fuel flowing too fast','why'],['Because the rubber tyres already make it safe','tyres']]},
 {q:'A positively charged metal dome is earthed. What moves along the wire?',a:'Electrons flow up from the earth onto the dome',o:[['Positive charges flow down to the earth','protons'],['Protons flow up from the earth','protons']]},
 {q:'Why do charged paint droplets give an even coat?',a:'They repel each other into a fine spray and are attracted to the earthed car, even round the back',o:[['They clump into big drops that stick better','clump'],['They are heavier, so they fall onto the car','heavy']]},
 {q:'In a smoke precipitator the particles are given a negative charge. What charge should the collecting plates have?',a:'Positive (or earthed), so they attract the particles',o:[['Negative, so the particles stick to them','same'],['No charge: the particles stick anyway','nocharge']]},
 {q:'In a photocopier, where does the toner stick to the drum?',a:'Where the drum is still charged: the dark parts of the page',o:[['Where light from the page hit the drum','light'],['All over the drum evenly','light']]},
 {q:'Why is a spark dangerous at a petrol station or an airport?',a:'It can ignite the fuel vapour in the air',o:[['It can make the fuel freeze','spark'],['It wastes electricity','spark']]},
 {q:'A car that is not earthed is being sprayed with charged paint. What goes wrong?',a:'The car gains the same charge as the paint and starts to repel it',o:[['Nothing: the paint still coats evenly','unearthed'],['The paint loses its charge in the air','unearthed']]}];
const INTRO=['Fuel rubbing along the hose transfers charge, so charge builds up on the aircraft. Pump the fuel in, and use the earthing cable to keep it safe.',
 'Earthing connects a charged object to the ground with a conductor. Choose which way the electrons flow for each dome.',
 'A car is being painted. Set the controls, then spray. You need an even coat on the front, the top and the back.',
 'A power station chimney is full of smoke. Set the charging wires and the plates, run it, then rap the plates.',
 'Inside a photocopier, the drum is charged all over and then light from the page shines on it. Tap the drum squares that will keep their charge.'];
const ALT=['A fuel truck with a hose to an aircraft wing, an earthing cable and an earth spike, and a voltage meter with a danger line.',
 'Three metal domes on insulating stands, each with a wire that can connect it to earth.',
 'A spray gun on the left and a car on the right, with readings for paint on the front, top and back.',
 'A chimney with charging wires down the middle and a collecting plate on each side, and a hopper underneath.',
 'An original page with a dark letter T and a five by five photocopier drum.'];
const DONE=['Full tank, no spark: the earthing cable let the electrons flow away as fast as they built up.',
 'Only electrons move. A negative dome loses electrons to earth; a positive dome gains electrons from earth.',
 'An even coat all round: the droplets repel each other into a fine mist and are pulled onto the earthed car, even the back.',
 'Clean air out: the charged particles were pulled onto the oppositely charged plates, then knocked into the hopper.',
 'Light from the white paper wiped the charge off the drum, so toner only stuck where the page was dark.'];
/* ---------- drawing helpers ---------- */
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function lines(g,t,w,f){g.font=f;const out=[];let cur='';for(const word of t.split(' ')){const s=cur?cur+' '+word:word;if(g.measureText(s).width>w&&cur){out.push(cur);cur=word}else cur=s}if(cur)out.push(cur);return out}
/* charge symbols in a box: n of sign q */
function signs(g,x,y,w,h,n,q,dk){if(!q||!n)return;g.font=`900 ${Math.min(18,h/2)}${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=q<0?(dk?'#93c5fd':'#1d4ed8'):(dk?'#fca5a5':'#b91c1c');
 const cols=Math.ceil(Math.sqrt(n*w/h));for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols,rows=Math.ceil(n/cols);g.fillText(q<0?'\u2212':'+',x+w*(c+.5)/cols,y+h*(r+.5)/rows)}}
function spark(g,x1,y1,x2,y2,dk){g.strokeStyle=dk?'#fde047':'#a16207';g.lineWidth=3;g.beginPath();g.moveTo(x1,y1);for(let i=1;i<6;i++){const t=i/6;g.lineTo(x1+(x2-x1)*t+(i%2?7:-7),y1+(y2-y1)*t)}g.lineTo(x2,y2);g.stroke()}
function truck(g,x,y,s,dk){g.fillStyle=dk?'#cbd5e1':'#475569';rr(g,x,y-s*.5,s*1.3,s*.42,s*.12);g.fill();g.fillStyle=dk?'#93c5fd':'#2563eb';rr(g,x+s*1.34,y-s*.5,s*.38,s*.42,s*.06);g.fill();
 [x+s*.25,x+s*1.05,x+s*1.55].forEach(cx=>{g.fillStyle='#111827';g.beginPath();g.arc(cx,y-s*.05,s*.11,0,7);g.fill()})}
function wing(g,x,y,w,h,dk){g.fillStyle=dk?'#e2e8f0':'#cbd5e1';g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y-h*.5);g.lineTo(x+w,y+h*.15);g.lineTo(x,y+h*.35);g.closePath();g.fill();g.strokeStyle=LINE;g.lineWidth=1.5;g.stroke();
 g.fillStyle=dk?'#94a3b8':'#64748b';g.fillRect(x+w*.35,y+h*.3,w*.05,h*1.1)}
function car(g,x,y,w,h,dk,cover){g.fillStyle=dk?'#475569':'#e2e8f0';rr(g,x,y+h*.35,w,h*.5,h*.15);g.fill();rr(g,x+w*.22,y,w*.52,h*.42,h*.14);g.fill();
 g.fillStyle='#111827';[x+w*.22,x+w*.78].forEach(cx=>{g.beginPath();g.arc(cx,y+h*.86,h*.14,0,7);g.fill()});
 const paint=(a)=>`rgba(220,38,38,${.15+.85*Math.min(1,a/100)})`;g.lineCap='round';
 if(cover){g.lineWidth=Math.max(7,h*.13);
  g.strokeStyle=paint(cover[0]);g.beginPath();g.moveTo(x+2,y+h*.4);g.lineTo(x+2,y+h*.8);g.moveTo(x+w*.22,y+h*.38);g.lineTo(x+w*.24,y+h*.06);g.stroke();
  g.strokeStyle=paint(cover[1]);g.beginPath();g.moveTo(x+w*.3,y+2);g.lineTo(x+w*.68,y+2);g.stroke();
  g.strokeStyle=paint(cover[2]);g.beginPath();g.moveTo(x+w-2,y+h*.4);g.lineTo(x+w-2,y+h*.8);g.moveTo(x+w*.74,y+h*.38);g.lineTo(x+w*.72,y+h*.06);g.stroke()}}
/* spray droplets on their curved paths for a spray of the given kind, t = time since spraying */
function drops(g,p,cx,cy,cw,chh,W,D){const n=24,sx=58,sy=cy+chh*.48;for(let i=0;i<n;i++){const a=(i/(n-1)-.5),t=Math.min(1,p.t*1.4-(i%5)*.06);if(t<=0)continue;let ex,ey,qx,qy;
 if(p.kind==='good'){const z=i%3;ex=z===0?cx+2:z===1?cx+cw*(.3+.4*(i/n)):cx+cw-2;ey=z===0?cy+chh*(.45+.35*Math.abs(a)):z===1?cy+2:cy+chh*.6;qx=z===2?cx+cw*.6:(sx+ex)/2;qy=z===2?cy-chh*.5:sy+a*chh*.9}
 else if(p.kind==='plain'){ex=a>.15||a<-.25?W:cx+2;ey=sy+a*chh*.5*(ex===W?3:1);qx=(sx+ex)/2;qy=(sy+ey)/2}
 else if(p.kind==='charging'){ex=i%2?cx+2:W;ey=i%2?cy+chh*(.45+.3*Math.abs(a)):sy+a*chh*2;qx=(sx+ex)/2;qy=sy+a*chh*1.2}
 else{ex=cx-20;ey=sy+a*chh*2.4;qx=cx-cw*.3;qy=sy+a*chh*1.5}
 const u=1-t,px=u*u*sx+2*u*t*qx+t*t*ex,py=u*u*sy+2*u*t*qy+t*t*ey;g.fillStyle=D?'#f87171':'#dc2626';g.beginPath();g.arc(px,py,3,0,7);g.fill()}}
/* the precipitator: plates, charging wires, particles (caught on the plates after a good run) and smoke out of the top */
function chimney(g,x,top,w,bot,S,D){g.fillStyle=D?'#334155':'#e5e7eb';g.fillRect(x,top,w,bot-top);g.fillStyle=S.plates>0?(D?'#7f1d1d':'#fecaca'):(D?'#1e3a8a':'#bfdbfe');g.fillRect(x,top,10,bot-top);g.fillRect(x+w-10,top,10,bot-top);
 g.strokeStyle=S.wires?(D?'#93c5fd':'#1d4ed8'):LINE;g.setLineDash([6,5]);g.lineWidth=2.5;g.beginPath();g.moveTo(x+w/2,top+10);g.lineTo(x+w/2,bot-10);g.stroke();g.setLineDash([]);
 const caught=S.ran&&S.removed>50;g.font=`900 11${FONT}`;g.textAlign='center';g.textBaseline='top';
 for(let i=0;i<14;i++){const lane=(i%7)/6,px0=x+18+(w-36)*lane,py=bot-12-(i*37%(bot-top-24)),px=caught?(lane<.5?x+14:x+w-14):px0;g.fillStyle=D?'#a8a29e':'#57534e';g.beginPath();g.arc(px,py,4,0,7);g.fill();
  if(S.wires&&S.ran){g.fillStyle=D?'#93c5fd':'#1d4ed8';g.fillText('\u2212',px+7,py-12)}}
 const out=S.ran?100-S.removed:100;g.fillStyle=`rgba(120,113,108,${.15+.7*out/100})`;g.beginPath();g.arc(x+w/2,top-2,Math.max(6,w*.32*out/100+6),Math.PI,0);g.fill()}
/* wrong-answer replies (the lab adds protons, same and light) and spray outcomes */
const FIX={why:'The cable is not about flow rate. It lets electrons move between the tanker and the ground, so no charge builds up and no spark can light the vapour.',
 tyres:'Rubber tyres are very poor conductors, so they do not let the charge escape safely. That is exactly why a separate earthing cable is used.',
 clump:'Droplets with the same charge repel, so they spread apart into a fine mist rather than clumping.',
 heavy:'Charging does not make droplets heavier. The electric force pulls them to the earthed car, even onto surfaces facing away from the gun.',
 nocharge:'Uncharged plates hardly pull at all on the particles; the force comes from opposite charges attracting.',
 spark:'A spark is a tiny flash of very hot air. Near fuel vapour that is enough to start a fire or an explosion.',
 unearthed:'An insulated car collects the charge from the droplets, gets the same charge, and then repels the rest of the paint.'};
const SPRAYMSG={good:'The droplets spread into a fine mist and curved onto the earthed car, even round the back. Very little paint missed.',
  plain:'Uncharged droplets fly straight: the front gets paint, the back gets none, and over half the paint misses.',
  charging:'The droplets spread out and some reach the car, but each one leaves its charge on the insulated car.',
  repelled:'The car now has the same charge as the droplets, so it repels them. Almost all the paint misses.'};
return{FIX,SPRAYMSG,drops,chimney,INK,PALE,OK,BAD,LINE,SEL,FONT,SPHERES,FLOWS,SPRAY,SMOKE,PAGE,ASKS,INTRO,ALT,DONE,rr,lines,signs,spark,truck,wing,car}})();
