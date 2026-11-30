/* Flagship – Dinosaur Hip Groups (Science, ages 9-11). Seeley's 1887 split of the dinosaurs by the pelvis: the learner
   names the ilium, ischium and pubis, swings the pubis to match a T. rex fossil (forward: lizard-hipped, Saurischia) and a
   Triceratops fossil (back beside the ischium: bird-hipped, Ornithischia), sorts six dinosaurs by their hips (not by diet),
   then places a pigeon on the family tree, with the theropods. Data and drawings: hips_art.js. */
(()=>{const D=DHIP;
VIS.reg('flaghips',c=>{
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['bones','fossil','fossil','sort','tree','quiz'];
const within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const near=(p,q,d)=>Math.hypot(p.x-q[0],p.y-q[1])<=d;
/* distance from point p to the segment a-b */
function segDist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a[0]-t*dx,p.y-a[1]-t*dy)}
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---- step 1: name the bones ---- */
function nameBone(k){const b=S.b;if(!b||b.all)return;const B=D.BONES.find(x=>x.k===k);b.named[k]=true;b.lit=k;A.sound.pop();
 const left=D.BONES.filter(x=>!b.named[x.k]).length;if(!left){b.all=true;return reply(D.DONE[0]+' '+B.say,false)}reply(`${B.say} ${left} more to find.`,false)}
/* ---- steps 2-3: swing the pubis to match the fossil ---- */
function setPubis(a,final){const f=S.f;if(!f||f.ok)return;f.pub=Math.max(-75,Math.min(75,a));if(!final)return A.redraw();
 if(Math.abs(f.pub-f.tgt)<=D.TOL){f.pub=f.tgt;f.ok=true;A.sound.pop();return reply(D.DONE[A.step],false)}
 A.sound.miss();const fwd=f.tgt<0;
 if(Math.abs(f.pub)<12)return reply(`Straight down does not match. The dashed fossil pubis points ${fwd?'forward, toward the head':'back, toward the tail'}.`,true);
 if((f.pub<0)!==fwd)return reply(fwd?`That points back, toward the tail. This ${f.name} fossil pubis points forward, toward the head.`:`That points forward, like T. rex. This ${f.name} fossil pubis points back, beside the ischium.`,true);
 reply(`Nearly: the right direction, but not on the dashed outline yet. Move it a little ${f.pub<f.tgt?'further back':'further forward'}.`,true)}
/* ---- step 4: sort cards ---- */
function place(ci,k){const o=S.o;if(o.at[ci]!=null)return;o.pick=null;const C=D.CARDS[ci];
 if(C.f!==k){o.bad=ci;A.sound.miss();return reply(D.sortNo(C),true)}
 o.at[ci]=k;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(D.sortNo(C)+(n<6?` ${6-n} to go.`:''),false)}
/* ---- step 5: put the pigeon on the tree ---- */
function perch(k){const t=S.t;if(!t||t.ok)return;if(k!=='thero'){t.bad=k;A.sound.miss();return reply(D.TREE_NO[k],true)}t.ok=true;t.bad=null;A.sound.pop();reply(D.DONE[4],false)}
/* ---- drawing ---- */
function drawBones(){const g=A.ctx,dk=A.col.dark,b=S.b,y0=D.banner(A,b.all?D.DONE[0]:`Tap each hip bone to name it (${Object.keys(b.named).length} of 3).`,b.all?'ok':'',b.all?null:S.msg,S.bad);
 const u=Math.min(A.W/7.4,(A.H-y0-30)/5.4),cx=A.W/2,cy=y0+2.5*u;G=D.hip(g,cx,cy,u,{pub:D.FWD,lit:b.lit,named:b.named},dk)}
function drawFossil(){const g=A.ctx,dk=A.col.dark,f=S.f,y0=D.banner(A,f.ok?D.DONE[A.step]:`${f.name} fossil: drag the end of the pubis onto the dashed outline.`,f.ok?'ok':'',f.ok?null:S.msg,S.bad);
 const u=Math.min(A.W/7.4,(A.H-y0-64)/6.1),cx=A.W/2,cy=y0+2.5*u;G=D.hip(g,cx,cy,u,{pub:f.pub,ghost:f.ok?null:f.tgt,named:{ilium:1,ischium:1,pubis:1}},dk);
 const yb=cy+3.5*u,ft=`900 ${A.narrow?16:20}${D.F}`,cap=D.lines(g,f.ok?(f.tgt<0?'Pubis forward: lizard-hipped (Saurischia)':'Pubis back: bird-hipped (Ornithischia)'):f.name,A.W-24,ft);g.font=ft;g.textAlign='center';g.textBaseline='top';g.fillStyle=f.ok?(dk?'#86efac':D.OK):(dk?D.LIGHT:D.INK);
 cap.forEach((t,k)=>g.fillText(t,A.W/2,Math.min(yb,A.H-12-cap.length*22)+k*22))}
function drawSort(){const g=A.ctx,dk=A.col.dark,o=S.o,n=Object.keys(o.at).length,fin=n===6;
 const y0=D.banner(A,fin?D.DONE[3]:`Sort by the pubis (${n} of 6). Orange is the pubis.`,fin?'ok':'',fin?null:S.msg,S.bad);
 const bw=(A.W-24)/2,bh=Math.max(110,(A.H-y0)*.4);G={bins:[],cards:[]};
 D.BINS.forEach((B,i)=>{const r={k:B.k,x:8+i*(bw+8),y:y0+4,w:bw,h:bh};G.bins.push(r);const over=drag&&drag.ci!=null&&within(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');D.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?D.SEL:D.EDGE;g.lineWidth=over?3:1.5;g.stroke();
  D.mini(g,r.x+r.w/2,r.y+30,22,B.k,dk);const f=`800 ${A.narrow?13:15}${D.F}`,rows=D.lines(g,B.t,r.w-10,f);g.font=f;g.fillStyle=dk?D.LIGHT:D.INK;g.textAlign='center';g.textBaseline='top';rows.forEach((t,k)=>g.fillText(t,r.x+r.w/2,r.y+58+k*17));
  let yy=r.y+62+rows.length*17;g.font=`800 ${A.narrow?13:15}${D.F}`;g.fillStyle=dk?'#86efac':D.OK;Object.keys(o.at).filter(ci=>o.at[ci]===B.k).forEach(ci=>{g.fillText(D.CARDS[ci].n,r.x+r.w/2,yy);yy+=17})});
 const cols=A.narrow?2:3,cw=(A.W-16-(cols-1)*10)/cols,ch=52,cy=y0+bh+16;let j=0;
 D.CARDS.forEach((C,i)=>{if(o.at[i]!=null)return;const r={ci:i,x:8+(j%cols)*(cw+10),y:cy+Math.floor(j/cols)*(ch+10),w:cw,h:ch};j++;G.cards.push(r);if(drag&&drag.ci===i)return;D.card(g,r,C.n,o.bad===i?'no':o.pick===i?'sel':'',dk,C.f)});
 if(drag&&drag.ci!=null)D.card(g,{x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},D.CARDS[drag.ci].n,'sel',dk,D.CARDS[drag.ci].f)}
function drawTree(){const g=A.ctx,dk=A.col.dark,t=S.t,y0=D.banner(A,t.ok?D.DONE[4]:'Drag the pigeon to the branch where birds belong.',t.ok?'ok':'',t.ok?null:S.msg,S.bad);
 const ln=dk?'#cbd5e1':'#475569',sw=(A.W-32)/3,sh=A.narrow?78:70,sy=y0+8,base=A.H-80,rootX=A.W*.42,splitY=sy+sh+(base-sy-sh)*.55,sauX=8+sw*1.5+8+sw*.5;
 g.strokeStyle=ln;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(rootX,base);g.lineTo(rootX,splitY+30);g.lineTo(8+sw/2,sy+sh);g.moveTo(rootX,splitY+30);g.lineTo(sauX,splitY);g.lineTo(8+sw*1.5+8,sy+sh);g.moveTo(sauX,splitY);g.lineTo(8+sw*2.5+16,sy+sh);g.stroke();
 g.font=`800 ${A.narrow?12:14}${D.F}`;g.fillStyle=dk?D.LIGHT:D.INK;g.textAlign='center';g.textBaseline='top';g.fillText('All dinosaurs',rootX,base+4);g.textAlign='left';g.fillText('Lizard-hipped',sauX+8,splitY+4);
 G={slots:[]};D.SLOTS.forEach((s,i)=>{const r={k:s.k,x:8+i*(sw+8),y:sy,w:sw,h:sh};G.slots.push(r);const over=drag&&drag.pg&&within(drag,r),bad=t.bad===s.k,good=t.ok&&s.k==='thero';
  g.fillStyle=good?(dk?'#14532d':'#dcfce7'):bad?(dk?'#7f1d1d':'#fee2e2'):over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');D.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=good?D.OK:bad?D.NO:over?D.SEL:D.EDGE;g.lineWidth=good||bad||over?3:1.5;g.stroke();
  const f=`800 ${A.narrow?12:14}${D.F}`;const rows=D.lines(g,s.t,r.w-8,f).concat(D.lines(g,s.ex+(good?', pigeon':''),r.w-8,`600 ${A.narrow?11:13}${D.F}`));g.textAlign='center';
  rows.forEach((x,k)=>{g.font=k<D.lines(g,s.t,r.w-8,f).length?f:`600 ${A.narrow?11:13}${D.F}`;g.fillStyle=dk?D.LIGHT:D.INK;g.fillText(x,r.x+r.w/2,r.y+6+k*15)})});
 if(!t.ok){const pc=drag&&drag.pg?{x:drag.x-60,y:drag.y-22}:{x:A.W-136,y:base-6};G.pig={x:pc.x,y:pc.y,w:128,h:44};g.fillStyle='#ffffff';D.rr(g,pc.x,pc.y,128,44,12);g.fill();g.strokeStyle=D.SEL;g.lineWidth=3;g.stroke();
  g.font=`800 15${D.F}`;g.fillStyle=D.INK;g.textAlign='center';g.textBaseline='middle';g.fillText('\uD83D\uDC26 Pigeon',pc.x+64,pc.y+22)}}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){const y=D.banner(A,'Challenge: sort dinosaurs by their hips','ok');const u=Math.min(A.W/9,(A.H-y-20)/5.4);D.hip(g,A.W*.26,y+2.3*u,u*.72,{pub:D.FWD,noDir:1},dk);D.hip(g,A.W*.76,y+2.3*u,u*.72,{pub:D.BACK,noDir:1},dk);return}
 if(m==='bones'&&S.b)drawBones();else if(m==='fossil'&&S.f)drawFossil();else if(m==='sort')drawSort();else if(m==='tree'&&S.t)drawTree();A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='bones'&&S.b&&!S.b.all){if(near(p,G.puE,G.u*.6)||segDist(p,G.sock,G.puE)<G.u*.35)nameBone('pubis');else if(segDist(p,G.isS,G.isE)<G.u*.35||near(p,G.isE,G.u*.6))nameBone('ischium');else if(within(p,G.ilium))nameBone('ilium');return false}
 if(m==='fossil'&&S.f&&!S.f.ok){if(near(p,G.puE,G.u*1.1)||segDist(p,G.sock,G.puE)<G.u*.5){drag={fossil:true,x:p.x,y:p.y};return true}return false}
 if(m==='sort'){const w=(G.cards||[]).find(q=>within(p,q));if(w){drag={ci:w.ci,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>within(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.k);return false}
 if(m==='tree'&&S.t&&!S.t.ok){if(within(p,G.pig)){drag={pg:true,x:p.x,y:p.y,x0:p.x,y0:p.y};return true}const sl=(G.slots||[]).find(q=>within(p,q));if(sl&&S.t.pick)perch(sl.k);return false}return false}
const angleAt=p=>Math.atan2(p.x-G.sock[0],p.y-G.sock[1])*180/Math.PI;
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;if(drag.fossil)return setPubis(angleAt(p),false);A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const tap=d.x0!=null&&Math.hypot(p.x-d.x0,p.y-d.y0)<10;
 if(d.fossil)return setPubis(angleAt(p),true);
 if(d.ci!=null){const bn=G.bins.find(q=>within(p,q));if(bn)return place(d.ci,bn.k);if(tap){S.o.pick=d.ci;return reply(`Picked ${D.CARDS[d.ci].n}. Now tap a box.`,false)}return A.redraw()}
 if(d.pg){const sl=G.slots.find(q=>within(p,q));if(sl)return perch(sl.k);if(tap){S.t.pick=true;return reply('Picked the pigeon. Now tap a branch.',false)}A.redraw()}}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='bones'&&S.b&&!S.b.all)D.BONES.forEach(B=>b(`Name the ${B.k}`,()=>nameBone(B.k)));
 if(m==='fossil'&&S.f&&!S.f.ok){b('Point the pubis forward',()=>setPubis(D.FWD,true));b('Point it straight down',()=>setPubis(0,true));b('Point it back',()=>setPubis(D.BACK,true))}
 if(m==='sort'&&S.o){const ci=D.CARDS.findIndex((_,i)=>S.o.at[i]==null);if(ci>=0)D.BINS.forEach(B=>b(`${D.CARDS[ci].n}: ${B.t}`,()=>place(ci,B.k)))}
 if(m==='tree'&&S.t&&!S.t.ok)D.SLOTS.forEach(s=>b(`Pigeon to ${s.t.toLowerCase()}`,()=>perch(s.k)))}
