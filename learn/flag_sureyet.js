/* Flagship - Sure or not sure yet? Say how sure you are (Learning to Learn, ages 5-6).
   The child counts a quick flash of dots, answers, says "I'm sure" or "I'm not sure yet",
   then checks by counting slowly. Later steps show that feeling sure can still be wrong,
   and that "not sure yet" means count again or ask. */
(()=>{
const FONT="system-ui,-apple-system,'Segoe UI',sans-serif";
const LT={paper:'#f4fbf7',ink:'#17241d',mute:'#3e5348',edge:'#4a6356',card:'#ffffff',mark:'#fff3c4',markEdge:'#6f4e00',ok:'#0c6b3c',bad:'#9b3412',sure:'#1d4ed8',unsure:'#7c3aed',dot:'#c2410c'};
const DK={paper:'#101a16',ink:'#eef8f2',mute:'#c5d8cc',edge:'#9bb5a6',card:'#1a2822',mark:'#4a3c08',markEdge:'#ffd766',ok:'#7ddea8',bad:'#ffb396',sure:'#93c5fd',unsure:'#d8b4fe',dot:'#fdba74'};
/* shown: dots on the card. right: the true count. quick: a glance can miscount */
const FLASH=[{n:3,ask:'How many dots?'},{n:5,ask:'How many dots?'},{n:4,ask:'How many dots?'}];
const SURE=[{claim:4,real:5,line:'Ted counted fast and said 4. He felt sure.'},{claim:3,real:3,line:'Mia counted and said 3. She felt sure.'},{claim:6,real:5,line:'Sam said 6. Sam felt sure.'}];
const UNSURE=[{n:4,line:'You are not sure yet.'},{n:6,line:'You are not sure yet.'},{n:2,line:'You are not sure yet.'}];
const TED=[['If I feel sure, I must be right, so I do not need to check.',false,'Feeling sure is not the same as being right. Check anyway.'],
['If I am not sure yet, I can count again or ask.',true,'Yes. Not sure yet is a sign to check, not a bad thing.'],
['I should change my answer only after I check.',true,'Yes. Check first. Then keep it or fix it.'],
['Not sure yet means I should guess and stop.',false,'No. Not sure yet means look again, count again, or ask.']];
const QS=[{q:'You feel sure. What should you do next?',a:'Check it',o:[['Stop, because sure means right','surestop'],['Change it without looking','change']]},
{q:'You are not sure yet. What helps?',a:'Count again or ask',o:[['Guess and stop','guess'],['Say you are sure','pretend']]},
{q:'Ted felt sure and said 4. There were 5. Was Ted right?',a:'No, he was sure and wrong',o:[['Yes, because he felt sure','surestop'],['Yes, because 4 is close','close']]},
{q:'After you check, your answer is wrong. What now?',a:'Fix it',o:[['Keep it, because you felt sure','surestop'],['Hide it','hide']]}];
VIS.reg('flagsureyet',box=>{box.fig.classList.add('young');
let A,tray,test,spots=[],round=-1,M={};
const C=()=>A.col.dark?DK:LT;
const size=()=>A.narrow?17:20;
function tell(words,bad){M.msg=words;M.bad=!!bad;A.sound[bad?'miss':'tick']();box.say(words);A.cv.setAttribute('aria-label',words);keys();A.redraw();finish()}
function finish(){const n=A.step,q=PAGES[n];if(!q||!q.goal||A.isDone||!q.goal())return;if(q.predict&&A.pred[n]==null)return;A.done(q.yay+A.reveal(n))}
function wipe(){M={at:0,ans:null,feel:null,checked:false,msg:'',bad:false,fly:null,grab:null,help:null,fixed:false}}
/* step 0 and 1: answer, say how sure, then check */
function answer(v){if((A.step!==0&&A.step!==1)||M.ans!=null)return;M.ans=v;tell('You said '+v+'. Now say: are you sure, or not sure yet?')}
function feel(v){if((A.step!==0&&A.step!==1)||M.ans==null||M.feel)return;M.feel=v;
tell(v==='sure'?'You said: I am sure. Now check by counting.':'You said: I am not sure yet. That is OK. Now check by counting.')}
function check(){const step=A.step;if((step!==0&&step!==1)||!M.feel||M.checked)return;const F=FLASH[M.at];M.checked=true;
const right=M.ans===F.n;
if(right){M.at++;M.ans=null;M.feel=null;M.checked=false;return tell('Checked: there are '+F.n+'. You were right.'+(M.at<(step===0?1:FLASH.length)?' Next one.':' Done!'))}
tell('Checked: there are '+F.n+', not '+M.ans+'. '+(M.feel==='sure'?'You felt sure, but the check shows a slip.':'Not sure yet was a good sign to check.')+' Count again.',true)}
function retry(){if(!M.checked)return;M.ans=null;M.feel=null;M.checked=false;tell('Try this one again. Count the dots.')}
/* step 2: sure but wrong */
function judgeSure(v){if(A.step!==2||M.at>=SURE.length)return;const S=SURE[M.at];const right=S.claim===S.real;
if(v===right){M.at++;return tell(right?'Yes, the count matches. Sure and right.':'Yes. Feeling sure did not make it right. There are '+S.real+'.')}
tell(right?'Count them. The answer matches, so it is right.':'Count them slowly. There are '+S.real+', so the sure answer is wrong.',true)}
/* step 3: not sure yet, choose a helpful action */
function helpPick(v){if(A.step!==3||M.at>=UNSURE.length)return;
if(v==='count'||v==='ask'){M.at++;return tell(v==='count'?'Yes. Count again, slowly, one dot at a time.':'Yes. Ask someone to count with you.'+(M.at<UNSURE.length?' Next one.':''))}
tell(v==='guess'?'A guess does not check. Count again or ask.':'Saying sure does not check. Count again or ask.',true)}
/* step 4: drag the feeling card */
function dropFeel(bin){if(A.step!==4||M.at>=3)return;const want=M.at===1?'unsure':'sure';
if(bin===want){M.at++;return tell(bin==='sure'?'Yes. You counted carefully, so you can say: I am sure.':'Yes. You only glanced, so say: I am not sure yet.'+(M.at<3?' Next one.':''))}
tell(want==='sure'?'You counted each dot. That is a sure answer.':'You only glanced. Say not sure yet, then check.',true)}
function judge(v){if(A.step!==5||M.at>=TED.length)return;const[,ok,why]=TED[M.at];if(v!==ok)return tell('Think about sure and check. '+why,true);M.at++;tell((ok?'Right. ':'Yes, Ted is not right. ')+why+(M.at<TED.length?' Next one.':''))}
function dots(n,cx,cy,gap){const g=A.ctx,c=C();const cols=Math.min(n,3);for(let i=0;i<n;i++){const x=cx+(i%cols-(cols-1)/2)*gap,y=cy+Math.floor(i/cols)*gap;g.beginPath();g.arc(x,y,Math.max(9,gap*.28),0,7);g.fillStyle=c.dot;g.fill()}}
function type(t,x,y,sz,col,wt){const g=A.ctx;g.font=(wt||800)+' '+sz+'px '+FONT;g.fillStyle=col||C().ink;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function para(t,y,sz,col){const g=A.ctx;g.font='700 '+sz+'px '+FONT;const rows=[];let cur='';for(const w of String(t).split(' ')){if(cur&&g.measureText(cur+' '+w).width>A.W-24){rows.push(cur);cur=w}else cur=cur?cur+' '+w:w}rows.push(cur);rows.forEach((r,i)=>type(r,A.W/2,y+i*(sz+6),sz,col,700));return y+rows.length*(sz+6)}
function card(x,y,w,h,on){const g=A.ctx,c=C();A.paint.rrect(x,y,w,h,14);g.fillStyle=on?c.mark:c.card;g.fill();g.lineWidth=on?4:2.5;g.strokeStyle=on?c.markEdge:c.edge;g.stroke()}
function btn(x,y,w,h,label,run,on,col){card(x,y,w,h,on);type(label,x+w/2,y+h/2,A.narrow?16:18,col);spots.push({x,y,w,h,run})}
function scene(){spots=[];const g=A.ctx,c=C(),n=A.step,W=A.W,H=A.H;g.fillStyle=c.paper;g.fillRect(0,0,W,H);let y=20;
const over=t=>type(t,W/2,H*.44,22,c.ok);
if(n===0||n===1){const limit=n===0?1:FLASH.length;if(M.at>=limit)over(n===0?'You answered, said how sure, and checked!':'You checked every answer!');
 else{const F=FLASH[M.at];y=para(F.ask+' Count them.',y,size());dots(F.n,W/2,y+48,36);
  const nums=[F.n-1,F.n,F.n+1].filter(v=>v>0);const bw=(W-28-16)/3,by=y+100;
  nums.forEach((v,j)=>{const x=10+j*(bw+8);btn(x,by,bw,56,String(v),()=>answer(v),M.ans===v)});
  const fy=by+68;btn(10,fy,bw*1.5,56,"I'm sure",()=>feel('sure'),M.feel==='sure',c.sure);btn(18+bw*1.5,fy,W-28-bw*1.5,56,"Not sure yet",()=>feel('unsure'),M.feel==='unsure',c.unsure);
  btn(10,fy+66,W-20,54,M.checked&&M.ans!==F.n?'Try again':'Check by counting',()=>M.checked&&M.ans!==F.n?retry():check(),false)}}
else if(n===2){if(M.at>=SURE.length)over('Sure is not always right!');else{const S=SURE[M.at];y=para(S.line,y,size());para('Said '+S.claim+'. Count the dots.',y+4,size(),c.mute);dots(S.real,W/2,y+78,34);
  const bw=(W-30)/2;btn(10,H-100,bw,68,'Right',()=>judgeSure(true));btn(20+bw,H-100,bw,68,'Wrong',()=>judgeSure(false))}}
else if(n===3){if(M.at>=UNSURE.length)over('Not sure yet means check!');else{const U=UNSURE[M.at];y=para(U.line+' There are some dots. What helps?',y,size());dots(U.n,W/2,y+46,32);
  const opts=[['Count again','count'],['Ask','ask'],['Guess and stop','guess'],['Just say sure','pretend']];
  opts.forEach((o,j)=>{const bw=(W-30)/2,x=10+(j%2)*(bw+10),yy=H-176+Math.floor(j/2)*78;btn(x,yy,bw,66,o[0],()=>helpPick(o[1]))})}}
else if(n===4){if(M.at>=3)over('You matched how sure you are!');else{const lines=['You counted every dot twice.','You only glanced at the dots.','You counted slowly and checked.'];y=para(lines[M.at],y,size());para('Drag the card to how you feel. Or tap a box.',y+4,16,c.mute);
  const cw=Math.min(180,W*.55),cx=(W-cw)/2,cy=y+40,d=M.grab;card(d?d.x-cw/2:cx,d?d.y-32:cy,cw,64,!!d);type('How sure?',(d?d.x:cx+cw/2),(d?d.y:cy+32),20);spots.push({x:cx,y:cy,w:cw,h:64,drag:true});
  const bw=(W-36)/2,by=H-120;[['sure',"I'm sure"],['unsure','Not sure yet']].forEach((b,j)=>{const x=12+j*(bw+12);card(x,by,bw,90);type(b[1],x+bw/2,by+45,18,b[0]==='sure'?c.sure:c.unsure);spots.push({x,y:by,w:bw,h:90,bin:b[0]})})}}
else if(n===5){if(M.at>=TED.length)over('You checked Ted!');else{type('Ted says:',W/2,y,16,c.mute,700);para(TED[M.at][0],y+34,size());const bw=(W-30)/2;btn(10,H-96,bw,70,'Ted is right',()=>judge(true));btn(20+bw,H-96,bw,70,'Not right',()=>judge(false))}}
else para('Sure or not sure yet? Then check.',H*.42,22);
if(M.msg&&n<6){const at=n===0||n===1?H*.90:n===4?H*.56:H*.58;para(M.msg,at,15,M.bad?c.bad:c.ok)}
A.fx.draw(g)}
const under=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const hand={down(p){const z=spots.find(z=>under(p,z));if(!z)return false;M.fly=z;if(z.drag)M.grab={x:p.x,y:p.y,sx:p.x,sy:p.y};return true},
move(p){if(M.grab){M.grab.x=p.x;M.grab.y=p.y;A.redraw()}},
up(p){const z=M.fly,d=M.grab;M.fly=null;M.grab=null;if(!z||!p)return A.redraw();
 if(d&&Math.hypot(p.x-d.sx,p.y-d.sy)>12){const bin=spots.find(s=>s.bin&&under(p,s));if(bin)dropFeel(bin.bin);return A.redraw()}
 if(z.bin&&under(p,z))return dropFeel(z.bin);
 if(under(p,z)&&z.run)z.run();else A.redraw()}};
function keys(){if(!tray)return;tray.textContent='';const n=A.step,b=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},tray,t).onclick=f};
if((n===0||n===1)&&M.at<(n===0?1:FLASH.length)){const F=FLASH[M.at];[F.n-1,F.n,F.n+1].filter(v=>v>0).forEach(v=>b('Say '+v,()=>answer(v)));b("I'm sure",()=>feel('sure'));b('Not sure yet',()=>feel('unsure'));b(M.checked&&M.ans!==F.n?'Try again':'Check by counting',()=>M.checked&&M.ans!==F.n?retry():check())}
if(n===2&&M.at<SURE.length){b('The sure answer is right',()=>judgeSure(true));b('The sure answer is wrong',()=>judgeSure(false))}
if(n===3&&M.at<UNSURE.length){b('Count again',()=>helpPick('count'));b('Ask',()=>helpPick('ask'));b('Guess and stop',()=>helpPick('guess'));b('Just say sure',()=>helpPick('pretend'))}
if(n===4&&M.at<3){b("Put in I'm sure",()=>dropFeel('sure'));b('Put in not sure yet',()=>dropFeel('unsure'))}
if(n===5&&M.at<TED.length){b('Ted is right',()=>judge(true));b('Ted is not right',()=>judge(false))}
if(n<6)b('Start again',()=>PAGES[n].go())}
function help(k){let m='Say how sure you are, then check.';
if(k==='surestop')m='Feeling sure is not the same as being right. Check, even when you feel sure.';
if(k==='change')m='Do not change it before you look. Check first, then keep it or fix it.';
if(k==='guess')m='Guessing and stopping does not check. Count again or ask.';
if(k==='pretend')m='Saying sure does not make it checked. Count again or ask.';
if(k==='close')m='Close is still wrong. There were 5, and Ted said 4.';
if(k==='hide')m='If the check shows a slip, fix it.';
return m}
function ask(){round++;const Q=QS[round%QS.length],opts=[[Q.a,'ok'],...Q.o];for(let i=0;i<(round+1)%3;i++)opts.unshift(opts.pop());
test.textContent='';box.el('b',{},box.el('p',{},test),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},test),fb=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},test);
opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(x=>x.disabled=true);const good=k==='ok',msg=good?'Yes: '+Q.a+'.':help(k);good?A.win():A.sound.miss();fb.textContent=(good?'\u2713 ':'\u2717 ')+msg+' ';box.el('button',{type:'button',class:'linkish'},fb,'Next question \u2192').onclick=ask;box.say(msg)}});
box.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function enter(label){wipe();box.say(label);A.cv.setAttribute('aria-label',label);keys();A.redraw()}
function auto(n,step){PAGES[n].go();let cap=50;const run=()=>{if(A.step!==n||PAGES[n].goal()||cap--<1)return;step();setTimeout(run,120)};setTimeout(run,160)}
function autoAns(){const n=A.step,limit=n===0?1:FLASH.length;if(M.at>=limit)return;const F=FLASH[M.at];
 if(M.checked&&M.ans!==F.n)return retry();
 if(M.ans==null)return answer(F.n);
 if(!M.feel)return feel('unsure');
 if(!M.checked)return check()}
