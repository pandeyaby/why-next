/* Data and drawing helpers for flagrockwear (Erosion and weathering; Science, Earth science, ages 9-10). Sources: NGSS
   4-ESS2-1 ('make observations and/or measurements to provide evidence of the effects of weathering or the rate of erosion
   by water, ice, wind, or vegetation'); DfE (2013) National Curriculum Year 3 Rocks and KS3 Geography (weathering and
   erosion); British Geological Survey, 'Weathering' and 'Erosion' pages; USGS Water Science School (water expands about
   9% when it freezes); Krumbein (1941) J. Geology 49, abrasion of rock fragments (mass loss is fastest at first and slows
   as corners round); Dove (1997) and Happs (1985) on pupils' ideas: weathering and erosion confused, rocks thought to
   never change, ice thought to shrink, only rivers thought to erode. Numbers in the shake and slope tests are a model,
   labelled as such on screen; only their direction (faster at first, more on steeper slopes) is claimed. */
const RWEAR=(()=>{
const TXT=['Rain has filled a crack in this rock. Drag the thermometer below 0 °C to freeze it, then above 0 °C to thaw it. Do it again and watch the crack.',
 'Two gravestones stand in the rain. One is limestone and one is granite. Drag the time marker along the bar to add years of rain.',
 'Sharp bits of rock are in a jar. Shaking makes them rub and knock. Drag the jar from side to side, or tap Shake, and watch the mass on the graph.',
 'A sand tray is a model hill. Drag the blue handle to change the slope, then pour the same amount of water each time. Test at least 3 slopes.',
 'Weathering breaks rock where it is. Erosion carries the bits away. Drag each card into the right box, or tap a card and then a box.'];
const DESC=['A grey rock with a thin crack full of water, and a thermometer at 8 degrees.',
 'A limestone gravestone and a granite gravestone, both with sharp letters, and a time bar at 0 years.',
 'A jar of sharp rock bits weighing 100 grams, and an empty graph of mass against shakes.',
 'A sand tray tilted on 1 block, with a jug of water at the top and a cup at the bottom.',
 'Six cards and two boxes: Weathering, and Erosion.'];
const DONE=['After 4 freezes the rock split. Water grows by about a tenth when it freezes, so ice wedges the crack wider each time. This is freeze-thaw weathering.',
 'After 300 years the limestone letters are worn away and the granite ones are still sharp. Rain is a weak acid, and it slowly dissolves limestone. This is chemical weathering.',
 'The rock lost mass fastest at the start, while the corners were sharp. Rubbing and knocking (abrasion) rounds rock, like pebbles in a river.',
 'The steeper the slope, the faster the water ran and the more sand it carried. Same water each time made it a fair test.',
 'All sorted. If the rock breaks but stays put, it is weathering. If the bits are moved by water, wind, ice or gravity, it is erosion.'];
const CARDS=[['Ice splits a rock on a mountain',0],['A river carries pebbles downstream',1],['Rain dissolves a limestone statue',0],['Wind blows sand off a dune',1],['Tree roots crack a stone path',0],['A glacier drags rocks down a valley',1]];
const QS=[{q:'What is the difference between weathering and erosion?',a:'Weathering breaks rock; erosion moves the bits',o:[['They are two words for the same thing','same'],['Erosion breaks rock; weathering moves it','swap']]},
 {q:'Why can water freezing in a crack split a rock?',a:'Ice takes up more space than the water did',o:[['The cold makes the rock shrink and snap','cold'],['Ice is heavier, so it pushes down','heavy']]},
 {q:'Which gravestone usually wears away fastest in the rain?',a:'Limestone',o:[['Granite','granite'],['They all wear at the same rate','samerain']]},
 {q:'A river carries pebbles downstream. Which process is that?',a:'Erosion',o:[['Weathering','swapE'],['Deposition','dep']]},
 {q:'Sharp rock bits are shaken in a jar. When do they lose mass fastest?',a:'At the start, while the corners are sharp',o:[['At the end, once they are smooth','late'],['Never: rock does not wear away','never']]},
 {q:'In a fair test of slope and erosion, what must stay the same?',a:'The amount of water and the kind of sand',o:[['The slope','slope'],['Nothing: change it all at once','fair']]},
 {q:'Which of these can erode rock and soil?',a:'Water, wind, ice and gravity',o:[['Only rivers','onlywater'],['Only people digging','people']]}];
const INK='#0f172a',PALE='#f1f5f9',OK='#047857',NO='#b91c1c',RIM='#64748b',F='px system-ui,sans-serif';
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function words(g,s,w,font){g.font=font;const out=[];let cur='';s.split(' ').forEach(x=>{const t=cur?cur+' '+x:x;if(cur&&g.measureText(t).width>w){out.push(cur);cur=x}else cur=t});if(cur)out.push(cur);return out}
function text(g,t,x,y,size,col,al,wt){g.font=`${wt||800} ${size}${F}`;g.fillStyle=col;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)}
/* instruction card at the top, with the latest reply under it; returns the y where the scene can start */
function head(g,W,narrow,dk,txt,win,msg,bad){const s=narrow?15:18,f=`800 ${s}${F}`,L=words(g,txt,W-36,f),lh=s*1.28,h=L.length*lh+14;
 g.fillStyle=win?(dk?'#14532d':'#dcfce7'):(dk?'#1e293b':'#ffffff');rr(g,8,8,W-16,h,12);g.fill();g.strokeStyle=win?OK:RIM;g.lineWidth=win?2.5:1.2;g.stroke();
 g.font=f;g.fillStyle=dk?PALE:INK;g.textAlign='left';g.textBaseline='top';L.forEach((t,i)=>g.fillText(t,18,15+i*lh));let y=h+14;
 if(msg&&!win){const s2=s-1,f2=`700 ${s2}${F}`,M=words(g,msg,W-28,f2).slice(0,3);g.font=f2;g.fillStyle=bad?(dk?'#fca5a5':NO):(dk?'#86efac':OK);M.forEach((t,i)=>g.fillText(t,14,y+i*s2*1.3));y+=M.length*s2*1.3+4}return y}
/* a gravestone with an inscription whose sharpness k runs from 1 (crisp) to 0 (gone) */
function stone(g,x,y,w,h,fill,edge,name,k,dk){g.fillStyle=fill;g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.closePath();g.fill();g.strokeStyle=edge;g.lineWidth=2;g.stroke();
 const a=Math.max(0,k);g.save();g.globalAlpha=.15+.85*a;g.filter=a<1?`blur(${((1-a)*3).toFixed(1)}px)`:'none';['R.I.P.','ANN','1726'].forEach((t,i)=>text(g,t,x+w/2,y+w*.55+i*w*.24,w*.17,'#1f2937'));g.restore();
 text(g,name,x+w/2,y+h+16,14,dk?PALE:INK)}
return{TXT,DESC,DONE,CARDS,QS,INK,PALE,OK,NO,RIM,F,rr,words,text,head,stone}})();
