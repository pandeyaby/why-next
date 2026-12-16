/* Flagship – Taking a vote: one each, counted fairly (Personal & Social, ages 6-7).
   Five scenes: count voting slips into two boxes with tally marks and tap the winner; spot the unfair thing in the
   ballot box (two slips from one child, a child with no slip, a slip from the dog); run the same class vote with hands
   up and in secret and watch copying change the winner; sort questions into vote on it or check it; and pick the fair
   thing to do after a tie or a lost vote. Every canvas action has a button twin and every result is read out.
   Data, pictures and sources: vote_art.js. */
(()=>{const V=VOTEKIT,{HUE,FONT,KIDS,COUNT,ONE,WISH,LOUD,COPY,TWO,ASK,AFTER,HEAD,SAY,DONE,QS}=V;
VIS.reg('flagvote',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,ticket=0,drag=null,hot=[];const R={};
const hue=k=>HUE[k][A.col.dark?1:0],G=()=>A.ctx,within=(p,b)=>p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
const who=i=>KIDS[i][1],sum=(arr,v)=>arr.filter(x=>x===v).length;
/* has this scene been finished? */
function finished(){const s=A.step;if(s===0)return R.round>=COUNT.length;if(s===1)return R.round>=ONE.length;if(s===2)return R.seen.size===2;if(s===3)return R.round>=ASK.length;if(s===4)return R.round>=AFTER.length;return false}
/* every result: a note, the live region, the canvas label, fresh buttons, and a check of the task */
function note(t,miss){R.msg=t;R.miss=!!miss;(miss?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);refreshButtons();A.redraw();R.check()}
/* ---------- scene 0: count the slips, then pick the winner ---------- */
function newRound(){const it=COUNT[R.round];R.pile=it?it[1].map((v,i)=>({v,i})):[];R.tot=[0,0];R.winPhase=false}
function drop(slipIdx,boxIdx){const it=COUNT[R.round];if(!it)return;const sl=R.pile.find(z=>z.i===slipIdx);if(!sl)return;
 if(boxIdx!==sl.v)return note(`That slip says ${it[0][sl.v]}. It goes in the ${it[0][sl.v]} box.`,true);
 R.pile=R.pile.filter(z=>z!==sl);R.tot[boxIdx]++;if(R.pile.length)return note(`${it[0][boxIdx]}: ${R.tot[boxIdx]}. ${R.pile.length} slip${R.pile.length>1?'s':''} still to count.`);
 R.winPhase=true;note(`All counted: ${it[0][0]} ${R.tot[0]}, ${it[0][1]} ${R.tot[1]}. Now tap the box that won.`)}
function crown(boxIdx){const it=COUNT[R.round];if(!it||!R.winPhase)return;const [a,b]=R.tot,w=a>b?0:1;
 if(boxIdx!==w)return note(`Count the marks again: ${it[0][0]} has ${a} and ${it[0][1]} has ${b}. The most votes wins.`,true);
 const msg=`${it[0][w]} wins: ${R.tot[w]} votes is more than ${R.tot[1-w]}.`;R.round++;newRound();note(msg)}
/* ---------- scene 1: one vote each ---------- */
function inspect(kind,i){const it=ONE[R.round];if(!it)return;const b=it.bad;
 if((kind==='slip'&&b.slip===i)||(kind==='kid'&&b.kid===i)){R.round++;return note('Yes! '+it.say)}
 if(kind==='kid'){const n=sum(it.slips,i);return note(n===1?`${who(i)} is in the class and has one slip. That is fair.`:`${who(i)} has ${n} slips. Look for the problem.`,true)}
 const v=it.slips[i];note(v==='dog'?'Look at that slip again.':`That is ${who(v)}'s slip. ${sum(it.slips,v)===1?'It is the only one, so it counts.':'Look: which one is the extra one?'}`,true)}
/* ---------- scene 2: hands up or secret ---------- */
function runVote(mode){R.mode=mode;R.seen.add(mode);const votes=WISH.map((w,i)=>mode==='hands'&&COPY.includes(i)?WISH[LOUD[0]]:w),p=sum(votes,0),f=sum(votes,1);R.votes=votes;
 note(mode==='hands'?`Hands up: ${COPY.map(who).join(' and ')} saw their loud friends' hands and copied them. ${TWO[1]} wins ${f} to ${p}, but only ${sum(WISH,1)} really wanted it.`
  :`Secret vote: nobody can see, so everyone votes for what they really want. ${TWO[0]} wins ${p} to ${f}.`)}
/* ---------- scene 3: vote on it, or check it? ---------- */
function sortCard(bin){const it=ASK[R.round];if(!it)return;
 if(bin===it[1]){R.round++;return note(bin===0?`Yes: "${it[0]}" is a choice. Nobody is wrong, so a vote is fair.`:`Yes: "${it[0]}" is a fact. ${it[2]} A vote cannot change it.`)}
 note(bin===0?`"${it[0]}" is a fact, not a wish. ${it[2]}`:`"${it[0]}" is a choice, not a fact. There is nothing to check, so vote on it.`,true)}
/* ---------- scene 4: after the vote ---------- */
const rotate=()=>{const it=AFTER[R.round],k=R.round%3;return it?[...it[1].slice(k),...it[1].slice(0,k)]:[]};
function after(j){const it=AFTER[R.round];if(!it)return;const [t,tag]=rotate()[j];if(tag==='ok'){R.round++;return note(`Fair: ${t}.`)}note(slip(tag),true)}
/* the message for each kind of slip, used by scene 4 and the challenge */
function slip(tag){let m='Think: is it one vote each, counted, and does everyone go along with it?';
 if(tag==='loud')m='Being loud does not give you more say. Every vote counts the same.';
 if(tag==='first')m='Coming first does not win. In a tie, vote again or use a fair way, like a coin toss.';
 if(tag==='sulk')m='Everyone goes along with the result, even if their choice lost. You can ask again next time.';
 if(tag==='redo')m='A vote that was counted fairly does count. Saying it does not is not fair to the others.';
 if(tag==='again')m='Voting again and again until one person wins is not fair. The result stands for now.';
 if(tag==='some')m='Everyone in the choice gets one vote. Nobody gets to pick for everyone.';
 if(V.SLIP[tag])m=V.SLIP[tag];return m}
/* ---------- drawing ---------- */
function plate(b,fill,edge,w,r){A.paint.rrect(b.x,b.y,b.w,b.h,r||12);G().fillStyle=fill;G().fill();if(edge){G().strokeStyle=edge;G().lineWidth=w||2;G().stroke()}}
function label(t,x,y,px,col,align,wt){const k=G();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function fit(t,w,px){const k=G(),out=[''];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(word=>{const last=out[out.length-1],tryIt=last?last+' '+word:word;if(last&&k.measureText(tryIt).width>w)out.push(word);else out[out.length-1]=tryIt});return out}
function banner(){const px=A.narrow?16:18,s=A.step,ok=s<5&&finished(),t=s===5?'Challenge: fair votes.':ok?DONE[s]:HEAD[s],L=fit(t,A.W-36,px),h=L.length*(px+6)+12;
 plate({x:8,y:6,w:A.W-16,h},ok?hue('yesbg'):hue('card'),ok?hue('yes'):hue('line'),ok?3:1.5);L.forEach((r,j)=>label(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(R.msg&&!ok&&s<5){fit(R.msg,A.W-24,px-2).slice(0,3).forEach(r=>{label(r,12,y+px/2,px-2,R.miss?hue('oops'):hue('yes'),'left',700);y+=px+3});y+=2}return y}
function allDone(y,lines){const px=A.narrow?16:18;label('All done ✓',A.W/2,y+18,19,hue('yes'));lines.flatMap(t=>fit(t,A.W-28,px)).forEach((t,j)=>label(t,A.W/2,y+52+j*(px+9),px))}
function boxes(y,h,names,counts,tap){const gp=12,w=(A.W-24-gp)/2;names.forEach((n,j)=>{const b={x:12+j*(w+gp),y,w,h},key=j?'b':'a';plate(b,hue(key+'bg'),hue(key),3);
 label(n,b.x+w/2,y+20,A.narrow?20:22,hue(key));V.tally(G(),b.x+16,y+44,counts[j],Math.min(46,h*.32),hue(key));label(String(counts[j]),b.x+w-22,y+h-22,A.narrow?24:28,hue(key));hot.push({kind:tap,j,...b})})}
function countScene(y){if(R.round>=COUNT.length)return allDone(y,COUNT.map(it=>{const a=sum(it[1],0),b=sum(it[1],1);return `${it[0][a>b?0:1]} won ${Math.max(a,b)} to ${Math.min(a,b)}.`}));
 const it=COUNT[R.round],bh=Math.min(170,A.H*.3);boxes(y+4,bh,it[0],R.tot,'box');
 const per=4,gp=10,sw=Math.min(96,(A.W-24-gp*(per-1))/per),sh=A.narrow?50:54,top=y+bh+30;
 R.pile.forEach((z,k)=>{if(drag&&drag.z.i===z.i&&drag.x!=null)return;const row=Math.floor(k/per),col=k%per,b={x:12+col*(sw+gp)+((A.W-24)-(per*sw+(per-1)*gp))/2,y:top+row*(sh+gp),w:sw,h:sh},key=z.v?'b':'a';
  V.slip(G(),b.x,b.y,b.w,b.h,it[0][z.v],hue(key+'bg'),hue(key),hue(key),A.narrow?17:19);hot.push({kind:'slip',i:z.i,v:z.v,...b})});
 if(drag&&drag.x!=null){const z=drag.z,key=z.v?'b':'a';V.slip(G(),drag.x-sw/2,drag.y-sh/2,sw,sh,it[0][z.v],hue(key+'bg'),hue('pick'),hue(key),A.narrow?17:19)}
 label(`Vote ${R.round+1} of ${COUNT.length}`,A.W-12,A.H-14,14,hue('mute'),'right',700)}
function kidRow(list,y,s,opts){opts=opts||{};const n=list.length,cw=(A.W-24)/n;list.forEach((ki,j)=>{const x=12+cw*(j+.5),base=y+s;
 if(opts.bubble){const w=WISH[ki],bx=x,by=y-6;G().fillStyle=hue('card');G().strokeStyle=hue('line');G().lineWidth=1.5;G().beginPath();G().ellipse(bx,by,cw*.42,15,0,0,7);G().fill();G().stroke();label(TWO[w][0],bx,by+1,15,hue(w?'b':'a'))}
 V.kid(G(),x,base+(opts.bubble?18:0),s,KIDS[ki],opts.hand&&opts.hand(ki),opts.hand&&opts.hand(ki)?hue(R.votes[ki]?'b':'a'):null);label(who(ki),x,base+(opts.bubble?18:0)+14,A.narrow?14:15,hue('mute'),'center',700);
 if(opts.tap)hot.push({kind:'kid',i:ki,x:x-cw/2,y,w:cw,h:s+20})})}
function oneScene(y){if(R.round>=ONE.length)return allDone(y,ONE.map(it=>it.say));const it=ONE[R.round],s=A.narrow?66:84;kidRow(it.kids,y+6,s,{tap:1});
 const by=y+s+44,bh=A.H-by-30,b={x:12,y:by,w:A.W-24,h:bh};V.ballotBox(G(),b.x,b.y,b.w,b.h,hue('card'),hue('line'));
 const n=it.slips.length,per=A.narrow?3:6,gp=10,sw=Math.min(90,(b.w-24-gp*(per-1))/per),sh=A.narrow?54:58,rows=Math.ceil(n/per),y0=by+20+Math.max(0,(bh-20-rows*(sh+gp))/2);
 it.slips.forEach((v,k)=>{const row=Math.floor(k/per),col=k%per,cnt=Math.min(per,n-row*per),x0=b.x+(b.w-(cnt*sw+(cnt-1)*gp))/2,r={x:x0+col*(sw+gp),y:y0+row*(sh+gp),w:sw,h:sh};
  if(v==='dog'){V.slip(G(),r.x,r.y,r.w,r.h,'',hue('card'),hue('line'),hue('ink'),18);V.paw(G(),r.x+r.w/2,r.y+r.h/2,sh*.32,hue('ink'))}
  else V.slip(G(),r.x,r.y,r.w,r.h,KIDS[v][0],hue('card'),KIDS[v][2],hue('ink'),A.narrow?22:24);hot.push({kind:'slip',i:k,...r})});
 label(`${R.round+1} of ${ONE.length}`,A.W-12,A.H-12,14,hue('mute'),'right',700)}
function secretScene(y){const s=A.narrow?52:76,bw=(A.W-36)/2,bh=A.narrow?54:58,by=A.H-bh-12;kidRow([0,1,2,3,4,5],y+26,s,{bubble:1,hand:k=>R.mode==='hands'});
 const lp=A.narrow?13:15,LG=fit('Bubbles show what each child really wants: P is Painting, F is Football.',A.W-28,lp);LG.forEach((t,j)=>label(t,A.W/2,y+s+76+j*(lp+5),lp,hue('mute'),'center',700));
 if(R.mode){const v=R.votes,p=sum(v,0),f=sum(v,1),ty=y+s+82+LG.length*(lp+5);[[TWO[0],p,'a'],[TWO[1],f,'b']].forEach(([n,cnt,key],j)=>{const x=12+j*(bw+12);label(n,x+4,ty+10,A.narrow?16:18,hue(key),'left');V.tally(G(),x+6,ty+26,cnt,30,hue(key));label(String(cnt),x+bw-10,ty+40,24,hue(key),'right')});
  label(R.mode==='hands'?'Hands up: everyone can see.':'Secret: slips folded in the box.',A.W/2,ty+80,A.narrow?15:17,hue('ink'));if(R.mode==='secret')V.ballotBox(G(),A.W/2-40,ty+94,80,Math.max(30,by-ty-104),hue('card'),hue('line'))}
 [['hands','Hands up'],['secret','Secret vote']].forEach(([m,t],j)=>{const b={x:12+j*(bw+12),y:by,w:bw,h:bh};plate(b,R.mode===m?hue('pickbg'):hue('card'),R.mode===m?hue('pick'):hue('line'),R.mode===m?3.5:2.5);label(t,b.x+bw/2,by+bh/2,A.narrow?18:20);hot.push({kind:'mode',m,...b})})}
function askScene(y){if(R.round>=ASK.length)return allDone(y,['Vote on: '+ASK.filter(a=>!a[1]).map(a=>a[0].replace('?','')).join('; '),'Check: '+ASK.filter(a=>a[1]).map(a=>a[0].replace('?','')).join('; ')]);
 const it=ASK[R.round],bh=A.narrow?90:100,bw=(A.W-36)/2,by=A.H-bh-14;[['Vote on it','a'],['Check it','b']].forEach(([t,key],j)=>{const b={x:12+j*(bw+12),y:by,w:bw,h:bh};plate(b,hue(key+'bg'),hue(key),3);label(t,b.x+bw/2,by+bh/2,A.narrow?19:21,hue(key));hot.push({kind:'bin',j,...b})});
 const px=A.narrow?20:23,L=fit(it[0],Math.min(A.W-60,360),px),cw=Math.min(A.W-40,380),ch=L.length*(px+10)+30,held=drag&&drag.x!=null,cb={x:held?drag.x-cw/2:(A.W-cw)/2,y:held?drag.y-ch/2:y+(by-y-ch)/2,w:cw,h:ch};
 plate(cb,hue('card'),held?hue('pick'):hue('line'),held?3.5:2.5,16);L.forEach((r,j)=>label(r,cb.x+cw/2,cb.y+22+j*(px+10)+px/2-6,px));hot.push({kind:'card',...cb});label(`${R.round+1} of ${ASK.length}`,A.W-12,y+8,14,hue('mute'),'right',700)}
function afterScene(y){if(R.round>=AFTER.length)return allDone(y,AFTER.map(a=>a[1][0][0]+'.'));const it=AFTER[R.round],px=A.narrow?18:21,L=fit(it[0],A.W-48,px),ph=L.length*(px+8)+22;
 plate({x:12,y:y+6,w:A.W-24,h:ph},hue('pickbg'),hue('pick'),2.5,16);L.forEach((r,j)=>label(r,A.W/2,y+17+j*(px+8)+px/2,px,hue('ink')));
 const oh=A.narrow?62:58,gp=10,oy=A.H-3*(oh+gp)-4;V.kid(G(),A.W/2,oy-12,Math.min(90,oy-y-ph-30),KIDS[(R.round+2)%6]);
 rotate().forEach(([t],j)=>{const b={x:12,y:oy+j*(oh+gp),w:A.W-24,h:oh};plate(b,hue('card'),hue('line'),2.5);fit(t,b.w-20,A.narrow?16:19).forEach((r,k,arr)=>label(r,A.W/2,b.y+oh/2+(k-(arr.length-1)/2)*20,A.narrow?16:19));hot.push({kind:'opt',j,...b})});
 label(`${R.round+1} of ${AFTER.length}`,A.W-12,y+ph+18,14,hue('mute'),'right',700)}
function quizScene(y){const Q=QS[qn%QS.length]||QS[0],d=Q.d,mid=y+(A.H-y)/2;
 if(d[0]==='tally'){boxes(mid-80,160,d[1]+d[2]===10?['Swim','Other']:/Tag/.test(Q.q)?['Tag','Hide']:['Football','Painting'],[d[1],d[2]],'none')}
 if(d[0]==='slips'){[0,1].forEach(j=>V.slip(G(),A.W/2-100+j*110,mid-30,90,60,d[1],hue('card'),KIDS[2][2],hue('ink'),26))}
 if(d[0]==='box'){V.ballotBox(G(),A.W/2-80,mid-40,160,110,hue('card'),hue('line'));V.slip(G(),A.W/2-30,mid-90,60,36,'',hue('card'),hue('line'),hue('ink'),16)}
 if(d[0]==='spider'){V.spider(G(),A.W/2,mid,Math.min(220,A.W*.5),hue('ink'));label('8 legs',A.W/2,mid+90,20,hue('mute'))}
 if(d[0]==='kids')kidRow([0,1,2,3,4,5],mid-60,A.narrow?50:76,{hand:()=>false})}
function paint(){hot=[];G().fillStyle=hue('bg');G().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;
 [countScene,oneScene,secretScene,askScene,afterScene,quizScene][s](y);A.fx.draw(G())}
/* ---------- pointer: drag a slip or a card; tap boxes, kids, slips, buttons and options ---------- */
function down(p){if(A.step>4)return false;const z=hot.slice().reverse().find(q=>within(p,q));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag||!['slip','card'].includes(drag.z.kind)||A.step===1)return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z,s=A.step;
 if(d.x!=null){const target=hot.find(q=>(q.kind==='box'||q.kind==='bin')&&within(p,q));A.redraw();
  if(s===0)return target?drop(z.i,target.j):note('Drop the slip in one of the two boxes.',true);if(s===3)return target?sortCard(target.j):note('Drop the card in one of the two boxes.',true)}
 if(s===0&&z.kind==='slip')return R.winPhase?null:drop(z.i,z.v);if(s===0&&z.kind==='box')return R.winPhase?crown(z.j):note('Count the slips first: drag each one to its box, or tap it.',true);
 if(s===1)return inspect(z.kind,z.i);if(s===2&&z.kind==='mode')return runVote(z.m);if(s===3&&z.kind==='bin')return sortCard(z.j);if(s===3&&z.kind==='card')return note('Drag the card to a box, or tap a box.',true);if(s===4&&z.kind==='opt')return after(z.j)}
/* ---------- buttons for everything the canvas does ---------- */
function refreshButtons(){if(!ctl)return;ctl.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(s===0&&R.round<COUNT.length){const it=COUNT[R.round];if(!R.winPhase)[0,1].forEach(v=>{const z=R.pile.find(q=>q.v===v);if(z)add(`Count a ${it[0][v]} slip`,()=>drop(z.i,v))});else[0,1].forEach(j=>add(`${it[0][j]} won`,()=>crown(j)))}
 if(s===1&&R.round<ONE.length){const it=ONE[R.round];it.kids.forEach(k=>add(`Child: ${who(k)}`,()=>inspect('kid',k)));it.slips.forEach((v,k)=>add(`Slip ${k+1}: ${v==='dog'?'a paw print':who(v)}`,()=>inspect('slip',k)))}
 if(s===2){add('Hands-up vote',()=>runVote('hands'));add('Secret vote',()=>runVote('secret'))}
 if(s===3&&R.round<ASK.length){add('Vote on it',()=>sortCard(0));add('Check it',()=>sortCard(1))}
 if(s===4&&R.round<AFTER.length)rotate().forEach(([t],j)=>add(t,()=>after(j)));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function nextQ(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=nextQ;c.say(t)}
/* ---------- steps ---------- */
function wipe(){ticket++;drag=null;for(const k in R)delete R[k];Object.assign(R,{round:0,msg:null,miss:false,mode:null,votes:WISH.slice(),seen:new Set(),check:()=>{}});newRound()}
function begin(i){wipe();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 R.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};refreshButtons();A.redraw()}
/* Show me: the right moves, one after another */
function showMe(i){STEPS[i].go();const t=ticket,moves=[];
 if(i===0)COUNT.forEach((it,r)=>{it[1].forEach((v,k)=>moves.push(()=>drop(k,v)));moves.push(()=>crown(sum(it[1],0)>sum(it[1],1)?0:1))});
 if(i===1)ONE.forEach(it=>moves.push(()=>it.bad.slip!=null?inspect('slip',it.bad.slip):inspect('kid',it.bad.kid)));
 if(i===2)moves.push(()=>runVote('hands'),()=>runVote('secret'));
 if(i===3)ASK.forEach(it=>moves.push(()=>sortCard(it[1])));
 if(i===4)AFTER.forEach(()=>moves.push(()=>after(rotate().findIndex(o=>o[1]==='ok'))));
 moves.forEach((f,k)=>setTimeout(()=>{if(t===ticket)f()},(k+1)*260))}
const STEPS=[
{h:'Count the votes',p:'Each slip is one vote. Count them all; the choice with the most votes wins.',
 task:'Count 2 votes and pick each winner',show:()=>showMe(0),go:()=>begin(0)},
{h:'One vote each',p:'Everyone who is part of the choice gets one vote, and only one.',
 predict:{q:'Cal really, really wants Tag. Can he put in two slips?',opts:['Yes, if he wants it a lot','No: one vote each'],ans:1},
 task:'Find all 3 problems',show:()=>showMe(1),go:()=>begin(1)},
{h:'Hands up or secret?',p:'In a secret vote nobody sees your choice, so you can vote for what you really want.',
 predict:{q:'Will a hands-up vote and a secret vote always give the same winner?',opts:['Yes, people vote the same either way','No: some people copy friends when everyone can see'],ans:1},
 task:'Try both kinds of vote',show:()=>showMe(2),go:()=>begin(2)},
{h:'Vote on it, or check it?',p:'Vote on choices and wishes. Facts are not voted on: you check them.',
 predict:{q:'20 children vote that a spider has 6 legs. Now how many legs has it got?',opts:['6, because most votes wins','Still 8: a vote cannot change a fact'],ans:1},
 task:'Sort all 6 cards',show:()=>showMe(3),go:()=>begin(3)},
{h:'After the vote',p:'Break a tie in a fair way. Then everyone goes along with the result.',
 predict:{q:'Your game lost the vote. Is it fair to stop playing?',opts:['Yes, my game lost','No: join in, and ask again next time'],ans:1},
 task:'Choose the fair thing 3 times',show:()=>showMe(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{wipe();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>R.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;refreshButtons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Voting buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});refreshButtons()}}).start()})})();
