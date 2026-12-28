/* Flagship - Sounds right? Try it and see (Learning to Learn, ages 6-7).
   A friend says a claim. The child predicts, taps "Try it" and watches the test: a spoon sinks, two rows match one to one,
   a balance scale tips. Then the child puts the checking steps in order, sorts claims by what the test showed, picks a
   claim to test in a sandbox, and checks what Jo says. Results are drawn as pictures, not measurements. */
(()=>{
const HEAD="Fraunces,Georgia,serif",BODY="Nunito,system-ui,sans-serif";
const DAY={paper:'#fbf5ea',ink:'#2a2118',soft:'#574a3b',line:'#7a6a55',card:'#fffdf8',pick:'#fde9a8',pickLine:'#7a5200',yes:'#1f6b3a',no:'#9a3412',water:'#bcd9e4',metal:'#8a94a3',wood:'#b07a3c',apple:'#c0392b',coin:'#d4a72c'};
const NIGHT={paper:'#1c1712',ink:'#f6eee0',soft:'#d6c8b2',line:'#a8977d',card:'#28211a',pick:'#4a3a08',pickLine:'#ffd766',yes:'#8fdca6',no:'#ffb396',water:'#2c5568',metal:'#c4cad3',wood:'#d9a25f',apple:'#ff7b6b',coin:'#f2cc55'};
/* each claim: words, the test to do, what the test shows, whether the claim holds */
const CLAIMS=[
 {say:'All spoons float.',test:'Put a spoon in water.',shows:'The spoon sinks to the bottom.',holds:false,kind:'spoon'},
 {say:'The long row has more apples.',test:'Match the apples one to one.',shows:'Every apple has a partner. The rows are the same.',holds:false,kind:'rows'},
 {say:'The small stone is heavier than the big apple.',test:'Put them on a balance scale.',shows:'The stone side goes down. The stone is heavier.',holds:true,kind:'scale'}];
const STEPS=['Hear the claim','Say what you think will happen','Try it and see','Say if the claim is right'];
const MIX=[2,0,3,1];
const SORT=[
 {say:'A wooden block floats.',shows:'The block stays on top of the water.',agrees:true},
 {say:'All coins sink.',shows:'One coin sinks. Another coin sinks too.',agrees:true},
 {say:'Big things are always heavy.',shows:'A big balloon is lighter than a small stone.',agrees:false},
 {say:'The tall cup holds more.',shows:'The short, wide cup holds more water.',agrees:false},
 {say:'A magnet pulls every metal.',shows:'The magnet does not pull the gold-coloured coin.',agrees:false},
 {say:'Ice melts faster in a warm room.',shows:'The ice in the warm room melts first.',agrees:true}];
const JO=[['If a claim sounds sure, it must be true.',false,'No. A sure voice can still be wrong. Try it and see.'],
 ['One spoon that sinks shows that not all spoons float.',true,'Yes. One test can show an "all" claim is wrong.'],
 ['If the test does not match the claim, the claim is wrong.',true,'Yes. The test beats the claim.'],
 ['Trying it is cheating. I should just believe my friend.',false,'No. Trying it is how you check. It is not cheating.']];
const ASK=[
 {q:'Ben says, "All balls bounce." What do you do?',good:'Drop some balls and watch',bad:[['Believe Ben, because he sounds sure','sure'],['Say Ben is wrong without trying','guess']]},
 {q:'Mia says all spoons float. You put a spoon in water. It sinks. What now?',good:'The claim is wrong: not all spoons float',bad:[['The claim is right, because Mia said it','said'],['Try again until the spoon floats','again']]},
 {q:'Why do we say what we think before we try it?',good:'So we can compare our idea with what happens',bad:[['So the test comes out the way we want','wish'],['So we do not have to try it','skip']]},
 {q:'A claim says the long row has more. You match them one to one. Nothing is left over.',good:'The rows are the same, so the claim is wrong',bad:[['The long row has more, because it looks longer','looks'],['The claim is right if the row is long','long']]}];
VIS.reg('flagtrysee',box=>{box.fig.classList.add('young');
let A,keys,quiz,hot=[],S={},turn=-1;
const P=()=>A.col.dark?NIGHT:DAY;
const big=()=>A.narrow?17:20;
function reset(){S={k:0,tried:false,seen:[],order:[],note:'',bad:false,pick:null,ran:false}}
function tell(text,bad){S.note=text;S.bad=!!bad;A.sound[bad?'miss':'tick']();box.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();settle()}
function settle(){const n=A.step,pg=BOOK[n];if(!pg||!pg.goal||A.isDone||!pg.goal())return;if(pg.predict&&A.pred[n]==null)return;A.done(pg.yay+A.reveal(n))}
function tryClaim(){const n=A.step;if(n===0){if(S.k>=CLAIMS.length)return;if(!S.tried){S.tried=true;const C=CLAIMS[S.k];return tell(C.shows+' '+(C.holds?'The claim is right.':'The claim is wrong.'),!C.holds)}
  S.seen.push(S.k);S.k++;S.tried=false;return tell(S.k<CLAIMS.length?'Next claim.':'You tested all 3 claims.')}
 if(n===4&&S.pick!=null){S.ran=true;const C=SORT[S.pick];tell(C.shows+' '+(C.agrees?'The test agrees with the claim.':'The test says the claim is wrong.'),!C.agrees)}}
function nextSort(){if(A.step!==2||S.k>=SORT.length)return;S.k++;S.tried=false;tell(S.k<SORT.length?'Next claim.':'You sorted all 6 claims.')}
function judge(agrees){if(A.step!==2||S.k>=SORT.length)return;const C=SORT[S.k];if(!S.tried){S.tried=true;return tell('Test: '+C.shows)}
 if(agrees!==C.agrees)return tell(C.agrees?'Look again. The test matches the claim.':'Look again. The test does not match the claim.',true);
 S.k++;S.tried=false;tell((C.agrees?'Yes, the test agrees.':'Yes, the test says no.')+(S.k<SORT.length?' Next claim.':''))}
function order(i){if(A.step!==1||S.order.includes(i))return;const want=S.order.length;if(i!==want)return tell('Not yet. Next comes: '+STEPS[want]+'.',true);S.order.push(i);tell(S.order.length<4?'Good. What comes next?':'All four, in order.')}
function jo(v){if(A.step!==3||S.k>=JO.length)return;const[,ok,why]=JO[S.k];if(v!==ok)return tell('Think again. '+why,true);S.k++;tell(why)}
function pick(j){if(A.step!==4)return;S.pick=j;S.ran=false;tell('Claim: '+SORT[j].say+' Now try it.')}
function words(t,cx,y,w,sz,col,face){const g=A.ctx;g.font='700 '+sz+'px '+(face||BODY);g.textAlign='center';g.textBaseline='middle';const rows=[];let row='';
 for(const word of String(t).split(' ')){const next=row?row+' '+word:word;if(row&&g.measureText(next).width>w){rows.push(row);row=word}else row=next}rows.push(row);
 g.fillStyle=col||P().ink;rows.forEach((r,i)=>g.fillText(r,cx,y+i*sz*1.28));return rows.length*sz*1.28}
function card(z,fill,edge){const g=A.ctx;A.paint.rrect(z.x,z.y,z.w,z.h,14);g.fillStyle=fill||P().card;g.fill();g.lineWidth=2.5;g.strokeStyle=edge||P().line;g.stroke()}
function button(z,label,run,lit){card(z,lit?P().pick:null,lit?P().pickLine:null);words(label,z.x+z.w/2,z.y+z.h/2,z.w-14,A.narrow?16:18);hot.push({...z,run})}
/* pictures of each test */
function tank(x,y,w,h,sunk){const g=A.ctx,c=P();g.fillStyle=c.water;g.fillRect(x+3,y+h*0.28,w-6,h*0.72-3);g.strokeStyle=c.line;g.lineWidth=3;g.strokeRect(x,y,w,h);
 g.fillStyle=c.metal;const sy=sunk?y+h-16:y+h*0.28-14;g.beginPath();g.ellipse(x+w*0.42,sy,16,9,0,0,7);g.fill();g.fillRect(x+w*0.42,sy-3,w*0.36,6)}
function rowsPic(x,y,w,matched){const g=A.ctx,c=P();for(let i=0;i<4;i++){g.fillStyle=c.apple;g.beginPath();g.arc(x+30+i*(w-60)/3,y+22,13,0,7);g.fill()}
 const gap=(w-60)/4.2;for(let i=0;i<4;i++){g.fillStyle=c.apple;g.beginPath();g.arc(x+30+i*gap,y+78,13,0,7);g.fill()}
 if(matched){g.strokeStyle=c.soft;g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+30+i*(w-60)/3,y+36);g.lineTo(x+30+i*gap,y+64);g.stroke()}}}
function scalePic(x,y,w,down){const g=A.ctx,c=P();const cx=x+w/2,top=y+18;g.strokeStyle=c.line;g.lineWidth=4;g.beginPath();g.moveTo(cx,top);g.lineTo(cx,y+120);g.moveTo(cx-26,y+120);g.lineTo(cx+26,y+120);g.stroke();
 const tilt=down?14:0;g.beginPath();g.moveTo(cx-w*0.36,top+tilt);g.lineTo(cx+w*0.36,top-tilt);g.stroke();
 g.fillStyle=c.wood;g.beginPath();g.arc(cx-w*0.36,top+tilt+34,20,0,7);g.fill();g.fillStyle=c.apple;g.beginPath();g.arc(cx+w*0.36,top-tilt+30,24,0,7);g.fill();
 words('stone',cx-w*0.36,top+tilt+66,80,14,c.soft);words('apple',cx+w*0.36,top-tilt+66,80,14,c.soft)}
function picture(kind,x,y,w,shown){if(kind==='spoon')tank(x,y,w,120,shown);else if(kind==='rows')rowsPic(x,y,w,shown);else scalePic(x,y,w,shown)}
function scene(){hot=[];const g=A.ctx,c=P(),n=A.step,W=A.W,H=A.H,mid=W/2;g.fillStyle=c.paper;g.fillRect(0,0,W,H);
 const cheer=t=>words(t,mid,H*0.42,W-40,22,c.yes,HEAD);
 if(n===0){if(S.k>=CLAIMS.length)cheer('You checked every claim!');else{const C=CLAIMS[S.k];words('A friend says:',mid,22,W,15,c.soft);words(C.say,mid,50,W-30,big()+2,null,HEAD);
   picture(C.kind,mid-Math.min(150,W*0.36),84,Math.min(300,W*0.72),S.tried);
   button({x:mid-110,y:222,w:220,h:58},S.tried?'Next claim':'Try it',tryClaim,!S.tried);
   words(S.tried?C.test:'Predict first. Then try it.',mid,296,W-30,15,c.soft)}}
 else if(n===1){words('Tap the checking steps in order.',mid,26,W-24,big(),null,HEAD);MIX.forEach((m,j)=>{const z={x:16,y:56+j*74,w:W-32,h:64},at=S.order.indexOf(m);button(z,(at>=0?(at+1)+'. ':'')+STEPS[m],()=>order(m),at>=0)})}
 else if(n===2){if(S.k>=SORT.length)cheer('You checked all 6!');else{const C=SORT[S.k];words('Claim '+(S.k+1)+' of 6',mid,20,W,14,c.soft);words(C.say,mid,48,W-30,big()+1,null,HEAD);
   card({x:16,y:78,w:W-32,h:96});words(S.tried?'Test: '+C.shows:'Tap "Try it" to see the test.',mid,126,W-60,A.narrow?16:18,S.tried?c.ink:c.soft);
   if(!S.tried)button({x:mid-100,y:190,w:200,h:58},'Try it',()=>judge(true),true);
   else{const bw=(W-44)/2;button({x:16,y:190,w:bw,h:64},'The test agrees',()=>judge(true));button({x:28+bw,y:190,w:bw,h:64},'The test says no',()=>judge(false))}}}
 else if(n===3){if(S.k>=JO.length)cheer('You checked what Jo said!');else{words('Jo says:',mid,24,W,15,c.soft);words(JO[S.k][0],mid,58,W-32,big()+1,null,HEAD);
   const bw=(W-44)/2;button({x:16,y:H-120,w:bw,h:76},'Jo is right',()=>jo(true));button({x:28+bw,y:H-120,w:bw,h:76},'Jo is not right',()=>jo(false))}}
 else if(n===4){words('Pick a claim. Then try it.',mid,22,W-20,big(),null,HEAD);const bw=(W-40)/2;SORT.forEach((C,j)=>{const z={x:14+(j%2)*(bw+12),y:44+Math.floor(j/2)*62,w:bw,h:54};button(z,C.say,()=>pick(j),S.pick===j)});
   if(S.pick!=null)button({x:mid-100,y:236,w:200,h:56},'Try it',tryClaim,!S.ran)}
 else words('Sounds right? Try it and see.',mid,H*0.42,W-40,22,null,HEAD);
 if(S.note&&n<5){const at=n===0?326:n===1?56+4*74+18:n===2?286:n===3?H*0.42:318;words(S.note,mid,at,W-26,A.narrow?15:17,S.bad?c.no:c.yes)}
 A.fx.draw(g)}
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const touch={down(p){const z=[...hot].reverse().find(z=>inside(p,z));if(!z)return false;S.press=z;return true},
 move(){},
 up(p){const z=S.press;S.press=null;if(!z||!p||!inside(p,z))return A.redraw();if(z.run)z.run();else A.redraw()}};
function buttons(){if(!keys)return;keys.textContent='';const n=A.step,add=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(n===0&&S.k<CLAIMS.length)add(S.tried?'Next claim':'Try it',tryClaim);
 if(n===1&&S.order.length<4)MIX.forEach(m=>{if(!S.order.includes(m))add(STEPS[m],()=>order(m))});
 if(n===2&&S.k<SORT.length){if(!S.tried)add('Try it',()=>judge(true));else{add('The test agrees',()=>judge(true));add('The test says no',()=>judge(false))}}
 if(n===3&&S.k<JO.length){add('Jo is right',()=>jo(true));add('Jo is not right',()=>jo(false))}
 if(n===4){SORT.forEach((C,j)=>add('Pick: '+C.say,()=>pick(j)));if(S.pick!=null)add('Try it',tryClaim)}
 if(n<5)add('Start again',()=>BOOK[n].go())}
function why(k){let m='';
 if(k==='sure')m='A sure voice does not make a claim true. Drop some balls and see.';
 if(k==='guess')m='Saying it is wrong without a test is only another guess. Try it.';
 if(k==='said')m='The spoon sank, so the claim is wrong, whoever said it.';
 if(k==='again')m='Trying again to get the answer you want does not check the claim. The spoon sank.';
 if(k==='wish')m='A test does not follow what we want. We compare our idea with what happens.';
 if(k==='skip')m='We still try it. The prediction just tells us what we expected.';
 if(k==='looks')m='A long row can look like more. Matching one to one shows they are the same.';
 if(k==='long')m='How long a row looks does not tell you how many. Match them to check.';
 return m}
function challenge(){turn++;const Q=ASK[turn%ASK.length],opts=[[Q.good,'ok'],...Q.bad];for(let i=0;i<(turn+2)%3;i++)opts.push(opts.shift());
 quiz.textContent='';box.el('b',{},box.el('p',{},quiz),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},quiz),out=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz);
 opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(b=>b.disabled=true);const good=k==='ok',msg=good?'Yes: '+Q.good+'.':why(k);good?A.win():A.sound.miss();out.textContent=(good?'\u2713 ':'\u2717 ')+msg+' ';box.el('button',{type:'button',class:'linkish'},out,'Next question \u2192').onclick=challenge;box.say(msg)}});
 A.cv.setAttribute('aria-label','Challenge: '+Q.q);box.say('Challenge: '+Q.q);A.redraw()}
