/* Data, text and drawing helpers for flagcircleq (The equation of a circle; Maths, ages 15-17). A point (x, y) is on the
   circle with centre (a, b) and radius r exactly when its distance from the centre is r, so by Pythagoras
   (x − a)² + (y − b)² = r² (CCSS HSG-GPE.A.1; DfE GCSE Mathematics subject content 2013, A16 for x² + y² = r²; DfE
   A level Mathematics subject content 2017, E: centre and radius from an equation, including by completing the square).
   Read the centre with the signs flipped and the radius as the square root of the right-hand side. */
const CQKIT=(()=>{const M=Math;
const INK='#0f172a',LIGHT='#f1f5f9',OK='#15803d',NO='#b91c1c',EDGE='#94a3b8',SEL='#1d4ed8',F='px system-ui,-apple-system,Segoe UI,sans-serif';
const sg=v=>v<0?'\u2212'+(-v):String(v);
/* "(x − 3)²" style brackets for a centre coordinate; a = 0 gives "x²" */
const br=(v,c)=>v===0?c+'\u00b2':`(${c} ${v>0?'\u2212':'+'} ${M.abs(v)})\u00b2`;
const eqn=(a,b,r2)=>`${br(a,'x')} + ${br(b,'y')} = ${r2}`;
/* step 1: centre (1, 0), radius 5; the twelve whole-number points on it come from 3-4-5 and 5-0-5 triangles */
const PY={a:1,b:0,r:5};
/* step 2: read this equation */
const RD={a:3,b:-1,r:4};
/* step 3: write the equation of this circle, one slot at a time: [slot label, right tile, wrong tile, slip tag] */
const WR={a:-2,b:3,r:3,slots:[['x part','(x + 2)\u00b2','(x \u2212 2)\u00b2','sign'],['y part','(y \u2212 3)\u00b2','(y + 3)\u00b2','sign'],['right side','9','3','rsq']]};
/* step 4: x² + y² + 6x − 4y − 3 = 0, one move at a time; tile 0 is right */
const CTS={a:-3,b:2,r:4,start:'x\u00b2 + y\u00b2 + 6x \u2212 4y \u2212 3 = 0',
 stages:[{q:'x\u00b2 + 6x = ?',t:[['(x + 3)\u00b2 \u2212 9','ok'],['(x + 6)\u00b2 \u2212 36','half'],['(x + 3)\u00b2','forget']]},
  {q:'y\u00b2 \u2212 4y = ?',t:[['(y \u2212 2)\u00b2 \u2212 4','ok'],['(y \u2212 4)\u00b2 \u2212 16','half'],['(y \u2212 2)\u00b2','forget']]},
  {q:'(x + 3)\u00b2 \u2212 9 + (y \u2212 2)\u00b2 \u2212 4 \u2212 3 = 0, so (x + 3)\u00b2 + (y \u2212 2)\u00b2 = ?',t:[['16','ok'],['3','forget'],['\u221210','move']]}],
 lines:['(x + 3)\u00b2 \u2212 9 + y\u00b2 \u2212 4y \u2212 3 = 0','(x + 3)\u00b2 \u2212 9 + (y \u2212 2)\u00b2 \u2212 4 \u2212 3 = 0','(x + 3)\u00b2 + (y \u2212 2)\u00b2 = 16: centre (\u22123, 2), r = 4']};
/* step 5: inside, on or outside (x + 1)² + (y − 1)² = 13 */
const ZN={a:-1,b:1,r2:13};
const QS=[{q:'What are the centre and radius of (x \u2212 5)\u00b2 + (y + 2)\u00b2 = 49?',a:'Centre (5, \u22122), r = 7',o:[['Centre (\u22125, 2), r = 7','sign'],['Centre (5, \u22122), r = 49','rsq']]},
 {q:'Which is the circle with centre (\u22121, 4) and radius 3?',a:'(x + 1)\u00b2 + (y \u2212 4)\u00b2 = 9',o:[['(x \u2212 1)\u00b2 + (y + 4)\u00b2 = 9','sign'],['(x + 1)\u00b2 + (y \u2212 4)\u00b2 = 3','rsq']]},
 {q:'Complete the square: x\u00b2 \u2212 8x = ?',a:'(x \u2212 4)\u00b2 \u2212 16',o:[['(x \u2212 8)\u00b2 \u2212 64','half'],['(x \u2212 4)\u00b2','forget']]},
 {q:'What are the centre and radius of x\u00b2 + y\u00b2 \u2212 6x + 4y \u2212 3 = 0?',a:'Centre (3, \u22122), r = 4',o:[['Centre (\u22123, 2), r = 4','sign'],['Centre (3, \u22122), r = \u221a3','forget']]},
 {q:'Is the point (4, 5) inside, on or outside the circle x\u00b2 + y\u00b2 = 36?',a:'Outside',o:[['Inside, because 4 and 5 are less than 6','test'],['On the circle','test']]},
 {q:'A point is 6 across and 8 up from the centre of a circle, and it lies on the circle. What is the radius?',a:'10',o:[['14','add'],['100','root']]},
 {q:'Is x\u00b2 + y\u00b2 + 2x + 5 = 0 a circle?',a:'No: it gives (x + 1)\u00b2 + y\u00b2 = \u22124',o:[['Yes, with radius 2','neg'],['Yes, with radius \u221a5','forget']]}];
const TXT=['A circle is every point at the same distance r from its centre. Drag the point. The across and up sides of the triangle are x \u2212 a and y \u2212 b, and the slanted side is the distance. Pythagoras turns "distance = r" into an equation.',
 '(x \u2212 a)\u00b2 + (y \u2212 b)\u00b2 = r\u00b2 has centre (a, b). Each bracket is zero at the centre, so the signs in the brackets flip. The right side is r\u00b2, so take its square root for the radius. Move the circle to match the equation.',
 'Go the other way: read the centre and radius off the drawing and build the equation. A centre at x = \u22122 gives x \u2212 (\u22122) = x + 2.',
 'When the brackets have been multiplied out, complete the square. Halve the x coefficient, square the bracket, then take away the extra number you added. Do the same for y, then move the numbers to the right.',
 'Substitute a point into the left side and compare with r\u00b2. Less than r\u00b2 means inside, equal means on the circle, more means outside.'];
const DESC=['A grid with a circle of centre (1, 0) and radius 5, and a point you can drag. A triangle joins the centre to the point. Buttons move the point.',
 'A grid with a circle you can move and resize. The target equation is (x \u2212 3)\u00b2 + (y + 1)\u00b2 = 16. Buttons move the centre and change the radius.',
 'A grid with a circle of centre (\u22122, 3) and radius 3. Build its equation by choosing a tile for each part.',
 'The equation x\u00b2 + y\u00b2 + 6x \u2212 4y \u2212 3 = 0 and an area picture of completing the square. Choose the right tile for each step.',
 'A grid with the circle (x + 1)\u00b2 + (y \u2212 1)\u00b2 = 13 and a point you can drag. Buttons move the point.'];
const DONE=['Four points, each with (x \u2212 1)\u00b2 + y\u00b2 = 25: that is the equation of the circle.','Centre (3, \u22121) and r = \u221a16 = 4: the signs flip, and the right side is r\u00b2.',
 'Centre (\u22122, 3) and r = 3 give (x + 2)\u00b2 + (y \u2212 3)\u00b2 = 9.','(x + 3)\u00b2 + (y \u2212 2)\u00b2 = 16: centre (\u22123, 2) and radius 4.','Inside, on and outside: you compared each value with r\u00b2 = 13.'];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function wrap(g,t,w,f){g.font=f;const out=[];let line='';t.split(' ').forEach(s=>{const n=line?line+' '+s:s;if(g.measureText(n).width>w&&line){out.push(line);line=s}else line=n});if(line)out.push(line);return out}
const px=(G,x,y)=>({x:G.cx+x*G.u,y:G.cy-y*G.u});
/* square grid from −n to n with labels every 2 */
function grid(g,G,n,dk){g.lineWidth=1;g.strokeStyle=dk?'#1e293b':'#e2e8f0';for(let i=-n;i<=n;i++){const a=px(G,i,-n),b=px(G,i,n),c=px(G,-n,i),d=px(G,n,i);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.moveTo(c.x,c.y);g.lineTo(d.x,d.y);g.stroke()}
 g.strokeStyle=dk?'#94a3b8':'#475569';g.lineWidth=1.6;g.beginPath();const l=px(G,-n,0),r=px(G,n,0),t=px(G,0,n),b=px(G,0,-n);g.moveTo(l.x,l.y);g.lineTo(r.x,r.y);g.moveTo(t.x,t.y);g.lineTo(b.x,b.y);g.stroke();
 g.font=`600 11${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.textAlign='center';g.textBaseline='top';for(let i=-n+1;i<n;i++){if(!i||i%2)continue;const p=px(G,i,0);g.fillText(sg(i),p.x,p.y+3)}
 g.textAlign='right';g.textBaseline='middle';for(let i=-n+1;i<n;i++){if(!i||i%2)continue;const p=px(G,0,i);g.fillText(sg(i),p.x-4,p.y)}}
function ring(g,G,a,b,r,col,dash,w){const c=px(G,a,b);g.strokeStyle=col;g.lineWidth=w||3;g.setLineDash(dash?[7,6]:[]);g.beginPath();g.arc(c.x,c.y,r*G.u,0,7);g.stroke();g.setLineDash([])}
function dot(g,p,col,r){g.fillStyle=col;g.beginPath();g.arc(p.x,p.y,r||9,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke()}
/* the triangle from the centre (a, b) to (x, y): across amber, up cyan, distance ink */
function legs(g,G,a,b,x,y,dk){const o=px(G,a,b),m=px(G,x,b),p=px(G,x,y);g.lineWidth=3;g.strokeStyle='#d97706';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(m.x,m.y);g.stroke();
 g.strokeStyle='#0891b2';g.beginPath();g.moveTo(m.x,m.y);g.lineTo(p.x,p.y);g.stroke();g.strokeStyle=dk?LIGHT:INK;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(p.x,p.y);g.stroke()}
function tag(g,text,x,y,col,bg,size){g.font=`800 ${size||13}${F}`;const w=g.measureText(text).width+14,h=(size||13)+10,cw=g.canvas.width/(g.getTransform().a||1),bx=M.max(4,M.min(x-w/2,cw-w-4));g.fillStyle=bg;rr(g,bx,y-h/2,w,h,8);g.fill();
 g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,bx+7,y+1);return{x:bx,y:y-h/2,w,h}}
/* completing the square as areas: x² and two 3 × x strips leave a 3 × 3 corner missing */
function area(g,x,y,s,dk){const L=s*.7,k=s*.3;g.lineWidth=2;const fill=(X,Y,W,H,c)=>{g.fillStyle=c;g.fillRect(X,Y,W,H);g.strokeStyle=dk?LIGHT:INK;g.strokeRect(X,Y,W,H)};
 fill(x,y,L,L,dk?'#1e3a8a':'#dbeafe');fill(x+L,y,k,L,dk?'#78350f':'#fef3c7');fill(x,y+L,L,k,dk?'#78350f':'#fef3c7');
 g.setLineDash([5,4]);g.strokeStyle=NO;g.strokeRect(x+L,y+L,k,k);g.setLineDash([]);g.font=`800 14${F}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=dk?LIGHT:INK;
 g.fillText('x\u00b2',x+L/2,y+L/2);g.fillText('3x',x+L+k/2,y+L/2);g.fillText('3x',x+L/2,y+L+k/2);g.fillStyle=dk?'#fca5a5':NO;g.fillText('+9?',x+L+k/2,y+L+k/2);
 g.fillStyle=dk?'#cbd5e1':'#334155';g.font=`700 12${F}`;g.fillText('x',x+L/2,y-9);g.fillText('3',x+L+k/2,y-9);g.textAlign='right';g.fillText('x',x-5,y+L/2);g.fillText('3',x-5,y+L+k/2)}
return{INK,LIGHT,OK,NO,EDGE,SEL,F,sg,br,eqn,PY,RD,WR,CTS,ZN,QS,TXT,DESC,DONE,rr,wrap,px,grid,ring,dot,legs,tag,area}})();
