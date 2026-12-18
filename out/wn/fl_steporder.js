/* Flagship - Putting steps in order: first, next, then, last (Learning to Learn, ages 5-6). Data: steporder_art.js. */
(()=>{const {TONE,FONT,WORDS,JAM,JAMSTART,SOCK,PAIRS,PIP,SAYS,HEAD,DONE,SAY,QS}=STEPKIT;
VIS.reg('flagsteporder',c=>{c.fig.classList.add('young');
let A,btns,chal,qk=-1,spots=[];const st={};
const ink=k=>TONE[k][A.col.dark?1:0],X=()=>A.ctx;
const hit=(p,s)=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h;
function tell(t,oops){st.msg=t;st.oops=!!oops;(oops?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.check()}
/* step 0 */
function pickJam(i){if(A.step!==0||st.placed.includes(i))return;const want=st.placed.length;
if(i!==want){const W=JAM[want],G=JAM[i];let m='Not yet. '+W.t+' comes before '+G.t.toLowerCase()+'.';
if(i===2&&want<2)m='The lid goes on after the jam. Spread the jam first.';
if(i===3&&want<3)m='Cutting comes last, when the sandwich is made.';
if(want===0)m='Start with the bread. Get two slices of bread first.';
return tell(m,true)}
st.placed.push(i);tell(WORDS[want]+', '+JAM[i].t.toLowerCase()+'.'+(st.placed.length===4?' A jam sandwich!':''))}
/* step 1 */
function putWord(j,w){if(A.step!==1)return;if(w!==j){const m=w<j?'"'+WORDS[w]+'" comes earlier. This step is number '+(j+1)+', so it is "'+WORDS[j]+'".':'"'+WORDS[w]+'" comes later. This step is number '+(j+1)+', so it is "'+WORDS[j]+'".';return tell(m,true)}
st.words[j]=w;tell('Yes! '+WORDS[j]+', '+SOCK[j].t.toLowerCase()+'.'+(st.words.every(v=>v!=null)?' First, next, then, last.':''))}
/* step 2 */
function judgePair(v){const P=PAIRS[st.pi];if(A.step!==2||!P)return;const want=P.must<0?2:P.must;
if(v===want){st.pi++;return tell('Yes! '+P.why)}
if(want===2)return tell('Look again. '+P.why,true);
return tell((v===2?'No, these cannot swap. ':'That one comes second. ')+P.why,true)}
/* step 3 */
function tapFix(i){if(A.step!==3||st.fixed)return;if(st.sel==null){st.sel=i;return tell('Picked "'+PIP[st.fi].steps[i]+'". Now tap the card to swap it with.')}
if(st.sel===i){st.sel=null;return tell('Pick a card to swap.')}swapFix(st.sel,i)}
function swapFix(i,j){const P=PIP[st.fi],s=P.steps;[s[i],s[j]]=[s[j],s[i]];st.sel=null;st.swaps++;tell('Swapped two cards. Tap Check when the order looks right.')}
function checkFix(){const P=PIP[st.fi];if(A.step!==3||st.fixed)return;const ok=P.steps.every((t,i)=>t===RIGHT[st.fi][i]);
if(ok){st.fi++;if(st.fi>=PIP.length){st.fixed=true;return tell('All fixed! Every job is in an order that works.')}return tell('Yes! That order works. Next job: '+PIP[st.fi].name+'.')}
const s=P.steps;let m='Not yet. Look for a step that happens before the step it needs.';
if(s.indexOf('Put the other slice on top')<s.indexOf('Spread jam on one slice'))m='The lid is on before the jam. The jam must go on before the lid.';
else if(s.indexOf('Get two slices of bread')!==0&&st.fi===0)m='Start with the bread. Get two slices of bread first.';
else if(s.indexOf('Put on shoes')<s.indexOf('Put on socks'))m='The shoes are on before the socks. Socks go on before shoes.';
else if(s.indexOf('Drink the water')<s.indexOf('Pour water in the cup'))m='Drinking comes before pouring. Pour the water first, then drink.';
tell(m,true)}
const RIGHT=[JAM.map(j=>j.t),SOCK.map(j=>j.t),['Get a cup','Pour water in the cup','Drink the water']];
/* step 4 */
function judgePip(v){const S=SAYS[st.si];if(A.step!==4||!S)return;if(v===S.a){st.si++;return tell((S.a?'Right! ':'Yes, Pip is not right. ')+S.why)}tell('Look again. '+S.why,true)}
/* drawing */
function plate(r,o){A.paint.rrect(r.x,r.y,r.w,r.h,o.rad||12);X().fillStyle=o.fill;X().fill();if(o.edge){X().strokeStyle=o.edge;X().lineWidth=o.lw||2;X().stroke()}}
function write(t,x,y,o){o=o||{};X().font=(o.wt||800)+' '+(o.px||16)+FONT;X().fillStyle=o.col||ink('ink');X().textAlign=o.al||'left';X().textBaseline='middle';X().fillText(t,x,y)}
function fold(t,w,px){X().font='800 '+px+FONT;return t.split(' ').reduce((rows,wd)=>{const n=rows.length;if(n&&X().measureText(rows[n-1]+' '+wd).width<=w)rows[n-1]+=' '+wd;else rows.push(wd);return rows},[])}
function button(r,t,o){o=o||{};plate(r,{fill:o.fill||ink('pickbg'),edge:o.edge||ink('pick'),lw:2.5,rad:12});
const px=o.px||(A.narrow?16:18),R=fold(t,r.w-12,px);R.forEach((l,i)=>write(l,r.x+r.w/2,r.y+r.h/2+(i-(R.length-1)/2)*(px+3),{px,al:'center',col:o.col}))}
function slice(x,y,w,h,top){const k=X();k.fillStyle=ink('bread');A.paint.rrect(x,y,w,h,w*.18);k.fill();k.strokeStyle=ink('crust');k.lineWidth=Math.max(2,w*.07);k.stroke();
if(top==='jam'){k.fillStyle=ink('jam');A.paint.rrect(x+w*.14,y+h*.14,w*.72,h*.72,w*.1);k.fill()}
if(top==='butter'){k.fillStyle=ink('butter');A.paint.rrect(x+w*.14,y+h*.14,w*.72,h*.72,w*.1);k.fill()}}
function icon(kind,x,y,s){const k=X();
if(kind==='bread'){slice(x-s*.55,y-s*.2,s*.5,s*.5);slice(x+s*.05,y-s*.2,s*.5,s*.5);return}
if(kind==='jam'){slice(x-s*.3,y-s*.3,s*.6,s*.6,'jam');k.fillStyle=ink('soft');k.save();k.translate(x+s*.25,y-s*.35);k.rotate(.7);k.fillRect(0,0,s*.1,s*.5);k.restore();return}
if(kind==='lid'){slice(x-s*.3,y-s*.05,s*.6,s*.45,'jam');slice(x-s*.32,y-s*.32,s*.64,s*.3);return}
if(kind==='cut'){k.fillStyle=ink('bread');k.strokeStyle=ink('crust');k.lineWidth=Math.max(2,s*.05);[[-.1,1],[.1,-1]].forEach(([o,d])=>{k.beginPath();k.moveTo(x+s*o,y-s*.42);k.lineTo(x+s*(o+d*.42),y+s*.3);k.lineTo(x+s*o,y+s*.3);k.closePath();k.fill();k.stroke()});return}
if(kind==='sock'){k.fillStyle=ink('sock');[-.3,.3].forEach(q=>{A.paint.rrect(x+q*s-s*.12,y-s*.45,s*.24,s*.6,s*.08);k.fill();A.paint.rrect(x+q*s-s*.12,y+s*.0,s*.42,s*.22,s*.08);k.fill()});return}
if(kind==='shoe'){k.fillStyle=ink('shoe');[-.3,.3].forEach(q=>{k.beginPath();k.moveTo(x+q*s-s*.15,y-s*.35);k.lineTo(x+q*s+s*.05,y-s*.35);k.lineTo(x+q*s+s*.08,y+s*.05);k.lineTo(x+q*s+s*.28,y+s*.12);k.lineTo(x+q*s+s*.28,y+s*.28);k.lineTo(x+q*s-s*.15,y+s*.28);k.fill()});return}
if(kind==='coat'){k.fillStyle=ink('jam');k.beginPath();k.moveTo(x-s*.2,y-s*.4);k.lineTo(x+s*.2,y-s*.4);k.lineTo(x+s*.45,y-s*.1);k.lineTo(x+s*.3,y);k.lineTo(x+s*.25,y-s*.15);k.lineTo(x+s*.25,y+s*.4);k.lineTo(x-s*.25,y+s*.4);k.lineTo(x-s*.25,y-s*.15);k.lineTo(x-s*.3,y);k.lineTo(x-s*.45,y-s*.1);k.fill();return}
if(kind==='bag'){k.fillStyle=ink('sock');A.paint.rrect(x-s*.32,y-s*.25,s*.64,s*.62,s*.1);k.fill();k.strokeStyle=ink('sock');k.lineWidth=s*.07;k.beginPath();k.arc(x,y-s*.25,s*.18,Math.PI,0);k.stroke();return}
if(kind==='cup'){k.fillStyle=ink('plate');k.strokeStyle=ink('rim');k.lineWidth=2;k.beginPath();k.moveTo(x-s*.25,y-s*.35);k.lineTo(x+s*.25,y-s*.35);k.lineTo(x+s*.18,y+s*.35);k.lineTo(x-s*.18,y+s*.35);k.closePath();k.fill();k.stroke();return}}
function solved(){const s=A.step;if(s===0)return st.placed.length===4;if(s===1)return st.words.every(v=>v!=null);if(s===2)return st.pi>=PAIRS.length;if(s===3)return st.fixed;if(s===4)return st.si>=SAYS.length;return false}
function top(){const px=A.narrow?17:19,s=A.step,ok=s<5&&solved(),bn=ok?DONE[s]:null,t=s===5?'Challenge: steps in order':bn||HEAD[s],R=fold(t,A.W-36,px),h=R.length*(px+6)+12;
plate({x:8,y:6,w:A.W-16,h},{fill:bn?ink('goodbg'):ink('card'),edge:bn?ink('good'):ink('rim'),lw:bn?3:1.5});R.forEach((r,j)=>write(r,18,12+j*(px+6)+px/2,{px}));let y=h+10;
if(st.msg&&s<5)fold(st.msg,A.W-24,px-2).slice(0,3).forEach(r=>{write(r,12,y+px/2,{px:px-2,col:st.oops?ink('warn'):ink('good'),wt:700});y+=px+3});return y+2}
function jamScene(y0){const n=st.placed.length,rh=Math.min(50,(A.H-y0-16)/5.2),gp=6;
for(let j=0;j<4;j++){const r={x:12,y:y0+j*(rh+gp),w:A.W-24,h:rh},i=st.placed[j];
plate(r,{fill:i!=null?ink('goodbg'):ink('slot'),edge:i!=null?ink('good'):ink('rim'),lw:2,rad:10});
write(WORDS[j],r.x+10,r.y+rh/2,{px:A.narrow?15:17,col:ink('soft')});
if(i!=null){icon(JAM[i].k,r.x+78,r.y+rh/2,rh*.8);write(JAM[i].t,r.x+104,r.y+rh/2,{px:A.narrow?15:17})}else write('?',r.x+80,r.y+rh/2,{px:18,col:ink('soft')});
spots.push({k:'slot',j,...r})}
const cy=y0+4*(rh+gp)+4,left=JAMSTART.filter(i=>!st.placed.includes(i)),cw=(A.W-24-gp*(left.length-1))/Math.max(1,left.length);
left.forEach((i,q)=>{const r={x:12+q*(cw+gp),y:cy,w:cw,h:Math.max(70,A.H-cy-12)};plate(r,{fill:ink('card'),edge:ink('pick'),lw:2.5,rad:12});
icon(JAM[i].k,r.x+r.w/2,r.y+r.h*.36,Math.min(46,r.w*.6));const R=fold(JAM[i].t,r.w-8,A.narrow?13:15);R.forEach((l,z)=>write(l,r.x+r.w/2,r.y+r.h*.66+z*16,{px:A.narrow?13:15,al:'center'}));
spots.push({k:'jam',i,...r})})}
function wordScene(y0){const rh=Math.min(62,(A.H-y0-90)/4),gp=8;
SOCK.forEach((S,j)=>{const r={x:12,y:y0+j*(rh+gp),w:A.W-24,h:rh},w=st.words[j];
plate(r,{fill:ink('card'),edge:ink('rim'),lw:1.5,rad:12});icon(S.k,r.x+30,r.y+rh/2,rh*.75);write(S.t,r.x+60,r.y+rh/2,{px:A.narrow?15:17});
const wr={x:r.x+r.w-92,y:r.y+8,w:84,h:rh-16};plate(wr,{fill:w!=null?ink('goodbg'):ink('slot'),edge:w!=null?ink('good'):ink('pick'),lw:2,rad:10});
write(w!=null?WORDS[w]:'?',wr.x+42,wr.y+wr.h/2,{px:16,al:'center'});spots.push({k:'wslot',j,...r})});
const wy=y0+4*(rh+gp)+6,bw=(A.W-24-18)/4;WORDS.forEach((w,j)=>{if(st.words.includes(j))return;const left=WORDS.filter((q,z)=>!st.words.includes(z)).indexOf(w),cnt=WORDS.filter((q,z)=>!st.words.includes(z)).length;
const r={x:(A.W-(bw*cnt+6*(cnt-1)))/2+left*(bw+6),y:wy,w:bw,h:52};button(r,w);spots.push({k:'word',w:j,...r});
if(st.drag&&st.drag.k==='word'&&st.drag.w===j)write(w,st.drag.x,st.drag.y-20,{px:18,al:'center',col:ink('pick')})})}
function pairScene(y0){const P=PAIRS[st.pi];if(!P){write('5 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
write((st.pi+1)+' of '+PAIRS.length,A.W-16,y0+10,{px:13,al:'right',col:ink('soft'),wt:700});
const w=(A.W-36)/2,ch=Math.min(120,(A.H-y0-170));
[P.a,P.b].forEach((t,i)=>{const r={x:12+i*(w+12),y:y0+22,w,h:ch};plate(r,{fill:ink('card'),edge:ink('rim'),lw:2,rad:14});
const R=fold(t,w-16,A.narrow?16:18);R.forEach((l,z)=>write(l,r.x+w/2,r.y+ch/2+(z-(R.length-1)/2)*22,{px:A.narrow?16:18,al:'center'}))});
const labs=[[0,P.a+' first'],[1,P.b+' first'],[2,'They can swap']],bh=52,by=y0+22+ch+12;
labs.forEach(([v,t],i)=>{const r={x:12,y:by+i*(bh+8),w:A.W-24,h:bh};button(r,t);spots.push({k:'pair',v,...r})})}
function fixScene(y0){const P=PIP[st.fi];if(st.fixed){write('All fixed ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}
write('Pip\'s order for '+P.name,14,y0+10,{px:A.narrow?15:17});write((st.fi+1)+' of '+PIP.length,A.W-14,y0+10,{px:13,al:'right',col:ink('soft'),wt:700});
const n=P.steps.length,ch=Math.min(64,(A.H-y0-100)/n),gp=8;st.rows=[];
P.steps.forEach((t,i)=>{const r={x:46,y:y0+24+i*(ch+gp),w:A.W-58,h:ch};plate({x:8,y:r.y,w:32,h:ch},{fill:ink('card'),edge:ink('rim'),lw:1.5,rad:8});write(String(i+1),24,r.y+ch/2,{px:17,al:'center',col:ink('soft')});
plate(r,{fill:st.sel===i?ink('pickbg'):ink('card'),edge:st.sel===i?ink('warn'):ink('pick'),lw:st.sel===i?3.5:2.5,rad:12});write(t,r.x+14,r.y+ch/2,{px:A.narrow?15:17});spots.push({k:'fix',i,...r});st.rows.push(r)});
const y=y0+24+n*(ch+gp)+2,r={x:A.W*.3,y,w:A.W*.4,h:46};button(r,'Check',{fill:ink('goodbg'),edge:ink('good')});spots.push({k:'checkfix',...r})}
function pipScene(y0){const S=SAYS[st.si];if(!S){write('5 checked ✓',A.W/2,y0+60,{px:22,al:'center',col:ink('good')});return}const k=X(),px=A.W*.12,py=y0+64,r=Math.min(30,A.W*.075);
k.fillStyle=ink('pip');k.beginPath();k.arc(px,py+r*1.3,r*.9,Math.PI,0);k.fill();k.fillStyle=ink('skin');k.beginPath();k.arc(px,py,r,0,7);k.fill();
k.fillStyle=ink('ink');[-.35,.35].forEach(q=>{k.beginPath();k.arc(px+q*r,py-r*.1,r*.09,0,7);k.fill()});k.strokeStyle=ink('warn');k.lineWidth=2;k.beginPath();k.arc(px,py+r*.2,r*.4,.2,Math.PI-.2);k.stroke();
const bx=px+r+14,bw=A.W-bx-14,R=fold('"'+S.s+'"',bw-20,A.narrow?16:18),bh=R.length*23+20;plate({x:bx,y:py-bh/2,w:bw,h:bh},{fill:ink('card'),edge:ink('rim'),lw:2,rad:16});
R.forEach((l,q)=>write(l,bx+10,py-bh/2+20+q*23,{px:A.narrow?16:18}));write((st.si+1)+' of '+SAYS.length,A.W-16,y0+12,{px:13,al:'right',col:ink('soft'),wt:700});
['Right','Not right'].forEach((t,j)=>{const w=(A.W-40)/2,rr={x:16+j*(w+8),y:A.H-104,w,h:62};button(rr,t,{px:20});spots.push({k:'pip',v:j===0,...rr})})}
function draw(){spots=[];X().fillStyle=ink('bg');X().fillRect(0,0,A.W,A.H);const y=top(),s=A.step;
if(s===0)jamScene(y);else if(s===1)wordScene(y);else if(s===2)pairScene(y);else if(s===3)fixScene(y);else if(s===4)pipScene(y);
else{const cw=Math.min(96,(A.W-40)/4),ch=Math.min(A.H-y-20,cw*2.4),gp=(A.W-24-4*cw)/3;JAM.forEach((J,i)=>{const r={x:12+i*(cw+gp),y:y+10,w:cw,h:ch};plate(r,{fill:ink('card'),edge:ink('pick'),lw:2.5,rad:12});write(WORDS[i],r.x+cw/2,r.y+22,{px:A.narrow?14:16,al:'center',col:ink('soft')});icon(J.k,r.x+cw/2,r.y+ch*.42,Math.min(50,cw*.7));const R=fold(J.t,cw-8,A.narrow?12:14);R.forEach((l,z)=>write(l,r.x+cw/2,r.y+ch*.66+z*15,{px:A.narrow?12:14,al:'center'}))})}A.fx.draw(X())}
/* pointer */
function down(p){if(A.step>4)return false;const z=spots.slice().reverse().find(z=>hit(p,z));if(!z)return false;
if(z.k==='jam'||z.k==='word'||z.k==='fix')st.drag={...z,x:p.x,y:p.y,x0:p.x,y0:p.y,moved:false};else st.press=z;return true}
function move(p){const d=st.drag;if(!d)return;d.x=p.x;d.y=p.y;if(Math.hypot(p.x-d.x0,p.y-d.y0)>10)d.moved=true;A.redraw()}
function up(p){const d=st.drag,pr=st.press;st.drag=null;st.press=null;if(!p)return A.redraw();
if(d){if(d.k==='jam'){if(d.moved&&!spots.some(z=>z.k==='slot'&&hit(p,z)))return A.redraw();return pickJam(d.i)}
if(d.k==='word'){const z=spots.find(z=>z.k==='wslot'&&hit(p,z));if(z)return putWord(z.j,d.w);if(d.moved)return A.redraw();st.selWord=d.w;return tell('Picked "'+WORDS[d.w]+'". Now tap the step it goes with.')}
if(d.k==='fix'){if(!d.moved)return tapFix(d.i);const j=st.rows.findIndex(r=>hit(p,r));if(j>=0&&j!==d.i)swapFix(d.i,j);return A.redraw()}}
if(pr&&hit(p,pr)){if(pr.k==='slot'&&A.step===0)tell('Tap a step card below, or drag it here.');
if(pr.k==='wslot'){if(st.selWord!=null){const w=st.selWord;st.selWord=null;putWord(pr.j,w)}else tell('Tap a sequence word first.')}
if(pr.k==='pair')judgePair(pr.v);if(pr.k==='checkfix')checkFix();if(pr.k==='pip')judgePip(pr.v)}}
/* buttons */
function controls(){if(!btns)return;btns.innerHTML='';const s=A.step;if(s>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
if(s===0)JAMSTART.forEach(i=>{if(!st.placed.includes(i))add(JAM[i].t,()=>pickJam(i))});
if(s===1){WORDS.forEach((w,j)=>{if(!st.words.includes(j))add(w,()=>{st.selWord=j;tell('Picked "'+w+'". Now tap the step it goes with.')})});
SOCK.forEach((S,j)=>{if(st.words[j]==null)add('Step '+(j+1)+': '+S.t,()=>{if(st.selWord==null)return tell('Tap a sequence word first.');const w=st.selWord;st.selWord=null;putWord(j,w)})})}
if(s===2&&PAIRS[st.pi]){const P=PAIRS[st.pi];add(P.a+' first',()=>judgePair(0));add(P.b+' first',()=>judgePair(1));add('They can swap',()=>judgePair(2))}
if(s===3&&!st.fixed){PIP[st.fi].steps.forEach((t,i)=>add('Card '+(i+1)+': '+t,()=>tapFix(i)));add('Check',checkFix)}
if(s===4&&SAYS[st.si]){add('Pip is right',()=>judgePip(true));add('Pip is not right',()=>judgePip(false))}
add('Start again',()=>STEPS[s].go(A))}
/* challenge */
function slip(tag){let m='Put the steps in an order that works.';
if(tag==='bread')m='Start with the bread. Get two slices of bread first.';
if(tag==='lid')m='The lid goes on after the jam. Spread the jam first, then put the lid on.';
if(tag==='word')m='"First" tells the step at the start. "Last" tells the step at the end.';
if(tag==='socks')m='Socks go on before shoes. Shoes go over socks.';
if(tag==='swap')m='Socks and shoes cannot swap. Socks must go on first.';
if(tag==='canswap')m='Butter or jam first both work. These steps can swap.';
return m}
function ask(){qk++;const Q=QS[qk%QS.length],r=qk%3,all=[[Q.a,'ok'],...Q.o],list=[...all.slice(r),...all.slice(0,r)];
chal.innerHTML='<p><b>'+Q.q+'</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>';
const row=chal.querySelector('.fl-pick');list.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>grade(tag,Q)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function grade(tag,Q){chal.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok',t=ok?'Yes: '+Q.a:slip(tag);ok?A.win():A.sound.miss();
fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
function clear(){for(const k in st)delete st[k];Object.assign(st,{placed:[],words:[null,null,null,null],selWord:null,pi:0,fi:0,sel:null,swaps:0,fixed:false,si:0,drag:null,press:null,msg:null,oops:false,check:()=>{}});
PIP.forEach((P,i)=>{P.steps=RIGHT[i].slice();const b=P.bad;[P.steps[b[0]],P.steps[b[1]]]=[P.steps[b[1]],P.steps[b[0]]]})}
function begin(i){clear();c.say(SAY[i]);A.cv.setAttribute('aria-label',SAY[i]);st.check=()=>{if(A.step===i&&!A.isDone&&solved()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function demo(i){STEPS[i].go();const plan=[];
if(i===0)[0,1,2,3].forEach(j=>plan.push(()=>pickJam(j)));
if(i===1)[0,1,2,3].forEach(j=>plan.push(()=>putWord(j,j)));
if(i===2)PAIRS.forEach(P=>plan.push(()=>judgePair(P.must<0?2:P.must)));
if(i===3)PIP.forEach(P=>plan.push(()=>{P.steps=RIGHT[PIP.indexOf(P)].slice();checkFix()}));
if(i===4)SAYS.forEach(S=>plan.push(()=>judgePip(S.a)));
let n=0;const next=()=>{if(n>=plan.length)return;plan[n++]();setTimeout(next,450)};setTimeout(next,200)}
const STEPS=[
{h:'Make a jam sandwich',p:'Tap the steps in the order that works.',
predict:{q:'What comes first when you make a jam sandwich?',opts:['Spread jam on one slice','Get two slices of bread'],ans:1},
task:'Put 4 steps in order',show:()=>demo(0),go:()=>begin(0)},
{h:'First, next, then, last',p:'Put a sequence word on each step.',
predict:{q:'Which word goes with the last step?',opts:['Next','Last'],ans:1},
task:'Put 4 words on the steps',show:()=>demo(1),go:()=>begin(1)},
{h:'Must come first, or can swap?',p:'Must one step come first, or can they swap?',
predict:{q:'Socks and shoes: which must come first?',opts:['Shoes','Socks'],ans:1},
task:'Check 5 pairs of steps',show:()=>demo(2),go:()=>begin(2)},
{h:'Fix Pip\'s order',p:'Swap two cards to fix the order. Then check.',task:'Fix 3 jobs',show:()=>demo(3),go:()=>begin(3)},
{h:'Is Pip right?',p:'Pip the puppet says something. Is Pip right?',task:'Check 5 things Pip says',show:()=>demo(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.check()});
FK.shell(c,{steps:STEPS,ratio:.74,tall:1.45,draw:()=>draw(),onStep:Z=>{chal.hidden=Z.step!==5;btns.hidden=Z.step===5;controls()},
init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
A.gest({down,move,up});controls()}}).start()})})();
