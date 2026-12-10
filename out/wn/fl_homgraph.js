/* Flagship – Homographs: same spelling, different sound (English, Phonics & Word Reading, ages 8-9).
   Scenes: one spelling with two sound bubbles (tear: ear or air); read a sentence and send the pink word to the sound
   its clue words need; say a sound, read on, and go back to fix it when the sentence stops making sense; drop the
   loud dot on the stressed syllable of noun-verb pairs (a RE-cord, to re-CORD); sort homographs from homophones.
   Data and sources: homgraph_art.js (Cambridge Dictionary pronunciations; CCSS RF.3.4c, RF.4.4c). */
(()=>{const {PAL,FACE,PAIRS,SENT,READON,STRESS,CARDS,BOXES,HEAD,TELL,WON,QS,slipFor}=HGKIT;
VIS.reg('flaghomgraph',c=>{
let A,pad,quiz,qn=-1,run=0,grab=null,hits=[];const S={};
const SCN=['two','context','readon','stress','sort','quiz'];
const ink=k=>PAL[k][A.col.dark?1:0],within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const cx=()=>A.ctx;
/* tell the learner what happened, refresh the canvas description and buttons, then test the task */
function note(t,slip){S.say=t;S.slip=!!slip;slip?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);keys();A.redraw();S.test()}
/* ---------- scene 1: tap each sound of tear ---------- */
function hear(k){const p=PAIRS.tear[k+1];S.heard[k]=1;note(`tear, ${p[0]}: ${p[1]}.`+(S.heard[0]&&S.heard[1]?' Same letters, two sounds, two meanings.':' Now try the other sound.'))}
/* ---------- scene 2: choose the sound a sentence needs ---------- */
function pickSound(k){const s=SENT[S.at];if(!s)return;const p=PAIRS[s[1].toLowerCase()];
 if(k!==s[3]){S.miss=k;const m=`Read it again with "${p[k+1][0]}": does it make sense? Look at the clue word "${s[4]}".`;return note(m,true)}
 S.miss=null;S.ok++;const why=s[5];S.at++;note('Yes! '+why+(S.at<SENT.length?' Next sentence.':''))}
/* ---------- scene 3: say a sound, read on, fix it ---------- */
function guess(k){const r=READON[S.at];if(!r||S.phase!=='guess')return;S.said=k;S.phase='read';const p=PAIRS[r[1]];
 if(k===r[4])return note(`You said "${r[1]}" ${p[k+1][0]}. Read on: "${r[3]}" It makes sense. `+r[5]);
 S.wrongs++;const m=`You said "${r[1]}" ${p[k+1][0]}. Read on: "${r[3]}" Hmm, that does not make sense. Go back and try the other sound.`;note(m,true)}
function fix(){const r=READON[S.at];if(!r||S.phase!=='read')return;if(S.said!==r[4]){S.fixed++;S.said=r[4]}S.phase='guess';S.at++;
 note(S.at<READON.length?'Fixed and read again. Next sentence: say the word, then read on.':'You read on and fixed every word that did not make sense.')}
/* ---------- scene 4: where is the loud part? ---------- */
function stressOn(i){const w=STRESS[S.at];if(!w)return;
 if(i!==w[4]){S.miss=i;const say=w[3].map((x,j)=>j===i?x.toUpperCase():x).join('-');
  /* the slip: stress put where the other word class would have it */
  let m=`${say} is how you say the thing. Here "${w[1]}" is a doing word, a verb, so the loud part goes at the back.`;
  if(w[5]==='noun')m=`${say} is how you say the doing word. Here "${w[1]}" is a thing, a noun, so the loud part goes at the front.`;
  return note(m,true)}
 S.miss=null;S.at++;note('Yes! '+w[6]+(S.at<STRESS.length?' Next one.':''))}
/* ---------- scene 5: homograph or homophone ---------- */
function choose(i){if(S.home[i]!=null)return;S.pick=i;S.say=null;c.say(`Picked: ${CARDS[i][0]}. Now pick a box.`);keys();A.redraw()}
function file(b){const i=S.pick;if(i==null||S.home[i]!=null)return note('Pick a card first.',true);
 if(b!==CARDS[i][1]){S.badBin=b;let m='They share a sound, not a spelling. ';if(b)m='They share a spelling, not just a sound. ';return note(m+CARDS[i][2],true)}
 S.home[i]=b;S.badBin=null;S.pick=CARDS.findIndex((_,j)=>S.home[j]==null);if(S.pick<0)S.pick=null;note('Yes. '+CARDS[i][2])}
/* ---------- drawing ---------- */
function rr(x,y,w,h,r,fill,line,lw){const k=cx();k.beginPath();k.roundRect?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);if(fill){k.fillStyle=fill;k.fill()}if(line){k.strokeStyle=line;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,px,col,al,wt){const k=cx();k.font=`${wt||600} ${px}${FACE}`;k.fillStyle=col||ink('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px,wt){const k=cx();k.font=`${wt||600} ${px}${FACE}`;const out=[];let row='';t.split(' ').forEach(word=>{const nx=row?row+' '+word:word;if(row&&k.measureText(nx).width>w){out.push(row);row=word}else row=nx});if(row)out.push(row);return out}
function head(t,won){const px=A.narrow?16:18,rows=lines(t,A.W-40,px,700),h=rows.length*(px+7)+16;
 rr(10,8,A.W-20,h,14,won?ink('goodbg'):ink('card'),won?ink('good'):ink('line'),won?3:1.5);rows.forEach((s,i)=>txt(s,22,16+i*(px+7)+px/2,px,null,'left',700));let y=h+14;
 if(S.say&&!won){const rs=lines(S.say,A.W-36,px-1).slice(0,4);rs.forEach((s,i)=>txt(s,18,y+i*(px+4)+px/2,px-1,S.slip?ink('bad'):ink('good'),'left',600));y+=rs.length*(px+4)+8}return y}
/* a sentence laid out word by word so the homograph can be pink and bold; hidden words show as a grey bar */
function sentence(parts,y){const k=cx(),px=A.narrow?19:22,gap=px*.32,maxW=A.W-48;let x=24,row=0;const lh=px+12,placed=[];
 parts.forEach(pt=>pt.t.split(' ').filter(Boolean).forEach(w=>{k.font=`${pt.hl?800:500} ${px}${FACE}`;const ww=k.measureText(w).width;if(x+ww>24+maxW&&x>24){row++;x=24}placed.push({w,x,row,ww,...pt});x+=ww+gap}));
 const h=(row+1)*lh+20;rr(12,y,A.W-24,h,14,ink('card'),ink('line'),1.5);
 placed.forEach(p=>{const yy=y+12+p.row*lh+lh/2;if(p.hide){rr(p.x,yy-5,p.ww,10,5,ink('line'));return}txt(p.w,p.x,yy,px,p.hl?ink('word'):p.clue?ink('aim'):ink('ink'),'left',p.hl?800:500);if(p.hl||p.clue){k.fillStyle=p.hl?ink('word'):ink('aim');k.fillRect(p.x,yy+px/2+2,p.ww,p.hl?3:2)}});return y+h+12}
/* tiny pictures for each meaning */
function icon(kind,x,y,s){const k=cx();k.save();k.translate(x,y);k.lineWidth=3;k.lineCap='round';k.lineJoin='round';const L=ink('ink');k.strokeStyle=L;k.fillStyle=L;
 const P={drop(){k.beginPath();k.moveTo(0,-s);k.quadraticCurveTo(s*.8,0,s*.55,s*.45);k.arc(0,s*.4,s*.55,0,Math.PI);k.quadraticCurveTo(-s*.8,0,0,-s);k.fillStyle=ink('aln');k.fill()},
  rip(){k.strokeRect(-s,-s*.7,s*2,s*1.4);k.beginPath();k.moveTo(-s*.1,-s*.7);[[.2,-.35],[-.15,0],[.2,.35],[-.05,.7]].forEach(([a,b])=>k.lineTo(a*s,b*s));k.strokeStyle=ink('bad');k.stroke()},
  gust(){[-.5,0,.5].forEach((d,i)=>{k.beginPath();k.moveTo(-s,d*s);k.bezierCurveTo(-s*.2,d*s-s*.3,s*.3,d*s+s*.3,s*(.9-i*.2),d*s-s*.1);k.stroke()})},
  key(){k.beginPath();k.ellipse(-s*.45,-s*.45,s*.35,s*.22,0,0,7);k.ellipse(s*.45,-s*.45,s*.35,s*.22,0,0,7);k.stroke();k.fillRect(-2,-s*.3,4,s*1.1);k.beginPath();k.arc(0,s*.4,s*.55,Math.PI*.15,Math.PI*1.6);k.strokeStyle=ink('aim');k.stroke()},
  ribbon(){k.fillStyle=ink('word');[-1,1].forEach(d=>{k.beginPath();k.moveTo(0,0);k.quadraticCurveTo(d*s*1.1,-s*.9,d*s,0);k.quadraticCurveTo(d*s*1.1,s*.9,0,0);k.fill()});k.beginPath();k.arc(0,0,s*.22,0,7);k.fillStyle=L;k.fill()},
  bend(){k.beginPath();k.arc(s*.15,-s*.1,s*.25,0,7);k.fill();k.beginPath();k.moveTo(-s*.1,0);k.lineTo(-s*.6,-s*.35);k.moveTo(-s*.6,-s*.35);k.lineTo(-s*.6,s);k.moveTo(-s*.35,-s*.2);k.lineTo(-s*.1,s*.4);k.stroke()},
  lead(){k.beginPath();k.arc(-s*.6,-s*.5,s*.3,0,7);k.moveTo(-s*.35,-s*.35);k.bezierCurveTo(0,s*.6,s*.4,-s*.6,s,s*.5);k.stroke();k.beginPath();k.arc(s,s*.6,s*.18,0,7);k.fill()},
  pencil(){k.rotate(-.6);k.strokeRect(-s,-s*.22,s*1.5,s*.44);k.beginPath();k.moveTo(s*.5,-s*.22);k.lineTo(s,0);k.lineTo(s*.5,s*.22);k.closePath();k.stroke();k.beginPath();k.moveTo(s*.82,-s*.08);k.lineTo(s,0);k.lineTo(s*.82,s*.08);k.fillStyle=ink('soft');k.fill()},
  book(){k.beginPath();k.moveTo(0,-s*.6);k.quadraticCurveTo(-s*.5,-s*.8,-s,-s*.6);k.lineTo(-s,s*.6);k.quadraticCurveTo(-s*.5,s*.4,0,s*.6);k.quadraticCurveTo(s*.5,s*.4,s,s*.6);k.lineTo(s,-s*.6);k.quadraticCurveTo(s*.5,-s*.8,0,-s*.6);k.lineTo(0,s*.6);k.stroke()},
  done(){k.beginPath();k.moveTo(-s*.7,0);k.lineTo(-s*.15,s*.55);k.lineTo(s*.8,-s*.6);k.strokeStyle=ink('good');k.lineWidth=5;k.stroke()},
  door(){k.strokeRect(-s*.55,-s,s*1.1,s*2);k.beginPath();k.arc(s*.3,0,3,0,7);k.fill()},
  near(){k.beginPath();k.arc(-s*.3,0,s*.3,0,7);k.arc(s*.35,0,s*.3,0,7);k.fillStyle=ink('aim');k.fill()}};
 (P[kind]||P.done)();k.restore()}
/* the two sound bubbles under a sentence; returns their boxes */
function bubbles(word,y,showMeaning,mark){const p=PAIRS[word.toLowerCase()],gap=12,w=(A.W-24-gap)/2,h=Math.max(118,Math.min(170,A.H-y-80)),out=[];
 [0,1].forEach(k=>{const b={x:12+k*(w+gap),y,w,h},s=p[k+1],over=grab&&grab.kind==='word'&&within(grab,b),m=mark(k);
  rr(b.x,b.y,b.w,b.h,16,m==='bad'?ink('badbg'):m==='good'?ink('goodbg'):k?ink('bfill'):ink('afill'),over?ink('aim'):m==='bad'?ink('bad'):m==='good'?ink('good'):k?ink('bln'):ink('aln'),over||m?4:2.5);
  txt(word,b.x+b.w/2,b.y+20,A.narrow?17:19,ink('ink'),'center',800);txt(s[0],b.x+b.w/2,b.y+42,A.narrow?14:16,ink('ink'),'center',600);icon(s[2],b.x+b.w/2,b.y+b.h/2+14,Math.min(22,b.h*.16));
  if(showMeaning(k))lines(s[1],b.w-16,13).slice(0,2).forEach((r,j)=>txt(r,b.x+b.w/2,b.y+b.h-30+j*16,13,ink('ink'),'center',600));out.push(b)});return out}
const DRAW={
 two(y){y=sentence([{t:'tear',hl:1}],y);bubbles('tear',y+4,k=>S.heard[k],k=>S.heard[k]?'good':null).forEach((b,k)=>hits.push({...b,tap:()=>hear(k)}))},
 context(y){const s=SENT[Math.min(S.at,SENT.length-1)];
  const clue=w=>({t:w,clue:S.miss!=null&&w.replace(/[^a-z]/gi,'')===s[4]});
  y=sentence([...s[0].split(' ').map(clue),{t:s[1],hl:1},...s[2].split(' ').map(clue)],y);
  const done=S.at>=SENT.length,chipY=y+4,cw=Math.min(150,A.W*.4);if(!done&&!(grab&&grab.kind==='word')){rr(A.W/2-cw/2,chipY,cw,44,22,ink('card'),ink('word'),3);txt(s[1],A.W/2,chipY+22,20,ink('word'),'center',800);hits.push({x:A.W/2-cw/2,y:chipY,w:cw,h:44,grab:'word'})}
  const bs=bubbles(s[1],chipY+58,k=>done&&k===s[3],k=>done&&k===s[3]?'good':S.miss===k?'bad':null);S.bins=bs;if(!done)bs.forEach((b,k)=>hits.push({...b,tap:()=>pickSound(k)}));
  if(grab&&grab.kind==='word'){rr(grab.x-cw/2,grab.y-22,cw,44,22,ink('card'),ink('aim'),4);txt(s[1],grab.x,grab.y,20,ink('word'),'center',800)}
  txt(`${Math.min(S.at,SENT.length)} of ${SENT.length} sentences`,A.W/2,A.H-10,13,ink('soft'))},
 readon(y){const r=READON[Math.min(S.at,READON.length-1)],shown=S.phase==='read'||S.at>=READON.length;
  y=sentence([{t:r[0]},{t:r[1],hl:1},{t:r[2]},...r[3].split(' ').map(w=>({t:w,hide:!shown}))],y);
  const bs=bubbles(r[1],y+6,k=>shown&&k===S.said,k=>shown&&k===S.said?(k===r[4]?'good':'bad'):null);
  if(S.phase==='guess'&&S.at<READON.length)bs.forEach((b,k)=>hits.push({...b,tap:()=>guess(k)}));
  if(S.phase==='read'){const fb={x:A.W/2-130,y:A.H-62,w:260,h:52};const bad=S.said!==r[4];rr(fb.x,fb.y,fb.w,fb.h,16,ink('card'),bad?ink('bad'):ink('good'),3);txt(bad?'\u21BA Go back and fix it':'Next sentence \u2192',A.W/2,fb.y+26,17,bad?ink('bad'):ink('good'),'center',800);hits.push({...fb,tap:fix})}},
 stress(y){const w=STRESS[Math.min(S.at,STRESS.length-1)],done=S.at>=STRESS.length;
  y=sentence([{t:w[0]},{t:w[1],hl:1},{t:w[2]}],y);const sw=Math.min(170,(A.W-48)/2),sh=86,gx=A.W/2-sw-6;S.syl=[];
  w[3].forEach((sy,i)=>{const b={x:gx+i*(sw+12),y:y+30,w:sw,h:sh},loud=done&&i===w[4],over=grab&&grab.kind==='dot'&&within(grab,b);
   rr(b.x,b.y,b.w,b.h,16,loud?ink('goodbg'):S.miss===i?ink('badbg'):ink('card'),over?ink('aim'):loud?ink('good'):S.miss===i?ink('bad'):ink('line'),over||loud?4:2.5);
   txt(loud?sy.toUpperCase():sy,b.x+b.w/2,b.y+b.h/2,loud?36:28,ink('ink'),'center',loud?900:600);if(loud){cx().beginPath();cx().arc(b.x+b.w/2,b.y-14,10,0,7);cx().fillStyle=ink('word');cx().fill()}
   S.syl.push(b);if(!done)hits.push({...b,tap:()=>stressOn(i)})});
  if(done){txt(w[5]==='noun'?'a thing (noun): loud at the front':'a doing word (verb): loud at the back',A.W/2,y+sh+52,15,ink('soft'))}
  else if(!(grab&&grab.kind==='dot')){const dx=A.W/2,dy=Math.min(A.H-44,y+sh+80);cx().beginPath();cx().arc(dx,dy,26,0,7);cx().fillStyle=ink('word');cx().fill();txt('loud',dx,dy,14,ink('ondot'),'center',800);hits.push({x:dx-32,y:dy-32,w:64,h:64,grab:'dot'})}
  if(grab&&grab.kind==='dot'){cx().beginPath();cx().arc(grab.x,grab.y,26,0,7);cx().fillStyle=ink('word');cx().fill();txt('loud',grab.x,grab.y,14,ink('ondot'),'center',800)}
  txt(`${Math.min(S.at,STRESS.length)} of ${STRESS.length} words`,A.W/2,A.H-10,13,ink('soft'))},
 sort(y){const cols=A.narrow?2:3,g=10,cw=(A.W-24-g*(cols-1))/cols,bh=A.narrow?104:92,by=A.H-bh-10,rows=Math.ceil(CARDS.length/cols),ch=Math.min(72,(by-y-14-g*(rows-1))/rows),px=A.narrow?15:16;
  CARDS.forEach((cd,i)=>{if(grab&&grab.i===i)return;const b={x:12+(i%cols)*(cw+g),y:y+2+Math.floor(i/cols)*(ch+g),w:cw,h:ch},home=S.home[i]!=null,on=S.pick===i;
   rr(b.x,b.y,b.w,b.h,14,home?ink('goodbg'):ink('card'),on?ink('aim'):home?ink('good'):ink('line'),on?4:1.5);
   const ls=lines(cd[0],b.w-14,px).slice(0,2);ls.forEach((s,j)=>txt(s,b.x+b.w/2,b.y+b.h/2+(j-(ls.length-1)/2)*(px+4),px,ink('ink')));if(!home)hits.push({...b,grab:'card',i,tap:()=>choose(i)})});
  S.bins=BOXES.map((n,k)=>{const w=(A.W-24-g)/2,b={x:12+k*(w+g),y:by,w,h:bh},over=grab&&grab.kind==='card'&&within(grab,b);
   rr(b.x,b.y,b.w,b.h,16,S.badBin===k?ink('badbg'):k?ink('bfill'):ink('afill'),over?ink('aim'):S.badBin===k?ink('bad'):k?ink('bln'):ink('aln'),over||S.badBin===k?4:2.5);
   lines(n,b.w-16,A.narrow?14:15,800).slice(0,3).forEach((s,j)=>txt(s,b.x+b.w/2,b.y+20+j*18,A.narrow?14:15,ink('ink'),'center',800));txt(`${S.home.filter(v=>v===k).length} cards`,b.x+b.w/2,b.y+b.h-14,13,ink('ink'));hits.push({...b,tap:()=>file(k)});return b});
  if(grab&&grab.kind==='card'){rr(grab.x-cw/2,grab.y-ch/2,cw,ch,14,ink('card'),ink('aim'),4);lines(CARDS[grab.i][0],cw-14,px).slice(0,2).forEach((s,j,a)=>txt(s,grab.x,grab.y+(j-(a.length-1)/2)*(px+4),px))}}};
const OVER={two:()=>S.heard[0]&&S.heard[1],context:()=>S.at>=SENT.length,readon:()=>S.at>=READON.length,stress:()=>S.at>=STRESS.length,sort:()=>S.home.every(v=>v!=null)};
function paint(){const k=cx(),s=SCN[A.step];hits=[];k.fillStyle=ink('sky');k.fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=head('Challenge: homographs',1);txt('tear \u00B7 tear',A.W/2,(y+A.H)/2,40,ink('word'),'center',800);return}
 const won=s!=='two'&&OVER[s]();DRAW[s](head(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(k)}
/* ---------- pointer: drag the word, the loud dot or a card; or tap ---------- */
function down(p){const z=[...hits].reverse().find(q=>within(p,q));if(!z)return false;if(z.grab){grab={kind:z.grab,i:z.i,x:p.x,y:p.y,x0:p.x,y0:p.y,tap:z.tap};return true}z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(){if(!grab)return;const h=grab;grab=null;const s=SCN[A.step],still=Math.hypot(h.x-h.x0,h.y-h.y0)<8;
 if(still){if(h.tap)h.tap();return A.redraw()}
 if(s==='context'){const k=(S.bins||[]).findIndex(b=>within(h,b));if(k>=0)return pickSound(k)}
 if(s==='stress'){const i=(S.syl||[]).findIndex(b=>within(h,b));if(i>=0)return stressOn(i)}
 if(s==='sort'){const k=(S.bins||[]).findIndex(b=>within(h,b));if(k>=0){S.pick=h.i;return file(k)}}A.redraw()}
/* ---------- buttons for everything the canvas does ---------- */
function keys(){if(!pad)return;pad.innerHTML='';const s=SCN[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(s==='two')[0,1].forEach(k=>add(`Say tear ${PAIRS.tear[k+1][0]}`,()=>hear(k)));
 if(s==='context'&&S.at<SENT.length){const w=SENT[S.at][1].toLowerCase();[0,1].forEach(k=>add(`${w}, ${PAIRS[w][k+1][0]}`,()=>pickSound(k)))}
 if(s==='readon'&&S.at<READON.length){const r=READON[S.at];if(S.phase==='guess')[0,1].forEach(k=>add(`Say ${r[1]} ${PAIRS[r[1]][k+1][0]}`,()=>guess(k)));else add(S.said!==r[4]?'Go back and fix it':'Next sentence',fix)}
 if(s==='stress'&&S.at<STRESS.length){const w=STRESS[S.at];w[3].forEach((sy,i)=>add(`Make "${sy}" loud: ${w[3].map((x,j)=>j===i?x.toUpperCase():x).join('-')}`,()=>stressOn(i)))}
 if(s==='sort'){CARDS.forEach((cd,i)=>{if(S.home[i]==null)add((S.pick===i?'\u2713 ':'')+cd[0],()=>choose(i))});if(S.home.some(v=>v==null))BOXES.forEach((b,k)=>add('Put in: '+b.split(':')[0],()=>file(k)))}}
/* ---------- challenge ---------- */
function ask(){qn++;const Q=QS[qn%QS.length],all=[[Q.a,'ok'],...Q.o],sh=qn%3,list=all.slice(sh).concat(all.slice(0,sh));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>grade(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const m=ok?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---------- steps ---------- */
function clear(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{heard:{},at:0,ok:0,miss:null,phase:'guess',said:null,wrongs:0,fixed:0,home:CARDS.map(()=>null),pick:0,badBin:null,say:null,slip:false,test:()=>{}})}
function open(i){clear();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SCN[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};keys();A.redraw()}
function play(i,moves,ms){STEPS[i].go();const r0=run;moves.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'One spelling, two sounds',p:'Some words are spelt the same but said in two ways, and each way means something different. They are called homographs. Tap both sounds of tear.',go:()=>open(0)},
{h:'The sentence tells you the sound',p:'Each sentence has one pink homograph. Read to the end, find the clue words, then choose its sound.',predict:{q:'Can you tell how to say "wind" from its letters alone?',opts:['Yes, the letters tell you','No, the other words tell you'],ans:1},
 task:'Choose the right sound in all six sentences',show:()=>play(1,[()=>pickSound(1),()=>pickSound(0),()=>pickSound(0),()=>pickSound(1),()=>pickSound(1),()=>pickSound(0),()=>pickSound(1)],560),go:()=>open(1)},
{h:'Read on, then fix it',p:'Readers often say a homograph before they reach the clue. That is fine, as long as you go back and fix it when the sentence stops making sense.',predict:{q:'Mia says "lead" like need, then reads "pencil". What should she do?',opts:['Keep going: it is close enough','Go back and say it like bed'],ans:1},
 task:'Finish all four sentences, fixing any word that does not make sense',show:()=>play(2,[()=>guess(0),fix,()=>guess(1),fix,()=>guess(1),fix,()=>guess(0),fix],520),go:()=>open(2)},
{h:'Where is the loud part?',p:'Some homographs keep their sounds but move the loud part, the stress. Listen for it: a RE-cord, to re-CORD.',predict:{q:'In "I broke the world record", which part of record is loud?',opts:['re-CORD','RE-cord'],ans:1},
 task:'Put the loud dot on the right part of all five words',show:()=>play(3,[()=>stressOn(1),()=>stressOn(0),()=>stressOn(1),()=>stressOn(0),()=>stressOn(1),()=>stressOn(1)],560),go:()=>open(3)},
{h:'Homograph or homophone?',p:'Do not mix them up. Homographs share a spelling. Homophones share a sound.',
 task:'Sort all six cards',show:()=>play(4,[()=>file(1),()=>file(0),()=>file(1),()=>file(0),()=>file(1),()=>file(0),()=>file(1)],500),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.55,draw:()=>paint(),onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Homograph lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});keys()}}).start()})})();
