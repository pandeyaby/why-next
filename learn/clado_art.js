/* Data and drawings for flagclado (Reading Cladograms; Science, Dinosaurs and palaeontology, ages 9-11). Sources:
   Gregory T. R. (2008) 'Understanding evolutionary trees', Evolution: Education and Outreach 1:121-137 (branch points are
   common ancestors; rotating a branch point changes nothing; reading across the tips is a mistake); Baum D. A., Smith S. D.
   and Donovan S. S. (2005) 'The tree-thinking challenge', Science 310:979-980; Meir E. et al. (2007) 'College students'
   misconceptions about evolutionary trees', American Biology Teacher 69:71-76 (tip-order, node-counting and ladder
   readings); Understanding Evolution, UC Berkeley Museum of Paleontology, 'Reading trees' and 'Misconceptions about trees';
   Natural History Museum, London, 'Birds are dinosaurs' (wishbone in theropods incl. T. rex); Turner, Makovicky and Norell
   (2007) Science 317:1721 (quill knobs on a Velociraptor forearm); Brusatte (2012) Dinosaur Paleobiology (open, perforated
   hip socket of dinosaurs; crocodiles and birds are archosaurs). Tree used: (lizard, (crocodile, (Triceratops, (T. rex,
   (Velociraptor, pigeon))))). */
