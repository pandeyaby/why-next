/* Flagship – Real or alien? Reading made-up words (English, ages 4-6).
   Big letter tiles on a canvas. Five scenes: sound out a word tile by tile, then send it to the house (real word) or
   the rocket (alien word); catch a robot that turns alien words into real ones (frop read as frog) by tapping the
   letter it changed; tap the gap between two letters to join a digraph into one sound (sh-u-m); build alien names
   from start, middle and end tiles, where a real word (mop) is sent back; and read longer alien words with two
   consonants side by side, picking the reading that says every sound. Tiles can be tapped or dragged, every action
   has a button twin, and every result is read out. Data and sources: alien_art.js. */
(()=>{const {TONE,FONT,SORT,ROBOT,JOIN,START,MID,END,REAL,LONG,HEAD,SAY,DONE,QS}=ALKIT;
VIS.reg('flagalien',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,grab=null,spots=[];const G={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,hit=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const SETS=[SORT,ROBOT,JOIN,null,LONG],word=()=>{const L=SETS[A.step];return L&&L[G.i]?L[G.i][0]:''};
/* letters of the current word, as tiles */
const letters=()=>word().split('');
/* how many sound groups the current scene-2 word has joined so far; which gaps are real digraph gaps */
function goodGaps(){const g=JOIN[G.i];if(!g)return [];const out=[];let at=0;g[1].forEach(s=>{if(s.length===2)out.push(at);at+=s.length});return out}
/* is the scene finished? */
function finished(){const s=A.step;if(s===3)return G.names.length>=3;if(s>4)return false;return G.i>=SETS[s].length}
/* report: note on the canvas, live region, canvas label, fresh buttons, then test the task */
function report(t,bad){G.msg=t;G.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);fillPad();A.redraw();G.check()}
/* ---------- scene 0 and 4: say each sound from the left ---------- */
function sound(j){const L=letters();if(!L.length)return;if(j!==G.lit)return report(`Start at the left and go in order. Say ${L[G.lit]} next.`,true);
 G.lit++;const so=L.slice(0,G.lit).join('-');report(G.lit<L.length?`${so}…`:`${L.join('-')}… ${word()}! ${A.step===0?'Real word or alien word?':'Now pick the reading that says every sound.'}`)}
function soundAll(){const n=letters().length;G.lit=n;report(`${letters().join('-')}… ${word()}! ${A.step===0?'Real word or alien word?':'Now pick the reading that says every sound.'}`)}
function bin(kind){const W=SORT[G.i];if(!W)return;if(G.lit<W[0].length)return report('Say the sounds first: tap each letter, from the left.',true);
 const real=kind==='real';if(real!==!!W[1])return report(W[1]?`${W[0]} means something. ${W[2]} It is a real word.`:`${W[0]} does not mean anything. It is an alien word, but you can still read it: ${W[0].split('').join('-')}.`,true);
 G.i++;G.lit=0;report(W[1]?`${W[0]} is a real word. ${W[2]}`:`${W[0]} is an alien word. It means nothing, and you still read it.`)}
/* ---------- scene 1: catch the robot ---------- */
function blame(j){const R=ROBOT[G.i];if(!R)return;const ch=R[0][j];if(j!==R[2])return report(`${ch} is right: the robot said ${ch} too. Find the letter it changed or skipped.`,true);
 G.i++;report(`Yes! The robot ${R[3]}. It says ${R[0]}, not ${R[1]}. Every letter counts.`)}
/* ---------- scene 2: join two letters into one sound ---------- */
function joinGap(j){const g=JOIN[G.i];if(!g)return;const L=g[0].split(''),pair=L[j]+L[j+1];
 if(G.joined.includes(j))return report(`${pair} is joined already. Look for another pair.`,true);
 if(!goodGaps().includes(j))return report(`${L[j]} and ${L[j+1]} are two sounds here. Look for two letters that make one sound, like sh.`,true);
 G.joined.push(j);if(G.joined.length<goodGaps().length)return report(`${pair} is one sound. Is there another pair?`);
 G.i++;G.joined=[];report(`${g[1].join('-')}: ${g[1].length} sounds, ${g[0]}!`)}
/* ---------- scene 3: build an alien name ---------- */
function place(slot,v){G.slots[slot]=v;if(G.slots.some(x=>!x))return report(`${G.slots.map(x=>x||'_').join(' ')}: fill every slot.`);
 const w=G.slots.join('');if(REAL.includes(w))return report(`${w} is a real word: it means something. Change one tile.`,true);
 if(G.names.includes(w))return report(`You made ${w} already. Change one tile for a new name.`,true);
 G.names.push(w);report(`${G.slots.join('-')}, ${w}: a new alien name!${G.names.length<3?' Change one tile to make another.':''}`)}
/* ---------- scene 4: pick the full reading ---------- */
function pick(t){const W=LONG[G.i];if(!W)return;if(G.lit<W[1].length)return report('Tap each sound first, from the left.',true);
 if(t===W[2][1])return report(`${t} skips a sound. Say every sound: ${W[1].join('-')}.`,true);
 if(t===W[2][2])return report(`${t} is a real word that looks like it. Every letter counts: ${W[0]}.`,true);
 G.i++;G.lit=0;report(`${W[1].join('-')}, ${W[0]}. You said every sound.`)}
/* ---------- drawing ---------- */
function panel(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function write(t,x,y,px,c2,al,wt){const k=K();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=K(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function top(){const px=A.narrow?16:18,s=Math.min(A.step,4),won=A.step<5&&finished(),t=A.step===5?'Challenge: real, alien, every sound.':won?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 panel({x:8,y:6,w:A.W-16,h},won?col('goodbg'):col('tile'),won?col('good'):col('rim'),won?3:1.5,12);L.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(G.msg&&!won&&A.step<5){wrap(G.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,px-2,G.bad?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
/* a row of letter tiles centred at y; lit = how many are sounded; mark = a tile to ring; groups = joined gaps */
function tileRow(L,y,o){o=o||{};const n=L.length,gap=o.gap||10,w=Math.min(A.narrow?62:74,(A.W-30-gap*(n-1))/n),h=w*1.12,x0=(A.W-(n*w+(n-1)*gap))/2,R=[];
 L.forEach((ch,j)=>{const r={x:x0+j*(w+gap),y,w,h},on=o.lit>j;panel(r,on?col('lit'):col('tile'),o.mark===j?col('warn'):on?col('pick'):col('rim'),o.mark===j?4:2.5,12);
  write(ch,r.x+w/2,r.y+h*.52,Math.round(w*.62),col('ink'));R.push(r);if(o.tap)spots.push({kind:'tile',j,...r})});
 (o.joined||[]).forEach(j=>{const a=R[j],b=R[j+1];K().strokeStyle=col('join');K().lineWidth=6;K().lineCap='round';K().beginPath();K().moveTo(a.x+6,a.y+h+10);K().lineTo(b.x+b.w-6,b.y+h+10);K().stroke()});
 if(o.gaps)for(let j=0;j<n-1;j++){const a=R[j],z={kind:'gap',j,x:a.x+a.w-14,y:a.y-6,w:gap+28,h:h+12};spots.push(z);
  if(!(o.joined||[]).includes(j)){K().strokeStyle=col('join');K().lineWidth=2;K().setLineDash([5,5]);K().beginPath();K().moveTo(a.x+a.w+gap/2,a.y+4);K().lineTo(a.x+a.w+gap/2,a.y+h-4);K().stroke();K().setLineDash([])}}
 return {x:x0,y,w:n*w+(n-1)*gap,h,R}}
function alien(x,y,s){const k=K();k.fillStyle=col('alien');k.beginPath();k.ellipse(x,y,s*.62,s*.5,0,0,7);k.fill();
 [-1,1].forEach(d=>{k.strokeStyle=col('alien');k.lineWidth=3;k.beginPath();k.moveTo(x+d*s*.2,y-s*.45);k.lineTo(x+d*s*.35,y-s*.8);k.stroke();k.beginPath();k.arc(x+d*s*.35,y-s*.82,s*.08,0,7);k.fill();
  k.fillStyle='#ffffff';k.beginPath();k.arc(x+d*s*.22,y-s*.08,s*.14,0,7);k.fill();k.fillStyle='#111827';k.beginPath();k.arc(x+d*s*.22,y-s*.06,s*.06,0,7);k.fill();k.fillStyle=col('alien')})}
function robot(x,y,s,said){const k=K();k.fillStyle=col('robot');A.paint.rrect(x-s*.45,y-s*.4,s*.9,s*.8,s*.14);k.fill();k.fillStyle='#e0f2fe';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*s*.2,y-s*.08,s*.1,0,7);k.fill()});
 k.fillStyle='#111827';k.fillRect(x-s*.22,y+s*.18,s*.44,s*.07);if(said){const px=A.narrow?17:19;k.font=`800 ${px}${FONT}`;const w=k.measureText(said).width+24,bx=Math.min(A.W-w-8,x+s*.4),by=y-s*.9;
  panel({x:bx,y:by,w,h:px+16},'#ffffff',col('rim'),2,10);write(said,bx+w/2,by+(px+16)/2,px,'#111827')}}
function house(r){panel(r,col('tile'),col('rim'),2.5,14);const k=K(),cx=r.x+r.w/2,s=Math.min(r.h*.42,40);k.fillStyle=col('good');k.beginPath();k.moveTo(cx-s*.6,r.y+r.h*.42);k.lineTo(cx,r.y+8);k.lineTo(cx+s*.6,r.y+r.h*.42);k.fill();
 k.fillRect(cx-s*.45,r.y+r.h*.42,s*.9,s*.5);write('Real word',cx,r.y+r.h-16,A.narrow?15:17)}
function rocket(r){panel(r,col('tile'),col('rim'),2.5,14);const k=K(),cx=r.x+r.w/2,s=Math.min(r.h*.42,40);k.fillStyle=col('pick');k.beginPath();k.moveTo(cx,r.y+6);k.lineTo(cx+s*.3,r.y+s*.6);k.lineTo(cx+s*.3,r.y+s*1.05);k.lineTo(cx-s*.3,r.y+s*1.05);k.lineTo(cx-s*.3,r.y+s*.6);k.fill();
 alien(cx+s*.85,r.y+s*.7,s*.55);write('Alien word',cx,r.y+r.h-16,A.narrow?15:17)}
function cards(list,y,kind){const gap=8,n=list.length,w=(A.W-20-gap*(n-1))/n,h=A.narrow?58:64;list.forEach((t,j)=>{const r={x:10+j*(w+gap),y,w,h};panel(r,col('tile'),col('rim'),2.5,14);
 write(t,r.x+w/2,r.y+h/2,A.narrow?18:21);spots.push({kind,key:t,...r})})}
function allDone(y,lines){write('All done ✓',A.W/2,y+18,19,col('good'));lines.forEach((s,j)=>write(s,A.W/2,y+52+j*28,A.narrow?16:18))}
function sortScene(y){if(G.i>=SORT.length)return allDone(y,['Real: sun, dog, hat','Alien: vop, zid, jeb','You read them all the same way.']);
 const bh=A.narrow?96:104,by=A.H-bh-10,T=tileRow(letters(),y+14,{lit:G.lit,tap:1});spots.push({kind:'word',...T});
 const half=(A.W-30)/2,hr={x:10,y:by,w:half,h:bh},rr={x:20+half,y:by,w:half,h:bh};house(hr);rocket(rr);spots.push({kind:'bin',key:'real',...hr},{kind:'bin',key:'alien',...rr});
 write(`Word ${G.i+1} of ${SORT.length}`,A.W/2,T.y+T.h+24,A.narrow?15:16,col('soft'));if(grab&&grab.x!=null){K().globalAlpha=.85;write(word(),grab.x,grab.y,34,col('pick'));K().globalAlpha=1}}
function robotScene(y){if(G.i>=ROBOT.length)return allDone(y,ROBOT.map(R=>`${R[0]}, not ${R[1]}`));const R=ROBOT[G.i],s=Math.min(90,A.W*.2);
 alien(A.W*.2,y+s*.9,s);robot(A.W*.52,y+s*.9,s,R[1]+'!');write(`Robot: "${R[1]}"`,A.W/2,y+s*1.75,A.narrow?15:16,col('soft'));tileRow(letters(),y+s*2,{tap:1});
 write(`Word ${G.i+1} of ${ROBOT.length}`,A.W/2,A.H-24,A.narrow?15:16,col('soft'))}
function joinScene(y){if(G.i>=JOIN.length)return allDone(y,JOIN.map(g=>`${g[1].join('-')}: ${g[1].length} sounds`));const g=JOIN[G.i];
 alien(A.W/2,y+58,56);const T=tileRow(letters(),y+110,{gaps:1,joined:G.joined,gap:22});write(`Sounds so far: ${letters().length-G.joined.length}`,A.W/2,T.y+T.h+40,A.narrow?16:18,col('soft'))}
function buildScene(y){const sw=A.narrow?58:74,x0=(A.W-(3*sw+20))/2,th=A.narrow?48:54,ty=A.H-3*(th+8)-6,room=ty-y,withAlien=room>=sw+130,sy=withAlien?y+76:y+8;
 if(withAlien)alien(A.W/2,y+46,46);
 G.slotR=[0,1,2].map(j=>{const r={x:x0+j*(sw+10),y:sy,w:sw,h:sw};panel(r,G.slots[j]?col('lit'):col('tile'),col('pick'),2.5,12);if(G.slots[j])write(G.slots[j],r.x+sw/2,r.y+sw/2,Math.round(sw*.5));spots.push({kind:'slot',j,...r});return r});
 write(`Alien names: ${G.names.join(', ')||'none yet'}`,A.W/2,sy+sw+20,A.narrow?15:16,col('soft'));
 [START,MID,END].forEach((row,ri)=>{const w=Math.min(70,(A.W-20-8*(row.length-1))/row.length),x1=(A.W-(row.length*w+(row.length-1)*8))/2;
  row.forEach((v,j)=>{const held=grab&&grab.slot===ri&&grab.v===v&&grab.x!=null,r={x:held?grab.x-w/2:x1+j*(w+8),y:held?grab.y-th/2:ty+ri*(th+8),w,h:th};panel(r,col('tile'),held?col('pick'):col('rim'),held?3.5:2,10);write(v,r.x+w/2,r.y+th/2,26);spots.push({kind:'piece',slot:ri,v,...r})})})}
function longScene(y){if(G.i>=LONG.length)return allDone(y,LONG.map(W=>W[1].join('-')+', '+W[0]));const W=LONG[G.i],r=G.i%3,opts=[...W[2].slice(r),...W[2].slice(0,r)];
 const T=tileRow(letters(),y+14,{lit:G.lit,tap:1});write(`Word ${G.i+1} of ${LONG.length}`,A.W/2,T.y+T.h+24,A.narrow?15:16,col('soft'));cards(opts,A.H-(A.narrow?70:76),'read')}
function chalScene(y){const Q=QS[qi%QS.length]||QS[0];alien(A.W/2,y+64,64);tileRow(Q.w.split(''),y+124,{})}
function draw(){spots=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=top();[sortScene,robotScene,joinScene,buildScene,longScene,chalScene][Math.min(A.step,5)](y);A.fx.draw(K())}
/* ---------- pointer: tap a tile, gap or card, or drag a word to a bin and a tile to a slot ---------- */
function tapOn(z){const s=A.step;if(s===0&&z.kind==='tile')sound(z.j);else if(s===0&&z.kind==='bin')bin(z.key);else if(s===1&&z.kind==='tile')blame(z.j);else if(s===2&&z.kind==='gap')joinGap(z.j);
 else if(s===3&&z.kind==='piece')place(z.slot,z.v);else if(s===4&&z.kind==='tile')sound(z.j);else if(s===4&&z.kind==='read')pick(z.key)}
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(q=>q.kind!=='word'&&hit(p,q))||spots.find(q=>q.kind==='word'&&hit(p,q));if(!z)return false;grab={z,x:null,y:null,x0:p.x,y0:p.y,slot:z.slot,v:z.v};return true}
function move(p){if(!grab)return;const can=grab.z.kind==='piece'||(grab.z.kind==='word'||grab.z.kind==='tile')&&A.step===0;if(!can)return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;if(g.x==null)return tapOn(g.z);
 if(g.z.kind==='piece'){const s=(G.slotR||[]).findIndex(r=>hit(p,r));if(s<0){A.redraw();return report('Drop the tile in a slot.',true)}return place(g.z.slot,g.z.v)}
 const b=spots.find(q=>q.kind==='bin'&&hit(p,q));if(b)return bin(b.key);A.redraw();report('Drop the word on the house or the rocket.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function fillPad(){if(!pad)return;pad.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(!finished()){const L=letters();
  if(s===0||s===4){if(G.lit<L.length)add('Say the next sound',()=>sound(G.lit))}
  if(s===0){add('Real word',()=>bin('real'));add('Alien word',()=>bin('alien'))}
  if(s===1)L.forEach((ch,j)=>add(`Letter ${j+1}: ${ch}`,()=>blame(j)));
  if(s===2)for(let j=0;j<L.length-1;j++)if(!G.joined.includes(j))add(`Join ${L[j]} and ${L[j+1]}`,()=>joinGap(j));
  if(s===4&&LONG[G.i])LONG[G.i][2].forEach(t=>add(`Read: ${t}`,()=>pick(t)))}
 if(s===3)[START,MID,END].forEach((row,ri)=>row.forEach(v=>add(`${['Start','Middle','End'][ri]}: ${v}`,()=>place(ri,v))));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Say every sound, left to right, and do not change the word.';
 if(tag==='realone')m='That word means something, so it is a real word. An alien word means nothing.';
 if(tag==='cannot')m='You can! Say each sound and blend: v-o-p, vop.';
 if(tag==='guess')m='Do not guess a real word. Read the letters that are there: v-o-p.';
 if(tag==='lexical')m='That changes it into a real word. Every letter counts: read the letters that are there.';
 if(tag==='slow')m='Slow is fine. The slip was changing a letter to make a real word.';
 if(tag==='split')m='Two letters can make one sound: sh, ch and ee are one sound each.';
 if(tag==='lump')m='u and m are two sounds. Only letter pairs like sh join up.';
 if(tag==='skip')m='That skips a sound. Say every one: b-l-i-m.';
 if(tag==='looks')m='You cannot tell by looks. Ask: does it mean something?';
 if(tag==='order')m='Always read the sounds from left to right.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q+' The word on the tiles is '+Q.w+'.');A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in G)delete G[k];Object.assign(G,{i:0,lit:0,joined:[],slots:[null,null,null],names:[],msg:null,bad:false,check:()=>{}})}
function open(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 G.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillPad();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const g=gen,q=[];
 if(i===0)SORT.forEach(W=>{q.push(soundAll,()=>bin(W[1]?'real':'alien'))});
 if(i===1)ROBOT.forEach(R=>q.push(()=>blame(R[2])));
 if(i===2)JOIN.forEach((g2,k)=>{let at=0;g2[1].forEach(s=>{const j=at;if(s.length===2)q.push(()=>joinGap(j));at+=s.length})});
 if(i===3)[[0,'m'],[1,'o'],[2,'p'],[0,'z'],[1,'u'],[2,'sh']].forEach(([s,v])=>q.push(()=>place(s,v)));
 if(i===4)LONG.forEach(W=>q.push(soundAll,()=>pick(W[0])));
 q.forEach((f,k)=>setTimeout(()=>{if(g===gen)f()},(k+1)*330))}
const STEPS=[
{h:'Real or alien?',p:'Some words are real: they mean something. Alien words are made up. You read both the same way.',
 predict:{q:'vop is not a real word. Can you still read it?',opts:['No, not if it is not real','Yes: v-o-p, vop'],ans:1},
 task:'Sound out and sort all 6 words',show:()=>demo(0),go:()=>open(0)},
{h:'Every letter counts',p:'The robot reads alien words, but it keeps changing them into real words.',
 predict:{q:'The robot reads frop as frog. Is that OK?',opts:['Yes, frog is close enough','No: every letter counts, it is frop'],ans:1},
 task:'Catch the robot 4 times',show:()=>demo(1),go:()=>open(1)},
{h:'Two letters, one sound',p:'sh, ch, th, ck and ee are two letters that make one sound, in alien words too.',
 predict:{q:'How many sounds are in shum?',opts:['4: s, h, u, m','3: sh, u, m'],ans:1},
 task:'Join the sounds in all 3 words',show:()=>demo(2),go:()=>open(2)},
{h:'Make an alien name',p:'Pick a start, a middle and an end. If you make a real word, the alien needs a new one.',
 task:'Make 3 alien names',show:()=>demo(3),go:()=>open(3)},
{h:'Longer alien words',p:'Some words have two letters side by side that each say a sound, like b and l in blim.',
 predict:{q:'In blim, do you say the b and the l?',opts:['Just the b: bim','Both: b-l-i-m, blim'],ans:1},
 task:'Read all 3 long words',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>G.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.35,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;fillPad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Alien word buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});fillPad()}}).start()})})();
