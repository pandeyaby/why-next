/* Flagship – Music while you study: songs with words get in the way (Learning to Learn, ages 9-10). Five scenes and a
   challenge: pick a background sound and watch its words knock spelling words out of the thinking bubble; try to ignore
   a song, then turn the words off; sort sounds by whether they have words; sort jobs by whether they use words; and fix
   three desks with the two-question check. Not flagmovebrk (active breaks), flagtime (ordering jobs) or flagsaymem
   (saying words aloud to remember them). Data and pictures: bgwords_art.js. */
(()=>{const K=BWKIT,{HELD,SOUNDS,SORTS,SBINS,JOBS,JBINS,DESKS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,FONT}=K;
/* one reply per slip, used by the challenge and the desk scene */
function slip(tag){let m='Ask two questions: does my job use words? Does the sound have words?';
 if(tag==='loud')m='It is the words, not how loud it is. A quiet song with words gets in the way more than a loud steady hum.';
 if(tag==='like')m='Liking a song does not help. In a study, reading scores were just as low with a liked song as with a disliked one.';
 if(tag==='ignore')m='Trying to ignore it does not work. The words still reach the inner voice you read with.';
 if(tag==='words')m='Words in the sound, or your own singing, crowd the inner voice. For a word job, pick quiet.';
 if(tag==='strict')m='A job that uses no words, like tidying or colouring, is fine with songs. Only word jobs need the words off.';
 if(tag==='louder')m='More sound with words makes it worse, not better. Turn the words off or move somewhere quiet.';
 return m}
VIS.reg('flagbgwords',c=>{
let A,pad,chal,round=-1,run=0,drag=null,hits=[];const S={};
const SCENES=['try','ignore','sort','jobs','fix','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const night=()=>A.col.dark;
function tell(msg,wrong){S.note=msg;S.wrong=!!wrong;if(wrong)A.sound.miss();else A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
/* scene 1: put sound i on */
function play(i){const s=SOUNDS[i];if(!s)return;S.snd=i;S.tried[i]=1;const kept=6-s[2];
 tell(s[1]?`${s[0]}: only ${kept} of 6 words kept. Its words pushed into your inner voice.`:s[2]?`${s[0]}: ${kept} of 6 words kept. Music without words gets in the way only a little.`:`${s[0]}: all 6 words kept. There are no words in it.`,false)}
/* scene 2: try ignoring, then turn the words off */
function ignore(){if(S.off)return;S.ignored=1;tell('You tried hard not to listen, but the song still knocked 3 words out. Ignoring does not stop the words.',true)}
function wordsOff(){if(!S.ignored){S.bad='off';return tell('First try ignoring the song, to see if that works.',true)}S.off=1;S.bad=null;tell('Words off: all 6 words are back. Quiet, or music with no singing, keeps your inner voice free.',false)}
/* scenes 3 and 4: put card i in bin b */
const SET=()=>A.step===2?SORTS:JOBS,BINS=()=>A.step===2?SBINS:JBINS;
const nextCard=()=>SET().findIndex((_,i)=>S.bin[i]==null);
function file(i,b){const L=SET();if(i==null||i<0||S.bin[i]!=null)return;const [t,v]=L[i],want=A.step===2?(v?0:1):(v?1:0);
 if(b!==want){S.bad=i;if(A.step===2)return tell(t==='A song you love'?'Liking it does not help: a song you love still has words, so it gets in the way.':v?`${t} has words in it, so it gets in the way.`:`${t} has no words, so it gets in the way much less.`,true);
  return tell(v?`${t} uses no words, so songs with words are fine.`:`${t} uses words${t==='Times tables facts'?': you say the facts in your head':''}, so choose quiet or sound with no words.`,true)}
 S.bin[i]=b;S.sel=null;S.bad=null;tell(`${t}: ${BINS()[b].toLowerCase()}.`,false)}
/* scene 5: choose option j for desk S.d */
function fix(j){const D=DESKS[S.d];if(!D)return;const [t,tag]=D.opts[j];if(tag!=='ok'){S.bad=j;return tell(slip(tag),true)}S.bad=null;S.d++;tell(`${D.job}: ${t.charAt(0).toLowerCase()+t.slice(1)}.`,false)}
/* ---------- drawing ---------- */
function panel(r,mode){const g=A.ctx,D=night();g.fillStyle={bad:D?'#450a0a':'#fee2e2',good:D?'#14532d':'#dcfce7',sel:D?'#172554':'#dbeafe'}[mode]||(D?'#1e293b':'#ffffff');
 K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:BAD,good:OK,sel:PICK}[mode]||RULE;g.lineWidth=mode?3:1.4;g.stroke()}
function text(t,x,y,w,size,col){const g=A.ctx,f=`800 ${size}${FONT}`,rows=K.lines(g,t,w-8,f).slice(0,3);g.font=f;g.fillStyle=col||(night()?PALE:INK);g.textAlign='center';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,x,y+i*(size+3)));return rows.length*(size+3)}
function header(t,won){const g=A.ctx,D=night(),fs=A.narrow?15:18,f=`800 ${fs}${FONT}`,rows=K.lines(g,t,A.W-40,f),h=rows.length*fs*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.lineWidth=won?2.5:1.2;g.strokeStyle=won?OK:RULE;g.stroke();
 g.font=f;g.textAlign='left';g.textBaseline='top';g.fillStyle=D?PALE:INK;rows.forEach((s,i)=>g.fillText(s,20,16+i*fs*1.3));let y=h+16;
 if(S.note&&!won){const f2=`700 ${fs-1}${FONT}`,r=K.lines(g,S.note,A.W-32,f2).slice(0,3);g.font=f2;g.fillStyle=S.wrong?(D?'#fca5a5':BAD):(D?'#86efac':OK);r.forEach((s,i)=>g.fillText(s,16,y+i*(fs+3)));y+=r.length*(fs+3)+6}
 return y}
/* the child, the thinking bubble with six word slots, and the sound source; knock = words knocked out, inn = intruders */
function desk(y,h,kind,knock,inn){const g=A.ctx,D=night(),bw=Math.min(A.W*.64,380),bh=Math.min(h*.5,150),bx=12,by=y+2;
 g.fillStyle=D?'#0f172a':'#ffffff';g.strokeStyle=D?PALE:INK;g.lineWidth=2;K.rr(g,bx,by,bw,bh,bh*.3);g.fill();g.stroke();
 const sw=(bw-24)/3,sh=(bh-24)/2,out=[2,4,0].slice(0,knock);
 HELD.forEach((w,i)=>{const r={x:bx+8+(i%3)*(sw+4),y:by+8+Math.floor(i/3)*(sh+8),w:sw-4,h:sh},k=out.indexOf(i);panel(r,k>=0?'bad':'good');
  text(k>=0?(inn[k]||'?'):w,r.x+r.w/2,r.y+r.h/2-(A.narrow?7:9),r.w,A.narrow?12:15,k>=0?(D?'#fca5a5':BAD):null)});
 text(`${6-knock} of 6 words kept`,bx+bw*.62,by+bh+8,bw*.7,A.narrow?14:16,knock?(D?'#fca5a5':BAD):(D?'#86efac':OK));
 const s=Math.min(y+h-(by+bh)-8,A.narrow?170:190),cx=bx+bw*.18,head=K.child(g,cx,y+h,s,knock?-1:1);
 g.fillStyle=D?'#0f172a':'#ffffff';g.strokeStyle=D?PALE:INK;g.lineWidth=2;[[.2,5],[.5,7],[.8,9]].forEach(([t,r])=>{const px=cx+(bx+bw*.16-cx)*t,py=head.y+(by+bh+4-head.y)*t;g.beginPath();g.arc(px,py,r,0,7);g.fill();g.stroke()});
 const ss=Math.min(80,A.W*.17,bh*.7),sx=Math.min(A.W-ss/2-12,bx+bw+(A.W-bx-bw)/2),sy=by+bh/2;K.source(g,sx,sy,ss,kind,D);
 if(knock){g.strokeStyle=D?'#fca5a5':BAD;g.lineWidth=2.5;g.setLineDash([6,5]);g.beginPath();g.moveTo(sx-ss/2-4,sy);g.lineTo(bx+bw+14,sy);g.stroke();g.setLineDash([]);
  g.fillStyle=D?'#fca5a5':BAD;g.beginPath();g.moveTo(bx+bw+3,sy);g.lineTo(bx+bw+15,sy-7);g.lineTo(bx+bw+15,sy+7);g.fill()}return{sx,sy,ss}}
function tiles(list,y,state,tap){const n=list.length,cols=A.narrow&&n>3?3:n,gap=8,w=(A.W-20-gap*(cols-1))/cols,rows=Math.ceil(n/cols),h=Math.min(64,(A.H-y-10)/rows-gap);
 list.forEach((t,i)=>{const r={x:10+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h};panel(r,state(i));text(t,r.x+r.w/2,r.y+r.h/2-(K.lines(A.ctx,t,r.w-8,`800 ${A.narrow?12:15}${FONT}`).length*(A.narrow?15:18))/2+2,r.w,A.narrow?12:15);hits.push({...r,tap:()=>tap(i),snd:i})})}
const SCENE={
 try(y){const s=SOUNDS[S.snd]||SOUNDS[0],room=A.narrow?146:88,src=desk(y,A.H-y-room-34,s[4],s[2],s[3]);S.src=src;
  tiles(SOUNDS.map(x=>(S.tried[SOUNDS.indexOf(x)]?'\u2713 ':'')+x[0]),A.H-room,i=>i===S.snd?'sel':S.tried[i]?'good':'',play)},
 ignore(y){const room=A.narrow?70:66;const off=S.off;desk(y,A.H-y-room-34,off?'notes':'song',off?0:3,['baby','dance','tonight']);
  tiles(['Try hard to ignore it','Turn the words off'],A.H-room,i=>i===0&&S.ignored?'bad':i===1&&S.off?'good':S.bad==='off'&&i===1?'bad':'',i=>i?wordsOff():ignore())},
 sort(y){cards(y,SORTS,SBINS)},jobs(y){cards(y,JOBS,JBINS)},
 fix(y){const D=DESKS[Math.min(S.d,DESKS.length-1)],g=A.ctx,room=A.narrow?3*62:3*52;const t=text(`${D.job}. ${D.say}`,A.W/2,y,A.W-30,A.narrow?14:17,night()?'#93c5fd':PICK);
  const h=A.H-y-t-room-20,s=Math.min(h*.95,A.narrow?190:150);K.child(g,A.W*.3,y+t+h,s,S.d>=DESKS.length?1:-1);K.source(g,A.W*.7,y+t+h-s*.45,Math.min(70,s*.55),D.snd,night());
  DESKS.forEach((_,j)=>{const done=j<S.d;g.fillStyle=done?OK:(night()?'#334155':'#cbd5e1');g.beginPath();g.arc(A.W-24-(2-j)*22,y+t+12,8,0,7);g.fill()});
  if(S.d>=DESKS.length)return;const top=A.H-room;D.opts.forEach(([o],j)=>{const r={x:10,y:top+j*(room/3),w:A.W-20,h:room/3-8};panel(r,S.bad===j?'bad':'');text(o,r.x+r.w/2,r.y+r.h/2-(A.narrow?8:9),r.w,A.narrow?13:16);hits.push({...r,tap:()=>fix(j)})})}};
function cards(y,L,B){const bh=Math.min(A.narrow?120:96,(A.H-y)*.26),cols=3,gap=8,cw=(A.W-20-gap*2)/cols,ch=Math.min(A.narrow?118:96,(A.H-y-bh-30)/2-gap);
 B.forEach((label,b)=>{const r={x:10+b*((A.W-30)/2+10),y:A.H-bh-8,w:(A.W-30)/2,h:bh};panel(r,drag&&inside(drag,r)?'sel':'');const n=L.filter((_,i)=>S.bin[i]===b).length;
  text(label+(n?` (${n})`:''),r.x+r.w/2,r.y+10,r.w,A.narrow?13:15);hits.push({...r,bin:b,tap:()=>file(S.sel!=null?S.sel:nextCard(),b)})});
 L.forEach(([t],i)=>{if(S.bin[i]!=null)return;let r={x:10+(i%cols)*(cw+gap),y:y+4+Math.floor(i/cols)*(ch+gap),w:cw,h:ch};const home=r;
  if(drag&&drag.i===i)r={...r,x:drag.x-r.w/2,y:drag.y-r.h/2};panel(r,S.bad===i?'bad':S.sel===i?'sel':'');text(t,r.x+r.w/2,r.y+r.h/2-(A.narrow?14:16),r.w,A.narrow?13:15);if(!drag)hits.push({...home,card:i})})}
const GOAL={try:()=>Object.keys(S.tried).length===SOUNDS.length,ignore:()=>!!S.off,sort:()=>A.step===2&&nextCard()<0,jobs:()=>A.step===3&&nextCard()<0,fix:()=>S.d>=DESKS.length};
const ASK={try:()=>`Try every sound (${Object.keys(S.tried).length} of ${SOUNDS.length})`,ignore:()=>'Can you ignore the song?',sort:()=>'Does the sound have words?',jobs:()=>'Does the job use words?',fix:()=>`Fix desk ${Math.min(S.d+1,3)} of 3`};
function paint(){const g=A.ctx,k=SCENES[A.step];hits=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=header('Challenge: words in the background',1);desk(y,A.H-y-40,'song',3,['baby','dance','tonight']);return}
 const won=GOAL[k]();SCENE[k](header(won?DONE[A.step]:ASK[k](),won));A.fx.draw(g)}
/* ---------- pointer: drag a sound card onto the speaker or a card into a box, or tap ---------- */
function down(p){const z=[...hits].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.card!=null||(SCENES[A.step]==='try'&&z.snd!=null)){drag={i:z.card,s:SCENES[A.step]==='try'?z.snd:null,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}if(z.tap)z.tap();return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const still=Math.hypot(p.x-d.x0,p.y-d.y0)<=12;
 if(d.s!=null){const src=S.src;if(still||(src&&Math.hypot(p.x-src.sx,p.y-src.sy)<src.ss))return play(d.s);A.redraw();return}
 if(still){S.sel=d.i;return tell(`"${SET()[d.i][0]}": now tap a box.`,false)}const z=hits.find(r=>r.bin!=null&&inside(p,r));if(z)file(d.i,z.bin);else A.redraw()}
/* ---------- a button for every action ---------- */
function buttons(){if(!pad)return;pad.innerHTML='';const k=SCENES[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(k==='try')SOUNDS.forEach((s,i)=>add(`Play: ${s[0]}`,()=>play(i)));
 if(k==='ignore'){add('Try hard to ignore it',ignore);add('Turn the words off',wordsOff)}
 if(k==='sort'||k==='jobs'){const i=S.sel!=null?S.sel:nextCard();if(i>=0)BINS().forEach((b,n)=>add(`${SET()[i][0]}: ${b}`,()=>file(i,n)))}
 if(k==='fix'&&DESKS[S.d])DESKS[S.d].opts.forEach(([o],j)=>add(o,()=>fix(j)))}
/* ---------- challenge ---------- */
function ask(){round++;const Q=ASKS[round%ASKS.length],all=[[Q.a,'ok'],...Q.o],turn=(round+2)%3,opts=all.slice(turn).concat(all.slice(0,turn));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),right=t==='ok';if(right)A.win();else A.sound.miss();
 const line=right?`Yes: ${a}.`:slip(t);fb.innerHTML=(right?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function reset(){run++;drag=null;for(const k in S)delete S[k];Object.assign(S,{snd:0,tried:{},ignored:0,off:0,bin:{},sel:null,d:0,bad:null,note:null,wrong:false,src:null,check:()=>{}})}
function enter(i){reset();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENES[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function auto(i,acts,ms){STEPS[i].go();const r0=run;acts.forEach((f,n)=>setTimeout(()=>{if(r0===run)f()},(n+1)*ms))}
const STEPS=[
{h:'Sounds in your head',p:INTRO[0],predict:{q:'You are learning spellings. Which gets in the way more?',opts:['A loud fan humming','A quiet song with words'],ans:1},task:'Try all five sounds',
 show:()=>auto(0,[()=>play(1),()=>play(3),()=>play(2),()=>play(4),()=>play(0)],550),go:()=>enter(0)},
{h:'Can you ignore it?',p:INTRO[1],predict:{q:'If you try very hard not to listen to the song, will its words still get in?',opts:['No, ignoring stops them','Yes, they still get in'],ans:1},task:'Try ignoring, then turn the words off',
 show:()=>auto(1,[()=>ignore(),()=>wordsOff()],800),go:()=>enter(1)},
{h:'Words or no words?',p:INTRO[2],predict:{q:'Your favourite song is on. Does liking it stop its words getting in the way?',opts:['Yes, it helps me focus','No'],ans:1},task:'Sort all six sounds',
 show:()=>auto(2,[()=>file(1,1),()=>file(1,0),()=>file(0,1),()=>file(2,0),()=>file(3,1),()=>file(4,0),()=>file(5,1)],450),go:()=>enter(2)},
{h:'Which jobs use words?',p:INTRO[3],task:'Sort all six jobs',
 show:()=>auto(3,[()=>file(4,1),()=>file(0,0),()=>file(1,1),()=>file(2,0),()=>file(3,1),()=>file(4,0),()=>file(5,1)],450),go:()=>enter(3)},
{h:'Fix the desk',p:INTRO[4],task:'Fix all three desks',show:()=>auto(4,[()=>fix(2),()=>fix(0),()=>fix(1),()=>fix(0),()=>fix(0)],650),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.5,draw:paint,onStep:X=>{chal.hidden=X.step!==5;pad.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Background sound lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
