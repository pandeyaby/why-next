/* Flagship - Rusting: iron, water and air (Science, ages 10-11).
   Switch water, air and salt on and off around a steel nail, run a three-jar fair test, watch salt speed things up,
   coat a nail against the rain, then try to undo the rust. Rust amounts in the drawing are a picture, not data. */
(()=>{
const SERIF="Fraunces,Georgia,serif",SANS="Nunito,system-ui,sans-serif";
const PALE={bg:'#fbf5ea',fg:'#2a2118',dim:'#574a3b',rim:'#7a6a55',face:'#fffdf8',on:'#fde9a8',onRim:'#7a5200',good:'#1f6b3a',poor:'#9a3412',water:'#bcd9e4',oil:'#e3b93a',steel:'#6b7280',rust:'#a4470f',zinc:'#aeb7c2',paint:'#1f5f8b'};
const DEEP={bg:'#1c1712',fg:'#f6eee0',dim:'#d6c8b2',rim:'#a8977d',face:'#28211a',on:'#4a3a08',onRim:'#ffd766',good:'#8fdca6',poor:'#ffb396',water:'#2c5568',oil:'#a88516',steel:'#c4cad3',rust:'#e07a3a',zinc:'#e3e8ee',paint:'#7cc0ee'};
const TRIO=[{tag:'Water, no air',water:true,air:false},{tag:'Dry air only',water:false,air:true},{tag:'Water and air',water:true,air:true}];
const COATS=[{k:'bare',tag:'Nothing',stops:false,note:'A bare nail gets both rain and air, so it rusts.'},{k:'paint',tag:'Paint',stops:true,note:'Paint keeps water and air off the iron. A deep scratch would let them in.'},{k:'cloth',tag:'Wet cloth',stops:false,note:'A wet cloth holds water against the nail, and air gets in. It rusts.'},{k:'oil',tag:'Oil',stops:true,note:'A film of oil keeps water and air off. It needs topping up.'},{k:'zinc',tag:'Zinc coat',stops:true,note:'A zinc coat, called galvanising, keeps the iron safe.'}];
const CLAIMS=[['Air on its own will rust a nail.',false,'Dry air alone does not. Water is needed too.'],['Rust is a new material, not dirt on the nail.',true,'Right. Iron has joined with oxygen, with water taking part.'],['Salt water makes rusting faster.',true,'Right. Salt speeds rusting up.'],['Drying a rusty nail turns the rust back into iron.',false,'No. Drying stops more rust forming, but the rust stays.']];
const TESTS=[{q:'A bike is left out in the rain. Why does its chain rust?',good:'Water and air both reach the steel',bad:[['Rain alone is enough','wateronly'],['Cold turns steel into rust','cold']]},
{q:'Which is a fair test of whether salt speeds rusting?',good:'Same nails and water, salt in only one',bad:[['A big nail in salt, a small nail without','unfair'],['Salt water for a week, plain water for a day','time']]},
{q:'Why does paint stop a gate rusting?',good:'It keeps water and air off the iron',bad:[['It turns iron into a new metal','newmetal'],['It soaks up any rust','soak']]},
{q:'A nail has rusted. You dry it well. What happens?',good:'The rust stays on the nail',bad:[['It turns back into iron','undo'],['The rust turns into water','towater']]}];
VIS.reg('flagnailrust',box=>{
let A,bar,exam,zones=[],m={},no=-1;
const T=()=>A.col.dark?DEEP:PALE;
const fs=()=>A.narrow?16:19;
function clear(){m={water:false,air:false,salt:false,week:false,made:false,tried:[],day:0,coat:'bare',safe:[],rained:false,dried:false,scrubbed:false,i:0,line:'',poor:false,drag:null,from:null}}
function tell(text,poor){m.line=text;m.poor=!!poor;A.sound[poor?'miss':'tick']();box.say(text);A.cv.setAttribute('aria-label',text);controls();A.redraw();check()}
function check(){const n=A.step,s=LAB[n];if(!s||!s.need||A.isDone||!s.need())return;if(s.predict&&A.pred[n]==null)return;A.done(s.yay+A.reveal(n))}
function flip(key){if(A.step!==0)return;m[key]=!m[key];m.week=false;tell((key==='water'?'Water':key==='air'?'Air':'Salt')+(m[key]?' is in the jar.':' is out of the jar.'))}
function wait(){if(A.step!==0)return;m.week=true;const rusts=m.water&&m.air;if(rusts)m.made=true;tell(rusts?(m.salt?'One week later: lots of rust. Salt speeds it up.':'One week later: orange-brown rust.'):'One week later: no rust. '+(m.water?'There is no air.':m.air?'There is no water.':'There is no water and no air.'),!rusts)}
function test(j){if(A.step!==1)return;if(!m.tried.includes(j))m.tried.push(j);const J=TRIO[j];tell(J.water&&J.air?'Water and air: this nail rusted.':J.water?'Boiled water under oil, so almost no air: no rust.':'Dry air with no water: no rust.')}
function nextDay(){if(A.step!==2||m.day>=7)return;m.day++;tell('Day '+m.day+'. '+(m.day<7?'Compare the two nails.':'The salty nail has much more rust than the plain one.'))}
function coat(j){if(A.step!==3)return;const C=COATS[j];m.coat=C.k;m.rained=true;if(C.stops&&!m.safe.includes(C.k))m.safe.push(C.k);tell(C.note,!C.stops)}
function undo(kind){if(A.step!==4)return;if(kind==='dry'){m.dried=true;tell('Dried. The rust is still there. Drying does not turn it back.',true)}else{m.scrubbed=true;tell('Scrubbed. Loose rust came off, but the iron it took is gone. The nail is thinner.')}}
function judge(v){if(A.step!==5||m.i>=CLAIMS.length)return;const[,ok,why]=CLAIMS[m.i];if(v!==ok)return tell('Look again. '+why,true);m.i++;tell('Last claim: '+why)}
function write(text,x,y,max,size,col,face){const g=A.ctx;g.font='700 '+size+'px '+(face||SANS);g.textAlign='center';g.textBaseline='middle';g.fillStyle=col||T().fg;const rows=[''];text.split(' ').forEach(w=>{const k=rows.length-1,t=rows[k]?rows[k]+' '+w:w;if(rows[k]&&g.measureText(t).width>max)rows.push(w);else rows[k]=t});rows.forEach((r,i)=>g.fillText(r,x,y+i*(size+5)))}
function plate(x,y,w,h,lit){const g=A.ctx,c=T();A.paint.rrect(x,y,w,h,10);g.fillStyle=lit?c.on:c.face;g.fill();g.strokeStyle=lit?c.onRim:c.rim;g.lineWidth=lit?3.5:2;g.stroke()}
function key(x,y,w,h,text,run,lit){plate(x,y,w,h,lit);write(text,x+w/2,y+h/2,w-8,A.narrow?15:17);zones.push({x,y,w,h,run})}
/* a nail standing on its point, with rust blotches that grow with amount (0 to 1) */
function nail(x,top,len,amount,skin,thin){const g=A.ctx,c=T(),half=thin?3.5:6;g.fillStyle=skin==='zinc'?c.zinc:skin==='paint'?c.paint:c.steel;g.fillRect(x-half,top,half*2,len-14);g.fillRect(x-16,top-7,32,8);g.beginPath();g.moveTo(x-half,top+len-14);g.lineTo(x+half,top+len-14);g.lineTo(x,top+len);g.fill();
 g.fillStyle=c.rust;const spots=Math.round(amount*22);for(let i=0;i<spots;i++){const yy=top+6+(i*37%(len-24)),xx=x+((i*13%7)-3)*half/3;g.beginPath();g.arc(xx,yy,2.4+(i%3),0,7);g.fill()}
 if(skin==='oil'){g.strokeStyle=c.oil;g.lineWidth=4;g.strokeRect(x-half-3,top+3,half*2+6,len-20)}}
function jar(x,y,w,h,wet,air,salty){const g=A.ctx,c=T();if(wet){const level=air?y+h*.45:y+14;g.fillStyle=c.water;g.fillRect(x+2,level,w-4,y+h-level-2);if(!air){g.fillStyle=c.oil;g.fillRect(x+2,y+6,w-4,10)}if(salty){g.fillStyle=c.fg;for(let i=0;i<14;i++)g.fillRect(x+10+(i*29%(w-20)),y+h-8-(i*7%14),2.5,2.5)}}
 g.strokeStyle=c.rim;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.lineTo(x+w,y+h);g.lineTo(x+w,y);g.stroke();if(!air){g.fillStyle=c.rim;g.fillRect(x-4,y-9,w+8,9)}}
function paint(){zones=[];const g=A.ctx,c=T(),n=A.step,W=A.W,H=A.H,cx=W/2;g.fillStyle=c.bg;g.fillRect(0,0,W,H);
if(n===0){write('Build a jar, then wait a week.',cx,24,W-20,fs(),null,SERIF);const jw=Math.min(190,W*.5),jx=cx-jw/2,jy=64,jh=H*.38;jar(jx,jy,jw,jh,m.water,m.air,m.salt);nail(cx,jy+jh*.25,jh*.7,m.week&&m.water&&m.air?(m.salt?1:.6):0);
 const bw=(W-32)/3,by=jy+jh+18;[['water','Water'],['air','Air'],['salt','Salt']].forEach(([k,t],j)=>key(8+j*(bw+8),by,bw,52,t+(m[k]?': in':': out'),()=>flip(k),m[k]));key(8,by+60,W-16,52,'Wait a week',wait)}
else if(n===1){write('Three jars, one week. Tap each.',cx,24,W-20,fs(),null,SERIF);const cw=(W-32)/3,jh=H*.36;TRIO.forEach((J,j)=>{const x=8+j*(cw+8),seen=m.tried.includes(j);plate(x,52,cw,jh+88,seen);const jw=cw*.7,jx=x+(cw-jw)/2;jar(jx,72,jw,jh,J.water,J.air);nail(x+cw/2,72+jh*.25,jh*.68,seen&&J.water&&J.air?.6:0);write(J.tag,x+cw/2,jh+92,cw-8,A.narrow?14:16);write(seen?(J.water&&J.air?'Rust':'No rust'):'?',x+cw/2,jh+128,cw-8,A.narrow?15:17);zones.push({x,y:52,w:cw,h:jh+88,run:()=>test(j)})})}
else if(n===2){write('Same nails, same water, same days.',cx,24,W-20,fs(),null,SERIF);const jw=Math.min(150,W*.34),jh=H*.4;[[W*.27,'Plain water',false,.07],[W*.73,'Salty water',true,.14]].forEach(([x,t,salty,rate])=>{jar(x-jw/2,62,jw,jh,true,true,salty);nail(x,62+jh*.22,jh*.72,Math.min(1,m.day*rate));write(t,x,62+jh+22,W*.45,fs())});
 write('Day '+m.day+' of 7',cx,62+jh+56,W,fs(),c.dim);key(W*.2,62+jh+78,W*.6,58,m.day<7?'Next day':'A week has passed',nextDay)}
else if(n===3){write('Rain is coming. Coat the nail.',cx,24,W-20,fs(),null,SERIF);const len=H*.3,top=58,C=COATS.find(k=>k.k===m.coat);nail(cx,top,len,m.rained&&!C.stops?.8:0,m.coat);if(m.coat==='cloth'){g.fillStyle=c.water;g.fillRect(cx-24,top+len*.3,48,len*.3)}
 g.strokeStyle=c.dim;g.lineWidth=2;for(let i=0;i<10;i++){const x=cx+(i<5?-1:1)*(46+(i%5)*22),y=top+10+(i*31%(len-30));g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+14);g.stroke()}
 zones.push({x:cx-60,y:top-10,w:120,h:len+20,target:true});const bw=(W-32)/3,y0=top+len+20;COATS.forEach((k,j)=>{const x=8+(j%3)*(bw+8),y=y0+Math.floor(j/3)*64;plate(x,y,bw,56,m.coat===k.k);write(k.tag,x+bw/2,y+28,bw-8,A.narrow?15:17);zones.push({x,y,w:bw,h:56,pot:j})});
 if(m.drag){plate(m.drag.x-55,m.drag.y-28,110,56,true);write(COATS[m.drag.j].tag,m.drag.x,m.drag.y,104,16)}}
else if(n===4){write('Can you get the iron back?',cx,24,W-20,fs(),null,SERIF);nail(cx,62,H*.4,m.scrubbed?.12:.8,null,m.scrubbed);const bw=(W-28)/2,y=62+H*.4+28;key(8,y,bw,60,'Dry it',()=>undo('dry'),m.dried);key(20+bw,y,bw,60,'Scrub it',()=>undo('scrub'),m.scrubbed)}
else if(n===5){if(m.i>=CLAIMS.length)write('You checked every claim.',cx,H*.4,W-40,22,c.good,SERIF);else{write('Ted says:',cx,30,W,16,c.dim);write(CLAIMS[m.i][0],cx,66,W-36,fs()+1,null,SERIF);const bw=(W-28)/2;key(8,H-96,bw,72,'Ted is right',()=>judge(true));key(20+bw,H-96,bw,72,'Ted is wrong',()=>judge(false))}}
else write('Water, air and iron.',cx,H*.4,W-40,24,null,SERIF);
if(m.line&&n<6){const y=n===0?H*.38+64+18+136:n===1?H*.36+176:n===2?62+H*.4+164:n===3?58+H*.3+20+156:n===4?62+H*.4+120:H*.55;write(m.line,cx,y,W-24,A.narrow?15:17,m.poor?c.poor:c.good)}
A.fx.draw(g)}
const hit=(p,z)=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const pointer={down(p){const z=zones.find(z=>(z.run||z.pot!=null)&&hit(p,z));if(!z)return false;m.from={z,x:p.x,y:p.y};return true},
move(p){const f=m.from;if(f&&f.z.pot!=null&&Math.hypot(p.x-f.x,p.y-f.y)>10){m.drag={j:f.z.pot,x:p.x,y:p.y};A.redraw()}},
up(p){const f=m.from,d=m.drag;m.from=null;m.drag=null;if(!f||!p)return A.redraw();if(d){const t=zones.find(z=>z.target&&hit(p,z));return t?coat(d.j):A.redraw()}if(!hit(p,f.z))return A.redraw();f.z.pot!=null?coat(f.z.pot):f.z.run()}};
function controls(){if(!bar)return;bar.textContent='';const n=A.step,b=(t,f)=>{box.el('button',{type:'button',class:'lbtn'},bar,t).onclick=f};
if(n===0){b((m.water?'Take out':'Add')+' water',()=>flip('water'));b((m.air?'Take out':'Let in')+' air',()=>flip('air'));b((m.salt?'Take out':'Add')+' salt',()=>flip('salt'));b('Wait one week',wait)}
if(n===1)TRIO.forEach((J,j)=>b('Test: '+J.tag,()=>test(j)));
if(n===2&&m.day<7)b('Go to the next day',nextDay);
if(n===3)COATS.forEach((k,j)=>b('Use: '+k.tag,()=>coat(j)));
if(n===4){b('Dry the nail',()=>undo('dry'));b('Scrub the nail',()=>undo('scrub'))}
if(n===5&&m.i<CLAIMS.length){b('Ted is right',()=>judge(true));b('Ted is wrong',()=>judge(false))}
if(n<6)b('Start again',()=>LAB[n].go())}
function slip(k){let m='';
if(k==='wateronly')m='Water alone is not enough. Boiled water sealed under oil leaves a nail free of rust.';
if(k==='cold')m='Cold does not make rust. Iron needs water and oxygen from the air.';
if(k==='unfair')m='Two things changed, the salt and the nail size. Change only the salt.';
if(k==='time')m='The times differ, so you cannot tell whether salt or time did it.';
if(k==='newmetal')m='Paint does not change the iron. It is a cover that keeps water and air out.';
if(k==='soak')m='Paint does not soak rust up. It stops water and air reaching the iron.';
if(k==='undo')m='Rust is a new material. Drying removes water but does not turn rust back into iron.';
if(k==='towater')m='Rust is a flaky solid. It does not turn into water when dried.';
return m}
function quizNext(){no++;const Q=TESTS[no%TESTS.length],opts=[...Q.bad];opts.splice(no*2%3,0,[Q.good,'ok']);
exam.textContent='';box.el('b',{},box.el('p',{},exam),Q.q);const row=box.el('div',{class:'fl-pick',role:'group','aria-label':'Choose an answer'},exam),reply=box.el('p',{class:'fl-fb',role:'status','aria-live':'polite'},exam);
opts.forEach(([t,k])=>{box.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>{row.querySelectorAll('button').forEach(b=>b.disabled=true);const right=k==='ok',text=right?'Yes. '+Q.good+'.':slip(k);if(right)A.win();else A.sound.miss();reply.textContent=(right?'\u2713 ':'\u2717 ')+text+' ';box.el('button',{type:'button',class:'linkish'},reply,'Next question \u2192').onclick=quizNext;box.say(text)}});
A.cv.setAttribute('aria-label','Challenge: '+Q.q);box.say('Challenge: '+Q.q);A.redraw()}
function begin(text){clear();A.cv.setAttribute('aria-label',text);box.say(text);controls();A.redraw()}
function demo(n,act){LAB[n].go();let k=0;const go=()=>{if(A.step!==n||LAB[n].need()||k>20)return;act(k++);setTimeout(go,90)};setTimeout(go,140)}
const LAB=[
{h:'Make it rust',p:'Choose what goes in the jar with a steel nail.',predict:{q:'Will a nail in dry air rust in a week?',opts:['Yes, air is enough','No, it needs water too'],ans:1},task:'Make a nail rust',yay:'You made rust with water and air.',need:()=>m.made,act:()=>{if(!m.water)return flip('water');if(!m.air)return flip('air');wait()},say:'A jar with a steel nail. Switch water, air and salt, then wait a week.'},
{h:'Fair test',p:'The nails match. Only water and air change.',predict:{q:'Boiled water, sealed with oil. Will the nail rust?',opts:['Yes, water is enough','No, it needs air too'],ans:1},task:'Test all 3 jars',yay:'Only water and air together made rust.',need:()=>m.tried.length>=3,act:k=>test(k%3),say:'Three jars: water with no air, dry air, and water with air.'},
{h:'Add salt',p:'One jar has salt. Step through a week.',predict:{q:'Which nail will rust faster?',opts:['The one in plain water','The one in salty water'],ans:1},task:'Watch 7 days',yay:'Salt made rusting faster.',need:()=>m.day>=7,act:()=>nextDay(),say:'Two jars with nails, plain water and salty water, day by day.'},
{h:'Keep it out',p:'Drag a coating onto the nail, or tap one.',task:'Find 3 coatings that work',yay:'Each one keeps the iron from water and air.',need:()=>m.safe.length>=3,act:k=>coat([1,3,4][k%3]),say:'A nail in the rain with five coatings to try.'},
{h:'Undo it?',p:'Try two ways to get rid of rust.',task:'Try drying and scrubbing',yay:'Neither one turns rust back into iron.',need:()=>m.dried&&m.scrubbed,act:k=>undo(k%2?'scrub':'dry'),say:'A rusty nail with a dry button and a scrub button.'},
{h:'Is Ted right?',p:'Use what your jars showed.',task:'Check 4 claims',yay:'You checked all 4 claims.',need:()=>m.i>=CLAIMS.length,act:()=>judge(CLAIMS[m.i][1]),say:'Ted makes a claim about rust. Is he right?'},
{h:'Challenge',p:''}];
LAB.forEach((s,n)=>{s.go=n===6?()=>{clear();quizNext()}:()=>begin(s.say);if(s.task){s.show=()=>demo(n,s.act);s.onPredict=()=>check()}});
FK.shell(box,{steps:LAB,ratio:.9,tall:1.55,draw:()=>paint(),onStep:Z=>{exam.hidden=Z.step!==6;bar.hidden=Z.step===6;controls()},
init:Z=>{A=Z;clear();const low=box.el('div',{class:'fl-below'},A.below);bar=box.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab controls'},low);exam=box.el('div',{class:'fl-chal'},A.below);A.gest(pointer);controls()}}).start()})})();
