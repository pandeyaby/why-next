/* Flagship – He, she and they: talking about other people (English, ages 3-4).
   Pictures of Sam, Mia, Zak, Nana, Grandad, a dog and things, with a sentence that has a gap. Five scenes: drag he or
   she into the gap for one person; choose he, she, they or it for one person, two people, an animal or a thing; choose
   he or him (she or her, they or them) by where the gap sits next to the underlined doing word; tap the word a parrot
   got wrong ("Him is my friend") to fix it; and drag his, her or their to say whose a thing is. Word tiles can be
   dragged or tapped, every action has a button twin, and every result is read out. Data and sources: heshe_art.js. */
(()=>{const {TONE,FONT,WHO,NAME,HE,MANY,CASE,PARROT,MINE,HEAD,SAY,DONE,QS}=HSKIT;
VIS.reg('flagheshe',c=>{c.fig.classList.add('young');
let A,pad,chal,qi=-1,gen=0,grab=null,spots=[];const G={};
const col=k=>TONE[k][A.col.dark?1:0],K=()=>A.ctx,hit=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const SETS=[HE,MANY,CASE,PARROT,MINE],item=()=>{const L=SETS[A.step];return L&&L[G.i]};
const SEX={boy:'a boy',curly:'a boy',girl:'a girl',nana:'a woman',grandad:'a man'},PEOPLE=k=>!!SEX[WHO[k][0]];
const SUBJ=['he','she','they'],OBJ=['him','her','them'],low=w=>w.toLowerCase().replace(/[^a-z]/g,''),cap=t=>t[0].toUpperCase()+t.slice(1);
/* who the gap means: the people in the picture (scene 4 drops the thing they own) */
function meant(it){const w=it[0].filter(k=>A.step!==4||PEOPLE(k));return w}
/* is the scene finished? */
function finished(){return A.step<5&&G.i>=SETS[A.step].length}
/* report: note on the canvas, live region, canvas label, fresh buttons, then test the task */
function report(t,bad){G.msg=t;G.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);fillPad();A.redraw();G.check()}
/* ---------- scenes 0, 1, 2 and 4: put a word in the gap ---------- */
function put(w){const it=item();if(!it)return;if(w===it[2]){G.i++;return report(`${it[1].replace('_',w)} ${praise(it,w)}`)}report(slip(it,w),true)}
/* why the right word is right */
function praise(it,w){const who=meant(it),one=who[0],s=A.step,v=low(w);
 if(s===2)return SUBJ.includes(v)?`${w} comes before the doing word, ${it[4]}.`:`${w} comes after ${it[1].split(' ').slice(-2)[0]}.`;
 if(s===4)return who.length>1?`It belongs to ${who.map(k=>NAME[k]).join(' and ')}: two people, so their.`:`It is ${NAME[one]}'s, so ${w}.`;
 if(!PEOPLE(one))return `${cap(NAME[one])} is not a person, so it.`;
 return who.length>1?'Two people, so they.':`${NAME[one]} is ${SEX[WHO[one][0]]}, so ${v}.`}
/* the slip a wrong word shows */
function slip(it,w){const who=meant(it),one=who[0],v=low(w),s=A.step,boy=PEOPLE(one)&&/boy|curly|grandad/.test(WHO[one][0]);
 if(s===2)return SUBJ.includes(v)?`${w} goes before a doing word. After ${it[1].split(' ').slice(-2)[0]}, say ${it[2]}.`:`${w} goes after a doing word. Before ${it[4]}, say ${it[2]}.`;
 if(s===4){if(who.length>1)return `Two people own it, ${who.map(k=>NAME[k]).join(' and ')}. Say their.`;if(v==='their')return `Only ${NAME[one]} owns it. Their is for two or more.`;return `${NAME[one]} is ${SEX[WHO[one][0]]}: ${boy?'his':'her'} ${NAME[it[0][it[0].length-1]]}.`}
 if(!PEOPLE(one))return `${cap(NAME[one])} is not a person. Say it for a thing or an animal.`;
 if(v==='it')return `It is for a thing or an animal. ${who.map(k=>NAME[k]).join(' and ')} ${who.length>1?'are people':'is a person'}.`;
 if(who.length>1)return `${who.map(k=>NAME[k]).join(' and ')} are two people. For two or more, say they.`;
 if(v==='they')return `${NAME[one]} is one person. They is for two or more.`;
 return `${NAME[one]} is ${SEX[WHO[one][0]]}. Say ${boy?'he for a boy or a man':'she for a girl or a woman'}.`}
/* ---------- scene 3: catch the parrot's slip ---------- */
function tapWord(j){const P=PARROT[G.i];if(!P)return;const w=P[1][j];
 if(j!==P[2])return report(`${w} is right. Find the word the parrot got wrong.`,true);
 const fixed=P[1].map((x,k)=>k===j?P[3]:x).join(' '),bad=low(w);G.i++;
 report(`Yes! ${fixed} ${OBJ.includes(bad)&&j===0?`${w} goes after a doing word, not before it.`:`After to, say ${low(P[3])}, not ${bad}.`}`)}
/* ---------- drawing ---------- */
function panel(r,fill,edge,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||14);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||2;K().stroke()}}
function write(t,x,y,px,c2,al,wt){const k=K();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=K(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function top(){const px=A.narrow?16:18,s=Math.min(A.step,4),won=A.step<5&&finished(),t=A.step===5?'Challenge: he, she, they, him, her, them, his, their.':won?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+6)+12;
 panel({x:8,y:6,w:A.W-16,h},won?col('goodbg'):col('card'),won?col('good'):col('rim'),won?3:1.5,12);L.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,px,null,'left'));let y=h+10;
 if(G.msg&&!won&&A.step<5){wrap(G.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,px-2,G.bad?col('warn'):col('good'),'left',700);y+=px+3});y+=2}return y}
