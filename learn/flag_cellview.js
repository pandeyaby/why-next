/* Flagship – Cells Under the Microscope (Science, Organisms & Life Processes, ages 11-12). Scenes: nosepiece and
   field of view; focus at x4 then fine-only at x40; slide moves, image moves the other way; make an onion slide;
   onion, cheek or neither. Data and sources: cellview_art.js. */
(()=>{const {PAL,FACE,EYE,OBJ,fov,CELL,FOCUS,PREP,CARDS,BINS,HEAD,TELL,WON,QS,SAY,slipFor,onion,cheek}=CVKIT;
VIS.reg('flagcellview',c=>{
let A,pad,quiz,qn=-1,run=0,grab=null,hits=[];const S={};
const SCN=['zoom','focus','move','prep','parts','quiz'];
const T={x:.45,y:-.3},STEP=.15;
const hue=k=>PAL[k][A.col.dark?1:0],within=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const K=()=>A.ctx,total=()=>EYE*S.obj;
function tell(t,slip){S.note=t;S.bad=!!slip;slip?A.sound.miss():A.sound.pop();c.say(t);A.cv.setAttribute('aria-label',t);controls();A.redraw();S.check()}
/* scene 1: the nosepiece */
function turnTo(o){S.obj=o;S.tried[o]=1;const f=fov(total()),n=f/CELL.len;
 tell(`\u00d7${EYE} \u00d7 \u00d7${o} = \u00d7${total()}. The view is about ${f<1?f.toFixed(2):f.toFixed(1)} mm across, so about ${n<3?n.toFixed(1):Math.round(n)} onion cells fit end to end.`)}
/* scene 2: focusing */
function crashed(){return S.z>=FOCUS.touch[S.obj]}
function knob(step,coarse){let m;
 if(coarse&&S.obj===40){m='At \u00d740 the lens is only a hair above the slide. The coarse knob could crash it into the slide, so use the fine knob only.';return tell(m,true)}
 S.z=Math.max(0,Math.min(40,S.z+step));
 if(crashed()){m=SAY.crack;S.z=FOCUS.start;S.cracks++;return tell(m,true)}
 tell(focusWords())}
function focusWords(){const d=Math.abs(S.z-FOCUS.sharp);
 if(S.obj===40)return SAY[d===0?'hiSharp':d<3?'hiNear':'hiBlur'];return SAY[d===0?'loSharp':d===1?'loNear':S.z<FOCUS.sharp?'loLow':'loHigh']}
function swap(o){if(S.obj===o)return;S.obj=o;let m;
 if(crashed()){m=SAY.crack40;S.z=FOCUS.start;S.obj=4;S.cracks++;return tell(m,true)}
 if(o===40&&Math.abs(S.z-FOCUS.sharp)>1){m=SAY.early;return tell(m,true)}
 tell(SAY[o===40?(S.z===FOCUS.sharp?'turned':'turnedNear'):'back'])}
/* scene 3: moving the slide */
const gap=()=>Math.hypot(T.x-S.sx,T.y-S.sy);
function shove(dx,dy){const before=gap();S.sx=+(S.sx+dx).toFixed(3);S.sy=+(S.sy+dy).toFixed(3);let m;
 if(gap()<.08){m=SAY.centred;return tell(m)}
 if(gap()>before){m=`The image went the other way! The cell moved ${dx<0?'right':dx>0?'left':dy<0?'down':'up'}. The microscope flips the image, so push the slide the opposite way.`;return tell(m,true)}
 tell(`Closer. The image moved ${dx<0?'right':dx>0?'left':dy<0?'down':'up'} when you moved the slide ${dx<0?'left':dx>0?'right':dy<0?'away from you':'towards you'}.`)}
/* scene 4: making the slide */
function choose(good){if(S.prep>=3)return;const d=PREP[S.prep];let m;
 if(!good){S.spoil=d[3];m=d[2];return tell(m,true)}
 S.spoil=null;S.prep++;tell(SAY.prepOk[S.prep-1])}
/* scene 5: cell parts */
function pickPart(i){if(S.bin[i]!=null)return;S.sel=i;S.note=null;c.say(`You picked ${CARDS[i][0]}. Now choose a box.`);controls();A.redraw()}
function drop(b){const i=S.sel;if(i==null||S.bin[i]!=null)return tell('Pick a part first.',true);const cd=CARDS[i];let m;
 if(b!==cd[1]){S.wrongBin=b;m='Not that box. '+cd[2];return tell(m,true)}
 S.bin[i]=b;S.wrongBin=null;const nx=CARDS.findIndex((_,j)=>S.bin[j]==null);S.sel=nx<0?null:nx;tell('Yes. '+cd[2])}
/* drawing */
function rr(x,y,w,h,r,fill,edge,lw){const k=K();k.beginPath();k.roundRect?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);if(fill){k.fillStyle=fill;k.fill()}if(edge){k.strokeStyle=edge;k.lineWidth=lw||2;k.stroke()}}
function txt(t,x,y,px,fill,al,wt){const k=K();k.font=`${wt||600} ${px}${FACE}`;k.fillStyle=fill||hue('ink');k.textAlign=al||'center';k.textBaseline='middle';k.fillText(t,x,y)}
function lines(t,w,px,wt){const k=K();k.font=`${wt||600} ${px}${FACE}`;const r=[];let cur='';t.split(' ').forEach(wd=>{const nx=cur?cur+' '+wd:wd;if(cur&&k.measureText(nx).width>w){r.push(cur);cur=wd}else cur=nx});cur&&r.push(cur);return r}
function header(t,won){const px=A.narrow?15:17,r=lines(t,A.W-40,px,700),h=r.length*(px+6)+16;rr(10,8,A.W-20,h,12,won?hue('goodbg'):hue('card'),won?hue('good'):hue('line'),won?3:1.5);
 r.forEach((s,i)=>txt(s,22,16+i*(px+6)+px/2,px,null,'left',700));let y=h+14;
 if(S.note&&!won){const f=lines(S.note,A.W-36,px-1,600).slice(0,3);f.forEach((s,i)=>txt(s,18,y+i*(px+4)+px/2,px-1,S.bad?hue('bad'):hue('good'),'left',600));y+=f.length*(px+4)+6}return y}
function eyepiece(cx,cy,R,o){const k=K(),px=2*R/fov(o.mag);k.save();k.beginPath();k.arc(cx,cy,R,0,7);k.fillStyle=o.look==='dark'?'#1c1917':'#fffbeb';k.fill();k.clip();
 if(o.look==='iodine'||o.look==='plain'){const st=o.look==='iodine',sx=o.sx||0,sy=o.sy||0;
  if(o.blur){const oc=S.oc||(S.oc=document.createElement('canvas'));oc.width=oc.height=Math.ceil(2*R);onion(oc.getContext('2d'),R,R,R,px,st,sx,sy,hue);k.filter=`blur(${o.blur}px)`;k.drawImage(oc,cx-R,cy-R);k.filter='none'}
  else onion(k,cx,cy,R,px,st,sx,sy,hue);
  if(o.ring){const x=cx+(T.x-sx)*px,y=cy+(T.y-sy)*px;k.beginPath();k.arc(x,y,CELL.len*px*.62,0,7);k.strokeStyle='#1d4ed8';k.lineWidth=4;k.stroke()}}
 if(o.bubbles)[[-.35,-.2,.24],[.3,.25,.17],[.1,-.45,.1]].forEach(([a,b,r])=>{k.beginPath();k.arc(cx+a*R,cy+b*R,r*R,0,7);k.fillStyle='rgba(255,255,255,.75)';k.fill();k.strokeStyle='#0c0a09';k.lineWidth=Math.max(5,r*R*.22);k.stroke()});
 if(o.dim){k.fillStyle=`rgba(15,23,42,${o.dim})`;k.fillRect(cx-R,cy-R,2*R,2*R)}k.restore();
 k.beginPath();k.arc(cx,cy,R,0,7);k.strokeStyle=hue('metalln');k.lineWidth=6;k.stroke()}
function layout(y){const wide=!A.narrow,b=A.H-10;
 if(wide){const R=Math.min((A.W*.56)/2-14,(b-y)/2-8);return{wide,view:{x:A.W*.66,y:(y+b)/2,R},side:{x:12,y,w:A.W*.36,h:b-y}}}
 const R=Math.min(A.W/2-24,(b-y)*.24);return{wide,view:{x:A.W/2,y:y+R+6,R},side:{x:12,y:y+2*R+18,w:A.W-24,h:b-(y+2*R+18)}}}
const SCENE={
 zoom(y){const L=layout(y),v=L.view,s=L.side;eyepiece(v.x,v.y,v.R,{mag:total(),look:'iodine',dim:S.obj===40?.12:0});
  const bw=Math.min(96,(s.w-24)/3),bh=58;OBJ.forEach((o,i)=>{const r={x:s.x+i*(bw+12),y:s.y+8,w:bw,h:bh},on=S.obj===o;
   rr(r.x,r.y,r.w,r.h,14,on?hue('aim'):hue('card'),on?hue('aim'):hue('metalln'),on?3:2);txt('\u00d7'+o,r.x+r.w/2,r.y+bh/2,22,on?hue('sky'):hue('ink'),'center',800);hits.push({...r,tap:()=>turnTo(o)})});
  const f=fov(total()),n=f/CELL.len,ty=s.y+bh+38,lh=A.narrow?24:28;
  txt('objective lenses (tap one)',s.x,s.y+bh+18,13,hue('soft'),'left',700);
  [[`eyepiece \u00d7${EYE} \u00d7 objective \u00d7${S.obj}`,16],[`= total \u00d7${total()}`,22],[`view across: ${f<1?f.toFixed(2):f.toFixed(1)} mm`,15],[`cells end to end: about ${n<3?n.toFixed(1):Math.round(n)}`,15]].forEach(([t,p],i)=>txt(t,s.x,ty+i*lh,p,i===1?hue('aim'):hue('ink'),'left',i===1?800:600))},
 focus(y){const L=layout(y),v=L.view,s=L.side,d=Math.abs(S.z-FOCUS.sharp),blur=S.obj===40?Math.min(14,d*3):d<=1?0:Math.min(10,(d-1)*1.5);
  eyepiece(v.x,v.y,v.R,{mag:total(),look:'iodine',blur,dim:S.obj===40?.15:0});rr(v.x-44,v.y+v.R-40,88,28,14,hue('card'),blur?hue('bad'):hue('good'),2);txt(blur?'blurry':'sharp',v.x,v.y+v.R-26,15,blur?hue('bad'):hue('good'),'center',800);
  const u=S.u=(s.h-60)/52,base=s.y+s.h-14,cx=s.x+s.w*.5,zy=z=>base-10-z*u,tip=zy(FOCUS.touch[S.obj]);
  const ax=cx+s.w*.4;K().strokeStyle=hue('metalln');K().lineWidth=9;K().lineCap='round';K().beginPath();K().moveTo(cx+20,s.y+44);K().lineTo(ax,s.y+56);K().lineTo(ax,base);K().stroke();rr(ax-s.w*.3,base-4,s.w*.36,10,4,hue('metal'),hue('metalln'),2);
  K().beginPath();K().arc(ax,s.y+s.h*.55,13,0,7);K().fillStyle=hue('metal');K().fill();K().stroke();txt('knobs',ax-18,s.y+s.h*.55,12,hue('soft'),'right',700);
  rr(cx-16,s.y+4,32,30,6,hue('metal'),hue('metalln'),2);txt('eyepiece',cx-24,s.y+19,12,hue('soft'),'right',700);
  rr(cx-24,s.y+34,48,Math.max(10,tip-s.y-34-(S.obj===40?u*7:u*2)),6,hue('metal'),hue('metalln'),2);rr(cx-(S.obj===40?9:15),tip-(S.obj===40?u*7:u*2),S.obj===40?18:30,S.obj===40?u*7:u*2,4,hue('glass'),hue('glassln'),2);
  txt(`objective \u00d7${S.obj}`,cx-30,tip-u*2,13,hue('glassln'),'right',800);
  const sy=zy(S.z);K().fillStyle=hue('light');K().globalAlpha=.7;K().fillRect(cx-6,sy,12,base-sy);K().globalAlpha=1;
  rr(cx-s.w*.38,sy,s.w*.76,12,4,hue('metal'),hue('metalln'),2);rr(cx-s.w*.22,sy-5,s.w*.44,5,2,hue('glass'),hue('glassln'),1.5);txt('stage + slide (drag)',cx-s.w*.38,sy+24,12,hue('soft'),'left',700);
  S.stage={x:cx-s.w*.4,y:sy-18,w:s.w*.8,h:42};hits.push({...S.stage,grab:'stage'})},
 move(y){const L=layout(y),v=L.view,s=L.side;eyepiece(v.x,v.y,v.R,{mag:100,look:'iodine',sx:S.sx,sy:S.sy,ring:1});
  K().strokeStyle=hue('soft');K().lineWidth=1.5;K().setLineDash([5,5]);K().beginPath();K().arc(v.x,v.y,v.R*.12,0,7);K().stroke();K().setLineDash([]);
  const sc=Math.min(s.w,s.h)*.5,cx=s.x+s.w/2,cy=s.y+s.h/2;rr(cx-s.w*.46,cy-s.h*.4,s.w*.92,s.h*.8,10,hue('metal'),hue('metalln'),2);txt('stage, seen from above',cx,cy-s.h*.4+14,12,hue('ink'),'center',700);
  K().beginPath();K().arc(cx,cy,9,0,7);K().fillStyle=hue('light');K().fill();
  const gx=cx+S.sx*sc-sc*.9,gy=cy+S.sy*sc-sc*.28,gx2=grab&&grab.kind==='slide'?grab.x-grab.x0:0,gy2=grab&&grab.kind==='slide'?grab.y-grab.y0:0;
  rr(gx+gx2,gy+gy2,sc*1.8,sc*.56,6,hue('glass'),hue('glassln'),3);txt('slide (drag)',gx+gx2+sc*.9,gy+gy2+sc*.28,13,hue('glassln'),'center',800);
  txt('away from you \u2191',cx,cy+s.h*.4-12,12,hue('ink'),'center',600);hits.push({x:gx,y:gy,w:sc*1.8,h:sc*.56,grab:'slide',sc})},
 prep(y){const L=layout(y),v=L.view,s=L.side,look=S.spoil==='dark'?'dark':S.prep===0?'empty':S.prep===1?'plain':'iodine';
  eyepiece(v.x,v.y,v.R,{mag:100,look,bubbles:S.spoil==='bubbles'});
  if(S.prep>=3){txt('slide ready',s.x+s.w/2,s.y+s.h/2,20,hue('good'),'center',800);return}
  const d=PREP[S.prep],flip=S.prep===1,bh=Math.min(74,(s.h-40)/2-8);txt(`Step ${S.prep+1} of 3`,s.x,s.y+12,14,hue('soft'),'left',800);
  (flip?[[d[1],0],[d[0],1]]:[[d[0],1],[d[1],0]]).forEach(([t,good],i)=>{const r={x:s.x,y:s.y+30+i*(bh+12),w:s.w,h:bh},bad=!good&&S.spoil===d[3];
   rr(r.x,r.y,r.w,r.h,14,bad?hue('badbg'):hue('card'),bad?hue('bad'):hue('aim'),bad?3:2);lines(t,r.w-24,16,700).forEach((q,j,a)=>txt(q,r.x+r.w/2,r.y+bh/2+(j-(a.length-1)/2)*20,16,bad?hue('bad'):hue('ink'),'center',700));hits.push({...r,tap:()=>choose(!!good)})})},
 parts(y){const cols=A.narrow?2:3,g=10,binH=A.narrow?84:78,binY=A.H-binH-10,cw=(A.W-24-g*(cols-1))/cols;
  const top=y+4,rows=Math.ceil(CARDS.length/cols),ch=Math.min(64,(binY-top-12-g*(rows-1))/rows),cb=top+rows*(ch+g),mr=Math.min(A.W*.2,(binY-cb-34)/2);
  if(mr>24){const my=cb+mr+4;eyepiece(A.W*.27,my,mr,{mag:400,look:'iodine'});cheek(K(),A.W*.73,my,mr,hue);txt('onion (iodine)',A.W*.27,my+mr+15,13,hue('soft'),'center',700);txt('cheek (blue stain)',A.W*.73,my+mr+15,13,hue('soft'),'center',700)}
  CARDS.forEach((cd,i)=>{if(grab&&grab.i===i)return;const r={x:12+(i%cols)*(cw+g),y:top+Math.floor(i/cols)*(ch+g),w:cw,h:ch},done=S.bin[i]!=null,on=S.sel===i;
   rr(r.x,r.y,r.w,r.h,12,done?hue('goodbg'):hue('card'),on?hue('aim'):done?hue('good'):hue('line'),on?4:1.5);txt(cd[0]+(done?' \u2713':''),r.x+r.w/2,r.y+r.h/2,16,done?hue('good'):null,'center',700);
   if(!done)hits.push({...r,grab:'card',i,tap:()=>pickPart(i)})});
  S.boxes=BINS.map((n,b)=>{const w=(A.W-24-g*2)/3,r={x:12+b*(w+g),y:binY,w,h:binH},over=grab&&within(grab,r);
   rr(r.x,r.y,r.w,r.h,14,S.wrongBin===b?hue('badbg'):hue('card'),over?hue('aim'):S.wrongBin===b?hue('bad'):hue('metalln'),over||S.wrongBin===b?4:2);
   txt(n,r.x+r.w/2,r.y+26,A.narrow?15:17,null,'center',800);txt(`${S.bin.filter(v=>v===b).length} parts`,r.x+r.w/2,r.y+r.h-20,13,hue('soft'));hits.push({...r,tap:()=>drop(b)});return r});
  if(grab&&grab.kind==='card'){rr(grab.x-cw/2,grab.y-ch/2,cw,ch,12,hue('card'),hue('aim'),4);txt(CARDS[grab.i][0],grab.x,grab.y,16,null,'center',700)}}};
const COMPLETE={zoom:()=>S.obj===40,focus:()=>S.obj===40&&S.z===FOCUS.sharp,move:()=>gap()<.08,prep:()=>S.prep>=3,parts:()=>S.bin.every(v=>v!=null)};
function paint(){const s=SCN[A.step];hits=[];K().fillStyle=hue('sky');K().fillRect(0,0,A.W,A.H);
 if(s==='quiz'){const y=header('Challenge: using a light microscope',1);eyepiece(A.W/2,(y+A.H)/2,Math.min(A.W*.3,(A.H-y)/2-16),{mag:400,look:'iodine'});return}
 const won=COMPLETE[s]();SCENE[s](header(won?WON[A.step]:HEAD[A.step],won));A.fx.draw(K())}
/* pointer: drag the stage, the slide or a card; tap buttons on the canvas */
function down(p){const z=[...hits].reverse().find(q=>within(p,q));if(!z)return false;
 if(z.grab){grab={kind:z.grab,i:z.i,sc:z.sc,x:p.x,y:p.y,x0:p.x,y0:p.y,z0:S.z,tap:z.tap};return true}z.tap();return false}
function move(p){if(!grab)return;grab.x=p.x;grab.y=p.y;if(grab.kind==='stage'&&S.obj===4)S.z=Math.max(0,Math.min(40,grab.z0+Math.round((grab.y0-p.y)/S.u)));A.redraw()}
function up(){if(!grab)return;const g=grab;grab=null;const s=PLACE(),moved=Math.hypot(g.x-g.x0,g.y-g.y0)>=8;
 if(g.kind==='stage'){const dz=Math.round((g.y0-g.y)/S.u);S.z=g.z0;return moved&&dz?knob(dz,true):A.redraw()}
 if(g.kind==='slide'){if(!moved)return A.redraw();const dx=(g.x-g.x0)/g.sc,dy=(g.y-g.y0)/g.sc;return Math.abs(dx)>Math.abs(dy)?shove(Math.sign(dx)*STEP*Math.max(1,Math.round(Math.abs(dx)/STEP)),0):shove(0,Math.sign(dy)*STEP*Math.max(1,Math.round(Math.abs(dy)/STEP)))}
 if(!moved){g.tap&&g.tap();return A.redraw()}
 if(s==='parts'){const b=(S.boxes||[]).findIndex(r=>within(g,r));if(b>=0){S.sel=g.i;return drop(b)}}A.redraw()}
const PLACE=()=>SCN[A.step];
/* buttons for everything the canvas does */
function controls(){if(!pad)return;pad.innerHTML='';const s=PLACE(),btn=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},pad,t).onclick=f};
 if(s==='zoom')OBJ.forEach(o=>btn(`Objective \u00d7${o}`,()=>turnTo(o)));
 if(s==='focus'&&!COMPLETE.focus()){btn('Coarse knob: stage up',()=>knob(FOCUS.coarse,true));btn('Coarse knob: stage down',()=>knob(-FOCUS.coarse,true));btn('Fine knob: stage up',()=>knob(FOCUS.fine));btn('Fine knob: stage down',()=>knob(-FOCUS.fine));btn(S.obj===4?'Turn to the \u00d740 objective':'Turn back to \u00d74',()=>swap(S.obj===4?40:4))}
 if(s==='move'&&!COMPLETE.move()){btn('Slide left',()=>shove(-STEP,0));btn('Slide right',()=>shove(STEP,0));btn('Slide away from you',()=>shove(0,-STEP));btn('Slide towards you',()=>shove(0,STEP))}
 if(s==='prep'&&S.prep<3){const d=PREP[S.prep];btn(d[0],()=>choose(true));btn(d[1],()=>choose(false))}
 if(s==='parts'){CARDS.forEach((cd,i)=>{if(S.bin[i]==null)btn((S.sel===i?'\u2713 ':'')+cd[0],()=>pickPart(i))});if(S.bin.some(v=>v==null))BINS.forEach((n,b)=>btn('Put in: '+n,()=>drop(b)))}}
