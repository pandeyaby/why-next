/* Flagship – Finding every way: keep one, change the other (Learning to Learn, ages 6-8). Five scenes and a
   challenge: dress a bear in every outfit from 3 tops and 2 pairs of shorts (repeats are refused, and 'I have them
   all' is checked); put Mia's muddled outfits into a top-by-shorts grid to see her gap and her repeat; make every ice
   cream by keeping a cone or a cup until it has all three flavours; judge whether two outfits are the same or new
   (word order does not matter, one different item does); and search a shelf box by box for Teddy's key. Not
   flagsamediff (comparing two things) or a counting lab. Bears, ice creams, boxes and data: allways_art.js. */
(()=>{const K=AWKIT,{INK,PALE,OK,BAD,RULE,PICK,FONT,TOPS,SHORTS,BASES,FLAVS,MIA,PAIRS,ASKS,INTRO,ALT,DONE,name}=K;
/* the coach line for a wrong challenge answer, naming the slip */
function coach(tag){let m=K.SLIP[tag]||'Work in order: keep one thing the same and change the other through every choice.';
 if(tag==='order')m='Saying the shorts first does not change the clothes. Red top with blue shorts is the same outfit, however you say it.';
 if(tag==='add')m='Adding counts the things, not the ways. Each one goes with every choice of the other: count row by row.';
 if(tag==='stop')m='Running out of ideas does not mean you have them all. Put them in order: a gap shows what is missing.';
 return m}
VIS.reg('flagallways',c=>{c.fig.classList.add('young');
let A,ctl,quiz,qn=-1,gen=0,zones=[];const S={};
const SCENE=['dress','mia','keep','same','search','quiz'],KEY=9,ALL=TOPS.length*SHORTS.length;
const inside=(p,z)=>!!z&&p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
const dk=()=>A.col.dark,txt=()=>dk()?PALE:INK,yes=()=>dk()?'#86efac':OK,no=()=>dk()?'#fca5a5':BAD,cap=s=>s[0].toUpperCase()+s.slice(1);
/* every action: speak it, describe the canvas, redraw, then test the task */
function say(msg,bad){S.msg=msg;S.bad=!!bad;bad?A.sound.miss():A.sound.pop();c.say(msg);A.cv.setAttribute('aria-label',msg);buttons();A.redraw();S.test()}
/* ---------- scene 1: dress the bear ---------- */
function wear(t,s){if(t!=null)S.top=t;if(s!=null)S.sh=s;A.redraw();buttons()}
function save(){if(S.top==null||S.sh==null)return say('Pick a top and a pair of shorts first.',true);const o=[S.top,S.sh];
 if(S.album.some(a=>a[0]===o[0]&&a[1]===o[1]))return say(`You have that one already: ${name(o)}. Find a new one.`,true);
 S.album.push(o);say(`Outfit ${S.album.length}: ${name(o)}.`+(S.album.length===ALL?' That is every outfit!':''))}
function make(t,s){wear(t,s);save()}
function allDone(){if(S.album.length<ALL)return say(`Not yet! You have ${S.album.length}. Not thinking of any more does not mean you have them all. Try keeping one top and changing the shorts.`,true);say('Yes: all 6, each top with both pairs of shorts.')}
/* ---------- scene 2: Mia's list in order ---------- */
function cell(t,s){const n=S.cells[t][s],o=[t,s];if(n===1)return say(`Mia has ${name(o)} already. Look for an empty box, or the one she made twice.`,true);
 S.cells[t][s]=1;S.fresh[t+','+s]=1;say(n>1?`Mia made ${name(o)} twice. It is the same outfit, so keep just one.`:`Yes! ${cap(name(o))} was missing.`)}
/* ---------- scene 3: keep one, change the other ---------- */
const rowDone=b=>S.made[b].every(Boolean);
function keep(b){if(S.keep===b)return;if(S.keep!=null&&!rowDone(S.keep))return say(`Keep the ${BASES[S.keep].k} until it has every flavour: strawberry, mint and chocolate. Then change.`,true);
 S.keep=b;say(`Keeping the ${BASES[b].k}. Now give it every flavour, one at a time.`)}
function flav(f){if(S.keep==null)return say('Tap Keep on the cone or the cup first.',true);const b=S.keep,B=BASES[b].k;
 if(S.made[b][f])return say(`You made a ${B} with ${FLAVS[f].k} already. Pick a flavour it has not had.`,true);
 S.made[b][f]=true;const left=S.made[b].filter(x=>!x).length;
 say(`${cap(B)} with ${FLAVS[f].k}.`+(left?` ${left} more for the ${B}.`:S.made.every(r=>r.every(Boolean))?' That is all 6 ice creams!':` The ${B} has every flavour, so now change.`))}
/* ---------- scene 4: same or new? ---------- */
function said(P,w){const[t,s]=P[w];return P.flip&&w==='b'?`${SHORTS[s].k} shorts and ${TOPS[t].k} top`:name([t,s])}
function judge(same){const P=PAIRS[S.pi];if(!P)return;const right=P.a[0]===P.b[0]&&P.a[1]===P.b[1];
 if(same!==right){if(right)return say('Look at the clothes, not the order of the words. Both bears wear the same top and the same shorts, so it is the same outfit.',true);
  const top=P.a[0]===P.b[0];return say(`They share the ${top?TOPS[P.a[0]].k+' top':SHORTS[P.a[1]].k+' shorts'}, but the ${top?'shorts':'tops'} are different, so it is a new outfit.`,true)}
 S.pi++;say(right?'Yes! Same clothes, just said in a different order.':'Yes! One different thing makes a new outfit.')}
/* ---------- scene 5: search in order ---------- */
function look(i){if(S.found)return;if(S.open[i]){S.twice++;return say('You looked in that box already! Going along each shelf in order stops you looking twice.',true)}
 const first=[...Array(12).keys()].find(j=>!S.open[j]);S.open[i]=true;S.looks++;
 if(i===KEY){S.found=true;return say(`Found it! The key was in box ${i+1}. You looked in ${S.looks} boxes`+(S.twice?`, and ${S.twice} time${S.twice>1?'s':''} in a box you had already checked.`:' and never in the same box twice.'))}
 say(i===first?`Not in box ${i+1}. Keep going along the shelf.`:`Not in box ${i+1}. Tip: go along each shelf in order, so you always know which boxes are left.`)}
/* ---------- drawing ---------- */
function text(t,x,y,px,col,al,wt){const g=A.ctx;g.font=`${wt||800} ${px}${FONT}`;g.fillStyle=col||txt();g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function card(z,mood){const g=A.ctx,D=dk();g.fillStyle=mood==='ok'?(D?'#14532d':'#dcfce7'):mood==='no'?(D?'#450a0a':'#fee2e2'):mood==='on'?(D?'#172554':'#dbeafe'):(D?'#1e293b':'#fff');
 K.path(g,z.x,z.y,z.w,z.h,12);g.fill();g.lineWidth=mood?3:1.5;g.strokeStyle=mood==='ok'?OK:mood==='no'?BAD:mood==='on'?PICK:RULE;g.stroke()}
function head(t,won){const g=A.ctx,D=dk(),px=A.narrow?16:18,f=`800 ${px}${FONT}`,rows=K.wrap(g,t,A.W-40,f),h=rows.length*px*1.3+16;
 g.fillStyle=won?(D?'#14532d':'#dcfce7'):(D?'#1e293b':'#fff');K.path(g,10,8,A.W-20,h,12);g.fill();g.strokeStyle=won?OK:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=txt();g.textAlign='left';g.textBaseline='top';rows.forEach((s,i)=>g.fillText(s,20,16+i*px*1.3));let y=h+12;
 if(S.msg&&!won){const nf=`700 ${px-1}${FONT}`,lines=K.wrap(g,S.msg,A.W-32,nf).slice(0,4);g.font=nf;g.fillStyle=S.bad?no():yes();lines.forEach((s,i)=>g.fillText(s,16,y+i*(px+3)));y+=lines.length*(px+3)+6}
 return y}
/* a row of small bears (an album or a list), returns the y below it */
function album(list,y,lab){const g=A.ctx,n=Math.max(6,list.length),cw=(A.W-20)/n,s=Math.min(cw*.95,64);if(lab)text(lab,14,y+8,A.narrow?14:16,txt(),'left',700);const y0=y+(lab?20:0);
 list.forEach((o,i)=>K.bear(g,10+cw*i+cw/2,y0+s,s,TOPS[o[0]].c,SHORTS[o[1]].c,dk()));return y0+s+8}
const DRAW={
 dress(y){const g=A.ctx;y=album(S.album,y,`Saved: ${S.album.length}`);const ch=Math.min(62,(A.H-y)*.15),r2=A.H-ch-8,r1=r2-ch-8,bw=(A.W-40)/3;
  const s=Math.min(A.W*.42,r1-y-14);K.bear(g,A.W/2,r1-8,s,S.top!=null?TOPS[S.top].c:null,S.sh!=null?SHORTS[S.sh].c:null,dk());
  TOPS.forEach((T,i)=>{const z={x:10+i*(bw+10),y:r1,w:bw,h:ch};card(z,S.top===i?'on':'');g.fillStyle=T.c;K.path(g,z.x+8,z.y+ch*.25,ch*.5,ch*.5,6);g.fill();text(`${T.k} top`,z.x+ch*.5+14,z.y+ch/2,A.narrow?14:17,txt(),'left');zones.push({...z,top:i})});
  SHORTS.forEach((T,i)=>{const z={x:10+i*(bw+10),y:r2,w:bw,h:ch};card(z,S.sh===i?'on':'');g.fillStyle=T.c;K.path(g,z.x+8,z.y+ch*.25,ch*.5,ch*.5,6);g.fill();text(`${T.k}`,z.x+ch*.5+14,z.y+ch/2,A.narrow?14:17,txt(),'left');zones.push({...z,sh:i})});
  const z={x:10+2*(bw+10),y:r2,w:bw,h:ch};card(z,'ok');text('Save',z.x+bw/2,z.y+ch/2,A.narrow?18:21,txt());zones.push({...z,save:1})},
 mia(y){const g=A.ctx;y=album(MIA,y,'Mia\u2019s list');const hw=A.narrow?62:90,cw=(A.W-30-hw)/2,rh=Math.min((A.H-y-34)/3,cw*.8),s=Math.min(rh*.86,cw*.6);
  SHORTS.forEach((T,j)=>text(`${T.k} shorts`,20+hw+cw*j+cw/2,y+12,A.narrow?14:16));
  TOPS.forEach((T,i)=>{const ry=y+26+i*rh;text(`${T.k} top`,14,ry+rh/2,A.narrow?14:16,txt(),'left');
   SHORTS.forEach((_,j)=>{const z={x:20+hw+cw*j+4,y:ry+3,w:cw-8,h:rh-6},n=S.cells[i][j];
    if(!n){g.save();g.setLineDash([6,5]);g.strokeStyle=RULE;g.lineWidth=2;K.path(g,z.x,z.y,z.w,z.h,10);g.stroke();g.restore();text('?',z.x+z.w/2,z.y+z.h/2,A.narrow?26:32,dk()?'#94a3b8':'#475569')}
    else{card(z,n>1?'no':S.fresh[i+','+j]?'ok':'');K.bear(g,z.x+z.w/2,z.y+z.h-4,s,T.c,SHORTS[j].c,dk());if(n>1)text('\u00d72',z.x+z.w-22,z.y+18,A.narrow?18:20,no())}
    zones.push({...z,cell:[i,j]})})})},
 keep(y){const g=A.ctx,ch=Math.min(64,(A.H-y)*.16),fy=A.H-ch-8,fw=(A.W-40)/3,lw=A.narrow?84:120,rh=Math.min((fy-y-16)/2,140),s=Math.min(rh*.9,(A.W-lw-30)/3*.8);
  BASES.forEach((B,b)=>{const ry=y+b*rh,z={x:10,y:ry+4,w:lw,h:rh-8};card(z,S.keep===b?'on':'');K.ice(g,z.x+lw/2,z.y+z.h-30,Math.min(lw*.75,z.h-40),B.k,null);text(S.keep===b?'Kept':'Keep',z.x+lw/2,z.y+z.h-14,A.narrow?14:16,txt());zones.push({...z,base:b});
   FLAVS.forEach((F,f)=>{const cx=lw+20+(A.W-lw-30)/3*(f+.5);if(S.made[b][f])K.ice(g,cx,ry+rh-8,s,B.k,F.c);else{g.save();g.setLineDash([5,5]);g.strokeStyle=RULE;g.lineWidth=2;g.beginPath();g.arc(cx,ry+rh/2,Math.min(s*.3,30),0,7);g.stroke();g.restore()}})});
  FLAVS.forEach((F,f)=>{const z={x:10+f*(fw+10),y:fy,w:fw,h:ch};card(z,'');K.oval(g,z.x+fw/2,z.y+ch*.34,ch*.2,ch*.18,F.c);text(F.k,z.x+fw/2,z.y+ch*.76,A.narrow?14:17,txt());zones.push({...z,flav:f})})},
 same(y){const g=A.ctx,P=PAIRS[S.pi],ch=Math.min(70,(A.H-y)*.17),by=A.H-ch-8;
  if(!P){text('Same clothes = same outfit.',A.W/2,y+30,A.narrow?18:22,yes());text('One thing different = a new outfit.',A.W/2,y+62,A.narrow?18:22,yes());return}
  const s=Math.min(A.W*.36,by-y-80);['a','b'].forEach((w,k)=>{const cx=A.W*(k?.75:.25),[t,sh]=P[w];K.bear(g,cx,y+s+6,s,TOPS[t].c,SHORTS[sh].c,dk());
   K.wrap(g,said(P,w),A.W*.46,`700 ${A.narrow?14:17}${FONT}`).forEach((r,i)=>text(r,cx,y+s+26+i*20,A.narrow?14:17,txt(),'center',700))});
  [['Same outfit',true],['A new outfit',false]].forEach(([t,v],i)=>{const z={x:10+i*((A.W-30)/2+10),y:by,w:(A.W-30)/2,h:ch};card(z,'');text(t,z.x+z.w/2,z.y+ch/2,A.narrow?18:22);zones.push({...z,same:v})})},
 search(y){const g=A.ctx,cols=4,bw=(A.W-50)/cols,bh=Math.min(bw*.8,(A.H-y-20)/3-18);
  for(let i=0;i<12;i++){const r=Math.floor(i/cols),x=15+(i%cols)*(bw+6),yy=y+r*(bh+18);if(i%cols===0){g.fillStyle=dk()?'#a16207':'#78350f';g.fillRect(10,yy+bh+2,A.W-20,6)}
   K.box(g,x,yy,bw,bh,!!S.open[i],S.found&&i===KEY,dk());text(String(i+1),x+14,yy+14,A.narrow?13:15,S.open[i]?txt():'#fff','center',800);zones.push({x,y:yy,w:bw,h:bh,box:i})}}};
const OVER={dress:()=>S.album.length>=ALL,mia:()=>S.cells.every(r=>r.every(n=>n===1)),keep:()=>S.made.every(r=>r.every(Boolean)),same:()=>S.pi>=PAIRS.length,search:()=>!!S.found};
function ask(k){if(k==='dress')return'Find every outfit. How many can you make?';if(k==='mia')return'Fill Mia\u2019s gaps and fix her repeat.';if(k==='keep')return S.keep==null?'Tap Keep on the cone or the cup.':`Give the ${BASES[S.keep].k} every flavour.`;
 if(k==='same')return'Same outfit, or a new one?';return'Find Teddy\u2019s key. Look in each box just once.'}
function draw(){const g=A.ctx,k=SCENE[A.step];zones=[];g.fillStyle=dk()?'#0f172a':'#fafaf9';g.fillRect(0,0,A.W,A.H);
 if(k==='quiz'){const y=head('Challenge: finding every way',1),s=Math.min(A.W*.28,(A.H-y)*.6);[[0,0],[0,1],[1,0]].forEach((o,i)=>K.bear(g,A.W*(.2+i*.3),y+s+10,s,TOPS[o[0]].c,SHORTS[o[1]].c,dk()));return}
 const won=OVER[k]();DRAW[k](head(won?DONE[A.step]:ask(k),won));A.fx.draw(g)}
/* ---------- pointer: everything is a tap ---------- */
function down(p){const z=[...zones].reverse().find(r=>inside(p,r));if(!z)return false;
 if(z.top!=null)wear(z.top,null);else if(z.sh!=null)wear(null,z.sh);else if(z.save)save();else if(z.cell)cell(...z.cell);else if(z.base!=null)keep(z.base);else if(z.flav!=null)flav(z.flav);else if(z.same!=null)judge(z.same);else if(z.box!=null)look(z.box);return false}
/* ---------- buttons that do everything the canvas does ---------- */
function buttons(){if(!ctl)return;ctl.innerHTML='';const k=SCENE[A.step],b=(t,f,on)=>{const e=c.el('button',{type:'button',class:'lbtn','aria-pressed':on==null?null:String(!!on)},ctl,t);e.onclick=f};
 if(k==='dress'){TOPS.forEach((T,i)=>b(`${cap(T.k)} top`,()=>wear(i,null),S.top===i));SHORTS.forEach((T,i)=>b(`${cap(T.k)} shorts`,()=>wear(null,i),S.sh===i));b('Save outfit',save);b('I have them all',allDone)}
 if(k==='mia')TOPS.forEach((T,i)=>SHORTS.forEach((H,j)=>b(`${cap(T.k)} top, ${H.k} shorts`,()=>cell(i,j))));
 if(k==='keep'){BASES.forEach((B,i)=>b(`Keep the ${B.k}`,()=>keep(i),S.keep===i));FLAVS.forEach((F,f)=>b(cap(F.k),()=>flav(f)))}
 if(k==='same'&&PAIRS[S.pi]){b('Same outfit',()=>judge(true));b('A new outfit',()=>judge(false))}
 if(k==='search'&&!S.found)for(let i=0;i<12;i++)b(`Box ${i+1}`,()=>look(i))}
/* ---------- challenge ---------- */
function next(){qn++;const Q=ASKS[qn%ASKS.length],all=[[Q.a,'ok'],...Q.o],r=(qn+1)%3,opts=all.slice(r).concat(all.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 opts.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>mark(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function mark(t,a){quiz.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=quiz.querySelector('.fl-fb'),good=t==='ok';good?A.win():A.sound.miss();
 const msg=good?`Yes: ${a}.`:coach(t);fb.innerHTML=(good?'\u2713 ':'\u2717 ')+msg+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=next;c.say(msg)}
/* ---------- steps ---------- */
function clear(){gen++;for(const k in S)delete S[k];const counts=TOPS.map((_,i)=>SHORTS.map((_,j)=>MIA.filter(o=>o[0]===i&&o[1]===j).length));
 Object.assign(S,{top:null,sh:null,album:[],cells:counts,fresh:{},keep:null,made:BASES.map(()=>FLAVS.map(()=>false)),pi:0,open:{},looks:0,twice:0,found:false,msg:null,bad:false,test:()=>{}})}
function open(i){clear();c.say(ALT[i]);A.cv.setAttribute('aria-label',ALT[i]);const k=SCENE[i];
 S.test=()=>{if(A.step===i&&!A.isDone&&OVER[k]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};buttons();A.redraw()}
function demo(i,acts,ms){STEPS[i].go();const e=gen;acts.forEach((f,n)=>setTimeout(()=>{if(e===gen)f()},(n+1)*ms))}
const STEPS=[
{h:'Dress the bear',p:INTRO[0],predict:{q:'3 tops and 2 pairs of shorts. How many different outfits?',opts:['5: 3 tops and 2 more','6'],ans:1},task:'Find every outfit',
 show:()=>demo(0,[[0,0],[1,1],[0,0],[0,1],[2,0],[1,0],[2,1]].map(o=>()=>make(...o)),560),go:()=>open(0)},
{h:'Mia\u2019s muddle',p:INTRO[1],predict:{q:'Mia made five outfits and can\u2019t think of any more. Has she found them all?',opts:['Yes: she can\u2019t think of any more','Maybe not: put them in order and check'],ans:1},task:'Fill the gaps and fix the repeat',
 show:()=>demo(1,[()=>cell(1,1),()=>cell(0,1),()=>cell(0,0),()=>cell(2,1)],750),go:()=>open(1)},
{h:'Keep one, change the other',p:INTRO[2],task:'Make all 6 ice creams in order',
 show:()=>demo(2,[()=>keep(0),()=>flav(0),()=>keep(1),()=>flav(1),()=>flav(2),()=>keep(1),()=>flav(0),()=>flav(1),()=>flav(2)],440),go:()=>open(2)},
{h:'Same or new?',p:INTRO[3],task:'Judge all four pairs',show:()=>demo(3,[()=>judge(false),()=>judge(true),()=>judge(false),()=>judge(true),()=>judge(false)],700),go:()=>open(3)},
{h:'Search in order',p:INTRO[4],predict:{q:'Which way finds the key without looking in a box twice?',opts:['Tap boxes here and there','Go along each shelf, box by box'],ans:1},task:'Find Teddy\u2019s key',
 show:()=>demo(4,[0,1,1,2,3,4,5,6,7,8,9].map(i=>()=>look(i)),320),go:()=>open(4)},
{h:'Challenge',p:'',go:()=>{clear();next()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.test()});
FK.shell(c,{steps:STEPS,ratio:.7,tall:1.3,draw:()=>draw(),onStep:X=>{quiz.hidden=X.step!==5;ctl.hidden=X.step===5;buttons()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);ctl=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Finding every way lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);clear();
  A.gest({down});buttons()}}).start()})})();
