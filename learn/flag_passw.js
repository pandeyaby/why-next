/* Flagship – Strong passwords: three random words (Personal & Social, ages 8-9).
   Five scenes with big targets: tap Mo's four passwords and watch Guess-Bot (a guessing program) crack the common
   one, the pet-and-year one and the swapped one, but not three random words; drag password cards into easy or hard
   to guess; tap word tiles to build three random words while a counter multiplies by 1,000 per word (Mo's own
   name, pet and team are refused with a reason); drag people and messages into can know it or keep it secret; and
   give each account the same or its own password, then hack the game account to see which locks open.
   Every drag or tap has a button twin. Data and sources: passw_art.js. */
(()=>{const {PAL,FONT,TESTS,GUESS,SIDES,BANK,WHO,BOXES,ACCTS,HEAD,TELL,WON,QS,slipFor}=PWKIT;
VIS.reg('flagpassw',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qk=-1,epoch=0,lift=null,zones=[];const P={};
const PARTS=['robot','sort','build','who','leak','chal'];
const hue=k=>PAL[k][A.col.dark?1:0],X=()=>A.ctx,hit=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const big=n=>n.toLocaleString('en-GB');
/* show the result in the banner, read it out, label the canvas, and re-check the task */
function note(text,oops){P.msg=text;P.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(text);A.cv.setAttribute('aria-label',text);keys();A.redraw();P.check()}
/* scene 1: Guess-Bot tests one of Mo's passwords */
function test(i){P.tested[i]=1;P.last=i;const t=TESTS[i];note(`${t[0]}: ${t[3]}`,false)}
/* scenes 2 and 4: the card on top goes into a box */
function file(deck,key,b){const k=deck[P[key]];if(!k)return;let m;
 if(b===k[1]){P[key]++;P.wrongBox=null;return note(`Yes. ${k[0]}: ${k[2]}`)}
 P.wrongBox=b;m=`Not quite. ${k[2]}`;note(m,true)}
/* scene 3: add a word from the bank */
function addWord(i){if(P.words.length>=3)return;const w=BANK[i];let m;
 if(w[1]){P.badWord=i;m=`${w[1]} Pick a random word instead.`;return note(m,true)}
 if(P.words.includes(i)){m=`${w[0]} is already in. Pick a different word.`;return note(m,true)}
 P.words.push(i);P.badWord=null;const n=P.words.length;
 note(n===3?`${pw()}: three random words. Up to ${big(1000**3)} tries for Guess-Bot.`:`${pw()}: ${n} random word${n>1?'s':''}. Up to ${big(1000**n)} tries. Add ${3-n} more.`)}
function clearWords(){P.words=[];P.badWord=null;note('Start again: tap three random words.')}
const pw=()=>P.words.map(i=>BANK[i][0]).join('')||'…';
/* scene 5: same or own password, then the hack */
function toggle(a){if(a===0)return;P.own[a]=!P.own[a];P.leaked=0;note(`${ACCTS[a]} now uses ${P.own[a]?'its own password':'the same password as Game'}.`)}
function hack(){P.leaked=1;P.hacks++;const open=ACCTS.filter((_,a)=>a&&!P.own[a]);let m;
 if(open.length&&P.own[1])return note(`Game is hacked. Guess-Bot tries the same password on the others: ${open.join(' and ')} opened. Email stayed locked.`);
 if(open.length){m=`Game is hacked. Guess-Bot tries that same password everywhere: ${open.join(' and ')} opened too! Give Email its own password.`;return note(m,true)}
 note('Game is hacked, but Email and School each have their own password. They stay locked.')}
/* drawing helpers */
function panel(r,fill,edge,w,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||16);X().fillStyle=fill;X().fill();X().strokeStyle=edge;X().lineWidth=w||2;X().stroke()}
function say(t,x,y,px,col,align,weight){const k=X();k.font=`${weight||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=align||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=X();k.font=`700 ${px}${FONT}`;const rows=[];for(const s of t.split(' ')){const n=rows.length;if(n&&k.measureText(rows[n-1]+' '+s).width<=w)rows[n-1]+=' '+s;else rows.push(s)}return rows}
function fitText(t,x,y,w,px,col){let s=px;const k=X();k.font=`800 ${s}${FONT}`;while(s>12&&k.measureText(t).width>w){s--;k.font=`800 ${s}${FONT}`}say(t,x,y,s,col,'center',800)}
function banner(t,won){const px=A.narrow?17:19,rows=wrap(t,A.W-40,px),h=rows.length*(px+7)+16;panel({x:8,y:6,w:A.W-16,h},won?hue('safebg'):hue('card'),won?hue('safe'):hue('line'),won?3:1.5,14);
 rows.forEach((l,i)=>say(l,22,15+i*(px+7)+px/2,px,null,'left',800));let y=h+12;
 if(P.msg&&!won){const m=wrap(P.msg,A.W-36,px-2).slice(0,3);m.forEach((l,i)=>say(l,18,y+i*(px+3)+px/2,px-2,P.oops?hue('risk'):hue('safe'),'left',700));y+=m.length*(px+3)+8}return y}
function grid(n,cols,top,bottom,maxH){const gap=10,rows=Math.ceil(n/cols),w=(A.W-20-gap*(cols-1))/cols,h=Math.min(maxH,(bottom-top-gap*(rows-1))/rows);
 return Array.from({length:n},(_,i)=>({x:10+(i%cols)*(w+gap),y:top+Math.floor(i/cols)*(h+gap),w,h}))}
/* a card with its words, on top of two boxes */
function deckScene(y,deck,key,names){const k=deck[P[key]],cardH=A.narrow?96:90;
 if(k){const w=Math.min(380,A.W*.9),r={x:A.W/2-w/2,y:y+2,w,h:cardH};if(lift){r.x=lift.x-w/2;r.y=lift.y-cardH/2}
  panel(r,hue('card'),hue('key'),4,18);wrap(k[0],w-28,A.narrow?17:18).slice(0,3).forEach((l,i,a)=>say(l,r.x+w/2,r.y+cardH/2+(i-(a.length-1)/2)*22,A.narrow?17:18,null,'center',800));if(!lift)zones.push({...r,card:1})}
 const top=y+(k?cardH+16:4);grid(2,2,top,A.H-10,k?(A.narrow?150:170):A.H).forEach((r,b)=>{const wrong=P.wrongBox===b,good=key==='gi'&&b===1;
  panel(r,wrong?hue('riskbg'):good?hue('safebg'):hue('keybg'),wrong?hue('risk'):good?hue('safe'):hue('key'),wrong?4:3);say(key==='gi'?(b?'\u{1F512}':'\u{1F513}'):(b?'\u{1F92B}':'\u{1F46A}'),r.x+r.w/2,r.y+32,30);
  wrap(names[b],r.w-16,A.narrow?16:18).slice(0,2).forEach((l,i,a)=>say(l,r.x+r.w/2,(k?r.y+r.h*.62:r.y+72)+(i-(a.length-1)/2)*22,A.narrow?16:18,wrong?hue('risk'):null,'center',800));
  const filed=deck.slice(0,P[key]).filter(d=>d[1]===b);if(k){if(filed.length)say('\u2713'.repeat(filed.length),r.x+r.w/2,r.y+r.h-14,15,hue('safe'))}
  else{let ly=r.y+104;filed.forEach(d=>{wrap(d[0],r.w-16,14).slice(0,3).forEach(l=>{say(l,r.x+r.w/2,ly,14,hue('soft'),'center',700);ly+=18});ly+=6})}zones.push({...r,box:b})})}
const PAINT={
 robot(y){say('\u{1F916} Guess-Bot',A.W/2,y+14,A.narrow?17:19,hue('bot'),'center',800);grid(4,2,y+34,A.H-10,150).forEach((r,i)=>{const t=TESTS[i],done=P.tested[i],safe=t[1];
  panel(r,done?(safe?hue('safebg'):hue('riskbg')):hue('card'),P.last===i?hue('key'):done?(safe?hue('safe'):hue('risk')):hue('line'),P.last===i?4:2.5);
  say(done?(safe?'\u{1F512}':'\u{1F513}'):'\u{1F511}',r.x+r.w/2,r.y+r.h*.28,30);fitText(t[0],r.x+r.w/2,r.y+r.h*.56,r.w-16,A.narrow?17:20);
  say(done?t[2]:'Tap to test',r.x+r.w/2,r.y+r.h*.8,A.narrow?14:16,done?(safe?hue('safe'):hue('risk')):hue('soft'),'center',800);zones.push({...r,test:i})})},
 sort(y){deckScene(y,GUESS,'gi',SIDES)},
 build(y){const line={x:10,y:y+2,w:A.W-20,h:58};panel(line,hue('card'),hue('key'),3,14);fitText(pw(),A.W/2,line.y+29,line.w-24,A.narrow?20:24,hue('key'));
  const n=P.words.length,bar={x:10,y:y+70,w:A.W-20,h:22};panel(bar,hue('card'),hue('line'),1.5,11);if(n)panel({...bar,w:Math.max(22,bar.w*n/3)},hue('safe'),hue('safe'),1,11);
  say(n?`Up to ${big(1000**n)} tries`:'No words yet',A.W/2,bar.y+38,A.narrow?16:18,null,'center',800);
  const tiles=grid(10,A.narrow?3:5,y+124,A.H-10,64);BANK.forEach((w,i)=>{const r=tiles[i],used=P.words.includes(i),bad=P.badWord===i;
   panel(r,used?hue('safebg'):bad?hue('riskbg'):hue('card'),used?hue('safe'):bad?hue('risk'):hue('key'),used||bad?4:2.5,14);say(w[0],r.x+r.w/2,r.y+r.h/2,A.narrow?17:19,bad?hue('risk'):null,'center',800);zones.push({...r,word:i})});
  const r=tiles[9];panel(r,hue('keybg'),hue('line'),2,14);say('\u21BA Start again',r.x+r.w/2,r.y+r.h/2,A.narrow?15:17,null,'center',800);zones.push({...r,clear:1})},
 who(y){deckScene(y,WHO,'wi',BOXES)},
 leak(y){const cards=grid(3,A.narrow?1:3,y+2,A.H-84,A.narrow?92:190);ACCTS.forEach((name,a)=>{const r=cards[a],open=P.leaked&&(a===0||!P.own[a]);
   panel(r,P.leaked?(open?hue('riskbg'):hue('safebg')):hue('card'),P.leaked?(open?hue('risk'):hue('safe')):hue('line'),3);
   const row=A.narrow;say(P.leaked?(open?'\u{1F513}':'\u{1F512}'):'\u{1F510}',row?r.x+34:r.x+r.w/2,row?r.y+r.h/2:r.y+34,30);say(name,row?r.x+62:r.x+r.w/2,row?r.y+r.h/2:r.y+74,A.narrow?18:20,null,row?'left':'center',800);
   const chip={x:row?r.x+r.w*.44:r.x+10,y:row?r.y+(r.h-44)/2:r.y+r.h-58,w:row?r.w*.56-10:r.w-20,h:44};
   panel(chip,a===0?hue('card'):P.own[a]?hue('safebg'):hue('keybg'),a===0?hue('line'):P.own[a]?hue('safe'):hue('key'),2,12);fitText(a===0?'Game password':P.own[a]?'Own password':'Same as Game',chip.x+chip.w/2,chip.y+22,chip.w-14,A.narrow?15:16);if(a)zones.push({...chip,acct:a})});
  const b={x:A.W/2-Math.min(170,A.W*.45),y:A.H-70,w:Math.min(340,A.W*.9),h:58};panel(b,hue('riskbg'),hue('risk'),3,16);say('\u26A0\uFE0F Game gets hacked',b.x+b.w/2,b.y+29,A.narrow?18:20,hue('risk'),'center',800);zones.push({...b,hack:1})}};
const FINISHED={robot:()=>TESTS.every((_,i)=>P.tested[i]),sort:()=>P.gi>=GUESS.length,build:()=>P.words.length===3,who:()=>P.wi>=WHO.length,leak:()=>!!(P.leaked&&P.own[1])};
function draw(){const part=PARTS[A.step];zones=[];X().fillStyle=hue('bg');X().fillRect(0,0,A.W,A.H);
 if(part==='chal'){const y=banner('Challenge: three random words, kept secret, different for important accounts.',1);say('\u{1F512}',A.W/2,y+(A.H-y)/2,70);return}
 const won=FINISHED[part]();PAINT[part](banner(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(X())}
/* pointer: tap a tile, or lift the card on top and drop it on a box */
function down(p){const z=[...zones].reverse().find(q=>hit(p,q));if(!z)return false;if(z.card){lift={x:p.x,y:p.y};return true}act(z);return false}
function act(z){const part=PARTS[A.step];if(z.test!=null)test(z.test);else if(z.box!=null)part==='sort'?file(GUESS,'gi',z.box):file(WHO,'wi',z.box);
 else if(z.word!=null)addWord(z.word);else if(z.clear)clearWords();else if(z.acct!=null)toggle(z.acct);else if(z.hack)hack()}
function move(p){if(lift){lift.x=p.x;lift.y=p.y;A.redraw()}}
function up(){if(!lift)return;const at=lift;lift=null;const z=zones.find(q=>q.box!=null&&hit(at,q));if(z)act(z);else A.redraw()}
/* buttons for everything the canvas does */
function keys(){if(!ctl)return;ctl.innerHTML='';const part=PARTS[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(part==='robot')TESTS.forEach((t,i)=>b(`Test ${t[0]}`,()=>test(i)));
 if(part==='sort'&&!FINISHED.sort())SIDES.forEach((n,i)=>b(`Put it in ${n}`,()=>file(GUESS,'gi',i)));
 if(part==='build'){if(P.words.length<3)BANK.forEach((w,i)=>{if(!P.words.includes(i))b(`Add ${w[0]}`,()=>addWord(i))});b('Start again',clearWords)}
 if(part==='who'&&!FINISHED.who())BOXES.forEach((n,i)=>b(`Put it in ${n}`,()=>file(WHO,'wi',i)));
 if(part==='leak'){[1,2].forEach(a=>b(`${ACCTS[a]}: ${P.own[a]?'use the same as Game':'give it its own password'}`,()=>toggle(a)));b('Game gets hacked',hack)}}
/* challenge */
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],shown=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');shown.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>answer(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function answer(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',line=ok?`Yes: ${a}.`:slipFor(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* steps */
function fresh(){epoch++;lift=null;for(const k in P)delete P[k];Object.assign(P,{tested:{},last:null,gi:0,wi:0,wrongBox:null,words:[],badWord:null,own:{},leaked:0,hacks:0,msg:null,oops:false,check:()=>{}})}
function begin(i){fresh();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const part=PARTS[i];
 P.check=()=>{if(A.step===i&&!A.isDone&&FINISHED[part]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};keys();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'Can Guess-Bot get in?',p:'Guess-Bot is a guessing program. It tries the most common passwords first, then facts it can find about you.',
 predict:{q:'Which of Mo\u2019s passwords will Guess-Bot NOT guess?',opts:['P@ssw0rd: it has symbols','LemonRocketSock: three random words'],ans:1},
 task:'Test all four passwords',show:()=>demo(0,[0,1,2,3].map(i=>()=>test(i)),450),go:()=>begin(0)},
{h:'Easy or hard to guess?',p:'Easy to guess: common passwords, facts about you, and swaps like @ for a. Hard to guess: three random words.',
 predict:{q:'Is Pa55word hard to guess because 5 looks like s?',opts:['Yes, the 5s hide it','No, Guess-Bot tries swaps too'],ans:1},
 task:'Sort all six passwords',show:()=>demo(1,[()=>file(GUESS,'gi',1),...GUESS.map(g=>()=>file(GUESS,'gi',g[1]))],420),go:()=>begin(1)},
{h:'Three random words',p:'Pick words that are not about you. If each word can be any of 1,000 words, every word you add multiplies the tries by 1,000.',
 predict:{q:'Mo adds a second random word. Guess-Bot\u2019s tries go from 1,000 to…',opts:['2,000','1,000,000'],ans:1},
 task:'Make a password from three random words',show:()=>demo(2,[()=>addWord(1),()=>addWord(0),()=>addWord(2),()=>addWord(5)],500),go:()=>begin(2)},
{h:'Keep it secret',p:'Your password is like a house key. Only a parent or carer can know it.',task:'Sort all four cards',
 show:()=>demo(3,[()=>file(WHO,'wi',1),...WHO.map(w=>()=>file(WHO,'wi',w[1]))],450),go:()=>begin(3)},
{h:'One for each account',p:'If one password leaks, Guess-Bot tries it on all your other accounts. Important accounts like email need their own.',
 task:'Hack Game, then make Email safe and hack again',show:()=>demo(4,[hack,()=>toggle(1),hack],700),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{fresh();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>P.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.5,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;keys()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Password lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});keys()}}).start()})})();
