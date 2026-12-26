/* Flagship – Limericks: five lines, AABBA and a bouncy beat (English, ages 8-10). Scenes: label the rhyme of each
   line of Lear's "Old Man with a beard"; tap the strong beats in a long and a short line; sort words by end sound,
   not spelling; choose the best last line for two new limericks; build a limerick from line cards in AABBA order.
   Every canvas action has a button twin and is read out. Data and sources: limerick_art.js. */
(()=>{const {TONE,FONT,LEAR,BEATS,SOUND,FINISH,NEED,BUILD,SHOW,HEAD,DONE,SAY,QS}=LIMKIT;
VIS.reg('flaglimerick',c=>{
let A,keys,chal,qi=-1,run=0,drag=null,areas=[];const st={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function note(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);keys&&pad();A.redraw();st.check()}
/* scene 0: label each line A (sounds like beard) or B (a different sound) */
function label(g){if(A.step!==0||st.i>=LEAR.length)return;const L=LEAR[st.i];
 if(g!==L.g)return note(L.g==='A'?`Say "${L.end}" then "beard". Same end sound, so line ${st.i+1} is A.`:`"${L.end}" does not sound like "beard", so line ${st.i+1} is B.`,true);
 st.lab[st.i]=g;st.i++;note(st.i<LEAR.length?`Line ${st.i}: ${g}. ${L.why}`:`${L.why} The pattern is A A B B A.`)}
/* scene 1: tap the strong beats */
function tapSyl(j){if(A.step!==1||st.i>=BEATS.length)return;const B=BEATS[st.i];if(st.on.has(j))return note('That beat is marked already.');
 if(!B.hit.includes(j))return note(`Clap it: ${B.say}. "${B.syl[j]}" is quick and soft, not a strong beat.`,true);
 st.on.add(j);const left=B.hit.length-st.on.size;if(left)return note(`Yes, "${B.syl[j]}" is strong. ${left} more in this line.`);
 st.i++;st.on=new Set();note(st.i<BEATS.length?`3 strong beats in a long line: ${B.say}. Now a short line.`:`2 strong beats in a short line: ${B.say}.`)}
/* scene 2: sort by sound */
function sortTo(v){const w=SOUND[st.i];if(A.step!==2||!w)return;if(v!==w[1])return note(`Not quite. ${w[2]} Say both words out loud.`,true);
 st.i++;note(`${w[1]?'Rhymes':'Does not rhyme'}. ${w[2]}`)}
/* scene 3: pick line 5 */
function pick(j){const F=FINISH[st.i];if(A.step!==3||!F)return;const [t,tag]=F.opts[j],end=t.replace(/[.!?]$/,'').split(' ').pop();
 if(tag==='new')return note(`"${end}" does not rhyme with "${F.a}". Line 5 must rhyme with lines 1 and 2.`,true);
 if(tag==='long')return note('It rhymes, but it is far too long. Clap it: way more than 3 beats, so the bounce breaks.',true);
 st.i++;note(`Yes! "${end}" rhymes with "${F.a}", and it has 3 beats.${st.i<FINISH.length?' Next limerick.':''}`)}
/* scene 4: build AABBA */
function place(j){if(A.step!==4||st.put.length>=NEED.length)return;if(st.put.includes(j))return note('That line is used already.');const L=BUILD[j],n=st.put.length,need=NEED[n];
 if(L.g==='X')return note(`"${L.end}" does not rhyme with "sing" or with "away". It does not fit this limerick.`,true);
 if(L.g!==need)return note(`Line ${n+1} is ${need==='A'?'an A line: it must rhyme with "sing"':'a short B line: it must rhyme with "away"'}.`,true);
 st.put.push(j);const left=NEED.length-st.put.length;note(left?`Line ${n+1}: "${L.end}" (${need}). Now line ${n+2}, a${NEED[n+1]==='A'?'n A':' B'} line.`:'Read it aloud: A A B B A, with a bounce!')}
/* ---------- drawing ---------- */
function box(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||10);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function text(t,x,y,px,cl,al,wt){K().font=`${wt||800} ${px}${FONT}`;K().fillStyle=cl||col('ink');K().textAlign=al||'left';K().textBaseline='middle';K().fillText(t,x,y)}
function fold(t,w,px,wt){const k=K(),rows=[];k.font=`${wt||800} ${px}${FONT}`;t.split(' ').forEach(s=>{const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)});return rows}
function para(t,x,y,w,px,cl,wt){fold(t,w,px,wt).forEach(r=>{text(r,x,y+px/2+2,px,cl,'left',wt);y+=px+5});return y}
function complete(){const s=A.step;if(s===0)return st.i>=LEAR.length;if(s===1)return st.i>=BEATS.length;if(s===2)return st.i>=SOUND.length;if(s===3)return st.i>=FINISH.length;if(s===4)return st.put.length>=NEED.length;return false}
function banner(){const px=A.narrow?16:19,s=A.step,ok=s<5&&complete(),t=s===5?'Challenge: limericks':ok?DONE[s]:HEAD[s],L=fold(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},ok?col('goodbg'):col('card'),ok?col('good'):col('rim'),ok?3:1.5);L.forEach((r,j)=>text(r,18,12+j*(px+6)+px/2,px));let y=h+10;
 if(st.msg&&!ok&&s<5){fold(st.msg,A.W-24,px-2,700).slice(0,3).forEach(r=>{text(r,12,y+px/2,px-2,st.oops?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
function chip(g,x,y){const r={x,y,w:28,h:24};if(!g){box(r,col('card'),col('rim'),1.5,7);text('?',x+14,y+12,15,col('soft'),'center');return}
 box(r,g==='A'?col('a'):col('b'),null,0,7);text(g,x+14,y+12,15,col('chip'),'center')}
function wide(y,list,h){const g=10,w=(A.W-24-g*(list.length-1))/list.length;list.forEach(([t,k,v],j)=>{const r={x:12+j*(w+g),y,w,h};box(r,col('card'),col('rim'),2,12);
 fold(t,w-16,A.narrow?15:17).forEach((s,n,a)=>text(s,r.x+w/2,y+h/2+(n-(a.length-1)/2)*20,A.narrow?15:17,col('ink'),'center'));areas.push({k,v,...r})})}
function lear(y){const px=A.narrow?15:18,lh=A.narrow?34:40;LEAR.forEach((L,j)=>{const yy=y+j*lh,cur=j===st.i&&!complete();if(cur)box({x:8,y:yy-3,w:A.W-16,h:lh-4},col('abg'),col('a'),2,8);
 chip(st.lab[j],14,yy+(lh-30)/2);const t=(j%5===2||j%5===3?'      ':'')+L.t;text(t,52,yy+lh/2-2,px,col('ink'),'left',j===st.i?800:600)});
 if(A.step===0&&!complete())wide(A.H-78,[['A: like "beard"','lab','A'],['B: a new sound','lab','B']],64)}
function beats(y){const px=A.narrow?16:19;BEATS.forEach((B,i)=>{text(i?'Short line':'Long line',12,y+10,14,col('soft'),'left',700);y+=22;let x=12;
 B.syl.forEach((s,j)=>{K().font=`800 ${px}${FONT}`;const w=K().measureText(s).width+18;if(x+w>A.W-12){x=12;y+=50}
  const on=(i<st.i&&B.hit.includes(j))||(i===st.i&&st.on.has(j)),r={x,y,w,h:42};box(r,on?col('beatbg'):col('card'),on?col('beat'):col('rim'),on?3:1.5,10);
  text(on?s.toUpperCase():s,x+w/2,y+21,px,on?col('beat'):col('ink'),'center',on?900:600);if(i===st.i)areas.push({k:'syl',v:j,...r});x+=w+8});y+=62})}
function sound(y){const w=SOUND[st.i],H=A.H;text(`${Math.min(st.i+1,SOUND.length)} of ${SOUND.length}`,A.W-14,y+10,14,col('soft'),'right',700);
 if(w){const cw=Math.min(220,A.W*.6),r={x:(A.W-cw)/2,y:y+22,w:cw,h:70},dx=drag&&drag.x!=null?drag.x-drag.x0:0,dy=drag&&drag.x!=null?drag.y-drag.y0:0;
  areas.push({k:'card',...r});box({...r,x:r.x+dx,y:r.y+dy},col('card'),col('a'),3,14);text(w[0],r.x+dx+cw/2,r.y+dy+35,A.narrow?26:30,col('ink'),'center',900)}
 const bh=Math.max(70,H-y-140),g=10,bw=(A.W-24-g)/2;[['Rhymes with "beard"',1],['Does not rhyme',0]].forEach(([t,v],j)=>{const r={x:12+j*(bw+g),y:H-bh-10,w:bw,h:bh};
  box(r,j?col('bbg'):col('abg'),j?col('b'):col('a'),2,14);fold(t,bw-16,A.narrow?15:17).forEach((s,n)=>text(s,r.x+bw/2,r.y+22+n*20,A.narrow?15:17,col('ink'),'center'));
  const done=SOUND.slice(0,st.i).filter(x=>x[1]===v).map(x=>x[0]).join(', ');if(done)para(done,r.x+10,r.y+bh-46,bw-20,14,col('soft'),700);areas.push({k:'bin',v,...r})})}
function finish(y){const F=FINISH[Math.min(st.i,FINISH.length-1)],px=A.narrow?15:17;F.lines.forEach((l,j)=>{text((j>1?'      ':'')+l,14,y+px/2+2,px,col('ink'),'left',600);y+=px+8});
 const end=complete();text(end?F.opts.find(o=>o[1]==='ok')[0]:'Line 5: ?',14,y+px/2+2,px,col('a'),'left',800);y+=px+14;if(end)return void text('Both limericks finished: A A B B A.',14,y+px/2,px,col('good'),'left',800);
 F.opts.forEach(([t],j)=>{const L=fold(t,A.W-48,px-1,700),h=L.length*(px+4)+16,r={x:12,y,w:A.W-24,h};box(r,col('card'),col('rim'),2,10);
  L.forEach((s,n)=>text(s,24,y+10+n*(px+4)+px/2,px-1,col('ink'),'left',700));areas.push({k:'opt',v:j,...r});y+=h+8})}
function build(y){const px=A.narrow?13:16,lh=A.narrow?30:36;NEED.forEach((g,n)=>{const j=st.put[n],r={x:12,y:y+n*lh,w:A.W-24,h:lh-5};box(r,j!=null?(g==='A'?col('abg'):col('bbg')):col('card'),col('rim'),1.5,8);
  chip(g,r.x+4,r.y+(lh-29)/2);if(j!=null)text((g==='B'?'   ':'')+BUILD[j].t,r.x+40,r.y+r.h/2,px,col('ink'),'left',700);else if(n===st.put.length)text('← next line goes here',r.x+40,r.y+r.h/2,px,col('soft'),'left',600);areas.push({k:'slot',...r})});
 y+=NEED.length*lh+8;const g=8,w=(A.W-24-g)/2,left=SHOW.filter(j=>!st.put.includes(j)),hh=Math.min(70,(A.H-y-8)/3-g);
 left.forEach((j,n)=>{const r={x:12+(n%2)*(w+g),y:y+Math.floor(n/2)*(hh+g),w,h:hh},d=drag&&drag.z.v===j&&drag.x!=null;const q=d?{...r,x:r.x+drag.x-drag.x0,y:r.y+drag.y-drag.y0}:r;
  box(q,col('card'),col('a'),2,10);fold(BUILD[j].t,w-14,px+1,700).slice(0,3).forEach((s,m,a)=>text(s,q.x+7,q.y+hh/2+(m-(a.length-1)/2)*(px+4),px+1,col('ink'),'left',700));areas.push({k:'line',v:j,...r})})}
function draw(){areas=[];K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=banner(),s=A.step;if(s===0||s===5)lear(y);else if(s===1)beats(y);else if(s===2)sound(y);else if(s===3)finish(y);else build(y);A.fx.draw(K())}
/* ---------- pointer: drag a card to a box or into the poem; tap anything ---------- */
function down(p){if(A.step>4)return false;const z=areas.slice().reverse().find(r=>inside(p,r));if(!z)return false;drag={z,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!drag||(drag.z.k!=='card'&&drag.z.k!=='line'))return;if(drag.x==null&&Math.hypot(p.x-drag.x0,p.y-drag.y0)<10)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){const d=drag;drag=null;if(!d)return;const z=d.z;
 if(d.x!=null&&z.k==='card'){const bin=areas.find(r=>r.k==='bin'&&inside(p,r));A.redraw();return bin?sortTo(bin.v):note('Drop the word on a box, or tap a box.',true)}
 if(d.x!=null&&z.k==='line'){const slot=areas.find(r=>r.k==='slot'&&inside(p,r));A.redraw();return slot?place(z.v):note('Drop the line into the poem at the top.',true)}
 if(z.k==='lab')return label(z.v);if(z.k==='syl')return tapSyl(z.v);if(z.k==='bin')return sortTo(z.v);if(z.k==='card')return note('Drag the word to a box, or tap a box.');
 if(z.k==='opt')return pick(z.v);if(z.k==='line')return place(z.v)}
/* ---------- buttons for everything the canvas does ---------- */
function pad(){keys.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s===0&&st.i<LEAR.length){add(`Line ${st.i+1} is A`,()=>label('A'));add(`Line ${st.i+1} is B`,()=>label('B'))}
 if(s===1&&st.i<BEATS.length)BEATS[st.i].syl.forEach((x,j)=>add(`Beat: ${x}`,()=>tapSyl(j)));
 if(s===2&&st.i<SOUND.length){add(`"${SOUND[st.i][0]}" rhymes`,()=>sortTo(1));add(`"${SOUND[st.i][0]}" does not rhyme`,()=>sortTo(0))}
 if(s===3&&st.i<FINISH.length)FINISH[st.i].opts.forEach(([t],j)=>add(`Last line ${'ABC'[j]}: ${t}`,()=>pick(j)));
 if(s===4)SHOW.filter(j=>!st.put.includes(j)).forEach(j=>add(BUILD[j].t,()=>place(j)));add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='A limerick has five lines, rhymes A A B B A and bounces with 3 beats, 3 beats, 2, 2, 3.';
 if(tag==='abab')m='That swaps the rhymes back and forth. In a limerick lines 1 and 2 rhyme first, then 3 and 4, then 5 goes back to the first sound.';
 if(tag==='newend')m='Line 5 does not bring a new sound. It goes back to the rhyme of lines 1 and 2.';
 if(tag==='spell')m='Rhyme is about sound, not spelling. Say it: "beard" ends "eerd", and so does "weird".';
 if(tag==='syll')m='Count the strong beats you clap, not every part of every word: there WAS an old MAN with a BEARD.';
 if(tag==='lines')m='Beats are inside one line. A long line has 3 strong beats.';
 if(tag==='short')m='Lines 1, 2 and 5 are the long A lines. Lines 3 and 4 are the short B lines.';
 if(tag==='b5')m='Lines 3 and 4 have their own rhyme, B. Line 5 rhymes with lines 1 and 2.';
 if(tag==='mood'||tag==='list')m='A limerick is a short, funny poem with five lines, a strong beat and the AABBA rhyme.';return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){run++;drag=null;for(const k in st)delete st[k];Object.assign(st,{i:0,msg:null,oops:false,lab:[],on:new Set(),put:[],check:()=>{}})}
function open(i){wipe();if(i===0){st.lab=['A'];st.i=1}c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};pad();A.redraw()}
function demo(i){STEPS[i].go();const tk=run,plan=[];let k=0;
 if(i===0)LEAR.slice(1).forEach(L=>plan.push(()=>label(L.g)));
 if(i===1)BEATS.forEach(B=>B.hit.forEach(j=>plan.push(()=>tapSyl(j))));
 if(i===2)SOUND.forEach(w=>plan.push(()=>sortTo(w[1])));
 if(i===3)FINISH.forEach(F=>plan.push(()=>pick(F.opts.findIndex(o=>o[1]==='ok'))));
 if(i===4)[0,1,2,3,4].forEach(j=>plan.push(()=>place(j)));
 const next=()=>{if(tk!==run||k>=plan.length)return;plan[k++]();setTimeout(next,240)};setTimeout(next,200)}
const STEPS=[
{h:'Five lines, two rhymes',p:'Edward Lear wrote this limerick in 1846. Read it aloud. Which end sounds match?',
 predict:{q:'Line 5 ends a limerick. Which lines does it rhyme with?',opts:['None: the last line has a new rhyme','Lines 1 and 2'],ans:1},
 task:'Label lines 2 to 5 as A or B',show:()=>demo(0),go:()=>open(0)},
{h:'Feel the beat',p:'Clap as you say each line. The strong beats are where your clap lands.',
 predict:{q:'How many strong beats are in "There was an Old Man with a beard"?',opts:['8, one for each syllable','3 strong beats'],ans:1},
 task:'Tap every strong beat in both lines',show:()=>demo(1),go:()=>open(1)},
{h:'Rhyme by sound',p:'Words rhyme when their end sounds match. Say each word out loud.',
 predict:{q:'Do "beard" and "heard" rhyme?',opts:['Yes: they end in the same letters','No: they sound different'],ans:1},
 task:'Sort all 6 words',show:()=>demo(2),go:()=>open(2)},
{h:'Finish it',p:'Line 5 must rhyme with lines 1 and 2 and keep the bouncy 3-beat rhythm.',task:'Finish both limericks',show:()=>demo(3),go:()=>open(3)},
{h:'Build your own',p:'Tap or drag lines into the poem. One line does not fit at all.',task:'Build the limerick in AABBA order',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();st.lab=LEAR.map(L=>L.g);st.i=LEAR.length;ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.6,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;keys.hidden=Z.step===5;pad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});pad()}}).start()})})();
