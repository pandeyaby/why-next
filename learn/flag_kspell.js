/* Flagship – c or k? Spelling the k sound: cat, kit and duck (English, Phonics & Word Reading, ages 4-6; NC Year 1
   spelling). Five scenes: tap pictures to hear that c and k say the same sound; drag c or k into the gap at the start
   of a word and find the letter that decides (a, o, u take c; e, i take k); try c and k in front of it, ing and eep and
   hear a robot read cit as sit (soft c), which is why kit needs k; c before a consonant and k after s before i or y;
   and ck or k for the end sound. Every drag has a tap and a button twin, and every result is read out. Data: kspell_art.js. */
(()=>{const {HUE,FONT,HEAR,START,MID,END,SOFT,RULES,HEAD,TELL,WON,QS,slipFor}=KSKIT;
VIS.reg('flagkspell',c=>{
let A,bar,quiz,qn=-1,run=0,held=null,spots=[];const S={};
const SCN=['hear','start','soft','mid','end','chal'],GAPS={start:START,mid:MID,end:END};
const ink=k=>HUE[k][A.col.dark?1:0],G=()=>A.ctx,inBox=(p,b)=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h,scene=()=>SCN[A.step];
const tilesFor=s=>s==='end'?['ck','k']:['c','k'];
/* speak a result, show it on the canvas, update the canvas label and the buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* scene 0: hear the first sound */
function hear(i){const [w]=HEAR[i];S.heard[i]=1;const n=Object.keys(S.heard).length;tell(`${w} starts with the k sound. Here it is written ${w[0]}. ${n} of ${HEAR.length} heard.`)}
/* gap scenes: a tile goes into word i */
function wordOf(it,t){return it[0]+t+it[1]}
function place(i,t){const it=GAPS[scene()][i];if(!it||S.fixed[i])return;S.pick=null;
 if(t===it[2]){S.fixed[i]=1;const n=Object.keys(S.fixed).length;return tell(`\u2713 ${wordOf(it,t)}. ${n} of 6 done.`)}
 tell(`${wordOf(it,t)} is not right. ${slip(it,t)}`,true)}
/* name the slip: k by habit, c where it turns soft, a lost c in ck, or ck after a consonant */
function slip(it,t){const nx=it[1][0]||'',before=it[0].slice(-1);let m=it[4];
 if(t==='k'&&scene()!=='end')m=`k before ${nx}? ${'aou'.includes(nx)?'a, o and u':'a consonant'} take c. ${it[4]}`;
 else if(t==='c'&&'eiy'.includes(nx))m=it[0]?`c before ${nx} says s, not k. ${it[4]}`:`c before ${nx} says s, so ${wordOf(it,'c')} would say ${wordOf(it,'s')}. ${it[4]}`;
 else if(t==='k')m=`Just k after one short vowel loses the c. ${it[4]}`;
 else if(t==='ck')m=`ck only comes straight after one short vowel, and ${before} is ${'aeiou'.includes(before)?'part of two vowels':'a consonant'}. ${it[4]}`;
 return m}
function pickWord(i){if(S.fixed[i])return;S.pick=i;const it=GAPS[scene()]?GAPS[scene()][i]:['',SOFT[i][0]];S.note=`Picked ${it[0]}_${it[1]}. Now choose a letter.`;S.bad=false;c.say(S.note);A.sound.tick();buttons();A.redraw()}
/* scene 2: the robot reads a stem with c or k in front */
function robot(i,t){S.pick=null;const [st,sAy,kw]=SOFT[i];S.tried[i+t]=1;S.robot=t==='c'?`c${st}`:kw;
 if(t==='c')tell(`The robot reads c${st} as \u201C${sAy}\u201D. c before ${st[0]} says s, not k.`,true);
 else tell(`The robot reads ${kw} as \u201C${kw}\u201D. k keeps the k sound.`)}
/* ---------- drawing ---------- */
function box(b,fill,line,lw){A.paint.rrect(b.x,b.y,b.w,b.h,12);G().fillStyle=fill;G().fill();if(line){G().strokeStyle=line;G().lineWidth=lw||2;G().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=G();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||ink('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=G(),out=[];k.font=`700 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function top(t,won){const px=A.narrow?16:18,rows=wrap(t,A.W-40,px),h=rows.length*(px+6)+14;box({x:8,y:6,w:A.W-16,h},won?ink('okbg'):ink('card'),won?ink('ok'):ink('edge'),won?3:1.5);
 rows.forEach((r,i)=>txt(r,20,13+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(S.note&&!won){wrap(S.note,A.W-28,px-2).slice(0,3).forEach(r=>{txt(r,14,y+px/2,px-2,S.bad?ink('bad'):ink('ok'),'left',700);y+=px+2});y+=4}return y}
/* a letter in its rule colour, with a mark under it so colour is never the only cue */
function letterCol(ch){return 'aou'.includes(ch)?ink('cc'):'eiy'.includes(ch)?ink('kk'):ink('ink')}
function tileRow(y){const ts=tilesFor(scene()),w=Math.min(120,(A.W-48)/2),h=70,gap=16,x0=(A.W-(w*2+gap))/2;
 ts.forEach((t,i)=>{const b={x:x0+i*(w+gap),y,w,h},on=held&&held.t===t;box(b,i?ink('kkbg'):ink('ccbg'),on?ink('mark'):i?ink('kk'):ink('cc'),on?4:3);txt(t,b.x+w/2,b.y+h/2,40,i?ink('kk'):ink('cc'),'center',800);spots.push({...b,tile:t})});
 if(held&&held.x!=null){const b={x:held.x-36,y:held.y-30,w:72,h:60};box(b,ink('card'),ink('mark'),3);txt(held.t,held.x,held.y,34,ink('mark'),'center',800)}}
function gapCards(y){const L=GAPS[scene()],cols=A.narrow?2:3,gap=10,w=(A.W-28-gap*(cols-1))/cols,h=A.narrow?96:92;
 L.forEach((it,i)=>{const b={x:14+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},done=S.fixed[i],on=S.pick===i;
  box(b,done?ink('okbg'):ink('card'),done?ink('ok'):on?ink('mark'):ink('edge'),on||done?3:2);txt(it[3],b.x+w/2,b.y+26,28,ink('ink'));
  const word=done?wordOf(it,it[2]):it[0]+'_'+it[1],px=A.narrow?24:26;txt((done?'\u2713 ':'')+word,b.x+w/2,b.y+66,px,done?ink('ok'):ink('ink'),'center',800);
  if(!done&&scene()!=='end'){const nx=it[1][0],k=G();k.font=`800 ${px}${FONT}`;const full=k.measureText(word).width,pre=k.measureText(it[0]+'_').width,cw=k.measureText(nx).width,x=b.x+w/2-full/2+pre;
   k.fillStyle=letterCol(nx);k.fillRect(x,b.y+80,cw,3)}
  if(!done)spots.push({...b,word:i})});return y+Math.ceil(L.length/cols)*(h+gap)}
function ruleChart(y){const found=scene()==='end'?[['ck',[0,1,2]],['kend',[3,4,5]]]:scene()==='mid'?[['c',[0,1,2]],['k',[3,4,5]]]:[['c0',[0,1,2]],['k0',[3,4,5]]];
 found.forEach(([r,ix],j)=>{const got=ix.every(i=>S.fixed[i]);txt(`${got?'\u2713':'\u25CB'} ${RULES[r]}`,14,y+12+j*24,A.narrow?14:16,got?ink('ok'):ink('dim'),'left',800)})}
const DRAW={
 hear(y){const cols=A.narrow?2:3,gap=12,w=(A.W-28-gap*(cols-1))/cols,h=A.narrow?110:104;
  HEAR.forEach(([wd,pic],i)=>{const b={x:14+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},on=S.heard[i];box(b,on?(wd[0]==='c'?ink('ccbg'):ink('kkbg')):ink('card'),on?(wd[0]==='c'?ink('cc'):ink('kk')):ink('edge'),on?3:2);
   txt(pic,b.x+w/2,b.y+34,34,ink('ink'));const k=G(),px=28;k.font=`800 ${px}${FONT}`;const fw=k.measureText(wd).width,x=b.x+w/2-fw/2;
   txt(wd[0],x,b.y+72,px,on?(wd[0]==='c'?ink('cc'):ink('kk')):ink('ink'),'left',800);txt(wd.slice(1),x+k.measureText(wd[0]).width,b.y+72,px,ink('ink'),'left',800);
   if(on)txt('k sound',b.x+w/2,b.y+h-11,12,ink('dim'),'center',700);spots.push({...b,hear:i})});
  const yy=y+Math.ceil(HEAR.length/cols)*(h+gap)+8,nc=HEAR.filter((h2,i)=>S.heard[i]&&h2[0][0]==='c').length,nk=HEAR.filter((h2,i)=>S.heard[i]&&h2[0][0]==='k').length;
  txt(`k sound written c: ${nc}    written k: ${nk}`,A.W/2,yy+12,A.narrow?15:17,ink('mark'),'center',800)},
 start(y){const yy=gapCards(y);ruleChart(yy+2);tileRow(A.H-84)},
 mid(y){const yy=gapCards(y);ruleChart(yy+2);tileRow(A.H-84)},
 end(y){const yy=gapCards(y);ruleChart(yy+2);tileRow(A.H-84)},
 soft(y){const cols=3,gap=10,w=(A.W-28-gap*2)/cols,h=86;
  SOFT.forEach(([st],i)=>{const b={x:14+i*(w+gap),y,w,h},both=S.tried[i+'c']&&S.tried[i+'k'];box(b,both?ink('okbg'):ink('card'),both?ink('ok'):S.pick===i?ink('mark'):ink('edge'),3);
   txt('_'+st,b.x+w/2,b.y+34,A.narrow?24:30,null,'center',800);txt(`${S.tried[i+'c']?'\u2713':'\u25CB'} c  ${S.tried[i+'k']?'\u2713':'\u25CB'} k`,b.x+w/2,b.y+68,14,ink('dim'),'center',800);spots.push({...b,word:i})});
  const ry=y+h+18,rb={x:A.W/2-110,y:ry,w:220,h:A.H-ry-110};box(rb,ink('card'),ink('edge'),2);
  txt('\u{1F916}',rb.x+rb.w/2,rb.y+40,40,ink('ink'));
  if(S.robot){const soft=S.robot[0]==='c';txt(`reads: ${S.robot}`,rb.x+rb.w/2,rb.y+rb.h-58,22,ink('ink'),'center',800);
   txt(soft?`says \u201C${SOFT.find(s=>'c'+s[0]===S.robot)[1]}\u201D \u2717`:`says \u201C${S.robot}\u201D \u2713`,rb.x+rb.w/2,rb.y+rb.h-26,22,soft?ink('bad'):ink('ok'),'center',800)}
  else txt('Put a letter in front',rb.x+rb.w/2,rb.y+rb.h-40,15,ink('dim'),'center',700);
  tileRow(A.H-84)}};
const FIN={hear:()=>HEAR.every((_,i)=>S.heard[i]),start:()=>START.every((_,i)=>S.fixed[i]),mid:()=>MID.every((_,i)=>S.fixed[i]),end:()=>END.every((_,i)=>S.fixed[i]),soft:()=>SOFT.every((_,i)=>S.tried[i+'c']&&S.tried[i+'k'])};
function paintAll(){spots=[];G().fillStyle=ink('back');G().fillRect(0,0,A.W,A.H);const s=scene();
 if(s==='chal'){const y=top('Challenge: c before a, o, u. k before e, i, y. ck after one short vowel at the end.',1);txt('cat   kit   duck',A.W/2,y+(A.H-y)/2,A.narrow?30:42,ink('mark'),'center',800);return}
 const won=FIN[s]();DRAW[s](top(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(G())}
/* pointer: drag a tile onto a word; or tap a tile, a word or a picture */
function dropOn(p){const z=spots.find(q=>q.word!=null&&inBox(p,q));if(!z)return false;scene()==='soft'?robot(z.word,held.t):place(z.word,held.t);return true}
function down(p){const z=[...spots].reverse().find(q=>inBox(p,q));if(!z)return false;
 if(z.hear!=null){hear(z.hear);return false}
 if(z.tile){if(S.pick!=null){const i=S.pick;scene()==='soft'?robot(i,z.tile):place(i,z.tile);return false}held={t:z.tile,x:null,y:null,moved:false};A.redraw();return true}
 if(z.word!=null){if(held&&held.x==null){const t=held.t;held=null;scene()==='soft'?robot(z.word,t):place(z.word,t);return false}pickWord(z.word);return false}return false}
function move(p){if(!held)return;held.x=p.x;held.y=p.y;held.moved=true;A.redraw()}
function up(p){if(!held)return;if(held.moved){const ok=p&&dropOn(p);held=ok?null:{t:held.t,x:null,y:null,moved:false};if(!ok)S.note=`Holding ${held.t}. Tap a word to put it there.`}else{S.note=`Holding ${held.t}. Tap a word to put it there.`;S.bad=false;c.say(S.note)}A.redraw()}
/* buttons for everything the canvas does */
function buttons(){if(!bar)return;bar.innerHTML='';const s=scene(),b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
 if(s==='hear')HEAR.forEach(([w],i)=>b(`Hear ${w}`,()=>hear(i)));
 if(GAPS[s]){const L=GAPS[s];if(S.pick==null)L.forEach((it,i)=>{if(!S.fixed[i])b(`Pick ${it[0]}_${it[1]}`,()=>pickWord(i))});else tilesFor(s).forEach(t=>b(`Put ${t}`,()=>place(S.pick,t)))}
 if(s==='soft')SOFT.forEach(([st],i)=>['c','k'].forEach(t=>b(`${t} + ${st}`,()=>robot(i,t))))}
/* challenge */
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+t+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* steps */
function reset(){run++;held=null;for(const k in S)delete S[k];Object.assign(S,{heard:{},fixed:{},tried:{},pick:null,robot:null,note:null,bad:false,test:()=>{}})}
function open(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SCN[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&FIN[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r=run;acts.forEach((f,n)=>setTimeout(()=>{if(r===run)f()},(n+1)*ms))}
const fixAll=L=>L.map((it,i)=>()=>place(i,it[2]));
const STEPS=[
{h:'Two letters, one sound',p:'Say cat and key. They start with the same sound: k. Tap each picture.',
 predict:{q:'Cat and key start with the same sound. Do they start with the same letter?',opts:['Yes: same sound, same letter','No: c and k can make the same sound'],ans:1},
 task:'Tap all six pictures',show:()=>play(0,HEAR.map((_,i)=>()=>hear(i)),420),go:()=>open(0)},
{h:'c or k at the start?',p:'Each word starts with the k sound. Is it c or k? Look at the letter that comes next.',
 predict:{q:'What tells you to write c or k?',opts:['Just guess: they sound the same','The letter that comes next'],ans:1},
 task:'Fill all six gaps',show:()=>play(1,fixAll(START),420),go:()=>open(1)},
{h:'Why not cit?',p:'c can also say s, like in city. Put c, then k, in front of each part and listen to the robot.',
 predict:{q:'How would a reader say cit?',opts:['kit, like the k sound','sit, because c before i says s'],ans:1},
 task:'Try c and k in front of all three',show:()=>play(2,SOFT.flatMap((_,i)=>[()=>robot(i,'c'),()=>robot(i,'k')]),380),go:()=>open(2)},
{h:'Before a consonant, and after s',p:'Some words have l or r after the k sound. Some have s before it.',
 predict:{q:'Clap starts with the k sound, then l. Which letter?',opts:['k, because l is not a vowel','c, because c goes before a consonant'],ans:1},
 task:'Fill all six gaps',show:()=>play(3,fixAll(MID),420),go:()=>open(3)},
{h:'The k sound at the end',p:'At the end of a word the k sound is ck or k. Look at what comes just before it.',
 predict:{q:'Duck ends with the k sound after one short vowel, u. Which ending?',opts:['k, like milk','ck, after one short vowel'],ans:1},
 task:'Fill all six gaps',show:()=>play(4,fixAll(END),420),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.85,tall:1.75,draw:()=>paintAll(),onStep:Z=>{quiz.hidden=Z.step!==5;bar.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);bar=c.el('div',{class:'fl-ctl',role:'group','aria-label':'c or k lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