function open(label){reset();A.cv.setAttribute('aria-label',label);box.say(label);buttons();A.redraw()}
function watch(n,once){BOOK[n].go();let left=40;const tick=()=>{if(A.step!==n||BOOK[n].goal()||left--<1)return;once();setTimeout(tick,120)};setTimeout(tick,160)}
const BOOK=[
 {h:'Try the claim',p:'A friend says something. Try it and see.',predict:{q:'A friend says, "All spoons float." What should you do?',opts:['Believe it, because it sounds sure','Try it and see'],ans:1},task:'Test 3 claims',yay:'You tested 3 claims.',goal:()=>S.seen.length>=CLAIMS.length,once:()=>tryClaim(),label:'A claim from a friend. Tap Try it to test it.'},
 {h:'Steps for checking',p:'Checking a claim has four steps.',task:'Put 4 steps in order',yay:'Hear, think, try, then decide.',goal:()=>S.order.length>=4,once:()=>order(S.order.length),label:'Four checking steps to tap in order.'},
 {h:'Does the test agree?',p:'Try it. Then say if the test agrees.',predict:{q:'The test shows a spoon sinks. Is "All spoons float" right?',opts:['Yes, it is right','No, it is wrong'],ans:1},task:'Check 6 claims',yay:'You checked 6 claims.',goal:()=>S.k>=SORT.length,once:()=>{if(!S.tried)judge(true);else judge(SORT[S.k].agrees)},label:'A claim and its test. Does the test agree?'},
 {h:'Is Jo right?',p:'Jo says something about claims. Check it.',task:'Check 4 things Jo says',yay:'You checked what Jo said.',goal:()=>S.k>=JO.length,once:()=>jo(JO[S.k][1]),label:'Jo says something about claims. Is Jo right?'},
 {h:'Pick and test',p:'Choose any claim and try it.',task:'Test 1 claim you pick',yay:'You picked a claim and tested it.',goal:()=>S.ran,once:()=>{if(S.pick==null)pick(2);else tryClaim()},label:'Six claims to pick from, then Try it.'},
 {h:'Challenge',p:''}];
BOOK.forEach((pg,n)=>{pg.go=n===5?()=>{reset();challenge()}:()=>open(pg.label);if(pg.task){pg.show=()=>watch(n,pg.once);pg.onPredict=()=>settle()}});
FK.shell(box,{steps:BOOK,ratio:.82,tall:1.5,draw:()=>scene(),onStep:Z=>{quiz.hidden=Z.step!==5;keys.hidden=Z.step===5;buttons()},
init:Z=>{A=Z;reset();const under=box.el('div',{class:'fl-below'},A.below);keys=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Answer buttons'},under);quiz=box.el('div',{class:'fl-chal'},A.below);A.gest(touch);buttons()}}).start()})})();