const DCLAD=(()=>{
const NAME={liz:'Lizard',croc:'Crocodile',trike:'Triceratops',trex:'T. rex',pig:'Pigeon',velo:'Velociraptor'};
const SHORT={liz:['Lizard'],croc:['Croco-','dile'],trike:['Tricera-','tops'],trex:['T. rex'],pig:['Pigeon'],velo:['Veloci-','raptor']};
/* fresh copy of the starting tree; inner points carry a letter shown on the canvas */
const start=()=>({id:'A',k:[{tip:'liz'},{id:'B',k:[{tip:'croc'},{id:'C',k:[{tip:'trike'},{id:'D',k:[{tip:'trex'},{tip:'pig'}]}]}]}]});
/* features: which tips really have each one (marks go on the branch just below them all) */
const TAGS=[{k:'bone',t:'Backbone',what:'a backbone',has:['liz','croc','trike','trex','pig'],to:'A'},
 {k:'hip',t:'Hole through the hip socket',what:'a hole right through the hip socket',has:['trike','trex','pig'],to:'C'},
 {k:'wish',t:'Wishbone',what:'a wishbone',has:['trex','pig'],to:'D'}];
const VELO_NO={liz:'Velociraptor has a hole through its hip socket, so it belongs inside the dinosaur part of the tree, far from the lizard.',
 croc:'The crocodile\u2019s hip socket is closed. Velociraptor has the hole, so it joins the dinosaurs, not the crocodile.',
 trike:'Triceratops has no wishbone. Velociraptor has one, so it belongs with T. rex and the pigeon.',
 trex:'T. rex has a wishbone, but no sign of big wing feathers on its arms. Velociraptor shares those with the pigeon.',
 C:'That makes it a dinosaur, which is right, but it also has a wishbone. Go higher up the tree.',
 D:'Close: it does have a wishbone. But it also has big wing feathers on its arms, like the pigeon and unlike T. rex. Join it to the pigeon.',
 B:'Below point B it would share only the crocodile\u2019s features. Velociraptor has the dinosaur hip hole and a wishbone too.',
 A:'That is the very bottom of the tree. Velociraptor shares far more features than a backbone with some of these animals.'};
const MEET={liz:'The crocodile and the lizard meet only at point A, the lowest point. Their common ancestor lived very long ago.',
 pig:'The crocodile and the pigeon meet at point B, higher up. That is a more recent common ancestor, so they are closer relatives.',
 trike:'The crocodile meets Triceratops at point B too. Every dinosaur on this tree is the same distance from the crocodile.',
 trex:'The crocodile meets T. rex at point B as well. Crocodiles are close cousins of all the dinosaurs, birds included.'};
const NODE_NO={A:'Point A is where the lizard joins everyone. It is the common ancestor of all five, not just T. rex and the pigeon.',
 B:'Point B is the common ancestor of the crocodile and all the dinosaurs. Look higher, where only two lines meet.',
 C:'Point C is the common ancestor of Triceratops, T. rex and the pigeon. Find the point where only T. rex and the pigeon join.'};
const TXT=['A cladogram is a family tree for groups of living things. Each tip is a group. Each point where lines join is a common ancestor.',
 'Which two are close family? Do not judge by looks. Trace both lines down until they meet. The higher they meet, the closer they are.',
 'You can spin a branch point like a mobile. The tips swap places. Watch the readout: does the pigeon\u2019s closest relative change?',
 'A mark on a branch shows a new feature. Every tip above the mark has it. Put each mark on the right branch.',
 'A new fossil! Velociraptor has a backbone, a hole through its hip socket, a wishbone and big wing feathers on its arms. Where does it join?'];
const DESC=['A cladogram with five tips along the top, left to right: lizard, crocodile, Triceratops, T. rex, pigeon. Lines run down and join at four points. Point A, lowest, joins the lizard to the rest. Point B joins the crocodile to the three dinosaurs. Point C joins Triceratops to T. rex and the pigeon. Point D, highest, joins T. rex and the pigeon. Tap a point, or use the buttons.',
 'The same cladogram. The crocodile is picked. Tap another tip, or use the buttons, to trace both lines down to where they meet.',
 'The same cladogram with lettered branch points. Tap a point, or use the buttons, to spin it so its two sides swap places. A readout shows the pigeon\u2019s closest relative.',
 'The cladogram with three feature tags below it: backbone, hole through the hip socket, wishbone. Drag a tag onto a branch, or use the buttons, to mark where that feature first appeared.',
 'The marked cladogram and a Velociraptor card. Drag the card onto the branch where it joins the tree, or use the buttons.'];
const DONE=['Point D: the most recent common ancestor of T. rex and the pigeon.',
 'The crocodile is closer kin to the pigeon than to the lizard, even though it looks like a lizard.',
 'The order changed, but the pigeon\u2019s lines still meet T. rex first. Spinning never changes who is related to whom.',
 'All three marks placed. Everything above a mark has that feature.',
 'Velociraptor joins the pigeon\u2019s branch. It shares the most features with birds.'];
/* challenge: a = right answer; o = [wrong answer, slip tag] */
const QS=[{q:'On a cladogram, what does a branch point stand for?',a:'A common ancestor',o:[['A group alive today','tip'],['The biggest animal on the tree','size']]},
 {q:'Two tips sit right next to each other. Are they always the closest relatives?',a:'No: trace them down to where their lines meet',o:[['Yes: neighbours are always closest','order'],['Yes, if they look alike','look']]},
 {q:'A crocodile looks like a lizard. Which is it more closely related to?',a:'A bird',o:[['A lizard, because they look alike','look'],['Neither one','none']]},
 {q:'The pigeon is at the right-hand end of the tree. Does that make birds the most evolved?',a:'No: every group alive today has been evolving for just as long',o:[['Yes: the right-hand end is the top','ladder'],['Yes: having feathers makes them more evolved','feature']]},
 {q:'Did birds evolve from T. rex?',a:'No: they share a common ancestor',o:[['Yes: T. rex is the ancestor of birds','ancestor'],['No: birds are not related to dinosaurs','notdino']]},
 {q:'The wishbone mark sits on the branch just below T. rex and the pigeon. Who has a wishbone?',a:'T. rex and the pigeon',o:[['Only the pigeon','tiponly'],['Every animal on the tree','allabove']]},
 {q:'A new fossil has a hole through its hip socket but no wishbone. Where can it join?',a:'On the dinosaur part, outside the T. rex and pigeon group',o:[['Next to the pigeon','wish'],['Next to the crocodile','hip']]}];
/* ---------- drawing ---------- */
const INK='#0f172a',LIGHT='#f1f5f9',GOOD='#047857',BAD='#b91c1c',RULE='#64748b',HI='#1d4ed8',FONT='px system-ui,sans-serif',TAGC='#9a3412';
function box(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrap(g,text,maxW,font){g.font=font;const out=[];let cur='';String(text).split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&g.measureText(t).width>maxW){out.push(cur);cur=w}else cur=t});if(cur)out.push(cur);return out}
/* top strip: instruction plus the latest reply; returns the y where the tree area starts */
function strip(A,text,won,msg,bad){const g=A.ctx,dk=A.col.dark,s=A.narrow?14:17,f=`800 ${s}${FONT}`,rows=wrap(g,text,A.W-34,f),lh=s*1.28;let h=rows.length*lh+12;
 const f2=`700 ${s-1}${FONT}`,r2=msg?wrap(g,msg,A.W-34,f2).slice(0,4):[];h+=r2.length?r2.length*(s-1)*1.26+6:0;
 g.fillStyle=won?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');box(g,8,6,A.W-16,h,12);g.fill();g.strokeStyle=won?GOOD:RULE;g.lineWidth=won?2.5:1.2;g.stroke();
 g.textAlign='left';g.textBaseline='top';g.font=f;g.fillStyle=dk?LIGHT:INK;rows.forEach((t,i)=>g.fillText(t,17,12+i*lh));
 let y=12+rows.length*lh+4;g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':BAD):(dk?'#86efac':GOOD);r2.forEach((t,i)=>g.fillText(t,17,y+i*(s-1)*1.26));return 6+h+8}
/* tip order (left to right) and inner points, with depth = height above the tips */
function walk(n,acc){if(n.tip){acc.tips.push(n.tip);n.h=0;return acc}n.k.forEach(c=>walk(c,acc));n.h=1+Math.max(...n.k.map(c=>c.h));acc.pts.push(n);return acc}
function tipsUnder(n){return n.tip?[n.tip]:n.k.flatMap(tipsUnder)}
function findPath(n,tip,path=[]){if(n.tip)return n.tip===tip?path:null;for(const c of n.k){const p=findPath(c,tip,path.concat([n]));if(p)return p}return null}
function meet(root,a,b){const pa=findPath(root,a),pb=findPath(root,b);let m=root;for(let i=0;i<Math.min(pa.length,pb.length)&&pa[i]===pb[i];i++)m=pa[i];return m}
/* lay out the tree in the box (x0,y0,w,h): tips on top, root at the bottom; returns geometry for drawing and hit tests */
function layout(root,x0,y0,w,h,labH){const acc=walk(root,{tips:[],pts:[]}),n=acc.tips.length,gap=w/n,top=y0+labH,bot=y0+h-36,step=(bot-top)/Math.max(1,root.h);
 const pos={};acc.tips.forEach((t,i)=>{pos[t]={x:x0+gap*(i+.5),y:top}});
 (function place(nd){if(nd.tip)return pos[nd.tip];const ks=nd.k.map(place);nd.x=(ks[0].x+ks[ks.length-1].x)/2;nd.y=top+nd.h*step;return{x:nd.x,y:nd.y}})(root);
 const stems=[];(function st(nd,py){const p=nd.tip?pos[nd.tip]:nd;stems.push({key:nd.tip||nd.id,x:p.x,y1:p.y,y2:py});if(!nd.tip)nd.k.forEach(c=>st(c,nd.y))})(root,bot+32);
 return{tips:acc.tips,pts:acc.pts,pos,gap,top,bot,stems}}
function drawTree(A,root,L,o){const g=A.ctx,dk=A.col.dark,line=dk?'#cbd5e1':'#475569',hot=dk?'#93c5fd':HI;o=o||{};const lit=new Set(o.lit||[]);
 g.lineCap='round';(function ln(nd){if(nd.tip)return;g.strokeStyle=line;g.lineWidth=4;const xs=nd.k.map(c=>c.tip?L.pos[c.tip].x:c.x);g.beginPath();g.moveTo(Math.min(...xs),nd.y);g.lineTo(Math.max(...xs),nd.y);g.stroke();
  nd.k.forEach(c=>{const p=c.tip?L.pos[c.tip]:c;const on=lit.has(c.tip||c.id)&&lit.has(nd.id);g.strokeStyle=on?hot:line;g.lineWidth=on?7:4;if(on){g.beginPath();g.moveTo(nd.x,nd.y);g.lineTo(p.x,nd.y);g.stroke()}g.beginPath();g.moveTo(p.x,nd.y);g.lineTo(p.x,p.y);g.stroke();ln(c)})})(root);
 g.strokeStyle=line;g.lineWidth=4;g.beginPath();g.moveTo(root.x,root.y);g.lineTo(root.x,L.bot+32);g.stroke();
 if(o.dropOver){const s=L.stems.find(q=>q.key===o.dropOver);if(s){g.strokeStyle=dk?'#fde68a':'#b45309';g.lineWidth=10;g.globalAlpha=.6;g.beginPath();g.moveTo(s.x,s.y1);g.lineTo(s.x,s.y2);g.stroke();g.globalAlpha=1}}
 (o.marks||[]).forEach(mk=>{const s=L.stems.find(q=>q.key===mk.at);if(!s)return;const y=(s.y1+s.y2)/2;g.strokeStyle=dk?'#fdba74':TAGC;g.lineWidth=5;g.beginPath();g.moveTo(s.x-13,y+5);g.lineTo(s.x+13,y-5);g.stroke();
  const f=`800 ${A.narrow?11:13}${FONT}`;g.font=f;const tw=g.measureText(mk.short).width+10,bx=Math.min(A.W-tw-4,s.x+16);g.fillStyle=dk?'#431407':'#ffedd5';box(g,bx,y-10,tw,20,8);g.fill();g.fillStyle=dk?'#fed7aa':TAGC;g.textAlign='left';g.textBaseline='middle';g.fillText(mk.short,bx+5,y)});
 L.pts.forEach(nd=>{const sel=o.pick===nd.id,ok=o.good===nd.id,no=o.bad===nd.id,r=A.narrow?13:15;g.fillStyle=ok?GOOD:no?BAD:sel||lit.has(nd.id)&&o.meetDot===nd.id?HI:(dk?'#334155':'#ffffff');g.beginPath();g.arc(nd.x,nd.y,r,0,7);g.fill();
  g.strokeStyle=ok||no||sel?(dk?'#ffffff':INK):line;g.lineWidth=2.5;g.stroke();g.font=`900 ${A.narrow?13:15}${FONT}`;g.fillStyle=ok||no||sel||o.meetDot===nd.id?'#ffffff':(dk?LIGHT:INK);g.textAlign='center';g.textBaseline='middle';g.fillText(nd.id,nd.x,nd.y+1)});
 const fs=A.narrow?12:15,boxes={};L.tips.forEach(t=>{const p=L.pos[t],rows=A.narrow||L.gap<96?SHORT[t]:[NAME[t]],bw=Math.min(L.gap-6,Math.max(...rows.map(r=>{g.font=`800 ${fs}${FONT}`;return g.measureText(r).width}))+12),bh=rows.length*(fs+3)+10,bx=p.x-bw/2,by=p.y-bh-4;
  const st=o.tipState&&o.tipState[t];g.fillStyle=st==='hot'?(dk?'#1e3a8a':'#dbeafe'):st==='new'?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#f8fafc');box(g,bx,by,bw,bh,9);g.fill();g.strokeStyle=st==='hot'?hot:st==='new'?GOOD:RULE;g.lineWidth=st?3:1.4;g.stroke();
  g.font=`800 ${fs}${FONT}`;g.fillStyle=dk?LIGHT:INK;g.textAlign='center';g.textBaseline='top';rows.forEach((r,i)=>g.fillText(r,p.x,by+5+i*(fs+3)));boxes[t]={x:bx,y:by,w:bw,h:bh}});
 return boxes}
/* a draggable chip (feature tag or fossil card) */
function chip(g,r,text,state,dk){g.fillStyle=state==='sel'?'#dbeafe':state==='no'?'#fee2e2':'#fff7ed';box(g,r.x,r.y,r.w,r.h,12);g.fill();g.strokeStyle=state==='sel'?HI:state==='no'?BAD:TAGC;g.lineWidth=state?4:2.5;g.stroke();
 const rows=wrap(g,text,r.w-14,`800 ${r.h<46?13:15}${FONT}`);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';rows.slice(0,3).forEach((t,i)=>g.fillText(t,r.x+r.w/2,r.y+r.h/2+(i-(Math.min(3,rows.length)-1)/2)*16))}
return{NAME,SHORT,start,TAGS,VELO_NO,MEET,NODE_NO,TXT,DESC,DONE,QS,INK,LIGHT,GOOD,BAD,RULE,HI,FONT,box,wrap,strip,walk,tipsUnder,findPath,meet,layout,drawTree,chip}})();
