/* Flagship – Reading signs and logos around us (English, Phonics & Word Reading, ages 3-4: environmental print;
   Development Matters 2021). Six hands-on scenes on a street: tap signs to hear that print says something, use the
   picture and colour as clues to put signs in their places, match plain black words to their signs by the letters,
   find the red sign whose letters were changed (Masonheimer, Drum and Ehri 1984: pre-readers read the colour, not
   the letters), hunt for the S in Sam's name, and find door 3 and bus 5. Not flagprint (print in a book) or flaglabel
   (writing labels). Data and drawing: envprint_art.js. */
(()=>{const {SIGNS,TAP,PLACES,PLAIN,HUNT,DOORS,BUSES,DOOR,BUSNO,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,rr,wrap,sign,place,door,bus}=EPKIT;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m='Look at the sign again: the picture, the colour, then the letters.';
 if(tag==='pretty')m='Signs are not just pretty. The letters on a sign tell us something.';
 if(tag==='guess')m='Look at the clues: the picture on the sign, and its letters.';
 if(tag==='colour')m='Colour and shape are clues, but the letters say the word. Check each letter.';
 if(tag==='plain')m='The letters say the word, even in plain black. S-T-O-P still says stop.';
 if(tag==='letter')m='Say the letters one by one and look for the S.';
 if(tag==='number')m='The number on the front tells you which bus it is. Wait for your number.';
 if(tag==='books')m='Words are all around us: on signs, packets, shops, buses and doors.';
 return m}
const spell=t=>[...t].join('-');
VIS.reg('flagenvprint',c=>{c.fig.classList.add('young');
let A,bar,chal,qi=-1,gen=0,hold=null,L={};const S={};
const SCENE=['tap','place','plain','spot','hunt','num','quiz'];
const SPOTS=['stop','spot','stop'],WORDS=['open','stop','bus'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* speak a reply: status line, canvas label, buttons and goal check all follow it */
function answer(text,wrong){S.say=text;S.wrong=!!wrong;c.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();S.goal()}
/* ---- 1: tap a sign to hear it ---- */
function hear(id){S.heard[id]=1;A.sound.pop();const n=Object.keys(S.heard).length;answer(SIGNS[id].say+(n<4?` ${4-n} more to tap.`:''),false)}
/* ---- 2: put a sign in its place (pi = place index) ---- */
function placeSign(id,pi){if(S.placed[id]!=null)return;S.held=null;const P=PLACES[pi];
 if(P.sign!==id){S.miss=id;A.sound.miss();return answer(`Not there. ${PLACES.find(q=>q.sign===id).why}`,true)}
 S.placed[id]=pi;S.miss=null;A.sound.pop();const n=Object.keys(S.placed).length;answer(`Yes: ${P.why}${n<3?` ${3-n} left.`:''}`,false)}
/* ---- 3: match a plain word to its sign by the letters ---- */
function matchWord(id,to){if(S.matched[id])return;S.held=null;const w=SIGNS[id].t,t=SIGNS[to].t;
 if(id!==to){S.miss=id;A.sound.miss();return answer(`${w} starts with ${w[0]}. This sign says ${t}, starting with ${t[0]}. Look at the letters.`,true)}
 S.matched[id]=1;S.miss=null;A.sound.pop();const n=Object.keys(S.matched).length;answer(`${spell(w)}: the same letters, so it says ${w}, even in plain black.${n<3?` ${3-n} left.`:''}`,false)}
/* ---- 4: the changed sign ---- */
function pickSpot(i){if(S.spotted)return;if(SPOTS[i]==='stop'){S.miss=i;A.sound.miss();return answer('This one says S-T-O-P: stop. Look for different letters.',true)}
 S.spotted=1;S.miss=null;A.sound.pop();answer('Yes! S-P-O-T. Same red, same shape, but different letters, so it does not say stop.',false)}
/* ---- 5: hunt for S ---- */
function huntSign(id){if(S.found[id])return;const t=SIGNS[id].t;if(!t.includes('S')){S.miss=id;A.sound.miss();return answer(`No S here: ${spell(t)}. Look at each letter.`,true)}
 S.found[id]=1;S.miss=null;A.sound.pop();const n=Object.keys(S.found).length;answer(`${t} has an S. ${n<3?`${3-n} more to find.`:'You found all 3.'}`,false)}
/* ---- 6: door 3 and bus 5 ---- */
function pickDoor(n){if(S.door)return;if(n!==DOOR){S.miss='d'+n;A.sound.miss();return answer(`This door says ${n}. Grandma\u2019s door is number ${DOOR}.`,true)}
 S.door=1;S.miss=null;A.sound.pop();answer(`Door ${DOOR}: Grandma\u2019s house!${S.bus?'':' Now find bus '+BUSNO+'.'}`,false)}
function pickBus(n){if(S.bus)return;if(n!==BUSNO){S.miss='b'+n;A.sound.miss();return answer(`All the buses are red. This one says ${n}. Our bus is number ${BUSNO}.`,true)}
 S.bus=1;S.miss=null;A.sound.pop();answer(`Bus ${BUSNO}: our bus!${S.door?'':' Now find door '+DOOR+'.'}`,false)}
/* ---- drawing ---- */
function header(text,good){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=good?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=good?OK:EDGE;g.lineWidth=good?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.say&&!good){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.say,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.wrong?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
/* n boxes in rows of cols, between y0 and y1 */
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),w=(A.W-16-(cols-1)*8)/cols,h=Math.min(maxH||999,(y1-y0-(rows-1)*8)/rows);
 return Array.from({length:n},(_,i)=>({x:8+(i%cols)*(w+8),y:y0+Math.floor(i/cols)*(h+8),w,h}))}
function tile(r,st){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke()}
const inset=(r,k)=>({x:r.x+r.w*k,y:r.y+r.h*k,w:r.w*(1-2*k),h:r.h*(1-2*k)});
function tick(r){const g=A.ctx;g.fillStyle=OK;g.beginPath();g.arc(r.x+r.w-15,r.y+15,11,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.moveTo(r.x+r.w-20,r.y+15);g.lineTo(r.x+r.w-16,r.y+19);g.lineTo(r.x+r.w-9,r.y+11);g.stroke()}
function caption(t,x,y,w){const g=A.ctx;g.font=`700 ${A.narrow?13:15}${F}`;g.fillStyle=A.col.dark?LIGHT:INK;g.textAlign='center';g.textBaseline='top';wrap(g,t,w-6,g.font).slice(0,2).forEach((s,i)=>g.fillText(s,x,y+i*16))}
function drawTap(y0){const g=A.ctx,dk=A.col.dark;L.tiles=grid(4,A.narrow?2:4,y0+4,A.H-10,190).map((r,i)=>({...r,id:TAP[i]}));
 L.tiles.forEach(r=>{tile(r,S.heard[r.id]?'ok':'');sign(g,inset(r,.08),r.id,dk);if(S.heard[r.id])tick(r)})}
function drawPlace(y0){const g=A.ctx,dk=A.col.dark,mid=y0+(A.H-y0)*.55;L.places=grid(3,3,y0+4,mid-24,170).map((r,i)=>({...r,pi:i}));
 L.places.forEach(r=>{const P=PLACES[r.pi],over=hold&&hold.card&&hit(hold,r),done=Object.keys(S.placed).find(k=>S.placed[k]===r.pi);tile(r,over?'sel':done?'ok':'');place(g,inset(r,.06),P.k,dk);
  if(done)sign(g,{x:r.x+r.w*.5,y:r.y+4,w:r.w*.48,h:r.h*.42},done,dk);caption(P.t,r.x+r.w/2,r.y+r.h+4,r.w)});
 const left=PLACES.map(P=>P.sign).filter(id=>S.placed[id]==null);L.cards=grid(3,3,mid+8,A.H-10,140).slice(0,left.length).map((r,i)=>({...r,id:left[i]}));
 L.cards.forEach(r=>{if(hold&&hold.card===r.id)return;tile(r,S.miss===r.id?'no':S.held===r.id?'sel':'');sign(g,inset(r,.08),r.id,dk)});
 if(hold&&hold.card){const r=L.cards.find(q=>q.id===hold.card)||{w:100,h:100},d={x:hold.x-r.w/2,y:hold.y-r.h/2,w:r.w,h:r.h};tile(d,'sel');sign(g,inset(d,.08),hold.card,dk)}}
function drawPlain(y0){const g=A.ctx,dk=A.col.dark,mid=y0+(A.H-y0)*.58;L.signs=grid(3,3,y0+4,mid,180).map((r,i)=>({...r,id:PLAIN[i]}));
 L.signs.forEach(r=>{const over=hold&&hold.card&&hit(hold,r);tile(r,over?'sel':S.matched[r.id]?'ok':'');sign(g,inset(r,.08),r.id,dk);if(S.matched[r.id])tick(r)});
 const left=WORDS.filter(id=>!S.matched[id]);L.cards=grid(3,3,mid+14,A.H-10,110).slice(0,left.length).map((r,i)=>({...r,id:left[i]}));
 L.cards.forEach(r=>{if(hold&&hold.card===r.id)return;tile(r,S.miss===r.id?'no':S.held===r.id?'sel':'');sign(g,inset(r,.06),r.id,dk,{plain:1})});
 if(hold&&hold.card){const r=L.cards.find(q=>q.id===hold.card)||{w:100,h:80},d={x:hold.x-r.w/2,y:hold.y-r.h/2,w:r.w,h:r.h};tile(d,'sel');sign(g,inset(d,.06),hold.card,dk,{plain:1})}}
function drawSpot(y0){const g=A.ctx,dk=A.col.dark;L.tiles=grid(3,3,y0+8,Math.min(A.H-10,y0+220),200).map((r,i)=>({...r,i}));
 L.tiles.forEach(r=>{const st=S.spotted&&SPOTS[r.i]==='spot'?'ok':S.miss===r.i?'no':'';tile(r,st);sign(g,inset(r,.06),SPOTS[r.i],dk,{hi:S.spotted&&SPOTS[r.i]==='spot'?'P':null})})}
function drawHunt(y0){const g=A.ctx,dk=A.col.dark;L.tiles=grid(6,A.narrow?2:3,y0+4,A.H-10,170).map((r,i)=>({...r,id:HUNT[i]}));
 L.tiles.forEach(r=>{tile(r,S.found[r.id]?'ok':S.miss===r.id?'no':'');sign(g,inset(r,.07),r.id,dk,{hi:S.found[r.id]?'S':null});if(S.found[r.id])tick(r)})}
function drawNum(y0){const g=A.ctx,dk=A.col.dark,mid=y0+(A.H-y0)*.5;L.doors=grid(3,3,y0+4,mid-4,170).map((r,i)=>({...r,n:DOORS[i]}));L.buses=grid(3,3,mid+4,A.H-10,150).map((r,i)=>({...r,n:BUSES[i]}));
 L.doors.forEach(r=>{tile(r,S.door&&r.n===DOOR?'ok':S.miss==='d'+r.n?'no':'');door(g,inset(r,.06),r.n,dk)});
 L.buses.forEach(r=>{tile(r,S.bus&&r.n===BUSNO?'ok':S.miss==='b'+r.n?'no':'');bus(g,inset(r,.06),r.n,dk)})}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=SCENE[A.step];
 if(m==='quiz'){const y=header('Challenge: what do the signs say?',1);grid(4,A.narrow?2:4,y+4,A.H-10,170).forEach((r,i)=>sign(g,inset(r,.1),TAP[i],dk));return}
 const c4=(o,n)=>Object.keys(o).length>=n,top={tap:[c4(S.heard,4)?DONE[0]:`Tap each sign to hear it. (${Object.keys(S.heard).length} of 4)`,c4(S.heard,4)],
  place:[c4(S.placed,3)?DONE[1]:'Put each sign in its place.',c4(S.placed,3)],plain:[c4(S.matched,3)?DONE[2]:'Match each plain word to its sign.',c4(S.matched,3)],
  spot:[S.spotted?DONE[3]:'Which sign does not say STOP?',!!S.spotted],hunt:[c4(S.found,3)?DONE[4]:`Find the signs with an S, for Sam. (${Object.keys(S.found).length} of 3)`,c4(S.found,3)],
  num:[S.door&&S.bus?DONE[5]:'Find door 3, then bus 5.',!!(S.door&&S.bus)]}[m];
 const y=header(top[0],top[1]);({tap:drawTap,place:drawPlace,plain:drawPlain,spot:drawSpot,hunt:drawHunt,num:drawNum})[m](y);A.fx.draw(g)}
/* ---- pointer: drag a sign card or a word card; tap a sign, a door or a bus ---- */
function down(p){const m=SCENE[A.step],T=(L.tiles||[]).find(r=>hit(p,r));
 if(m==='tap'&&T){hear(T.id);return false}if(m==='spot'&&T){pickSpot(T.i);return false}if(m==='hunt'&&T){huntSign(T.id);return false}
 if(m==='num'){const d=L.doors.find(r=>hit(p,r)),b=L.buses.find(r=>hit(p,r));if(d)pickDoor(d.n);else if(b)pickBus(b.n);return false}
 if(m==='place'||m==='plain'){const r=(L.cards||[]).find(q=>hit(p,q));if(r){hold={card:r.id,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
  if(S.held!=null){if(m==='place'){const t=L.places.find(q=>hit(p,q));if(t)placeSign(S.held,t.pi)}else{const t=L.signs.find(q=>hit(p,q));if(t)matchWord(S.held,t.id)}}}
 return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;const m=SCENE[A.step];
 if(m==='place'){const t=L.places.find(q=>hit(p,q));if(t)return placeSign(h.card,t.pi)}else{const t=L.signs.find(q=>hit(p,q));if(t)return matchWord(h.card,t.id)}
 if(Math.hypot(p.x-h.x0,p.y-h.y0)<10){S.held=h.card;return answer(`Picked the ${SIGNS[h.card].t} ${m==='place'?'sign':'word'}. Now tap where it goes.`,false)}A.redraw()}
/* ---- buttons for every drag and tap ---- */
function buttons(){if(!bar)return;bar.innerHTML='';const m=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(m==='tap')TAP.forEach(id=>b(`Read the ${SIGNS[id].t} sign`,()=>hear(id)));
 if(m==='place'){const id=PLACES.map(P=>P.sign).find(k=>S.placed[k]==null);if(id)PLACES.forEach((P,i)=>b(`${SIGNS[id].t} sign: ${P.t.toLowerCase()}`,()=>placeSign(id,i)))}
 if(m==='plain'){const id=WORDS.find(k=>!S.matched[k]);if(id)PLAIN.forEach(to=>b(`Word ${SIGNS[id].t} to the ${SIGNS[to].t} sign`,()=>matchWord(id,to)))}
 if(m==='spot'&&!S.spotted)SPOTS.forEach((_,i)=>b(`Red sign ${i+1}`,()=>pickSpot(i)));
 if(m==='hunt')HUNT.filter(id=>!S.found[id]).forEach(id=>b(`Check ${SIGNS[id].t}`,()=>huntSign(id)));
 if(m==='num'){if(!S.door)DOORS.forEach(n=>b(`Door ${n}`,()=>pickDoor(n)));if(!S.bus)BUSES.forEach(n=>b(`Bus ${n}`,()=>pickBus(n)))}}
/* ---- challenge: every wrong option is tagged with the slip it shows ---- */
function ask(){qi++;const Q=QS[qi%QS.length],opts=[[Q.a,'ok'],...Q.o],k=(qi+2)%3,order=opts.slice(k).concat(opts.slice(0,k));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const m=good?`Yes: ${a}.`:slipOf(t);
 fb.innerHTML=(good?'\u2713 ':'\u2717 ')+m+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(m)}
/* ---- steps ---- */
function reset(){gen++;hold=null;for(const k in S)delete S[k];Object.assign(S,{heard:{},placed:{},matched:{},found:{},spotted:0,door:0,bus:0,held:null,miss:null,say:null,wrong:false,goal:()=>{}})}
function begin(i,goal){reset();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.goal=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,gap){STEPS[i].go();const e=gen;acts.forEach((f,j)=>setTimeout(()=>{if(e===gen)f()},(j+1)*gap))}
const n=o=>Object.keys(o).length;
const STEPS=[
{h:'Signs say something',p:TXT[0],predict:{q:'Do the letters on a sign say something?',opts:['No, they are just pretty','Yes, they tell us something'],ans:1},task:'Tap all 4 signs',show:()=>play(0,TAP.map(id=>()=>hear(id)),600),go:()=>begin(0,()=>n(S.heard)===4)},
{h:'Clues help',p:TXT[1],task:'Put each sign in its place',show:()=>play(1,[()=>placeSign('stop',1),()=>placeSign('stop',0),()=>placeSign('toilet',1),()=>placeSign('bus',2)],800),go:()=>begin(1,()=>n(S.placed)===3)},
{h:'Letters say the word',p:TXT[2],predict:{q:'Here is STOP in plain black letters, with no red. Does it still say stop?',opts:['No, it needs the red','Yes, the letters say stop'],ans:1},task:'Match the 3 plain words',show:()=>play(2,[()=>matchWord('open','bus'),()=>matchWord('open','open'),()=>matchWord('stop','stop'),()=>matchWord('bus','bus')],800),go:()=>begin(2,()=>n(S.matched)===3)},
{h:'A changed sign',p:TXT[3],predict:{q:'All three signs are red, with the same shape. Do they all say STOP?',opts:['Yes, they all look the same','No, look at the letters'],ans:1},task:'Find the sign that does not say STOP',show:()=>play(3,[()=>pickSpot(0),()=>pickSpot(1)],900),go:()=>begin(3,()=>!!S.spotted)},
{h:'S for Sam',p:TXT[4],task:'Find 3 signs with an S',show:()=>play(4,[()=>huntSign('open'),()=>huntSign('stop'),()=>huntSign('bus'),()=>huntSign('toilet')],700),go:()=>begin(4,()=>n(S.found)===3)},
{h:'Numbers on doors and buses',p:TXT[5],predict:{q:'Our bus is number 5. A red bus comes with 2 on the front. Is it our bus?',opts:['Yes, it is a red bus','No, look at the number'],ans:1},task:'Find door 3 and bus 5',show:()=>play(5,[()=>pickDoor(DOOR),()=>pickBus(2),()=>pickBus(BUSNO)],900),go:()=>begin(5,()=>!!(S.door&&S.bus))},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.goal()});
FK.shell(c,{steps:STEPS,ratio:.62,tall:1.3,draw,onStep:X=>{chal.hidden=X.step!==6;bar.hidden=X.step===6;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Signs lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
