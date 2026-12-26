/* Flagship – Calculating pressure in liquids, p = hρg (Science, Forces & Motion, ages 14-16; AQA GCSE Physics 4.5.5.1.2).
   Six scenes: drag a probe down a 10 m tank and read 2, 4 and 6 m (the pressure doubles with the depth); swap oil,
   fresh water, sea water and glycerol at 3 m; read the bottom of a wide tank, a thin tube and a vase filled to the
   same depth (all 7.84 kPa); work backwards to the depth for a target pressure; test three dam shapes against 40 m of
   water; and push a 0.5 m cube deeper while its top and bottom forces both grow and the upthrust stays 1225 N.
   Every drag or tap has a button twin; every reading is read out. Data and sources: liqp_art.js. */
(()=>{const {HUE,FONT,G,MAXD,LIQ,MARKS,AIMS,POTS,POTDEPTH,DAMS,DAMH,CUBE,HEAD,TELL,WON,QS,slipFor}=LQKIT;
VIS.reg('flagliqp',c=>{
let A,row,chal,qi=-1,gen=0,grab=null,hot=[];const V={};
const PARTS=['deep','dens','shape','aim','dam','up','chal'];
const col=k=>HUE[k][A.col.dark?1:0],K=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const pa=(h,rho)=>h*rho*G,kpa=x=>String(Math.round(x/10)/100),num=x=>Math.round(x).toLocaleString('en-GB'),m1=h=>(Math.round(h*10)/10).toFixed(1);
const UPMAX=4,snap=h=>Math.max(0,Math.min(MAXD,Math.round(h*2)/2));
/* report: banner line, live region, canvas label, and a task check */
function report(t,wrong){V.msg=t;V.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();V.check()}
/* scenes 1 and 4: the probe settles at a depth */
function probeTo(h){V.h=snap(h);const p=pa(V.h,1000);let m;
 if(PARTS[A.step]==='deep'){if(MARKS.includes(V.h))V.read[V.h]=p;return report(`h = ${m1(V.h)} m: p = ${m1(V.h)} × 1000 × 9.8 = ${num(p)} Pa = ${kpa(p)} kPa.`)}
 const aim=AIMS[V.ai];if(aim==null)return;
 if(Math.abs(p/1000-aim)<.01){V.ai++;return report(`${kpa(p)} kPa at ${m1(V.h)} m. h = p ÷ (ρg) = ${num(aim*1000)} ÷ 9800 = ${m1(V.h)} m.`)}
 m=`${kpa(p)} kPa is too ${p/1000<aim?'low: go deeper':'high: come up'}. Try h = p ÷ (ρg) = ${num(aim*1000)} ÷ 9800.`;report(m,true)}
/* scene 2: test one liquid at 3 m */
function liquid(i){V.liq=i;const [name,rho]=LIQ[i],p=pa(3,rho);V.tried[i]=p;report(`${name}, ρ = ${rho} kg/m³: p = 3 × ${rho} × 9.8 = ${num(p)} Pa = ${kpa(p)} kPa.`)}
/* scene 3: read the bottom of one container */
function bottom(i){V.pot[i]=1;report(`${POTS[i][0]}: p = 0.8 × 1000 × 9.8 = ${num(pa(POTDEPTH,1000))} Pa = ${kpa(pa(POTDEPTH,1000))} kPa.`)}
/* scene 5: test a dam shape */
function dam(i){V.dam=i;const d=DAMS[i];let m;if(d[3]){V.held=1;return report(`${d[0]}: ${d[4]}`)}m=`${d[0]}: ${d[4]}`;report(m,true)}
/* scene 6: the cube's top face settles at a depth */
function cubeTo(h){V.b=Math.max(0,Math.min(UPMAX-1,Math.round(h*2)/2));const top=pa(V.b,1000)*CUBE*CUBE,bot=pa(V.b+CUBE,1000)*CUBE*CUBE;let m;
 if(!V.seen.includes(V.b))V.seen.push(V.b);
 if(V.seen.length<3){m=`Top ${m1(V.b)} m: ${num(top)} N down, bottom: ${num(bot)} N up. Upthrust ${num(bot-top)} N. Try another depth.`;return report(m)}
 report(`Top ${m1(V.b)} m: ${num(top)} N down, ${num(bot)} N up. Upthrust is still ${num(bot-top)} N.`)}
/* drawing */
function slab(r,fill,line,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?12:rad);K().fillStyle=fill;K().fill();if(line){K().strokeStyle=line;K().lineWidth=w||2;K().stroke()}}
function word(t,x,y,px,ink,al,wt){const k=K();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=ink||col('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function split(t,w,px){const k=K(),rows=[];k.font=`700 ${px}${FONT}`;for(const s of t.split(' ')){const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)}return rows}
function top(t,won){const px=A.narrow?16:18,rows=split(t,A.W-40,px),h=rows.length*(px+6)+16;slab({x:8,y:6,w:A.W-16,h},won?col('okbg'):col('card'),won?col('ok'):col('edge'),won?3:1.5);
 rows.forEach((r,i)=>word(r,20,14+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(V.msg&&!won){split(V.msg,A.W-30,px-2).slice(0,3).forEach((r,i)=>{word(r,14,y+px/2,px-2,V.wrong?col('bad'):col('ok'));y+=px+2});y+=8}return y}
/* a tank of liquid with depth marks; returns where depth h sits */
function tank(r,maxd,tint){slab(r,tint||col('water'),col('edge'),2,6);const k=K(),step=r.h/maxd>26?1:2;
 for(let d=0;d<=maxd;d+=step){const y=r.y+r.h*d/maxd;k.strokeStyle=col('edge');k.lineWidth=1;k.beginPath();k.moveTo(r.x,y);k.lineTo(r.x+10,y);k.stroke();word(`${d} m`,r.x+14,y+(d?0:8),12,col('dim'))}
 return h=>r.y+r.h*h/maxd}
function probe(x,y,on){const k=K();k.beginPath();k.arc(x,y,on?17:15,0,7);k.fillStyle=col('card');k.fill();k.lineWidth=4;k.strokeStyle=col('probe');k.stroke();word('p',x,y+1,15,col('probe'),'center',800)}
function readout(x,y,w,rows){const px=A.narrow?14:17;rows.forEach(([t,ink,b],i)=>word(t,x,y+i*(px+9),px,ink,'left',b?800:600));return y+rows.length*(px+9)}
function depthScene(y,marks){const tw=A.narrow?A.W*.44:A.W*.4,r={x:10,y:y+4,w:tw,h:A.H-y-16},at=tank(r,MAXD);V.tankR=r;hot.push({...r,tank:1});
 probe(r.x+r.w*.6,at(V.h),!!grab);const p=pa(V.h,1000),x=r.x+r.w+14,w=A.W-x-10;
 let yy=readout(x,y+14,w,[[`h = ${m1(V.h)} m`,col('probe'),1],['p = h × ρ × g',col('dim')],[`= ${m1(V.h)} × 1000 × 9.8`,col('dim')],[`= ${num(p)} Pa`,null,1],[`= ${kpa(p)} kPa`,null,1]]);
 if(marks){yy+=6;MARKS.forEach(d=>{const got=V.read[d]!=null;word(`${got?'\u2713':'\u25CB'} ${d} m: ${got?kpa(V.read[d])+' kPa':'?'}`,x,yy,A.narrow?15:17,got?col('ok'):col('dim'),'left',800);yy+=A.narrow?24:27});
  const gr={x,y:yy+6,w:Math.min(w,240),h:Math.min(120,A.H-yy-26)};if(gr.h>50){const k=K();k.strokeStyle=col('edge');k.lineWidth=1.5;k.beginPath();k.moveTo(gr.x,gr.y);k.lineTo(gr.x,gr.y+gr.h);k.lineTo(gr.x+gr.w,gr.y+gr.h);k.stroke();
   word('p',gr.x+4,gr.y+8,12,col('dim'));word('h',gr.x+gr.w-10,gr.y+gr.h-10,12,col('dim'));MARKS.forEach(d=>{if(V.read[d]==null)return;k.beginPath();k.arc(gr.x+gr.w*d/7,gr.y+gr.h-gr.h*d/7,6,0,7);k.fillStyle=col('probe');k.fill()})}}
 else{const aim=AIMS[V.ai];word(aim==null?'All three found':`Target: ${aim} kPa`,x,yy+14,A.narrow?17:19,aim==null?col('ok'):col('arrow'),'left',800);
  AIMS.forEach((a,i)=>word(`${i<V.ai?'\u2713':'\u25CB'} ${a} kPa`,x,yy+44+i*24,15,i<V.ai?col('ok'):col('dim')))}}
const SCENE={
 deep(y){depthScene(y,1)},
 aim(y){depthScene(y,0)},
 dens(y){const L=V.liq==null?1:V.liq,tw=A.narrow?A.W*.36:A.W*.3,r={x:10,y:y+4,w:tw,h:A.H-y-16},at=tank(r,3,LIQ[L][A.col.dark?3:2]);probe(r.x+r.w/2,at(3)-18,0);
  const x=r.x+r.w+12,w=A.W-x-10,cols=A.narrow?1:2,gap=10,bw=(w-(cols-1)*gap)/cols,bh=Math.min(A.narrow?78:96,(A.H-y-24-(4/cols-1)*gap)/(4/cols));
  LIQ.forEach(([name,rho,lt,dk],i)=>{const b={x:x+(i%cols)*(bw+gap),y:y+6+Math.floor(i/cols)*(bh+gap),w:bw,h:bh},got=V.tried[i];slab(b,A.col.dark?dk:lt,V.liq===i?col('probe'):col('edge'),V.liq===i?4:2);
   word(name,b.x+10,b.y+18,A.narrow?15:17,null,'left',800);word(`ρ = ${rho} kg/m³`,b.x+10,b.y+40,14,null);word(got!=null?`p = ${kpa(got)} kPa`:'Tap to test',b.x+10,b.y+bh-16,A.narrow?15:16,null,'left',800);hot.push({...b,liq:i})})},
 shape(y){const n=POTS.length,gap=10,w=(A.W-20-gap*(n-1))/n,base=A.H-60,lvl=base-(A.H-y-110)*.75;POTS.forEach(([name,kind],i)=>{const x0=10+i*(w+gap),cx=x0+w/2,k=K(),half=kind==='wide'?w*.46:kind==='tube'?w*.1:w*.16;
   k.beginPath();if(kind==='vase'){k.moveTo(cx-half,base);k.lineTo(cx-w*.46,lvl-20);k.lineTo(cx+w*.46,lvl-20);k.lineTo(cx+half,base)}else{k.moveTo(cx-half,base);k.lineTo(cx-half,lvl-20);k.lineTo(cx+half,lvl-20);k.lineTo(cx+half,base)}k.closePath();
   k.save();k.clip();k.fillStyle=col('water');k.fillRect(x0,lvl,w,base-lvl);k.restore();k.strokeStyle=col('edge');k.lineWidth=3;k.stroke();
   k.setLineDash([5,4]);k.beginPath();k.moveTo(x0,lvl);k.lineTo(x0+w,lvl);k.strokeStyle=col('deep');k.lineWidth=1.5;k.stroke();k.setLineDash([]);
   word(name,cx,y+16,A.narrow?14:17,null,'center',800);const got=V.pot[i];word(got?`${kpa(pa(POTDEPTH,1000))} kPa`:'Tap',cx,base+20,A.narrow?15:17,got?col('ok'):col('dim'),'center',800);hot.push({x:x0,y:y+4,w,h:A.H-y-8,pot:i})});
  word('0.8 m',A.W-12,lvl-8,13,col('deep'),'right',800)},
 dam(y){const n=DAMS.length,bh=A.narrow?50:54,ty=A.H-bh-10,area={x:10,y:y+4,w:A.W-20,h:ty-y-14},k=K(),wx=area.x+area.w*.62,full=area.w*.34;
  slab({x:area.x,y:area.y+10,w:wx-area.x,h:area.h-10},col('water'),null,0,4);const d=V.dam==null?DAMS[0]:DAMS[V.dam],tw=full*d[1],bw=full*d[2];
  k.beginPath();k.moveTo(wx,area.y);k.lineTo(wx+tw,area.y);k.lineTo(wx+bw,area.y+area.h);k.lineTo(wx,area.y+area.h);k.closePath();k.fillStyle=col('wall');k.fill();
  if(V.dam!=null&&!d[3]){k.strokeStyle=col('bad');k.lineWidth=4;k.beginPath();const cy=area.y+area.h*.85;k.moveTo(wx,cy);k.lineTo(wx+bw*.4,cy-12);k.lineTo(wx+bw*.25,cy+8);k.lineTo(wx+bw*.7,cy-4);k.stroke()}
  [10,20,30,40].forEach(dd=>{const yy=area.y+10+(area.h-10)*dd/DAMH,len=(wx-area.x-20)*dd/DAMH;k.strokeStyle=col('arrow');k.fillStyle=col('arrow');k.lineWidth=4;k.beginPath();k.moveTo(wx-len-4,yy);k.lineTo(wx-10,yy);k.stroke();
   k.beginPath();k.moveTo(wx-4,yy);k.lineTo(wx-14,yy-7);k.lineTo(wx-14,yy+7);k.closePath();k.fill();word(`${dd} m: ${kpa(pa(dd,1000))} kPa`,area.x+6,yy-13,A.narrow?12:14,col('ink'),'left',800)});
  const gap=8,w=(A.W-20-gap*(n-1))/n;DAMS.forEach((D,i)=>{const b={x:10+i*(w+gap),y:ty,w,h:bh},on=V.dam===i;slab(b,on?(D[3]?col('okbg'):col('badbg')):col('card'),on?(D[3]?col('ok'):col('bad')):col('edge'),on?4:2);
   split(D[0],w-12,A.narrow?13:15).slice(0,2).forEach((r,j,a)=>word(r,b.x+w/2,b.y+bh/2+(j-(a.length-1)/2)*17,A.narrow?13:15,null,'center',800));hot.push({...b,dam:i})})},
 up(y){const tw=A.narrow?A.W*.4:A.W*.4,r={x:10,y:y+4,w:tw,h:A.H-y-16},at=tank(r,UPMAX);hot.push({...r,tank:1});const s=(r.h/UPMAX)*CUBE,bx=r.x+r.w*.55-s/2,by=at(V.b),k=K();
  slab({x:bx,y:by,w:s,h:s},col('card'),col('probe'),3,3);const tp=pa(V.b,1000)*CUBE*CUBE,bp=pa(V.b+CUBE,1000)*CUBE*CUBE,big=pa(UPMAX,1000)*CUBE*CUBE,sc=(r.h*.28)/big;
  k.lineWidth=4;k.strokeStyle=col('arrow');k.fillStyle=col('arrow');const arrow=(x,y0,len,dir)=>{k.beginPath();k.moveTo(x,y0);k.lineTo(x,y0+dir*len);k.stroke();k.beginPath();k.moveTo(x,y0+dir*(len+9));k.lineTo(x-6,y0+dir*len);k.lineTo(x+6,y0+dir*len);k.closePath();k.fill()};
  arrow(bx+s/2,by-13-Math.max(8,tp*sc),Math.max(8,tp*sc),1);arrow(bx+s/2,by+s+13+Math.max(8,bp*sc),Math.max(8,bp*sc),-1);
  const x=r.x+r.w+14;let yy=readout(x,y+14,A.W-x-10,[[`Top: ${m1(V.b)} m`,col('probe'),1],[`Down ${num(tp)} N`,null],[`Bottom: ${m1(V.b+CUBE)} m`,col('probe'),1],[`Up ${num(bp)} N`,null],[`Upthrust ${num(bp-tp)} N`,col('ok'),1]]);
  yy+=6;V.seen.forEach(d=>{word(`\u2713 ${m1(d)} m: ${num(pa(d+CUBE,1000)*CUBE*CUBE-pa(d,1000)*CUBE*CUBE)} N`,x,yy,A.narrow?14:15,col('ok'),'left',800);yy+=22})}};
const DONE={deep:()=>MARKS.every(d=>V.read[d]!=null),dens:()=>LIQ.every((_,i)=>V.tried[i]!=null),shape:()=>POTS.every((_,i)=>V.pot[i]),aim:()=>V.ai>=AIMS.length,dam:()=>!!V.held,up:()=>V.seen.length>=3};
function render(){const part=PARTS[A.step];hot=[];K().fillStyle=col('back');K().fillRect(0,0,A.W,A.H);
 if(part==='chal'){const y=top('Challenge: p = hρg. Depth and density, not width or runniness.',1);word('p = h ρ g',A.W/2,y+(A.H-y)/2,A.narrow?38:52,col('probe'),'center',800);return}
 const won=DONE[part]();SCENE[part](top(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: drag inside a tank to move the probe or block; tap a tile or container */
const depthAt=(p,r,maxd)=>(p.y-r.y)/r.h*maxd;
function down(p){const z=[...hot].reverse().find(q=>within(p,q));if(!z)return false;if(z.tank){grab={r:z};move(p);return true}pick(z);return false}
function pick(z){if(z.liq!=null)liquid(z.liq);else if(z.pot!=null)bottom(z.pot);else if(z.dam!=null)dam(z.dam)}
function move(p){if(!grab)return;const up=PARTS[A.step]==='up',d=depthAt(p,grab.r,up?UPMAX:MAXD);if(up)V.b=Math.max(0,Math.min(UPMAX-1,d-CUBE/2));else V.h=Math.max(0,Math.min(MAXD,d));A.redraw()}
function up(){if(!grab)return;grab=null;PARTS[A.step]==='up'?cubeTo(V.b):probeTo(V.h)}
/* buttons for everything the canvas does */
function controls(){if(!row)return;row.innerHTML='';const part=PARTS[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(part==='deep'||part==='aim'){b('Probe up 0.5 m',()=>probeTo(V.h-.5));b('Probe down 0.5 m',()=>probeTo(V.h+.5));b('Probe down 2 m',()=>probeTo(V.h+2))}
 if(part==='dens')LIQ.forEach(([n],i)=>b(`Test ${n}`,()=>liquid(i)));
 if(part==='shape')POTS.forEach(([n],i)=>b(`Read the ${n.toLowerCase()}`,()=>bottom(i)));
 if(part==='dam')DAMS.forEach(([n],i)=>b(`Test: ${n}`,()=>dam(i)));
 if(part==='up'){b('Block up 0.5 m',()=>cubeTo(V.b-.5));b('Block down 0.5 m',()=>cubeTo(V.b+.5));b('Block down 1 m',()=>cubeTo(V.b+1))}}
/* challenge */
function nextQ(){qi++;const Q=QS[qi%QS.length],sh=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(sh),...all.slice(0,sh)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const box=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},box,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(line)}
/* steps */
function clean(){gen++;grab=null;for(const k in V)delete V[k];Object.assign(V,{h:0,read:{},liq:null,tried:{},pot:{},ai:0,dam:null,held:0,b:1,seen:[],msg:null,wrong:false,check:()=>{}})}
function enter(i){clean();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const part=PARTS[i];
 V.check=()=>{if(A.step===i&&!A.isDone&&DONE[part]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Deeper means more pressure',p:'The water above pushes down on everything below it. In a liquid, p = h × ρ × g, with h in m and ρ in kg/m³.',
 predict:{q:'At 4 m, compared with 2 m, the pressure from the water is…',opts:['a little more','twice as big'],ans:1},
 task:'Read the pressure at 2 m, 4 m and 6 m',show:()=>demo(0,MARKS.map(d=>()=>probeTo(d)),600),go:()=>enter(0)},
{h:'Denser liquid, more pressure',p:'Same depth, different liquids. Density ρ is mass per cubic metre.',
 predict:{q:'At 3 m, which gives more pressure: sunflower oil or glycerol?',opts:['Oil: it is runnier','Glycerol: it is denser'],ans:1},
 task:'Test all four liquids',show:()=>demo(1,LIQ.map((_,i)=>()=>liquid(i)),500),go:()=>enter(1)},
{h:'Shape does not matter',p:'The wide tank holds far more water than the tube. Does that change the pressure at the bottom?',
 predict:{q:'Which container has the greatest pressure at the bottom?',opts:['The wide tank: most water','All the same: same depth'],ans:1},
 task:'Read all three bottoms',show:()=>demo(2,POTS.map((_,i)=>()=>bottom(i)),500),go:()=>enter(2)},
{h:'Work backwards',p:'Rearrange p = hρg to h = p ÷ (ρg). In fresh water ρg = 1000 × 9.8 = 9800 Pa per metre.',
 task:'Find all three target depths',show:()=>demo(3,AIMS.map(a=>()=>probeTo(a/9.8)),650),go:()=>enter(3)},
{h:'Why dams are thicker at the bottom',p:'Water pushes on the dam at every depth, and the push grows with depth. Hoover Dam is about 200 m thick at the base and 14 m at the top.',
 task:'Find the dam shape that holds',show:()=>demo(4,[()=>dam(0),()=>dam(2)],700),go:()=>enter(4)},
{h:'Upthrust from pressure',p:'The bottom face is deeper than the top face, so it is pushed harder. Force = pressure × area. The difference is the upthrust.',
 predict:{q:'Push the block deeper. The upthrust…',opts:['gets bigger','stays the same'],ans:1},
 task:'Read the upthrust at three depths',show:()=>demo(5,[.5,1.5,2.5].map(d=>()=>cubeTo(d)),600),go:()=>enter(5)},
{h:'Challenge',p:'',go:()=>{clean();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.45,draw:()=>render(),onStep:Z=>{chal.hidden=Z.step!==6;row.hidden=Z.step===6;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Liquid pressure lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clean();
  A.gest({down,move,up});controls()}}).start()})})();
