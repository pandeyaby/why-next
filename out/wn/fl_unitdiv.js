/* Flagship – Dividing a unit fraction by a whole number (Mathematics, ages 10-11). Scenes: cut a shaded 1/b into n fair
   shares and see the whole cut the same way; place 1/b ÷ n on a number line; fill 1/b with copies of the answer to
   check; change b and n to find the rule; sort stories into fraction ÷ whole and whole ÷ fraction. Data: unitdiv_art.js. */
(()=>{const {TONE,FONT,SHARE,LINE,GRID,FILL,AIM,WAYS,BMAX,NMAX,SORT,BINS,HEAD,SAY,DONE,QS,WHY,T}=UDKIT;
VIS.reg('flagunitdiv',c=>{
let A,pad,chal,qi=-1,gen=0,grab=null,zones=[];const S={};
const hue=k=>TONE[k][A.col.dark?1:0],G=()=>A.ctx,within=(p,z)=>p&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const LISTS=[SHARE,LINE,FILL],cur=()=>LISTS[A.step]&&LISTS[A.step][S.i];
/* what to do in the current round of scenes 0 to 2 */
function setup(i){const r=LISTS[i]&&LISTS[i][S.i];if(!r)return'';return i===0?T.share(r.b,r.n,r.what,r.who):i===1?T.lineSet(r.b,r.n):T.fillSet(r.b,r.n)}
/* has the learner finished this scene? */
function over(){const s=A.step;if(s<3)return S.i>=LISTS[s].length;if(s===3)return S.found.length>=WAYS;return s===4&&S.i>=SORT.length}
/* report: canvas note, live region, canvas label, fresh buttons, task check */
function note(t,slip){S.msg=t;S.bad=!!slip;(slip?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);pad&&buttons();A.redraw();S.check()}
/* scene 0: cut the shaded piece */
function cut(d){const r=cur();if(A.step!==0||!r||S.ask||S.ext>0)return;S.k=Math.max(1,Math.min(8,S.k+d));
 if(S.k<r.n)return note(`${S.k} piece${S.k>1?'s':''} so far. Cut until there is one for each of ${r.n}.`);if(S.k>r.n)return note(T.over(S.k,r.n),true);
 const g=gen;note(T.fair(r.n,r.b*r.n));A.tween(S,{ext:1},600,'io',()=>{if(g!==gen)return;S.ask=true;note(T.ask)})}
function opts0(r){const L=[[`1/${r.b*r.n}`,'ok'],[`1/${r.n}`,'piece'],[`1/${r.b+r.n}`,'add']],q=S.i%3;return[...L.slice(q),...L.slice(0,q)]}
function name0(k){const r=cur();if(A.step!==0||!r)return;if(!S.ask)return note(`First cut the piece into ${r.n} equal shares.`,true);const tag=opts0(r)[k][1];
 if(tag==='ok'){S.i++;fresh();return note(`Yes: 1/${r.b} ÷ ${r.n} = 1/${r.b*r.n}. Each share is 1 of the ${r.b*r.n} equal pieces of the whole ${r.what}.`+(S.i<SHARE.length?' Next: '+setup(0):''))}
 note(slipText(tag,r.b,r.n),true)}
/* scene 1: the number line */
function nudge(d){if(A.step!==1||!cur())return;S.v=Math.max(0,Math.min(GRID,S.v+d));A.cv.setAttribute('aria-label',`Mark at ${S.v}/${GRID} of the way from 0 to 1.`);A.redraw()}
function check1(){const r=cur();if(A.step!==1||!r)return;const want=GRID/(r.b*r.n),end=GRID/r.b;
 if(S.v===want){S.i++;const was=r;S.v=GRID/2;return note(`Yes: 1/${was.b} ÷ ${was.n} = 1/${was.b*was.n}, the end of the first of ${was.n} equal jumps from 0 to 1/${was.b}.`+(S.i<LINE.length?' Next: '+setup(1):''))}
 if(S.v===GRID/r.n)return note(slipText('piece',r.b,r.n)+` 1/${r.n} of the whole line is too far.`,true);
 if(S.v===end)return note(`That is 1/${r.b} itself. Now share it into ${r.n} equal jumps.`,true);
 if(S.v>end)return note(`Too far: sharing 1/${r.b} makes it smaller, so the answer is between 0 and 1/${r.b}.`,true);
 note(`Not quite. Split 0 to 1/${r.b} into ${r.n} equal jumps: the answer is where the first jump ends.`,true)}
/* scene 2: fill 1/b with copies of the answer */
function add2(d){const r=cur();if(A.step!==2||!r)return;S.k=Math.max(0,Math.min(r.n+2,S.k+d));
 if(S.k===r.n){S.i++;S.k=0;return note(T.filled(r.b,r.n)+(S.i<FILL.length?' Next: '+setup(2):''))}
 if(S.k>r.n)return note(T.spill(r.b),true);note(`${S.k} × 1/${r.b*r.n} so far. Keep going until 1/${r.b} is full.`)}
/* scene 3: change b and n */
function step3(key,d){if(A.step!==3||over())return;if(key==='b')S.b=Math.max(2,Math.min(BMAX,S.b+d));else S.n=Math.max(2,Math.min(NMAX,S.n+d));
 const p=S.b*S.n,id=S.b+':'+S.n,eq=`1/${S.b} ÷ ${S.n} = 1/${p}.`;if(p!==AIM)return note(eq+(p<AIM?' That is bigger than 1/12: make the bottom number bigger.':' That is smaller than 1/12: make it smaller.'));
 if(S.found.includes(id))return note(eq+' You found that one already. Find another way.',true);S.found.push(id);note(eq+` Found ${S.found.length} of ${WAYS}.`)}
function sortCard(k){const r=SORT[S.i];if(A.step!==4||!r)return;if(k===r[1]){S.i++;return note(`Yes: ${r[2]}.`)}
 note(k?'Here a fraction is shared out, so it is fraction ÷ whole number, and each share is smaller.':'Here we count how many fraction pieces fit into a whole amount, so it is whole number ÷ fraction.',true)}
/* drawing */
function panel(z,fill,edge,lw,rr){A.paint.rrect(z.x,z.y,z.w,z.h,rr||10);G().fillStyle=fill;G().fill();if(edge){G().strokeStyle=edge;G().lineWidth=lw||2;G().stroke()}}
function say(t,x,y,px,cl,al,wt){const k=G();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=cl||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function fit(t,w,px){const k=G(),out=[];k.font=`700 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
/* a stacked fraction n/d centred at (x, y) */
function frac(n,d,x,y,px,cl){const k=G(),w=Math.max(String(n).length,String(d).length)*px*.62+6;say(String(n),x,y-px*.62,px,cl,'center',800);say(String(d),x,y+px*.62,px,cl,'center',800);k.strokeStyle=cl||hue('ink');k.lineWidth=2;k.beginPath();k.moveTo(x-w/2,y);k.lineTo(x+w/2,y);k.stroke()}
function topBox(){const px=A.narrow?15:17,i=Math.min(A.step,4),won=over(),t=A.step===5?'Challenge: divide a unit fraction by a whole number':won?DONE[i]:HEAD[i],L=fit(t,A.W-36,px),h=L.length*(px+6)+12;
 panel({x:8,y:6,w:A.W-16,h},won?hue('goodbg'):hue('card'),won?hue('good'):hue('rim'),won?3:1.5);L.forEach((r,j)=>say(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(S.msg&&!won&&A.step<5){fit(S.msg,A.W-24,px-1).slice(0,4).forEach(r=>{say(r,12,y+px/2,px-1,S.bad?hue('warn'):hue('good'),'left',700);y+=px+3});y+=2}return y}
function dashed(x,y0,y1){const k=G();k.setLineDash([5,4]);k.beginPath();k.moveTo(x,y0);k.lineTo(x,y1);k.stroke();k.setLineDash([])}
/* the whole bar: b parts, the first shaded and cut into k; ext (0..1) cuts the rest the same way */
function bar(x,y,w,h,b,k,ext,label){const k2=G(),pw=w/b;panel({x,y,w,h},hue('rest'),hue('rim'),2,6);G().fillStyle=hue('piece');G().fillRect(x+1,y+1,pw-1,h-2);
 if(k>1){G().fillStyle=hue('share');G().fillRect(x+1,y+1,pw/k-1,h-2)}k2.strokeStyle=hue('ink');k2.lineWidth=2;for(let j=1;j<b;j++){k2.beginPath();k2.moveTo(x+j*pw,y);k2.lineTo(x+j*pw,y+h);k2.stroke()}
 k2.strokeStyle=hue('cut');k2.lineWidth=2;for(let j=1;j<k;j++)dashed(x+j*pw/k,y,y+h);if(ext>0){k2.globalAlpha=ext;for(let p=1;p<b;p++)for(let j=1;j<k;j++)dashed(x+p*pw+j*pw/k,y,y+h);k2.globalAlpha=1}
 if(label!==false)frac(1,b,x+pw/2,y-24,A.narrow?14:16);zones.push({kind:'piece',x,y,w:pw,h})}
function choiceRow(L){const gap=8,h=54,w=(A.W-24-gap*2)/3,y=A.H-h-10;L.forEach(([t],j)=>{const z={x:12+j*(w+gap),y,w,h};panel(z,hue('pickbg'),hue('pick'),2.5);say(t,z.x+w/2,y+h/2,A.narrow?18:20,hue('ink'),'center',800);zones.push({kind:'ans',k:j,...z})});return y}
function scene0(y){const r=cur(),bw=A.W-48,bh=A.narrow?64:80,by=y+44;say(`${S.i+1} of ${SHARE.length}`,A.W-12,y+6,13,hue('soft'),'right');bar(24,by,bw,bh,r.b,S.k,S.ext);
 say(`Shaded: 1/${r.b} of the ${r.what}`,24,by+bh+20,A.narrow?13:15,hue('soft'),'left');if(S.k>1)say('Darker part: one share',24,by+bh+44,A.narrow?13:15,hue('ink'),'left');
 if(S.ext>=1)say(`${r.b*r.n} pieces this size fill the whole`,24,by+bh+68,A.narrow?13:15,hue('ink'),'left',800);if(S.ask)choiceRow(opts0(r))}
function scene1(y){const r=cur(),x0=28,x1=A.W-28,ly=y+(A.H-y)*.45,k=G(),at=v=>x0+(x1-x0)*v/GRID;say(`${S.i+1} of ${LINE.length}`,A.W-12,y+6,13,hue('soft'),'right');
 say(`1/${r.b} ÷ ${r.n} = ?`,A.W/2,y+30,A.narrow?20:24,hue('ink'),'center',800);k.fillStyle=hue('piece');k.fillRect(x0,ly-8,at(GRID/r.b)-x0,16);
 k.strokeStyle=hue('line');k.lineWidth=3;k.beginPath();k.moveTo(x0,ly);k.lineTo(x1,ly);k.stroke();
 for(let j=0;j<=r.b;j++){const x=at(GRID*j/r.b);k.beginPath();k.moveTo(x,ly-12);k.lineTo(x,ly+12);k.stroke();j===0?say('0',x,ly+30,16):j===r.b?say('1',x,ly+30,16):frac(j,r.b,x,ly+38,14)}
 const mx=at(S.v);k.fillStyle=hue('mark');k.beginPath();k.moveTo(mx,ly-6);k.lineTo(mx-12,ly-30);k.lineTo(mx+12,ly-30);k.closePath();k.fill();say('Mark',mx,ly-42,13,hue('ink'));
 zones.push({kind:'line',x:x0-16,y:ly-56,w:x1-x0+32,h:84});const cz={x:A.W/2-70,y:A.H-62,w:140,h:52};panel(cz,hue('pickbg'),hue('pick'),2.5);say('Check',A.W/2,cz.y+26,18,hue('ink'),'center',800);zones.push({kind:'check',...cz})}
function scene2(y){const r=cur(),bw=A.W-48,bh=A.narrow?60:74,by=y+50,pw=bw/r.b,k=G();say(`${S.i+1} of ${FILL.length}`,A.W-12,y+6,13,hue('soft'),'right');
 panel({x:24,y:by,w:bw,h:bh},hue('rest'),hue('rim'),2,6);k.strokeStyle=hue('ink');k.lineWidth=2.5;k.setLineDash([6,4]);k.strokeRect(24,by,pw,bh);k.setLineDash([]);frac(1,r.b,24+pw/2,by-24,A.narrow?14:16);
 const q=pw/r.n;for(let j=0;j<S.k;j++){const z={x:24+j*q+1,y:by+3,w:q-2,h:bh-6};panel(z,j>=r.n?hue('over'):hue('share'),hue('ink'),1.5,4)}zones.push({kind:'space',x:24,y:by,w:bw,h:bh});
 const ty=by+bh+30,tz={x:24,y:ty,w:Math.max(60,q),h:50};panel(tz,hue('share'),hue('ink'),1.5,4);frac(1,r.b*r.n,tz.x+tz.w/2,ty+25,14);say('Tap to add',tz.x+tz.w+12,ty+25,14,hue('soft'),'left');zones.push({kind:'tray',...tz});
 say(`${S.k} × 1/${r.b*r.n}`,A.W/2,A.H-30,A.narrow?18:20,hue('ink'),'center',800)}
function scene3(y){const bw=A.W-48,bh=A.narrow?56:70,by=y+40,p=S.b*S.n;bar(24,by,bw,bh,S.b,S.n,1,true);
 const ey=by+bh+44,px=A.narrow?22:26;say('÷',A.W/2-30,ey,px,hue('ink'),'center',800);frac(1,S.b,A.W/2-74,ey,px);say(String(S.n),A.W/2+8,ey,px,hue('ink'),'center',800);say('=',A.W/2+42,ey,px);frac(1,p,A.W/2+86,ey,px,p===AIM?hue('good'):hue('ink'));
 const cy=ey+70,cw=Math.min(150,(A.W-48)/2-10);[['b','Bottom number b',S.b],['n','Divisor n',S.n]].forEach(([key,lab,v],j)=>{const cx=j?A.W-24-cw:24;say(lab,cx+cw/2,cy-18,13,hue('soft'));
  [['−',-1],['+',1]].forEach(([s,d],q)=>{const z={x:cx+q*(cw-48),y:cy,w:48,h:48};panel(z,hue('pickbg'),hue('pick'),2.5);say(s,z.x+24,cy+24,22,hue('ink'),'center',800);zones.push({kind:'step',key,d,...z})});say(String(v),cx+cw/2,cy+24,20,hue('ink'),'center',800)});
 say(`Ways to make 1/12: ${S.found.map(f=>{const [b,n]=f.split(':');return`1/${b} ÷ ${n}`}).join(', ')||'none yet'}`,A.W/2,A.H-18,A.narrow?13:15,hue('ink'))}
function sortScene(y){if(S.i>=SORT.length)return list(y,['Fraction ÷ whole number: share it, so each part is smaller.','Whole number ÷ fraction: how many pieces fit, so the answer is bigger.']);
 const r=SORT[S.i],bw=(A.W-36)/2,bh=A.narrow?78:86,by=A.H-bh-12;BINS.forEach((t,j)=>{const z={x:12+j*(bw+12),y:by,w:bw,h:bh};panel(z,hue('card'),hue('pick'),3);fit(t,bw-16,A.narrow?15:17).forEach((s,q,L)=>say(s,z.x+bw/2,by+bh/2+(q-(L.length-1)/2)*20,A.narrow?15:17,hue('ink'),'center',800));zones.push({kind:'bin',k:j,...z})});
 const cw=Math.min(320,A.W-40),ch=92,at=grab&&grab.x!=null&&grab.z.kind==='card'?{x:grab.x-cw/2,y:grab.y-ch/2}:{x:(A.W-cw)/2,y:y+(by-y-ch)/2},z={...at,w:cw,h:ch};panel(z,hue('goodbg'),hue('rim'),2.5);
 fit(r[0],cw-20,A.narrow?15:16).forEach((s,q,L)=>say(s,z.x+cw/2,z.y+ch/2+(q-(L.length-1)/2)*20,A.narrow?15:16));zones.push({kind:'card',...z});say(`${S.i+1} of ${SORT.length}`,A.W-12,y+6,13,hue('soft'),'right')}
function list(y,L){const px=A.narrow?14:16;say('All done ✓',A.W/2,y+18,19,hue('good'),'center',800);L.flatMap(t=>fit(t,A.W-28,px)).forEach((t,j)=>say(t,A.W/2,y+50+j*(px+10),px))}
function draw(){zones=[];G().fillStyle=hue('bg');G().fillRect(0,0,A.W,A.H);const y=topBox(),s=A.step;
 if(s===5){const Q=QS[qi%QS.length]||QS[0];bar(24,y+50,A.W-48,A.narrow?60:74,Q.pic[0],1,0);say(Q.q.length<40?Q.q:'Picture: the whole bar, with the starting fraction shaded',A.W/2,y+(A.narrow?150:170),14,hue('soft'))}
 else if(over())list(y,DONE[s].split(': ').concat(s===3?['You found: '+S.found.map(f=>'1/'+f.replace(':',' ÷ ')).join(', ')]:[]));else[scene0,scene1,scene2,scene3,sortScene][s](y);A.fx.draw(G())}
/* pointer */
function down(p){if(A.step>4||over())return false;const z=zones.slice().reverse().find(q=>within(p,q));if(!z)return false;grab={z,x0:p.x,y0:p.y,x:null,y:null};if(z.kind==='line')slide(p);return true}
function slide(p){const x0=28,x1=A.W-28;S.v=Math.max(0,Math.min(GRID,Math.round((p.x-x0)/(x1-x0)*GRID)));A.redraw()}
function move(p){if(!grab)return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<8)return;grab.x=p.x;grab.y=p.y;if(grab.z.kind==='line')slide(p);A.redraw()}
function up(){const g=grab;grab=null;if(!g)return;const z=g.z,tap=g.x==null;
 if(z.kind==='piece')return A.step===0?cut(1):undefined;if(z.kind==='ans')return tap&&name0(z.k);if(z.kind==='line')return note(`Mark at ${S.v}/${GRID} of the way from 0 to 1. Tap Check when ready.`);
 if(z.kind==='check')return tap&&check1();if(z.kind==='space'||z.kind==='tray')return add2(1);if(z.kind==='step')return tap&&step3(z.key,z.d);if(z.kind==='bin')return tap&&sortCard(z.k);
 if(z.kind==='card'){if(tap)return A.redraw();const bin=zones.find(q=>q.kind==='bin'&&within({x:g.x,y:g.y},q));if(bin)return sortCard(bin.k);A.redraw();return note('Drop the card in a box.',true)}A.redraw()}
/* buttons for everything the canvas does */
function buttons(){pad.innerHTML='';const s=A.step,r=cur(),add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};if(s>4)return;
 if(!over()){if(s===0&&r){if(!S.ask){add('Add a cut',()=>cut(1));add('Remove a cut',()=>cut(-1))}else opts0(r).forEach(([t],k)=>add(t,()=>name0(k)))}
  if(s===1){add('◀ Move left',()=>nudge(-1));add('Move right ▶',()=>nudge(1));add('Check',check1)}
  if(s===2&&r){add(`Add a 1/${r.b*r.n} piece`,()=>add2(1));add('Take one away',()=>add2(-1))}
  if(s===3){add('b −',()=>step3('b',-1));add('b +',()=>step3('b',1));add('n −',()=>step3('n',-1));add('n +',()=>step3('n',1))}
  if(s===4)BINS.forEach((t,k)=>add(t,()=>sortCard(k)))}
 add('Start again',()=>STEPS[s].go(A))}
/* feedback for a named slip */
function slipText(tag,b,n){let m=WHY[tag]||`Cut the piece 1/${b} into ${n} and count the pieces in the whole.`;
 if(tag==='piece')m=`1/${n} is the share as a fraction of the piece, not of the whole. The whole holds ${b*n} pieces that size.`;
 if(tag==='add')m=`Do not add ${b} and ${n}. Each of the ${b} parts is cut into ${n}, so the whole has ${b} × ${n} = ${b*n} pieces.`;
 if(tag==='divbottom')m='Dividing the bottom number makes the piece bigger. Sharing makes each part smaller, so the bottom number is multiplied.';
 if(tag==='times')m='That multiplies by the whole number. Dividing shares the piece out, so each part is smaller than the start.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});c.say('Challenge: '+Q.q);
 A.cv.setAttribute('aria-label',`Challenge picture: a bar cut into ${Q.pic[0]} equal parts with one part shaded. `+Q.q);A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slipText(tag,Q.pic[0],Q.pic[1]);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* steps */
function fresh(){S.k=A&&A.step===2?0:1;S.ext=0;S.ask=false}
function reset(){gen++;grab=null;for(const k in S)delete S[k];Object.assign(S,{i:0,msg:null,bad:false,v:GRID/2,b:2,n:2,found:[],check:()=>{}});fresh()}
function open(i){reset();const first=i<3?setup(i):'';S.msg=first||null;c.say(SAY[i]+' '+first);A.cv.setAttribute('aria-label',SAY[i]+' '+first);
 S.check=()=>{if(A.step===i&&!A.isDone&&over()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: each move in turn */
function demo(i){STEPS[i].go();const g=gen,moves=[];let gap=380;
 if(i===0){SHARE.forEach(r=>{for(let j=1;j<r.n;j++)moves.push(()=>cut(1));moves.push(()=>{},()=>name0(opts0(cur()).findIndex(o=>o[1]==='ok')))})}
 if(i===1)LINE.forEach(r=>moves.push(()=>{S.v=GRID/(r.b*r.n);A.redraw()},check1));
 if(i===2)FILL.forEach(r=>{for(let j=0;j<r.n;j++)moves.push(()=>add2(1))});
 if(i===3)moves.push(()=>step3('n',1),()=>step3('n',1),()=>step3('n',1),()=>step3('n',1),()=>step3('b',1),()=>step3('n',-1),()=>step3('n',-1),()=>step3('b',1),()=>step3('n',-1));
 if(i===4)SORT.forEach(r=>moves.push(()=>sortCard(r[1])));
 moves.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*gap))}
const STEPS=[
{h:'Share the piece',p:'A unit fraction has 1 on top. Share it equally and name each share as a fraction of the whole.',
 predict:{q:'Half a pizza is shared equally by 4 friends. What fraction of the whole pizza does each friend get?',opts:['1/4 of the pizza','1/8 of the pizza'],ans:1},
 task:'Share 3 pieces fairly and name each share',show:()=>demo(0),go:()=>open(0)},
{h:'On the number line',p:'1/b ÷ n is smaller than 1/b. Find it on the line.',
 predict:{q:'Where is 1/2 ÷ 3 on a line from 0 to 1?',opts:['At 1/3','At 1/6'],ans:1},
 task:'Place all 3 answers',show:()=>demo(1),go:()=>open(1)},
{h:'Check by multiplying',p:'If 1/3 ÷ 4 = 1/12, then 4 lots of 1/12 should make 1/3.',
 task:'Fill all 3 spaces exactly',show:()=>demo(2),go:()=>open(2)},
{h:'Find the rule',p:'Change the fraction and the divisor. Watch the bottom number of the answer.',
 predict:{q:'What is 1/8 ÷ 2?',opts:['1/4','1/16'],ans:1},
 task:'Find 3 ways to make 1/12',show:()=>demo(3),go:()=>open(3)},
{h:'Which division is it?',p:'Sharing a fraction, or counting how many fraction pieces fit? They are different divisions.',
 task:'Sort all 8 stories',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.4,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
