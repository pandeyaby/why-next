/* Flagship - Designing probability simulations (Mathematics, ages 12-14).
   Match a random device to a chance situation, run trials, and watch the relative frequency settle.
   A bad model that treats HH, HT and TT as equally likely is compared with a model that keeps HT and TH apart.
   Trial sequences are fixed, so Show me and screenshots are repeatable. */
(()=>{
const HEAD="Fraunces,Georgia,serif",BODY="Nunito,system-ui,sans-serif";
const DAY={paper:'#fbf5ea',ink:'#2a2118',soft:'#574a3b',line:'#7a6a55',card:'#fffdf8',pick:'#fde9a8',pickLine:'#7a5200',yes:'#1f6b3a',no:'#9a3412',bar:'#1f5f8b',bad:'#9a3412'};
const NIGHT={paper:'#1c1712',ink:'#f6eee0',soft:'#d6c8b2',line:'#a8977d',card:'#28211a',pick:'#4a3a08',pickLine:'#ffd766',yes:'#8fdca6',no:'#ffb396',bar:'#7cc0ee',bad:'#ffb396'};
/* two fair coins: H or T for each coin. 20 trials, 5 are HH */
const PAIRS=['HT','HH','TT','TH','HT','TH','HH','TT','HT','TH','HH','HT','TT','TH','HH','HT','TH','TT','HH','TH'];
/* bad model: labels HH, HT, TT equally often. 18 trials, 6 of each */
const BAD=['HH','HT','TT','HT','HH','TT','TT','HH','HT','HH','TT','HT','HT','TT','HH','TT','HH','HT'];
const MATCH=[
 {q:'A fair coin. Simulate one birth, boy or girl, each equally likely.',opts:['Heads = boy, tails = girl','Heads = boy, and tails = boy too','Roll a die and call 6 a boy'],ok:0,why:['','Both sides would be a boy, so a girl never happens.','A die face 6 has chance 1/6, not 1/2.']},
 {q:'Two children. Simulate the chance that both are girls.',opts:['Two coin tosses: HH means two girls','One toss: heads means two girls','Three labels HH, HT, TT, equally likely'],ok:0,why:['','One toss cannot show two children.','HT and TH are different outcomes, so the three labels are not equally likely.']},
 {q:'A spinner with 3 equal parts: red, blue, green. Simulate one spin.',opts:['A die: 1-2 red, 3-4 blue, 5-6 green','A coin: heads red, tails not red','A die: 1 red, 2 blue, 3 green, ignore 4-6'],ok:0,why:['','A coin gives red with chance 1/2, not 1/3.','Ignoring 4-6 is fine only if those faces are rolled again; this option does not say that.']}];
const RULES=['Choose a random device','Match outcomes so the chances stay the same','Repeat many trials','Estimate with successes ÷ trials'];
const RMIX=[2,0,3,1];
const CLAIMS=[
 ['Treating HH, HT and TT as equally likely is a correct model for two heads.',false,'No. That model gives 1/3, but HT and TH are different, so two heads has chance 1/4.'],
 ['More trials usually bring the relative frequency closer to the probability.',true,'Yes. The share settles as the number of trials grows.'],
 ['A simulation estimate is exact after 20 trials.',false,'No. 20 trials can still wobble. It is an estimate.'],
 ['Two coin tosses can model two children if heads and tails are equally likely.',true,'Yes. Each child is like one fair toss.']];
const ASK=[
 {q:'Why is "HH, HT, TT, equally likely" a bad model for two coins?',good:'HT and TH are different outcomes',bad:[['Because coins cannot land heads','coins'],['Because 1/3 is always impossible','third']]},
 {q:'In 40 trials, two heads came up 9 times. What is the estimate?',good:'9 ÷ 40',bad:[['40 ÷ 9','flip'],['9 ÷ 2','bytwo']]},
 {q:'What makes a simulation match the real situation?',good:'The matched outcomes keep the same chances',bad:[['The device looks like the situation','looks'],['The first trial matches','first']]},
 {q:'After 10 trials the estimate is far from 1/4. What should you do?',good:'Run more trials before you judge',bad:[['Decide the probability is not 1/4','decide'],['Throw away the trials you dislike','drop']]}];
VIS.reg('flagprobsim',box=>{
let A,keys,quiz,hot=[],S={},turn=-1;
const P=()=>A.col.dark?NIGHT:DAY;
const big=()=>A.narrow?16:19;
function reset(){S={k:0,n:0,badN:0,order:[],note:'',poor:false,pick:0,seen:false}}
function tell(text,poor){S.note=text;S.poor=!!poor;A.sound[poor?'miss':'tick']();box.say(text);A.cv.setAttribute('aria-label',text);buttons();A.redraw();settle()}
function settle(){const n=A.step,pg=BOOK[n];if(!pg||!pg.goal||A.isDone||!pg.goal())return;if(pg.predict&&A.pred[n]==null)return;A.done(pg.yay+A.reveal(n))}
function choose(j){if(A.step!==0||S.k>=MATCH.length)return;const M=MATCH[S.k];if(j!==M.ok)return tell(M.why[j],true);S.k++;tell(S.k<MATCH.length?'Yes. The chances match. Next situation.':'Yes. All three models keep the chances.')}
function order(i){if(A.step!==1||S.order.includes(i))return;const want=S.order.length;if(i!==want)return tell('Not yet. Next: '+RULES[want]+'.',true);S.order.push(i);tell(S.order.length<4?'Good. What next?':'The four design steps, in order.')}
function run(count){if(A.step!==2)return;S.n=Math.min(PAIRS.length,S.n+count);const hh=PAIRS.slice(0,S.n).filter(x=>x==='HH').length;tell(S.n+' trials, '+hh+' with two heads. Estimate '+hh+'/'+S.n+' = '+(hh/S.n).toFixed(2)+'.')}
function runBad(){if(A.step!==3)return;S.badN=Math.min(BAD.length,S.badN+6);const hh=BAD.slice(0,S.badN).filter(x=>x==='HH').length;tell('Bad model: '+S.badN+' trials, '+hh+' labelled two heads, share '+(hh/S.badN).toFixed(2)+'. It stays near 1/3, not 1/4.',true)}
function claim(v){if(A.step!==4||S.k>=CLAIMS.length)return;const[,ok,why]=CLAIMS[S.k];if(v!==ok)return tell('Look again. '+why,true);S.k++;tell(why)}
function words(t,cx,y,w,sz,col,face){const g=A.ctx;g.font='700 '+sz+'px '+(face||BODY);g.textAlign='center';g.textBaseline='middle';const rows=[];let row='';
 for(const word of String(t).split(' ')){const next=row?row+' '+word:word;if(row&&g.measureText(next).width>w){rows.push(row);row=word}else row=next}rows.push(row);
 g.fillStyle=col||P().ink;rows.forEach((r,i)=>g.fillText(r,cx,y+i*sz*1.25));return rows.length*sz*1.25}
function card(z,fill,edge){const g=A.ctx;A.paint.rrect(z.x,z.y,z.w,z.h,12);g.fillStyle=fill||P().card;g.fill();g.lineWidth=2.5;g.strokeStyle=edge||P().line;g.stroke()}
function button(z,label,run,lit){card(z,lit?P().pick:null,lit?P().pickLine:null);words(label,z.x+z.w/2,z.y+z.h/2,z.w-12,A.narrow?14:16);hot.push({...z,run})}
function bars(x,y,w,h,share,target,label,col){const g=A.ctx,c=P();g.strokeStyle=c.line;g.lineWidth=2;g.strokeRect(x,y,w,h);const bh=Math.max(0,Math.min(1,share))*h;g.fillStyle=col;g.fillRect(x+2,y+h-bh,w-4,bh);
 const ty=y+h-target*h;g.strokeStyle=c.yes;g.setLineDash([6,4]);g.beginPath();g.moveTo(x-6,ty);g.lineTo(x+w+6,ty);g.stroke();g.setLineDash([]);
 words(label,x+w/2,y+h+18,w+30,14,c.soft)}
function scene(){hot=[];const g=A.ctx,c=P(),n=A.step,W=A.W,H=A.H,mid=W/2;g.fillStyle=c.paper;g.fillRect(0,0,W,H);
 if(n===0){if(S.k>=MATCH.length)words('Every model kept the chances.',mid,H*0.4,W-30,22,c.yes,HEAD);else{const M=MATCH[S.k];words('Match '+(S.k+1)+' of 3',mid,18,W,14,c.soft);words(M.q,mid,46,W-28,big(),null,HEAD);
   M.opts.forEach((t,j)=>button({x:14,y:92+j*70,w:W-28,h:62},t,()=>choose(j)))}}
 else if(n===1){words('Put the design steps in order.',mid,24,W-20,big(),null,HEAD);RMIX.forEach((m,j)=>{const at=S.order.indexOf(m);button({x:14,y:52+j*68,w:W-28,h:58},(at>=0?(at+1)+'. ':'')+RULES[m],()=>order(m),at>=0)})}
 else if(n===2){words('Two fair coins. Watch two heads.',mid,22,W-20,big(),null,HEAD);
   const shown=PAIRS.slice(Math.max(0,S.n-8),S.n);shown.forEach((p,i)=>{const x=16+(i%8)*((W-32)/8);card({x,y:46,w:(W-40)/8,h:36},p==='HH'?c.pick:null,p==='HH'?c.pickLine:null);words(p,x+(W-40)/16,64,40,14)});
   const hh=PAIRS.slice(0,S.n).filter(x=>x==='HH').length;bars(mid-36,100,72,H*0.32,S.n?hh/S.n:0,0.25,'share HH',c.bar);
   words(S.n?S.n+' trials':'No trials yet',mid,100+H*0.32+40,W,15,c.soft);
   const bw=(W-40)/2;if(S.n<PAIRS.length){button({x:14,y:H-78,w:bw,h:56},'Run 5 trials',()=>run(5),true);button({x:26+bw,y:H-78,w:bw,h:56},'Run 1 trial',()=>run(1))}}
 else if(n===3){words('A bad model: HH, HT, TT as equals.',mid,22,W-16,big(),null,HEAD);
   const goodHH=PAIRS.filter(x=>x==='HH').length/PAIRS.length, badHH=S.badN?BAD.slice(0,S.badN).filter(x=>x==='HH').length/S.badN:0;
   bars(W*0.22-30,70,60,H*0.34,goodHH,0.25,'good model',c.bar);bars(W*0.72-30,70,60,H*0.34,badHH,0.25,'bad model',c.bad);
   words('Dashed line: 1/4',mid,70+H*0.34+40,W,14,c.soft);
   if(S.badN<BAD.length)button({x:mid-110,y:H-78,w:220,h:56},'Run 6 bad-model trials',runBad,true);
   else words('The bad model settles near 1/3.',mid,H-52,W-20,16,c.no)}
 else if(n===4){if(S.k>=CLAIMS.length)words('You checked every claim.',mid,H*0.4,W-30,22,c.yes,HEAD);else{words('Claim:',mid,22,W,14,c.soft);words(CLAIMS[S.k][0],mid,58,W-28,big(),null,HEAD);
   const bw=(W-40)/2;button({x:14,y:H-100,w:bw,h:70},'True',()=>claim(true));button({x:26+bw,y:H-100,w:bw,h:70},'False',()=>claim(false))}}
 else words('Design the simulation, then estimate.',mid,H*0.4,W-30,22,null,HEAD);
 if(S.note&&n<5&&n!==2&&n!==3){const at=n===0?92+3*70+16:n===1?52+4*68+14:H*0.55;words(S.note,mid,at,W-24,A.narrow?14:16,S.poor?c.no:c.yes)}
 if(S.note&&(n===2||n===3))words(S.note,mid,n===2?H-96:H-100,W-20,A.narrow?13:15,S.poor?c.no:c.yes);
 A.fx.draw(g)}
const inside=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const touch={down(p){const z=[...hot].reverse().find(z=>inside(p,z));if(!z)return false;S.press=z;return true},move(){},
 up(p){const z=S.press;S.press=null;if(!z||!p||!inside(p,z))return A.redraw();if(z.run)z.run();}};
function buttons(){if(!keys)return;keys.textContent='';const n=A.step,add=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(n===0&&S.k<MATCH.length)MATCH[S.k].opts.forEach((t,j)=>add(t,()=>choose(j)));
 if(n===1&&S.order.length<4)RMIX.forEach(m=>{if(!S.order.includes(m))add(RULES[m],()=>order(m))});
 if(n===2&&S.n<PAIRS.length){add('Run 5 trials',()=>run(5));add('Run 1 trial',()=>run(1))}
 if(n===3&&S.badN<BAD.length)add('Run 6 bad-model trials',runBad);
 if(n===4&&S.k<CLAIMS.length){add('True',()=>claim(true));add('False',()=>claim(false))}
 if(n<5)add('Start again',()=>BOOK[n].go())}
function why(k){let m='';
 if(k==='coins')m='Coins can land heads. The problem is that HT and TH were counted as one outcome.';
 if(k==='third')m='1/3 can be a probability. It is just not the chance of two heads.';
 if(k==='flip')m='The estimate is successes divided by trials, so 9 ÷ 40, not 40 ÷ 9.';
 if(k==='bytwo')m='Divide by the number of trials, not by the two coins.';
 if(k==='looks')m='Looking similar is not enough. The chances of the matched outcomes must agree.';
 if(k==='first')m='One trial can go either way. The match is about chances, not the first result.';
 if(k==='decide')m='A short run can wobble. More trials give a better estimate.';
 if(k==='drop')m='Dropping results you dislike biases the estimate. Keep every trial.';
 return m}
function challenge(){turn++;const Q=ASK[turn%ASK.length],opts=[[Q.good,'ok'],...Q.bad];for(let i=0;i<(turn+1)%3;i++)opts.push(opts.shift());
 quiz.textContent='';box.el('b',{},box.el('p',{},quiz),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},quiz),out=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},quiz);
 opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{[...row.children].forEach(b=>b.disabled=true);const good=k==='ok',msg=good?'Yes: '+Q.good+'.':why(k);good?A.win():A.sound.miss();out.textContent=(good?'\u2713 ':'\u2717 ')+msg+' ';box.el('button',{type:'button',class:'linkish'},out,'Next question \u2192').onclick=challenge;box.say(msg)}});
 A.cv.setAttribute('aria-label','Challenge: '+Q.q);box.say('Challenge: '+Q.q);A.redraw()}
