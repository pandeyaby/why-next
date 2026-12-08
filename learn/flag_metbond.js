/* Flagship – Metallic bonding (Science, ages 15-17; AQA GCSE Chemistry 4.2.1.5, 4.2.2.7-8). Five scenes and a
   challenge: tap magnesium atoms to release their outer electrons and build the electron sea; order sodium, magnesium
   and aluminium by the strength of their metallic bonding from ion charge; close a switch and find which particles
   carry the current; drag the top layer of a metal and of an ionic crystal to see why metals bend and salts shatter;
   and swap in bigger atoms to make an alloy that resists sliding. Not flagionlat (ionic lattices) or flagmetal
   (metals vs non-metals). Data and pictures: metbond_art.js. */
(()=>{const K=MBDKIT,{METALS,ASKS,INTRO,ALT,DONE,INK,CHALK,YES,NO,LINE,BLUE,FACE}=K;
/* the reason an answer is wrong, one per misconception */
function fix(tag){let m=K.FIX[tag]||'Think of positive ions held in a sea of delocalised electrons.';
 if(tag==='early')m='Close the switch first, so there is a potential difference across the metal.';
 if(tag==='order')m='Rank by ion charge: each ion gives that many electrons to the sea, and more charge means a stronger pull.';
 if(tag==='jam')m='Swap in three bigger atoms first, then try to slide the layer.';
 return m}
VIS.reg('flagmetbond',c=>{
let A,ctl,chal,turn=-1,epoch=0,drag=null,spots=[];const S={};
const SCENE=['sea','order','conduct','bend','alloy','quiz'];
const night=()=>A.col.dark,within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
/* pseudo-random but repeatable, so the electron sea looks the same each visit */
const rnd=n=>{const v=Math.sin(n*12.9898+S.seed)*43758.5453;return v-Math.floor(v)};
function note(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);keys();A.redraw();S.check()}
/* a rows x cols lattice in box b: centres and ion radius */
function grid(b,rows,cols){const dx=b.w/cols,dy=b.h/rows,r=Math.min(dx,dy)*.34,pts=[];for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)pts.push({i,j,x:b.x+dx*(j+.5),y:b.y+dy*(i+.5)});return{pts,r,dx,dy}}
/* electrons: each has a home cell and wanders inside the lattice box; drift moves them sideways */
function seaAdd(n,b,x,y){for(let k=0;k<n;k++){const e=S.sea.length;S.sea.push({fx:x==null?rnd(e):(x-b.x)/b.w,fy:y==null?rnd(e+.5):(y-b.y)/b.h,u:rnd(e+.2)*6.28})}}
/* positions are fractions of the lattice box, so the sea stays inside it whatever the layout */
function seaStep(dt){for(const e of S.sea){e.u+=dt*(1.5+rnd(e.u)*.5);e.fx+=Math.cos(e.u)*dt*.035-(S.closed&&A.step===2?dt*.09:0);e.fy+=Math.sin(e.u*1.3)*dt*.06;
 if(e.fx<0)e.fx+=1;if(e.fx>1)e.fx-=1;e.fy=Math.max(.03,Math.min(.97,e.fy))}}
function seaDraw(b,dx){for(const e of S.sea){const x=b.x+e.fx*b.w+(dx&&e.fy<1/3?dx:0);K.electron(A.ctx,x,b.y+e.fy*b.h,A.narrow?3.6:4.2,night())}}
/* ---------- scene 1: free the outer electrons ---------- */
function free(k){if(S.freed[k])return;S.freed[k]=1;const p=S.layout.pts[k];seaAdd(2,S.box,p.x,p.y);const n=Object.keys(S.freed).length;
 note(n<8?`Atom ${n} is now an Mg²⁺ ion. Its 2 outer electrons are delocalised: they belong to the whole metal, not to one atom.`:'All 8 atoms are ions now. 8 ions × 2+ = +16, and 16 delocalised electrons = −16, so the metal is neutral.',false)}
const nextAtom=()=>[...Array(8).keys()].find(k=>!S.freed[k]);
/* ---------- scene 2: order the metals ---------- */
function place(m){if(S.order.includes(m))return;const left=[0,1,2].filter(x=>!S.order.includes(x)),weakest=left[0],[name,,q]=METALS[m];
 if(m!==weakest){const w=METALS[weakest];S.wrong=m;return note(`${name} has ${q}+ ions, so its bonding is stronger than ${w[0]} (${w[2]}+). ${fix('order')}`,true)}
 S.wrong=null;S.order.push(m);S.show=m;const [,sym,,mp,bp]=METALS[m];note(`${name}: ${sym}${q>1?q:''}⁺ ions, ${q} delocalised electron${q>1?'s':''} per ion. Melting point ${mp} °C, boiling point ${bp} °C.`,false)}
/* ---------- scene 3: conduction ---------- */
function flip(){if(S.closed)return;S.closed=1;note('Switch closed. Watch the electrons drift towards the positive terminal while the ions stay put.',false)}
function pick(kind){if(!S.closed)return note(fix('early'),true);if(kind==='ion'){S.wrong='ion';return note(fix('ionmove'),true)}S.wrong=null;S.picked=1;note('Yes: the delocalised electrons carry the charge. The ions only vibrate in place.',false)}
/* ---------- scene 4: slide a layer ---------- */
function slideTo(which,v){if(which==='m'){S.ms=v;if(v>=1&&!S.mDone){S.mDone=1;note('The metal layer moved one place and the electron sea moved with it. Every ion is still surrounded by electrons, so it is still bonded: the metal bends.',false)}}
 else{S.is=v;if(v>=1&&!S.iDone){S.iDone=1;A.tween(S,{crack:1},900,'out');note('Now Na⁺ sits on Na⁺ and Cl⁻ on Cl⁻. Like charges repel and the crystal splits apart: ionic solids are brittle.',false)}}A.redraw()}
/* ---------- scene 5: alloy ---------- */
function swap(k){if(S.big.has(k)||S.big.size>=3)return;S.big.add(k);note(S.big.size<3?`Bigger atom ${S.big.size} of 3 is in. Look how the rows around it bend.`:'Three bigger atoms are in: this is an alloy. Now try to slide the top layer.',false)}
function push(){if(S.big.size<3)return note(fix('jam'),true);S.as=.22;S.tried=1;A.tween(S,{as:0},600,'out');note('The top layer jams against the bigger atoms and springs back. It cannot slide easily, so the alloy is harder.',false)}
/* ---------- drawing ---------- */
function card(r,mode){const g=A.ctx,N=night();g.fillStyle={bad:N?'#450a0a':'#fee2e2',good:N?'#14532d':'#dcfce7',sel:N?'#172554':'#dbeafe'}[mode]||(N?'#1e293b':'#ffffff');K.rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle={bad:NO,good:YES,sel:BLUE}[mode]||LINE;g.lineWidth=mode?3:1.4;g.stroke()}
function text(t,r,size,col,w8){const g=A.ctx,f=`${w8||700} ${size}${FACE}`,rows=K.wrap(g,t,r.w-12,f).slice(0,3);g.font=f;g.fillStyle=col||(night()?CHALK:INK);g.textAlign='center';g.textBaseline='top';const y0=r.y+(r.h-rows.length*(size+4))/2+2;rows.forEach((s,k)=>g.fillText(s,r.x+r.w/2,y0+k*(size+4)))}
function banner(t,won){const g=A.ctx,N=night(),fs=A.narrow?15:17,f=`800 ${fs}${FACE}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*fs*1.3+14;
 g.fillStyle=won?(N?'#14532d':'#dcfce7'):(N?'#1e293b':'#ffffff');K.rr(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?YES:LINE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=N?CHALK:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((s,k)=>g.fillText(s,20,15+k*fs*1.3));let y=h+12;
 if(S.msg&&!won){const f2=`600 ${fs-1}${FACE}`,r2=K.wrap(g,S.msg,A.W-30,f2).slice(0,4);g.font=f2;g.fillStyle=S.bad?(N?'#fca5a5':NO):(N?'#86efac':YES);r2.forEach((s,k)=>g.fillText(s,15,y+k*(fs+3)));y+=r2.length*(fs+3)+6}
 return y}
function seaScene(y){const b={x:16,y:y+6,w:A.W-32,h:Math.min(A.H-y-60,A.W*.42)},L=grid(b,2,4);S.box=b;S.layout=L;
 L.pts.forEach((p,k)=>{if(S.freed[k])K.ion(A.ctx,p.x,p.y,L.r*.78,'Mg²⁺',night());else K.atom(A.ctx,p.x,p.y,L.r,'Mg',2,night());spots.push({x:p.x-L.r,y:p.y-L.r,w:2*L.r,h:2*L.r,tap:()=>free(k)})});seaDraw(b);
 const n=Object.keys(S.freed).length;text(n?`Ions: ${n} × 2+ = +${2*n}    Delocalised electrons: ${S.sea.length} = −${S.sea.length}`:'Ions: 0    Delocalised electrons: 0',{x:10,y:b.y+b.h+8,w:A.W-20,h:30},A.narrow?14:16)}
function orderScene(y){const g=A.ctx,ch=A.narrow?58:64,bt=A.H-ch-8,slotH=A.narrow?70:76,st=bt-slotH-12,b={x:16,y:y+4,w:A.W-32,h:st-y-14},m=S.show,q=METALS[m][2],L=grid(b,2,4);S.box=b;
 L.pts.forEach(p=>K.ion(g,p.x,p.y,L.r*.78,METALS[m][1]+(q>1?['','','²','³'][q]:'')+'⁺',night()));if(S.sea.length!==8*q){S.sea=[];seaAdd(8*q,b)}seaDraw(b);
 const sw=(A.W-40)/3;['Weakest','Middle','Strongest'].forEach((t,k)=>{const r={x:10+k*(sw+10),y:st,w:sw,h:slotH},got=S.order[k];card(r,got!=null?'good':'');
  text(got!=null?`${METALS[got][0]}: mp ${METALS[got][3]} °C, bp ${METALS[got][4]} °C`:t,r,A.narrow?13:15,got!=null?null:LINE)});
 METALS.forEach(([name,sym,qq],k)=>{const r={x:10+k*(sw+10),y:bt,w:sw,h:ch};if(S.order.includes(k)){card(r,'');text('placed',r,13,LINE);return}card(r,S.wrong===k?'bad':'');text(`${name} (${sym}${qq>1?['','','²','³'][qq]:''}⁺)`,r,A.narrow?14:16,night()?'#93c5fd':BLUE,800);spots.push({...r,tap:()=>place(k)})})}
function conductScene(y){const g=A.ctx,b={x:A.W*.12,y:A.H-(A.narrow?150:130),w:A.W*.76,h:A.narrow?100:88},L=grid(b,2,6);S.box=b;S.layout=L;
 const top=Math.max(y+30,b.y-(A.narrow?150:120)),sw=K.circuit(g,{x:b.x,y:b.y+b.h/2,w:b.w,h:(b.y+b.h/2-top)/.55},S.closed,night());spots.push({...sw,tap:flip});
 g.fillStyle=night()?'#334155':'#e2e8f0';K.rr(g,b.x,b.y,b.w,b.h,8);g.fill();L.pts.forEach(p=>K.ion(g,p.x+(S.closed?Math.sin(S.t*20+p.j)*1.5:0),p.y,L.r*.8,'Mg²⁺',night()));if(!S.sea.length)seaAdd(24,b);seaDraw(b);
 spots.push({...b,tap:p=>{const e=S.sea.find(e=>Math.hypot(b.x+e.fx*b.w-p.x,b.y+e.fy*b.h-p.y)<16);pick(e?'e':L.pts.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<L.r*.8)?'ion':'e')}});
 text(S.closed?'Switch closed':'Tap the switch to close it',{x:sw.x-30,y:sw.y-34,w:sw.w+60,h:30},A.narrow?13:15,LINE)}
function lattice(b,kind,shift,label){const g=A.ctx,N=night(),L=grid(b,3,5),off=shift*L.dx,crack=kind==='i'?S.crack||0:0;
 g.fillStyle=N?'#1e293b':'#f1f5f9';K.rr(g,b.x-6,b.y-6,b.w+12+L.dx,b.h+12,8);g.fill();
 L.pts.forEach(p=>{const up=p.i===0,x=p.x+(up?off:0),yy=p.y-(up?crack*L.dy*.3:0);if(kind==='m'){K.ion(g,x,yy,L.r*.78,'Mg²⁺',N)}else{const neg=(p.i+p.j)%2===1;K.ion(g,x,yy,L.r*(neg?.95:.7),neg?'Cl⁻':'Na⁺',N,{neg})}});
 if(kind==='m'){if(S.sea.length<30)seaAdd(30-S.sea.length,{x:b.x,y:b.y,w:b.w,h:b.h});seaDraw({x:b.x,y:b.y,w:b.w,h:b.h},off)}
 if(kind==='i'&&shift>=1){g.strokeStyle=N?'#fca5a5':NO;g.fillStyle=g.strokeStyle;g.lineWidth=2.5;L.pts.filter(p=>p.i===0&&p.j<4).forEach(p=>{const x=p.x+L.dx,y1=p.y-crack*L.dy*.3+L.r*.75,y2=p.y+L.dy-L.r*.75;
  if(y2-y1<10)return;g.beginPath();g.moveTo(x,y1+5);g.lineTo(x,y2-5);g.stroke();[[y1,1],[y2,-1]].forEach(([yy,d])=>{g.beginPath();g.moveTo(x,yy);g.lineTo(x-5,yy+7*d);g.lineTo(x+5,yy+7*d);g.closePath();g.fill()})})}
 text(label,{x:b.x,y:b.y+b.h+8,w:b.w,h:24},A.narrow?13:15);spots.push({x:b.x-6,y:b.y-6,w:b.w+L.dx,h:L.dy+6,kind:'layer',which:kind,dx:L.dx})}
function bendScene(y){const gap=A.narrow?56:30,avail=A.H-y-16;let b1,b2;
 if(A.narrow){const w=(A.W-32)/1.2,h=Math.min((avail-2*gap)/2*.82,w*.62);b1={x:16,y:y+6,w,h};b2={x:16,y:y+h+gap+12,w,h}}
 else{const w=(A.W-90)/2,h=Math.min(avail-40,w*.62);b1={x:16,y:y+10,w:w*.86,h};b2={x:A.W/2+20,y:y+10,w:w*.86,h}}
 lattice(b1,'m',S.ms,S.mDone?'Metal: slid, still bonded':'Metal (Mg): drag the top layer →');lattice(b2,'i',S.is,S.iDone?'Ionic (NaCl): like charges repel, it splits':'Ionic (NaCl): drag the top layer →')}
function alloyScene(y){const g=A.ctx,N=night(),b={x:16,y:y+8,w:A.W-32,h:Math.min(A.H-y-50,A.W*.5)},L=grid(b,3,6),off=(S.as||0)*L.dx;S.box=b;
 g.fillStyle=N?'#1e293b':'#f1f5f9';K.rr(g,b.x-6,b.y-6,b.w+12,b.h+12,8);g.fill();
 const near=p=>[...S.big].some(k=>{const q=L.pts[k];return q!==p&&Math.abs(q.i-p.i)<=1&&Math.abs(q.j-p.j)<=1});
 L.pts.forEach((p,k)=>{const up=p.i===0,x=p.x+(up?off:0),yy=p.y+(near(p)&&!S.big.has(k)?(p.i%2?4:-4):0);if(S.big.has(k))K.ion(g,x,yy,L.r*1.12,'X',N,{big:1});else K.ion(g,x,yy,L.r*.72,'Mg²⁺',N);spots.push({x:p.x-L.r,y:p.y-L.r,w:2*L.r,h:2*L.r,tap:()=>swap(k)})});
 if(S.sea.length<36)seaAdd(36-S.sea.length,b);seaDraw(b,off);text(S.big.size<3?`Bigger atoms: ${S.big.size} of 3`:'Drag the top layer →',{x:b.x,y:b.y+b.h+10,w:b.w,h:24},A.narrow?14:16);
 if(S.big.size>=3)spots.push({x:b.x,y:b.y-6,w:b.w,h:L.dy,kind:'push'})}
const GOAL={sea:()=>Object.keys(S.freed).length===8,order:()=>S.order.length===3,conduct:()=>!!S.picked,bend:()=>!!(S.mDone&&S.iDone),alloy:()=>!!S.tried};
const ASK={sea:()=>'What happens to the outer electrons?',order:()=>'Which metal has the weakest metallic bonding?',conduct:()=>S.closed?'Which particles carry the current?':'Close the switch.',bend:()=>'What happens when a layer slides?',alloy:()=>S.big.size<3?'Swap in three bigger atoms.':'Now slide the top layer.'};
function paint(){const g=A.ctx,k=SCENE[A.step];spots=[];g.fillStyle=night()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=banner('Challenge: metallic bonding',1),b={x:20,y:y+10,w:A.W-40,h:A.H-y-30},L=grid(b,3,6);L.pts.forEach(p=>K.ion(g,p.x,p.y,L.r*.75,'M⁺',night()));if(!S.sea.length)seaAdd(30,b);seaDraw(b);return}
 const won=GOAL[k](),y=banner(won?DONE[A.step]:ASK[k](),won);({sea:seaScene,order:orderScene,conduct:conductScene,bend:bendScene,alloy:alloyScene})[k](y);A.fx.draw(g)}
/* ---------- pointer: tap atoms, cards and the switch; drag a layer ---------- */
function down(p){const z=[...spots].reverse().find(r=>within(p,r));if(!z)return false;
 if(z.kind==='layer'){if(z.which==='m'?S.mDone:S.iDone)return false;drag={...z,x0:p.x};return true}
 if(z.kind==='push'){drag={kind:'push',x0:p.x};return true}if(z.tap)z.tap(p);return false}
function move(p){if(!drag)return;const d=Math.max(0,p.x-drag.x0);if(drag.kind==='push'){S.as=Math.min(.22,d/80);A.redraw();return}const v=Math.min(1,d/drag.dx);drag.which==='m'?S.ms=v:S.is=v;A.redraw()}
function up(p){if(!drag)return;const z=drag;drag=null;if(z.kind==='push'){if(Math.abs(p.x-z.x0)>8)push();else{S.as=0;A.redraw()}return}
 const v=Math.min(1,Math.max(0,p.x-z.x0)/z.dx);if(v>.45)slideTo(z.which,1);else{slideTo(z.which,0);note('Drag the top layer further, one whole place to the right.',false)}}
/* ---------- buttons for every canvas action ---------- */
function keys(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},ctl,t).onclick=f};
 if(k==='sea'&&nextAtom()!=null)add('Free the next atom\u2019s outer electrons',()=>free(nextAtom()));
 if(k==='order')METALS.forEach(([n],m)=>{if(!S.order.includes(m))add(`Place ${n} next`,()=>place(m))});
 if(k==='conduct'){if(!S.closed)add('Close the switch',flip);if(!S.picked){add('The current is carried by: electrons',()=>pick('e'));add('The current is carried by: ions',()=>pick('ion'))}}
 if(k==='bend'){if(!S.mDone)add('Slide the metal layer',()=>slideTo('m',1));if(!S.iDone)add('Slide the ionic layer',()=>slideTo('i',1))}
 if(k==='alloy'){if(S.big.size<3)add('Swap in a bigger atom',()=>swap([1,8,15].find(x=>!S.big.has(x))));add('Slide the top layer',push)}}
/* ---------- challenge ---------- */
function ask(){turn++;const Q=ASKS[turn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(turn+2)%3,opts=all.slice(r).concat(all.slice(0,r));
 chal.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},chal.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){chal.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=chal.querySelector('.fl-fb'),ok=t==='ok';if(ok)A.win();else A.sound.miss();
 const line=ok?`Right: ${a}.`:fix(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+line+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=ask;c.say(line)}
/* ---------- steps ---------- */
function clear(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{seed:3.7,t:0,sea:[],freed:{},order:[],show:0,wrong:null,closed:0,picked:0,ms:0,is:0,mDone:0,iDone:0,crack:0,big:new Set(),as:0,tried:0,msg:null,bad:false,check:()=>{}})}
function begin(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&GOAL[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};keys();A.redraw()}
function run(i,acts,ms){STEPS[i].go();const e0=epoch;acts.forEach((f,n)=>setTimeout(()=>{if(e0===epoch)f()},(n+1)*ms))}
const STEPS=[
{h:'The electron sea',p:INTRO[0],predict:{q:'What holds the particles in a metal together?',opts:['Shared pairs of electrons between two atoms','Positive ions attracted to a sea of electrons'],ans:1},task:'Free the outer electrons of all 8 atoms',
 show:()=>run(0,[0,1,2,3,4,5,6,7].map(k=>()=>free(k)),320),go:()=>begin(0)},
{h:'Stronger bonding',p:INTRO[1],predict:{q:'Mg²⁺ ions give 2 electrons each, Na⁺ only 1. Compared with sodium, magnesium melts at…',opts:['about the same temperature','a much higher temperature'],ans:1},task:'Put the three metals in order',
 show:()=>run(1,[()=>place(2),()=>place(0),()=>place(1),()=>place(2)],600),go:()=>begin(1)},
{h:'Conducting',p:INTRO[2],predict:{q:'When the switch is closed, which particles move through the metal?',opts:['The positive ions','The delocalised electrons'],ans:1},task:'Close the switch, then pick the charge carriers',
 show:()=>run(2,[()=>flip(),()=>pick('ion'),()=>pick('e')],800),go:()=>begin(2)},
{h:'Bend or shatter',p:INTRO[3],predict:{q:'Hit a metal with a hammer. Does it shatter like a salt crystal?',opts:['Yes, all lattices are brittle','No, its layers slide'],ans:1},task:'Slide a layer of each',
 show:()=>run(3,[()=>slideTo('m',1),()=>slideTo('i',1)],900),go:()=>begin(3)},
{h:'Alloys',p:INTRO[4],task:'Make an alloy, then try to slide it',
 show:()=>run(4,[()=>push(),()=>swap(1),()=>swap(8),()=>swap(15),()=>push()],600),go:()=>begin(4)},
{h:'Challenge',p:'',go:()=>{clear();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.45,draw:paint,onStep:X=>{chal.hidden=X.step!==5;ctl.hidden=X.step===5;keys()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Metallic bonding lab buttons'},w);chal=c.el('div',{class:'fl-chal'},A.below);clear();
  A.every(dt=>{if(A.reduced()||!S.sea.length)return false;S.t+=dt;seaStep(dt);return true});A.gest({down,move,up});keys()}}).start()})})();