/* challenge */
function nextQ(){qn++;const Q=QS[qn%QS.length],opts=[[Q.a,'ok'],...Q.o],r=qn%3,order=opts.slice(r).concat(opts.slice(0,r));
 quiz.innerHTML=`<p><b>${Q.q}</b></p><div class="fl-pick" role="group" aria-label="Choose an answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 order.forEach(([v,t])=>{c.el('button',{type:'button',class:'lbtn'},quiz.querySelector('.fl-pick'),v).onclick=()=>judge(t,Q.a)});c.say('Challenge: '+Q.q);A.cv.setAttribute('aria-label','Challenge: '+Q.q);A.redraw()}
function judge(t,a){quiz.querySelectorAll('.fl-pick button').forEach(b=>b.disabled=true);const fb=quiz.querySelector('.fl-fb'),ok=t==='ok';ok?A.win():A.sound.miss();
 const say=ok?`Yes: ${a}.`:slipFor(t);fb.innerHTML=(ok?'\u2713 ':'\u2717 ')+say+' <button type="button" class="linkish">Next question \u2192</button>';fb.querySelector('button').onclick=nextQ;c.say(say)}
/* steps */
function fresh(){run++;grab=null;for(const k in S)delete S[k];Object.assign(S,{obj:4,tried:{},z:FOCUS.start,cracks:0,sx:0,sy:0,prep:0,spoil:null,bin:CARDS.map(()=>null),sel:0,wrongBin:null,note:null,bad:false,check:()=>{}})}
function enter(i){fresh();c.say(TELL[i]);A.cv.setAttribute('aria-label',TELL[i]);const s=SCN[i];
 S.check=()=>{if(A.step===i&&!A.isDone&&COMPLETE[s]()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(WON[i]+A.reveal(i))};controls();A.redraw()}
function play(i,acts,ms){STEPS[i].go();const r=run;acts.forEach((f,n)=>setTimeout(()=>{if(r===run)f()},(n+1)*ms))}
const up4=()=>knob(FOCUS.coarse,true),fine=()=>knob(FOCUS.fine);
const STEPS=[
{h:'Zoom in with the nosepiece',p:'A light microscope has two lenses: the eyepiece you look into (\u00d710) and an objective lens just above the slide. Total magnification = eyepiece \u00d7 objective.',predict:{q:'You turn from the \u00d74 to the \u00d740 objective. What happens to how many onion cells you can see?',opts:['More cells, because you see more detail','Fewer cells, each one much bigger'],ans:1},
 task:'Turn to the \u00d740 objective and read the total magnification',show:()=>play(0,[()=>turnTo(10),()=>turnTo(40)],800),go:()=>enter(0)},
{h:'Focus without cracking the slide',p:'The focusing knobs move the stage up and down. The coarse knob moves it a long way; the fine knob moves it a tiny bit. The \u00d740 lens is much longer, so it sits very close to the slide.',predict:{q:'You want to see the nucleus in onion cells. Which objective do you focus with first?',opts:['The \u00d740, the most powerful','The \u00d74, the least powerful'],ans:1},
 task:'Get a sharp image at \u00d7400 without cracking the slide',show:()=>play(1,[up4,up4,up4,up4,up4,fine,fine,()=>swap(40)],600),go:()=>enter(1)},
{h:'Moving the slide',p:'To look at a different cell, you slide the glass slide across the stage. Watch which way the image moves.',predict:{q:'The cell you want is on the right of the view. Which way do you push the slide?',opts:['Left, towards the middle','Right, the same side as the cell'],ans:1},
 task:'Bring the ringed cell into the middle of the view',show:()=>play(2,[()=>shove(-STEP,0),()=>shove(STEP,0),()=>shove(STEP,0),()=>shove(STEP,0),()=>shove(STEP,0),()=>shove(0,-STEP),()=>shove(0,-STEP)],600),go:()=>enter(2)},
{h:'Making an onion slide',p:'Onion skin is a layer of plant cells. How you make the slide decides what you can see. Each poor choice shows its own problem in the view.',
 task:'Make a slide with clear cells, a visible nucleus and no air bubbles',show:()=>play(3,[()=>choose(false),()=>choose(true),()=>choose(true),()=>choose(true)],700),go:()=>enter(3)},
{h:'Onion cells and cheek cells',p:'Onion cells are plant cells. Cheek cells are animal cells, stained blue with methylene blue. Which parts does each have?',predict:{q:'Do onion skin cells have chloroplasts?',opts:['Yes: all plant cells have them','No: the bulb grows in the dark'],ans:1},
 task:'Sort all six cell parts',show:()=>play(4,[()=>drop(1),()=>drop(0),()=>drop(1),()=>drop(1),()=>drop(1),()=>drop(2),()=>drop(0)],520),go:()=>enter(4)},
{h:'Challenge',p:'',go:()=>{fresh();nextQ()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.66,tall:1.55,draw:()=>paint(),onStep:X=>{quiz.hidden=X.step!==5;pad.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);pad=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Microscope lab buttons'},w);quiz=c.el('div',{class:'fl-chal'},A.below);fresh();
  A.gest({down,move,up});controls()}}).start()})})();