/* one person or thing, h tall, standing in a box whose top is y */
function figure(key,x,y,h){const k=K(),[kind,skin,hair,shirt]=WHO[key],r=h*.15,hy=y+r+4;
 if(SEX[kind]){k.fillStyle=col('soft');k.fillRect(x-h*.12,y+h*.7,h*.09,h*.26);k.fillRect(x+h*.03,y+h*.7,h*.09,h*.26);
  k.fillStyle=shirt;A.paint.rrect(x-h*.2,hy+r*.9,h*.4,h*.42,h*.08);k.fill();
  if(kind==='girl'){k.fillStyle=hair;[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*1.15,hy+r*.1,r*.45,0,7);k.fill()})}
  if(kind==='nana'){k.fillStyle=hair;k.beginPath();k.arc(x,hy-r*1.05,r*.45,0,7);k.fill()}
  k.fillStyle=skin;k.beginPath();k.arc(x,hy,r,0,7);k.fill();k.fillStyle=hair;
  if(kind==='curly')for(let a=-2.6;a<=-.5;a+=.42){k.beginPath();k.arc(x+Math.cos(a)*r*.9,hy+Math.sin(a)*r*.9,r*.32,0,7);k.fill()}
  else if(kind==='grandad'){[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*.85,hy-r*.25,r*.32,0,7);k.fill()});k.fillRect(x-r*.45,hy+r*.38,r*.9,r*.18)}
  else{k.beginPath();k.arc(x,hy,r*1.02,Math.PI*1.05,Math.PI*1.95);k.fill()}
  k.fillStyle='#111827';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*.38,hy-r*.05,r*.12,0,7);k.fill()});
  k.strokeStyle='#111827';k.lineWidth=2;k.beginPath();k.arc(x,hy+r*.2,r*.38,.3,Math.PI-.3);k.stroke();
  if(kind==='nana'){k.strokeStyle='#374151';[-1,1].forEach(d=>{k.beginPath();k.arc(x+d*r*.38,hy-r*.05,r*.27,0,7);k.stroke()})}}
 else thing(kind,x,y+h*.55,h*.5);
 write(cap(NAME[key]),x,y+h+12,A.narrow?15:16,col('soft'),'center',700)}