/* ---- challenge ---- */
function slip(tag){let m='Look at the pubis: forward means lizard-hipped, back beside the ischium means bird-hipped.';
 if(tag==='swap')m='That is the other way round. A forward pubis is lizard-hipped (Saurischia); a pubis pointing back is bird-hipped (Ornithischia).';
 if(tag==='notdino')m='It is still a dinosaur. Every dinosaur hip has an ilium, an ischium and a pubis; the pubis direction tells you the group.';
 if(tag==='thero')m='Theropods, like T. rex, are lizard-hipped. A pubis pointing back makes Stegosaurus bird-hipped.';
 if(tag==='diet')m='Food does not decide the group. Diplodocus ate plants, but its pubis points forward, so it is lizard-hipped.';
 if(tag==='size')m='Size does not decide the group either. Diplodocus was huge, and its pubis points forward: lizard-hipped.';
 if(tag==='name')m='The name bird-hipped is only about the hip shape. Birds came from theropods, so they are lizard-hipped dinosaurs.';
 if(tag==='notbird')m='Birds are living dinosaurs. They evolved from small feathered theropods, the group T. rex belongs to.';
 if(tag==='ilium')m='Both groups have an ilium on top. It is the pubis that points a different way.';
 if(tag==='isch')m='The ischium points back in both groups. It is the pubis that changes direction.';
 if(tag==='trex')m='T. rex has a forward pubis, so it is lizard-hipped. Triceratops is the bird-hipped one.';
 if(tag==='both')m='They are in different groups. T. rex\u2019s pubis points forward; Triceratops\u2019s points back.';return m}
