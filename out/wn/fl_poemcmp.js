/* Flagship – Comparing two poems: same theme, different views (English, Reading Comprehension, ages 14-16).
   Tennyson's 'The Charge of the Light Brigade' (1854) beside Owen's 'Dulce et Decorum Est' (1917-18). Five scenes: sort
   statements into a Tennyson / Both / Owen Venn diagram to split shared theme from attitude; match quotations to the
   method each uses; drop similarly or whereas into comparison sentences; build an integrated paragraph strip by strip;
   and pick the context that explains a choice in the poem. Every drag has a tap and a button twin, and every result
   is spoken. Poems, quotations and sources: poemcmp_art.js. */
(()=>{const P=PCKIT,{HUE,FONT}=P;
VIS.reg('flagpoemcmp',c=>{
let A,row,quiz,qi=-1,gen=0,carry=null,hits=[];const st={};
const KIND=['venn','match','link','order','ctx'],DECK={venn:P.VENN,match:P.QUOTES,link:P.LINKS},KEY={venn:1,match:2,link:1};
const ink=k=>HUE[k][A.col.dark?1:0],g=()=>A.ctx,within=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h,kind=()=>KIND[A.step];
const SIDE={ten:'Tennyson',both:'Both',owe:'Owen'},MNAME=Object.fromEntries(P.METHODS);
/* speak a result everywhere it is needed, then re-test the task */
function speak(t,wrong){st.note=t;st.wrong=!!wrong;(wrong?A.sound.miss:A.sound.pop)();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();st.test()}
/* the slip behind a wrong drop, named for this scene */
function why(k,it,key){let m='Read the words again and think about which poem, method or link they show.';
 if(k==='venn'&&key==='both')m=`Only one poet does this, so it cannot go in the middle. ${it[2]}`;
 else if(k==='venn'&&it[1]==='both')m=`Both poems do this. Shared ideas go where the circles overlap. ${it[2]}`;
 else if(k==='venn')m=`Wrong poet. Tennyson praises the charge; Owen attacks the idea that war is glorious. ${it[2]}`;
 if(k==='match'){const clue={rep:'the same word comes back again',sim:'"like" makes a comparison',imp:'it tells someone what to do',addr:'it speaks to "you" and names the listener',ing:'three verbs end in -ing'};m=`Not ${MNAME[key].toLowerCase()}. Clue: ${clue[it[2]]}.`}
 if(k==='link'&&key==='sim')m='These two ideas are different, so "similarly" does not fit. A difference needs whereas or in contrast.';
 if(k==='link'&&key==='dif')m='These two ideas match, so "whereas" does not fit. A likeness needs similarly.';
 return m}
function drop(key){const k=kind(),L=DECK[k];if(!L||st.top>=L.length)return;const it=L[st.top];
 if(it[KEY[k]]!==key)return speak(why(k,it,key),true);
 st.done.push([st.top,key]);st.top++;const t=k==='link'?`✓ ${it[0].replace('___',P.LINKW[key])} ${it[2]}`:`✓ ${k==='venn'?SIDE[key]:MNAME[key]}. ${k==='match'?it[3]:it[2]}`;speak(`${t} ${st.top} of ${L.length}.`)}
/* paragraph scene: strip i is chosen next */
function add(i){if(st.picks.includes(i))return;const want=st.picks.length;
 if(i===want){st.picks.push(i);return speak(`✓ ${P.PARA[i][0]}: "${P.PARA[i][1]}" ${st.picks.length} of 5 in place.`)}
 let m='Not yet. The order is point, Tennyson, Owen, context, then judgement.';
 if(want===0)m='Open with a point about both poems. Starting with one poem on its own leads to a bolted-on comparison.';
 else if(i===3)m='Context too early. Analyse both poems first; then context explains the difference instead of replacing the analysis.';
 else if(i===4)m='The judgement sums up the comparison, so it comes last.';
 else if(i===2&&want===1)m='"In contrast" needs something to contrast with. Give the Tennyson evidence first.';
 speak(m,true)}
function judge(i){const it=P.CTX[i];st.seen[i]=1;if(it[1]){st.found[i]=1;const n=Object.keys(st.found).length;return speak(`✓ Helpful context. ${it[2]} ${n} of 2 found.`)}speak(`Not helpful here. ${it[2]} Context earns marks only when it explains a choice in the poem.`,true)}
const FIN={venn:()=>st.top>=P.VENN.length,match:()=>st.top>=P.QUOTES.length,link:()=>st.top>=P.LINKS.length,order:()=>st.picks.length===5,ctx:()=>P.CTX.every((x,i)=>!x[1]||st.found[i])};
/* ---------- drawing ---------- */
function rect(r,fill,line,lw,rad){A.paint.rrect(r.x,r.y,r.w,r.h,rad==null?10:rad);g().fillStyle=fill;g().fill();if(line){g().strokeStyle=line;g().lineWidth=lw||1.5;g().stroke()}}
function write(t,x,y,px,col,al,wt){const k=g();k.font=`${wt||700} ${px}${FONT}`;k.fillStyle=col||ink('ink');k.textAlign=al||'left';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px,wt){const k=g(),out=[];k.font=`${wt||700} ${px}${FONT}`;for(const word of t.split(' ')){const last=out.length-1;if(last>=0&&k.measureText(out[last]+' '+word).width<=w)out[last]+=' '+word;else out.push(word)}return out}
function block(t,x,y,w,px,col,wt,max){const rs=lines(t,w,px,wt).slice(0,max||9);rs.forEach((r,i)=>write(r,x,y+px/2+i*(px+4),px,col,'left',wt));return rs.length*(px+4)}
function top(){const px=A.narrow?15:17,k=kind(),won=k&&FIN[k](),t=!k?'Challenge: same theme, different views. Compare methods, link with the right word, use context that explains.':won?P.WON[A.step]:P.HEAD[A.step];
 const rs=lines(t,A.W-36,px,800),h=rs.length*(px+6)+12;rect({x:8,y:6,w:A.W-16,h},won?ink('okbg'):ink('card'),won?ink('ok'):ink('edge'),won?3:1.5);
 rs.forEach((r,i)=>write(r,18,12+i*(px+6)+px/2,px,null,'left',800));let y=h+10;
 if(st.note&&!won&&k){y+=block(st.note,12,y,A.W-24,px-2,st.wrong?ink('bad'):ink('ok'),700,4)+6}return y}
/* the card being sorted: home position, or under the finger while dragged */
function card(y,maxH,txt,sub){const w=Math.min(A.W-28,460),px=A.narrow?15:16,rs=lines(txt,w-24,px,800),h=Math.min(maxH,rs.length*(px+5)+(sub?40:24)),home={x:(A.W-w)/2,y,w,h};
 const r=carry&&carry.x!=null?{x:carry.x-w/2,y:carry.y-h/2,w,h}:home;rect(r,ink('card'),carry?ink('hot'):ink('edge'),carry?3:2,12);
 rs.forEach((t,i)=>write(t,r.x+12,r.y+14+px/2+i*(px+5),px,ink('ink'),'left',800));if(sub)write(sub,r.x+r.w-10,r.y+r.h-12,12,ink('dim'),'right',700);hits.push({...home,card:1});return y+h}
function venn(y){const L=P.VENN,done=st.top>=L.length,y2=done?y:card(y,120,L[st.top][0],`card ${st.top+1} of ${L.length}`)+10,room=A.H-y2-10;
 const r=Math.min(A.W*.31,room*.32),cy=y2+r+6,c1=A.W/2-r*.58,c2=A.W/2+r*.58,k=g(),lit=carry&&carry.zone;
 const disc=cx=>{k.beginPath();k.arc(cx,cy,r,0,7)};disc(c1);k.fillStyle=ink('tenbg');k.fill();disc(c2);k.fillStyle=ink('owebg');k.fill();
 k.save();disc(c1);k.clip();disc(c2);k.fillStyle=ink('bothbg');k.fill();k.restore();
 [[c1,'ten'],[c2,'owe']].forEach(([cx,key])=>{disc(cx);k.strokeStyle=lit===key?ink('hot'):ink(key);k.lineWidth=lit===key?4:2.5;k.stroke()});
 const px=A.narrow?14:16,count=key=>st.done.filter(d=>d[1]===key).length;
 [['ten',c1-r*.52],['both',A.W/2],['owe',c2+r*.52]].forEach(([key,x])=>{write(SIDE[key],x,cy-10,px,ink(key),'center',800);write(`${count(key)} ✓`,x,cy+12,13,ink(key),'center',800)});
 if(lit==='both'){k.strokeStyle=ink('hot');k.lineWidth=3;k.setLineDash([5,4]);k.beginPath();k.arc(A.W/2,cy,r*.38,0,7);k.stroke();k.setLineDash([])}
 let ly=cy+r+16;st.done.forEach(([i,key])=>{if(ly>A.H-10)return;lines(`✓ ${SIDE[key]}: ${L[i][0]}`,A.W-28,13,700).forEach(t=>{if(ly<A.H-8)write(t,14,ly,13,ink(key),'left',700);ly+=17});ly+=3});
 st.geo={c1,c2,cy,r};hits.push({x:c1-r,y:cy-r,w:c2-c1+2*r,h:2*r,venn:1})}
function zoneAt(p){const G=st.geo;if(!G)return null;const a=Math.hypot(p.x-G.c1,p.y-G.cy)<=G.r,b=Math.hypot(p.x-G.c2,p.y-G.cy)<=G.r;return a&&b?'both':a?'ten':b?'owe':null}
function chips(y,list,cols,label){const gap=8,w=(A.W-28-gap*(cols-1))/cols,h=A.narrow?52:48;list.forEach(([key,name],i)=>{const r={x:14+(i%cols)*(w+gap),y:y+Math.floor(i/cols)*(h+gap),w,h},lit=carry&&carry.zone===key;
  rect(r,ink('card'),lit?ink('hot'):ink('both'),lit?4:2,10);write(name,r.x+w/2,r.y+h/2-(label?7:0),A.narrow?14:16,ink('both'),'center',800);
  if(label){const n=label(key);if(n)write(n,r.x+w/2,r.y+h-11,12,ink('ok'),'center',700)}hits.push({...r,chip:key})})}
function match(y){const L=P.QUOTES,done=st.top>=L.length,y2=done?y:card(y,130,L[st.top][0],`${L[st.top][1]} · ${st.top+1} of ${L.length}`)+12;
 chips(y2,P.METHODS,A.narrow?2:3,key=>{const d=st.done.find(x=>x[1]===key);return d?`✓ ${L[d[0]][1]}`:''})}
function link(y){const L=P.LINKS,done=st.top>=L.length,y2=done?y:card(y,150,L[st.top][0],`${st.top+1} of ${L.length}`)+12;
 chips(y2,[['sim','similarly'],['dif','whereas']],2,key=>{const n=st.done.filter(x=>x[1]===key).length;return n?`${n} used ✓`:''})}
function order(y){const px=A.narrow?13:14,w=A.W-28,para={x:10,y,w:A.W-20,h:0};let yy=y+24;
 const ph=st.picks.reduce((s,i)=>s+lines(P.PARA[i][1],w-12,px-1).length*(px+3)+22,0);para.h=Math.max(46,ph+30);
 rect(para,ink('okbg'),carry&&carry.zone==='para'?ink('hot'):ink('ok'),carry&&carry.zone==='para'?4:1.5,12);write('Your paragraph',para.x+10,y+12,12,ink('ok'),'left',800);hits.push({...para,para:1});
 st.picks.forEach(i=>{write(P.PARA[i][0],18,yy+6,12,ink('both'),'left',800);yy+=16;yy+=block(P.PARA[i][1],18,yy,w-12,px-1,ink('ink'),600)+6});
 yy=para.y+para.h+10;P.SHUF.filter(i=>!st.picks.includes(i)).forEach(i=>{const rs=lines(P.PARA[i][1],w-20,px,700),h=rs.length*(px+4)+14,home={x:14,y:yy,w,h},dr=carry&&carry.strip===i&&carry.x!=null;
  const r=dr?{...home,x:carry.x-w/2,y:carry.y-h/2}:home;rect(r,ink('card'),dr?ink('hot'):ink('edge'),dr?3:1.5,10);rs.forEach((t,j)=>write(t,r.x+10,r.y+7+px/2+j*(px+4),px,ink('ink'),'left',700));hits.push({...home,strip:i});yy+=h+8})}
function ctx(y){const px=A.narrow?14:15;let yy=y;P.CTX.forEach((it,i)=>{const rs=lines(it[0],A.W-48,px,700),h=rs.length*(px+4)+(st.seen[i]?30:16),r={x:14,y:yy,w:A.W-28,h},f=st.found[i],s=st.seen[i];
  rect(r,f?ink('okbg'):ink('card'),f?ink('ok'):s?ink('bad'):ink('edge'),f||s?2.5:1.5,10);rs.forEach((t,j)=>write(t,r.x+10,r.y+8+px/2+j*(px+4),px,ink('ink'),'left',700));
  if(s)write(f?'✓ helps the comparison':'✗ explains nothing in the poem',r.x+r.w-10,r.y+h-11,12,f?ink('ok'):ink('bad'),'right',800);hits.push({...r,fact:i});yy+=h+8})}
const DRAW={venn,match,link,order,ctx};
function draw(){hits=[];st.geo=null;g().fillStyle=ink('back');g().fillRect(0,0,A.W,A.H);const y=top(),k=kind();
 if(!k){const px=A.narrow?14:16;let yy=y+10;[['ten','Tennyson, 1854: "Honour the charge they made!"'],['owe','Owen, 1917-18: "The old Lie"'],['both','Compare: theme, attitude, methods, context']].forEach(([key,t])=>{const rs=lines(t,A.W-48,px,800),h=rs.length*(px+5)+16;rect({x:14,y:yy,w:A.W-28,h},ink(key==='both'?'bothbg':key+'bg'),ink(key),2,10);rs.forEach((r,j)=>write(r,24,yy+8+px/2+j*(px+5),px,ink(key),'left',800));yy+=h+10});return}
 DRAW[k](y);A.fx.draw(g())}
/* ---------- pointer: drag a card onto a target, or tap a target, strip or fact ---------- */
function down(p){const z=[...hits].reverse().find(h=>within(p,h));if(!z)return false;const k=kind();
 if(z.card||z.strip!=null){carry={strip:z.strip,x:null,y:null,zone:null};return true}
 if(z.venn){const zn=zoneAt(p);if(zn)drop(zn);return false}
 if(z.chip){drop(z.chip);return false}
 if(z.fact!=null&&k==='ctx'){judge(z.fact);return false}return false}
function move(p){if(!carry)return;carry.x=p.x;carry.y=p.y;const k=kind();
 carry.zone=k==='venn'?zoneAt(p):k==='order'?(hits.find(h=>h.para&&within(p,h))?'para':null):((hits.find(h=>h.chip&&within(p,h))||{}).chip||null);A.redraw()}
function up(){const cr=carry;carry=null;if(!cr)return;const k=kind();
 if(k==='order'){if(cr.x==null||cr.zone==='para')return add(cr.strip);return speak('Drop the sentence in your paragraph, or just tap it.')}
 if(cr.zone)return drop(cr.zone);speak(cr.x==null?'Drag the card onto a target, or tap a target.':'Drop the card right on a target.')}
/* ---------- buttons for everything the canvas does ---------- */
function controls(){if(!row)return;row.innerHTML='';const k=kind();if(!k)return;const b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},row,t).onclick=f};
 if(k==='venn'&&!FIN.venn())Object.entries(SIDE).forEach(([key,n])=>b(n,()=>drop(key)));
 if(k==='match'&&!FIN.match())P.METHODS.forEach(([key,n])=>b(n,()=>drop(key)));
 if(k==='link'&&!FIN.link())[['sim','similarly'],['dif','whereas']].forEach(([key,n])=>b(n,()=>drop(key)));
 if(k==='order')P.SHUF.filter(i=>!st.picks.includes(i)).forEach(i=>b(`Add: ${P.PARA[i][1].split(' ').slice(0,5).join(' ')}…`,()=>add(i)));
 if(k==='ctx')P.CTX.forEach((it,i)=>{if(!st.found[i])b(`Check: ${it[0].split(' ').slice(0,6).join(' ')}…`,()=>judge(i))});
 b('Start again',()=>STEPS[A.step].go(A))}
/* ---------- challenge ---------- */
function fix(tag){let m='Compare how both poems are written, link them with the right word, and use context that explains.';
 if(tag==='content')m='That retells what happens in each poem. Compare the methods: how each poet makes us see the soldiers.';
 if(tag==='vague')m='Too general. Name a method and a quotation from each poem, and say how they differ.';
 if(tag==='bolt')m='All of one poem then all of the other is a bolted-on comparison. Weave both poems into every paragraph.';
 if(tag==='onesided')m='A comparison needs both poems in balance, not mostly one.';
 if(tag==='similar')m='"Similarly" signals a likeness, but noble and a lie are opposite views. Use whereas or in contrast.';
 if(tag==='also')m='"Also" adds a likeness too. These views are opposites, so use whereas or in contrast.';
 if(tag==='bio')m='A birthplace and date explain nothing about the poem. Use context that explains a choice the poet made.';
 if(tag==='fact')m='True, but a bare date says nothing about either poem. Link context to a method or attitude.';
 if(tag==='long')m='A long quotation hides what you are analysing. Embed a short phrase and zoom in on its words.';
 if(tag==='none')m='Without a quotation there is no evidence. Embed a short phrase from the poem.';
 if(tag==='line')m='A line number is not analysis. Say what the repetition makes the reader think or feel.';
 if(tag==='spot')m='Naming more techniques is feature-spotting. Explain the effect of the one you have found.';
 if(tag==='length')m='Length tells you little. Start with how the two attitudes to the theme agree or differ.';
 if(tag==='surface')m='Rhyme is a detail. Start with the attitudes to the shared theme, then compare methods.';
 return m}
function pose(){qi++;const Q=P.QS[qi%P.QS.length],r=qi%3,all=[[Q.a,'ok'],...Q.o],opts=[...all.slice(r),...all.slice(0,r)];
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 const box=quiz.querySelector('.fl-pick');opts.forEach(([t,tag])=>{c.el('button',{type:'button',class:'lbtn'},box,t).onclick=()=>score(tag,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function score(tag,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=tag==='ok',t=ok?`Yes: ${a}.`:fix(tag);ok?A.win():A.sound.miss();
 fb.innerHTML=(ok?'✓ ':'✗ ')+t+' <button type="button" class="linkish">Next question →</button>';fb.querySelector('button').onclick=pose;c.say(t)}
/* ---------- steps ---------- */
function wipe(){gen++;carry=null;for(const k in st)delete st[k];Object.assign(st,{top:0,done:[],picks:[],seen:{},found:{},note:null,wrong:false,test:()=>{}})}
function open(i){wipe();c.say(P.TELL[i]);A.cv.setAttribute('aria-label',P.TELL[i]);
 st.test=()=>{if(A.step===i&&!A.isDone&&FIN[KIND[i]]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(P.WON[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts){STEPS[i].go();const n=gen;acts.forEach((f,j)=>setTimeout(()=>{if(n===gen)f()},(j+1)*520))}
const deckActs=k=>DECK[k].map(it=>()=>drop(it[KEY[k]]));
const STEPS=[
{h:'Same theme, different views',p:'Both poems are about soldiers in battle. Tennyson wrote his in 1854, Owen his in 1917 and 1918.',
 predict:{q:'Both poems are about soldiers dying in war. Do the poets feel the same about it?',opts:['Yes: the same theme means the same attitude','No: Tennyson honours the charge, Owen calls the glory a lie'],ans:1},
 task:'Sort all six cards',show:()=>play(0,deckActs('venn')),go:()=>open(0)},
{h:'Compare methods, not just content',p:'Examiners reward how a poem is written, not a retelling of what happens.',
 predict:{q:'Which comment shows more skill?',opts:['"Tennyson\'s soldiers ride into a valley."','"Tennyson\'s repeated \'Cannon\' surrounds the soldiers."'],ans:1},
 task:'Match all five quotations',show:()=>play(1,deckActs('match')),go:()=>open(1)},
{h:'Words that compare',p:'A connective tells the reader whether the next idea is a likeness or a difference.',
 predict:{q:'"Tennyson praises the soldiers. Similarly, Owen calls their deaths a lie." Is "Similarly" right?',opts:['Yes, it links the two poems','No: these are opposite views, so use whereas or in contrast'],ans:1},
 task:'Fill all four gaps',show:()=>play(2,deckActs('link')),go:()=>open(2)},
{h:'Build a comparison paragraph',p:'These five sentences make one strong paragraph, but they are muddled.',
 predict:{q:'Which plan compares better?',opts:['Everything about Tennyson, then everything about Owen','Both poems in every paragraph, point by point'],ans:1},
 task:'Put all five sentences in order',show:()=>play(3,[0,1,2,3,4].map(i=>()=>add(i))),go:()=>open(3)},
{h:'Context that explains',p:'Context means the history around a poem. It only helps when it explains something the poet chose.',
 predict:{q:'Which use of context earns marks?',opts:['A list of facts about the poet\'s life','A fact that explains a choice in the poem'],ans:1},
 task:'Find both helpful pieces of context',show:()=>play(4,P.CTX.map((it,i)=>it[1]?()=>judge(i):null).filter(Boolean)),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{wipe();pose()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>st.test()});
FK.shell(c,{steps:STEPS,ratio:.82,tall:1.75,draw:()=>draw(),onStep:Z=>{quiz.hidden=Z.step!==5;row.hidden=Z.step===5;controls()},
 init:Z=>{A=Z;const w=c.el('div',{class:'fl-below'},A.below);row=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Poem comparison buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});controls()}}).start()})})();
