/* Flagship – Using the right voice (English, Speaking & Listening, ages 4-5). Voice projection from the Voice 21 Oracy
   Framework (physical strand) and the KS1 spoken-language aim 'speak audibly'. Four voices reach further and further:
   whisper (the person next to you), talking voice (your table), big clear voice (the whole group), outdoor voice (far
   away, outside only). The learner sees who each voice reaches, whispers in a library, walks closer instead of shouting
   across a room, faces the group at show and tell, and sorts places by voice. Slips it targets: louder is always better;
   shouting across a room indoors; mumbling to a group while looking down; using a playground voice inside. */
(()=>{const {VOX,SPOTS,CARDS,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,F,WAVE,rr,wrap}=DVOL;
/* challenge replies: each names the slip behind the wrong answer */
function slip(tag){let m='Pick the voice that just reaches your listener and fits the place.';
 if(tag==='libtalk')m='In a library people are reading. Your friend is right next to you, so a whisper is enough.';
 if(tag==='shoutin')m='That is shouting inside. Indoors, walk closer and use your talking voice.';
 if(tag==='tooquiet')m='A whisper only reaches the person next to you. Walk closer first.';
 if(tag==='fast')m='Fast talk is harder to hear. Slow down and use a big, clear voice.';
 if(tag==='face')m='Looking down sends your voice to the floor. Look up at the group and use a big, clear voice.';
 if(tag==='baby')m='A loud voice wakes the baby. Whisper near a sleeping baby.';
 if(tag==='loud')m='Too loud hurts ears and stops others working. Louder is not clearer.';
 if(tag==='toobig')m='A big voice makes the whole room hear you. Your friend is close: a talking voice is enough.';return m}
VIS.reg('flagvolume',c=>{
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['try','lib','walk','show','sort','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* who hears: a voice reaches r spots away */
function verdictFor(v){const V=VOX.find(x=>x.k===v),d=Math.abs(S.friend-S.me),m=MODE[A.step];
 if(m==='lib'){if(v==='whisper')return[true,DONE[1]];return[false,v==='talk'?'Too loud for the library. The readers at the next table can hear you.':'Much too loud! Everyone in the library looks up. Try a whisper.']}
 if(m==='walk'){if(v==='out')return[false,slip('shoutin')];if(v==='big')return[false,'Too loud for one friend: the whole room hears you. Walk closer and talk.'];
  if(V.r<d)return[false,`Your friend cannot hear. A ${V.t.toLowerCase()} does not reach ${SPOTS[d-1].toLowerCase()}. Walk closer.`];return[true,DONE[2]]}
 if(m==='show'){if(v==='out')return[false,'That is a shout. Big and clear, not a shout.'];if(V.r<3)return[false,`The back row cannot hear a ${V.t.toLowerCase()}.`];
  if(!S.face)return[false,'Nearly. You are looking down at your toy. Tap yourself to look up at the group.'];return[true,DONE[3]]}
 return[true,'']}
function say(v){if(drag)return;S.v=v;A.sound.pop();const m=MODE[A.step];
 if(m==='try'){S.tried[v]=true;const n=Object.keys(S.tried).length,V=VOX.find(x=>x.k===v);return reply(`${V.t}: ${V.r===1?'only the friend next to you hears':V.r===4?'friends far away hear it too':'friends up to '+SPOTS[V.r-1].toLowerCase()+' hear it'}.${n<4?` ${4-n} more to try.`:''}`,false)}
 const [ok,msg]=verdictFor(v);S.ok=ok;if(!ok)A.sound.miss();reply(msg,!ok)}
function step(to){if(S.ok)return;S.me=Math.max(0,Math.min(S.friend-1,to));S.v=null;A.sound.tick();reply(`You are ${SPOTS[Math.abs(S.friend-S.me)-1].toLowerCase()} from your friend now.`,false)}
function look(){if(S.ok)return;S.face=!S.face;A.sound.tick();if(S.v&&S.face)return say(S.v);reply(S.face?'You look up at the group.':'You look down at your toy.',false)}
function place(ci,v){const o=S.o;if(o.at[ci]!=null)return;o.pick=null;const C=CARDS[ci];
 if(C.v!==v){o.bad=ci;A.sound.miss();const V=VOX.find(x=>x.k===v);return reply(`Not ${V.t.toLowerCase()}. ${C.why}`,true)}
 o.at[ci]=v;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(C.why+(n<5?` ${5-n} to go.`:''),false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?16:19,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
/* a child: mood ok | huh | loud; face up or down */
function kid(x,y,u,col,mood,down,dk){const g=A.ctx,ink=dk?LIGHT:INK;g.fillStyle=col;rr(g,x-u*.55,y,u*1.1,u*1.5,u*.4);g.fill();
 g.fillStyle='#f3d2b3';g.beginPath();g.arc(x,y-u*.55,u*.55,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke();
 const ey=y-u*(down?.45:.65),my=y-u*(down?.25:.38);g.fillStyle=INK;[-.2,.2].forEach(k=>{g.beginPath();g.arc(x+k*u,ey,u*.07,0,7);g.fill()});
 g.strokeStyle=INK;g.lineWidth=2;g.beginPath();if(mood==='ok')g.arc(x,my-u*.06,u*.18,.2*Math.PI,.8*Math.PI);else if(mood==='loud'){g.arc(x,my,u*.12,0,7)}else{g.moveTo(x-u*.15,my);g.lineTo(x+u*.15,my)}g.stroke();
 if(mood==='loud'){g.fillStyle=col;[-1,1].forEach(k=>{rr(g,x+k*u*.62-u*.12,y-u*.75,u*.24,u*.5,u*.1);g.fill()})}
 if(mood==='huh'||mood==='loud'){g.font=`900 ${Math.round(u*.7)}${F}`;g.fillStyle=mood==='loud'?(dk?'#fca5a5':NO):(dk?'#fcd34d':'#92400e');g.textAlign='center';g.textBaseline='bottom';g.fillText(mood==='loud'?'!':'?',x+u*.75,y-u*.9)}}
function waves(x,y,reachX,col,face){const g=A.ctx;if(reachX<=0)return;g.strokeStyle=col;g.lineWidth=4;g.lineCap='round';const n=Math.max(2,Math.round(reachX/26));
 for(let i=1;i<=n;i++){const R=reachX*i/n;g.globalAlpha=face===false&&i>1?.25:1-.45*i/n;g.beginPath();g.arc(x,y,R,-.42,.42);g.stroke()}g.globalAlpha=1}
function scene(y0,opts){const g=A.ctx,dk=A.col.dark,top=y0+6,bot=A.H-(opts.meter?84:16),gy=bot-36,m=34,sp=(A.W-2*m)/4,u=Math.min(sp*.4,(gy-top)*.2,40),X=i=>m+i*sp;
 g.fillStyle=dk?'#1f2937':'#f1f5f9';rr(g,8,top,A.W-16,bot-top,12);g.fill();g.strokeStyle=dk?'#94a3b8':'#cbd5e1';g.lineWidth=1.5;g.stroke();
 g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='right';g.textBaseline='top';g.fillText(opts.place,A.W-18,top+8);
 g.strokeStyle=dk?'#94a3b8':'#64748b';g.lineWidth=3;g.beginPath();g.moveTo(14,gy);g.lineTo(A.W-14,gy);g.stroke();
 const fy=gy-u*1.5,V=VOX.find(x=>x.k===S.v);G={X,u,fy,sp,me:{x:X(S.me)-u*.8,y:fy-u*1.2,w:u*1.6,h:u*2.8}};
 if(V)waves(X(drag&&drag.me?0:S.me)+u*.7,fy-u*.4,V.r*sp-u*.4+(drag&&drag.me?0:0),WAVE[V.r-1],opts.face);
 opts.others.forEach(o=>{const mood=!V?'':o.mood(V);kid(X(o.at),fy,u,o.col,mood,false,dk);if(o.lab){g.font=`700 ${A.narrow?11:13}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';wrap(g,o.lab,sp-4,g.font).forEach((t,k)=>g.fillText(t,X(o.at),gy+4+k*14))}});
 const mx=drag&&drag.me?drag.x:X(S.me);kid(mx,fy,u,'#2563eb','',opts.down,dk);g.font=`900 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#93c5fd':SEL;g.textAlign='center';g.textBaseline='bottom';g.fillText('You',mx,fy-u*1.2);
 if(opts.meter)meter(bot+8);return{X,u,fy}}
/* tappable voice row on the canvas */
function meter(y){const g=A.ctx,dk=A.col.dark,w=(A.W-16-3*6)/4,h=A.H-y-8;G.vox=[];
 VOX.forEach((V,i)=>{const r={k:V.k,x:8+i*(w+6),y,w,h};G.vox.push(r);const on=S.v===V.k;g.fillStyle=on?WAVE[i]:(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,w,h,12);g.fill();g.strokeStyle=WAVE[i];g.lineWidth=on?3:2;g.stroke();
  for(let k=0;k<=i;k++){g.strokeStyle=on?'#ffffff':WAVE[i];g.lineWidth=2.5;g.beginPath();g.arc(r.x+w/2-12,r.y+16,5+k*5,-.7,.7);g.stroke()}
  const f=`800 ${A.narrow?12:14}${F}`;g.fillStyle=on?'#ffffff':(dk?LIGHT:INK);g.textAlign='center';g.textBaseline='middle';const L=wrap(g,V.t,w-8,f);L.forEach((t,k)=>g.fillText(t,r.x+w/2,r.y+h*.66+(k-(L.length-1)/2)*15))})}
const reach=(V,d)=>V.r>=d;
function drawTry(){const y=banner(Object.keys(S.tried).length===4?DONE[0]:`Tap a voice (${Object.keys(S.tried).length} of 4 tried).`,Object.keys(S.tried).length===4);
 scene(y,{place:'Outside',meter:1,others:[1,2,3,4].map(i=>({at:i,col:['#0e7490','#7c3aed','#be185d','#15803d'][i-1],lab:SPOTS[i-1],mood:V=>reach(V,i)?'ok':'huh'}))})}
function drawLib(){const y=banner(S.ok?DONE[1]:'Library: pick a voice for your friend.',S.ok);
 scene(y,{place:'\u{1F4DA} Library',meter:1,others:[{at:1,col:'#0e7490',lab:'Your friend',mood:V=>'ok'},{at:2,col:'#64748b',lab:'Reading',mood:V=>V.r>=2?'loud':''},{at:3,col:'#64748b',lab:'Reading',mood:V=>V.r>=3?'loud':''}]})}
function drawWalk(){const d=S.friend-S.me,y=banner(S.ok?DONE[2]:`Your friend is ${SPOTS[d-1].toLowerCase()}. Get them to hear you, inside.`,S.ok);
 scene(y,{place:'Classroom',meter:1,others:[{at:S.friend,col:'#0e7490',lab:'Your friend',mood:V=>V.r<d?'huh':V.k==='out'||V.k==='big'?'loud':'ok'}]})}
function drawShow(){const y=banner(S.ok?DONE[3]:'Show and tell: make the back row hear you.',S.ok);
 scene(y,{place:'Show and tell',meter:1,down:!S.face,face:S.face,others:[1,2,3].map(i=>({at:i,col:['#0e7490','#7c3aed','#be185d'][i-1],lab:['Front','Middle','Back'][i-1],mood:V=>V.k==='out'?'loud':(reach(V,i)&&(S.face||i===1))?'ok':'huh'}))})}
function drawSort(){const g=A.ctx,dk=A.col.dark,o=S.o,n=Object.keys(o.at).length,fin=n===5,y0=banner(fin?DONE[4]:`Match each place to a voice (${n} of 5).`,fin);
 const cols=2,bw=(A.W-24)/cols,bh=Math.max(64,(A.H-y0)*.21);G={bins:[],cards:[]};
 VOX.forEach((V,i)=>{const r={k:V.k,x:8+(i%cols)*(bw+8),y:y0+4+Math.floor(i/cols)*(bh+8),w:bw,h:bh};G.bins.push(r);const over=drag&&drag.ci!=null&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:WAVE[i];g.lineWidth=over?3:2;g.stroke();
  g.font=`800 ${A.narrow?14:16}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(V.t,r.x+r.w/2,r.y+6);
  g.font=`700 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#86efac':OK;let yy=r.y+28;Object.keys(o.at).filter(ci=>o.at[ci]===V.k).forEach(ci=>{g.fillText('\u2713 '+CARDS[ci].n,r.x+r.w/2,yy);yy+=16})});
 const cy=y0+4+2*(bh+8)+6,cw=(A.W-16-10)/2,ch=50;let j=0;
 CARDS.forEach((C,i)=>{if(o.at[i]!=null)return;const r={ci:i,x:8+(j%2)*(cw+10),y:cy+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.cards.push(r);if(drag&&drag.ci===i)return;card(r,C.n,o.bad===i?'no':o.pick===i?'sel':'')});
 if(drag&&drag.ci!=null)card({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},CARDS[drag.ci].n,'sel')}
function card(r,t,st){const g=A.ctx;g.fillStyle=st==='no'?'#fee2e2':'#ffffff';rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?3:1.5;g.stroke();
 const f=`800 ${A.narrow?13:15}${F}`,L=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';L.forEach((x,k)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*17))}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: which voice fits?',1);return}
 if(m==='try')drawTry();else if(m==='lib')drawLib();else if(m==='walk')drawWalk();else if(m==='show')drawShow();else if(m==='sort')drawSort();A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='sort'){const w=(G.cards||[]).find(q=>inside(p,q));if(w){drag={ci:w.ci,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>inside(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.k);return false}
 if(m==='quiz')return false;const vx=(G.vox||[]).find(q=>inside(p,q));if(vx){say(vx.k);return false}
 if(inside(p,G.me)){if(m==='show'){look();return false}if(m==='walk'&&!S.ok){drag={me:true,x:p.x,y:p.y};return true}}return false}
function move(p){if(!drag)return;drag.x=drag.me?Math.max(G.X(0),Math.min(G.X(S.friend-1),p.x)):p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;if(d.me)return step(Math.round((d.x-G.X(0))/G.sp));const tap=Math.hypot(p.x-d.x0,p.y-d.y0)<10;
 const bn=G.bins.find(q=>inside(p,q));if(bn)return place(d.ci,bn.k);if(tap){S.o.pick=d.ci;return reply(`Picked "${CARDS[d.ci].n}". Now tap a voice box.`,false)}A.redraw()}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='walk'&&!S.ok&&S.friend-S.me>1)b('Walk one step closer',()=>step(S.me+1));
 if(m==='show'&&!S.ok)b(S.face?'Look down at the toy':'Look up at the group',look);
 if(['try','lib','walk','show'].includes(m)&&!S.ok)VOX.forEach(V=>b(V.t,()=>say(V.k)));
 if(m==='sort'&&S.o){const ci=CARDS.findIndex((_,i)=>S.o.at[i]==null);if(ci>=0)VOX.forEach(V=>b(`${CARDS[ci].n}: ${V.t.toLowerCase()}`,()=>place(ci,V.k)))}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>verdict(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function verdict(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=slip(tag);fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+m)+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':m)}
/* ---- steps ---- */
function clear(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{v:null,me:0,friend:1,face:true,ok:false,tried:{},o:{at:{},pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){clear();if(i===2)S.friend=4;if(i===3)S.face=false;
 c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=800;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Four voices',p:TXT[0],task:'Try all 4 voices',show:()=>auto(0,VOX.map(V=>()=>say(V.k))),go:()=>enter(0,()=>Object.keys(S.tried).length===4)},
{h:'A quiet place',p:TXT[1],predict:{q:'Your friend is next to you in the library. Which voice?',opts:['A whisper','A talking voice','A big, clear voice'],ans:0},task:'Pick a voice for the library',show:()=>auto(1,[()=>say('talk'),()=>say('whisper')]),go:()=>enter(1,()=>S.ok)},
{h:'Across the room',p:TXT[2],predict:{q:'Your friend is across the room, inside. What should you do?',opts:['Shout from here','Walk closer, then talk','Whisper from here'],ans:1},task:'Walk closer, then pick a voice',show:()=>auto(2,[()=>say('out'),()=>step(1),()=>step(2),()=>say('talk')]),go:()=>enter(2,()=>S.ok)},
{h:'Show and tell',p:TXT[3],predict:{q:'The back row cannot hear you. What helps most?',opts:['Talk faster','Shout as loud as you can','Big, clear voice, looking at the group'],ans:2},task:'Make the back row hear you',show:()=>auto(3,[()=>say('big'),()=>look()]),go:()=>enter(3,()=>S.ok)},
{h:'Which voice where?',p:TXT[4],task:'Sort all 5 places',show:()=>auto(4,CARDS.map((C,i)=>()=>place(i,C.v))),go:()=>enter(4,()=>Object.keys(S.o.at).length===5)},
{h:'Challenge',p:'',go:()=>{clear();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.3,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Voice lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
