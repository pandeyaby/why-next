/* Flagship – Aerobic respiration (Science, ages 12-13). Five scenes and a challenge: build glucose + oxygen -> carbon
   dioxide + water from word cards (light, nitrogen and energy are traps); tap where respiration happens in a muscle,
   leaf and root cell (mitochondria, not the nucleus or chloroplasts); set breathing rate and heart rate so oxygen
   delivery meets the muscles' need while walking and jogging (delivery is limited by whichever is lower); run the
   limewater and germinating-pea tests; and balance the symbol equation by counting atoms. Not flagcells (cell parts),
   flagbreath or flagphoto. Data and pictures: aerob_art.js. */
(()=>{const K=RESPKIT,{TOKENS,TOKWHY,CELLS,PARTWHY,LEVELS,BRK,HRK,TESTS,MOLS,GLU,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* the reply to a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Respiration: glucose + oxygen \u2192 carbon dioxide + water, in the mitochondria of every living cell.';
 if(tag==='make')m='Energy is never made or used up. Respiration releases energy stored in glucose, and the cell uses it to move, grow and keep warm.';
 if(tag==='turn')m='Oxygen does not turn into carbon dioxide. The oxygen you breathe in ends up in water; the carbon in CO\u2082 comes from glucose.';
 if(tag==='lungs')m='Gases are exchanged in the lungs, but the reaction happens inside cells all over the body.';
 return m}
VIS.reg('flagaerob',c=>{
let A,ctl,quiz,qn=-1,gen=0,drag=null,zones=[];const S={};
const SCENE=['eq','cells','ex','tests','atoms','quiz'];
const inBox=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,fg=()=>dk()?PALE:INK,ok=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,sel=()=>dk()?'#93c5fd':PICK;
/* every action: speak it, describe the canvas, redraw, then test the task */
function report(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* scene 0: put word t in slot s (0, 1 go in; 2, 3 come out) */
function place(t,s){if(t==null||S.slot.includes(t)||S.slot[s]!=null)return;const [w,side]=TOKENS[t];S.pick=null;
 if(side!==(s<2?0:1)){S.miss=t;return report(TOKWHY[w],true)}
 S.slot[s]=t;S.miss=null;report(side===0?`Yes: ${w} is used up. It goes in.`:`Yes: ${w} is made. It comes out.`)}
const freeSlot=t=>{const side=TOKENS[t][1];const a=side===1?[2,3]:[0,1];return a.find(s=>S.slot[s]==null)??(side<0?0:a[0])};
/* scene 1: tap part kind in cell ci */
function tapPart(ci,kind){if(S.found[ci])return report(`You found the mitochondria in the ${CELLS[ci].toLowerCase()} already.`);
 if(kind!=='mito'){S.wrongPart=[ci,kind];return report(PARTWHY[kind],true)}
 S.found[ci]=true;S.wrongPart=null;report(ci===0?'Yes: mitochondria. Muscle cells have lots, because they release a lot of energy.':ci===1?'Yes: leaf cells respire in their mitochondria too, day and night.':'Yes: root cells have no chloroplasts, but they still respire in their mitochondria.')}
/* scene 2: set breathing (br) or heart rate (hr), then check the oxygen delivered */
const lungO=()=>S.br/BRK,heartO=()=>S.hr/HRK,deliv=()=>Math.min(lungO(),heartO());
function setV(k,v,quiet){if(S.lv>=LEVELS.length)return;S[k]=k==='br'?Math.max(10,Math.min(50,Math.round(v))):Math.max(50,Math.min(200,Math.round(v/5)*5));if(!quiet)judge()}
function judge(){const L=LEVELS[S.lv],need=L.need;
 if(deliv()>=need){const msg=`${L.name}: ${S.br} breaths and ${S.hr} beats a minute deliver ${deliv().toFixed(1)}\u00d7 resting oxygen. Enough!`;S.lv++;return report(msg+(S.lv<LEVELS.length?` Now try ${LEVELS[S.lv].name.toLowerCase()}.`:''))}
 if(lungO()>=need)return report('The lungs take in plenty of oxygen, but the blood is not moving fast enough to carry it. Raise the heart rate.',true);
 if(heartO()>=need)return report('The heart pumps fast, but the lungs are not bringing in enough oxygen. Breathe faster.',true);
 report(`Not enough oxygen for ${L.name.toLowerCase()}: the muscle cells need ${need}\u00d7 resting. Raise breathing and heart rate.`,true)}
/* scene 3: run test k */
function runTest(k){if(S.ran[k])return report('You ran that test already.');S.ran[k]=true;const T=TESTS.find(t=>t.k===k);
 if(k==='peas')A.tween(S,{tLive:25},900);else A.tween(S,k==='out'?{milkOut:1}:{milkIn:.08},900);report(T.res)}
/* scene 4: change how many of molecule i */
const tally=side=>{const t={C:0,H:0,O:0};if(side===0)for(const e in GLU)t[e]+=GLU[e];MOLS.forEach((m,i)=>{if(m.side===side)for(const e in m.a)t[e]+=m.a[e]*S.n[i]});return t};
function setN(i,v){S.n[i]=Math.max(1,Math.min(9,v));const L=tally(0),R=tally(1);
 if(L.C===R.C&&L.H===R.H&&L.O===R.O)return report('Balanced! 6 carbon, 12 hydrogen and 18 oxygen atoms on each side. The 6 carbons in the 6 CO\u2082 all came from glucose.');
 if(L.C!==R.C)return report(`Carbon: ${L.C} on the left, ${R.C} on the right. Each carbon atom from glucose leaves in one CO\u2082.`,true);
 if(L.H!==R.H)return report(`Hydrogen: ${L.H} on the left, ${R.H} on the right. The hydrogen from glucose leaves in water, 2 per H\u2082O.`,true);
 report(`Oxygen: ${L.O} on the left, ${R.O} on the right. Change the number of O\u2082 molecules breathed in.`,true)}
/* ---------- drawing ---------- */
function card(z,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.rr(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function txt(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||700} ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?15:17,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=fg();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,ls=K.wrap(g,S.msg,A.W-32,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?no():ok();ls.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=ls.length*(px+3)+6}
 return y}
const DRAW={
 eq(y){const g=A.ctx,nar=A.narrow,sh=nar?44:52,sw=(A.W-(nar?40:110))/(nar?2:4),fs=nar?14:16;let sl;
  if(nar){sl=[0,1,2,3].map(i=>({x:14+(i%2)*(sw+12),y:y+6+(i>1?sh+34:0),w:sw,h:sh}));txt('+',A.W/2,sl[0].y+sh/2,22);txt('+',A.W/2,sl[2].y+sh/2,22);txt('\u2193  energy released',A.W/2,y+sh+23,14,ok(),'center',800)}
  else{sl=[0,1,2,3].map(i=>({x:12+i*(sw+28)+(i>1?14:0),y:y+10,w:sw,h:sh}));txt('+',sl[0].x+sw+14,y+10+sh/2,22);txt('\u2192',sl[1].x+sw+21,y+10+sh/2,26);txt('+',sl[2].x+sw+14,y+10+sh/2,22);txt('energy released',sl[1].x+sw+21,y+sh+24,13,ok(),'center',800)}
  sl.forEach((z,s)=>{const t=S.slot[s];card(z,t!=null?'ok':drag&&inBox(drag,z)?'on':'');txt(t!=null?TOKENS[t][0]:s<2?'goes in':'comes out',z.x+z.w/2,z.y+z.h/2,t!=null?fs:13,t!=null?fg():dk()?'#94a3b8':'#64748b',0,t!=null?800:600);zones.push({...z,slot:s})});
  const top=sl[3].y+sh+(nar?16:40),cols=nar?2:4,cw=(A.W-20-(cols-1)*10)/cols,ch=Math.min(50,(A.H-top-10)/Math.ceil(TOKENS.length/cols)-10);
  TOKENS.forEach(([w],t)=>{if(S.slot.includes(t))return;let z={x:10+(t%cols)*(cw+10),y:top+Math.floor(t/cols)*(ch+10),w:cw,h:ch};const home=z;if(drag&&drag.t===t)z={...z,x:drag.x-cw/2,y:drag.y-ch/2};
   card(z,S.miss===t?'no':S.pick===t?'on':'');txt(w,z.x+z.w/2,z.y+z.h/2,fs,0,0,800);if(!drag)zones.push({...home,tok:t})})},
 cells(y){const n=3,nar=A.narrow,gap=10,bw=nar?A.W-20:(A.W-20-gap*2)/3,bh=nar?(A.H-y-gap*2-60)/3:Math.min(bw*1.05,A.H-y-40);
  for(let ci=0;ci<n;ci++){const b=nar?{x:10+(A.W-20-Math.min(bw,bh*1.6))/2,y:y+24+ci*(bh+gap+18),w:Math.min(bw,bh*1.6),h:bh}:{x:10+ci*(bw+gap),y:y+28,w:bw,h:bh};
   txt(CELLS[ci]+(S.found[ci]?' \u2713':''),b.x+b.w/2,b.y-12,nar?14:15,S.found[ci]?ok():fg(),0,800);
   K.drawCell(A.ctx,ci,b,dk(),p=>S.found[ci]&&p.kind==='mito'?OK:S.wrongPart&&S.wrongPart[0]===ci&&S.wrongPart[1]===p.kind?BAD:null);
   zones.push({...b,cell:ci,b});K.cellParts(ci,b).forEach(p=>zones.push({x:p.x-Math.max(22,p.r*1.3),y:p.y-Math.max(22,p.r*1.3),w:Math.max(44,p.r*2.6),h:Math.max(44,p.r*2.6),cell:ci,part:p.kind}))}},
 ex(y){const g=A.ctx,lv=Math.min(S.lv,LEVELS.length-1),L=LEVELS[lv],tabs=LEVELS.map((V,i)=>({x:10+i*(A.W-20)/3,y,w:(A.W-20)/3-6,h:32}));
  tabs.forEach((z,i)=>{card(z,i<S.lv?'ok':i===lv&&S.lv<LEVELS.length?'on':'');txt(LEVELS[i].name+(i<S.lv?' \u2713':''),z.x+z.w/2,z.y+16,A.narrow?13:15,0,0,800)});
  const top=y+48,bot=A.H-40,H=bot-top,cols=[{k:'br',x:A.W*.18,lab:'Breaths/min',min:10,max:50},{k:'hr',x:A.W*.5,lab:'Heart beats/min',min:50,max:200}];
  cols.forEach(C=>{const v=S[C.k],f=(v-C.min)/(C.max-C.min),hy=bot-f*H;g.fillStyle=dk()?'#334155':'#e2e8f0';K.rr(g,C.x-7,top,14,H,7);g.fill();g.fillStyle=sel();K.rr(g,C.x-7,hy,14,bot-hy,7);g.fill();
   g.beginPath();g.arc(C.x,hy,15,0,7);g.fillStyle=sel();g.fill();g.strokeStyle=dk()?'#0f172a':'#fff';g.lineWidth=3;g.stroke();txt(C.lab,C.x,bot+16,A.narrow?12:14,0,0,800);txt(String(v),C.x+(A.narrow?30:36),hy,A.narrow?14:16,0,'left',800);
   zones.push({x:C.x-34,y:top-20,w:68,h:H+40,slider:C})});
  const mx=A.W*.78,mw=Math.min(54,A.W*.14),maxO=3,need=L.need,dv=deliv(),fy=v=>bot-Math.min(1,v/maxO)*H;
  g.fillStyle=dk()?'#1e293b':'#fff';K.rr(g,mx-mw/2,top,mw,H,8);g.fill();g.strokeStyle=RULE;g.lineWidth=1.5;g.stroke();
  g.fillStyle=dv>=need?OK:'#f97316';K.rr(g,mx-mw/2+4,fy(dv),mw-8,bot-fy(dv),6);g.fill();
  g.setLineDash([6,4]);g.strokeStyle=no();g.lineWidth=3;g.beginPath();g.moveTo(mx-mw/2-8,fy(need));g.lineTo(mx+mw/2+8,fy(need));g.stroke();g.setLineDash([]);
  txt('need',mx-mw/2-12,fy(need),12,no(),'right',800);txt('Oxygen',mx,bot+16,A.narrow?12:14,0,0,800);txt(dv.toFixed(1)+'\u00d7',mx,fy(dv)-12,14,0,0,800)},
 tests(y){const g=A.ctx,nar=A.narrow,cw=(A.W-30)/2,ch=nar?54:46,by=A.H-(nar?3*ch+30:2*ch+20)-6;
  const art={x:10,y:y+4,w:A.W-20,h:by-y-14},tw=Math.min(36,art.w*.09),th=art.h*.62,fw=Math.min(70,art.w*.16),fh=art.h*.72;
  [['A: in',S.milkIn,art.x+art.w*.12],['B: out',S.milkOut,art.x+art.w*.3]].forEach(([l,m,x])=>{K.tube(g,x,art.y+art.h*.1,tw,th,m,dk());txt(l,x+tw/2,art.y+art.h*.86,13,0,0,800)});
  [['living',S.tLive,art.x+art.w*.56,false],['boiled',20,art.x+art.w*.8,true]].forEach(([l,t,x,dead])=>{K.flask(g,x-fw/2,art.y+art.h*.04,fw,fh,t,dead,dk());txt(l,x,art.y+art.h*.83,13,0,0,800);txt(`${Math.round(t)} \u00b0C`,x,art.y+art.h*.95,13,0,0,800)});
  TESTS.forEach((T,i)=>{const z=nar?{x:10,y:by+i*(ch+10),w:A.W-20,h:ch}:{x:10+(i%2)*(cw+10),y:by+Math.floor(i/2)*(ch+10),w:i===2?A.W-20:cw,h:ch};card(z,S.ran[T.k]?'ok':'');txt(T.name+(S.ran[T.k]?' \u2713':''),z.x+z.w/2,z.y+z.h/2,nar?14:15,0,0,800);zones.push({...z,test:T.k})})},
 atoms(y){const g=A.ctx,nar=A.narrow,L=tally(0),R=tally(1),fs=nar?17:22,row=y+30;
  const parts=[['C\u2086H\u2081\u2082O\u2086',null],['+',null],[MOLS[0].f,0],['\u2192',null],[MOLS[1].f,1],['+',null],[MOLS[2].f,2]],W=(A.W-20)/parts.length;
  parts.forEach(([f,i],k)=>{const x=10+W*(k+.5);if(i==null){txt(f,x,row+30,fs,0,0,800);return}
   const up={x:x-W/2+2,y:row-14,w:W-4,h:34},dn={x:x-W/2+2,y:row+46,w:W-4,h:34};card(up,'');card(dn,'');txt('\u25b2',x,up.y+17,16,sel());txt('\u25bc',x,dn.y+17,16,sel());
   txt(`${S.n[i]}${f}`,x,row+30,fs,0,0,800);zones.push({...up,mol:i,d:1},{...dn,mol:i,d:-1})});
  const ty=row+100,bw=(A.W-40)/3,bh=Math.max(40,A.H-ty-40);['C','H','O'].forEach((e,k)=>{const x=20+k*bw,mx=24,sc=bh/mx,same=L[e]===R[e];
   txt(e==='C'?'Carbon':e==='H'?'Hydrogen':'Oxygen',x+bw/2,ty,nar?13:15,0,0,800);
   [[L[e],x+bw*.3,'left'],[R[e],x+bw*.7,'right']].forEach(([v,cx,s])=>{const h=Math.min(bh-20,v*sc);g.fillStyle=same?OK:'#f97316';g.fillRect(cx-12,ty+bh-h,24,h);txt(String(v),cx,ty+bh-h-10,13,0,0,800);txt(s,cx,ty+bh+12,11,dk()?'#cbd5e1':'#475569',0,700)})})}};
const OVER={eq:()=>S.slot.every(s=>s!=null),cells:()=>S.found.every(Boolean),ex:()=>S.lv>=LEVELS.length,tests:()=>TESTS.every(t=>S.ran[t.k]),atoms:()=>{const L=tally(0),R=tally(1);return L.C===R.C&&L.H===R.H&&L.O===R.O}};
function ask(k){if(k==='eq')return'What goes in, and what comes out?';if(k==='cells')return'Tap where aerobic respiration happens in each cell.';
 if(k==='ex')return`${LEVELS[S.lv].name}: muscles need ${LEVELS[S.lv].need}\u00d7 resting oxygen. Set breathing and heart rate.`;if(k==='tests')return'Run all three tests.';return'Make every atom balance.'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: aerobic respiration',1);txt('glucose + oxygen \u2192 carbon dioxide + water',A.W/2,y+(A.H-y)/2,A.narrow?14:20,0,0,800);return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: drag word cards and sliders; tap slots, cell parts, tests and arrows ---------- */
function down(p){const z=[...zones].reverse().find(r=>inBox(p,r));if(!z)return false;
 if(z.tok!=null){drag={t:z.tok,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}
 if(z.slider){drag={sl:z.slider};slide(p);return true}
 if(z.slot!=null){if(S.pick!=null)place(S.pick,z.slot)}else if(z.part)tapPart(z.cell,z.part);else if(z.cell!=null){const b=z.b,edge=Math.min(p.x-b.x,b.x+b.w-p.x,p.y-b.y,b.y+b.h-p.y)<14;tapPart(z.cell,edge?(z.cell===0?'membrane':'wall'):'cytoplasm')}
 else if(z.test)runTest(z.test);else if(z.mol!=null)setN(z.mol,S.n[z.mol]+z.d);return false}
function slide(p){const C=drag.sl,top=SCENE[A.step]==='ex'?zones.find(r=>r.slider===C).y+20:0,H=zones.find(r=>r.slider===C).h-40,f=Math.max(0,Math.min(1,(top+H-p.y)/H));setV(C.k,C.min+f*(C.max-C.min),true);A.redraw()}
function move(p){if(!drag)return;if(drag.sl)return slide(p);drag.x=p.x;drag.y=p.y;A.redraw()}
function up(){if(!drag)return;const d=drag;drag=null;if(d.sl){if(S.lv<LEVELS.length)judge();return}
 if(Math.hypot(d.x-d.x0,d.y-d.y0)<8){S.pick=d.t;S.miss=null;A.redraw();return}const z=zones.find(r=>r.slot!=null&&inBox(d,r));if(z)place(d.t,z.slot);else A.redraw()}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='eq')TOKENS.forEach(([w],t)=>{if(!S.slot.includes(t))b(`Place ${w}`,()=>place(t,freeSlot(t)))});
 if(k==='cells'){const ci=S.found.findIndex(f=>!f);if(ci>=0)[['nucleus','Nucleus'],['mito','Mitochondrion'],...(ci===1?[['chloroplast','Chloroplast']]:[]),[ci===0?'membrane':'wall',ci===0?'Cell membrane':'Cell wall'],['cytoplasm','Cytoplasm']].forEach(([kd,l])=>b(`${CELLS[ci]}: ${l}`,()=>tapPart(ci,kd)))}
 if(k==='ex'&&S.lv<LEVELS.length){b('Breathe faster (+4)',()=>setV('br',S.br+4));b('Breathe slower (\u22124)',()=>setV('br',S.br-4));b('Heart faster (+10)',()=>setV('hr',S.hr+10));b('Heart slower (\u221210)',()=>setV('hr',S.hr-10))}
 if(k==='tests')TESTS.forEach(T=>{if(!S.ran[T.k])b(T.name,()=>runTest(T.k))});
 if(k==='atoms')MOLS.forEach((m,i)=>{b(`More ${m.f}`,()=>setN(i,S.n[i]+1));b(`Fewer ${m.f}`,()=>setN(i,S.n[i]-1))})}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{slot:[null,null,null,null],pick:null,miss:null,found:[false,false,false],wrongPart:null,lv:1,br:LEVELS[0].br,hr:LEVELS[0].hr,ran:{},milkIn:0,milkOut:0,tLive:20,n:[1,1,1],msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'The word equation',p:INTRO[0],predict:{q:'Is energy a product of respiration, like water?',opts:['Yes, respiration makes energy','No, energy is released, not made'],ans:1},task:'Fill all four boxes',
 show:()=>demo(0,[()=>place(6,2),()=>place(0,0),()=>place(1,1),()=>place(2,2),()=>place(3,3)],600),go:()=>open(0)},
{h:'Which part of the cell?',p:INTRO[1],predict:{q:'Do plant cells respire?',opts:['No, plants photosynthesise instead','Yes, day and night'],ans:1},task:'Find the mitochondria in all three cells',
 show:()=>demo(1,[()=>tapPart(0,'nucleus'),()=>tapPart(0,'mito'),()=>tapPart(1,'chloroplast'),()=>tapPart(1,'mito'),()=>tapPart(2,'mito')],600),go:()=>open(1)},
{h:'Oxygen for working muscles',p:INTRO[2],predict:{q:'You start jogging. Why does your breathing speed up?',opts:['To cool you down','To get oxygen in and carbon dioxide out faster'],ans:1},task:'Deliver enough oxygen for walking and jogging',
 show:()=>demo(2,[()=>setV('br',24),()=>setV('hr',100),()=>setV('br',36),()=>setV('hr',155)],700),go:()=>open(2)},
{h:'Evidence for respiration',p:INTRO[3],task:'Run all three tests',show:()=>demo(3,[()=>runTest('in'),()=>runTest('out'),()=>runTest('peas')],900),go:()=>open(3)},
{h:'Count the atoms',p:INTRO[4],predict:{q:'Where does the carbon in breathed-out carbon dioxide come from?',opts:['Oxygen turns into carbon dioxide','Glucose, broken down in cells'],ans:1},task:'Balance the symbol equation',
 show:()=>demo(4,[()=>setN(1,6),()=>setN(2,6),()=>setN(0,3),()=>setN(0,6)],700),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw:X=>{draw()},onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Respiration lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
