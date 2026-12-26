/* Flagship - High and low sounds: squeaky or deep (Science, ages 4-6).
   Children tap a small bell and a big drum, sort sound pictures into high and low,
   hear that a loud drum is still low, pick the shorter bar for a higher sound,
   order bars from high to low, and check what Ted says about high and low. */
(()=>{
const FAM="system-ui,-apple-system,'Segoe UI',sans-serif";
const DAY={bg:'#fffaf2',ink:'#1d2433',soft:'#4a5568',edge:'#56627a',card:'#ffffff',pick:'#ffe7a3',pickEdge:'#7a5200',good:'#0b6b3a',bad:'#9a3412',high:'#6d28d9',low:'#0f5f8a',gold:'#b7791f',wood:'#8a5a2b'};
const NIGHT={bg:'#121826',ink:'#f2f6ff',soft:'#c3d0e6',edge:'#9aabcc',card:'#1c2538',pick:'#4a3a08',pickEdge:'#ffd766',good:'#7ee2b0',bad:'#ffb08f',high:'#c4b5fd',low:'#7dd3fc',gold:'#f6c453',wood:'#e0aa70'};
/* kind: high or low. word: the sound it makes. */
const THINGS={
 bell:['high','ting!','a small bell'], drum:['low','boom!','a big drum'], bird:['high','tweet!','a small bird'],
 cow:['low','moo!','a cow'], whistle:['high','peeep!','a whistle'], bear:['low','grrr','a big bear'],
 mouse:['high','eek!','a tiny mouse'], tuba:['low','oom-pah','a big tuba']};
const MEET=[['bell','drum'],['bird','cow'],['whistle','bear']];
const SORT=['mouse','drum','bell','tuba','bird','bear'];
const LOUD=[['drum','hard','BOOM!','low and loud'],['bell','soft','ting','high and quiet'],['drum','soft','boom','low and quiet'],['whistle','hard','PEEEP!','high and loud']];
const BARS=[['short',1],['long',3],['middle',2]];
const ORDER=[1,2,3,4];
const TED=[['A big drum hit hard makes a high sound, because it is loud.',false,'Loud is not high. A big drum is loud and low.'],
['A tiny bell tapped gently makes a high sound, even when it is quiet.',true,'Yes. Quiet is not low. A tiny bell is high.'],
['A short bar sounds higher than a long bar.',true,'Yes. Short bars sound higher. Long bars sound lower.'],
['High and low mean the same as loud and quiet.',false,'No. Loud and quiet tell how big the sound is. High and low tell if it is squeaky or deep.']];
const QS=[{q:'A cow says moo in a deep voice. Is the moo high or low?',a:'low',o:[['high','deep'],['loud','loudhigh']]},
{q:'Ted hits a big drum very hard. The sound is loud. Is it high?',a:'No, it is low',o:[['Yes, loud means high','loudhigh'],['It has no sound','none']]},
{q:'Which bar sounds higher?',a:'the short bar',o:[['the long bar','long'],['they sound the same','same']]},
{q:'A tiny mouse squeaks quietly. Is the squeak high or low?',a:'high',o:[['low','quietlow'],['quiet, so it is low','quietlow']]}];
VIS.reg('flaghighlow',box=>{box.fig.classList.add('young');
let A,tray,test,spots=[],round=-1,M={};
const C=()=>A.col.dark?NIGHT:DAY;
const fs=()=>A.narrow?17:20;
function tell(words,bad){M.msg=words;M.bad=!!bad;A.sound[bad?'miss':'tick']();box.say(words);A.cv.setAttribute('aria-label',words);keys();A.redraw();finish()}
function finish(){const n=A.step,q=PAGES[n];if(!q||!q.goal||A.isDone||!q.goal())return;if(q.predict&&A.pred[n]==null)return;A.done(q.yay+A.reveal(n))}
function wipe(){M={at:0,heard:{},pick:null,msg:'',bad:false,fly:null,grab:null,placed:[],hit:null}}
/* step 0: listen to a pair, then say which is high */
function hear(k){if(A.step!==0||M.at>=MEET.length)return;M.heard[k]=true;const t=THINGS[k];
tell(t[2][0].toUpperCase()+t[2].slice(1)+' says '+t[1]+' That sound is '+t[0]+'.')}
function pickHigh(k){if(A.step!==0||M.at>=MEET.length)return;const pair=MEET[M.at];
if(!pair.every(x=>M.heard[x]))return tell('Tap both pictures first and listen to each sound.',true);
if(THINGS[k][0]==='high'){M.at++;M.heard={};return tell('Yes, the '+THINGS[k][2]+' is high. It sounds squeaky.'+(M.at<MEET.length?' Next pair.':''))}
tell('The '+THINGS[k][2]+' says '+THINGS[k][1]+' That is a low, deep sound. Find the squeaky one.',true)}
/* step 1: drag or tap a picture into high or low */
function drop(bin){if(A.step!==1||M.at>=SORT.length)return;const k=SORT[M.at],t=THINGS[k];
if(t[0]===bin){M.at++;return tell('Yes, '+t[2]+' '+t[1]+' goes in '+bin+'.'+(M.at<SORT.length?' Next sound.':''))}
tell(t[2][0].toUpperCase()+t[2].slice(1)+' says '+t[1]+' That is '+t[0]+', not '+bin+'.',true)}
/* step 2: loud or soft, high or low */
function strike(how){if(A.step!==2||M.at>=LOUD.length)return;M.hit=how;const L=LOUD[M.at];
if(how!==L[1])return tell('This time, tap it '+L[1]+'.',true);
tell('You hit the '+THINGS[L[0]][2]+' '+how+'. It says '+L[2]+' Now say if it is high or low.')}
function sayHL(v){if(A.step!==2||M.at>=LOUD.length)return;const L=LOUD[M.at];
if(M.hit!==L[1])return tell('Hit it '+L[1]+' first, then say high or low.',true);
if(v===THINGS[L[0]][0]){M.at++;M.hit=null;return tell('Yes, '+L[3]+'. Loud or quiet does not change high or low.'+(M.at<LOUD.length?' Next one.':''))}
tell('Listen again: '+L[2]+' It is '+L[3]+'. Hitting hard makes it louder, not higher.',true)}
/* step 3: bars */
function bar(len){if(A.step!==3||M.pick)return;M.pick=len;
if(len==='short')return tell('Ting! The short bar sounds high.');
tell(len==='long'?'Bong. The long bar sounds low.':'The middle bar is in between. Try the short bar for the highest sound.',true)}
/* step 4: order bars high to low */
function place(n){if(A.step!==4||M.placed.length>=4)return;const want=M.placed.length+1;
if(M.placed.includes(n))return;
if(n===want){M.placed.push(n);return tell(n===1?'Shortest bar: the highest sound.':n===4?'Longest bar: the lowest sound. All in order!':'Yes, bar '+n+' comes next. It is longer, so it sounds lower.')}
tell(n<want?'That bar is already in the line.':'Start with the shortest bar. It sounds highest. Then pick the next longest.',true)}
function judge(v){if(A.step!==5||M.at>=TED.length)return;const[,ok,why]=TED[M.at];if(v!==ok)return tell('Think: is it about loud, or about high and low? '+why,true);M.at++;tell((ok?'Right. ':'Yes, Ted is not right. ')+why+(M.at<TED.length?' Next one.':''))}
/* drawings */
function thing(kind,cx,cy,s){const g=A.ctx,c=C();g.save();g.translate(cx,cy);g.scale(s/100,s/100);g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c.edge;
if(kind==='bell'){g.fillStyle=c.gold;g.beginPath();g.moveTo(-22,22);g.quadraticCurveTo(-20,-30,0,-32);g.quadraticCurveTo(20,-30,22,22);g.closePath();g.fill();g.stroke();g.fillRect(-28,22,56,8);g.beginPath();g.arc(0,36,6,0,7);g.fill()}
if(kind==='drum'){g.fillStyle=c.low;g.fillRect(-42,-18,84,44);g.strokeRect(-42,-18,84,44);g.fillStyle=c.card;g.beginPath();g.ellipse(0,-18,42,12,0,0,7);g.fill();g.stroke()}
if(kind==='bird'){g.fillStyle=c.high;g.beginPath();g.ellipse(0,4,26,18,0,0,7);g.fill();g.beginPath();g.arc(18,-12,12,0,7);g.fill();g.fillStyle=c.gold;g.beginPath();g.moveTo(28,-14);g.lineTo(42,-8);g.lineTo(28,-4);g.fill()}
if(kind==='cow'){g.fillStyle=c.card;g.strokeStyle=c.edge;g.beginPath();g.ellipse(0,6,40,24,0,0,7);g.fill();g.stroke();g.fillStyle=c.ink;g.beginPath();g.ellipse(-10,2,10,7,0,0,7);g.fill();g.fillStyle=c.card;g.beginPath();g.ellipse(36,-8,14,11,0,0,7);g.fill();g.stroke()}
if(kind==='whistle'){g.fillStyle=c.high;g.beginPath();g.arc(-6,6,20,0,7);g.fill();g.fillRect(8,-6,34,14);g.strokeRect(8,-6,34,14)}
if(kind==='bear'){g.fillStyle=c.wood;g.beginPath();g.arc(0,6,34,0,7);g.fill();g.beginPath();g.arc(-24,-22,12,0,7);g.fill();g.beginPath();g.arc(24,-22,12,0,7);g.fill();g.fillStyle=c.ink;g.beginPath();g.arc(-11,0,4,0,7);g.fill();g.beginPath();g.arc(11,0,4,0,7);g.fill()}
if(kind==='mouse'){g.fillStyle=c.soft;g.beginPath();g.ellipse(0,8,26,16,0,0,7);g.fill();g.beginPath();g.arc(-14,-10,12,0,7);g.fill();g.beginPath();g.arc(12,-12,12,0,7);g.fill();g.strokeStyle=c.soft;g.beginPath();g.moveTo(24,10);g.quadraticCurveTo(46,6,44,-10);g.stroke()}
if(kind==='tuba'){g.strokeStyle=c.gold;g.lineWidth=10;g.beginPath();g.arc(0,8,28,0,7);g.stroke();g.beginPath();g.moveTo(20,-12);g.lineTo(34,-34);g.stroke()}
g.restore()}
function type(t,x,y,size,col,wt){const g=A.ctx;g.font=(wt||800)+' '+size+'px '+FAM;g.fillStyle=col||C().ink;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,y,size,col){const g=A.ctx;g.font='700 '+size+'px '+FAM;const rows=[];let cur='';for(const w of String(t).split(' ')){if(cur&&g.measureText(cur+' '+w).width>A.W-24){rows.push(cur);cur=w}else cur=cur?cur+' '+w:w}rows.push(cur);rows.forEach((r,i)=>type(r,A.W/2,y+i*(size+6),size,col,700));return y+rows.length*(size+6)}
function card(x,y,w,h,on){const g=A.ctx,c=C();A.paint.rrect(x,y,w,h,14);g.fillStyle=on?c.pick:c.card;g.fill();g.lineWidth=on?4:2.5;g.strokeStyle=on?c.pickEdge:c.edge;g.stroke()}
function waves(x,y,high){const g=A.ctx,c=C();g.strokeStyle=high?c.high:c.low;g.lineWidth=4;g.beginPath();const n=high?7:3,w=54;for(let i=0;i<=n*8;i++){const xx=x-w/2+i*(w/(n*8));const yy=y+Math.sin(i/8*Math.PI*2)*(high?7:12);i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}
function scene(){spots=[];const g=A.ctx,c=C(),n=A.step,W=A.W,H=A.H;g.fillStyle=c.bg;g.fillRect(0,0,W,H);let y=22;
const over=t=>type(t,W/2,H*.45,22,c.good);
if(n===0){if(M.at>=MEET.length)over('You found the high sounds!');else{const pair=MEET[M.at];y=para('Tap each picture to hear it. Then tap the high sound.',y,fs());
 const bw=(W-36)/2;pair.forEach((k,j)=>{const x=12+j*(bw+12),by=y+16;card(x,by,bw,Math.min(150,H*.34),!!M.heard[k]);thing(k,x+bw/2,by+52,78);type(THINGS[k][2],x+bw/2,by+108,15,c.soft,700);if(M.heard[k]){type(THINGS[k][1],x+bw/2,by+128,18,THINGS[k][0]==='high'?c.high:c.low)}spots.push({x,y:by,w:bw,h:Math.min(150,H*.34),run:()=>hear(k)})});
 const qy=y+Math.min(150,H*.34)+28;para('Which one is high?',qy,fs());
 pair.forEach((k,j)=>{const x=12+j*(bw+12),by=qy+26;card(x,by,bw,56);type('High: '+THINGS[k][2].replace(/^an? /,''),x+bw/2,by+28,16);spots.push({x,y:by,w:bw,h:56,run:()=>pickHigh(k)})})}}
else if(n===1){if(M.at>=SORT.length)over('All 6 sounds sorted!');else{const k=SORT[M.at];y=para('Drag the picture into high or low. Or tap a box.',y,fs());
 const cw=Math.min(150,W*.42),cx=(W-cw)/2,cy=y+10;const d=M.grab;card(d?d.x-cw/2:cx,d?d.y-50:cy,cw,104,!!d);thing(k,(d?d.x:cx+cw/2),(d?d.y-8:cy+46),70);type(THINGS[k][1],(d?d.x:cx+cw/2),(d?d.y+34:cy+88),18,c.soft);
 spots.push({x:cx,y:cy,w:cw,h:104,drag:k});
 const bw=(W-36)/2,by=H-118;[['high','High'],['low','Low']].forEach((b,j)=>{const x=12+j*(bw+12);card(x,by,bw,96);type(b[1],x+bw/2,by+28,22,b[0]==='high'?c.high:c.low);waves(x+bw/2,by+64,b[0]==='high');spots.push({x,y:by,w:bw,h:96,bin:b[0],run:()=>drop(b[0])})})}}
else if(n===2){if(M.at>=LOUD.length)over('Loud is not the same as high!');else{const L=LOUD[M.at];y=para('Hit '+THINGS[L[0]][2]+' '+L[1]+'. Then say high or low.',y,fs());
 thing(L[0],W/2,y+62,110);if(M.hit)type(L[2],W/2,y+128,26,THINGS[L[0]][0]==='high'?c.high:c.low);
 const bw=(W-36)/2,hy=H-176;['soft','hard'].forEach((h,j)=>{const x=12+j*(bw+12);card(x,hy,bw,58,M.hit===h);type(h==='soft'?'Tap softly':'Hit hard',x+bw/2,hy+29,18);spots.push({x,y:hy,w:bw,h:58,run:()=>strike(h)})});
 ['high','low'].forEach((h,j)=>{const x=12+j*(bw+12),yy=H-104;card(x,yy,bw,62);type(h==='high'?'High':'Low',x+bw/2,yy+31,22,h==='high'?c.high:c.low);spots.push({x,y:yy,w:bw,h:62,run:()=>sayHL(h)})})}}
else if(n===3){y=para('Tap a bar. Which one sounds highest?',y,fs());
 const base=H-150;BARS.forEach((b,j)=>{const h=70+b[1]*36,bw=Math.min(64,(W-60)/3),x=24+j*((W-48)/3)+( (W-48)/3-bw)/2;card(x,base-h,bw,h,M.pick===b[0]);g.fillStyle=b[1]===1?c.high:b[1]===3?c.low:c.gold;g.fillRect(x+10,base-h+12,bw-20,h-24);type(b[0],x+bw/2,base+22,16,c.soft,700);spots.push({x,y:base-h,w:bw,h:h+36,run:()=>bar(b[0])})});
 if(M.pick)waves(W/2,H-78,M.pick==='short')}
else if(n===4){if(M.placed.length>=4)over('High to low, shortest to longest!');else{y=para('Put the bars in order: highest sound first.',y,fs());
 const slotW=(W-40)/4;for(let i=0;i<4;i++){const x=14+i*(slotW+4);card(x,y+8,slotW,54,i<M.placed.length);type(i<M.placed.length?String(M.placed[i]):'?',x+slotW/2,y+35,22,c.soft)}
 para('1 is shortest. 4 is longest.',y+74,15,c.soft);
 [3,1,4,2].forEach((num,j)=>{const h=46+num*22,bw=Math.min(58,(W-50)/4),x=18+j*((W-36)/4),base=H-36;const used=M.placed.includes(num);card(x,base-h,bw,h,used);type(String(num),x+bw/2,base-h/2,24);if(!used)spots.push({x,y:base-h,w:bw,h:h,run:()=>place(num)})})}}
else if(n===5){if(M.at>=TED.length)over('You checked Ted!');else{type('Ted says:',W/2,y,16,c.soft,700);para(TED[M.at][0],y+34,fs());const bw=(W-30)/2;[['Ted is right',true],['Not right',false]].forEach((b,j)=>{const x=10+j*(bw+10);card(x,H-96,bw,70);type(b[0],x+bw/2,H-61,19);spots.push({x,y:H-96,w:bw,h:70,run:()=>judge(b[1])})})}}
else para('High is squeaky. Low is deep.',H*.42,24);
if(M.msg&&n<6){const at=n===1?H*.62:n===2?H*.56:n===3?H*.30:n===4?H*.46:n===5?H*.58:H*.88;para(M.msg,at,15,M.bad?c.bad:c.good)}
A.fx.draw(g)}
const under=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const hand={down(p){const z=spots.find(z=>under(p,z));if(!z)return false;M.fly=z;if(z.drag)M.grab={x:p.x,y:p.y,sx:p.x,sy:p.y};return true},
move(p){if(M.grab){M.grab.x=p.x;M.grab.y=p.y;A.redraw()}},
up(p){const z=M.fly,d=M.grab;M.fly=null;M.grab=null;if(!z||!p)return A.redraw();
 if(d&&Math.hypot(p.x-d.sx,p.y-d.sy)>12){const bin=spots.find(s=>s.bin&&under(p,s));if(bin)drop(bin.bin);return A.redraw()}
 if(z.bin&&under(p,z))return drop(z.bin);
 if(under(p,z)&&z.run)z.run();else A.redraw()}};
function keys(){if(!tray)return;tray.textContent='';const n=A.step,b=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},tray,t).onclick=f};
if(n===0&&M.at<MEET.length){MEET[M.at].forEach(k=>b('Hear '+THINGS[k][2],()=>hear(k)));MEET[M.at].forEach(k=>b('High: '+THINGS[k][2],()=>pickHigh(k)))}
if(n===1&&M.at<SORT.length){b('Put in high',()=>drop('high'));b('Put in low',()=>drop('low'))}
if(n===2&&M.at<LOUD.length){b('Tap softly',()=>strike('soft'));b('Hit hard',()=>strike('hard'));b('High',()=>sayHL('high'));b('Low',()=>sayHL('low'))}
if(n===3&&M.pick!=='short')BARS.forEach(x=>b('Tap the '+x[0]+' bar',()=>bar(x[0])));
if(n===4&&M.placed.length<4)[1,2,3,4].forEach(num=>{if(!M.placed.includes(num))b('Bar '+num,()=>place(num))});
if(n===5&&M.at<TED.length){b('Ted is right',()=>judge(true));b('Ted is not right',()=>judge(false))}
if(n<6)b('Start again',()=>PAGES[n].go())}
function help(k){let m='Listen for squeaky or deep, not for loud or quiet.';
if(k==='deep')m='A deep moo is a low sound. High sounds are squeaky.';
if(k==='loudhigh')m='Hitting hard makes a sound louder. It does not make it higher. A big drum stays low.';
if(k==='long')m='A long bar sounds lower. The short bar sounds higher.';
if(k==='same')m='The bars are different lengths, so they sound different. Short is higher.';
if(k==='quietlow')m='Quiet is not low. A tiny mouse squeaks high, even quietly.';
if(k==='none')m='The drum does make a sound. It is loud and low.';
return m}
function ask(){round++;const Q=QS[round%QS.length],opts=[[Q.a,'ok'],...Q.o];for(let i=0;i<(round+1)%3;i++)opts.unshift(opts.pop());
test.textContent='';box.el('b',{},box.el('p',{},test),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},test),fb=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},test);
opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(x=>x.disabled=true);const good=k==='ok',msg=good?'Yes: '+Q.a+'.':help(k);good?A.win():A.sound.miss();fb.textContent=(good?'\u2713 ':'\u2717 ')+msg+' ';box.el('button',{type:'button',class:'linkish'},fb,'Next question \u2192').onclick=ask;box.say(msg)}});
box.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function enter(label){wipe();box.say(label);A.cv.setAttribute('aria-label',label);keys();A.redraw()}
function auto(n,step){PAGES[n].go();let cap=40;const run=()=>{if(A.step!==n||PAGES[n].goal()||cap--<1)return;step();setTimeout(run,120)};setTimeout(run,160)}
function auto0(){if(M.at>=MEET.length)return;const pair=MEET[M.at];const miss=pair.find(k=>!M.heard[k]);if(miss)hear(miss);else pickHigh(pair.find(k=>THINGS[k][0]==='high'))}
function auto2(){if(M.at>=LOUD.length)return;const L=LOUD[M.at];if(M.hit!==L[1])strike(L[1]);else sayHL(THINGS[L[0]][0])}
function auto3(){bar('short')}
function auto4(){place(M.placed.length+1)}
const PAGES=[
{h:'Hear high and low',p:'Tap both pictures. Then tap the high sound.',predict:{q:'Which sound is high?',opts:['a big drum','a small bell'],ans:1},task:'Find 3 high sounds',yay:'You found 3 high sounds.',goal:()=>M.at>=MEET.length,step:auto0,label:'Two pictures. Tap each to hear it, then choose the high sound.'},
{h:'Sort the sounds',p:'Put each sound in high or low.',predict:{q:'Where does a cow\'s deep moo go?',opts:['High','Low'],ans:1},task:'Sort 6 sounds',yay:'You sorted 6 sounds.',goal:()=>M.at>=SORT.length,step:()=>drop(THINGS[SORT[M.at]][0]),label:'A sound picture and two boxes, high and low.'},
{h:'Loud is not high',p:'Hit it softly or hard. Then say high or low.',task:'Check 4 hits',yay:'You checked 4 hits.',goal:()=>M.at>=LOUD.length,step:auto2,label:'A drum or bell, buttons to hit it softly or hard, and high or low.'},
{h:'Short bar, high sound',p:'Tap each bar. Find the highest sound.',task:'Find the highest bar',yay:'You found the highest bar.',goal:()=>M.pick==='short',step:auto3,label:'Three bars, short, middle and long.'},
{h:'High to low',p:'Order the bars from the highest sound to the lowest.',task:'Order 4 bars',yay:'You ordered 4 bars.',goal:()=>M.placed.length>=4,step:auto4,label:'Four bars of different lengths. Put them from shortest to longest.'},
{h:'Is Ted right?',p:'Ted talks about high and low. Is he right?',task:'Check 4 things Ted says',yay:'You checked everything Ted said.',goal:()=>M.at>=TED.length,step:()=>judge(TED[M.at][1]),label:'Ted says something about high and low sounds. Is Ted right?'},
{h:'Challenge',p:''}];
PAGES.forEach((q,n)=>{q.go=n===6?()=>{wipe();ask()}:()=>enter(q.label);if(q.task){q.show=()=>auto(n,q.step);q.onPredict=()=>finish()}});
FK.shell(box,{steps:PAGES,ratio:.86,tall:1.55,draw:()=>scene(),onStep:Z=>{test.hidden=Z.step!==6;tray.hidden=Z.step===6;keys()},
init:Z=>{A=Z;wipe();const low=box.el('div',{class:'fl-below'},A.below);tray=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Sound buttons'},low);test=box.el('div',{class:'fl-chal'},A.below);A.gest(hand);keys()}}).start()})})();