function thing(kind,x,y,s){const k=K();k.lineWidth=3;k.strokeStyle=col('ink');
 if(kind==='dog'){k.fillStyle='#a16207';k.beginPath();k.ellipse(x,y,s*.55,s*.3,0,0,7);k.fill();k.beginPath();k.arc(x+s*.55,y-s*.28,s*.24,0,7);k.fill();
  k.fillRect(x-s*.45,y+s*.15,s*.12,s*.35);k.fillRect(x+s*.3,y+s*.15,s*.12,s*.35);k.beginPath();k.moveTo(x-s*.55,y-s*.05);k.lineTo(x-s*.8,y-s*.35);k.stroke();
  k.fillStyle='#111827';k.beginPath();k.arc(x+s*.62,y-s*.32,s*.05,0,7);k.fill();k.fillStyle='#ffffff';k.fillRect(x-s*.62,y-s*.05,s*.2,s*.06)}
 if(kind==='ball'){A.paint.ball(x,y,s*.38,'#dc2626')}
 if(kind==='kite'){k.fillStyle='#f59e0b';k.beginPath();k.moveTo(x,y-s*.6);k.lineTo(x+s*.38,y);k.lineTo(x,y+s*.6);k.lineTo(x-s*.38,y);k.closePath();k.fill();k.stroke();k.beginPath();k.moveTo(x,y+s*.6);k.quadraticCurveTo(x+s*.4,y+s*.8,x,y+s*1);k.stroke()}
 if(kind==='hat'){k.fillStyle='#2563eb';k.fillRect(x-s*.5,y+s*.12,s,s*.12);k.beginPath();k.arc(x,y+s*.12,s*.32,Math.PI,0);k.fill()}
 if(kind==='bag'){k.fillStyle='#7c3aed';A.paint.rrect(x-s*.38,y-s*.15,s*.76,s*.55,s*.08);k.fill();k.beginPath();k.arc(x,y-s*.15,s*.2,Math.PI,0);k.stroke()}
 if(kind==='cup'){k.fillStyle='#db2777';k.fillRect(x-s*.25,y-s*.3,s*.5,s*.6);k.beginPath();k.arc(x+s*.3,y,s*.15,-1.4,1.4);k.stroke()}
 if(kind==='coat'){k.fillStyle='#0f766e';k.beginPath();k.moveTo(x-s*.25,y-s*.45);k.lineTo(x+s*.25,y-s*.45);k.lineTo(x+s*.45,y+s*.5);k.lineTo(x-s*.45,y+s*.5);k.closePath();k.fill();k.stroke()}}
/* a row of pictures between y and y2 */
function cast(keys,y,y2,xa,xb){xa=xa||0;xb=xb||A.W;const n=keys.length,sw=Math.min(150,(xb-xa-20)/n),h=Math.max(60,Math.min(y2-y-26,sw*1.25,150)),x0=xa+(xb-xa-n*sw)/2;keys.forEach((k,j)=>figure(k,x0+sw*(j+.5),y,h));return y+h+26}
/* how tall a sentence will be */
function sentH(text,o){o=o||{};const px=A.narrow?21:24,k=K();k.font=`800 ${px}${FONT}`;const sp=k.measureText(' ').width,gw=A.narrow?88:100;let x=12,n=1;
 text.split(' ').forEach((t,j)=>{const w=t==='_'?gw:k.measureText(t).width;if(x+w>A.W-12&&j){n++;x=12}x+=w+sp+(o.chips?14:0)});return n*(px+30)}
/* the sentence as word chips; the gap is a box. Returns the bottom edge. */
function sentence(text,y,o){o=o||{};const px=A.narrow?21:24,k=K();k.font=`800 ${px}${FONT}`;const sp=k.measureText(' ').width,gw=A.narrow?88:100,lh=px+30;
 const T=text.split(' ').map(t=>({t,w:t==='_'?gw:k.measureText(t).width}));let x=12,line=0;const rows=[[]];
 T.forEach(z=>{if(x+z.w>A.W-12&&rows[line].length){rows.push([]);line++;x=12}z.x=x;rows[line].push(z);x+=z.w+sp+(o.chips?14:0)});
 rows.forEach((row,ri)=>{const last=row[row.length-1],shift=(A.W-(last.x+last.w)-12)/2,yy=y+ri*lh+lh/2;row.forEach((z,j)=>{const zx=z.x+shift;
  if(z.t==='_'){const r={x:zx,y:yy-px*.85,w:gw,h:px*1.7};panel(r,col('gapbg'),col('gap'),3,10);write(o.fill||'?',zx+gw/2,yy,px,col('gap'));spots.push({kind:'gap',...r});G.gapR=r}
  else if(o.chips){const r={x:zx-7,y:yy-px*.85,w:z.w+14,h:px*1.7};panel(r,o.mark===j?col('lit'):col('card'),o.mark===j?col('warn'):col('rim'),o.mark===j?3:2,10);write(z.t,zx+z.w/2,yy,px);spots.push({kind:'word',j,...r})}
  else{write(z.t,zx+z.w/2,yy,px);if(o.verb&&low(z.t)===o.verb){k.strokeStyle=col('verb');k.lineWidth=4;k.beginPath();k.moveTo(zx,yy+px*.62);k.lineTo(zx+z.w,yy+px*.62);k.stroke();write('doing word',zx+z.w/2,yy+px*.62+11,12,col('verb'),'center',700)}}})});
 return y+rows.length*lh}
