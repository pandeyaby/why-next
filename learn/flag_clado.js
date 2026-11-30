/* Flagship – Reading Cladograms (Science, Dinosaurs and palaeontology, ages 9-11). The learner reads a five-tip cladogram
   (lizard, crocodile, Triceratops, T. rex, pigeon): finds the most recent common ancestor of T. rex and the pigeon, traces
   the crocodile to the lizard and to the pigeon (looks mislead), spins branch points to see that tip order means nothing,
   marks where a backbone, a hip-socket hole and a wishbone first appeared, then adds a Velociraptor fossil from its
   features. Data, text and drawing helpers: clado_art.js. */
(()=>{const T=DCLAD;
VIS.reg('flagclado',c=>{
let A,row,chal,qi=-1,epoch=0,hold=null,geo={};const S={};
const KIND=['meet','trace','spin','mark','add','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const list=a=>a.map(t=>T.NAME[t]).reduce((s,x,i,arr)=>s+(i?i===arr.length-1?' and ':', ':'')+x,'');
function tell(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.check()}
function nodeById(root,id){let f=null;(function s(n){if(f||n.tip)return;if(n.id===id)f=n;else n.k.forEach(s)})(root);return f}
function under(key){const n=nodeById(S.tree,key);return n?T.tipsUnder(n):[key]}
/* step 1: find the common ancestor of T. rex and the pigeon */
function tapPoint(id){if(S.won)return;if(id==='D'){S.good='D';S.badPt=null;S.won=true;A.sound.pop();return tell(T.DONE[0]+' Only those two meet there.',false)}
 S.badPt=id;A.sound.miss();tell(T.NODE_NO[id],true)}
function tapTipMeet(t){if(S.won)return;A.sound.miss();tell(`${T.NAME[t]} is a tip: a group at the end of a line. Common ancestors are the points where lines join.`,true)}
/* step 2: trace the crocodile against another tip */
function trace(t){if(t==='croc')return tell('The crocodile is already picked. Tap a different tip to compare.',false);const m=T.meet(S.tree,'croc',t);S.with=t;
 S.lit=[...T.findPath(S.tree,'croc'),...T.findPath(S.tree,t)].filter(n=>n.h<=m.h&&T.tipsUnder(n).some(x=>x==='croc'||x===t)).map(n=>n.id).concat(['croc',t]);S.meetAt=m.id;S.seen[t]=true;A.sound.pop();
 const left=['liz','pig'].filter(x=>!S.seen[x]);tell(T.MEET[t]+(left.length&&!S.seen.liz!==!S.seen.pig?` Now trace the ${T.NAME[left[0]].toLowerCase()}.`:''),false)}
/* step 3: spin a branch point */
function closest(){if(!S.layout)return 'trex';let best=null;S.layout.tips.forEach(t=>{if(t==='pig')return;const m=T.meet(S.tree,'pig',t);if(!best||m.h<best.h)best={t,h:m.h}});return best.t}
function spin(id){const n=nodeById(S.tree,id);if(!n)return;n.k.reverse();S.spins++;S.spun=id;A.sound.pop();S.layout=lay();const order=S.layout.tips,i=order.indexOf('pig'),j=order.indexOf('trike'),next=Math.abs(i-j)===1;
 tell(`Point ${id} spun. Order now: ${order.map(t=>T.NAME[t]).join(', ')}.${next?' The pigeon now sits next to Triceratops.':''} The pigeon\u2019s closest relative is still ${T.NAME[closest()]}.`,false)}
/* step 4: feature marks */
function mark(ti,key){const tag=T.TAGS[ti];if(S.placed[tag.k])return;S.chosen=null;const tips=under(key),miss=tag.has.filter(t=>!tips.includes(t)),extra=tips.filter(t=>!tag.has.includes(t));
 if(!miss.length&&!extra.length&&key===tag.to){S.placed[tag.k]=key;S.wrongTag=null;A.sound.pop();const n=Object.keys(S.placed).length;
  return tell(`Yes: ${list(tag.has)} ${tag.has.length>1?'all have':'has'} ${tag.what}${tag.has.length<5?', and nobody else on the tree does':''}.${n<3?` ${3-n} to go.`:''}`,false)}
 S.wrongTag=ti;A.sound.miss();
 if(extra.length)return tell(`A ${tag.t.toLowerCase()} mark there would give ${list(extra)} ${tag.what} too, and ${extra.length>1?'they do':'it does'} not have one. Move it higher.`,true);
 tell(`Then only ${list(tips)} would have ${tag.what}. But ${list(miss)} ${miss.length>1?'have':'has'} one too, so the mark must sit lower, below them all.`,true)}
/* step 5: add the Velociraptor */
function join(key){if(S.joined)return;if(key!=='pig'){S.badJoin=key;A.sound.miss();return tell(T.VELO_NO[key]||'Check the features: hip hole, wishbone and big wing feathers. Who shares all of them?',true)}
 const D=nodeById(S.tree,'D');D.k=D.k.map(k=>k.tip==='pig'?{id:'E',k:[{tip:'velo'},{tip:'pig'}]}:k);S.joined=true;S.badJoin=null;S.layout=lay();A.sound.pop();tell(T.DONE[4]+' The new point E is their most recent common ancestor.',false)}
/* ---- layout and drawing ---- */
function lay(){const y=S.y0||80,labH=A.narrow?52:48,low=KIND[A.step]==='mark'||KIND[A.step]==='add'?(A.narrow?128:84):12;return T.layout(S.tree,10,y,A.W-20,Math.max(160,A.H-y-low),labH)}
function chipRects(n,y,cols){const gap=8,w=(A.W-16-(cols-1)*gap)/cols,h=A.narrow?50:56;return Array.from({length:n},(_,i)=>({x:8+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h}))}
function draw(){const g=A.ctx,dk=A.col.dark,k=KIND[A.step];g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=T.strip(A,'Challenge: read the cladogram',true);S.tree=S.tree||T.start();S.y0=y;S.layout=lay();T.drawTree(A,S.tree,S.layout,{marks:T.TAGS.map(t=>({at:t.to,short:t.k==='hip'?'hip hole':t.t.toLowerCase()}))});return}
 const head={meet:S.won?T.DONE[0]:'Tap the point where the lines of T. rex and the pigeon join.',trace:S.seen.liz&&S.seen.pig?T.DONE[1]:'The crocodile is picked. Tap the lizard, then the pigeon.',
  spin:S.goal?T.DONE[2]:`Spin branch points until the pigeon sits next to Triceratops. Pigeon\u2019s closest relative: ${T.NAME[closest()]}.`,
  mark:Object.keys(S.placed).length===3?T.DONE[3]:'Drag each feature tag onto the branch where it first appeared.',add:S.joined?T.DONE[4]:'Drag the Velociraptor card onto the branch where it joins.'}[k];
 const won={meet:S.won,trace:S.seen.liz&&S.seen.pig,spin:S.goal,mark:Object.keys(S.placed).length===3,add:S.joined}[k];
 S.y0=T.strip(A,head,won,won?null:S.msg,S.bad);S.layout=lay();const L=S.layout;
 const marks=k==='mark'?Object.entries(S.placed).map(([tk,at])=>({at,short:tk==='hip'?'hip hole':T.TAGS.find(t=>t.k===tk).t.toLowerCase()})):k==='add'?T.TAGS.map(t=>({at:t.to,short:t.k==='hip'?'hip hole':t.t.toLowerCase()})).concat(S.joined?[{at:'E',short:'wing feathers'}]:[]):[];
 const st={};if(k==='trace'){st.croc='hot';if(S.with)st[S.with]='hot'}if(k==='spin'){st.pig='hot';st[closest()]='hot'}if(k==='add'&&S.joined)st.velo='new';
 geo.tips=T.drawTree(A,S.tree,L,{lit:k==='trace'?S.lit:[],meetDot:k==='trace'?S.meetAt:null,good:k==='meet'?S.good:null,bad:k==='meet'?S.badPt:null,pick:k==='spin'?S.spun:null,marks,tipState:st,dropOver:hold&&hold.over});
 geo.chips=[];if(k==='mark'){const left=T.TAGS.map((t,i)=>i).filter(i=>!S.placed[T.TAGS[i].k]),R=chipRects(left.length,L.bot+22,A.narrow?2:3);
  left.forEach((ti,j)=>{const r=Object.assign({ti},R[j]);geo.chips.push(r);if(hold&&hold.ti===ti)return;T.chip(g,r,T.TAGS[ti].t,S.wrongTag===ti?'no':S.chosen===ti?'sel':'',dk)})}
 if(k==='add'&&!S.joined){const r={card:1,x:8,y:L.bot+22,w:Math.min(A.W-16,420),h:A.narrow?96:56};geo.chips.push(r);if(!hold)T.chip(g,r,'Velociraptor: backbone, hip hole, wishbone, big wing feathers on its arms',S.chosen==='v'?'sel':S.badJoin?'no':'',dk)}
 if(hold){const r=geo.chips.find(q=>hold.ti!=null?q.ti===hold.ti:q.card);if(r)T.chip(g,{x:hold.x-r.w/2,y:hold.y-r.h/2,w:r.w,h:r.h},hold.ti!=null?T.TAGS[hold.ti].t:'Velociraptor','sel',dk)}
 A.fx.draw(g)}
/* ---- pointer ---- */
function stemAt(p){const L=S.layout;for(const t in geo.tips||{})if(inside(p,geo.tips[t]))return t;let best=null,bd=1e9;
 L.stems.forEach(s=>{const lo=Math.min(s.y1,s.y2)-8,hi=Math.max(s.y1,s.y2)+8,dx=Math.abs(p.x-s.x);if(p.y>=lo&&p.y<=hi&&dx<Math.max(24,L.gap*.42)&&dx<bd){bd=dx;best=s.key}});return best}
function pointAt(p){const r=A.narrow?30:28;return(S.layout.pts.find(n=>Math.hypot(p.x-n.x,p.y-n.y)<=r)||{}).id}
function tipAt(p){for(const t in geo.tips||{})if(inside(p,geo.tips[t]))return t;return null}
function down(p){const k=KIND[A.step];
 if(k==='meet'){const id=pointAt(p);if(id)tapPoint(id);else{const t=tipAt(p);if(t)tapTipMeet(t)}return false}
 if(k==='trace'){const t=tipAt(p);if(t)trace(t);return false}
 if(k==='spin'){const id=pointAt(p);if(id)spin(id);return false}
 if(k==='mark'||k==='add'){const r=(geo.chips||[]).find(q=>inside(p,q));if(r){hold={ti:r.ti,card:r.card,x:p.x,y:p.y,x0:p.x,y0:p.y,over:null};A.redraw();return true}
  const key=stemAt(p);if(key){if(k==='mark'&&S.chosen!=null)mark(S.chosen,key);if(k==='add'&&S.chosen==='v')join(key)}return false}return false}
function move(p){if(!hold)return;hold.x=p.x;hold.y=p.y;hold.over=stemAt(p);A.redraw()}
function up(p){if(!hold)return;const h=hold;hold=null;const key=stemAt(p),tap=Math.hypot(p.x-h.x0,p.y-h.y0)<10;
 if(!tap&&key){if(h.ti!=null)return mark(h.ti,key);return join(key)}
 if(tap){if(h.ti!=null){S.chosen=h.ti;return tell(`Picked \u201c${T.TAGS[h.ti].t}\u201d. Now tap a branch.`,false)}S.chosen='v';return tell('Picked Velociraptor. Now tap a branch or a tip.',false)}A.redraw()}
/* ---- buttons (everything works without dragging) ---- */
function buttons(){if(!row)return;row.innerHTML='';const k=KIND[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};if(!S.tree)return;
 if(k==='meet'&&!S.won)['A','B','C','D'].forEach(id=>b(`Point ${id}`,()=>tapPoint(id)));
 if(k==='trace')['liz','trike','trex','pig'].forEach(t=>b(`Trace crocodile and ${T.NAME[t].replace('Pigeon','pigeon').replace('Lizard','lizard')}`,()=>trace(t)));
 if(k==='spin'&&!S.goal)S.layout&&S.layout.pts.slice().sort((x,y)=>x.id<y.id?-1:1).forEach(n=>b(`Spin point ${n.id}`,()=>spin(n.id)));
 if(k==='mark'){const ti=T.TAGS.findIndex(t=>!S.placed[t.k]);if(ti>=0)['A','B','C','D'].forEach(id=>b(`${T.TAGS[ti].t}: below point ${id}`,()=>mark(ti,id)))}
 if(k==='add'&&!S.joined)[['liz','the lizard'],['croc','the crocodile'],['trike','Triceratops'],['trex','T. rex'],['pig','the pigeon'],['D','below point D']].forEach(([key,t])=>b(`Join Velociraptor to ${t}`,()=>join(key)))}
/* ---- challenge ---- */
function slip(tag){let m='Trace the lines down: the higher two lines meet, the closer the relatives.';
 if(tag==='tip')m='Groups alive today, or fossils, sit at the tips. A branch point is where lines join: a common ancestor.';
 if(tag==='size')m='Size is not shown on a cladogram at all. A branch point is a common ancestor shared by every tip above it.';
 if(tag==='order')m='Tip order means nothing: you can spin any branch point and the tips swap. Follow the lines down to where they meet.';
 if(tag==='look')m='Looks can fool you. Crocodiles meet birds at a higher branch point than they meet lizards, so birds are the closer kin.';
 if(tag==='none')m='They are related to both. Every tip on a cladogram shares a common ancestor; the question is how recent it is.';
 if(tag==='ladder')m='A cladogram is not a ladder. You could spin the tree so the pigeon sits on the left. Every group alive today has been evolving for the same amount of time.';
 if(tag==='feature')m='A new feature is not \u201cmore evolved\u201d. Crocodiles and lizards have their own new features too; they are just not marked on this tree.';
 if(tag==='ancestor')m='Tips are never ancestors of other tips. T. rex and birds share a common ancestor at a branch point below them both.';
 if(tag==='notdino')m='Birds are living dinosaurs. Their lines join T. rex\u2019s at a branch point inside the dinosaur part of the tree.';
 if(tag==='tiponly')m='Every tip above a mark has the feature, so T. rex has a wishbone too, not only the pigeon.';
 if(tag==='allabove')m='Only the tips above the mark have it. The lizard, crocodile and Triceratops sit below or beside it, so they have no wishbone.';
 if(tag==='wish')m='Joining next to the pigeon would put it above the wishbone mark, so it would need a wishbone. It has none.';
 if(tag==='hip')m='The crocodile has a closed hip socket. A hip hole means the fossil joins the dinosaur part of the tree.';return m}
function quiz(){qi++;const Q=T.QS[qi%T.QS.length],all=[[Q.a,'ok'],...Q.o],r=(qi+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q+' The cladogram shows lizard, crocodile, Triceratops, T. rex and pigeon, with marks for backbone, hip hole and wishbone.');A.redraw()}
function judge(tag,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=tag==='ok';if(ok)A.win();else A.sound.miss();
 fb.innerHTML=(ok?`\u2713 Right: ${a}.`:'\u2717 '+slip(tag))+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(ok?'Right.':slip(tag))}
/* ---- steps ---- */
function reset(){epoch++;hold=null;for(const k in S)delete S[k];Object.assign(S,{tree:T.start(),seen:{},spins:0,placed:{},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){reset();S.layout=lay();c.say(T.DESC[i]);A.cv.setAttribute('aria-label',T.DESC[i]);
 S.check=()=>{if(i===2&&!S.goal){const o=S.layout.tips;S.goal=Math.abs(o.indexOf('pig')-o.indexOf('trike'))===1}if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(T.DONE[i]+A.reveal(i))};buttons();A.redraw()}
function play(i,acts){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=750;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Branch points',p:T.TXT[0],task:'Tap the most recent common ancestor of T. rex and the pigeon',show:()=>play(0,[()=>tapPoint('C'),()=>tapPoint('D')]),go:()=>enter(0,()=>S.won)},
{h:'Who is closer?',p:T.TXT[1],predict:{q:'Is a crocodile more closely related to a lizard or to a pigeon?',opts:['A lizard: they look alike','A pigeon','Both the same'],ans:1},task:'Trace the crocodile to the lizard and to the pigeon',show:()=>play(1,[()=>trace('liz'),()=>trace('pig')]),go:()=>enter(1,()=>S.seen.liz&&S.seen.pig)},
{h:'Spin the branches',p:T.TXT[2],predict:{q:'Spin the tree so the pigeon sits next to Triceratops. Who is the pigeon\u2019s closest relative then?',opts:['Still T. rex','Triceratops, its new neighbour','You can no longer tell'],ans:0},task:'Spin branch points until the pigeon is next to Triceratops',show:()=>play(2,[()=>spin('D')]),go:()=>enter(2,()=>S.goal)},
{h:'Marks for new features',p:T.TXT[3],task:'Put all three feature marks on the right branches',show:()=>play(3,[()=>mark(2,'C'),()=>mark(2,'D'),()=>mark(1,'C'),()=>mark(0,'A')]),go:()=>enter(3,()=>Object.keys(S.placed).length===3)},
{h:'Add a fossil',p:T.TXT[4],predict:{q:'Velociraptor has a wishbone and big wing feathers on its arms. Where will it join?',opts:['Next to the pigeon','Next to T. rex: both are meat-eating dinosaurs','Next to the lizard: both have scales'],ans:0},task:'Join Velociraptor to the tree',show:()=>play(4,[()=>join('D'),()=>join('pig')]),go:()=>enter(4,()=>S.joined)},
{h:'Challenge',p:'',go:()=>{reset();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.45,draw,onStep:X=>{chal.hidden=X.step!==5;row.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Cladogram lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);reset();
  A.gest({down,move,up});buttons()}}).start()})})();
