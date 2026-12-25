/* Flagship - nk words: bank, pink and sunk (English phonics, ages 4-6). Sound buttons show n saying ng before k;
   learners swap an end letter (sing / sink), build word families, read and match drawings, and delete the extra g
   from "heard" spellings. */
(()=>{
const FAM="system-ui,-apple-system,'Segoe UI',sans-serif";
const LIGHT={page:'#f6fbff',text:'#14233a',dim:'#43536d',line:'#4d5f80',tile:'#ffffff',hot:'#fff0b8',hotLine:'#7a5300',yes:'#0d6a43',no:'#98310f',pic:'#1f5fa8',pink:'#d63384',wood:'#8a5a2b'};
const NIGHT={page:'#111723',text:'#eef4ff',dim:'#bccae2',line:'#93a6cb',tile:'#1d2638',hot:'#4a3b08',hotLine:'#ffd766',yes:'#74e3ae',no:'#ffb093',pic:'#8cc2ff',pink:'#ff85c0',wood:'#d9a066'};
const SOUNDS=[['pink',['p','i','n','k']],['bank',['b','a','n','k']],['sunk',['s','u','n','k']]];
const SWAP=[['sink','si','n','k','Wash your hands in the ___.'],['ring','ri','n','g','A ___ goes on your finger.'],['wink','wi','n','k','Shut one eye to ___.'],['bank','ba','n','k','Money is kept safe in a ___.']];
const BUILD=[['pink','p','ink'],['tank','t','ank'],['trunk','tr','unk'],['honk','h','onk']];
const ENDS=['ink','ank','onk','unk'];
const READ=[['drink',['drink','sink','tank']],['trunk',['bank','trunk','ring']],['wink',['pink','ring','wink']],['bank',['bank','tank','drink']]];
const LOOKS={drink:'a cup with a straw',sink:'a basin with a tap',tank:'a glass box with a fish in it',bank:'a building with tall posts',trunk:'the thick stem of a tree',ring:'a round band with a jewel',pink:'a splash of colour',wink:'a face with one eye shut'};
const FIX=[['pink','pingk'],['bank','bangk'],['sink','singk']];
const TED=[['Pink has two sounds at the end: ng and then k.',true,'You can hear ng, then a k click.'],
['I spell sunk as s-u-n-g-k.',false,'Before k we write only n for the ng sound: sunk.'],
['Sing and sink are the same word.',false,'Sink has a k sound at the end. Sing does not.'],
['The n in bank sounds like the n in net.',false,'In bank, the n says ng, like in ring.']];
const QS=[{q:'Which word is spelled right?',a:'pink',o:[['pingk','extra'],['pik','nothing']]},
{q:'You sit in a boat. Oh no, it goes under the water! It has ___.',a:'sunk',o:[['sung','gee'],['suk','nothing']]},
{q:'How many sounds are in the word tank?',a:'4',o:[['3','one'],['5','many']]},
{q:'A goose says this.',a:'honk',o:[['hongk','extra'],['hong','gee']]}];
VIS.reg('flagnk',box=>{box.fig.classList.add('young');
let A,tray,test,spots=[],round=-1;let M={};
const C=()=>A.col.dark?NIGHT:LIGHT;
const px=()=>A.narrow?17:20;
function tell(words,bad){M.msg=words;M.bad=!!bad;A.sound[bad?'miss':'tick']();box.say(words);A.cv.setAttribute('aria-label',words);keys();A.redraw();finish()}
function finish(){const n=A.step,q=PAGES[n];if(!q||!q.goal||A.isDone||!q.goal())return;if(q.predict&&A.pred[n]==null)return;A.done(q.yay+A.reveal(n))}
function wipe(){M={at:0,tap:0,msg:'',bad:false,fly:null,grab:null}}
/* sound buttons */
function press(j){if(A.step!==0||M.at>=SOUNDS.length)return;const[w,s]=SOUNDS[M.at];
if(j!==M.tap)return tell('Start at the left and tap each sound in order.',true);M.tap++;
if(M.tap<s.length)return tell(j===2?'Here n says ng, like in ring.':'Sound: '+s[j]+'.');
M.at++;M.tap=0;tell('k! Blend them: '+w+'. Four sounds.'+(M.at<SOUNDS.length?' Next word.':' All done!'))}
/* sing or sink */
function end(l){if(A.step!==1||M.at>=SWAP.length)return;const[w,a,n,z]=SWAP[M.at];
if(l===z){M.at++;return tell('Yes, '+w+'. '+(z==='k'?'You hear ng and then k.':'ng makes one sound, with no k click.')+(M.at<SWAP.length?' Next word.':''))}
tell(l==='g'?'That says '+a+n+'g. This word ends with a k click: '+w+'.':'That says '+a+n+'k. This word has no k click: '+w+'.',true)}
/* word families */
function family(e){if(A.step!==2||M.at>=BUILD.length)return;const[w,start,fin]=BUILD[M.at];
if(e===fin){M.at++;return tell('Yes: '+start+' and '+fin+' makes '+w+'.')}
tell(start+e+' is not the word in the picture. Say '+w+' slowly. Which sound comes before ng?',true)}
function choose(name){if(A.step!==3||M.at>=READ.length)return;const[w]=READ[M.at];
if(name===w){M.at++;return tell('Yes, you read '+w+'.')}
tell('That picture is a '+name+'. Sound out the word again, one sound at a time.',true)}
function rub(j){if(A.step!==4||M.at>=FIX.length)return;const[right,wrong]=FIX[M.at];
if(wrong[j]==='g'){M.at++;return tell('Yes! '+right+'. The n already says ng, so no g is needed.')}
tell(wrong[j]==='n'?'Keep the n. It is the letter that says ng here.':wrong[j]==='k'?'Keep the k. You can hear it click.':'That letter has its own sound. Find the letter you cannot hear.',true)}
function judge(v){if(A.step!==5||M.at>=TED.length)return;const[,ok,because]=TED[M.at];if(v!==ok)return tell('Say the word slowly and listen again. '+because,true);M.at++;tell((ok?'Right. ':'Yes, Ted is not right. ')+because+(M.at<TED.length?' Next one.':''))}
/* drawings */
function pic(name,cx,cy,s){const g=A.ctx,c=C();g.save();g.translate(cx,cy);g.scale(s/100,s/100);g.lineWidth=6;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c.pic;g.fillStyle=c.pic;
const path=(pts,close)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath()};
const dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},ring=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
if(name==='pink'){g.fillStyle=c.pink;dot(0,0,32);[[-34,-20,11],[32,-26,9],[30,28,13],[-28,30,8]].forEach(a=>dot(...a))}
if(name==='sink'){path([[-42,4],[42,4],[30,38],[-30,38]],true);g.stroke();path([[0,4],[0,-32],[22,-32],[22,-20]]);g.stroke();dot(22,-8,4)}
if(name==='ring'){g.strokeStyle=c.wood;g.lineWidth=10;ring(0,10,28);path([[0,-38],[13,-24],[0,-12],[-13,-24]],true);g.fill()}
if(name==='wink'){ring(0,0,42);dot(-15,-10,6);path([[8,-10],[24,-10]]);g.stroke();g.beginPath();g.arc(0,6,22,.3,2.84);g.stroke()}
if(name==='bank'){path([[-44,-14],[0,-40],[44,-14]],true);g.fill();[-30,-10,10,30].forEach(x=>g.fillRect(x-5,-8,10,36));g.fillRect(-44,32,88,9)}
if(name==='tank'){g.strokeRect(-42,-28,84,58);path([[-42,-12],[42,-12]]);g.stroke();g.fillStyle=c.wood;g.beginPath();g.ellipse(-4,8,16,10,0,0,7);g.fill();path([[10,8],[24,-2],[24,18]],true);g.fill()}
if(name==='trunk'){g.fillStyle=c.wood;g.fillRect(-18,-34,36,70);path([[-18,36],[-32,42]]);g.stroke();path([[18,36],[32,42]]);g.stroke();g.fillStyle=c.yes;dot(-18,-38,18);dot(18,-38,18)}
if(name==='drink'){path([[-26,-18],[26,-18],[18,40],[-18,40]],true);g.stroke();g.fillRect(-18,6,36,28);path([[6,6],[18,-42],[34,-42]]);g.stroke()}
if(name==='honk'){g.fillStyle=c.tile;g.beginPath();g.ellipse(-8,16,34,22,0,0,7);g.fill();g.stroke();path([[14,6],[20,-26],[32,-30]]);g.stroke();g.fillStyle=c.wood;path([[34,-36],[48,-28],[32,-24]],true);g.fill()}
g.restore()}
/* canvas */
function type(t,x,y,size,col,wt){const g=A.ctx;g.font=(wt||800)+' '+size+'px '+FAM;g.fillStyle=col||C().text;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,y,size,col){const g=A.ctx;g.font='700 '+size+'px '+FAM;const rows=[];let cur='';for(const w of t.split(' ')){if(cur&&g.measureText(cur+' '+w).width>A.W-28){rows.push(cur);cur=w}else cur=cur?cur+' '+w:w}rows.push(cur);rows.forEach((r,i)=>type(r,A.W/2,y+i*(size+7),size,col,700));return y+rows.length*(size+7)}
function card(x,y,w,h,o){const g=A.ctx,c=C();o=o||{};A.paint.rrect(x,y,w,h,14);g.fillStyle=o.on?c.hot:c.tile;g.fill();g.lineWidth=o.on?4:2.5;g.strokeStyle=o.on?c.hotLine:c.line;g.stroke()}
function spot(x,y,w,h,label,run,size){card(x,y,w,h);type(label,x+w/2,y+h/2,size||26);spots.push({x,y,w,h,run})}
function scene(){spots=[];const g=A.ctx,c=C(),n=A.step,W=A.W,H=A.H;g.fillStyle=c.page;g.fillRect(0,0,W,H);let y=24;
const over=t=>type(t,W/2,H*.42,22,c.yes);
if(n===0){if(M.at>=SOUNDS.length)over('You read all 3 words!');else{const[w,s]=SOUNDS[M.at];y=para('Tap each sound, left to right.',y,px());pic(w==='sunk'?'tank':w,W/2,y+60,w==='sunk'?0:90);if(w==='sunk')para('The boat has sunk.',y+56,px(),c.dim);
 const bw=Math.min(84,(W-50)/4),x0=(W-(bw*4+30))/2,by=y+126;s.forEach((l,j)=>{const x=x0+j*(bw+10);card(x,by,bw,bw,{on:j<M.tap});type(l,x+bw/2,by+bw/2,40);g.beginPath();g.arc(x+bw/2,by+bw+16,7,0,7);g.fillStyle=j<M.tap?c.hotLine:c.line;g.fill();spots.push({x,y:by,w:bw,h:bw+28,run:()=>press(j)})})}}
else if(n===1){if(M.at>=SWAP.length)over('All 4 words made!');else{const[w,a,nn,z,clue]=SWAP[M.at];y=para(clue,y,px());pic(w,W/2,y+58,96);const by=y+118;type(a+nn,W/2-36,by+34,48);
 const slot={x:W/2+18,y:by,w:70,h:70};card(slot.x,slot.y,slot.w,slot.h);type('?',slot.x+35,slot.y+35,30,c.dim);
 ['g','k'].forEach((l,j)=>{const hx=W/2-90+j*110,hy=H-92,d=M.grab&&M.grab.l===l?M.grab:null;const x=d?d.x-35:hx,ty=d?d.y-35:hy;card(x,ty,70,70,{on:!!d});type(l,x+35,ty+35,38);spots.push({x:hx,y:hy,w:70,h:70,drag:l,slot,run:()=>end(l)})})}}
else if(n===2){if(M.at>=BUILD.length)over('4 word families built!');else{const[w,start]=BUILD[M.at];y=para('Which end makes the word for the picture?',y,px());pic(w,W/2,y+62,100);type(start+' + ?',W/2,y+142,40);
 ENDS.forEach((e,j)=>{const bw=(W-34)/2,x=12+(j%2)*(bw+10),ey=H-168+Math.floor(j/2)*80;spot(x,ey,bw,70,e,()=>family(e),32)})}}
else if(n===3){if(M.at>=READ.length)over('You read all 4 words!');else{const[w,set]=READ[M.at];y=para('Read the word. Tap its picture.',y,px());type(w,W/2,y+40,52);const bw=(W-40)/3,bh=Math.min(140,H*.3);
 set.forEach((s,j)=>{const x=10+j*(bw+10),by=y+88;card(x,by,bw,bh);pic(s,x+bw/2,by+bh/2,Math.min(92,bw*.85));spots.push({x,y:by,w:bw,h:bh,run:()=>choose(s)})})}}
else if(n===4){if(M.at>=FIX.length)over('All 3 words fixed!');else{const[w,bad]=FIX[M.at];y=para('One letter does not belong. Tap it.',y,px());pic(w,W/2,y+62,100);const bw=Math.min(62,(W-28-32)/5),x0=(W-(bw*5+32))/2,by=y+136;
 [...bad].forEach((l,j)=>spot(x0+j*(bw+8),by,bw,72,l,()=>rub(j),36))}}
else if(n===5){if(M.at>=TED.length)over('You checked Ted!');else{type('Ted says:',W/2,y,16,c.dim,700);para(TED[M.at][0],y+32,px());const bw=(W-30)/2;spot(10,H-90,bw,70,'Ted is right',()=>judge(true),19);spot(20+bw,H-90,bw,70,'Not right',()=>judge(false),19)}}
else para('n before k says ng.',H*.4,24);
if(M.msg&&n<6){const at=n===0?H*.8:n===1?H-148:n===2?H-236:n===3?H*.86:n===4?H*.84:H*.6;para(M.msg,at,15,M.bad?c.no:c.yes)}
A.fx.draw(g)}
/* input */
const under=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const hand={down(p){const z=spots.find(z=>under(p,z));if(!z)return false;M.fly=z;if(z.drag)M.grab={l:z.drag,x:p.x,y:p.y,sx:p.x,sy:p.y};return true},
move(p){if(M.grab){M.grab.x=p.x;M.grab.y=p.y;A.redraw()}},
up(p){const z=M.fly,d=M.grab;M.fly=null;M.grab=null;if(!z||!p)return A.redraw();
 if(d&&Math.hypot(p.x-d.sx,p.y-d.sy)>12){const s=z.slot;return under(p,{x:s.x-24,y:s.y-24,w:s.w+48,h:s.h+48})?end(d.l):A.redraw()}
 if(under(p,z))z.run();else A.redraw()}};
function keys(){if(!tray)return;tray.textContent='';const n=A.step,b=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},tray,t).onclick=f};
if(n===0&&M.at<SOUNDS.length)SOUNDS[M.at][1].forEach((l,j)=>b('Sound '+(j+1)+': '+l,()=>press(j)));
if(n===1&&M.at<SWAP.length)['g','k'].forEach(l=>b('End with '+l,()=>end(l)));
if(n===2&&M.at<BUILD.length)ENDS.forEach(e=>b('Add '+e,()=>family(e)));
if(n===3&&M.at<READ.length)READ[M.at][1].forEach(s=>b('Picture: '+LOOKS[s],()=>choose(s)));
if(n===4&&M.at<FIX.length)[...FIX[M.at][1]].forEach((l,j)=>b('Take out letter '+(j+1)+': '+l,()=>rub(j)));
if(n===5&&M.at<TED.length){b('Ted is right',()=>judge(true));b('Ted is not right',()=>judge(false))}
if(n<6)b('Start again',()=>PAGES[n].go())}
/* challenge */
function help(k){let m='You can hear ng, but before k we write just n. No g is needed.';
if(k==='nothing')m='The ng sound is missing. Write n before the k.';
if(k==='gee')m='Listen to the very end. Is there a k click? Choose the word that matches.';
if(k==='one')m='At the end of tank there are two sounds, ng and k. Count both.';
if(k==='many')m='Count sounds, not extra ones: t, a, ng, k.';
return m}
function ask(){round++;const Q=QS[round%QS.length],opts=[[Q.a,'ok'],...Q.o];for(let i=0;i<(round+1)%3;i++)opts.unshift(opts.pop());
test.textContent='';box.el('b',{},box.el('p',{},test),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},test),fb=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},test);
opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(x=>x.disabled=true);const good=k==='ok',t=good?'Yes: '+Q.a+'.':help(k);good?A.win():A.sound.miss();fb.textContent=(good?'\u2713 ':'\u2717 ')+t+' ';box.el('button',{type:'button',class:'linkish'},fb,'Next question \u2192').onclick=ask;box.say(t)}});
box.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function enter(label){wipe();box.say(label);A.cv.setAttribute('aria-label',label);keys();A.redraw()}
function auto(n,step){PAGES[n].go();let cap=30;const run=()=>{if(A.step!==n||PAGES[n].goal()||cap--<1)return;step();setTimeout(run,105)};setTimeout(run,160)}
const PAGES=[
{h:'Hear the sounds',p:'Tap each sound. Listen for ng, then k.',predict:{q:'How many sounds are in pink?',opts:['3','4'],ans:1},task:'Sound out 3 words',yay:'You sounded out 3 words.',goal:()=>M.at>=SOUNDS.length,step:()=>press(M.tap),label:'Letter cards with a sound button under each. Tap them from left to right.'},
{h:'g or k?',p:'Drag g or k to the end to make the word.',predict:{q:'Which word ends with a k click?',opts:['sing','sink'],ans:1},task:'Make 4 words',yay:'You made 4 words.',goal:()=>M.at>=SWAP.length,step:()=>end(SWAP[M.at][3]),label:'A clue, a drawing, the start of a word, and the letters g and k.'},
{h:'ink, ank, onk, unk',p:'Pick the ending that makes the word.',task:'Build 4 words',yay:'You built 4 words.',goal:()=>M.at>=BUILD.length,step:()=>family(BUILD[M.at][2]),label:'A drawing, the first letters of its name, and four endings.'},
{h:'Read it, find it',p:'Read the word by yourself. Then tap its picture.',task:'Read 4 words',yay:'You read 4 words.',goal:()=>M.at>=READ.length,step:()=>choose(READ[M.at][0]),label:'A word and three drawings. Tap the drawing that matches.'},
{h:'Fix the spelling',p:'Ted wrote what he heard. Take out one letter.',predict:{q:'Which spelling is right?',opts:['bank','bangk'],ans:0},task:'Fix 3 words',yay:'You fixed 3 words.',goal:()=>M.at>=FIX.length,step:()=>rub(FIX[M.at][1].indexOf('g')),label:'A word with one letter too many. Tap the extra letter.'},
{h:'Is Ted right?',p:'Ted talks about nk words. Is he right?',task:'Check 4 things Ted says',yay:'You checked everything Ted said.',goal:()=>M.at>=TED.length,step:()=>judge(TED[M.at][1]),label:'Ted says something about nk words. Is Ted right?'},
{h:'Challenge',p:''}];
PAGES.forEach((q,n)=>{q.go=n===6?()=>{wipe();ask()}:()=>enter(q.label);if(q.task){q.show=()=>auto(n,q.step);q.onPredict=()=>finish()}});
FK.shell(box,{steps:PAGES,ratio:.82,tall:1.5,draw:()=>scene(),onStep:Z=>{test.hidden=Z.step!==6;tray.hidden=Z.step===6;keys()},
init:Z=>{A=Z;wipe();const low=box.el('div',{class:'fl-below'},A.below);tray=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Letter and picture buttons'},low);test=box.el('div',{class:'fl-chal'},A.below);A.gest(hand);keys()}}).start()})})();