/* word tiles along the bottom */
function tiles(opts,y){const gap=10,n=opts.length,w=Math.min(120,(A.W-20-gap*(n-1))/n),h=A.narrow?56:60,x0=(A.W-(n*w+(n-1)*gap))/2;
 opts.forEach((t,j)=>{const held=grab&&grab.t===t&&grab.x!=null,r={x:held?grab.x-w/2:x0+j*(w+gap),y:held?grab.y-h/2:y,w,h};panel(r,col('card'),held?col('gap'):col('rim'),held?3.5:2.5,12);write(t,r.x+w/2,r.y+h/2,A.narrow?22:24);spots.push({kind:'tile',t,...r})})}
function allDone(y,lines){const px=A.narrow?15:17;write('All done ✓',A.W/2,y+18,19,col('good'));lines.flatMap(t=>wrap(t,A.W-28,px)).forEach((t,j)=>write(t,A.W/2,y+52+j*(px+10),px))}
const lastBit=t=>{const S=t.split(/(?<=[.!]) /);return S[S.length-1]};
function gapScene(y){const L=SETS[A.step];if(G.i>=L.length)return allDone(y,L.map(it=>lastBit(it[1].replace('_',it[2]))));const it=L[G.i],th=A.narrow?56:60,ty=A.H-th-12;
 const sy=ty-22-sentH(it[1]);cast(it[0],y+4,sy);sentence(it[1],sy,{verb:it[4]});write(`${G.i+1} of ${L.length}`,A.W-12,y+8,14,col('soft'),'right',700);tiles(it[3].filter(t=>!(grab&&grab.x!=null&&grab.t===t)),ty);if(grab&&grab.x!=null)tiles([grab.t],ty)}
function parrot(x,y,s){const k=K();k.fillStyle='#16a34a';k.beginPath();k.ellipse(x,y+s*.2,s*.32,s*.45,0,0,7);k.fill();k.beginPath();k.arc(x,y-s*.3,s*.26,0,7);k.fill();
 k.fillStyle='#f59e0b';k.beginPath();k.moveTo(x+s*.2,y-s*.34);k.lineTo(x+s*.42,y-s*.22);k.lineTo(x+s*.2,y-s*.16);k.fill();k.fillStyle='#dc2626';k.beginPath();k.ellipse(x-s*.1,y+s*.3,s*.14,s*.3,.3,0,7);k.fill();
 k.fillStyle='#ffffff';k.beginPath();k.arc(x+s*.08,y-s*.36,s*.08,0,7);k.fill();k.fillStyle='#111827';k.beginPath();k.arc(x+s*.1,y-s*.36,s*.04,0,7);k.fill()}
function parrotScene(y){if(G.i>=PARROT.length)return allDone(y,PARROT.map(P=>P[1].map((x,k)=>k===P[2]?P[3]:x).join(' ')));const P=PARROT[G.i],s=A.narrow?70:84;
 const t=P[1].join(' '),sh=sentH(t,{chips:1});parrot(s*.7,y+s*.62,s);write('Parrot says:',s*.7,y+s*1.5,14,col('soft'),'center',700);
 const cb=cast(P[0],y+4,Math.min(A.H-30-sh-8,y+210),s*1.4,A.W);sentence(t,Math.max(cb,y+s*1.75),{chips:1});write(`${G.i+1} of ${PARROT.length}`,A.W-14,A.H-18,14,col('soft'),'right',700)}
