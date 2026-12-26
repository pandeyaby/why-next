/* Flagship – Venn and Carroll diagrams: sorting by two rules (Maths, ages 7-9). Six scenes: sort numbers on a Venn
   diagram (6 and 12 go in the overlap), sort shapes where some fit neither rule, sort on a Carroll grid, match each
   Carroll box to a Venn region, read a full diagram (a circle includes its overlap), and find two hidden rules.
   Every drag and tap has a button twin. Data and sources: venn_art.js. */
(()=>{const {SHADE,FONT,R,SH,SORTS,READ,GUESS,HEAD,SAY,DONE,QS,SLIP,TIPS}=VNKIT;
VIS.reg('flagvenn',c=>{c.fig.classList.add('young');
let A,keys,quizBox,qk=-1,run=0,grab=null,spots=[];const V={};
const col=k=>SHADE[k][A.col.dark?1:0],K=()=>A.ctx,isShape=it=>typeof it==='string',val=it=>isShape(it)?SH[it]:it;
const nameOf=it=>isShape(it)?'The '+SH[it].t:String(it),inRect=(p,q)=>p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h;
const ORDER=['A','AB','B','N'];
/* which region a thing belongs in for rules ra and rb */
function codeFor(it,ra,rb){const a=R[ra].f(val(it)),b=R[rb].f(val(it));return a&&b?'AB':a?'A':b?'B':'N'}
function facts(it,ra,rb){const v=val(it);return `${nameOf(it)} ${R[ra].f(v)?R[ra].y:R[ra].no} and ${R[rb].f(v)?R[rb].y:R[rb].no}`}
function boxName(code,ra,rb){const a=code==='AB'||code==='A',b=code==='AB'||code==='B';return `${a?R[ra].n:R[ra].not} and ${b?R[rb].n:R[rb].not}`}
function where(code,ra,rb,car){if(car)return `in the box for ${boxName(code,ra,rb)}`;
 return code==='AB'?'in the overlap':code==='A'?`in the '${R[ra].n}' circle only`:code==='B'?`in the '${R[rb].n}' circle only`:'inside the box, outside both circles'}
/* ---------- geometry: a Venn diagram or a Carroll grid inside a rectangle ---------- */
function vennGeo(b){const top=26,h=b.h-top,r=Math.max(40,Math.min(h*.47,b.w*.26)),cy=b.y+top+h/2,mx=b.x+b.w/2;
 return {venn:true,b,r,cy,mx,ca:{x:mx-r*.62,y:cy},cb:{x:mx+r*.62,y:cy},cr:Math.max(12,Math.min(19,r*.19))}}
function carGeo(b){const lw=Math.min(116,b.w*.3),th=30,cw=(b.w-lw)/2,ch=(b.h-th)/2;return {venn:false,b,lw,th,cw,ch,cr:Math.max(12,Math.min(18,cw/6.5,ch/2.6))}}
function regionAt(G,p){if(G.venn){if(!inRect(p,G.b))return 'out';const a=Math.hypot(p.x-G.ca.x,p.y-G.cy)<=G.r,b=Math.hypot(p.x-G.cb.x,p.y-G.cy)<=G.r;return a&&b?'AB':a?'A':b?'B':'N'}
 const x=p.x-G.b.x-G.lw,y=p.y-G.b.y-G.th;if(x<0||y<0||x>2*G.cw||y>2*G.ch)return 'out';const left=x<G.cw,up=y<G.ch;return left?(up?'AB':'A'):(up?'B':'N')}
const CELL={AB:[0,0],A:[0,1],B:[1,0],N:[1,1]};
/* where the k-th of n things in a region sits */
function slot(G,code,k,n){const cr=G.cr;if(!G.venn){const [ci,ri]=CELL[code];return {x:G.b.x+G.lw+ci*G.cw+G.cw/2+(k-(n-1)/2)*cr*2.3,y:G.b.y+G.th+ri*G.ch+G.ch/2}}
 const sp=cr*2.3,rows=Math.ceil(n/2);
 if(code==='AB')return {x:G.mx,y:G.cy+(k-(n-1)/2)*sp};
 if(code==='A'||code==='B'){const s=code==='A'?-1:1,c0=code==='A'?G.ca.x:G.cb.x,colI=k%2,row=Math.floor(k/2);return {x:c0+s*G.r*(colI?.2:.6),y:G.cy+(row-(rows-1)/2)*sp}}
 const b=G.b,e=cr+6,C=[[b.x+e,b.y+b.h-e],[b.x+b.w-e,b.y+b.h-e],[b.x+e,b.y+e+24],[b.x+b.w-e,b.y+e+24],[b.x+3*cr+12,b.y+b.h-e],[b.x+b.w-3*cr-12,b.y+b.h-e]][k%6];return {x:C[0],y:C[1]}}
/* ---------- state ---------- */
function rulesNow(){const s=A.step;return s<=2?SORTS[s]:s===3?SORTS[2]:s===4?READ:GUESS}
function complete(){const s=A.step;if(s<=2)return V.k>=SORTS[s].items.length;if(s===3)return V.matched.length>=4;if(s===4)return V.q>=READ.qs.length;if(s===5)return !!(V.named.a&&V.named.b);return false}
function say(t,bad){V.note=t;V.bad=!!bad;(bad?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',describe()+' '+t);keys&&refresh();A.redraw();V.test()}
/* plain-words description of what is on the canvas, for screen readers */
function describe(){const s=Math.min(A.step,5),S=rulesNow();if(s<=2){const it=S.items[V.k];return SAY[s]+(it!=null?` Card to sort: ${nameOf(it)}.`:' All sorted.')}
 if(s===4)return SAY[4]+' '+ORDER.map(cd=>`${where(cd,READ.a,READ.b)}: ${READ.items.filter(x=>codeFor(x,READ.a,READ.b)===cd).join(', ')}.`).join(' ');
 if(s===5)return SAY[5]+' '+ORDER.map(cd=>`${{A:'Left circle only',B:'Right circle only',AB:'Overlap',N:'Outside both'}[cd]}: ${GUESS.items.filter(x=>codeFor(x,GUESS.a,GUESS.b)===cd).join(', ')}.`).join(' ');return SAY[s]||''}
/* ---------- actions ---------- */
function place(code){const S=SORTS[A.step],it=S.items[V.k];if(it==null)return;const ok=codeFor(it,S.a,S.b),car=A.step===2;
 if(code===ok){V.placed.push({it,code});V.k++;return say(`Yes: ${facts(it,S.a,S.b)}, so it goes ${where(ok,S.a,S.b,car)}.`)}
 if(code==='out')return say(car?TIPS.grid:TIPS.box+(ok==='N'?TIPS.nbox:' Drop it inside a circle.'),true);
 if(ok==='AB')return say(`${facts(it,S.a,S.b)}. It fits both rules, so it goes ${where('AB',S.a,S.b,car)}.`,true);
 if(code==='AB')return say(`${facts(it,S.a,S.b)}. Only things that fit both rules go ${car?'in that box':'in the overlap'}.`,true);
 say(`Look again: ${facts(it,S.a,S.b)}, so it goes ${where(ok,S.a,S.b,car)}.`,true)}
function pickBox(code){if(V.matched.includes(code))return say(`That box is matched already. Pick another box.`,true);V.sel=code;say(`Box chosen: ${boxName(code,'even','three')}. Now tap its part of the Venn diagram.`)}
function matchTo(code){if(!V.sel)return say('Tap a box in the Carroll diagram first.',true);const s=V.sel;
 if(code!==s)return say('Not that part. '+TIPS[s],true);
 V.matched.push(s);V.sel=null;say(`Matched: ${boxName(s,'even','three')} is ${where(s,'even','three')}. The same numbers are in both.`)}
function count(code){if(code==='out')return;const nums=READ.items.filter(x=>codeFor(x,READ.a,READ.b)===code);V.hi=code;
 say(`${where(code,READ.a,READ.b).replace('in the ','')}: ${nums.join(', ')}. That is ${nums.length}.`)}
function answer(v){const Q=READ.qs[V.q];if(!Q)return;if(v===Q.a){V.q++;V.hi=null;return say(`Yes, ${v}. ${V.q<READ.qs.length?'Next question.':'All three answered.'}`)}
 const tip=Q.tip[v]||Q.tip.x;
 say(`Not ${v}. ${tip}`,true)}
function choose(w){V.which=w;say(`The ${w==='a'?'left':'right'} circle is chosen. Pick the rule that fits every number in it.`)}
function nameRule(r){const w=V.which,inside=GUESS.items.filter(x=>{const cd=codeFor(x,GUESS.a,GUESS.b);return w==='a'?cd==='A'||cd==='AB':cd==='B'||cd==='AB'});
 const out=GUESS.items.filter(x=>!inside.includes(x)),bad=inside.find(x=>!R[r].f(x)),extra=out.find(x=>R[r].f(x));
 if(bad!=null)return say(`Not ${R[r].n}: ${bad} is in this circle, but ${bad} ${R[r].no}.`,true);
 if(extra!=null)return say(`Not ${R[r].n}: ${extra} ${R[r].y}, but it is outside this circle.`,true);
 V.named[w]=r;if(w==='a'&&!V.named.b)V.which='b';say(`Yes! Every number in the ${w==='a'?'left':'right'} circle ${R[r].y}, and no number outside it does.`)}
/* ---------- drawing ---------- */
function rr(x,y,w,h,r,fill,edge,lw){A.paint.rrect(x,y,w,h,r);K().fillStyle=fill;K().fill();if(edge){K().strokeStyle=edge;K().lineWidth=lw||1.5;K().stroke()}}
function txt(t,x,y,px,c2,al,wt){const k=K();k.font=`${wt||800} ${px}${FONT}`;k.fillStyle=c2||col('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function wrap(t,w,px){const k=K(),out=[];k.font=`800 ${px}${FONT}`;t.split(' ').forEach(s=>{const n=out.length;if(n&&k.measureText(out[n-1]+' '+s).width<=w)out[n-1]+=' '+s;else out.push(s)});return out}
function banner(){const px=A.narrow?15:17,s=Math.min(A.step,6),won=s<6&&complete(),t=s===6?'Challenge: sorting by two rules.':won?DONE[s]:HEAD[s],L=wrap(t,A.W-36,px),h=L.length*(px+5)+12;
 rr(8,6,A.W-16,h,12,won?col('okbg'):col('card'),won?col('ok'):col('edge'),won?3:1.5);L.forEach((r,j)=>txt(r,18,12+j*(px+5)+px/2,px,null,'left'));let y=h+10;
 if(V.note&&!won&&s<6){wrap(V.note,A.W-24,px-1).slice(0,3).forEach(r=>{txt(r,12,y+px/2,px-1,V.bad?col('no'):col('ok'),'left',700);y+=px+3});y+=2}return y}
function poly(sh,x,y,u){const k=K();k.beginPath();sh.p.forEach(([a,b],i)=>i?k.lineTo(x+a*u,y+b*u):k.moveTo(x+a*u,y+b*u));k.closePath();k.fillStyle=col('fillA');k.fill();k.strokeStyle=col('ink');k.lineWidth=2;k.stroke();
 if(sh.ra!=null){const n=sh.p.length,P=sh.p.map(([a,b])=>({x:x+a*u,y:y+b*u})),v=P[sh.ra],e=[P[(sh.ra+n-1)%n],P[(sh.ra+1)%n]].map(q=>{const d=Math.hypot(q.x-v.x,q.y-v.y);return {x:(q.x-v.x)/d,y:(q.y-v.y)/d}}),m=u*.32;
  k.beginPath();k.moveTo(v.x+e[0].x*m,v.y+e[0].y*m);k.lineTo(v.x+(e[0].x+e[1].x)*m,v.y+(e[0].y+e[1].y)*m);k.lineTo(v.x+e[1].x*m,v.y+e[1].y*m);k.lineWidth=1.5;k.stroke()}}
function chip(it,x,y,cr,hot){if(isShape(it)){rr(x-cr*1.15,y-cr*1.15,cr*2.3,cr*2.3,8,col('card'),hot?col('glow'):col('edge'),hot?3:1.5);poly(SH[it],x,y,cr*.72);return}
 const k=K();k.beginPath();k.arc(x,y,cr,0,7);k.fillStyle=col('chip');k.fill();k.lineWidth=hot?3:1.5;k.strokeStyle=hot?col('glow'):col('edge');k.stroke();txt(String(it),x,y+1,Math.round(cr*1.05))}
/* fill one region of a Venn diagram (used for highlights) */
function shade(G,code,fill){const k=K(),b=G.b,circ=(c0)=>{k.moveTo(c0.x+G.r,G.cy);k.arc(c0.x,G.cy,G.r,0,Math.PI*2)};k.save();k.beginPath();
 if(code==='AB'){circ(G.ca);k.clip();k.beginPath();circ(G.cb)}else if(code==='N'){k.rect(b.x,b.y,b.w,b.h);circ(G.ca);k.clip('evenodd');k.beginPath();k.rect(b.x,b.y,b.w,b.h);circ(G.cb)}
 else{circ(code==='A'?G.ca:G.cb);k.clip();k.beginPath();k.rect(b.x,b.y,b.w,b.h);circ(code==='A'?G.cb:G.ca)}k.fillStyle=fill;k.fill(code==='AB'?'nonzero':'evenodd');k.restore()}
function venn(G,ra,rb,opt){const k=K(),b=G.b;rr(b.x,b.y,b.w,b.h,10,col('card'),col('edge'),2);if(opt.hi)shade(G,opt.hi,col('hi'));(opt.matchHi||[]).forEach(cd=>shade(G,cd,col('okbg')));
 [[G.ca,'fillA','ringA',ra,'a'],[G.cb,'fillB','ringB',rb,'b']].forEach(([c0,f,ring,r,w])=>{k.beginPath();k.arc(c0.x,G.cy,G.r,0,7);k.fillStyle=col(f);k.fill();k.strokeStyle=opt.pick===w?col('glow'):col(ring);k.lineWidth=opt.pick===w?5:3;k.stroke();
  const name=opt.hide&&!opt.hide[w]?'?':R[opt.hide?opt.hide[w]:r].n;txt(name,c0.x+(w==='a'?-1:1)*G.r*.3,Math.max(b.y+15,G.cy-G.r-14),A.narrow?14:16,col(ring))});
}
function carroll(G,ra,rb,opt){const b=G.b,x0=b.x+G.lw,y0=b.y+G.th,px=A.narrow?13:15;rr(b.x,b.y,b.w,b.h,10,col('card'),col('edge'),2);
 [[R[ra].n,0],[R[ra].not,1]].forEach(([t,i])=>txt(t,x0+i*G.cw+G.cw/2,b.y+G.th/2,px,col('ringA')));
 [[R[rb].n,0],[R[rb].not,1]].forEach(([t,i])=>{const L=wrap(t,G.lw-10,px);L.forEach((s,j)=>txt(s,b.x+G.lw/2,y0+i*G.ch+G.ch/2+(j-(L.length-1)/2)*(px+3),px,col('ringB')))});
 Object.entries(CELL).forEach(([cd,[ci,ri]])=>{const q={x:x0+ci*G.cw,y:y0+ri*G.ch,w:G.cw,h:G.ch};K().fillStyle=opt.sel===cd?col('hi'):(opt.done||[]).includes(cd)?col('okbg'):'rgba(0,0,0,0)';K().fillRect(q.x,q.y,q.w,q.h);
  K().strokeStyle=opt.sel===cd?col('glow'):col('edge');K().lineWidth=opt.sel===cd?3:1.5;K().strokeRect(q.x,q.y,q.w,q.h)})}
function fill(G,list,ra,rb){ORDER.forEach(cd=>{const here=list.filter(x=>codeFor(x,ra,rb)===cd);here.forEach((it,j)=>{const p=slot(G,cd,j,here.length);chip(it,p.x,p.y,G.cr)})})}
function tray(G,S){const y=A.H-64,it=S.items[V.k];rr(10,y,A.W-20,56,12,col('sky'),col('edge'),1.5);txt(`${V.k} of ${S.items.length} sorted`,A.W-22,y+28,A.narrow?13:14,col('mute'),'right',700);
 if(it==null){txt('All sorted ✓',24,y+28,16,col('ok'),'left');return}txt('Next:',22,y+28,A.narrow?14:16,col('mute'),'left',700);
 const held=grab&&grab.kind==='card'&&grab.x!=null,cx=A.W/2,cy=y+28;spots.push({kind:'card',x:cx-34,y,w:68,h:56});if(!held)chip(it,cx,cy,Math.min(23,G.cr*1.3),true)}
function sceneSort(y){const s=A.step,S=SORTS[s],b={x:10,y:y+2,w:A.W-20,h:A.H-y-2-72},G=s===2?carGeo(b):vennGeo(b);V.G=G;
 s===2?carroll(G,S.a,S.b,{}):venn(G,S.a,S.b,{});fill(G,V.placed.map(q=>q.it),S.a,S.b);
 tray(G,S);if(grab&&grab.kind==='card'&&grab.x!=null&&S.items[V.k]!=null)chip(S.items[V.k],grab.x,grab.y,Math.min(23,G.cr*1.3),true)}
function sceneMatch(y){const S=SORTS[2],h=A.H-y-10,nar=A.narrow,bc=nar?{x:10,y,w:A.W-20,h:h*.42}:{x:10,y,w:(A.W-30)/2,h},bv=nar?{x:10,y:y+h*.42+8,w:A.W-20,h:h*.58-8}:{x:A.W/2+5,y,w:(A.W-30)/2,h};
 V.GC=carGeo(bc);V.GV=vennGeo(bv);carroll(V.GC,S.a,S.b,{sel:V.sel,done:V.matched});venn(V.GV,S.a,S.b,{matchHi:V.matched});fill(V.GC,S.items,S.a,S.b);fill(V.GV,S.items,S.a,S.b);
 if(grab&&grab.kind==='cell'&&grab.x!=null){const k=K();k.beginPath();k.arc(grab.x,grab.y,16,0,7);k.strokeStyle=col('glow');k.lineWidth=3;k.stroke()}}
/* scenes 4 and 5: a full Venn diagram to read, or with hidden labels */
function sceneFull(y){const S=A.step===4?READ:GUESS,G=vennGeo({x:10,y:y+2,w:A.W-20,h:A.H-y-12});V.G=G;venn(G,S.a,S.b,A.step===4?{hi:V.hi}:{hide:V.named,pick:V.which});fill(G,S.items,S.a,S.b)}
function sceneQuiz(y){const Q=QS[qk%QS.length]||QS[0],S=Q.d==='carroll'?SORTS[2]:SORTS[0],b={x:10,y:y+2,w:A.W-20,h:A.H-y-12},G=Q.d==='carroll'?carGeo(b):vennGeo(b);
 Q.d==='carroll'?carroll(G,S.a,S.b,{}):venn(G,S.a,S.b,{});fill(G,S.items,S.a,S.b)}
function draw(){spots=[];K().fillStyle=col('sky');K().fillRect(0,0,A.W,A.H);const y=banner(),s=Math.min(A.step,6);(s<=2?sceneSort:[sceneMatch,sceneFull,sceneFull,sceneQuiz][s-3])(y);A.fx.draw(K())}
/* ---------- pointer: drag the card or tap a place; tap or drag a Carroll box onto the Venn diagram; tap to count or choose ---------- */
function down(p){const s=A.step;if(s>5)return false;
 if(s<=2){const z=spots.find(q=>q.kind==='card'&&inRect(p,q));grab={kind:z?'card':'tap',x:null,x0:p.x,y0:p.y};return true}
 if(s===3){const cc=regionAt(V.GC,p);if(cc!=='out'){grab={kind:'cell',x:null,x0:p.x,y0:p.y};pickBox(cc);return true}if(regionAt(V.GV,p)!=='out'){grab={kind:'vtap'};return true}return false}
 if(regionAt(V.G,p)==='out')return false;grab={kind:'tap'};return true}
function move(p){if(!grab||(grab.kind!=='card'&&grab.kind!=='cell'))return;if(grab.x==null&&Math.hypot(p.x-grab.x0,p.y-grab.y0)<8)return;grab.x=p.x;grab.y=p.y;A.redraw()}
function up(p){const g=grab,s=A.step;grab=null;if(!g)return;
 if(s<=2){if(g.kind==='card'&&g.x==null)return say('Drag the card into the diagram, or tap a place for it.');if(p.y>A.H-64)return A.redraw();return place(regionAt(V.G,p))}
 if(s===3){const vc=regionAt(V.GV,p);if(vc!=='out'&&(g.kind==='vtap'||g.x!=null))return matchTo(vc);return A.redraw()}
 const cd=regionAt(V.G,p);if(s===4)return count(cd);if(s===5){if(cd==='A')return choose('a');if(cd==='B')return choose('b');return say('Tap inside one circle, away from the overlap, to choose it.',true)}}
/* ---------- buttons for everything the canvas does ---------- */
function refresh(){keys.innerHTML='';const s=A.step;if(s>5)return;const add=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},keys,t).onclick=f};
 if(s<=2&&V.k<SORTS[s].items.length){const S=SORTS[s];if(s===2)ORDER.forEach(cd=>add(boxName(cd,S.a,S.b),()=>place(cd)));
  else{add(`${R[S.a].n} only`,()=>place('A'));add('Both: the overlap',()=>place('AB'));add(`${R[S.b].n} only`,()=>place('B'));add('Neither: outside the circles',()=>place('N'))}}
 if(s===3&&V.matched.length<4){ORDER.filter(cd=>!V.matched.includes(cd)).forEach(cd=>add(`Box: ${boxName(cd,'even','three')}`,()=>pickBox(cd)));
  [['AB','Venn: the overlap'],['A','Venn: Even only'],['B','Venn: In the 3s only'],['N','Venn: outside both circles']].forEach(([cd,t])=>add(t,()=>matchTo(cd)))}
 if(s===4&&V.q<READ.qs.length){const Q=READ.qs[V.q];c.el('p',{class:'fl-q'},keys,Q.q);Q.o.forEach(v=>add(String(v),()=>answer(v)))}
 if(s===5&&!(V.named.a&&V.named.b)){add('Choose the left circle',()=>choose('a'));add('Choose the right circle',()=>choose('b'));GUESS.pick.forEach(r=>add(`Rule: ${R[r].n}`,()=>nameRule(r)))}
 add('Start again',()=>STEPS[s].go(A))}
/* ---------- challenge ---------- */
function slip(tag){let m='Each thing has exactly one place: check both rules for it.';
 if(tag==='onecircle')m='It fits both rules, so it cannot sit in one circle only. Both rules: the overlap.';
 if(tag==='leaveout')m='Nothing is left off. A thing that fits neither rule goes inside the box, outside the circles.';
 if(tag==='crescent')m='The overlap is part of the Even circle too. Add them: 3 + 4 = 7.';
 return SLIP[tag]||m}
function ask(){qk++;const Q=QS[qk%QS.length],sh=qk%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(sh),...all.slice(0,sh)];
 quizBox.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const row=quizBox.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=()=>mark(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(tag,a){quizBox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quizBox.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:slip(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=ask;c.say(t)}
/* ---------- steps ---------- */
function wipe(){run++;grab=null;for(const k in V)delete V[k];Object.assign(V,{k:0,placed:[],matched:[],sel:null,q:0,hi:null,named:{a:null,b:null},which:'a',note:null,bad:false,test:()=>{}})}
function begin(i){wipe();c.say(SAY[i]);A.cv.setAttribute('aria-label',describe());
 V.test=()=>{if(A.step===i&&!A.isDone&&complete()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};refresh();A.redraw()}
/* Show me: the right moves, one at a time (with one slip first, so the fix is visible) */
function demo(i){STEPS[i].go();const r0=run,q=[];
 if(i<=2){const S=SORTS[i];S.items.forEach(it=>{if(it===6)q.push(()=>place('A'));q.push(()=>place(codeFor(it,S.a,S.b)))});}
 if(i===3)ORDER.forEach(cd=>{q.push(()=>pickBox(cd));q.push(()=>matchTo(cd))});
 if(i===4){q.push(()=>count('A'));q.push(()=>answer(7));READ.qs.forEach(Q=>q.push(()=>answer(Q.a)))}
 if(i===5){q.push(()=>choose('a'));q.push(()=>nameRule('odd'));q.push(()=>nameRule('five'));q.push(()=>choose('b'));q.push(()=>nameRule('even'))}
 q.forEach((f,k)=>setTimeout(()=>{if(r0===run)f()},(k+1)*360))}
const STEPS=[
{h:'Two rules at once',p:'The blue circle is for even numbers. The orange circle is for numbers in the 3 times table.',
 predict:{q:'6 is even and in the 3s. Where does it go?',opts:['In the Even circle','In the 3s circle','In the middle, where the circles overlap'],ans:2},
 task:'Sort all 8 numbers',show:()=>demo(0),go:()=>begin(0)},
{h:'Fits neither rule',p:'Now sort shapes. One rule is 4 sides. The other is a right angle, a square corner.',
 predict:{q:'A triangle with no right angle fits neither rule. Where does it go?',opts:['Leave it off the diagram','Inside the box, outside both circles'],ans:1},
 task:'Sort all 6 shapes',show:()=>demo(1),go:()=>begin(1)},
{h:'A Carroll diagram',p:'A Carroll diagram is a grid. Each side has a rule and its opposite: Even and Not even.',
 predict:{q:'7 is not even and not in the 3s. Where does it go in this grid?',opts:['Outside the grid','In the box for Not even and Not in the 3s'],ans:1},
 task:'Sort all 8 numbers',show:()=>demo(2),go:()=>begin(2)},
{h:'Same sort, two pictures',p:'Both diagrams hold the same numbers. Each Carroll box is one part of the Venn diagram.',
 task:'Match all 4 boxes',show:()=>demo(3),go:()=>begin(3)},
{h:'Read the diagram',p:'This Venn diagram is full. Count carefully: a circle includes its overlap.',
 predict:{q:'The Even circle has 3 numbers on its own and 4 in the overlap. How many numbers are even?',opts:['3','7'],ans:1},
 task:'Answer all 3 questions',show:()=>demo(4),go:()=>begin(4)},
{h:'Guess my rule',p:'Someone sorted these numbers but hid the labels. A rule must fit every number in its circle.',
 task:'Find both hidden rules',show:()=>demo(5),go:()=>begin(5)},
{h:'Challenge',p:'',go:()=>{wipe();ask()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>V.test()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.34,draw:()=>draw(),onStep:Z=>{quizBox.hidden=Z.step!==6;keys.hidden=Z.step===6;refresh()},
 init:Z=>{A=Z;keys=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Sorting buttons'},c.el('div',{class:'fl-below'},A.below));quizBox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});refresh()}}).start()})})();