function open(label){reset();A.cv.setAttribute('aria-label',label);box.say(label);buttons();A.redraw()}
function watch(n,once){BOOK[n].go();let left=40;const tick=()=>{if(A.step!==n||BOOK[n].goal()||left--<1)return;once();setTimeout(tick,120)};setTimeout(tick,160)}
const BOOK=[
 {h:'Match the chances',p:'Choose the model that keeps the chances the same.',predict:{q:'For two children, which model keeps the chance of two girls at 1/4?',opts:['HH, HT and TT as equally likely','Two coin tosses, counting HT and TH apart'],ans:1},task:'Match 3 situations',yay:'You matched 3 situations.',goal:()=>S.k>=MATCH.length,once:()=>choose(MATCH[S.k].ok),label:'Three models. Choose the one whose chances match.'},
 {h:'Design steps',p:'A simulation is designed in four steps.',task:'Order 4 design steps',yay:'Device, match, repeat, estimate.',goal:()=>S.order.length>=4,once:()=>order(S.order.length),label:'Four design steps to put in order.'},
 {h:'Run the trials',p:'Run two-coin trials. The share of HH is the estimate.',predict:{q:'After a few trials, the share of two heads is 1/2. What does that mean?',opts:['The probability is 1/2','A short run can wobble'],ans:1},task:'Run 20 trials',yay:'20 trials done. The share is an estimate.',goal:()=>S.n>=PAIRS.length,once:()=>run(5),label:'Two-coin trials. Run trials and watch the share of two heads.'},
 {h:'Spot the bad model',p:'Compare a model that merges HT and TH.',task:'Run the bad model',yay:'The bad model settles near 1/3.',goal:()=>S.badN>=BAD.length,once:()=>runBad(),label:'Good model beside a bad model. Run the bad model.'},
 {h:'Check the claims',p:'Decide whether each claim is true.',task:'Check 4 claims',yay:'You checked 4 claims.',goal:()=>S.k>=CLAIMS.length,once:()=>claim(CLAIMS[S.k][1]),label:'A claim about simulations. True or false?'},
 {h:'Challenge',p:''}];
BOOK.forEach((pg,n)=>{pg.go=n===5?()=>{reset();challenge()}:()=>open(pg.label);if(pg.task){pg.show=()=>watch(n,pg.once);pg.onPredict=()=>settle()}});
FK.shell(box,{steps:BOOK,ratio:.86,tall:1.45,draw:()=>scene(),onStep:Z=>{quiz.hidden=Z.step!==5;keys.hidden=Z.step===5;buttons()},
init:Z=>{A=Z;reset();const under=box.el('div',{class:'fl-below'},A.below);keys=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Answer buttons'},under);quiz=box.el('div',{class:'fl-chal'},A.below);A.gest(touch);buttons()}}).start()})})();
