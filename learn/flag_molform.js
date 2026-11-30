/* Flagship – Molecular formula from empirical formula and Mr (Chemistry, ages 16-18; AQA 7405 3.1.2.3, OCR A
   2.1.3). The learner stacks copies of an empirical-formula unit until the stack's mass equals Mr and watches every
   subscript scale together (CH2 x 4 = C4H8), reads Mr from the molecular ion peak of a mass spectrum (not the base
   peak, not M+1), builds n = Mr / empirical mass the right way up for glucose, meets one empirical formula that is
   already molecular (CH4O) and one that cannot exist alone (CH3 -> C2H6), and finishes the route from percentages.
   Not flagempf (percentages to the empirical formula) or flagtof/the molecular ion lab. Data: molform_art.js. */
(()=>{const M=MLF;
function slip(tag){let m='Find n = Mr ÷ empirical mass, then multiply every subscript by n.';
 if(tag==='only')m='Multiply every subscript by n, not just one element: CH₂ × 5 is C₅H₁₀.';
 if(tag==='same')m='The empirical formula is only the simplest ratio. Mr is a whole multiple n of the empirical mass, so multiply each subscript by n.';
 if(tag==='base')m='The tallest peak is the base peak, usually a fragment ion. Mr comes from M⁺, the peak with the highest m/z apart from the tiny M+1.';
 if(tag==='m1')m='The tiny peak one unit above M⁺ is M+1, from molecules that contain one carbon-13 atom. Mr is the M⁺ peak.';
 if(tag==='flip')m='That divides the wrong way up. n = Mr ÷ empirical mass = 60 ÷ 30.0 = 2, and n can never be below 1.';
 if(tag==='sub')m='n is a multiplier, not a difference: 60 ÷ 30.0 = 2, not 60 − 30.';
 if(tag==='mr')m='Mr is a mass, not the number of units. CH has mass 13.0, so n = 78 ÷ 13.0 = 6: C₆H₆.';
 if(tag==='round')m='n must be a whole number, so do not round. A value like 2.5 means the empirical formula or Mr is wrong: check the ratio step (1 : 2.5 should have been doubled) and the M⁺ peak.';
 if(tag==='half')m='Atoms come whole, so formula subscripts are whole numbers. Recheck the working instead.';
 if(tag==='double')m='Mr 32 equals the empirical mass 32.0, so n = 1 and the molecular formula is CH₄O itself.';
 if(tag==='drop')m='Keep every element. CH₄ has mass 16.0, not 32: the oxygen is part of the formula.';return m}
VIS.reg('flagmolform',c=>{
let A,pad,quiz,qi=-1,run=0,hold=null,G={};const S={};
const MODE=['stack','spec','frac','stack','stack','quiz'],N0=[[1],[1],[1],[3,1],[1]];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const goal=()=>M.TASKS[A.step][S.g],em=()=>M.mass(goal().ef);
function tell(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg+' '+now());buttons();A.redraw();S.check()}
function now(){const m=MODE[A.step];if(m==='frac')return S.top?`The fraction is ${S.top==='mr'?'180':'30.0'} over ${S.top==='mr'?'30.0':'180'}.`:'The fraction is empty.';
 if(m==='spec'&&S.mr==null)return'No peak chosen yet.';const T=goal();return`Stack: ${S.n} × ${M.fml(T.ef,1)} = ${M.fml(T.ef,S.n)}, mass ${M.f1(S.n*em())}; Mr ${S.mr}.`}
function load(gi){S.g=gi;const T=goal();S.n=N0[A.step][gi]||1;S.mr=MODE[A.step]==='spec'?null:T.mr}
/* ---- the stack of empirical units ---- */
function setN(v){if(S.won)return;if(S.mr==null)return tell('Read Mr first: tap the molecular ion peak in the spectrum.',true);
 v=Math.max(1,Math.min(8,v));if(v===S.n)return;S.n=v;A.sound.tick();const T=goal(),m=v*em(),f=M.fml(T.ef,v);
 if(Math.abs(m-S.mr)<1e-6){const msg=`${v} × ${M.f1(em())} = ${M.f1(m)} = Mr, so the molecular formula is ${f}.`;
  if(S.g+1<M.TASKS[A.step].length){load(S.g+1);A.sound.pop();return tell(msg+` Next: ${M.fml(goal().ef,1)}, Mr ${goal().mr}.`,false)}
  S.won=1;A.sound.pop();return tell(msg,false)}
 tell(m<S.mr?`${f}: ${v} × ${M.f1(em())} = ${M.f1(m)}, lighter than Mr ${S.mr}. Add a unit.`:`${f}: ${v} × ${M.f1(em())} = ${M.f1(m)}, heavier than Mr ${S.mr}. Take a unit off.`,true)}
/* ---- reading the spectrum ---- */
function pick(mz){if(S.won||S.mr!=null)return;A.sound.tick();
 if(mz===88){S.mr=88;return tell('M⁺ is at m/z 88, the highest m/z apart from M+1, so Mr = 88. Now stack C₂H₄O units (44.0 each).',false)}
 if(mz===89)return tell('m/z 89 is the small M+1 peak: molecules with one carbon-13 atom. Mr is one unit lower.',true);
 if(mz===43)return tell('m/z 43 is the base peak, the most common ion, but it is a fragment (CH₃CO⁺), not the whole molecule.',true);
 tell(`m/z ${mz} is a fragment ion: the molecule has broken. M⁺ is further right.`,true)}
/* ---- building n = top ÷ bottom ---- */
function place(card,slot){if(S.won)return;const other=card==='mr'?'em':'mr';S.top=slot==='top'?card:other;A.sound.tick();
 if(S.top==='mr'){S.won=1;A.sound.pop();return tell('n = 180 ÷ 30.0 = 6. Multiply each subscript by 6: C₆H₁₂O₆.',false)}
 const e=run;tell('30.0 ÷ 180 = 0.17: n would be less than 1, a molecule lighter than its own simplest unit. Turn the fraction over.',true);
 setTimeout(()=>{if(e===run&&!S.won){S.top=null;A.redraw()}},1600)}
/* ---- drawing ---- */
function txt(g,t,x,y,size,col,al,w){g.font=`${w||700} ${size}${M.F}`;g.fillStyle=col;g.textAlign=al||'left';g.textBaseline='middle';g.fillText(t,x,y)}
function knob(g,r,sym,dk,off){g.fillStyle=off?(dk?'#334155':'#e2e8f0'):M.BLUE;M.rr(g,r.x,r.y,r.w,r.h,10);g.fill();txt(g,sym,r.x+r.w/2,r.y+r.h/2+1,22,off?(dk?'#94a3b8':'#475569'):'#ffffff','center',900)}
function drawStack(g,y0,dk,ink){const W=A.W,H=A.H,T=goal(),room=H-y0-14,bw=Math.min(120,W*.3),bh=Math.min(34,(room-8)/8),x=16,yb=H-14;
 G.stack={x,y:yb-8*bh,w:bw,h:8*bh,bh,yb};g.strokeStyle=dk?'#475569':'#cbd5e1';g.setLineDash([4,4]);g.strokeRect(x,yb-8*bh,bw,8*bh);g.setLineDash([]);
 for(let i=0;i<S.n;i++){const y=yb-(i+1)*bh;g.fillStyle=['#bfdbfe','#c7d2fe'][i%2];M.rr(g,x+2,y+2,bw-4,bh-4,6);g.fill();txt(g,M.fml(T.ef,1),x+bw/2,y+bh/2,Math.min(16,bh*.55),M.INK,'center',800)}
 const tx=x+bw+18,tw=W-tx-12,lh=A.narrow?24:30,fs=A.narrow?15:18,m=S.n*em(),ok=Math.abs(m-S.mr)<1e-6;let y=y0+14;
 txt(g,`n = ${S.n}`,tx,y,fs+2,ink,'left',900);y+=lh;txt(g,M.fml(T.ef,S.n),tx,y,fs+8,ok?(dk?'#86efac':M.OK):ink,'left',900);y+=lh+4;
 txt(g,`${S.n} × ${M.f1(em())} = ${M.f1(m)}`,tx,y,fs,ink);y+=lh;txt(g,`Mr = ${S.mr}`,tx,y,fs,ink);y+=lh*.8;
 const top=Math.max(m,S.mr)*1.15,bar=(v,yy,col)=>{g.fillStyle=col;g.fillRect(tx,yy,tw*v/top,14)};bar(m,y,'#3b82f6');bar(S.mr,y+20,dk?'#86efac':'#059669');
 txt(g,'stack',tx+tw*m/top+6>tx+tw-40?tx:tx+tw*m/top+6,y+7+(tx+tw*m/top+6>tx+tw-40?-12:0),11,ink);txt(g,'Mr',tx+tw*S.mr/top+6>tx+tw-24?tx:tx+tw*S.mr/top+6,y+27+(tx+tw*S.mr/top+6>tx+tw-24?14:0),11,ink);y+=56;
 G.minus={x:tx,y:Math.min(y,H-60),w:54,h:48};G.plus={x:tx+64,y:Math.min(y,H-60),w:54,h:48};knob(g,G.minus,'−',dk,S.n<=1);knob(g,G.plus,'+',dk,S.n>=8)}
function drawSpec(g,y0,dk,ink){const W=A.W,H=A.H,l=44,r=W-14,t=y0+16,b=H-44,X=mz=>l+(mz-20)/(95-20)*(r-l),Y=p=>b-(b-t)*p/100;G.peaks=[];
 g.strokeStyle=ink;g.lineWidth=1.5;g.beginPath();g.moveTo(l,t);g.lineTo(l,b);g.lineTo(r,b);g.stroke();
 for(let v=20;v<=90;v+=10){txt(g,String(v),X(v),b+12,11,ink,'center')}txt(g,'m/z',(l+r)/2,b+30,12,ink,'center',800);
 g.save();g.translate(12,(t+b)/2);g.rotate(-Math.PI/2);txt(g,'abundance %',0,0,11,ink,'center');g.restore();
 M.PEAKS.forEach(([mz,p])=>{const x=X(mz),y=Y(Math.max(p,2.5)),chosen=S.mr===mz;g.strokeStyle=chosen?(dk?'#86efac':M.OK):(dk?'#93c5fd':M.BLUE);g.lineWidth=chosen?6:4;
  g.beginPath();g.moveTo(x,b);g.lineTo(x,y);g.stroke();if(mz<85)txt(g,String(mz),x,y-9,A.narrow?10:12,ink,'center',800);G.peaks.push({mz,x})});
 /* zoom box: m/z 86-91, so M+ and M+1 are far enough apart to read and tap */
 const zw=Math.min(150,W*.4),zh=Math.min(110,(b-t)*.5),zx=r-zw,zy=t,Z=mz=>zx+(mz-85.5)/6*zw,zb=zy+zh-18;G.zoom={x:zx,y:zy,w:zw,h:zh};G.zpk=[];
 g.fillStyle=dk?'#1e293b':'#ffffff';M.rr(g,zx,zy,zw,zh,8);g.fill();g.strokeStyle=dk?'#94a3b8':M.RIM;g.lineWidth=1.2;g.stroke();txt(g,'zoom: m/z 86 to 91',zx+6,zy+10,10,ink);
 g.strokeStyle=dk?'#94a3b8':M.RIM;g.beginPath();g.moveTo(Z(85.7),zb);g.lineTo(Z(91.3),zb);g.stroke();g.beginPath();g.moveTo(X(86),b);g.lineTo(zx+4,zy+zh);g.moveTo(X(91),b);g.lineTo(zx+zw-4,zy+zh);g.setLineDash([3,4]);g.stroke();g.setLineDash([]);
 M.PEAKS.filter(([mz])=>mz>85).forEach(([mz,p])=>{const x=Z(mz),h=Math.max(6,(zh-40)*p/10);g.strokeStyle=dk?'#93c5fd':M.BLUE;g.lineWidth=6;g.beginPath();g.moveTo(x,zb);g.lineTo(x,zb-h);g.stroke();txt(g,String(mz),x,zb+9,11,ink,'center',800);G.zpk.push({mz,x})})}
function drawFrac(g,y0,dk,ink){const W=A.W,H=A.H,cw=Math.min(150,W*.38),ch=52,cx=W/2,mid=y0+(H-y0)*.55;
 const slot=(k,y)=>({x:cx-cw/2,y,w:cw,h:ch,k});G.top=slot('top',mid-ch-14);G.bot=slot('bot',mid+14);
 txt(g,'n =',G.top.x-58,mid,22,ink,'left',900);g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.moveTo(cx-cw/2-6,mid);g.lineTo(cx+cw/2+6,mid);g.stroke();
 [G.top,G.bot].forEach(s=>{g.setLineDash([6,5]);g.strokeStyle=dk?'#94a3b8':M.RIM;g.lineWidth=2;M.rr(g,s.x,s.y,s.w,s.h,10);g.stroke();g.setLineDash([])});
 const card=(k,x,y)=>{g.fillStyle=k==='mr'?'#fde68a':'#bfdbfe';M.rr(g,x,y,cw,ch,10);g.fill();txt(g,k==='mr'?'Mr = 180':'CH₂O = 30.0',x+cw/2,y+ch/2,A.narrow?16:19,M.INK,'center',800);return{x,y,w:cw,h:ch,k}};
 G.cards=[];if(S.top){card(S.top,G.top.x,G.top.y);card(S.top==='mr'?'em':'mr',G.bot.x,G.bot.y)}
 else{const yy=y0+8;[['mr',W/2-cw-8],['em',W/2+8]].forEach(([k,x])=>{const d=hold&&hold.k===k?hold:null;G.cards.push(card(k,d?d.x:x,d?d.y:yy))});
  txt(g,'top ÷ bottom',cx+cw/2+12,mid,12,ink)}}
function draw(){const g=A.ctx,dk=A.col.dark,ink=dk?M.PALE:M.INK;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);G={};const m=MODE[A.step];
 if(m==='quiz'){const y=M.head(g,A.W,A.narrow,dk,'Challenge: molecular formulae',1),Q=M.QS[Math.max(0,qi)%M.QS.length],f=`800 ${A.narrow?19:23}${M.F}`,L=M.words(g,Q.q,A.W-40,f);
  g.font=f;g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>g.fillText(t,A.W/2,(y+A.H)/2+(i-(L.length-1)/2)*28));return}
 const y0=M.head(g,A.W,A.narrow,dk,S.won?M.DONE[A.step]:M.TXT[A.step],S.won,S.msg,S.bad);
 if(m==='frac')drawFrac(g,y0,dk,ink);else if(m==='spec'&&S.mr==null)drawSpec(g,y0,dk,ink);else drawStack(g,y0,dk,ink);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];if(m==='quiz'||S.won)return false;
 if(m==='spec'&&S.mr==null){let best=null;(hit(p,G.zoom)?G.zpk:G.peaks||[]).forEach(k=>{const d=Math.abs(k.x-p.x);if(d<16&&(!best||d<best.d))best={d,mz:k.mz}});if(best)pick(best.mz);return false}
 if(m==='frac'){const cd=(G.cards||[]).find(r=>hit(p,r));if(cd){hold={k:cd.k,x:cd.x,y:cd.y,ox:p.x-cd.x,oy:p.y-cd.y};return true}return false}
 if(hit(p,G.minus)){setN(S.n-1);return false}if(hit(p,G.plus)){setN(S.n+1);return false}
 if(G.stack&&hit(p,{x:G.stack.x-10,y:G.stack.y-20,w:G.stack.w+20,h:G.stack.h+30})){hold={k:'st'};move(p);return true}return false}
