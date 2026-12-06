/* Flagship – Double letters at the end: off, bell, kiss and buzz (English, Phonics & Word Reading, ages 4-6). Five
   scenes and a challenge: count the sounds in bell, kiss, off and buzz and see one sound button (a bar) under ff, ll,
   ss or zz; finish hill, dress, fizz and cliff with a double letter after one vowel letter; finish leaf, wheel and roof
   with one letter after two vowel letters (glass still takes ss); meet the rule breakers bus and yes beside doll and
   puff; and find Sam's three spelling slips (bel, fiz, buss). Not flagdgraph (sh, ch, th, ck, ph, wh), flagmidsnd
   (hearing the middle vowel) or flaglastsnd. Words, pictures and sound buttons: floss_art.js. */
(()=>{const F=FFKIT,{COUNT,ENDS,TWOS,BREAKS,LIST,VOWELS,ASKS,INTRO,ALT,DONE,INK,PALE,OK,BAD,RULE,PICK,VOW,FONT}=F;
/* the coach line for a wrong challenge answer */
function coach(tag){let m=F.SLIP[tag]||'Count the vowel letters just before the end sound: one vowel letter means a double letter.';
 if(tag==='letters')m='Count sounds, not letters. The two s\u2019s at the end of kiss make one sound: k-i-ss.';
 if(tag==='single')m='Bell has one vowel letter, e, before the l sound, so it ends with two l\u2019s: bell.';
 if(tag==='twovow')m='Two vowel letters, e and a, come before the f, so leaf needs just one f.';
 return m}
VIS.reg('flagfloss',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,gen=0,drag=null,zones=[];const S={};
const SCENE=['count','end','two','break','fix','quiz'],SETS={end:ENDS,two:TWOS,break:BREAKS};
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txt=()=>dk()?PALE:INK,vowCol=()=>dk()?'#fdba74':VOW;
const full=W=>W.stem+(W.dbl?W.one+W.one:W.one),vows=W=>[...W.stem].filter(ch=>VOWELS.includes(ch));
/* every action: speak it, describe the canvas, redraw, test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: how many sounds? ---------- */
function countPick(n){const W=COUNT[S.ci];if(!W)return;const right=W.g.length,two=W.g.find(x=>x.length===2);
 if(n!==right){if(n===W.w.length)return say(`${W.w} has ${W.w.length} letters but ${right} sounds: ${W.g.join('-')}. The two ${two[0]}\u2019s make one sound.`,true);
  return say(`Say it slowly: ${W.g.join('-')}. That is ${right} sounds, and ${two} is one of them.`,true)}
 S.counted.push(W);S.ci++;say(`Yes! ${W.g.join('-')}: ${right} sounds. ${two} is two letters for one sound.`)}
/* ---------- scenes 2-4: one letter or two at the end? ---------- */
function finish(dbl){const set=SETS[SCENE[A.step]],W=set&&set[S.wi];if(!W)return;const v=vows(W),word=full(W),pair=W.one+W.one;
 if(dbl!==W.dbl){if(W.dbl)return say(`Count the vowel letters in ${W.stem}: just one, ${v[0]}. After one vowel letter the end sound is ${pair}: ${word}.`,true);
  if(W.brk)return say(`${word} is a rule breaker! It ends with just one ${W.one}, even after one vowel letter. Learn it as a tricky word.`,true);
  return say(`${W.stem} has two vowel letters, ${v.join(' and ')}. After two vowel letters, use just one ${W.one}: ${word}.`,true)}
 S.filled.push(W);S.wi++;S.pop={a:0};A.tween(S.pop,{a:1},420,'out');
 say(W.dbl?`Yes! One vowel letter, ${v[0]}, so ${pair}: ${word}.`:W.brk?`Yes! ${word} breaks the rule: one ${W.one}.`:`Yes! Two vowel letters, so one ${W.one}: ${word}.`)}
/* ---------- scene 5: Sam's list ---------- */
function check(i){const R=LIST[i];if(!R||S.fixed[i])return;S.tapped=i;
 if(!R.fix)return say(`${R.s} is spelt right: ${R.why}. Look for a word Sam got wrong.`,true);
 S.fixed[i]=true;say(`Sam wrote ${R.s}. It should be ${R.fix}: ${R.why}.`)}
/* ---------- drawing ---------- */
function card(z,mood,r){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 F.path(g,z.x,z.y,z.w,z.h,r||14);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function note(t,y){const g=A.ctx,px=A.narrow?17:21,f=`800 ${px}${FONT}`;F.wrap(g,t,A.W-30,f).forEach((r,i)=>text(r,A.W/2,y+i*(px+5),px,dk()?'#86efac':OK))}
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=F.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');F.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+14;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,lines=F.wrap(g,S.msg,A.W-32,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?(D?'#fca5a5':BAD):(D?'#86efac':OK);lines.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=lines.length*(px+3)+6}
 return y}
/* a strip of finished words along the top: sound buttons (count) or coloured vowel letters (fill scenes) */
function strip(y,list,kind){if(!list.length)return y;const g=A.ctx,cw=(A.W-20)/4,px=A.narrow?22:28;
 list.forEach((W,i)=>{const word=kind==='count'?W.w:full(W);g.font=`800 ${px}${FONT}`;const w=g.measureText(word).width,x=10+i*cw+(cw-w)/2;
  const b=F.letters(g,word,x,y+px*.6,px,txt(),kind==='count'?null:vowCol());if(kind==='count')F.buttons(g,b,W.g,y+px*1.35,dk()?'#93c5fd':PICK,px)});
 return y+px*1.9}
/* the finished words, big, two to a row: sound buttons (count) or vowel letters coloured and the ending underlined */
function grid(y,list,kind){const g=A.ctx,cw=(A.W-30)/2,rows=Math.ceil(list.length/2),ch=Math.min(130,(A.H-y-70)/rows),px=Math.min(A.narrow?44:58,ch*.42);
 list.forEach((W,i)=>{const z={x:10+(i%2)*(cw+10),y:y+Math.floor(i/2)*(ch+10),w:cw,h:ch},word=kind==='count'?W.w:full(W),wy=z.y+ch*.42;card(z,'ok');
  let fs=px;g.font=`800 ${fs}${FONT}`;const ww=g.measureText(word).width;if(ww>cw-24)fs=px*(cw-24)/ww;g.font=`800 ${fs}${FONT}`;const b=F.letters(g,word,z.x+(cw-g.measureText(word).width)/2,wy,fs,txt(),kind==='count'?null:vowCol());
  if(kind==='count')F.buttons(g,b,W.g,wy+fs*.78,dk()?'#93c5fd':PICK,fs);else{const n=W.dbl?2:1,a=b[b.length-n],e=b[b.length-1];line(a.x,wy+fs*.62,e.x+e.w,wy+fs*.62,dk()?'#86efac':OK,4)}});
 return y+rows*(ch+10)+8}
const DRAW={
 count(y){const g=A.ctx,W=COUNT[S.ci];if(COUNT[S.ci])y=strip(y,S.counted,'count');const th=Math.min(76,(A.H-y)*.2),ty=A.H-th-10;
  if(!W){const yy=grid(y,S.counted,'count');note('Two letters the same: one sound',yy+20);return}
  const s=Math.min(A.W*.34,(ty-y)*.42),px=Math.min(A.narrow?60:76,A.W/5.5);F.pic(g,W.pic,A.W/2,y+s*.55,s,dk());
  g.font=`800 ${px}${FONT}`;const w=g.measureText(W.w).width;F.letters(g,W.w,(A.W-w)/2,y+s*1.2+px*.7,px,txt());
  const tw=(A.W-40)/3;[2,3,4].forEach((n,i)=>{const z={x:10+i*(tw+10),y:ty,w:tw,h:th};card(z,'');text(`${n} sounds`,z.x+tw/2,ty+th/2,A.narrow?18:22);zones.push({...z,n})})},
 fill(y){const g=A.ctx,k=SCENE[A.step],set=SETS[k],W=set[S.wi];if(set[S.wi])y=strip(y,S.filled,'fill');const th=Math.min(86,(A.H-y)*.22),ty=A.H-th-10;
  if(!W){const yy=grid(y,S.filled,'fill');note(k==='break'?'Bus and yes break the rule.':'One vowel letter: write two. Two vowel letters: write one.',yy+20);return}
  const s=Math.min(A.W*.32,(ty-y)*.4),px=Math.min(A.narrow?58:74,A.W/5.6);F.pic(g,W.pic,A.W/2,y+s*.55,s,dk());
  g.font=`800 ${px}${FONT}`;const sw=g.measureText(W.stem).width,gw=px*1.25,x0=(A.W-sw-gw-8)/2,wy=y+s*1.2+px*.7;
  F.letters(g,W.stem,x0,wy,px,txt(),vowCol());const slot={x:x0+sw+8,y:wy-px*.62,w:gw,h:px*1.24};
  g.save();g.setLineDash([6,5]);g.strokeStyle=drag&&inside(drag,slot)?PICK:RULE;g.lineWidth=3;F.path(g,slot.x,slot.y,slot.w,slot.h,10);g.stroke();g.restore();zones.push({...slot,slot:1});
  const tw=Math.min(150,(A.W-40)/2),order=S.wi%2?[true,false]:[false,true];
  order.forEach((dbl,i)=>{if(drag&&drag.dbl===dbl)return;const z={x:A.W/2+(i?10:-10-tw),y:ty,w:tw,h:th};card(z,'');text(dbl?W.one+W.one:W.one,z.x+tw/2,ty+th/2,A.narrow?36:42,txt());zones.push({...z,dbl})});
  if(drag){const z={x:drag.x-tw/2,y:drag.y-th/2,w:tw,h:th};card(z,'on');text(drag.dbl?W.one+W.one:W.one,drag.x,drag.y,A.narrow?36:42,txt())}},
 fix(y){const g=A.ctx,D=dk(),rh=Math.min(74,(A.H-y-20)/LIST.length),px=Math.min(A.narrow?32:40,rh*.55),pw=A.W-20;
  g.fillStyle=D?'#fefce8':'#fffbeb';g.fillRect(10,y,pw,rh*LIST.length+10);
  LIST.forEach((R,i)=>{const ry=y+5+i*rh,z={x:10,y:ry,w:pw,h:rh};line(10,ry+rh,10+pw,ry+rh,'#93c5fd',1.5);
   if(S.tapped===i&&!S.fixed[i]){g.fillStyle='rgba(185,28,28,.14)';g.fillRect(z.x,z.y,z.w,z.h)}
   text(R.s,40,ry+rh/2,px,INK,'left',700);
   if(S.fixed[i]){g.font=`700 ${px}${FONT}`;const w=g.measureText(R.s).width;line(36,ry+rh/2,44+w,ry+rh/2,BAD,3);text('\u2192 '+R.fix,60+w,ry+rh/2,px,OK,'left',800)}
   zones.push({...z,row:i})})}};
DRAW.end=DRAW.two=DRAW.break=DRAW.fill;
function line(x1,y1,x2,y2,col,w){const g=A.ctx;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
const OVER={count:()=>S.ci>=COUNT.length,end:()=>S.wi>=ENDS.length,two:()=>S.wi>=TWOS.length,break:()=>S.wi>=BREAKS.length,fix:()=>LIST.every((R,i)=>!R.fix||S.fixed[i])};
function ask(k){if(k==='count')return`How many sounds are in ${COUNT[S.ci].w}?`;if(k==='fix')return'Tap each word Sam got wrong.';
 const W=SETS[k][S.wi];return`Finish the word: ${W.stem} and one ${W.one}, or two?`}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: double letters at the end',1),s=Math.min(A.W*.26,(A.H-y)*.5);['bell','bee','puff'].forEach((p,i)=>F.pic(g,p,A.W*(.2+i*.3),y+(A.H-y)*.45,s,dk()));return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: drag a letter tile into the gap, or tap ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.dbl!=null){drag={dbl:z.dbl,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}
 if(z.n)countPick(z.n);else if(z.row!=null)check(z.row);return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;A.redraw();const slot=zones.find(r=>r.slot);
 if(Math.hypot(p.x-d.x0,p.y-d.y0)<=12||inside(p,slot))finish(d.dbl);else say('Drop the tile in the dashed gap at the end of the word.',true)}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='count'&&COUNT[S.ci])[2,3,4].forEach(n=>b(`${n} sounds`,()=>countPick(n)));
 const set=SETS[k];if(set&&set[S.wi]){const W=set[S.wi];b(`One ${W.one}: ${W.stem+W.one}`,()=>finish(false));b(`Two: ${W.stem+W.one+W.one}`,()=>finish(true))}
 if(k==='fix')LIST.forEach((R,i)=>{if(!S.fixed[i])b(`Check ${R.s}`,()=>check(i))})}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;drag=null;for(const k in S)delete S[k];Object.assign(S,{ci:0,counted:[],wi:0,filled:[],fixed:{},tapped:null,pop:null,msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Two letters, one sound',p:INTRO[0],predict:{q:'How many sounds are in bell?',opts:['4: one for each letter','3: b-e-ll'],ans:1},task:'Count the sounds in all four words',
 show:()=>demo(0,[()=>countPick(4),()=>countPick(3),()=>countPick(3),()=>countPick(2),()=>countPick(3)],700),go:()=>open(0)},
{h:'After one vowel letter',p:INTRO[1],predict:{q:'Sam spells hill. How does it end?',opts:['With one l: hil','With two l\u2019s: hill'],ans:1},task:'Finish all four words',
 show:()=>demo(1,[()=>finish(false),()=>finish(true),()=>finish(true),()=>finish(true),()=>finish(true)],700),go:()=>open(1)},
{h:'Two vowel letters',p:INTRO[2],predict:{q:'Now spell wheel. How does it end?',opts:['With two l\u2019s: wheell','With one l: wheel'],ans:1},task:'Finish all four words',
 show:()=>demo(2,[()=>finish(true),()=>finish(false),()=>finish(true),()=>finish(false),()=>finish(false)],700),go:()=>open(2)},
{h:'Rule breakers',p:INTRO[3],predict:{q:'Bus ends with an s sound after one vowel letter. How is it spelt?',opts:['buss','bus'],ans:1},task:'Finish all four words',
 show:()=>demo(3,[()=>finish(true),()=>finish(false),()=>finish(true),()=>finish(false),()=>finish(true)],700),go:()=>open(3)},
{h:'Fix Sam\u2019s list',p:INTRO[4],task:'Find all three words Sam got wrong',show:()=>demo(4,[()=>check(1),()=>check(0),()=>check(2),()=>check(3)],750),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.6,draw,onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Double letters lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});buttons()}}).start()})})();