const PAGES=[
{h:'Answer, then say',p:'Count the dots. Say how sure you are. Then check.',predict:{q:'If you feel sure, are you always right?',opts:['Yes','No, check anyway'],ans:1},task:'Answer, say, and check',yay:'You answered, said how sure, and checked.',goal:()=>M.at>=1,step:autoAns,label:'Dots, number buttons, sure or not sure yet, and a check button.'},
{h:'Three answers',p:'Do it again: answer, say how sure, then check.',task:'Check 3 answers',yay:'You checked 3 answers.',goal:()=>M.at>=FLASH.length,step:autoAns,label:'Dots to count, then sure or not sure yet, then check.'},
{h:'Sure, but wrong?',p:'Someone felt sure. Count and say if they are right.',predict:{q:'Can you feel sure and still be wrong?',opts:['No','Yes'],ans:1},task:'Check 3 sure answers',yay:'You checked 3 sure answers.',goal:()=>M.at>=SURE.length,step:()=>judgeSure(SURE[M.at].claim===SURE[M.at].real),label:'A sure answer and dots to count. Is the sure answer right or wrong?'},
{h:'Not sure yet',p:'Pick what helps when you are not sure yet.',task:'Help 3 times',yay:'You chose a check 3 times.',goal:()=>M.at>=UNSURE.length,step:()=>helpPick('count'),label:'Not sure yet. Choose count again, ask, guess and stop, or just say sure.'},
{h:'Match the feeling',p:'Drag how sure you are to the box that fits.',task:'Match 3 feelings',yay:'You matched 3 feelings.',goal:()=>M.at>=3,step:()=>dropFeel(M.at===1?'unsure':'sure'),label:'A card to drag into I am sure or not sure yet.'},
{h:'Is Ted right?',p:'Ted talks about being sure. Is he right?',task:'Check 4 things Ted says',yay:'You checked everything Ted said.',goal:()=>M.at>=TED.length,step:()=>judge(TED[M.at][1]),label:'Ted says something about being sure. Is Ted right?'},
{h:'Challenge',p:''}];
PAGES.forEach((q,n)=>{q.go=n===6?()=>{wipe();ask()}:()=>enter(q.label);if(q.task){q.show=()=>auto(n,q.step);q.onPredict=()=>finish()}});
FK.shell(box,{steps:PAGES,ratio:.88,tall:1.55,draw:()=>scene(),onStep:Z=>{test.hidden=Z.step!==6;tray.hidden=Z.step===6;keys()},
init:Z=>{A=Z;wipe();const low=box.el('div',{class:'fl-below'},A.below);tray=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Answer buttons'},low);test=box.el('div',{class:'fl-chal'},A.below);A.gest(hand);keys()}}).start()})})();
