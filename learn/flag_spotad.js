/* Flagship – Is it an advert? Spotting ads online (Personal & Social, Responsible Decision-Making, ages 8-9).
   Five scenes: sort six screen moments into advert or not and learn that an advert is paid for to sell; tap the
   adverts in a feed and find their small labels (Ad, Sponsored, #ad); tap the paid results at the top of a search;
   sort a video star's posts into paid or gifted versus bought herself; and find the adverts on a game screen,
   including the video you watch for coins. Every drag or tap has a button twin and every result is read out.
   Data and sources: spotad_art.js. */
(()=>{const {HUE,FONT,WHAT,FEED,SEARCH,STAR,GAME,HEAD,TELL,WON,QS}=ADKIT;
VIS.reg('flagspotad',c=>{
let A,bar,quiz,qn=-1,round=0,grab=null,areas=[];const S={};
const ORDER=['what','feed','search','star','game','chal'],DECK={what:WHAT,star:STAR},LIST={feed:FEED,search:SEARCH,game:GAME};
const BINS={what:[['ad','Advert'],['not','Not an advert']],star:[['paid','Paid or gifted'],['own','Bought it herself']]};
const tone=k=>HUE[k][A.col.dark?1:0],K=()=>A.ctx,hitIn=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,sc=()=>ORDER[A.step];
const isAd=(s,it)=>s==='game'?it[2]==='ad':s==='search'?!!it[1]:!!it[2];
const textOf=(s,it)=>s==='search'?it[0]:it[1];
/* say what happened: canvas note, live region, canvas label, buttons, then test the task */
function report(t,bad){S.msg=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);makeButtons();A.redraw();S.test()}
/* sort scenes: the card on top goes into bin b */
function sortInto(b){const s=sc(),L=DECK[s];if(S.top>=L.length)return;const it=L[S.top],name=BINS[s].find(x=>x[0]===b)[1];
 if(it[2]===b){S.sorted.push([S.top,b]);S.top++;return report(`\u2713 ${name}. ${it[3]} ${S.top} of ${L.length} sorted.`)}
 report(`Not ${name.toLowerCase()}. ${reason(s,it,b)}`,true)}
/* name the slip when a card goes in the wrong box */
function reason(s,it,b){let m=it[3];
 if(s==='what'&&b==='ad')m=`Bright or fun is not enough to make it an advert. ${it[3]}`;
 else if(s==='what')m=`Look for who paid and what it wants you to do. ${it[3]}`;
 else if(b==='own')m=`A free gift counts, not just money. ${it[3]}`;
 else m=`Nobody paid her or gave her anything. ${it[3]}`;
 return m}
/* tap scenes: check item i */
function inspect(i){const s=sc(),it=LIST[s][i];if(!it)return;S.seen[i]=1;
 if(isAd(s,it)){S.found[i]=1;const n=Object.keys(S.found).length,need=LIST[s].filter(x=>isAd(s,x)).length;
  const why=s==='game'?it[3]:s==='search'?`The ${it[1]} label shows a company paid to put it at the top.`:`The small ${it[2]} label tells you a company paid for it.`;
  return report(`\u2713 Advert. ${why} ${n} of ${need} found.`)}
 report(s==='game'?`Not an advert. ${it[3]}`:s==='search'?'No label here. This result is not paid for, so it is not an advert.':'No label here. This is a post from a person you know, not an advert.',true)}
/* ---------- drawing ---------- */
function pill(x,y,t,px){const k=K();k.font=`800 ${px}${FONT}`;const w=k.measureText(t).width+12,h=px+8;A.paint.rrect(x-w,y,w,h,h/2);k.fillStyle=tone('tagbg');k.fill();k.strokeStyle=tone('tag');k.lineWidth=1.5;k.stroke();
 k.fillStyle=tone('tag');k.textAlign='left';k.textBaseline='middle';k.fillText(t,x-w+6,y+h/2);return{x:x-w,y,w,h}}
function panel(r,fill,stroke,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);K().fillStyle=fill;K().fill();if(stroke){K().strokeStyle=stroke;K().lineWidth=lw||2;K().stroke()}}
function say(t,x,y,px,colour,al,wt){const k=K();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=colour||tone('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function fit(t,w,px,wt){const k=K(),out=[];k.font=`${wt||700} ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function head(){const px=A.narrow?16:18,s=sc(),won=s!=='chal'&&FIN[s](),t=s==='chal'?'Challenge: who paid, and what does it want you to do?':won?WON[A.step]:HEAD[A.step],rows=fit(t,A.W-40,px,800),h=rows.length*(px+6)+12;
 panel({x:8,y:6,w:A.W-16,h},won?tone('okbg'):tone('card'),won?tone('ok'):tone('edge'),won?3:1.5);rows.forEach((r,i)=>say(r,20,12+i*(px+6)+px/2,px,null,'left',800));let y=h+12;
 if(S.msg&&!won){fit(S.msg,A.W-28,px-2).slice(0,4).forEach(r=>{say(r,14,y+px/2,px-2,S.bad?tone('bad'):tone('ok'));y+=px+3});y+=4}return y}
function deck(y){const s=sc(),L=DECK[s],bh=A.narrow?84:76,bw=(A.W-38)/2,by=A.H-bh-12;
 BINS[s].forEach(([key,name],j)=>{const r={x:14+j*(bw+10),y:by,w:bw,h:bh},n=S.sorted.filter(x=>x[1]===key).length,lit=grab&&grab.x!=null&&hitIn(grab,r);
  panel(r,j?tone('nobg'):tone('adbg'),lit?tone('mark'):j?tone('no'):tone('ad'),lit?4:2.5);fit(name,bw-16,A.narrow?16:18,800).forEach((t,i)=>say(t,r.x+bw/2,r.y+24+i*20,A.narrow?16:18,j?tone('no'):tone('ad'),'center',800));
  say(`${n} card${n===1?'':'s'}`,r.x+bw/2,r.y+bh-14,13,tone('ink'),'center',700);areas.push({...r,bin:key})});
 if(S.top>=L.length){say('All sorted \u2713',A.W/2,y+14,20,tone('ok'),'center',800);BINS[s].forEach(([key],j)=>{let yy=y+40;S.sorted.filter(x=>x[1]===key).forEach(([i])=>{fit(L[i][1],bw-12,13).slice(0,2).forEach(t=>{if(yy<by-10)say(t,14+j*(bw+10)+6,yy,13,j?tone('no'):tone('ad'),'left',700);yy+=16});yy+=6})});return}
 const it=L[S.top],cw=Math.min(A.W-40,420),ch=Math.min(by-y-20,150),home={x:(A.W-cw)/2,y:y+(by-y-ch)/2,w:cw,h:ch};
 const r=grab&&grab.x!=null?{x:grab.x-cw/2,y:grab.y-ch/2,w:cw,h:ch}:home;
 panel(r,tone('card'),grab?tone('mark'):tone('edge'),grab?3:2,14);say(it[0],r.x+34,r.y+ch/2,34,tone('ink'),'center');
 const rows=fit(it[1],cw-84,A.narrow?16:18,800);rows.forEach((t,i)=>say(t,r.x+66,r.y+ch/2+(i-(rows.length-1)/2)*22,A.narrow?16:18,tone('ink'),'left',800));
 say(`card ${S.top+1} of ${L.length}`,r.x+cw-10,r.y+14,12,tone('dim'),'right',700);areas.push({...home,card:1})}
function feedRows(y,list,s){const gap=8,rh=Math.max(46,Math.min(A.narrow?64:58,(A.H-y-10)/list.length-gap));list.forEach((it,i)=>{const r={x:14,y:y+i*(rh+gap),w:A.W-28,h:rh},f=S.found[i],seen=S.seen[i];
 panel(r,f?tone('adbg'):seen?tone('nobg'):tone('card'),f?tone('ad'):seen?tone('no'):tone('edge'),f||seen?2.5:1.5,10);let x=r.x+12;
 if(s!=='search'){say(it[0],r.x+24,r.y+rh/2,24,tone('ink'),'center');x=r.x+46}
 const lab=s==='search'?it[1]:it[2],room=r.w-(x-r.x)-(lab?92:16),px=A.narrow?14:16,rows=fit(textOf(s,it),room,px);rows.slice(0,2).forEach((t,j)=>say(t,x,r.y+rh/2+(j-(Math.min(2,rows.length)-1)/2)*18,px,tone('ink'),'left',700));
 if(lab){const p=pill(r.x+r.w-10,r.y+8,lab,12);if(f){K().strokeStyle=tone('mark');K().lineWidth=3;K().beginPath();K().ellipse(p.x+p.w/2,p.y+p.h/2,p.w/2+8,p.h/2+7,0,0,7);K().stroke()}}
 if(f||seen)say(f?'\u2713 advert':'not an advert',r.x+r.w-10,r.y+rh-12,12,f?tone('ad'):tone('no'),'right',800);areas.push({...r,item:i})});return y+list.length*(rh+gap)}
function gameGrid(y){const cols=2,gap=10,w=(A.W-48-gap)/cols,h=Math.min(128,(A.H-y-40)/2-gap),frame={x:14,y,w:A.W-28,h:2*h+gap+20};panel(frame,tone('phone'),null,0,18);
 GAME.forEach((it,i)=>{const r={x:24+(i%cols)*(w+gap),y:y+10+Math.floor(i/cols)*(h+gap),w,h},f=S.found[i],seen=S.seen[i];
  panel(r,f?tone('adbg'):seen?tone('nobg'):tone('card'),f?tone('ad'):seen?tone('no'):tone('edge'),f||seen?3:1.5,12);say(it[0],r.x+w/2,r.y+28,28,tone('ink'),'center');
  fit(it[1],w-16,A.narrow?14:15,800).slice(0,3).forEach((t,j)=>say(t,r.x+w/2,r.y+54+j*17,A.narrow?14:15,tone('ink'),'center',800));
  if(f||seen)say(f?'\u2713 advert':'not an advert',r.x+w/2,r.y+h-12,12,f?tone('ad'):tone('no'),'center',800);areas.push({...r,item:i})})}
const PAINT={what:y=>deck(y),star:y=>{say('Jaz \u2B50 video star',14,y+8,A.narrow?15:17,tone('mark'),'left',800);deck(y+22)},
 feed:y=>feedRows(y,FEED,'feed'),
 search:y=>{const r={x:14,y,w:A.W-28,h:40};panel(r,tone('card'),tone('edge'),2,20);say('\u{1F50D}  football boots',r.x+14,r.y+20,A.narrow?15:17,tone('ink'),'left',700);feedRows(y+52,SEARCH,'search')},
 game:y=>gameGrid(y)};
const FIN={what:()=>S.top>=WHAT.length,star:()=>S.top>=STAR.length,feed:()=>FEED.every((it,i)=>!it[2]||S.found[i]),
 search:()=>SEARCH.every((it,i)=>!it[1]||S.found[i]),game:()=>GAME.every((it,i)=>it[2]!=='ad'||S.found[i])};
function draw(){areas=[];K().fillStyle=tone('back');K().fillRect(0,0,A.W,A.H);const s=sc(),y=head();
 if(s==='chal'){say('Labels to look for:',A.W/2,y+18,16,tone('ink'),'center',800);['Ad','Sponsored','#ad','#gifted','Paid partnership'].forEach((t,i)=>pill(A.W/2+70,y+40+i*38,t,16));return}
 PAINT[s](y);A.fx.draw(K())}
/* ---------- pointer: drag the card to a box, or tap a box, a post or a tile ---------- */
function down(p){const z=[...areas].reverse().find(q=>hitIn(p,q));if(!z)return false;
 if(z.card){grab={x:null,y:null,moved:false};return true}
 if(z.bin){sortInto(z.bin);return false}
 if(z.item!=null){inspect(z.item);return false}return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;grab.moved=true;A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;const bin=p&&areas.find(q=>q.bin&&hitIn(p,q));
 if(g.moved&&bin)sortInto(bin.bin);else{S.msg='Drop the card on a box, or tap a box.';S.bad=false;c.say(S.msg);A.redraw()}}
/* ---------- buttons for everything the canvas does ---------- */
function makeButtons(){if(!bar)return;bar.innerHTML='';const s=sc(),add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(DECK[s]&&S.top<DECK[s].length)BINS[s].forEach(([key,name])=>add(name,()=>sortInto(key)));
 if(LIST[s])LIST[s].forEach((it,i)=>{if(!S.found[i])add(`Check: ${textOf(s,it)}`,()=>inspect(i))})}
/* ---------- challenge ---------- */
function slip(tag){let m='Look for who paid for it and what it wants you to do.';
 if(tag==='bright')m='Bright and exciting is not what makes an advert. An advert is paid for by a company to sell something.';
 if(tag==='friend')m='A video your friend made for fun is not paid for, so it is not an advert.';
 if(tag==='popular')m='Sponsored and top places can be bought. They do not mean most people liked or clicked it.';
 if(tag==='prize')m='Sponsored does not mean a prize. It means a company paid for the post.';
 if(tag==='best')m='Being at the top does not make it the best. Companies pay to be there, so look for the label.';
 if(tag==='gift')m='A free gift counts too. If a company gave her something, she must say so with a label.';
 if(tag==='hide')m='Hiding the company is the opposite of the rule. She must make it clear that it is an advert.';
 if(tag==='reward')m='The coins are not a present. They pay you for watching an advert.';
 if(tag==='level')m='The video is not part of the game. It is an advert, and the coins are your reward for watching it.';
 if(tag==='rush')m='"Buy now" and "only today" are tricks to rush you. Stop and ask who paid and whether you need it.';
 if(tag==='nolabel')m='Some adverts forget the label, or hide it. "Buy now" is a clue that something wants to sell to you.';
 return m}
function next(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=next;c.say(t)}
/* ---------- steps ---------- */
function clear(){round++;grab=null;for(const k in S)delete S[k];Object.assign(S,{top:0,sorted:[],seen:{},found:{},msg:null,bad:false,test:()=>{}})}
function begin(i){clear();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=ORDER[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&FIN[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};makeButtons();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const r=round;acts.forEach((f,n)=>setTimeout(()=>{if(r===round)f()},(n+1)*ms))}
const sortAll=L=>L.map(it=>()=>sortInto(it[2])),tapAds=(s,L)=>L.map((it,i)=>isAd(s,it)?()=>inspect(i):null).filter(Boolean);
const STEPS=[
{h:'What is an advert?',p:'Some things on a screen are made to entertain you or tell you news. Others are paid for by a company to sell you something.',
 predict:{q:'Is everything on a kids\u2019 video app made just for fun?',opts:['Yes, it is all just for fun','No, some of it is paid for to sell things'],ans:1},
 task:'Sort all six cards',show:()=>auto(0,sortAll(WHAT),450),go:()=>begin(0)},
{h:'Find the label',p:'Online adverts often carry a small label. It can be easy to miss.',
 predict:{q:'How can you tell a post is an advert?',opts:['It looks bright and exciting','It has a small label: Ad, Sponsored or #ad'],ans:1},
 task:'Find all three adverts',show:()=>auto(1,tapAds('feed',FEED),600),go:()=>begin(1)},
{h:'Top of the search',p:'You search for football boots. Look at the first results before you tap.',
 predict:{q:'Why are the first two results at the top?',opts:['They are the best and most popular','A company paid to put them there'],ans:1},
 task:'Find both paid results',show:()=>auto(2,tapAds('search',SEARCH),650),go:()=>begin(2)},
{h:'Paid, gifted or her own?',p:'Jaz makes videos. If a company pays her or gives her something free, she must say so.',
 predict:{q:'A company sent Jaz a free scooter and she shows it. Is it an advert?',opts:['No, because she did not get any money','Yes, a free gift counts, so she must say so'],ans:1},
 task:'Sort all four posts',show:()=>auto(3,sortAll(STAR),500),go:()=>begin(3)},
{h:'Adverts in games',p:'Games can have adverts too. Look at each thing on the game screen.',
 predict:{q:'"Watch a video for 50 coins." Is that video an advert?',opts:['No, the coins are a free present','Yes, the coins pay you to watch an advert'],ans:1},
 task:'Find both adverts',show:()=>auto(4,tapAds('game',GAME),650),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.6,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;bar.hidden=Z.step===5;makeButtons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Advert lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});makeButtons()}}).start()})})();