function move(p){if(!hold)return;if(hold.k==='st'){const s=G.stack;setN(Math.ceil((s.yb-p.y)/s.bh))}else{hold.x=p.x-hold.ox;hold.y=p.y-hold.oy;A.redraw()}}
function up(){if(!hold)return;const h=hold;hold=null;if(h.k==='st')return;const r={x:h.x,y:h.y,w:G.top.w,h:G.top.h},cy=r.y+r.h/2;
 const near=s=>Math.abs(cy-(s.y+s.h/2))<s.h&&Math.abs(r.x-s.x)<s.w*.8;if(near(G.top))place(h.k,'top');else if(near(G.bot))place(h.k,'bot');else A.redraw()}
/* ---- buttons ---- */
function buttons(){if(!pad)return;pad.innerHTML='';const m=MODE[A.step];if(m==='quiz'||S.won)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(m==='spec'&&S.mr==null){M.PEAKS.forEach(([mz])=>b(`Peak m/z ${mz}`,()=>pick(mz)));return}
 if(m==='frac'){b('Put Mr on top',()=>place('mr','top'));b('Put empirical mass on top',()=>place('em','top'));return}
 b('Add a unit',()=>setN(S.n+1));b('Remove a unit',()=>setN(S.n-1))}
/* ---- challenge ---- */
function ask(){qi++;const Q=M.QS[qi%M.QS.length],all=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,opts=all.slice(k).concat(all.slice(0,k));
 quiz.innerHTML='';c.el('p',{},quiz,'').innerHTML=`<b>${Q.q}</b>`;const row=c.el('div',{class:'fl-pick',role:'group','aria-label':'Choose one answer'},quiz),fb=c.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz,'');
 opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(x=>x.disabled=true);const good=tag==='ok',m=good?`\u2713 Yes: ${Q.a}.`:'\u2717 '+slip(tag);
  if(good)A.win();else A.sound.miss();fb.textContent=m+' ';c.el('button',{type:'button',class:'linkish'},fb,'Next one \u2192').onclick=ask;c.say(m)}});
 c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
