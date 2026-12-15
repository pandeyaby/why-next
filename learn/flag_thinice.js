/* Flagship – Frozen ponds and lakes: stay off the ice (Personal & Social, ages 8-9).
   A drawn frozen pond in a park. Five scenes: test six spots and see that every one is far thinner than the 15 cm
   one person needs, with the thinnest by reeds, the pipe and the bank; sort winter-walk choices into do it or don't;
   three moments (a ball on the ice, a friend who wants to slide, ice that held someone yesterday); a dog through
   the ice (stay off, shout, call it to a low bank); and a person through the ice (call 999, keep still, slide them a
   football). Cards can be tapped or dragged to the child; every card and spot has a button twin and every result
   is read out. Data and sources: thinice_art.js. */
(()=>{const {HUE,FONT,NEED,SPOTS,SORT,BALL,DOG,SAVE,HEAD,TELL,WON,QS}=ICEKIT;
VIS.reg('flagthinice',c=>{
let A,ctl,quiz,qn=-1,run=0,hold=null,zones=[];const S={};
const hue=k=>HUE[k][A.col.dark?1:0],X=()=>A.ctx,inside=(p,r)=>p&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* the cards for this scene: [key, label] */
function cards(){const i=A.step;if(i===1)return [['do','Do it'],['dont',"Don't"]];
 if(i===2)return BALL[Math.min(S.k,BALL.length-1)][1].map((x,j)=>[String(j),x[0]]);
 if(i===3||i===4)return (i===3?DOG:SAVE).map((x,j)=>[String(j),x[0]]);return []}
/* is the scene finished? */
function complete(){const i=A.step;if(i===0)return S.tested.length>=SPOTS.length;if(i===1)return S.k>=SORT.length;if(i===2)return S.k>=BALL.length;
 if(i===3||i===4)return S.got.length>=3;return false}
/* say what happened: canvas note, live region, canvas label, fresh buttons, then test the task */
function tell(t,bad){S.note=t;S.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);buttons();A.redraw();S.test()}
/* ---------- scene actions ---------- */
function test(key){const s=SPOTS.find(x=>x[0]===key);S.pick=key;if(!S.tested.includes(key))S.tested.push(key);const left=SPOTS.length-S.tested.length;
 tell(`${s[1]}: ${s[2]} cm. ${s[5]}`+(left?` ${left} more to test.`:''))}
function sort(key){const R=SORT[S.k];if(!R)return;if((key==='do')!==!!R[1])return tell((R[1]?'That one is a do. ':'That one is a don\'t. ')+R[2],true);
 S.k++;S.done.push(R);tell((R[1]?'✓ Do it. ':'✗ Don\'t. ')+R[2])}
function moment(key){const R=BALL[S.k];if(!R)return;const C=R[1][+key];if(!C[1]){S.crack=true;return tell(C[2],true)}S.crack=false;S.k++;tell(C[2])}
function pickFrom(L,key){const j=+key,C=L[j];if(!C[1]){S.oops=j;return tell(C[2],true)}S.oops=null;if(!S.got.includes(j))S.got.push(j);
 const left=3-S.got.length;tell(C[2]+(left?` ${left} more to find.`:''))}
const ACT=[test,sort,moment,k=>pickFrom(DOG,k),k=>pickFrom(SAVE,k)],act=k=>ACT[A.step]&&ACT[A.step](k);
/* ---------- drawing helpers ---------- */
function box(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad||12);X().fillStyle=fill;X().fill();if(line){X().strokeStyle=line;X().lineWidth=lw||1.5;X().stroke()}}
function txt(t,x,y,px,col,al,wt){const k=X();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function rows(t,w,px){const k=X(),out=[];k.font=`800 ${px}${FONT}`;for(const s of t.split(' ')){const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)}return out}
function dot(x,y,r,col){const k=X();k.fillStyle=col;k.beginPath();k.arc(x,y,r,0,7);k.fill()}
function line(x0,y0,x1,y1,w,col){const k=X();k.strokeStyle=col;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(x0,y0);k.lineTo(x1,y1);k.stroke()}
function banner(){const px=A.narrow?16:18,i=Math.min(A.step,4),won=A.step<5&&complete(),t=A.step===5?'Challenge: winter ice safety.':won?WON[i]:HEAD[i],L=rows(t,A.W-36,px),h=L.length*(px+6)+12;
 box({x:8,y:6,w:A.W-16,h},won?hue('okbg'):hue('card'),won?hue('ok'):hue('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(S.note&&!won&&A.step<5){rows(S.note,A.W-24,px-2).slice(0,3).forEach(r=>{txt(r,12,y+px/2,px-2,S.bad?hue('bad'):hue('ok'),'left',700);y+=px+3});y+=2}return y}
/* the park and its pond between y0 and y1; returns a function from pond coordinates (0-1) to the canvas */
function pond(y0,y1){const k=X(),cx=A.W/2,cy=(y0+y1)/2+6,rx=A.W*.42,ry=(y1-y0)*.36;X().fillStyle=hue('bank');X().fillRect(8,y0,A.W-16,y1-y0);
 k.fillStyle=hue('ice');k.strokeStyle=hue('iceln');k.lineWidth=3;k.beginPath();k.ellipse(cx,cy,rx,ry,0,0,7);k.fill();k.stroke();
 const P=(u,v)=>({x:cx+(u-.5)*2*rx,y:cy+(v-.5)*2*ry,s:ry});
 for(let j=0;j<6;j++){const p=P(.12+j*.025,.62);line(p.x,p.y+ry*.12,p.x+(j%2?3:-3),p.y-ry*.28,3,'#15803d')}
 const pp=P(.97,.5);box({x:pp.x-6,y:pp.y-7,w:A.W-pp.x,h:14},'#64748b',null,0,3);
 const tp=P(.42,.06);line(tp.x,tp.y,tp.x,tp.y-ry*.2,6,'#78350f');dot(tp.x,tp.y-ry*.32,ry*.22,'#166534');
 const sp=P(.72,.3);k.fillStyle=hue('snow');k.beginPath();k.ellipse(sp.x,sp.y,rx*.16,ry*.13,0,0,7);k.fill();return P}
function cracks(x,y,r){for(let j=0;j<5;j++){const a=j*1.26+.3;line(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r*.6,2.5,hue('bad'))}}
function hole(x,y,r){const k=X();k.fillStyle=hue('water');k.beginPath();k.ellipse(x,y,r,r*.5,0,0,7);k.fill();cracks(x,y,r*1.5)}
/* a person: child or grown-up, standing on footY */
function person(x,fy,h,top,label,arms){const r=h*.15,hy=fy-h+r;line(x-r*.4,fy-h*.38,x-r*.45,fy,r*.45,'#475569');line(x+r*.4,fy-h*.38,x+r*.45,fy,r*.45,'#475569');
 A.paint.rrect(x-r,hy+r*.9,r*2,h*.42,r*.5);X().fillStyle=top;X().fill();if(arms)line(x+r,hy+r*1.4,x+r*2.2,hy-r*.3,r*.4,top);dot(x,hy,r,'#d8a47f');dot(x,hy-r*.45,r*.75,'#3f2a14');dot(x,hy+r*.1,r*.8,'#d8a47f');
 if(label)txt(label,x,fy+12,A.narrow?13:14,hue('ink'),'center',800);return {x:x-r*2.5,y:hy-r*1.5,w:r*5,h:fy-hy+r*1.5+18}}
function dog(x,y,s){const k=X();k.fillStyle='#92400e';k.beginPath();k.ellipse(x,y,s,s*.5,0,0,7);k.fill();dot(x+s*.95,y-s*.35,s*.38,'#92400e');dot(x+s*1.1,y-s*.4,s*.07,'#0f172a')}
/* the card row at the bottom; 2 columns on a phone, up to 3 on a wide screen */
function cardGrid(C,bottom){const cols=A.narrow?Math.min(2,C.length):Math.min(3,C.length),n=Math.ceil(C.length/cols),ch=A.narrow?54:58,gap=8,cw=(A.W-20-gap*(cols-1))/cols,top=bottom-n*(ch+gap);
 C.forEach(([key,label],j)=>{const held=hold&&hold.key===key&&hold.x!=null,got=S.got&&S.got.includes(+key)&&A.step>2,r={x:held?hold.x-cw/2:10+(j%cols)*(cw+gap),y:held?hold.y-ch/2:top+Math.floor(j/cols)*(ch+gap),w:cw,h:ch};
  box(r,got?hue('okbg'):hue('card'),held?hue('sel'):got?hue('ok'):hue('edge'),held?3.5:2.5,12);const px=A.narrow?14:15;
  rows((got?'✓ ':'')+label,cw-12,px).slice(0,2).forEach((s,i,a)=>txt(s,r.x+cw/2,r.y+ch/2+(i-(a.length-1)/2)*(px+3),px,hue('ink'),'center',800));zones.push({kind:'card',key,...r})});return top}
function summary(y,lines){txt('All done ✓',A.W/2,y+16,18,hue('ok'),'center',800);lines.forEach((s,j)=>txt(s,A.W/2,y+46+j*26,A.narrow?15:17,hue('ink'),'center',800))}
/* ---------- scenes ---------- */
function testScene(y){const gh=A.narrow?150:130,gy=A.H-gh-8,P=pond(y,gy-8),bw=(A.W-60)/SPOTS.length,sc=(gh-40)/(NEED+3),base=gy+gh-22;
 SPOTS.forEach(([key,name,cm,u,v],j)=>{const p=P(u,v),t=S.tested.includes(key),r=A.narrow?17:19;dot(p.x,p.y,r+3,S.pick===key?hue('sel'):hue('edge'));dot(p.x,p.y,r,t?hue('okbg'):hue('card'));
  txt(String(j+1),p.x,p.y,15,hue('ink'),'center',800);zones.push({kind:'spot',key,x:p.x-r-6,y:p.y-r-6,w:2*r+12,h:2*r+12});
  const bx=40+j*bw+bw*.2;txt(String(j+1),bx+bw*.3,base+12,13,hue('dim'),'center',800);if(t){box({x:bx,y:base-cm*sc,w:bw*.6,h:cm*sc},hue('bar'),null,0,3);txt(cm+'',bx+bw*.3,base-cm*sc-9,13,hue('ink'),'center',800)}});
 const ny=base-NEED*sc,k=X();k.setLineDash([6,5]);line(34,ny,A.W-14,ny,2.5,hue('need'));k.setLineDash([]);txt(`${NEED} cm: least ice to hold one person`,A.W-16,ny-10,A.narrow?12:13,hue('ink'),'right',800);
 line(34,base,A.W-14,base,2,hue('edge'));txt('Ice depth at each spot (cm)',14,gy+8,A.narrow?13:14,hue('dim'),'left',800);txt('spot',20,base+12,12,hue('dim'),'center',700)}
function walkScene(y){if(S.k>=SORT.length)return summary(y,['Do: lead, path, stay close','Don\'t: throw, slide, stamp']);
 const top=cardGrid(cards(),A.H-8),R=SORT[S.k],L=rows(R[0],A.W-40,A.narrow?17:19),ty=top-L.length*24-12;
 const P=pond(y,ty-10),fy=P(.5,1).y+P(.5,1).s*.25;person(A.W*.16,Math.min(fy,ty-18),Math.min(70,(ty-y)*.45),'#2563eb','You');dog(A.W*.27,Math.min(fy,ty-18)-8,10);
 L.forEach((s,j)=>txt(s,A.W/2,ty+j*24+10,A.narrow?17:19,hue('ink'),'center',800));txt(`Card ${S.k+1} of ${SORT.length}`,A.W-14,ty-6,12,hue('dim'),'right',700);zones.push({kind:'who',x:0,y:y,w:A.W,h:ty-y})}
function momentScene(y){if(S.k>=BALL.length)return summary(y,['Ball: leave it, tell a grown-up','Friend: say no','Yesterday: still stay off']);
 const top=cardGrid(cards(),A.H-8),L=rows(BALL[S.k][0],A.W-40,A.narrow?16:18),ty=top-L.length*22-10,P=pond(y,ty-10),b=P(.62,.8);
 if(S.k===0){dot(b.x,b.y,9,'#dc2626');if(S.crack)cracks(b.x-20,b.y+6,26)}else if(S.k===1){person(P(.7,.55).x,P(.7,.55).y,46,'#16a34a','Friend',1);if(S.crack)cracks(P(.7,.55).x,P(.7,.55).y,30)}
 else{for(let j=0;j<4;j++)dot(P(.3+j*.12,.55).x,P(.3+j*.12,.55).y,4,hue('edge'));if(S.crack)cracks(P(.66,.55).x,P(.66,.55).y,30)}
 const who=person(A.W*.12,ty-16,Math.min(64,(ty-y)*.45),'#2563eb','You');zones.push({kind:'who',...who});L.forEach((s,j)=>txt(s,A.W/2,ty+j*22+8,A.narrow?16:18,hue('ink'),'center',800))}
function rescueScene(y,L,dogCase){const top=cardGrid(cards(),A.H-8),ty=top-10,P=pond(y,ty),h=P(.55,.45),got=k=>S.got.includes(k);
 if(dogCase){if(got(2)){const lb=P(.2,.95);dog(lb.x,lb.y+4,15);txt('low bank',lb.x-14,lb.y+24,13,hue('ink'),'left',800)}else{hole(h.x,h.y,30);dog(h.x-4,h.y-4,15)}}
 else{hole(h.x,h.y,30);dot(h.x,h.y-10,12,'#d8a47f');line(h.x-12,h.y-2,h.x-26,h.y+2,5,'#ea580c');line(h.x+12,h.y-2,h.x+26,h.y+2,5,'#ea580c');txt('Sam',h.x,h.y-30,13,hue('ink'),'center',800);
  if(got(2))dot(h.x+30,h.y+4,8,'#f97316');if(got(0))txt('📞 999',A.W*.3,ty-50,15,hue('ink'),'center',800)}
 if(S.oops!=null&&!L[S.oops][1])cracks(A.W*.2,ty-34,24);const who=person(A.W*.1,ty-14,Math.min(60,(ty-y)*.42),'#2563eb','You');zones.push({kind:'who',...who});
 if(got(1)&&dogCase)person(A.W*.9,ty-14,Math.min(70,(ty-y)*.5),'#7c3aed','Grown-up');txt(`Right things: ${S.got.length} of 3`,A.W-14,y+12,13,hue('dim'),'right',800)}
function chalScene(y){const Q=QS[qn%QS.length]||QS[0],P=pond(y,A.H-14),h=P(.55,.5);if(Q.show==='ball')dot(h.x,h.y,9,'#dc2626');
 if(Q.show==='dog'){hole(h.x,h.y,20);dog(h.x,h.y-4,10)}if(Q.show==='sam'){hole(h.x,h.y,22);dot(h.x,h.y-10,10,'#d8a47f')}person(A.W*.1,A.H-24,60,'#2563eb','You')}
function draw(){zones=[];X().fillStyle=hue('back');X().fillRect(0,0,A.W,A.H);const y=banner(),i=Math.min(A.step,5);
 if(i===0)testScene(y);else if(i===1)walkScene(y);else if(i===2)momentScene(y);else if(i===3)rescueScene(y,DOG,1);else if(i===4)rescueScene(y,SAVE,0);else chalScene(y);A.fx.draw(X())}
/* ---------- pointer: tap a spot or a card, or drag a card to the child ---------- */
function down(p){if(A.step>4)return false;const sp=zones.find(q=>q.kind==='spot'&&inside(p,q));if(sp){act(sp.key);return false}
 const z=zones.slice().reverse().find(q=>q.kind==='card'&&inside(p,q));if(!z)return false;hold={key:z.key,x:null,y:null,x0:p.x,y0:p.y};return true}
function move(p){if(!hold)return;if(hold.x==null&&Math.hypot(p.x-hold.x0,p.y-hold.y0)<10)return;hold.x=p.x;hold.y=p.y;A.redraw()}
function up(p){const h=hold;hold=null;if(!h)return;if(h.x==null)return act(h.key);if(zones.find(q=>q.kind==='who'&&inside(p,q)))return act(h.key);tell('Drop the card on the picture, or just tap it.',true)}
/* ---------- buttons for everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';if(A.step>4)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(A.step===0)SPOTS.forEach(([key,name],j)=>add(`Test ${j+1}: ${name}`,()=>act(key)));else if(!complete())cards().forEach(([key,label])=>add(label,()=>act(key)));add('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Stay off the ice, keep back from the edge, and if someone falls in: shout, call 999 and slide something that floats.';
 if(tag==='looks')m='You cannot tell by looking. White, thick-looking ice can be thin underneath.';
 if(tag==='edge')m='The edge is where the ice is thinnest of all.';
 if(tag==='middle'||tag==='same')m='The thinnest ice is by reeds, trees, pipes and the bank, and you cannot see it from the top.';
 if(tag==='fetch'||tag==='foot')m='Leave it and tell a grown-up. Ice can hold one foot, then crack under your whole weight.';
 if(tag==='followdog'||tag==='stick')m='Stay off and call the dog to a low bank. Dogs nearly always get out; people who follow them fall in.';
 if(tag==='pull'||tag==='jump')m='Never go onto the ice or into the water. Then there would be two people to save.';
 if(tag==='sinks')m='A stone sinks. Slide something that floats, like a football or a plastic bottle.';
 if(tag==='later')m='Get help now: shout and call 999 straight away, and slide them something that floats.';
 if(tag==='yesterday'||tag==='lighter')m='Ice changes every day, and no one can tell by looking how much it can hold. Stay off.';
 if(tag==='thin'||tag==='nocrack')m='Safety groups say at least 15 cm of clear ice for one person. UK ponds are very rarely that thick.';
 return m}
function ask(){qn++;const Q=QS[qn%QS.length],r=qn%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function reset(){run++;hold=null;for(const k in S)delete S[k];Object.assign(S,{k:0,tested:[],done:[],got:[],pick:null,crack:false,oops:null,note:null,bad:false,test:()=>{}})}
function begin(i){reset();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);
 S.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};buttons();A.redraw()}
/* Show me: the right moves, one at a time */
function auto(i){STEPS[i].go();const r=run,acts=[],right=L=>L.map((x,j)=>x[1]?j:-1).filter(j=>j>=0);
 if(i===0)SPOTS.forEach(s=>acts.push(()=>test(s[0])));
 if(i===1)SORT.forEach(R=>acts.push(()=>sort(R[1]?'do':'dont')));
 if(i===2)BALL.forEach(R=>acts.push(()=>moment(String(right(R[1])[0]))));
 if(i===3)right(DOG).forEach(j=>acts.push(()=>pickFrom(DOG,String(j))));
 if(i===4)right(SAVE).forEach(j=>acts.push(()=>pickFrom(SAVE,String(j))));
 acts.forEach((f,k)=>setTimeout(()=>{if(r===run)f()},(k+1)*380))}
const STEPS=[
{h:'Thin spots you cannot see',p:'Pond ice can look thick and white all over. Test it and see.',
 predict:{q:'The ice looks white and thick. Is it the same thickness all over?',opts:['Yes, it looks the same','No, some spots are much thinner'],ans:1},
 task:'Test all 6 spots',show:()=>auto(0),go:()=>begin(0)},
{h:'A safe winter walk',p:'Keep back from the edge, and keep the dog close.',
 task:'Sort all 6 cards',show:()=>auto(1),go:()=>begin(1)},
{h:'Leave it, say no, stay off',p:'Three things happen on your walk by the pond.',
 predict:{q:'Your ball is on the ice, only 3 steps out. Can you get it?',opts:['Yes, if you are quick','No, leave it and tell a grown-up'],ans:1},
 task:'Get through all 3',show:()=>auto(2),go:()=>begin(2)},
{h:'Never follow a dog onto ice',p:'Rex chases a duck onto the ice. The ice breaks!',
 predict:{q:'Your dog falls through the ice. Should you go out to help it?',opts:['Yes, quickly','No, stay off and call it to the bank'],ans:1},
 task:'Pick the 3 right things',show:()=>auto(3),go:()=>begin(3)},
{h:'If someone falls in',p:'Sam went onto the ice and fell through. Sam is holding the edge.',
 predict:{q:'Sam fell through the ice. What helps most?',opts:['Go out and pull Sam','Stay off, call 999, slide something that floats'],ans:1},
 task:'Pick the 3 right things',show:()=>auto(4),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{reset();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.45,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;ctl.hidden=Z.step===5;buttons()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Ice safety buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