function quiz(){qn++;const T=D.QS[qn%D.QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>verdict(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function verdict(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+slip(tag))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':slip(tag))}
/* ---- steps ---- */
function clear(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{b:null,f:null,o:{at:{},pick:null,bad:-1},t:null,msg:null,bad:false,check:()=>{}})}
function enter(i,goal){clear();if(i===0)S.b={named:{},lit:null,all:false};if(i===1||i===2){const F=D.FOSSIL[i-1];S.f={name:F.name,tgt:F.tgt,pub:F.start,ok:false}}if(i===4)S.t={ok:false,bad:null,pick:false};
 c.say(D.DESC[i]);A.cv.setAttribute('aria-label',D.DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(D.DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=700;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Three hip bones',p:D.TXT[0],task:'Tap the ilium, the ischium and the pubis',show:()=>auto(0,['ilium','ischium','pubis'].map(k=>()=>nameBone(k))),go:()=>enter(0,()=>S.b&&S.b.all)},
{h:'Lizard-hipped',p:D.TXT[1],predict:{q:'Which way does the pubis of T. rex point?',opts:['Forward, toward the head','Back, toward the tail','Straight down'],ans:0},task:'Match the T. rex pubis to the fossil',show:()=>auto(1,[()=>setPubis(-10,false),()=>setPubis(D.FWD,true)]),go:()=>enter(1,()=>S.f&&S.f.ok)},
{h:'Bird-hipped',p:D.TXT[2],predict:{q:'Triceratops is in the other group. Where will its pubis point?',opts:['Forward, like T. rex','Back, beside the ischium','It has no pubis'],ans:1},task:'Match the Triceratops pubis to the fossil',show:()=>auto(2,[()=>setPubis(10,false),()=>setPubis(D.BACK,true)]),go:()=>enter(2,()=>S.f&&S.f.ok)},
{h:'Sort by the hips',p:D.TXT[3],task:'Sort all 6 dinosaurs',show:()=>auto(3,D.CARDS.map((C,i)=>()=>place(i,C.f))),go:()=>enter(3,()=>Object.keys(S.o.at).length===6)},
{h:'Where do birds fit?',p:D.TXT[4],predict:{q:'Birds came from which group of dinosaurs?',opts:['Bird-hipped dinosaurs','Lizard-hipped dinosaurs','Neither: birds are not dinosaurs'],ans:1},task:'Put the pigeon on the right branch',show:()=>auto(4,[()=>perch('thero')]),go:()=>enter(4,()=>S.t&&S.t.ok)},
{h:'Challenge',p:'',go:()=>{clear();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.68,tall:1.25,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Dinosaur hip lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down,move,up});controls()}}).start()})})();