/* ---- steps ---- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{n:1,g:0,mr:null,top:null,won:0,msg:null,bad:false,check:()=>{}})}
function enter(i){reset();if(MODE[i]!=='frac')load(0);c.say(M.DESC[i]);A.cv.setAttribute('aria-label',M.DESC[i]);
 S.check=()=>{if(A.step===i&&!A.isDone&&S.won&&(!STEPS[i].predict||A.pred[i]!=null))A.done(M.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,fs){STEPS[i].go();const e=run;fs.forEach((f,k)=>setTimeout(()=>{if(e===run)f()},380+k*420))}
const STEPS=[
{h:'Copies of the unit',p:M.TXT[0],predict:{q:'Empirical formula CH₂, Mr = 56. What is the molecular formula?',opts:['CH₂','C₄H₂','C₄H₈'],ans:2},task:'Stack CH₂ units until the mass is 56',show:()=>demo(0,[()=>setN(2),()=>setN(3),()=>setN(4)]),go:()=>enter(0)},
{h:'Mr from M⁺',p:M.TXT[1],predict:{q:'Which peak gives Mr?',opts:['The tallest peak, m/z 43','The M⁺ peak, m/z 88','The small last peak, m/z 89'],ans:1},task:'Tap M⁺, then stack C₂H₄O units',show:()=>demo(1,[()=>pick(88),()=>setN(2)]),go:()=>enter(1)},
{h:'n the right way up',p:M.TXT[2],predict:{q:'What is n for glucose (CH₂O, Mr 180)?',opts:['0.17, from 30 ÷ 180','6, from 180 ÷ 30','150, from 180 − 30'],ans:1},task:'Put the masses into n = top ÷ bottom',show:()=>demo(2,[()=>place('mr','top')]),go:()=>enter(2)},
{h:'n = 1, and CH₃',p:M.TXT[3],predict:{q:'Ethane: empirical formula CH₃, Mr = 30. Molecular formula?',opts:['CH₃: it is already the formula','C₂H₆','C₃₀H₉₀'],ans:1},task:'Find n for methanol, then for ethane',show:()=>demo(3,[()=>setN(2),()=>setN(1),()=>setN(2)]),go:()=>enter(3)},
{h:'From percentages',p:M.TXT[4],task:'Stack CH₂ units until the mass is 42',show:()=>demo(4,[()=>setN(2),()=>setN(3)]),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.12,draw,onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},c.el('div',{class:'fl-below'},A.below));quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
