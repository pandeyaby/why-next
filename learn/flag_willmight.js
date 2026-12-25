/* Flagship - Will it happen? Will, might or won't (Maths, ages 5-6). A see-through bag of balls, a bag you fill
   yourself, and picture-free day cards sorted into three boxes. Blue balls carry a white stripe so colour is never
   the only clue. */
(()=>{
const F="px system-ui,-apple-system,'Segoe UI',sans-serif";
const INK={bg:['#fffdf7','#14161f'],ink:['#1c1f2b','#f4f5fb'],soft:['#4a5066','#c3c8da'],edge:['#565d75','#9aa2bd'],card:['#ffffff','#20243300'],fill:['#ffffff','#232838'],
btn:['#e8efff','#26335c'],btnE:['#2449a8','#9db6ff'],good:['#0f6b3c','#6fe0a4'],bad:['#9a3412','#ffb48a'],red:['#c62828','#ff7b72'],blue:['#1e4fbf','#7fa8ff'],glass:['#eef4fb','#1d2538']};
const WORDS=[['will','Will'],['might','Might'],['wont',"Won't"]];
const LOOK=[[4,0],[0,4],[2,2]],ONE=[[1,5],[5,1],[0,6],[6,0]];
const MAKE=[['will','Make a bag where red WILL come out.'],['wont',"Make a bag where red WON'T come out."],['might','Make a bag where red MIGHT come out.']];
const DAY=[['A ball you drop will fall down.','will'],['It will rain tomorrow.','might'],['A cat will turn into a bus.','wont'],['You will see a dog today.','might'],['Night will come after this day.','will'],['A stone will sing you a song.','wont']];
const TED=[['The bag has one red ball and lots of blue balls. Red won\u2019t come out.',false,'One red ball is in the bag, so red might come out.'],
['Every ball in the bag is blue. A blue ball will come out.',true,'There is nothing else to pull, so blue will happen.'],
['I got red last time, so I will get red next time.',false,'The ball went back. The bag can still give red or blue, so it is only might.'],
['There are no red balls. I might get red if I wish hard.',false,"Wishing does not change the bag. With no red balls, red won't come out."]];
const QS=[{q:'A bag has 3 green balls and nothing else. Will you pull a green ball?',a:'Will',o:[['Might','sure'],["Won't",'sure']]},
{q:'A bag has 1 gold ball and 9 white balls. Will you pull the gold ball?',a:'Might',o:[["Won't",'rare'],['Will','hope']]},
{q:'A bag has 5 white balls. Will you pull a black ball?',a:"Won't",o:[['Might','none'],['Will','none']]},
{q:'A bag has 2 red and 2 blue balls. You pull one. Which word fits red?',a:'Might',o:[['Will','hope'],["Won't",'some']]}];
const truth=(r,b)=>b===0&&r>0?'will':r===0?'wont':'might';
const why=(r,b)=>r===0?'there are no red balls in the bag':b===0?'every ball in the bag is red':'there are red balls and blue balls in the bag';
VIS.reg('flagwillmight',host=>{host.fig.classList.add('young');
let A,pad,quiz,hits=[],turn=-1;let S={};
const hue=k=>INK[k][A.col.dark?1:0];
const G=()=>A.ctx;
function say(msg,miss){S.note=msg;S.miss=!!miss;A.sound[miss?'miss':'pop']();host.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();verify()}
function verify(){const i=A.step,L=LEVELS[i];if(L&&L.done&&!A.isDone&&L.done()&&(!L.predict||A.pred[i]!=null))A.done(L.cheer+A.reveal(i))}
function reset(){S={n:0,note:'',miss:false,r:0,b:0,out:null,seen:{},pulls:0,card:0,drag:null,held:null};}
/* ---- answering about a bag ---- */
function bagNow(){return A.step===0?LOOK[S.n]:A.step===4?ONE[S.n]:null}
function answer(w){const bag=bagNow();if(!bag)return;const[r,b]=bag,t=truth(r,b);
if(w===t){S.n++;S.out=null;return say('Yes. It '+(t==='wont'?"won't":t)+' be red, because '+why(r,b)+'.'+(bagNow()?' Look at the next bag.':' All done!'))}
if(t==='might')return say(w==='wont'?'Look again. There is a red ball in there, so red can come out. That is might.':'Look again. There are blue balls too, so red is not sure. That is might.',true);
say('Look at every ball. '+why(r,b).charAt(0).toUpperCase()+why(r,b).slice(1)+'.',true)}
/* ---- pulling ---- */
function pull(){if(A.step!==1)return;const red=Math.random()<.75;S.out=red?'r':'b';S.seen[S.out]=true;S.pulls++;
say('Pull '+S.pulls+': '+(S.out==='r'?'red':'blue')+'. The ball goes back in the bag.')}
/* ---- filling a bag ---- */
function put(c){if(A.step!==2||S.n>=MAKE.length)return;if(S.r+S.b>=6)return say('The bag is full. Tap a ball in the bag to take it out.',true);S[c]++;say('In the bag: '+S.r+' red and '+S.b+' blue.')}
function take(c){if(A.step!==2||!S[c])return;S[c]--;say('In the bag: '+S.r+' red and '+S.b+' blue.')}
function testBag(){if(A.step!==2||S.n>=MAKE.length)return;if(!(S.r+S.b))return say('The bag is empty. Put some balls in.',true);
const want=MAKE[S.n][0],got=truth(S.r,S.b);
if(got!==want){const m={will:'For will, every ball must be red. Take the blue balls out.',wont:"For won't, there must be no red balls at all.",might:'For might, you need at least one red and at least one blue.'};return say(m[want],true)}
S.n++;S.r=0;S.b=0;say('Yes, that bag works.'+(S.n<MAKE.length?' Now try the next one.':' All three made!'))}
/* ---- day cards ---- */
function sortCard(w){if(A.step!==3||S.card>=DAY.length)return;const[t,a]=DAY[S.card];
if(w===a){S.card++;return say('Yes. '+(a==='will'?'That will happen.':a==='wont'?"That won't happen.":'That might happen, or it might not.'))}
say(a==='might'?'Think about other days. Sometimes it happens and sometimes it does not.':a==='will'?'Can you think of a time it did not happen? No. It happens every time.':'Could that ever really happen? No, not even once.',true)}
function ted(v){if(A.step!==5||S.n>=TED.length)return;const[,ok,w]=TED[S.n];if(v===ok){S.n++;return say((v?'Right. ':'Yes, Ted is not right. ')+w+(S.n<TED.length?' Next one.':''))}say('Think again. '+w,true)}
/* ---- picture ---- */
function lines(t,w,px){G().font='700 '+px+F;const out=[''];t.split(' ').forEach(x=>{const k=out.length-1,n=out[k]?out[k]+' '+x:x;if(!out[k]||G().measureText(n).width<=w)out[k]=n;else out.push(x)});return out}
function write(t,y,px,col,w){const L=lines(t,w||A.W-28,px);L.forEach((l,i)=>{const k=G();k.font='700 '+px+F;k.fillStyle=col||hue('ink');k.textAlign='center';k.textBaseline='middle';k.fillText(l,A.W/2,y+i*(px+6))});return y+L.length*(px+6)}
function slab(x,y,w,h,fill,edge){const k=G();A.paint.rrect(x,y,w,h,16);k.fillStyle=fill;k.fill();k.lineWidth=2.5;k.strokeStyle=edge;k.stroke()}
function ball(x,y,r,c){const k=G();k.beginPath();k.arc(x,y,r,0,7);k.fillStyle=hue(c==='r'?'red':'blue');k.fill();if(c==='b'){k.fillStyle=hue('bg');k.fillRect(x-r*.8,y-r*.16,r*1.6,r*.32)}}
function key(x,y,w,h,label,zone){slab(x,y,w,h,hue('btn'),hue('btnE'));const k=G();k.font='800 '+(A.narrow?18:21)+F;k.fillStyle=hue('ink');k.textAlign='center';k.textBaseline='middle';k.fillText(label,x+w/2,y+h/2);hits.push(Object.assign({x,y,w,h},zone))}
function bag(y,h,r,b,tag){const w=Math.min(250,A.W-60),x=(A.W-w)/2;slab(x,y,w,h,hue('glass'),hue('edge'));const k=G();k.fillStyle=hue('edge');k.fillRect(x+w*.3,y-8,w*.4,9);
const all=[];for(let i=0;i<r;i++)all.push('r');for(let i=0;i<b;i++)all.push('b');const per=3,rad=Math.min(26,w/8,h/5.2);
all.forEach((c,i)=>{const row=Math.floor(i/per),inRow=Math.min(per,all.length-row*per),bx=x+w/2+(i%per-(inRow-1)/2)*(rad*2+14),by=y+h-rad-14-row*(rad*2+10);ball(bx,by,rad,c);if(tag)hits.push({k:'take',c,x:bx-rad-5,y:by-rad-5,w:rad*2+10,h:rad*2+10})});
return{x,y,w,h}}
function three(kind){const w=(A.W-40)/3;WORDS.forEach(([v,t],i)=>key(10+i*(w+10),A.H-84,w,68,t,{k:kind,v}))}
function paint(){hits=[];const k=G(),i=A.step;k.fillStyle=hue('bg');k.fillRect(0,0,A.W,A.H);const px=A.narrow?17:20;let y=24;
if(i===0||i===4){const b=bagNow();if(!b)return write('Every bag checked!',A.H/2,24,hue('good'));y=write('Bag '+(S.n+1)+'. You pull one ball. Will it be red?',y,px);bag(y+14,A.H*.36,b[0],b[1]);three('ans')}
else if(i===1){y=write('3 red balls and 1 blue ball. Tap the bag to pull one.',y,px);const z=bag(y+14,A.H*.34,3,1);hits.push(Object.assign({k:'pull'},z));
 if(S.out){y=z.y+z.h+36;ball(A.W/2,y,24,S.out);write(S.out==='r'?'You got red.':'You got blue.',y+44,px)}
 write('Pulls so far: '+S.pulls,A.H-22,16,hue('soft'))}
else if(i===2){if(S.n>=MAKE.length)return write('You made all three bags!',A.H/2,22,hue('good'));y=write(MAKE[S.n][1],y,px);bag(y+14,A.H*.32,S.r,S.b,true);
 const ty=A.H-150;[['r','Red ball'],['b','Blue ball']].forEach(([c,t],j)=>{const w=(A.W-30)/2,x=10+j*(w+10);slab(x,ty,w,60,hue('fill'),hue('edge'));ball(x+30,ty+30,18,c);k.font='800 17'+F;k.fillStyle=hue('ink');k.textAlign='left';k.textBaseline='middle';k.fillText(t,x+56,ty+30);hits.push({k:'tray',c,x,y:ty,w,h:60})});
 key(10,A.H-76,A.W-20,62,'Check my bag',{k:'test'})}
else if(i===3){if(S.card>=DAY.length)return write('All the cards are sorted!',A.H/2,22,hue('good'));y=write('Drag the card to a word.',y,px);const h=Math.max(96,A.H*.24),d=S.drag;
 const cx=16+(d?d.x-d.x0:0),cy=y+14+(d?d.y-d.y0:0);three('box');slab(cx,cy,A.W-32,h,hue('fill'),hue('btnE'));const L=lines(DAY[S.card][0],A.W-64,px+1);L.forEach((l,j)=>{k.font='800 '+(px+1)+F;k.fillStyle=hue('ink');k.textAlign='center';k.fillText(l,cx+(A.W-32)/2,cy+h/2+(j-(L.length-1)/2)*(px+8))});hits.push({k:'card',x:cx,y:cy,w:A.W-32,h})}
else if(i===5){if(S.n>=TED.length)return write('You checked Ted!',A.H/2,24,hue('good'));y=write('Ted says:',y,16,hue('soft'));write(TED[S.n][0],y+18,px);const w=(A.W-30)/2;key(10,A.H-84,w,68,'Ted is right',{k:'ted',v:true});key(20+w,A.H-84,w,68,'Not right',{k:'ted',v:false})}
else write('Will, might or won\u2019t?',A.H/2,24);
if(S.note&&i<6&&i!==1){const ny=i===2?A.H-196:i===5?A.H*.52:A.H-150;if(i!==3||S.card<DAY.length){const L=lines(S.note,A.W-28,15).slice(0,3);write(L.join(' '),ny-(L.length-2)*10,15,hue(S.miss?'bad':'good'))}}
A.fx.draw(k)}
/* ---- touch ---- */
const at=p=>hits.slice().reverse().find(z=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h);
function act(z){if(z.k==='ans')answer(z.v);else if(z.k==='pull')pull();else if(z.k==='tray')put(z.c);else if(z.k==='take')take(z.c);else if(z.k==='test')testBag();else if(z.k==='box')sortCard(z.v);else if(z.k==='ted')ted(z.v)}
const touch={down(p){const z=at(p);if(!z)return false;S.held=z;if(z.k==='card')S.drag={x0:p.x,y0:p.y,x:p.x,y:p.y};return true},
move(p){if(S.drag){S.drag.x=p.x;S.drag.y=p.y;A.redraw()}},
up(p){const z=S.held,d=S.drag;S.held=null;S.drag=null;if(!z||!p)return A.redraw();if(d){const t=hits.find(h=>h.k==='box'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h);return t?sortCard(t.v):A.redraw()}
 if(at(p)===z)act(z)}};
function buttons(){if(!pad)return;pad.textContent='';const i=A.step,add=(t,f)=>{host.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
if((i===0||i===4)&&bagNow())WORDS.forEach(([v,t])=>add(t,()=>answer(v)));
if(i===1)add('Pull a ball',pull);
if(i===2&&S.n<MAKE.length){add('Put in a red ball',()=>put('r'));add('Put in a blue ball',()=>put('b'));add('Take out a red ball',()=>take('r'));add('Take out a blue ball',()=>take('b'));add('Check my bag',testBag)}
if(i===3&&S.card<DAY.length)WORDS.forEach(([v,t])=>add(t,()=>sortCard(v)));
if(i===5&&S.n<TED.length){add('Ted is right',()=>ted(true));add('Ted is not right',()=>ted(false))}
if(i<6)add('Start again',()=>LEVELS[i].go())}
/* ---- challenge ---- */
function slip(tag){let m='Look at the bag. There is only one kind of ball, so you are sure what comes out.';
if(tag==='rare')m='Rare is not the same as never. One gold ball is in the bag, so it might come out.';
if(tag==='hope')m='You cannot be sure. Another colour is in the bag too.';
if(tag==='none')m='There is no black ball in the bag. Wishing cannot put one there.';
if(tag==='some')m='There are red balls in the bag, so red can come out.';
return m}
function quizNext(){turn++;const Q=QS[turn%QS.length],list=[[Q.a,'ok'],...Q.o];list.push(...list.splice(0,turn%3));
quiz.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose a word"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
list.forEach(([t,tag])=>{host.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),t).onclick=()=>{quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const ok=tag==='ok',t=ok?'Yes: '+Q.a+'.':slip(tag);ok?A.win():A.sound.miss();const f=quiz.querySelector('.fl-fb');f.textContent=(ok?'\u2713 ':'\u2717 ')+t+' ';host.el('button',{type:'button',class:'linkish'},f,'Next question \u2192').onclick=quizNext;host.say(t)}});
A.cv.setAttribute('aria-label','Challenge: '+Q.q);host.say('Challenge: '+Q.q);A.redraw()}
function open(i,label){reset();A.cv.setAttribute('aria-label',label);host.say(label);buttons();A.redraw()}
function play(i){LEVELS[i].go();let left=40;const tick=()=>{if(A.step!==i||A.isDone||left--<1)return;const L=LEVELS[i];if(L.done())return;L.move();setTimeout(tick,110)};setTimeout(tick,140)}
const LEVELS=[
{h:'Look in the bag',p:'Look at every ball. Say will, might or won\u2019t.',predict:{q:'A bag has only red balls. Will you pull a red one?',opts:['Will','Might'],ans:0},task:'Choose the word for 3 bags',cheer:'You looked in all 3 bags.',done:()=>S.n>=LOOK.length,move:()=>answer(truth(...LOOK[S.n])),go:()=>open(0,'A see-through bag of balls. Choose will, might or won\u2019t for a red ball.')},
{h:'Pull and see',p:'Pull a ball. It goes back. Pull again.',predict:{q:'3 red balls and 1 blue ball. Can the blue one come out?',opts:['No, there are more red','Yes, it might'],ans:1},task:'Pull until you have seen red and blue',cheer:'Both colours came out, so each one might happen.',done:()=>S.seen.r&&S.seen.b,move:pull,go:()=>open(1,'A bag with 3 red balls and 1 blue striped ball. Pull one ball at a time.')},
{h:'Make the bag',p:'Put balls in the bag to make each word true.',task:'Make a will bag, a won\u2019t bag and a might bag',cheer:'You made all three kinds of bag.',done:()=>S.n>=MAKE.length,move:()=>{const w=MAKE[S.n][0];S.r=w==='wont'?0:2;S.b=w==='will'?0:2;testBag()},go:()=>open(2,'An empty bag. Put red and blue striped balls in it.')},
{h:'In our day',p:'Read the card with a grown-up. Drag it to Will, Might or Won\u2019t.',task:'Sort 6 cards',cheer:'All 6 cards are sorted.',done:()=>S.card>=DAY.length,move:()=>sortCard(DAY[S.card][1]),go:()=>open(3,'Cards about your day. Sort each one into will, might or won\u2019t.')},
{h:'Only one red',p:'Count the red balls. Even one can make a difference.',predict:{q:'1 red ball and 5 blue balls. Is it won\u2019t for red?',opts:['No, it is might','Yes, it is won\u2019t'],ans:0},task:'Choose the word for 4 bags',cheer:'You checked all 4 bags.',done:()=>S.n>=ONE.length,move:()=>answer(truth(...ONE[S.n])),go:()=>open(4,'Bags with one red ball, one blue ball, or one colour. Choose a word.')},
{h:'Is Ted right?',p:'Ted says things about will, might and won\u2019t. Check him.',task:'Check 4 things Ted says',cheer:'You checked everything Ted said.',done:()=>S.n>=TED.length,move:()=>ted(TED[S.n][1]),go:()=>open(5,'Ted says something. Is Ted right?')},
{h:'Challenge',p:'',go:()=>{reset();quizNext()}}];
LEVELS.forEach((L,i)=>{if(L.task){L.show=()=>play(i);L.onPredict=()=>verify()}});
FK.shell(host,{steps:LEVELS,ratio:.82,tall:1.5,draw:()=>paint(),onStep:Z=>{quiz.hidden=Z.step!==6;pad.hidden=Z.step===6;buttons()},
init:Z=>{A=Z;reset();const under=host.el('div',{class:'fl-below'},A.below);pad=host.el('div',{class:'fl-ctl',role:'group','aria-label':'Word buttons'},under);quiz=host.el('div',{class:'fl-chal'},A.below);A.gest(touch);buttons()}}).start()})})();
