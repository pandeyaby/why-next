/* Flagship – Analysing text structure (English, Reading, ages 11-14; NC KS3 English Reading, CCSS RL.6.5-RL.8.5).
   One lighthouse story: map telling order onto story time (in medias res, flashback), order paragraphs wide to close
   (shift in focus), give the turning point its own line (pace), sort structure from language, and pick the cyclical
   ending. Not flagnarr, flagplot or flagmethod. Data: tstruct_art.js. */
(()=>{const {PARA,ZOOM,ZORDER,PACE,FEAT,OPEN,ENDS,EFF,QS,TXT,DESC,DONE,INK,LIGHT,OK,NO,EDGE,SEL,GOLD,F,rr,wrap,tower,SLIP,CLUE}=DTST;
/* challenge replies: each names the slip behind the wrong answer */
function slipOf(tag){let m=SLIP[tag]||SLIP.def;
 if(tag==='fore')m='Foreshadowing is an early hint of what comes later. Going back ten years is a flashback.';
 if(tag==='lang')m='That is a word choice, so it is language. Structure is about order, focus and shape.';
 if(tag==='list')m='Naming the feature is only half. Say what it makes the reader think, feel or ask.';return m}
VIS.reg('flagtstruct',c=>{
let A,btns,qbox,qn=-1,epoch=0,drag=null,G={};const S={};
const MODE=['time','zoom','pace','sort','end','quiz'];
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function reply(msg,bad){S.msg=msg;S.bad=!!bad;c.say(msg);A.cv.setAttribute('aria-label',msg);controls();A.redraw();S.check()}
/* ---- telling order onto story time ---- */
function putPara(pi,slot){const P=PARA[pi];if(S.slot[pi]!=null)return;S.sel=null;
 if(P.at!==slot){S.badP=pi;A.sound.miss();return reply(`Not slot ${slot}. ${CLUE[P.n]}`,true)}
 S.slot[pi]=slot;S.badP=-1;A.sound.pop();const n=Object.keys(S.slot).length;reply(n<5?`Paragraph ${P.n} happened ${['','1st','2nd','3rd','4th','5th'][slot]}. ${CLUE[P.n]}`:'Look at the arrows: the story opens near the end, then jumps back eight years. That jump back is a flashback.',false)}
/* ---- shift in focus ---- */
function putZoom(zi){if(S.zin.includes(zi))return;const want=S.zin.length;
 if(ZOOM[zi].lvl!==want){S.badZ=zi;A.sound.miss();return reply(want===0?'Start with the widest view: the whole coast.':`Too ${ZOOM[zi].lvl>want?'close':'wide'} for frame ${want+1}. Each frame is a step closer than the last.`,true)}
 S.zin.push(zi);S.badZ=-1;A.sound.pop();reply(S.zin.length<4?`Frame ${S.zin.length}: ${ZOOM[zi].tag}. Now one step closer.`:'Coast, lighthouse, lamp room, hand. The focus narrows until we see only her fear.',false)}
/* ---- pace ---- */
function isolate(i){if(S.paceOk)return;S.iso=i;const P=PACE[i];if(!P.k){S.badS=i;A.sound.miss();return reply(P.why,true)}
 S.badS=-1;S.paceOk=1;S.ten=0;const e=epoch;A.sound.pop();A.tween(S,{ten:1},700,'io',()=>{if(e!==epoch)return;reply(P.why,false)})}
/* ---- structure or language ---- */
function place(fi,str){const o=S.o;if(o.at[fi]!=null)return;o.pick=null;const X=FEAT[fi];
 if(!!X.s!==str){o.bad=fi;A.sound.miss();return reply(X.s?`"${X.t}" changes the order or shape of the text: that is structure.`:X.why,true)}
 o.at[fi]=str;o.bad=-1;A.sound.pop();const n=Object.keys(o.at).length;reply(`${X.t}: ${str?'structure':'language'}.${n<8?` ${8-n} to go.`:''}`,false)}
/* ---- endings ---- */
function pickEnd(k){if(S.endOk)return;const E=ENDS.find(x=>x.k===k);S.endPick=k;if(k!=='cyc'){A.sound.miss();return reply(E.why,true)}
 S.endOk=1;S.loop=0;const e=epoch;A.sound.pop();A.tween(S,{loop:1},700,'io',()=>{if(e!==epoch)return;reply(E.why+' Now: what does the echo do?',false)})}
function pickEff(k){if(!S.endOk||S.effOk)return;S.effPick=k;if(k!=='ok'){A.sound.miss();return reply(k==='none'?'A lot happened: the lamp went from dark to bright. The echo makes that change easy to see.':'The echo is not there to teach words. It returns to the image so the reader can compare the start and the end.',true)}
 S.effOk=1;A.sound.pop();reply('Yes. The same image, changed, measures the distance the story has travelled.',false)}
/* ---- drawing ---- */
function banner(text,tone){const g=A.ctx,dk=A.col.dark,s=A.narrow?15:18,f=`800 ${s}${F}`,rows=wrap(g,text,A.W-36,f),lh=s*1.3,h=rows.length*lh+14;
 g.fillStyle=tone?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,A.W-16,h,12);g.fill();g.strokeStyle=tone?OK:EDGE;g.lineWidth=tone?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';rows.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=8+h+6;
 if(S.msg&&!tone){const f2=`700 ${s-1}${F}`,r2=wrap(g,S.msg,A.W-30,f2).slice(0,3);g.font=f2;g.fillStyle=S.bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);r2.forEach((t,i)=>g.fillText(t,14,y+i*(s-1)*1.28));y+=r2.length*(s-1)*1.28+6}return y}
function card(r,lines,st,lh,head){const g=A.ctx,dk=A.col.dark;g.fillStyle=st==='no'?(dk?'#450a0a':'#fee2e2'):st==='ok'?(dk?'#14532d':'#dcfce7'):st==='sel'?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#ffffff');rr(g,r.x,r.y,r.w,r.h,10);g.fill();
 g.strokeStyle=st==='no'?NO:st==='ok'?OK:st==='sel'?SEL:EDGE;g.lineWidth=st?2.5:1.2;g.stroke();g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';let x=r.x+10;
 if(head){g.font=`900 ${lh-2}${F}`;g.fillStyle=dk?'#fcd34d':GOLD;g.fillText(head,x,r.y+7);x+=g.measureText(head).width+8;g.fillStyle=dk?LIGHT:INK}
 g.font=lines.f;lines.rows.forEach((t,i)=>g.fillText(t,x,r.y+7+i*lh))}
function drawTime(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-8,fs=A.narrow?13:15,lh=fs*1.3,f=`600 ${fs}${F}`,sh=Math.max(54,Math.min(66,(bot-y0)*.16)),sy=bot-sh-22;G.cards=[];G.slots=[];let y=y0+2;
 PARA.forEach((P,i)=>{if(S.slot[i]!=null)return;const rows=wrap(g,P.t,A.W-60,f),h=rows.length*lh+14,r={pi:i,x:8,y,w:A.W-16,h};y+=h+6;G.cards.push(r);if(drag&&drag.pi===i)return;card(r,{f,rows},S.badP===i?'no':S.sel===i?'sel':'',lh,'\u00b6'+P.n)});
 const sw=(A.W-16-4*6)/5;g.font=`800 ${A.narrow?12:14}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='bottom';if(Object.keys(S.slot).length<5)g.fillText('Story time: earliest \u2192 latest',10,sy-4);
 for(let k=1;k<=5;k++){const r={k,x:8+(k-1)*(sw+6),y:sy,w:sw,h:sh};G.slots.push(r);const pi=PARA.findIndex((_,j)=>S.slot[j]===k),over=drag&&drag.pi!=null&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):pi>=0?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=over?SEL:pi>=0?OK:EDGE;g.lineWidth=over||pi>=0?2.5:1.2;g.stroke();
  g.textAlign='center';g.textBaseline='top';g.font=`700 ${A.narrow?11:13}${F}`;g.fillStyle=dk?'#cbd5e1':'#334155';g.fillText(['','1st','2nd','3rd','4th','5th'][k],r.x+r.w/2,r.y+5);
  if(pi>=0){g.font=`900 ${A.narrow?18:22}${F}`;g.fillStyle=dk?LIGHT:INK;g.fillText('\u00b6'+PARA[pi].n,r.x+r.w/2,r.y+sh*.42)}}
 if(Object.keys(S.slot).length===5){const cx=k=>8+(k-1)*(sw+6)+sw/2;for(let i=0;i<4;i++){const a=cx(PARA[i].at),b=cx(PARA[i+1].at),back=b<a,top=sy-30-(back?18:0);
   g.strokeStyle=back?(dk?'#fca5a5':NO):(dk?'#93c5fd':SEL);g.lineWidth=back?3:2;g.beginPath();g.moveTo(a,sy);g.quadraticCurveTo((a+b)/2,top-14,b,sy);g.stroke();
   if(back){g.font=`900 ${A.narrow?13:15}${F}`;g.fillStyle=dk?'#fca5a5':NO;g.textAlign='center';g.textBaseline='bottom';g.fillText('flashback',(a+b)/2,top-8)}}}
 if(drag&&drag.pi!=null){const P=PARA[drag.pi],rows=wrap(g,P.t,A.W-80,f);card({x:drag.x-(A.W-40)/2,y:drag.y-20,w:A.W-40,h:rows.length*lh+14},{f,rows},'sel',lh,'\u00b6'+P.n)}}
function drawZoom(y0){const g=A.ctx,dk=A.col.dark,bot=A.H-8,fs=A.narrow?13:15,lh=fs*1.3,f=`600 ${fs}${F}`,ih=Math.min(150,(bot-y0)*.34),ix=8,iw=A.W-16,iy=y0+2;
 g.fillStyle=dk?'#0c4a6e':'#bfdbfe';rr(g,ix,iy,iw,ih,10);g.fill();g.fillStyle=dk?'#1e293b':'#64748b';g.fillRect(ix,iy+ih*.72,iw,ih*.28);tower(g,ix+iw*.62,iy+ih*.74,ih*.62,false,dk);
 const fr=[[0,0,1,1],[.42,.06,.4,.7],[.53,.08,.18,.22],[.585,.12,.07,.12]];fr.forEach(([a,b,w,h],k)=>{const done=S.zin.length>k;g.strokeStyle=done?(dk?'#fde047':GOLD):(dk?'#64748b':'#475569');g.lineWidth=done?3.5:1.5;g.setLineDash(done?[]:[5,4]);
  g.strokeRect(ix+a*iw+2,iy+b*ih+2,w*iw-4,h*ih-4);g.setLineDash([]);if(done&&k<3){g.font=`800 ${A.narrow?11:13}${F}`;g.fillStyle=dk?'#fde047':'#7c2d12';g.textAlign='left';g.textBaseline='top';g.fillText(String(k+1),ix+a*iw+6,iy+b*ih+5)}});
 G.frame={x:ix,y:iy,w:iw,h:ih};let y=iy+ih+10;G.zc=[];
 ZORDER.forEach(zi=>{const Z=ZOOM[zi],rows=wrap(g,Z.t,A.W-60,f),h=rows.length*lh+14,r={zi,x:8,y,w:A.W-16,h};y+=h+6;G.zc.push(r);if(drag&&drag.zi===zi)return;
  const k=S.zin.indexOf(zi);card(r,{f,rows},k>=0?'ok':S.badZ===zi?'no':'',lh,k>=0?String(k+1):'')});
 if(drag&&drag.zi!=null){const rows=wrap(g,ZOOM[drag.zi].t,A.W-60,f);card({x:drag.x-(A.W-40)/2,y:drag.y-16,w:A.W-40,h:rows.length*lh+14},{f,rows},'sel',lh)}}
function drawPace(y0){const g=A.ctx,dk=A.col.dark,fs=A.narrow?14:16,lh=fs*1.35,f=`600 ${fs}${F}`,mw=26,tx=8,tw=A.W-16-mw-10;G.rows=[];
 const groups=S.iso==null?[[0,1,2,3,4]]:[[...Array(S.iso).keys()],[S.iso],[...Array(5).keys()].filter(i=>i>S.iso)].filter(a=>a.length);let y=y0+4;
 groups.forEach(grp=>{const lay=grp.map(i=>({i,rows:wrap(g,PACE[i].t,tw-20,f)})),h=lay.reduce((s,l)=>s+l.rows.length*lh+8,0)+10,alone=grp.length===1&&grp[0]===S.iso;
  g.fillStyle=alone?(S.paceOk?(dk?'#14532d':'#dcfce7'):(dk?'#450a0a':'#fee2e2')):(dk?'#1e293b':'#ffffff');rr(g,tx,y,tw,h,10);g.fill();g.strokeStyle=alone?(S.paceOk?OK:NO):EDGE;g.lineWidth=alone?2.5:1.2;g.stroke();let yy=y+9;
  lay.forEach(l=>{const r={i:l.i,x:tx+4,y:yy-3,w:tw-8,h:l.rows.length*lh+6};G.rows.push(r);g.font=f;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';l.rows.forEach((t,k)=>g.fillText(t,tx+12,yy+k*lh));yy+=l.rows.length*lh+8});y+=h+(alone?14:8)});
 const my=y0+6,mh=Math.max(80,y-y0-16),lvl=S.paceOk?.35+.6*S.ten:S.iso!=null?.3:.35;g.fillStyle=dk?'#1e293b':'#e2e8f0';rr(g,A.W-8-mw,my,mw,mh,8);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.2;g.stroke();
 g.fillStyle=S.paceOk?NO:'#f59e0b';rr(g,A.W-8-mw+4,my+mh*(1-lvl),mw-8,mh*lvl-4,6);g.fill();g.save();g.translate(A.W-8-mw/2,my+mh/2);g.rotate(-Math.PI/2);g.font=`800 ${A.narrow?11:13}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='middle';g.fillText('Tension',0,0);g.restore()}
function drawSort(y0){const g=A.ctx,dk=A.col.dark,o=S.o,bh=Math.max(60,(A.H-y0)*.16),bw=(A.W-24)/2;G.bins=[];
 [['Structure',true],['Language',false]].forEach(([t,str],i)=>{const r={str,x:8+i*(bw+8),y:y0+4,w:bw,h:bh};G.bins.push(r);const over=drag&&drag.fi!=null&&inside(drag,r);
  g.fillStyle=over?(dk?'#1e3a8a':'#dbeafe'):(dk?'#1e293b':'#f8fafc');rr(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=over?SEL:str?GOLD:'#7c3aed';g.lineWidth=over?3:2.5;g.stroke();
  g.font=`800 ${A.narrow?15:17}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';g.fillText(t,r.x+r.w/2,r.y+8);const n=Object.keys(o.at).filter(j=>o.at[j]===str).length;
  g.font=`700 ${A.narrow?12:14}${F}`;g.fillStyle=dk?'#86efac':OK;if(n)g.fillText(`\u2713 ${n} sorted`,r.x+r.w/2,r.y+30)});
 const cw=(A.W-24)/2,ch=Math.min(60,(A.H-y0-bh-24)/4-8),fs=A.narrow?12:14,f=`700 ${fs}${F}`;let j=0;G.fc=[];
 FEAT.forEach((X,i)=>{if(o.at[i]!=null)return;const r={fi:i,x:8+(j%2)*(cw+8),y:y0+bh+14+Math.floor(j/2)*(ch+8),w:cw,h:ch};j++;G.fc.push(r);if(drag&&drag.fi===i)return;chip(r,X.t,o.bad===i?'no':o.pick===i?'sel':'',f,fs)});
 if(drag&&drag.fi!=null)chip({x:drag.x-cw/2,y:drag.y-ch/2,w:cw,h:ch},FEAT[drag.fi].t,'sel',f,fs)}
function chip(r,t,st,f,fs){const g=A.ctx;g.fillStyle=st==='no'?'#fee2e2':st==='sel'?'#dbeafe':'#ffffff';rr(g,r.x,r.y,r.w,r.h,10);g.fill();g.strokeStyle=st==='no'?NO:st==='sel'?SEL:EDGE;g.lineWidth=st?2.5:1.2;g.stroke();
 const L=wrap(g,t,r.w-12,f);g.font=f;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';L.forEach((x,k)=>g.fillText(x,r.x+r.w/2,r.y+r.h/2+(k-(L.length-1)/2)*(fs+3)))}
function drawEnd(y0){const g=A.ctx,dk=A.col.dark,fs=A.narrow?13:15,lh=fs*1.3,f=`600 ${fs}${F}`;let y=y0+2;
 const orow=wrap(g,'Opening: "'+OPEN+'"',A.W-40,`800 ${fs}${F}`),oh=orow.length*lh+14,O={x:8,y,w:A.W-16,h:oh};card(O,{f:`800 ${fs}${F}`,rows:orow},'',lh);y+=oh+14;G.ends=[];G.effs=[];
 const list=S.endOk?ENDS.filter(E=>E.k==='cyc'):ENDS;list.forEach(E=>{const rows=wrap(g,E.t,A.W-(S.endOk?140:50),f),h=rows.length*lh+14,r={k:E.k,x:8,y,w:A.W-16,h};y+=h+8;G.ends.push(r);card(r,{f,rows},S.endOk?'ok':S.endPick===E.k?'no':'',lh,S.endOk?'Ending:':'')});
 if(S.endOk){const r=G.ends[0],x=A.W-30;g.strokeStyle=dk?'#fde047':GOLD;g.lineWidth=3;g.beginPath();g.moveTo(x,r.y+4);g.quadraticCurveTo(A.W-2,(O.y+O.h+r.y)/2,x,O.y+O.h-4);g.stroke();
  const tip=O.y+O.h-4;g.beginPath();g.moveTo(x,tip);g.lineTo(x-6,tip+9);g.lineTo(x+6,tip+9);g.closePath();g.fillStyle=dk?'#fde047':GOLD;g.globalAlpha=Math.min(1,S.loop);g.fill();g.globalAlpha=1;
  g.font=`800 ${A.narrow?13:15}${F}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='left';g.textBaseline='top';g.fillText('What does the echo do?',12,y+2);y+=24;
  EFF.forEach(E=>{const rows=wrap(g,E.t,A.W-40,f),h=rows.length*lh+12,r={k:E.k,x:8,y,w:A.W-16,h};y+=h+6;G.effs.push(r);card(r,{f,rows},S.effOk&&E.k==='ok'?'ok':S.effPick===E.k&&!S.effOk?'no':'',lh)})}}
function draw(){const g=A.ctx,dk=A.col.dark;g.fillStyle=dk?'#111827':'#fafaf9';g.fillRect(0,0,A.W,A.H);const m=MODE[A.step];
 if(m==='quiz'){banner('Challenge: name the structure and its effect',1);tower(g,A.W/2,A.H-24,Math.min(220,A.H*.55),true,dk);return}
 const n=Object.keys(S.slot).length,s=Object.keys(S.o.at).length,head={time:[n===5?DONE[0]:`Place each paragraph in story time (${n} of 5).`,n===5],zoom:[S.zin.length===4?DONE[1]:`Fill the frames, wide to close (${S.zin.length} of 4).`,S.zin.length===4],
  pace:[S.paceOk?DONE[2]:'Which sentence gets a line of its own?',S.paceOk],sort:[s===8?DONE[3]:`Structure or language? (${s} of 8)`,s===8],end:[S.effOk?DONE[4]:S.endOk?'Now pick what the echo does.':'Which ending is cyclical?',S.effOk]}[m];
 const y=banner(head[0],head[1]);({time:drawTime,zoom:drawZoom,pace:drawPace,sort:drawSort,end:drawEnd})[m](y);A.fx.draw(g)}
/* ---- pointer ---- */
function down(p){const m=MODE[A.step];
 if(m==='time'){const w=(G.cards||[]).find(q=>inside(p,q));if(w){drag={pi:w.pi,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const sl=(G.slots||[]).find(q=>inside(p,q));if(sl&&S.sel!=null)putPara(S.sel,sl.k);return false}
 if(m==='zoom'){const w=(G.zc||[]).find(q=>inside(p,q));if(w&&!S.zin.includes(w.zi)){drag={zi:w.zi,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}return false}
 if(m==='pace'){const r=(G.rows||[]).find(q=>inside(p,q));if(r)isolate(r.i);return false}
 if(m==='sort'){const w=(G.fc||[]).find(q=>inside(p,q));if(w){drag={fi:w.fi,x:p.x,y:p.y,x0:p.x,y0:p.y};A.redraw();return true}const bn=(G.bins||[]).find(q=>inside(p,q));if(bn&&S.o.pick!=null)place(S.o.pick,bn.str);return false}
 if(m==='end'){const e=(G.ends||[]).find(q=>inside(p,q));if(e&&!S.endOk)return pickEnd(e.k),false;const f=(G.effs||[]).find(q=>inside(p,q));if(f)pickEff(f.k)}return false}
function move(p){if(!drag)return;drag.x=p.x;drag.y=p.y;A.redraw()}
function up(p){if(!drag)return;const d=drag;drag=null;const tap=Math.hypot(p.x-d.x0,p.y-d.y0)<10;
 if(d.pi!=null){const sl=G.slots.find(q=>inside(p,q));if(sl)return putPara(d.pi,sl.k);if(tap){S.sel=d.pi;return reply(`Picked paragraph ${PARA[d.pi].n}. Now tap its slot on the timeline.`,false)}return A.redraw()}
 if(d.zi!=null){if(tap||inside(p,G.frame))return putZoom(d.zi);return A.redraw()}
 const bn=G.bins.find(q=>inside(p,q));if(bn)return place(d.fi,bn.str);if(tap){S.o.pick=d.fi;return reply(`Picked "${FEAT[d.fi].t}". Now tap a box.`,false)}A.redraw()}
/* ---- buttons ---- */
function controls(){if(!btns)return;btns.innerHTML='';const m=MODE[A.step],b=(t,f)=>{c.el('button',{type:'button',class:'lbtn'},btns,t).onclick=f};
 if(m==='time'){const pi=S.sel!=null?S.sel:PARA.findIndex((_,i)=>S.slot[i]==null);if(pi>=0)for(let k=1;k<=5;k++)if(!Object.values(S.slot).includes(k))b(`\u00b6${PARA[pi].n} happened ${['','1st','2nd','3rd','4th','5th'][k]}`,()=>putPara(pi,k))}
 if(m==='zoom')ZORDER.forEach(zi=>{if(!S.zin.includes(zi))b(`Next frame: ${ZOOM[zi].tag.toLowerCase()}`,()=>putZoom(zi))});
 if(m==='pace'&&!S.paceOk)PACE.forEach((P,i)=>b(`Own line: "${P.t}"`,()=>isolate(i)));
 if(m==='sort'&&S.o){const fi=FEAT.findIndex((_,i)=>S.o.at[i]==null);if(fi>=0){b(`${FEAT[fi].t}: structure`,()=>place(fi,true));b(`${FEAT[fi].t}: language`,()=>place(fi,false))}}
 if(m==='end'){if(!S.endOk)ENDS.forEach(E=>b(`Ending: "${E.t}"`,()=>pickEnd(E.k)));else if(!S.effOk)EFF.forEach(E=>b(E.t,()=>pickEff(E.k)))}}
/* ---- challenge ---- */
function quiz(){qn++;const T=QS[qn%QS.length],all=[[T.a,'ok'],...T.o],k=(qn+1)%3,list=all.slice(k).concat(all.slice(0,k));
 qbox.innerHTML=`<p><b>${T.q}</b></p><div class="fl-pick" role="group" aria-label="Choose one answer"></div><p class="fl-fb" role="status" aria-live="polite"></p>`;
 list.forEach(([v,tag])=>{c.el('button',{type:'button',class:'lbtn'},qbox.querySelector('.fl-pick'),v).onclick=()=>judge(tag,T.a)});c.say('Challenge: '+T.q);A.cv.setAttribute('aria-label','Challenge: '+T.q);A.redraw()}
function judge(tag,a){qbox.querySelectorAll('.fl-pick button').forEach(x=>x.disabled=true);const fb=qbox.querySelector('.fl-fb'),good=tag==='ok';if(good)A.win();else A.sound.miss();
 const m=slipOf(tag);fb.innerHTML=(good?`\u2713 Yes: ${a}.`:'\u2717 '+m)+' <button type="button" class="linkish">Next one \u2192</button>';fb.querySelector('button').onclick=quiz;c.say(good?'Yes.':m)}
/* ---- steps ---- */
function wipe(){epoch++;drag=null;for(const k in S)delete S[k];Object.assign(S,{slot:{},sel:null,badP:-1,zin:[],badZ:-1,iso:null,badS:-1,paceOk:0,ten:0,endPick:null,endOk:0,loop:0,effPick:null,effOk:0,o:{at:{},pick:null,bad:-1},msg:null,bad:false,check:()=>{}})}
function enter(i,goal){wipe();c.say(DESC[i]);A.cv.setAttribute('aria-label',DESC[i]);S.check=()=>{if(A.step===i&&!A.isDone&&goal()&&(!STEPS[i].predict||A.pred[i]!=null))A.done(DONE[i]+A.reveal(i))};controls();A.redraw()}
function auto(i,acts,gap){STEPS[i].go();const e=epoch;let t=0;acts.forEach(f=>{t+=gap;setTimeout(()=>{if(e===epoch)f()},t)})}
const STEPS=[
{h:'Telling order and story time',p:TXT[0],predict:{q:'The story opens with Mara on the stairs, then jumps back eight years. What is that jump back called?',opts:['Foreshadowing','A flashback','The climax'],ans:1},task:'Place all 5 paragraphs in story time',show:()=>auto(0,[()=>putPara(0,1),...[1,2,3,0,4].map(i=>()=>putPara(i,PARA[i].at))],650),go:()=>enter(0,()=>Object.keys(S.slot).length===5)},
{h:'Shifting the focus',p:TXT[1],predict:{q:'The writer moves from the whole stormy coast to Mara\'s shaking hand. What does that do?',opts:['It narrows our focus onto her fear','It speeds up time','It is a simile'],ans:0},task:'Fill all 4 frames, wide to close',show:()=>auto(1,[()=>putZoom(2),0,1,2,3].map(z=>typeof z==='function'?z:()=>putZoom(z)),700),go:()=>enter(1,()=>S.zin.length===4)},
{h:'Pace and the one-line paragraph',p:TXT[2],predict:{q:'Why might a writer put "Then the light went out." on a line of its own?',opts:['To show a new speaker','To make us stop on the turning point','Because the paragraph was long'],ans:1},task:'Give the turning point its own line',show:()=>auto(2,[()=>isolate(2),()=>isolate(3)],1100),go:()=>enter(2,()=>S.paceOk&&S.ten>=1)},
{h:'Structure or language?',p:TXT[3],predict:{q:'A question asks about structure. Should you write about the simile "like a dying star"?',opts:['Yes, it is in the text','No, a simile is language'],ans:1},task:'Sort all 8 features',show:()=>auto(3,FEAT.map((X,i)=>()=>place(i,!!X.s)),450),go:()=>enter(3,()=>Object.keys(S.o.at).length===8)},
{h:'Endings that echo',p:TXT[4],task:'Pick the cyclical ending and its effect',show:()=>auto(4,[()=>pickEnd('lin'),()=>pickEnd('cyc'),()=>pickEff('ok')],1000),go:()=>enter(4,()=>S.effOk)},
{h:'Challenge',p:'',go:()=>{wipe();quiz()}}];
STEPS.forEach(s=>{if(s.task)s.onPredict=()=>S.check()});
FK.shell(c,{steps:STEPS,ratio:.72,tall:1.6,draw,onStep:X=>{qbox.hidden=X.step!==5;btns.hidden=X.step===5;controls()},
 init:X=>{A=X;const w=c.el('div',{class:'fl-below'},A.below);btns=c.el('div',{class:'fl-ctl',role:'group','aria-label':'Text structure lab buttons'},w);qbox=c.el('div',{class:'fl-chal'},A.below);wipe();
  A.gest({down,move,up});controls()}}).start()})})();
