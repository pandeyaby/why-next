/* Flagship – Say it out loud to remember it (Learning to Learn, ages 7-8): the production effect. Five scenes and a
   challenge: mark five of ten words to say aloud and see the next-day test and the 41-child study (21 v 17 in 25);
   rank saying it, hearing it and reading it silently; tap only the new words on a Moon page to say aloud; choose
   out loud, mouthing or silent reading for home, the library and class; then study six words (three said, three
   looked at) and pick them from twelve. Not the thinking-aloud lab (saying reasoning so slips can be heard) or flagaloud
   (listening to texts read aloud). Data: saymem_art.js. */
(()=>{const K=SMKIT,{TEN,STUDY,WAYS,WAYWHY,PAGE,QUIETWAYS,PLACES,LADDER,SIX,GRID,ASKS,INTRO,ALT,DONE,INK,PALE,YES,NO,LINE,HI,TYPE}=K;
/* what went wrong in a challenge answer */
function why(tag){let m='Think about what makes a word stand out in your memory.';
 if(tag==='same')m='Saying a word makes it stand out, so said words are remembered more than words read silently.';
 if(tag==='hear')m='Hearing helps a bit, but saying it yourself is better: your mouth moves and you hear your own voice.';
 if(tag==='all')m='Save your voice for the new or tricky words. You know the little words already.';
 if(tag==='quiet')m='Mouthing with no sound still helps a little. Shouting is not needed: a normal voice is enough.';
 if(tag==='one')m='One small test can go either way. Studies with many children show that said words win.';
 return m}
VIS.reg('flagsaymem',c=>{c.fig.classList.add('young');
let A,keys,panel,qn=-1,ver=0,lift=null,spots=[];const M={};
const PARTS=['mark','rank','key','quiet','try','quiz'];
const hit=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* speak the result, label the canvas, rebuild buttons, redraw, test the goal */
function out(msg,wrong){M.msg=msg;M.wrong=!!wrong;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();M.check()}
/* scene 1 */
const saidCount=()=>TEN.filter((_,i)=>M.say[i]).length;
function mark(i){if(M.tested)return;if(!M.say[i]&&saidCount()>=5){A.sound.miss();return out('You have five to say already. Tap one to change it back to read.',true)}
 M.say[i]=!M.say[i];A.sound.pop();out(`${TEN[i]}: ${M.say[i]?'say it out loud':'read it silently'}. ${saidCount()} of 5 to say.`,false)}
function nextDay(){if(M.tested)return;if(saidCount()!==5){A.sound.miss();return out(`Pick exactly five words to say first. You have ${saidCount()}.`,true)}
 const said=TEN.map((_,i)=>i).filter(i=>M.say[i]),quiet=TEN.map((_,i)=>i).filter(i=>!M.say[i]);M.lost=[said[4],quiet[3],quiet[4]];M.tested=true;A.sound.pop();
 out(`Next day: about 4 of the 5 said words come back, but only about 3 of the 5 read silently. In a study of ${STUDY.kids} children, it was ${STUDY.aloud} in ${STUDY.n} against ${STUDY.silent} in ${STUDY.n}.`,false)}
/* scene 2 */
function place(card,slot){if(M.ranked)return;for(let s=0;s<3;s++)if(M.slot[s]===card)M.slot[s]=null;M.slot[slot]=card;M.pick=null;A.sound.pop();out(`${WAYS[card].t} goes ${['first','second','third'][slot]}.`,false)}
function pickCard(i){if(M.ranked)return;M.pick=M.pick===i?null:i;A.sound.tick&&A.sound.tick();out(M.pick==null?'Card put back.':`Picked: ${WAYS[i].t}. Now tap a place.`,false)}
function tapSlot(s){if(M.pick!=null)place(M.pick,s)}
function checkOrder(){if(M.ranked)return;if(M.slot.some(v=>v==null)){A.sound.miss();return out('Put all three cards in a place first.',true)}
 const bad=M.slot.findIndex((v,s)=>v!==s);if(bad<0){M.ranked=true;A.sound.pop();return out(WAYWHY.say,false)}
 M.tries++;A.sound.miss();const w=WAYS[M.slot[bad]].k;out(`Not yet. ${WAYWHY[w]}`,true)}
/* scene 3 */
function tapWord(i){const P=PAGE[i];if(M.spoken[i])return out(`You said ${P.w.replace(/[.,]/g,'')} already.`,false);
 if(!P.key){M.oops=i;A.sound.miss();return out(`You know '${P.w.replace(/[.,]/g,'')}' already. Save your voice for the new words.`,true)}
 M.spoken[i]=1;M.oops=null;A.sound.pop();out(`Say it: ${P.w.replace(/[.,]/g,'')}! A new word said out loud stands out.`,false)}
const keysDone=()=>PAGE.every((P,i)=>!P.key||M.spoken[i]);
/* scene 4 */
function chooseWay(o){const P=PLACES[M.pl];if(!P)return;if(o!==P.ok){M.oops=o;A.sound.miss();return out(P.no[o],true)}
 M.pl++;M.oops=null;A.sound.pop();out(M.pl<PLACES.length?`Yes: ${QUIETWAYS[o].toLowerCase()}. Next place.`:'Yes! Out loud helps most, mouthing a little, reading silently least.',false)}
/* scene 5 */
function nextWord(){if(M.seen>=SIX.length)return;M.seen++;A.sound.pop();
 out(M.seen<SIX.length?`${SIX[M.seen].say?'Say this one out loud':'Just look at this one'}: ${SIX[M.seen].w}.`:'Now find the six words you saw. Pick six, then check.',false)}
function choose(i){if(M.seen<SIX.length||M.checked)return;const w=GRID[i];if(M.chosen[w]){delete M.chosen[w];A.sound.pop();return out(`${w} put back.`,false)}
 if(Object.keys(M.chosen).length>=6){A.sound.miss();return out('You have six already. Tap one to put it back, or check.',true)}M.chosen[w]=1;A.sound.pop();out(`Picked ${w}. ${Object.keys(M.chosen).length} of 6.`,false)}
function checkFind(){if(M.seen<SIX.length||M.checked)return;if(Object.keys(M.chosen).length!==6){A.sound.miss();return out('Pick six words first.',true)}
 M.checked=true;const s=SIX.filter(x=>x.say&&M.chosen[x.w]).length,l=SIX.filter(x=>!x.say&&M.chosen[x.w]).length;A.sound.pop();
 out(`You found ${s} of 3 said words and ${l} of 3 looked-at words. ${s>l?'Said words won this time.':s===l?'A tie this time.':'Looked-at words won this time.'} One small test can go either way.`,false)}
/* ---------- drawing ---------- */
function head(t,won){const g=A.ctx,dk=A.col.dark,fs=A.narrow?16:18,rows=K.fold(g,t,A.W-40,`800 ${fs}${TYPE}`),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');K.box(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?YES:LINE;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.fillStyle=dk?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(M.msg&&!won){const f=`700 ${fs-1}${TYPE}`,r=K.fold(g,M.msg,A.W-32,f).slice(0,4);g.font=f;g.fillStyle=M.wrong?(dk?'#fca5a5':NO):(dk?'#86efac':YES);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
function plate(r,state){const g=A.ctx,dk=A.col.dark;g.fillStyle={bad:dk?'#450a0a':'#fee2e2',good:dk?'#14532d':'#dcfce7',sel:dk?'#172554':'#dbeafe',dim:dk?'#0b1220':'#f1f5f9'}[state]||(dk?'#1e293b':'#ffffff');
 K.box(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:NO,good:YES,sel:HI}[state]||LINE;g.lineWidth=state&&state!=='dim'?3:1.5;g.stroke()}
function text(t,x,y,w,size,weight,align){const g=A.ctx,fs=size||(A.narrow?15:17);g.font=`${weight||700} ${fs}${TYPE}`;g.fillStyle=A.col.dark?PALE:INK;g.textAlign=align||'center';g.textBaseline='top';
 const rows=K.fold(g,t,w-8,g.font).slice(0,3);rows.forEach((s,i)=>g.fillText(s,x,y+i*(fs+4)));return rows.length*(fs+4)}
const sign=(k,x,y,s)=>K.sign(A.ctx,k,x,y,s,A.col.dark);
function grid(n,cols,y0,y1,maxH){const rows=Math.ceil(n/cols),gap=8,w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH||1e3,(y1-y0-gap*(rows-1))/rows);
 return [...Array(n)].map((_,i)=>({x:10+(i%cols)*(w+gap),y:y0+Math.floor(i/cols)*(h+gap),w,h}))}
function dots(x,y,w,n,on,col,label){const g=A.ctx,cols=Math.min(n,A.narrow?13:25),r=Math.min(7,(w-10)/cols/2.4);text(label,x,y,w,13,800,'left');
 for(let i=0;i<n;i++){const cx=x+r+((i%cols)*r*2.4),cy=y+24+Math.floor(i/cols)*r*2.6;g.beginPath();g.arc(cx,cy,r,0,7);if(i<on){g.fillStyle=col;g.fill()}else{g.strokeStyle=LINE;g.lineWidth=1.5;g.stroke()}}
 return 24+Math.ceil(n/cols)*r*2.6}
const VIEW={
 mark(y){const g=A.ctx,cards=grid(10,A.narrow?2:5,y+4,A.H-(M.tested?(A.narrow?150:110):70),A.narrow?52:70);
  cards.forEach((r,i)=>{const s=!!M.say[i],lost=M.tested&&M.lost.includes(i);plate(r,M.tested?(lost?'dim':'good'):s?'sel':'');sign(s?'say':'read',r.x+24,r.y+r.h/2,Math.min(r.h*.6,30));
   text(TEN[i],r.x+46,r.y+r.h/2-(M.tested?18:10),r.w-50,A.narrow?17:18,800,'left');if(M.tested)text(lost?'forgot':'\u2713 remembered',r.x+46,r.y+r.h/2+4,r.w-50,12,700,'left');if(!M.tested)spots.push({...r,tap:()=>mark(i),card:i})});
  const by=cards[cards.length-1].y+cards[0].h+10;
  if(!M.tested){const b={x:A.W/2-110,y:by,w:220,h:50};plate(b,saidCount()===5?'sel':'');text(`Test tomorrow (${saidCount()} of 5 said)`,b.x+b.w/2,b.y+15,b.w,15,800);spots.push({...b,tap:nextDay});return}
  const w=A.narrow?A.W-20:(A.W-30)/2;let h=dots(10,by,w,STUDY.n,STUDY.aloud,YES,`Study: said out loud, ${STUDY.aloud} of ${STUDY.n} remembered`);
  dots(A.narrow?10:20+w,A.narrow?by+h+4:by,w,STUDY.n,STUDY.silent,'#64748b',`Read silently, ${STUDY.silent} of ${STUDY.n}`)},
 rank(y){const top=y+4,sl=grid(3,1,top,top+(A.narrow?3*62:3*66),A.narrow?54:58);
  sl.forEach((r,s)=>{const v=M.slot[s];plate(r,M.ranked?'good':v!=null?'':'dim');text(['1st','2nd','3rd'][s],r.x+24,r.y+r.h/2-10,50,16,800);
   if(v!=null){sign(WAYS[v].k,r.x+74,r.y+r.h/2,30);text(WAYS[v].t,r.x+96,r.y+r.h/2-10,r.w-100,A.narrow?15:17,800,'left')}else text('empty',r.x+96,r.y+r.h/2-9,r.w-100,14,600,'left');spots.push({...r,slot:s,tap:()=>tapSlot(s)})});
  const free=WAYS.map((_,i)=>i).filter(i=>!M.slot.includes(i)),y0=sl[2].y+sl[2].h+14;
  grid(Math.max(free.length,1),1,y0,A.H-70,52).forEach((r,j)=>{const i=free[j];if(i==null)return;const at=lift&&lift.card===i?{...r,x:lift.x-r.w/2,y:lift.y-r.h/2}:r;plate(at,M.pick===i?'sel':'');sign(WAYS[i].k,at.x+26,at.y+at.h/2,28);text(WAYS[i].t,at.x+50,at.y+at.h/2-10,at.w-56,A.narrow?15:17,800,'left');if(!(lift&&lift.card===i))spots.push({...r,card:i,tap:()=>pickCard(i)})});
  if(!M.ranked){const b={x:A.W/2-90,y:A.H-60,w:180,h:48};plate(b,'');text('Check the order',b.x+b.w/2,b.y+14,b.w,16,800);spots.push({...b,tap:checkOrder})}},
 key(y){const g=A.ctx,fs=A.narrow?19:22,pad=12,lh=fs+30;let x=20,yy=y+14;g.font=`700 ${fs}${TYPE}`;
  const pg={x:10,y:y+4,w:A.W-20,h:A.H-y-16};plate(pg,keysDone()?'good':'');
  PAGE.forEach((P,i)=>{const w=g.measureText(P.w).width+pad*2;if(x+w>A.W-20){x=20;yy+=lh}const r={x,y:yy,w,h:fs+18},said=M.spoken[i];
   if(said||M.oops===i)plate(r,said?'good':'bad');g.font=`${said?800:600} ${fs}${TYPE}`;g.fillStyle=A.col.dark?PALE:INK;g.textAlign='left';g.textBaseline='top';g.fillText(P.w,x+pad,yy+9);
   if(said)sign('say',x+w-6,yy-2,18);spots.push({...r,tap:()=>tapWord(i)});x+=w+6})},
 quiet(y){const P=PLACES[M.pl],top=y+4;
  if(!P){const w=A.W-40,bars=LADDER;bars.forEach((L,i)=>{const yy=top+10+i*56,bw=w*L.v/3*.7;A.ctx.fillStyle=[YES,'#0e7490','#64748b'][i];K.box(A.ctx,20,yy,bw,40,8);A.ctx.fill();text(L.t,30+bw,yy+10,w-bw,16,800,'left')});
   text('How much it helps you remember',A.W/2,top+180,A.W-20,14,700);return}
  const pr={x:10,y:top,w:A.W-20,h:A.narrow?96:90};plate(pr,'sel');text(P.t,pr.x+pr.w/2,pr.y+pr.h/2-20,pr.w-20,A.narrow?18:20,800);text(`Place ${M.pl+1} of ${PLACES.length}`,pr.x+pr.w-56,pr.y+6,100,12,600);
  grid(3,A.narrow?1:3,pr.y+pr.h+12,A.H-12,A.narrow?70:130).forEach((r,o)=>{plate(r,M.oops===o?'bad':'');sign(['say','mouth','read'][o],r.x+34,r.y+r.h/2,34);text(QUIETWAYS[o],r.x+64,r.y+r.h/2-11,r.w-70,A.narrow?17:18,800,'left');spots.push({...r,tap:()=>chooseWay(o)})})},
 try(y){const top=y+4;
  if(M.seen<SIX.length){const S=SIX[M.seen],r={x:20,y:top+10,w:A.W-40,h:A.narrow?170:180};plate(r,'sel');sign(S.say?'say':'read',r.x+r.w/2,r.y+44,48);
   text(S.w,r.x+r.w/2,r.y+80,r.w,A.narrow?34:40,800);text(S.say?'Say it out loud':'Just look at it',r.x+r.w/2,r.y+r.h-34,r.w,15,700);text(`Word ${M.seen+1} of 6`,r.x+r.w/2,r.y+r.h+12,r.w,14,600);
   const b={x:A.W/2-80,y:r.y+r.h+40,w:160,h:50};plate(b,'');text('Next word',b.x+b.w/2,b.y+15,b.w,17,800);spots.push({...b,tap:nextWord});return}
  const cells=grid(12,A.narrow?3:4,top,A.H-80,64);cells.forEach((r,i)=>{const w=GRID[i],ch=!!M.chosen[w],S=SIX.find(x=>x.w===w);
   plate(r,M.checked?(S&&ch?'good':ch?'bad':S?'sel':''):ch?'sel':'');text(w,r.x+r.w/2,r.y+r.h/2-(M.checked&&S?16:10),r.w,A.narrow?16:18,800);if(M.checked&&S)sign(S.say?'say':'read',r.x+r.w/2,r.y+r.h/2+16,22);if(!M.checked)spots.push({...r,tap:()=>choose(i)})});
  if(M.checked){const s=SIX.filter(x=>x.say&&M.chosen[x.w]).length,l=SIX.filter(x=>!x.say&&M.chosen[x.w]).length,yb=cells[11].y+cells[11].h+14;sign('say',30,yb+12,24);text(`Said out loud: ${s} of 3 found`,50,yb+2,A.W-60,15,800,'left');sign('read',30,yb+42,24);text(`Just looked at: ${l} of 3 found`,50,yb+32,A.W-60,15,800,'left')}
  if(!M.checked){const b={x:A.W/2-80,y:A.H-60,w:160,h:48};plate(b,'');text(`Check (${Object.keys(M.chosen).length} of 6)`,b.x+b.w/2,b.y+14,b.w,16,800);spots.push({...b,tap:checkFind})}}};
const GOAL={mark:()=>!!M.tested,rank:()=>!!M.ranked,key:keysDone,quiet:()=>M.pl>=PLACES.length,try:()=>!!M.checked};
const NOW={mark:'Tap five words to say. Then test tomorrow.',rank:'Order the three ways, most remembered first.',key:'Tap the new words to say out loud.',quiet:'Which way fits this place?',try:'Study the six words, then pick them.'};
function paint(){const g=A.ctx,dk=A.col.dark,k=PARTS[A.step];spots=[];g.fillStyle=dk?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: say it to remember it',1),lab=['Say it','Hear it','Read it'];grid(3,A.narrow?1:3,y+10,A.H-12,A.narrow?110:150).forEach((r,i)=>{plate(r,'');const s=Math.min(r.h*.5,60);sign(['say','hear','read'][i],r.x+(A.narrow?50:r.w/2),r.y+(A.narrow?r.h/2:r.h*.38),s);A.narrow?text(lab[i],r.x+96,r.y+r.h/2-10,r.w-104,16,800,'left'):text(lab[i],r.x+r.w/2,r.y+r.h-44,r.w,14,800)});return}
 const ok=GOAL[k]();VIEW[k](head(ok?DONE[A.step]:NOW[k],ok));A.fx.draw(g)}
/* ---------- pointer: tap anything; drag a ranking card onto a place ---------- */
function down(p){const s=[...spots].reverse().find(r=>hit(p,r)&&r.tap);if(!s)return false;
 if(PARTS[A.step]==='rank'&&s.card!=null){lift={card:s.card,x:p.x,y:p.y,sx:p.x,sy:p.y};A.redraw();return true}s.tap();return false}
function move(p){if(!lift)return;lift.x=p.x;lift.y=p.y;A.redraw()}
function up(p){if(!lift)return;const L=lift;lift=null;if(Math.hypot(p.x-L.sx,p.y-L.sy)<=12){pickCard(L.card);return}const s=spots.find(r=>r.slot!=null&&hit(p,r));if(s)place(L.card,s.slot);else A.redraw()}
/* ---------- a button for every action ---------- */
function controls(){if(!keys)return;keys.innerHTML='';const k=PARTS[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(k==='mark'&&!M.tested){TEN.forEach((w,i)=>b(`${w}: ${M.say[i]?'read it instead':'say it'}`,()=>mark(i)));b('Test tomorrow',nextDay)}
 if(k==='rank'&&!M.ranked){WAYS.forEach((W,i)=>[0,1,2].forEach(s=>b(`${W.t}: ${['first','second','third'][s]}`,()=>place(i,s))));b('Check the order',checkOrder)}
 if(k==='key'&&!keysDone())PAGE.forEach((P,i)=>{if(!M.spoken[i])b(`Say ${P.w.replace(/[.,]/g,'')}`,()=>tapWord(i))});
 if(k==='quiet'&&PLACES[M.pl])QUIETWAYS.forEach((t,o)=>b(t,()=>chooseWay(o)));
 if(k==='try'){if(M.seen<SIX.length)b('Next word',nextWord);else if(!M.checked){GRID.forEach((w,i)=>b(`${M.chosen[w]?'Put back':'Pick'} ${w}`,()=>choose(i)));b('Check my six',checkFind)}}}
/* ---------- challenge ---------- */
function pose(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 panel.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},panel.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){panel.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=panel.querySelector('.fl-fb'),good=t==='ok';if(good)A.win();else A.sound.miss();
 const line=good?`Yes: ${a}.`:why(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=pose;c.say(line)}
/* ---------- steps ---------- */
function fresh(){ver++;lift=null;for(const k in M)delete M[k];Object.assign(M,{say:{},tested:false,lost:[],slot:[null,null,null],pick:null,ranked:false,tries:0,spoken:{},pl:0,seen:0,chosen:{},checked:false,oops:null,msg:null,wrong:false,check:()=>{}})}
function begin(i){fresh();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=PARTS[i];
 M.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const v0=ver;acts.forEach((f,n)=>setTimeout(()=>{if(v0===ver)f()},(n+1)*ms))}
const STEPS=[
{h:'Out loud or silent?',p:INTRO[0],predict:{q:'Children read some words out loud and some silently. Which do they remember more of the next day?',opts:['The same: a word is a word','The words read out loud','The words read silently, because it is calm'],ans:1},task:'Mark five words to say, then test tomorrow',
 show:()=>auto(0,[0,2,4,6,8].map(i=>()=>mark(i)).concat([nextDay]),450),go:()=>begin(0)},
{h:'Who says it?',p:INTRO[1],predict:{q:'Is hearing your teacher say a word as good as saying it yourself?',opts:['Yes: you hear it either way','No: saying it yourself works better'],ans:1},task:'Put the three ways in order and check',
 show:()=>auto(1,[()=>place(2,0),()=>place(0,1),()=>place(1,2),checkOrder,()=>place(0,0),()=>place(1,1),()=>place(2,2),checkOrder],550),go:()=>begin(1)},
{h:'Pick the key words',p:INTRO[2],task:'Say all three new words',show:()=>auto(2,[()=>tapWord(0),()=>tapWord(5),()=>tapWord(13),()=>tapWord(19)],650),go:()=>begin(2)},
{h:'When you must be quiet',p:INTRO[3],predict:{q:'Does mouthing a word, with no sound, help you remember it at all?',opts:['No: only sound helps','Yes, a little, but less than saying it'],ans:1},task:'Pick a way for all three places',
 show:()=>auto(3,[()=>chooseWay(2),()=>chooseWay(0),()=>chooseWay(0),()=>chooseWay(1),()=>chooseWay(1)],650),go:()=>begin(3)},
{h:'Try it yourself',p:INTRO[4],task:'Study six words, then pick the six you saw',
 show:()=>auto(4,[nextWord,nextWord,nextWord,nextWord,nextWord,nextWord].concat(['anchor','cactus','violin','igloo','walrus','kettle'].map(w=>()=>choose(GRID.indexOf(w)))).concat([checkFind]),350),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>M.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.6,draw:paint,onStep:X=>{panel.hidden=X.step!==5;keys.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Memory lab buttons'},w);panel=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
