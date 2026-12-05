/* Flagship – Seeds and bulbs (Science, plants, ages 4-6). Five scenes and a challenge: cut an onion open and find the
   food layers, the flat base and the pointed tip; turn three bulbs tip up and plant them; leave an onion in a dark
   cupboard for three weeks and see it sprout from its own food; follow a daffodil through a year and choose whether
   to cut the leaves after the flower dies; and sort seeds from bulbs. Not flagseed (a seed germinating), the plant-needs
   labs (water and light) or the plant-parts labs. Pictures and data: bulb_art.js. */
(()=>{const B=BULBKIT,{PARTS,PLANT,YEAR,SORT,WHY_SORT,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=B;
/* name the slip behind a wrong challenge answer */
function slipFor(tag){let m='Think about what is inside a bulb: thick leaves full of food.';
 if(tag==='root')m='Roots grow out of the flat base, underneath. The rings are thick leaves that store food.';
 if(tag==='seed')m='Seeds are made by flowers. A bulb is a whole small plant with a big store of food.';
 if(tag==='upside')m='The pointed tip is where the shoot comes out, so it goes up. Roots grow from the flat base.';
 if(tag==='any')m='A bulb planted upside down has to bend its shoot round, which uses up food. Plant it tip up.';
 if(tag==='light')m='A bulb carries its own food, so it can start growing in the dark. That is why onions sprout in a cupboard.';
 if(tag==='cut')m='The green leaves make food that goes back into the bulb. Cut them too soon and the bulb stays small.';
 if(tag==='pull')m='Leave the bulb in the soil. It rests there and flowers again next spring.';
 if(tag==='big')m='Size does not tell you. An acorn is big, but an oak flower made it, so it is a seed.';
 return m}
VIS.reg('flagbulb',c=>{c.fig.classList.add('young');
let A,pad,chal,turn=-1,run=0,hold=null,hits=[];const S={};
const MODE=['cut','plant','dark','year','sort','quiz'];
const over=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* say what happened, update the canvas label, redraw and test the step goal */
function tell(msg,bad){S.msg=msg;S.bad=!!bad;A.sound[bad?'miss':'pop']();c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* scene 1: cut the onion, then find each part */
function slice(){if(S.cut)return;S.cut=true;tell('Cut! Look at the rings inside. Now find '+PARTS[0].say+'.',false)}
function findPart(k){const want=PARTS[S.pi];if(!want)return;if(!S.cut)return tell('Cut the onion first, so you can see inside.',true);
 S.hi=k;if(k!==want.k){S.hiBad=true;const m=k==='tip'?'That is the pointed tip, where the shoot comes out.':k==='base'?'That is the flat base, where the roots grow.':'Those are the food layers: thick leaves full of food.';return tell(m+' Find '+want.say+'.',true)}
 S.hiBad=false;S.pi++;const nx=PARTS[S.pi];tell((k==='layers'?'Yes: thick leaves, full of food.':k==='base'?'Yes: the flat base. Roots grow from here.':'Yes: the pointed tip. The shoot grows out here.')+(nx?' Now find '+nx.say+'.':''),false)}
/* scene 2: turn the waiting bulb a quarter turn, or plant it */
function spin(){const P=PLANT[S.pk];if(!P)return;S.rot=(S.rot+1)%4;tell(S.rot===0?'Pointed tip up. Now plant it.':S.rot===2?'Now it is upside down: the flat base is at the top.':'It is lying on its side.',false)}
function plantIt(){const P=PLANT[S.pk];if(!P)return;
 if(S.rot!==0){S.wrongHole=true;return tell(S.rot===2?'Upside down! Roots grow from the flat base, so the base goes at the bottom. Tap the bulb to turn it.':'It is on its side. Turn it until the pointed tip is up.',true)}
 S.wrongHole=false;const G={k:P.k,grow:0};S.beds.push(G);A.tween(G,{grow:1},700,'out');S.pk++;S.rot=PLANT[S.pk]?PLANT[S.pk].rot:0;
 tell(`The ${P.name} is in, tip up. Roots go down from the base, the shoot goes up from the tip.`,false)}
/* scene 3: weeks in the dark cupboard, then where the food came from */
function setWeek(w){S.week=Math.max(0,Math.min(3,w));if(S.week>=3&&!S.asked){S.asked=true;S.week=3;return tell('Three weeks in the dark, and the onion grew a pale shoot! Where did the food come from? Tap it.',false)}controls();A.redraw()}
function weekOn(){if(S.week>=3)return;setWeek(Math.floor(S.week)+1);if(S.week<3)tell(`Week ${S.week}: ${S.week===1?'a tiny pale tip pokes out.':'the shoot is longer, but pale yellow.'}`,false)}
function foodFrom(k){if(S.week<3)return tell('Move on to week 3 first.',true);
 if(k!=='layers'){S.fbad=k;return tell(k==='light'?'The cupboard is dark, so the food did not come from light. Look at the onion itself.':'There is no soil on the shelf. Look at the onion itself.',true)}
 S.fbad=null;S.food=true;tell('Yes: the food came from the onion\u2019s own layers. The onion went soft because it used them up.',false)}
/* scene 4: one season on, or the choice about the leaves */
function season(){if(S.yi===3)return tell('The flower has died. First choose: cut the leaves, or leave them?',true);if(S.yi>=5)return;S.yi++;
 const m=['','Under the soil, roots grow down from the flat base.','Spring! Leaves and a flower, made with the food stored in the bulb. The bulb gets smaller.','The flower has died. What will you do with the green leaves?','',''][S.yi];
 if(S.yi===5)return tell(S.cutLeaves?'Next spring: only leaves, no flower. The bulb was too small, because the leaves were cut before they could refill it.':'Next spring: a big flower again!',S.cutLeaves);tell(m||'Summer: the leaves have died down and the bulb rests.',false)}
function leaves(cutNow){if(S.yi!==3)return;S.cutLeaves=cutNow;S.yi=4;tell(cutNow?'Snip! The leaves are gone, so they cannot make food. The bulb stays small all summer.':'You left the leaves for six weeks. They made food that went back into the bulb, so it grew fat again.',false)}
function retry(){S.yi=3;S.cutLeaves=null;tell('Back to when the flower died. Choose again.',false)}
/* scene 5: put the current thing in bin b (0 seed, 1 bulb) */
function bin(b){const T=SORT[S.si];if(!T)return;if(b!==T.bin){S.binBad=b;return tell(WHY_SORT[T.k],true)}
 S.binBad=null;S.sorted.push(T);S.si++;tell(WHY_SORT[T.k],false)}
/* ---------- drawing ---------- */
const nightMode=()=>A.col.dark,fg=()=>nightMode()?PALE:INK;
function box(r,tone){const g=A.ctx,n=nightMode();g.fillStyle={bad:n?'#450a0a':'#fee2e2',good:n?'#14532d':'#dcfce7',sel:n?'#172554':'#dbeafe'}[tone]||(n?'#1e293b':'#ffffff');
 B.path(g,r.x,r.y,r.w,r.h,12);g.fill();g.lineWidth=tone?3:1.5;g.strokeStyle={bad:BAD,good:OK,sel:PICK}[tone]||RULE;g.stroke()}
function say(t,x,y,px,al,col){const g=A.ctx;g.font=`800 ${px}${FONT}`;g.fillStyle=col||fg();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function banner(t,won){const g=A.ctx,n=nightMode(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=B.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 box({x:10,y:8,w:A.W-20,h},won?'good':'');g.font=f;g.fillStyle=fg();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(S.msg&&!won){const f2=`700 ${px-1}${FONT}`,mr=B.wrap(g,S.msg,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(n?'#fca5a5':BAD):(n?'#86efac':OK);mr.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=mr.length*(px+3)+6}
 return y}
function soilAt(top){const g=A.ctx;g.fillStyle=nightMode()?'#44281a':'#92633a';g.fillRect(0,top,A.W,A.H-top);g.fillStyle=nightMode()?'#365314':'#65a30d';g.fillRect(0,top-6,A.W,8)}
const SCENE={
 cut(y){const g=A.ctx,h=Math.min((A.H-y)*.6,A.W*.5),cx=A.W*(A.narrow?.4:.42),cy=y+(A.H-y)*.47;
  B.bulb(g,'onion',cx,cy,h,{cut:S.cut,roots:.35,hi:S.hi,hiBad:S.hiBad});
  if(!S.cut){g.setLineDash([8,6]);g.strokeStyle=nightMode()?PALE:INK;g.lineWidth=2;g.beginPath();g.moveTo(cx-h*.6,cy);g.lineTo(cx+h*.6,cy);g.stroke();g.setLineDash([]);
   if(hold&&hold.knife){g.strokeStyle='#64748b';g.lineWidth=5;g.beginPath();g.moveTo(hold.x0,hold.y0);g.lineTo(hold.x,hold.y);g.stroke()}
   hits.push({x:cx-h*.55,y:cy-h*.55,w:h*1.1,h:h*1.1,knife:1});return}
  const tags={layers:[cx+h*.62,cy],base:[cx+h*.62,cy+h*.47],tip:[cx+h*.62,cy-h*.42]},px=A.narrow?15:17;
  PARTS.slice(0,S.pi).forEach(P=>{const [tx,ty]=tags[P.k];g.strokeStyle=OK;g.lineWidth=2;g.beginPath();g.moveTo(cx+(P.k==='layers'?h*.2:h*.12),ty);g.lineTo(tx-6,ty);g.stroke();say(P.k==='layers'?'food layers':P.k==='base'?'flat base':'pointed tip',tx,ty,px,'left')});
  hits.push({x:cx-h*.3,y:cy-h*.28,w:h*.6,h:h*.68,part:'layers'});['tip','base'].forEach(k=>{const P=B.spot(k,h);hits.push({x:cx+P.x-P.r*1.4,y:cy+P.y-P.r*1.2,w:P.r*2.8,h:P.r*2.4,part:k})})},
 plant(y){const g=A.ctx,gy=y+(A.H-y)*.36,bh=Math.min(A.W*.13,(A.H-gy)/3.6);soilAt(gy);
  const holeX=i=>A.W*(.2+.3*i),holeY=gy+bh*2.5;
  PLANT.forEach((P,i)=>{const x=holeX(i),G=S.beds[i];
   if(G){B.bulb(g,G.k,x,holeY,bh,{roots:G.grow,shoot:G.grow*1.6});return}
   g.fillStyle=nightMode()?'#1c1917':'#57351f';B.path(g,x-bh*.5,holeY-bh*.62,bh,bh*1.24,bh*.4);g.fill();
   if(i===S.pk){g.strokeStyle=S.wrongHole?BAD:(hold&&over(hold,{x:x-bh,y:holeY-bh,w:2*bh,h:2*bh})?PICK:'#fde68a');g.lineWidth=3;g.setLineDash([6,5]);B.path(g,x-bh*.6,holeY-bh*.7,bh*1.2,bh*1.4,bh*.4);g.stroke();g.setLineDash([]);
    g.strokeStyle='#fde68a';g.lineWidth=2;g.beginPath();g.moveTo(x+bh*.8,gy+2);g.lineTo(x+bh*.8,holeY-bh*.5);g.stroke();say('2 bulbs',x+bh*.9,gy+bh,A.narrow?13:15,'left','#fde68a');say('deep',x+bh*.9,gy+bh*1.5,A.narrow?13:15,'left','#fde68a');
    hits.push({x:x-bh,y:holeY-bh*1.2,w:2*bh,h:2.4*bh,hole:1})}});
  const P=PLANT[S.pk];if(!P)return;const r={x:A.W/2-bh*1.2,y:y+4,w:bh*2.4,h:Math.min(gy-y-14,bh*2.2)};let q=r;if(hold&&hold.bulb)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};
  box(q,S.rot===0?'good':'sel');B.bulb(g,P.k,q.x+q.w/2,q.y+q.h/2,Math.min(q.h*.62,bh*1.1),{rot:S.rot,roots:.3});if(!hold)hits.push({...r,bulb:1})},
 dark(y){const g=A.ctx,bar=A.H-46,top=y+2,h=Math.min((bar-top)*.42,A.W*.32),cx=A.W*.36,shelf=bar-34;
  g.fillStyle='#1c1917';B.path(g,10,top,A.W-20,bar-top-12,10);g.fill();g.strokeStyle=RULE;g.lineWidth=1.5;g.stroke();g.fillStyle='#78350f';g.fillRect(16,shelf,A.W-32,10);
  const wk=S.week/3;B.bulb(g,'onion',cx,shelf-h*.5,h,{roots:.15+wk*.3,shoot:wk*1.1,pale:true,shrink:wk*.5,hi:S.food?'layers':null});
  hits.push({x:cx-h*.4,y:shelf-h,w:h*.8,h:h,food:'layers'});
  if(S.week>=3){const px=A.narrow?15:17,cw=Math.min(150,A.W*.34);[['light','Light'],['soil','Soil']].forEach(([k,t],i)=>{const r={x:A.W-cw-22,y:top+14+i*(px*2.6+10),w:cw,h:px*2.6};box(r,S.fbad===k?'bad':'');say(t,r.x+r.w/2,r.y+r.h/2,px);hits.push({...r,food:k})});
   say('or the onion?',A.W-cw/2-22,top+14+2*(px*2.6+10)+px,px,'center',PALE)}
  const x0=40,x1=A.W-40;g.strokeStyle=RULE;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x0,bar+10);g.lineTo(x1,bar+10);g.stroke();g.lineCap='butt';
  for(let i=0;i<3;i++)say(`${i}`,x0+(x1-x0)*i/3,bar+30,A.narrow?13:15);say('3 weeks',x1,bar+30,A.narrow?13:15);const kx=x0+(x1-x0)*wk;g.fillStyle=PICK;g.beginPath();g.arc(kx,bar+10,13,0,7);g.fill();
  ;hits.push({x:x0-20,y:bar-8,w:x1-x0+40,h:40,bar:[x0,x1]})},
 year(y){const g=A.ctx,dots=y+12,gy=y+(A.H-y)*.52,bh=Math.min(A.W*.16,(A.H-gy)*.42),x=A.W*.36;
  YEAR.forEach((t,i)=>{const dx=20+(A.W-40)*i/5;g.fillStyle=i<=S.yi?OK:RULE;g.beginPath();g.arc(dx,dots,i===S.yi?9:6,0,7);g.fill()});
  say(YEAR[S.yi],A.W/2,dots+26,A.narrow?15:17);soilAt(gy);
  const cutPath=S.cutLeaves===true,stage=[0,0,2,3,cutPath?0:4,cutPath?1:2][S.yi],shr=[0,0,.5,.5,cutPath?.8:0,cutPath?.8:.5][S.yi];
  B.daffodil(g,x,gy,(gy-dots-40)*1.05,stage);B.bulb(g,'daffodil',x,gy+bh*1.4,bh,{roots:S.yi?1:0,shrink:shr});
  const bw=Math.min(170,A.W*.36),bx=A.W-bw-14,px=A.narrow?15:17;
  if(S.yi===3){[[true,'Cut the leaves now'],[false,'Leave the leaves']].forEach(([v,t],i)=>{const r={x:bx,y:gy-2*(px*3+10)+i*(px*3+10),w:bw,h:px*3};box(r,'sel');say(t,r.x+r.w/2,r.y+r.h/2,px);hits.push({...r,leaf:v?'cut':'keep'})})}
  else if(S.yi===5&&S.cutLeaves){const r={x:bx,y:gy-px*3-14,w:bw,h:px*3};box(r,'bad');say('Try again',r.x+r.w/2,r.y+r.h/2,px);hits.push({...r,again:1})}
  else if(S.yi<5){const r={x:bx,y:gy-px*3-14,w:bw,h:px*3};box(r,'');say('Next season \u2192',r.x+r.w/2,r.y+r.h/2,px);hits.push({...r,next:1})}},
 sort(y){const g=A.ctx,bh=Math.min((A.H-y)*.42,180),by=A.H-bh-8,cw=(A.W-30)/2,px=A.narrow?17:19;
  ['Seed','Bulb'].forEach((t,b)=>{const r={x:10+b*(cw+10),y:by,w:cw,h:bh};box(r,S.binBad===b?'bad':hold&&over(hold,r)?'sel':'');say(t,r.x+r.w/2,r.y+px,px);
   S.sorted.filter(T=>T.bin===b).forEach((T,n)=>B.thing(g,T.k,r.x+r.w*(n+.5)/3,r.y+bh*.6,Math.min(r.w/3.4,bh*.45)));hits.push({...r,bin:b})});
  const T=SORT[S.si];if(!T)return;const s=Math.min(110,(by-y)*.62),r={x:A.W/2-s*.8,y:y+(by-y-s*1.3)/2,w:s*1.6,h:s*1.3};let q=r;if(hold&&hold.card)q={...r,x:hold.x-r.w/2,y:hold.y-r.h/2};
  box(q,S.pick?'sel':'');B.thing(g,T.k,q.x+q.w/2,q.y+q.h*.42,s*.62);say(T.name,q.x+q.w/2,q.y+q.h-16,A.narrow?14:16);if(!hold)hits.push({...r,card:1})}};
const GOAL={cut:()=>S.pi>=PARTS.length,plant:()=>S.pk>=PLANT.length,dark:()=>S.week>=3&&S.food,year:()=>S.yi===5&&S.cutLeaves===false,sort:()=>S.si>=SORT.length};
function prompt(k){if(k==='cut')return S.cut?`Tap ${PARTS[S.pi].say}.`:'Cut the onion in half: drag across it.';
 if(k==='plant')return`Plant the ${PLANT[S.pk].name} tip up.`;if(k==='dark')return S.week>=3?'Where did the food for the shoot come from?':'Move the weeks on and watch the onion.';
 if(k==='year')return'Get a big daffodil flower again next spring.';return`Seed or bulb? ${SORT[S.si].name}.`}
function paint(){const g=A.ctx,k=MODE[A.step];hits=[];g.fillStyle=nightMode()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: seeds and bulbs',1),gy=y+(A.H-y)*.55;soilAt(gy);B.daffodil(g,A.W*.3,gy,(gy-y)*.9,2);B.bulb(g,'daffodil',A.W*.3,gy+(A.H-gy)*.4,Math.min(80,(A.H-gy)*.5),{roots:1,shrink:.5});B.bulb(g,'onion',A.W*.7,gy+(A.H-gy)*.45,Math.min(90,(A.H-gy)*.6),{cut:true});return}
 const won=GOAL[k]();SCENE[k](banner(won?DONE[A.step]:prompt(k),won));A.fx.draw(g)}
/* ---------- pointer: tap, or drag the knife, the bulb and the cards ---------- */
function press(p){const z=[...hits].reverse().find(r=>over(p,r));if(!z)return false;
 if(z.knife||z.bulb||z.card||z.bar){hold={knife:z.knife,bulb:z.bulb,card:z.card,bar:z.bar,x:p.x,y:p.y,x0:p.x,y0:p.y};if(z.bar)slide(p);A.redraw();return true}
 if(z.part)findPart(z.part);else if(z.hole)plantIt();else if(z.food)foodFrom(z.food);else if(z.leaf)leaves(z.leaf==='cut');else if(z.again)retry();else if(z.next)season();else if(z.bin!=null)bin(z.bin);
 return false}
function slide(p){const [x0,x1]=hold.bar;S.week=Math.max(0,Math.min(3,3*(p.x-x0)/(x1-x0)));A.redraw()}
function drag(p){if(!hold)return;hold.x=p.x;hold.y=p.y;if(hold.bar)slide(p);A.redraw()}
function release(p){if(!hold)return;const h=hold;hold=null;const moved=Math.hypot(p.x-h.x0,p.y-h.y0)>12;
 if(h.bar)return setWeek(Math.round(S.week));if(h.knife)return slice();
 if(h.bulb){if(!moved)return spin();const z=hits.find(r=>r.hole&&over(p,r));if(z)plantIt();else A.redraw();return}
 if(h.card){if(!moved){S.pick=!S.pick;return tell('Now tap the Seed box or the Bulb box.',false)}const z=hits.find(r=>r.bin!=null&&over(p,r));if(z)bin(z.bin);else A.redraw()}}
/* ---------- the same actions as buttons ---------- */
function controls(){if(!pad)return;pad.innerHTML='';const k=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='cut'){if(!S.cut)b('Cut the onion',slice);else if(PARTS[S.pi])[['layers','Food layers'],['base','Flat base'],['tip','Pointed tip']].forEach(([v,t])=>b(t,()=>findPart(v)))}
 if(k==='plant'&&PLANT[S.pk]){b('Turn the bulb',spin);b('Plant it',plantIt)}
 if(k==='dark'){if(S.week<3)b('One more week',weekOn);else if(!S.food)[['layers','The onion\u2019s layers'],['light','Light'],['soil','Soil']].forEach(([v,t])=>b(t,()=>foodFrom(v)))}
 if(k==='year'){if(S.yi===3){b('Cut the leaves now',()=>leaves(true));b('Leave the leaves',()=>leaves(false))}else if(S.yi===5&&S.cutLeaves)b('Try again',retry);else if(S.yi<5)b('Next season',season)}
 if(k==='sort'&&SORT[S.si]){b('Put it in Seed',()=>bin(0));b('Put it in Bulb',()=>bin(1))}}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(turn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{cut:false,pi:0,hi:null,hiBad:false,pk:0,rot:PLANT[0].rot,beds:[],wrongHole:false,week:0,asked:false,food:false,fbad:null,yi:0,cutLeaves:null,si:0,sorted:[],binBad:null,pick:false,msg:null,bad:false,check:()=>{}})}
function open(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=MODE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Inside a bulb',p:INTRO[0],predict:{q:'You cut an onion in half. What are the rings inside?',opts:['Roots','Thick leaves full of food'],ans:1},task:'Cut the onion, then find the food layers, the flat base and the pointed tip',
 show:()=>play(0,[slice,()=>findPart('tip'),()=>findPart('layers'),()=>findPart('base'),()=>findPart('tip')],750),go:()=>open(0)},
{h:'Tip up',p:INTRO[1],task:'Turn each bulb tip up and plant all three',show:()=>play(1,[plantIt,spin,spin,plantIt,spin,spin,spin,plantIt,spin,plantIt],430),go:()=>open(1)},
{h:'The dark cupboard',p:INTRO[2],predict:{q:'An onion sits in a dark cupboard for three weeks. What happens?',opts:['Nothing: it needs light to start growing','It grows a shoot, using its own food'],ans:1},task:'Move on to week 3, then tap where the food came from',
 show:()=>play(2,[weekOn,weekOn,weekOn,()=>foodFrom('light'),()=>foodFrom('layers')],750),go:()=>open(2)},
{h:'A daffodil\u2019s year',p:INTRO[3],predict:{q:'The daffodil flower has died. You cut off the green leaves. What happens next spring?',opts:['A big flower, just the same','Only leaves: the bulb is too small to flower'],ans:1},task:'Get a big flower again next spring',
 show:()=>play(3,[season,season,season,()=>leaves(false),season,season],750),go:()=>open(3)},
{h:'Seed or bulb?',p:INTRO[4],task:'Put all six in the right box',show:()=>play(4,SORT.map(T=>()=>bin(T.bin)),650),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.55,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Seeds and bulbs lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down:press,move:drag,up:release});controls()}}).start()})})();
