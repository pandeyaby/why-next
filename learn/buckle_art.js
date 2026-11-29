/* Data and drawings for flagbuckle (Buckling up in the car; Personal & Social, Responsible Decision-Making, ages 3-4).
   Sources: GOV.UK 'Child car seats: the law' (a child car seat until 12 years old or 135 cm); The Highway Code rules
   100 and 102 (a suitable, correctly adjusted child restraint; get in through the door nearest the kerb) and 239
   (passengers, especially children, get out on the side next to the kerb); RoSPA 'Child car seats' (secure your
   child on every journey, no matter how short; straps tight and flat, not twisted; remove bulky coats, then put a
   blanket or the coat on backwards over the top); NHTSA (children under 13 ride in the back seat). Slips it targets:
   'a short trip does not need the car seat'; 'a lap is safe'; 'the front seat or a grown-up belt is fine';
   'a puffy coat under the straps is warm and safe'; 'unbuckle at a red light or to grab a toy'; 'keep quiet when a
   strap comes undone'; and 'get out on the road side'. */
const BK=(()=>{
const INK='#0f172a',OK='#047857',NO='#b91c1c',RIM='#64748b',FONT='px system-ui,sans-serif';
/* step 1: where does the child sit? (zones are fractions of the car box, car points up, pavement on the left) */
const SEATS=[{k:'ok',t:'My car seat',x:.16,y:.56,w:.32,h:.27},{k:'lap',t:"Grown-up's lap",x:.52,y:.56,w:.32,h:.27,e:'\u{1F9D1}'},
 {k:'front',t:'Front seat',x:.16,y:.2,w:.32,h:.25},{k:'drive',t:'Driver',x:.52,y:.2,w:.32,h:.25,e:'\u{1F9D1}'}];
/* step 4: things that happen on the drive */
const RIDE=[{cue:'You drop your teddy on the floor.',e:'\u{1F9F8}',ok:'Stay buckled. Ask for it when we park.',o:[['Undo the buckle and get it','reach'],['Wriggle out of the straps','reach']]},
 {cue:'The car stops at a red light.',e:'\u{1F6A6}',ok:'Stay buckled. We have not parked.',o:[['Undo it now, the car stopped','redlight'],['Climb into the front','front']]},
 {cue:'Your strap comes off your shoulder.',e:'\u{1F62E}',ok:'Tell the grown-up',o:[['Keep quiet','quiet'],['Get out of the seat','reach']]}];
/* step 3: what is wrong? (positions as fractions of the seat box) */
const FAULTS=[{k:'twist',t:'Twisted strap',x:.68,y:.56},{k:'shoulder',t:'Strap off the shoulder',x:.28,y:.48},{k:'click',t:'Buckle not clicked',x:.7,y:.86}];
const FINE=[{t:'Head',x:.5,y:.14},{t:'Feet',x:.5,y:.95}];
const DESC=['A car seen from above: a car seat in the back, a grown-up in the back, an empty front seat and the driver. Drag the child to the safe place, or use the buttons.',
 'A child in a car seat seen from the side, in a big puffy coat. Pull the child forward to test the straps, take the coat off, then test again.',
 'A child in a car seat with two strap ends and a buckle. Drag each strap end into the buckle.',
 'A child in a car seat with three things wrong. Tap each one to tell the grown-up.',
 'A car on a drive. At each thing that happens, choose what to do.',
 'The car is parked by the pavement. Cars go past on the road. Drag the child out on the safe side.'];
const TXT=['My car seat, every trip.','Coat off, then straps.','Click!','Straps flat and snug.','Stay buckled.','Out on the pavement side.'];
const DONE=['Your own car seat, in the back, on every trip, even a short one. Never on a lap.',
 'A puffy coat squashes and leaves a gap. Coat off first, then put it on top.',
 'Click, click! Now a grown-up pulls the strap snug.',
 'Twisted, off the shoulder, not clicked: tell your grown-up so they can fix it.',
 'Stay buckled until the car is parked and a grown-up says. Tell them if a strap comes off.',
 'Get out on the pavement side, away from the cars, with your grown-up.'];
const QS=[{q:'It is a very short trip to the shop. Do you need your car seat?',a:'Yes, every trip',o:[['No, it is only short','short'],['Only on long trips','short']]},
 {q:'Where is the safest place for you to sit?',a:'In my car seat in the back',o:[["On a grown-up's lap",'lap'],['In the front seat','front']]},
 {q:'It is cold. You have a big puffy coat on. What do you do?',a:'Coat off, straps on, coat on top',o:[['Keep it on under the straps','coat'],['Leave the straps off','loose']]},
 {q:'The car stops at a red light. Can you undo your buckle?',a:'No, wait until we park',o:[['Yes, the car stopped','redlight'],['Yes, if I am quick','redlight']]},
 {q:'Your strap comes undone on the drive. What do you do?',a:'Tell the grown-up',o:[['Keep quiet','quiet'],['Climb out','reach']]},
 {q:'You get out of the car. Which door do you use?',a:'The pavement side door',o:[['The road side door','road'],['Any door, quickly','road']]},
 {q:'A strap is twisted. What do you do?',a:'Tell my grown-up',o:[['Nothing, it is fine','loose'],['Take the strap off','reach']]},
 {q:'Who checks your straps are snug?',a:'A grown-up',o:[['Nobody','loose'],['My teddy','loose']]}];
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,t,max){const out=[];let cur='';String(t).split(' ').forEach(w=>{const nx=cur?cur+' '+w:w;if(cur&&g.measureText(nx).width>max){out.push(cur);cur=w}else cur=nx});if(cur)out.push(cur);return out}
function emo(g,e,x,y,s){g.save();g.font=`${Math.round(s)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(e,x,y);g.restore()}
/* a car from above: body, windows, wheels; returns the box */
function carTop(g,r,dk){g.fillStyle='#1f2937';[[.04,.2],[.86,.2],[.04,.72],[.86,.72]].forEach(([a,b])=>{rr(g,r.x+r.w*a,r.y+r.h*b,r.w*.1,r.h*.14,6);g.fill()});
 g.fillStyle=dk?'#1d4ed8':'#60a5fa';rr(g,r.x+r.w*.08,r.y,r.w*.84,r.h,r.w*.18);g.fill();g.strokeStyle=dk?'#bfdbfe':'#1e3a8a';g.lineWidth=2.5;g.stroke();
 g.fillStyle=dk?'#0f172a':'#e0f2fe';rr(g,r.x+r.w*.12,r.y+r.h*.08,r.w*.76,r.h*.88,r.w*.12);g.fill();
 g.fillStyle=dk?'#334155':'#bae6fd';rr(g,r.x+r.w*.2,r.y+r.h*.02,r.w*.6,r.h*.06,8);g.fill()}
function seatBox(g,b,col,dk){g.fillStyle=col;rr(g,b.x,b.y,b.w,b.h,10);g.fill();g.strokeStyle=dk?'#e2e8f0':'#334155';g.lineWidth=1.5;g.stroke()}
/* a child in a car seat seen from the side; coat = puffy layer (0..1 squash), push = how far the body moved */
function sideSeat(g,x,base,s,st,dk){const u=s/10;g.fillStyle=dk?'#475569':'#94a3b8';rr(g,x-u*4,base-u*9.6,u*1.4,u*9.6,u*.6);g.fill();rr(g,x-u*4,base-u*1.6,u*7,u*1.6,u*.6);g.fill();
 const p=st.push||0,cx=x-u*1.6+p;const coat=st.coat?u*(1.4-1.1*(st.squash||0)):0;
 g.fillStyle='#c68642';g.beginPath();g.arc(cx+u*.2,base-u*8.1,u*1.1,0,7);g.fill();g.fillStyle='#3f2a14';g.beginPath();g.arc(cx+u*.1,base-u*8.4,u*1.1,Math.PI,0);g.fill();
 g.fillStyle='#16a34a';rr(g,cx-u*.9,base-u*6.8,u*1.9,u*4.6,u*.6);g.fill();g.fillStyle='#1d4ed8';rr(g,cx-u*.9,base-u*2.6,u*4.6,u*1.1,u*.5);g.fill();
 if(coat){g.fillStyle='#f97316';rr(g,cx-u*.9-coat*.3,base-u*7,u*1.9+coat*1.3,u*5,u*.9);g.fill();g.strokeStyle='#9a3412';g.lineWidth=1.5;for(let k=1;k<4;k++){g.beginPath();g.moveTo(cx-u*.6,base-u*(7-k*1.2));g.lineTo(cx+u*1+coat,base-u*(7-k*1.2));g.stroke()}}
 const front=x-u*1.6+u*1.0+(st.snug||0);g.strokeStyle='#111827';g.lineWidth=Math.max(3,u*.45);g.beginPath();g.moveTo(x-u*2.6,base-u*7.2);g.lineTo(front,base-u*6.4);g.lineTo(front,base-u*2.6);g.stroke();
 const gap=front-(cx+u*1.0+coat*1.0);if(gap>u*.25){g.strokeStyle=NO;g.lineWidth=3;g.setLineDash([5,4]);g.beginPath();g.moveTo(cx+u*1+coat,base-u*4.6);g.lineTo(front,base-u*4.6);g.stroke();g.setLineDash([])}return gap/u}
/* a child in a car seat from the front: straps, tongues, buckle; o.a/o.b = strap ends clicked, faults to draw */
function frontSeat(g,b,o,dk){const cx=b.x+b.w/2,u=Math.min(b.w,b.h)/10;g.fillStyle=dk?'#475569':'#94a3b8';rr(g,cx-u*3.6,b.y+u*.3,u*7.2,u*9.4,u*1.6);g.fill();
 g.fillStyle='#c68642';g.beginPath();g.arc(cx,b.y+u*1.6,u*1.15,0,7);g.fill();g.fillStyle='#3f2a14';g.beginPath();g.arc(cx,b.y+u*1.3,u*1.15,Math.PI,0);g.fill();
 g.fillStyle=INK;g.beginPath();g.arc(cx-u*.4,b.y+u*1.7,u*.12,0,7);g.arc(cx+u*.4,b.y+u*1.7,u*.12,0,7);g.fill();
 g.fillStyle='#16a34a';rr(g,cx-u*1.8,b.y+u*2.8,u*3.6,u*3.8,u*.8);g.fill();g.fillStyle='#1d4ed8';rr(g,cx-u*1.8,b.y+u*6.4,u*3.6,u*1.6,u*.6);g.fill();
 g.fillStyle='#c68642';g.fillRect(cx-u*1.6,b.y+u*8,u*1.2,u*1.4);g.fillRect(cx+u*.4,b.y+u*8,u*1.2,u*1.4);
 const bk={x:cx-u*.7,y:b.y+u*7.3,w:u*1.4,h:u*1.2};g.fillStyle='#dc2626';rr(g,bk.x,bk.y,bk.w,bk.h,u*.3);g.fill();
 const strap=(sx,sy,ex,ey,tw)=>{g.strokeStyle='#111827';g.lineWidth=u*.55;g.beginPath();g.moveTo(sx,sy);if(tw){const mx=(sx+ex)/2,my=(sy+ey)/2;g.lineTo(mx-u*.6,my-u*.4);g.lineTo(mx+u*.6,my-u*.1);g.lineTo(mx-u*.5,my+u*.4)}g.lineTo(ex,ey);g.stroke();if(tw){g.strokeStyle='#facc15';g.lineWidth=2.5;g.beginPath();g.moveTo((sx+ex)/2-u*.6,(sy+ey)/2-u*.4);g.lineTo((sx+ex)/2+u*.6,(sy+ey)/2-u*.1);g.lineTo((sx+ex)/2-u*.5,(sy+ey)/2+u*.4);g.stroke()}};
 const L=o.a?[cx-u*.3,bk.y+u*.3]:o.la||[cx-u*2.8,b.y+u*7],R=o.b?[cx+u*.3,bk.y+u*.3]:o.ra||[cx+u*2.8,b.y+u*7];
 if(o.shoulder)strap(cx-u*2.3,b.y+u*4.2,L[0],L[1],false);else strap(cx-u*1.1,b.y+u*2.8,L[0],L[1],false);strap(cx+u*1.1,b.y+u*2.8,R[0],R[1],o.twist);
 [L,R].forEach(([px,py])=>{g.fillStyle='#e5e7eb';rr(g,px-u*.35,py-u*.25,u*.7,u*.6,u*.15);g.fill();g.strokeStyle='#334155';g.lineWidth=1;g.stroke()});
 return{bk,u,cx,L,R}}
return{INK,OK,NO,RIM,FONT,SEATS,RIDE,FAULTS,FINE,DESC,TXT,DONE,QS,rr,wrap,emo,carTop,seatBox,sideSeat,frontSeat}})();
