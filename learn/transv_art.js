/* Data, words and geometry for flagtransv (angles with parallel lines, Mathematics, Geometry, ages 12-14). Basis:
   National Curriculum in England, KS3 Mathematics: "understand and use the relationship between parallel lines and
   alternate and corresponding angles" and "use the standard conventions for labelling and referring to the sides and
   angles"; GCSE (AQA 8300, G3: alternate and corresponding angles on parallel lines; co-interior angles named in
   AQA guidance); Common Core 8.G.A.5 (informal arguments about angles created when parallel lines are cut by a
   transversal); Euclid, Elements I.27-I.29. Corresponding angles are equal because sliding (translating) one crossing
   along the transversal lands it exactly on the other.
   Slips it targets: co-interior angles taken as equal; alternate or corresponding angles taken as adding to 180°;
   mixing up the F, Z and C pictures; using 360° or 90° in place of 180°; using the rules on lines that are not parallel;
   reading an angle off the picture instead of giving a reason. */
const TRV=(()=>{
const rad=d=>d*Math.PI/180,wrap=d=>((d%360)+360)%360;
const at=(o,d,r)=>({x:o.x+r*Math.cos(rad(d)),y:o.y-r*Math.sin(rad(d))});
const dirTo=(o,p)=>wrap(Math.atan2(o.y-p.y,p.x-o.x)*180/Math.PI);
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* sector k at a crossing whose own line points at L and whose transversal points at T (0 < T-L < 180):
   0 above-right, 1 above-left, 2 below-left, 3 below-right */
const edges=(L,T)=>[[L,T],[T,L+180],[L+180,T+180],[T+180,L+360]];
const size=(L,T,k)=>k%2?180-(T-L):T-L;
const LET=[['a','b','c','d'],['e','f','g','h']];
/* the relation between angle A = [crossing, sector] and angle B, when the two lines are parallel */
function kind(A,B){if(A[0]===B[0]){const d=(B[1]-A[1]+4)%4;return d===0?'same':d===2?'vert':'adj'}
 const t=A[0]===0?A[1]:B[1],b=A[0]===0?B[1]:A[1];if(t===b)return'corr';
 if((t===2&&b===0)||(t===3&&b===1))return'alt';if((t===2&&b===1)||(t===3&&b===0))return'coint';return'other'}
const SHAPE={corr:'F',alt:'Z',coint:'C'};
/* scene 1: slide the top crossing down the transversal onto the bottom crossing */
const SLIDE=[62,118];
/* scene 2: alternate partner of the highlighted angle (interior angles only) */
const ALT=[{t:58,ask:[0,2]},{t:124,ask:[0,3]},{t:70,ask:[1,1]}];
/* scene 3: value of the co-interior partner. chips: [value, slip] */
const CO=[{t:64,ask:[0,2]},{t:121,ask:[0,3]},{t:75,ask:[1,1]}];
/* scene 4: name the pair. tilt: degrees the bottom line is turned (so not parallel) */
const NAMES=[{id:'corr',t:'Corresponding: equal (F)'},{id:'alt',t:'Alternate: equal (Z)'},{id:'coint',t:'Co-interior: add to 180° (C)'},{id:'none',t:'No rule: lines not parallel'}];
const PAIRS=[{t:60,pair:[[0,3],[1,1]],ans:'alt'},{t:115,pair:[[0,1],[1,1]],ans:'corr'},{t:70,pair:[[0,3],[1,0]],ans:'coint'},{t:65,tilt:14,pair:[[0,2],[1,0]],ans:'none'}];
/* scene 5: find x with a reason. given: [crossing, sector], x: [crossing, sector]; cards: [words, slip] */
const SOLVE=[{t:68,given:[0,0],x:[1,0],cards:[['x = 68°: corresponding angles are equal',''],['x = 112°: corresponding angles add to 180°','corradd'],['x = 68°: it looks the same size','look'],['x = 22°: 90° − 68°','ninety']]},
 {t:116,given:[0,3],x:[1,0],cards:[['x = 64°: co-interior angles are equal','cointeq'],['x = 116°: co-interior angles add to 180°',''],['x = 64°: alternate angles are equal','notalt'],['x = 296°: 360° − 64°','full']]},
 {t:55,given:[0,0],x:[1,2],cards:[['x = 125°: co-interior angles add to 180°','notco'],['x = 35°: 90° − 55°','ninety'],['x = 55°: corresponding (a = e), then vertically opposite (e = g)',''],['x = 305°: 360° − 55°','full']]}];
const START=['Drag the blue dot down the crossing line, onto the bottom crossing.',
 'Tap the angle that is alternate to the yellow one: inside the parallel lines, on the other side.',
 'The yellow angle is given. Drag the right size onto the green angle, or tap it.',
 'Two angles are marked. Drag the right name onto the diagram, or tap it.',
 'Find x. Pick the answer with the right reason. The diagram is not to scale.'];
const LEARNT=['Slide one crossing along the transversal and it fits the other exactly: corresponding angles are equal.',
 'Alternate angles sit inside the parallel lines, on opposite sides of the transversal, in a Z. They are equal.',
 'Co-interior angles sit inside the parallel lines, on the same side, in a C. They add to 180°.',
 'F: corresponding, equal. Z: alternate, equal. C: co-interior, add to 180°. No parallel lines, no rule.',
 'Each step uses one fact with its reason: corresponding, alternate, co-interior, vertically opposite.'];
const QUIZ=[
 {q:'Parallel lines are cut by a transversal. One angle is 72°. What is its alternate angle?',a:'72°',o:[['108°','altadd'],['18°','ninety']]},
 {q:'Two co-interior angles: one is 65°. What is the other?',a:'115°',o:[['65°','cointeq'],['295°','full']]},
 {q:'Two corresponding angles: one is 130°. What is the other?',a:'130°',o:[['50°','corradd'],['230°','full']]},
 {q:'Which letter shape shows co-interior angles?',a:'C (or U)',o:[['Z','zshape'],['F','fshape']]},
 {q:'Two lines that are NOT parallel are cut by a transversal. One angle is 70°. Is the angle in the alternate position 70°?',a:'Not necessarily: the rules need parallel lines',o:[['Yes: alternate angles are always equal','notpar'],['No: it must be 110°','notpar']]},
 {q:'Why are corresponding angles equal?',a:'Sliding one crossing along the transversal lands it exactly on the other',o:[['They look the same size','look'],['They add up to 180°','corradd']]},
 {q:'Angle a = 47° at the top crossing. Angle g is in the bottom-left at the lower crossing (opposite e). What is g?',a:'47°',o:[['133°','adjline'],['43°','ninety']]}];
/* drawing kit for the lab: colours, text, cards and the two-crossing diagram */
function pen(A){const T={rad,wrap,at,dirTo,edges,size,LET,kind,SHAPE};
function ink(){const d=A.col.dark;return{bg:d?'#0f172a':'#fbfdff',tx:d?'#f8fafc':'#0f172a',mu:d?'#cbd5e1':'#475569',ln:d?'#e2e8f0':'#1e293b',tr:d?'#c4b5fd':'#6d28d9',
 y:d?'rgba(250,204,21,.55)':'rgba(250,204,21,.75)',g:d?'rgba(74,222,128,.5)':'rgba(34,197,94,.45)',p:d?'rgba(244,114,182,.5)':'rgba(236,72,153,.38)',r:d?'rgba(248,113,113,.55)':'rgba(239,68,68,.4)',
 cp:d?'rgba(56,189,248,.45)':'rgba(14,165,233,.35)',dot:d?'#60a5fa':'#1d4ed8',ok:d?'#86efac':'#047857',no:d?'#fca5a5':'#b91c1c',card:d?'#1e293b':'#ffffff',rim:d?'#94a3b8':'#64748b',hot:d?'#fde047':'#a16207',sh:d?'#fde047':'#b45309'}}
const fz=n=>Math.round(A.narrow?n:n*1.15);
function txt(s,x,y,n,o){const g=A.ctx,k=ink();o=o||{};g.font=`${o.w||700} ${fz(n)}px system-ui,sans-serif`;g.fillStyle=o.c||k.tx;g.textAlign=o.a||'center';g.textBaseline='middle';
 if(!o.max){g.fillText(s,x,y);return 1}const out=[];let line='';for(const word of String(s).split(' ')){const t=line?line+' '+word:word;if(line&&g.measureText(t).width>o.max){out.push(line);line=word}else line=t}out.push(line);
 const h=fz(n)*1.25;out.forEach((t,i)=>g.fillText(t,x,y+(i-(out.length-1)/2)*h));return out.length}
function pill(r,fill,edge,wid){const g=A.ctx,q=Math.min(10,r.h/3);g.beginPath();g.moveTo(r.x+q,r.y);g.arcTo(r.x+r.w,r.y,r.x+r.w,r.y+r.h,q);g.arcTo(r.x+r.w,r.y+r.h,r.x,r.y+r.h,q);g.arcTo(r.x,r.y+r.h,r.x,r.y,q);g.arcTo(r.x,r.y,r.x+r.w,r.y,q);g.closePath();g.fillStyle=fill;g.fill();g.lineWidth=wid||1.5;g.strokeStyle=edge;g.stroke()}
/* ---- the diagram: two lines and a transversal ---- */
function geo(r,th,tilt){const yA=r.y+r.h*.28,yB=r.y+r.h*.74,M={x:r.x+r.w/2,y:(yA+yB)/2},s=Math.sin(T.rad(th)),co=Math.cos(T.rad(th));
 const P={x:M.x+(M.y-yA)/s*co,y:yA},Q={x:M.x+(M.y-yB)/s*co,y:yB};return{r,th,tilt:tilt||0,P,Q,R:Math.max(26,Math.min(r.h*.17,58)),O:[P,Q],L:[0,tilt||0]}}
function sector(G,cr,k){const [e0,e1]=T.edges(G.L[cr],G.th)[k];return{o:G.O[cr],e0,e1,size:T.size(G.L[cr],G.th,k)}}
function wedge(G,cr,k,fill,label){const g=A.ctx,S=sector(G,cr,k),k2=ink();g.fillStyle=fill;g.beginPath();g.moveTo(S.o.x,S.o.y);g.arc(S.o.x,S.o.y,G.R,-T.rad(S.e0),-T.rad(S.e1),true);g.closePath();g.fill();
 if(label){const m=T.at(S.o,(S.e0+S.e1)/2,G.R*.62+(S.size<50?G.R*.35:0));txt(label,m.x,m.y,11,{w:800,c:k2.tx})}}
function frame(G,marks){const g=A.ctx,k=ink(),r=G.r,ext=Math.hypot(r.w,r.h);g.save();g.beginPath();g.rect(r.x,r.y,r.w,r.h);g.clip();g.lineCap='round';
 g.strokeStyle=k.ln;g.lineWidth=3;[[G.P,0],[G.Q,G.tilt]].forEach(([o,d])=>{const a=T.at(o,d,ext),b=T.at(o,d+180,ext);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()});
 g.strokeStyle=k.tr;g.lineWidth=3;const u=T.at(G.P,G.th,ext),v=T.at(G.Q,G.th+180,ext);g.beginPath();g.moveTo(u.x,u.y);g.lineTo(v.x,v.y);g.stroke();
 if(!G.tilt)[G.P,G.Q].forEach(o=>{const x=r.x+r.w*.1,y=o.y;g.strokeStyle=k.ln;g.lineWidth=2.2;g.beginPath();g.moveTo(x-6,y-6);g.lineTo(x,y);g.lineTo(x-6,y+6);g.stroke()});
 g.restore();if(marks!==false){txt(G.tilt?'not parallel':'parallel ( > marks )',r.x+r.w-6,G.P.y-G.R-6>r.y+8?r.y+10:G.P.y-12,10,{a:'right',c:k.mu,w:700})}}
function letters(G,skip){[0,1].forEach(cr=>[0,1,2,3].forEach(k=>{if(skip&&skip.some(s=>s[0]===cr&&s[1]===k))return;const S=sector(G,cr,k),m=T.at(S.o,(S.e0+S.e1)/2,G.R*.62+(S.size<50?G.R*.35:0));txt(T.LET[cr][k],m.x,m.y,11,{w:700,c:ink().mu})}))}
function pick(G,p){let best=null,bd=1e9;G.O.forEach((o,cr)=>{const d=Math.hypot(p.x-o.x,p.y-o.y);if(d<bd){bd=d;best=cr}});if(bd>G.R*1.7)return null;
 const d=T.dirTo(G.O[best],p);for(let k=0;k<4;k++){const S=sector(G,best,k);if((T.wrap(d-S.e0))<(S.e1-S.e0))return[best,k]}return null}
/* letter shapes: F, Z or C traced over the pair */
function shape(G,A1,B1){const kd=T.kind(A1,B1);if(!T.SHAPE[kd])return;const g=A.ctx,k=ink(),top=A1[0]===0?A1[1]:B1[1],bot=A1[0]===0?B1[1]:A1[1],L=G.R*2.1;
 const side=s=>(s===0||s===3)?0:180,a=T.at(G.P,side(top),L),b=T.at(G.Q,side(bot),L);g.strokeStyle=k.sh;g.lineWidth=5;g.lineJoin='round';g.globalAlpha=.85;g.beginPath();
 if(kd==='corr'){const up=top<2,s1=up?T.at(G.P,G.th,L*.8):T.at(G.Q,G.th+180,L*.8),s0=up?G.Q:G.P;g.moveTo(s0.x,s0.y);g.lineTo(s1.x,s1.y);g.moveTo(a.x,a.y);g.lineTo(G.P.x,G.P.y);g.moveTo(b.x,b.y);g.lineTo(G.Q.x,G.Q.y)}
 else{g.moveTo(a.x,a.y);g.lineTo(G.P.x,G.P.y);g.lineTo(G.Q.x,G.Q.y);g.lineTo(b.x,b.y)}g.stroke();g.globalAlpha=1;
 txt(T.SHAPE[kd],G.r.x+18,G.r.y+G.r.h-14,18,{w:900,c:k.sh})}
return{ink,fz,txt,pill,geo,sector,wedge,frame,letters,pick,shape}}
return{pen,rad,wrap,at,dirTo,within,edges,size,LET,kind,SHAPE,SLIDE,ALT,CO,NAMES,PAIRS,SOLVE,START,LEARNT,QUIZ}})();
