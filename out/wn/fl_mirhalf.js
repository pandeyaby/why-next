/* Flagship – Mirror halves: making both sides match (Maths, Geometry, ages 4-5). Five scenes and a challenge: fold four
   pictures to sort them into match / no match; guess where a paint blob prints when the paper is folded shut; pick the
   flipped half (not a slid copy, not upside down) to finish a picture; copy pegs across a line on a peg board, the same
   colour and the same number of holes from the line; and fold on each dashed line to find every mirror line (a heart
   has one, a window two, a teapot none). Not flagsymm (polygon fold lines and squared paper, ages 8-9), flagfit
   (turning shapes into holes) or flagabab (repeating patterns). Pictures and data: mirhalf_art.js. */
(()=>{const K=MHKIT,{SORT,BLOBS,SPOTS,FLIP,PEGS,PEGCOL,LINES,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* why a challenge answer is wrong, in words for the child */
function slipLine(tag){let m=K.SLIP[tag]||'Fold it in your head: the two halves must land exactly on each other.';
 if(tag==='slide')m='A mirror half is flipped over, like turning a page. A slid copy points the same way, so it does not match.';
 if(tag==='edge')m='Paint near the fold prints near the fold. The print is the same distance from the fold as the paint.';
 if(tag==='colour')m='Partners match in colour too. A red peg needs a red partner.';
 if(tag==='corner')m='Folding a window corner to corner makes the corners miss each other, so those are not fold lines.';
 return m}
VIS.reg('flagmirhalf',c=>{c.fig.classList.add('young');
let A,pad,chal,round=-1,epoch=0,held=null,hits=[];const S={};
const SCENE=['fold','paint','flip','pegs','lines','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const night=()=>A.col.dark;
/* every action ends here: say it, label the canvas, redraw, and see if the task is finished */
function tell(msg,wrong){S.msg=msg;S.wrong=!!wrong;wrong?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* fold animation for one picture: t runs 0 to 1 and stays folded */
function swing(key,axis){const f={t:0,axis};S.anim[key]=f;A.tween(f,{t:1},620,'io',()=>A.redraw())}
/* ---------- scene 1: does it match when folded? ---------- */
function sortPic(k,match){if(S.sorted[k]!=null)return;const P=SORT.find(x=>x.k===k);swing(k,'up');
 if(match!==P.sym){S.miss[k]=true;return tell(P.sym?`Look at the fold: the two halves of the ${P.name} land right on each other. It matches.`:`Look at the fold: the ${P.name}\u2019s halves miss each other. One side sticks out. No match.`,true)}
 S.sorted[k]=match;tell(match?`Yes! The ${P.name} folds and both halves match.`:`Yes! The ${P.name}\u2019s halves do not match.`,false)}
/* ---------- scene 2: where does the paint print? (spot 0 near the fold, 1 middle, 2 near the edge) ---------- */
function guessPrint(spot){const B=BLOBS[S.bi];if(!B)return;
 if(spot!==B.d){const slid=spot===2-B.d;return tell(slid?`That is where it would go if the paper slid across. Folding flips it over, so paint ${SPOTS[B.d]} prints ${SPOTS[B.d]} on the other side.`:`Count from the fold. The paint is ${SPOTS[B.d]}, so the print is ${SPOTS[B.d]} too, on the other side.`,true)}
 S.prints.push(B);S.bi++;const f={a:0};S.press=f;A.tween(f,{a:1},500,'io');tell(`Press! The print lands ${SPOTS[B.d]}, the same distance from the fold.`,false)}
/* ---------- scene 3: which piece finishes the picture? piece 'flip' is right ---------- */
function choosePiece(kind){const F=FLIP[S.fi];if(!F)return;
 if(kind==='slide')return tell(`That is the same half slid across. It points the wrong way. The other half of the ${F.name} is flipped over.`,true);
 if(kind==='upside')return tell('That half is upside down. A mirror half is flipped sideways, like a page in a book. Up stays up.',true);
 S.done.push(F.k);S.fi++;tell(`Yes! The flipped half finishes the ${F.name}. Both sides match.`,false)}
/* ---------- scene 4: peg board (c = holes from the line, 0 next to it) ---------- */
function putPeg(r,cc){const key=r+','+cc;if(S.board[key])return;const want=PEGS.find(p=>p.r===r&&p.c===cc);
 if(!want){const slid=PEGS.find(p=>p.r===r&&p.c===1-cc);return tell(slid?'That is where a slid copy would go. Count the holes from the line: the partner sits the same number of holes from the line, on the other side.':'No peg on the left matches that hole. Each peg on the right needs a partner on the left.',true)}
 if(want.col!==S.pen)return tell(`Right hole! But its partner is ${want.col}. Pick ${want.col}, then tap it again.`,true);
 S.board[key]=S.pen;tell(`A ${S.pen} peg, ${cc?'two holes':'one hole'} from the line, like its partner.`,false)}
function pen(col){S.pen=col;tell(`Now the pen is ${col}. Tap a hole on the right.`,false)}
/* ---------- scene 5: find every fold line ---------- */
function tryLine(axis){const L=LINES[S.li];if(!L)return;if(axis==='none'){
  if(L.up||L.across)return tell(`There is a fold line that works on the ${L.name}. Tap the dashed lines to test them.`,true);
  return nextPicture(`Right: the ${L.name} has no fold line. The spout and the handle do not match.`)}
 swing('line'+S.li+axis,axis);
 if(!L[axis])return tell(axis==='up'?`Folded down the middle, the ${L.name}\u2019s halves miss each other. Not a fold line.`:`Folded across, the top and bottom of the ${L.name} do not match. Not a fold line.`,true);
 S.found[axis]=true;const all=(!L.up||S.found.up)&&(!L.across||S.found.across);
 if(all)return nextPicture(L.up&&L.across?`Both lines work! A ${L.name} has two fold lines.`:`Yes! The ${L.name} folds down the middle and matches. Folding it across does not.`);
 tell(`That line works! Is there another one on the ${L.name}?`,false)}
function nextPicture(msg){S.li++;S.found={};S.lastAxis=null;tell(msg,false)}
/* ---------- drawing helpers ---------- */
function tile(r,mood){const g=A.ctx,D=night();g.fillStyle=mood==='good'?(D?'#14532d':'#dcfce7'):mood==='bad'?(D?'#450a0a':'#fee2e2'):mood==='hot'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,r.x,r.y,r.w,r.h,14);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='good'?OK:mood==='bad'?BAD:mood==='hot'?PICK:RULE;g.stroke()}
function word(t,x,y,px,col,al){const g=A.ctx;g.font=`800 ${px}${FONT}`;g.fillStyle=col||(night()?PALE:INK);g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function banner(t,won){const g=A.ctx,D=night(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,lines=K.wrap(g,t,A.W-40,f),bh=lines.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,bh,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=D?PALE:INK;g.textAlign='left';g.textBaseline='top';lines.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=bh+14;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,rows=K.wrap(g,S.msg,A.W-32,nf).slice(0,3);g.font=nf;g.fillStyle=S.wrong?(D?'#fca5a5':BAD):(D?'#86efac':OK);rows.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=rows.length*(px+3)+6}
 return y}
const DRAW={
 fold(y){const g=A.ctx,binH=Math.min(92,(A.H-y)*.22),gh=A.H-y-binH-22,cw=(A.W-30)/2,ch=Math.min(gh/2-6,cw*.95),s=Math.min(cw,ch)*.66;
  SORT.forEach((P,i)=>{if(held&&held.k===P.k)return;const r={x:10+(i%2)*(cw+10),y:y+Math.floor(i/2)*(ch+8),w:cw,h:ch},cx=r.x+cw/2,cy=r.y+ch*.5,f=S.anim[P.k];
   tile(r,S.sorted[P.k]!=null?'good':S.miss[P.k]&&f?'bad':'');if(f)K.folded(g,P.k,cx,cy,s,night(),'up',f.t);else K.pic(g,P.k,cx,cy,s,night());
   K.dash(g,cx,r.y+8,cx,r.y+ch-8,night()?'#93c5fd':PICK,2);
   if(S.sorted[P.k]!=null)word(S.sorted[P.k]?'Match':'No match',cx,r.y+ch-16,A.narrow?15:17,night()?'#86efac':OK);
   if(S.sorted[P.k]==null)hits.push({...r,pic:P.k})});
  const by=A.H-binH-10;[['Halves match',true],['No match',false]].forEach(([t,v],n)=>{const r={x:10+n*(cw+10),y:by,w:cw,h:binH};tile(r,held&&within(held,r)?'hot':'');word(t,r.x+cw/2,by+binH/2,A.narrow?17:20);hits.push({...r,bin:v})});
  if(held){const r={x:held.x-cw*.35,y:held.y-ch*.35,w:cw*.7,h:ch*.7};tile(r,'hot');K.pic(g,held.k,held.x,held.y,s*.7,night())}},
 paint(y){const g=A.ctx,D=night(),top=y+6,ph=Math.min(A.H-y-24,A.W*.75),pw=A.W-20,fx=A.W/2,zw=(pw/2)/3;
  g.fillStyle=D?'#f8fafc':'#fffbeb';g.fillRect(10,top,pw,ph);g.strokeStyle=RULE;g.lineWidth=1.5;g.strokeRect(10,top,pw,ph);K.dash(g,fx,top,fx,top+ph,PICK,2.5);
  const B=BLOBS[S.bi],at=(b,side)=>({x:fx+side*(b.d+.5)*zw,y:top+b.y*ph}),rad=Math.min(zw*.32,26);
  S.prints.forEach((b,i)=>{const p=at(b,-1),q=at(b,1),last=i===S.prints.length-1&&S.press;K.ell(g,p.x,p.y,rad,rad*.85,0,b.col);g.globalAlpha=last?S.press.a:1;K.ell(g,q.x,q.y,rad,rad*.85,0,b.col);g.globalAlpha=1});
  if(B){const p=at(B,-1);K.ell(g,p.x,p.y,rad,rad*.85,0,B.col);
   for(let j=0;j<3;j++){const r={x:fx+j*zw+2,y:top+4,w:zw-4,h:ph-8};g.fillStyle=S.lastSpot===j?(S.wrong?'rgba(185,28,28,.16)':'rgba(21,128,61,.16)'):'rgba(29,78,216,.07)';K.path(g,r.x,r.y,r.w,r.h,10);g.fill();
    word(['Near fold','Middle','Edge'][j],r.x+r.w/2,top+ph-18,A.narrow?12:15,'#1e3a8a');hits.push({...r,spot:j})}}
  word('Fold',fx+6,top+12,A.narrow?12:14,'#1e3a8a','left')},
 flip(y){const g=A.ctx,F=FLIP[S.fi],bh=(A.H-y)*.56,s=Math.min(A.W*.62,bh*.9),fx=A.W/2,cy=y+bh*.5;
  if(!F){K.pic(g,FLIP[FLIP.length-1].k,fx,cy,s,night());return}
  const top={x:fx,y:cy-s*.6,w:s*.6,h:s*1.2};g.save();g.strokeStyle=RULE;g.setLineDash([5,5]);g.lineWidth=2;K.path(g,top.x+4,top.y,top.w-4,top.h,10);g.stroke();g.restore();
  K.half(g,F.k,fx,cy,s,night(),-1,false,false);K.dash(g,fx,cy-s*.62,fx,cy+s*.62,PICK,3);hits.push({...top,slot:1});
  const n=S.order.length,pw=(A.W-20-(n-1)*8)/n,ph=Math.min(A.H-y-bh-18,pw*1.15),py=A.H-ph-10,ps=Math.min(pw,ph)*1.05;
  S.order.forEach((kind,i)=>{if(held&&held.k===kind)return;const r={x:10+i*(pw+8),y:py,w:pw,h:ph},px=r.x+pw/2,pyc=py+ph/2;tile(r,'');piece(kind,F.k,px,pyc,ps);hits.push({...r,piece:kind})});
  if(held)piece(held.k,F.k,held.x,held.y,ps)},
 pegs(y){const g=A.ctx,D=night(),hole=Math.min(62,(A.W-60)/4,(A.H-y-24)/3.3),bw=hole*4+40,bx=(A.W-bw)/2,lx=A.W/2,top=y+8;
  g.fillStyle=D?'#78350f':'#fde68a';K.path(g,bx,top,bw,hole*3+20,14);g.fill();K.dash(g,lx,top-4,lx,top+hole*3+24,PICK,3);
  for(let r=0;r<3;r++)for(let cc=0;cc<2;cc++)[-1,1].forEach(side=>{const x=lx+side*(14+cc*hole+hole/2),yy=top+10+r*hole+hole/2;
   const left=side<0?PEGS.find(p=>p.r===r&&p.c===cc):null,mine=side>0?S.board[r+','+cc]:null;
   K.ell(g,x,yy,hole*.16,hole*.16,0,D?'#451a03':'#92400e');if(left)K.ell(g,x,yy,hole*.33,hole*.33,0,PEGCOL[left.col]);if(mine)K.ell(g,x,yy,hole*.33,hole*.33,0,PEGCOL[mine]);
   if(side>0){if(S.ping===r+','+cc){g.strokeStyle=S.wrong?BAD:OK;g.lineWidth=3;g.beginPath();g.arc(x,yy,hole*.42,0,7);g.stroke()}hits.push({x:x-hole/2,y:yy-hole/2,w:hole,h:hole,hole:[r,cc]})}});
  const sy=top+hole*3+34,sw=Math.min(130,(A.W-40)/2);['red','blue'].forEach((col,n)=>{const r={x:A.W/2+(n?8:-8-sw),y:sy,w:sw,h:Math.min(60,A.H-sy-10)};tile(r,S.pen===col?'hot':'');K.ell(g,r.x+24,r.y+r.h/2,13,13,0,PEGCOL[col]);word(col==='red'?'Red':'Blue',r.x+r.w/2+12,r.y+r.h/2,18);hits.push({...r,pen:col})})},
 lines(y){const g=A.ctx,L=LINES[S.li],area=A.H-y-84,s=Math.min(A.W*.7,area*.95),cx=A.W/2,cy=y+area/2+4;
  if(!L){K.pic(g,'window',cx,cy,s*.8,night());return}
  const f=S.anim['line'+S.li+(S.lastAxis||'')];if(f&&S.lastAxis)K.folded(g,L.k,cx,cy,s,night(),S.lastAxis,f.t);else K.pic(g,L.k,cx,cy,s,night());
  const h=s*.62,col=a=>S.found[a]?OK:S.lastAxis===a&&S.wrong?BAD:(night()?'#93c5fd':PICK);
  K.dash(g,cx,cy-h,cx,cy+h,col('up'),4);K.dash(g,cx-h,cy,cx+h,cy,col('across'),4);
  hits.push({x:cx-26,y:cy-h,w:52,h:h-30,line:'up'},{x:cx-26,y:cy+30,w:52,h:h-30,line:'up'},{x:cx-h,y:cy-26,w:h-30,h:52,line:'across'},{x:cx+30,y:cy-26,w:h-30,h:52,line:'across'});
  const r={x:A.W/2-120,y:A.H-70,w:240,h:58};tile(r,'');word('No fold line works',A.W/2,r.y+29,A.narrow?16:18);hits.push({...r,line:'none'})}};
/* a puzzle piece: the right half ('flip'), a slid copy of the left half ('slide'), or the right half upside down */
function piece(kind,k,x,y,s){const q=s/4;if(kind==='flip')K.half(A.ctx,k,x-q,y,s,night(),1,false,false);if(kind==='slide')K.half(A.ctx,k,x+q,y,s,night(),-1,false,false);if(kind==='upside')K.half(A.ctx,k,x-q,y,s,night(),1,false,true)}
const FINISHED={fold:()=>SORT.every(P=>S.sorted[P.k]!=null),paint:()=>S.bi>=BLOBS.length,flip:()=>S.fi>=FLIP.length,pegs:()=>PEGS.every(p=>S.board[p.r+','+p.c]),lines:()=>S.li>=LINES.length};
function prompt(k){if(k==='fold')return'Fold each picture. Do its two halves match?';if(k==='paint')return`Paint is ${SPOTS[BLOBS[S.bi].d]} on the left. Where will the print land?`;
 if(k==='flip')return`Which piece finishes the ${FLIP[S.fi].name}?`;if(k==='pegs')return'Make the right side match the left: same colour, same number of holes from the line.';
 return`Tap every dashed line that folds the ${LINES[S.li].name} so the halves match.`}
function paint(){const g=A.ctx,k=SCENE[A.step];hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: mirror halves',1),s=Math.min(A.W*.36,(A.H-y)*.7);K.pic(g,'butterfly',A.W*.3,y+(A.H-y)*.45,s,night());K.pic(g,'heart',A.W*.72,y+(A.H-y)*.45,s*.8,night());return}
 const won=FINISHED[k]();DRAW[k](banner(won?DONE[A.step]:prompt(k),won));A.fx.draw(g)}
/* ---------- pointer: drag pictures and pieces, or tap ---------- */
function down(p){const z=[...hits].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.pic||z.piece){held={k:z.pic||z.piece,x:p.x,y:p.y,x0:p.x,y0:p.y,from:z.pic?'pic':'piece'};A.redraw();return true}
 if(z.spot!=null){S.lastSpot=z.spot;guessPrint(z.spot)}else if(z.hole){S.ping=z.hole.join(',');putPeg(z.hole[0],z.hole[1])}
 else if(z.pen)pen(z.pen);else if(z.line){if(z.line!=='none')S.lastAxis=z.line;tryLine(z.line)}else if(z.slot&&S.pick)choosePiece(S.pick);
 return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;A.redraw()}
function up(p){if(!held)return;const h=held;held=null;A.redraw();const tapped=Math.hypot(p.x-h.x0,p.y-h.y0)<=12;
 if(h.from==='piece'){const onSlot=hits.find(r=>r.slot&&within(p,r));if(tapped||onSlot)choosePiece(h.k);return}
 if(tapped){S.pick=h.k;tell(`Now tap Match or No match for the ${SORT.find(x=>x.k===h.k).name}.`,false);return}
 const bin=hits.find(r=>r.bin!=null&&within(p,r));if(bin)sortPic(h.k,bin.bin)}
/* ---------- buttons that do everything the canvas does ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='fold')SORT.forEach(P=>{if(S.sorted[P.k]==null){b(`${P.name}: halves match`,()=>sortPic(P.k,true));b(`${P.name}: no match`,()=>sortPic(P.k,false))}});
 if(k==='paint'&&BLOBS[S.bi])SPOTS.forEach((t,j)=>b(`Print lands ${t}`,()=>{S.lastSpot=j;guessPrint(j)}));
 if(k==='flip'&&FLIP[S.fi])S.order.forEach(kind=>b({flip:'The half flipped over',slide:'The same half slid across',upside:'The half upside down'}[kind],()=>choosePiece(kind)));
 if(k==='pegs'){['red','blue'].forEach(col=>b(`Pick ${col}`,()=>pen(col)));for(let r=0;r<3;r++)for(let cc=0;cc<2;cc++)if(!S.board[r+','+cc])b(`${['Top','Middle','Bottom'][r]} row, ${cc?'far from':'next to'} the line`,()=>{S.ping=r+','+cc;putPeg(r,cc)})}
 if(k==='lines'&&LINES[S.li]){b('Fold down the middle',()=>{S.lastAxis='up';tryLine('up')});b('Fold across',()=>{S.lastAxis='across';tryLine('across')});b('No fold line works',()=>tryLine('none'))}}
/* ---------- challenge ---------- */
function ask(){round++;const Q=ASKS[round%ASKS.length],list=[[Q.a,'ok'],...Q.o],sh=(round+2)%3,opts=list.slice(sh).concat(list.slice(0,sh));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const line=good?`Yes: ${a}.`:slipLine(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){epoch++;held=null;for(const k in S)delete S[k];Object.assign(S,{sorted:{},miss:{},anim:{},pick:null,bi:0,prints:[],press:null,lastSpot:null,fi:0,done:[],order:['slide','flip','upside'],board:{},pen:'red',ping:null,li:0,found:{},lastAxis:null,msg:null,wrong:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const e=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Fold and check',p:INTRO[0],task:'Sort all four pictures into Match or No match',show:()=>play(0,[()=>sortPic('butterfly',true),()=>sortPic('boot',true),()=>sortPic('boot',false),()=>sortPic('heart',true),()=>sortPic('teapot',false)],700),go:()=>open(0)},
{h:'Paint prints',p:INTRO[1],predict:{q:'Paint is near the edge of the left half. You fold the paper shut and press. Where is the print?',opts:['Near the fold','Near the other edge'],ans:1},task:'Guess where all three prints land',
 show:()=>play(1,[()=>guessPrint(0),()=>guessPrint(2),()=>guessPrint(0),()=>guessPrint(1)],750),go:()=>open(1)},
{h:'Flip, not slide',p:INTRO[2],predict:{q:'Half a butterfly is missing. Which piece finishes it?',opts:['The same half, slid across','The half flipped over'],ans:1},task:'Finish all three pictures',
 show:()=>play(2,[()=>choosePiece('slide'),()=>choosePiece('flip'),()=>choosePiece('flip'),()=>choosePiece('flip')],750),go:()=>open(2)},
{h:'Peg board',p:INTRO[3],task:'Copy all three pegs across the line',show:()=>play(3,[()=>putPeg(0,0),()=>putPeg(0,1),()=>pen('blue'),()=>putPeg(1,0),()=>pen('red'),()=>putPeg(2,0)],700),go:()=>open(3)},
{h:'Find the fold lines',p:INTRO[4],predict:{q:'A window has a bar down the middle and a bar across. How many fold lines make its halves match?',opts:['Just one','Two'],ans:1},task:'Find the fold lines on all three pictures',
 show:()=>play(4,[()=>{S.lastAxis='across';tryLine('across')},()=>{S.lastAxis='up';tryLine('up')},()=>{S.lastAxis='up';tryLine('up')},()=>{S.lastAxis='across';tryLine('across')},()=>tryLine('none')],750),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Mirror halves lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});controls()}}).start()})})();