function chalScene(y){const Q=QS[qi%QS.length]||QS[0],has=Q.q.includes('_'),sy=A.H-14-(has?sentH(Q.q):0);cast(Q.w,y+4,sy);if(has)sentence(Q.q,sy,{})}
function draw(){spots=[];G.gapR=null;K().fillStyle=col('bg');K().fillRect(0,0,A.W,A.H);const y=top();A.step===5?chalScene(y):A.step===3?parrotScene(y):gapScene(y);A.fx.draw(K())}
/* ---------- pointer: drag a word tile into the gap, or tap it; tap a word the parrot said ---------- */
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(q=>(q.kind==='tile'||q.kind==='word')&&hit(p,q));if(!z)return false;grab={z,t:z.t,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!grab||grab.z.kind!=='tile')return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<10)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){const g=grab;grab=null;if(!g)return;if(g.z.kind==='word')return tapWord(g.z.j);if(g.x==null)return put(g.t);
 if(G.gapR&&hit(p,{x:G.gapR.x-20,y:G.gapR.y-20,w:G.gapR.w+40,h:G.gapR.h+40}))return put(g.t);A.redraw();report('Drop the word in the gap.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function fillPad(){if(!pad)return;pad.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};const it=item();
 if(it&&s===3)it[1].forEach((w,j)=>add(`Word ${j+1}: ${w}`,()=>tapWord(j)));else if(it)it[3].forEach(w=>add(`Put ${w} in the gap`,()=>put(w)));
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function why(tag){let m='Look at who it is, and where the gap sits next to the doing word.';
 if(tag==='oneperson')m='That word is for one person. For two or more people, say they, them or their.';
 if(tag==='thing')m='It is for a thing or an animal, not for people.';
 if(tag==='subj')m='That word goes before the doing word. After it, or after to and with, say him, her or them.';
 if(tag==='obj')m='That word goes after the doing word. Before it, say he, she or they.';
 if(tag==='gender')m='Look at who it is: he, him and his for a boy or a man; she and her for a girl or a woman.';
 if(tag==='many')m='Their is for two or more people. Grandad is one man, so his.';
 if(tag==='many2')m='They is for two or more. One kite is a thing, so it.';
 if(tag==='person')m='He is for a boy or a man. A kite is a thing, so it.';
 if(tag==='objposs')m='Them goes after a doing word. To say whose it is, say their.';
 return m}
function ask(){qi++;const Q=QS[qi%QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 chal.innerHTML=`<p><b>${Q.q.replace('_','___')}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=chal.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>judge(tag,Q)});c.say('Challenge: '+Q.q.replace('_','blank'));
 A.cv.setAttribute('aria-label','Challenge picture: '+Q.w.map(k=>NAME[k]).join(', ')+'. '+Q.q.replace('_','blank'));A.redraw()}
function judge(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${Q.q.includes('_')?Q.q.replace('_',Q.a):Q.a}`:why(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function clear(){gen++;grab=null;for(const k in G)delete G[k];Object.assign(G,{i:0,msg:null,bad:false,gapR:null,check:()=>{}})}
function open(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);
 G.check=()=>{if(A.step===i&&!A.isDone&&finished()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};fillPad();A.redraw()}
/* Show me: the right moves, one at a time */
function demo(i){STEPS[i].go();const g=gen,n=SETS[i].length;
 for(let k=0;k<n;k++)setTimeout(()=>{if(g!==gen)return;const it=item();if(!it)return;i===3?tapWord(it[2]):put(it[2])},(k+1)*380)}
const STEPS=[
{h:'He or she?',p:'Once we know who it is, we can say he or she instead of the name again.',
 task:'Fill all 4 gaps',show:()=>demo(0),go:()=>open(0)},
{h:'They and it',p:'They is for two or more people. It is for a thing or an animal.',
 predict:{q:'Mia and Zak are playing. Which word means both of them?',opts:['She, because Mia comes first','They'],ans:1},
 task:'Fill all 5 gaps',show:()=>demo(1),go:()=>open(1)},
{h:'He or him?',p:'Before the doing word, say he, she or they. After it, or after to and with, say him, her or them.',
 predict:{q:'Mia says: "Her did it." Is that right?',opts:['Yes, her means Mia','No: she did it'],ans:1},
 task:'Fill all 5 gaps',show:()=>demo(2),go:()=>open(2)},
{h:'Fix the parrot',p:'The parrot copies slips that little children make. Find the wrong word.',
 predict:{q:'The parrot says: "Give it to he." What should it say?',opts:['Give it to he','Give it to him'],ans:1},
 task:'Fix all 4 sentences',show:()=>demo(3),go:()=>open(3)},
{h:'Whose is it?',p:'His, her and their tell us who something belongs to.',
 predict:{q:'Mia and Zak share a kite. It is ___ kite.',opts:['her kite','their kite'],ans:1},
 task:'Fill all 4 gaps',show:()=>demo(4),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>G.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.42,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;pad.hidden=Z.step===5;fillPad()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Pronoun word buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});fillPad()}}).start()})})();
