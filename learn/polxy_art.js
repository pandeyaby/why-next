/* Data, exact-value formatting and drawing helpers for flagpolxy (Converting points between polar and Cartesian
   coordinates; Maths, ages 16-18). Conversions: x = r cos θ, y = r sin θ, r = √(x² + y²), tan θ = y/x with the quadrant
   checked; principal argument −π < θ ≤ π (as for complex-number arguments in A-level Further Maths; AQA, Edexcel and
   OCR also accept 0 ≤ θ < 2π when a question says so). Angles are held as k = whole multiples of π/12. */
const PXKIT=(()=>{const M=Math,P=M.PI;
const gcd=(a,b)=>b?gcd(b,a%b):M.abs(a);
/* θ = kπ/12 as text: 0, π/6, −3π/4, π */
const th=k=>{if(!k)return'0';const g=gcd(M.abs(k),12),n=k/g,d=12/g;return(n<0?'\u2212':'')+(M.abs(n)===1?'':M.abs(n))+'\u03c0'+(d===1?'':'/'+d)};
/* exact a·√b / d with a whole, b square-free: tidy text */
function surd(a,b,d){if(!a)return'0';const g=gcd(a,d);a/=g;d/=g;const s=a<0?'\u2212':'',A=M.abs(a);const core=b===1?String(A):(A===1?'':A)+'\u221a'+b;return s+core+(d===1?'':'/'+d)}
/* r·cos(kπ/12) and r·sin(kπ/12) for k a multiple of 2 (π/6 steps) or 3 (π/4 steps), r whole */
function trig(r,k,sin){const kk=((sin?6-k:k)%24+24)%24;const T={0:[1,1,1],2:[1,3,2],3:[1,2,2],4:[1,1,2],6:[0,1,1],8:[-1,1,2],9:[-1,2,2],10:[-1,3,2],12:[-1,1,1],14:[-1,3,2],15:[-1,2,2],16:[-1,1,2],18:[0,1,1],20:[1,1,2],21:[1,2,2],22:[1,3,2]}[kk];
 if(!T)return null;return surd(r*T[0],T[1],T[2])}
/* √n simplified to a√b */
function root(n){let a=1,b=n;for(let f=2;f*f<=b;f++)while(b%(f*f)===0){b/=f*f;a*=f}return b===1?String(a):(a===1?'':a)+'\u221a'+b}
/* principal argument in π/12 units, from exact quadrant data */
const ROUND=[{lab:'(\u221a3, 1)',x:M.sqrt(3),y:1,k:2,calc:2,fix:'keep'},{lab:'(\u22122, 2)',x:-2,y:2,k:9,calc:-3,fix:'add'},
 {lab:'(\u22121, \u2212\u221a3)',x:-1,y:-M.sqrt(3),k:-8,calc:4,fix:'sub'},{lab:'(1, \u22121)',x:1,y:-1,k:-3,calc:-3,fix:'keep'}];
const FIXT={keep:'Keep it',add:'Add \u03c0',sub:'Take away \u03c0'};
const QS=[{q:'Convert the polar point (4, 2\u03c0/3) to Cartesian.',a:'(\u22122, 2\u221a3)',o:[['(2, 2\u221a3)','sign'],['(2\u221a3, \u22122)','swap']]},
 {q:'What is r for the Cartesian point (\u22123, 4)?',a:'5',o:[['7','add'],['1','add']]},
 {q:'For (\u22122, 2), tan\u207b\u00b9(y/x) gives \u2212\u03c0/4. What is \u03b8 (\u2212\u03c0 < \u03b8 \u2264 \u03c0)?',a:'3\u03c0/4',o:[['\u2212\u03c0/4','calc'],['\u03c0/4','sign']]},
 {q:'Convert (\u22121, \u2212\u221a3) to polar, with \u2212\u03c0 < \u03b8 \u2264 \u03c0.',a:'(2, \u22122\u03c0/3)',o:[['(2, \u03c0/3)','calc'],['(2, 4\u03c0/3)','range']]},
 {q:'Convert (0, \u22123) to polar, with \u2212\u03c0 < \u03b8 \u2264 \u03c0.',a:'(3, \u2212\u03c0/2)',o:[['(\u22123, \u03c0/2)','negr'],['(3, 0)','axis']]},
 {q:'Which point needs no fix after tan\u207b\u00b9(y/x)?',a:'(2, \u22122\u221a3)',o:[['(\u22122, 2\u221a3)','calc'],['(\u22122, \u22122\u221a3)','calc']]},
 {q:'Convert (3, \u03c0/6) to Cartesian.',a:'(3\u221a3/2, 3/2)',o:[['(3/2, 3\u221a3/2)','swap'],['(3\u221a3, 3)','half']]}];
const TXT=['Drag the point. It snaps to whole r and to steps of \u03c0/6. The triangle shows x = r cos \u03b8 along the axis and y = r sin \u03b8 up the side.',
 'Now go the other way. Drag the point to whole-number (x, y), then choose r. r is the hypotenuse, so r = \u221a(x\u00b2 + y\u00b2).',
 'The calculator\u2019s tan\u207b\u00b9 only gives angles between \u2212\u03c0/2 and \u03c0/2. Its ray (dashed) may point the wrong way. Turn it onto the point.',
 'Four points, one in each quadrant. For each, keep the calculator angle (tap the point), or drag its ray half a turn to add or take away \u03c0, so \u2212\u03c0 < \u03b8 \u2264 \u03c0.',
 'Free play. Drag the point anywhere. Watch when tan\u207b\u00b9(y/x) is right and when it needs \u00b1\u03c0.'];
const DESC=['A Cartesian grid with a point joined to the origin. A right-angled triangle shows r, x and y. Target: the polar point (4, 2\u03c0/3).',
 'A Cartesian grid. Drag the point to (\u22122, 2), then choose r from three options.',
 'The point (\u22122, 2) with a dashed ray from the origin at the calculator angle \u2212\u03c0/4, which points into the fourth quadrant.',
 'One point at a time, in each of the four quadrants, with the calculator angle drawn as a dashed ray.',
 'A free Cartesian grid. The point snaps to whole numbers from \u22124 to 4.'];
const DONE=['(4, 2\u03c0/3) is (\u22122, 2\u221a3): cos is negative in the second quadrant.','r = \u221a(4 + 4) = 2\u221a2, the length from the origin.','\u03b8 = \u2212\u03c0/4 + \u03c0 = 3\u03c0/4. When x < 0, the calculator angle is off by \u03c0.','All four fixed: x > 0 keep, x < 0 add or take away \u03c0.','Right when x > 0; off by \u03c0 when x < 0.'];
const INK='#0f172a',LIGHT='#f1f5f9',OK='#047857',NO='#b91c1c',EDGE='#64748b',SEL='#1d4ed8',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){r=M.max(0,M.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,s,w,f){g.font=f;const o=[];let cur='';String(s).split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){o.push(cur);cur=x}else cur=t});if(cur)o.push(cur);return o}
/* grid: G = {cx, cy, u} pixel centre and pixels per unit; n = half-width in units */
function grid(g,G,n,dk){g.lineWidth=1;g.strokeStyle=dk?'#334155':'#e2e8f0';for(let i=-n;i<=n;i++){g.beginPath();g.moveTo(G.cx+i*G.u,G.cy-n*G.u);g.lineTo(G.cx+i*G.u,G.cy+n*G.u);g.stroke();g.beginPath();g.moveTo(G.cx-n*G.u,G.cy+i*G.u);g.lineTo(G.cx+n*G.u,G.cy+i*G.u);g.stroke()}
 g.strokeStyle=dk?'#94a3b8':'#475569';g.lineWidth=2;g.beginPath();g.moveTo(G.cx-n*G.u,G.cy);g.lineTo(G.cx+n*G.u,G.cy);g.moveTo(G.cx,G.cy-n*G.u);g.lineTo(G.cx,G.cy+n*G.u);g.stroke();
 g.font=`600 12${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.textAlign='center';g.textBaseline='top';for(let i=-n;i<=n;i++)if(i&&i%2===0){g.fillText(String(i).replace('-','\u2212'),G.cx+i*G.u,G.cy+4);g.textAlign='right';g.fillText(String(i).replace('-','\u2212'),G.cx-4,G.cy-i*G.u-6);g.textAlign='center'}
 g.textAlign='left';g.fillText('x',G.cx+n*G.u-10,G.cy+4);g.fillText('y',G.cx+6,G.cy-n*G.u)}
const px=(G,x,y)=>({x:G.cx+x*G.u,y:G.cy-y*G.u});
function ray(g,G,ang,len,col,dash){const e=px(G,M.cos(ang)*len,M.sin(ang)*len);g.strokeStyle=col;g.lineWidth=3;g.setLineDash(dash?[8,6]:[]);g.beginPath();g.moveTo(G.cx,G.cy);g.lineTo(e.x,e.y);g.stroke();g.setLineDash([])}
function arc(g,G,ang,rad,col){g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();g.arc(G.cx,G.cy,rad,0,-ang,ang>0);g.stroke()}
function dot(g,p,col,r){g.fillStyle=col;g.beginPath();g.arc(p.x,p.y,r||9,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke()}
function tri(g,G,x,y,dk){const o=px(G,0,0),a=px(G,x,0),b=px(G,x,y);g.lineWidth=3;g.strokeStyle='#d97706';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(a.x,a.y);g.stroke();g.strokeStyle='#0891b2';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
 g.strokeStyle=dk?'#f1f5f9':'#0f172a';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(b.x,b.y);g.stroke()}
function tag(g,text,x,y,col,bg,size){g.font=`800 ${size||14}${F}`;const w=g.measureText(text).width+14,h=(size||14)+10,cw=g.canvas.width/(g.getTransform().a||1),bx=M.max(4,M.min(x-w/2,cw-w-4));g.fillStyle=bg;rr(g,bx,y-h/2,w,h,8);g.fill();
 g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,bx+7,y+1);return{x:bx,y:y-h/2,w,h}}
return{th,surd,trig,root,ROUND,FIXT,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,grid,px,ray,arc,dot,tri,tag}})();
